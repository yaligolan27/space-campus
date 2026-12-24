-- ניהול הקמפוס מהבסיס (בקשת המשתמשת, 24.12.2026): מנהלי מערכת רואים ומחליטים הכל, מנהלים מנהלים את האנשים שלהם,
-- וקישור הזמנה מצרף לקורסים, למנהל/ת, או לשניהם.
--
-- שמות: במסכים "מנהל/ת מערכת" (profiles.role = 'admin') ו"מנהל/ת" (campus.campus_commanders). בבסיס הנתונים נשאר השם commander,
-- כדי לא לשנות טבלאות חיות. המילה "מפקד" שייכת מעכשיו רק למערכת הקורס הפרונטלי.
--
-- מה חדש:
--   1. campus_private.can_give(): מקור אחד לשאלה מי רשאי לתת קורס למישהו. ממנו עונים הקישורים, הזמנות והמסכים.
--   2. מנהל/ת נותנים ומאשרים קורסים לאנשים שלהם (campus.team_course), רק קורסים שמנהל מערכת הרשה להם, או קורס פתוח.
--   3. קישורי הזמנה (campus.campus_links). מי שיצר קישור ואיבד את הרשות, הקישור שלו מפסיק לעבוד.
--   4. מנהל/ת רואים גם את התוצאות של מבחני התרגול (החלטת המשתמשת, 24.12.2026). לא תשובות.
--   5. למנהל מערכת: כל המידע על משתמש, סקירה, יומן פעולות, מחיקת חשבון.
-- אין שינוי בטבלאות קיימות. my_team, me_campus, course_rights ו-hidden_course_guard מוגדרות מחדש עם תוספת.

-- ===============================================================
-- 1. טבלאות
-- ===============================================================
create table campus.commander_courses (
  commander  text not null references campus.campus_commanders (email) on delete cascade,
  course_id  text not null references campus.courses (course_id) on delete cascade,
  added_by   uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (commander, course_id)
);
comment on table campus.commander_courses is 'אילו קורסים נעולים או מוסתרים מנהל/ת בקמפוס רשאים לתת לאנשים שלהם. קורס פתוח לא צריך שורה.';

create table campus.campus_links (
  id         bigint generated always as identity primary key,
  token      text not null unique default replace(gen_random_uuid()::text, '-', '') check (token ~ '^[0-9a-f]{32}$'),
  label      text check (label is null or char_length(label) between 1 and 80),
  manager    text references campus.campus_commanders (email) on delete cascade,
  courses    text[] not null default '{}' check (cardinality(courses) <= 30),
  created_by uuid references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  max_uses   integer check (max_uses is null or max_uses between 1 and 1000),
  uses       integer not null default 0,
  revoked_at timestamptz,
  check (manager is not null or cardinality(courses) > 0)
);
create index campus_links_by_idx on campus.campus_links (created_by, created_at desc);
comment on table campus.campus_links is 'קישורי הזמנה: לקורסים, להיות אצל מנהל/ת, או לשניהם. הקישור תקף עד מועד, ואפשר לבטל אותו בכל רגע.';

create table campus.campus_link_uses (
  link_id bigint not null references campus.campus_links (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  at      timestamptz not null default now(),
  primary key (link_id, user_id)
);

alter table campus.commander_courses enable row level security;
alter table campus.campus_links      enable row level security;
alter table campus.campus_link_uses  enable row level security;
-- בלי מדיניות: הדפדפן מגיע לטבלאות האלה רק דרך הפונקציות שלמטה
revoke all on campus.commander_courses, campus.campus_links, campus.campus_link_uses from public, anon, authenticated;

-- ===============================================================
-- 2. הכלל: מי רשאי לתת קורס
-- ===============================================================
-- מנהל מערכת: כל קורס. אחראי/ת קורס: הקורס שלהם, אם הוא לא מוסתר. מנהל/ת: קורס פתוח, או קורס שמנהל מערכת הרשה.
create or replace function campus_private.can_give(p_user uuid, p_course text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from campus.profiles p join campus.courses k on k.course_id = p_course and k.retired_at is null
     where p.id = p_user and p.status = 'active'
       and (p.role = 'admin'
         or (k.status <> 'hidden' and exists (select 1 from campus.course_owners o where o.course_id = k.course_id and o.email = lower(p.email)))
         or exists (select 1 from campus.campus_commanders c
                     where c.email = lower(p.email)
                       and ((k.status = 'active' and k.enroll_mode = 'open')
                         or exists (select 1 from campus.commander_courses x where x.commander = c.email and x.course_id = k.course_id)))));
$$;

-- מוסתר: רק מי שרשאי לתת את הקורס מזמין אליו. אחראי/ת של קורס מוסתר ממשיכים בלי הרשות הזאת, כמו קודם.
create or replace function campus_private.hidden_course_guard()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select auth.uid()) is not null
     and exists (select 1 from campus.courses k where k.course_id = new.course_id and k.status = 'hidden')
     and not campus_private.can_give((select auth.uid()), new.course_id) then
    raise exception 'only an admin gives access to a hidden course' using errcode = '42501';
  end if;
  return new;
end;
$$;

-- זהה למיגרציה 20261224120000, בתוספת אחת: מנהל/ת שקיבלו רשות לתת קורס רואים אותו בעצמם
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
                 or exists (select 1 from campus.commander_courses g
                             where g.course_id = k.course_id and g.commander = (select campus_private.my_email()))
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

-- מנהל/ת: אילו קורסים מותר להם לתת. מחליף את כל הרשימה. מנהל מערכת בלבד.
create or replace function campus.admin_set_manager_courses(p_email text, p_courses text[])
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := campus_private.clean_email(p_email);
  v_new   text[];
  v_user  uuid;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if not exists (select 1 from campus.campus_commanders c where c.email = v_email) then
    raise exception 'not a commander' using errcode = 'P0002';
  end if;
  select coalesce(array_agg(k.course_id order by k.course_id), '{}') into v_new
    from campus.courses k where k.retired_at is null and k.course_id = any (coalesce(p_courses, '{}'));
  delete from campus.commander_courses x where x.commander = v_email and not x.course_id = any (v_new);
  insert into campus.commander_courses (commander, course_id, added_by)
    select v_email, c, (select auth.uid()) from unnest(v_new) c on conflict do nothing;
  select p.id into v_user from campus.profiles p where lower(p.email) = v_email;
  perform campus_private.audit('manager_courses_set', v_user, jsonb_build_object('email', v_email, 'courses', to_jsonb(v_new)));
  return jsonb_build_object('ok', true, 'courses', to_jsonb(v_new));
end;
$$;

-- ===============================================================
-- 3. מה רואים על לומד: מתוך הרשומה שהדפדפן שלו שמר בחשבון. הלומד כותב אותה, ולכן כל ערך נבדק כאן.
-- ===============================================================
create or replace function campus_private.num(p jsonb)
returns numeric
language sql immutable set search_path = ''
as $$ select case when jsonb_typeof(p) = 'number' then least(greatest((p #>> '{}')::numeric, 0), 1000000) end; $$;

create or replace function campus_private.day_of(p text)
returns date
language plpgsql immutable set search_path = ''
as $$
begin
  if p !~ '^20\d\d-\d\d-\d\d' then return null; end if;
  return left(p, 10)::date;
exception when others then return null;
end;
$$;

create or replace function campus_private.dig_solo(p_user uuid)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select s.value from campus.user_state s
   where s.user_id = p_user and s.key = 'campus:dig:solo' and jsonb_typeof(s.value) = 'object';
$$;

-- שורה לכל פרק שהלומד נגע בו: כמה נושאים הושלמו, והתוצאה הטובה ביותר במבחן התרגול (באחוזים).
-- מזהה פרק ברשומה הוא התחילית של הקורס ומספר הפרק (ap01). התחילית נשמרת ב-settings.prefix של הקורס.
create or replace function campus_private.dig_chapters(p_user uuid)
returns table (course_id text, ch text, n integer, title text, done integer, pct integer, last_pct integer, passed boolean, at date)
language sql stable security definer set search_path = ''
as $$
  select k.course_id, t.key, right(t.key, 2)::int,
         (select u.title from campus.course_units u where u.course_id = k.course_id and u.number = right(t.key, 2)::int and u.retired_at is null limit 1),
         (select count(*)::int from jsonb_each(case when jsonb_typeof(t.value -> 'lessons') = 'object' then t.value -> 'lessons' else '{}'::jsonb end) l
           where jsonb_typeof(l.value) = 'object' and coalesce(l.value ->> 'done', '') <> ''),
         -- least מתעלם מ-null, ולכן התנאי
         case when x.last is not null then least(100, greatest(x.last, campus_private.num(x.test -> 'best'))) end::int,
         x.last::int,
         coalesce(x.test ->> 'pass', '') = 'true',
         campus_private.day_of(x.test ->> 'at')
    from (select campus_private.dig_solo(p_user) as v) s
    cross join lateral jsonb_each(case when jsonb_typeof(s.v -> 'topics') = 'object' then s.v -> 'topics' else '{}'::jsonb end) t
    join campus.courses k on k.retired_at is null and k.settings ->> 'prefix' = left(t.key, -2)
    cross join lateral (
      select case when jsonb_typeof(t.value -> 'test') = 'object' then t.value -> 'test' end as test,
             case when campus_private.num(t.value -> 'test' -> 'of') > 0
                  then least(100, round(100 * campus_private.num(t.value -> 'test' -> 'score') / campus_private.num(t.value -> 'test' -> 'of'))) end as last) x
   where t.key ~ '^[a-z]{2,3}[0-9]{2}$' and jsonb_typeof(t.value) = 'object';
$$;

-- כל ימי הלימוד של חשבון, משתי הרשומות. ימים בעתיד לא נספרים.
create or replace function campus_private.dig_days()
returns table (user_id uuid, day date)
language sql stable security definer set search_path = ''
as $$
  select distinct x.user_id, x.day
    from (select s.user_id, campus_private.day_of(d.key) as day
            from campus.user_state s
            cross join lateral jsonb_each(case when jsonb_typeof(s.value -> 'days') = 'object' then s.value -> 'days' else '{}'::jsonb end) d
           where s.key = 'campus:dig:solo' and campus_private.num(d.value) >= 1
          union all
          select s.user_id, campus_private.day_of(d.v)
            from campus.user_state s
            cross join lateral jsonb_array_elements_text(case when jsonb_typeof(s.value -> 'days') = 'array' then s.value -> 'days' else '[]'::jsonb end) d(v)
           where s.key = 'campus:dig:sum') x
   where x.day <= (now() at time zone 'Asia/Jerusalem')::date;
$$;

-- שורה לכל לומד וקורס, מהתקציר: נושאים ופרקים שהושלמו
create or replace function campus_private.dig_courses()
returns table (user_id uuid, course_id text, done numeric, total numeric, ch_done numeric, ch_total numeric)
language sql stable security definer set search_path = ''
as $$
  select s.user_id, c.key, least(campus_private.num(c.value -> 'l' -> 0), campus_private.num(c.value -> 'l' -> 1)), campus_private.num(c.value -> 'l' -> 1),
         least(campus_private.num(c.value -> 'ch' -> 0), campus_private.num(c.value -> 'ch' -> 1)), campus_private.num(c.value -> 'ch' -> 1)
    from campus.user_state s
    cross join lateral jsonb_each(case when jsonb_typeof(s.value -> 'c') = 'object' then s.value -> 'c' else '{}'::jsonb end) c
    join campus.courses k on k.course_id = c.key and k.retired_at is null
   where s.key = 'campus:dig:sum' and jsonb_typeof(c.value) = 'object';
$$;

-- התחיליות של הקורסים הקיימים. קורס חדש מקבל את שלו בקובץ הקטלוג (tools/build_catalog.py).
update campus.courses set settings = settings || '{"prefix": "ap"}'::jsonb where course_id = 'apollo';
update campus.courses set settings = settings || '{"prefix": "hn"}'::jsonb where course_id = 'spaceeng';

-- ===============================================================
-- 4. מנהל/ת והאנשים שלהם
-- ===============================================================
-- זהה למיגרציה 20261220190000, בתוספת: לכל אדם הקורסים שלו (courses) ותוצאות מבחני התרגול (exams), ובראש הרשימה
-- אילו קורסים מותר לתת (give). רק קורסים שהקורא עצמו רואה.
create or replace function campus.my_team(p_commander text default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_cmd   text := campus_private.team_of(p_commander);
  v_uid   uuid := (select auth.uid());
  v_admin boolean := campus_private.is_admin();
  v_see   text[];
begin
  select coalesce(array_agg(r.course_id), '{}') into v_see from campus_private.course_rights() r;
  return jsonb_build_object(
    'commander', (
      select jsonb_build_object('email', v_cmd, 'name', coalesce(p.full_name, p.display_name), 'joined', p.id is not null)
        from (select 1) one left join campus.profiles p on lower(p.email) = v_cmd),
    'mine', v_cmd = campus_private.my_email(),
    'can_admin', v_admin,
    'give', (select coalesce(jsonb_agg(jsonb_build_object('course_id', k.course_id, 'title', k.title, 'open', k.status = 'active' and k.enroll_mode = 'open') order by k.position, k.course_id), '[]'::jsonb)
               from campus.courses k where k.retired_at is null and campus_private.can_give(v_uid, k.course_id)),
    'people', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'email', t.member, 'name', coalesce(p.full_name, p.display_name),
               'id', case when v_admin then p.id end,
               'state', case when p.id is null then 'invited' else p.status end,
               'added_at', t.created_at,
               'sum', case when p.status = 'active' then d.sum end,
               'sum_at', case when p.status = 'active' then d.at end,
               'courses', case when p.id is null then (
                   select coalesce(jsonb_agg(jsonb_build_object('course_id', i.course_id, 'status', 'invited', 'mine', v_admin or i.invited_by = v_uid) order by i.course_id), '[]'::jsonb)
                     from campus.course_invites i where i.email = t.member and i.accepted_at is null and i.course_id = any (v_see))
                 else (
                   select coalesce(jsonb_agg(jsonb_build_object('course_id', e.course_id, 'status', e.status, 'mine', v_admin or e.decided_by = v_uid) order by e.course_id), '[]'::jsonb)
                     from campus.course_enrollments e
                    where e.user_id = p.id and e.status in ('requested', 'active', 'paused', 'completed') and e.course_id = any (v_see)) end,
               'exams', case when p.status = 'active' then (
                   select coalesce(jsonb_agg(jsonb_build_object('course_id', x.course_id, 'ch', x.ch, 'pct', x.pct, 'passed', x.passed, 'at', x.at)
                                             order by x.course_id, x.n), '[]'::jsonb)
                     from campus_private.dig_chapters(p.id) x where x.pct is not null and x.course_id = any (v_see)) end)
               order by (p.id is null), coalesce(p.full_name, p.display_name, t.member), t.member), '[]'::jsonb)
        from campus.campus_team t
        left join campus.profiles p on lower(p.email) = t.member
        left join lateral campus_private.dig_sum(p.id) d on true
       where t.commander = v_cmd)
  );
end;
$$;

-- נתינת קורס לאנשים של מנהל/ת (גם אישור של בקשה), או לקיחה. המנהל/ת לעצמם, או מנהל מערכת במקומם.
-- מנהל/ת לוקחים בחזרה רק גישה שהם נתנו, ודוחים בקשה שמחכה.
create or replace function campus.team_course(p_emails text[], p_course text, p_on boolean default true, p_commander text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_cmd   text := campus_private.team_of(p_commander);
  v_uid   uuid := (select auth.uid());
  v_admin boolean := campus_private.is_admin();
  v_raw   text;
  v_email text;
  v_user  uuid;
  n       integer := 0;
begin
  if p_emails is null or cardinality(p_emails) not between 1 and 500 then
    raise exception 'between 1 and 500 emails' using errcode = '22023';
  end if;
  if not campus_private.can_give(v_uid, p_course) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  foreach v_raw in array p_emails loop
    v_email := campus_private.clean_email(v_raw);
    if v_email is null or not exists (select 1 from campus.campus_team t where t.commander = v_cmd and t.member = v_email) then
      raise exception 'not in the team' using errcode = 'P0002';
    end if;
    v_user := null;
    select p.id into v_user from campus.profiles p where lower(p.email) = v_email and p.status = 'active';
    if coalesce(p_on, true) then
      if v_user is not null then
        perform campus_private.course_let_in(p_course, v_user, v_uid);
      elsif exists (select 1 from campus.profiles p where lower(p.email) = v_email and p.status = 'blocked') then
        continue;
      else
        insert into campus.course_invites (course_id, email, invited_by) values (p_course, v_email, v_uid) on conflict (course_id, email) do nothing;
      end if;
    else
      if v_user is not null then
        update campus.course_enrollments e set status = 'removed', decided_by = v_uid, decided_at = now()
         where e.user_id = v_user and e.course_id = p_course and e.status <> 'removed'
           and (v_admin or e.status = 'requested' or e.decided_by = v_uid);
      else
        delete from campus.course_invites i
         where i.course_id = p_course and i.email = v_email and i.accepted_at is null and (v_admin or i.invited_by = v_uid);
      end if;
      if not found then
        raise exception 'not allowed' using errcode = '42501';
      end if;
    end if;
    n := n + 1;
    perform campus_private.audit(case when coalesce(p_on, true) then 'team_course_given' else 'team_course_taken' end, v_user,
                                 jsonb_build_object('commander', v_cmd, 'email', v_email, 'course_id', p_course));
  end loop;
  return jsonb_build_object('ok', true, 'count', n);
end;
$$;

-- המספר האדום בתפריט: גם בקשות לקורס של האנשים שלי, כשמותר לי לאשר אותן. שאר הפונקציה נשאר כמו שהוא.
do $$
declare
  d text := pg_catalog.pg_get_functiondef('campus_private.me_campus(uuid,text,boolean,boolean)'::regprocedure);
  w text := 'exists (select 1 from campus.course_owners o where o.course_id = e.course_id and o.email = p_email))),';
  n text;
begin
  n := replace(d, w, 'exists (select 1 from campus.course_owners o where o.course_id = e.course_id and o.email = p_email)
                or (exists (select 1 from campus.campus_team t join campus.profiles q on lower(q.email) = t.member
                             where t.commander = p_email and q.id = e.user_id) and campus_private.can_give(p_user, e.course_id)))),');
  if n = d then
    raise exception 'campus management: me_campus does not hold the expected condition';
  end if;
  execute n;
end $$;

-- ברשימת המנהלים של מנהל/ת המערכת: אילו קורסים כל אחד קיבל זכות לתת. שאר הפונקציה נשאר כמו שהוא.
do $$
declare
  d text := pg_catalog.pg_get_functiondef('campus.manage_people()'::regprocedure);
  w text := '''people'', (select count(*) from campus.campus_team t where t.commander = c.email),';
  n text;
begin
  n := replace(d, w, w || ' ''gives'', (select coalesce(jsonb_agg(x.course_id order by x.course_id), ''[]''::jsonb) from campus.commander_courses x where x.commander = c.email),');
  if n = d then
    raise exception 'campus management: manage_people does not hold the expected line';
  end if;
  execute n;
end $$;

-- ===============================================================
-- 5. קישורי הזמנה
-- ===============================================================
-- קישור עובד כל עוד: לא בוטל, לא פג, לא התמלא, ומי שיצר אותו עדיין רשאי לתת את כל מה שיש בו
create or replace function campus_private.link_state(l campus.campus_links)
returns text
language sql stable security definer set search_path = ''
as $$
  select case
    when l.revoked_at is not null then 'ended'
    when l.expires_at <= now() then 'expired'
    when l.max_uses is not null and l.uses >= l.max_uses then 'full'
    when not exists (select 1 from campus.profiles p where p.id = l.created_by and p.status = 'active'
                       and (l.manager is null or p.role = 'admin' or lower(p.email) = l.manager)) then 'ended'
    when exists (select 1 from unnest(l.courses) c where not campus_private.can_give(l.created_by, c)) then 'ended'
    else 'open' end;
$$;

create or replace function campus.link_create(p_courses text[], p_manager text default null, p_label text default null,
                                              p_days integer default 30, p_max integer default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid     uuid := (select auth.uid());
  v_me      text := campus_private.my_email();
  v_admin   boolean := campus_private.is_admin();
  v_manager text := case when btrim(coalesce(p_manager, '')) <> '' then campus_private.clean_email(p_manager) end;
  v_courses text[];
  l         campus.campus_links%rowtype;
begin
  if v_uid is null or v_me is null then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if btrim(coalesce(p_manager, '')) <> '' and (v_manager is null or not exists (select 1 from campus.campus_commanders c where c.email = v_manager)) then
    raise exception 'not a commander' using errcode = 'P0002';
  end if;
  if v_manager is not null and v_manager <> v_me and not v_admin then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  select coalesce(array_agg(distinct c order by c), '{}') into v_courses from unnest(coalesce(p_courses, '{}')) c where c is not null;
  if v_manager is null and cardinality(v_courses) = 0 then
    raise exception 'link is empty' using errcode = '22023';
  end if;
  if cardinality(v_courses) > 30 or exists (select 1 from unnest(v_courses) c where not campus_private.can_give(v_uid, c)) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if coalesce(p_days, 0) not between 1 and 365 or (p_max is not null and p_max not between 1 and 1000) then
    raise exception 'number out of range' using errcode = '22023';
  end if;
  if (select count(*) from campus.campus_links x where x.created_by = v_uid and x.revoked_at is null and x.expires_at > now()) >= 100 then
    raise exception 'too many requests' using errcode = '54000';
  end if;
  insert into campus.campus_links (label, manager, courses, created_by, expires_at, max_uses)
  values (nullif(left(btrim(coalesce(p_label, '')), 80), ''), v_manager, v_courses, v_uid, now() + make_interval(days => p_days), p_max)
  returning * into l;
  perform campus_private.audit('link_created', null, jsonb_build_object('link', l.id, 'manager', v_manager, 'courses', to_jsonb(v_courses)));
  return jsonb_build_object('id', l.id, 'token', l.token);
end;
$$;

-- הקישורים שיצרתי. מנהל מערכת רואה את כולם. עם רשימת הקורסים והמנהלים שמותר לשים בקישור חדש.
create or replace function campus.links_list()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_me    text := campus_private.my_email();
  v_admin boolean := campus_private.is_admin();
begin
  if v_me is null or not (v_admin or campus_private.is_commander() or exists (select 1 from campus.course_owners o where o.email = v_me)) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'is_admin', v_admin,
    'manager', case when campus_private.is_commander() then v_me end,
    'give', (select coalesce(jsonb_agg(jsonb_build_object('course_id', k.course_id, 'title', k.title, 'open', k.status = 'active' and k.enroll_mode = 'open') order by k.position, k.course_id), '[]'::jsonb)
               from campus.courses k where k.retired_at is null and campus_private.can_give(v_uid, k.course_id)),
    'managers', case when v_admin then (
        select coalesce(jsonb_agg(jsonb_build_object('email', c.email, 'name', coalesce(p.full_name, p.display_name)) order by coalesce(p.full_name, p.display_name, c.email)), '[]'::jsonb)
          from campus.campus_commanders c left join campus.profiles p on lower(p.email) = c.email) else '[]'::jsonb end,
    'links', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'id', l.id, 'token', l.token, 'label', l.label, 'courses', to_jsonb(l.courses), 'manager', l.manager,
               'manager_name', (select coalesce(p.full_name, p.display_name) from campus.profiles p where lower(p.email) = l.manager),
               'by', (select coalesce(p.full_name, p.display_name) from campus.profiles p where p.id = l.created_by), 'mine', l.created_by = v_uid,
               'created_at', l.created_at, 'expires_at', l.expires_at, 'max_uses', l.max_uses, 'uses', l.uses,
               'state', campus_private.link_state(l),
               'people', (select coalesce(jsonb_agg(y.name order by y.at desc), '[]'::jsonb)
                            from (select coalesce(p.full_name, p.display_name) as name, u.at
                                    from campus.campus_link_uses u join campus.profiles p on p.id = u.user_id
                                   where u.link_id = l.id order by u.at desc limit 50) y))
               order by l.created_at desc), '[]'::jsonb)
        from (select * from campus.campus_links z where v_admin or z.created_by = v_uid order by z.created_at desc limit 200) l));
end;
$$;

create or replace function campus.link_end(p_id bigint)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  update campus.campus_links l set revoked_at = now()
   where l.id = p_id and l.revoked_at is null and campus_private.is_active()
     and (campus_private.is_admin() or l.created_by = (select auth.uid()));
  if not found then
    raise exception 'link not found' using errcode = 'P0002';
  end if;
  perform campus_private.audit('link_ended', null, jsonb_build_object('link', p_id));
  return jsonb_build_object('ok', true);
end;
$$;

-- מה כתוב בקישור, למי שפתח אותו ונכנס לחשבון (הסכמה campus סגורה למי שלא נכנס).
create or replace function campus.link_info(p_token text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  l       campus.campus_links%rowtype;
  v_state text;
begin
  if (select auth.uid()) is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if p_token is null or p_token !~ '^[0-9a-f]{32}$' then
    return jsonb_build_object('state', 'none');
  end if;
  select * into l from campus.campus_links x where x.token = p_token;
  if not found then
    return jsonb_build_object('state', 'none');
  end if;
  v_state := campus_private.link_state(l);
  if exists (select 1 from campus.campus_link_uses u where u.link_id = l.id and u.user_id = (select auth.uid())) then
    v_state := 'used';
  end if;
  if v_state not in ('open', 'used') then
    return jsonb_build_object('state', v_state);
  end if;
  return jsonb_build_object(
    'state', v_state,
    'by', (select coalesce(p.full_name, p.display_name) from campus.profiles p where p.id = l.created_by),
    'manager', (select coalesce(p.full_name, p.display_name, 'מנהל/ת בקמפוס') from (select 1) one left join campus.profiles p on lower(p.email) = l.manager where l.manager is not null),
    'courses', (select coalesce(jsonb_agg(jsonb_build_object('course_id', k.course_id, 'title', k.title) order by k.position, k.course_id), '[]'::jsonb)
                  from campus.courses k where k.course_id = any (l.courses) and k.retired_at is null));
end;
$$;

-- הצטרפות דרך קישור. הלומד אישר במסך מי יראה את ההתקדמות שלו. אותו קישור פועל פעם אחת לכל חשבון,
-- ומי שהוסר מקורס אחרי שהקישור נוצר לא חוזר אליו דרכו.
create or replace function campus.link_join(p_token text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_email text;
  v_in    record;
  v_state text;
  l       campus.campus_links%rowtype;
  c       text;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if p_token is null or p_token !~ '^[0-9a-f]{32}$' then
    raise exception 'link not found' using errcode = 'P0002';
  end if;
  select * into l from campus.campus_links x where x.token = p_token for update;
  if not found then
    raise exception 'link not found' using errcode = 'P0002';
  end if;
  if exists (select 1 from campus.campus_link_uses u where u.link_id = l.id and u.user_id = v_uid) then
    return jsonb_build_object('ok', true, 'again', true);
  end if;
  v_state := campus_private.link_state(l);
  if v_state <> 'open' then
    raise exception 'link is %', v_state using errcode = '22023';
  end if;
  select lower(p.email) into v_email from campus.profiles p where p.id = v_uid;
  select * into v_in from campus_private.let_in(v_email);
  if v_in.state <> 'active' then
    raise exception 'account is blocked' using errcode = '42501';
  end if;
  foreach c in array l.courses loop
    if not exists (select 1 from campus.course_enrollments e where e.user_id = v_uid and e.course_id = c and e.status = 'removed' and e.decided_at > l.created_at) then
      perform campus_private.course_let_in(c, v_uid, l.created_by);
    end if;
  end loop;
  if l.manager is not null and l.manager <> v_email then
    if (select count(*) from campus.campus_team t where t.commander = l.manager) >= 500 then
      raise exception 'link is full' using errcode = '22023';
    end if;
    insert into campus.campus_team (commander, member, added_by) values (l.manager, v_email, l.created_by)
    on conflict (commander, member) do nothing;
  end if;
  insert into campus.campus_link_uses (link_id, user_id) values (l.id, v_uid);
  update campus.campus_links x set uses = x.uses + 1 where x.id = l.id;
  perform campus_private.audit('link_joined', v_uid, jsonb_build_object('link', l.id, 'manager', l.manager, 'courses', to_jsonb(l.courses), 'email', v_email));
  return jsonb_build_object('ok', true, 'courses', to_jsonb(l.courses));
end;
$$;

-- ===============================================================
-- 6. מנהל מערכת: סקירה, כל המידע על משתמש, יומן, מחיקה
-- ===============================================================
create or replace function campus.admin_overview(p_days integer default 30)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
  v_days  integer := least(greatest(coalesce(p_days, 30), 7), 90);
  v_out   jsonb;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  with ppl as materialized (select p.* from campus.profiles p),
       dd as materialized (select d.* from campus_private.dig_days() d join ppl on ppl.id = d.user_id and ppl.status = 'active'),
       last as materialized (select dd.user_id, max(dd.day) as day from dd group by 1),
       dc as materialized (select c.* from campus_private.dig_courses() c join ppl on ppl.id = c.user_id and ppl.status = 'active'),
       dx as materialized (select x.*, ppl.id as user_id from ppl cross join lateral campus_private.dig_chapters(ppl.id) x where ppl.status = 'active' and x.pct is not null)
  select jsonb_build_object(
    'at', now(), 'today', v_today,
    'people', jsonb_build_object(
      'all', (select count(*) from ppl where status = 'active'),
      'new_7d', (select count(*) from ppl where status = 'active' and created_at > now() - interval '7 days'),
      'today', (select count(*) from last where day = v_today),
      'week', (select count(*) from last where day > v_today - 7),
      'prev_week', (select count(distinct user_id) from dd where day > v_today - 14 and day <= v_today - 7),
      'never', (select count(*) from ppl where status = 'active' and not exists (select 1 from last where last.user_id = ppl.id)),
      'quiet', (select count(*) from last where day < v_today - 14),
      'blocked', (select count(*) from ppl where status = 'blocked')),
    'waiting', jsonb_build_object(
      'accounts', (select count(*) from ppl where status = 'pending' and registered_at is not null),
      'courses', (select count(*) from campus.course_enrollments e join campus.courses k on k.course_id = e.course_id and k.retired_at is null where e.status = 'requested'),
      'inquiries', (select count(*) from campus.inquiries q where q.status = 'new')),
    'daily', (select jsonb_agg(jsonb_build_object('day', g.day::date, 'n', (select count(*) from dd where dd.day = g.day::date)) order by g.day)
                from generate_series(v_today - (v_days - 1), v_today, interval '1 day') g(day)),
    'courses', (select coalesce(jsonb_agg(jsonb_build_object(
                  'course_id', k.course_id, 'title', k.title, 'status', k.status, 'enroll_mode', k.enroll_mode,
                  'started', (select count(*) from dc where dc.course_id = k.course_id and dc.done > 0),
                  'finished', (select count(*) from dc where dc.course_id = k.course_id and dc.ch_total > 0 and dc.ch_done >= dc.ch_total),
                  'progress', (select round(100 * avg(dc.done / dc.total)) from dc where dc.course_id = k.course_id and dc.total > 0 and dc.done > 0),
                  'exam', (select round(avg(dx.pct)) from dx where dx.course_id = k.course_id),
                  'waiting', (select count(*) from campus.course_enrollments e where e.course_id = k.course_id and e.status = 'requested')) order by k.position, k.course_id), '[]'::jsonb)
                  from campus.courses k where k.retired_at is null and k.settings ->> 'stage' is distinct from 'planned'),
    -- הפרקים שבהם התוצאה הממוצעת הנמוכה ביותר, כשלפחות שלושה כבר ניסו
    'hard', (select coalesce(jsonb_agg(to_jsonb(h) order by h.pct), '[]'::jsonb)
               from (select dx.course_id, dx.ch, dx.n as num, dx.title, round(avg(dx.pct)) as pct, count(*) as n
                       from dx group by 1, 2, 3, 4 having count(*) >= 3 and avg(dx.pct) < 80 order by avg(dx.pct) limit 3) h),
    'roles', jsonb_build_object(
      'admins', (select count(*) from ppl where status = 'active' and role = 'admin'),
      'managers', (select count(*) from campus.campus_commanders),
      'owners', (select count(distinct o.email) from campus.course_owners o),
      'links', (select count(*) from campus.campus_links l where campus_private.link_state(l) = 'open')),
    'system', jsonb_build_object(
      'errors_24h', (select count(*) from campus.client_errors where created_at > now() - interval '24 hours' and level = 'error'),
      'errors_users', (select count(distinct user_id) from campus.client_errors where created_at > now() - interval '24 hours' and level = 'error'),
      'backup_at', (select max(s.taken_at) from campus_backup.snapshots s),
      'db_bytes', pg_catalog.pg_database_size(pg_catalog.current_database()),
      'registration', campus_private.setting('registration_mode', '"open"'::jsonb) #>> '{}'))
    into v_out;
  return v_out;
end;
$$;

-- השורה הקצרה שליד כל שם ברשימת האנשים: מתי למדו לאחרונה, מתי נכנסו, וכמה הושלם בכל קורס
create or replace function campus.admin_people_stats()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_out jsonb;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  select coalesce(jsonb_object_agg(p.id, jsonb_build_object('day', d.day, 'c', c.c)), '{}'::jsonb) into v_out
    from campus.profiles p
    left join (select x.user_id, max(x.day) as day from campus_private.dig_days() x group by 1) d on d.user_id = p.id
    left join (select x.user_id, jsonb_object_agg(x.course_id, jsonb_build_array(x.done, x.total)) as c
                 from campus_private.dig_courses() x where x.total > 0 group by 1) c on c.user_id = p.id
   where d.day is not null or c.c is not null;
  return v_out;
end;
$$;

create or replace function campus.admin_person(p_user uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  p       campus.profiles%rowtype;
  v_mail  text;
  v_solo  jsonb;
  v_auth  jsonb;
  v_exams jsonb;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  select * into p from campus.profiles x where x.id = p_user;
  if not found then
    raise exception 'user not found' using errcode = 'P0002';
  end if;
  v_mail := lower(p.email);
  v_solo := campus_private.dig_solo(p_user);
  begin
    execute 'select jsonb_build_object(''last_sign_in'', last_sign_in_at, ''provider'', raw_app_meta_data ->> ''provider'') from auth.users where id = $1' into v_auth using p_user;
  exception when others then v_auth := null;
  end;
  begin
    v_exams := campus.admin_exam_results(p_user);
  exception when others then v_exams := '[]'::jsonb;
  end;
  return jsonb_build_object(
    'id', p.id, 'me', p.id = (select auth.uid()), 'name', coalesce(p.full_name, p.display_name), 'email', p.email, 'phone', p.phone, 'org', p.org,
    'status', p.status, 'role', p.role, 'created_at', p.created_at, 'registered', p.registered_at is not null, 'auth', v_auth,
    'owner_of', (select coalesce(jsonb_agg(o.course_id order by o.course_id), '[]'::jsonb) from campus.course_owners o where o.email = v_mail),
    'manager', exists (select 1 from campus.campus_commanders c where c.email = v_mail),
    'gives', (select coalesce(jsonb_agg(x.course_id order by x.course_id), '[]'::jsonb) from campus.commander_courses x where x.commander = v_mail),
    'team', (select count(*) from campus.campus_team t where t.commander = v_mail),
    'managers', (select coalesce(jsonb_agg(jsonb_build_object('email', t.commander, 'name', (select coalesce(q.full_name, q.display_name) from campus.profiles q where lower(q.email) = t.commander)) order by t.commander), '[]'::jsonb)
                   from campus.campus_team t where t.member = v_mail),
    'courses', (select coalesce(jsonb_agg(jsonb_build_object('course_id', e.course_id, 'status', e.status, 'source', e.source, 'at', e.started_at,
                         'by', (select coalesce(q.full_name, q.display_name) from campus.profiles q where q.id = e.decided_by)) order by e.course_id), '[]'::jsonb)
                  from campus.course_enrollments e where e.user_id = p_user),
    'systems', (select coalesce(jsonb_agg(y.x), '[]'::jsonb)
                  from (select jsonb_build_object('cohort', h.name, 'cohort_id', h.id, 'role', s.role) as x
                          from campus.course_staff s join campus.cohorts h on h.id = s.cohort_id where s.user_id = p_user
                        union all
                        select jsonb_build_object('cohort', h.name, 'cohort_id', h.id, 'role', 'trainee', 'status', e.status)
                          from campus.enrollments e join campus.cohorts h on h.id = e.cohort_id where e.user_id = p_user) y),
    'sum', (select d.sum from campus_private.dig_sum(p_user) d),
    'sum_at', (select d.at from campus_private.dig_sum(p_user) d),
    'chapters', (select coalesce(jsonb_agg(to_jsonb(x) order by x.course_id, x.n), '[]'::jsonb) from campus_private.dig_chapters(p_user) x),
    'days', case when jsonb_typeof(v_solo -> 'days') = 'object' then v_solo -> 'days' else '{}'::jsonb end,
    'cards', (select count(*) from jsonb_object_keys(case when jsonb_typeof(v_solo -> 'cards') = 'object' then v_solo -> 'cards' else '{}'::jsonb end)),
    'evidence', (select coalesce(jsonb_agg(e.value order by e.ordinality), '[]'::jsonb)
                   from jsonb_array_elements(case when jsonb_typeof(v_solo -> 'evidence') = 'array' then v_solo -> 'evidence' else '[]'::jsonb end) with ordinality e where e.ordinality <= 40),
    'sys_exams', v_exams,
    'log', (select coalesce(jsonb_agg(to_jsonb(z) order by z.id desc), '[]'::jsonb)
              from (select a.id, a.at, a.action, a.details, (select coalesce(q.full_name, q.display_name) from campus.profiles q where q.id = a.actor) as actor,
                           case when a.target_user is distinct from p_user then (select coalesce(q.full_name, q.display_name) from campus.profiles q where q.id = a.target_user) end as target
                      from campus.audit_log a where a.target_user = p_user or a.actor = p_user order by a.id desc limit 40) z),
    'errors', (select coalesce(jsonb_agg(to_jsonb(z) order by z.created_at desc), '[]'::jsonb)
                 from (select c.created_at, c.page, c.message from campus.client_errors c where c.user_id = p_user and c.level = 'error' order by c.created_at desc limit 10) z),
    'inquiries', (select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'kind', q.kind, 'status', q.status, 'details', q.details, 'created_at', q.created_at) order by q.id desc), '[]'::jsonb)
                    from campus.inquiries q where q.user_id = p_user));
end;
$$;

-- יומן הפעולות של הקמפוס, מהחדש לישן. p_before: המשך מהשורה האחרונה שהוצגה.
create or replace function campus.admin_log(p_before bigint default null, p_limit integer default 50)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(to_jsonb(z) order by z.id desc), '[]'::jsonb)
      from (select a.id, a.at, a.action, a.details, a.target_user as target_id,
                   (select coalesce(q.full_name, q.display_name) from campus.profiles q where q.id = a.actor) as actor,
                   (select coalesce(q.full_name, q.display_name) from campus.profiles q where q.id = a.target_user) as target
              from campus.audit_log a
             where p_before is null or a.id < p_before
             order by a.id desc limit least(greatest(coalesce(p_limit, 50), 1), 200)) z);
end;
$$;

-- מחיקת חשבון עם כל מה שקשור אליו, כפי שמבטיחה מדיניות הפרטיות. המייל מוקלד שוב כאישור. מנהל מערכת אחר לא נמחק
-- מכאן: קודם מורידים לו את התפקיד. מה שנשאר: יומן ההרשאות, ופניות ודיווחי תקלות בלי קישור לחשבון.
create or replace function campus.admin_delete_user(p_user uuid, p_confirm text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  p campus.profiles%rowtype;
  v_mail text;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  select * into p from campus.profiles x where x.id = p_user for update;
  if not found then
    raise exception 'user not found' using errcode = 'P0002';
  end if;
  if p.id = (select auth.uid()) or p.role = 'admin' then
    raise exception 'an admin account is not deleted here' using errcode = '22023';
  end if;
  v_mail := lower(p.email);
  if lower(btrim(coalesce(p_confirm, ''))) <> coalesce(v_mail, '') or v_mail is null then
    raise exception 'confirmation does not match' using errcode = '22023';
  end if;
  perform campus_private.audit('user_deleted', p_user, jsonb_build_object('email', v_mail));
  delete from campus.campus_team t where t.member = v_mail;
  delete from campus.campus_commanders c where c.email = v_mail;
  delete from campus.course_owners o where o.email = v_mail;
  delete from campus.course_invites i where i.email = v_mail;
  delete from campus.invites i where i.email = v_mail;
  delete from auth.users u where u.id = p_user;
  return jsonb_build_object('ok', true);
end;
$$;

-- ===============================================================
-- 7. הרשאות הפעלה
-- ===============================================================
revoke execute on function
  campus_private.can_give(uuid, text), campus_private.num(jsonb), campus_private.day_of(text), campus_private.dig_solo(uuid),
  campus_private.dig_chapters(uuid), campus_private.dig_days(), campus_private.dig_courses(), campus_private.link_state(campus.campus_links)
  from public, anon, authenticated;
revoke execute on function
  campus.admin_set_manager_courses(text, text[]), campus.team_course(text[], text, boolean, text),
  campus.link_create(text[], text, text, integer, integer), campus.links_list(), campus.link_end(bigint), campus.link_info(text), campus.link_join(text),
  campus.admin_overview(integer), campus.admin_people_stats(), campus.admin_person(uuid), campus.admin_log(bigint, integer), campus.admin_delete_user(uuid, text)
  from public, anon;
grant execute on function
  campus.admin_set_manager_courses(text, text[]), campus.team_course(text[], text, boolean, text),
  campus.link_create(text[], text, text, integer, integer), campus.links_list(), campus.link_end(bigint), campus.link_info(text), campus.link_join(text),
  campus.admin_overview(integer), campus.admin_people_stats(), campus.admin_person(uuid), campus.admin_log(bigint, integer), campus.admin_delete_user(uuid, text)
  to authenticated, service_role;
