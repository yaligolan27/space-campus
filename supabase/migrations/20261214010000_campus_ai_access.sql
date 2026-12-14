-- קמפוס חלל: ריקי דורשת כניסה
-- המיגרציה הזו רק מוסיפה. היא לא משנה אף טבלה, הרשאה או פונקציה קיימת.
--   campus_private.ai_access(p_user, p_course)   האם החשבון הזה רשום ופעיל, והאם הוא שייך לקורס.
-- עד עכשיו שירות ריקי ענה לכל מי שפנה אליו, גם בלי כניסה, והתקרות היו לפי מזהה שהדפדפן בחר לעצמו.
-- מעכשיו השירות (supabase/functions/riki) בודק את אסימון הכניסה, שואל כאן אם החשבון פעיל, וסופר את התקרה לפי החשבון.
-- רק השירות בצד השרת קורא לפונקציה, בחיבור ישיר לבסיס הנתונים. דפדפנים (anon / authenticated) לא יכולים להריץ אותה,
-- ולכן אי אפשר לשאול דרכה על חשבון של מישהו אחר.

create or replace function campus_private.ai_access(p_user uuid, p_course text default 'apollo')
returns jsonb
language sql stable
set search_path = ''
as $$
  select jsonb_build_object(
    'status', coalesce(p.status, 'none'),          -- active | pending | blocked | none (אין חשבון כזה)
    'member', coalesce(p.status = 'active' and (   -- אותו כלל כמו campus.course_access(): מנהל, סגל של הקורס או חניך מאושר
        p.role = 'admin'
        or exists (select 1 from campus.course_staff s join campus.cohorts c on c.id = s.cohort_id
                    where s.user_id = p.id and c.course_id = p_course)
        or exists (select 1 from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id
                    where e.user_id = p.id and c.course_id = p_course and e.status = 'approved')
      ), false))
  from (select p_user as id) u
  left join campus.profiles p on p.id = u.id;
$$;

comment on function campus_private.ai_access(uuid, text) is
  'לשירותי ה-AI בצד השרת (ריקי): מצב החשבון (active/pending/blocked/none) והאם הוא שייך לקורס. לא נגיש לדפדפנים.';

revoke execute on function campus_private.ai_access(uuid, text) from public, anon, authenticated;
