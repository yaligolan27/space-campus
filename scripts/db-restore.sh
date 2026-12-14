#!/usr/bin/env bash
# מחזיר גיבוי חיצוני (campus-backup-*.tar.gpg, שנוצר ב-scripts/db-backup.sh) אל פרויקט Supabase חדש וריק.
# זה המסלול למקרה שהפרויקט כולו אבד. למחיקה בטעות של משתמש או של שורות יש דרך פשוטה יותר, בלי הקובץ הזה:
# campus_private.backup_restore() מתוך העותקים היומיים. ראו docs/backup.md.
#
# הסקריפט מסרב לרוץ מול בסיס נתונים שכבר יש בו קמפוס או משתמשים, כדי שלא ידרוס פרויקט חי בטעות.
#
# שימוש:  RESTORE_DB_URL='postgresql://...' BACKUP_PASSPHRASE='...' scripts/db-restore.sh campus-backup-YYYYMMDD-HHMM.tar.gpg
set -euo pipefail
: "${RESTORE_DB_URL:?צריך להגדיר RESTORE_DB_URL (הפרויקט החדש והריק שאליו מחזירים)}"
: "${BACKUP_PASSPHRASE:?צריך להגדיר BACKUP_PASSPHRASE}"
file=${1:?שימוש: scripts/db-restore.sh <קובץ הגיבוי>}
[ -s "$file" ] || { echo "הקובץ $file לא קיים או ריק" >&2; exit 1; }
for tool in pg_restore psql gpg tar; do
  command -v "$tool" >/dev/null || { echo "חסר הכלי $tool" >&2; exit 1; }
done

PSQL=(psql "$RESTORE_DB_URL" -v ON_ERROR_STOP=1 -q -X -At)

taken=$("${PSQL[@]}" -c "select count(*) from pg_catalog.pg_namespace where nspname in ('campus', 'campus_private', 'campus_meta', 'campus_backup')")
if [ "$taken" != "0" ]; then
  echo "ביעד כבר יש סכמות של הקמפוס. ההחזרה מיועדת לפרויקט חדש וריק, ולא נגעתי בדבר." >&2
  exit 1
fi
users=$("${PSQL[@]}" -c "select count(*) from auth.users")
if [ "$users" != "0" ]; then
  echo "ביעד כבר יש $users משתמשים. ההחזרה מיועדת לפרויקט חדש וריק, ולא נגעתי בדבר." >&2
  exit 1
fi

umask 077
work=$(mktemp -d)
export GNUPGHOME="$work/gnupg"
cleanup() { gpgconf --kill gpg-agent >/dev/null 2>&1 || true; rm -rf "$work"; }
trap cleanup EXIT
mkdir -p "$GNUPGHOME" "$work/plain"

if ! gpg --batch --quiet --pinentry-mode loopback --passphrase-fd 3 --decrypt "$file" 3<<<"$BACKUP_PASSPHRASE" 2>"$work/gpg.err" | tar -C "$work/plain" -xf - 2>/dev/null; then
  echo "הקובץ לא נפתח. הסיסמה שגויה או שהקובץ פגום. לא נגעתי בדבר." >&2
  exit 1
fi
for f in campus.dump auth.dump manifest.txt; do
  [ -s "$work/plain/$f" ] || { echo "בקובץ הגיבוי חסר $f. לא נגעתי בדבר." >&2; exit 1; }
done

echo "1/4 משתמשי הכניסה ..."
pg_restore --dbname "$RESTORE_DB_URL" --data-only --no-owner --no-privileges --single-transaction --exit-on-error "$work/plain/auth.dump"

echo "2/4 הסכמות והנתונים של הקמפוס ..."
pg_restore --dbname "$RESTORE_DB_URL" --no-owner --single-transaction --exit-on-error "$work/plain/campus.dump"

echo "3/4 החיבור להרשמה, הגיבוי היומי ועותק ראשון ..."
"${PSQL[@]}" -o /dev/null <<'SQL'
-- כל מי שנכנס בפעם הראשונה מקבל פרופיל (המקור: מיגרציה 20261207190000)
drop trigger if exists campus_on_auth_user_created on auth.users;
create trigger campus_on_auth_user_created
  after insert on auth.users
  for each row execute function campus.handle_new_user();

do $$
begin
  if exists (select 1 from pg_catalog.pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron with schema pg_catalog;
    perform cron.schedule('campus-backup-daily', '15 0 * * *', 'select campus_private.backup_take(''daily'')');
  else
    raise notice 'pg_cron is not available here: the daily backup job was not scheduled';
  end if;
end $$;

select campus_private.backup_take('after-restore');
SQL

echo "4/4 בדיקה שכל השורות חזרו ..."
bad=0
while read -r tbl want; do
  got=$("${PSQL[@]}" -c "select count(*) from $tbl")
  if [ "$got" != "$want" ]; then
    echo "  ✗ $tbl: בגיבוי $want שורות, ביעד $got" >&2
    bad=1
  fi
done < "$work/plain/manifest.txt"
[ "$bad" = 0 ] || { echo "לא כל השורות חזרו. ראו למעלה." >&2; exit 1; }

echo "ההחזרה הושלמה: $(wc -l < "$work/plain/manifest.txt" | tr -d ' ') טבלאות, כל השורות חזרו."
echo "מה נשאר לעשות ביד בפרויקט החדש (docs/backup.md, 'אם הפרויקט כולו אבד'):"
echo "  - לחשוף את הסכמה campus ב-API, ולהגדיר כניסה עם Google"
echo "  - לעדכן באתר את כתובת הפרויקט והמפתח הציבורי, ולפרוס מחדש את שירות ריקי והסודות שלו"
echo "  - להגדיר מחדש את אזור הבסיס במסך ההגדרות של הסגל (הוא לא נכנס לגיבוי בכוונה)"
