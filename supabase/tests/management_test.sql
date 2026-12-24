-- בדיקות ניהול הקמפוס (20261224150000): מי רשאי לתת קורס, מנהל/ת והאנשים, קישורי הזמנה, ומסכי מנהל המערכת.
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
  select ('e1000000-0000-4000-8000-' || lpad(array_position(
    array['boss','adm2','mgr','mg2','own','a','b','c','bad'], n)::text, 12, '0'))::uuid;
$$;
create function t.m(n text) returns text language sql immutable as $$ select 'mg-' || n || '@example.com'; $$;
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
grant execute on all functions in schema t to authenticated, anon;
revoke execute on function t.signup(text) from authenticated, anon;

update campus.settings set value = '"approval"'::jsonb where key = 'registration_mode';
insert into campus.invites (email, role) values (t.m('boss'), 'admin'), (t.m('adm2'), 'admin'), (t.m('mgr'), 'student'), (t.m('own'), 'student'), (t.m('a'), 'student'), (t.m('bad'), 'student');
select t.signup('boss'), t.signup('adm2'), t.signup('mgr'), t.signup('own'), t.signup('a'), t.signup('b'), t.signup('bad');
update campus.profiles set status = 'blocked' where id = t.u('bad');
insert into campus.courses (course_id, title, position, status, enroll_mode, settings) values
  ('mg-open', 'פתוח', 90, 'active', 'open', '{"prefix": "zo"}'), ('mg-lock', 'נעול', 91, 'active', 'request', '{"prefix": "zl"}'),
  ('mg-hide', 'סודי', 92, 'hidden', 'staff', '{"prefix": "zh"}'), ('mg-own', 'של אחראי', 93, 'active', 'request', '{}');
insert into campus.user_state (user_id, key, value) values
  (t.u('a'), 'campus:dig:solo', jsonb_build_object('v', 1, 'days', jsonb_build_object(to_char((now() at time zone 'Asia/Jerusalem')::date, 'YYYY-MM-DD'), 12, '2099-01-01', 5, 'x', 3, to_char((now() at time zone 'Asia/Jerusalem')::date - 9, 'YYYY-MM-DD'), 4),
     'cards', '{"q1":{},"q2":{}}'::jsonb, 'evidence', '[{"t":"2026-12-01","text":"x"}]'::jsonb,
     'topics', '{"zo01":{"lessons":{"l1":{"done":"2026-12-01"},"l2":{}},"test":{"pass":true,"score":8,"of":10,"best":90,"at":"2026-12-02T10:00:00Z"}},
                 "zo02":{"test":{"pass":"<b>","score":"x","of":0,"best":"9"}},"zo03":{"test":{"score":999,"of":2,"best":1e9,"at":"bad"}},
                 "zh01":{"test":{"pass":false,"score":3,"of":10}},"zz01":{"lessons":{}},"zo04":7}'::jsonb)),
  (t.u('a'), 'campus:dig:sum', '{"v":1,"c":{"mg-open":{"l":[2,10],"ch":[1,3]},"mg-hide":{"l":["x",5],"ch":[1]}},"days":["2026-12-01","junk"],"streak":1}'::jsonb),
  (t.u('b'), 'campus:dig:solo', '"text"'::jsonb), (t.u('b'), 'campus:dig:sum', '[1]'::jsonb);

\echo '--- 1. מי רשאי לתת קורס ---'
select t.login(t.u('boss'));
select campus.admin_set_commander(t.m('mgr')), campus.admin_set_commander(t.m('mg2')), campus.admin_set_course_owner('mg-own', t.m('own'));
select campus.admin_set_manager_courses(t.m('mgr'), array['mg-lock', 'no-such']);
select t.ok(t.q($q$select exists (select 1 from jsonb_array_elements(campus.manage_people() -> 'commanders') c where c ->> 'email' = t.m('mgr') and c -> 'gives' = '["mg-lock"]'::jsonb)$q$), 'ברשימת המנהלים רואים אילו קורסים כל אחד רשאי לתת');
select t.ok(t.q($q$select campus_private.can_give(t.u('mgr'),'mg-open') and campus_private.can_give(t.u('mgr'),'mg-lock') and not campus_private.can_give(t.u('mgr'),'mg-hide') and not campus_private.can_give(t.u('mgr'),'mg-own')$q$), 'מנהל/ת נותנים קורס פתוח וקורס שהורשה, ולא אחרים');
select t.ok(t.q($q$select campus_private.can_give(t.u('own'),'mg-own') and not campus_private.can_give(t.u('own'),'mg-open') and not campus_private.can_give(t.u('a'),'mg-open') and not campus_private.can_give(t.u('bad'),'mg-open') and campus_private.can_give(t.u('boss'),'mg-hide')$q$), 'אחראי קורס רק את שלו, לומד כלום, מנהל מערכת הכל');
select t.ok(t.state($q$select campus.admin_set_manager_courses(t.m('a'), '{}')$q$) = 'P0002', 'רשות לתת קורסים רק למי שמונה');
select t.login(t.u('mgr'));
select t.ok(t.state($q$select campus.admin_set_manager_courses(t.m('mgr'), array['mg-hide'])$q$) = '42501', 'מנהל/ת לא מרחיבים לעצמם את הרשות');
select t.ok(t.denied('select * from campus.campus_links') and t.denied('select * from campus.commander_courses') and t.denied('select * from campus.campus_link_uses'), 'הטבלאות סגורות לדפדפן');
select t.ok(t.denied($q$select campus_private.can_give(t.u('mgr'),'mg-open')$q$) and t.denied($q$select * from campus_private.dig_chapters(t.u('a'))$q$), 'פונקציות העזר סגורות לדפדפן');

\echo '--- 2. מנהל/ת והאנשים ---'
select campus.team_add(array[t.m('a'), t.m('c')]);
select t.ok((campus.team_course(array[t.m('a'), t.m('c')], 'mg-lock') ->> 'count') = '2', 'קורס לכמה אנשים בבת אחת, גם למי שעוד לא נכנס');
select t.ok(t.state($q$select campus.team_course(array[t.m('a')], 'mg-hide')$q$) = '42501', 'קורס שלא הורשה: לא');
select t.ok(t.state($q$select campus.team_course(array[t.m('b')], 'mg-lock')$q$) = 'P0002', 'מי שאינו ברשימה: לא');
select t.ok(t.state($q$select campus.team_course(array[t.m('a')], 'mg-lock', true, t.m('mg2'))$q$) = '42501', 'בשם מנהל/ת אחרים: לא');
insert into t.v select 'team', campus.my_team()::text;
select t.ok(t.row(t.v('team')::jsonb, 'a') -> 'exams' = '[{"ch":"zo01","at":"2026-12-02","pct":90,"passed":true,"course_id":"mg-open"},{"ch":"zo03","at":null,"pct":100,"passed":false,"course_id":"mg-open"}]'::jsonb, 'תוצאות: הטובה ביותר, בלי ערכים פסולים ובלי קורס מוסתר: ' || (t.row(t.v('team')::jsonb, 'a') -> 'exams')::text);
select t.ok(t.row(t.v('team')::jsonb, 'a') -> 'courses' @> '[{"course_id":"mg-lock","status":"active","mine":true}]' and t.row(t.v('team')::jsonb, 'c') -> 'courses' = '[{"mine":true,"status":"invited","course_id":"mg-lock"}]'::jsonb, 'הקורסים של כל אחד');
select t.ok(not (t.row(t.v('team')::jsonb, 'a') -> 'sum' -> 'c' ? 'mg-hide') and t.row(t.v('team')::jsonb, 'a') -> 'id' = 'null'::jsonb and t.v('team') !~ 'evidence|cards|סודי', 'בלי תשובות, בלי קורס מוסתר');
select t.ok((t.v('team')::jsonb -> 'give') @> '[{"course_id":"mg-lock"},{"course_id":"mg-open"}]' and not (t.v('team')::jsonb -> 'give') @> '[{"course_id":"mg-hide"}]', 'מה מותר לתת');
select campus.team_course(array[t.m('a')], 'mg-lock', false), campus.team_course(array[t.m('c')], 'mg-lock', false);
select t.ok(t.q($q$select (select status = 'removed' from campus.course_enrollments where user_id = t.u('a') and course_id = 'mg-lock') and not exists (select 1 from campus.course_invites where email = t.m('c'))$q$), 'לקיחה בחזרה של מה שנתנו');
select t.login(t.u('boss'));
select campus.course_invite('mg-lock', array[t.m('a')]);
select t.login(t.u('mgr'));
select t.ok(t.state($q$select campus.team_course(array[t.m('a')], 'mg-lock', false)$q$) = '42501', 'גישה שמנהל מערכת נתן לא נלקחת על ידי המנהל/ת');
select t.login(t.u('boss'));
select campus.course_remove_learner('mg-own', t.m('own')) where false;
select t.login(t.u('b'));
select t.ok(t.state('select campus.my_team()') = '42501' and t.state('select campus.links_list()') = '42501' and t.state($q$select campus.link_create(array['mg-open'])$q$) = '42501', 'חשבון ממתין או לומד: כלום');

\echo '--- 3. קישורים ---'
select t.login(t.u('mgr'));
insert into t.v select 'l1', campus.link_create(array['mg-lock', 'mg-open'], t.m('mgr'), '  צוות א ', 7, 2) ->> 'token';
select t.ok(t.state($q$select campus.link_create(array['mg-hide'], t.m('mgr'))$q$) = '42501' and t.state($q$select campus.link_create('{}', t.m('mg2'))$q$) = '42501' and t.state($q$select campus.link_create('{}')$q$) = '22023'
  and t.state($q$select campus.link_create(array['mg-open'], null, null, 900)$q$) = '22023' and t.state($q$select campus.link_create('{}', t.m('a'))$q$) = 'P0002', 'קישור רק למה שמותר, ולא ריק');
select t.ok(jsonb_array_length(campus.links_list() -> 'links') = 1 and campus.links_list() -> 'links' -> 0 ->> 'label' = 'צוות א' and campus.links_list() -> 'links' -> 0 ->> 'state' = 'open' and campus.links_list() -> 'managers' = '[]', 'הרשימה של המנהל/ת');
select t.login(t.u('own'));
select t.ok(jsonb_array_length(campus.links_list() -> 'links') = 0 and t.state($q$select campus.link_create(array['mg-open'])$q$) = '42501', 'אחראי קורס: לא רואה קישורים של אחרים');
select campus.link_create(array['mg-own']);
select t.login(t.u('boss'));
insert into t.v select 'hid', campus.link_create(array['mg-hide'], null, null, 7) ->> 'id';
select t.ok(jsonb_array_length(campus.links_list() -> 'links') = 3 and jsonb_array_length(campus.links_list() -> 'managers') = 2, 'מנהל מערכת רואה את כל הקישורים');
select set_config('request.jwt.claim.sub', '', true), set_config('role', 'anon', true);
select t.ok(t.denied($q$select campus.link_join(t.v('l1'))$q$) and t.denied($q$select campus.link_info(t.v('l1'))$q$), 'בלי כניסה הקישור לא מספר כלום');
select t.login(t.u('b'));
select t.ok(campus.link_info(t.v('l1')) @> '{"state":"open","courses":[{"title":"פתוח"},{"title":"נעול"}]}' and campus.link_info(t.v('l1')) ->> 'manager' is not null
  and campus.link_info(repeat('0', 32)) = '{"state":"none"}' and campus.link_info('x') = '{"state":"none"}', 'אחרי הכניסה רואים למה מוזמנים, גם לפני האישור');
select t.ok((campus.link_join(t.v('l1')) ->> 'ok') = 'true', 'חשבון שממתין לאישור מצטרף דרך הקישור');
select t.ok(t.q($q$select (select status from campus.profiles where id = t.u('b')) = 'active' and (select count(*) from campus.course_enrollments where user_id = t.u('b') and status = 'active') = 2
  and exists (select 1 from campus.campus_team where commander = t.m('mgr') and member = t.m('b')) and (select uses from campus.campus_links where token = t.v('l1')) = 1$q$), 'אושר, צורף לשני הקורסים ולמנהל/ת');
select t.ok(campus.link_join(t.v('l1')) ->> 'again' = 'true' and t.q($q$select uses = 1 from campus.campus_links where token = t.v('l1')$q$) and campus.link_info(t.v('l1')) ->> 'state' = 'used', 'פעם שנייה: לא נספר ולא משנה');
select t.login(t.u('mgr'));
select campus.team_course(array[t.m('b')], 'mg-lock', false);
select t.login(t.u('b'));
select campus.link_join(t.v('l1'));
select t.ok(t.q($q$select status = 'removed' from campus.course_enrollments where user_id = t.u('b') and course_id = 'mg-lock'$q$), 'מי שהוסר לא חוזר דרך אותו קישור');
select t.login(t.u('bad'));
select t.ok(t.state($q$select campus.link_join(t.v('l1'))$q$) = '42501', 'חשבון חסום לא מצטרף');
select t.login(t.u('own'));
select campus.link_join(t.v('l1'));
select t.login(t.u('adm2'));
select t.ok(t.state($q$select campus.link_join(t.v('l1'))$q$) = '22023' and campus.link_info(t.v('l1')) ->> 'state' = 'full', 'קישור שהתמלא');
select t.login(t.u('boss'));
insert into t.v select 'l2', campus.link_create(array['mg-lock'], t.m('mgr'), null, 7) ->> 'token';
select t.login(t.u('mgr'));
insert into t.v select 'l3', campus.link_create(array['mg-lock'], t.m('mgr'), null, 7) ->> 'token';
select t.login(t.u('boss'));
select campus.admin_set_manager_courses(t.m('mgr'), '{}');
select t.ok(campus.link_info(t.v('l3')) ->> 'state' = 'ended' and campus.link_info(t.v('l2')) ->> 'state' = 'open', 'מי שאיבד רשות, הקישור שלו נסגר');
select campus.link_end((select (x ->> 'id')::bigint from jsonb_array_elements(campus.links_list() -> 'links') x where x ->> 'token' = t.v('l2')));
select t.ok(campus.link_info(t.v('l2')) ->> 'state' = 'ended', 'ביטול');
select t.login(t.u('mgr'));
select t.ok(t.state($q$select campus.link_end(t.v('hid')::bigint)$q$) = 'P0002', 'קישור של אחרים לא מבטלים');

\echo '--- 4. בקשה של אדם שלי ---'
select t.login(t.u('b'));
select t.ok((campus.enroll_course('mg-own') ->> 'status') = 'requested', 'בקשה לקורס נעול');
select t.login(t.u('mgr'));
select t.ok((campus.me() #>> '{campus,inbox}') = '0', 'בקשה שאסור לי לאשר לא נספרת');
select t.login(t.u('boss'));
select campus.admin_set_manager_courses(t.m('mgr'), array['mg-own', 'mg-hide']);
select t.login(t.u('mgr'));
select t.ok((campus.me() #>> '{campus,inbox}') = '1' and campus.me() #> '{campus,see}' @> '["mg-hide"]', 'בקשה שמותר לי לאשר נספרת, וקורס מוסתר שהורשיתי לתת נראה לי');
select campus.team_course(array[t.m('b')], 'mg-own');
select t.ok((campus.me() #>> '{campus,inbox}') = '0', 'אושרה');
select campus.team_course(array[t.m('c')], 'mg-hide');
select t.ok(t.q($q$select exists (select 1 from campus.course_invites where email = t.m('c') and course_id = 'mg-hide')$q$), 'הזמנה לקורס מוסתר שהורשיתי לתת');

\echo '--- 5. מנהל מערכת ---'
select t.ok(t.state('select campus.admin_overview()') = '42501' and t.state($q$select campus.admin_person(t.u('a'))$q$) = '42501' and t.state('select campus.admin_log()') = '42501'
  and t.state('select campus.admin_people_stats()') = '42501' and t.state($q$select campus.admin_delete_user(t.u('a'), t.m('a'))$q$) = '42501', 'מנהל/ת לא רואים את מסכי מנהל המערכת');
select t.login(t.u('boss'));
insert into t.v select 'ov', campus.admin_overview(30)::text;
select t.ok((t.v('ov')::jsonb #>> '{people,today}')::int >= 1 and jsonb_array_length(t.v('ov')::jsonb -> 'daily') = 30 and (t.v('ov')::jsonb -> 'courses') @> '[{"course_id":"mg-open","started":1,"finished":0,"progress":20,"exam":95}]', 'סקירה: ' || left((t.v('ov')::jsonb -> 'people')::text, 200));
insert into t.v select 'p', campus.admin_person(t.u('a'))::text;
select t.ok(t.v('p')::jsonb @> '{"cards":2,"managers":[{}],"chapters":[{"ch":"zo01","done":1,"pct":90,"last_pct":80},{"ch":"zh01","pct":30}]}' and jsonb_array_length(t.v('p')::jsonb -> 'evidence') = 1 and jsonb_array_length(t.v('p')::jsonb -> 'log') > 3, 'כל המידע על משתמש');
select t.ok((campus.admin_person(t.u('b')) ->> 'cards') = '0' and campus.admin_person(t.u('b')) -> 'chapters' = '[]', 'רשומה פגומה לא מפילה את המסך');
select t.ok(campus.admin_people_stats() -> t.u('a')::text -> 'c' -> 'mg-open' = '[2, 10]' and jsonb_array_length(campus.admin_log(null, 5)) = 5 and (campus.admin_log((campus.admin_log(null, 5) -> 4 ->> 'id')::bigint, 5) -> 0 ->> 'id')::bigint < (campus.admin_log(null, 5) -> 4 ->> 'id')::bigint, 'רשימה קצרה ויומן בדפים');
select t.ok(t.state($q$select campus.admin_delete_user(t.u('a'), 'no')$q$) = '22023' and t.state($q$select campus.admin_delete_user(t.u('boss'), t.m('boss'))$q$) = '22023' and t.state($q$select campus.admin_delete_user(t.u('adm2'), t.m('adm2'))$q$) = '22023', 'מחיקה רק עם אישור, לא את עצמי ולא מנהל מערכת אחר');
select t.ok(campus.admin_delete_user(t.u('a'), upper(t.m('a'))) ->> 'ok' = 'true' and t.q($q$select not exists (select 1 from auth.users where id = t.u('a')) and not exists (select 1 from campus.profiles where id = t.u('a')) and not exists (select 1 from campus.user_state where user_id = t.u('a'))
  and not exists (select 1 from campus.campus_team where member = t.m('a')) and not exists (select 1 from campus.course_invites where email = t.m('a')) and exists (select 1 from campus.audit_log where action = 'user_deleted' and target_user = t.u('a'))$q$), 'החשבון נמחק עם כל מה שלו, והיומן נשאר');
rollback;
\echo 'ALL MANAGEMENT TESTS PASSED'
