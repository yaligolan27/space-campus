-- קמפוס חלל: בקרת גישה והקשחת אבטחה
--   1. רשימת מוזמנים: רק מי שהמייל שלו ברשימה מקבל גישה אחרי התחברות עם Google.
--   2. מחזורים (cohorts), סטטוס משתמש (ממתין / פעיל / חסום).
--   3. יומן ביקורת לכל שינוי תפקיד, סטטוס או הזמנה.
--   4. סנכרון מצב הלמידה מהדפדפן (user_state) והשהיות סטריק ("מצב שטח").
--   5. הסטריק מחושב בשרת מתוך יומן החזרות, כך שאי אפשר לזייף אותו.
-- אין כאן אף פקודת DROP: שום דבר קיים לא נמחק.

-- ---------------------------------------------------------------
-- סכמה פרטית לפונקציות עזר. היא לא נחשפת ל-API, כך שאי אפשר לקרוא להן מבחוץ.
-- ---------------------------------------------------------------
create schema if not exists campus_private;
revoke all on schema campus_private from public;
grant usage on schema campus_private to authenticated, service_role;

-- אורח לא מחובר לא צריך שום גישה לסכמת הקמפוס
revoke usage on schema campus from anon;

-- טבלאות העזר של הפריסה: נעולות לגמרי בפני ה-API
alter table campus_meta.applied_migrations enable row level security;
do $$
begin
  if to_regclass('campus_meta.legacy_backup') is not null then
    execute 'alter table campus_meta.legacy_backup enable row level security';
  end if;
end $$;

-- ---------------------------------------------------------------
-- מחזורים
-- ---------------------------------------------------------------
create table campus.cohorts (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique check (char_length(name) between 1 and 80),
  starts_on  date,
  created_at timestamptz not null default now()
);
comment on table campus.cohorts is 'מחזור לימוד (קבוצת חניכים).';

-- ---------------------------------------------------------------
-- פרופיל: סטטוס, מחזור ומייל
-- ---------------------------------------------------------------
alter table campus.profiles
  add column status     text not null default 'pending' check (status in ('pending', 'active', 'blocked')),
  add column cohort_id  uuid references campus.cohorts (id) on delete set null,
  add column email      text,
  add column avatar_url text,
  add constraint profiles_display_name_len check (display_name is null or char_length(display_name) <= 80);

create index profiles_cohort_idx on campus.profiles (cohort_id);
create index profiles_email_idx on campus.profiles (lower(email));

-- ---------------------------------------------------------------
-- רשימת מוזמנים
-- ---------------------------------------------------------------
create table campus.invites (
  email       text primary key check (email = lower(email) and email like '%_@_%'),
  role        text not null default 'student' check (role in ('student', 'instructor', 'admin')),
  cohort_id   uuid references campus.cohorts (id) on delete set null,
  invited_by  uuid default auth.uid() references auth.users (id) on delete set null,
  created_at  timestamptz not null default now(),
  accepted_at timestamptz
);
comment on table campus.invites is 'מי מורשה להיכנס לקמפוס. מייל שלא מופיע כאן נשאר בסטטוס "ממתין".';

-- ---------------------------------------------------------------
-- יומן ביקורת
-- ---------------------------------------------------------------
create table campus.audit_log (
  id          bigint generated always as identity primary key,
  at          timestamptz not null default now(),
  actor       uuid,                 -- מי ביצע (null = המערכת)
  action      text not null,
  target_user uuid,
  details     jsonb not null default '{}'::jsonb
);
create index audit_log_at_idx on campus.audit_log (at desc);
comment on table campus.audit_log is 'תיעוד של כל שינוי הרשאה: מי, למי, מה ומתי. קריאה למנהלים בלבד.';

-- ---------------------------------------------------------------
-- מצב הלמידה מהדפדפן (מיקום בפרק, שלבי חזרה, מבחנים) לסנכרון בין מכשירים
-- ---------------------------------------------------------------
create table campus.user_state (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key        text not null check (char_length(key) between 1 and 200),
  value      jsonb not null check (pg_column_size(value) <= 262144),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
comment on table campus.user_state is 'עותק שרת של מצב הלמידה שהדפדפן שומר, מפתח מול ערך.';

-- ---------------------------------------------------------------
-- השהיות סטריק ("מצב שטח")
-- ---------------------------------------------------------------
create table campus.streak_pauses (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  from_date  date not null,
  until_date date not null,
  reason     text check (reason is null or char_length(reason) <= 200),
  created_at timestamptz not null default now(),
  check (until_date >= from_date and until_date - from_date <= 60)
);
create index streak_pauses_user_idx on campus.streak_pauses (user_id, from_date);

-- ---------------------------------------------------------------
-- פונקציות עזר להרשאות (בסכמה הפרטית)
-- ---------------------------------------------------------------
alter function campus.is_staff() set schema campus_private;

create or replace function campus_private.is_staff()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from campus.profiles p
    where p.id = (select auth.uid()) and p.status = 'active' and p.role in ('instructor', 'admin')
  );
$$;

create or replace function campus_private.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from campus.profiles p
    where p.id = (select auth.uid()) and p.status = 'active' and p.role = 'admin'
  );
$$;

create or replace function campus_private.is_active()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from campus.profiles p
    where p.id = (select auth.uid()) and p.status = 'active'
  );
$$;

revoke execute on function campus_private.is_staff(), campus_private.is_admin(), campus_private.is_active() from public, anon;
grant execute on function campus_private.is_staff(), campus_private.is_admin(), campus_private.is_active() to authenticated, service_role;

-- ---------------------------------------------------------------
-- הרשמה: פרופיל נוצר אוטומטית. מוזמן נכנס כפעיל, כל השאר ממתינים לאישור.
-- ---------------------------------------------------------------
create or replace function campus.handle_new_user()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_email  text := lower(new.email);
  v_invite campus.invites%rowtype;
begin
  select * into v_invite from campus.invites i where i.email = v_email;

  insert into campus.profiles (id, display_name, email, avatar_url, role, status, cohort_id)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name',
                  new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)), 80),
    v_email,
    new.raw_user_meta_data ->> 'avatar_url',
    coalesce(v_invite.role, 'student'),
    case when v_invite.email is not null then 'active' else 'pending' end,
    v_invite.cohort_id
  )
  on conflict (id) do nothing;

  if v_invite.email is not null then
    update campus.invites set accepted_at = now() where email = v_email and accepted_at is null;
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'invite_accepted', new.id, jsonb_build_object('email', v_email, 'role', v_invite.role));
  else
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'signup_pending', new.id, jsonb_build_object('email', v_email));
  end if;
  return new;
end;
$$;

-- הזמנה שנוספה אחרי שהאדם כבר ניסה להתחבר: מפעילה אותו מיד
create or replace function campus_private.on_invite_created()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  update campus.profiles p
     set status = 'active', role = new.role, cohort_id = coalesce(new.cohort_id, p.cohort_id)
   where lower(p.email) = new.email and p.status = 'pending';
  if found then
    new.accepted_at := now();
  end if;
  insert into campus.audit_log (actor, action, details)
  values ((select auth.uid()), 'invite_created', jsonb_build_object('email', new.email, 'role', new.role));
  return new;
end;
$$;

create trigger campus_invites_created
  before insert on campus.invites
  for each row execute function campus_private.on_invite_created();

create or replace function campus_private.on_invite_deleted()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into campus.audit_log (actor, action, details)
  values ((select auth.uid()), 'invite_deleted', jsonb_build_object('email', old.email, 'role', old.role));
  return old;
end;
$$;

create trigger campus_invites_deleted
  after delete on campus.invites
  for each row execute function campus_private.on_invite_deleted();

-- ---------------------------------------------------------------
-- שמירה על הפרופיל: משתמש רגיל משנה רק שם ותמונה. תפקיד, סטטוס, מחזור ומייל: מנהל בלבד.
-- ---------------------------------------------------------------
create or replace function campus.prevent_role_change()
returns trigger
language plpgsql security invoker set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') and not campus_private.is_admin() then
    if new.role is distinct from old.role
       or new.status is distinct from old.status
       or new.cohort_id is distinct from old.cohort_id
       or new.email is distinct from old.email
       or new.id is distinct from old.id then
      raise exception 'only an admin can change role, status, cohort or email'
        using errcode = '42501';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create or replace function campus_private.audit_profile_change()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if new.role is distinct from old.role or new.status is distinct from old.status
     or new.cohort_id is distinct from old.cohort_id then
    insert into campus.audit_log (actor, action, target_user, details)
    values ((select auth.uid()), 'profile_access_changed', new.id, jsonb_build_object(
      'role',   jsonb_build_array(old.role, new.role),
      'status', jsonb_build_array(old.status, new.status),
      'cohort', jsonb_build_array(old.cohort_id, new.cohort_id)));
  end if;
  return null;
end;
$$;

create trigger campus_profiles_audit
  after update on campus.profiles
  for each row execute function campus_private.audit_profile_change();

-- ---------------------------------------------------------------
-- יומן החזרות: השרת קובע מי המשתמש ומתי נרשם, ובודק סבירות
-- ---------------------------------------------------------------
create or replace function campus_private.review_log_guard()
returns trigger
language plpgsql security invoker set search_path = ''
as $$
declare
  v_recent integer;
begin
  if current_user in ('authenticated', 'anon') then
    new.user_id := (select auth.uid());
    new.created_at := now();
    -- מותר לסנכרן תשובות שנענו אופליין עד 30 יום אחורה, ולא מהעתיד
    if new.reviewed_at > now() + interval '10 minutes' or new.reviewed_at < now() - interval '30 days' then
      raise exception 'reviewed_at is outside the allowed window' using errcode = '22008';
    end if;
    -- תקרת הצפה: לומד אמיתי לא מגיע ל-3000 תשובות ביממה
    select count(*) into v_recent from campus.review_log r
     where r.user_id = new.user_id and r.created_at > now() - interval '1 day';
    if v_recent >= 3000 then
      raise exception 'daily review limit reached' using errcode = '54000';
    end if;
  end if;
  return new;
end;
$$;

create trigger campus_review_log_guard
  before insert on campus.review_log
  for each row execute function campus_private.review_log_guard();

create index review_log_user_created_idx on campus.review_log (user_id, created_at desc);

create or replace function campus_private.touch_updated_at()
returns trigger
language plpgsql security invoker set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger campus_user_state_touch
  before insert or update on campus.user_state
  for each row execute function campus_private.touch_updated_at();

create trigger campus_topic_progress_touch
  before insert or update on campus.topic_progress
  for each row execute function campus_private.touch_updated_at();

revoke execute on function
  campus.handle_new_user(), campus.prevent_role_change(),
  campus_private.on_invite_created(), campus_private.on_invite_deleted(),
  campus_private.audit_profile_change()
from public, anon, authenticated;

-- ---------------------------------------------------------------
-- סטריק: מחושב בשרת מתוך היומן.
-- יום נספר כשיש בו לפחות 3 שליפות (שעון ישראל). שישי, שבת וימי השהיה לא שוברים רצף.
-- ---------------------------------------------------------------
create or replace function campus.streak(p_user uuid default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_caller uuid := (select auth.uid());
  v_user   uuid := coalesce(p_user, (select auth.uid()));
  v_today  date := (now() at time zone 'Asia/Jerusalem')::date;
  v_days   date[];
  v_first  date;
  v_d      date;
  v_cur    integer := 0;
  v_best   integer := 0;
  v_run    integer := 0;
  v_today_count integer;
begin
  -- הפונקציה רצה בהרשאות גבוהות, לכן הבדיקה נשענת על זהות המחובר ולא על current_user.
  -- קריאה בלי משתמש מחובר אפשרית רק מצד השרת (service_role), ושם חייבים לציין משתמש.
  if v_user is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if v_caller is not null then
    if not campus_private.is_active() then
      raise exception 'account is not active' using errcode = '42501';
    end if;
    if v_user <> v_caller and not campus_private.is_staff() then
      raise exception 'not allowed' using errcode = '42501';
    end if;
  end if;

  select coalesce(array_agg(d order by d), '{}'), min(d) into v_days, v_first
  from (
    select (r.reviewed_at at time zone 'Asia/Jerusalem')::date as d
    from campus.review_log r where r.user_id = v_user
    group by 1 having count(*) >= 3
  ) x;

  select count(*) into v_today_count from campus.review_log r
   where r.user_id = v_user and (r.reviewed_at at time zone 'Asia/Jerusalem')::date = v_today;

  if v_first is not null then
    -- הרצף הארוך ביותר
    v_d := v_first;
    while v_d <= v_today loop
      if v_d = any (v_days) then
        v_run := v_run + 1;
        v_best := greatest(v_best, v_run);
      elsif v_d <> v_today
            and extract(dow from v_d) not in (5, 6)
            and not exists (select 1 from campus.streak_pauses p
                            where p.user_id = v_user and v_d between p.from_date and p.until_date) then
        v_run := 0;
      end if;
      v_d := v_d + 1;
    end loop;

    -- הרצף הנוכחי: היום עוד לא שובר אותו אם טרם תרגלו
    v_d := case when v_today = any (v_days) then v_today else v_today - 1 end;
    while v_d >= v_first loop
      if v_d = any (v_days) then
        v_cur := v_cur + 1;
      elsif extract(dow from v_d) not in (5, 6)
            and not exists (select 1 from campus.streak_pauses p
                            where p.user_id = v_user and v_d between p.from_date and p.until_date) then
        exit;
      end if;
      v_d := v_d - 1;
    end loop;
  end if;

  return jsonb_build_object(
    'current', v_cur,
    'best', greatest(v_best, v_cur),
    'total_days', coalesce(array_length(v_days, 1), 0),
    'today_done', v_today = any (v_days),
    'today_count', v_today_count,
    'today', v_today);
end;
$$;

revoke execute on function campus.streak(uuid) from public, anon;
grant execute on function campus.streak(uuid) to authenticated, service_role;

-- טבלת streaks מהמיגרציה הראשונה כבר לא נכתבת מהדפדפן: הסטריק מחושב מהיומן.
revoke insert, update, delete on campus.streaks from authenticated;

-- ---------------------------------------------------------------
-- הרשאות (RLS)
-- ---------------------------------------------------------------
alter table campus.cohorts       enable row level security;
alter table campus.invites       enable row level security;
alter table campus.audit_log     enable row level security;
alter table campus.user_state    enable row level security;
alter table campus.streak_pauses enable row level security;

-- הרשאות טבלה מפורשות (ברירת המחדל של הסכמה נותנת הכל למחוברים, כאן מצמצמים)
revoke all on campus.audit_log from authenticated;
grant select on campus.audit_log to authenticated;
revoke update on campus.streak_pauses from authenticated;
revoke insert, delete on campus.profiles from authenticated;

-- profiles: מנהל רשאי לעדכן כל פרופיל
create policy "profiles: admin update" on campus.profiles
  for update to authenticated
  using ((select campus_private.is_admin())) with check ((select campus_private.is_admin()));

-- topic_progress: רק משתמש פעיל
alter policy "topic_progress: read own or staff" on campus.topic_progress
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or (select campus_private.is_staff()));
alter policy "topic_progress: insert own" on campus.topic_progress
  with check (user_id = (select auth.uid()) and (select campus_private.is_active()));
alter policy "topic_progress: update own" on campus.topic_progress
  using (user_id = (select auth.uid()) and (select campus_private.is_active()))
  with check (user_id = (select auth.uid()) and (select campus_private.is_active()));

-- review_log: רק משתמש פעיל
alter policy "review_log: read own or staff" on campus.review_log
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or (select campus_private.is_staff()));
alter policy "review_log: insert own" on campus.review_log
  with check (user_id = (select auth.uid()) and (select campus_private.is_active()));

-- streaks: קריאה בלבד
alter policy "streaks: read own or staff" on campus.streaks
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or (select campus_private.is_staff()));

-- cohorts: כל משתמש פעיל קורא, מנהל מנהל
create policy "cohorts: read active" on campus.cohorts
  for select to authenticated using ((select campus_private.is_active()));
create policy "cohorts: admin insert" on campus.cohorts
  for insert to authenticated with check ((select campus_private.is_admin()));
create policy "cohorts: admin update" on campus.cohorts
  for update to authenticated
  using ((select campus_private.is_admin())) with check ((select campus_private.is_admin()));
create policy "cohorts: admin delete" on campus.cohorts
  for delete to authenticated using ((select campus_private.is_admin()));

-- invites: מנהל בלבד (מדריך רשאי לקרוא)
create policy "invites: staff read" on campus.invites
  for select to authenticated using ((select campus_private.is_staff()));
create policy "invites: admin insert" on campus.invites
  for insert to authenticated with check ((select campus_private.is_admin()));
create policy "invites: admin update" on campus.invites
  for update to authenticated
  using ((select campus_private.is_admin())) with check ((select campus_private.is_admin()));
create policy "invites: admin delete" on campus.invites
  for delete to authenticated using ((select campus_private.is_admin()));

-- audit_log: מנהל קורא, אף אחד לא כותב דרך ה-API
create policy "audit_log: admin read" on campus.audit_log
  for select to authenticated using ((select campus_private.is_admin()));

-- user_state: כל אחד את שלו, מדריכים קוראים
create policy "user_state: read own or staff" on campus.user_state
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or (select campus_private.is_staff()));
create policy "user_state: insert own" on campus.user_state
  for insert to authenticated with check (user_id = (select auth.uid()) and (select campus_private.is_active()));
create policy "user_state: update own" on campus.user_state
  for update to authenticated
  using (user_id = (select auth.uid()) and (select campus_private.is_active()))
  with check (user_id = (select auth.uid()) and (select campus_private.is_active()));
create policy "user_state: delete own" on campus.user_state
  for delete to authenticated using (user_id = (select auth.uid()) and (select campus_private.is_active()));

-- streak_pauses: כל אחד את שלו, מדריכים קוראים
create policy "streak_pauses: read own or staff" on campus.streak_pauses
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or (select campus_private.is_staff()));
create policy "streak_pauses: insert own" on campus.streak_pauses
  for insert to authenticated with check (user_id = (select auth.uid()) and (select campus_private.is_active()));
create policy "streak_pauses: delete own" on campus.streak_pauses
  for delete to authenticated using (user_id = (select auth.uid()) and (select campus_private.is_active()));
