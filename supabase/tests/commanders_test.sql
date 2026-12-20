-- בדיקות המפקדים בקמפוס הדיגיטלי: מינוי לפי מייל, האנשים של כל מפקד, מה מפקד רואה, ומה רואה אחראי קורס.
-- רצות ב-CI אחרי כל המיגרציות. כל כישלון עוצר את הבדיקה עם שגיאה.
-- משתמשים: boss (מנהלת מערכת), cmd1 (מפקד שכבר רשום), cmd2 (מונתה לפני שנכנסה לאתר), cmd3 (מונה ובוטל לפני שנכנס),
--          m1 (לומד מאושר), m2 (נרשם ומחכה לאישור), m3 + m4 (שויכו לפני שנכנסו), out (לומד שאינו של אף מפקד),
--          bad (חסום), own (אחראי קורס).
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
  select ('d1000000-0000-4000-8000-' || lpad(array_position(
    array['boss','cmd1','cmd2','cmd3','m1','m2','m3','m4','out','bad','own'], n)::text, 12, '0'))::uuid;
$$;
create function t.m(n text) returns text language sql immutable as $$ select 'cm-' || n || '@example.com'; $$;
create function t.signup(n text) returns void language sql as $$
  insert into auth.users (id, email, raw_user_meta_data) values (t.u(n), t.m(n), jsonb_build_object('name', n));
$$;
-- קריאה מטבלאות שהדפדפן חסום מהן, בהרשאות בעל בסיס הנתונים
create function t.q(sql text) returns boolean language plpgsql security definer as $$
declare r boolean;
begin
  execute sql into r;
  return r;
end $$;
create function t.st(n text) returns text language sql stable security definer as $$
  select status from campus.profiles where id = t.u(n);
$$;
-- התוצאה שחזרה למייל אחד מתוך team_add
create function t.res(j jsonb, n text) returns text language sql immutable as $$
  select x ->> 'result' from jsonb_array_elements(j -> 'results') x where x ->> 'email' = t.m(n);
$$;
-- השורה של אדם אחד מתוך my_team
create function t.row(j jsonb, n text) returns jsonb language sql immutable as $$
  select x from jsonb_array_elements(j -> 'people') x where x ->> 'email' = t.m(n);
$$;
grant execute on all functions in schema t to authenticated, anon;
revoke execute on function t.signup(text) from authenticated, anon;

update campus.settings set value = '"approval"'::jsonb where key = 'registration_mode';
insert into campus.invites (email, role) values (t.m('boss'), 'admin'), (t.m('cmd1'), 'student'), (t.m('m1'), 'student'),
  (t.m('out'), 'student'), (t.m('bad'), 'student'), (t.m('own'), 'student');
select t.signup('boss'), t.signup('cmd1'), t.signup('m1'), t.signup('m2'), t.signup('out'), t.signup('bad'), t.signup('own');
update campus.profiles set status = 'blocked' where id = t.u('bad');
select t.ok(t.st('boss') = 'active' and t.st('cmd1') = 'active' and t.st('m1') = 'active' and t.st('m2') = 'pending' and t.st('bad') = 'blocked',
            'נקודת הפתיחה: מוזמנים מאושרים, מי שנרשם לבד מחכה, וחשבון אחד חסום');

-- ===============================================================
-- הטבלאות סגורות לדפדפן
-- ===============================================================
select t.login(t.u('m1'));
select t.ok(t.denied('select 1 from campus.campus_commanders') and t.denied('select 1 from campus.campus_team'),
            'לומד לא קורא ישירות את טבלאות המפקדים והאנשים שלהם');
select t.ok(t.denied(format($$insert into campus.campus_commanders (email) values (%L)$$, t.m('m1')))
            and t.denied(format($$insert into campus.campus_team (commander, member) values (%L, %L)$$, t.m('cmd1'), t.m('out'))),
            'לומד לא כותב ישירות לאף אחת מהן');
reset role;
select set_config('role', 'anon', true);
select t.ok(t.state('select campus.my_team()') = '42501' and t.state(format('select campus.team_add(array[%L])', t.m('m1'))) = '42501'
            and t.state(format('select campus.admin_set_commander(%L)', t.m('m1'))) = '42501',
            'מי שלא מחובר לא מגיע לאף אחת מהפונקציות');
reset role;

-- ===============================================================
-- מינוי מפקד: מנהל מערכת בלבד, לפי מייל, גם לפני שהמפקד נכנס לאתר
-- ===============================================================
select t.login(t.u('m1'));
select t.ok(t.state(format('select campus.admin_set_commander(%L)', t.m('m1'))) = '42501'
            and t.state(format('select campus.admin_set_commander(%L, false)', t.m('cmd1'))) = '42501',
            'לומד לא ממנה מפקד ולא מסיר מפקד');
select t.ok((select campus.me() -> 'campus' ->> 'commander') = 'false' and (select campus.me() -> 'campus' -> 'commanders') = '[]'::jsonb
            and (select campus.me() -> 'campus' ->> 'team') = '0',
            'me() של לומד: לא מפקד, ואין לו מפקדים');
select t.ok(t.state('select campus.my_team()') = '42501' and t.state(format('select campus.team_add(array[%L])', t.m('out'))) = '42501'
            and t.state(format('select campus.team_remove(%L)', t.m('out'))) = '42501',
            'מי שלא מונה למפקד לא רואה רשימה, לא מוסיף ולא מסיר');
reset role;

select t.login(t.u('boss'));
select t.ok(t.state($$select campus.admin_set_commander('not-an-email')$$) = '22023'
            and t.state(format('select campus.admin_set_commander(%L)', t.m('bad'))) = '42501',
            'מינוי: כתובת לא תקינה נדחית, וחשבון חסום לא ממונה');
select campus.admin_set_commander(upper(t.m('cmd1'))) as a1 \gset
select campus.admin_set_commander(t.m('cmd2')) as a2 \gset
select campus.admin_set_commander(t.m('cmd3')) as a3 \gset
select t.ok((:'a1'::jsonb ->> 'invited') = 'false' and (:'a2'::jsonb ->> 'invited') = 'true' and (:'a3'::jsonb ->> 'invited') = 'true',
            'מינוי של חשבון קיים נכנס לתוקף מיד, ושל מי שעוד לא נכנס מחכה לכניסה הראשונה');
select campus.admin_set_commander(t.m('cmd1'));
reset role;
select t.ok((select count(*) = 3 from campus.campus_commanders) and (select count(*) = 1 from campus.campus_commanders where email = t.m('cmd1'))
            and (select count(*) = 3 from campus.audit_log where action = 'commander_added'),
            'המייל נשמר באותיות קטנות, מינוי חוזר לא מכפיל, וכל מינוי נרשם ביומן פעם אחת');

-- ===============================================================
-- המפקד מוסיף את האנשים שלו בעצמו, לפי רשימת מיילים
-- ===============================================================
select t.login(t.u('cmd1'));
select t.ok((select campus.me() -> 'campus' ->> 'commander') = 'true' and (select campus.me() -> 'campus' ->> 'team') = '0',
            'me() של מפקד: מונה, ועוד אין לו אנשים');
select t.ok((select jsonb_array_length(campus.my_team() -> 'people')) = 0 and (select campus.my_team() ->> 'mine') = 'true'
            and (select campus.my_team() -> 'commander' ->> 'email') = t.m('cmd1'),
            'רשימה ריקה של מפקד חדש');
select t.ok(t.state('select campus.team_add(array[]::text[])') = '22023'
            and t.state($$select campus.team_add((select array_agg('x' || g || '@example.com') from generate_series(1, 201) g))$$) = '22023',
            'הוספה: בין כתובת אחת ל-200 בקריאה');
select campus.team_add(array[t.m('m1'), ' ' || upper(t.m('m2')) || ' ', t.m('m3'), t.m('bad'), 'not-an-email', t.m('cmd1'), t.m('m1'), '']) as r1 \gset
select t.ok(t.res(:'r1', 'm1') = 'added' and t.res(:'r1', 'm2') = 'added' and t.res(:'r1', 'm3') = 'invited' and t.res(:'r1', 'bad') = 'blocked'
            and t.res(:'r1', 'cmd1') = 'self' and (:'r1'::jsonb ->> 'commander') = t.m('cmd1')
            and (select count(*) = 1 from jsonb_array_elements(:'r1'::jsonb -> 'results') x where x ->> 'result' = 'invalid')
            and jsonb_array_length(:'r1'::jsonb -> 'results') = 6,
            'הוספה: תוצאה לכל כתובת (צורף, יצורף בכניסה הראשונה, חסום, לא תקינה, המפקד עצמו), וכתובת כפולה פעם אחת');
select t.ok(t.st('m2') = 'active', 'חשבון שחיכה לאישור מאושר כשמפקד מוסיף אותו');
select campus.team_add(array[t.m('m1')]) as r1b \gset
select t.ok(t.res(:'r1b', 'm1') = 'added', 'הוספה חוזרת של אותו אדם לא נכשלת');
reset role;
select t.ok((select count(*) = 3 from campus.campus_team where commander = t.m('cmd1'))
            and (select count(*) = 3 from campus.audit_log where action = 'team_added' and actor = t.u('cmd1')),
            'שלושה אנשים ברשימה (חשבון חסום והמפקד עצמו לא נכנסו), וכל הוספה נרשמה ביומן פעם אחת');

-- מה המפקד רואה: שם, מייל, מצב החשבון, והתקציר שהדפדפן של הלומד שמר בחשבון
select t.login(t.u('m1'));
insert into campus.user_state (key, value) values
  ('campus:dig:sum', '{"v":1,"c":{"apollo":{"l":[7,69],"ch":[1,13],"at":"2026-12-19"}},"day":"2026-12-19","streak":3,"days":["2026-12-17","2026-12-18","2026-12-19"]}'),
  ('campus:dig:solo', '{"v":1,"topics":{},"cards":{}}');
select t.ok((select jsonb_agg(x ->> 'name') from jsonb_array_elements(campus.me() -> 'campus' -> 'commanders') x) = '["cmd1"]'::jsonb,
            'הלומד רואה מי המפקד שרואה את ההתקדמות שלו (שם בלבד)');
reset role;
select t.ok(not exists (select 1 from campus.topic_progress where user_id = t.u('m1'))
            and not exists (select 1 from campus_private.learning_errors),
            'המפתחות של הקמפוס הדיגיטלי (campus:dig:*) לא נכנסים לרשומת הלמידה של הקורס הפרונטלי ולא יוצרים תקלה');
select t.login(t.u('m2'));
insert into campus.user_state (key, value) values ('campus:dig:sum', '"not an object"');
reset role;
select t.login(t.u('cmd1'));
select campus.my_team() as t1 \gset
select t.ok(jsonb_array_length(:'t1'::jsonb -> 'people') = 3
            and (t.row(:'t1', 'm1') ->> 'state') = 'active' and (t.row(:'t1', 'm1') ->> 'name') = 'm1'
            and (t.row(:'t1', 'm1') -> 'sum' -> 'c' -> 'apollo' -> 'l') = '[7, 69]'::jsonb and (t.row(:'t1', 'm1') ->> 'sum_at') is not null
            and (t.row(:'t1', 'm3') ->> 'state') = 'invited' and (t.row(:'t1', 'm3') -> 'sum') = 'null'::jsonb,
            'הרשימה של המפקד: מצב החשבון וההתקדמות של כל אחד, ומי שעוד לא נכנס מסומן כך');
select t.ok((t.row(:'t1', 'm2') -> 'sum') = 'null'::jsonb, 'תקציר שאינו אובייקט לא מוצג למפקד');
select t.ok(not (t.row(:'t1', 'm1') ? 'phone') and not (t.row(:'t1', 'm1') ? 'org') and not (:'t1'::text like '%campus:dig:solo%'),
            'המפקד לא מקבל טלפון, פרטי הרשמה או את הרשומה המלאה');
select t.ok(t.state(format('select campus.my_team(%L)', t.m('cmd2'))) = '42501'
            and t.state(format('select campus.team_add(array[%L], %L)', t.m('out'), t.m('cmd2'))) = '42501'
            and t.state(format('select campus.team_remove(%L, %L)', t.m('m1'), t.m('cmd2'))) = '42501',
            'מפקד לא רואה ולא משנה רשימה של מפקד אחר');
select t.ok(t.state(format('select campus.admin_set_commander(%L)', t.m('out'))) = '42501'
            and t.state('select campus.manage_people()') = '42501',
            'מפקד אינו מנהל: הוא לא ממנה מפקדים ולא רואה את כל החשבונות');
reset role;

-- תקציר גדול מדי לא מוצג
select t.login(t.u('m2'));
update campus.user_state set value = jsonb_build_object('v', 1, 'pad', repeat(md5(random()::text), 2000)) where key = 'campus:dig:sum';
reset role;
select t.login(t.u('cmd1'));
select t.ok((t.row(campus.my_team(), 'm2') -> 'sum') = 'null'::jsonb, 'תקציר גדול מדי לא מוצג למפקד');
reset role;

-- ===============================================================
-- מנהל מערכת רואה ומעדכן את הרשימה של כל מפקד, גם לפני שהמפקד נכנס
-- ===============================================================
select t.login(t.u('boss'));
select t.ok(t.state('select campus.my_team()') = '42501', 'מנהל שלא מונה למפקד: אין לו רשימה משלו');
select t.ok((select jsonb_array_length(campus.my_team(t.m('cmd1')) -> 'people')) = 3 and (select campus.my_team(t.m('cmd1')) ->> 'mine') = 'false'
            and t.state(format('select campus.my_team(%L)', t.m('out'))) = 'P0002',
            'מנהל רואה את הרשימה של מפקד מסוים, ומי שאינו מפקד אין לו רשימה');
select campus.team_add(array[t.m('m1'), t.m('m4')], t.m('cmd2')) as r2 \gset
select t.ok(t.res(:'r2', 'm1') = 'added' and t.res(:'r2', 'm4') = 'invited', 'מנהל מוסיף אנשים למפקדת שעוד לא נכנסה לאתר');
select campus.team_add(array[t.m('out')], t.m('cmd3'));
reset role;

-- ===============================================================
-- כניסה ראשונה: מי שמונה למפקד או שויך למפקד מאושר מיד
-- ===============================================================
select t.signup('cmd2'), t.signup('m3'), t.signup('m4');
select t.ok(t.st('cmd2') = 'active' and t.st('m3') = 'active' and t.st('m4') = 'active',
            'מפקדת שמונתה מראש ואנשים ששויכו מראש מאושרים בכניסה הראשונה, בלי לחכות למנהל');
select t.ok((select count(*) = 3 from campus.audit_log where action = 'approved_by_course' and target_user in (t.u('cmd2'), t.u('m3'), t.u('m4'))),
            'האישור האוטומטי נרשם ביומן');
select t.login(t.u('cmd2'));
select t.ok((select campus.me() -> 'campus' ->> 'commander') = 'true' and (select campus.me() -> 'campus' ->> 'team') = '2'
            and (select jsonb_array_length(campus.my_team() -> 'people')) = 2,
            'המפקדת שנכנסה מוצאת את האנשים שהוכנו לה');
reset role;
select t.login(t.u('m1'));
select t.ok((select jsonb_agg(x ->> 'name' order by x ->> 'name') from jsonb_array_elements(campus.me() -> 'campus' -> 'commanders') x) = '["cmd1", "cmd2"]'::jsonb,
            'לומד יכול להיות אצל שני מפקדים, והוא רואה את שניהם');
reset role;

-- ===============================================================
-- הסרה מהרשימה: המפקד לעצמו. החשבון של האדם לא משתנה
-- ===============================================================
select t.login(t.u('m1'));
select t.ok(t.state(format('select campus.team_remove(%L, %L)', t.m('m1'), t.m('cmd1'))) = '42501', 'לומד לא מסיר את עצמו מהרשימה של המפקד');
reset role;
select t.login(t.u('cmd1'));
select t.ok(t.state($$select campus.team_remove('not-an-email')$$) = '22023' and t.state(format('select campus.team_remove(%L)', t.m('out'))) = 'P0002',
            'הסרה: כתובת לא תקינה נדחית, ומי שלא ברשימה לא נמצא');
select campus.team_remove(t.m('m2'));
select t.ok((select jsonb_array_length(campus.my_team() -> 'people')) = 2 and t.state(format('select campus.team_remove(%L)', t.m('m2'))) = 'P0002',
            'אחרי ההסרה נשארו שניים, והסרה חוזרת לא מוצאת את האדם');
reset role;
select t.ok(t.st('m2') = 'active' and (select count(*) = 1 from campus.audit_log where action = 'team_removed' and actor = t.u('cmd1') and target_user = t.u('m2')),
            'החשבון של מי שהוסר נשאר מאושר, וההסרה נרשמה ביומן');

-- ===============================================================
-- התמונה של מנהל המערכת: מי מפקד, כמה אנשים יש לו, ומי המפקדים של כל חשבון
-- ===============================================================
select t.login(t.u('boss'));
select campus.manage_people() as mp \gset
select t.ok((select (x ->> 'commander') = 'true' and (x ->> 'team') = '2' from jsonb_array_elements(:'mp'::jsonb -> 'people') x where x ->> 'email' = t.m('cmd1'))
            and (select (x ->> 'commander') = 'false' and (x -> 'commanders') = jsonb_build_array(t.m('cmd1'), t.m('cmd2'))
                   from jsonb_array_elements(:'mp'::jsonb -> 'people') x where x ->> 'email' = t.m('m1')),
            'כל החשבונות: מפקד מסומן עם מספר האנשים שלו, ולכל לומד רשומים המפקדים שלו');
select t.ok((select jsonb_agg(x ->> 'email' order by x ->> 'email') from jsonb_array_elements(:'mp'::jsonb -> 'commanders') x)
              = jsonb_build_array(t.m('cmd1'), t.m('cmd2'), t.m('cmd3'))
            and (select (x ->> 'people') = '2' and (x ->> 'joined') = 'true' from jsonb_array_elements(:'mp'::jsonb -> 'commanders') x where x ->> 'email' = t.m('cmd2'))
            and (select (x ->> 'people') = '1' and (x ->> 'joined') = 'false' from jsonb_array_elements(:'mp'::jsonb -> 'commanders') x where x ->> 'email' = t.m('cmd3')),
            'רשימת המפקדים: כל מפקד עם מספר האנשים שלו, ומי שעוד לא נכנס מסומן כך');
select t.ok((select (x ->> 'commander') = 'true' from jsonb_array_elements(:'mp'::jsonb -> 'invited') x where x ->> 'email' = t.m('cmd3')),
            'מפקד שמונה ועוד לא נכנס מופיע ברשימת "הוזמנו ועוד לא נכנסו"');

-- ביטול מה שמחכה למייל שעוד לא נכנס: גם מינוי כמפקד (עם הרשימה שלו) וגם שיוך למפקד
select campus.team_add(array['cm-later@example.com'], t.m('cmd1'));
select t.ok((select (x -> 'team_of') = jsonb_build_array(t.m('cmd1')) from jsonb_array_elements(campus.manage_people() -> 'invited') x where x ->> 'email' = 'cm-later@example.com'),
            'מי ששויך למפקד ועוד לא נכנס מופיע ברשימת המוזמנים, עם המפקד שלו');
select campus.admin_cancel_invite('cm-later@example.com');
select campus.admin_cancel_invite(t.m('cmd3'));
reset role;
select t.ok(not exists (select 1 from campus.campus_team where member = 'cm-later@example.com')
            and not exists (select 1 from campus.campus_commanders where email = t.m('cmd3'))
            and not exists (select 1 from campus.campus_team where commander = t.m('cmd3')),
            'ביטול: השיוך נמחק, והמינוי של המפקד נמחק עם הרשימה שלו');
select t.signup('cmd3');
select t.ok(t.st('cmd3') = 'pending', 'מי שהמינוי שלו בוטל לפני שנכנס מחכה לאישור כמו כל נרשם');

-- ===============================================================
-- אחראי קורס רואה את ההתקדמות של הלומדים בקורס שלו (אותו תקציר, הקורס שלו בלבד)
-- ===============================================================
select t.login(t.u('boss'));
select campus.admin_set_course_owner('apollo', t.m('own'));
select campus.course_invite('apollo', array[t.m('m1'), t.m('m3')]);
reset role;
select t.login(t.u('own'));
select campus.course_people('apollo') as cp \gset
select t.ok((select (x -> 'dig' -> 'l') = '[7, 69]'::jsonb and (x ->> 'dig_at') is not null and not (x -> 'dig' ? 'c')
               from jsonb_array_elements(:'cp'::jsonb -> 'learners') x where x ->> 'email' = t.m('m1'))
            and (select (x -> 'dig') = 'null'::jsonb from jsonb_array_elements(:'cp'::jsonb -> 'learners') x where x ->> 'email' = t.m('m3')),
            'אחראי הקורס רואה שיעורים ופרקים של כל לומד בקורס שלו, ומי שעוד לא למד בלי התקדמות');
select t.ok(t.state('select campus.my_team()') = '42501', 'אחראי קורס אינו מפקד: אין לו רשימת אנשים');
reset role;

-- ===============================================================
-- חשבון חסום והסרת המינוי
-- ===============================================================
update campus.profiles set status = 'blocked' where id = t.u('cmd2');
select t.login(t.u('cmd2'));
select t.ok(t.state('select campus.my_team()') = '42501' and (select campus.me() -> 'campus' ->> 'commander') = 'false',
            'מפקדת שהחשבון שלה נחסם לא רואה את האנשים שלה');
reset role;
select t.login(t.u('m1'));
select t.ok((select jsonb_agg(x ->> 'name') from jsonb_array_elements(campus.me() -> 'campus' -> 'commanders') x) = '["cmd1"]'::jsonb,
            'מפקדת חסומה לא מוצגת ללומד כמי שרואה את ההתקדמות שלו');
reset role;

select t.login(t.u('boss'));
select campus.admin_set_commander(t.m('cmd1'), false);
select t.ok(t.state(format('select campus.admin_set_commander(%L, false)', t.m('cmd1'))) = 'P0002', 'הסרת מינוי שלא קיים לא נמצאת');
reset role;
select t.ok(not exists (select 1 from campus.campus_team where commander = t.m('cmd1'))
            and (select count(*) = 1 and (min(details ->> 'team')) = '2' from campus.audit_log where action = 'commander_removed'),
            'הסרת המינוי מוחקת את רשימת האנשים של המפקד, ונרשמת ביומן עם מספרם');
select t.login(t.u('cmd1'));
select t.ok(t.state('select campus.my_team()') = '42501' and (select campus.me() -> 'campus' ->> 'commander') = 'false',
            'מי שהמינוי שלו הוסר כבר לא רואה אף אחד');
reset role;
select t.ok(t.st('cmd1') = 'active' and t.st('m1') = 'active', 'החשבונות עצמם לא השתנו');

-- מחיקת חשבון של לומד לא משאירה את ההתקדמות שלו אצל המפקד
select t.login(t.u('boss'));
select campus.admin_set_commander(t.m('cmd1'));
select campus.team_add(array[t.m('m1')], t.m('cmd1'));
reset role;
delete from auth.users where id = t.u('m1');
select t.login(t.u('cmd1'));
select t.ok((t.row(campus.my_team(), 'm1') ->> 'state') = 'invited' and (t.row(campus.my_team(), 'm1') -> 'sum') = 'null'::jsonb,
            'אחרי מחיקת החשבון של לומד המפקד רואה רק כתובת שמחכה, בלי התקדמות');
reset role;

rollback;
\echo ALL COMMANDERS TESTS PASSED
