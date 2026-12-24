-- התראה אחת ביום על התרגול היומי, גם כשהקמפוס סגור (בקשת המשתמשת, 24.12.2026).
--
-- מי שהדליק אותה מקבל הודעה אחת, בשעה שבחר בהגדרות, בימים א׳ עד ה׳, ורק אם התרגול של היום עוד מחכה.
--
--   1. המכשיר נרשם אצל Apple, Google, Microsoft או Mozilla, ומקבל כתובת ומפתח (maslul/notice.js). הם נשמרים כאן בלבד.
--   2. כל חמש דקות המשימה campus-daily-notice בודקת אם יש למי לשלוח. רק אם יש, היא פותחת סבב וקוראת לשירות
--      supabase/functions/notice עם מספר הסבב בלבד. המספר אקראי, לפעם אחת ולעשר דקות, ולכן אין סיסמה לשמור.
--   3. השירות לוקח את הסבב, מצפין ושולח. המכשיר מסומן לפני השליחה: לעולם לא שתי התראות באותו יום.
--
-- מתי התרגול מחכה כתוב במקום אחד, practice() ב-maslul/app.js. הדפדפן שומר בחשבון מה מחכה ומתי (המפתח campus:next,
-- הצורה שלו ב-docs/notice.md), וכאן רק קוראים אותו.
--
-- למי זה פתוח: ההגדרה daily_notice ב-campus.settings: "off", "admins" (עד הניסיון במכשיר אמיתי) או "all".
-- המיגרציה רק מוסיפה. שום טבלה קיימת לא משתנה.

-- ===============================================================
-- 1. הטבלאות (סכמה פרטית, אף דפדפן לא קורא אותן)
-- ===============================================================
create table campus_private.notice_devices (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  endpoint   text not null unique check (char_length(endpoint) between 20 and 1000),
  p256dh     text not null check (p256dh ~ '^[A-Za-z0-9_-]{87}$'),
  auth       text not null check (auth ~ '^[A-Za-z0-9_-]{22}$'),
  site       text not null,                     -- הכתובת של האתר שההתראה פותחת: הקמפוס, או מערכת אפולו
  created_at timestamptz not null default now(),
  seen_at    timestamptz not null default now(),
  sent_on    date,                              -- היום האחרון שבו נשלחה אליו התראה
  fails      smallint not null default 0        -- כמה שליחות ברצף נכשלו
);
create index notice_devices_user_idx on campus_private.notice_devices (user_id);
comment on table campus_private.notice_devices is 'המכשירים שהדליקו את ההתראה היומית. שורה נמחקת בכיבוי, ביציאה מהחשבון, במחיקת החשבון, וכשהמכשיר כבר לא קיים.';

create table campus_private.notice_runs (
  id         uuid primary key default gen_random_uuid(),
  kind       text not null check (kind in ('day', 'try', 'keys')),
  device     uuid references campus_private.notice_devices (id) on delete cascade,     -- רק בהתראה לדוגמה
  user_id    uuid references auth.users (id) on delete cascade,
  at         timestamptz not null default now(),
  claimed_at timestamptz,
  sent       integer,
  gone       integer,
  failed     integer,
  note       text
);
create index notice_runs_at_idx on campus_private.notice_runs (at);
create index notice_runs_device_idx on campus_private.notice_runs (device);
create index notice_runs_user_idx on campus_private.notice_runs (user_id);
comment on table campus_private.notice_runs is 'סבבי השליחה: מתי, וכמה הגיעו. בלי תוכן ובלי כתובות. נמחקים אחרי 30 יום.';

create table campus_private.notice_keys (
  one         boolean primary key default true check (one),
  public_key  text not null check (public_key ~ '^[A-Za-z0-9_-]{87}$'),
  private_key text not null check (private_key ~ '^[A-Za-z0-9_-]{43}$'),
  created_at  timestamptz not null default now()
);
comment on table campus_private.notice_keys is 'זוג המפתחות שמזהה את הקמפוס אצל שירותי ההתראות (VAPID). השירות יוצר אותו פעם אחת בעצמו. החלפה שלו מכבה את כל המכשירים.';

alter table campus_private.notice_devices enable row level security;
alter table campus_private.notice_runs enable row level security;
alter table campus_private.notice_keys enable row level security;
revoke all on campus_private.notice_devices, campus_private.notice_runs, campus_private.notice_keys from public, anon, authenticated;

insert into campus.settings (key, value) values ('daily_notice', '"admins"') on conflict (key) do nothing;

-- כתובות של מכשירים לא נכנסות לגיבוי, כמו מיקום הבסיס: מי שכיבה את ההתראה נמחק מכל מקום. אחרי החזרה מגיבוי מדליקים מחדש.
create or replace function campus_private.backup_tables()
returns table (tbl text, rel regclass)
language sql stable
set search_path = ''
as $$
  select format('%I.%I', n.nspname, c.relname), c.oid::regclass
  from pg_catalog.pg_class c
  join pg_catalog.pg_namespace n on n.oid = c.relnamespace
  where c.relkind = 'r'
    and (n.nspname in ('campus', 'campus_private', 'campus_meta')
         or (n.nspname = 'auth' and c.relname in ('users', 'identities')))
    and not (n.nspname = 'campus_private' and (c.relname = 'geofences' or c.relname like 'notice\_%'))
  order by 1;
$$;

-- ===============================================================
-- 2. למי זה פתוח, ולמי מגיעה התראה עכשיו
-- ===============================================================
create or replace function campus_private.notice_open(p_user uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from campus.profiles p
     where p.id = p_user and p.status = 'active'
       and case campus_private.setting('daily_notice', '"off"'::jsonb) #>> '{}' when 'all' then true when 'admins' then p.role = 'admin' else false end);
$$;

-- מה campus:next אומר על היום הזה: באיזו שעה להזכיר, כמה שאלות מחכות בקמפוס (n), מה הרצף שהן שומרות עליו (run, 0 כשאין
-- רצף או שהיום כבר נספר), והאם מחכה התרגול של הקורס הפרונטלי (sys). הערך מגיע מהדפדפן, ולכן ערך שבור הוא פשוט
-- "לא מחכה", ולא עוצר את הסבב של האחרים.
create or replace function campus_private.notice_state(p_user uuid, p_day date, out remind time, out n integer, out run integer, out sys boolean)
language plpgsql stable security definer set search_path = ''
as $$
declare
  v      jsonb;
  v_day  text := to_char(p_day, 'YYYY-MM-DD');
  v_last date;
begin
  remind := time '20:00'; n := 0; run := 0; sys := false;
  select s.value into v from campus.user_state s where s.user_id = p_user and s.key = 'campus:next';
  if v is null then return; end if;
  if v ->> 'h' ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then
    remind := (v ->> 'h')::time;
    remind := remind - make_interval(mins => extract(minute from remind)::integer % 5);      -- כמו המשימה, שרצה כל חמש דקות
  end if;
  if coalesce(v ->> 't', '') < to_char(p_day - 14, 'YYYY-MM-DD') then return; end if;        -- מי שלא נכנס שבועיים לא מקבל עוד, עד שיחזור
  if v ->> 's' < v_day then sys := true; return; end if;
  if v ->> 't' >= v_day then n := (v ->> 'w')::integer;
  else
    select (e.value ->> 1)::integer into n from jsonb_array_elements(v -> 'q') e
     where e.value ->> 0 <= v_day order by e.value ->> 0 desc limit 1;
  end if;
  n := least(greatest(coalesce(n, 0), 0), 30);
  if n = 0 then return; end if;
  v_last := (v -> 'r' ->> 1)::date;                                                          -- הרצף חי כל עוד לא התפספס יום חול
  if v_last < p_day and v_last > p_day - 30
     and not exists (select 1 from generate_series(v_last + 1, p_day - 1, interval '1 day') g where extract(dow from g) < 5) then
    run := least(greatest(coalesce((v -> 'r' ->> 0)::integer, 0), 0), 9999);
  end if;
exception when others then
  n := 0; run := 0; sys := false;
end;
$$;

-- המכשירים שמגיעה להם התראה עכשיו: השעה שלהם הגיעה בחצי השעה האחרונה, היום עוד לא נשלחה, והתרגול מחכה
create or replace function campus_private.notice_due(p_now timestamptz)
returns table (device uuid, n integer, run integer, sys boolean)
language sql stable security definer set search_path = ''
as $$
  with t as (select (p_now at time zone 'Asia/Jerusalem')::date as day, (p_now at time zone 'Asia/Jerusalem')::time as clock)
  select d.id, w.n, w.run, w.sys
    from t cross join campus_private.notice_devices d cross join lateral campus_private.notice_state(d.user_id, t.day) w
   where extract(dow from t.day) < 5 and (d.sent_on is null or d.sent_on < t.day)
     and t.clock - w.remind >= interval '0' and t.clock - w.remind < interval '30 minutes'
     and (w.n > 0 or w.sys) and campus_private.notice_open(d.user_id);
$$;

-- ===============================================================
-- 3. הדלקה, כיבוי ודוגמה: מהדפדפן של הלומד, ורק על המכשירים שלו
-- ===============================================================
create or replace function campus.notice_key()
returns text
language sql stable security definer set search_path = ''
as $$ select k.public_key from campus_private.notice_keys k where campus_private.notice_open((select auth.uid())); $$;
comment on function campus.notice_key() is 'המפתח הציבורי שהדפדפן צריך כדי להירשם להתראות. ריק: ההתראות עוד לא פתוחות לחשבון הזה.';

create or replace function campus.notice_on(p_endpoint text, p_p256dh text, p_auth text, p_site text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or not campus_private.notice_open(v_uid) then
    raise exception 'notices are not open to this account' using errcode = '42501';
  end if;
  -- השרת שולח לכתובת הזאת, ולכן מתקבלות רק כתובות של שירותי ההתראות עצמם
  if coalesce(p_endpoint, '') !~ '^https://([a-z0-9-]+\.)*(push\.apple\.com|googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)/[!#-;=?-\[\]-~]+$'
     or char_length(p_endpoint) > 1000 or coalesce(p_p256dh, '') !~ '^[A-Za-z0-9_-]{87}$' or coalesce(p_auth, '') !~ '^[A-Za-z0-9_-]{22}$' then
    raise exception 'invalid device' using errcode = '22023';
  end if;
  -- אותו מכשיר ואדם אחר: ההתראות עוברות למי שמחובר בו עכשיו
  insert into campus_private.notice_devices as d (user_id, endpoint, p256dh, auth, site)
  values (v_uid, p_endpoint, p_p256dh, p_auth,
          case p_site when 'https://apollo-course-il.vercel.app' then p_site else 'https://space-campus.vercel.app' end)
  on conflict (endpoint) do update
    set p256dh = excluded.p256dh, auth = excluded.auth, site = excluded.site, seen_at = now(), fails = 0,
        sent_on = case when d.user_id = excluded.user_id then d.sent_on end, user_id = excluded.user_id;
  delete from campus_private.notice_devices d      -- עד עשרה מכשירים לאדם, החדשים נשארים
   where d.user_id = v_uid and d.id not in (
     select x.id from campus_private.notice_devices x where x.user_id = v_uid order by x.seen_at desc, x.id limit 10);
  return jsonb_build_object('ok', true);
end;
$$;

-- כיבוי במכשיר הזה, או (p_others) בכל האחרים, כשיוצאים מהם
create or replace function campus.notice_off(p_endpoint text, p_others boolean default false)
returns jsonb
language sql security definer set search_path = ''
as $$
  with gone as (
    delete from campus_private.notice_devices d
     where d.user_id = (select auth.uid())
       and case when p_others then d.endpoint is distinct from p_endpoint else d.endpoint = p_endpoint end
    returning 1)
  select jsonb_build_object('ok', true, 'removed', (select count(*) from gone));
$$;

-- הקריאה לשירות: רק מספר הסבב. בסביבת הבדיקות אין pg_net, והסבב פשוט נשאר
create or replace function campus_private.notice_call(p_run uuid)
returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  if to_regnamespace('net') is null then return false; end if;
  execute 'select net.http_post(url := $1, body := $2, headers := $3, timeout_milliseconds := 30000)'
    using 'https://nnwacphiiwauzytzhsgw.supabase.co/functions/v1/notice', jsonb_build_object('run', p_run), '{"content-type": "application/json"}'::jsonb;
  return true;
end;
$$;

create or replace function campus.notice_try(p_endpoint text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_dev uuid;
  v_run uuid;
begin
  select d.id into v_dev from campus_private.notice_devices d where d.endpoint = p_endpoint and d.user_id = v_uid;
  if v_dev is null or not campus_private.notice_open(v_uid) then
    raise exception 'invalid device' using errcode = '22023';
  end if;
  if (select count(*) from campus_private.notice_runs r where r.user_id = v_uid and r.kind = 'try' and r.at > now() - interval '1 hour') >= 5 then
    raise exception 'too many requests' using errcode = '54000';
  end if;
  insert into campus_private.notice_runs (kind, device, user_id) values ('try', v_dev, v_uid) returning id into v_run;
  return jsonb_build_object('ok', campus_private.notice_call(v_run));
end;
$$;

-- ===============================================================
-- 4. המשימה והשירות
-- ===============================================================
create or replace function campus_private.notice_tick(p_now timestamptz default now())
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v_run uuid;
begin
  if not exists (select 1 from campus_private.notice_due(p_now)) then return null; end if;
  delete from campus_private.notice_runs r where r.at < now() - interval '30 days';
  insert into campus_private.notice_runs (kind) values ('day') returning id into v_run;
  perform campus_private.notice_call(v_run);
  return v_run;
end;
$$;

-- השירות לוקח סבב, פעם אחת. התשובה: המפתחות של הקמפוס, ולמי לשלוח מה. ריק: אין סבב כזה, או שכבר נלקח
create or replace function campus_private.notice_claim(p_run uuid, p_now timestamptz default now())
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_run  campus_private.notice_runs;
  v_day  date := (p_now at time zone 'Asia/Jerusalem')::date;
  v_list jsonb;
begin
  update campus_private.notice_runs r set claimed_at = now()
   where r.id = p_run and r.claimed_at is null and r.at > now() - interval '10 minutes'
   returning * into v_run;
  if v_run.id is null then return null; end if;
  if v_run.kind = 'day' then
    with due as (select * from campus_private.notice_due(p_now) limit 300),
    mine as (update campus_private.notice_devices d set sent_on = v_day
               from due where d.id = due.device and d.sent_on is distinct from v_day
             returning d.id, d.endpoint, d.p256dh, d.auth, d.site, due.n, due.run, due.sys)
    select jsonb_agg(to_jsonb(m)) into v_list from mine m;
  elsif v_run.kind = 'try' then
    select jsonb_agg(jsonb_build_object('id', d.id, 'endpoint', d.endpoint, 'p256dh', d.p256dh, 'auth', d.auth, 'site', d.site, 'try', true))
      into v_list from campus_private.notice_devices d where d.id = v_run.device;
  end if;
  return jsonb_build_object('keys', (select jsonb_build_object('public', k.public_key, 'private', k.private_key) from campus_private.notice_keys k),
                            'list', coalesce(v_list, '[]'::jsonb));
end;
$$;

-- המפתחות של הקמפוס: הראשונים שנשמרו נשארים, ומי שמגיע אחריהם מקבל אותם
create or replace function campus_private.notice_keep(p_public text, p_private text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  insert into campus_private.notice_keys (public_key, private_key) values (p_public, p_private) on conflict (one) do nothing;
  return (select jsonb_build_object('public', k.public_key, 'private', k.private_key) from campus_private.notice_keys k);
end;
$$;

-- מה קרה: [{id, status}]. 404 ו-410: המכשיר כבר לא קיים. אחרי שבע שליחות ברצף שנכשלו הוא נמחק גם בלי זה
create or replace function campus_private.notice_done(p_run uuid, p_results jsonb, p_note text default null)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_gone integer;
begin
  update campus_private.notice_devices d set fails = case when (x.v ->> 'status')::integer between 200 and 299 then 0 else d.fails + 1 end
    from jsonb_array_elements(p_results) x(v) where d.id = (x.v ->> 'id')::uuid;
  update campus_private.notice_runs r set note = left(p_note, 300),
         sent = (select count(*) from jsonb_array_elements(p_results) x(v) where (x.v ->> 'status')::integer between 200 and 299),
         failed = (select count(*) from jsonb_array_elements(p_results) x(v) where (x.v ->> 'status')::integer not between 200 and 299 and (x.v ->> 'status')::integer not in (404, 410))
   where r.id = p_run;
  with dead as (
    delete from campus_private.notice_devices d using jsonb_array_elements(p_results) x(v)
     where d.id = (x.v ->> 'id')::uuid and ((x.v ->> 'status')::integer in (404, 410) or d.fails >= 7) returning 1)
  select count(*) into v_gone from dead;
  update campus_private.notice_runs r set gone = v_gone where r.id = p_run;      -- הסבב של דוגמה נמחק יחד עם המכשיר שלו
end;
$$;

-- פעם אחת, אחרי שהשירות עלה: הוא יוצר את המפתחות ושומר אותם
create or replace function campus_private.notice_start()
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v_run uuid;
begin
  insert into campus_private.notice_runs (kind) values ('keys') returning id into v_run;
  perform campus_private.notice_call(v_run);
  return v_run;
end;
$$;

-- ===============================================================
-- 5. מי מפעיל מה, והמשימה
-- ===============================================================
revoke execute on function
  campus_private.notice_open(uuid), campus_private.notice_state(uuid, date), campus_private.notice_due(timestamptz), campus_private.notice_call(uuid),
  campus_private.notice_tick(timestamptz), campus_private.notice_claim(uuid, timestamptz), campus_private.notice_keep(text, text),
  campus_private.notice_done(uuid, jsonb, text), campus_private.notice_start(), campus_private.backup_tables()
  from public, anon, authenticated;
revoke execute on function campus.notice_key(), campus.notice_on(text, text, text, text), campus.notice_off(text, boolean), campus.notice_try(text) from public, anon;
grant execute on function campus.notice_key(), campus.notice_on(text, text, text, text), campus.notice_off(text, boolean), campus.notice_try(text) to authenticated, service_role;

-- כל חמש דקות. בסביבת הבדיקות (Postgres רגיל) אין pg_net ו-pg_cron, ואז מדלגים.
do $$
begin
  if exists (select 1 from pg_catalog.pg_available_extensions where name = 'pg_net') then
    create extension if not exists pg_net with schema extensions;
  end if;
  if exists (select 1 from pg_catalog.pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron with schema pg_catalog;
    perform cron.schedule('campus-daily-notice', '*/5 * * * *', 'select campus_private.notice_tick()');
    -- pg_cron רושם כל ריצה. הרישום של המשימה הזאת נשמר לשלושה ימים, אחרת הוא גדל לעד
    perform cron.schedule('campus-daily-notice-log', '40 0 * * *',
      'delete from cron.job_run_details d using cron.job j where j.jobid = d.jobid and j.jobname like ''campus-daily-notice%'' and d.start_time < now() - interval ''3 days''');
  else
    raise notice 'pg_cron is not available here: the daily notice was not scheduled';
  end if;
end $$;
