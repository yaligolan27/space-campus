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

-- ---------- חניכה: לומדת, מדווחת על תקלה, לא רואה את לוח הבקרה ----------
select t.login('d0000000-0000-0000-0000-000000000003');
insert into campus.review_log (client_event_id, course_id, topic_id, item_id, correct, response_ms)
  select gen_random_uuid(), 'apollo', 't1', 'q1', g % 3 <> 0, 4000 + g from generate_series(1, 6) g;
insert into campus.topic_progress (user_id, course_id, chapter_id, topic_id, status, quiz_passed_at, best_score)
  values ('d0000000-0000-0000-0000-000000000003', 'apollo', 'ch1', 't1', 'quiz_passed', now(), 80);
select campus.log_client_error('TypeError: x is undefined', 'page', '/site/apollo/ch1.html', 'at f (campus.js:1)', '{"topic":"t1"}');
select campus.log_client_error(repeat('א', 5000), 'sync');
select t.ok(t.denied($$select campus.admin_dashboard()$$), 'חניכה לא מקבלת את נתוני לוח הבקרה');
select t.ok(t.denied($$select campus.admin_health()$$), 'חניכה לא מקבלת את בריאות הבאקאנד');
select t.ok((select count(*) = 0 from campus.client_errors), 'חניכה לא קוראת את יומן התקלות');
select t.ok(t.denied($$insert into campus.client_errors (message) values ('fake')$$), 'אי אפשר לכתוב ליומן התקלות ישירות');
select t.ok(t.denied($$update campus.client_errors set message = 'x'$$), 'אי אפשר לשנות את יומן התקלות');
select t.ok(t.denied($$delete from campus.client_errors$$), 'אי אפשר למחוק מיומן התקלות');
reset role;

-- ---------- מדריך: רואה חניכים, אבל לוח הבקרה למנהלים בלבד ----------
select t.login('d0000000-0000-0000-0000-000000000002');
select t.ok(t.denied($$select campus.admin_dashboard()$$), 'מדריך לא מקבל את לוח הבקרה');
select t.ok(t.denied($$select campus.admin_health()$$), 'מדריך לא מקבל את בריאות הבאקאנד');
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
select t.ok(t.denied($$select campus.log_client_error('spam')$$), 'אורח לא כותב ליומן התקלות');
reset role;

-- ---------- מנהל ----------
select t.login('d0000000-0000-0000-0000-000000000001');
create temp table d as select campus.admin_dashboard(14) as j;
create temp table h as select campus.admin_health() as j;
select t.ok((select (j -> 'totals' ->> 'users')::int >= 4 from d), 'מנהל רואה את מספר המשתמשים');
select t.ok((select (j -> 'totals' ->> 'pending')::int >= 1 from d), 'מנהל רואה מי ממתין לאישור');
select t.ok((select (j -> 'totals' ->> 'active_today')::int >= 1 and (j -> 'totals' ->> 'reviews_7d')::int >= 6 from d), 'הפעילות של היום נספרת');
select t.ok((select jsonb_array_length(j -> 'daily') = 14 from d), 'שורה לכל יום, גם ימים ריקים');
select t.ok((select (j -> 'daily' -> 13 ->> 'reviews')::int >= 6 from d), 'היום האחרון בסדרה הוא היום');
select t.ok((select exists (select 1 from jsonb_array_elements(j -> 'hard_items') i where i ->> 'item_id' = 'q1' and (i ->> 'attempts')::int = 6) from d), 'שאלה עם 5 ניסיונות ומעלה מופיעה בשאלות הקשות');
select t.ok((select exists (select 1 from jsonb_array_elements(j -> 'topics') i where i ->> 'topic_id' = 't1' and (i ->> 'passed')::int = 1) from d), 'משפך הנושאים סופר מעבר בוחן');
select t.ok((select exists (select 1 from jsonb_array_elements(j -> 'learners') i where i ->> 'display_name' = 'אליס' and (i ->> 'streak_days')::int = 1 and i ->> 'cohort' = 'מחזור לוח בקרה') from d), 'טבלת הלומדים כוללת סטריק ומחזור');
select t.ok((select jsonb_array_length(j -> 'audit') >= 1 from d), 'שינויי הרשאות אחרונים מוצגים');
select t.ok((select (j -> 'errors' ->> 'last_24h')::int = 3 from h), 'התקלות שדווחו נספרות');
select t.ok((select (j -> 'errors' ->> 'users_affected_24h')::int = 2 from h), 'נספרים המשתמשים שנפגעו');
select t.ok((select max(char_length(message)) = 1000 from campus.client_errors), 'הודעת תקלה ארוכה מקוצצת');
select t.ok((select jsonb_array_length(j -> 'errors' -> 'daily') = 14 from h), 'סדרת תקלות יומית של 14 יום');
select t.ok((select exists (select 1 from jsonb_array_elements(j -> 'tables') i where i ->> 'table' = 'review_log' and (i ->> 'rows')::int >= 6) from h), 'גודל ומספר שורות לכל טבלה');
select t.ok((select (j -> 'checks' ->> 'users_without_profile')::int = 0 and (j -> 'checks' ->> 'reviews_in_future')::int = 0 from h), 'בדיקות השפיות תקינות על נתונים תקינים');
select t.ok((select j -> 'database' ->> 'size_bytes' is not null from h), 'נפח בסיס הנתונים מדווח');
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
