#!/usr/bin/env bash
# גיבוי מוצפן של בסיס הנתונים אל מחוץ ל-Supabase: קובץ אחד, campus-backup-<תאריך>.tar.gpg.
#
# בפנים: כל הסכמות של הקמפוס (מבנה, הרשאות ונתונים) ומשתמשי הכניסה. בלי מיקום הבסיס (campus_private.geofences),
# בלי הכתובות של המכשירים שמקבלים את ההתראה היומית (campus_private.notice_*),
# ובלי העותקים היומיים שבתוך בסיס הנתונים (campus_backup), שהם עצמם גיבוי.
# הקובץ מוצפן ב-AES-256 עם סיסמה. בלי הסיסמה אי אפשר לפתוח אותו, ולכן היא נשמרת במקום נפרד מהקובץ.
# שום קובץ לא מוצפן לא נשאר אחרי הריצה, ושום נתון אישי לא מודפס ליומן.
#
# שימוש:  SUPABASE_DB_URL='postgresql://...' BACKUP_PASSPHRASE='...' scripts/db-backup.sh [תיקיית יעד]
# פתיחה והחזרה: scripts/db-restore.sh. הסבר מלא: docs/backup.md.
set -euo pipefail
: "${SUPABASE_DB_URL:?צריך להגדיר SUPABASE_DB_URL}"
: "${BACKUP_PASSPHRASE:?צריך להגדיר BACKUP_PASSPHRASE (בלי סיסמה אין גיבוי: קובץ לא מוצפן לא נוצר)}"
out=${1:-backup}

if [ "${#BACKUP_PASSPHRASE}" -lt 20 ]; then
  echo "BACKUP_PASSPHRASE קצרה מדי (${#BACKUP_PASSPHRASE} תווים). צריך לפחות 20 תווים אקראיים." >&2
  exit 1
fi
for tool in pg_dump pg_restore psql gpg tar sha256sum; do
  command -v "$tool" >/dev/null || { echo "חסר הכלי $tool" >&2; exit 1; }
done

umask 077
work=$(mktemp -d)
export GNUPGHOME="$work/gnupg"
cleanup() { gpgconf --kill gpg-agent >/dev/null 2>&1 || true; rm -rf "$work"; }
trap cleanup EXIT
mkdir -p "$GNUPGHOME" "$work/plain" "$work/check" "$out"

PSQL=(psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -q -X -At)

# 1. הסכמות של הקמפוס. ההרשאות נשמרות (בלעדיהן האתר לא עובד אחרי החזרה), הבעלות לא (היא של מי שמחזיר).
pg_dump "$SUPABASE_DB_URL" --format=custom --no-owner \
  --schema=campus --schema=campus_private --schema=campus_meta --schema=campus_backup \
  --exclude-table-data='campus_private.geofences' --exclude-table-data='campus_private.notice_*' --exclude-table-data='campus_backup.*' \
  --file="$work/plain/campus.dump"

# 2. משתמשי הכניסה (רק הנתונים: הטבלאות עצמן שייכות ל-Supabase וקיימות בכל פרויקט)
pg_dump "$SUPABASE_DB_URL" --format=custom --data-only --no-owner --no-privileges \
  --table=auth.users --table=auth.identities \
  --file="$work/plain/auth.dump"

# 3. כמה שורות יש בכל טבלה, כדי לבדוק אחרי החזרה שהכול חזר. רק שמות טבלאות ומספרים.
"${PSQL[@]}" -c "
  select format('%s.%s', n.nspname, c.relname) || ' ' ||
         (xpath('/row/c/text()', query_to_xml(format('select count(*) as c from %I.%I', n.nspname, c.relname), false, true, '')))[1]::text
  from pg_catalog.pg_class c join pg_catalog.pg_namespace n on n.oid = c.relnamespace
  where c.relkind = 'r'
    and (n.nspname in ('campus', 'campus_private', 'campus_meta') or (n.nspname = 'auth' and c.relname in ('users', 'identities')))
    and not (n.nspname = 'campus_private' and (c.relname = 'geofences' or c.relname like 'notice\\_%'))
  order by 1" > "$work/plain/manifest.txt"
test -s "$work/plain/manifest.txt"

# 4. הצפנה. הסיסמה עוברת בערוץ נפרד ולא בשורת הפקודה, כדי שלא תופיע ברשימת התהליכים או ביומן.
stamp=$(date -u +%Y%m%d-%H%M)
file="$out/campus-backup-$stamp.tar.gpg"
tar -C "$work/plain" -cf - campus.dump auth.dump manifest.txt |
  gpg --batch --quiet --yes --pinentry-mode loopback --passphrase-fd 3 \
      --symmetric --cipher-algo AES256 --s2k-mode 3 --s2k-digest-algo SHA512 --s2k-count 65011712 --compress-algo none \
      --output "$file" 3<<<"$BACKUP_PASSPHRASE"

# 5. בדיקה שהקובץ נפתח עם אותה סיסמה ושמה שבפנים זהה למה שנכנס. גיבוי שלא נפתח אינו גיבוי.
gpg --batch --quiet --pinentry-mode loopback --passphrase-fd 3 --decrypt "$file" 3<<<"$BACKUP_PASSPHRASE" | tar -C "$work/check" -xf -
for f in campus.dump auth.dump manifest.txt; do
  [ "$(sha256sum < "$work/plain/$f")" = "$(sha256sum < "$work/check/$f")" ] || { echo "הקובץ המוצפן לא נפתח חזרה לאותו תוכן ($f)" >&2; rm -f "$file"; exit 1; }
done
pg_restore --list "$work/check/campus.dump" >/dev/null
pg_restore --list "$work/check/auth.dump" >/dev/null

bytes=$(wc -c < "$file" | tr -d ' ')
tables=$(wc -l < "$work/plain/manifest.txt" | tr -d ' ')
rows=$(awk '{ s += $2 } END { print s + 0 }' "$work/plain/manifest.txt")
echo "גיבוי מוצפן מוכן: $file ($bytes בתים, $tables טבלאות, $rows שורות)"
if [ -n "${GITHUB_OUTPUT:-}" ]; then
  { echo "file=$file"; echo "bytes=$bytes"; } >> "$GITHUB_OUTPUT"
fi
