-- בדיקות רמות הגישה לקורס: פתוח, נעול עם בקשת גישה, מוסתר. מה רואים, מה השער מגיש, מי מאשר, ומה לא דולף.
-- משתמשים: boss (מנהלת מערכת), own (אחראי של הקורס הנעול ושל המוסתר), ask (ביקש ואושר), no (ביקש ולא אושר),
--          vip (צורף לקורס המוסתר), cmd (מפקד של vip), trn (חניך בקורס הפרונטלי), out (לומד רגיל).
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
  select ('e0000000-0000-4000-8000-' || lpad(array_position(
    array['boss','own','ask','no','vip','cmd','trn','out'], n)::text, 12, '0'))::uuid;
$$;
create function t.signup(n text) returns void language sql as $$
  insert into auth.users (id, email, raw_user_meta_data) values (t.u(n), 'ca-' || n || '@example.com', jsonb_build_object('name', n));
$$;
grant execute on all functions in schema t to authenticated, anon;
revoke execute on function t.signup(text) from authenticated, anon;
-- מה המחובר מקבל: רשימה של me() או של השער
create function t.me(k text) returns jsonb language sql as $$ select campus.me() -> 'campus' -> k; $$;
create function t.gate(k text) returns jsonb language sql as $$ select campus.course_access() -> 'courses' -> k; $$;
grant execute on function t.me(text), t.gate(text) to authenticated;

update campus.settings set value = '"open"'::jsonb where key = 'registration_mode';
insert into campus.invites (email, role) values ('ca-boss@example.com', 'admin');
insert into campus.invites (email, role) select 'ca-' || n || '@example.com', 'student' from unnest(array['own','ask','no','vip','cmd','trn','out']) n;
select t.signup(n) from unnest(array['boss','own','ask','no','vip','cmd','trn','out']) n;

update campus.courses set status = 'active', enroll_mode = 'open' where course_id in ('apollo', 'spaceeng');
update campus.courses set retired_at = now() where course_id not in ('apollo', 'spaceeng');
insert into campus.courses (course_id, title, status, enroll_mode, settings) values
  ('lockd', 'קורס נעול', 'active', 'request', '{"level":"deep"}'), ('secret', 'קורס מוסתר', 'hidden', 'request', '{"level":"deep"}');
insert into campus.course_units (course_id, unit_id, number, title, position)
  values ('lockd', 'lockd-01', 1, 'פרק נעול', 1), ('secret', 'secret-01', 1, 'פרק מוסתר', 1);
insert into campus.course_owners (course_id, email) values ('lockd', 'ca-own@example.com'), ('secret', 'ca-own@example.com');
insert into campus.course_media (course_id, chapter_id, kind, data) select 'secret', 'secret-01', 'notebook', '{"url":"https://notebooklm.google.com/notebook/x"}'::jsonb;
insert into storage.objects (bucket_id, name) values ('course-media', 'secret/secret-01/podcast-1.m4a'), ('course-media', 'lockd/lockd-01/podcast-1.m4a'), ('course-media', 'apollo/apollo-01/podcast-1.m4a');

-- ===============================================================
-- לומד רגיל
-- ===============================================================
select t.login(t.u('out'));
select t.ok(t.me('see') = '["apollo","lockd","spaceeng"]' and t.me('can') = '["apollo","spaceeng"]'
            and t.me('closed') = '["lockd"]' and t.me('by_request') = '["lockd"]' and t.me('levels') = '{"lockd":"deep"}',
            'לומד רואה את הפתוחים ואת הנעול, לומד רק בפתוחים, ויודע לאיזה קורס מבקשים גישה');
select t.ok(campus.me()::text not like '%secret%' and campus.my_courses()::text not like '%secret%' and campus.course_access()::text not like '%secret%',
            'לקורס המוסתר אין זכר במה שהלומד מקבל, גם לא המזהה');
select t.ok(t.gate('can') = '["apollo","spaceeng"]' and t.gate('see') = '["lockd"]', 'השער מקבל את אותה תשובה');
select t.ok(not exists (select 1 from campus.courses where course_id = 'secret') and exists (select 1 from campus.courses where course_id = 'lockd')
            and not exists (select 1 from campus.course_units where course_id = 'secret') and exists (select 1 from campus.course_units where course_id = 'lockd')
            and not exists (select 1 from campus.course_atoms where course_id not in ('apollo', 'spaceeng')) and exists (select 1 from campus.course_atoms where course_id = 'apollo'),
            'גם קריאה ישירה מהטבלאות לא מראה את המוסתר');
select t.ok(t.state($$select campus.my_learning('secret')$$) = 'P0002' and t.state($$select campus.enroll_course('secret')$$) = 'P0002'
            and t.state($$select campus.my_learning('never-was')$$) = 'P0002' and campus.course_media('secret') = '[]',
            'שאלה על קורס מוסתר נענית כמו שאלה על קורס שלא קיים');
select t.ok((select array_agg(name) from storage.objects where bucket_id = 'course-media') = array['apollo/apollo-01/podcast-1.m4a'],
            'קובץ של NotebookLM נפתח רק בקורס שלומדים בו');
reset role;

-- ===============================================================
-- קורס נעול: בקשה, אישור, סירוב
-- ===============================================================
select t.login(t.u('no'));  select campus.enroll_course('lockd');
select t.login(t.u('ask'));
select t.ok(campus.enroll_course('lockd') ->> 'status' = 'requested', 'לומד מבקש גישה לקורס נעול');
select t.ok(campus.enroll_course('lockd') ->> 'status' = 'requested', 'בקשה שנייה לא משנה דבר');
select t.ok(t.me('asked') = '["lockd"]' and not t.me('can') ? 'lockd' and not t.gate('can') ? 'lockd',
            'הבקשה רשומה, ולא פותחת כלום עד שמאשרים');
select t.login(t.u('own'));
select t.ok(t.me('inbox') = '2' and t.me('can') ? 'lockd' and t.me('hidden') = '["secret"]', 'אחראי הקורס רואה ששתי בקשות מחכות לו');
select t.ok((select count(*) = 2 from jsonb_array_elements(campus.course_people('lockd') -> 'learners') x where x ->> 'state' = 'requested'), 'והן ברשימת האנשים של הקורס');
select campus.course_invite('lockd', array['ca-ask@example.com']);
select campus.course_remove_learner('lockd', 'ca-no@example.com');
select t.ok(t.me('inbox') = '0', 'אחרי התשובות לא מחכה דבר');
select t.login(t.u('ask'));
select t.ok(t.me('can') ? 'lockd' and t.gate('can') ? 'lockd' and t.me('asked') = '[]' and t.me('enrolled') = '["lockd"]', 'מי שאושר לומד בקורס, במסך ובשער');
select t.login(t.u('no'));
select t.ok(t.me('refused') = '["lockd"]' and not t.gate('can') ? 'lockd' and t.state($$select campus.enroll_course('lockd')$$) = '42501', 'מי שלא אושר לא נכנס ולא מבקש שוב');
reset role;
update campus.courses set enroll_mode = 'staff' where course_id = 'lockd';
select t.login(t.u('out'));
select t.ok(t.me('closed') = '["lockd"]' and t.me('by_request') = '[]' and t.state($$select campus.enroll_course('lockd')$$) = '42501', 'קורס בהזמנה בלבד: רואים אותו, ואין בקשה');
reset role;

-- ===============================================================
-- קורס מוסתר: רק מנהל מערכת מצרף
-- ===============================================================
select t.login(t.u('own'));
select t.ok(t.state($$select campus.course_invite('secret', array['ca-out@example.com'])$$) = '42501', 'אחראי של קורס מוסתר לא מצרף אליו אנשים');
select t.login(t.u('boss'));
select t.ok(t.me('can') = '["apollo","lockd","secret","spaceeng"]', 'מנהל מערכת רואה ולומד הכל');
select campus.course_invite('secret', array['ca-vip@example.com', 'ca-later@example.com']);
select campus.admin_set_commander('ca-cmd@example.com');
select campus.team_add(array['ca-vip@example.com'], 'ca-cmd@example.com');
select t.login(t.u('vip'));
select t.ok(t.me('see') ? 'secret' and t.me('hidden') = '["secret"]' and t.gate('can') ? 'secret' and exists (select 1 from campus.course_units where course_id = 'secret')
            and jsonb_array_length(campus.course_media('secret')) = 1 and (select count(*) = 1 from storage.objects where name like 'secret/%'),
            'מי שמנהל מערכת צירף רואה את המוסתר ולומד בו');
insert into campus.user_state (user_id, key, value) values (t.u('vip'), 'campus:dig:sum', '{"v":1,"c":{"secret":{"l":[1,2]},"apollo":{"l":[1,9]}}}');
select t.login(t.u('cmd'));
select t.ok(campus.my_team()::text like '%apollo%' and campus.my_team()::text not like '%secret%', 'מפקד לא לומד מההתקדמות של אנשיו על קורס מוסתר');
select t.login(t.u('boss'));
select t.ok(campus.my_team('ca-cmd@example.com')::text like '%secret%', 'ומנהל מערכת רואה אותה');
select campus.course_remove_learner('secret', 'ca-vip@example.com');
select t.login(t.u('vip'));
select t.ok(not t.me('see') ? 'secret' and t.me('refused') = '[]' and not t.gate('can') ? 'secret', 'מי שהוסר חוזר לא לדעת על הקורס');
reset role;

-- ===============================================================
-- הקורס הפרונטלי לא נפגע כשהעותק הדיגיטלי שלו נסגר, וחשבון חסום לא מקבל דבר
-- ===============================================================
insert into campus.cohorts (name, course_id) values ('מחזור בדיקה', 'apollo');
insert into campus.enrollments (user_id, cohort_id, status) select t.u('trn'), id, 'approved' from campus.cohorts where name = 'מחזור בדיקה';
delete from campus.course_enrollments where user_id = t.u('trn');
update campus.courses set status = 'hidden' where course_id = 'apollo';
select t.login(t.u('trn'));
select t.ok(t.gate('can') ? 'apollo', 'חניך מאושר מקבל את חומרי הקורס שלו גם כשהעותק הדיגיטלי מוסתר');
select t.login(t.u('out'));
select t.ok(not t.gate('can') ? 'apollo' and not t.gate('see') ? 'apollo', 'ולומד אחר לא');
reset role;
update campus.profiles set status = 'blocked' where id = t.u('out');
select t.login(t.u('out'));
select t.ok(t.gate('can') = '[]' and t.gate('see') = '[]' and t.me('see') = '[]', 'חשבון חסום לא רואה אף קורס');
reset role;
set local role anon;
select t.ok(t.denied('select * from campus_private.course_rights()'), 'בלי כניסה אין תשובה');
reset role;

rollback;
\echo ALL COURSE ACCESS TESTS PASSED
