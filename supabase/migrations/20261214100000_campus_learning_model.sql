-- קמפוס חלל: רשומת למידה אחת לקמפוס ולמערכת אפולו
--
-- ליבה משותפת לכל הקורסים (לא התאמה לאפולו): קורסים, הרשמה לקורס דיגיטלי, התקדמות לפי נושא,
-- תוצאות מבחנים, יומן תשובות, זיכרון (חזרות מרווחות), מפגשי חזרה ורצף, וזמן לימוד.
--
-- מה לא משתנה: campus.user_state נשאר כמו שהוא, והאתר ממשיך לסנכרן אליו את אותם מפתחות. לוח הבקרה ומערכת
-- המפקדים ממשיכים לקרוא ממנו. שום טבלה, עמודה או פונקציה לא נמחקת ולא משנה שם.
--
-- איך המידע נכנס: טריגר על campus.user_state גוזר את השורות המסודרות מהמפתחות שהדפדפן כבר שולח
-- (campus:<יחידה>:done|read|checks|first|quiz:<נושא>|hist|exam, campus:course:<קורס>:srs|time|last).
-- אותה פונקציה ממלאת גם את מה שכבר קיים (campus_private.learning_rebuild). כישלון בגזירה לא עוצר את הסנכרון.
--
-- מזהים (קבועים, מגיעים מקובצי התוכן):
--   course_id      'apollo'
--   unit_id        מזהה הפרק ('apollo-01'), ייחודי בכל הקמפוס
--   topic_id       '<יחידה>/<נושא>' ('apollo-01/t1')
--   item_id        '<יחידה>/<שאלה>' ('apollo-01/q-t1-z1')
--   atom_id        '<יחידה>/<רעיון>' ('apollo-01/accel-direction')
--   assessment_id  מבחן נושא = מזהה הנושא, מבחן פרק = מזהה היחידה, מבחן חלק = 'apollo-p1'
--
-- החלוקה עם שלב המבחנים (מיגרציות 20261214110000 והלאה): מפתח התשובות, התחלה והגשה של ניסיון בשרת, וסגירת
-- הכתיבה הישירה של הדפדפן ל-topic_progress. הם קוראים ל-campus_private.attempt_recorded() אחרי בדיקה.

-- ===============================================================
-- 1. קטלוג: מה יש ללמוד. נטען מקובצי התוכן (tools/build_catalog.py), לא נערך ביד.
--    שורה שנעלמה מהתוכן לא נמחקת, רק מסומנת retired_at, כדי שהיסטוריה של לומדים לא תישאר בלי הקשר.
-- ===============================================================
create table campus.courses (
  course_id   text primary key check (course_id ~ '^[a-z0-9][a-z0-9_-]{0,39}$'),
  title       text not null check (char_length(title) between 1 and 200),
  subtitle    text check (subtitle is null or char_length(subtitle) <= 200),
  position    integer not null default 0,
  status      text not null default 'active' check (status in ('active', 'hidden')),
  enroll_mode text not null default 'open' check (enroll_mode in ('open', 'request', 'staff')),
  settings    jsonb not null default '{}'::jsonb
              check (jsonb_typeof(settings) = 'object' and pg_column_size(settings) <= 16384),
  retired_at  timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table campus.courses is 'קורס דיגיטלי בקמפוס. enroll_mode: open כל חשבון מאושר מתחיל לבד, request בקשה שמנהל מאשר, staff רק סגל מוסיף. status ו-enroll_mode ו-settings נקבעים על ידי מנהל, כל השאר מקובצי התוכן.';

create table campus.course_units (
  course_id  text not null references campus.courses (course_id),
  unit_id    text not null check (unit_id ~ '^[a-z0-9][a-z0-9_-]{0,59}$'),
  position   integer not null,
  number     integer,
  title      text not null check (char_length(title) between 1 and 300),
  part_id    text,
  part_title text,
  built      boolean not null default true,
  minutes    integer check (minutes is null or minutes >= 0),
  retired_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (course_id, unit_id)
);
-- מזהה יחידה ייחודי בכל הקמפוס: כך מפתח סנכרון campus:<יחידה>:... מוביל לקורס אחד בלבד
create unique index course_units_unit_idx on campus.course_units (unit_id);
comment on table campus.course_units is 'יחידת לימוד (פרק) של קורס. built = יש לה כבר תוכן באתר.';

create table campus.course_topics (
  course_id  text not null,
  topic_id   text not null check (char_length(topic_id) between 3 and 120),
  unit_id    text not null,
  local_id   text not null,
  position   integer not null,
  title      text not null check (char_length(title) between 1 and 300),
  sections   text[] not null default '{}',     -- העוגנים של תתי הנושאים (יחידות הקריאה)
  checks     text[] not null default '{}',     -- שאלות ההבנה שבתוך הטקסט (בלי שאלות תחזית)
  atoms      text[] not null default '{}',     -- הרעיונות של הנושא (atom_id)
  retired_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (course_id, topic_id),
  unique (course_id, unit_id, local_id),
  foreign key (course_id, unit_id) references campus.course_units (course_id, unit_id)
);
comment on table campus.course_topics is 'נושא בתוך יחידה. sections, checks ו-atoms הם מה שצריך כדי לחשב את רמת הנושא (0 עד 5) בדיוק כמו באזור האישי.';

create table campus.course_atoms (
  course_id  text not null,
  atom_id    text not null check (char_length(atom_id) between 3 and 160),
  unit_id    text not null,
  topic_id   text,
  local_id   text not null,
  core       boolean not null default false,
  retired_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (course_id, atom_id),
  foreign key (course_id, unit_id) references campus.course_units (course_id, unit_id)
);
-- המפתח srs של הדפדפן מזהה רעיון בשם הקצר שלו: לשם קצר יש בעלים פעיל אחד בקורס
create unique index course_atoms_local_idx on campus.course_atoms (course_id, local_id) where retired_at is null;
comment on table campus.course_atoms is 'רעיון אחד שחוזרים עליו בתרגול היומי. הבעלים הוא הפרק הראשון שיש בו שאלת חזרה שהרעיון הזה ראשון בה (כמו ב-campus/review.js).';

create table campus.course_assessments (
  course_id     text not null references campus.courses (course_id),
  assessment_id text not null check (char_length(assessment_id) between 1 and 120),
  kind          text not null check (kind in ('topic_quiz', 'unit_exam', 'part_exam')),
  unit_id       text,
  topic_id      text,
  part_id       text,
  unit_ids      text[] not null default '{}',   -- היחידות שהמבחן מכסה
  title         text not null check (char_length(title) between 1 and 300),
  items         integer check (items is null or items > 0),        -- כמה שאלות בניסיון אחד
  pool          integer check (pool is null or pool >= 0),         -- כמה שאלות במאגר
  minutes       integer check (minutes is null or minutes > 0),
  pass_mark     numeric(5, 4) not null check (pass_mark between 0 and 1),
  position      integer not null default 0,
  retired_at    timestamptz,
  updated_at    timestamptz not null default now(),
  primary key (course_id, assessment_id)
);
create unique index course_assessments_id_idx on campus.course_assessments (assessment_id);
comment on table campus.course_assessments is 'מבחן נושא, מבחן פרק או מבחן חלק. אופן הבדיקה (תרגול או מחייב) נקבע ב-courses.settings ושייך לשלב המבחנים.';

-- ===============================================================
-- 2. הרשמה לקורס דיגיטלי (נפרדת מבקשת הצטרפות למחזור פרונטלי, campus.enrollments)
-- ===============================================================
create table campus.course_enrollments (
  user_id              uuid not null references auth.users (id) on delete cascade,
  course_id            text not null references campus.courses (course_id),
  status               text not null default 'active'
                       check (status in ('requested', 'active', 'paused', 'completed', 'left', 'removed')),
  source               text not null default 'self' check (source in ('self', 'cohort', 'staff', 'activity')),
  cohort_enrollment_id uuid references campus.enrollments (id) on delete set null,
  started_at           timestamptz not null default now(),
  last_activity_at     timestamptz,
  completed_at         timestamptz,
  last_unit_id         text,
  last_topic_id        text,
  decided_by           uuid,
  decided_at           timestamptz,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  primary key (user_id, course_id)
);
create index course_enrollments_course_idx on campus.course_enrollments (course_id, status);
comment on table campus.course_enrollments is 'מי לומד איזה קורס דיגיטלי. source: self נרשם לבד, cohort נוצר כשאושר למחזור פרונטלי של אותו קורס, staff מנהל הוסיף, activity נוצר מפעילות שכבר סונכרנה.';

-- ===============================================================
-- 3. התקדמות לפי נושא: הטבלה הקיימת מקבלת עמודות. שום עמודה קיימת לא משתנה.
--    best_score הישנה נשארת באחוזים (0 עד 100). quiz_best החדשה היא חלק מ-1, מדויקת.
-- ===============================================================
alter table campus.topic_progress
  add column level            smallint not null default 0 check (level between 0 and 5),
  add column read_share       numeric(5, 4) check (read_share between 0 and 1),
  add column checks_seen      integer not null default 0 check (checks_seen >= 0),
  add column first_try        numeric(5, 4) check (first_try between 0 and 1),
  add column quiz_best        numeric(5, 4) check (quiz_best between 0 and 1),
  add column quiz_last        numeric(5, 4) check (quiz_last between 0 and 1),
  add column quiz_attempts    integer not null default 0 check (quiz_attempts >= 0),
  add column memory_level     smallint check (memory_level between 0 and 6),
  add column started_at       timestamptz,
  add column last_activity_at timestamptz,
  add column engines          text[] not null default '{}';
comment on column campus.topic_progress.level is '0 לא התחיל · 1 התחיל · 2 קרא · 3 עבר את מבחן הנושא · 4 זוכר (כל הרעיונות בתחנה 2 ומעלה) · 5 שולט (תחנה 4 ומעלה). אותם כללים כמו באזור האישי.';
comment on column campus.topic_progress.engines is 'מאיזה ממשק הגיע המידע: apollo (דפי הפרקים), hub (תבנית הקמפוס), server (בדיקה בשרת).';

-- ===============================================================
-- 4. ניסיונות מבחן ותוצאה מסכמת לכל מבחן
-- ===============================================================
create table campus.assessment_attempts (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references auth.users (id) on delete cascade,
  course_id     text not null,
  assessment_id text not null,
  kind          text not null check (kind in ('topic_quiz', 'unit_exam', 'part_exam')),
  unit_id       text,
  topic_id      text,
  attempt_key   text not null check (char_length(attempt_key) between 1 and 160),
  status        text not null default 'submitted' check (status in ('started', 'submitted', 'expired')),
  graded_by     text not null default 'client' check (graded_by in ('client', 'server')),
  engine        text not null default 'apollo' check (engine in ('apollo', 'hub', 'server')),
  form          text check (form is null or char_length(form) <= 60),
  item_ids      text[],
  started_at    timestamptz,
  expires_at    timestamptz,
  submitted_at  timestamptz,
  day           date,                              -- היום של הלומד שבו נעשה הניסיון
  right_count   integer check (right_count is null or right_count >= 0),
  total         integer check (total is null or total >= 0),
  score         numeric(5, 4) check (score between 0 and 1),
  pass_mark     numeric(5, 4) check (pass_mark between 0 and 1),
  passed        boolean,
  breakdown     jsonb check (breakdown is null or pg_column_size(breakdown) <= 8192),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (user_id, attempt_key),
  foreign key (course_id, assessment_id) references campus.course_assessments (course_id, assessment_id)
);
create index assessment_attempts_user_idx on campus.assessment_attempts (user_id, course_id, assessment_id, id);
-- ניסיון פתוח אחד לכל היותר למבחן שנבדק בשרת
create unique index assessment_attempts_one_open_idx on campus.assessment_attempts (user_id, assessment_id)
  where status = 'started' and graded_by = 'server';
comment on table campus.assessment_attempts is 'ניסיון אחד במבחן. graded_by client = הציון חושב בדפדפן והגיע בסנכרון (attempt_key: <מבחן>#<יום>#<מספר באותו יום>). server = נבדק בשרת.';

create table campus.assessment_results (
  user_id         uuid not null references auth.users (id) on delete cascade,
  course_id       text not null,
  assessment_id   text not null,
  kind            text not null check (kind in ('topic_quiz', 'unit_exam', 'part_exam')),
  unit_id         text,
  topic_id        text,
  best_score      numeric(5, 4) check (best_score between 0 and 1),
  last_score      numeric(5, 4) check (last_score between 0 and 1),
  passed          boolean not null default false,
  attempts        integer not null default 0 check (attempts >= 0),
  first_passed_at timestamptz,
  last_attempt_on date,
  updated_at      timestamptz not null default now(),
  primary key (user_id, course_id, assessment_id),
  foreign key (course_id, assessment_id) references campus.course_assessments (course_id, assessment_id)
);
comment on table campus.assessment_results is 'השורה המסכמת של לומד במבחן אחד: הציון הטוב, האחרון, האם עבר, וכמה ניסיונות. מתעדכנת רק קדימה.';

-- ===============================================================
-- 5. יומן התשובות: עמודות חדשות לטבלה הקיימת (הוספה בלבד)
-- ===============================================================
alter table campus.review_log
  add column attempt_id bigint references campus.assessment_attempts (id) on delete set null,
  add column unit_id    text,
  add column atom_id    text,
  add column outcome    text check (outcome in ('knew', 'hes', 'guess', 'miss')),
  add column first_try  boolean,
  add column answer     jsonb check (answer is null or pg_column_size(answer) <= 2048),
  add column engine     text check (engine in ('apollo', 'hub', 'server'));
create index review_log_attempt_idx on campus.review_log (attempt_id) where attempt_id is not null;

-- דפדפן לא יכול לשייך תשובה לניסיון מבחן, ולא להציג את עצמו כשרת. רק פונקציה של השרת יכולה.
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
    new.attempt_id := null;
    if new.engine = 'server' then
      new.engine := null;
    end if;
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

-- ===============================================================
-- 6. זיכרון, מפגשי חזרה וזמן לימוד
-- ===============================================================
create table campus.memory_items (
  user_id    uuid not null references auth.users (id) on delete cascade,
  course_id  text not null,
  atom_id    text not null,
  unit_id    text not null,
  topic_id   text,
  level      smallint not null default 0 check (level between 0 and 6),
  learned_on date,
  due_on     date,
  last_on    date,
  fails      smallint not null default 0 check (fails >= 0),
  seen       integer not null default 0 check (seen >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id, atom_id),
  foreign key (course_id, atom_id) references campus.course_atoms (course_id, atom_id)
);
create index memory_items_due_idx on campus.memory_items (user_id, course_id, due_on);
comment on table campus.memory_items is 'מצב הזיכרון של לומד ברעיון אחד: התחנה בסולם החזרות (3, 7, 14, 30, 90, 180 יום) ומתי החזרה הבאה. משקף את המצב האחרון שסונכרן.';

create table campus.review_sessions (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  course_id    text not null references campus.courses (course_id),
  kind         text not null check (kind in ('daily', 'extra')),
  day          date not null,
  seq          smallint not null default 0,        -- 0 למפגש היומי, 1 והלאה לתרגול נוסף באותו יום
  completed    boolean not null default true,
  planned      integer check (planned is null or planned >= 0),
  first_ok     integer check (first_ok is null or first_ok >= 0),
  promoted     integer check (promoted is null or promoted >= 0),
  completed_at timestamptz,
  engine       text not null default 'apollo' check (engine in ('apollo', 'hub', 'server')),
  created_at   timestamptz not null default now(),
  unique (user_id, course_id, kind, day, seq)
);
create index review_sessions_user_day_idx on campus.review_sessions (user_id, day) where kind = 'daily' and completed;
comment on table campus.review_sessions is 'מפגש חזרה שהושלם. מפגש יומי (daily) הוא מה שנספר לרצף. תרגול נוסף (extra) לא נספר.';

create table campus.study_days (
  user_id    uuid not null references auth.users (id) on delete cascade,
  course_id  text not null references campus.courses (course_id),
  day        date not null,
  engine     text not null default 'apollo' check (engine in ('apollo', 'hub', 'server')),
  seconds    integer not null default 0 check (seconds between 0 and 86400),
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id, day, engine)
);
comment on table campus.study_days is 'זמן לימוד ליום, לקורס ולממשק (שניות).';

-- תקלות בגזירה (לא עוצרות את הסנכרון). נקראות דרך campus.admin_learning_status().
create table campus_private.learning_errors (
  id      bigint generated always as identity primary key,
  at      timestamptz not null default now(),
  user_id uuid,
  item    text,
  message text
);

-- ===============================================================
-- 7. הרשאות (RLS): כל אחד קורא את שלו, מפקד את החניכים שלו, מנהל הכול. אף דפדפן לא כותב ישירות.
-- ===============================================================
alter table campus.courses             enable row level security;
alter table campus.course_units        enable row level security;
alter table campus.course_topics       enable row level security;
alter table campus.course_atoms        enable row level security;
alter table campus.course_assessments  enable row level security;
alter table campus.course_enrollments  enable row level security;
alter table campus.assessment_attempts enable row level security;
alter table campus.assessment_results  enable row level security;
alter table campus.memory_items        enable row level security;
alter table campus.review_sessions     enable row level security;
alter table campus.study_days          enable row level security;
alter table campus_private.learning_errors enable row level security;

revoke all on campus.courses, campus.course_units, campus.course_topics, campus.course_atoms, campus.course_assessments,
  campus.course_enrollments, campus.assessment_attempts, campus.assessment_results, campus.memory_items,
  campus.review_sessions, campus.study_days from anon, authenticated;
grant select on campus.courses, campus.course_units, campus.course_topics, campus.course_atoms, campus.course_assessments,
  campus.course_enrollments, campus.assessment_attempts, campus.assessment_results, campus.memory_items,
  campus.review_sessions, campus.study_days to authenticated;
revoke all on campus_private.learning_errors from public, anon, authenticated;

create policy "courses: read active" on campus.courses
  for select to authenticated using ((select campus_private.is_active()));
create policy "course_units: read active" on campus.course_units
  for select to authenticated using ((select campus_private.is_active()));
create policy "course_topics: read active" on campus.course_topics
  for select to authenticated using ((select campus_private.is_active()));
create policy "course_atoms: read active" on campus.course_atoms
  for select to authenticated using ((select campus_private.is_active()));
create policy "course_assessments: read active" on campus.course_assessments
  for select to authenticated using ((select campus_private.is_active()));

create policy "course_enrollments: read own or staff" on campus.course_enrollments
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
create policy "assessment_attempts: read own or staff" on campus.assessment_attempts
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
create policy "assessment_results: read own or staff" on campus.assessment_results
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
create policy "memory_items: read own or staff" on campus.memory_items
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
create policy "review_sessions: read own or staff" on campus.review_sessions
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
create policy "study_days: read own or staff" on campus.study_days
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));

create trigger campus_courses_touch before update on campus.courses
  for each row execute function campus_private.touch_updated_at();
create trigger campus_course_enrollments_touch before update on campus.course_enrollments
  for each row execute function campus_private.touch_updated_at();
create trigger campus_assessment_attempts_touch before update on campus.assessment_attempts
  for each row execute function campus_private.touch_updated_at();
create trigger campus_assessment_results_touch before insert or update on campus.assessment_results
  for each row execute function campus_private.touch_updated_at();
create trigger campus_memory_items_touch before insert or update on campus.memory_items
  for each row execute function campus_private.touch_updated_at();
create trigger campus_study_days_touch before insert or update on campus.study_days
  for each row execute function campus_private.touch_updated_at();

-- ===============================================================
-- 8. כלי עזר לקריאת הערכים שהדפדפן שומר (לא סומכים על הצורה שלהם)
-- ===============================================================
create or replace function campus_private.lm_num(p jsonb)
returns numeric
language sql immutable set search_path = ''
as $$
  select case jsonb_typeof(p)
           when 'number' then case when abs((p #>> '{}')::numeric) < 1e12 then (p #>> '{}')::numeric end
           when 'string' then case when (p #>> '{}') ~ '^-?[0-9]{1,12}(\.[0-9]{1,12})?$' then (p #>> '{}')::numeric end
           when 'boolean' then case when p = 'true'::jsonb then 1 else 0 end
         end;
$$;

-- least ו-greatest מתעלמים מ-null. כאן null נשאר null, כדי ש"אין ערך" לא יהפוך לאפס.
create or replace function campus_private.lm_clamp(p numeric, p_lo numeric, p_hi numeric)
returns numeric
language sql immutable strict set search_path = ''
as $$
  select least(greatest(p, p_lo), p_hi);
$$;

-- חלק מ-1. ערך מעל 1 נקרא כאחוזים, כמו ב-campus_private.exam_results().
create or replace function campus_private.lm_share(p jsonb)
returns numeric
language sql immutable set search_path = ''
as $$
  select campus_private.lm_clamp(case when n > 1 then n / 100 else n end, 0, 1)
    from (select campus_private.lm_num(p)) x (n);
$$;

create or replace function campus_private.lm_int(p jsonb, p_max integer)
returns integer
language sql immutable set search_path = ''
as $$
  select campus_private.lm_clamp(floor(campus_private.lm_num(p)), 0, p_max)::integer;
$$;

create or replace function campus_private.lm_truthy(p jsonb)
returns boolean
language sql immutable set search_path = ''
as $$
  select p is not null and p not in ('null'::jsonb, 'false'::jsonb, '0'::jsonb, '""'::jsonb);
$$;

-- מספר היום של האתר (ימים מאז 1.1.1970 לפי השעון של הלומד) לתאריך
create or replace function campus_private.lm_date(p jsonb)
returns date
language sql immutable set search_path = ''
as $$
  select case when n between 0 and 60000 then date '1970-01-01' + floor(n)::integer end
    from (select campus_private.lm_num(p)) x (n);
$$;

create or replace function campus_private.lm_today()
returns date
language sql stable set search_path = ''
as $$
  select (now() at time zone 'Asia/Jerusalem')::date;
$$;

-- יום שכבר קרה: לא מאוחר ממחר (לומד באזור זמן אחר, או "מכונת הזמן" של מצב ההדגמה)
create or replace function campus_private.lm_day(p jsonb)
returns date
language sql stable set search_path = ''
as $$
  select case when d is not null then least(d, campus_private.lm_today() + 1) end
    from (select campus_private.lm_date(p)) x (d);
$$;

-- ===============================================================
-- 9. מיזוג קדימה: רמת נושא, תוצאת מבחן, והרשמה
-- ===============================================================

-- הרמה הסופית של נושא: הבסיס (0 עד 3) לא יורד. 4 ו-5 נגזרות ממצב הזיכרון הנוכחי.
create or replace function campus_private.learning_level(p_user uuid, p_course text, p_topic text, p_base integer,
                                                         out level smallint, out memory_level smallint)
language sql stable security definer set search_path = ''
as $$
  select (case when coalesce(p_base, 0) < 3 then greatest(coalesce(p_base, 0), 0)
               when m.total > 0 and m.open = m.total and m.min_level >= 4 then 5
               when m.total > 0 and m.open = m.total and m.min_level >= 2 then 4
               else 3 end)::smallint,
         (case when m.total > 0 and m.open = m.total then m.min_level end)::smallint
    from (select coalesce(array_length(t.atoms, 1), 0) as total, count(mi.atom_id) as open, min(mi.level) as min_level
            from (select 1) one
            left join campus.course_topics t on t.course_id = p_course and t.topic_id = p_topic
            left join campus.memory_items mi
                   on mi.user_id = p_user and mi.course_id = p_course and mi.atom_id = any (t.atoms)
           group by t.atoms) m;
$$;

create or replace function campus_private.learning_touch(p_user uuid, p_course text, p_at timestamptz,
                                                         p_unit text default null, p_topic text default null)
returns void
language sql security definer set search_path = ''
as $$
  insert into campus.course_enrollments (user_id, course_id, status, source, started_at, last_activity_at, last_unit_id, last_topic_id)
  values (p_user, p_course, 'active', 'activity', coalesce(p_at, now()), coalesce(p_at, now()), p_unit, p_topic)
  on conflict (user_id, course_id) do update
     set last_activity_at = greatest(campus.course_enrollments.last_activity_at, excluded.last_activity_at),
         last_unit_id     = coalesce(excluded.last_unit_id, campus.course_enrollments.last_unit_id),
         last_topic_id    = case when excluded.last_unit_id is not null then excluded.last_topic_id
                                 else campus.course_enrollments.last_topic_id end
   where campus.course_enrollments.last_activity_at is null
      or campus.course_enrollments.last_activity_at < excluded.last_activity_at
      or (excluded.last_unit_id is not null
          and (campus.course_enrollments.last_unit_id, campus.course_enrollments.last_topic_id)
              is distinct from (excluded.last_unit_id, excluded.last_topic_id));
$$;

create or replace function campus_private.learning_topic_merge(
  p_user uuid, p_course text, p_unit text, p_topic text, p_base integer,
  p_read numeric, p_checks integer, p_first numeric,
  p_quiz_best numeric, p_quiz_last numeric, p_quiz_attempts integer,
  p_passed_at timestamptz, p_engine text, p_at timestamptz)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  o        campus.topic_progress%rowtype;
  v_found  boolean;
  v_base   integer;
  v_level  smallint;
  v_mem    smallint;
  v_read   numeric;
  v_checks integer;
  v_first  numeric;
  v_best   numeric;
  v_last   numeric;
  v_tries  integer;
  v_passed timestamptz;
  v_eng    text[];
  v_at     timestamptz := coalesce(p_at, now());
begin
  select * into o from campus.topic_progress tp
   where tp.user_id = p_user and tp.course_id = p_course and tp.topic_id = p_topic for update;
  v_found  := found;
  v_base   := greatest(least(coalesce(o.level, 0), 3), least(greatest(coalesce(p_base, 0), 0), 3));
  v_read   := greatest(o.read_share, campus_private.lm_clamp(p_read, 0, 1));
  v_checks := greatest(coalesce(o.checks_seen, 0), coalesce(p_checks, 0));
  v_first  := coalesce(campus_private.lm_clamp(p_first, 0, 1), o.first_try);
  v_best   := greatest(o.quiz_best, campus_private.lm_clamp(p_quiz_best, 0, 1));
  v_last   := coalesce(campus_private.lm_clamp(p_quiz_last, 0, 1), o.quiz_last);
  v_tries  := greatest(coalesce(o.quiz_attempts, 0), coalesce(p_quiz_attempts, 0));
  v_passed := case when v_base >= 3 then coalesce(o.quiz_passed_at, case when p_passed_at <= now() then p_passed_at end, v_at)
                   else o.quiz_passed_at end;
  v_eng    := case when p_engine is null or p_engine = any (coalesce(o.engines, '{}')) then coalesce(o.engines, '{}')
                   else coalesce(o.engines, '{}') || p_engine end;
  select l.level, l.memory_level into v_level, v_mem
    from campus_private.learning_level(p_user, p_course, p_topic, v_base) l;

  if not v_found then
    if v_base = 0 and coalesce(v_read, 0) = 0 and v_checks = 0 and v_tries = 0 and v_best is null then
      return false;                                    -- נושא שלא נגעו בו לא מקבל שורה
    end if;
    insert into campus.topic_progress (user_id, course_id, chapter_id, topic_id, status, best_score, quiz_passed_at,
      level, read_share, checks_seen, first_try, quiz_best, quiz_last, quiz_attempts, memory_level,
      started_at, last_activity_at, engines)
    values (p_user, p_course, p_unit, p_topic,
      case when v_level >= 5 then 'mastered' when v_level >= 3 then 'quiz_passed' when v_level >= 1 then 'in_progress' else 'not_started' end,
      round(v_best * 100, 2), v_passed,
      v_level, v_read, v_checks, v_first, v_best, v_last, v_tries, v_mem, v_at, v_at, v_eng);
    return true;
  end if;

  if (v_level, v_read, v_checks, v_first, v_best, v_last, v_tries, v_mem, v_passed, v_eng)
     is not distinct from
     (o.level, o.read_share, o.checks_seen, o.first_try, o.quiz_best, o.quiz_last, o.quiz_attempts, o.memory_level, o.quiz_passed_at, o.engines) then
    return false;
  end if;
  update campus.topic_progress tp
     set level = v_level, read_share = v_read, checks_seen = v_checks, first_try = v_first,
         quiz_best = v_best, quiz_last = v_last, quiz_attempts = v_tries, memory_level = v_mem,
         quiz_passed_at = v_passed, engines = v_eng,
         best_score = coalesce(round(v_best * 100, 2), tp.best_score),
         status = case when v_level >= 5 then 'mastered' when v_level >= 3 then 'quiz_passed'
                       when v_level >= 1 then 'in_progress' else tp.status end,
         started_at = coalesce(tp.started_at, v_at),
         last_activity_at = greatest(tp.last_activity_at, v_at)
   where tp.user_id = p_user and tp.course_id = p_course and tp.topic_id = p_topic;
  return true;
end;
$$;

create or replace function campus_private.learning_result_merge(
  p_user uuid, p_course text, p_assessment text,
  p_best numeric, p_last numeric, p_passed boolean, p_attempts integer, p_day date, p_at timestamptz)
returns void
language sql security definer set search_path = ''
as $$
  insert into campus.assessment_results as r (user_id, course_id, assessment_id, kind, unit_id, topic_id,
    best_score, last_score, passed, attempts, first_passed_at, last_attempt_on)
  select p_user, a.course_id, a.assessment_id, a.kind, a.unit_id, a.topic_id,
         campus_private.lm_clamp(p_best, 0, 1), campus_private.lm_clamp(p_last, 0, 1), coalesce(p_passed, false), greatest(coalesce(p_attempts, 0), 0),
         case when coalesce(p_passed, false) then coalesce(p_at, now()) end, p_day
    from campus.course_assessments a
   where a.course_id = p_course and a.assessment_id = p_assessment
     and (p_best is not null or p_last is not null or coalesce(p_passed, false) or coalesce(p_attempts, 0) > 0)
  on conflict (user_id, course_id, assessment_id) do update
     set best_score      = greatest(r.best_score, excluded.best_score),
         last_score      = coalesce(excluded.last_score, r.last_score),
         passed          = r.passed or excluded.passed,
         attempts        = greatest(r.attempts, excluded.attempts),
         first_passed_at = coalesce(r.first_passed_at, excluded.first_passed_at),
         last_attempt_on = greatest(r.last_attempt_on, excluded.last_attempt_on)
   where (greatest(r.best_score, excluded.best_score), coalesce(excluded.last_score, r.last_score), r.passed or excluded.passed,
          greatest(r.attempts, excluded.attempts), greatest(r.last_attempt_on, excluded.last_attempt_on))
         is distinct from (r.best_score, r.last_score, r.passed, r.attempts, r.last_attempt_on);
$$;

-- ניסיון שהוגש (גם כזה שנבדק בשרת) נכנס לרשומה: התוצאה המסכמת, רמת הנושא, והפעילות בקורס. אפשר לקרוא פעמיים.
create or replace function campus_private.attempt_recorded(p_attempt_id bigint)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  a       campus.assessment_attempts%rowtype;
  v_n     integer;
  v_at    timestamptz;
  v_local text;
begin
  select * into a from campus.assessment_attempts x where x.id = p_attempt_id;
  if not found or a.status <> 'submitted' or a.score is null then
    return;
  end if;
  v_at := coalesce(a.submitted_at, now());
  select count(*) into v_n from campus.assessment_attempts x
   where x.user_id = a.user_id and x.course_id = a.course_id and x.assessment_id = a.assessment_id and x.status = 'submitted';
  perform campus_private.learning_result_merge(a.user_id, a.course_id, a.assessment_id, a.score, a.score,
            coalesce(a.passed, false), v_n, coalesce(a.day, (v_at at time zone 'Asia/Jerusalem')::date), v_at);
  if a.kind = 'topic_quiz' and a.topic_id is not null then
    perform campus_private.learning_topic_merge(a.user_id, a.course_id, a.unit_id, a.topic_id,
              case when coalesce(a.passed, false) then 3 else 1 end, null, null, null,
              a.score, a.score, v_n, case when coalesce(a.passed, false) then v_at end, a.engine, v_at);
  end if;
  v_local := case when a.topic_id is not null then split_part(a.topic_id, '/', 2) end;
  perform campus_private.learning_touch(a.user_id, a.course_id, v_at, a.unit_id, v_local);
end;
$$;

-- ===============================================================
-- 10. גזירה ממפתחות הסנכרון של דפי הפרקים (/apollo/)
-- ===============================================================

-- היסטוריית ניסיונות של מבחן אחד ([{d, s, t|c}], הישן ראשון, עד 12 אחרונים) לשורות ניסיון.
-- המפתח הוא <מבחן>#<יום>#<המספר באותו יום>, כך שסנכרון חוזר לא מכפיל.
create or replace function campus_private.learning_attempts_sync(
  p_user uuid, p_course text, p_assessment text, p_entries jsonb, p_engine text default 'apollo')
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  a       campus.course_assessments%rowtype;
  v_today date := campus_private.lm_today();
  v_n     integer := 0;
  v_rows  integer;
  e       record;
  v_parts jsonb;
  v_break jsonb;
  v_right integer;
  v_total integer;
begin
  if p_entries is null or jsonb_typeof(p_entries) <> 'array' then
    return 0;
  end if;
  select * into a from campus.course_assessments ca where ca.course_id = p_course and ca.assessment_id = p_assessment;
  if not found then
    return 0;
  end if;
  for e in
    select x.entry, x.d, x.s, row_number() over (partition by x.d order by x.ord) as k
      from (select t.entry, t.ord, campus_private.lm_date(t.entry -> 'd') as d, campus_private.lm_share(t.entry -> 's') as s
              from jsonb_array_elements(p_entries) with ordinality t (entry, ord)
             where jsonb_typeof(t.entry) = 'object') x
     where x.d is not null and x.s is not null
     order by x.ord
  loop
    -- פירוט לפי נושא (מבחן פרק: t) או לפי פרק (מבחן חלק: c), כל ערך [נכונות, שאלות]
    v_parts := case when jsonb_typeof(e.entry -> 't') = 'object' then e.entry -> 't'
                    when jsonb_typeof(e.entry -> 'c') = 'object' then e.entry -> 'c' end;
    v_break := null; v_right := null; v_total := null;
    if v_parts is not null then
      select jsonb_object_agg(case when a.kind = 'unit_exam' then a.unit_id || '/' || p.key else p.key end,
                              jsonb_build_array(campus_private.lm_num(p.value -> 0), campus_private.lm_num(p.value -> 1))),
             sum(campus_private.lm_num(p.value -> 0))::integer, sum(campus_private.lm_num(p.value -> 1))::integer
        into v_break, v_right, v_total
        from jsonb_each(v_parts) p
       where jsonb_typeof(p.value) = 'array' and char_length(p.key) <= 80
         and campus_private.lm_num(p.value -> 0) between 0 and 500 and campus_private.lm_num(p.value -> 1) between 0 and 500;
    end if;
    if v_total is null or v_total = 0 then
      v_total := a.items;
      v_right := round(e.s * a.items)::integer;
    end if;
    insert into campus.assessment_attempts (user_id, course_id, assessment_id, kind, unit_id, topic_id, attempt_key,
      status, graded_by, engine, submitted_at, day, right_count, total, score, pass_mark, passed, breakdown)
    values (p_user, a.course_id, a.assessment_id, a.kind, a.unit_id, a.topic_id,
      a.assessment_id || '#' || (e.d - date '1970-01-01') || '#' || e.k,
      'submitted', 'client', p_engine, case when e.d = v_today then now() end, least(e.d, v_today + 1),
      v_right, v_total, e.s, a.pass_mark, e.s >= a.pass_mark, v_break)
    -- אותו ניסיון שוב: לא מכפילים. רק משלימים פירוט שהגיע מאוחר יותר (הציון הגיע לפני ההיסטוריה).
    on conflict (user_id, attempt_key) do update
       set breakdown = excluded.breakdown, right_count = excluded.right_count, total = excluded.total
     where campus.assessment_attempts.graded_by = 'client' and campus.assessment_attempts.breakdown is null
       and excluded.breakdown is not null and campus.assessment_attempts.score = excluded.score;
    get diagnostics v_rows = row_count;
    v_n := v_n + v_rows;
  end loop;
  return v_n;
end;
$$;

-- מבחן פרק או מבחן חלק: המפתח exam ({score, best, passed, day}) וההיסטוריה שלו
create or replace function campus_private.learning_exam_sync(
  p_user uuid, p_course text, p_assessment text, p_exam jsonb, p_entries jsonb, p_at timestamptz)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_entries jsonb := case when jsonb_typeof(p_entries) = 'array' then p_entries else '[]'::jsonb end;
  v_exam    jsonb := case when jsonb_typeof(p_exam) = 'object' then p_exam end;
  v_n       integer;
  v_last    jsonb;
begin
  if v_exam is null and jsonb_array_length(v_entries) = 0 then
    return;
  end if;
  -- חשבון ישן שיש לו ציון בלי היסטוריה: הניסיון האחרון נרשם מתוך המפתח exam
  if jsonb_array_length(v_entries) = 0 and campus_private.lm_date(v_exam -> 'day') is not null
     and campus_private.lm_share(v_exam -> 'score') is not null then
    v_entries := jsonb_build_array(jsonb_build_object('d', v_exam -> 'day', 's', v_exam -> 'score'));
  end if;
  perform campus_private.learning_attempts_sync(p_user, p_course, p_assessment, v_entries);
  v_n := jsonb_array_length(v_entries);
  v_last := case when v_n > 0 then v_entries -> (v_n - 1) end;
  perform campus_private.learning_result_merge(p_user, p_course, p_assessment,
            greatest(campus_private.lm_share(v_exam -> 'best'), campus_private.lm_share(v_exam -> 'score'),
                     (select max(campus_private.lm_share(x -> 's')) from jsonb_array_elements(v_entries) x)),
            coalesce(campus_private.lm_share(v_exam -> 'score'), campus_private.lm_share(v_last -> 's')),
            v_exam -> 'passed' = 'true'::jsonb
              or exists (select 1 from campus.assessment_attempts t
                          where t.user_id = p_user and t.course_id = p_course and t.assessment_id = p_assessment and t.passed),
            greatest(v_n, case when coalesce(campus_private.lm_share(v_exam -> 'best'), campus_private.lm_share(v_exam -> 'score')) is not null
                               then 1 else 0 end),
            coalesce(campus_private.lm_day(v_exam -> 'day'), campus_private.lm_day(v_last -> 'd')),
            p_at);
end;
$$;

-- יחידה אחת של לומד אחד: קוראים את כל המפתחות שלה ומעדכנים כל נושא, את מבחני הנושא ואת מבחן הפרק
create or replace function campus_private.learning_refresh_unit(p_user uuid, p_course text, p_unit text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_pref   text := 'campus:' || p_unit || ':';
  v_all    jsonb;
  v_at     timestamptz;
  v_done   jsonb;
  v_read   jsonb;
  v_checks jsonb;
  v_first  jsonb;
  v_hist   jsonb;
  v_today  date := campus_private.lm_today();
  t        record;
  v_nsec   integer;
  v_readn  integer;
  v_readf  numeric;
  v_nchk   integer;
  v_answ   integer;
  v_firstf numeric;
  v_best   numeric;
  v_qh     jsonb;
  v_qn     integer;
  v_last   numeric;
  v_pass   numeric;
  v_passed boolean;
  v_base   integer;
  v_pday   date;
  v_any    boolean := false;
begin
  select jsonb_object_agg(substr(s.key, char_length(v_pref) + 1), s.value), max(s.updated_at)
    into v_all, v_at
    from campus.user_state s
   where s.user_id = p_user and starts_with(s.key, v_pref);
  if v_all is null then
    return;
  end if;
  v_done   := case when jsonb_typeof(v_all -> 'done')   = 'object' then v_all -> 'done'   else '{}'::jsonb end;
  v_read   := case when jsonb_typeof(v_all -> 'read')   = 'object' then v_all -> 'read'   else '{}'::jsonb end;
  v_checks := case when jsonb_typeof(v_all -> 'checks') = 'object' then v_all -> 'checks' else '{}'::jsonb end;
  v_first  := case when jsonb_typeof(v_all -> 'first')  = 'object' then v_all -> 'first'  else '{}'::jsonb end;
  v_hist   := case when jsonb_typeof(v_all -> 'hist')   = 'object' then v_all -> 'hist'   else '{}'::jsonb end;

  for t in
    select ct.topic_id, ct.local_id, ct.sections, ct.checks, qa.assessment_id as quiz_id, qa.pass_mark
      from campus.course_topics ct
      left join campus.course_assessments qa
             on qa.course_id = ct.course_id and qa.assessment_id = ct.topic_id and qa.kind = 'topic_quiz'
     where ct.course_id = p_course and ct.unit_id = p_unit and ct.retired_at is null
     order by ct.position
  loop
    v_nsec := coalesce(array_length(t.sections, 1), 0);
    select count(*) filter (where f >= 1), avg(f) into v_readn, v_readf
      from (select coalesce(campus_private.lm_share(v_read -> a), 0) as f from unnest(t.sections) a) x;
    v_readf := coalesce(v_readf, 0);
    v_nchk := coalesce(array_length(t.checks, 1), 0);
    select count(*) filter (where campus_private.lm_truthy(v_checks -> c)),
           avg(campus_private.lm_share(v_first -> c)) filter (where v_first ? c)
      into v_answ, v_firstf
      from unnest(t.checks) c;
    v_best := campus_private.lm_share(v_all -> ('quiz:' || t.local_id));
    v_qh := case when jsonb_typeof(v_hist -> ('quiz:' || t.local_id)) = 'array' then v_hist -> ('quiz:' || t.local_id) else '[]'::jsonb end;
    v_qn := greatest(jsonb_array_length(v_qh), case when v_best is not null then 1 else 0 end);
    v_last := case when jsonb_array_length(v_qh) > 0 then campus_private.lm_share(v_qh -> (jsonb_array_length(v_qh) - 1) -> 's') end;
    v_pass := coalesce(t.pass_mark, 0.8);
    v_passed := campus_private.lm_truthy(v_done -> t.local_id);
    v_base := case when v_passed then 3
                   when (v_nsec > 0 and v_readn::numeric / v_nsec >= 0.8) or (v_nchk > 0 and v_answ = v_nchk) then 2
                   when v_readf > 0 or v_answ > 0 or v_qn > 0 then 1
                   else 0 end;
    -- היום שבו עבר את מבחן הנושא בפעם הראשונה, אם ההיסטוריה עוד זוכרת אותו
    v_pday := null;
    if v_passed then
      select min(campus_private.lm_date(x -> 'd')) into v_pday
        from jsonb_array_elements(v_qh) x where campus_private.lm_share(x -> 's') >= v_pass;
    end if;
    if campus_private.learning_topic_merge(p_user, p_course, p_unit, t.topic_id, v_base,
         nullif(v_readf, 0), v_answ, v_firstf, v_best, v_last, v_qn,
         case when v_pday is null or v_pday >= v_today then null
              else (v_pday::timestamp + interval '12 hours') at time zone 'Asia/Jerusalem' end,
         'apollo', v_at) then
      v_any := true;
    end if;
    if t.quiz_id is not null then
      perform campus_private.learning_attempts_sync(p_user, p_course, t.quiz_id, v_qh);
      perform campus_private.learning_result_merge(p_user, p_course, t.quiz_id, v_best, v_last, v_passed, v_qn,
                (select max(campus_private.lm_day(x -> 'd')) from jsonb_array_elements(v_qh) x), v_at);
    end if;
  end loop;

  perform campus_private.learning_exam_sync(p_user, p_course, p_unit, v_all -> 'exam', v_hist -> 'exam', v_at);
  perform campus_private.learning_touch(p_user, p_course, v_at);
end;
$$;

-- מצב הזיכרון והמפגשים של קורס (campus:course:<קורס>:srs)
create or replace function campus_private.learning_refresh_memory(p_user uuid, p_course text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_srs   jsonb;
  v_at    timestamptz;
  v_today date := campus_private.lm_today();
  v_atoms jsonb;
  v_days  jsonb;
  v_log   jsonb;
  t       record;
begin
  select s.value, s.updated_at into v_srs, v_at
    from campus.user_state s where s.user_id = p_user and s.key = 'campus:course:' || p_course || ':srs';
  if v_srs is null or jsonb_typeof(v_srs) <> 'object' then
    return;
  end if;
  v_atoms := case when jsonb_typeof(v_srs -> 'atoms') = 'object' then v_srs -> 'atoms' else '{}'::jsonb end;
  v_days  := case when jsonb_typeof(v_srs -> 'days')  = 'object' then v_srs -> 'days'  else '{}'::jsonb end;
  v_log   := case when jsonb_typeof(v_srs -> 'log')   = 'array'  then v_srs -> 'log'   else '[]'::jsonb end;

  insert into campus.memory_items as m (user_id, course_id, atom_id, unit_id, topic_id, level, learned_on, due_on, last_on, fails, seen)
  select p_user, ca.course_id, ca.atom_id, ca.unit_id, ca.topic_id,
         least(greatest(floor(coalesce(campus_private.lm_num(a.value -> 'lvl'), 0)), 0), 6)::smallint,
         campus_private.lm_day(a.value -> 'learned'),
         campus_private.lm_date(a.value -> 'due'),
         campus_private.lm_day(a.value -> 'last'),
         least(greatest(floor(coalesce(campus_private.lm_num(a.value -> 'fails'), 0)), 0), 1000)::smallint,
         least(greatest(floor(coalesce(campus_private.lm_num(a.value -> 'seen'), 0)), 0), 1000000)::integer
    from jsonb_each(v_atoms) a
    join campus.course_atoms ca on ca.course_id = p_course and ca.local_id = a.key and ca.retired_at is null
   where jsonb_typeof(a.value) = 'object'
  on conflict (user_id, course_id, atom_id) do update
     set level = excluded.level, learned_on = excluded.learned_on, due_on = excluded.due_on,
         last_on = excluded.last_on, fails = excluded.fails, seen = excluded.seen
   where (m.level, m.learned_on, m.due_on, m.last_on, m.fails, m.seen)
         is distinct from (excluded.level, excluded.learned_on, excluded.due_on, excluded.last_on, excluded.fails, excluded.seen);

  -- מפגש יומי שהושלם: כל יום שמסומן ב-days. הפרטים (כמה שאלות, כמה נכון בפעם הראשונה) מהיומן, אם הוא עוד שם.
  insert into campus.review_sessions as rs (user_id, course_id, kind, day, seq, completed, planned, first_ok, promoted, completed_at, engine)
  select p_user, p_course, 'daily', d.day, 0, true, l.n, l.ok, l.up, case when d.day = v_today then now() end, 'apollo'
    from (select distinct campus_private.lm_date(to_jsonb(k.key)) as day
            from jsonb_each(v_days) k where campus_private.lm_truthy(k.value)) d
    left join lateral (
      select campus_private.lm_int(x.e -> 'n', 1000) as n, campus_private.lm_int(x.e -> 'ok', 1000) as ok,
             campus_private.lm_int(x.e -> 'up', 1000) as up
        from jsonb_array_elements(v_log) with ordinality x (e, ord)
       where jsonb_typeof(x.e) = 'object' and campus_private.lm_date(x.e -> 'd') = d.day and not campus_private.lm_truthy(x.e -> 'x')
       order by x.ord limit 1) l on true
   where d.day is not null and d.day <= v_today + 1
  on conflict (user_id, course_id, kind, day, seq) do update
     set planned = coalesce(rs.planned, excluded.planned), first_ok = coalesce(rs.first_ok, excluded.first_ok),
         promoted = coalesce(rs.promoted, excluded.promoted)
   where rs.planned is null and excluded.planned is not null;

  -- תרגול נוסף (x: 1): לפי הסדר באותו יום. היומן שומר 60 אחרונים והחדש ראשון, לכן הממוספר הוא מהישן לחדש.
  insert into campus.review_sessions (user_id, course_id, kind, day, seq, completed, planned, first_ok, promoted, engine)
  select p_user, p_course, 'extra', y.day, y.seq, true, y.n, y.ok, 0, 'apollo'
    from (select campus_private.lm_date(x.e -> 'd') as day,
                 row_number() over (partition by campus_private.lm_date(x.e -> 'd') order by x.ord desc)::smallint as seq,
                 campus_private.lm_int(x.e -> 'n', 1000) as n, campus_private.lm_int(x.e -> 'ok', 1000) as ok
            from jsonb_array_elements(v_log) with ordinality x (e, ord)
           where jsonb_typeof(x.e) = 'object' and campus_private.lm_truthy(x.e -> 'x')) y
   where y.day is not null and y.day <= v_today + 1 and y.seq <= 50
  on conflict (user_id, course_id, kind, day, seq) do nothing;

  -- רמות 4 ו-5 תלויות בזיכרון: מחשבים מחדש לכל נושא שכבר עבר את המבחן
  for t in
    select tp.topic_id, tp.chapter_id from campus.topic_progress tp
      join campus.course_topics ct on ct.course_id = tp.course_id and ct.topic_id = tp.topic_id
     where tp.user_id = p_user and tp.course_id = p_course and tp.level >= 3
  loop
    perform campus_private.learning_topic_merge(p_user, p_course, t.chapter_id, t.topic_id, 3,
              null, null, null, null, null, null, null, null, v_at);
  end loop;
  perform campus_private.learning_touch(p_user, p_course, v_at);
end;
$$;

-- זמן לימוד ליום (campus:course:<קורס>:time, {days: {יום: שניות}})
create or replace function campus_private.learning_refresh_time(p_user uuid, p_course text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_time  jsonb;
  v_at    timestamptz;
  v_today date := campus_private.lm_today();
begin
  select s.value, s.updated_at into v_time, v_at
    from campus.user_state s where s.user_id = p_user and s.key = 'campus:course:' || p_course || ':time';
  if v_time is null or jsonb_typeof(v_time -> 'days') <> 'object' then
    return;
  end if;
  insert into campus.study_days as sd (user_id, course_id, day, engine, seconds)
  select p_user, p_course, x.day, 'apollo', max(x.sec)
    from (select campus_private.lm_date(to_jsonb(k.key)) as day,
                 least(greatest(floor(coalesce(campus_private.lm_num(k.value), 0)), 0), 86400)::integer as sec
            from jsonb_each(v_time -> 'days') k) x
   where x.day is not null and x.day <= v_today + 1 and x.sec > 0
   group by x.day
  on conflict (user_id, course_id, day, engine) do update
     set seconds = greatest(sd.seconds, excluded.seconds)
   where excluded.seconds > sd.seconds;
  if exists (select 1 from campus.study_days d where d.user_id = p_user and d.course_id = p_course) then
    perform campus_private.learning_touch(p_user, p_course, v_at);
  end if;
end;
$$;

-- באיזו יחידה הלומד עצר (campus:course:<קורס>:last, {chapter, t}; t הוא שעה ולא נושא)
create or replace function campus_private.learning_refresh_last(p_user uuid, p_course text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_last jsonb;
  v_at   timestamptz;
  v_unit text;
begin
  select s.value, s.updated_at into v_last, v_at
    from campus.user_state s where s.user_id = p_user and s.key = 'campus:course:' || p_course || ':last';
  if v_last is null or jsonb_typeof(v_last) <> 'object' then
    return;
  end if;
  select u.unit_id into v_unit from campus.course_units u
   where u.course_id = p_course and u.unit_id = v_last ->> 'chapter';
  if v_unit is null then
    return;
  end if;
  perform campus_private.learning_touch(p_user, p_course, v_at, v_unit, null);
end;
$$;

-- מבחן חלק (campus:<מבחן>:exam|hist)
create or replace function campus_private.learning_refresh_assessment(p_user uuid, p_course text, p_assessment text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_pref text := 'campus:' || p_assessment || ':';
  v_exam jsonb;
  v_hist jsonb;
  v_at   timestamptz;
begin
  select max(s.value::text) filter (where s.key = v_pref || 'exam')::jsonb,
         max(s.value::text) filter (where s.key = v_pref || 'hist')::jsonb, max(s.updated_at)
    into v_exam, v_hist, v_at
    from campus.user_state s
   where s.user_id = p_user and s.key in (v_pref || 'exam', v_pref || 'hist');
  if v_exam is null and v_hist is null then
    return;
  end if;
  perform campus_private.learning_exam_sync(p_user, p_course, p_assessment, v_exam,
            case when jsonb_typeof(v_hist) = 'object' then v_hist -> 'exam' end, v_at);
  perform campus_private.learning_touch(p_user, p_course, v_at);
end;
$$;

-- משימת גזירה אחת, בתוך בלוק משלה: תקלה נרשמת ולא עוצרת את מי שקרא
create or replace function campus_private.learning_run(p_user uuid, p_what text, p_course text, p_ref text)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  v_msg text;
begin
  case p_what
    when 'unit'   then perform campus_private.learning_refresh_unit(p_user, p_course, p_ref);
    when 'asm'    then perform campus_private.learning_refresh_assessment(p_user, p_course, p_ref);
    when 'srs'    then perform campus_private.learning_refresh_memory(p_user, p_course);
    when 'time'   then perform campus_private.learning_refresh_time(p_user, p_course);
    when 'last'   then perform campus_private.learning_refresh_last(p_user, p_course);
    else null;
  end case;
  return true;
exception when others then
  get stacked diagnostics v_msg = message_text;
  insert into campus_private.learning_errors (user_id, item, message)
  values (p_user, p_what || ':' || p_course || ':' || coalesce(p_ref, ''), left(sqlstate || ' ' || v_msg, 500));
  delete from campus_private.learning_errors e
   where e.id <= (select max(x.id) - 500 from campus_private.learning_errors x);
  return false;
end;
$$;

-- אילו משימות גזירה נובעות ממפתח סנכרון
create or replace function campus_private.learning_work(p_key text, out what text, out course_id text, out ref text)
returns setof record
language sql stable security definer set search_path = ''
as $$
  select 'unit', u.course_id, u.unit_id
    from campus.course_units u
   where p_key like 'campus:%' and split_part(p_key, ':', 2) <> 'course' and u.unit_id = split_part(p_key, ':', 2)
     and split_part(p_key, ':', 3) in ('done', 'read', 'checks', 'first', 'quiz', 'hist', 'exam')
  union all
  select 'asm', a.course_id, a.assessment_id
    from campus.course_assessments a
   where p_key like 'campus:%' and a.kind = 'part_exam' and a.assessment_id = split_part(p_key, ':', 2)
     and split_part(p_key, ':', 3) in ('hist', 'exam')
  union all
  select split_part(p_key, ':', 4), c.course_id, null
    from campus.courses c
   where p_key like 'campus:course:%' and c.course_id = split_part(p_key, ':', 3)
     and split_part(p_key, ':', 4) in ('srs', 'time', 'last') and split_part(p_key, ':', 5) = '';
$$;

-- הטריגר על campus.user_state: פעם אחת לכל פקודה, משימה אחת לכל (לומד, יחידה) גם כשהגיעו כמה מפתחות יחד.
-- אפשר לכבות בלי מיגרציה: שורה ב-campus.settings עם המפתח learning_derive והערך false.
create or replace function campus_private.learning_on_state()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  r record;
begin
  if campus_private.setting('learning_derive', 'true'::jsonb) = 'false'::jsonb then
    return null;
  end if;
  for r in
    select distinct n.user_id, w.what, w.course_id, w.ref
      from changed n
      cross join lateral campus_private.learning_work(n.key) w
     order by 1, 2 desc, 3, 4                      -- unit לפני srs: הרמה הסופית מחושבת בשניהם
  loop
    perform campus_private.learning_run(r.user_id, r.what, r.course_id, r.ref);
  end loop;
  return null;
end;
$$;

create trigger campus_user_state_learning_ins
  after insert on campus.user_state
  referencing new table as changed
  for each statement execute function campus_private.learning_on_state();
create trigger campus_user_state_learning_upd
  after update on campus.user_state
  referencing new table as changed
  for each statement execute function campus_private.learning_on_state();

-- מילוי מחדש מכל מה שכבר סונכרן (לקורס אחד או לכולם). בטוח להריץ שוב: הכול מתמזג קדימה.
create or replace function campus_private.learning_rebuild(p_course text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  r       record;
  v_ok    integer := 0;
  v_bad   integer := 0;
  v_users integer;
begin
  -- מי שכבר אושר למחזור פרונטלי של הקורס רשום גם לגרסה הדיגיטלית שלו
  insert into campus.course_enrollments (user_id, course_id, status, source, cohort_enrollment_id, started_at)
  select distinct on (e.user_id, c.course_id) e.user_id, c.course_id, 'active', 'cohort', e.id, coalesce(e.decided_at, e.created_at)
    from campus.enrollments e
    join campus.cohorts c on c.id = e.cohort_id
    join campus.courses k on k.course_id = c.course_id
   where e.status = 'approved' and (p_course is null or c.course_id = p_course)
   order by e.user_id, c.course_id, e.decided_at nulls last
  on conflict (user_id, course_id) do nothing;

  for r in
    select distinct s.user_id, w.what, w.course_id, w.ref
      from campus.user_state s
      cross join lateral campus_private.learning_work(s.key) w
     where s.key like 'campus:%' and (p_course is null or w.course_id = p_course)
     order by 1, 2 desc, 3, 4
  loop
    if campus_private.learning_run(r.user_id, r.what, r.course_id, r.ref) then
      v_ok := v_ok + 1;
    else
      v_bad := v_bad + 1;
    end if;
  end loop;
  select count(distinct user_id) into v_users from campus.course_enrollments e where p_course is null or e.course_id = p_course;
  return jsonb_build_object('tasks', v_ok, 'failed', v_bad, 'learners', v_users);
end;
$$;

-- ===============================================================
-- 11. טעינת הקטלוג מקובצי התוכן (מיגרציית נתונים שנוצרת ב-tools/build_catalog.py)
-- ===============================================================
create or replace function campus_private.catalog_apply(p jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_course text := p -> 'course' ->> 'id';
  v_now    timestamptz := now();
  v_units  integer;
  v_topics integer;
  v_atoms  integer;
  v_asm    integer;
  v_list   jsonb;
begin
  if v_course is null or jsonb_typeof(p -> 'units') <> 'array' then
    raise exception 'catalog_apply: course.id and units are required' using errcode = '22023';
  end if;

  insert into campus.courses as c (course_id, title, subtitle, position)
  values (v_course, p -> 'course' ->> 'title', p -> 'course' ->> 'subtitle', coalesce((p -> 'course' ->> 'position')::integer, 0))
  on conflict (course_id) do update
     set title = excluded.title, subtitle = excluded.subtitle, position = excluded.position, retired_at = null
   where (c.title, c.subtitle, c.position, c.retired_at) is distinct from (excluded.title, excluded.subtitle, excluded.position, null);

  -- יחידות
  insert into campus.course_units as u (course_id, unit_id, position, number, title, part_id, part_title, built, minutes)
  select v_course, x.e ->> 'id', x.ord::integer, (x.e ->> 'n')::integer, x.e ->> 'title', x.e ->> 'part', x.e ->> 'part_title',
         coalesce((x.e ->> 'built')::boolean, true), (x.e ->> 'minutes')::integer
    from jsonb_array_elements(p -> 'units') with ordinality x (e, ord)
  on conflict (course_id, unit_id) do update
     set position = excluded.position, number = excluded.number, title = excluded.title, part_id = excluded.part_id,
         part_title = excluded.part_title, built = excluded.built, minutes = excluded.minutes, retired_at = null, updated_at = v_now
   where (u.position, u.number, u.title, u.part_id, u.part_title, u.built, u.minutes, u.retired_at)
         is distinct from (excluded.position, excluded.number, excluded.title, excluded.part_id, excluded.part_title, excluded.built, excluded.minutes, null);
  update campus.course_units u set retired_at = v_now, updated_at = v_now
   where u.course_id = v_course and u.retired_at is null
     and not exists (select 1 from jsonb_array_elements(p -> 'units') x where x ->> 'id' = u.unit_id);

  -- רעיונות (לפני הנושאים, שמפנים אליהם). בכל יחידה: [שם קצר, נושא, ליבה 0/1] לרעיונות שהיא הבעלים שלהם.
  -- קודם מסמנים את מי שנעלם (או עבר לבעלים אחר), כדי שהשם הקצר יתפנה.
  update campus.course_atoms a set retired_at = v_now, updated_at = v_now
   where a.course_id = v_course and a.retired_at is null
     and not exists (select 1 from jsonb_array_elements(p -> 'units') u (e)
                      cross join lateral jsonb_array_elements(coalesce(u.e -> 'atoms', '[]'::jsonb)) x (e)
                      where (u.e ->> 'id') || '/' || (x.e ->> 0) = a.atom_id);
  insert into campus.course_atoms as a (course_id, atom_id, unit_id, topic_id, local_id, core)
  select v_course, (u.e ->> 'id') || '/' || (x.e ->> 0), u.e ->> 'id',
         case when x.e ->> 1 is not null then (u.e ->> 'id') || '/' || (x.e ->> 1) end, x.e ->> 0, coalesce(x.e ->> 2, '0') = '1'
    from jsonb_array_elements(p -> 'units') u (e)
    cross join lateral jsonb_array_elements(coalesce(u.e -> 'atoms', '[]'::jsonb)) x (e)
  on conflict (course_id, atom_id) do update
     set unit_id = excluded.unit_id, topic_id = excluded.topic_id, local_id = excluded.local_id, core = excluded.core,
         retired_at = null, updated_at = v_now
   where (a.unit_id, a.topic_id, a.local_id, a.core, a.retired_at)
         is distinct from (excluded.unit_id, excluded.topic_id, excluded.local_id, excluded.core, null);

  -- נושאים
  insert into campus.course_topics as t (course_id, topic_id, unit_id, local_id, position, title, sections, checks, atoms)
  select v_course, (u.e ->> 'id') || '/' || (x.e ->> 'id'), u.e ->> 'id', x.e ->> 'id', x.ord::integer, x.e ->> 'title',
         coalesce((select array_agg(v order by o) from jsonb_array_elements_text(x.e -> 'sections') with ordinality s (v, o)), '{}'),
         coalesce((select array_agg(v order by o) from jsonb_array_elements_text(x.e -> 'checks') with ordinality s (v, o)), '{}'),
         -- הרעיונות של הנושא בשם הקצר שלהם: כל אחד מקבל את המזהה של הבעלים שלו (רעיון בלי בעלים לא נפתח אף פעם)
         coalesce((select array_agg(coalesce(ca.atom_id, (u.e ->> 'id') || '/' || s.v) order by s.o)
                     from jsonb_array_elements_text(x.e -> 'atoms') with ordinality s (v, o)
                     left join campus.course_atoms ca on ca.course_id = v_course and ca.local_id = s.v and ca.retired_at is null), '{}')
    from jsonb_array_elements(p -> 'units') u (e)
    cross join lateral jsonb_array_elements(coalesce(u.e -> 'topics', '[]'::jsonb)) with ordinality x (e, ord)
  on conflict (course_id, topic_id) do update
     set unit_id = excluded.unit_id, local_id = excluded.local_id, position = excluded.position, title = excluded.title,
         sections = excluded.sections, checks = excluded.checks, atoms = excluded.atoms, retired_at = null, updated_at = v_now
   where (t.unit_id, t.local_id, t.position, t.title, t.sections, t.checks, t.atoms, t.retired_at)
         is distinct from (excluded.unit_id, excluded.local_id, excluded.position, excluded.title, excluded.sections, excluded.checks, excluded.atoms, null);
  update campus.course_topics t set retired_at = v_now, updated_at = v_now
   where t.course_id = v_course and t.retired_at is null
     and not exists (select 1 from jsonb_array_elements(p -> 'units') u (e)
                      cross join lateral jsonb_array_elements(coalesce(u.e -> 'topics', '[]'::jsonb)) x (e)
                      where (u.e ->> 'id') || '/' || (x.e ->> 'id') = t.topic_id);

  -- מבחנים: מבחן נושא, מבחן פרק, מבחן חלק
  select coalesce(jsonb_agg(to_jsonb(s)), '[]'::jsonb) into v_list
    from (
      select (u.e ->> 'id') || '/' || (x.e ->> 'id') as assessment_id, 'topic_quiz' as kind, u.e ->> 'id' as unit_id,
             (u.e ->> 'id') || '/' || (x.e ->> 'id') as topic_id, u.e ->> 'part' as part_id, array[u.e ->> 'id'] as unit_ids,
             coalesce(x.e -> 'quiz' ->> 'title', x.e ->> 'title') as title, (x.e -> 'quiz' ->> 'items')::integer as items,
             null::integer as pool, null::integer as minutes, (x.e -> 'quiz' ->> 'pass')::numeric as pass_mark,
             (u.ord * 100 + x.ord)::integer as position
        from jsonb_array_elements(p -> 'units') with ordinality u (e, ord)
        cross join lateral jsonb_array_elements(coalesce(u.e -> 'topics', '[]'::jsonb)) with ordinality x (e, ord)
       where jsonb_typeof(x.e -> 'quiz') = 'object'
      union all
      select u.e ->> 'id', 'unit_exam', u.e ->> 'id', null, u.e ->> 'part', array[u.e ->> 'id'],
             coalesce(u.e -> 'exam' ->> 'title', u.e ->> 'title'), (u.e -> 'exam' ->> 'items')::integer, (u.e -> 'exam' ->> 'pool')::integer,
             (u.e -> 'exam' ->> 'minutes')::integer, (u.e -> 'exam' ->> 'pass')::numeric, (u.ord * 100 + 99)::integer
        from jsonb_array_elements(p -> 'units') with ordinality u (e, ord)
       where jsonb_typeof(u.e -> 'exam') = 'object'
      union all
      select x.e ->> 'id', 'part_exam', null, null, x.e ->> 'part',
             coalesce((select array_agg(v order by o) from jsonb_array_elements_text(x.e -> 'units') with ordinality q (v, o)), '{}'),
             x.e ->> 'title', (x.e ->> 'items')::integer, (x.e ->> 'pool')::integer, (x.e ->> 'minutes')::integer,
             (x.e ->> 'pass')::numeric, (100000 + x.ord)::integer
        from jsonb_array_elements(coalesce(p -> 'part_exams', '[]'::jsonb)) with ordinality x (e, ord)) s;

  insert into campus.course_assessments as a (course_id, assessment_id, kind, unit_id, topic_id, part_id, unit_ids, title, items, pool, minutes, pass_mark, position)
  select v_course, s.assessment_id, s.kind, s.unit_id, s.topic_id, s.part_id, s.unit_ids, s.title, s.items, s.pool, s.minutes, s.pass_mark, s.position
    from jsonb_to_recordset(v_list) as s (assessment_id text, kind text, unit_id text, topic_id text, part_id text, unit_ids text[],
                                          title text, items integer, pool integer, minutes integer, pass_mark numeric, position integer)
  on conflict (course_id, assessment_id) do update
     set kind = excluded.kind, unit_id = excluded.unit_id, topic_id = excluded.topic_id, part_id = excluded.part_id,
         unit_ids = excluded.unit_ids, title = excluded.title, items = excluded.items, pool = excluded.pool,
         minutes = excluded.minutes, pass_mark = excluded.pass_mark, position = excluded.position, retired_at = null, updated_at = v_now
   where (a.kind, a.unit_id, a.topic_id, a.part_id, a.unit_ids, a.title, a.items, a.pool, a.minutes, a.pass_mark, a.position, a.retired_at)
         is distinct from (excluded.kind, excluded.unit_id, excluded.topic_id, excluded.part_id, excluded.unit_ids, excluded.title,
                           excluded.items, excluded.pool, excluded.minutes, excluded.pass_mark, excluded.position, null);
  update campus.course_assessments a set retired_at = v_now, updated_at = v_now
   where a.course_id = v_course and a.retired_at is null
     and not exists (select 1 from jsonb_array_elements(v_list) s where s ->> 'assessment_id' = a.assessment_id);

  select count(*) into v_units  from campus.course_units u where u.course_id = v_course and u.retired_at is null;
  select count(*) into v_topics from campus.course_topics t where t.course_id = v_course and t.retired_at is null;
  select count(*) into v_atoms  from campus.course_atoms a where a.course_id = v_course and a.retired_at is null;
  select count(*) into v_asm    from campus.course_assessments a where a.course_id = v_course and a.retired_at is null;
  return jsonb_build_object('course', v_course, 'units', v_units, 'topics', v_topics, 'atoms', v_atoms, 'assessments', v_asm,
                            'rebuild', campus_private.learning_rebuild(v_course));
end;
$$;

-- ===============================================================
-- 12. אישור למחזור פרונטלי רושם גם לקורס הדיגיטלי של אותו קורס
-- ===============================================================
create or replace function campus_private.enrollment_to_course()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if new.status = 'approved' and (tg_op = 'INSERT' or old.status is distinct from new.status) then
    insert into campus.course_enrollments (user_id, course_id, status, source, cohort_enrollment_id)
    select new.user_id, k.course_id, 'active', 'cohort', new.id
      from campus.cohorts c join campus.courses k on k.course_id = c.course_id
     where c.id = new.cohort_id
    on conflict (user_id, course_id) do update
       set status = 'active', cohort_enrollment_id = excluded.cohort_enrollment_id
     where campus.course_enrollments.status in ('requested', 'left', 'paused');
  end if;
  return new;
end;
$$;

create trigger campus_enrollments_to_course
  after insert or update of status on campus.enrollments
  for each row execute function campus_private.enrollment_to_course();

-- הקורס "הכשרת חלל" מוסתר בינתיים ולא נמחק (החלטה מ-14.12.2026). הקטלוג שנטען במיגרציה הבאה משלים את השם ואת
-- היחידות ולא נוגע במצב. להחזיר: campus.admin_set_course('space2', '{"status":"active"}').
insert into campus.courses (course_id, title, status) values ('space2', 'הכשרת חלל', 'hidden')
on conflict (course_id) do nothing;

-- ===============================================================
-- 13. פונקציות לכל משתמש מחובר
-- ===============================================================

-- להתחיל קורס דיגיטלי (או לחזור אליו)
create or replace function campus.enroll_course(p_course text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  c     campus.courses%rowtype;
  e     campus.course_enrollments%rowtype;
  v_new text;
begin
  if v_uid is null or not campus_private.is_active() then
    raise exception 'account is not active' using errcode = '42501';
  end if;
  select * into c from campus.courses k where k.course_id = p_course and k.retired_at is null and k.status = 'active';
  if not found then
    raise exception 'course not found' using errcode = 'P0002';
  end if;
  select * into e from campus.course_enrollments x where x.user_id = v_uid and x.course_id = p_course;
  if found then
    if e.status = 'removed' then
      raise exception 'not allowed' using errcode = '42501';
    elsif e.status in ('left', 'paused') then
      if c.enroll_mode = 'staff' then
        raise exception 'enrollment is by staff only' using errcode = '42501';
      end if;
      v_new := case c.enroll_mode when 'open' then 'active' else 'requested' end;
      update campus.course_enrollments x set status = v_new where x.user_id = v_uid and x.course_id = p_course;
    else
      v_new := e.status;
    end if;
  else
    if c.enroll_mode = 'staff' then
      raise exception 'enrollment is by staff only' using errcode = '42501';
    end if;
    v_new := case c.enroll_mode when 'open' then 'active' else 'requested' end;
    insert into campus.course_enrollments (user_id, course_id, status, source) values (v_uid, p_course, v_new, 'self');
  end if;
  return jsonb_build_object('course_id', p_course, 'status', v_new);
end;
$$;

-- לעזוב קורס דיגיטלי. ההתקדמות נשמרת.
create or replace function campus.leave_course(p_course text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or not campus_private.is_active() then
    raise exception 'account is not active' using errcode = '42501';
  end if;
  update campus.course_enrollments x set status = 'left'
   where x.user_id = v_uid and x.course_id = p_course and x.status in ('requested', 'active', 'paused');
  if not found then
    raise exception 'not enrolled' using errcode = 'P0002';
  end if;
  return jsonb_build_object('course_id', p_course, 'status', 'left');
end;
$$;

-- רצף: יום נספר אחרי מפגש יומי שהושלם (בכל קורס: רצף אחד לאדם). שישי ושבת וימי השהיה לא שוברים.
-- הקפאות כמו באתר: מתחילים עם אחת, עוד אחת על כל 7 ימים שנספרו, לכל היותר 2. יום חול שהוחמץ משתמש באחת.
create or replace function campus.streak(p_user uuid default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_caller  uuid := (select auth.uid());
  v_user    uuid := coalesce(p_user, (select auth.uid()));
  v_today   date := (now() at time zone 'Asia/Jerusalem')::date;
  v_days    date[];
  v_first   date;
  v_d       date;
  v_run     integer := 0;
  v_best    integer := 0;
  v_earned  integer := 0;
  v_freezes integer := 1;
  v_frozen  date[] := '{}';
  v_paused  boolean;
  v_today_count integer;
begin
  if v_user is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if v_caller is not null then
    if not campus_private.is_active() then
      raise exception 'account is not active' using errcode = '42501';
    end if;
    if v_user <> v_caller and not campus_private.can_view_user(v_user) then
      raise exception 'not allowed' using errcode = '42501';
    end if;
  end if;

  select coalesce(array_agg(d order by d), '{}'), min(d) into v_days, v_first
    from (select distinct s.day as d from campus.review_sessions s
           where s.user_id = v_user and s.kind = 'daily' and s.completed and s.day <= v_today) x;

  select count(*) into v_today_count from campus.review_log r
   where r.user_id = v_user and (r.reviewed_at at time zone 'Asia/Jerusalem')::date = v_today;

  if v_first is not null then
    v_d := v_first;
    while v_d < v_today loop
      if v_d = any (v_days) then
        v_run := v_run + 1;
        v_earned := v_earned + 1;
        if v_earned % 7 = 0 then
          v_freezes := least(2, v_freezes + 1);
        end if;
      elsif extract(dow from v_d) not in (5, 6) then
        select exists (select 1 from campus.streak_pauses p
                        where p.user_id = v_user and v_d between p.from_date and p.until_date) into v_paused;
        if not v_paused then
          if v_freezes > 0 then
            v_freezes := v_freezes - 1;
            v_frozen := v_frozen || v_d;
          else
            v_run := 0;
          end if;
        end if;
      end if;
      v_best := greatest(v_best, v_run);
      v_d := v_d + 1;
    end loop;
    if v_today = any (v_days) then
      v_run := v_run + 1;
    end if;
    v_best := greatest(v_best, v_run);
  end if;

  return jsonb_build_object(
    'current', v_run,
    'best', v_best,
    'total_days', coalesce(array_length(v_days, 1), 0),
    'today_done', v_today = any (v_days),
    'today_count', v_today_count,
    'today', v_today,
    'freezes', v_freezes,
    'days', (
      select jsonb_agg(jsonb_build_object('day', g.d::date, 'state',
               case when g.d::date = any (v_days) then 'done'
                    when v_first is null or g.d::date < v_first then 'before'
                    when g.d::date = v_today then 'open'
                    when g.d::date = any (v_frozen) then 'frozen'
                    when extract(dow from g.d) in (5, 6) then 'rest'
                    when exists (select 1 from campus.streak_pauses p
                                  where p.user_id = v_user and g.d::date between p.from_date and p.until_date) then 'paused'
                    else 'missed' end) order by g.d)
        from generate_series(v_today - 34, v_today, interval '1 day') g (d)));
end;
$$;

-- הקורסים של המחובר: כל קורס פעיל, מצב ההרשמה אליו, ותקציר ההתקדמות
create or replace function campus.my_courses()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or not campus_private.is_active() then
    raise exception 'account is not active' using errcode = '42501';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'course_id', c.course_id, 'title', c.title, 'subtitle', c.subtitle, 'enroll_mode', c.enroll_mode,
             'enrollment', case when e.user_id is not null then jsonb_build_object(
                 'status', e.status, 'source', e.source, 'started_at', e.started_at, 'last_activity_at', e.last_activity_at,
                 'completed_at', e.completed_at, 'last_unit_id', e.last_unit_id, 'last_topic_id', e.last_topic_id) end,
             'units', (select count(*) from campus.course_units u where u.course_id = c.course_id and u.retired_at is null),
             'units_built', (select count(*) from campus.course_units u where u.course_id = c.course_id and u.retired_at is null and u.built),
             'topics', (select count(*) from campus.course_topics t where t.course_id = c.course_id and t.retired_at is null),
             'topics_started', coalesce(p.started, 0), 'topics_read', coalesce(p.read_n, 0),
             'topics_passed', coalesce(p.passed, 0), 'topics_remembered', coalesce(p.remembered, 0),
             'exams_passed', (select count(*) from campus.assessment_results r
                               where r.user_id = v_uid and r.course_id = c.course_id and r.kind = 'unit_exam' and r.passed),
             'seconds', (select coalesce(sum(d.seconds), 0) from campus.study_days d where d.user_id = v_uid and d.course_id = c.course_id)
           ) order by c.position, c.course_id)
      from campus.courses c
      left join campus.course_enrollments e on e.course_id = c.course_id and e.user_id = v_uid
      left join lateral (
        select count(*) filter (where tp.level >= 1) as started, count(*) filter (where tp.level >= 2) as read_n,
               count(*) filter (where tp.level >= 3) as passed, count(*) filter (where tp.level >= 4) as remembered
          from campus.topic_progress tp
          join campus.course_topics ct on ct.course_id = tp.course_id and ct.topic_id = tp.topic_id and ct.retired_at is null
         where tp.user_id = v_uid and tp.course_id = c.course_id) p on true
     where c.retired_at is null and (c.status = 'active' or e.user_id is not null)), '[]'::jsonb);
end;
$$;

-- כל רשומת הלמידה של לומד בקורס אחד. בלי p_user: של המחובר. עם p_user: רק למי שרשאי לראות אותו.
create or replace function campus.my_learning(p_course text, p_user uuid default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_caller uuid := (select auth.uid());
  v_user   uuid := coalesce(p_user, (select auth.uid()));
  v_today  date := (now() at time zone 'Asia/Jerusalem')::date;
  c        campus.courses%rowtype;
begin
  if v_caller is null or not campus_private.is_active() then
    raise exception 'account is not active' using errcode = '42501';
  end if;
  if v_user <> v_caller and not campus_private.can_view_user(v_user) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  select * into c from campus.courses k where k.course_id = p_course;
  if not found then
    raise exception 'course not found' using errcode = 'P0002';
  end if;

  return jsonb_build_object(
    'course', jsonb_build_object('course_id', c.course_id, 'title', c.title, 'subtitle', c.subtitle, 'enroll_mode', c.enroll_mode),
    'user_id', v_user,
    'today', v_today,
    'enrollment', (
      select jsonb_build_object('status', e.status, 'source', e.source, 'started_at', e.started_at,
               'last_activity_at', e.last_activity_at, 'completed_at', e.completed_at,
               'last_unit_id', e.last_unit_id, 'last_topic_id', e.last_topic_id)
        from campus.course_enrollments e where e.user_id = v_user and e.course_id = p_course),
    'units', coalesce((
      select jsonb_agg(jsonb_build_object(
               'unit_id', u.unit_id, 'number', u.number, 'title', u.title, 'part_id', u.part_id, 'built', u.built,
               'topics', coalesce((
                 select jsonb_agg(jsonb_build_object(
                          'topic_id', t.topic_id, 'local_id', t.local_id, 'title', t.title,
                          'level', coalesce(tp.level, 0), 'read_share', tp.read_share, 'checks_seen', coalesce(tp.checks_seen, 0),
                          'checks', coalesce(array_length(t.checks, 1), 0), 'first_try', tp.first_try,
                          'quiz_best', tp.quiz_best, 'quiz_last', tp.quiz_last, 'quiz_attempts', coalesce(tp.quiz_attempts, 0),
                          'passed_at', tp.quiz_passed_at, 'memory_level', tp.memory_level,
                          'atoms', coalesce(array_length(t.atoms, 1), 0), 'last_activity_at', tp.last_activity_at) order by t.position)
                   from campus.course_topics t
                   left join campus.topic_progress tp on tp.user_id = v_user and tp.course_id = t.course_id and tp.topic_id = t.topic_id
                  where t.course_id = u.course_id and t.unit_id = u.unit_id and t.retired_at is null), '[]'::jsonb),
               'exam', (
                 select jsonb_build_object('assessment_id', a.assessment_id, 'pass_mark', a.pass_mark, 'best', r.best_score,
                          'last', r.last_score, 'passed', coalesce(r.passed, false), 'attempts', coalesce(r.attempts, 0),
                          'last_attempt_on', r.last_attempt_on)
                   from campus.course_assessments a
                   left join campus.assessment_results r on r.user_id = v_user and r.course_id = a.course_id and r.assessment_id = a.assessment_id
                  where a.course_id = u.course_id and a.assessment_id = u.unit_id and a.kind = 'unit_exam' and a.retired_at is null)
             ) order by u.position)
        from campus.course_units u where u.course_id = p_course and u.retired_at is null), '[]'::jsonb),
    'part_exams', coalesce((
      select jsonb_agg(jsonb_build_object('assessment_id', a.assessment_id, 'part_id', a.part_id, 'title', a.title,
               'unit_ids', to_jsonb(a.unit_ids), 'pass_mark', a.pass_mark, 'best', r.best_score, 'last', r.last_score,
               'passed', coalesce(r.passed, false), 'attempts', coalesce(r.attempts, 0), 'last_attempt_on', r.last_attempt_on) order by a.position)
        from campus.course_assessments a
        left join campus.assessment_results r on r.user_id = v_user and r.course_id = a.course_id and r.assessment_id = a.assessment_id
       where a.course_id = p_course and a.kind = 'part_exam' and a.retired_at is null), '[]'::jsonb),
    'memory', (
      select jsonb_build_object('items', count(*), 'due', count(*) filter (where m.due_on <= v_today),
               'levels', coalesce((select jsonb_object_agg(x.level, x.n)
                                     from (select m2.level, count(*) as n from campus.memory_items m2
                                            where m2.user_id = v_user and m2.course_id = p_course group by 1) x), '{}'::jsonb))
        from campus.memory_items m where m.user_id = v_user and m.course_id = p_course),
    'sessions', coalesce((
      select jsonb_agg(to_jsonb(s) order by s.day desc, s.kind, s.seq desc)
        from (select rs.day, rs.kind, rs.seq, rs.planned, rs.first_ok, rs.promoted
                from campus.review_sessions rs where rs.user_id = v_user and rs.course_id = p_course
               order by rs.day desc, rs.kind, rs.seq desc limit 30) s), '[]'::jsonb),
    'time', jsonb_build_object(
      'seconds', (select coalesce(sum(d.seconds), 0) from campus.study_days d where d.user_id = v_user and d.course_id = p_course),
      'seconds_7d', (select coalesce(sum(d.seconds), 0) from campus.study_days d
                      where d.user_id = v_user and d.course_id = p_course and d.day > v_today - 7),
      'days', coalesce((select jsonb_object_agg(x.day, x.seconds)
                          from (select d.day, sum(d.seconds) as seconds from campus.study_days d
                                 where d.user_id = v_user and d.course_id = p_course and d.day > v_today - 35 group by d.day) x), '{}'::jsonb)),
    'streak', campus.streak(v_user));
end;
$$;

-- ===============================================================
-- 14. פונקציות למנהל
-- ===============================================================

-- מצב ההרשמה והגדרות של קורס: status (active | hidden), enroll_mode (open | request | staff), settings (אובייקט שמתמזג)
create or replace function campus.admin_set_course(p_course text, p_patch jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  c campus.courses%rowtype;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_patch is null or jsonb_typeof(p_patch) <> 'object'
     or exists (select 1 from jsonb_object_keys(p_patch) k where k not in ('status', 'enroll_mode', 'settings')) then
    raise exception 'allowed keys: status, enroll_mode, settings' using errcode = '22023';
  end if;
  if p_patch ? 'status' and coalesce(p_patch ->> 'status', '') not in ('active', 'hidden') then
    raise exception 'status is active or hidden' using errcode = '22023';
  end if;
  if p_patch ? 'enroll_mode' and coalesce(p_patch ->> 'enroll_mode', '') not in ('open', 'request', 'staff') then
    raise exception 'enroll_mode is open, request or staff' using errcode = '22023';
  end if;
  if p_patch ? 'settings' and jsonb_typeof(p_patch -> 'settings') <> 'object' then
    raise exception 'settings is an object' using errcode = '22023';
  end if;
  update campus.courses k
     set status = coalesce(p_patch ->> 'status', k.status),
         enroll_mode = coalesce(p_patch ->> 'enroll_mode', k.enroll_mode),
         settings = case when p_patch ? 'settings' then jsonb_strip_nulls(k.settings || (p_patch -> 'settings')) else k.settings end
   where k.course_id = p_course
  returning * into c;
  if not found then
    raise exception 'course not found' using errcode = 'P0002';
  end if;
  perform campus_private.audit('course_changed', null, jsonb_build_object('course_id', p_course, 'patch', p_patch));
  return jsonb_build_object('course_id', c.course_id, 'status', c.status, 'enroll_mode', c.enroll_mode, 'settings', c.settings);
end;
$$;

-- להוסיף לומד לקורס דיגיטלי, לאשר בקשה, להשהות או להסיר
create or replace function campus.admin_set_course_enrollment(p_user uuid, p_course text, p_status text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('active', 'paused', 'completed', 'removed') then
    raise exception 'status is active, paused, completed or removed' using errcode = '22023';
  end if;
  if not exists (select 1 from campus.profiles p where p.id = p_user) then
    raise exception 'user not found' using errcode = 'P0002';
  end if;
  if not exists (select 1 from campus.courses k where k.course_id = p_course) then
    raise exception 'course not found' using errcode = 'P0002';
  end if;
  insert into campus.course_enrollments as e (user_id, course_id, status, source, decided_by, decided_at, completed_at)
  values (p_user, p_course, p_status, 'staff', (select auth.uid()), now(), case when p_status = 'completed' then now() end)
  on conflict (user_id, course_id) do update
     set status = excluded.status, decided_by = excluded.decided_by, decided_at = excluded.decided_at,
         completed_at = case when excluded.status = 'completed' then coalesce(e.completed_at, now()) else e.completed_at end;
  perform campus_private.audit('course_enrollment_set', p_user, jsonb_build_object('course_id', p_course, 'status', p_status));
  return jsonb_build_object('user_id', p_user, 'course_id', p_course, 'status', p_status);
end;
$$;

-- תמונת מצב של הרשומה המאוחדת: כמה שורות בכל טבלה, תקלות גזירה אחרונות, ומפתחות סנכרון שאין להם יחידה בקטלוג
create or replace function campus.admin_learning_status()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'derive_on', campus_private.setting('learning_derive', 'true'::jsonb) <> 'false'::jsonb,
    'catalog', (select coalesce(jsonb_agg(jsonb_build_object('course_id', c.course_id, 'status', c.status, 'enroll_mode', c.enroll_mode,
                  'units', (select count(*) from campus.course_units u where u.course_id = c.course_id and u.retired_at is null),
                  'topics', (select count(*) from campus.course_topics t where t.course_id = c.course_id and t.retired_at is null),
                  'atoms', (select count(*) from campus.course_atoms a where a.course_id = c.course_id and a.retired_at is null),
                  'assessments', (select count(*) from campus.course_assessments a where a.course_id = c.course_id and a.retired_at is null),
                  'learners', (select count(*) from campus.course_enrollments e where e.course_id = c.course_id and e.status = 'active'))
                  order by c.position, c.course_id), '[]'::jsonb) from campus.courses c),
    'rows', jsonb_build_object(
      'course_enrollments', (select count(*) from campus.course_enrollments),
      'topic_progress', (select count(*) from campus.topic_progress),
      'assessment_attempts', (select count(*) from campus.assessment_attempts),
      'assessment_results', (select count(*) from campus.assessment_results),
      'memory_items', (select count(*) from campus.memory_items),
      'review_sessions', (select count(*) from campus.review_sessions),
      'study_days', (select count(*) from campus.study_days),
      'review_log', (select count(*) from campus.review_log)),
    'unknown_unit_keys', (
      select count(*) from campus.user_state s
       where s.key ~ '^campus:[^:]+:(done|read|checks|first|quiz|hist|exam)(:|$)' and split_part(s.key, ':', 2) <> 'course'
         and not exists (select 1 from campus_private.learning_work(s.key))),
    'errors_7d', (select count(*) from campus_private.learning_errors e where e.at > now() - interval '7 days'),
    'last_errors', (select coalesce(jsonb_agg(to_jsonb(x) order by x.at desc), '[]'::jsonb)
                      from (select e.at, e.item, e.message from campus_private.learning_errors e order by e.id desc limit 5) x));
end;
$$;

-- ===============================================================
-- 15. הרשאות הפעלה: פונקציות העזר לשרת בלבד. הפונקציות ב-campus למשתמש מחובר, וכל אחת בודקת מי הקורא.
-- ===============================================================
do $$
declare
  f record;
begin
  for f in
    select p.oid::regprocedure as sig, n.nspname
      from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace
     where (n.nspname = 'campus_private'
            and (p.proname like 'learning\_%' or p.proname like 'lm\_%' or p.proname in ('attempt_recorded', 'catalog_apply', 'enrollment_to_course')))
        or (n.nspname = 'campus'
            and p.proname in ('enroll_course', 'leave_course', 'my_courses', 'my_learning', 'admin_set_course',
                              'admin_set_course_enrollment', 'admin_learning_status', 'streak'))
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.sig);
    if f.nspname = 'campus' then
      execute format('grant execute on function %s to authenticated, service_role', f.sig);
    end if;
  end loop;
end $$;
