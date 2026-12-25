#!/usr/bin/env bash
# בדיקת זמינות: האתר עונה, הכניסה ובסיס הנתונים עונים, ומבקר אנונימי עדיין לא מקבל שום דבר שאסור לו.
#
#   scripts/uptime-check.sh [--report FILE]
#
# הבדיקה עושה רק מה שכל דפדפן של מבקר עושה: בקשות קריאה, בלי התחברות ובלי שום סוד.
# הכתובת והמפתח הציבורי של הבאקאנד נקראים מ-admin/config.js, וכתובת ריקי מ-courses/apollo/riki.json,
# כך שאין כאן עותק שני שצריך לזכור לעדכן.
#
# מה נבדק:
#   האתר     העמודים שפתוחים לכולם (כניסה, שער מערכת אפולו) חוזרים עם התוכן שלהם, בשתי הכתובות, והכותרת שמרחיקה
#            מנועי חיפוש במקומה
#   השער     חומרי הלימוד סגורים למבקר: דפדפן נשלח לעמוד הכניסה, וקובץ (חבילת קורס, סרטון, נתונים) לא נמסר.
#            תשובה 200 על אחד מהם היא תקלה מיד, בלי ניסיון נוסף: שער שנפתח פעם אחת מתוך שלוש הוא שער פתוח
#   לוח זמנים ה-API של לוח הזמנים עונה, מחובר ליומן הקורס, ולא מוסר את היומן למבקר בלי התחברות
#   כניסה    שירות ההתחברות של Supabase עונה
#   נתונים   בסיס הנתונים עונה, ולמבקר בלי התחברות הוא עונה "אין הרשאה" (ולא נתונים)
#   העותק הישן  GitHub Pages, שבו היה עותק ציבורי של האתר, מגיש רק עמוד הפניה
#   ריקי     השירות עונה, דורש התחברות, ודוחה פנייה מאתר זר
#
# יציאה 0 כשהכול תקין, 1 כשמשהו נכשל. עם --report נכתבת רשימת הכישלונות לקובץ (לדיווח ב-GitHub).
# משתני סביבה לבדיקה מקומית: UPTIME_SITES (רשימת כתובות, ברווחים), UPTIME_ATTEMPTS (ברירת מחדל 3), UPTIME_WAIT (שניות בין ניסיונות, 20),
# UPTIME_PAUSE (שניות בין בדיקה לבדיקה, 1: רצף מהיר של עשרות בקשות נראה ל-Vercel כמו תקיפה, והוא עוצר אותו),
# UPTIME_OLD_COPY (כתובת העותק הישן ב-GitHub Pages; ריק = לדלג).
set -uo pipefail
cd "$(dirname "$0")/.."

REPORT=""
[ "${1:-}" = "--report" ] && REPORT="${2:-}"
SITES="${UPTIME_SITES:-https://space-campus.vercel.app https://apollo-course-il.vercel.app}"
ATTEMPTS="${UPTIME_ATTEMPTS:-3}"
WAIT="${UPTIME_WAIT:-20}"
PAUSE="${UPTIME_PAUSE:-1}"
OLD_COPY="${UPTIME_OLD_COPY-https://yaligolan27.github.io/space-campus}"      # empty = skip (a local run)
BACKEND="$(grep -o "https://[a-z0-9]*\.supabase\.co" admin/config.js | head -1)"
KEY="$(grep -o "sb_publishable_[A-Za-z0-9_-]*" admin/config.js | head -1)"
RIKI="$(grep -o 'https://[a-z0-9]*\.supabase\.co/functions/v1/riki' courses/apollo/riki.json | head -1)"
MAIN_SITE="${SITES%% *}"
[ -n "$BACKEND" ] && [ -n "$KEY" ] && [ -n "$RIKI" ] || { echo "לא נמצאו כתובת הבאקאנד, המפתח הציבורי או כתובת ריקי בקובצי ההגדרות" >&2; exit 2; }

tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
passed=0; failures=()

# one request: prints the status code, leaves the body in $tmp/body and the headers in $tmp/head ("000" = no answer at all).
# Redirects are followed, except when asking about a closed address (SHUT): there the first answer is the one that counts.
ask() {
  : > "$tmp/body"; : > "$tmp/head"
  if [ -n "${SHUT:-}" ]; then curl -sS --max-time 30 -o "$tmp/body" -D "$tmp/head" -w '%{http_code}' "$@" 2>"$tmp/err" || true
  else curl -sS -L --max-time 30 -o "$tmp/body" -D "$tmp/head" -w '%{http_code}' "$@" 2>"$tmp/err" || true; fi
}

# check NAME WANT_STATUS WANT_TEXT -- curl arguments
#   WANT_STATUS   one status, or several separated by | ; WANT_TEXT must appear in the body ("" = anything),
#                 or in the headers when it starts with "head:" (for the address a redirect points to)
#   A check is asked up to $ATTEMPTS times, so a hiccup of a few seconds is not reported as a fault.
#   With SHUT=1 in front (an address that must stay closed to a visitor): redirects are not followed, and an answer
#   of 200 is a fault at once.
check() {
  local name="$1" want="$2" text="$3" got="" try found; shift 4
  sleep "$PAUSE"
  for try in $(seq 1 "$ATTEMPTS"); do
    got="$(ask "$@")"; got="${got: -3}"
    if [ -n "${SHUT:-}" ] && [ "$got" = "200" ]; then
      failures+=("$name: נפתח למבקר בלי התחברות (התקבל 200)"); echo "  ✗ $name: נפתח למבקר בלי התחברות (התקבל 200)"; return 1
    fi
    found=1
    case "$text" in
      "") ;;
      head:*) grep -qiF -- "${text#head:}" "$tmp/head" || found=0 ;;
      *) grep -qF -- "$text" "$tmp/body" || found=0 ;;
    esac
    if [[ "|$want|" == *"|$got|"* ]] && [ "$found" = 1 ]; then
      passed=$((passed + 1)); echo "  ✓ $name"; return 0
    fi
    [ "$try" -lt "$ATTEMPTS" ] && sleep "$WAIT"
  done
  local why="התקבל $got, ציפינו ל-$want"
  [ "$got" = "000" ] && why="אין תשובה ($(head -c 120 "$tmp/err" | tr '\n' ' '))"
  [[ "|$want|" == *"|$got|"* ]] && why="התשובה ($got) הגיעה בלי התוכן הצפוי"
  grep -qi '^x-vercel-mitigated: *challenge' "$tmp/head" && why="Vercel עצר את הבקשה בבדיקת בוטים (לא תקלה באתר, אבל הבדיקה לא בוצעה)"
  failures+=("$name: $why"); echo "  ✗ $name: $why"; return 1
}

# the way a browser asks for a page (the door tells a page from a file by these)
BROWSER=(-H 'Accept: text/html,application/xhtml+xml' -H 'Sec-Fetch-Dest: document' -H 'Sec-Fetch-Mode: navigate')

echo "מדיניות הפרטיות ותנאי השימוש: פתוחים לכל אחד, גם כשהאתר סגור"
for site in $SITES; do
  check "${site#https://} · מדיניות פרטיות" 200 'id="google"' -- "${BROWSER[@]}" "$site/privacy/"
  check "${site#https://} · תנאי שימוש" 200 'id="unclassified"' -- "${BROWSER[@]}" "$site/terms/"
done

# סגור לשיפוצים (server/lock.mjs): מבקר מקבל בכל עמוד את עמוד השיפוצים ותשובה 503, וזה המצב התקין.
# אחרי פתיחה מחדש (LOCKED = false) הבדיקות הרגילות חוזרות לבד.
if grep -q '^export const LOCKED = true;' server/lock.mjs; then
  echo "האתר סגור לשיפוצים: כל עמוד מציג את עמוד השיפוצים"
  for site in $SITES; do
    host="${site#https://}"
    for p in / /welcome/ /account/ /maslul/ /apollo/ /apollo-system/ /admin/; do
      SHUT=1; [ "$p" = / ] && SHUT=""      # בכתובת של אפולו דף הבית מפנה קודם ל-/?to=sys
      SHUT="$SHUT" check "$host · $p" 503 'האתר עובר שיפוצים רציניים' -- "${BROWSER[@]}" "$site$p"
    done
    SHUT=1 check "$host · חבילות הקורס סגורות" 401 'sign_in' -- "$site/hub/packs/apollo/domain.json"
    SHUT=1 check "$host · סרטון סגור" 401 'sign_in' -- -H 'Range: bytes=0-99' "$site/apollo/videos/opening-he.mp4"
    SHUT=1 check "$host · ה-API של לוח הזמנים סגור למבקר" 401 '"need":"' -- "$site/api/apollo-schedule/"
  done
  SHUT=""
else
echo "האתר"
for site in $SITES; do
  host="${site#https://}"
  # open to everyone on purpose: the sign-in page, and the frames of the Apollo system and of the dashboard (each of them
  # asks the database who is signed in before it shows anything)
  check "$host · עמוד הכניסה וההרשמה" 200 'id="app"' -- "$site/account/"
  check "$host · שער מערכת אפולו" 200 'id="gate"' -- "$site/apollo-system/"
  check "$host · לוח הזמנים" 200 'id="sched"' -- "$site/apollo-system/schedule/"
  check "$host · מערכת המפקדים" 200 'id="app"' -- "$site/apollo-system/staff/"
  check "$host · לוח הבקרה" 200 'admin.js' -- "$site/admin/"
  # the schedule API: connected to the course calendar (the sample answer says so to anyone), and the calendar itself
  # only for a signed-in member of the course (a visitor is asked to sign in)
  check "$host · ה-API של לוח הזמנים מחובר ליומן הקורס" 200 '"connected":true' -- "$site/api/apollo-schedule/?sample=1"
  SHUT=1 check "$host · ה-API של לוח הזמנים סגור למבקר" 401 '"need":"' -- "$site/api/apollo-schedule/"
  # the site is not meant to be found by search engines: the header must stay
  got="$(ask "$site/account/")"
  if grep -qi '^x-robots-tag:.*noindex' "$tmp/head"; then passed=$((passed + 1)); echo "  ✓ $host · הכותרת שמרחיקה מנועי חיפוש"
  else failures+=("$host · הכותרת X-Robots-Tag: noindex חסרה"); echo "  ✗ $host · הכותרת X-Robots-Tag: noindex חסרה"; fi
done

echo "השער: חומרי הלימוד סגורים למבקר"
for site in $SITES; do
  host="${site#https://}"
  # the address of the course (apollo-course-il) leads to the Apollo system (/?to=sys), once: an address with ?to= is
  # not sent again (vercel.json, "missing"), else the browser goes round in circles. Every other address opens on the campus
  case "$host" in
    apollo-course-il.*) SHUT=1 check "$host · דף הבית מפנה למערכת אפולו" 307 'head:location: /?to=sys' -- "${BROWSER[@]}" "$site/"
                        SHUT=1 check "$host · מערכת אפולו שולחת מבקר לכניסה שלה (בלי לולאת הפניות)" 302 'head:location: /account/?next=%2F%3Fto%3Dsys' -- "${BROWSER[@]}" "$site/?to=sys" ;;
    *)                  SHUT=1 check "$host · דף הבית של הקמפוס שולח מבקר לעמוד הנחיתה" 302 'head:location: /welcome/' -- "${BROWSER[@]}" "$site/" ;;
  esac
  # the preview of a link: the campus and the Apollo system each with its own picture (server/gate.mjs, systemPreview)
  case "$host" in apollo-course-il.*) picture='img/share-apollo.jpg' ;; *) picture='img/share.jpg' ;; esac
  check "$host · קישור שנשלח ב-WhatsApp מקבל תצוגה מקדימה" 200 "$picture" -- -A 'WhatsApp/2.23.20.0 A' "$site/"
  # כתובות של הגרסה הקודמת עוברות למסך המקביל באתר (server/gate.mjs, newScreenFor), ומשם מבקר מגיע לכניסה של מערכת אפולו
  SHUT=1 check "$host · כתובת ישנה של עמוד הקורס עוברת למסך שלו באתר" 302 'head:location: /maslul/?to=sys/course' -- "${BROWSER[@]}" "$site/apollo/"
  SHUT=1 check "$host · כתובת ישנה של פרק (פרק 4) עוברת לשיעור שלו באתר" 302 'head:location: /maslul/?to=sys/lesson/ap04/L1' -- "${BROWSER[@]}" "$site/apollo/04-orbit-types/"
  SHUT=1 check "$host · כתובת ישנה של מערכת אפולו עוברת למסך שלה באתר" 302 'head:location: /maslul/?to=sys' -- "${BROWSER[@]}" "$site/apollo-system/"
  SHUT=1 check "$host · מסכי הקמפוס שולחים מבקר לעמוד הנחיתה" 302 'head:location: /welcome/?to=course/apollo' -- "${BROWSER[@]}" "$site/maslul/?to=course/apollo"
  SHUT=1 check "$host · מסכי מערכת אפולו שולחים מבקר לכניסה שלה" 302 'head:location: /account/?next=%2F%3Fto%3Dsys%2Fcourse' -- "${BROWSER[@]}" "$site/maslul/?to=sys/course"
  SHUT=1 check "$host · נתוני האתר סגורים גם לדפדפן שכתב לעצמו campus_known" 401 'sign_in' -- -H 'Cookie: campus_known=1' "$site/maslul/data/apollo.json"
  check "$host · מבקר שפותח כתובת ישנה של פרק מגיע לכניסה של מערכת אפולו" 200 'sys-door' -- "${BROWSER[@]}" "$site/apollo/04-orbit-types/"
  SHUT=1 check "$host · פרק, כשמבקשים אותו כקובץ" 401 'sign_in' -- "$site/apollo/04-orbit-types/"
  SHUT=1 check "$host · חבילות הקורס בקמפוס" 401 'sign_in' -- "$site/hub/packs/apollo/domain.json"
  SHUT=1 check "$host · מבחן חלק" 401 'sign_in' -- "$site/apollo/exam-p1/"
  SHUT=1 check "$host · סרטון" 401 'sign_in' -- -H 'Range: bytes=0-99' "$site/apollo/videos/opening-he.mp4"
  SHUT=1 check "$host · נתוני הנושאים של ריקי" 401 'sign_in' -- "$site/apollo/riki/data.json"
done

fi   # LOCKED

# Until 14.12.2026 GitHub Pages held a full public copy of the site. It now holds one page that points here
# (.github/workflows/pages.yml). If the copy ever comes back, the materials are open to everyone again.
if [ -n "$OLD_COPY" ]; then
  echo "העותק הישן ב-GitHub Pages"
  SHUT=1 check "העותק הישן לא מגיש את חבילות הקורס" 404 '' -- "$OLD_COPY/hub/packs/apollo/domain.json"
  SHUT=1 check "העותק הישן לא מגיש פרקים" 404 '' -- "$OLD_COPY/apollo/04-orbit-types/"
fi

echo "כניסה ובסיס נתונים"
check "שירות ההתחברות עונה" 200 'GoTrue' -- -H "apikey: $KEY" "$BACKEND/auth/v1/health"
# 401 with Postgres' own code 42501 = the database itself answered, and it refuses a visitor who is not signed in.
# 200 here would mean an anonymous visitor received data: a fault, not a pass.
check "בסיס הנתונים עונה, ומבקר בלי התחברות נדחה" 401 '42501' -- -X POST -H "apikey: $KEY" -H 'Content-Type: application/json' -H 'Content-Profile: campus' -d '{}' "$BACKEND/rest/v1/rpc/me"
check "רשימת המשתמשים סגורה למבקר" 401 '42501' -- -H "apikey: $KEY" -H 'Accept-Profile: campus' "$BACKEND/rest/v1/profiles?select=id&limit=1"
check "רשימת החניכים סגורה למבקר" 401 '42501' -- -H "apikey: $KEY" -H 'Accept-Profile: campus' "$BACKEND/rest/v1/enrollments?select=id&limit=1"

echo "ריקי"
check "ריקי עונה ודורשת התחברות" 401 'sign_in' -- -X POST -H "Origin: $MAIN_SITE" -H 'Content-Type: application/json' -d '{"action":"status"}' "$RIKI"
check "ריקי דוחה פנייה מאתר זר" 403 'origin' -- -X POST -H 'Origin: https://example.org' -H 'Content-Type: application/json' -d '{"action":"status"}' "$RIKI"

echo
if [ "${#failures[@]}" -eq 0 ]; then
  echo "הכול תקין: $passed בדיקות עברו."
  [ -n "$REPORT" ] && : > "$REPORT"
  exit 0
fi
echo "${#failures[@]} בדיקות נכשלו, $passed עברו:"
printf '  - %s\n' "${failures[@]}"
[ -n "$REPORT" ] && printf -- '- %s\n' "${failures[@]}" > "$REPORT"
exit 1
