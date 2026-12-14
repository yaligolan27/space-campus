-- בדיקות הרשאה: רצות ב-CI אחרי כל המיגרציות. כל כישלון עוצר את הבדיקה עם שגיאה.
-- משתמשים: admin (מוזמן כמנהל), teacher (מדריך, ובהמשך סגל בכיר של המחזור), alice + bob (חניכים), eve (לא מוזמנת).
\set ON_ERROR_STOP 1
begin;

create schema t;
grant usage on schema t to authenticated, anon;
create function t.ok(cond boolean, what text) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAILED: %', what; end if;
  raise notice 'ok: %', what;
end $$;
-- מריץ פקודה ומחזיר true אם היא נכשלה (או לא השפיעה על אף שורה)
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

-- הזמנות (כמנהל מערכת, לפני שיש משתמשים)
insert into campus.cohorts (id, name) values ('c0000000-0000-0000-0000-000000000001', 'מחזור בדיקה');
insert into campus.invites (email, role, cohort_id) values
  ('admin@example.com', 'admin', null),
  ('teacher@example.com', 'instructor', null),
  ('alice@example.com', 'student', 'c0000000-0000-0000-0000-000000000001'),
  ('bob@example.com', 'student', 'c0000000-0000-0000-0000-000000000001');

insert into auth.users (id, email, raw_user_meta_data) values
  ('a0000000-0000-0000-0000-000000000001', 'Admin@Example.com', '{"full_name":"מנהלת"}'),
  ('a0000000-0000-0000-0000-000000000002', 'teacher@example.com', '{"name":"מדריך"}'),
  ('a0000000-0000-0000-0000-000000000003', 'alice@example.com', '{}'),
  ('a0000000-0000-0000-0000-000000000004', 'bob@example.com', '{}'),
  ('a0000000-0000-0000-0000-000000000005', 'eve@example.com', '{}');

select t.ok((select role = 'admin' and status = 'active' from campus.profiles where email = 'admin@example.com'), 'מוזמן כמנהל נכנס כמנהל פעיל (גם כשהמייל באותיות גדולות)');
select t.ok((select status = 'active' and cohort_id is not null from campus.profiles where email = 'alice@example.com'), 'חניכה מוזמנת פעילה ומשויכת למחזור');
select t.ok((select status = 'pending' and role = 'student' from campus.profiles where email = 'eve@example.com'), 'מי שלא הוזמן נשאר ממתין');
select t.ok((select display_name = 'מנהלת' from campus.profiles where email = 'admin@example.com'), 'השם נלקח מחשבון Google');

-- ---------- alice ----------
select t.login('a0000000-0000-0000-0000-000000000003');
insert into campus.review_log (client_event_id, course_id, topic_id, item_id, correct)
  select gen_random_uuid(), 'apollo', 't1', 'q' || g, true from generate_series(1, 3) g;
insert into campus.topic_progress (user_id, course_id, chapter_id, topic_id, status)
  values ('a0000000-0000-0000-0000-000000000003', 'apollo', 'ch1', 't1', 'in_progress');
insert into campus.user_state (key, value) values ('campus:ch1:pos', '{"t":"t1"}');
select t.ok((select count(*) = 3 from campus.review_log), 'חניכה כותבת ורואה את החזרות שלה');
select t.ok((campus.streak() ->> 'current')::int = 0 and not (campus.streak() ->> 'today_done')::boolean, 'שליפות בלי מפגש יומי שלם עוד לא נספרות לרצף');
-- המפגש היומי הושלם: הדפדפן מסנכרן את מצב החזרות, והשרת גוזר ממנו את המפגש (כמו באתר)
insert into campus.user_state (key, value) values ('campus:course:apollo:srs',
  jsonb_build_object('v', 1, 'atoms', '{}'::jsonb, 'log', '[]'::jsonb,
                     'days', jsonb_build_object(((now() at time zone 'Asia/Jerusalem')::date - date '1970-01-01')::text, 1)));
select t.ok((campus.streak() ->> 'current')::int = 1 and (campus.streak() ->> 'today_done')::boolean, 'מפגש יומי שהושלם היום = רצף של יום אחד');
select t.ok(t.denied($$insert into campus.review_sessions (user_id, course_id, kind, day) values ('a0000000-0000-0000-0000-000000000003', 'apollo', 'daily', current_date - 1)$$), 'אי אפשר לרשום מפגש ישירות');
select t.ok(t.denied($$insert into campus.review_log (user_id, client_event_id, course_id, topic_id, item_id, correct, reviewed_at) values ('a0000000-0000-0000-0000-000000000003', gen_random_uuid(), 'a', 't', 'q', true, now() + interval '2 days')$$), 'אי אפשר לרשום חזרה מהעתיד');
select t.ok(t.denied($$insert into campus.review_log (client_event_id, course_id, topic_id, item_id, correct, reviewed_at) values (gen_random_uuid(), 'a', 't', 'q', true, now() - interval '90 days')$$), 'אי אפשר להמציא היסטוריה ישנה');
select t.ok(t.denied($$update campus.review_log set correct = false$$), 'אי אפשר לשנות את יומן החזרות');
select t.ok(t.denied($$delete from campus.review_log$$), 'אי אפשר למחוק מיומן החזרות');
select t.ok(t.denied($$update campus.profiles set role = 'admin' where id = 'a0000000-0000-0000-0000-000000000003'$$), 'חניכה לא יכולה להפוך את עצמה למנהלת');
select t.ok(t.denied($$update campus.profiles set display_name = 'x' where id = 'a0000000-0000-0000-0000-000000000004'$$), 'חניכה לא יכולה לערוך פרופיל של אחר');
select t.ok(not t.denied($$update campus.profiles set display_name = 'אליס' where id = 'a0000000-0000-0000-0000-000000000003'$$), 'חניכה כן יכולה לשנות את השם שלה');
select t.ok((select count(*) = 1 from campus.profiles), 'חניכה רואה רק את הפרופיל שלה');
select t.ok(t.denied($$insert into campus.invites (email) values ('friend@example.com')$$), 'חניכה לא יכולה להזמין אנשים');
select t.ok((select count(*) = 0 from campus.invites), 'חניכה לא רואה את רשימת המוזמנים');
select t.ok((select count(*) = 0 from campus.audit_log), 'חניכה לא רואה את יומן הביקורת');
select t.ok(t.denied($$insert into campus.audit_log (action) values ('fake')$$), 'אי אפשר לכתוב ליומן הביקורת');
select t.ok(t.denied($$insert into campus.streaks (user_id, current_days) values ('a0000000-0000-0000-0000-000000000003', 999)$$), 'אי אפשר לזייף סטריק');
select t.ok(t.denied($$select campus.streak('a0000000-0000-0000-0000-000000000004')$$), 'חניכה לא יכולה לראות סטריק של אחר');
select t.ok(t.denied($$select * from campus_meta.applied_migrations$$), 'טבלאות הפריסה חסומות');
reset role;

-- ---------- bob ----------
select t.login('a0000000-0000-0000-0000-000000000004');
select t.ok((select count(*) = 0 from campus.review_log), 'חניך לא רואה חזרות של חניכה אחרת');
select t.ok((select count(*) = 0 from campus.topic_progress), 'חניך לא רואה התקדמות של אחרת');
select t.ok((select count(*) = 0 from campus.user_state), 'חניך לא רואה מצב למידה של אחרת');
select t.ok(t.denied($$insert into campus.review_log (user_id, client_event_id, course_id, topic_id, item_id, correct) values ('a0000000-0000-0000-0000-000000000003', gen_random_uuid(), 'a', 't', 'forged', true)$$)
            or (select count(*) = 0 from campus.review_log r where r.item_id = 'forged' and r.user_id <> 'a0000000-0000-0000-0000-000000000004'),
            'חניך לא יכול לרשום חזרה בשם מישהי אחרת');
select t.ok(t.denied($$update campus.topic_progress set status = 'mastered'$$), 'חניך לא יכול לשנות התקדמות של אחרת');
reset role;
select t.ok((select count(*) = 0 from campus.review_log where user_id = 'a0000000-0000-0000-0000-000000000003' and item_id = 'forged'), 'שום חזרה מזויפת לא נרשמה על שם אליס');

-- ---------- eve (ממתינה) ----------
select t.login('a0000000-0000-0000-0000-000000000005');
select t.ok((select count(*) = 1 and bool_and(status = 'pending') from campus.profiles), 'ממתינה רואה רק שהיא ממתינה');
select t.ok(t.denied($$insert into campus.review_log (client_event_id, course_id, topic_id, item_id, correct) values (gen_random_uuid(), 'a', 't', 'q', true)$$), 'ממתינה לא יכולה לכתוב נתונים');
select t.ok((select count(*) = 0 from campus.cohorts), 'ממתינה לא רואה מחזורים');
select t.ok(t.denied($$update campus.profiles set status = 'active'$$), 'ממתינה לא יכולה לאשר את עצמה');
select t.ok(t.denied($$select campus.streak()$$), 'ממתינה לא מקבלת סטריק');
reset role;

-- ---------- teacher ----------
-- התפקיד הגלובלי "מדריך" לבדו כבר לא נותן גישה לנתונים של אחרים: צריך תפקיד בסגל של מחזור
select t.login('a0000000-0000-0000-0000-000000000002');
select t.ok((select count(*) = 1 from campus.profiles), 'מדריך בלי תפקיד בסגל רואה רק את הפרופיל שלו');
select t.ok((select count(*) = 0 from campus.review_log), 'מדריך בלי תפקיד בסגל לא רואה חזרות של חניכים');
select t.ok(t.denied($$select campus.streak('a0000000-0000-0000-0000-000000000003')$$), 'מדריך בלי תפקיד בסגל לא רואה סטריק של חניכה');
reset role;
insert into campus.course_staff (cohort_id, user_id, role)
  values ('c0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002', 'lead');
select t.login('a0000000-0000-0000-0000-000000000002');
select t.ok((select count(*) = 3 from campus.profiles), 'סגל בכיר של מחזור רואה את עצמו ואת חניכי המחזור שלו, לא יותר');
select t.ok((select count(*) = 3 from campus.review_log where user_id = 'a0000000-0000-0000-0000-000000000003'), 'מדריך רואה את החזרות של החניכים');
select t.ok((campus.streak('a0000000-0000-0000-0000-000000000003') ->> 'current')::int = 1, 'מדריך רואה סטריק של חניכה');
select t.ok(t.denied($$update campus.profiles set role = 'admin' where id = 'a0000000-0000-0000-0000-000000000002'$$), 'מדריך לא יכול להפוך את עצמו למנהל');
select t.ok(t.denied($$insert into campus.invites (email, role) values ('x@example.com', 'admin')$$), 'מדריך לא יכול להזמין מנהלים');
select t.ok(t.denied($$update campus.review_log set correct = false$$), 'מדריך לא יכול לשנות תשובות של חניכים');
reset role;

-- ---------- admin ----------
select t.login('a0000000-0000-0000-0000-000000000001');
insert into campus.invites (email) values ('eve@example.com');
select t.ok((select status = 'active' from campus.profiles where email = 'eve@example.com'), 'הזמנה מאוחרת מפעילה את מי שחיכה');
update campus.profiles set status = 'blocked' where id = 'a0000000-0000-0000-0000-000000000004';
select t.ok((select count(*) >= 1 from campus.audit_log where action = 'profile_access_changed' and target_user = 'a0000000-0000-0000-0000-000000000004' and actor = 'a0000000-0000-0000-0000-000000000001'), 'חסימה נרשמת ביומן הביקורת עם שם המבצע');
reset role;

-- ---------- bob אחרי חסימה ----------
select t.login('a0000000-0000-0000-0000-000000000004');
select t.ok(t.denied($$insert into campus.review_log (client_event_id, course_id, topic_id, item_id, correct) values (gen_random_uuid(), 'a', 't', 'q', true)$$), 'משתמש חסום לא יכול לכתוב');
select t.ok((select count(*) = 0 from campus.cohorts), 'משתמש חסום לא רואה נתונים');
reset role;

-- ---------- אורח לא מחובר ----------
select set_config('request.jwt.claim.sub', '', true), set_config('role', 'anon', true);
select t.ok(t.denied($$select * from campus.profiles$$), 'אורח לא מחובר לא רואה כלום');
reset role;

-- ---------- רצף: שישי ושבת לא שוברים, יום חול שהוחמץ מכוסה בהקפאה אחת, השני שובר ----------
-- בונים היסטוריה לאליס ישירות (כמנהל מערכת): מפגש יומי בכל יום חול ב-10 הימים האחרונים חוץ מהיום
delete from campus.review_sessions;
insert into campus.review_sessions (user_id, course_id, kind, day)
select 'a0000000-0000-0000-0000-000000000003', 'apollo', 'daily', d::date
from generate_series((now() at time zone 'Asia/Jerusalem')::date - 10, (now() at time zone 'Asia/Jerusalem')::date - 1, interval '1 day') d
where extract(dow from d) not in (5, 6);
select t.ok((campus.streak('a0000000-0000-0000-0000-000000000003') ->> 'current')::int
            = (select count(*) from generate_series((now() at time zone 'Asia/Jerusalem')::date - 10, (now() at time zone 'Asia/Jerusalem')::date - 1, interval '1 day') d where extract(dow from d) not in (5, 6)),
            'סוף שבוע לא שובר רצף, והיום עוד לא שובר אותו');
-- מוחקים את יום החול הרביעי והשלישי מהסוף: הראשון מכוסה בהקפאה, השני קוטע את הרצף, ונשארים שני הימים האחרונים
delete from campus.review_sessions
 where day in (select d from (select day as d, row_number() over (order by day desc) as n from campus.review_sessions) x where n in (3, 4));
select t.ok((campus.streak('a0000000-0000-0000-0000-000000000003') ->> 'current')::int = 2
            and (campus.streak('a0000000-0000-0000-0000-000000000003') ->> 'current')::int
              < (campus.streak('a0000000-0000-0000-0000-000000000003') ->> 'total_days')::int
            and (campus.streak('a0000000-0000-0000-0000-000000000003') ->> 'freezes')::int = 0,
            'יום חול אחד שהוחמץ מכוסה בהקפאה, השני שובר את הרצף');
select t.ok((campus.streak('a0000000-0000-0000-0000-000000000003') ->> 'best')::int
            >= (campus.streak('a0000000-0000-0000-0000-000000000003') ->> 'current')::int, 'השיא לא קטן מהרצף הנוכחי');

rollback;
\echo ALL ACCESS TESTS PASSED
