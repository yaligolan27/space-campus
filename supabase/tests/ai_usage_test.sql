-- בדיקות למונה השימוש ב-AI (ריקי): התקרות עובדות, ודפדפנים לא רואים כלום.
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
begin
  execute cmd;
  return false;
exception when others then return true;
end $$;
grant execute on all functions in schema t to authenticated, anon;

-- ---------- תקרה למכשיר: 5 יחידות ביום ----------
select t.ok(campus_private.ai_take('t-riki', array['d:aa', 'i:xx'], array[5, 100], 1, 1000, 50) = 4, 'קריאה ראשונה: נשארו 4');
select t.ok(campus_private.ai_take('t-riki', array['d:aa', 'i:xx'], array[5, 100], 3, 1000, 50) = 1, 'שיפוט עולה 3: נשארה 1');
select t.ok(campus_private.ai_take('t-riki', array['d:aa', 'i:xx'], array[5, 100], 3, 1000, 50) = -1, 'מכשיר שעבר את התקרה מקבל -1');
select t.ok(campus_private.ai_take('t-riki', array['d:aa', 'i:xx'], array[5, 100], 1, 1000, 50) = 0, 'יחידה אחרונה עוד נכנסת');
select t.ok((select calls from campus_private.ai_usage where feature = 't-riki' and who = 'd:aa') = 5, 'סירוב לא נספר');

-- ---------- תקרה לכתובת רשת (כיתה שלמה מאחורי אותו IP) ----------
select t.ok(campus_private.ai_take('t-riki', array['d:bb', 'i:xx'], array[50, 6], 1, 1000, 50) = 49, 'מכשיר אחר באותה רשת');
select t.ok(campus_private.ai_take('t-riki', array['d:cc', 'i:xx'], array[50, 6], 1, 1000, 50) = -2, 'הרשת הגיעה לתקרה: -2');

-- ---------- תקרה יומית לכל האתר ----------
select t.ok(campus_private.ai_take('t-riki', array['d:dd', 'i:yy'], array[50, 50], 1, 6, 50) = -3, 'האתר הגיע לתקרה היומית: -3');

-- ---------- תקרת הוצאה חודשית ----------
select campus_private.ai_record('t-riki', array['d:aa', 'i:xx'], 12000, 3000, 0.75);
select t.ok((select usd from campus_private.ai_usage where feature = 't-riki' and who = 'all'
             and day = (now() at time zone 'Asia/Jerusalem')::date) = 0.75, 'העלות נרשמה לסיכום האתר');
select t.ok((select input_tokens from campus_private.ai_usage where feature = 't-riki' and who = 'd:aa') = 12000, 'הטוקנים נרשמו למכשיר');
select t.ok(campus_private.ai_take('t-riki', array['d:ee', 'i:zz'], array[50, 50], 1, 1000, 0.75) = -4, 'תקרת ההוצאה החודשית נוצלה: -4');
select t.ok(campus_private.ai_take('t-riki', array['d:ee', 'i:zz'], array[50, 50], 1, 1000, 5) = 49, 'עם תקרה גבוהה יותר זה עובר');

-- ---------- סטטוס ----------
select t.ok((select who_calls = 5 and month_usd = 0.75 from campus_private.ai_status('t-riki', 'd:aa')), 'סטטוס: שימוש המכשיר והוצאה החודשית');

-- ---------- דפדפנים לא רואים ולא מריצים ----------
set local role anon;
select t.ok(t.denied($$select * from campus_private.ai_usage$$), 'אורח לא קורא את המונים');
select t.ok(t.denied($$select campus_private.ai_take('t-riki', array['d:zz'], array[999], 1, null, null)$$), 'אורח לא מריץ ai_take');
reset role;
set local role authenticated;
select t.ok(t.denied($$select * from campus_private.ai_usage$$), 'משתמש מחובר לא קורא את המונים');
select t.ok(t.denied($$select campus_private.ai_record('t-riki', array['d:zz'], 1, 1, 100)$$), 'משתמש מחובר לא מריץ ai_record');
select t.ok(t.denied($$select * from campus_private.ai_status('t-riki', 'd:aa')$$), 'משתמש מחובר לא מריץ ai_status');
reset role;

-- ---------- ריקי דורשת כניסה: מי מורשה (campus_private.ai_access) ----------
-- חמישה אנשים בדויים: רשום ופעיל, לא השלים הרשמה, חסום, חניך מאושר, מנהל. ועוד מזהה שאין לו חשבון בכלל.
create function t.u(n integer) returns uuid language sql immutable as $$
  select ('a1000000-0000-0000-0000-' || lpad(n::text, 12, '0'))::uuid;
$$;
insert into auth.users (id, email, raw_user_meta_data)
select t.u(n), 'riki' || n || '@example.com', '{}'::jsonb from generate_series(1, 5) n;
update campus.profiles set status = 'active' where id in (t.u(1), t.u(4), t.u(5));
update campus.profiles set status = 'blocked' where id = t.u(3);
update campus.profiles set role = 'admin' where id = t.u(5);
insert into campus.cohorts (id, name, course_id) values ('c9000000-0000-0000-0000-000000000001', 'מחזור בדיקת ריקי', 'apollo');
insert into campus.enrollments (user_id, cohort_id, status) values (t.u(4), 'c9000000-0000-0000-0000-000000000001', 'approved');

select t.ok(campus_private.ai_access(t.u(1), 'apollo') = '{"status":"active","member":false}'::jsonb, 'רשום ופעיל, לא בקורס: פעיל, לא חבר');
select t.ok(campus_private.ai_access(t.u(2), 'apollo') = '{"status":"pending","member":false}'::jsonb, 'נכנס עם Google ולא השלים הרשמה: ממתין');
select t.ok(campus_private.ai_access(t.u(3), 'apollo') = '{"status":"blocked","member":false}'::jsonb, 'חשבון חסום: חסום');
select t.ok(campus_private.ai_access(t.u(4), 'apollo') = '{"status":"active","member":true}'::jsonb, 'חניך מאושר בקורס: חבר');
select t.ok(campus_private.ai_access(t.u(4), 'other-course') = '{"status":"active","member":false}'::jsonb, 'חניך של קורס אחר אינו חבר בקורס הזה');
select t.ok(campus_private.ai_access(t.u(5), 'apollo') = '{"status":"active","member":true}'::jsonb, 'מנהל: חבר בכל קורס');
select t.ok(campus_private.ai_access(t.u(9), 'apollo') = '{"status":"none","member":false}'::jsonb, 'מזהה בלי חשבון: none');
select t.ok(campus_private.ai_access(null, 'apollo') = '{"status":"none","member":false}'::jsonb, 'בלי מזהה: none');
update campus.enrollments set status = 'removed' where user_id = t.u(4);
select t.ok(campus_private.ai_access(t.u(4), 'apollo') ->> 'member' = 'false', 'חניך שהוסר מהקורס כבר אינו חבר');
update campus.profiles set status = 'blocked' where id = t.u(5);
select t.ok(campus_private.ai_access(t.u(5), 'apollo') = '{"status":"blocked","member":false}'::jsonb, 'מנהל שנחסם: חסום, וגם לא חבר');

-- דפדפנים לא יכולים לשאול על חשבון, לא שלהם ולא של אחרים
set local role anon;
select t.ok(t.denied($$select campus_private.ai_access('a1000000-0000-0000-0000-000000000001', 'apollo')$$), 'אורח לא מריץ ai_access');
reset role;
set local role authenticated;
select t.ok(t.denied($$select campus_private.ai_access('a1000000-0000-0000-0000-000000000001', 'apollo')$$), 'משתמש מחובר לא מריץ ai_access');
reset role;

rollback;
\echo ALL AI USAGE TESTS PASSED
