<div dir="rtl">

# בסיס הנתונים (Supabase)

תוכן הקורסים נשאר בקבצים בריפו. Supabase שומר רק את מה שהלומדים עושים: פרופיל, התקדמות בנושאים, יומן חזרות וסטריק. כל הטבלאות בסכמה `campus`.

## הטבלאות

| טבלה | מה יש בה |
|---|---|
| `campus.profiles` | שם תצוגה ותפקיד (student / instructor / admin). נוצרת אוטומטית בהרשמה. |
| `campus.topic_progress` | מצב כל נושא לכל לומד. `quiz_passed_at` מתחיל את שעון החזרות. |
| `campus.review_log` | כל ניסיון שליפה, שורה לכל תשובה. הוספה בלבד. מקור האמת לחזרות ולסטריק. |
| `campus.streaks` | מצב הסטריק: ימים רצופים, הקפאות, "מצב שטח". |

הרשאות: כל לומד רואה ועורך רק את השורות שלו. מדריכים ומנהלים רואים את של כולם. לומד לא יכול לשנות לעצמו את התפקיד.

## איך עובדים על שינוי בבסיס הנתונים

1. יוצרים ענף (branch) חדש.
2. מוסיפים קובץ מיגרציה חדש ב-`supabase/migrations/` בשם `YYYYMMDDHHMMSS_short_name.sql` (או `npx supabase migration new short_name`). לא עורכים מיגרציה שכבר מוזגה, תמיד מוסיפים חדשה.
3. פותחים PR. הבדיקה "בדיקת מיגרציות" מריצה את כל המיגרציות על Postgres נקי.
4. אחרי מיזוג ל-`main`, הפעולה "עדכון בסיס הנתונים" מריצה את המיגרציות החדשות על Supabase בענן.

כך שניכם יכולים לעבוד במקביל: כל אחד בענף שלו, ו-GitHub מסדר את הסדר.

## סביבה מקומית (לא חובה)

עם Docker מותקן: `npx supabase start` מרים Supabase מלא על המחשב, ו-`npx supabase db reset` מריץ עליו את כל המיגרציות מאפס.

## הגדרה חד-פעמית ב-GitHub

ב-Settings → Secrets and variables → Actions של הריפו, מוסיפים סוד בשם `SUPABASE_DB_URL` עם כתובת החיבור של בסיס הנתונים (ב-Supabase: Connect → Session pooler). בלי הסוד, הפעולה פשוט מדלגת.

## חשיפת הסכמה ל-API

כדי שהאפליקציה תגיע לטבלאות דרך ספריית Supabase, צריך להוסיף את `campus` ל-Exposed schemas (בלוח הבקרה: Project Settings → Data API). בקוד: `supabase.schema('campus').from('review_log')`.

</div>
