-- מה מנהלים צריכים לראות ולעשות (בקשת המשתמשת, 24.12.2026): מי צריך תשומת לב עכשיו ולמה, יעד עם תאריך לסיום קורס,
-- הודעה ללומדים, תמונה של קורס עד רמת הנושא, השוואה בין הצוותים ומה קרה לאחרונה.
--
--   1. campus.course_goals: עד מתי אדם מסיים קורס. קובעים מנהל מערכת, או מנהל/ת לאנשים שלהם. הלומד רואה את היעד בקמפוס.
--   2. campus.messages, campus.message_to: הודעה מהנהלת הקמפוס או ממנהל/ת ללומדים, ומתי נקראה.
--   3. campus.manage_pulse(): מי צריך תשומת לב, השבוע במספרים, מה קרה לאחרונה, והצוותים. לכל הקמפוס, או לרשימה אחת.
--   4. campus.course_insight(): לכל פרק ונושא כמה התחילו, סיימו, התוצאות, ואיפה עצרו.
-- רק מוסיפה. me_campus ו-my_team מקבלות תוספת, ואין שינוי בטבלאות קיימות.

-- ===============================================================
-- 1. טבלאות
-- ===============================================================
create table campus.course_goals (
  email      text not null check (email = lower(email) and email like '%_@_%' and char_length(email) <= 200),
  course_id  text not null references campus.courses (course_id) on delete cascade,
  due        date not null,
  base       integer not null default 0,
  set_by     uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (email, course_id)
);
comment on table campus.course_goals is 'יעד: עד איזה יום האדם מסיים את כל הנושאים בקורס. base: כמה נושאים כבר הושלמו כשהיעד נקבע, כדי לדעת אם הקצב מספיק.';

create table campus.messages (
  id         bigint generated always as identity primary key,
  sender     uuid references auth.users (id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index messages_sender_idx on campus.messages (sender, created_at desc);
create table campus.message_to (
  message_id bigint not null references campus.messages (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  seen_at    timestamptz,
  primary key (message_id, user_id)
);
create index message_to_user_idx on campus.message_to (user_id, message_id desc);
comment on table campus.messages is 'הודעות ממנהלי המערכת וממנהלים ללומדים. נראות רק למי ששלח, למי שקיבל ולמנהלי המערכת.';

alter table campus.course_goals enable row level security;
alter table campus.messages     enable row level security;
alter table campus.message_to   enable row level security;
-- בלי מדיניות: הדפדפן מגיע לטבלאות האלה רק דרך הפונקציות שלמטה
revoke all on campus.course_goals, campus.messages, campus.message_to from public, anon, authenticated;

-- יעד נשמר לפי מייל (גם למי שעוד לא נכנס), ולכן הוא נמחק יחד עם החשבון כאן
create or replace function campus_private.goals_leave()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  delete from campus.course_goals g where g.email = lower(old.email);
  return old;
end;
$$;
create trigger campus_goals_leave after delete on campus.profiles for each row execute function campus_private.goals_leave();

-- ===============================================================
-- 2. מה מחשבים מהרשומה של הלומד
-- ===============================================================
-- שורה לכל נושא שהלומד פתח: מתי הושלם, התוצאה בבוחן (באחוזים) וכמה פעמים ניסה. המפתח ברשומה הוא L ומספר הנושא בפרק.
create or replace function campus_private.dig_topics(p_user uuid)
returns table (course_id text, ch text, n integer, pos integer, done date, pct integer, tries integer)
language sql stable security definer set search_path = ''
as $$
  select k.course_id, t.key, right(t.key, 2)::int, substr(l.key, 2)::int,
         campus_private.day_of(l.value ->> 'done'),
         case when campus_private.num(l.value -> 'test' -> 'of') > 0
              then least(100, round(100 * campus_private.num(l.value -> 'test' -> 'score') / campus_private.num(l.value -> 'test' -> 'of')))::int end,
         coalesce(campus_private.num(l.value -> 'mtries'), 0)::int
    from (select campus_private.dig_solo(p_user) as v) s
    cross join lateral jsonb_each(case when jsonb_typeof(s.v -> 'topics') = 'object' then s.v -> 'topics' else '{}'::jsonb end) t
    join campus.courses k on k.retired_at is null and k.settings ->> 'prefix' = left(t.key, -2)
    cross join lateral jsonb_each(case when jsonb_typeof(t.value -> 'lessons') = 'object' then t.value -> 'lessons' else '{}'::jsonb end) l
   where t.key ~ '^[a-z]{2,3}[0-9]{2}$' and l.key ~ '^L[0-9]{1,2}$' and jsonb_typeof(l.value) = 'object';
$$;

-- דקות הלמידה מיום מסוים והלאה
create or replace function campus_private.dig_minutes(p_user uuid, p_from date)
returns numeric
language sql stable security definer set search_path = ''
as $$
  select coalesce(sum(least(campus_private.num(d.value), 1440)), 0)
    from (select campus_private.dig_solo(p_user) as v) s
    cross join lateral jsonb_each(case when jsonb_typeof(s.v -> 'days') = 'object' then s.v -> 'days' else '{}'::jsonb end) d
   where campus_private.day_of(d.key) between p_from and (now() at time zone 'Asia/Jerusalem')::date;
$$;

-- היעדים, עם המצב של כל אחד: done הושלם, late התאריך עבר, behind הקצב לא מספיק, ok.
-- הקצב: מה שנותר כשהיעד נקבע מתחלק שווה על הימים. פיגור הוא יותר מעשירית הקורס (ולפחות שני נושאים).
create or replace function campus_private.goal_rows()
returns table (email text, course_id text, due date, start date, done integer, total integer, state text, by_name text)
language sql stable security definer set search_path = ''
as $$
  select y.email, y.course_id, y.due, y.start, y.done, y.total,
         case when y.total > 0 and y.done >= y.total then 'done'
              when y.today > y.due then 'late'
              when y.done < y.base + (y.total - y.base) * (y.today - y.start)::numeric / greatest(y.due - y.start, 1) - greatest(2, y.total / 10.0) then 'behind'
              else 'ok' end,
         y.by_name
    from (select g.email, g.course_id, g.due, g.base, (g.created_at at time zone 'Asia/Jerusalem')::date as start,
                 (now() at time zone 'Asia/Jerusalem')::date as today,
                 coalesce(c.done, 0)::int as done,
                 coalesce(nullif(c.total, 0), (select count(*) from campus.course_topics t where t.course_id = g.course_id and t.retired_at is null))::int as total,
                 (select coalesce(q.full_name, q.display_name) from campus.profiles q where q.id = g.set_by) as by_name
            from campus.course_goals g
            left join campus.profiles p on lower(p.email) = g.email
            join campus.courses k on k.course_id = g.course_id
            left join campus_private.dig_courses() c on c.user_id = p.id and c.course_id = g.course_id
           -- יעד של מי שאין לו עכשיו גישה לקורס לא נספר ולא מוצג; הוא חוזר עם הגישה
           where coalesce(p.status, '') <> 'blocked'
             and ((k.status = 'active' and k.enroll_mode = 'open') or p.role = 'admin'
                  or exists (select 1 from campus.course_enrollments e where e.user_id = p.id and e.course_id = g.course_id and e.status in ('active', 'completed'))
                  or exists (select 1 from campus.course_invites i where i.email = g.email and i.course_id = g.course_id and i.accepted_at is null))) y;
$$;

-- ===============================================================
-- 3. יעד עם תאריך
-- ===============================================================
-- p_due ריק: היעד מוסר. מי שאין לו גישה לקורס לא מקבל יעד, ונספר ב-skipped: קודם נותנים גישה.
create or replace function campus.goals_set(p_emails text[], p_course text, p_due date, p_commander text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_admin boolean := campus_private.is_admin();
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
  v_all   boolean := v_admin and btrim(coalesce(p_commander, '')) = '';
  v_cmd   text;
  v_open  boolean;
  v_raw   text;
  v_email text;
  v_user  uuid;
  n       integer := 0;
  v_skip  integer := 0;
begin
  if not v_all then v_cmd := campus_private.team_of(p_commander); end if;
  if p_emails is null or cardinality(p_emails) not between 1 and 500 then
    raise exception 'between 1 and 500 emails' using errcode = '22023';
  end if;
  if p_due is not null and (p_due <= v_today or p_due > v_today + 730) then
    raise exception 'date out of range' using errcode = '22023';
  end if;
  if not campus_private.can_give((select auth.uid()), p_course) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  select k.status = 'active' and k.enroll_mode = 'open' into v_open from campus.courses k where k.course_id = p_course;
  foreach v_raw in array p_emails loop
    v_email := campus_private.clean_email(v_raw);
    if v_email is null or (not v_all and not exists (select 1 from campus.campus_team t where t.commander = v_cmd and t.member = v_email)) then
      raise exception 'not in the team' using errcode = 'P0002';
    end if;
    v_user := null;
    select p.id into v_user from campus.profiles p where lower(p.email) = v_email and p.status <> 'blocked';
    if p_due is null then
      delete from campus.course_goals g where g.email = v_email and g.course_id = p_course;
      if not found then continue; end if;
    else
      if not (v_open
              or exists (select 1 from campus.course_enrollments e where e.user_id = v_user and e.course_id = p_course and e.status in ('active', 'completed'))
              or exists (select 1 from campus.course_invites i where i.email = v_email and i.course_id = p_course and i.accepted_at is null)
              or exists (select 1 from campus.profiles p where p.id = v_user and p.role = 'admin'))
         or (v_user is null and not exists (select 1 from campus.campus_team t where t.member = v_email)
                            and not exists (select 1 from campus.course_invites i where i.email = v_email)) then
        v_skip := v_skip + 1;
        continue;
      end if;
      insert into campus.course_goals as g (email, course_id, due, base, set_by)
      values (v_email, p_course, p_due, coalesce((select c.done::int from campus_private.dig_courses() c where c.user_id = v_user and c.course_id = p_course), 0), (select auth.uid()))
      on conflict (email, course_id) do update set due = excluded.due, set_by = excluded.set_by;
    end if;
    n := n + 1;
    perform campus_private.audit(case when p_due is null then 'goal_removed' else 'goal_set' end, v_user,
                                 jsonb_strip_nulls(jsonb_build_object('email', v_email, 'course_id', p_course, 'due', p_due)));
  end loop;
  return jsonb_build_object('ok', true, 'count', n, 'skipped', v_skip);
end;
$$;

-- ===============================================================
-- 4. הודעות ללומדים
-- ===============================================================
-- מנהל מערכת לכל חשבון פעיל, מנהל/ת לאנשים שלהם. מי שעוד לא נכנס לקמפוס לא מקבל, ונספר ב-skipped.
create or replace function campus.message_send(p_emails text[], p_body text, p_commander text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_admin boolean := campus_private.is_admin();
  v_all   boolean := v_admin and btrim(coalesce(p_commander, '')) = '';
  v_cmd   text;
  v_body  text := btrim(regexp_replace(coalesce(p_body, ''), E'\r', '', 'g'));
  v_mails text[];
  v_id    bigint;
  n       integer;
begin
  if not v_all then v_cmd := campus_private.team_of(p_commander); end if;
  if v_body = '' or char_length(v_body) > 2000 then
    raise exception 'message is empty or too long' using errcode = '22023';
  end if;
  select array_agg(distinct campus_private.clean_email(e)) into v_mails from unnest(p_emails) e where campus_private.clean_email(e) is not null;
  if coalesce(cardinality(v_mails), 0) not between 1 and 500 then
    raise exception 'between 1 and 500 emails' using errcode = '22023';
  end if;
  if not v_all and exists (select 1 from unnest(v_mails) e where not exists (select 1 from campus.campus_team t where t.commander = v_cmd and t.member = e)) then
    raise exception 'not in the team' using errcode = 'P0002';
  end if;
  if (select count(*) from campus.messages m where m.sender = v_uid and m.created_at > now() - interval '24 hours') >= 30 then
    raise exception 'too many messages' using errcode = '54000';
  end if;
  insert into campus.messages (sender, body) values (v_uid, v_body) returning id into v_id;
  insert into campus.message_to (message_id, user_id)
    select v_id, p.id from campus.profiles p where lower(p.email) = any (v_mails) and p.status = 'active' and p.id <> v_uid;
  get diagnostics n = row_count;
  if n = 0 then
    raise exception 'nobody to write to' using errcode = 'P0002';
  end if;
  perform campus_private.audit('message_sent', null, jsonb_build_object('message', v_id, 'count', n));
  return jsonb_build_object('ok', true, 'id', v_id, 'count', n, 'skipped', cardinality(v_mails) - n);
end;
$$;

-- מה נשלח, ומי קרא. מנהל/ת: מה שהם שלחו. מנהל מערכת: הכול.
create or replace function campus.messages_sent()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_admin boolean := campus_private.is_admin();
begin
  if not (v_admin or campus_private.is_commander()) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object(
             'id', m.id, 'body', m.body, 'at', m.created_at, 'mine', m.sender = v_uid,
             'by', (select coalesce(p.full_name, p.display_name) from campus.profiles p where p.id = m.sender),
             'to', (select count(*) from campus.message_to x where x.message_id = m.id),
             'seen', (select count(*) from campus.message_to x where x.message_id = m.id and x.seen_at is not null),
             'people', (select coalesce(jsonb_agg(jsonb_build_object('name', y.name, 'email', y.email, 'seen', y.seen) order by y.seen, y.name), '[]'::jsonb)
                          from (select coalesce(p.full_name, p.display_name) as name, p.email, x.seen_at is not null as seen
                                  from campus.message_to x join campus.profiles p on p.id = x.user_id where x.message_id = m.id
                                 order by 3, 1 limit 100) y)) order by m.id desc), '[]'::jsonb)
      from (select * from campus.messages z where v_admin or z.sender = v_uid order by z.id desc limit 60) m);
end;
$$;

-- מחיקה: ההודעה נעלמת גם אצל מי שקיבל אותה
create or replace function campus.message_delete(p_id bigint)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  delete from campus.messages m where m.id = p_id and campus_private.is_active()
     and (campus_private.is_admin() or m.sender = (select auth.uid()));
  if not found then
    raise exception 'message not found' using errcode = 'P0002';
  end if;
  perform campus_private.audit('message_deleted', null, jsonb_build_object('message', p_id));
  return jsonb_build_object('ok', true);
end;
$$;

-- ההודעות שקיבלתי. p_seen: הן מוצגות עכשיו על המסך, ונרשמות כנקראו
create or replace function campus.my_messages(p_seen boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_out jsonb;
begin
  if v_uid is null or not campus_private.is_active() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('id', z.id, 'body', z.body, 'at', z.created_at, 'new', z.seen_at is null, 'by', z.by) order by z.id desc), '[]'::jsonb) into v_out
    from (select m.id, m.body, m.created_at, x.seen_at,
                 (select coalesce(p.full_name, p.display_name) from campus.profiles p where p.id = m.sender) as by
            from campus.message_to x join campus.messages m on m.id = x.message_id
           where x.user_id = v_uid order by m.id desc limit 60) z;
  if p_seen then
    update campus.message_to x set seen_at = now() where x.user_id = v_uid and x.seen_at is null;
  end if;
  return v_out;
end;
$$;

-- ===============================================================
-- 5. מי צריך תשומת לב, השבוע, מה קרה לאחרונה, והצוותים
-- ===============================================================
-- p_commander ריק: למנהל מערכת כל הקמפוס, למנהל/ת הרשימה שלהם. כל אדם מופיע פעם אחת, בסיבה הדחופה ביותר.
-- מי שלומד במערכת של קורס פרונטלי לא נספר כמי שלא התחיל או הפסיק: הוא לומד שם.
create or replace function campus.manage_pulse(p_commander text default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_admin boolean := campus_private.is_admin();
  v_all   boolean := v_admin and btrim(coalesce(p_commander, '')) = '';
  v_cmd   text;
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
  v_see   text[];
  v_out   jsonb;
begin
  if not v_all then v_cmd := campus_private.team_of(p_commander); end if;
  select coalesce(array_agg(r.course_id), '{}') into v_see from campus_private.course_rights() r;
  with
  ppl as materialized (
    select p.id, lower(p.email) as email, coalesce(p.full_name, p.display_name) as name, p.role, (p.created_at at time zone 'Asia/Jerusalem')::date as since,
           exists (select 1 from campus.course_staff s where s.user_id = p.id)
           or exists (select 1 from campus.enrollments e where e.user_id = p.id and e.status = 'approved') as away
      from campus.profiles p
     where p.status = 'active' and (v_all or exists (select 1 from campus.campus_team t where t.commander = v_cmd and t.member = lower(p.email)))),
  dd as materialized (select d.user_id, d.day from campus_private.dig_days() d join ppl on ppl.id = d.user_id),
  last as materialized (select dd.user_id, max(dd.day) as day from dd group by 1),
  dc as materialized (select c.* from campus_private.dig_courses() c join ppl on ppl.id = c.user_id where c.course_id = any (v_see) and c.total > 0),
  dx as materialized (select ppl.id as user_id, x.* from ppl cross join lateral campus_private.dig_chapters(ppl.id) x where x.course_id = any (v_see)),
  dt as materialized (select ppl.id as user_id, x.* from ppl cross join lateral campus_private.dig_topics(ppl.id) x where x.course_id = any (v_see)),
  gl as materialized (select g.* from campus_private.goal_rows() g where g.course_id = any (v_see)
                         and (v_all or exists (select 1 from campus.campus_team t where t.commander = v_cmd and t.member = g.email))),
  need as (
    select case g.state when 'late' then 1 else 2 end as pri, g.state as why, g.email, g.course_id, null::text as ch, null::text as title, null::integer as pct, g.due as day, g.done, g.total
      from gl g where g.state in ('late', 'behind')
    union all
    (select distinct on (dx.user_id) 3, 'exam', ppl.email, dx.course_id, dx.ch, dx.title, dx.pct, dx.at, null::integer, null::integer
       from dx join ppl on ppl.id = dx.user_id where dx.pct is not null and not dx.passed and dx.at <= v_today - 2 order by dx.user_id, dx.at desc, dx.ch)
    union all
    select 4, 'stopped', ppl.email, null, null, null, null, last.day, null, null
      from last join ppl on ppl.id = last.user_id
     where last.day < v_today - 14 and not ppl.away and (exists (select 1 from dc where dc.user_id = ppl.id and dc.done < dc.total) or not exists (select 1 from dc where dc.user_id = ppl.id))
    union all
    select 5, 'never', ppl.email, null, null, null, null, ppl.since, null, null
      from ppl where ppl.role <> 'admin' and not ppl.away and ppl.since <= v_today - 2
       and not exists (select 1 from last where last.user_id = ppl.id) and not exists (select 1 from dc where dc.user_id = ppl.id)
    union all
    select 6, 'invited', w.email, null, null, null, null, min(w.at), null, null
      from (select t.member as email, (t.created_at at time zone 'Asia/Jerusalem')::date as at from campus.campus_team t where v_all or t.commander = v_cmd
            union all
            select i.email, (i.created_at at time zone 'Asia/Jerusalem')::date from campus.course_invites i where v_all and i.accepted_at is null) w
     where not exists (select 1 from campus.profiles p where lower(p.email) = w.email)
     group by w.email having min(w.at) <= v_today - 2),
  att as (select distinct on (need.email) need.* from need order by need.email, need.pri, need.day, need.course_id),
  feed as (
    -- שורה לאדם, יום וקורס, וכל מי שהצטרף באותו יום בשורה אחת
    select 'exam' as k, dx.at as day, ppl.email, ppl.name, dx.course_id, case when count(*) = 1 then min(dx.ch) end as ch, case when count(*) = 1 then min(dx.title) end as title,
           case when count(*) = 1 then min(dx.pct) end as pct, count(*)::int as n
      from dx join ppl on ppl.id = dx.user_id where dx.passed and dx.at between v_today - 13 and v_today group by dx.at, ppl.email, ppl.name, dx.course_id
    union all
    select 'topics', dt.done, ppl.email, ppl.name, dt.course_id, null, null, null, count(*)::int
      from dt join ppl on ppl.id = dt.user_id where dt.done between v_today - 13 and v_today group by dt.done, ppl.email, ppl.name, dt.course_id
    union all
    select 'joined', ppl.since, case when count(*) = 1 then min(ppl.email) end, string_agg(ppl.name, ', ' order by ppl.name), null, null, null, null, count(*)::int
      from ppl where ppl.since >= v_today - 13 group by ppl.since)
  select jsonb_build_object(
    'today', v_today, 'all', v_all,
    'attention', (select coalesce(jsonb_agg(jsonb_build_object(
                     'why', a.why, 'email', a.email, 'name', p.name, 'id', case when v_admin then p.id end, 'course_id', a.course_id, 'ch', a.ch, 'title', a.title,
                     'pct', a.pct, 'day', a.day, 'done', a.done, 'total', a.total, 'last', l.day,
                     'managers', case when v_all then (select jsonb_agg(coalesce(q.full_name, q.display_name, t.commander) order by t.commander)
                                                         from campus.campus_team t left join campus.profiles q on lower(q.email) = t.commander where t.member = a.email) end)
                     order by a.pri, a.day, coalesce(p.name, a.email)), '[]'::jsonb)
                    from (select * from att order by att.pri, att.day limit 300) a left join ppl p on p.email = a.email left join last l on l.user_id = p.id),
    'week', jsonb_build_object(
      'minutes', (select coalesce(round(sum(campus_private.dig_minutes(ppl.id, v_today - 6))), 0) from ppl),
      'topics', (select count(*) from dt where dt.done > v_today - 7 and dt.done <= v_today),
      'exams', (select count(*) from dx where dx.passed and dx.at > v_today - 7 and dx.at <= v_today)),
    'path', jsonb_build_object(
      'all', (select count(*) from ppl),
      'started', (select count(*) from ppl where exists (select 1 from last where last.user_id = ppl.id) or exists (select 1 from dc where dc.user_id = ppl.id)),
      'chapter', (select count(distinct dx.user_id) from dx where dx.passed),
      'course', (select count(distinct dc.user_id) from dc where dc.done >= dc.total)),
    'goals', jsonb_build_object('all', (select count(*) from gl), 'done', (select count(*) from gl where gl.state = 'done'), 'ok', (select count(*) from gl where gl.state = 'ok')),
    'feed', (select coalesce(jsonb_agg(to_jsonb(f) || jsonb_build_object('id', case when v_admin then (select ppl.id from ppl where ppl.email = f.email) end) order by f.day desc, f.k, f.name), '[]'::jsonb)
               from (select * from feed order by feed.day desc, feed.k, feed.name limit 15) f),
    'teams', case when v_all then (
      select coalesce(jsonb_agg(jsonb_build_object(
               'email', c.email, 'name', (select coalesce(q.full_name, q.display_name) from campus.profiles q where lower(q.email) = c.email),
               'people', (select count(*) from campus.campus_team t join ppl on ppl.email = t.member where t.commander = c.email),
               'week', (select count(*) from campus.campus_team t join ppl on ppl.email = t.member join last on last.user_id = ppl.id where t.commander = c.email and last.day > v_today - 7),
               'progress', (select round(100 * avg(dc.done / dc.total)) from campus.campus_team t join ppl on ppl.email = t.member join dc on dc.user_id = ppl.id where t.commander = c.email and dc.done > 0),
               'exam', (select round(avg(dx.pct)) from campus.campus_team t join ppl on ppl.email = t.member join dx on dx.user_id = ppl.id where t.commander = c.email and dx.pct is not null),
               'late', (select count(*) from gl join campus.campus_team t on t.member = gl.email where t.commander = c.email and gl.state in ('late', 'behind')))
             order by c.created_at), '[]'::jsonb) from campus.campus_commanders c) end)
    into v_out;
  return v_out;
end;
$$;

-- ===============================================================
-- 6. תמונה של קורס: לכל פרק ונושא כמה התחילו וסיימו, התוצאות, ואיפה עצרו
-- ===============================================================
-- מנהל מערכת, או אחראי/ת הקורס. ממוצע לאחראי/ת מוצג רק כשיש בו לפחות שלושה אנשים, כדי שלא יסגיר אדם אחד.
-- "עצרו כאן": הנושא הרחוק ביותר שהגיעו אליו, אצל מי שלא למד שבועיים ועוד לא סיים.
create or replace function campus.course_insight(p_course text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
  v_min   integer := case when campus_private.is_admin() then 1 else 3 end;
  v_out   jsonb;
begin
  if (select auth.uid()) is null or not campus_private.owns_course(p_course) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  with
  ppl as materialized (select p.id from campus.profiles p where p.status = 'active'),
  dc as materialized (select c.* from campus_private.dig_courses() c join ppl on ppl.id = c.user_id where c.course_id = p_course),
  dt as materialized (select ppl.id as user_id, x.* from ppl cross join lateral campus_private.dig_topics(ppl.id) x where x.course_id = p_course),
  dx as materialized (select ppl.id as user_id, x.* from ppl cross join lateral campus_private.dig_chapters(ppl.id) x where x.course_id = p_course),
  last as materialized (select d.user_id, max(d.day) as day from campus_private.dig_days() d group by 1),
  stop as materialized (
    select distinct on (dt.user_id) dt.user_id, dt.n, dt.pos from dt join last on last.user_id = dt.user_id left join dc on dc.user_id = dt.user_id
     where last.day < v_today - 14 and coalesce(dc.done < dc.total, true) order by dt.user_id, dt.n desc, dt.pos desc),
  u as materialized (select x.unit_id, x.number, x.title, (select count(*) from campus.course_topics t where t.course_id = p_course and t.unit_id = x.unit_id and t.retired_at is null) as topics
                       from campus.course_units x where x.course_id = p_course and x.retired_at is null)
  select jsonb_build_object(
    'started', (select count(distinct z.user_id) from (select dt.user_id from dt union all select dc.user_id from dc where dc.done > 0) z),
    'finished', (select count(*) from dc where dc.total > 0 and dc.done >= dc.total),
    'week', (select count(distinct dt.user_id) from dt join last on last.user_id = dt.user_id where last.day > v_today - 7),
    'chapters', (select coalesce(jsonb_agg(jsonb_build_object(
        'n', u.number, 'title', u.title,
        'started', (select count(distinct dt.user_id) from dt where dt.n = u.number),
        'done', (select count(*) from (select dt.user_id from dt where dt.n = u.number and dt.done is not null group by 1 having count(*) >= u.topics) q),
        'tried', (select count(*) from dx where dx.n = u.number and dx.pct is not null),
        'passed', (select count(*) from dx where dx.n = u.number and dx.passed),
        'pct', (select case when count(*) >= v_min then round(avg(dx.pct)) end from dx where dx.n = u.number and dx.pct is not null),
        'stopped', (select count(*) from stop where stop.n = u.number),
        'topics', (select coalesce(jsonb_agg(jsonb_build_object(
            'n', t.position, 'title', t.title,
            'opened', (select count(*) from dt where dt.n = u.number and dt.pos = t.position),
            'done', (select count(*) from dt where dt.n = u.number and dt.pos = t.position and dt.done is not null),
            'pct', (select case when count(*) >= v_min then round(avg(dt.pct)) end from dt where dt.n = u.number and dt.pos = t.position and dt.pct is not null),
            'again', (select count(*) from dt where dt.n = u.number and dt.pos = t.position and dt.tries > 1),
            'stopped', (select count(*) from stop where stop.n = u.number and stop.pos = t.position)) order by t.position), '[]'::jsonb)
          from campus.course_topics t where t.course_id = p_course and t.unit_id = u.unit_id and t.retired_at is null)) order by u.number), '[]'::jsonb) from u))
    into v_out;
  return v_out;
end;
$$;

-- ===============================================================
-- 7. מסך האדם: הנושאים עצמם, היעדים, ההודעות, והממוצע של כל הלומדים להשוואה
-- ===============================================================
create or replace function campus.admin_person_more(p_user uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_mail text;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  select lower(p.email) into v_mail from campus.profiles p where p.id = p_user;
  if v_mail is null then
    raise exception 'user not found' using errcode = 'P0002';
  end if;
  return jsonb_build_object(
    'topics', (select coalesce(jsonb_agg(jsonb_build_object('ch', x.ch, 'n', x.pos, 'done', x.done, 'pct', x.pct, 'tries', x.tries,
                         'title', (select t.title from campus.course_topics t join campus.course_units u on u.course_id = t.course_id and u.unit_id = t.unit_id
                                    where t.course_id = x.course_id and u.number = x.n and t.position = x.pos and t.retired_at is null limit 1)) order by x.ch, x.pos), '[]'::jsonb)
                 from campus_private.dig_topics(p_user) x),
    'minutes', (select round(campus_private.dig_minutes(p_user, date '2020-01-01'))),
    'goals', (select coalesce(jsonb_agg(to_jsonb(g) - 'email' order by g.due), '[]'::jsonb) from campus_private.goal_rows() g where g.email = v_mail),
    'messages', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'body', m.body, 'at', m.created_at, 'seen', x.seen_at,
                          'by', (select coalesce(q.full_name, q.display_name) from campus.profiles q where q.id = m.sender)) order by m.id desc), '[]'::jsonb)
                   from campus.message_to x join campus.messages m on m.id = x.message_id where x.user_id = p_user),
    'avg', (select coalesce(jsonb_object_agg(z.course_id, jsonb_build_object('progress', z.progress, 'exam', z.exam, 'n', z.n)), '{}'::jsonb)
              from (select c.course_id, count(*) as n, round(100 * avg(c.done / c.total)) as progress,
                           (select round(avg(e.pct)) from campus.profiles q cross join lateral campus_private.dig_chapters(q.id) e
                             where q.status = 'active' and q.id <> p_user and e.course_id = c.course_id and e.pct is not null) as exam
                      from campus_private.dig_courses() c join campus.profiles p on p.id = c.user_id and p.status = 'active'
                     where c.total > 0 and c.done > 0 and c.user_id <> p_user group by c.course_id) z));
end;
$$;

-- ===============================================================
-- 8. תוספות לפונקציות קיימות
-- ===============================================================
-- הלומד: היעדים שלו, וכמה הודעות מחכות לו
do $$
declare
  d text := pg_catalog.pg_get_functiondef('campus_private.me_campus(uuid,text,boolean,boolean)'::regprocedure);
  w text := '''commander'', exists (select 1 from campus.campus_commanders c where c.email = p_email),';
  n text;
begin
  n := replace(d, w, w || '
      ''goals'', (select coalesce(jsonb_agg(jsonb_build_object(''c'', g.course_id, ''due'', g.due) order by g.due), ''[]''::jsonb)
                  from campus.course_goals g join r on r.course_id = g.course_id and r.can where g.email = p_email),
      ''messages'', (select jsonb_build_object(''all'', count(*), ''n'', count(*) filter (where x.seen_at is null),
                       ''by'', (array_agg(coalesce(q.full_name, q.display_name) order by m.id desc) filter (where x.seen_at is null))[1])
                     from campus.message_to x join campus.messages m on m.id = x.message_id left join campus.profiles q on q.id = m.sender where x.user_id = p_user),');
  if n = d then
    raise exception 'campus insight: me_campus does not hold the expected line';
  end if;
  execute n;
end $$;

-- הרשימה של מנהל/ת: היעדים של כל אדם
do $$
declare
  d text := pg_catalog.pg_get_functiondef('campus.my_team(text)'::regprocedure);
  w text := '''added_at'', t.created_at,';
  n text;
begin
  n := replace(d, w, w || '
               ''goals'', (select coalesce(jsonb_agg(to_jsonb(g) - ''email'' order by g.due), ''[]''::jsonb) from goals g where g.email = t.member and g.course_id = any (v_see)),');
  n := replace(n, '''people'', (
      select coalesce(jsonb_agg(jsonb_build_object(
               ''email'', t.member,', '''people'', (
      with goals as materialized (select * from campus_private.goal_rows())
      select coalesce(jsonb_agg(jsonb_build_object(
               ''email'', t.member,');
  if n = d or position('goals as materialized' in n) = 0 or position('from goals g' in n) = 0 then
    raise exception 'campus insight: my_team does not hold the expected lines';
  end if;
  execute n;
end $$;

-- ===============================================================
-- 9. הרשאות הפעלה
-- ===============================================================
revoke execute on function
  campus_private.goals_leave(), campus_private.dig_topics(uuid), campus_private.dig_minutes(uuid, date), campus_private.goal_rows()
  from public, anon, authenticated;
revoke execute on function
  campus.goals_set(text[], text, date, text), campus.message_send(text[], text, text), campus.messages_sent(), campus.message_delete(bigint), campus.my_messages(boolean),
  campus.manage_pulse(text), campus.course_insight(text), campus.admin_person_more(uuid)
  from public, anon;
grant execute on function
  campus.goals_set(text[], text, date, text), campus.message_send(text[], text, text), campus.messages_sent(), campus.message_delete(bigint), campus.my_messages(boolean),
  campus.manage_pulse(text), campus.course_insight(text), campus.admin_person_more(uuid)
  to authenticated, service_role;
