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

shopt -s nullglob
count=0
for f in supabase/migrations/*.sql; do
  base=$(basename "$f" .sql)
  version=${base%%_*}
  name=${base#*_}
  if grep -qx "$version" <<<"$applied"; then
    continue
  fi
  echo "מריץ $base ..."
  "${PSQL[@]}" -1 -f "$f" \
    -c "insert into campus_meta.applied_migrations (version, name) values ('$version', '$name')"
  count=$((count + 1))
done
echo "סיום: $count מיגרציות חדשות."
