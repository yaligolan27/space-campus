-- קמפוס חלל: בדיקת מבחנים בשרת (שלב ב של החלטה 3, "מבחני תרגול עכשיו, בדיקה בשרת בהמשך")
--
-- ליבה משותפת לכל הקורסים (לא התאמה לאפולו). בנוי על רשומת הלמידה (20261214100000): כל ניסיון שנבדק כאן נכתב
-- ל-campus.assessment_attempts עם graded_by = 'server', כל תשובה ל-campus.review_log עם attempt_id, ואחרי ההגשה
-- campus_private.attempt_recorded() מעדכנת את התוצאה המסכמת, את רמת הנושא ואת ההרשמה, בדיוק כמו לניסיון מהדפדפן.
--
-- מה זה נותן: התוצאה מחושבת בשרת מהתשובות שנשלחו, לפי מפתח שלא מגיע לדפדפן, ולכן חניך לא יכול לכתוב לעצמו תוצאה.
-- מה זה לא נותן: הבחנה בפיקוח. מבחן בבית נשאר מבחן בלי משגיח. והריפו ציבורי (החלטה 1), כך ששאלות ותשובות
-- שנמצאות בקובצי הפרקים קריאות ב-GitHub. מבחן מחייב צריך שאלות שלא נמצאות בריפו, וחלון בכיתה.
--
-- מתג לכל קורס: campus.courses.settings.grading. 'client' (ברירת המחדל, מה שיש היום: תרגול, נבדק בדפדפן),
-- 'server', או אובייקט לפי סוג מבחן: {"topic_quiz": "client", "unit_exam": "server", "part_exam": "server"}.
-- כשסוג מבחן בקורס עובר ל-'server', השרת מפסיק לקבל ממפתחות הסנכרון של הדפדפן (campus:<פרק>:exam, quiz:<נושא>, hist)
-- תוצאה, ציון טוב ביותר או מעבר של אותו סוג. הם ממשיכים להסתנכרן כמו היום, ומסכי הסגל שקוראים אותם לא נשברים.
--
-- מפתח התשובות (campus_keys.items) לא נמצא במיגרציה: tools/build_items.py בונה אותו מקובצי הפרקים,
-- ו-scripts/db-deploy.sh טוען אותו אחרי המיגרציות דרך campus_private.items_apply().
-- הוא בסכמה משלו (campus_keys) ולא ב-campus_private, בכוונה: הוא נגזר כולו מהריפו ונטען מחדש בכל פריסה,
-- ולכן לא נכנס לעותק הגיבוי היומי (campus_private.backup_tables() מעתיק את campus, campus_private ו-campus_meta),
-- שנועד לנתונים שאין להם מקור אחר. כל עותק שלו היה תופס כ-1.5MB מתקרת ה-100MB של הגיבויים.

-- ===============================================================
-- 1. מפתח התשובות. פרטי לגמרי: אף דפדפן לא קורא אותו, רק הפונקציות שבודקות.
-- ===============================================================
create schema if not exists campus_keys;
revoke all on schema campus_keys from public, anon, authenticated;
comment on schema campus_keys is 'מפתח התשובות של הבדיקה בשרת. נגזר מהריפו, נטען בכל פריסה, לא נכנס לגיבוי.';

create table campus_keys.items (
  item_id       text not null check (char_length(item_id) between 3 and 160),   -- '<יחידה>/<שאלה>'
  rev           text not null check (char_length(rev) between 4 and 64),         -- גיבוב של המפתח, משתנה כשהשאלה משתנה
  course_id     text not null references campus.courses (course_id),
  unit_id       text not null,
  topic_id      text not null,
  pool          text not null check (pool in ('quiz', 'exam')),
  assessment_id text not null,                  -- quiz: מבחן התרגול של הנושא. exam: מבחן הפרק (מבחן חלק דוגם מכמה פרקים)
  qtype         text not null check (qtype in ('mcq', 'numeric')),
  forms         jsonb not null check (jsonb_typeof(forms) = 'array' and jsonb_array_length(forms) between 1 and 20),
  retired_at    timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  primary key (item_id, rev)
);
-- גרסה פעילה אחת לכל שאלה. גרסאות ישנות נשארות, כי ניסיון שכבר התחיל נבדק לפי הגרסה שהוגשה לו.
create unique index items_current_idx on campus_keys.items (item_id) where retired_at is null;
create index items_pick_idx on campus_keys.items (course_id, pool, assessment_id) where retired_at is null;
create index items_unit_idx on campus_keys.items (unit_id) where retired_at is null and pool = 'exam';
comment on table campus_keys.items is 'מפתח התשובות של מבחני התרגול ומבחני הפרקים. forms: הגרסאות של השאלה (0 = השאלה, 1.. = הווריאנטים). mcq: {n, correct[], why[], exp}. numeric: {answer, tol, unit, exp}.';

-- מה הוגש בכל ניסיון שנבדק בשרת: השאלות, הגרסה של כל אחת, והתשובות (טיוטה במבחן, תשובה ראשונה במבחן תרגול)
create table campus_private.attempt_serve (
  attempt_id bigint primary key references campus.assessment_attempts (id) on delete cascade,
  items      jsonb not null check (jsonb_typeof(items) = 'array'),             -- [{"id", "q", "unit", "topic", "v", "rev"}]
  answers    jsonb not null default '{}'::jsonb check (jsonb_typeof(answers) = 'object' and pg_column_size(answers) <= 65536),
  graded     jsonb not null default '{}'::jsonb check (jsonb_typeof(graded) = 'object'),   -- מבחן תרגול: {item: נכון/לא}
  saved_at   timestamptz
);
comment on table campus_private.attempt_serve is 'פרטי ההגשה של ניסיון שנבדק בשרת. רק פונקציות הבדיקה כותבות וקוראות.';

alter table campus_keys.items enable row level security;
alter table campus_private.attempt_serve enable row level security;
revoke all on campus_keys.items, campus_private.attempt_serve from public, anon, authenticated;

-- ===============================================================
-- 2. טעינת המפתח (מ-scripts/db-deploy.sh). אפשר להריץ שוב ושוב: מה שלא השתנה לא נוגעים בו.
-- שלוש הגנות מפני מטען שבור, כי מפתח חסר פירושו שחניכים מקבלים "לא נכון" על תשובה נכונה:
--   מטען ריק לקורס נדחה. שאלה פגומה אחת או מזהה כפול פוסלים את כל המטען, כדי שלא ייטען חצי מפתח.
--   מטען שמוציא משימוש יותר מחצי מהשאלות הפעילות של קורס נדחה, אלא אם p_force (קורס שהתכווץ באמת).
-- בטעינה בחלקים ("partial": true, למשל דרך ערוץ שמגביל את גודל הפקודה) מוציאים משימוש רק גרסה קודמת
-- של שאלה שנמצאת בחלק הזה, ולא שאלות שפשוט לא נמצאות בו.
-- ===============================================================
create or replace function campus_private.items_apply(p jsonb, p_force boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  c         jsonb;
  v_course  text;
  v_partial boolean := coalesce(p ->> 'partial', 'false') = 'true';
  v_added   integer := 0;
  v_moved   integer := 0;
  v_gone    integer := 0;
  v_n       integer;
  v_live    integer;
  v_seen    integer := 0;
  v_bad     text;
begin
  if p is null or jsonb_typeof(p -> 'courses') is distinct from 'array' then
    raise exception 'items_apply: payload needs a "courses" array';
  end if;
  for c in select x from jsonb_array_elements(p -> 'courses') x loop
    v_course := c ->> 'course';
    if not exists (select 1 from campus.courses where course_id = v_course) then
      raise notice 'items_apply: course % is not in the catalog, skipped', v_course;
      continue;
    end if;
    if jsonb_typeof(c -> 'items') is distinct from 'array' or jsonb_array_length(c -> 'items') = 0 then
      raise exception 'items_apply: no items for course %, nothing loaded', v_course;
    end if;
    perform pg_advisory_xact_lock(hashtext('campus_keys.items:' || v_course));

    create temp table if not exists items_in (
      item_id text, rev text, unit_id text, topic_id text, pool text, assessment_id text, qtype text, forms jsonb
    ) on commit drop;
    truncate items_in;
    insert into items_in
    select i ->> 'id', i ->> 'rev', i ->> 'unit', i ->> 'topic', i ->> 'pool', i ->> 'assessment', i ->> 'type', i -> 'forms'
      from jsonb_array_elements(c -> 'items') i;
    v_seen := v_seen + (select count(*) from items_in);

    -- שאלה פגומה: חסר שדה, סוג לא מוכר, או גרסה שאי אפשר לבדוק מולה
    select coalesce(n.item_id, '(no id)') into v_bad from items_in n
     where n.item_id is null or n.rev is null or n.unit_id is null or n.topic_id is null or n.assessment_id is null
        or n.item_id not like n.unit_id || '/%'
        or n.pool is null or n.pool not in ('quiz', 'exam') or n.qtype is null or n.qtype not in ('mcq', 'numeric')
        or jsonb_typeof(n.forms) is distinct from 'array' or jsonb_array_length(n.forms) not between 1 and 20
        or exists (
          select 1 from jsonb_array_elements(n.forms) f
           where case n.qtype
             when 'mcq' then jsonb_typeof(f -> 'n') is distinct from 'number'
                          or jsonb_typeof(f -> 'correct') is distinct from 'array'
                          or jsonb_array_length(f -> 'correct') = 0
                          or exists (select 1 from jsonb_array_elements(f -> 'correct') k
                                      where jsonb_typeof(k) is distinct from 'number'
                                         or (k #>> '{}')::numeric not between 0 and (f ->> 'n')::numeric - 1)
             else jsonb_typeof(f -> 'answer') is distinct from 'number'
               or jsonb_typeof(f -> 'tol') is distinct from 'number' or (f ->> 'tol')::numeric < 0
           end)
     limit 1;
    if found then
      raise exception 'items_apply: item % of course % is malformed, nothing loaded', v_bad, v_course;
    end if;
    select n.item_id into v_bad from items_in n group by n.item_id having count(*) > 1 limit 1;
    if found then
      raise exception 'items_apply: item % appears twice, nothing loaded', v_bad;
    end if;

    if not v_partial and not coalesce(p_force, false) then
      select count(*) into v_live from campus_keys.items it where it.course_id = v_course and it.retired_at is null;
      select count(*) into v_n from campus_keys.items it
       where it.course_id = v_course and it.retired_at is null
         and not exists (select 1 from items_in n where n.item_id = it.item_id);
      if v_live > 0 and v_n * 2 > v_live then
        raise exception 'items_apply: this payload drops % of the % live items of course %, nothing loaded (p_force overrides)',
          v_n, v_live, v_course;
      end if;
    end if;

    -- גרסה שכבר לא בתוכן יוצאת משימוש (לא נמחקת: ניסיון שכבר התחיל נבדק לפי הגרסה שהוגשה לו)
    update campus_keys.items it set retired_at = now(), updated_at = now()
     where it.course_id = v_course and it.retired_at is null
       and (not v_partial or exists (select 1 from items_in n where n.item_id = it.item_id))
       and not exists (select 1 from items_in n where n.item_id = it.item_id and n.rev = it.rev);
    get diagnostics v_n = row_count; v_gone := v_gone + v_n;

    -- אותה גרסה: רק המיקום (נושא, מאגר, מבחן) יכול להשתנות. גרסה שחזרה לתוכן חוזרת לשימוש.
    update campus_keys.items it
       set unit_id = n.unit_id, topic_id = n.topic_id, pool = n.pool, assessment_id = n.assessment_id,
           retired_at = null, updated_at = now()
      from items_in n
     where it.item_id = n.item_id and it.rev = n.rev
       and (it.retired_at is not null or (it.unit_id, it.topic_id, it.pool, it.assessment_id)
                                         is distinct from (n.unit_id, n.topic_id, n.pool, n.assessment_id));
    get diagnostics v_n = row_count; v_moved := v_moved + v_n;

    insert into campus_keys.items (item_id, rev, course_id, unit_id, topic_id, pool, assessment_id, qtype, forms)
    select n.item_id, n.rev, v_course, n.unit_id, n.topic_id, n.pool, n.assessment_id, n.qtype, n.forms
      from items_in n
     where not exists (select 1 from campus_keys.items it where it.item_id = n.item_id and it.rev = n.rev);
    get diagnostics v_n = row_count; v_added := v_added + v_n;
  end loop;
  return jsonb_build_object('items', v_seen, 'added', v_added, 'changed', v_moved, 'retired', v_gone,
                            'current', (select count(*) from campus_keys.items where retired_at is null));
end;
$$;

-- ===============================================================
-- 3. המתג: איך נבדק סוג מבחן בקורס
-- ===============================================================
create or replace function campus_private.grading(p_course text, p_kind text)
returns text
language sql stable security definer set search_path = ''
as $$
  select coalesce((
    select case jsonb_typeof(c.settings -> 'grading')
             when 'string' then case when c.settings ->> 'grading' = 'server' then 'server' end
             when 'object' then case when coalesce(c.settings -> 'grading' ->> p_kind, c.settings -> 'grading' ->> 'default') = 'server'
                                     then 'server' end
           end
      from campus.courses c where c.course_id = p_course), 'client');
$$;

-- האם הכתיבה הנוכחית באה מבדיקה בשרת (הפונקציות של הקובץ הזה מסמנות את עצמן למשך הקריאה)
create or replace function campus_private.grading_by_server()
returns boolean
language sql stable set search_path = ''
as $$
  select coalesce(current_setting('campus.grader', true), '') = 'server';
$$;

-- ===============================================================
-- 4. כשסוג מבחן נבדק בשרת: מה שמגיע מהדפדפן לא קובע תוצאה, מעבר או ציון טוב ביותר
-- ===============================================================

-- ניסיון שדווח מהדפדפן (graded_by client) לא נרשם למבחן שנבדק בשרת
create or replace function campus_private.attempts_server_guard()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if new.graded_by = 'client' and campus_private.grading(new.course_id, new.kind) = 'server' then
    return null;
  end if;
  return new;
end;
$$;
create trigger campus_assessment_attempts_server_guard before insert on campus.assessment_attempts
  for each row execute function campus_private.attempts_server_guard();

-- התוצאה המסכמת של מבחן שנבדק בשרת מתעדכנת רק מבדיקה בשרת
create or replace function campus_private.results_server_guard()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if campus_private.grading(new.course_id, new.kind) = 'server' and not campus_private.grading_by_server() then
    if tg_op = 'INSERT' then
      return null;
    end if;
    return old;
  end if;
  return new;
end;
$$;
create trigger campus_assessment_results_server_guard before insert or update on campus.assessment_results
  for each row execute function campus_private.results_server_guard();

-- רמת נושא: "עבר את מבחן התרגול" (רמה 3 ומעלה) והתוצאות שלו, רק מבדיקה בשרת. קריאה, שאלות הבנה וזיכרון ממשיכים מהדפדפן.
create or replace function campus_private.topic_progress_server_guard()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if campus_private.grading(new.course_id, 'topic_quiz') <> 'server' or campus_private.grading_by_server() then
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.quiz_best := null; new.quiz_last := null; new.quiz_attempts := 0; new.quiz_passed_at := null; new.best_score := null;
    if new.level >= 3 then
      new.level := 2;
    end if;
  else
    new.quiz_best := old.quiz_best; new.quiz_last := old.quiz_last; new.quiz_attempts := old.quiz_attempts;
    new.quiz_passed_at := old.quiz_passed_at; new.best_score := old.best_score;
    if old.quiz_passed_at is null and new.level >= 3 then
      new.level := greatest(least(old.level, 2), least(new.level, 2));
    end if;
  end if;
  new.status := case when new.level >= 5 then 'mastered' when new.level >= 3 then 'quiz_passed'
                     when new.level >= 1 then 'in_progress' else coalesce(new.status, 'not_started') end;
  return new;
end;
$$;
create trigger campus_topic_progress_server_guard before insert or update on campus.topic_progress
  for each row execute function campus_private.topic_progress_server_guard();

-- ===============================================================
-- 5. בדיקת תשובה אחת
-- ===============================================================
-- תשובה: mcq {"choice": מספר האפשרות לפי הסדר בקובץ}, numeric {"value": מספר}. null = לא נענתה.
create or replace function campus_private.item_answer_ok(p_type text, p_form jsonb, p_answer jsonb)
returns boolean
language plpgsql immutable set search_path = ''
as $$
declare
  v_x numeric;
begin
  if p_answer is null or jsonb_typeof(p_answer) <> 'object' then
    return null;
  end if;
  if p_type = 'mcq' then
    if coalesce(jsonb_typeof(p_answer -> 'choice'), '') <> 'number' then
      return null;
    end if;
    return (p_answer -> 'choice') in (select x from jsonb_array_elements(p_form -> 'correct') x);
  end if;
  if coalesce(jsonb_typeof(p_answer -> 'value'), '') <> 'number' then
    return null;
  end if;
  v_x := (p_answer ->> 'value')::numeric;
  return abs(v_x - (p_form ->> 'answer')::numeric) <= (p_form ->> 'tol')::numeric;
end;
$$;

-- תשובה תקינה לשאלה הזו (אחרת לא נשמרת): אפשרות שקיימת, או מספר
create or replace function campus_private.item_answer_valid(p_type text, p_form jsonb, p_answer jsonb)
returns boolean
language sql immutable set search_path = ''
as $$
  select coalesce(case
    when p_answer is null or jsonb_typeof(p_answer) <> 'object' then false
    when p_type = 'mcq' then coalesce(jsonb_typeof(p_answer -> 'choice'), '') = 'number'
                             and (p_answer ->> 'choice') ~ '^[0-9]{1,2}$'
                             and (p_answer ->> 'choice')::integer < coalesce((p_form ->> 'n')::integer, 0)
    else coalesce(jsonb_typeof(p_answer -> 'value'), '') = 'number' and abs((p_answer ->> 'value')::numeric) < 1e15
  end, false);
$$;

-- מה מותר להראות אחרי שהשאלה נבדקה: התשובה הנכונה, למה, וההסבר
create or replace function campus_private.item_feedback(p_type text, p_form jsonb, p_answer jsonb)
returns jsonb
language sql immutable set search_path = ''
as $$
  select case when p_type = 'mcq' then
           jsonb_build_object('key', jsonb_build_object('choice', p_form -> 'correct' -> 0),
                              'why', case when jsonb_typeof(p_answer -> 'choice') = 'number'
                                          then p_form -> 'why' -> ((p_answer ->> 'choice')::integer) end,
                              'why_right', p_form -> 'why' -> ((p_form -> 'correct' ->> 0)::integer),
                              'exp', p_form -> 'exp')
         else
           jsonb_build_object('key', jsonb_build_object('answer', p_form -> 'answer', 'unit', p_form -> 'unit'),
                              'exp', p_form -> 'exp')
         end;
$$;

-- ===============================================================
-- 6. בחירת השאלות לניסיון
-- ===============================================================
-- מבחן תרגול של נושא: כל השאלות שלו, בסדר אקראי, וגרסה אקראית של כל אחת (כמו בדפדפן).
-- מבחן פרק: n שאלות מהמאגר של הפרק, נושא אחרי נושא, כך שכל הנושאים מקבלים חלק שווה.
-- מבחן חלק: אותו מספר שאלות מכל פרק של החלק, ובתוך פרק נושא אחרי נושא. הסדר: לפי סדר הפרקים בקורס.
create or replace function campus_private.attempt_pick(p_assessment campus.course_assessments)
returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_units text[];
  v_n     integer;
  v_out   jsonb;
begin
  if p_assessment.kind = 'topic_quiz' then
    select jsonb_agg(jsonb_build_object('id', it.item_id, 'q', split_part(it.item_id, '/', 2), 'unit', it.unit_id,
                                        'topic', it.topic_id, 'rev', it.rev,
                                        'v', floor(random() * jsonb_array_length(it.forms))::integer) order by random())
      into v_out
      from campus_keys.items it
     where it.course_id = p_assessment.course_id and it.pool = 'quiz' and it.assessment_id = p_assessment.assessment_id
       and it.retired_at is null;
    return coalesce(v_out, '[]'::jsonb);
  end if;

  v_units := case when coalesce(array_length(p_assessment.unit_ids, 1), 0) > 0 then p_assessment.unit_ids
                  else array[p_assessment.unit_id] end;
  v_n := coalesce(p_assessment.items, 20);
  with pool as (
    select it.item_id, it.unit_id, it.topic_id, it.rev, jsonb_array_length(it.forms) as nforms, random() as r
      from campus_keys.items it
     where it.course_id = p_assessment.course_id and it.pool = 'exam' and it.unit_id = any (v_units) and it.retired_at is null
  ), by_topic as (
    select p.*, row_number() over (partition by p.unit_id, p.topic_id order by p.r) as rt from pool p
  ), by_unit as (
    select b.*, row_number() over (partition by b.unit_id order by b.rt, random()) as ru from by_topic b
  ), unit_order as (
    select u.unit_id, random() as ur from (select distinct unit_id from pool) u
  ), chosen as (
    select b.*, o.ur from by_unit b join unit_order o using (unit_id) order by b.ru, o.ur limit v_n
  )
  select jsonb_agg(jsonb_build_object('id', c.item_id, 'q', split_part(c.item_id, '/', 2), 'unit', c.unit_id,
                                      'topic', c.topic_id, 'rev', c.rev, 'v', floor(random() * c.nforms)::integer)
                   order by case when p_assessment.kind = 'part_exam' then coalesce(cu.position, 0) else 0 end, random())
    into v_out
    from chosen c
    left join campus.course_units cu on cu.course_id = p_assessment.course_id and cu.unit_id = c.unit_id;
  return coalesce(v_out, '[]'::jsonb);
end;
$$;

-- ===============================================================
-- 7. בדיקה וסגירה של ניסיון (בשימוש ההגשה, ונעילה של מבחן שהזמן שלו עבר)
-- ===============================================================
create or replace function campus_private.attempt_finalize(p_attempt_id bigint, p_at timestamptz)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  a       campus.assessment_attempts%rowtype;
  s       campus_private.attempt_serve%rowtype;
  e       record;
  v_right integer := 0;
  v_total integer := 0;
  v_break jsonb := '{}'::jsonb;
  v_key   text;
  v_cell  jsonb;
  v_score numeric;
begin
  select * into a from campus.assessment_attempts x where x.id = p_attempt_id for update;
  if not found or a.status <> 'started' or a.graded_by <> 'server' then
    return;
  end if;
  select * into s from campus_private.attempt_serve x where x.attempt_id = p_attempt_id for update;

  for e in
    select si.value as served, it.qtype, it.forms -> ((si.value ->> 'v')::integer) as form,
           s.answers -> (si.value ->> 'id') as answer, s.graded -> (si.value ->> 'id') as graded
      from jsonb_array_elements(s.items) si
      join campus_keys.items it on it.item_id = si.value ->> 'id' and it.rev = si.value ->> 'rev'
  loop
    v_total := v_total + 1;
    -- מבחן תרגול: התשובה הראשונה כבר נבדקה ונרשמה ביומן. מבחן: נבדקת עכשיו ונרשמת.
    if a.kind = 'topic_quiz' and e.graded is not null then
      if e.graded = 'true'::jsonb then
        v_right := v_right + 1;
      end if;
    else
      declare
        v_ok boolean := coalesce(campus_private.item_answer_ok(e.qtype, e.form, e.answer), false);
      begin
        if v_ok then
          v_right := v_right + 1;
        end if;
        insert into campus.review_log (user_id, client_event_id, course_id, topic_id, item_id, source, correct,
          reviewed_at, attempt_id, unit_id, first_try, answer, engine)
        values (a.user_id, gen_random_uuid(), a.course_id, e.served ->> 'topic', e.served ->> 'id',
          case when a.kind = 'topic_quiz' then 'quiz' else 'exam' end, v_ok, p_at, a.id, e.served ->> 'unit',
          case when a.kind = 'topic_quiz' then true end,
          case when e.answer is null then jsonb_build_object('v', (e.served ->> 'v')::integer, 'skipped', true)
               else jsonb_build_object('v', (e.served ->> 'v')::integer) || e.answer end,
          'server');
        -- פירוט: מבחן חלק לפי פרק, מבחן פרק לפי נושא
        v_key := case when a.kind = 'part_exam' then e.served ->> 'unit' else e.served ->> 'topic' end;
        v_cell := coalesce(v_break -> v_key, '[0, 0]'::jsonb);
        v_break := v_break || jsonb_build_object(v_key, jsonb_build_array((v_cell ->> 0)::integer + case when v_ok then 1 else 0 end,
                                                                          (v_cell ->> 1)::integer + 1));
      end;
    end if;
  end loop;

  v_score := case when v_total > 0 then round(v_right::numeric / v_total, 4) else 0 end;
  update campus.assessment_attempts
     set status = 'submitted', submitted_at = p_at, right_count = v_right, total = v_total, score = v_score,
         passed = v_score >= a.pass_mark, breakdown = case when a.kind = 'topic_quiz' then null else v_break end
   where id = a.id;

  perform set_config('campus.grader', 'server', true);
  perform campus_private.attempt_recorded(a.id);
  perform set_config('campus.grader', '', true);
end;
$$;

-- מבחן שהזמן שלו עבר (כולל 2 דקות חסד) נסגר עם התשובות שנשמרו, כמו שהשעון בדף מגיש אותו
create or replace function campus_private.attempt_sweep(p_user uuid, p_assessment text default null)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  x   record;
  v_n integer := 0;
begin
  for x in
    select a.id, a.expires_at from campus.assessment_attempts a
     where a.user_id = p_user and a.graded_by = 'server' and a.status = 'started'
       and (p_assessment is null or a.assessment_id = p_assessment)
       and a.expires_at is not null and now() > a.expires_at + interval '2 minutes'
  loop
    perform campus_private.attempt_finalize(x.id, x.expires_at);
    v_n := v_n + 1;
  end loop;
  return v_n;
end;
$$;

-- הניסיון של המשתמש המחובר, נעול לעדכון. זורק שגיאה אם הוא לא שלו או לא נבדק בשרת.
create or replace function campus_private.attempt_mine(p_attempt bigint)
returns campus.assessment_attempts
language plpgsql security definer set search_path = ''
as $$
declare
  a campus.assessment_attempts%rowtype;
begin
  if (select auth.uid()) is null then
    raise exception 'not_signed_in' using errcode = '42501';
  end if;
  select * into a from campus.assessment_attempts x
   where x.id = p_attempt and x.user_id = (select auth.uid()) and x.graded_by = 'server' for update;
  if not found then
    raise exception 'unknown_attempt' using errcode = 'P0002';
  end if;
  return a;
end;
$$;

-- מה הדף צריך כדי להציג ניסיון: השאלות שהוגשו, הזמן שנשאר, והתשובות שכבר ניתנו (במבחן תרגול: גם המשוב שלהן)
create or replace function campus_private.attempt_view(p_attempt_id bigint)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'attempt', a.id, 'assessment', a.assessment_id, 'kind', a.kind, 'status', a.status,
    'items', (select jsonb_agg(jsonb_build_object('id', si.value -> 'id', 'q', si.value -> 'q', 'unit', si.value -> 'unit',
                                                  'topic', si.value -> 'topic', 'v', si.value -> 'v') order by si.ordinality)
                from jsonb_array_elements(s.items) with ordinality si),
    'total', jsonb_array_length(s.items),
    'pass_mark', a.pass_mark, 'started_at', a.started_at, 'expires_at', a.expires_at,
    'seconds_left', case when a.expires_at is not null then greatest(0, floor(extract(epoch from a.expires_at - now())))::integer end,
    'answers', s.answers,
    'graded', case when a.kind = 'topic_quiz' then
                (select coalesce(jsonb_object_agg(g.key, jsonb_build_object('correct', g.value) ||
                                   campus_private.item_feedback(it.qtype, it.forms -> ((si.value ->> 'v')::integer), s.answers -> g.key)), '{}'::jsonb)
                   from jsonb_each(s.graded) g
                   join jsonb_array_elements(s.items) si on si.value ->> 'id' = g.key
                   join campus_keys.items it on it.item_id = g.key and it.rev = si.value ->> 'rev') end)
    from campus.assessment_attempts a join campus_private.attempt_serve s on s.attempt_id = a.id
   where a.id = p_attempt_id;
$$;

-- ===============================================================
-- 8. מה שהדף קורא (למשתמש מחובר ופעיל). כל פונקציה בודקת מי הקורא ושהניסיון שלו.
-- ===============================================================

-- התחלת ניסיון. מבחן פרק או חלק שפתוח כבר: ממשיכים אותו (אותן שאלות, אותו שעון). מבחן תרגול של נושא:
-- p_restart = true סוגר ניסיון פתוח שלא הוגש (לא נספר) ומתחיל חדש.
create or replace function campus.attempt_start(p_assessment text, p_restart boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_user  uuid := (select auth.uid());
  x       campus.course_assessments%rowtype;
  v_open  campus.assessment_attempts%rowtype;
  v_items jsonb;
  v_id    bigint;
  v_today integer;
begin
  if v_user is null then
    raise exception 'not_signed_in' using errcode = '42501';
  end if;
  if not campus_private.is_active() then
    raise exception 'not_active' using errcode = '42501';
  end if;
  select * into x from campus.course_assessments ca where ca.assessment_id = p_assessment and ca.retired_at is null;
  if not found or not exists (select 1 from campus.courses c where c.course_id = x.course_id and c.retired_at is null
                                                                and (c.status = 'active' or campus_private.is_staff())) then
    raise exception 'unknown_assessment' using errcode = 'P0002';
  end if;

  perform campus_private.attempt_sweep(v_user, p_assessment);
  select * into v_open from campus.assessment_attempts a
   where a.user_id = v_user and a.assessment_id = p_assessment and a.graded_by = 'server' and a.status = 'started'
   for update;
  if found then
    if x.kind = 'topic_quiz' and p_restart then
      update campus.assessment_attempts set status = 'expired' where id = v_open.id;
    else
      return campus_private.attempt_view(v_open.id) || jsonb_build_object('resumed', true, 'title', x.title, 'minutes', x.minutes);
    end if;
  end if;

  -- תקרת הצפה: לומד אמיתי לא מתחיל יותר מ-200 ניסיונות ביום
  select count(*) into v_today from campus.assessment_attempts a
   where a.user_id = v_user and a.graded_by = 'server' and a.created_at > now() - interval '1 day';
  if v_today >= 200 then
    raise exception 'too_many_attempts' using errcode = '54000';
  end if;

  v_items := campus_private.attempt_pick(x);
  if jsonb_array_length(v_items) = 0 then
    raise exception 'no_items' using errcode = 'P0002';
  end if;
  insert into campus.assessment_attempts (user_id, course_id, assessment_id, kind, unit_id, topic_id, attempt_key,
    status, graded_by, engine, item_ids, started_at, expires_at, day, total, pass_mark)
  values (v_user, x.course_id, x.assessment_id, x.kind, x.unit_id, x.topic_id, 'srv:' || gen_random_uuid(),
    'started', 'server', 'server', array(select i ->> 'id' from jsonb_array_elements(v_items) i), now(),
    case when x.minutes is not null and x.kind <> 'topic_quiz' then now() + make_interval(mins => x.minutes) end,
    campus_private.lm_today(), jsonb_array_length(v_items), x.pass_mark)
  returning id into v_id;
  insert into campus_private.attempt_serve (attempt_id, items) values (v_id, v_items);
  return campus_private.attempt_view(v_id) || jsonb_build_object('resumed', false, 'title', x.title, 'minutes', x.minutes);
end;
$$;

-- מבחן תרגול של נושא: תשובה לשאלה אחת, ומשוב מיד. התשובה הראשונה לשאלה היא שנספרת.
create or replace function campus.attempt_answer(p_attempt bigint, p_item text, p_answer jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  a      campus.assessment_attempts%rowtype := campus_private.attempt_mine(p_attempt);
  s      campus_private.attempt_serve%rowtype;
  v_srv  jsonb;
  v_it   campus_keys.items%rowtype;
  v_form jsonb;
  v_ok   boolean;
  v_ans  jsonb;
begin
  if a.kind <> 'topic_quiz' then
    raise exception 'wrong_kind' using errcode = '22023';
  end if;
  if a.status <> 'started' then
    raise exception 'attempt_closed' using errcode = '55000';
  end if;
  select * into s from campus_private.attempt_serve x where x.attempt_id = a.id for update;
  select si into v_srv from jsonb_array_elements(s.items) si where si ->> 'id' = p_item;
  if v_srv is null then
    raise exception 'unknown_item' using errcode = 'P0002';
  end if;
  select * into v_it from campus_keys.items it where it.item_id = p_item and it.rev = v_srv ->> 'rev';
  v_form := v_it.forms -> ((v_srv ->> 'v')::integer);

  if s.graded ? p_item then
    v_ok := (s.graded ->> p_item)::boolean;              -- כבר נענתה: מחזירים את אותה תשובה, לא בודקים שוב
    v_ans := s.answers -> p_item;
  else
    if not campus_private.item_answer_valid(v_it.qtype, v_form, p_answer) then
      raise exception 'bad_answer' using errcode = '22023';
    end if;
    v_ans := case when v_it.qtype = 'mcq' then jsonb_build_object('choice', (p_answer ->> 'choice')::integer)
                  else jsonb_build_object('value', p_answer -> 'value') end;
    v_ok := coalesce(campus_private.item_answer_ok(v_it.qtype, v_form, v_ans), false);
    update campus_private.attempt_serve
       set graded = graded || jsonb_build_object(p_item, v_ok), answers = answers || jsonb_build_object(p_item, v_ans), saved_at = now()
     where attempt_id = a.id
    returning * into s;
    insert into campus.review_log (user_id, client_event_id, course_id, topic_id, item_id, source, correct,
      reviewed_at, attempt_id, unit_id, first_try, answer, engine)
    values (a.user_id, gen_random_uuid(), a.course_id, v_srv ->> 'topic', p_item, 'quiz', v_ok, now(), a.id,
      v_srv ->> 'unit', true, jsonb_build_object('v', (v_srv ->> 'v')::integer) || v_ans, 'server');
  end if;

  return jsonb_build_object('item', p_item, 'correct', v_ok)
      || campus_private.item_feedback(v_it.qtype, v_form, v_ans)
      || jsonb_build_object('answered', (select count(*) from jsonb_object_keys(s.graded)),
                            'right', (select count(*) from jsonb_each(s.graded) g where g.value = 'true'::jsonb),
                            'total', jsonb_array_length(s.items));
end;
$$;

-- מבחן פרק או חלק: שמירת טיוטה בלי משוב (כל כמה שניות מהדף, וגם לפני יציאה)
create or replace function campus.attempt_save(p_attempt bigint, p_answers jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  a      campus.assessment_attempts%rowtype := campus_private.attempt_mine(p_attempt);
  v_keep jsonb;
begin
  if a.kind = 'topic_quiz' then
    raise exception 'wrong_kind' using errcode = '22023';
  end if;
  if a.status <> 'started' then
    raise exception 'attempt_closed' using errcode = '55000';
  end if;
  if a.expires_at is not null and now() > a.expires_at + interval '2 minutes' then
    raise exception 'attempt_expired' using errcode = '55000';
  end if;
  v_keep := campus_private.attempt_clean_answers(a.id, p_answers);
  update campus_private.attempt_serve set answers = answers || v_keep, saved_at = now() where attempt_id = a.id;
  return jsonb_build_object('saved', (select count(*) from jsonb_object_keys(v_keep)),
                            'seconds_left', case when a.expires_at is not null
                                                 then greatest(0, floor(extract(epoch from a.expires_at - now())))::integer end);
end;
$$;

-- רק תשובות לשאלות שהוגשו בניסיון הזה, ובצורה הנכונה לשאלה. כל השאר נזרק בשקט.
create or replace function campus_private.attempt_clean_answers(p_attempt_id bigint, p_answers jsonb)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select coalesce(jsonb_object_agg(x.key,
           case when it.qtype = 'mcq' then jsonb_build_object('choice', (x.value ->> 'choice')::integer)
                else jsonb_build_object('value', x.value -> 'value') end), '{}'::jsonb)
    from campus_private.attempt_serve s
    cross join lateral jsonb_each(case when jsonb_typeof(p_answers) = 'object' then p_answers else '{}'::jsonb end) x
    join lateral (select si from jsonb_array_elements(s.items) si where si ->> 'id' = x.key) srv on true
    join campus_keys.items it on it.item_id = x.key and it.rev = srv.si ->> 'rev'
   where s.attempt_id = p_attempt_id
     and campus_private.item_answer_valid(it.qtype, it.forms -> ((srv.si ->> 'v')::integer), x.value);
$$;

-- הגשה: בדיקה של כל השאלות, תוצאה, פירוט, ומשוב לכל שאלה. הגשה חוזרת מחזירה את אותה תוצאה.
-- אחרי שהזמן עבר (כולל 2 דקות חסד) נספרות רק התשובות שנשמרו עד אז.
-- מה נחשף אחרי ההגשה, כמו בדף שנבדק בדפדפן היום: מבחן פרק מחזיר רק את ההסבר (השאלות חוזרות בניסיון הבא),
-- מבחן חלק ומבחן תרגול מחזירים גם את התשובה הנכונה.
create or replace function campus.attempt_submit(p_attempt bigint, p_answers jsonb default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  a      campus.assessment_attempts%rowtype := campus_private.attempt_mine(p_attempt);
  v_late boolean := false;
  r      campus.assessment_results%rowtype;
begin
  if a.status = 'expired' then
    raise exception 'attempt_closed' using errcode = '55000';
  end if;
  if a.status = 'started' then
    v_late := a.expires_at is not null and now() > a.expires_at + interval '2 minutes';
    if a.kind <> 'topic_quiz' and not v_late and p_answers is not null then
      update campus_private.attempt_serve set answers = answers || campus_private.attempt_clean_answers(a.id, p_answers), saved_at = now()
       where attempt_id = a.id;
    end if;
    perform campus_private.attempt_finalize(a.id, case when v_late then a.expires_at else now() end);
    select * into a from campus.assessment_attempts x where x.id = a.id;
  end if;
  select * into r from campus.assessment_results x
   where x.user_id = a.user_id and x.course_id = a.course_id and x.assessment_id = a.assessment_id;

  return jsonb_build_object(
    'attempt', a.id, 'assessment', a.assessment_id, 'kind', a.kind, 'late', v_late,
    'score', a.score, 'right', a.right_count, 'total', a.total, 'pass_mark', a.pass_mark, 'passed', a.passed,
    'breakdown', a.breakdown, 'submitted_at', a.submitted_at, 'day', a.day,
    'best', r.best_score, 'ever_passed', coalesce(r.passed, false), 'attempts', r.attempts,
    'items', (select jsonb_agg(jsonb_build_object('id', si.value -> 'id', 'q', si.value -> 'q', 'unit', si.value -> 'unit',
                                                  'topic', si.value -> 'topic', 'v', si.value -> 'v',
                                                  'answered', s.answers ? (si.value ->> 'id'),
                                                  'answer', s.answers -> (si.value ->> 'id'),
                                                  'correct', coalesce(campus_private.item_answer_ok(it.qtype, it.forms -> ((si.value ->> 'v')::integer),
                                                                                                    s.answers -> (si.value ->> 'id')), false))
                                || (campus_private.item_feedback(it.qtype, it.forms -> ((si.value ->> 'v')::integer), s.answers -> (si.value ->> 'id'))
                                    - case when a.kind = 'unit_exam' then array['key', 'why', 'why_right'] else array[]::text[] end)
                                order by si.ordinality)
                from campus_private.attempt_serve s
                cross join lateral jsonb_array_elements(s.items) with ordinality si
                join campus_keys.items it on it.item_id = si.value ->> 'id' and it.rev = si.value ->> 'rev'
               where s.attempt_id = a.id));
end;
$$;

-- מצב הבדיקה בקורס (לדף: האם לעבוד מול השרת), לכל משתמש מחובר
create or replace function campus.grading_mode(p_course text)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object('topic_quiz', campus_private.grading(p_course, 'topic_quiz'),
                            'unit_exam', campus_private.grading(p_course, 'unit_exam'),
                            'part_exam', campus_private.grading(p_course, 'part_exam'))
   where (select auth.uid()) is not null;
$$;

-- ===============================================================
-- 9. הרשאות הפעלה: העזרים לשרת בלבד. ארבע הפונקציות של הדף ומצב הבדיקה למשתמש מחובר.
-- ===============================================================
do $$
declare
  f record;
begin
  for f in
    select p.oid::regprocedure as sig, n.nspname
      from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace
     where (n.nspname = 'campus_private'
            and p.proname in ('items_apply', 'grading', 'grading_by_server', 'attempts_server_guard', 'results_server_guard',
                              'topic_progress_server_guard', 'item_answer_ok', 'item_answer_valid', 'item_feedback',
                              'attempt_pick', 'attempt_finalize', 'attempt_sweep', 'attempt_mine', 'attempt_view',
                              'attempt_clean_answers'))
        or (n.nspname = 'campus'
            and p.proname in ('attempt_start', 'attempt_answer', 'attempt_save', 'attempt_submit', 'grading_mode'))
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.sig);
    if f.nspname = 'campus' then
      execute format('grant execute on function %s to authenticated, service_role', f.sig);
    end if;
  end loop;
end $$;
