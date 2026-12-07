-- קמפוס חלל: סכמה ראשונית
-- כל הטבלאות של הקמפוס יושבות בסכמה campus, כדי שלא יתערבבו עם דברים אחרים באותו פרויקט Supabase.
-- תוכן הקורסים עצמו (פרקים, נושאים, שאלות) נשאר בריפו. כאן נשמר רק מה שהלומדים עושים,
-- לפי מזהים יציבים (course_id / chapter_id / topic_id / item_id) שמגיעים מקבצי התוכן.

create schema if not exists campus;

grant usage on schema campus to anon, authenticated, service_role;
alter default privileges in schema campus grant select, insert, update, delete on tables to authenticated, service_role;
alter default privileges in schema campus grant usage, select on sequences to authenticated, service_role;

-- ---------------------------------------------------------------
-- פרופיל לכל משתמש מחובר
-- ---------------------------------------------------------------
create table campus.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  role         text not null default 'student' check (role in ('student', 'instructor', 'admin')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

comment on table campus.profiles is 'פרופיל משתמש בקמפוס: שם תצוגה ותפקיד (חניך / מדריך / מנהל).';

-- פונקציית עזר: האם המשתמש הנוכחי הוא מדריך או מנהל
create or replace function campus.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from campus.profiles p
    where p.id = (select auth.uid()) and p.role in ('instructor', 'admin')
  );
$$;

-- יצירת פרופיל אוטומטית כשמשתמש נרשם
create or replace function campus.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into campus.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger campus_on_auth_user_created
  after insert on auth.users
  for each row execute function campus.handle_new_user();

-- ---------------------------------------------------------------
-- התקדמות לפי נושא (מה שמוצג במפת הקורס)
-- ---------------------------------------------------------------
create table campus.topic_progress (
  user_id        uuid not null references auth.users (id) on delete cascade,
  course_id      text not null,
  chapter_id     text not null,
  topic_id       text not null,
  status         text not null default 'not_started'
                 check (status in ('not_started', 'in_progress', 'quiz_passed', 'mastered')),
  best_score     numeric(5, 2),
  quiz_passed_at timestamptz,          -- כאן מתחיל שעון החזרות של הנושא
  updated_at     timestamptz not null default now(),
  primary key (user_id, course_id, topic_id)
);

comment on table campus.topic_progress is 'מצב כל נושא לכל לומד. quiz_passed_at מפעיל את סולם החזרות 3/7/14/30.';

-- ---------------------------------------------------------------
-- יומן חזרות: מקור האמת לחזרות המרווחות ולסטריק
-- כל שורה היא ניסיון אחד לענות על פריט (אטום ידע). לא מעדכנים, רק מוסיפים.
-- ---------------------------------------------------------------
create table campus.review_log (
  id              bigint generated always as identity primary key,
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  client_event_id uuid not null,       -- נוצר בדפדפן, מונע כפילויות בסנכרון אופליין
  course_id       text not null,
  topic_id        text not null,
  item_id         text not null,       -- מזהה יציב של השאלה / האטום
  session_id      uuid,
  source          text not null default 'review'
                  check (source in ('lesson', 'quiz', 'review', 'mini', 'exam')),
  correct         boolean not null,
  rating          smallint check (rating between 1 and 4),  -- 1 שכחתי ... 4 קל (מתאים ל-FSRS)
  response_ms     integer check (response_ms >= 0),
  reviewed_at     timestamptz not null default now(),
  created_at      timestamptz not null default now(),
  unique (user_id, client_event_id)
);

create index review_log_user_time_idx on campus.review_log (user_id, reviewed_at desc);
create index review_log_user_item_idx on campus.review_log (user_id, item_id, reviewed_at desc);

comment on table campus.review_log is 'יומן אירועים של כל ניסיון שליפה. ממנו מחשבים מועדי חזרה וסטריק.';

-- ---------------------------------------------------------------
-- מצב הסטריק (נגזר מהיומן, נשמר לנוחות)
-- ---------------------------------------------------------------
create table campus.streaks (
  user_id           uuid primary key references auth.users (id) on delete cascade,
  current_days      integer not null default 0,
  longest_days      integer not null default 0,
  last_active_date  date,
  freezes_available smallint not null default 0 check (freezes_available between 0 and 2),
  paused_until      date,              -- "מצב שטח": השהיה בלי לשבור סטריק
  updated_at        timestamptz not null default now()
);

-- ---------------------------------------------------------------
-- הרשאות (RLS): כל לומד רואה ועורך רק את שלו; מדריכים ומנהלים רואים הכל
-- ---------------------------------------------------------------
alter table campus.profiles       enable row level security;
alter table campus.topic_progress enable row level security;
alter table campus.review_log     enable row level security;
alter table campus.streaks        enable row level security;

grant select, insert, update, delete on all tables in schema campus to authenticated, service_role;
grant usage, select on all sequences in schema campus to authenticated, service_role;
revoke update, delete on campus.review_log from authenticated;  -- היומן הוא הוספה בלבד

-- profiles
create policy "profiles: read own or staff" on campus.profiles
  for select to authenticated using (id = (select auth.uid()) or (select campus.is_staff()));
create policy "profiles: update own" on campus.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- לומד לא יכול לשדרג לעצמו את התפקיד
create or replace function campus.prevent_role_change()
returns trigger
language plpgsql
security invoker  -- invoker כדי ש-current_user יהיה המשתמש המחובר
set search_path = ''
as $$
begin
  if new.role is distinct from old.role and not campus.is_staff() and current_user = 'authenticated' then
    raise exception 'only staff can change roles';
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create trigger campus_profiles_guard
  before update on campus.profiles
  for each row execute function campus.prevent_role_change();

-- topic_progress
create policy "topic_progress: read own or staff" on campus.topic_progress
  for select to authenticated using (user_id = (select auth.uid()) or (select campus.is_staff()));
create policy "topic_progress: insert own" on campus.topic_progress
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "topic_progress: update own" on campus.topic_progress
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- review_log
create policy "review_log: read own or staff" on campus.review_log
  for select to authenticated using (user_id = (select auth.uid()) or (select campus.is_staff()));
create policy "review_log: insert own" on campus.review_log
  for insert to authenticated with check (user_id = (select auth.uid()));

-- streaks
create policy "streaks: read own or staff" on campus.streaks
  for select to authenticated using (user_id = (select auth.uid()) or (select campus.is_staff()));
create policy "streaks: insert own" on campus.streaks
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "streaks: update own" on campus.streaks
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

revoke execute on function campus.handle_new_user() from public, anon, authenticated;
revoke execute on function campus.prevent_role_change() from public, anon, authenticated;
