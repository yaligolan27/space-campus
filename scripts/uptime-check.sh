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
#   האתר     העמודים המרכזיים חוזרים עם התוכן שלהם, בשתי הכתובות, והכותרת שמרחיקה מנועי חיפוש במקומה
#   לוח זמנים ה-API של לוח הזמנים עונה
#   כניסה    שירות ההתחברות של Supabase עונה
#   נתונים   בסיס הנתונים עונה, ולמבקר בלי התחברות הוא עונה "אין הרשאה" (ולא נתונים)
#   ריקי     השירות עונה, דורש התחברות, ודוחה פנייה מאתר זר
#
# יציאה 0 כשהכול תקין, 1 כשמשהו נכשל. עם --report נכתבת רשימת הכישלונות לקובץ (לדיווח ב-GitHub).
# משתני סביבה לבדיקה מקומית: UPTIME_SITES (רשימת כתובות, ברווחים), UPTIME_ATTEMPTS (ברירת מחדל 3), UPTIME_WAIT (שניות בין ניסיונות, 20).
set -uo pipefail
cd "$(dirname "$0")/.."

REPORT=""
[ "${1:-}" = "--report" ] && REPORT="${2:-}"
SITES="${UPTIME_SITES:-https://space-campus.vercel.app https://apollo-course-il.vercel.app}"
ATTEMPTS="${UPTIME_ATTEMPTS:-3}"
WAIT="${UPTIME_WAIT:-20}"
BACKEND="$(grep -o "https://[a-z0-9]*\.supabase\.co" admin/config.js | head -1)"
KEY="$(grep -o "sb_publishable_[A-Za-z0-9_-]*" admin/config.js | head -1)"
RIKI="$(grep -o 'https://[a-z0-9]*\.supabase\.co/functions/v1/riki' courses/apollo/riki.json | head -1)"
MAIN_SITE="${SITES%% *}"
[ -n "$BACKEND" ] && [ -n "$KEY" ] && [ -n "$RIKI" ] || { echo "לא נמצאו כתובת הבאקאנד, המפתח הציבורי או כתובת ריקי בקובצי ההגדרות" >&2; exit 2; }

tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
passed=0; failures=()

# one request: prints the status code, leaves the body in $tmp/body and the headers in $tmp/head ("000" = no answer at all)
ask() { : > "$tmp/body"; : > "$tmp/head"; curl -sS -L --max-time 30 -o "$tmp/body" -D "$tmp/head" -w '%{http_code}' "$@" 2>"$tmp/err" || true; }

# check NAME WANT_STATUS WANT_TEXT -- curl arguments
#   WANT_STATUS   one status, or several separated by | ; WANT_TEXT must appear in the body ("" = anything)
#   A check is asked up to $ATTEMPTS times, so a hiccup of a few seconds is not reported as a fault.
check() {
  local name="$1" want="$2" text="$3" got="" try; shift 4
  for try in $(seq 1 "$ATTEMPTS"); do
    got="$(ask "$@")"; got="${got: -3}"
    if [[ "|$want|" == *"|$got|"* ]] && { [ -z "$text" ] || grep -qF -- "$text" "$tmp/body"; }; then
      passed=$((passed + 1)); echo "  ✓ $name"; return 0
    fi
    [ "$try" -lt "$ATTEMPTS" ] && sleep "$WAIT"
  done
  local why="התקבל $got, ציפינו ל-$want"
  [ "$got" = "000" ] && why="אין תשובה ($(head -c 120 "$tmp/err" | tr '\n' ' '))"
  [[ "|$want|" == *"|$got|"* ]] && why="התשובה ($got) הגיעה בלי התוכן הצפוי"
  failures+=("$name: $why"); echo "  ✗ $name: $why"; return 1
}

echo "האתר"
for site in $SITES; do
  host="${site#https://}"
  # the address of the course (apollo-course-il) opens on the gate of the Apollo system; every other address opens on the campus
  case "$host" in
    apollo-course-il.*) check "$host · דף הבית (שער מערכת אפולו)" 200 'id="gate"' -- "$site/" ;;
    *)                  check "$host · דף הבית של הקמפוס" 200 '<base href="hub/">' -- "$site/" ;;
  esac
  check "$host · עמוד הקורס" 200 'id="course"' -- "$site/apollo/"
  check "$host · פרק לדוגמה (פרק 4)" 200 'id="article"' -- "$site/apollo/04-orbit-types/"
  check "$host · שער מערכת אפולו" 200 'id="gate"' -- "$site/apollo-system/"
  check "$host · לוח הזמנים" 200 'id="sched"' -- "$site/apollo-system/schedule/"
  check "$host · מערכת המפקדים" 200 'id="app"' -- "$site/apollo-system/staff/"
  check "$host · החשבון שלי" 200 'id="app"' -- "$site/account/"
  check "$host · לוח הבקרה" 200 'admin.js' -- "$site/admin/"
  check "$host · חבילות הקורס בקמפוס" 200 '"id": "apollo"' -- "$site/hub/packs/apollo/domain.json"
  check "$host · ה-API של לוח הזמנים" 200 '"ok":true' -- "$site/api/apollo-schedule/"
  # the site is not meant to be found by search engines: the header must stay
  got="$(ask "$site/apollo/")"
  if grep -qi '^x-robots-tag:.*noindex' "$tmp/head"; then passed=$((passed + 1)); echo "  ✓ $host · הכותרת שמרחיקה מנועי חיפוש"
  else failures+=("$host · הכותרת X-Robots-Tag: noindex חסרה"); echo "  ✗ $host · הכותרת X-Robots-Tag: noindex חסרה"; fi
done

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
