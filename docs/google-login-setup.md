<div dir="rtl">

# הגדרות חד-פעמיות: Google ולוח הבקרה של Supabase

כל הצעדים כאן הם על פרויקט ה-Supabase של הקמפוס: `campus-backend` (`nnwacphiiwauzytzhsgw`). מ-9 בדצמבר 2026 הקמפוס כבר לא יושב בפרויקט `space-campus` הישן, שמשותף עם מערכת ה-OSINT.

את הצעדים האלה רק בעל החשבון יכול לבצע, כי הם כוללים מפתח סודי. הם לוקחים כרבע שעה.

## א. ב-Google Cloud: יצירת "מפתח התחברות"

1. נכנסים ל-https://console.cloud.google.com ויוצרים פרויקט חדש בשם "Space Campus".
2. בתפריט: APIs & Services → OAuth consent screen. בוחרים External, ממלאים שם אפליקציה ("קמפוס חלל") ומייל ליצירת קשר, ושומרים.
3. APIs & Services → Credentials → Create Credentials → OAuth client ID.
4. Application type: Web application.
5. תחת Authorized redirect URIs מוסיפים בדיוק את הכתובת:
   `https://nnwacphiiwauzytzhsgw.supabase.co/auth/v1/callback`
6. לוחצים Create. מופיעים שני ערכים: Client ID ו-Client secret. משאירים את החלון פתוח.

## ב. ב-Supabase: הפעלת Google

1. בלוח הבקרה של הפרויקט: Authentication → Sign In / Providers → Google.
2. מפעילים (Enable), מדביקים את ה-Client ID ואת ה-Client secret, ושומרים.
3. באותו מסך, תחת Email: מכבים את "Allow new users to sign up" או את הספק כולו. כך אין סיסמאות במערכת בכלל.
4. Authentication → URL Configuration:
   - Site URL: `https://apollo-course-il.vercel.app`
   - Redirect URLs: מוסיפים את שלוש הכתובות האלה, כל אחת בשורה משלה:
     `https://apollo-course-il.vercel.app/**`
     `https://space-campus.vercel.app/**`
     `https://yaligolan27.github.io/space-campus/**`

   את הכתובת השלישית (GitHub Pages) אפשר למחוק מהרשימה: מאז 14.12.2026 יש שם רק עמוד הפניה לאתר, בלי כניסה (`docs/access.md`).

   בלי זה, אחרי הכניסה האדם לא חוזר לדף שממנו נכנס. שלוש הכתובות מכסות את כל עמודי הכניסה: עמוד החשבון (`/account/`), לוח הזמנים (`/apollo-system/schedule/`), "אני כאן" (`/apollo-system/checkin/`) ומערכת המפקדים (`/apollo-system/staff/`).

## ג. ב-Supabase: חשיפת הסכמה

Project Settings → Data API → Exposed schemas: מוסיפים `campus` ושומרים.
לא מוסיפים את `campus_private` ולא את `campus_meta`.

## ד. ב-GitHub: סוד לפריסה ולגיבוי

1. את סיסמת בסיס הנתונים של הפרויקט `campus-backend` אף אחד לא יודע (Claude פתח אותו). קובעים אחת חדשה: Project Settings → Database → Reset database password, ושומרים אותה אצלכם.
2. ב-Supabase לוחצים Connect (למעלה), בוחרים Session pooler ומעתיקים את הכתובת. מחליפים בה את `[YOUR-PASSWORD]` בסיסמה.
3. ב-GitHub: Settings → Secrets and variables → Actions. אם כבר יש סוד בשם `SUPABASE_DB_URL`, מעדכנים אותו לכתובת החדשה (הוא מצביע על הפרויקט הישן). אם אין, New repository secret, שם `SUPABASE_DB_URL`, ערך הכתובת.

מהרגע הזה מיגרציות עולות לבד אחרי מיזוג, ולפני כל אחת נלקח עותק גיבוי.

הגיבוי שמחוץ ל-Supabase צריך עוד שני דברים: שהריפו יהיה פרטי, וסוד נוסף בשם `BACKUP_PASSPHRASE` (סיסמת ההצפנה, לפחות 20 תווים אקראיים, שנשמרת גם אצלכם במנהל סיסמאות). בלי שניהם הוא מדלג ולא מעלה דבר. הפרטים: [backup.md](backup.md).

## ה. המנהל הראשון

שולחים ל-Claude את כתובת ה-Gmail שתשמש אתכם כמנהל. הוא יוסיף אותה לרשימת המוזמנים בתפקיד מנהל, ואז ההתחברות הראשונה עם Google תכניס אתכם כמנהל. אם כבר נכנסתם ונרשמתם לפני כן, התפקיד מתעדכן מיד כשההזמנה נוספת.

מכאן ממשיכים לבד, במערכת המפקדים (`/apollo-system/staff/`):
- **סגל**: מוסיפים את מפקדת הקורס כמנהלת, ואת המפקדים האישיים, לפי כתובת Gmail. כל אחד מקבל את התפקיד בכניסה הראשונה שלו.
- **הגדרות**: תאריכי המחזור, שעות סימון הנוכחות, ואזור הבסיס. את אזור הבסיס הכי פשוט לקבוע מהטלפון כשעומדים בבסיס.

חניכים לא צריך להזמין: הם נרשמים בעצמם באזור האישי ושולחים בקשת הצטרפות. פירוט: [command-system.md](command-system.md).

</div>
