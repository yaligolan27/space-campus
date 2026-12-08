-- קמפוס חלל: לוח הבקרה למפתחים (מנהלים בלבד)
-- המיגרציה הזו רק מוסיפה. היא לא משנה אף טבלה, הרשאה או טריגר קיימים.
--   1. campus.client_errors        יומן תקלות שהאתר מדווח עליהן (הוספה בלבד)
--   2. campus.log_client_error()   הדרך היחידה לכתוב ליומן, עם קיצוץ טקסט ובלם הצפה
--   3. campus.admin_exam_results() ציוני המבחנים המסכמים, מתוך מצב הלמידה שהדפדפן מסנכרן
--   4. campus.admin_dashboard()    כל נתוני השימוש והלמידה, מסוכמים, ב-JSON אחד
--   5. campus.admin_user()         כל הפרטים על משתמש אחד
--   6. campus.admin_health()       בריאות הבאקאנד: נפח, חיבורים, תקלות, בדיקות שפיות
-- פונקציות admin_* בודקות קודם שהקורא הוא מנהל, ורק אז קוראות נתונים.
-- ההרשאה נבדקת עם campus_private.is_admin() (מנהל פעיל) מהמיגרציה הקודמת.

-- ---------------------------------------------------------------
-- יומן תקלות מהאתר
-- ---------------------------------------------------------------
create table campus.client_errors (
  id          bigint generated always as identity primary key,
  user_id     uuid references auth.users (id) on delete set null,
  level       text not null default 'error' check (level in ('error', 'warn')),
  source      text not null default 'page',   -- page / sync / auth / api / אחר
  page        text,
  message     text not null,
  stack       text,
  context     jsonb,
  user_agent  text,
  app_version text,
  created_at  timestamptz not null default now()
);

create index client_errors_time_idx on campus.client_errors (created_at desc);

comment on table campus.client_errors is 'תקלות שהאתר דיווח עליהן (שגיאות קוד, כשלי סנכרון, כשלי התחברות). נכתב רק דרך campus.log_client_error, נקרא רק על ידי מנהלים.';

alter table campus.client_errors enable row level security;
revoke all on campus.client_errors from anon, authenticated;
grant select on campus.client_errors to authenticated;

create policy "client_errors: admin read" on campus.client_errors
  for select to authenticated using ((select campus_private.is_admin()));

-- כתיבה ליומן: כל משתמש מחובר (גם ממתין לאישור, כדי לתפוס תקלות התחברות).
-- יש קיצוץ אורכים ובלם הצפה: מעבר ל-300 דיווחים בשעה פשוט מפסיקים לרשום.
create or replace function campus.log_client_error(
  p_message     text,
  p_source      text default 'page',
  p_page        text default null,
  p_stack       text default null,
  p_context     jsonb default null,
  p_level       text default 'error',
  p_app_version text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_recent integer;
  v_agent  text;
begin
  if (select auth.uid()) is null or p_message is null or btrim(p_message) = '' then
    return;
  end if;

  select count(*) into v_recent
  from campus.client_errors
  where created_at > now() - interval '1 hour';
  if v_recent >= 300 then
    return;
  end if;

  begin
    v_agent := current_setting('request.headers', true)::json ->> 'user-agent';
  exception when others then
    v_agent := null;
  end;

  insert into campus.client_errors (user_id, level, source, page, message, stack, context, user_agent, app_version)
  values (
    (select auth.uid()),
    case when p_level in ('error', 'warn') then p_level else 'error' end,
    left(coalesce(nullif(btrim(p_source), ''), 'page'), 40),
    left(p_page, 300),
    left(p_message, 1000),
    left(p_stack, 6000),
    case when p_context is not null and pg_column_size(p_context) <= 8000 then p_context end,
    left(v_agent, 300),
    left(p_app_version, 40)
  );
end;
$$;

revoke execute on function campus.log_client_error(text, text, text, text, jsonb, text, text) from public, anon;
grant execute on function campus.log_client_error(text, text, text, text, jsonb, text, text) to authenticated, service_role;

-- ---------------------------------------------------------------
-- ציוני מבחנים מסכמים
-- מנוע הפרקים שומר תוצאת מבחן במפתח campus:<מזהה המבחן>:exam, עם הערך {score, best, passed, day}
-- (ציון בין 0 ל-1). המפתחות האלה מסתנכרנים לטבלה campus.user_state, ומשם הם נקראים כאן.
-- מזהה המבחן הוא מזהה פרק (apollo-01) או מזהה מבחן חלק (apollo-p1). השיוך לחלקים נעשה לפי קובצי הקורס בריפו.
-- p_user: משתמש אחד, או null לכולם.
-- ---------------------------------------------------------------
create or replace function campus.admin_exam_results(p_user uuid default null)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;

  return (
    select coalesce(jsonb_agg(to_jsonb(r) order by r.exam_id, r.user_id), '[]'::jsonb)
    from (
      select s.user_id,
             (regexp_match(s.key, '^campus:([^:]+):exam$'))[1] as exam_id,
             -- ציון בין 0 ל-1. ערך מעל 1 מתפרש כאחוזים, למקרה שהמנוע ישנה את הייצוג.
             round(least(greatest(case when v.best > 1 then v.best / 100 else v.best end, 0), 1), 4) as best,
             round(least(greatest(case when v.last > 1 then v.last / 100 else v.last end, 0), 1), 4) as score,
             coalesce(s.value -> 'passed' = 'true'::jsonb, false) as passed,
             s.value ->> 'day' as day,
             s.updated_at
      from campus.user_state s
      cross join lateral (
        select coalesce(
                 case when jsonb_typeof(s.value -> 'best') = 'number' then (s.value ->> 'best')::numeric end,
                 case when jsonb_typeof(s.value -> 'score') = 'number' then (s.value ->> 'score')::numeric end) as best,
               coalesce(
                 case when jsonb_typeof(s.value -> 'score') = 'number' then (s.value ->> 'score')::numeric end,
                 case when jsonb_typeof(s.value -> 'best') = 'number' then (s.value ->> 'best')::numeric end) as last
      ) v
      where s.key ~ '^campus:[^:]+:exam$'
        and jsonb_typeof(s.value) = 'object'
        and v.best is not null
        and (p_user is null or s.user_id = p_user)
    ) r
  );
end;
$$;

revoke execute on function campus.admin_exam_results(uuid) from public, anon;
grant execute on function campus.admin_exam_results(uuid) to authenticated, service_role;

-- ---------------------------------------------------------------
-- נתוני שימוש ולמידה
-- ימים נספרים לפי שעון ישראל. p_days: כמה ימים אחורה להציג בגרפים (7 עד 180).
-- ---------------------------------------------------------------
create or replace function campus.admin_dashboard(p_days integer default 30)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_tz    constant text := 'Asia/Jerusalem';
  v_days  integer := least(greatest(coalesce(p_days, 30), 7), 180);
  v_today date := (now() at time zone v_tz)::date;
  v_from  date;
  v_since timestamptz;
  v_out   jsonb;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  v_from  := v_today - (v_days - 1);
  v_since := v_from::timestamp at time zone v_tz;

  select jsonb_build_object(
    'generated_at', now(),
    'days', v_days,
    'today', v_today,

    'totals', jsonb_build_object(
      'users',        (select count(*) from campus.profiles),
      'students',     (select count(*) from campus.profiles where role not in ('instructor', 'admin')),
      'instructors',  (select count(*) from campus.profiles where role = 'instructor'),
      'admins',       (select count(*) from campus.profiles where role = 'admin'),
      'pending',      (select count(*) from campus.profiles where status = 'pending'),
      'blocked',      (select count(*) from campus.profiles where status = 'blocked'),
      'invites_open', (select count(*) from campus.invites where accepted_at is null),
      'invites_total', (select count(*) from campus.invites),
      'new_users_7d', (select count(*) from campus.profiles where created_at > now() - interval '7 days'),
      'active_today', (select count(distinct user_id) from campus.review_log
                        where (reviewed_at at time zone v_tz)::date = v_today),
      'active_7d',    (select count(distinct user_id) from campus.review_log where reviewed_at > now() - interval '7 days'),
      'active_prev_7d', (select count(distinct user_id) from campus.review_log
                        where reviewed_at > now() - interval '14 days' and reviewed_at <= now() - interval '7 days'),
      'retained_7d',  (select count(*) from (
                          select user_id from campus.review_log
                           where reviewed_at > now() - interval '14 days' and reviewed_at <= now() - interval '7 days'
                          intersect
                          select user_id from campus.review_log where reviewed_at > now() - interval '7 days') r),
      'active_30d',   (select count(distinct user_id) from campus.review_log where reviewed_at > now() - interval '30 days'),
      'reviews_total', (select count(*) from campus.review_log),
      'reviews_7d',   (select count(*) from campus.review_log where reviewed_at > now() - interval '7 days'),
      'reviews_prev_7d', (select count(*) from campus.review_log
                        where reviewed_at > now() - interval '14 days' and reviewed_at <= now() - interval '7 days'),
      'accuracy_7d',  (select round(avg(correct::int)::numeric, 4) from campus.review_log where reviewed_at > now() - interval '7 days'),
      'accuracy_prev_7d', (select round(avg(correct::int)::numeric, 4) from campus.review_log
                        where reviewed_at > now() - interval '14 days' and reviewed_at <= now() - interval '7 days'),
      'median_response_ms', (select percentile_cont(0.5) within group (order by response_ms)
                        from campus.review_log where reviewed_at > now() - interval '30 days' and response_ms is not null),
      'topics_passed', (select count(*) from campus.topic_progress where status in ('quiz_passed', 'mastered')),
      'topics_passed_7d', (select count(*) from campus.topic_progress where quiz_passed_at > now() - interval '7 days')
    ),

    -- שורה לכל יום, גם ימים ריקים
    'daily', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'date', d.day,
               'active_users', coalesce(r.active_users, 0),
               'reviews', coalesce(r.reviews, 0),
               'correct', coalesce(r.correct, 0),
               'new_users', coalesce(n.new_users, 0),
               'quiz_passes', coalesce(q.quiz_passes, 0)) order by d.day), '[]'::jsonb)
      from (select generate_series(v_from, v_today, interval '1 day')::date as day) d
      left join (
        select (reviewed_at at time zone v_tz)::date as day,
               count(distinct user_id) as active_users, count(*) as reviews,
               count(*) filter (where correct) as correct
        from campus.review_log where reviewed_at >= v_since group by 1) r on r.day = d.day
      left join (
        select (created_at at time zone v_tz)::date as day, count(*) as new_users
        from campus.profiles where created_at >= v_since group by 1) n on n.day = d.day
      left join (
        select (quiz_passed_at at time zone v_tz)::date as day, count(*) as quiz_passes
        from campus.topic_progress where quiz_passed_at >= v_since group by 1) q on q.day = d.day
    ),

    -- מתי לומדים: יום בשבוע (0 = ראשון) ושעה, לפי שעון ישראל
    'hours', (
      select coalesce(jsonb_agg(jsonb_build_object('dow', dow, 'hour', hour, 'reviews', reviews)), '[]'::jsonb)
      from (
        select extract(dow from reviewed_at at time zone v_tz)::int as dow,
               extract(hour from reviewed_at at time zone v_tz)::int as hour,
               count(*) as reviews
        from campus.review_log where reviewed_at >= v_since group by 1, 2) h
    ),

    -- משפך לכל נושא: כמה התחילו, כמה עברו בוחן, כמה שולטים
    'topics', (
      select coalesce(jsonb_agg(to_jsonb(t) order by t.course_id, t.chapter_id, t.topic_id), '[]'::jsonb)
      from (
        select course_id, chapter_id, topic_id,
               count(*) filter (where status <> 'not_started') as started,
               count(*) filter (where status = 'in_progress') as in_progress,
               count(*) filter (where status in ('quiz_passed', 'mastered')) as passed,
               count(*) filter (where status = 'mastered') as mastered,
               round(avg(best_score), 1) as avg_best_score
        from campus.topic_progress group by 1, 2, 3) t
    ),

    -- כמה חניכים התחילו כל פרק (חניכים בלבד, בלי צוות)
    'chapters', (
      select coalesce(jsonb_agg(to_jsonb(c) order by c.course_id, c.chapter_id), '[]'::jsonb)
      from (
        select t.course_id, t.chapter_id,
               count(distinct t.user_id) filter (where t.status <> 'not_started') as started,
               count(*) filter (where t.status in ('quiz_passed', 'mastered')) as topics_passed
        from campus.topic_progress t
        join campus.profiles p on p.id = t.user_id and p.role = 'student'
        group by 1, 2) c
    ),

    -- ציוני המבחנים המסכמים, שורה לכל משתמש ומבחן
    'exam_results', campus.admin_exam_results(null),

    -- השאלות הקשות: לפחות 5 ניסיונות, מהדיוק הנמוך לגבוה
    'hard_items', (
      select coalesce(jsonb_agg(to_jsonb(i) order by i.accuracy, i.attempts desc), '[]'::jsonb)
      from (
        select course_id, topic_id, item_id,
               count(*) as attempts, count(distinct user_id) as learners,
               round(avg(correct::int)::numeric, 3) as accuracy,
               (percentile_cont(0.5) within group (order by response_ms))::int as median_ms
        from campus.review_log where reviewed_at >= v_since
        group by 1, 2, 3 having count(*) >= 5
        order by avg(correct::int), count(*) desc limit 10) i
    ),

    -- שורה לכל משתמש. הסטריק מחושב בשרת מהיומן (campus.streak), כמו שהלומד רואה אותו.
    'learners', (
      select coalesce(jsonb_agg(to_jsonb(l) order by l.last_active desc nulls last), '[]'::jsonb)
      from (
        select p.id, p.display_name, p.email, p.role, p.status, c.name as cohort, p.created_at as joined_at,
               r.last_active, coalesce(r.reviews_7d, 0) as reviews_7d, coalesce(r.reviews_30d, 0) as reviews_30d,
               r.accuracy_30d, coalesce(t.topics_passed, 0) as topics_passed,
               coalesce((k.s ->> 'current')::int, 0) as streak_days,
               coalesce((k.s ->> 'best')::int, 0) as longest_streak,
               coalesce((k.s ->> 'today_done')::boolean, false) as today_done
        from campus.profiles p
        left join campus.cohorts c on c.id = p.cohort_id
        left join (
          select user_id, max(reviewed_at) as last_active,
                 count(*) filter (where reviewed_at > now() - interval '7 days') as reviews_7d,
                 count(*) filter (where reviewed_at > now() - interval '30 days') as reviews_30d,
                 round((avg(correct::int) filter (where reviewed_at > now() - interval '30 days'))::numeric, 3) as accuracy_30d
          from campus.review_log group by 1) r on r.user_id = p.id
        left join (
          select user_id, count(*) as topics_passed
          from campus.topic_progress where status in ('quiz_passed', 'mastered') group by 1) t on t.user_id = p.id
        left join lateral (
          select case when r.user_id is not null then campus.streak(p.id) end as s) k on true) l
    ),

    -- שינויי הרשאות אחרונים (מי, למי, מה)
    'audit', (
      select coalesce(jsonb_agg(to_jsonb(a) order by a.at desc), '[]'::jsonb)
      from (
        select l.at, l.action, l.details, pa.display_name as actor_name, pt.display_name as target_name
        from campus.audit_log l
        left join campus.profiles pa on pa.id = l.actor
        left join campus.profiles pt on pt.id = l.target_user
        order by l.at desc limit 15) a
    )
  ) into v_out;

  return v_out;
end;
$$;

revoke execute on function campus.admin_dashboard(integer) from public, anon;
grant execute on function campus.admin_dashboard(integer) to authenticated, service_role;

-- ---------------------------------------------------------------
-- כל הפרטים על משתמש אחד
-- ---------------------------------------------------------------
create or replace function campus.admin_user(p_user uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_tz    constant text := 'Asia/Jerusalem';
  v_today date := (now() at time zone v_tz)::date;
  v_from  date := v_today - 29;
  v_since timestamptz;
  v_profile jsonb;
  v_sign_in timestamptz;
  v_has_reviews boolean;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  v_since := v_from::timestamp at time zone v_tz;

  select jsonb_build_object(
           'id', p.id, 'display_name', p.display_name, 'email', p.email, 'avatar_url', p.avatar_url,
           'role', p.role, 'status', p.status, 'cohort', c.name, 'joined_at', p.created_at,
           'invited_at', i.created_at)
    into v_profile
  from campus.profiles p
  left join campus.cohorts c on c.id = p.cohort_id
  left join campus.invites i on i.email = lower(p.email)
  where p.id = p_user;
  if v_profile is null then
    raise exception 'user not found' using errcode = 'P0002';
  end if;

  begin
    execute 'select last_sign_in_at from auth.users where id = $1' into v_sign_in using p_user;
  exception when others then v_sign_in := null;
  end;

  select exists (select 1 from campus.review_log r where r.user_id = p_user) into v_has_reviews;

  return jsonb_build_object(
    'generated_at', now(),
    'profile', v_profile || jsonb_build_object('last_sign_in', v_sign_in),
    'streak', case when v_has_reviews then campus.streak(p_user) end,
    'pause', (
      select jsonb_build_object('from_date', sp.from_date, 'until_date', sp.until_date, 'reason', sp.reason)
      from campus.streak_pauses sp
      where sp.user_id = p_user and v_today between sp.from_date and sp.until_date
      order by sp.until_date desc limit 1),

    'totals', (
      select jsonb_build_object(
        'reviews_total', count(*),
        'reviews_7d', count(*) filter (where r.reviewed_at > now() - interval '7 days'),
        'reviews_30d', count(*) filter (where r.reviewed_at >= v_since),
        'accuracy_30d', round((avg(r.correct::int) filter (where r.reviewed_at >= v_since))::numeric, 3),
        'accuracy_all', round(avg(r.correct::int)::numeric, 3),
        'active_days_30d', count(distinct (r.reviewed_at at time zone v_tz)::date) filter (where r.reviewed_at >= v_since),
        'first_active', min(r.reviewed_at),
        'last_active', max(r.reviewed_at))
      from campus.review_log r where r.user_id = p_user),

    'daily', (
      select jsonb_agg(jsonb_build_object('date', d.day, 'reviews', coalesce(x.reviews, 0), 'correct', coalesce(x.correct, 0)) order by d.day)
      from (select generate_series(v_from, v_today, interval '1 day')::date as day) d
      left join (
        select (r.reviewed_at at time zone v_tz)::date as day, count(*) as reviews, count(*) filter (where r.correct) as correct
        from campus.review_log r where r.user_id = p_user and r.reviewed_at >= v_since group by 1) x on x.day = d.day),

    -- התקדמות לפי פרק
    'chapters', (
      select coalesce(jsonb_agg(to_jsonb(c) order by c.course_id, c.chapter_id), '[]'::jsonb)
      from (
        select t.course_id, t.chapter_id,
               count(*) filter (where t.status <> 'not_started') as topics_started,
               count(*) filter (where t.status in ('quiz_passed', 'mastered')) as topics_passed,
               count(*) filter (where t.status = 'mastered') as topics_mastered,
               round(avg(t.best_score), 1) as avg_best_score,
               max(t.updated_at) as updated_at
        from campus.topic_progress t where t.user_id = p_user group by 1, 2) c),

    'exams', campus.admin_exam_results(p_user),

    -- השאלות שהמשתמש טועה בהן הכי הרבה (לפחות 3 ניסיונות)
    'weak_items', (
      select coalesce(jsonb_agg(to_jsonb(w) order by w.accuracy, w.attempts desc), '[]'::jsonb)
      from (
        select r.course_id, r.topic_id, r.item_id, count(*) as attempts,
               round(avg(r.correct::int)::numeric, 3) as accuracy, max(r.reviewed_at) as last_reviewed
        from campus.review_log r where r.user_id = p_user
        group by 1, 2, 3 having count(*) >= 3 and avg(r.correct::int) < 0.7
        order by avg(r.correct::int), count(*) desc limit 5) w),

    'errors', (
      select coalesce(jsonb_agg(to_jsonb(e) order by e.created_at desc), '[]'::jsonb)
      from (
        select c.created_at, c.level, c.source, c.page, c.message
        from campus.client_errors c where c.user_id = p_user
        order by c.created_at desc limit 5) e)
  );
end;
$$;

revoke execute on function campus.admin_user(uuid) from public, anon;
grant execute on function campus.admin_user(uuid) to authenticated, service_role;

-- ---------------------------------------------------------------
-- בריאות הבאקאנד
-- כל בדיקה שתלויה בהרשאות מערכת עטופה, כך שאם היא לא זמינה מוחזר null ולא שגיאה.
-- ---------------------------------------------------------------
create or replace function campus.admin_health()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_tz    constant text := 'Asia/Jerusalem';
  v_today date := (now() at time zone v_tz)::date;
  v_db    jsonb;
  v_conn  jsonb;
  v_tables jsonb;
  v_migs  jsonb;
  v_slow  jsonb;
  v_auth  jsonb;
  v_rel   regclass;
  v_rows  bigint;
  v_t     record;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;

  -- נפח ומונים כלליים של בסיס הנתונים
  begin
    select jsonb_build_object(
             'size_bytes', pg_catalog.pg_database_size(d.datname),
             'commits', d.xact_commit, 'rollbacks', d.xact_rollback,
             'deadlocks', d.deadlocks, 'conflicts', d.conflicts,
             'temp_files', d.temp_files, 'stats_reset', d.stats_reset)
      into v_db
    from pg_catalog.pg_stat_database d where d.datname = pg_catalog.current_database();
  exception when others then v_db := null;
  end;

  begin
    select jsonb_build_object(
             'total', count(*),
             'active', count(*) filter (where a.state = 'active'),
             'idle_in_transaction', count(*) filter (where a.state like 'idle in transaction%'),
             'waiting_on_lock', count(*) filter (where a.wait_event_type = 'Lock'),
             'longest_query_seconds', coalesce(round(extract(epoch from max(now() - a.query_start)
                                        filter (where a.state = 'active' and a.pid <> pg_catalog.pg_backend_pid()))), 0),
             'max', pg_catalog.current_setting('max_connections')::int)
      into v_conn
    from pg_catalog.pg_stat_activity a where a.datname = pg_catalog.current_database();
  exception when others then v_conn := null;
  end;

  -- גודל ומספר שורות לכל טבלה של הקמפוס
  v_tables := '[]'::jsonb;
  for v_t in
    select c.oid, c.relname
    from pg_catalog.pg_class c join pg_catalog.pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'campus' and c.relkind = 'r' order by c.relname
  loop
    v_rel := v_t.oid::regclass;
    execute format('select count(*) from %s', v_rel) into v_rows;
    v_tables := v_tables || jsonb_build_object(
      'table', v_t.relname, 'rows', v_rows, 'size_bytes', pg_catalog.pg_total_relation_size(v_rel));
  end loop;

  begin
    execute 'select coalesce(jsonb_agg(to_jsonb(m) order by m.version desc), ''[]''::jsonb)
             from (select version, name, applied_at from campus_meta.applied_migrations
                   order by version desc limit 5) m' into v_migs;
  exception when others then v_migs := null;
  end;

  -- השאילתות האיטיות ביותר שנוגעות לקמפוס (אם pg_stat_statements זמין)
  begin
    execute 'select coalesce(jsonb_agg(to_jsonb(s) order by s.mean_ms desc), ''[]''::jsonb)
             from (select left(query, 160) as query, calls, round(mean_exec_time::numeric, 1) as mean_ms,
                          round(max_exec_time::numeric, 1) as max_ms
                   from extensions.pg_stat_statements
                   where query ilike ''%campus.%'' and calls >= 3 and query not ilike ''%pg_stat_statements%''
                   order by mean_exec_time desc limit 5) s' into v_slow;
  exception when others then v_slow := null;
  end;

  begin
    execute 'select jsonb_build_object(
               ''users'', count(*),
               ''signed_in_24h'', count(*) filter (where last_sign_in_at > now() - interval ''24 hours''),
               ''signed_in_7d'', count(*) filter (where last_sign_in_at > now() - interval ''7 days''),
               ''never_signed_in'', count(*) filter (where last_sign_in_at is null),
               ''last_sign_in'', max(last_sign_in_at))
             from auth.users' into v_auth;
  exception when others then v_auth := null;
  end;

  return jsonb_build_object(
    'generated_at', now(),
    'postgres_version', pg_catalog.current_setting('server_version'),
    'database', v_db,
    'connections', v_conn,
    'tables', v_tables,
    'migrations', v_migs,
    'slow_queries', v_slow,
    'auth', v_auth,

    'errors', jsonb_build_object(
      'last_1h',  (select count(*) from campus.client_errors where created_at > now() - interval '1 hour' and level = 'error'),
      'last_24h', (select count(*) from campus.client_errors where created_at > now() - interval '24 hours' and level = 'error'),
      'prev_24h', (select count(*) from campus.client_errors
                    where created_at > now() - interval '48 hours' and created_at <= now() - interval '24 hours' and level = 'error'),
      'last_7d',  (select count(*) from campus.client_errors where created_at > now() - interval '7 days' and level = 'error'),
      'users_affected_24h', (select count(distinct user_id) from campus.client_errors
                    where created_at > now() - interval '24 hours' and level = 'error'),
      'daily', (
        select jsonb_agg(jsonb_build_object('date', d.day, 'errors', coalesce(e.errors, 0), 'warnings', coalesce(e.warnings, 0)) order by d.day)
        from (select generate_series(v_today - 13, v_today, interval '1 day')::date as day) d
        left join (
          select (created_at at time zone v_tz)::date as day,
                 count(*) filter (where level = 'error') as errors,
                 count(*) filter (where level = 'warn') as warnings
          from campus.client_errors where created_at > now() - interval '15 days' group by 1) e on e.day = d.day),
      -- אותה תקלה שחוזרת, מקובצת
      'groups', (
        select coalesce(jsonb_agg(to_jsonb(g) order by g.last_seen desc), '[]'::jsonb)
        from (
          select source, level, left(message, 200) as message, count(*) as count,
                 count(distinct user_id) as users, min(created_at) as first_seen, max(created_at) as last_seen,
                 (array_agg(page order by created_at desc))[1] as page
          from campus.client_errors where created_at > now() - interval '7 days'
          group by 1, 2, 3 order by max(created_at) desc limit 20) g),
      'recent', (
        select coalesce(jsonb_agg(to_jsonb(e) order by e.created_at desc), '[]'::jsonb)
        from (
          select c.id, c.created_at, c.level, c.source, c.page, c.message, c.stack, c.context,
                 c.user_agent, c.app_version, p.display_name as user_name
          from campus.client_errors c left join campus.profiles p on p.id = c.user_id
          order by c.created_at desc limit 40) e)
    ),

    -- בדיקות שפיות על הנתונים. כל מספר שאינו אפס מרמז על באג בקוד שכותב לבסיס הנתונים.
    'checks', jsonb_build_object(
      'users_without_profile', (select count(*) from auth.users u
                                 where not exists (select 1 from campus.profiles p where p.id = u.id)),
      'reviews_in_future',     (select count(*) from campus.review_log where reviewed_at > now() + interval '1 day'),
      'passed_without_date',   (select count(*) from campus.topic_progress
                                 where status in ('quiz_passed', 'mastered') and quiz_passed_at is null),
      'active_without_reviews_14d', (select count(*) from campus.profiles p
                                 where p.status = 'active' and p.role = 'student'
                                   and p.created_at < now() - interval '14 days'
                                   and not exists (select 1 from campus.review_log r where r.user_id = p.id)),
      'late_sync_7d',          (select count(*) from campus.review_log
                                 where created_at > now() - interval '7 days' and created_at - reviewed_at > interval '1 hour'),
      'reviews_7d',            (select count(*) from campus.review_log where created_at > now() - interval '7 days')
    )
  );
end;
$$;

revoke execute on function campus.admin_health() from public, anon;
grant execute on function campus.admin_health() to authenticated, service_role;
