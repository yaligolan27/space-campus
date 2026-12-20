-- בדיקות המבחנים בשליטת הסגל (מיגרציה 20261220150000): רצות ב-CI אחרי כל המיגרציות ואחרי שמפתח התשובות נטען.
-- מבחן פרק ומבחן חלק נעולים לחניך במחזור עד שמנהל או מפקד בכיר פותחים אותם למחזור, בחלון זמן. ניסיון אחד בכל חלון.
-- מועד ב: המפקד האישי, מפקד בכיר או מנהל נותנים עוד ניסיון. הכול בתוך טרנזקציה שמתבטלת בסוף.
-- בתוך טרנזקציה now() לא זז, ולכן במקום לחכות מזיזים לאחור את שעת ההתחלה של ניסיון (כבעלים).
-- משתמשים: alice ו-bob חניכים במחזור א (המפקדים שלהם: cmda ו-cmdb), dave חניך במחזור ב, carol לומדת בקמפוס הדיגיטלי בלי מחזור,
-- lead מפקד בכיר במחזור א, admin מנהל.
\set ON_ERROR_STOP 1
begin;

create schema t;
grant usage on schema t to authenticated, anon;
create function t.ok(cond boolean, what text) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAILED: %', what; end if;
  raise notice 'ok: %', what;
end $$;
create function t.fails(cmd text, msg text default null) returns boolean language plpgsql as $$
begin
  execute cmd;
  return false;
exception when others then
  return msg is null or position(msg in sqlerrm) > 0;
end $$;
create function t.login(uid uuid) returns void language sql as $$
  select set_config('request.jwt.claim.sub', uid::text, true), set_config('role', 'authenticated', true);
$$;
create function t.u(n int) returns uuid language sql immutable as $$ select ('3e000000-0000-4000-8000-' || lpad(n::text, 12, '0'))::uuid $$;
create function t.answer(p_item text, p_v int, p_right boolean) returns jsonb language sql stable security definer as $$
  select case when it.qtype = 'mcq' then
           jsonb_build_object('choice', case when p_right then (it.forms -> p_v -> 'correct' ->> 0)::int
                                             else ((it.forms -> p_v -> 'correct' ->> 0)::int + 1) % (it.forms -> p_v ->> 'n')::int end)
         else jsonb_build_object('value', (it.forms -> p_v ->> 'answer')::numeric
                                          + case when p_right then 0 else 10 * (it.forms -> p_v ->> 'tol')::numeric + 1 end)
         end
    from campus_keys.items it where it.item_id = p_item and it.retired_at is null;
$$;
create function t.answers(p_start jsonb, k int) returns jsonb language sql stable as $$
  select coalesce(jsonb_object_agg(i.value ->> 'id', t.answer(i.value ->> 'id', (i.value ->> 'v')::int, i.ordinality <= k)), '{}')
    from jsonb_array_elements(p_start -> 'items') with ordinality i;
$$;
-- המצב של מבחן למשתמש, כמו שהשרת רואה אותו (רק לבדיקה)
create function t.gate(n int, p_assessment text) returns jsonb language sql stable security definer as $$
  select campus_private.exam_gate(t.u(n), p_assessment);
$$;
create function t.state(n int, p_assessment text) returns text language sql stable as $$ select t.gate(n, p_assessment) ->> 'state' $$;
-- מבחן אחד מתוך my_exams / staff_exams
create function t.pick(p jsonb, p_assessment text) returns jsonb language sql immutable as $$
  select e from jsonb_array_elements(p -> 'exams') e where e ->> 'assessment' = p_assessment;
$$;
create function t.person(p jsonb, n int) returns jsonb language sql immutable as $$
  select e from jsonb_array_elements(p) e where e ->> 'user' = t.u(n)::text;
$$;
create function t.enr(n int, c uuid) returns uuid language sql stable security definer as $$
  select id from campus.enrollments where user_id = t.u(n) and cohort_id = c;
$$;
-- מזיז לאחור את כל הניסיונות של משתמש במבחן (כאילו עברו כמה דקות)
create function t.backdate(n int, p_assessment text, p_by interval) returns void language sql security definer as $$
  update campus.assessment_attempts set started_at = started_at - p_by, created_at = created_at - p_by, submitted_at = submitted_at - p_by
   where user_id = t.u(n) and assessment_id = p_assessment;
$$;
create function t.q(sql text) returns boolean language plpgsql security definer as $$
declare r boolean;
begin
  execute sql into r;
  return r;
end $$;
grant execute on all functions in schema t to authenticated, anon;
create table t.s (k text primary key, v jsonb);
grant all on t.s to authenticated;

\set ca '''ce000000-0000-0000-0000-00000000000a'''
\set cb '''ce000000-0000-0000-0000-00000000000b'''

insert into campus.cohorts (id, name, course_id) values (:ca, 'מחזור בדיקה א', 'apollo'), (:cb, 'מחזור בדיקה ב', 'apollo');
insert into campus.invites (email, role, cohort_id) values
  ('ex-alice@example.com', 'student', null), ('ex-bob@example.com', 'student', null), ('ex-carol@example.com', 'student', null),
  ('ex-dave@example.com', 'student', null), ('ex-lead@example.com', 'student', null), ('ex-cmda@example.com', 'student', null),
  ('ex-cmdb@example.com', 'student', null), ('ex-admin@example.com', 'admin', null);
insert into auth.users (id, email, raw_user_meta_data) values
  (t.u(1), 'ex-alice@example.com', '{}'), (t.u(2), 'ex-bob@example.com', '{}'), (t.u(3), 'ex-carol@example.com', '{}'),
  (t.u(4), 'ex-dave@example.com', '{}'), (t.u(11), 'ex-lead@example.com', '{}'), (t.u(12), 'ex-cmda@example.com', '{}'),
  (t.u(13), 'ex-cmdb@example.com', '{}'), (t.u(10), 'ex-admin@example.com', '{}');
update campus.profiles set full_name = case id when t.u(1) then 'אליס בדיקה' when t.u(2) then 'בוב בדיקה' when t.u(12) then 'מפקדת א' else full_name end
 where id in (t.u(1), t.u(2), t.u(12));
insert into campus.course_staff (cohort_id, user_id, role) values (:ca, t.u(11), 'lead'), (:ca, t.u(12), 'commander'), (:ca, t.u(13), 'commander');
insert into campus.enrollments (user_id, cohort_id, status, commander_id) values
  (t.u(1), :ca, 'approved', t.u(12)), (t.u(2), :ca, 'approved', t.u(13)), (t.u(4), :cb, 'approved', null);
update campus.courses set settings = settings || '{"grading": {"topic_quiz": "client", "unit_exam": "server", "part_exam": "server"}}'
 where course_id = 'apollo';
select t.ok((select count(*) = 8 from campus.profiles where id in (t.u(1), t.u(2), t.u(3), t.u(4), t.u(10), t.u(11), t.u(12), t.u(13)) and status = 'active'),
            'הכנה: שמונה משתמשים פעילים');

-- ===============================================================
-- בלי השליטה: הכול כמו קודם
-- ===============================================================
select t.ok(t.state(1, 'apollo-01') = 'free' and t.state(1, 'apollo-p1') = 'free', 'בלי exam_control מבחן הפרק והחלק פתוחים כרגיל');
update campus.courses set settings = settings || '{"exam_control": true}' where course_id = 'apollo';

-- ===============================================================
-- החניך: הכול נעול עד שהסגל פותח
-- ===============================================================
select t.login(t.u(1));
insert into t.s values ('m1', campus.my_exams('apollo'));
select t.ok((select v ->> 'control' = 'true' and v ->> 'staff' = 'false' and v -> 'grading' ->> 'unit_exam' = 'server'
                    and v -> 'grading' ->> 'topic_quiz' = 'client' and jsonb_array_length(v -> 'exams') = 17
                    and (select count(*) = 13 from jsonb_array_elements(v -> 'exams') e where e ->> 'kind' = 'unit_exam')
                    and (select bool_and(e ->> 'state' = 'locked') from jsonb_array_elements(v -> 'exams') e)
                    and v -> 'exams' -> 0 ->> 'assessment' = 'apollo-01' and v -> 'exams' -> 13 ->> 'assessment' = 'apollo-p1'
               from t.s where k = 'm1'),
            'החניך רואה 13 מבחני פרק ו-4 מבחני חלק, כולם נעולים, לפי הסדר');
select t.ok(t.fails($$select campus.attempt_start('apollo-01')$$, 'exam_locked'), 'מבחן פרק נעול לא מתחיל');
select t.ok(t.fails($$select campus.attempt_start('apollo-p1')$$, 'exam_locked'), 'מבחן חלק נעול לא מתחיל');
select t.ok((campus.attempt_start('apollo-01/t1') ->> 'attempt') is not null, 'מבחן התרגול של נושא לא נעול');
select t.ok(t.fails($$select campus.staff_exams('ce000000-0000-0000-0000-00000000000a')$$, 'staff only')
            and t.fails($$select campus.staff_exam_people('ce000000-0000-0000-0000-00000000000a', 'apollo-01')$$, 'staff only')
            and t.fails($$select campus.staff_open_exam('ce000000-0000-0000-0000-00000000000a', 'apollo-01', now(), now() + interval '1 hour')$$, 'admin or lead only'),
            'חניך לא רואה ולא פותח מבחנים של המחזור');
select t.ok(t.fails($$select 1 from campus.exam_windows$$) and t.fails($$select 1 from campus.exam_retakes$$)
            and t.fails($$insert into campus.exam_windows (cohort_id, course_id, assessment_id, opens_at, closes_at)
                          values ('ce000000-0000-0000-0000-00000000000a', 'apollo', 'apollo-01', now(), now() + interval '1 day')$$),
            'הטבלאות סגורות: חניך לא קורא ולא פותח לעצמו');
reset role;

-- לומדת בקמפוס הדיגיטלי (בלי מחזור): אצלה זה מבחן תרגול
select t.login(t.u(3));
select t.ok((select bool_and(e ->> 'state' = 'free') from jsonb_array_elements(campus.my_exams('apollo') -> 'exams') e)
            and (campus.attempt_start('apollo-02') ->> 'attempt') is not null,
            'מי שלא במחזור לא נעול (הקמפוס הדיגיטלי)');
reset role;

-- הסגל לא נעול ולא נספר
select t.login(t.u(12));
select t.ok((select v ->> 'staff' = 'true' and (select bool_and(e ->> 'state' = 'free') from jsonb_array_elements(v -> 'exams') e)
               from (select campus.my_exams('apollo') v) x),
            'מפקד נכנס לכל מבחן בכל עת, כדי לראות אותו');
select t.ok(t.fails($$select campus.staff_open_exam('ce000000-0000-0000-0000-00000000000a', 'apollo-01', now(), now() + interval '1 hour')$$, 'admin or lead only'),
            'מפקד אישי לא פותח מבחן למחזור');
reset role;

-- ===============================================================
-- פתיחה: מפקד בכיר קובע חלון
-- ===============================================================
select t.login(t.u(11));
select t.ok(t.fails($$select campus.staff_open_exam('ce000000-0000-0000-0000-00000000000a', 'apollo-01', now() + interval '2 hours', now() + interval '1 hour')$$, 'after opens_at')
            and t.fails($$select campus.staff_open_exam('ce000000-0000-0000-0000-00000000000a', 'apollo-01', now() - interval '2 hours', now() - interval '1 hour')$$, 'in the past')
            and t.fails($$select campus.staff_open_exam('ce000000-0000-0000-0000-00000000000a', 'apollo-01', now(), now() + interval '61 days')$$, 'at most 60 days')
            and t.fails($$select campus.staff_open_exam('ce000000-0000-0000-0000-00000000000a', 'apollo-01/t1', now(), now() + interval '1 hour')$$, 'unknown_assessment')
            and t.fails($$select campus.staff_open_exam('ce000000-0000-0000-0000-00000000000b', 'apollo-01', now(), now() + interval '1 hour')$$, 'admin or lead only'),
            'חלון לא תקין נדחה, מבחן תרגול לא נפתח, ומפקד בכיר לא פותח במחזור אחר');
select campus.staff_open_exam(:ca, 'apollo-01', now() + interval '1 hour', now() + interval '3 hours');
reset role;
select t.ok(t.state(1, 'apollo-01') = 'scheduled' and t.state(2, 'apollo-01') = 'scheduled' and t.state(4, 'apollo-01') = 'locked',
            'מבחן שנקבע לשעה מאוחרת יותר: מתוזמן לחניכי המחזור, ונעול במחזור אחר');
select t.login(t.u(1));
select t.ok(t.fails($$select campus.attempt_start('apollo-01')$$, 'exam_scheduled'), 'מבחן מתוזמן לא מתחיל לפני הזמן');
reset role;

select t.login(t.u(11));
select campus.staff_open_exam(:ca, 'apollo-01', now() - interval '1 hour', now() + interval '2 hours');
insert into t.s values ('st1', campus.staff_exams(:ca));
select t.ok((select v ->> 'role' = 'lead' and v ->> 'can_open' = 'true' and (v ->> 'trainees')::int = 2
                    and t.pick(v, 'apollo-01') ->> 'window' = 'open' and (t.pick(v, 'apollo-01') ->> 'taken')::int = 0
                    and t.pick(v, 'apollo-02') ->> 'window' = 'none'
               from t.s where k = 'st1'),
            'מפקד בכיר רואה את המבחן פתוח, שני חניכים, אף אחד עוד לא נבחן');
reset role;
select t.ok(t.state(1, 'apollo-01') = 'open' and (t.gate(1, 'apollo-01') ->> 'allowed')::int = 1, 'אחרי הפתיחה: פתוח, ניסיון אחד');
select t.ok((select count(*) = 2 from campus.audit_log where action = 'exam_window_set' and actor = t.u(11)), 'כל פתיחה נרשמת ביומן');

select t.login(t.u(12));
select t.ok((select v ->> 'can_open' = 'false' and (v ->> 'trainees')::int = 1 from (select campus.staff_exams('ce000000-0000-0000-0000-00000000000a') v) x)
            and (select jsonb_array_length(v) = 1 and v -> 0 ->> 'user' = t.u(1)::text
                   from (select campus.staff_exam_people('ce000000-0000-0000-0000-00000000000a', 'apollo-01') v) x),
            'מפקד אישי רואה רק את החניכים שלו ולא יכול לפתוח');
reset role;

-- ===============================================================
-- ניסיון אחד
-- ===============================================================
select t.login(t.u(1));
insert into t.s values ('a1', campus.attempt_start('apollo-01'));
select t.ok((select (v ->> 'total')::int = 20 and v ->> 'resumed' = 'false' from t.s where k = 'a1'), 'החניך מתחיל את המבחן הפתוח');
select t.ok((select campus.attempt_start('apollo-01') ->> 'attempt' = v ->> 'attempt' from t.s where k = 'a1'),
            'כניסה חוזרת ממשיכה את אותו ניסיון ולא פותחת חדש');
select t.ok((select e ->> 'state' = 'used' and e ->> 'in_progress' = 'true' from (select t.pick(campus.my_exams('apollo'), 'apollo-01') e) x),
            'באמצע המבחן: הניסיון נספר, והדף יודע שיש מבחן להמשיך');
insert into t.s select 'r1', campus.attempt_submit((v ->> 'attempt')::bigint, t.answers(v, 10)) from t.s where k = 'a1';
select t.ok((select (v ->> 'score')::numeric = 0.5 and v ->> 'passed' = 'false' from t.s where k = 'r1'), 'הגשה: 10 מתוך 20, לא עבר');
select t.ok(t.fails($$select campus.attempt_start('apollo-01')$$, 'exam_used'), 'אחרי ההגשה אין ניסיון שני');
select t.ok((select e ->> 'state' = 'used' and e ->> 'in_progress' = 'false' and (e -> 'last' ->> 'score')::numeric = 0.5
               from (select t.pick(campus.my_exams('apollo'), 'apollo-01') e) x),
            'החניך רואה שנבחן ואת התוצאה');
reset role;

select t.login(t.u(11));
insert into t.s values ('pp1', campus.staff_exam_people(:ca, 'apollo-01'));
select t.ok((select jsonb_array_length(v) = 2 and t.person(v, 1) ->> 'state' = 'used' and (t.person(v, 1) -> 'last' ->> 'score')::numeric = 0.5
                    and t.person(v, 1) ->> 'name' = 'אליס בדיקה' and t.person(v, 2) ->> 'state' = 'open' and t.person(v, 2) -> 'last' = 'null'
                    and t.person(v, 1) -> 'retake' = 'null'
               from t.s where k = 'pp1'),
            'רשימת החניכים במבחן: מי נבחן, התוצאה, ומי עוד לא');
select t.ok((select (t.pick(v, 'apollo-01') ->> 'taken')::int = 1 and (t.pick(v, 'apollo-01') ->> 'passed')::int = 0
               from (select campus.staff_exams('ce000000-0000-0000-0000-00000000000a') v) x),
            'בסיכום המחזור: אחד נבחן, אף אחד עוד לא עבר');
reset role;

-- ===============================================================
-- מועד ב
-- ===============================================================
select t.login(t.u(13));
select t.ok(t.fails(format('select campus.staff_grant_retake(%L, %L)', t.enr(1, :ca), 'apollo-01'), 'not your trainee'),
            'מפקד של חניך אחר לא נותן מועד ב');
reset role;
select t.login(t.u(1));
select t.ok(t.fails(format('select campus.staff_grant_retake(%L, %L)', t.enr(1, :ca), 'apollo-01'), 'not your trainee'),
            'חניך לא נותן לעצמו מועד ב');
reset role;
select t.login(t.u(11));
select t.ok(t.fails(format('select campus.staff_grant_retake(%L, %L)', t.enr(2, :ca), 'apollo-01'), 'retake_not_needed: open'),
            'אין מועד ב למי שעוד לא נבחן');
reset role;
-- הניסיון הראשון היה לפני כמה דקות
select t.backdate(1, 'apollo-01', interval '10 minutes');
select t.login(t.u(12));
insert into t.s values ('g1', campus.staff_grant_retake(t.enr(1, :ca), 'apollo-01', 'היה חולה ביום המבחן'));
select t.ok((select (v ->> 'closes_at')::timestamptz = now() + interval '3 days' from t.s where k = 'g1'),
            'המפקד האישי נותן מועד ב, פתוח שלושה ימים כברירת מחדל');
select t.ok(t.fails(format('select campus.staff_grant_retake(%L, %L)', t.enr(1, :ca), 'apollo-01'), 'retake_not_needed: retake'),
            'מועד ב שני לא ניתן כשהראשון עוד לא נוצל');
select t.ok((select p ->> 'state' = 'retake' and p -> 'retake' ->> 'reason' = 'היה חולה ביום המבחן' and p -> 'retake' ->> 'by' = 'מפקדת א'
               from (select t.person(campus.staff_exam_people('ce000000-0000-0000-0000-00000000000a', 'apollo-01'), 1) p) x),
            'המפקד רואה את מועד ב, הסיבה ומי נתן');
reset role;
select t.ok((select (g ->> 'allowed')::int = 2 and (g ->> 'used')::int = 1 and (g ->> 'closes_at')::timestamptz = now() + interval '3 days'
               from (select t.gate(1, 'apollo-01') g) x)
            and (select count(*) = 1 from campus.audit_log where action = 'exam_retake_granted' and target_user = t.u(1)),
            'לחניך יש עכשיו ניסיון שני, בחלון של מועד ב, ונרשם ביומן');

-- ביטול לפני שהתחיל, ונתינה מחדש
select t.login(t.u(12));
select t.ok((select campus.staff_revoke_retake((v ->> 'retake')::bigint) ->> 'revoked' = 'true' from t.s where k = 'g1'), 'מועד ב שלא התחיל מתבטל');
reset role;
select t.ok(t.state(1, 'apollo-01') = 'used', 'אחרי הביטול: שוב בלי ניסיון');
select t.login(t.u(12));
insert into t.s values ('g2', campus.staff_grant_retake(t.enr(1, :ca), 'apollo-01', null, now() + interval '1 day'));
reset role;

select t.login(t.u(1));
select t.ok((select e ->> 'state' = 'retake' from (select t.pick(campus.my_exams('apollo'), 'apollo-01') e) x), 'החניך רואה שיש לו מועד ב');
insert into t.s values ('a2', campus.attempt_start('apollo-01'));
insert into t.s select 'r2', campus.attempt_submit((v ->> 'attempt')::bigint, t.answers(v, 16)) from t.s where k = 'a2';
select t.ok((select (v ->> 'score')::numeric = 0.8 and v ->> 'passed' = 'true' from t.s where k = 'r2'), 'מועד ב: 16 מתוך 20, עבר');
select t.ok(t.fails($$select campus.attempt_start('apollo-01')$$, 'exam_used'), 'אחרי מועד ב אין עוד ניסיון');
select t.ok((select (e -> 'last' ->> 'score')::numeric = 0.8 and (e ->> 'best')::numeric = 0.8
               from (select t.pick(campus.my_exams('apollo'), 'apollo-01') e) x),
            'התוצאה האחרונה והטובה ביותר מהשרת');
reset role;
select t.login(t.u(12));
select t.ok((select t.fails(format('select campus.staff_revoke_retake(%s)', v ->> 'retake'), 'retake_already_used') from t.s where k = 'g2'),
            'מועד ב שכבר נוצל לא מתבטל');
reset role;
select t.login(t.u(11));
select t.ok((select (t.pick(v, 'apollo-01') ->> 'taken')::int = 1 and (t.pick(v, 'apollo-01') ->> 'passed')::int = 1
                    and (t.pick(v, 'apollo-01') ->> 'retakes')::int = 1
               from (select campus.staff_exams('ce000000-0000-0000-0000-00000000000a') v) x),
            'בסיכום המחזור: אחד נבחן ועבר, עם מועד ב אחד');
reset role;

-- ===============================================================
-- סגירה ופתיחה מחדש
-- ===============================================================
select t.login(t.u(12));
select t.ok(t.fails($$select campus.staff_close_exam('ce000000-0000-0000-0000-00000000000a', 'apollo-01')$$, 'admin or lead only'), 'מפקד אישי לא סוגר מבחן');
reset role;
select t.login(t.u(11));
select campus.staff_close_exam(:ca, 'apollo-01');
reset role;
select t.ok(t.state(2, 'apollo-01') = 'closed', 'אחרי הסגירה: מי שלא נבחן רואה שהמבחן נסגר');
select t.login(t.u(2));
select t.ok(t.fails($$select campus.attempt_start('apollo-01')$$, 'exam_closed'), 'מבחן סגור לא מתחיל');
reset role;
-- מי שלא נבחן כי החלון נסגר (למשל היה חולה) מקבל מועד ב מהמפקד שלו
select t.login(t.u(13));
insert into t.s values ('g3', campus.staff_grant_retake(t.enr(2, :ca), 'apollo-01', 'לא היה ביום המבחן'));
reset role;
select t.ok(t.state(2, 'apollo-01') = 'retake', 'מועד ב למי שלא נבחן בחלון');
select t.login(t.u(2));
insert into t.s values ('b1', campus.attempt_start('apollo-01'));
select campus.attempt_submit((v ->> 'attempt')::bigint, t.answers(v, 14)) from t.s where k = 'b1';
select t.ok(t.fails($$select campus.attempt_start('apollo-01')$$, 'exam_used'), 'גם מועד ב כזה הוא ניסיון אחד');
reset role;
-- פתיחה מחדש (שעת פתיחה חדשה): כל המחזור מקבל ניסיון חדש, ומועד ב הקודם כבר לא נספר
select t.login(t.u(11));
select campus.staff_open_exam(:ca, 'apollo-01', now() + interval '1 minute', now() + interval '1 day');
reset role;
select t.ok((select g ->> 'state' = 'scheduled' and (g ->> 'used')::int = 0 and (g ->> 'allowed')::int = 1 from (select t.gate(1, 'apollo-01') g) x),
            'פתיחה מחדש נותנת לכל המחזור ניסיון חדש');
select t.login(t.u(11));
select campus.staff_close_exam(:ca, 'apollo-01');
reset role;
select t.ok(t.state(1, 'apollo-01') = 'locked' and t.q($$select count(*) = 0 from campus.exam_windows where assessment_id = 'apollo-01'
                                                            and cohort_id = 'ce000000-0000-0000-0000-00000000000a'$$),
            'סגירה של מבחן שעוד לא נפתח מבטלת אותו');

-- ===============================================================
-- מבחן חלק, מנהל, מחזור אחר, ניסיון שפג
-- ===============================================================
select t.login(t.u(11));
select campus.staff_open_exam(:ca, 'apollo-p1', now() - interval '5 minutes', now() + interval '1 day');
reset role;
select t.login(t.u(1));
select t.ok((campus.attempt_start('apollo-p1') ->> 'total')::int = 30, 'מבחן חלק פתוח מתחיל');
reset role;

select t.login(t.u(10));
select t.ok((select v ->> 'role' = 'admin' and v ->> 'can_open' = 'true' from (select campus.staff_exams('ce000000-0000-0000-0000-00000000000b') v) x),
            'מנהל רואה ופותח בכל מחזור');
select campus.staff_open_exam(:cb, 'apollo-01', now() - interval '1 hour', now() + interval '1 day');
reset role;
select t.ok(t.state(4, 'apollo-01') = 'open' and t.state(2, 'apollo-01') = 'locked', 'פתיחה במחזור ב לא פותחת את מחזור א');
select t.login(t.u(4));
insert into t.s values ('d1', campus.attempt_start('apollo-01'));
reset role;
-- הזמן של המבחן נגמר בלי הגשה (ועברו גם שתי דקות החסד): גם זה הניסיון היחיד
update campus.assessment_attempts set expires_at = now() - interval '5 minutes' where id = (select (v ->> 'attempt')::bigint from t.s where k = 'd1');
select t.login(t.u(4));
select t.ok(t.fails($$select campus.attempt_start('apollo-01')$$, 'exam_used'), 'ניסיון שהזמן שלו נגמר בלי הגשה נספר');
reset role;

-- ===============================================================
-- כיבוי השליטה, ומי שלא מחובר
-- ===============================================================
update campus.courses set settings = settings - 'exam_control' where course_id = 'apollo';
select t.ok(t.state(1, 'apollo-01') = 'free' and t.state(4, 'apollo-02') = 'free', 'בלי exam_control הכול חוזר להיות פתוח');
set local role anon;
select t.ok(t.fails($$select campus.my_exams('apollo')$$) and t.fails($$select campus.staff_exams('ce000000-0000-0000-0000-00000000000a')$$),
            'מי שלא מחובר לא קורא כלום');
reset role;

rollback;
\echo ALL EXAM CONTROL TESTS PASSED
