-- =====================================================================
-- לוח הבקרה מתחבר למערכת ההרשאות ולמערכת המפקדים
--
-- שני שינויים, שניהם לקריאה בלבד:
--
-- 1. סטטיסטיקת הקורס לפי הרשאה. campus.staff_course_stats(מחזור) עונה לפי אותם כללים של מערכת המפקדים
--    (campus_private.staff_role): מפקד אישי מקבל רק את החניכים שהוצמדו אליו, סגל בכיר את כל המחזור,
--    ומנהל את כל המחזור או (בלי מחזור) את כל הלומדים בקורס.
--
-- 2. הנתונים מגיעים ממה שהאתר באמת שומר בחשבון. סנכרון ההתקדמות (campus/sync.js) מעתיק את מפתחות הדפדפן
--    אל campus.user_state כמו שהם, ולא כותב ל-review_log ול-topic_progress. לכן הפעילות נקראת מעכשיו מ:
--      campus:course:<קורס>:time   {days: {מספר יום: שניות לימוד}}
--      campus:course:<קורס>:sum    הסיכום שמערכת המפקדים מציגה (קריאה, נושאים, זמן, יום אחרון)
--      campus:<מבחן>:exam          {score, best, passed, day}
--      campus:<פרק>:first          {מזהה שאלה: 1 | 0.5 | 0} התשובה הראשונה לשאלת בדיקה
--    כל הערכים האלה נכתבים על ידי הדפדפן של הלומד, ולכן כל קריאה מהם בודקת צורה לפני המרה.
-- =====================================================================

-- ---------------------------------------------------------------
-- ימי לימוד: שורה לכל משתמש, קורס ויום שבו נרשם זמן לימוד
-- ---------------------------------------------------------------
create or replace function campus_private.study_days(p_course text default null)
returns table (user_id uuid, course_id text, day date, seconds integer)
language sql stable security definer set search_path = ''
as $$
  select s.user_id,
         (regexp_match(s.key, '^campus:course:([^:]+):time$'))[1] as course_id,
         case when d.key ~ '^[0-9]{4,6}$' then date '1970-01-01' + d.key::integer end as day,
         case when d.value ~ '^[0-9]{1,7}(\.[0-9]+)?$' then least(d.value::numeric, 86400)::integer else 0 end as seconds
  from campus.user_state s
  cross join lateral jsonb_each_text(
    case when jsonb_typeof(s.value -> 'days') = 'object' then s.value -> 'days' else '{}'::jsonb end) d
  where s.key ~ '^campus:course:[^:]+:time$'
    and (p_course is null or s.key = 'campus:course:' || p_course || ':time')
    and d.key ~ '^[0-9]{4,6}$'
    and d.value ~ '^[0-9]{1,7}(\.[0-9]+)?$';
$$;

revoke execute on function campus_private.study_days(text) from public, anon, authenticated;

-- ---------------------------------------------------------------
-- סטטיסטיקת קורס לפי הרשאה: שורה לכל חניך שהקורא רשאי לראות, והשאלות שהכי הרבה טועים בהן
-- ---------------------------------------------------------------
create or replace function campus.staff_course_stats(p_cohort uuid default null, p_course text default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid    uuid := (select auth.uid());
  v_admin  boolean := campus_private.is_admin();
  v_today  date := (now() at time zone 'Asia/Jerusalem')::date;
  v_role   text;
  v_course text;
  v_name   text;
  v_out    jsonb;
begin
  if not campus_private.is_staff() then
    raise exception 'staff only' using errcode = '42501';
  end if;

  if p_cohort is null then
    -- בלי מחזור: כל הלומדים בקורס. למנהלים בלבד.
    if not v_admin then
      raise exception 'admin only' using errcode = '42501';
    end if;
    v_role := 'admin';
    v_course := coalesce(nullif(p_course, ''), 'apollo');
    if v_course !~ '^[a-z0-9][a-z0-9_-]{0,39}$' then
      raise exception 'invalid course' using errcode = '22023';
    end if;
  else
    v_role := campus_private.staff_role(p_cohort);
    if v_role is null then
      raise exception 'not allowed' using errcode = '42501';
    end if;
    select c.course_id, c.name into v_course, v_name from campus.cohorts c where c.id = p_cohort;
    if not found then
      raise exception 'cohort not found' using errcode = '22023';
    end if;
  end if;

  with ppl as materialized (
    -- מחזור: החניכים המאושרים שהקורא רשאי לראות (מפקד אישי: רק מי שהוצמד אליו)
    select e.user_id, e.id as enrollment_id, coalesce(e.decided_at, e.created_at) as joined_at
      from campus.enrollments e
     where p_cohort is not null and e.cohort_id = p_cohort and e.status = 'approved'
       and (v_role in ('admin', 'lead') or e.commander_id = v_uid)
    union all
    -- כל הלומדים: חשבון פעיל שאינו סגל, שיש לו התקדמות שמורה בקורס או הרשמה מאושרת אליו
    select p.id, en.id, coalesce(en.joined_at, p.registered_at, p.created_at)
      from campus.profiles p
      left join lateral (
        select e.id, coalesce(e.decided_at, e.created_at) as joined_at
          from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id
         where e.user_id = p.id and e.status = 'approved' and c.course_id = v_course
         order by e.decided_at desc nulls last limit 1) en on true
     where p_cohort is null and p.status = 'active' and p.role <> 'admin'
       and not exists (select 1 from campus.course_staff s where s.user_id = p.id)
       and (en.id is not null or exists (
             select 1 from campus.user_state s
              where s.user_id = p.id
                and (s.key = 'campus:course:' || v_course || ':sum' or starts_with(s.key, 'campus:' || v_course || '-'))))
  )
  select jsonb_build_object(
    'generated_at', now(),
    'today', v_today,
    'role', v_role,
    'course_id', v_course,
    'cohort', case when p_cohort is not null then jsonb_build_object('id', p_cohort, 'name', v_name) end,

    -- המחזורים שהקורא יכול לבחור, עם התפקיד שלו בכל אחד
    'cohorts', (
      select coalesce(jsonb_agg(to_jsonb(k) order by k.starts_on nulls last, k.name), '[]'::jsonb)
      from (
        select c.id, c.name, c.course_id, c.starts_on,
               case when v_admin then 'admin' else r.role end as role,
               (select count(*) from campus.enrollments e
                 where e.cohort_id = c.id and e.status = 'approved'
                   and (v_admin or r.role = 'lead' or e.commander_id = v_uid)) as trainees
        from campus.cohorts c
        left join campus.course_staff r on r.cohort_id = c.id and r.user_id = v_uid
        where v_admin or r.user_id is not null) k
    ),

    -- שורה לכל חניך בטווח: ציוני המבחנים והסיכום שהדפדפן שלו שמר
    'people', (
      select coalesce(jsonb_agg(to_jsonb(q) order by q.name, q.user_id), '[]'::jsonb)
      from (
        select x.user_id, x.enrollment_id, x.joined_at,
               coalesce(nullif(btrim(pr.full_name), ''), pr.display_name) as name,
               campus_private.exam_results(x.user_id) as exams,
               (select s.value from campus.user_state s
                 where s.user_id = x.user_id and s.key = 'campus:course:' || v_course || ':sum'
                   and jsonb_typeof(s.value) = 'object' and pg_column_size(s.value) <= 16384) as summary,
               (select max(s.updated_at) from campus.user_state s where s.user_id = x.user_id) as last_sync
        from ppl x
        join campus.profiles pr on pr.id = x.user_id) q
    ),

    -- שאלות הבדיקה שהכי הרבה טועים בהן בניסיון הראשון (לפחות 3 לומדים ענו עליהן)
    'hard_items', (
      select coalesce(jsonb_agg(to_jsonb(i) order by i.score, i.learners desc, i.chapter_id, i.item_id), '[]'::jsonb)
      from (
        select f.chapter_id, f.item_id, count(*) as learners, round(avg(f.val), 3) as score
        from (
          select split_part(s.key, ':', 2) as chapter_id, a.key as item_id,
                 case when a.value ~ '^(0|1)(\.[0-9]{1,3})?$' then least(a.value::numeric, 1) end as val
          from ppl x
          join campus.user_state s on s.user_id = x.user_id
           and s.key ~ '^campus:[^:]+:first$'
           and starts_with(s.key, 'campus:' || v_course || '-')
          cross join lateral jsonb_each_text(
            case when jsonb_typeof(s.value) = 'object' then s.value else '{}'::jsonb end) a
          where char_length(a.key) between 1 and 80) f
        where f.val is not null
        group by f.chapter_id, f.item_id
        having count(*) >= 3
        order by avg(f.val), count(*) desc, f.chapter_id, f.item_id
        limit 10) i
    )
  ) into v_out;

  return v_out;
end;
$$;

comment on function campus.staff_course_stats(uuid, text) is
  'סטטיסטיקת קורס לפי הרשאה: מפקד אישי רואה את החניכים שלו, סגל בכיר את המחזור, מנהל את המחזור או את כל הלומדים.';

revoke execute on function campus.staff_course_stats(uuid, text) from public, anon;
grant execute on function campus.staff_course_stats(uuid, text) to authenticated, service_role;

-- ---------------------------------------------------------------
-- תמונת השימוש למנהלים. מחליף את הגרסה שקראה מ-review_log ומ-topic_progress (טבלאות שהאתר לא כותב אליהן).
-- "פעיל" ביום מסוים הוא לומד מחובר שנרשם לו זמן לימוד באותו יום. מנהלים וסגל לא נספרים כלומדים.
-- ---------------------------------------------------------------
create or replace function campus.admin_dashboard(p_days integer default 30)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_tz    constant text := 'Asia/Jerusalem';
  v_days  integer := least(greatest(coalesce(p_days, 30), 7), 180);
  v_today date := (now() at time zone v_tz)::date;
  v_from  date;
  v_out   jsonb;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  v_from := v_today - (v_days - 1);

  with learners as materialized (
    select p.id
      from campus.profiles p
     where p.status = 'active' and p.role <> 'admin'
       and not exists (select 1 from campus.course_staff s where s.user_id = p.id)
  ),
  act as materialized (
    select d.user_id, d.day, sum(d.seconds) as seconds
      from campus_private.study_days() d
      join learners l on l.id = d.user_id
     where d.day > v_today - greatest(v_days, 30) and d.day <= v_today and d.seconds > 0
     group by d.user_id, d.day
  )
  select jsonb_build_object(
    'generated_at', now(),
    'days', v_days,
    'today', v_today,

    'totals', jsonb_build_object(
      'users',          (select count(*) from campus.profiles),
      'registered',     (select count(*) from campus.profiles where registered_at is not null),
      'learners',       (select count(*) from learners),
      'admins',         (select count(*) from campus.profiles where role = 'admin'),
      'staff',          (select count(distinct user_id) from campus.course_staff),
      'pending',        (select count(*) from campus.profiles where status = 'pending' and registered_at is not null),
      'unregistered',   (select count(*) from campus.profiles where status = 'pending' and registered_at is null),
      'blocked',        (select count(*) from campus.profiles where status = 'blocked'),
      'new_users_7d',   (select count(*) from campus.profiles where created_at > now() - interval '7 days'),
      'cohorts',        (select count(*) from campus.cohorts),
      'trainees',       (select count(distinct user_id) from campus.enrollments where status = 'approved'),
      'requests',       (select count(*) from campus.enrollments where status = 'requested'),
      'registration_mode', campus_private.setting('registration_mode', '"open"'::jsonb) #>> '{}',
      'synced_users',   (select count(distinct s.user_id) from campus.user_state s join learners l on l.id = s.user_id
                          where s.key like 'campus:%'),
      'last_sync',      (select max(s.updated_at) from campus.user_state s where s.key like 'campus:%'),
      'active_today',   (select count(distinct user_id) from act where day = v_today),
      'active_7d',      (select count(distinct user_id) from act where day > v_today - 7),
      'active_prev_7d', (select count(distinct user_id) from act where day > v_today - 14 and day <= v_today - 7),
      'retained_7d',    (select count(*) from (
                            select user_id from act where day > v_today - 14 and day <= v_today - 7
                            intersect
                            select user_id from act where day > v_today - 7) r),
      'active_30d',     (select count(distinct user_id) from act where day > v_today - 30),
      'minutes_7d',     (select coalesce(round(sum(seconds) / 60.0), 0) from act where day > v_today - 7),
      'minutes_prev_7d', (select coalesce(round(sum(seconds) / 60.0), 0) from act where day > v_today - 14 and day <= v_today - 7)
    ),

    -- שורה לכל יום, גם ימים ריקים
    'daily', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'date', d.day,
               'active_users', coalesce(a.active_users, 0),
               'minutes', coalesce(a.minutes, 0),
               'new_users', coalesce(n.new_users, 0)) order by d.day), '[]'::jsonb)
      from (select generate_series(v_from, v_today, interval '1 day')::date as day) d
      left join (
        select day, count(distinct user_id) as active_users, round(sum(seconds) / 60.0) as minutes
          from act group by day) a on a.day = d.day
      left join (
        select (created_at at time zone v_tz)::date as day, count(*) as new_users
          from campus.profiles where created_at >= v_from::timestamp at time zone v_tz group by 1) n on n.day = d.day
    ),

    -- הפעולות האחרונות ביומן הביקורת (מי, למי, מה)
    'audit', (
      select coalesce(jsonb_agg(to_jsonb(a) order by a.at desc), '[]'::jsonb)
      from (
        select l.at, l.action, l.details,
               coalesce(nullif(btrim(pa.full_name), ''), pa.display_name) as actor_name,
               coalesce(nullif(btrim(pt.full_name), ''), pt.display_name) as target_name
        from campus.audit_log l
        left join campus.profiles pa on pa.id = l.actor
        left join campus.profiles pt on pt.id = l.target_user
        order by l.at desc limit 15) a
    )
  ) into v_out;

  return v_out;
end;
$$;

comment on function campus.admin_dashboard(integer) is
  'תמונת השימוש ללוח הבקרה: חשבונות, לומדים פעילים וזמן לימוד בכל יום (מתוך ההתקדמות שמסתנכרנת לחשבונות). למנהלים בלבד.';

revoke execute on function campus.admin_dashboard(integer) from public, anon;
grant execute on function campus.admin_dashboard(integer) to authenticated, service_role;
