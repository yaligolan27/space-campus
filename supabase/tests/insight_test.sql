-- בדיקות השכבה השנייה של ניהול הקמפוס (20261224180000): יעדים, הודעות, מי צריך תשומת לב, תמונת קורס, פרטים על אדם.
-- רצות ב-CI אחרי כל המיגרציות. הכל נעשה בתוך טרנזקציה אחת שמתבטלת בסוף.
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
  select ('e2000000-0000-4000-8000-' || lpad(array_position(
    array['boss','mgr','mg2','own','a','b','c','d','bad'], n)::text, 12, '0'))::uuid;
$$;
create function t.m(n text) returns text language sql immutable as $$ select 'in-' || n || '@example.com'; $$;
create function t.signup(n text) returns void language sql as $$
  insert into auth.users (id, email, raw_user_meta_data) values (t.u(n), t.m(n), jsonb_build_object('name', n));
$$;
create function t.q(sql text) returns boolean language plpgsql security definer as $$
declare r boolean; begin execute sql into r; return r; end $$;
create function t.row(j jsonb, n text) returns jsonb language sql immutable as $$
  select x from jsonb_array_elements(j -> 'people') x where x ->> 'email' = t.m(n);
$$;
create table t.v (k text primary key, v text);
grant all on t.v to authenticated, anon;
create function t.v(p text) returns text language sql as $$ select v from t.v where k = p $$;

-- יום לפני או אחרי היום, לפי שעון ישראל
create function t.d(n integer) returns text language sql stable as $$ select to_char((now() at time zone 'Asia/Jerusalem')::date + n, 'YYYY-MM-DD') $$;
grant execute on function t.d(integer) to authenticated, anon;
create function t.att(j jsonb, n text) returns jsonb language sql immutable as $$ select x from jsonb_array_elements(j -> 'attention') x where x ->> 'email' = t.m(n) $$;
grant execute on function t.att(jsonb, text) to authenticated, anon;

update campus.settings set value = '"open"'::jsonb where key = 'registration_mode';
insert into campus.invites (email, role) values (t.m('boss'), 'admin');
select t.signup('boss'), t.signup('mgr'), t.signup('mg2'), t.signup('own'), t.signup('a'), t.signup('b'), t.signup('d'), t.signup('bad');
update campus.profiles set status = 'blocked' where id = t.u('bad');
update campus.profiles set created_at = now() - interval '20 days' where id in (t.u('a'), t.u('b'), t.u('d'));
insert into campus.courses (course_id, title, position, status, enroll_mode, settings) values
  ('in-open', 'פתוח', 90, 'active', 'open', '{"prefix": "zo"}'), ('in-lock', 'נעול', 91, 'active', 'request', '{"prefix": "zl"}'), ('in-hide', 'סודי', 92, 'hidden', 'staff', '{"prefix": "zh"}');
-- a: שני נושאים מתוך עשרה, מבחן שלא עבר. b: לא למד שלושה שבועות. d: לא התחיל
insert into campus.user_state (user_id, key, value) values
  (t.u('a'), 'campus:dig:solo', jsonb_build_object('v', 1, 'days', jsonb_build_object(t.d(-1), 20, t.d(-9), 40),
     'topics', jsonb_build_object('zo01', jsonb_build_object('lessons', jsonb_build_object(
        'L1', jsonb_build_object('done', t.d(-9), 'test', '{"score":4,"of":5,"pass":true}'::jsonb, 'mtries', 1), 'L2', jsonb_build_object('done', t.d(-1), 'test', '{"score":2,"of":5}'::jsonb, 'mtries', 3), 'L3', '{}'::jsonb, 'junk', 7),
        'test', jsonb_build_object('pass', false, 'score', 5, 'of', 10, 'best', 50, 'at', t.d(-5) || 'T10:00:00Z')), 'zh01', '{"lessons":{"L1":{}}}'::jsonb))),
  (t.u('a'), 'campus:dig:sum', jsonb_build_object('v', 1, 'c', '{"in-open":{"l":[2,10],"ch":[0,2]}}'::jsonb, 'days', jsonb_build_array(t.d(-9), t.d(-1)), 'day', t.d(-1))),
  (t.u('b'), 'campus:dig:solo', jsonb_build_object('v', 1, 'days', jsonb_build_object(t.d(-21), 15), 'topics', jsonb_build_object('zo01', jsonb_build_object('lessons', jsonb_build_object('L1', '{}'::jsonb))))),
  (t.u('b'), 'campus:dig:sum', jsonb_build_object('v', 1, 'c', '{"in-open":{"l":[0,10],"ch":[0,2]}}'::jsonb, 'days', jsonb_build_array(t.d(-21)), 'day', t.d(-21)));
select t.login(t.u('boss'));
select campus.admin_set_commander(t.m('mgr')), campus.admin_set_commander(t.m('mg2')), campus.admin_set_course_owner('in-open', t.m('own')), campus.admin_set_manager_courses(t.m('mgr'), array['in-lock']);
select t.login(t.u('mgr'));
select campus.team_add(array[t.m('a'), t.m('b'), t.m('d'), t.m('c')]);

\echo '--- 1. יעדים ---'
select t.ok(campus.goals_set(array[t.m('a'), t.m('b')], 'in-open', t.d(10)::date) = '{"ok":true,"count":2,"skipped":0}', 'יעד לשני אנשים מהרשימה');
select t.ok(campus.goals_set(array[t.m('d')], 'in-lock', t.d(10)::date) = '{"ok":true,"count":0,"skipped":1}', 'בלי גישה לקורס אין יעד, והוא נספר בנפרד');
select t.ok(campus.goals_set(array[t.m('c')], 'in-open', t.d(5)::date) ->> 'count' = '1', 'גם למי שברשימה ועוד לא נכנס');
select t.ok(t.state($q$select campus.goals_set(array[t.m('own')], 'in-open', t.d(10)::date)$q$) = 'P0002' and t.state($q$select campus.goals_set(array[t.m('a')], 'in-hide', t.d(10)::date)$q$) = '42501'
  and t.state($q$select campus.goals_set(array[t.m('a')], 'in-open', t.d(10)::date, t.m('mg2'))$q$) = '42501', 'לא למי שמחוץ לרשימה, לא קורס שלא הורשה, לא בשם אחרים');
select t.ok(t.state($q$select campus.goals_set(array[t.m('a')], 'in-open', t.d(0)::date)$q$) = '22023' and t.state($q$select campus.goals_set(array[t.m('a')], 'in-open', t.d(900)::date)$q$) = '22023'
  and t.state($q$select campus.goals_set('{}', 'in-open', t.d(9)::date)$q$) = '22023', 'תאריך שעבר, רחוק מדי או רשימה ריקה: לא');
select t.ok(t.denied('select * from campus.course_goals') and t.denied('select * from campus.messages') and t.denied('select * from campus.message_to') and t.denied('select * from campus_private.goal_rows()') and t.denied($q$select * from campus_private.dig_topics(t.u('a'))$q$), 'הטבלאות ופונקציות העזר סגורות לדפדפן');
select t.login(t.u('a'));
select t.ok(campus.me() -> 'campus' -> 'goals' = jsonb_build_array(jsonb_build_object('c', 'in-open', 'due', t.d(10))) and t.state($q$select campus.goals_set(array[t.m('a')], 'in-open', t.d(20)::date)$q$) = '42501', 'הלומד רואה את היעד שלו ולא קובע אותו');
select t.login(t.u('mgr'));
select t.ok(t.row(campus.my_team(), 'a') -> 'goals' -> 0 @> '{"course_id":"in-open","done":2,"total":10,"state":"ok"}' and t.row(campus.my_team(), 'd') -> 'goals' = '[]', 'ברשימה של המנהל/ת כל יעד עם המצב שלו');
reset role;
update campus.course_goals set created_at = now() - interval '19 days', base = 0, due = t.d(1)::date where email = t.m('a');
update campus.course_goals set created_at = now() - interval '19 days', due = t.d(-1)::date where email = t.m('b');

\echo '--- 2. מי צריך תשומת לב ---'
select t.login(t.u('mgr'));
insert into t.v select 'p', campus.manage_pulse()::text;
select t.ok(t.att(t.v('p')::jsonb, 'b') @> '{"why":"late","done":0,"total":10,"id":null}' and t.att(t.v('p')::jsonb, 'a') @> '{"why":"behind","course_id":"in-open"}', 'תאריך שעבר ופיגור, כל אדם פעם אחת ובסיבה הדחופה');
select t.ok(t.att(t.v('p')::jsonb, 'd') @> '{"why":"never"}' and t.att(t.v('p')::jsonb, 'c') is null and t.v('p')::jsonb -> 'teams' = 'null' and t.v('p') !~ 'in-own|סודי', 'מי שלא התחיל; מי שהוזמן היום עוד לא; ובלי מה שלא של המנהל/ת');
select t.ok((t.v('p')::jsonb -> 'week' ->> 'minutes')::int = 20 and (t.v('p')::jsonb -> 'week' ->> 'topics')::int = 1 and t.v('p')::jsonb -> 'path' @> '{"all":3,"started":2,"chapter":0,"course":0}', 'השבוע, והדרך של הלומדים');
select campus.goals_set(array[t.m('a'), t.m('b'), t.m('c')], 'in-open', null);
insert into t.v select 'p2', campus.manage_pulse()::text;
select t.ok(t.att(t.v('p2')::jsonb, 'a') @> '{"why":"exam","pct":50}' and t.att(t.v('p2')::jsonb, 'b') @> '{"why":"stopped"}', 'בלי יעד: מבחן שלא עבר, ומי שהפסיק');
select t.login(t.u('mg2'));
select t.ok(campus.manage_pulse() -> 'attention' = '[]' and t.state($q$select campus.manage_pulse(t.m('mgr'))$q$) = '42501', 'מנהל/ת אחרים לא רואים');
select t.login(t.u('a'));
select t.ok(t.state('select campus.manage_pulse()') = '42501' and t.state($q$select campus.course_insight('in-open')$q$) = '42501' and t.state($q$select campus.admin_person_more(t.u('b'))$q$) = '42501' and t.state('select campus.messages_sent()') = '42501', 'לומד: כלום');
select t.login(t.u('boss'));
insert into t.v select 'pa', campus.manage_pulse()::text;
select t.ok((select x @> '{"people":3,"week":1,"progress":20}' from jsonb_array_elements(t.v('pa')::jsonb -> 'teams') x where x ->> 'email' = t.m('mgr')) and t.att(t.v('pa')::jsonb, 'a') ->> 'id' = t.u('a')::text and t.att(t.v('pa')::jsonb, 'bad') is null, 'מנהל המערכת: כל הקמפוס, והצוותים זה ליד זה');

\echo '--- 3. הודעות ---'
select t.login(t.u('mgr'));
insert into t.v select 'm', campus.message_send(array[t.m('a'), t.m('b'), t.m('c')], E'  שלום\r\nלכולם ')::text;
select t.ok(t.v('m')::jsonb @> '{"count":2,"skipped":1}', 'הודעה לשניים, ומי שאין לו חשבון נספר בנפרד');
select t.ok(t.state($q$select campus.message_send(array[t.m('own')], 'x')$q$) = 'P0002' and t.state($q$select campus.message_send(array[t.m('a')], '   ')$q$) = '22023' and t.state($q$select campus.message_send(array[t.m('a')], repeat('א', 2001))$q$) = '22023'
  and t.state($q$select campus.message_send(array[t.m('c')], 'x')$q$) = 'P0002', 'לא למי שמחוץ לרשימה, לא ריקה, לא ארוכה מדי, ולא בלי נמענים');
select t.login(t.u('a'));
select t.ok(campus.me() -> 'campus' -> 'messages' @> '{"all":1,"n":1}' and campus.my_messages() -> 0 @> jsonb_build_object('body', E'שלום\nלכולם', 'new', true, 'by', 'mgr'), 'הלומד רואה ממי ומה');
select t.ok(campus.my_messages(true) -> 0 ->> 'new' = 'true', 'בפתיחת המסך היא עוד מסומנת כחדשה');
select t.ok(campus.my_messages() -> 0 ->> 'new' = 'false' and campus.me() -> 'campus' -> 'messages' ->> 'n' = '0' and t.state($q$select campus.message_send(array[t.m('b')], 'x')$q$) = '42501', 'אחרי שנקראה היא לא חדשה, ולומד לא שולח');
select t.login(t.u('d'));
select t.ok(campus.my_messages() = '[]', 'הודעה של אחרים לא נראית');
select t.login(t.u('mg2'));
select t.ok(campus.messages_sent() = '[]' and t.state($q$select campus.message_delete((t.v('m')::jsonb ->> 'id')::bigint)$q$) = 'P0002', 'מנהל/ת אחרים לא רואים ולא מוחקים');
select t.login(t.u('boss'));
select t.ok(campus.messages_sent() -> 0 @> '{"mine":false,"to":2,"seen":1}' and jsonb_array_length(campus.messages_sent() -> 0 -> 'people') = 2, 'מנהל המערכת רואה מי קרא');
select campus.message_delete((t.v('m')::jsonb ->> 'id')::bigint);
select t.login(t.u('a'));
select t.ok(campus.my_messages() = '[]' and campus.me() -> 'campus' -> 'messages' ->> 'all' = '0', 'הודעה שנמחקה נעלמת גם אצל מי שקיבל');

\echo '--- 4. תמונת קורס ופרטים על אדם ---'
select t.login(t.u('own'));
select t.ok(campus.course_insight('in-open') @> '{"started":2,"finished":0,"week":1}' and t.state($q$select campus.course_insight('in-lock')$q$) = '42501', 'אחראי/ת רואה את הקורס שלו/ה בלבד');
select t.login(t.u('boss'));
insert into t.v select 'pm', campus.admin_person_more(t.u('a'))::text;
select t.ok((t.v('pm')::jsonb ->> 'minutes')::int = 60 and (select x @> '{"done":null,"pct":null}' from jsonb_array_elements(t.v('pm')::jsonb -> 'topics') x where x ->> 'ch' = 'zo01' and x ->> 'n' = '3')
  and (select x @> '{"pct":40,"tries":3}' from jsonb_array_elements(t.v('pm')::jsonb -> 'topics') x where x ->> 'ch' = 'zo01' and x ->> 'n' = '2'), 'נושא אחר נושא, והזמן הכולל');

\echo '--- 5. מי שנמחק לא משאיר כלום ---'
select campus.goals_set(array[t.m('d')], 'in-open', t.d(9)::date), campus.message_send(array[t.m('d')], 'x');
reset role;
delete from auth.users where id = t.u('d');
select t.ok(not exists (select 1 from campus.course_goals where email = t.m('d')) and not exists (select 1 from campus.message_to where user_id = t.u('d')), 'יעדים והודעות נמחקים עם החשבון');
select t.ok(exists (select 1 from campus.audit_log where action = 'goal_set') and exists (select 1 from campus.audit_log where action = 'message_sent' and details::text !~ 'שלום'), 'היומן אומר מה נעשה, בלי התוכן של ההודעה');

rollback;
\echo 'ALL INSIGHT TESTS PASSED'
