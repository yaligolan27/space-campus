-- בדיקות לחיבור לוח הבקרה למערכת ההרשאות: סטטיסטיקת קורס לפי תפקיד, ותמונת השימוש מתוך ההתקדמות שבחשבונות.
-- רץ ב-CI אחרי המיגרציות, בתוך טרנזקציה שמתבטלת בסוף. כל השמות בדויים.
-- משתמשים: adm (מנהל), lead (סגל בכיר במחזור א), cmda + cmdb (מפקדים אישיים במחזור א), cmdo (מפקד במחזור ב בלבד),
--          t1 t2 (חניכים של cmda), t3 (של cmdb), t4 (בלי מפקד), o1 (חניך במחזור ב),
--          free (לומד רשום בלי מחזור, עם התקדמות), idle (רשום בלי מחזור ובלי התקדמות).
\set ON_ERROR_STOP 1
begin;

create schema t;
grant usage on schema t to authenticated, anon;
create function t.ok(cond boolean, what text) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAILED: %', what; end if;
  raise notice 'ok: %', what;
end $$;
-- מריץ פקודה ומחזיר את קוד השגיאה שלה, או 'ok' אם הצליחה
create function t.state(cmd text) returns text language plpgsql as $$
begin
  execute cmd;
  return 'ok';
exception when others then return sqlstate;
end $$;
create function t.login(uid uuid) returns void language sql as $$
  select set_config('request.jwt.claim.sub', uid::text, true), set_config('role', 'authenticated', true);
$$;
create function t.u(n text) returns uuid language sql immutable as $$
  select ('5c000000-0000-0000-0000-' || lpad(array_position(
    array['adm','lead','cmda','cmdb','cmdo','t1','t2','t3','t4','o1','free','idle'], n)::text, 12, '0'))::uuid;
$$;
create function t.signup(n text) returns void language sql as $$
  insert into auth.users (id, email, raw_user_meta_data) values (t.u(n), n || '@scope.example', jsonb_build_object('name', n));
$$;
-- מספר היום כמו שהדפדפן שומר אותו (ימים מאז 1970), ביחס להיום לפי שעון ישראל
create function t.day(back integer default 0) returns text language sql stable as $$
  select (((now() at time zone 'Asia/Jerusalem')::date - back) - date '1970-01-01')::text;
$$;
-- השמות של מי שחזר ב-people, ממוינים ומחוברים בפסיק
create function t.names(j jsonb) returns text language sql immutable as $$
  select coalesce(string_agg(p ->> 'name', ',' order by p ->> 'name'), '') from jsonb_array_elements(j -> 'people') p;
$$;
create function t.item(j jsonb, item text) returns jsonb language sql immutable as $$
  select i from jsonb_array_elements(j -> 'hard_items') i where i ->> 'item_id' = item limit 1;
$$;
grant execute on all functions in schema t to authenticated, anon;
revoke execute on function t.signup(text) from authenticated, anon;

\set c1 '''5c100000-0000-0000-0000-000000000001'''
\set c2 '''5c100000-0000-0000-0000-000000000002'''

insert into campus.cohorts (id, name, course_id) values (:c1, 'מחזור סקופ א', 'apollo'), (:c2, 'מחזור סקופ ב', 'apollo');
insert into campus.invites (email, role, cohort_id, staff_role) values
  ('adm@scope.example', 'admin', null, null),
  ('lead@scope.example', 'student', :c1, 'lead'),
  ('cmda@scope.example', 'student', :c1, 'commander'),
  ('cmdb@scope.example', 'student', :c1, 'commander'),
  ('cmdo@scope.example', 'student', :c2, 'commander'),
  ('t1@scope.example', 'student', :c1, null),
  ('t2@scope.example', 'student', :c1, null),
  ('t3@scope.example', 'student', :c1, null),
  ('t4@scope.example', 'student', :c1, null),
  ('o1@scope.example', 'student', :c2, null),
  ('free@scope.example', 'student', null, null),
  ('idle@scope.example', 'student', null, null);
select t.signup(n) from unnest(array['adm','lead','cmda','cmdb','cmdo','t1','t2','t3','t4','o1','free','idle']) n;
update campus.enrollments set commander_id = t.u('cmda') where user_id in (t.u('t1'), t.u('t2')) and cohort_id = :c1;
update campus.enrollments set commander_id = t.u('cmdb') where user_id = t.u('t3') and cohort_id = :c1;
select t.ok((select count(*) = 4 from campus.enrollments where cohort_id = :c1 and status = 'approved')
        and (select count(*) = 3 from campus.course_staff where cohort_id = :c1), 'הכנה: 4 חניכים מאושרים ו-3 אנשי סגל במחזור א');

-- ---------- ההתקדמות שהדפדפנים שמרו ----------
select t.login(t.u('t1'));
insert into campus.user_state (key, value) values
  ('campus:apollo-p1:exam', '{"score":0.8,"best":0.9,"passed":true,"day":"2026-12-08"}'),
  ('campus:apollo-01:exam', '{"score":0.8,"best":0.8,"passed":true}'),
  ('campus:apollo-01:first', '{"q1":1,"q2":0,"q3":0.5}'),
  ('campus:course:apollo:sum', '{"v":1,"read":0.5,"topics":[3,40],"ch":{"apollo-01":{"r":0.9,"p":3,"n":5,"q":0.8}},"t7":1800,"time":1800,"streak":2,"last":"2026-12-09"}'),
  ('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.day(0), 1200, t.day(1), 600)));
select t.ok(t.state($$select campus.staff_course_stats()$$) = '42501', 'חניך לא מקבל את סטטיסטיקת כל הלומדים');
select t.ok(t.state(format($$select campus.staff_course_stats(%L)$$, :c1)) = '42501', 'חניך לא מקבל את סטטיסטיקת המחזור שלו');
select t.ok(t.state($$select campus.admin_dashboard()$$) = '42501', 'חניך לא מקבל את תמונת השימוש');
reset role;

select t.login(t.u('t2'));
insert into campus.user_state (key, value) values
  ('campus:apollo-p1:exam', '{"score":0.6,"best":0.6,"passed":false}'),
  ('campus:apollo-01:first', '{"q1":1,"q2":0}'),
  ('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.day(9), 300)));
reset role;

select t.login(t.u('t3'));
insert into campus.user_state (key, value) values
  ('campus:apollo-p1:exam', '{"score":0.7,"best":0.7,"passed":true}'),
  ('campus:apollo-01:first', '{"q1":0,"q2":0,"bad":"x","nested":{"a":1},"big":7}'),
  ('campus:course:apollo:sum', '"garbage"'),
  ('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.day(0), 60, 'abc', 5, '20000', 'x', '99999999', 5, t.day(2), -4)));
reset role;

select t.login(t.u('t4'));
insert into campus.user_state (key, value) values
  ('campus:apollo-01:first', '{"q1":1,"q2":1}'),
  ('campus:apollo-02:first', '["not","an","object"]'),
  ('campus:course:apollo:time', '"garbage"'),
  ('campus:course:other:time', '{"days":"nope"}');
reset role;

select t.login(t.u('o1'));
insert into campus.user_state (key, value) values
  ('campus:apollo-p1:exam', '{"score":0.2,"best":0.2,"passed":false}'),
  ('campus:apollo-01:first', '{"q2":0}');
reset role;

select t.login(t.u('free'));
insert into campus.user_state (key, value) values
  ('campus:apollo-p1:exam', '{"score":1,"best":1,"passed":true}'),
  ('campus:apollo-01:first', '{"q2":0}'),
  ('campus:course:apollo:sum', '{"v":1,"read":0.2,"topics":[1,40],"ch":{},"t7":300,"time":300,"streak":1,"last":"2026-12-09"}'),
  ('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.day(0), 300)));
select t.ok(t.state($$select campus.staff_course_stats()$$) = '42501', 'לומד רשום בלי תפקיד לא מקבל סטטיסטיקה');
reset role;

-- גם סגל ומנהלים לומדים לפעמים: ההתקדמות שלהם לא נספרת כלומדים
select t.login(t.u('adm'));
insert into campus.user_state (key, value) values
  ('campus:apollo-p1:exam', '{"score":0.1,"best":0.1,"passed":false}'),
  ('campus:apollo-01:first', '{"q2":1}'),
  ('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.day(0), 999)));
reset role;
select t.login(t.u('lead'));
insert into campus.user_state (key, value) values
  ('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(t.day(0), 999)));
reset role;

-- ---------- אורח לא מחובר ----------
set local role anon;
select t.ok(t.state($$select campus.staff_course_stats()$$) = '42501', 'אורח לא מקבל סטטיסטיקה');
reset role;

-- ---------- מפקד אישי: רק החניכים שהוצמדו אליו ----------
select t.login(t.u('cmda'));
create temp table ca as select campus.staff_course_stats(:c1) as j;
select t.ok((select j ->> 'role' = 'commander' and j ->> 'course_id' = 'apollo' and j -> 'cohort' ->> 'name' = 'מחזור סקופ א' from ca), 'מפקד אישי מקבל את התפקיד ואת שם המחזור');
select t.ok((select t.names(j) = 't1,t2' from ca), 'מפקד אישי רואה רק את שני החניכים שלו');
select t.ok((select bool_and(p ->> 'enrollment_id' is not null) from ca, jsonb_array_elements(j -> 'people') p), 'לכל חניך יש מזהה הרשמה, לקישור לכרטיס שלו במערכת המפקדים');
select t.ok((select bool_and((p ->> 'joined_at')::timestamptz <= now()) from ca, jsonb_array_elements(j -> 'people') p), 'לכל חניך יש מועד הצטרפות');
select t.ok((select jsonb_array_length(j -> 'hard_items') = 0 from ca), 'שאלה מופיעה רק כשלפחות 3 מהחניכים שבטווח ענו עליה');
select t.ok((select jsonb_array_length(j -> 'cohorts') = 1 and j -> 'cohorts' -> 0 ->> 'role' = 'commander' and (j -> 'cohorts' -> 0 ->> 'trainees')::int = 2 from ca), 'רשימת המחזורים של מפקד: המחזור שלו בלבד, עם מספר החניכים שלו');
select t.ok((select (p -> 'summary' ->> 'read')::numeric = 0.5 and jsonb_array_length(p -> 'exams') = 2
               from ca, jsonb_array_elements(j -> 'people') p where p ->> 'name' = 't1'), 'ציוני המבחנים והסיכום של החניך מגיעים');
select t.ok((select exists (select 1 from jsonb_array_elements(p -> 'exams') e where e ->> 'exam_id' = 'apollo-p1' and (e ->> 'best')::numeric = 0.9 and (e ->> 'passed')::boolean)
               from ca, jsonb_array_elements(j -> 'people') p where p ->> 'name' = 't1'), 'ציון המבחן המסכם של חלק א נקרא נכון');
select t.ok(t.state($$select campus.staff_course_stats()$$) = '42501', 'מפקד אישי לא מקבל את כל הלומדים');
select t.ok(t.state(format($$select campus.staff_course_stats(%L)$$, :c2)) = '42501', 'מפקד אישי לא מקבל מחזור שהוא לא בסגל שלו');
select t.ok(t.state($$select campus.staff_course_stats('5c100000-0000-0000-0000-0000000000ff')$$) = '42501', 'מחזור שלא קיים נראה למפקד כמו מחזור בלי הרשאה');
select t.ok(t.state($$select campus.admin_dashboard()$$) = '42501', 'מפקד אישי לא מקבל את תמונת השימוש');
select t.ok(t.state($$select campus.admin_health()$$) = '42501', 'מפקד אישי לא מקבל את תקינות הבאקאנד');
reset role;

select t.login(t.u('cmdb'));
select t.ok(t.names(campus.staff_course_stats(:c1)) = 't3', 'מפקד אישי אחר רואה רק את החניך שלו');
select t.ok((select p -> 'summary' = 'null'::jsonb from jsonb_array_elements(campus.staff_course_stats(:c1) -> 'people') p), 'סיכום בצורה לא תקינה מוחזר ריק, בלי שגיאה');
reset role;

select t.login(t.u('cmdo'));
select t.ok(t.names(campus.staff_course_stats(:c2)) = '', 'מפקד במחזור ב בלי חניכים מוצמדים מקבל רשימה ריקה');
select t.ok(t.state(format($$select campus.staff_course_stats(%L)$$, :c1)) = '42501', 'מפקד ממחזור ב לא רואה את מחזור א');
reset role;

-- ---------- סגל בכיר: כל המחזור ----------
select t.login(t.u('lead'));
create temp table cl as select campus.staff_course_stats(:c1) as j;
select t.ok((select j ->> 'role' = 'lead' and t.names(j) = 't1,t2,t3,t4' from cl), 'סגל בכיר רואה את כל חניכי המחזור, ורק אותם');
select t.ok((select (t.item(j, 'q2') ->> 'learners')::int = 4 and (t.item(j, 'q2') ->> 'score')::numeric = 0.25 and t.item(j, 'q2') ->> 'chapter_id' = 'apollo-01' from cl), 'שאלה קשה: 4 ענו, רבע הצליחו בניסיון הראשון');
select t.ok((select j -> 'hard_items' -> 0 ->> 'item_id' = 'q2' and (t.item(j, 'q1') ->> 'score')::numeric = 0.75 from cl), 'השאלות ממוינות מהקשה לקלה');
select t.ok((select t.item(j, 'q3') is null and t.item(j, 'bad') is null and t.item(j, 'nested') is null and t.item(j, 'big') is null from cl), 'שאלה עם פחות מ-3 עונים וערכים לא תקינים לא נספרים');
select t.ok(t.state($$select campus.staff_course_stats()$$) = '42501', 'סגל בכיר לא מקבל את כל הלומדים');
select t.ok(t.state(format($$select campus.staff_course_stats(%L)$$, :c2)) = '42501', 'סגל בכיר של מחזור א לא רואה את מחזור ב');
select t.ok(t.state($$select campus.admin_dashboard()$$) = '42501', 'סגל בכיר לא מקבל את תמונת השימוש');
reset role;

-- ---------- מנהל: מחזור, או כל הלומדים ----------
select t.login(t.u('adm'));
create temp table a1 as select campus.staff_course_stats(:c1) as j;
create temp table aa as select campus.staff_course_stats() as j;
create temp table d as select campus.admin_dashboard(14) as j;
select t.ok((select j ->> 'role' = 'admin' and t.names(j) = 't1,t2,t3,t4' from a1), 'מנהל רואה את כל חניכי המחזור');
select t.ok((select t.names(j) = 'free,o1,t1,t2,t3,t4' and j -> 'cohort' = 'null'::jsonb from aa), 'כל הלומדים: חניכי כל המחזורים ולומד רשום עם התקדמות, בלי סגל, מנהלים ומי שלא התחיל');
select t.ok((select p ->> 'enrollment_id' is null from aa, jsonb_array_elements(j -> 'people') p where p ->> 'name' = 'free'), 'ללומד בלי מחזור אין מזהה הרשמה');
select t.ok((select (t.item(j, 'q2') ->> 'learners')::int = 6 and (t.item(j, 'q2') ->> 'score')::numeric = 0.167 from aa), 'השאלות הקשות של כל הלומדים לא כוללות תשובות של סגל ומנהלים');
select t.ok((select count(*) >= 2 and bool_and(c ->> 'role' = 'admin') from aa, jsonb_array_elements(j -> 'cohorts') c), 'מנהל יכול לבחור כל מחזור');
select t.ok((select (c ->> 'trainees')::int = 4 from aa, jsonb_array_elements(j -> 'cohorts') c where c ->> 'name' = 'מחזור סקופ א'), 'מספר החניכים במחזור');
select t.ok(t.state($$select campus.staff_course_stats('5c100000-0000-0000-0000-0000000000ff')$$) = '22023', 'מחזור שלא קיים מחזיר למנהל שגיאה ברורה');
select t.ok(t.state($$select campus.staff_course_stats(null, 'Bad Course!')$$) = '22023', 'מזהה קורס לא תקין נדחה');
select t.ok(t.names(campus.staff_course_stats(null, 'other')) = '', 'קורס בלי לומדים מחזיר רשימה ריקה');

-- תמונת השימוש: מתוך זמן הלימוד שנשמר בחשבונות
select t.ok((select (j -> 'totals' ->> 'users')::int >= 12 and (j -> 'totals' ->> 'learners')::int = 7 and (j -> 'totals' ->> 'admins')::int >= 1
               and (j -> 'totals' ->> 'staff')::int = 4 and (j -> 'totals' ->> 'trainees')::int = 5 from d), 'חשבונות: לומדים, סגל, מנהלים וחניכים מאושרים');
select t.ok((select (j -> 'totals' ->> 'active_today')::int = 3 and (j -> 'totals' ->> 'active_7d')::int = 3 from d), 'פעילים היום ובשבוע: רק לומדים עם זמן לימוד, בלי סגל ומנהלים');
select t.ok((select (j -> 'totals' ->> 'active_prev_7d')::int = 1 and (j -> 'totals' ->> 'retained_7d')::int = 0 and (j -> 'totals' ->> 'active_30d')::int = 4 from d), 'השבוע הקודם, מי שחזר, ו-30 יום');
select t.ok((select (j -> 'totals' ->> 'minutes_7d')::int = 36 and (j -> 'totals' ->> 'minutes_prev_7d')::int = 5 from d), 'דקות הלימוד מסוכמות, וערכים לא תקינים לא נספרים');
select t.ok((select jsonb_array_length(j -> 'daily') = 14 and (j -> 'daily' -> 13 ->> 'active_users')::int = 3 and (j -> 'daily' -> 13 ->> 'minutes')::int = 26
               and (j -> 'daily' -> 12 ->> 'active_users')::int = 1 and (j -> 'daily' -> 12 ->> 'minutes')::int = 10 from d), 'שורה לכל יום, והיום האחרון הוא היום');
select t.ok((select (j -> 'totals' ->> 'synced_users')::int = 6 and j -> 'totals' ->> 'last_sync' is not null from d), 'כמה לומדים סנכרנו התקדמות לחשבון');
select t.ok((select j -> 'totals' ->> 'registration_mode' = 'open' and (j -> 'totals' ->> 'requests')::int = 0 from d), 'מצב ההרשמה ובקשות ההצטרפות הפתוחות');
select t.ok((select jsonb_array_length(j -> 'audit') >= 1 from d), 'יומן הביקורת מוצג');
reset role;

-- ---------- שינויים במערכת המפקדים משתקפים מיד ----------
update campus.enrollments set status = 'removed' where user_id = t.u('t4') and cohort_id = :c1;
update campus.enrollments set commander_id = t.u('cmdb') where user_id = t.u('t2') and cohort_id = :c1;
select t.login(t.u('lead'));
select t.ok(t.names(campus.staff_course_stats(:c1)) = 't1,t2,t3', 'חניך שהוסר מהמחזור יוצא מהסטטיסטיקה');
reset role;
select t.login(t.u('cmda'));
select t.ok(t.names(campus.staff_course_stats(:c1)) = 't1', 'חניך שהועבר למפקד אחר נעלם מהמפקד הקודם');
reset role;
select t.login(t.u('cmdb'));
select t.ok(t.names(campus.staff_course_stats(:c1)) = 't2,t3', 'והוא מופיע אצל המפקד החדש');
reset role;

delete from campus.course_staff where user_id = t.u('cmdb') and cohort_id = :c1;
select t.login(t.u('cmdb'));
select t.ok(t.state(format($$select campus.staff_course_stats(%L)$$, :c1)) = '42501', 'מי שהוסר מהסגל מאבד את הגישה');
reset role;

update campus.profiles set status = 'blocked' where id = t.u('cmda');
select t.login(t.u('cmda'));
select t.ok(t.state(format($$select campus.staff_course_stats(%L)$$, :c1)) = '42501', 'מפקד חסום מאבד את הגישה');
reset role;

rollback;
\echo ALL DASHBOARD SCOPE TESTS PASSED
