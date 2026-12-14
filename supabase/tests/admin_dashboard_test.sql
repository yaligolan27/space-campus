-- בדיקות ללוח הבקרה למפתחים: רק מנהל פעיל מקבל נתונים, ויומן התקלות נעול.
-- רץ ב-CI אחרי המיגרציות, בתוך טרנזקציה שמתבטלת בסוף.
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
grant execute on all functions in schema t to authenticated, anon;

insert into campus.cohorts (id, name) values ('c0000000-0000-0000-0000-0000000000d1', 'מחזור לוח בקרה');
insert into campus.invites (email, role, cohort_id) values
  ('dash-admin@example.com', 'admin', null),
  ('dash-teacher@example.com', 'instructor', null),
  ('dash-alice@example.com', 'student', 'c0000000-0000-0000-0000-0000000000d1');
insert into auth.users (id, email, raw_user_meta_data) values
  ('d0000000-0000-0000-0000-000000000001', 'dash-admin@example.com', '{"full_name":"מנהל"}'),
  ('d0000000-0000-0000-0000-000000000002', 'dash-teacher@example.com', '{}'),
  ('d0000000-0000-0000-0000-000000000003', 'dash-alice@example.com', '{"full_name":"אליס"}'),
  ('d0000000-0000-0000-0000-000000000004', 'dash-eve@example.com', '{}');

-- מפגש יומי שהושלם היום: ממנו נספר הרצף (הכללים ב-learning_test.sql)
insert into campus.review_sessions (user_id, course_id, kind, day)
  values ('d0000000-0000-0000-0000-000000000003', 'apollo', 'daily', (now() at time zone 'Asia/Jerusalem')::date);

-- ---------- חניכה: לומדת, מדווחת על תקלה, לא רואה את לוח הבקרה ----------
select t.login('d0000000-0000-0000-0000-000000000003');
insert into campus.review_log (client_event_id, course_id, topic_id, item_id, correct, response_ms)
  select gen_random_uuid(), 'apollo', 't1', 'q1', g % 3 <> 0, 4000 + g from generate_series(1, 6) g;
insert into campus.topic_progress (user_id, course_id, chapter_id, topic_id, status, quiz_passed_at, best_score)
  values ('d0000000-0000-0000-0000-000000000003', 'apollo', 'ch1', 't1', 'quiz_passed', now(), 80);
insert into campus.user_state (key, value) values
  ('campus:apollo-01:exam', '{"score":0.6,"best":0.85,"passed":true,"day":"2026-12-07"}'),   -- מבחן פרק
  ('campus:apollo-p1:exam', '{"score":80,"best":90,"passed":true}'),                          -- מבחן חלק, באחוזים
  ('campus:apollo-02:exam', '"garbage"'),                                                     -- ערך לא תקין: מתעלמים
  ('campus:apollo-01:pos', '{"t":"t1"}'),                                                     -- מפתח אחר: מתעלמים
  ('campus:course:apollo:act', '{"days":{}}'),
  ('campus:course:apollo:time', jsonb_build_object('days', jsonb_build_object(
     (((now() at time zone 'Asia/Jerusalem')::date - date '1970-01-01'))::text, 600)));          -- 10 דקות לימוד היום
select campus.log_client_error('TypeError: x is undefined', 'page', '/site/apollo/ch1.html', 'at f (campus.js:1)', '{"topic":"t1"}');
select campus.log_client_error(repeat('א', 5000), 'sync');
select t.ok(t.denied($$select campus.admin_dashboard()$$), 'חניכה לא מקבלת את נתוני לוח הבקרה');
select t.ok(t.denied($$select campus.admin_health()$$), 'חניכה לא מקבלת את בריאות הבאקאנד');
select t.ok(t.denied($$select campus.admin_user('d0000000-0000-0000-0000-000000000003')$$), 'חניכה לא מקבלת דף פרטים, גם לא על עצמה');
select t.ok(t.denied($$select campus.admin_exam_results()$$), 'חניכה לא מקבלת את ציוני המבחנים');
select t.ok(t.denied($$select campus.admin_structure()$$), 'חניכה לא מקבלת את מבנה הבאקאנד');
select t.ok((select count(*) = 0 from campus.client_errors), 'חניכה לא קוראת את יומן התקלות');
select t.ok(t.denied($$insert into campus.client_errors (message) values ('fake')$$), 'אי אפשר לכתוב ליומן התקלות ישירות');
select t.ok(t.denied($$update campus.client_errors set message = 'x'$$), 'אי אפשר לשנות את יומן התקלות');
select t.ok(t.denied($$delete from campus.client_errors$$), 'אי אפשר למחוק מיומן התקלות');
reset role;

-- ---------- מדריך: רואה חניכים, אבל לוח הבקרה למנהלים בלבד ----------
select t.login('d0000000-0000-0000-0000-000000000002');
select t.ok(t.denied($$select campus.admin_dashboard()$$), 'מדריך לא מקבל את לוח הבקרה');
select t.ok(t.denied($$select campus.admin_health()$$), 'מדריך לא מקבל את בריאות הבאקאנד');
select t.ok(t.denied($$select campus.admin_structure()$$), 'מדריך לא מקבל את מבנה הבאקאנד');
select t.ok(t.denied($$select campus.admin_user('d0000000-0000-0000-0000-000000000003')$$), 'מדריך לא מקבל את דף הפרטים של לוח הבקרה');
select t.ok((select count(*) = 0 from campus.client_errors), 'מדריך לא קורא את יומן התקלות');
reset role;

-- ---------- לא מוזמנת (ממתינה): יכולה לדווח על תקלה, לא יותר ----------
select t.login('d0000000-0000-0000-0000-000000000004');
select campus.log_client_error('login stuck', 'auth');
select t.ok(t.denied($$select campus.admin_dashboard()$$), 'משתמשת ממתינה לא מקבלת את לוח הבקרה');
reset role;

-- ---------- אורח לא מחובר ----------
set local role anon;
select t.ok(t.denied($$select campus.admin_dashboard()$$), 'אורח לא מקבל את לוח הבקרה');
select t.ok(t.denied($$select campus.admin_structure()$$), 'אורח לא מקבל את מבנה הבאקאנד');
select t.ok(t.denied($$select campus.log_client_error('spam')$$), 'אורח לא כותב ליומן התקלות');
reset role;

-- ---------- מנהל ----------
select t.login('d0000000-0000-0000-0000-000000000001');
create temp table d as select campus.admin_dashboard(14) as j;
create temp table h as select campus.admin_health() as j;
select t.ok((select (j -> 'totals' ->> 'users')::int >= 4 from d), 'מנהל רואה את מספר המשתמשים');
select t.ok((select (j -> 'totals' ->> 'unregistered')::int >= 1 from d), 'מנהל רואה מי נכנס עם Google ועוד לא השלים הרשמה');
select t.ok((select (j -> 'totals' ->> 'active_today')::int = 1 and (j -> 'totals' ->> 'minutes_7d')::int = 10 from d), 'הפעילות של היום נספרת מתוך זמן הלימוד שבחשבון');
select t.ok((select jsonb_array_length(j -> 'daily') = 14 from d), 'שורה לכל יום, גם ימים ריקים');
select t.ok((select (j -> 'daily' -> 13 ->> 'minutes')::int = 10 and (j -> 'daily' -> 13 ->> 'active_users')::int = 1 from d), 'היום האחרון בסדרה הוא היום');
select t.ok((select jsonb_array_length(j -> 'audit') >= 1 from d), 'שינויי הרשאות אחרונים מוצגים');
select t.ok((select j -> 'learners' is null and j -> 'exam_results' is null from d), 'פרטי החניכים כבר לא חוזרים מכאן: הם מגיעים לפי הרשאה מ-staff_course_stats');

-- ציוני מבחנים
create temp table x as select campus.admin_exam_results() as j;
select t.ok((select jsonb_array_length(j) = 2 from x), 'רק מפתחות של מבחנים עם ערך תקין נספרים כציון');
select t.ok((select exists (select 1 from jsonb_array_elements(j) i where i ->> 'exam_id' = 'apollo-01' and (i ->> 'best')::numeric = 0.85 and (i ->> 'score')::numeric = 0.6 and (i ->> 'passed')::boolean) from x), 'ציון מבחן פרק נקרא נכון');
select t.ok((select exists (select 1 from jsonb_array_elements(j) i where i ->> 'exam_id' = 'apollo-p1' and (i ->> 'best')::numeric = 0.9) from x), 'ציון באחוזים מנורמל ל-0 עד 1');

-- דף פרטים של משתמש
create temp table u as select campus.admin_user('d0000000-0000-0000-0000-000000000003') as j;
select t.ok((select j -> 'profile' ->> 'display_name' = 'אליס' and j -> 'profile' ->> 'cohort' = 'מחזור לוח בקרה' and j -> 'profile' ->> 'email' = 'dash-alice@example.com' from u), 'דף הפרטים כולל שם, מייל ומחזור');
select t.ok((select (j -> 'totals' ->> 'reviews_total')::int = 6 and (j -> 'totals' ->> 'active_days_30d')::int = 1 from u), 'דף הפרטים סופר את הפעילות של המשתמש');
select t.ok((select (j -> 'streak' ->> 'current')::int = 1 from u), 'דף הפרטים כולל את הרצף');
select t.ok((select jsonb_array_length(j -> 'daily') = 30 from u), 'פעילות יומית של 30 יום');
select t.ok((select jsonb_array_length(j -> 'exams') = 2 from u), 'דף הפרטים כולל את ציוני המבחנים של המשתמש');
select t.ok((select (j -> 'chapters' -> 0 ->> 'topics_passed')::int = 1 from u), 'דף הפרטים כולל התקדמות לפי פרק');
select t.ok((select j -> 'weak_items' -> 0 ->> 'item_id' = 'q1' from u), 'דף הפרטים מראה את השאלות שהמשתמש טועה בהן');
select t.ok((select jsonb_array_length(j -> 'errors') = 2 from u), 'דף הפרטים מראה תקלות שהמשתמש נתקל בהן');
select t.ok((select campus.admin_user('d0000000-0000-0000-0000-000000000004') -> 'streak' = 'null'::jsonb), 'דף פרטים של משתמש בלי פעילות עובד');
select t.ok(t.denied($$select campus.admin_user('d0000000-0000-0000-0000-0000000000ff')$$), 'משתמש שלא קיים מחזיר שגיאה');
select t.ok((select (j -> 'errors' ->> 'last_24h')::int = 3 from h), 'התקלות שדווחו נספרות');
select t.ok((select (j -> 'errors' ->> 'users_affected_24h')::int = 2 from h), 'נספרים המשתמשים שנפגעו');
select t.ok((select max(char_length(message)) = 1000 from campus.client_errors), 'הודעת תקלה ארוכה מקוצצת');
select t.ok((select jsonb_array_length(j -> 'errors' -> 'daily') = 14 from h), 'סדרת תקלות יומית של 14 יום');
select t.ok((select exists (select 1 from jsonb_array_elements(j -> 'tables') i where i ->> 'table' = 'review_log' and (i ->> 'rows')::int >= 6) from h), 'גודל ומספר שורות לכל טבלה');
select t.ok((select (j -> 'checks' ->> 'users_without_profile')::int = 0 and (j -> 'checks' ->> 'reviews_in_future')::int = 0 from h), 'בדיקות השפיות תקינות על נתונים תקינים');
select t.ok((select j -> 'database' ->> 'size_bytes' is not null from h), 'נפח בסיס הנתונים מדווח');

-- מבנה הבאקאנד: נקרא מבסיס הנתונים עצמו, בלי תוכן של טבלאות
create temp table st as select campus.admin_structure() as j;
select t.ok((select exists (select 1 from jsonb_array_elements(j -> 'tables') i where i ->> 'schema' = 'campus' and i ->> 'name' = 'profiles' and (i ->> 'rows')::int = 4 and (i ->> 'rls')::boolean) from st), 'מבנה: טבלה מדווחת עם מספר שורות ומצב נעילה');
select t.ok((select exists (select 1 from jsonb_array_elements(j -> 'tables') i where i ->> 'schema' = 'campus_private' and i ->> 'name' = 'geofences') from st), 'מבנה: גם הטבלאות הפנימיות מופיעות');
select t.ok((select not exists (select 1 from jsonb_array_elements(j -> 'tables') i where not (i ->> 'rls')::boolean) from st), 'מבנה: כל הטבלאות נעולות');
select t.ok((select exists (select 1 from jsonb_array_elements(j -> 'functions') i where i ->> 'name' = 'admin_structure' and (i ->> 'api')::boolean) from st), 'מבנה: הפונקציות שהאתר קורא להן מופיעות');
select t.ok((select jsonb_typeof(j -> 'migrations') = 'array' and j -> 'settings' ->> 'registration_mode' = 'open' and (j -> 'settings' ->> 'cohorts')::int = (select count(*) from campus.cohorts) and (j -> 'settings' ->> 'areas_set')::int = 0 from st), 'מבנה: עדכוני מבנה והגדרות עיקריות');
select t.ok((select j::text not like '%dash-alice%' and j::text not like '%אליס%' from st), 'מבנה: אין בו פרטים של אנשים');
reset role;

-- בלם ההצפה: אחרי 300 דיווחים בשעה מפסיקים לרשום
select t.login('d0000000-0000-0000-0000-000000000003');
select campus.log_client_error('flood ' || g) from generate_series(1, 400) g;
reset role;
select t.ok((select count(*) = 300 from campus.client_errors), 'בלם ההצפה עוצר ב-300 דיווחים בשעה');

-- מנהל חסום מאבד גישה מיד
update campus.profiles set status = 'blocked' where id = 'd0000000-0000-0000-0000-000000000001';
select t.login('d0000000-0000-0000-0000-000000000001');
select t.ok(t.denied($$select campus.admin_dashboard()$$), 'מנהל חסום מאבד את לוח הבקרה');
reset role;

rollback;
\echo ALL DASHBOARD TESTS PASSED
