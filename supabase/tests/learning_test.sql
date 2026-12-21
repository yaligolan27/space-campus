-- בדיקות רשומת הלמידה המאוחדת: רצות ב-CI אחרי כל המיגרציות. כל כישלון עוצר את הבדיקה עם שגיאה.
-- הקטלוג של אפולו כבר נטען במיגרציה. משתמשים: admin, lead (סגל בכיר של המחזור), alice + bob (חניכי המחזור),
-- carol (חשבון מאושר שאינו במחזור), eve (לא אושרה).
\set ON_ERROR_STOP 1
begin;

create schema t;
grant usage on schema t to authenticated, anon;
create function t.ok(cond boolean, what text) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAILED: %', what; end if;
  raise notice 'ok: %', what;
end $$;
create function t.denied(cmd text) returns boolean language plpgsql as $$
declare n bigint;
begin
  execute cmd; get diagnostics n = row_count;
  return n = 0;
exception when others then return true;
end $$;
create function t.login(uid uuid) returns void language sql as $$
  select set_config('request.jwt.claim.sub', uid::text, true), set_config('role', 'authenticated', true);
$$;
create function t.u(n int) returns uuid language sql immutable as $$ select ('1e000000-0000-4000-8000-' || lpad(n::text, 12, '0'))::uuid $$;
create function t.today() returns date language sql stable as $$ select (now() at time zone 'Asia/Jerusalem')::date $$;
-- מספר היום כמו שהאתר שומר אותו (ימים מאז 1.1.1970), היום פחות back
create function t.dn(back int default 0) returns int language sql stable as $$ select t.today() - date '1970-01-01' - back $$;
-- יום החול ה-n מהסוף לפני היום (לא שישי ולא שבת)
create function t.wd(n int) returns date language sql stable as $$
  select d::date from generate_series(t.today() - 40, t.today() - 1, interval '1 day') d
   where extract(dow from d) not in (5, 6) order by d desc offset n - 1 limit 1
$$;
-- כותב מפתח סנכרון כמו שהדפדפן כותב (upsert), כמשתמש המחובר
create function t.put(k text, v jsonb) returns void language sql as $$
  insert into campus.user_state (key, value) values (k, v)
  on conflict (user_id, key) do update set value = excluded.value;
$$;
create function t.tp(uid uuid, topic text) returns campus.topic_progress language sql stable as $$
  select tp from campus.topic_progress tp where tp.user_id = uid and tp.topic_id = topic;
$$;
-- מצב חזרות כמו שהדפדפן שומר: כל הרעיונות של הנושא הראשון בפרק 1, באותה תחנה
create function t.srs(lvl int, days jsonb, log jsonb) returns jsonb language sql stable as $$
  select jsonb_build_object('v', 1, 'days', days, 'log', log, 'atoms',
           (select jsonb_object_agg(split_part(a, '/', 2), jsonb_build_object('lvl', lvl, 'learned', t.dn(10), 'due', t.dn(-4), 'last', t.dn(3), 'fails', 1, 'seen', 3))
              from campus.course_topics ct, unnest(ct.atoms) a where ct.topic_id = 'apollo-01/t1'))
$$;
grant execute on all functions in schema t to authenticated, anon;

insert into campus.cohorts (id, name, course_id) values ('1c000000-0000-4000-8000-000000000001', 'מחזור בדיקת למידה', 'apollo');
insert into campus.invites (email, role, cohort_id) values
  ('lm-admin@example.com', 'admin', null), ('lm-lead@example.com', 'instructor', null),
  ('lm-alice@example.com', 'student', null), ('lm-bob@example.com', 'student', null), ('lm-carol@example.com', 'student', null);
insert into auth.users (id, email, raw_user_meta_data) values
  (t.u(1), 'lm-admin@example.com', '{}'), (t.u(2), 'lm-lead@example.com', '{}'), (t.u(3), 'lm-alice@example.com', '{}'),
  (t.u(4), 'lm-bob@example.com', '{}'), (t.u(5), 'lm-carol@example.com', '{}'), (t.u(6), 'lm-eve@example.com', '{}');
insert into campus.course_staff (cohort_id, user_id, role) values ('1c000000-0000-4000-8000-000000000001', t.u(2), 'lead');

-- ===============================================================
-- הקטלוג
-- ===============================================================
select t.ok((select count(*) from campus.course_units where course_id = 'apollo' and retired_at is null) = 13
            and (select count(*) from campus.course_topics where course_id = 'apollo' and retired_at is null) = 69
            and (select count(*) from campus.course_assessments where course_id = 'apollo' and kind = 'part_exam') = 4
            and (select count(*) from campus.course_assessments where course_id = 'apollo' and kind = 'unit_exam') = 13
            and (select count(*) from campus.course_assessments where course_id = 'apollo' and kind = 'topic_quiz') = 69,
            'הקטלוג של אפולו נטען: 13 יחידות, 69 נושאים, מבחן לכל נושא ולכל פרק, ו-4 מבחני חלק');
select t.ok((select sections = '{t1-s1,t1-s2,t1-s3,t1-s4,t1-s5}' and checks = '{q-t1-c1,q-t1-c2,q-t1-c3}' and array_length(atoms, 1) = 6
               from campus.course_topics where topic_id = 'apollo-01/t1'),
            'לכל נושא יש תתי הנושאים, שאלות ההבנה והרעיונות שלו');
select t.ok((select items = 8 and pass_mark = 0.8 from campus.course_assessments where assessment_id = 'apollo-01/t1')
            and (select items = 20 and minutes = 30 and pass_mark = 0.7 from campus.course_assessments where assessment_id = 'apollo-01')
            and (select unit_ids = '{apollo-01,apollo-02,apollo-03,apollo-04,apollo-05}' and part_id = 'p1' from campus.course_assessments where assessment_id = 'apollo-p1'),
            'למבחנים יש מספר שאלות, זמן וציון מעבר, ולמבחן חלק היחידות שהוא מכסה');
select t.ok((select 'apollo-10/polarization' = any (atoms) from campus.course_topics where topic_id = 'apollo-13/t2')
            and (select unit_id = 'apollo-10' from campus.course_atoms where course_id = 'apollo' and local_id = 'polarization' and retired_at is null),
            'רעיון שמופיע בשני פרקים שייך לפרק הראשון שמתרגל אותו, כמו באתר');
select t.ok(not exists (select 1 from campus.course_topics ct, unnest(ct.atoms) a where ct.course_id = 'apollo' group by ct.topic_id, a having count(*) > 1),
            'אין רעיון שמופיע פעמיים באותו נושא');
select t.ok((select status = 'hidden' and title <> '' and subtitle is not null from campus.courses where course_id = 'space2')
            and (select count(*) = 1 from campus.course_units where course_id = 'space2' and retired_at is null)
            and (select status = 'active' from campus.courses where course_id = 'apollo'),
            'הקורס "הכשרת חלל" נטען לקטלוג ונשאר מוסתר, ואפולו פעיל');

-- קורס בדיקה: טעינה חוזרת לא משנה כלום, מה שנעלם מהתוכן מסומן ולא נמחק, והגדרות המנהל נשמרות
select campus_private.catalog_apply('{"course":{"id":"zz","title":"קורס בדיקה","position":9},"units":[
  {"id":"zz-01","n":1,"title":"יחידה א","built":true,"atoms":[["idea-a","t1",1],["idea-b","t2",0]],
   "topics":[{"id":"t1","title":"נושא 1","sections":["s1","s2"],"checks":["c1"],"atoms":["idea-a"],"quiz":{"items":5,"pass":0.8}},
             {"id":"t2","title":"נושא 2","sections":["s3"],"checks":[],"atoms":["idea-b","idea-x"]}],
   "exam":{"title":"מבחן","items":10,"pool":12,"minutes":15,"pass":0.7}}],
  "part_exams":[{"id":"zz-p1","part":"p1","title":"מבחן חלק","units":["zz-01"],"items":10,"minutes":20,"pass":0.7}]}'::jsonb);
update campus.courses set enroll_mode = 'request', settings = '{"grading":{"unit_exam":"server"}}' where course_id = 'zz';
create temp table zz_before as select 'u' as k, unit_id as id, updated_at from campus.course_units where course_id = 'zz'
  union all select 't', topic_id, updated_at from campus.course_topics where course_id = 'zz'
  union all select 'a', atom_id, updated_at from campus.course_atoms where course_id = 'zz'
  union all select 'x', assessment_id, updated_at from campus.course_assessments where course_id = 'zz';
select t.ok((select atoms = '{zz-01/idea-b,zz-01/idea-x}' from campus.course_topics where topic_id = 'zz-01/t2')
            and not exists (select 1 from campus.course_atoms where atom_id = 'zz-01/idea-x'),
            'רעיון בלי בעלים נשאר ברשימת הנושא (כמו באזור האישי) בלי להיכנס לתרגול');
select campus_private.catalog_apply('{"course":{"id":"zz","title":"קורס בדיקה","position":9},"units":[
  {"id":"zz-01","n":1,"title":"יחידה א","built":true,"atoms":[["idea-a","t1",1],["idea-b","t2",0]],
   "topics":[{"id":"t1","title":"נושא 1","sections":["s1","s2"],"checks":["c1"],"atoms":["idea-a"],"quiz":{"items":5,"pass":0.8}},
             {"id":"t2","title":"נושא 2","sections":["s3"],"checks":[],"atoms":["idea-b","idea-x"]}],
   "exam":{"title":"מבחן","items":10,"pool":12,"minutes":15,"pass":0.7}}],
  "part_exams":[{"id":"zz-p1","part":"p1","title":"מבחן חלק","units":["zz-01"],"items":10,"minutes":20,"pass":0.7}]}'::jsonb);
select t.ok(not exists (
              select 1 from zz_before b join (
                select 'u' as k, unit_id as id, updated_at from campus.course_units where course_id = 'zz'
                union all select 't', topic_id, updated_at from campus.course_topics where course_id = 'zz'
                union all select 'a', atom_id, updated_at from campus.course_atoms where course_id = 'zz'
                union all select 'x', assessment_id, updated_at from campus.course_assessments where course_id = 'zz') n using (k, id)
               where n.updated_at <> b.updated_at)
            and (select enroll_mode = 'request' and settings = '{"grading":{"unit_exam":"server"}}' from campus.courses where course_id = 'zz'),
            'טעינה חוזרת של אותו קטלוג לא משנה אף שורה, ולא דורסת את מה שהמנהל קבע לקורס');
-- גרסה חדשה של התוכן: נושא 2 ירד, הרעיון idea-b עבר ליחידה חדשה, ומבחן החלק ירד
select campus_private.catalog_apply('{"course":{"id":"zz","title":"קורס בדיקה, מהדורה 2","position":9},"units":[
  {"id":"zz-01","n":1,"title":"יחידה א","built":true,"atoms":[["idea-a","t1",1]],
   "topics":[{"id":"t1","title":"נושא 1","sections":["s1","s2"],"checks":["c1"],"atoms":["idea-a","idea-b"],"quiz":{"items":5,"pass":0.8}}]},
  {"id":"zz-02","n":2,"title":"יחידה ב","built":true,"atoms":[["idea-b","t1",0]],
   "topics":[{"id":"t1","title":"נושא 1 של ב","sections":["s1"],"checks":[],"atoms":["idea-b"]}]}]}'::jsonb);
select t.ok((select retired_at is not null from campus.course_topics where topic_id = 'zz-01/t2')
            and (select retired_at is not null from campus.course_assessments where assessment_id = 'zz-p1')
            and (select retired_at is not null from campus.course_assessments where assessment_id = 'zz-01')
            and (select retired_at is not null from campus.course_atoms where atom_id = 'zz-01/idea-b')
            and (select retired_at is null and unit_id = 'zz-02' from campus.course_atoms where atom_id = 'zz-02/idea-b')
            and (select atoms = '{zz-01/idea-a,zz-02/idea-b}' from campus.course_topics where topic_id = 'zz-01/t1')
            and (select title = 'קורס בדיקה, מהדורה 2' from campus.courses where course_id = 'zz'),
            'מה שירד מהתוכן מסומן ולא נמחק, ורעיון שעבר יחידה מקבל בעלים חדש');
select t.ok(t.denied($$select campus_private.catalog_apply('{"course":{"id":"zz2","title":"x"},"units":[{"id":"apollo-01","n":1,"title":"גנוב"}]}'::jsonb)$$),
            'שני קורסים לא יכולים להחזיק יחידה עם אותו מזהה');

-- ===============================================================
-- גזירה מהסנכרון: קריאה, שאלות הבנה, מבחן נושא
-- ===============================================================
select t.login(t.u(3));
select t.put('campus:apollo-01:read', '{"t1-s1":1,"t1-s2":0.5}');
select t.ok((t.tp(t.u(3), 'apollo-01/t1')).level = 1 and (t.tp(t.u(3), 'apollo-01/t1')).read_share = 0.3
            and (t.tp(t.u(3), 'apollo-01/t1')).status = 'in_progress' and (t.tp(t.u(3), 'apollo-01/t1')).chapter_id = 'apollo-01'
            and (t.tp(t.u(3), 'apollo-01/t1')).engines = '{apollo}' and (t.tp(t.u(3), 'apollo-01/t1')).started_at is not null,
            'קריאה חלקית: הנושא התחיל (רמה 1), עם חלק הקריאה');
select t.ok((select count(*) from campus.topic_progress where user_id = t.u(3)) = 1, 'נושא שלא נגעו בו לא מקבל שורה');
select t.ok((select status = 'active' and source = 'activity' and last_activity_at is not null
               from campus.course_enrollments where user_id = t.u(3) and course_id = 'apollo'),
            'פעילות ראשונה בקורס רושמת את הלומד אליו');
select t.put('campus:apollo-01:read', '{"t1-s1":1,"t1-s2":1,"t1-s3":1,"t1-s4":1,"t1-s5":0.2}');
select t.ok((t.tp(t.u(3), 'apollo-01/t1')).level = 2 and (t.tp(t.u(3), 'apollo-01/t1')).read_share = 0.84,
            '4 מתוך 5 תתי נושאים נקראו עד הסוף: הנושא נקרא (רמה 2)');
select t.put('campus:apollo-01:checks', '{"q-t2-c1":1,"q-t2-c2":1,"q-t2-c3":1}');
select t.put('campus:apollo-01:first', '{"q-t2-c1":1,"q-t2-c2":0.5,"q-t2-c3":0}');
select t.ok((t.tp(t.u(3), 'apollo-01/t2')).level = 1 and (t.tp(t.u(3), 'apollo-01/t2')).checks_seen = 3
            and (t.tp(t.u(3), 'apollo-01/t2')).first_try = 0.5 and (t.tp(t.u(3), 'apollo-01/t2')).read_share is null,
            'שאלות הבנה: כמה נענו, ומה חלק ההצלחה בניסיון הראשון');
select t.put('campus:apollo-01:checks', '{"q-t2-c1":1,"q-t2-c2":1,"q-t2-c3":1,"q-t2-c4":1}');
select t.ok((t.tp(t.u(3), 'apollo-01/t2')).level = 2, 'כל שאלות ההבנה נענו: הנושא נקרא גם בלי גלילה מלאה');

-- מבחן נושא: ניסיון שנכשל אתמול, ניסיון שעבר היום
select t.put('campus:apollo-01:quiz:t1', '0.5');
select t.put('campus:apollo-01:hist', jsonb_build_object('quiz:t1', jsonb_build_array(jsonb_build_object('d', t.dn(1), 's', 0.5))));
select t.ok((t.tp(t.u(3), 'apollo-01/t1')).level = 2 and (t.tp(t.u(3), 'apollo-01/t1')).quiz_best = 0.5
            and (t.tp(t.u(3), 'apollo-01/t1')).quiz_attempts = 1 and (t.tp(t.u(3), 'apollo-01/t1')).quiz_passed_at is null,
            'ניסיון שלא עבר נרשם, והרמה לא עולה');
select t.put('campus:apollo-01:quiz:t1', '0.875');
select t.put('campus:apollo-01:hist', jsonb_build_object('quiz:t1', jsonb_build_array(
  jsonb_build_object('d', t.dn(1), 's', 0.5), jsonb_build_object('d', t.dn(), 's', 0.875))));
select t.put('campus:apollo-01:done', '{"t1":1}');
select t.ok((t.tp(t.u(3), 'apollo-01/t1')).level = 3 and (t.tp(t.u(3), 'apollo-01/t1')).status = 'quiz_passed'
            and (t.tp(t.u(3), 'apollo-01/t1')).quiz_best = 0.875 and (t.tp(t.u(3), 'apollo-01/t1')).quiz_last = 0.875
            and (t.tp(t.u(3), 'apollo-01/t1')).quiz_attempts = 2 and (t.tp(t.u(3), 'apollo-01/t1')).best_score = 87.5
            and (t.tp(t.u(3), 'apollo-01/t1')).quiz_passed_at is not null,
            'עבר את מבחן הנושא: רמה 3, הציון הטוב והאחרון, ומספר הניסיונות');
select t.ok((select count(*) = 2 and bool_and(graded_by = 'client' and engine = 'apollo' and status = 'submitted' and total = 8 and pass_mark = 0.8)
               from campus.assessment_attempts where user_id = t.u(3) and assessment_id = 'apollo-01/t1')
            and (select right_count = 4 and not passed and day = t.today() - 1 and submitted_at is null
                   from campus.assessment_attempts where attempt_key = 'apollo-01/t1#' || t.dn(1) || '#1')
            and (select right_count = 7 and passed and day = t.today() and submitted_at is not null
                   from campus.assessment_attempts where attempt_key = 'apollo-01/t1#' || t.dn() || '#1'),
            'כל ניסיון נרשם פעם אחת, עם היום, הציון והאם עבר');
select t.ok((select best_score = 0.875 and last_score = 0.875 and passed and attempts = 2 and kind = 'topic_quiz' and last_attempt_on = t.today()
               from campus.assessment_results where user_id = t.u(3) and assessment_id = 'apollo-01/t1'),
            'השורה המסכמת של המבחן נכונה');
-- אותו סנכרון שוב, ועוד ניסיון באותו יום
select t.put('campus:apollo-01:hist', jsonb_build_object('quiz:t1', jsonb_build_array(
  jsonb_build_object('d', t.dn(1), 's', 0.5), jsonb_build_object('d', t.dn(), 's', 0.875), jsonb_build_object('d', t.dn(), 's', 1))));
select t.put('campus:apollo-01:quiz:t1', '1');
select t.ok((select count(*) = 3 from campus.assessment_attempts where user_id = t.u(3) and assessment_id = 'apollo-01/t1')
            and exists (select 1 from campus.assessment_attempts where attempt_key = 'apollo-01/t1#' || t.dn() || '#2' and score = 1)
            and (t.tp(t.u(3), 'apollo-01/t1')).quiz_attempts = 3 and (t.tp(t.u(3), 'apollo-01/t1')).quiz_best = 1,
            'סנכרון חוזר לא מכפיל ניסיונות, וניסיון נוסף באותו יום מקבל מספר משלו');

-- מיזוג קדימה: מכשיר אחר עם מצב ריק לא מוחק הישגים
select t.put('campus:apollo-01:read', '{}');
select t.put('campus:apollo-01:done', '{}');
select t.put('campus:apollo-01:quiz:t1', '0.25');
select t.ok((t.tp(t.u(3), 'apollo-01/t1')).level = 3 and (t.tp(t.u(3), 'apollo-01/t1')).read_share = 0.84
            and (t.tp(t.u(3), 'apollo-01/t1')).quiz_best = 1
            and (select passed and best_score = 1 from campus.assessment_results where user_id = t.u(3) and assessment_id = 'apollo-01/t1'),
            'מצב ריק או ישן ממכשיר אחר לא מוריד רמה, קריאה או ציון');
select t.put('campus:apollo-01:done', '{"t1":1}');

-- ===============================================================
-- מבחן פרק ומבחן חלק
-- ===============================================================
select t.put('campus:apollo-01:exam', jsonb_build_object('score', 0.75, 'best', 0.8, 'passed', true, 'day', t.dn()));
select t.put('campus:apollo-01:hist', jsonb_build_object(
  'quiz:t1', jsonb_build_array(jsonb_build_object('d', t.dn(1), 's', 0.5), jsonb_build_object('d', t.dn(), 's', 0.875), jsonb_build_object('d', t.dn(), 's', 1)),
  'exam', jsonb_build_array(jsonb_build_object('d', t.dn(2), 's', 0.8, 't', '{"t1":[5,5],"t2":[11,15]}'::jsonb),
                            jsonb_build_object('d', t.dn(), 's', 0.75, 't', '{"t1":[4,5],"t2":[11,15]}'::jsonb))));
select t.ok((select count(*) = 2 from campus.assessment_attempts where user_id = t.u(3) and assessment_id = 'apollo-01')
            and (select kind = 'unit_exam' and unit_id = 'apollo-01' and right_count = 15 and total = 20 and score = 0.75 and passed
                        and breakdown = '{"apollo-01/t1":[4,5],"apollo-01/t2":[11,15]}'
                   from campus.assessment_attempts where attempt_key = 'apollo-01#' || t.dn() || '#1'),
            'מבחן פרק: כל ניסיון עם הפירוט לפי נושא');
select t.ok((select best_score = 0.8 and last_score = 0.75 and passed and attempts = 2 from campus.assessment_results where user_id = t.u(3) and assessment_id = 'apollo-01'),
            'מבחן פרק: הציון הטוב, האחרון ומספר הניסיונות');
select t.put('campus:apollo-p1:exam', jsonb_build_object('score', 80, 'best', 90, 'passed', true, 'day', t.dn(3)));
select t.ok((select best_score = 0.9 and last_score = 0.8 and passed and attempts = 1 and kind = 'part_exam' and last_attempt_on = t.today() - 3
               from campus.assessment_results where user_id = t.u(3) and assessment_id = 'apollo-p1')
            and (select count(*) = 1 and bool_and(score = 0.8 and total = 30 and right_count = 24) from campus.assessment_attempts where user_id = t.u(3) and assessment_id = 'apollo-p1'),
            'מבחן חלק בלי היסטוריה (חשבון ישן): הניסיון האחרון נרשם מהציון, וציון באחוזים מנורמל');
select t.put('campus:apollo-p1:hist', jsonb_build_object('exam', jsonb_build_array(
  jsonb_build_object('d', t.dn(3), 's', 0.8, 'c', '{"apollo-01":[5,6],"apollo-02":[19,24]}'::jsonb))));
select t.ok((select count(*) = 1 from campus.assessment_attempts where user_id = t.u(3) and assessment_id = 'apollo-p1'),
            'כשההיסטוריה מגיעה, אותו ניסיון לא נרשם פעמיים');

-- ===============================================================
-- זיכרון, מפגשים, זמן לימוד, ואיפה עצרתי
-- ===============================================================
select t.put('campus:course:apollo:srs', t.srs(2, jsonb_build_object(t.dn()::text, 1, t.dn(1)::text, 1),
  jsonb_build_array(jsonb_build_object('d', t.dn(), 'n', 5, 'ok', 5, 'up', 0, 'x', 1), jsonb_build_object('d', t.dn(), 'n', 12, 'ok', 9, 'up', 4),
                    jsonb_build_object('d', t.dn(), 'n', 3, 'ok', 1, 'up', 0, 'x', 1), jsonb_build_object('d', t.dn(1), 'n', 10, 'ok', 7, 'up', 2))));
select t.ok((select count(*) = 6 and bool_and(level = 2 and learned_on = t.today() - 10 and due_on = t.today() + 4 and last_on = t.today() - 3 and fails = 1 and seen = 3
                                               and unit_id = 'apollo-01' and topic_id = 'apollo-01/t1')
               from campus.memory_items where user_id = t.u(3)),
            'מצב הזיכרון של כל רעיון: התחנה, מתי נלמד, ומתי החזרה הבאה');
select t.ok((t.tp(t.u(3), 'apollo-01/t1')).level = 4 and (t.tp(t.u(3), 'apollo-01/t1')).memory_level = 2
            and (t.tp(t.u(3), 'apollo-01/t1')).status = 'quiz_passed',
            'כל הרעיונות של הנושא בתחנה 2: הנושא "זוכר" (רמה 4)');
select t.ok((select planned = 12 and first_ok = 9 and promoted = 4 and completed and completed_at is not null
               from campus.review_sessions where user_id = t.u(3) and kind = 'daily' and day = t.today())
            and (select planned = 10 and first_ok = 7 and promoted = 2 from campus.review_sessions where user_id = t.u(3) and kind = 'daily' and day = t.today() - 1)
            and (select array_agg(planned order by seq) = '{3,5}' from campus.review_sessions where user_id = t.u(3) and kind = 'extra' and day = t.today()),
            'מפגש יומי לכל יום שהושלם, ותרגול נוסף בנפרד ולפי הסדר');
select t.put('campus:course:apollo:srs', t.srs(4, jsonb_build_object(t.dn()::text, 1, t.dn(1)::text, 1), '[]'::jsonb));
select t.ok((t.tp(t.u(3), 'apollo-01/t1')).level = 5 and (t.tp(t.u(3), 'apollo-01/t1')).status = 'mastered',
            'כל הרעיונות בתחנה 4: הנושא "שולט" (רמה 5)');
select t.ok((select count(*) = 4 from campus.review_sessions where user_id = t.u(3))
            and (select planned = 12 from campus.review_sessions where user_id = t.u(3) and kind = 'daily' and day = t.today()),
            'יומן שהתקצר בדפדפן לא מוחק מפגשים שכבר נרשמו');
select t.put('campus:course:apollo:srs', jsonb_set(t.srs(4, jsonb_build_object(t.dn()::text, 1, t.dn(1)::text, 1), '[]'::jsonb), '{atoms,accel-def,lvl}', '1'));
select t.ok((t.tp(t.u(3), 'apollo-01/t1')).level = 3 and (t.tp(t.u(3), 'apollo-01/t1')).memory_level = 1,
            'רעיון שנשכח מוריד את הנושא חזרה ל"עבר", כמו באתר: הזיכרון הוא המצב של היום');

select t.put('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.dn()::text, 600, t.dn(1)::text, 1200, t.dn(-30)::text, 50), 'by', '{}'::jsonb));
select t.put('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.dn()::text, 900, t.dn(1)::text, 60)));
select t.ok((select seconds = 900 from campus.study_days where user_id = t.u(3) and day = t.today())
            and (select seconds = 1200 from campus.study_days where user_id = t.u(3) and day = t.today() - 1)
            and (select count(*) = 2 from campus.study_days where user_id = t.u(3)),
            'זמן לימוד ליום: נשמר הערך הגבוה, ויום מהעתיד (מצב הדגמה) לא נכנס');
select t.put('campus:course:apollo:last', '{"chapter":"apollo-02","t":1797241392691}');
select t.ok((select last_unit_id = 'apollo-02' and last_topic_id is null from campus.course_enrollments where user_id = t.u(3) and course_id = 'apollo'),
            'באיזו יחידה הלומד עצר נשמר בהרשמה לקורס');

-- ===============================================================
-- נתונים שבורים לא עוצרים את הסנכרון
-- ===============================================================
select t.put('campus:apollo-03:hist', '"garbage"');
select t.put('campus:apollo-03:read', '[1,2,3]');
select t.put('campus:apollo-03:done', '{"t1":"yes","zz":1}');
select t.put('campus:apollo-03:quiz:t1', '"1e999"');
select t.put('campus:apollo-03:exam', '{"score":"abc","day":-5,"passed":"maybe"}');
select t.put('campus:apollo-04:hist', '{"quiz:t1":[{"d":"x","s":2},{"d":99999999,"s":0.5},null,7,{"d":1,"s":"0.9"}],"exam":"no"}');
select t.put('campus:zz-99:done', '{"t1":1}');
select t.put('campus:course:nope:srs', '{"atoms":{"a":{"lvl":1}}}');
select t.put('campus:apollo-01:quiz:t1:extra', '1');
select t.ok((select count(*) = 9 from campus.user_state where key ~ '^campus:(apollo-0[34]|zz-99|course:nope|apollo-01:quiz:t1:extra)'),
            'ערכים שבורים ומפתחות לא מוכרים נשמרים בסנכרון כרגיל');
select t.ok((t.tp(t.u(3), 'apollo-03/t1')).level = 3
            and (select count(*) = 1 and bool_and(day = date '1970-01-02' and score = 0.9) from campus.assessment_attempts where user_id = t.u(3) and assessment_id = 'apollo-04/t1')
            and not exists (select 1 from campus.assessment_results where user_id = t.u(3) and assessment_id = 'apollo-03')
            and not exists (select 1 from campus.topic_progress where user_id = t.u(3) and topic_id like 'zz-99%'),
            'מה שאפשר להבין מהם נכנס לרשומה, והשאר מדולג');
reset role;
select t.ok((select count(*) = 0 from campus_private.learning_errors), 'ושום תקלת גזירה לא נרשמה');

-- תקלה אמיתית בגזירה (כאן: אילוץ זמני שנכשל) נרשמת, והסנכרון עצמו עובר
alter table campus.study_days add constraint t_break check (seconds < 3000);
select t.login(t.u(3));
select t.put('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.dn(2)::text, 5000)));
select t.ok((select value -> 'days' ->> t.dn(2)::text = '5000' from campus.user_state where user_id = t.u(3) and key = 'campus:course:apollo:time'),
            'תקלה בגזירה לא עוצרת את הסנכרון');
reset role;
select t.ok((select count(*) = 1 and bool_and(item = 'time:apollo:' and user_id = t.u(3) and message like '23514%') from campus_private.learning_errors),
            'והתקלה נרשמת עם מה שנכשל');
alter table campus.study_days drop constraint t_break;
delete from campus_private.learning_errors;

-- המתג: campus.settings learning_derive = false מכבה את הגזירה בלי מיגרציה
insert into campus.settings (key, value) values ('learning_derive', 'false');
select t.login(t.u(3));
select t.put('campus:apollo-05:done', '{"t1":1}');
select t.ok(not exists (select 1 from campus.topic_progress where user_id = t.u(3) and topic_id = 'apollo-05/t1'), 'כשהמתג כבוי, הסנכרון לא גוזר');
reset role;
delete from campus.settings where key = 'learning_derive';
select campus_private.learning_rebuild('apollo') as rb0 \gset
select t.ok((:'rb0'::jsonb ->> 'failed')::int = 0 and (t.tp(t.u(3), 'apollo-05/t1')).level = 3,
            'מילוי מחדש משלים את מה שסונכרן בזמן שהגזירה הייתה כבויה');

-- מילוי מחדש: אותה תוצאה, גם אחרי שהשורות הנגזרות נמחקו
create function t.fp() returns text language sql as $$
  select md5(string_agg(x, '|' order by x)) from (
    select 'tp' || topic_id || level || coalesce(read_share::text, '') || checks_seen || coalesce(first_try::text, '') || coalesce(quiz_best::text, '')
           || quiz_attempts || coalesce(memory_level::text, '') || status as x from campus.topic_progress where user_id = t.u(3)
    union all select 'at' || attempt_key || score || coalesce(right_count::text, '') || coalesce(breakdown::text, '') from campus.assessment_attempts where user_id = t.u(3)
    union all select 'ar' || assessment_id || coalesce(best_score::text, '') || coalesce(last_score::text, '') || passed || attempts from campus.assessment_results where user_id = t.u(3)
    union all select 'mi' || atom_id || level || coalesce(due_on::text, '') from campus.memory_items where user_id = t.u(3)
    union all select 'sd' || day || seconds from campus.study_days where user_id = t.u(3)
    union all select 'rs' || kind || day || seq from campus.review_sessions where user_id = t.u(3) and kind = 'daily') q
$$;
select t.fp() as fp1 \gset
select campus_private.learning_rebuild() as rb \gset
select t.ok(t.fp() = :'fp1' and (:'rb'::jsonb ->> 'failed')::int = 0, 'מילוי מחדש על רשומה קיימת לא משנה דבר');

-- ===============================================================
-- הרשאות: כל אחד את שלו, סגל בכיר את חניכי המחזור שלו, אף דפדפן לא כותב
-- ===============================================================
-- בוב מאושר למחזור (דרך בקשת הצטרפות), אליס גם
insert into campus.enrollments (id, user_id, cohort_id, status) values
  ('1e100000-0000-4000-8000-000000000003', t.u(3), '1c000000-0000-4000-8000-000000000001', 'requested'),
  ('1e100000-0000-4000-8000-000000000004', t.u(4), '1c000000-0000-4000-8000-000000000001', 'requested');
select t.ok(not exists (select 1 from campus.course_enrollments where user_id = t.u(4)), 'בקשה שעוד לא אושרה לא רושמת לקורס הדיגיטלי');
update campus.enrollments set status = 'approved', decided_at = now() where cohort_id = '1c000000-0000-4000-8000-000000000001';
select t.ok((select status = 'active' and source = 'cohort' and cohort_enrollment_id = '1e100000-0000-4000-8000-000000000004'
               from campus.course_enrollments where user_id = t.u(4) and course_id = 'apollo')
            and (select source = 'activity' and status = 'active' from campus.course_enrollments where user_id = t.u(3) and course_id = 'apollo'),
            'אישור למחזור פרונטלי רושם גם לקורס הדיגיטלי של אותו קורס, ולא דורס הרשמה קיימת');

select t.login(t.u(3));
select t.ok((select count(*) from campus.topic_progress) = (select count(*) from campus.topic_progress where user_id = t.u(3))
            and (select count(*) > 0 from campus.assessment_attempts) and (select count(*) > 0 from campus.assessment_results)
            and (select count(*) > 0 from campus.memory_items) and (select count(*) > 0 from campus.review_sessions)
            and (select count(*) > 0 from campus.study_days) and (select count(*) = 1 from campus.course_enrollments),
            'חניכה רואה את הרשומה שלה, ורק אותה');
select t.ok((select count(*) >= 2 from campus.courses) and (select count(*) >= 13 from campus.course_units) and (select count(*) >= 69 from campus.course_topics)
            and (select count(*) > 200 from campus.course_atoms) and (select count(*) >= 86 from campus.course_assessments),
            'חשבון מאושר קורא את הקטלוג');
select t.ok(t.denied($$insert into campus.course_enrollments (user_id, course_id) values ('1e000000-0000-4000-8000-000000000003', 'space2')$$)
            and t.denied($$update campus.course_enrollments set status = 'completed'$$)
            and t.denied($$delete from campus.course_enrollments$$),
            'אי אפשר להירשם, לסיים או למחוק הרשמה בכתיבה ישירה');
select t.ok(t.denied($$insert into campus.assessment_attempts (user_id, course_id, assessment_id, kind, attempt_key, score, passed) values ('1e000000-0000-4000-8000-000000000003', 'apollo', 'apollo-02', 'unit_exam', 'x', 1, true)$$)
            and t.denied($$update campus.assessment_attempts set score = 1$$) and t.denied($$delete from campus.assessment_attempts$$)
            and t.denied($$insert into campus.assessment_results (user_id, course_id, assessment_id, kind, best_score, passed) values ('1e000000-0000-4000-8000-000000000003', 'apollo', 'apollo-02', 'unit_exam', 1, true)$$)
            and t.denied($$update campus.assessment_results set best_score = 1, passed = true$$),
            'אי אפשר להמציא ניסיון מבחן או לשנות תוצאה');
select t.ok(t.denied($$update campus.memory_items set level = 6$$) and t.denied($$delete from campus.review_sessions$$)
            and t.denied($$insert into campus.study_days (user_id, course_id, day, seconds) values ('1e000000-0000-4000-8000-000000000003', 'apollo', current_date, 9)$$)
            and t.denied($$update campus.study_days set seconds = 9$$),
            'אי אפשר לשנות ישירות זיכרון, מפגשים או זמן לימוד');
select t.ok(t.denied($$update campus.courses set enroll_mode = 'open'$$) and t.denied($$insert into campus.courses (course_id, title) values ('hack', 'x')$$)
            and t.denied($$update campus.course_assessments set pass_mark = 0$$) and t.denied($$delete from campus.course_topics$$)
            and t.denied($$update campus.course_units set title = 'x'$$) and t.denied($$delete from campus.course_atoms$$),
            'אי אפשר לשנות את הקטלוג מהדפדפן');
select t.ok(t.denied($$select campus_private.catalog_apply('{"course":{"id":"h","title":"x"},"units":[]}'::jsonb)$$)
            and t.denied($$select campus_private.learning_rebuild()$$)
            and t.denied($$select campus_private.attempt_recorded(1)$$)
            and t.denied($$select campus_private.learning_topic_merge('1e000000-0000-4000-8000-000000000003', 'apollo', 'apollo-02', 'apollo-02/t1', 3, 1, 0, 1, 1, 1, 1, now(), 'apollo', now())$$)
            and t.denied($$select campus_private.learning_result_merge('1e000000-0000-4000-8000-000000000003', 'apollo', 'apollo-02', 1, 1, true, 1, current_date, now())$$)
            and t.denied($$select campus_private.learning_refresh_unit('1e000000-0000-4000-8000-000000000004', 'apollo', 'apollo-01')$$)
            and t.denied($$select * from campus_private.learning_errors$$),
            'פונקציות השרת של הרשומה סגורות לדפדפן');
-- יומן התשובות: דפדפן לא משייך תשובה לניסיון מבחן, ולא מציג את עצמו כשרת
insert into campus.review_log (client_event_id, course_id, topic_id, item_id, correct, attempt_id, engine, outcome, first_try, answer, unit_id, atom_id)
select gen_random_uuid(), 'apollo', 'apollo-01/t1', 'apollo-01/q-t1-z1', true, (select min(id) from campus.assessment_attempts), 'server', 'knew', true,
       '{"picked":2}', 'apollo-01', 'apollo-01/accel-def';
select t.ok((select attempt_id is null and engine is null and outcome = 'knew' and first_try and answer = '{"picked":2}' and unit_id = 'apollo-01'
               from campus.review_log where item_id = 'apollo-01/q-t1-z1'),
            'תשובה מהדפדפן נשמרת עם העמודות החדשות, בלי שיוך לניסיון ובלי תווית של שרת');
select t.ok(t.denied($$insert into campus.review_log (client_event_id, course_id, topic_id, item_id, correct, outcome) values (gen_random_uuid(), 'a', 't', 'q', true, 'perfect')$$),
            'ערך לא מוכר ב-outcome נדחה');

select t.login(t.u(4));
select t.ok((select count(*) = 0 from campus.topic_progress) and (select count(*) = 0 from campus.assessment_attempts)
            and (select count(*) = 0 from campus.assessment_results) and (select count(*) = 0 from campus.memory_items)
            and (select count(*) = 0 from campus.review_sessions) and (select count(*) = 0 from campus.study_days)
            and (select count(*) = 1 and bool_and(user_id = t.u(4)) from campus.course_enrollments),
            'חניך אחר לא רואה את הרשומה של אליס');
select t.ok(t.denied($$select campus.my_learning('apollo', '1e000000-0000-4000-8000-000000000003')$$), 'ולא יכול לבקש אותה');

select t.login(t.u(2));
select t.ok((select count(*) > 0 from campus.topic_progress where user_id = t.u(3)) and (select count(*) > 0 from campus.assessment_attempts where user_id = t.u(3))
            and (select count(*) > 0 from campus.assessment_results where user_id = t.u(3)) and (select count(*) > 0 from campus.memory_items where user_id = t.u(3))
            and (select count(*) > 0 from campus.review_sessions where user_id = t.u(3)) and (select count(*) > 0 from campus.study_days where user_id = t.u(3))
            and (select count(*) = 2 from campus.course_enrollments),
            'סגל בכיר רואה את הרשומה הדיגיטלית של חניכי המחזור שלו');
select t.ok((campus.my_learning('apollo', t.u(3)) -> 'units' -> 0 -> 'topics' -> 0 ->> 'level')::int = 3, 'וגם דרך הפונקציה');
select t.ok(t.denied($$select campus.my_learning('apollo', '1e000000-0000-4000-8000-000000000005')$$)
            and (select count(*) = 0 from campus.course_enrollments where user_id = t.u(5)),
            'אבל לא של מי שאינו חניך שלו');
select t.ok(t.denied($$select campus.admin_learning_status()$$) and t.denied($$select campus.admin_set_course('apollo', '{"enroll_mode":"staff"}')$$)
            and t.denied($$select campus.admin_set_course_enrollment('1e000000-0000-4000-8000-000000000005', 'apollo', 'active')$$),
            'פונקציות המנהל סגורות לסגל');

select t.login(t.u(6));
select t.ok((select count(*) = 0 from campus.courses) and (select count(*) = 0 from campus.course_topics) and (select count(*) = 0 from campus.course_enrollments)
            and t.denied($$select campus.my_courses()$$) and t.denied($$select campus.my_learning('apollo')$$) and t.denied($$select campus.enroll_course('apollo')$$),
            'חשבון שלא אושר לא רואה קטלוג, לא נרשם ולא מקבל רשומה');
reset role;
select set_config('request.jwt.claim.sub', '', true), set_config('role', 'anon', true);
select t.ok(t.denied($$select * from campus.courses$$) and t.denied($$select * from campus.assessment_attempts$$) and t.denied($$select campus.my_courses()$$),
            'אורח לא מחובר לא מגיע לכלום');
reset role;

-- ===============================================================
-- הפונקציות למשתמש: הקורסים שלי, הרשומה שלי, הרשמה ועזיבה
-- ===============================================================
select t.login(t.u(3));
create temp table mc as select campus.my_courses() as j;
grant select on mc to authenticated;
select t.ok((select jsonb_array_length(j) = (select count(*) from campus.courses where status = 'active') from mc)   -- אפולו, קורס הבדיקה zz, וכל קורס אמיתי שנפתח
            and (select (c ->> 'units')::int = 13 and (c ->> 'topics')::int = 69 and c -> 'enrollment' ->> 'status' = 'active'
                        and (c ->> 'topics_started')::int = 5 and (c ->> 'topics_read')::int = 4 and (c ->> 'topics_passed')::int = 3
                        and (c ->> 'topics_remembered')::int = 0 and (c ->> 'exams_passed')::int = 1 and (c ->> 'seconds')::int = 7100
                   from mc, jsonb_array_elements(j) c where c ->> 'course_id' = 'apollo')
            and (select c -> 'enrollment' = 'null'::jsonb and c ->> 'enroll_mode' = 'request' from mc, jsonb_array_elements(j) c where c ->> 'course_id' = 'zz'),
            'הקורסים שלי: כל קורס פעיל, מצב ההרשמה, ותקציר ההתקדמות');
create temp table ml as select campus.my_learning('apollo') as j;
grant select on ml to authenticated;
select t.ok((select jsonb_array_length(j -> 'units') = 13 and jsonb_array_length(j -> 'part_exams') = 4 and j ->> 'user_id' = t.u(3)::text from ml)
            and (select (x ->> 'level')::int = 3 and (x ->> 'quiz_best')::numeric = 1 and (x ->> 'quiz_attempts')::int = 3 and (x ->> 'read_share')::numeric = 0.84
                        and (x ->> 'atoms')::int = 6 and (x ->> 'checks')::int = 3 and (x ->> 'memory_level')::int = 1
                   from ml, jsonb_array_elements(j -> 'units' -> 0 -> 'topics') x where x ->> 'topic_id' = 'apollo-01/t1')
            and (select (j -> 'units' -> 0 -> 'exam' ->> 'best')::numeric = 0.8 and (j -> 'units' -> 0 -> 'exam' ->> 'passed')::boolean
                        and (j -> 'units' -> 0 -> 'exam' ->> 'attempts')::int = 2 from ml)
            and (select (j -> 'units' -> 1 -> 'topics' -> 0 ->> 'level')::int = 0 and j -> 'units' -> 1 -> 'exam' ->> 'best' is null from ml)
            and (select (j -> 'part_exams' -> 0 ->> 'best')::numeric = 0.9 and (j -> 'part_exams' -> 1 ->> 'attempts')::int = 0 from ml),
            'הרשומה שלי: כל יחידה עם הנושאים שלה ומבחן הפרק, ומבחני החלק');
select t.ok((select (j -> 'memory' ->> 'items')::int = 6 and (j -> 'memory' ->> 'due')::int = 0 and (j -> 'memory' -> 'levels' ->> '4')::int = 5
                    and (j -> 'time' ->> 'seconds')::int = 7100 and (j -> 'time' ->> 'seconds_7d')::int = 7100 and (j -> 'time' -> 'days' ->> t.today()::text)::int = 900
                    and jsonb_array_length(j -> 'sessions') = 4 and (j -> 'streak' ->> 'current')::int = 2 and j -> 'enrollment' ->> 'last_unit_id' = 'apollo-02'
               from ml),
            'הרשומה שלי: זיכרון, זמן לימוד, מפגשים אחרונים, רצף, ואיפה עצרתי');
select t.ok(t.denied($$select campus.my_learning('nope')$$), 'קורס שלא קיים מחזיר שגיאה');

-- carol: חשבון מאושר שאינו במחזור מתחיל קורס פתוח לבד
select t.login(t.u(5));
select t.ok((select c -> 'enrollment' = 'null'::jsonb from jsonb_array_elements(campus.my_courses()) c where c ->> 'course_id' = 'apollo'), 'לפני ההרשמה: אין הרשמה');
select campus.enroll_course('apollo') ->> 'status' as r \gset
select t.ok(:'r' = 'active' and (select source = 'self' and status = 'active' from campus.course_enrollments where user_id = t.u(5) and course_id = 'apollo'),
            'קורס פתוח: כל חשבון מאושר מתחיל לבד');
select campus.enroll_course('apollo') ->> 'status' as r \gset
select t.ok(:'r' = 'active' and (select count(*) = 1 from campus.course_enrollments where user_id = t.u(5)), 'הרשמה חוזרת לא מכפילה');
select t.ok(campus.enroll_course('zz') ->> 'status' = 'requested', 'קורס בבקשה: ההרשמה מחכה לאישור');
select campus.leave_course('apollo') ->> 'status' as r \gset
select t.ok(:'r' = 'left' and (select status = 'left' from campus.course_enrollments where user_id = t.u(5) and course_id = 'apollo'), 'אפשר לעזוב קורס, וההרשמה נשארת עם המצב "עזב"');
select campus.enroll_course('apollo') ->> 'status' as r \gset
select t.ok(:'r' = 'active', 'ואפשר לחזור אליו');
select t.ok(t.denied($$select campus.enroll_course('nope')$$) and t.denied($$select campus.leave_course('space2')$$), 'קורס שלא קיים או שלא נרשמתי אליו מחזיר שגיאה');
select t.put('campus:zz-01:read', '{"s1":1,"s2":1}');
select t.ok((select status = 'requested' from campus.course_enrollments where user_id = t.u(5) and course_id = 'zz')
            and (t.tp(t.u(5), 'zz-01/t1')).level = 2,
            'פעילות נרשמת גם כשההרשמה עוד מחכה, בלי לאשר אותה במקום המנהל');

-- ===============================================================
-- מנהל
-- ===============================================================
select t.login(t.u(1));
select campus.admin_set_course_enrollment(t.u(5), 'zz', 'active') ->> 'status' as r \gset
select t.ok(:'r' = 'active'
            and (select status = 'active' and decided_by = t.u(1) and decided_at is not null from campus.course_enrollments where user_id = t.u(5) and course_id = 'zz')
            and exists (select 1 from campus.audit_log where action = 'course_enrollment_set' and target_user = t.u(5) and actor = t.u(1)),
            'מנהל מאשר הרשמה, והפעולה נרשמת ביומן הביקורת');
select campus.admin_set_course_enrollment(t.u(5), 'apollo', 'removed') ->> 'status' as r \gset
select t.ok(:'r' = 'removed' and (select status = 'removed' from campus.course_enrollments where user_id = t.u(5) and course_id = 'apollo'), 'מנהל מסיר לומד מקורס');
select campus.admin_set_course('zz', '{"enroll_mode":"staff","status":"hidden","settings":{"grading":"practice","x":null}}') ->> 'enroll_mode' as r \gset
select t.ok(:'r' = 'staff'
            and (select status = 'hidden' and settings = '{"grading":"practice"}' from campus.courses where course_id = 'zz')
            and exists (select 1 from campus.audit_log where action = 'course_changed' and details ->> 'course_id' = 'zz'),
            'מנהל משנה את אופן ההרשמה, מסתיר קורס ומעדכן הגדרות');
select t.ok(t.denied($$select campus.admin_set_course('zz', '{"title":"x"}')$$) and t.denied($$select campus.admin_set_course('zz', '{"enroll_mode":"free"}')$$)
            and t.denied($$select campus.admin_set_course('nope', '{"status":"active"}')$$)
            and t.denied($$select campus.admin_set_course_enrollment('1e000000-0000-4000-8000-000000000005', 'zz', 'requested')$$)
            and t.denied($$select campus.admin_set_course_enrollment('1e000000-0000-4000-8000-0000000000ff', 'zz', 'active')$$),
            'ערכים לא מוכרים, קורס או משתמש שלא קיימים נדחים');
create temp table st as select campus.admin_learning_status() as j;
select t.ok((select (j ->> 'derive_on')::boolean and (j -> 'rows' ->> 'topic_progress')::int >= 6 and (j -> 'rows' ->> 'assessment_attempts')::int >= 6
                    and (j ->> 'unknown_unit_keys')::int = 1 and (j ->> 'errors_7d')::int = 0 and jsonb_array_length(j -> 'catalog') = (select count(*) from campus.courses)
               from st),
            'תמונת מצב למנהל: שורות בכל טבלה, מפתחות בלי יחידה בקטלוג, ותקלות');
select t.ok((select count(*) > 0 from campus.memory_items where user_id = t.u(3)) and (campus.my_learning('apollo', t.u(5)) ->> 'user_id') = t.u(5)::text,
            'מנהל רואה כל רשומה');
select t.login(t.u(5));
select t.ok(t.denied($$select campus.enroll_course('apollo')$$)
            and (select status = 'active' from campus.course_enrollments where user_id = t.u(5) and course_id = 'zz'),
            'מי שהוסר לא חוזר לבד, ומי שכבר רשום לקורס שהוסתר נשאר רשום');
select t.ok((select jsonb_array_length(campus.my_courses()) = (select count(*) from campus.courses where status = 'active') + 1), 'קורס מוסתר עדיין מופיע למי שרשום אליו');
select t.login(t.u(4));
select t.ok((select jsonb_array_length(campus.my_courses()) = (select count(*) from campus.courses where status = 'active')) and t.denied($$select campus.enroll_course('zz')$$), 'ולא מופיע למי שלא, וגם אי אפשר להירשם אליו');
reset role;

-- ===============================================================
-- ניסיון שנבדק בשרת (מה ששלב המבחנים יכתוב) נכנס לאותה רשומה
-- ===============================================================
insert into campus.assessment_attempts (user_id, course_id, assessment_id, kind, unit_id, topic_id, attempt_key, status, graded_by, engine, started_at, expires_at)
values (t.u(4), 'apollo', 'apollo-02/t1', 'topic_quiz', 'apollo-02', 'apollo-02/t1', 'srv-1', 'started', 'server', 'server', now(), now() + interval '30 minutes');
select t.ok(t.denied($$insert into campus.assessment_attempts (user_id, course_id, assessment_id, kind, attempt_key, status, graded_by, engine)
                       values ('1e000000-0000-4000-8000-000000000004', 'apollo', 'apollo-02/t1', 'topic_quiz', 'srv-2', 'started', 'server', 'server')$$),
            'ניסיון פתוח אחד לכל היותר למבחן שנבדק בשרת');
select campus_private.attempt_recorded((select id from campus.assessment_attempts where attempt_key = 'srv-1'));
select t.ok(not exists (select 1 from campus.topic_progress where user_id = t.u(4)), 'ניסיון שעוד לא הוגש לא משנה את הרשומה');
update campus.assessment_attempts set status = 'submitted', submitted_at = now(), right_count = 9, total = 10, score = 0.9, pass_mark = 0.8, passed = true,
       day = t.today(), item_ids = '{apollo-02/q-t1-z1,apollo-02/q-t1-z2}' where attempt_key = 'srv-1';
select campus_private.attempt_recorded((select id from campus.assessment_attempts where attempt_key = 'srv-1'));
select campus_private.attempt_recorded((select id from campus.assessment_attempts where attempt_key = 'srv-1'));
select t.ok((t.tp(t.u(4), 'apollo-02/t1')).level = 3 and (t.tp(t.u(4), 'apollo-02/t1')).quiz_best = 0.9 and (t.tp(t.u(4), 'apollo-02/t1')).quiz_attempts = 1
            and (t.tp(t.u(4), 'apollo-02/t1')).engines = '{server}' and (t.tp(t.u(4), 'apollo-02/t1')).quiz_passed_at is not null
            and (select best_score = 0.9 and passed and attempts = 1 from campus.assessment_results where user_id = t.u(4) and assessment_id = 'apollo-02/t1')
            and (select last_unit_id = 'apollo-02' and last_topic_id = 't1' from campus.course_enrollments where user_id = t.u(4) and course_id = 'apollo'),
            'ניסיון שהוגש ונבדק בשרת מעדכן את הנושא, את התוצאה ואת הפעילות, גם כשקוראים פעמיים');
insert into campus.review_log (user_id, client_event_id, course_id, topic_id, item_id, source, correct, attempt_id, unit_id, engine, answer)
select t.u(4), gen_random_uuid(), 'apollo', 'apollo-02/t1', 'apollo-02/q-t1-z1', 'quiz', true, id, 'apollo-02', 'server', '{"picked":1}'
  from campus.assessment_attempts where attempt_key = 'srv-1';
select t.ok((select count(*) = 1 from campus.review_log r join campus.assessment_attempts a on a.id = r.attempt_id where a.attempt_key = 'srv-1' and r.engine = 'server'),
            'פונקציה של השרת יכולה לשייך תשובה לניסיון');
-- אותו נושא גם מדפי הפרקים: שני המקורות מתמזגים לשורה אחת
select t.login(t.u(4));
select t.put('campus:apollo-02:quiz:t1', '0.6');
select t.put('campus:apollo-02:read', '{"t1-s1":1}');
select t.ok((t.tp(t.u(4), 'apollo-02/t1')).level = 3 and (t.tp(t.u(4), 'apollo-02/t1')).quiz_best = 0.9 and (t.tp(t.u(4), 'apollo-02/t1')).read_share > 0
            and (t.tp(t.u(4), 'apollo-02/t1')).engines = '{server,apollo}',
            'שני מקורות לאותו נושא מתמזגים לשורה אחת, והגבוה נשמר');
reset role;

-- ===============================================================
-- רצף: כמו באתר (campus/review.js)
-- ===============================================================
delete from campus.review_sessions where user_id = t.u(4);
select t.login(t.u(4));
select t.ok((campus.streak() ->> 'current')::int = 0 and (campus.streak() ->> 'freezes')::int = 1 and (campus.streak() ->> 'total_days')::int = 0
            and jsonb_array_length(campus.streak() -> 'days') = 35 and campus.streak() -> 'days' -> 34 ->> 'state' = 'before',
            'בלי מפגשים: רצף 0, הקפאה אחת, ו-35 ימים אחרונים לתצוגה');
reset role;
insert into campus.review_sessions (user_id, course_id, kind, day) values (t.u(4), 'apollo', 'daily', t.wd(1)), (t.u(4), 'apollo', 'daily', t.wd(2)), (t.u(4), 'apollo', 'daily', t.wd(3));
insert into campus.review_sessions (user_id, course_id, kind, day, seq) values (t.u(4), 'apollo', 'extra', t.wd(4), 1);
select t.ok((campus.streak(t.u(4)) ->> 'current')::int = 3 and (campus.streak(t.u(4)) ->> 'best')::int = 3 and (campus.streak(t.u(4)) ->> 'freezes')::int = 1
            and not (campus.streak(t.u(4)) ->> 'today_done')::boolean and (campus.streak(t.u(4)) ->> 'total_days')::int = 3,
            'שלושה ימי חול רצופים: רצף 3. שישי ושבת באמצע לא שוברים, תרגול נוסף לא נספר, והיום עוד לא שובר');
delete from campus.review_sessions where user_id = t.u(4) and kind = 'daily' and day = t.wd(2);
select t.ok((campus.streak(t.u(4)) ->> 'current')::int = 2 and (campus.streak(t.u(4)) ->> 'freezes')::int = 0
            and (select d ->> 'state' = 'frozen' from jsonb_array_elements(campus.streak(t.u(4)) -> 'days') d where (d ->> 'day')::date = t.wd(2)),
            'יום חול שהוחמץ משתמש בהקפאה, והרצף נמשך');
insert into campus.review_sessions (user_id, course_id, kind, day) values (t.u(4), 'apollo', 'daily', t.wd(5));
select t.ok((campus.streak(t.u(4)) ->> 'current')::int = 1 and (campus.streak(t.u(4)) ->> 'best')::int = 2 and (campus.streak(t.u(4)) ->> 'freezes')::int = 0
            and (select d ->> 'state' = 'missed' from jsonb_array_elements(campus.streak(t.u(4)) -> 'days') d where (d ->> 'day')::date = t.wd(2)),
            'יום חול שני שהוחמץ, בלי הקפאה: הרצף מתחיל מחדש, והשיא נשמר');
insert into campus.streak_pauses (user_id, from_date, until_date, reason) values (t.u(4), t.wd(2), t.wd(2), 'שטח');
select t.ok((campus.streak(t.u(4)) ->> 'current')::int = 3 and (campus.streak(t.u(4)) ->> 'best')::int = 3
            and (select d ->> 'state' = 'paused' from jsonb_array_elements(campus.streak(t.u(4)) -> 'days') d where (d ->> 'day')::date = t.wd(2)),
            'יום בהשהיה ("מצב שטח") לא שובר ולא משתמש בהקפאה');
insert into campus.review_sessions (user_id, course_id, kind, day) values (t.u(4), 'space2', 'daily', t.today());
select t.ok((campus.streak(t.u(4)) ->> 'current')::int = 4 and (campus.streak(t.u(4)) ->> 'today_done')::boolean
            and campus.streak(t.u(4)) -> 'days' -> 34 ->> 'state' = 'done',
            'מפגש יומי היום, גם בקורס אחר: רצף אחד לאדם');
delete from campus.review_sessions where user_id = t.u(4);
delete from campus.streak_pauses where user_id = t.u(4);
insert into campus.review_sessions (user_id, course_id, kind, day)
select t.u(4), 'apollo', 'daily', d::date from generate_series(t.today() - 7, t.today() - 1, interval '1 day') d;
select t.ok((campus.streak(t.u(4)) ->> 'current')::int = 7 and (campus.streak(t.u(4)) ->> 'freezes')::int = 2, 'שבעה ימים שנספרו מזכים בהקפאה שנייה (ולא יותר משתיים)');
select t.login(t.u(4));
select t.ok(t.denied($$select campus.streak('1e000000-0000-4000-8000-000000000003')$$), 'חניך לא רואה רצף של אחר');
reset role;

-- ===============================================================
-- גיבוי: הטבלאות החדשות נכנסות לעותק היומי, וחשבון שנמחק חוזר עם הרשומה שלו
-- ===============================================================
select t.ok((select count(*) = 13 from campus_private.backup_tables() b
              where b.tbl in ('campus.courses', 'campus.course_units', 'campus.course_topics', 'campus.course_atoms', 'campus.course_assessments',
                              'campus.course_enrollments', 'campus.topic_progress', 'campus.assessment_attempts', 'campus.assessment_results',
                              'campus.memory_items', 'campus.review_sessions', 'campus.study_days', 'campus_private.learning_errors')),
            'כל טבלאות הרשומה נמצאות ברשימת הגיבוי היומי');
select campus_private.backup_take('learning-test') as snap \gset
select t.fp() as fp2 \gset
delete from auth.users where id = t.u(3);
select t.ok(not exists (select 1 from campus.topic_progress where user_id = t.u(3)) and not exists (select 1 from campus.assessment_attempts where user_id = t.u(3))
            and not exists (select 1 from campus.memory_items where user_id = t.u(3)) and not exists (select 1 from campus.course_enrollments where user_id = t.u(3)),
            'מחיקת חשבון מוחקת את כל הרשומה שלו');
select campus_private.backup_restore(:snap, null, 'missing', t.u(3), true) as rs \gset
select t.ok(t.fp() = :'fp2' and (select count(*) = 1 from campus.course_enrollments where user_id = t.u(3))
            and (select count(*) = 4 from campus.review_sessions where user_id = t.u(3)),
            'החזרה מהעותק מחזירה את הרשומה בדיוק כפי שהייתה');

rollback;
\echo ALL LEARNING TESTS PASSED
