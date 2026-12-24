#!/usr/bin/env bash
# בדיקה מקצה לקצה של הגיבוי החיצוני: scripts/db-backup.sh יוצר קובץ מוצפן מבסיס נתונים עם נתונים מומצאים,
# ו-scripts/db-restore.sh מחזיר אותו לבסיס נתונים חדש וריק. נבדק שהכול חזר, שמה שלא אמור לצאת לא יצא,
# ושבלי הסיסמה הנכונה אין גיבוי ואין החזרה.
#
# רץ רק מול Postgres מקומי וזמני (127.0.0.1 או localhost), ויוצר בו שני בסיסי נתונים לבדיקה שנמחקים בסוף.
# שימוש:  tools/test_db_backup.sh [postgresql://postgres:postgres@127.0.0.1:5432/postgres]
# כל שם, מייל ומספר בקובץ הזה מומצאים.
set -euo pipefail
cd "$(dirname "$0")/.."
ADMIN=${1:-postgresql://postgres:postgres@127.0.0.1:5432/postgres}
case "$ADMIN" in
  *@127.0.0.1:*|*@localhost:*|*@127.0.0.1/*|*@localhost/*) ;;
  *) echo "הבדיקה רצה רק מול Postgres מקומי" >&2; exit 1 ;;
esac
BASE=${ADMIN%/*}
SRC="$BASE/campus_bk_src"; DST="$BASE/campus_bk_dst"
PASS_OK='correct horse battery staple 2026'       # סיסמת בדיקה, לא סוד
tmp=$(mktemp -d)
pass=0; fail=0
ok() { if [ "$1" = "$2" ]; then pass=$((pass + 1)); else fail=$((fail + 1)); echo "  ✗ $3 (ציפיתי ל-'$2', קיבלתי '$1')"; fi; }
q() { psql "$1" -v ON_ERROR_STOP=1 -q -X -At -c "$2"; }
drop_dbs() { psql "$ADMIN" -q -X -c "drop database if exists campus_bk_src" -c "drop database if exists campus_bk_dst" >/dev/null 2>&1 || true; }
cleanup() { drop_dbs; rm -rf "$tmp"; }
trap cleanup EXIT

# כמו פרויקט Supabase: התפקידים, טבלת המשתמשים וטבלת הזהויות (עם עמודה מחושבת, כמו במקור)
empty_project() {
  psql "$ADMIN" -q -X -v ON_ERROR_STOP=1 -c "create database $1" >/dev/null
  psql "$BASE/$1" -q -X -v ON_ERROR_STOP=1 -f supabase/tests/supabase_stub.sql >/dev/null
  q "$BASE/$1" "create table auth.identities (
      provider_id text not null, user_id uuid not null references auth.users (id) on delete cascade,
      identity_data jsonb not null, provider text not null,
      email text generated always as (lower((identity_data ->> 'email'::text))) stored,
      id uuid primary key default gen_random_uuid(), unique (provider_id, provider))" >/dev/null
}

drop_dbs
echo "1. בסיס נתונים מקור, עם כל המיגרציות ונתונים מומצאים"
empty_project campus_bk_src
SUPABASE_DB_URL="$SRC" scripts/db-deploy.sh >/dev/null
psql "$SRC" -q -X -v ON_ERROR_STOP=1 -o /dev/null <<'SQL'
insert into auth.users (id, email, raw_user_meta_data) values
  ('b2000000-0000-4000-8000-000000000001', 'noa.backup@example.com', '{"full_name": "נועה לוי"}'),
  ('b2000000-0000-4000-8000-000000000002', 'omer.backup@example.com', '{"full_name": "עומר כהן"}');
insert into auth.identities (provider_id, user_id, identity_data, provider)
  select 'g-' || right(id::text, 1), id, jsonb_build_object('email', email, 'sub', 'g-' || right(id::text, 1)), 'google' from auth.users;
set session_replication_role = replica;
update campus.profiles set status = 'active', role = 'admin', registered_at = now() where id = 'b2000000-0000-4000-8000-000000000001';
insert into campus.cohorts (id, name, course_id) values ('cb200000-0000-4000-8000-000000000001', 'מחזור בדיקת הגיבוי החיצוני', 'apollo');
insert into campus.enrollments (id, user_id, cohort_id, status) values
  ('eb200000-0000-4000-8000-000000000001', 'b2000000-0000-4000-8000-000000000002', 'cb200000-0000-4000-8000-000000000001', 'approved');
insert into campus.attendance (enrollment_id, day, status, source) values ('eb200000-0000-4000-8000-000000000001', current_date, 'present', 'self');
insert into campus.user_state (user_id, key, value) values
  ('b2000000-0000-4000-8000-000000000002', 'campus:apollo-01:exam', '{"score": 0.85, "note": "עברית \"במירכאות\""}'),
  ('b2000000-0000-4000-8000-000000000002', 'campus:null-value', 'null');
insert into campus_private.geofences (cohort_id, lat, lng, radius_m) values ('cb200000-0000-4000-8000-000000000001', 12.3456789, 98.7654321, 300);
insert into campus_private.notice_devices (user_id, endpoint, p256dh, auth, site) values
  ('b2000000-0000-4000-8000-000000000002', 'https://web.push.apple.com/backup-test', repeat('A', 87), repeat('B', 22), 'https://space-campus.vercel.app');
set session_replication_role = origin;
select campus_private.backup_take('test');
SQL

echo "2. בלי סיסמה טובה אין גיבוי"
if SUPABASE_DB_URL="$SRC" BACKUP_PASSPHRASE='short' scripts/db-backup.sh "$tmp/out" >/dev/null 2>&1; then r=ran; else r=refused; fi
ok "$r" refused "סיסמה קצרה: הסקריפט מסרב"
if SUPABASE_DB_URL="$SRC" BACKUP_PASSPHRASE='' scripts/db-backup.sh "$tmp/out" >/dev/null 2>&1; then r=ran; else r=refused; fi
ok "$r" refused "בלי סיסמה: הסקריפט מסרב"
ok "$(find "$tmp" -type f | wc -l | tr -d ' ')" 0 "כשהסקריפט מסרב, לא נוצר אף קובץ"

echo "3. גיבוי מוצפן"
touch "$tmp/before-backup"
SUPABASE_DB_URL="$SRC" BACKUP_PASSPHRASE="$PASS_OK" scripts/db-backup.sh "$tmp/out" > "$tmp/backup.log" 2>&1 || { cat "$tmp/backup.log"; exit 1; }
file=$(ls "$tmp"/out/campus-backup-*.tar.gpg)
ok "$(ls "$tmp/out" | wc -l | tr -d ' ')" 1 "נוצר קובץ אחד בלבד, המוצפן"
ok "$(grep -c -a -e 'backup@example.com' -e 'PGDMP' -e '12.3456789' -e 'campus.dump' "$file" || true)" 0 "בקובץ אין טקסט קריא: לא מיילים, לא שמות קבצים, לא תוכן"
ok "$(GNUPGHOME=$tmp/gh gpg --homedir "$tmp/gh" --batch --list-packets --pinentry-mode loopback --passphrase 'x' "$file" 2>&1 | grep -c 'cipher 9' || true)" 1 "ההצפנה היא AES-256"
ok "$(grep -c -e 'example.com' -e 'נועה' -e "$PASS_OK" "$tmp/backup.log" || true)" 0 "היומן של הריצה לא מכיל מיילים, שמות או את הסיסמה"
ok "$(find "${TMPDIR:-/tmp}" -maxdepth 4 -newer "$tmp/before-backup" \( -name 'campus.dump' -o -name 'auth.dump' -o -name 'manifest.txt' \) 2>/dev/null | wc -l | tr -d ' ')" 0 "לא נשאר קובץ לא מוצפן אחרי הריצה"

echo "4. החזרה לפרויקט חדש וריק"
empty_project campus_bk_dst
if RESTORE_DB_URL="$DST" BACKUP_PASSPHRASE='the wrong passphrase, 26 chars' scripts/db-restore.sh "$file" >/dev/null 2>&1; then r=ran; else r=refused; fi
ok "$r" refused "סיסמה שגויה: ההחזרה נעצרת"
ok "$(q "$DST" "select count(*) from pg_namespace where nspname like 'campus%'")" 0 "ואחרי סיסמה שגויה היעד נשאר ריק"
RESTORE_DB_URL="$DST" BACKUP_PASSPHRASE="$PASS_OK" scripts/db-restore.sh "$file" > "$tmp/restore.log" 2>&1 || { cat "$tmp/restore.log"; exit 1; }

# כל טבלה: אותו תוכן בדיוק בשני הצדדים (חוץ ממיקום הבסיס, מהמכשירים של ההתראה היומית ומהעותקים היומיים, שלא יוצאים בכוונה)
fp="select coalesce(string_agg(tbl || '=' || h, ' ' order by tbl), '') from (
      select format('%s.%s', n.nspname, c.relname) as tbl,
             md5((xpath('/row/j/text()', query_to_xml(format('select coalesce(jsonb_agg(to_jsonb(x) order by to_jsonb(x)::text), ''[]'')::text as j from %I.%I x', n.nspname, c.relname), false, true, '')))[1]::text) as h
      from pg_class c join pg_namespace n on n.oid = c.relnamespace
      where c.relkind = 'r' and (n.nspname in ('campus', 'campus_private', 'campus_meta') or (n.nspname = 'auth' and c.relname in ('users', 'identities')))
        and not (n.nspname = 'campus_private' and (c.relname = 'geofences' or c.relname like 'notice\\_%'))) t"
ok "$(q "$DST" "$fp")" "$(q "$SRC" "$fp")" "כל הטבלאות חזרו עם אותו תוכן בדיוק"
ok "$(q "$DST" "select count(*) from campus.user_state")" 2 "ההתקדמות חזרה"
ok "$(q "$DST" "select value #>> '{note}' from campus.user_state where key = 'campus:apollo-01:exam'")" 'עברית "במירכאות"' "עברית ומירכאות חזרו כמו שהיו"
ok "$(q "$SRC" "select count(*) from campus_private.geofences")/$(q "$DST" "select count(*) from campus_private.geofences")" "1/0" "מיקום הבסיס נשאר במקור ולא יצא לגיבוי"
ok "$(q "$SRC" "select count(*) from campus_private.notice_devices")/$(q "$DST" "select count(*) from campus_private.notice_devices")" "1/0" "המכשירים של ההתראה היומית נשארו במקור ולא יצאו לגיבוי"
ok "$(q "$DST" "select string_agg(reason, ',') from campus_backup.snapshots")" "after-restore" "העותקים היומיים של המקור לא יצאו, ונלקח עותק ראשון ביעד"
ok "$(q "$DST" "select has_function_privilege('authenticated', 'campus.admin_backup_status()', 'execute')::int || '/' || has_table_privilege('anon', 'campus_backup.snapshots', 'select')::int || '/' || has_table_privilege('authenticated', 'campus.profiles', 'select')::int")" "1/0/1" "ההרשאות חזרו כמו שהיו"
ok "$(q "$DST" "select string_agg(relrowsecurity::int::text, '' order by relname) from pg_class where relnamespace = 'campus'::regnamespace and relname in ('profiles', 'user_state', 'enrollments')")" "111" "ההגנה על השורות (RLS) חזרה דלוקה"
ok "$(q "$DST" "select count(*) from pg_policies where schemaname = 'campus'")" "$(q "$SRC" "select count(*) from pg_policies where schemaname = 'campus'")" "כל כללי הגישה חזרו"
ok "$(q "$DST" "select count(*) from pg_proc where pronamespace in ('campus'::regnamespace, 'campus_private'::regnamespace)")" "$(q "$SRC" "select count(*) from pg_proc where pronamespace in ('campus'::regnamespace, 'campus_private'::regnamespace)")" "כל הפונקציות חזרו"
q "$DST" "insert into auth.users (id, email, raw_user_meta_data) values ('b2000000-0000-4000-8000-000000000009', 'new.backup@example.com', '{\"full_name\": \"חדש\"}')" >/dev/null
ok "$(q "$DST" "select status from campus.profiles where id = 'b2000000-0000-4000-8000-000000000009'")" pending "הרשמה חדשה ביעד יוצרת פרופיל"
ok "$(q "$DST" "select (campus_private.backup_restore((select max(id) from campus_backup.snapshots)) ->> 'applied')")" false "הגיבוי היומי עובד גם ביעד"

echo "5. ההחזרה מסרבת לרוץ על בסיס נתונים שכבר יש בו קמפוס"
if RESTORE_DB_URL="$DST" BACKUP_PASSPHRASE="$PASS_OK" scripts/db-restore.sh "$file" >"$tmp/again.log" 2>&1; then r=ran; else r=refused; fi
ok "$r/$(grep -c 'כבר יש סכמות של הקמפוס' "$tmp/again.log" || true)" refused/1 "יעד לא ריק: ההחזרה מסרבת מראש, עם הסבר"
if RESTORE_DB_URL="$SRC" BACKUP_PASSPHRASE="$PASS_OK" scripts/db-restore.sh "$file" >"$tmp/again.log" 2>&1; then r=ran; else r=refused; fi
ok "$r/$(grep -c 'כבר יש סכמות של הקמפוס' "$tmp/again.log" || true)" refused/1 "המקור עצמו: ההחזרה מסרבת מראש, עם הסבר"
ok "$(q "$SRC" "select count(*) from campus.user_state")" 2 "והמקור לא השתנה"

echo
if [ "$fail" -gt 0 ]; then echo "$pass עברו, $fail נכשלו"; exit 1; fi
echo "ALL OFFSITE BACKUP TESTS PASSED ($pass)"
