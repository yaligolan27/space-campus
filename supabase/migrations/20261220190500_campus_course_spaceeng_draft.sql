-- הקורס "הנדסת חלל" (spaceeng) בהקמה: בקמפוס הוא טיוטה שרק מנהלים רואים (courses/courses.json, status "draft").
-- גם בשרת הוא שורה של קורס בהקמה, כמו בכל קורס חדש (docs/campus-roles.md): status = 'hidden' ו-settings.stage = 'planned'.
-- כך הוא לא מופיע ב"הקורסים שלי" של לומדים עד שפותחים אותו. הקטלוג שנטען במיגרציה הבאה משלים את השם, היחידות והנושאים
-- ולא נוגע במצב. אם מנהל כבר פתח שורה לקורס הזה, היא נשארת כמו שהיא.
-- לפתוח לכולם: "status": "live" ב-courses/courses.json, ובשרת campus.admin_set_course('spaceeng', '{"status":"active"}').
insert into campus.courses (course_id, title, subtitle, status, settings)
values ('spaceeng', 'הנדסת חלל', 'מערכות הלוויין', 'hidden', '{"stage":"planned"}'::jsonb)
on conflict (course_id) do nothing;
