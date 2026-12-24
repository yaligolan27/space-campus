-- סוגי קורסים ושלוש רמות גישה: פתוח, נעול עם בקשת גישה, מוסתר. הבדיקה בשרת, ולא רק במסך.
--
-- רמת הגישה היא שני השדות שכבר קיימים ב-campus.courses, בלי עמודה חדשה:
--   פתוח     status = 'active', enroll_mode = 'open'      כל חשבון מאושר רואה ולומד
--   נעול     status = 'active', enroll_mode = 'request'   כולם רואים שהקורס קיים, ומי שאושר לומד ('staff': בלי כפתור בקשה)
--   מוסתר    status = 'hidden'                            רק מי שמנהל מערכת צירף רואה ולומד. אחרים לא מקבלים אפילו את המזהה
-- סוג הקורס הוא settings.level: 'base' (היכרות עם תחום) או 'deep' (העמקה בתחום אחד).
--
-- מקור אחד לכלל: campus_private.course_rights(). ממנו עונים me() (מה המסכים מציגים), course_access() (מה השער מגיש,
-- server/gate.mjs), מדיניות הקריאה של הקטלוג, והקבצים של NotebookLM.
-- המיגרציה מוסיפה ומגדירה מחדש פונקציות ומדיניות קריאה. אין שינוי בטבלאות ואין מחיקת נתונים.

-- ===============================================================
-- 1. הכלל
-- ===============================================================

-- הקורסים שהמחובר רואה. can: גם רשאי ללמוד בהם. קורס מוסתר שלא נפתח למחובר לא מופיע כאן כלל.
-- חניך מאושר וסגל של קורס פרונטלי צריכים את החומרים של הקורס שלהם, גם כשהעותק הדיגיטלי נעול או מוסתר.
create or replace function campus_private.course_rights()
returns table (course_id text, can boolean)
language sql stable security definer set search_path = ''
as $$
  select x.course_id, x.can
    from (select k.course_id, k.status,
                 (k.status = 'active' and k.enroll_mode = 'open')
                 or (select campus_private.is_admin())
                 or exists (select 1 from campus.course_owners o
                             where o.course_id = k.course_id and o.email = (select campus_private.my_email()))
                 or exists (select 1 from campus.course_enrollments e
                             where e.course_id = k.course_id and e.user_id = (select auth.uid()) and e.status in ('active', 'completed'))
                 or exists (select 1 from campus.course_staff s join campus.cohorts c on c.id = s.cohort_id
                             where c.course_id = k.course_id and s.user_id = (select auth.uid()))
                 or exists (select 1 from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id
                             where c.course_id = k.course_id and e.user_id = (select auth.uid()) and e.status = 'approved') as can
            from campus.courses k
           where k.retired_at is null and (select campus_private.is_active())) x
   where x.can or x.status = 'active';
$$;
comment on function campus_private.course_rights() is 'מקור אחד לשאלה מי רואה קורס דיגיטלי ומי לומד בו. פתוח, נעול עם בקשה, מוסתר: docs/campus-roles.md.';

create or replace function campus_private.course_seen(p_course text)
returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from campus_private.course_rights() r where r.course_id = p_course); $$;

create or replace function campus_private.course_can(p_course text)
returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from campus_private.course_rights() r where r.course_id = p_course and r.can); $$;

-- מדיניות הקריאה רצה בשם המשתמש, ולכן שלושתן פתוחות להפעלה. הן עונות רק על המחובר עצמו.
revoke execute on function campus_private.course_rights(), campus_private.course_seen(text), campus_private.course_can(text) from public, anon;
grant execute on function campus_private.course_rights(), campus_private.course_seen(text), campus_private.course_can(text) to authenticated, service_role;

-- ===============================================================
-- 2. קריאה ישירה: שם של קורס, הפרקים והנושאים שלו למי שרואה אותו. רעיונות, מבחנים וקבצים למי שלומד בו.
-- ===============================================================
alter policy "courses: read active" on campus.courses
  using (course_id in (select r.course_id from campus_private.course_rights() r));
alter policy "course_units: read active" on campus.course_units
  using (course_id in (select r.course_id from campus_private.course_rights() r));
alter policy "course_topics: read active" on campus.course_topics
  using (course_id in (select r.course_id from campus_private.course_rights() r));
alter policy "course_atoms: read active" on campus.course_atoms
  using (course_id in (select r.course_id from campus_private.course_rights() r where r.can));
alter policy "course_assessments: read active" on campus.course_assessments
  using (course_id in (select r.course_id from campus_private.course_rights() r where r.can));
-- הנתיב של קובץ מתחיל במזהה הקורס (campus/media.js, pathFor). מנהל קורא הכל, גם קובץ של קורס שעוד אין לו שורה.
alter policy "course media: active accounts read" on storage.objects
  using (bucket_id = 'course-media' and ((select campus_private.is_admin())
         or split_part(name, '/', 1) in (select r.course_id from campus_private.course_rights() r where r.can)));

-- שלוש פונקציות קיימות שקוראות קטלוג לפי מזהה: בכל אחת משתנה תנאי אחד, והשאר נשאר כמו שהוא. אם התנאי לא נמצא המיגרציה נעצרת.
do $$
declare
  r record;
  d text;
  n text;
begin
  for r in
    select * from (values
      ('campus.my_learning(text,uuid)',   'from campus.courses k where k.course_id = p_course;',
                                          'from campus.courses k where k.course_id = p_course and campus_private.course_seen(p_course);'),
      ('campus.my_courses()',             'where c.retired_at is null and (c.status = ''active'' or e.user_id is not null)',
                                          'where c.course_id in (select r.course_id from campus_private.course_rights() r)'),
      ('campus.course_media(text)',       'where m.course_id = p_course)',
                                          'where m.course_id = p_course and (campus_private.is_admin() or campus_private.course_can(p_course)))')
    ) v (sig, was, now)
  loop
    d := pg_catalog.pg_get_functiondef(r.sig::regprocedure);
    n := replace(d, r.was, r.now);
    if n = d then
      raise exception 'course access: % does not hold the expected condition', r.sig;
    end if;
    execute n;
  end loop;
end $$;

-- התקציר של לומד, כפי שמפקד ואחראי קורס רואים אותו: בלי קורסים שהקורא עצמו לא רואה
create or replace function campus_private.dig_sum(p_user uuid, out sum jsonb, out at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select case when jsonb_typeof(s.value) = 'object' and length(s.value::text) <= 16384 then
           case when jsonb_typeof(s.value -> 'c') = 'object' then jsonb_set(s.value, '{c}', (
                  select coalesce(jsonb_object_agg(c.key, c.value), '{}'::jsonb) from jsonb_each(s.value -> 'c') c
                   where c.key in (select r.course_id from campus_private.course_rights() r)))
                else s.value end end, s.updated_at
    from campus.user_state s
   where s.user_id = p_user and s.key = 'campus:dig:sum';
$$;

-- ===============================================================
-- 3. מה השער שואל: אילו קורסים המחובר לומד (can), ואילו הוא רק רואה (see)
-- ===============================================================
create or replace function campus.course_access(p_course text default 'apollo')
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid    uuid := (select auth.uid());
  v_status text;
  v_role   text;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  select p.status into v_status from campus.profiles p where p.id = v_uid;
  if v_status = 'active' then
    v_role := case
      when campus_private.is_admin() then 'admin'
      else coalesce(
        (select min(s.role) from campus.course_staff s join campus.cohorts c on c.id = s.cohort_id
          where s.user_id = v_uid and c.course_id = p_course),   -- 'commander' < 'lead' לפי סדר האותיות, מספיק לנו שיש תפקיד
        (select 'trainee' from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id
          where e.user_id = v_uid and c.course_id = p_course and e.status = 'approved' limit 1))
    end;
  end if;
  return jsonb_build_object('status', coalesce(v_status, 'none'), 'member', v_role is not null, 'role', v_role,
    'courses', (select jsonb_build_object(
                  'can', coalesce(jsonb_agg(r.course_id order by r.course_id) filter (where r.can), '[]'::jsonb),
                  'see', coalesce(jsonb_agg(r.course_id order by r.course_id) filter (where not r.can), '[]'::jsonb))
                  from campus_private.course_rights() r));
end;
$$;

-- ===============================================================
-- 4. מי אני: מה המסכים מציגים. hidden כולל מעכשיו רק קורסים מוסתרים שנפתחו למחובר.
-- ===============================================================
create or replace function campus_private.me_campus(p_user uuid, p_email text, p_active boolean, p_admin boolean)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  with r as materialized (
    select x.course_id, x.can, k.status, k.enroll_mode, k.settings ->> 'level' as level
      from campus_private.course_rights() x join campus.courses k on k.course_id = x.course_id
     -- קורס בהקמה, שעוד אין לו תוכן, לא מוצג לאיש בקמפוס
     where k.settings ->> 'stage' is distinct from 'planned' or exists (select 1 from campus.course_topics t where t.course_id = x.course_id))
  select case when p_active then jsonb_build_object(
      'owner_of', (
        select coalesce(jsonb_agg(o.course_id order by o.course_id), '[]'::jsonb)
          from campus.course_owners o
          join campus.courses k on k.course_id = o.course_id and k.retired_at is null
         where o.email = p_email),
      -- כל מה שהחשבון רואה, ומתוכו מה שהוא רשאי ללמוד
      'see', (select coalesce(jsonb_agg(r.course_id order by r.course_id), '[]'::jsonb) from r),
      'can', (select coalesce(jsonb_agg(r.course_id order by r.course_id), '[]'::jsonb) from r where r.can),
      'hidden', (select coalesce(jsonb_agg(r.course_id order by r.course_id), '[]'::jsonb) from r where r.status = 'hidden'),
      'closed', (select coalesce(jsonb_agg(r.course_id order by r.course_id), '[]'::jsonb) from r where r.status = 'active' and r.enroll_mode <> 'open'),
      -- לאילו קורסים נעולים אפשר לבקש גישה
      'by_request', (select coalesce(jsonb_agg(r.course_id order by r.course_id), '[]'::jsonb) from r where r.status = 'active' and r.enroll_mode = 'request'),
      'levels', (select coalesce(jsonb_object_agg(r.course_id, r.level), '{}'::jsonb) from r where r.level in ('base', 'deep')),
      'enrolled', (
        select coalesce(jsonb_agg(e.course_id order by e.course_id), '[]'::jsonb)
          from campus.course_enrollments e join r on r.course_id = e.course_id
         where e.user_id = p_user and e.status in ('active', 'completed')),
      -- ביקשתי ועוד לא ענו, וביקשתי ולא אושרה
      'asked', (
        select coalesce(jsonb_agg(e.course_id order by e.course_id), '[]'::jsonb)
          from campus.course_enrollments e join r on r.course_id = e.course_id
         where e.user_id = p_user and e.status = 'requested'),
      'refused', (
        select coalesce(jsonb_agg(e.course_id order by e.course_id), '[]'::jsonb)
          from campus.course_enrollments e join r on r.course_id = e.course_id
         where e.user_id = p_user and e.status = 'removed'),
      -- מה מחכה לי: למנהל פניות, חשבונות ובקשות גישה, ולאחראי קורס הבקשות לקורסים שלו
      'inbox', case when p_admin then
          (select count(*) from campus.inquiries q where q.status = 'new')
          + (select count(*) from campus.profiles p where p.status = 'pending' and p.registered_at is not null)
        else 0 end
        + (select count(*) from campus.course_enrollments e join campus.courses k on k.course_id = e.course_id
            where e.status = 'requested' and k.retired_at is null
              and (p_admin or exists (select 1 from campus.course_owners o where o.course_id = e.course_id and o.email = p_email))),
      -- מפקד/ת בקמפוס: האם מוניתי, וכמה אנשים יש לי
      'commander', exists (select 1 from campus.campus_commanders c where c.email = p_email),
      'team', (select count(*) from campus.campus_team t where t.commander = p_email),
      -- שקיפות ללומד: מי המפקדים שרואים את ההתקדמות שלי (שם בלבד, ורק מי שכבר נכנס לאתר)
      'commanders', (
        select coalesce(jsonb_agg(jsonb_build_object('name', coalesce(p.full_name, p.display_name)) order by t.created_at), '[]'::jsonb)
          from campus.campus_team t
          join campus.profiles p on lower(p.email) = t.commander and p.status = 'active'
         where t.member = p_email))
    else jsonb_build_object('owner_of', '[]'::jsonb, 'see', '[]'::jsonb, 'can', '[]'::jsonb, 'hidden', '[]'::jsonb, 'closed', '[]'::jsonb,
                            'by_request', '[]'::jsonb, 'levels', '{}'::jsonb, 'enrolled', '[]'::jsonb, 'asked', '[]'::jsonb, 'refused', '[]'::jsonb,
                            'inbox', 0, 'commander', false, 'team', 0, 'commanders', '[]'::jsonb) end;
$$;

-- ===============================================================
-- 5. לקורס מוסתר רק מנהל מערכת מצרף אנשים. אחראי של קורס פתוח או נעול ממשיך להזמין ולאשר בקשות בעצמו.
--    הכלל יושב על הטבלה שכל הזמנה עוברת בה (course_invite), וכולה מתבטלת יחד איתו.
-- ===============================================================
create or replace function campus_private.hidden_course_guard()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select auth.uid()) is not null and not campus_private.is_admin()
     and exists (select 1 from campus.courses k where k.course_id = new.course_id and k.status = 'hidden') then
    raise exception 'only an admin gives access to a hidden course' using errcode = '42501';
  end if;
  return new;
end;
$$;
revoke execute on function campus_private.hidden_course_guard() from public, anon, authenticated;

create trigger campus_course_invites_hidden
  before insert on campus.course_invites
  for each row execute function campus_private.hidden_course_guard();
