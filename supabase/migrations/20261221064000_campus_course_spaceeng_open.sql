-- הקורס "הנדסת חלל" (spaceeng) נפתח לכל הלומדים ב-21.12.2026, עם פרק אחד בנוי וסימון שהוא עוד בבנייה
-- (courses/courses.json: "status": "live", "building": true).
-- בשרת השורה שלו נפתחה כקורס בהקמה (20261220190500: status = 'hidden', settings.stage = 'planned'). כאן היא הופכת לקורס
-- פעיל, כדי שמי שלומד בו יופיע ברשומת הלמידה ושאחראי קורס יוכל לנהל אותו. רק שורה שעדיין במצב שהמיגרציה הקודמת
-- השאירה משתנה: אם מנהל כבר שינה אותה (פתח, הסתיר שוב, קבע "בהזמנה"), ההחלטה שלו נשארת.
update campus.courses
   set status = 'active', settings = settings - 'stage'
 where course_id = 'spaceeng' and status = 'hidden' and settings ->> 'stage' = 'planned';
