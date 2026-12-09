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

rollback;
\echo ALL AI USAGE TESTS PASSED
