<div dir="rtl">

# בסיס הנתונים (Supabase)

תוכן הקורסים נשאר בקבצים בריפו. Supabase שומר רק את מה שהלומדים עושים: פרופיל, התקדמות בנושאים, יומן חזרות וסטריק. כל הטבלאות בסכמה `campus`.

## הטבלאות

| טבלה | מה יש בה |
|---|---|
| `campus.profiles` | שם תצוגה ותפקיד (student / instructor / admin). נוצרת אוטומטית בהרשמה. |
| `campus.topic_progress` | מצב כל נושא לכל לומד: רמה 0 עד 5, קריאה, מבחן הנושא, זיכרון. |
| `campus.review_log` | שורה לכל תשובה. הוספה בלבד. |
| `campus.streaks` | שמורה לשימוש עתידי. הרצף עצמו מחושב ב-`campus.streak()` ממפגשי החזרה. |
| `campus.courses`, `course_units`, `course_topics`, `course_atoms`, `course_assessments` | קטלוג הקורסים: מה יש ללמוד. נוצר מהתוכן שבריפו, לא נערך ביד. |
| `campus.course_enrollments` | הרשמה של לומד לקורס דיגיטלי. |
| `campus.assessment_attempts`, `assessment_results` | ניסיונות במבחנים, וסיכום לכל לומד ומבחן. |
| `campus.memory_items`, `review_sessions`, `study_days` | חזרות מרווחות: מה כל לומד זוכר, מפגשי החזרה שהשלים, וזמן הלימוד לפי יום. |
| `campus.settings` | מצב ההרשמה ושדות טופס ההרשמה וטופס הבקשה. |
| `campus.enrollments` | בקשות הצטרפות למחזור של קורס פרונטלי, מצבן, והמפקד האישי של החניך. |
| `campus.course_staff` | סגל המחזור: סגל בכיר או מפקד אישי. |
| `campus.trainee_notes` | הערות הסגל על חניך: הערה, פטור, אישור, אירוע. |
| `campus.attendance`, `campus.checkin_attempts` | נוכחות יומית, ותוצאות ניסיונות הסימון (בפנים או בחוץ, בלי מיקום). |
| `campus_private.notice_devices`, `notice_runs`, `notice_keys` | ההתראה היומית: המכשירים שהדליקו אותה, מתי נשלח וכמה הגיעו, והמפתחות של הקמפוס. סכמה פרטית, לא נכנסות לגיבוי: [notice.md](notice.md). |

הטבלאות מ-`topic_progress` ומטה הן רשומת הלמידה המשותפת לקמפוס ולמערכת אפולו. היא נגזרת בשרת ממה שהאתר מסנכרן ל-`campus.user_state`, והדפדפן לא כותב אליה ישירות: [learning-model.md](learning-model.md).

הרשאות: כל לומד רואה ועורך רק את השורות שלו. מנהלים רואים את של כולם, סגל בכיר את חניכי המחזור שלו, ומפקד אישי רק את החניכים שהוצמדו אליו. לומד לא יכול לשנות לעצמו את התפקיד. הטבלאות של ההרשמה, הסגל והנוכחות נעולות לגמרי, וניגשים אליהן רק דרך פונקציות: [command-system.md](command-system.md).

## איך עובדים על שינוי בבסיס הנתונים

1. יוצרים ענף (branch) חדש.
2. מוסיפים קובץ מיגרציה חדש ב-`supabase/migrations/` בשם `YYYYMMDDHHMMSS_short_name.sql` (או `npx supabase migration new short_name`). לא עורכים מיגרציה שכבר מוזגה, תמיד מוסיפים חדשה.
3. פותחים PR. הבדיקה "בדיקת מיגרציות" מריצה את כל המיגרציות על Postgres נקי. אם השתנה המבנה של קורס (נושא, שאלה או מבחן שנוספו או נמחקו), הבדיקה "בדיקות האתר" תבקש גם מיגרציית קטלוג חדשה: `python3 tools/build_catalog.py --migration`.
4. אחרי מיזוג ל-`main`, הפעולה "עדכון בסיס הנתונים" מריצה את המיגרציות החדשות על Supabase בענן.

כך שניכם יכולים לעבוד במקביל: כל אחד בענף שלו, ו-GitHub מסדר את הסדר.

## סביבה מקומית (לא חובה)

עם Docker מותקן: `npx supabase start` מרים Supabase מלא על המחשב, ו-`npx supabase db reset` מריץ עליו את כל המיגרציות מאפס.

## הגדרה חד-פעמית ב-GitHub

ב-Settings → Secrets and variables → Actions של הריפו, מוסיפים סוד בשם `SUPABASE_DB_URL` עם כתובת החיבור של בסיס הנתונים (ב-Supabase: Connect → Session pooler). בלי הסוד, הפעולה פשוט מדלגת.

## גיבוי

כל לילה, ולפני כל מיגרציה חדשה, נלקח עותק של כל הטבלאות לסכמה `campus_backup` (לא חשופה ב-API). איך בודקים שהוא רץ, איך מחזירים ממנו חשבון שנמחק, ואיך מפעילים את הגיבוי המוצפן שמחוץ ל-Supabase: [backup.md](backup.md).

## חשיפת הסכמה ל-API

כדי שהאפליקציה תגיע לטבלאות דרך ספריית Supabase, צריך להוסיף את `campus` ל-Exposed schemas (בלוח הבקרה: Project Settings → Data API). בקוד: `supabase.schema('campus').from('review_log')`.

</div>
