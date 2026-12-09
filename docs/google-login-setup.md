<div dir="rtl">

# הגדרות חד-פעמיות: Google ולוח הבקרה של Supabase

את הצעדים האלה רק בעל החשבון יכול לבצע, כי הם כוללים מפתח סודי. הם לוקחים כרבע שעה.

## א. ב-Google Cloud: יצירת "מפתח התחברות"

1. נכנסים ל-https://console.cloud.google.com ויוצרים פרויקט חדש בשם "Space Campus".
2. בתפריט: APIs & Services → OAuth consent screen. בוחרים External, ממלאים שם אפליקציה ("קמפוס חלל") ומייל ליצירת קשר, ושומרים.
3. APIs & Services → Credentials → Create Credentials → OAuth client ID.
4. Application type: Web application.
5. תחת Authorized redirect URIs מוסיפים בדיוק את הכתובת:
   `https://blaeobghxnefgienrvgw.supabase.co/auth/v1/callback`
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

   בלי זה, אחרי הכניסה האדם לא חוזר לדף שממנו נכנס, למשל לוח הזמנים של הקורס (`/apollo-system/schedule/`), שנפתח רק אחרי כניסה.

## ג. ב-Supabase: חשיפת הסכמה

Project Settings → Data API → Exposed schemas: מוסיפים `campus` ושומרים.
לא מוסיפים את `campus_private` ולא את `campus_meta`.

## ד. ב-GitHub: סוד לפריסה ולגיבוי

1. ב-Supabase לוחצים Connect (למעלה), בוחרים Session pooler ומעתיקים את הכתובת. מחליפים בה את `[YOUR-PASSWORD]` בסיסמת בסיס הנתונים.
2. ב-GitHub: Settings → Secrets and variables → Actions → New repository secret. שם: `SUPABASE_DB_URL`. ערך: הכתובת.

מהרגע הזה מיגרציות עולות לבד אחרי מיזוג, והגיבוי השבועי רץ.

## ה. המנהל הראשון

שולחים ל-Claude את כתובת ה-Gmail שתשמש אתכם כמנהל. הוא יוסיף אותה לרשימת המוזמנים בתפקיד מנהל, ואז ההתחברות הראשונה עם Google תכניס אתכם כמנהל. את שאר המוזמנים תוכלו להוסיף בעצמכם.

</div>
