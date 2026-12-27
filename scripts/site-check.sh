#!/usr/bin/env bash
# כל בדיקות האתר בפקודה אחת, אותה פקודה במחשב ובבדיקה האוטומטית של כל PR (.github/workflows/site-check.yml).
#
#   scripts/site-check.sh fast        תחביר, בנייה, מבנה הפרקים ובדיקות הלוגיקה. בלי דפדפן ובלי בסיס נתונים, פחות מדקה.
#   scripts/site-check.sh browser     בדיקות בדפדפן אמיתי: עשן לכל פרק ומבחן, ניווט, ריקי, לוח הזמנים, עמוד הנחיתה, המתג בין העיצובים,
#                                     ומול בסיס נתונים מקומי: הרשמה, מערכת המפקדים, נוכחות, לוח הבקרה, תוצרי הפרקים וההתראה היומית.
#   scripts/site-check.sh             שניהם.
#   scripts/site-check.sh browser <חלק>  חלק אחד מבדיקות הדפדפן. ב-PR כל חלק רץ על מחשב אחר, וכולם במקביל. החלקים: PARTS למטה.
#
# מה צריך בשביל browser (הכול מקומי, שום דבר לא נוגע בענן):
#   - Playwright עם Chromium (בבדיקה האוטומטית: npm install --no-save playwright ואז npx playwright install chromium)
#   - Postgres מקומי. E2E_PG היא כתובת החיבור למסד הניהול שלו (ברירת מחדל postgresql://postgres:postgres@127.0.0.1:5432/postgres).
#     הסקריפט יוצר ומוחק שם מסד בשם campus_e2e, ולכן הוא מסרב לרוץ מול כתובת שאינה המחשב הזה.
#
# משתנים לצמצום הריצה:
#   SITE_CHECK_CHAPTERS="04-orbit-types 05-…"   בדיקת עשן רק לפרקים האלה (ברירת מחדל: כולם)
#   SITE_CHECK_SKIP_DB=1                         בלי הבדיקות שצריכות בסיס נתונים
#   SITE_CHECK_JOBS=3                            כמה פרקים נבדקים במקביל
set -euo pipefail
cd "$(dirname "$0")/.."

MODE="${1:-all}"
case "$MODE" in fast|browser|all) ;; *) echo "שימוש: scripts/site-check.sh [fast|browser|all]" >&2; exit 2 ;; esac
# חלקי הדפדפן, בערך שווים באורך. אותה רשימה בדיוק כתובת ב-matrix של site-check.yml (fast בודק ששום חלק לא נשכח שם).
PARTS="chapters-1 chapters-2 lessons sims-1 sims-2 sims-3 sims-4 screens pages maslul-learn maslul-campus maslul-system crawl db"
PART="${2:-}"
CRAWL_LEARNERS="newcomer,learner,owner"; CRAWL_COURSE="campus_commander,trainee"; CRAWL_STAFF="commander,admin"   # סוגי החשבונות של tools/e2e_crawl.mjs
MASLUL_LEARN="4,4b,5,5b,5c,5d,5e,5f,5g,5h,5i,5j"; MASLUL_CAMPUS="1,2,2b,3,6,6b,7,7b,8,8b,9,9b,11,12,13,14,15"; MASLUL_SYSTEM="10,10b,10c,10d,10e,16"         # הסעיפים של tools/e2e_maslul.mjs
[ -z "$PART" ] || { [ "$MODE" = browser ] && case " $PARTS " in *" $PART "*) ;; *) false ;; esac; } || { echo "אין חלק כזה: $PART. החלקים: $PARTS" >&2; exit 2; }
step() { printf '\n== %s ==\n' "$*"; }
last() { awk '/✗|^ *FAIL /{print; next} {l=$0} END{print l}'; }      # השורה האחרונה, ולפניה כל בדיקה שנכשלה: בלי השם שלה אי אפשר לדעת מהיומן מה קרה
started=$SECONDS

fast() {
  step "תחביר של כל הסקריפטים"
  local f
  for f in campus/*.js engine/*.js admin/*.js maslul/*.js hub/app.js server/*.mjs api/*.mjs tools/*.mjs tools/*.js; do node --check "$f"; done
  for f in maslul/companions/*.js; do node --input-type=module --check < "$f"; done
  for f in scripts/*.sh tools/*.sh; do bash -n "$f"; done
  python3 -m py_compile tools/*.py
  echo "תקין"

  step "הבדיקה המחולקת: כל חלק של הדפדפן רץ ב-PR, וכל סוג חשבון וכל סעיף נמצאים באחד החלקים"
  local want="part: [${PARTS// /, }]"
  grep -qF "$want" .github/workflows/site-check.yml || { echo "ב-site-check.yml צריך להיות: $want" >&2; exit 1; }
  node -e '
    const fs = require("fs"), roles = fs.readFileSync("tools/e2e_crawl.mjs", "utf8").match(/const ROLES = \{([\s\S]*?)\n\};/)[1].match(/^  \w+(?=:)/gm).map((x) => x.trim()).sort().join();
    const mine = process.argv.slice(1).join().split(",").sort().join();
    if (roles !== mine) { console.error("סוגי החשבונות ב-tools/e2e_crawl.mjs: " + roles + "\nובחלקים כאן: " + mine); process.exit(1); }' "$CRAWL_LEARNERS" "$CRAWL_COURSE" "$CRAWL_STAFF"
  node -e '
    const has = [...require("fs").readFileSync("tools/e2e_maslul.mjs", "utf8").matchAll(/^if \(on\(\x27(\w+)\x27/gm)].map((m) => m[1]).sort().join();
    const mine = process.argv.slice(1).join().split(",").sort().join();
    if (has !== mine) { console.error("הסעיפים ב-tools/e2e_maslul.mjs: " + has + "\nובחלקים כאן: " + mine); process.exit(1); }' "$MASLUL_LEARN" "$MASLUL_CAMPUS" "$MASLUL_SYSTEM"
  echo "תקין"

  step "בניית האתר מהמקורות"
  python3 tools/build.py > /dev/null        # האתר החי נבנה כך בכל פריסה. כישלון כאן היה מפרסם בשקט את הגרסה הישנה.
  bash tools/build_web.sh | tail -1
  if [ -n "$(git status --porcelain -- site 2>/dev/null)" ]; then
    # לא כישלון: האתר החי נבנה מחדש בכל פריסה. רק כדאי לדעת שהעותק השמור בריפו כבר לא תואם את המקורות.
    echo "::warning::התיקייה site/ שבריפו לא תואמת את המקורות. להריץ python3 tools/build.py ולשמור את התוצאה."
  fi

  step "מבנה הפרקים"
  local d
  for d in courses/*/chapters/*/; do python3 tools/validate_chapter.py "$d" > /tmp/validate.log 2>&1 || { cat /tmp/validate.log; echo "נכשל: $d"; exit 1; }; done
  echo "$(ls -d courses/*/chapters/*/ | wc -l) פרקים תקינים"

  step "לכל סרטון יש המילים שלו, באורך שלו: שורת הכתוביות בטלפון"
  python3 tools/film_words.py

  step "קטלוג הקורסים שבשרת תואם לתוכן"
  # נושא, שאלה או מבחן שנוספו או נמחקו בתוכן צריכים להגיע גם לשרת: python3 tools/build_catalog.py --migration
  # (docs/learning-model.md). שינוי של כותרת בלבד הוא אזהרה, לא כישלון.
  python3 tools/build_catalog.py --check

  step "מפתח התשובות של המבחנים שבשרת תואם לשאלות שבאתר"
  # רק למפתח שנטען בלי הסוד של בסיס הנתונים (supabase/exam-keys.json, docs/practice-exams.md): הוא לא מתעדכן לבד
  python3 tools/build_items.py --exams-check

  step "לוגיקה: שער הכניסה לחומרי הלימוד, לוח הזמנים, ריקי וההתראה היומית"
  node tools/test_gate.mjs | last
  node tools/test_schedule.mjs | last
  node tools/test_riki_logic.mjs | last
  node tools/test_riki_auth.mjs | last
  node tools/test_voice.mjs | last
  node tools/test_account.mjs | last
  node tools/test_notice.mjs | last

  step "מגע וזכוכית: גיליונות העיצוב של הקמפוס"
  node tools/test_touch.mjs | last

  step "שם אחד לכל פונקציה ולכל אנימציה: שניים באותו שם מתחברים ב-git בלי סימן, ורק האחרון עובד"
  node tools/test_names.mjs | last

  step "השמיים של הלומד: קבוצת כוכבים לכל קורס, וכוכב לכל פרק"
  node tools/test_sky.mjs | last

  step "הנוסחאות: רווחים, סוגריים ומינוס כמו בספר לימוד"
  python3 tools/formulas.py

  step "הפיד הציבורי של פודקאסט הקורס (לספוטיפיי): כתובות, פרקים, XML תקין, הפניה לקובץ"
  node tools/test_podcast_feed.mjs | last

  step "שכבת העיצוב החדש (עמוד החשבון): כל כלל שלה חל רק על עמוד בעיצוב החדש, והעמודים הקודמים נשארים כמו שהם"
  python3 tools/maslul_recolor.py --check
}

pids=(); logs=""
# stops only the two local servers this script started; the logs and screenshots are kept when something failed
cleanup() { local code=$? p; for p in "${pids[@]:-}"; do [ -n "$p" ] && kill "$p" 2>/dev/null || true; done
  if [ "$code" -eq 0 ]; then [ -n "$logs" ] && rm -rf "$logs"; elif [ -n "$logs" ]; then echo "יומנים וצילומי מסך: $logs" >&2; fi; return 0; }
trap cleanup EXIT

fresh_db() {   # a brand-new local database with every migration and one made-up admin invitation
  psql "$E2E_PG" -q -v ON_ERROR_STOP=1 -c "drop database if exists campus_e2e with (force)" -c "create database campus_e2e" > /dev/null
  psql "$E2E_DB" -q -v ON_ERROR_STOP=1 -f supabase/tests/supabase_stub.sql > /dev/null
  SUPABASE_DB_URL="$E2E_DB" scripts/db-deploy.sh | tail -1
  psql "$E2E_DB" -q -v ON_ERROR_STOP=1 -c "insert into campus.invites (email, role) values ('yahli@example.com','admin')"
}

# $1: איזה פרק לוקחים מכל זוג (0 או 1). כך שני חצאים שווים, גם כשמצטרף קורס חדש
smoke() {
  step "בדיקת עשן לכל פרק: כל סימולציה, כל שאלה, כל מבחן נושא (חצי $(($1 + 1)) מתוך 2)"
  # every chapter of every course (<course>/<slug>); SITE_CHECK_CHAPTERS may name slugs of Apollo alone
  local chapters="${SITE_CHECK_CHAPTERS:-$(cd courses && for d in */chapters/*/; do [ -f "$d/chapter.json" ] && echo "${d%/}"; done | sed 's#/chapters/#/#')}"
  # shellcheck disable=SC2086
  chapters="$(printf '%s\n' $chapters | awk -v half="$1" 'NR % 2 == half')"
  [ -n "$chapters" ] || { echo "(אין פרקים בחצי הזה)"; return; }
  # shellcheck disable=SC2086
  printf '%s\n' $chapters | xargs -P "${SITE_CHECK_JOBS:-3}" -I{} sh -c \
    'case "$1" in */*) c="${1%%/*}"; s="${1#*/}";; *) c=apollo; s="$1";; esac
     if node tools/smoke_test.js "$s" --course "$c" --no-shots > "$0/$c-$s.log" 2>&1; then tail -2 "$0/$c-$s.log" | head -1; else echo "נכשל: $1"; cat "$0/$c-$s.log"; exit 255; fi' "$logs" {}
}
part_chapters_1() { smoke 0; }
part_chapters_2() { smoke 1; }

part_lessons() {
  step "הבחירות של מי שכתב את הפרק: כל אתגר, משימה ומפת מושגים במסך השיעור, במחשב ובטלפון"
  node tools/e2e_guide.mjs --shots "$logs/guide" > "$logs/guide.log" 2>&1 || { cat "$logs/guide.log"; exit 1; }
  tail -1 "$logs/guide.log"

  step "מבחני החלקים"
  node tools/smoke_exam.js | last

  step "כל נוסחה וכל שם בתוך משפט בעברית נקראים בכיוון הנכון, בכל הטקסטים של כל הקורסים"
  node tools/e2e_order.mjs | last

  step "הסרטונים של הנדסת חלל: כל סרטון עוד נפתח, וכל הדגמה של הפרק שמופיעה בו עוד מצוירת"
  node tools/video/film/ready.js | last
}

# $1: איזה רבע (1 עד 4). הפלט נכתב ליומן תוך כדי הריצה: ריצה שנעצרה באמצע אומרת עד לאן הגיעה
sims() {
  step "כל הדגמה, בכל מצב שהשיעור מראה אותה, בטלפון, בטלפון ששוכב על הצד, בטאבלט ובמחשב: היא מופיעה, אף מילה לא נחתכת ולא עולה על אחרת (רבע $1 מתוך 4)"
  node tools/e2e_sims.mjs --part "$1/4" --shots "$logs/sims" 2>&1
}
part_sims_1() { sims 1; }
part_sims_2() { sims 2; }
part_sims_3() { sims 3; }
part_sims_4() { sims 4; }

part_screens() {
  step "צלילים ואפקטים: מתג ההשתקה, תשובה נכונה ושגויה, סיום נושא, חזרה יומית, מבחן, הפחתת תנועה, כל רוחב"
  node tools/e2e_fx.mjs > "$logs/fx.log" 2>&1 || { cat "$logs/fx.log"; exit 1; }
  tail -1 "$logs/fx.log"

  step "קמפוס של קורסים רבים: קורס שני לדוגמה נבנה בכלים של קורס חדש, ומופיע לצד אפולו עם מפה, פרקים ותרגול יומי משותף"
  node tools/e2e_courses.mjs > "$logs/courses.log" 2>&1 || { cat "$logs/courses.log"; exit 1; }
  tail -1 "$logs/courses.log"

  step "מעטפת הקמפוס: הקורסים, תרגול יומי, ההתקדמות שלי, ההגדרות, הפניות ומסכי הניהול לפי הרשאה"
  node tools/e2e_campus.mjs --shots "$logs/campus" > "$logs/campus.log" 2>&1 || { cat "$logs/campus.log"; exit 1; }
  tail -1 "$logs/campus.log"

  step "ההתקדמות בקורסים הדיגיטליים והחשבון: שני מכשירים של לומד אחד, חשבון אחר באותו דפדפן, התקציר שמנהל/ת רואה"
  node tools/e2e_record.mjs > "$logs/record.log" 2>&1 || { cat "$logs/record.log"; exit 1; }
  tail -1 "$logs/record.log"

  step "גרסה חדשה של האתר: לשונית פתוחה נטענת מחדש במעבר המסך הבא, אף פעם לא באמצע שיעור"
  node tools/e2e_fresh.mjs > "$logs/fresh.log" 2>&1 || { cat "$logs/fresh.log"; exit 1; }
  tail -1 "$logs/fresh.log"
}

part_pages() {
  step "שער הכניסה: מבקר לא רואה חומרי לימוד, ומי שנרשם מגיע לעמוד שביקש"
  node tools/e2e_gate.mjs --shots "$logs/gate" | last

  step "הניווט, לכל סוג חשבון ובכל רוחב מסך"
  node tools/e2e_nav.mjs --shots "$logs/nav" | last

  step "ריקי: מי מורשה לדבר עם השירות"
  node tools/e2e_riki_page.mjs --shots "$logs/riki" | last

  step "לוח הזמנים: מה רואה חניך ומה רואה הסגל"
  node tools/e2e_schedule_layers.mjs --shots "$logs/sched" | last

  step "עמוד הכניסה: מחשב ונייד, התמונה שזזה והתמונה העומדת, בלי קורסים בשמם, וכפתורי הכניסה"
  node tools/e2e_landing.mjs --shots "$logs/landing" > "$logs/landing.log" 2>&1 || { cat "$logs/landing.log"; exit 1; }
  tail -1 "$logs/landing.log"

  step "אתר אחד: הכתובת הראשית בעיצוב החדש, הגרסה הקודמת בכתובת משלה, בלי מתג ובלי מעבר ביניהן"
  node tools/e2e_one_site.mjs --shots "$logs/ui" > "$logs/ui.log" 2>&1 || { cat "$logs/ui.log"; exit 1; }
  tail -1 "$logs/ui.log"
}

# $1: הסעיפים (הרשימה המלאה בראש tools/e2e_maslul.mjs), $2: מה הם בודקים
maslul() {
  step "הקמפוס והמערכת, כמו שלומד עובר בהם: $2"
  node tools/e2e_maslul.mjs --only "$1" --shots "$logs/maslul" > "$logs/maslul.log" 2>&1 || { cat "$logs/maslul.log"; exit 1; }
  tail -1 "$logs/maslul.log"
}
part_maslul_learn() {
  maslul "$MASLUL_LEARN" "קורס, ונושא מהשער ועד הבוחן, בכל צעד של כל פרק"
  crawl "learner,admin" light
}
part_maslul_campus() {
  maslul "$MASLUL_CAMPUS" "הבית, המבחן, התרגול היומי, המראה, טלפון ואייפון, ו-18 רוחבי מסך"

  step "ריקי וגבאי על המסכים: מתי הם שם ומתי לא, לחיצה תמיד מגיעה לכפתור, והמתג בהגדרות"
  node tools/e2e_friends.mjs --shots "$logs/friends" > "$logs/friends.log" 2>&1 || { cat "$logs/friends.log"; exit 1; }
  tail -1 "$logs/friends.log"
}

# $1: סוגי החשבונות, $2: light במצב הבהיר (בלי $2: חשוך, כמו למי שלא בחר)
crawl() {
  local look=(); [ "${2:-}" != light ] || look=(--look '{"m":"light"}')
  step "כל האתר כמו משתמש ($1${2:+, במצב הבהיר}): כל מסך לכל סוג חשבון, במחשב ובטלפון. תפריט בכל מסך, כל מילה נקראת, בלי יציאה לגרסה הקודמת, בלי ציור מחדש מעצמו"
  node tools/e2e_crawl.mjs --quick --roles "$1" ${look[@]+"${look[@]}"} --shots "$logs/crawl" > "$logs/crawl.log" 2>&1 || { cat "$logs/crawl.log"; exit 1; }
  tail -1 "$logs/crawl.log"
}

part_maslul_system() {
  maslul "$MASLUL_SYSTEM" "מערכת הקורס הפרונטלי, לוח הזמנים, הנוכחות, התרגול, ההתקדמות וריקי"
  crawl "$CRAWL_COURSE"
  crawl trainee light
}
part_crawl() { crawl "$CRAWL_LEARNERS"; crawl "$CRAWL_STAFF"; }

part_db() {
  if [ -n "${SITE_CHECK_SKIP_DB:-}" ]; then echo; echo "(הבדיקות מול בסיס נתונים דולגו)"; return; fi

  E2E_PG="${E2E_PG:-postgresql://postgres:postgres@127.0.0.1:5432/postgres}"
  case "$E2E_PG" in
    *@127.0.0.1:*|*@127.0.0.1/*|*@localhost:*|*@localhost/*) ;;
    *) echo "E2E_PG חייב להצביע על Postgres במחשב הזה (127.0.0.1 או localhost). הבדיקה יוצרת ומוחקת מסד נתונים." >&2; exit 2 ;;
  esac
  export E2E_DB="${E2E_PG%/*}/campus_e2e"

  step "הרשמה, בקשות הצטרפות, מערכת המפקדים ונוכחות (בסיס נתונים מקומי, אנשים בדויים)"
  fresh_db
  node tools/dev_backend.mjs --db "$E2E_DB" --port 8788 > "$logs/backend.log" 2>&1 & pids+=($!)
  node tools/dev_server.mjs dist --port 8787 > "$logs/server.log" 2>&1 & pids+=($!)
  local i; for i in $(seq 1 40); do curl -s -o /dev/null http://127.0.0.1:8787/ && curl -s -o /dev/null http://127.0.0.1:8788/ && break; sleep 0.5; done
  node tools/e2e_accounts.mjs --shots "$logs/accounts" > "$logs/accounts.log" 2>&1 || { cat "$logs/accounts.log"; exit 1; }
  tail -1 "$logs/accounts.log"

  step "שם משתמש וסיסמה, לצד Google: פתיחת חשבון, כניסה, החלפה ואיפוס של סיסמה, ומה נדחה"
  fresh_db
  node tools/e2e_username.mjs --shots "$logs/username" > "$logs/username.log" 2>&1 || { cat "$logs/username.log"; exit 1; }
  tail -1 "$logs/username.log"

  step "הקמפוס מול בסיס הנתונים: פניות, אישור חשבונות, אחראי קורס, הזמנות לקורס, עריכת הפרטים, מנהלים, קישור הזמנה וההתקדמות שעוברת בין מכשירים"
  fresh_db
  node tools/e2e_campus_db.mjs --shots "$logs/campus-db" > "$logs/campus-db.log" 2>&1 || { cat "$logs/campus-db.log"; exit 1; }
  tail -1 "$logs/campus-db.log"

  step "לוח הבקרה: מה רואה כל תפקיד"
  fresh_db
  node tools/e2e_dashboard.mjs --shots "$logs/dashboard" > "$logs/dashboard.log" 2>&1 || { cat "$logs/dashboard.log"; exit 1; }
  tail -1 "$logs/dashboard.log"

  step "תוצרי הפרקים: מסך ההעלאה, הנגן והמצגת בפרק, ומי מקבל קובץ"
  fresh_db
  node tools/e2e_media.mjs --shots "$logs/media" > "$logs/media.log" 2>&1 || { cat "$logs/media.log"; exit 1; }
  tail -1 "$logs/media.log"

  step "מבחנים בשליטת הסגל: נעול עד שפותחים, ניסיון אחד, מועד ב מהמפקד, סגירה"
  fresh_db
  node tools/e2e_exam_control.mjs --db "$E2E_DB" --shots "$logs/exam-control" > "$logs/exam-control.log" 2>&1 || { cat "$logs/exam-control.log"; exit 1; }
  tail -1 "$logs/exam-control.log"

  step "ההתראה היומית על התרגול: הדלקה וכיבוי, מה מופיע על המכשיר ולאן הוא מוביל, ומה רואים באייפון ובמי שחסם"
  fresh_db
  node tools/e2e_notice.mjs --db "$E2E_DB" --shots "$logs/notice" > "$logs/notice.log" 2>&1 || { cat "$logs/notice.log"; exit 1; }
  tail -1 "$logs/notice.log"

  # האתר נבנה שוב כשכל המבחנים נבדקים בשרת (בלי מפתח תשובות בדף), ואחר כך חוזר למה שבריפו
  step "בדיקה בשרת: מבחן תרגול של נושא, מבחן פרק עם טעינה מחדש באמצע, ומבחן חלק"
  fresh_db
  CAMPUS_GRADING=server bash tools/build_web.sh > "$logs/build-server.log" 2>&1 || { cat "$logs/build-server.log"; exit 1; }
  python3 tools/build.py > /dev/null
  node tools/e2e_grading.mjs --db "$E2E_DB" --shots "$logs/grading" > "$logs/grading.log" 2>&1 || { cat "$logs/grading.log"; exit 1; }
  tail -1 "$logs/grading.log"
  bash tools/build_web.sh > /dev/null
}

browser() {
  [ -d dist ] || { echo "אין dist/. להריץ קודם scripts/site-check.sh fast" >&2; exit 2; }
  (cd tools && node -e "require('playwright')") 2>/dev/null || { echo "Playwright לא מותקן (npm install --no-save playwright && npx playwright install chromium)" >&2; exit 2; }
  logs="$(mktemp -d)"

  local part; for part in ${PART:-$PARTS}; do "part_${part//-/_}"; done
}

[ "$MODE" = "browser" ] || fast
[ "$MODE" = "fast" ] || browser
printf '\nכל הבדיקות עברו (%s שניות).\n' "$((SECONDS - started))"
