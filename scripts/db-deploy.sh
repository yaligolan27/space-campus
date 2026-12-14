#!/usr/bin/env bash
# מריץ על בסיס הנתונים בענן כל מיגרציה מ-supabase/migrations שעוד לא רצה.
# המעקב נשמר בטבלה campus_meta.applied_migrations, כך שזה עובד גם בפרויקט Supabase משותף.
# שימוש: SUPABASE_DB_URL='postgresql://...' scripts/db-deploy.sh
set -euo pipefail
: "${SUPABASE_DB_URL:?צריך להגדיר SUPABASE_DB_URL}"
cd "$(dirname "$0")/.."

PSQL=(psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -q -X)

"${PSQL[@]}" -c "create schema if not exists campus_meta;
  create table if not exists campus_meta.applied_migrations (
    version text primary key, name text not null, applied_at timestamptz not null default now());
  revoke all on schema campus_meta from public;"

applied=$("${PSQL[@]}" -At -c "select version from campus_meta.applied_migrations")

# לפני עדכון מבנה ראשון בריצה: עותק של כל הנתונים (campus_private.backup_take), כדי שאפשר יהיה להחזיר אם העדכון ישתבש.
# בבסיס נתונים שעוד אין בו את מנגנון הגיבוי (לפני המיגרציה 20261214020000) אין מה לקחת, וממשיכים.
snapshot_once() {
  [ -z "${snapshot_done:-}" ] || return 0
  snapshot_done=1
  if [ "$("${PSQL[@]}" -At -c "select to_regprocedure('campus_private.backup_take(text)') is not null")" = "t" ]; then
    echo "עותק גיבוי לפני העדכון: מספר $("${PSQL[@]}" -At -c "select campus_private.backup_take('before:$1')")"
  fi
}

shopt -s nullglob
count=0
for f in supabase/migrations/*.sql; do
  base=$(basename "$f" .sql)
  version=${base%%_*}
  name=${base#*_}
  if grep -qx "$version" <<<"$applied"; then
    continue
  fi
  snapshot_once "$version"
  echo "מריץ $base ..."
  "${PSQL[@]}" -1 -f "$f" \
    -c "insert into campus_meta.applied_migrations (version, name) values ('$version', '$name')"
  count=$((count + 1))
done
echo "סיום: $count מיגרציות חדשות."

# מפתח התשובות של מבחני התרגול והמבחנים, לבדיקה בשרת (docs/practice-exams.md). לא במיגרציה: נבנה מקובצי הפרקים בכל
# עדכון, כך שהשרת בודק תמיד לפי אותו תוכן שבאתר. מה שלא השתנה לא נוגעים בו.
# טעינה שנדחתה (מטען ריק, שאלה פגומה, או יותר מחצי מהשאלות נעלמות) עוצרת את הפריסה באדום, כדי שמישהו יסתכל.
if [ "$("${PSQL[@]}" -At -c "select to_regprocedure('campus_private.items_apply(jsonb, boolean)') is not null")" = "t" ]; then
  if command -v python3 >/dev/null; then
    keys_sql=$(python3 tools/build_items.py --sql) || { echo "שגיאה: לא הצלחתי לבנות את מפתח התשובות." >&2; exit 1; }
    keys_out=$(printf '%s' "$keys_sql" | "${PSQL[@]}" -At -1 -f -) || { echo "שגיאה: מפתח התשובות לא נטען (ראו למעלה). שום דבר בו לא השתנה." >&2; exit 1; }
    echo "מפתח התשובות: $keys_out"
  else
    echo "אזהרה: אין python3, מפתח התשובות לא עודכן." >&2
  fi
fi
