-- בדיקות תשתית הקמפוס: תפקידים (מנהל מערכת, אחראי קורס, לומד), הזמנה לקורס לפי מייל, קורסים בהקמה ופניות.
-- רצות ב-CI אחרי כל המיגרציות. כל כישלון עוצר את הבדיקה עם שגיאה.
-- משתמשים: boss (מנהלת מערכת), own1 (אחראי קורס שכבר רשום), own2 (מונתה לפני שנכנסה לאתר), own3 (אחראי של קורס אחר),
--          l1 (לומד מאושר), l2 (נרשם ומחכה לאישור), l3 + l4 (הוזמנו לפני שנכנסו), wait (מחכה לאישור, בלי הזמנה),
--          bad (חסום), pre (אושר מראש על ידי מנהל), gone (הוזמן וההזמנה בוטלה).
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
  select ('d0000000-0000-4000-8000-' || lpad(array_position(
    array['boss','own1','own2','own3','l1','l2','l3','l4','wait','bad','pre','gone'], n)::text, 12, '0'))::uuid;
$$;
create function t.signup(n text) returns void language sql as $$
  insert into auth.users (id, email, raw_user_meta_data) values (t.u(n), 'ro-' || n || '@example.com', jsonb_build_object('name', n));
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
create function t.enr(n text, c text) returns text language sql stable security definer as $$
  select status from campus.course_enrollments where user_id = t.u(n) and course_id = c;
$$;
-- התוצאה שחזרה למייל אחד מתוך course_invite / admin_invite
create function t.res(j jsonb, n text) returns text language sql immutable as $$
  select x ->> 'result' from jsonb_array_elements(j -> 'results') x where x ->> 'email' = 'ro-' || n || '@example.com';
$$;
grant execute on all functions in schema t to authenticated, anon;
revoke execute on function t.signup(text) from authenticated, anon;

update campus.settings set value = '"approval"'::jsonb where key = 'registration_mode';
insert into campus.invites (email, role) values ('ro-boss@example.com', 'admin'), ('ro-own1@example.com', 'student'),
  ('ro-own3@example.com', 'student'), ('ro-l1@example.com', 'student'), ('ro-bad@example.com', 'student');
select t.signup('boss'), t.signup('own1'), t.signup('own3'), t.signup('l1'), t.signup('l2'), t.signup('wait'), t.signup('bad');
update campus.profiles set status = 'blocked' where id = t.u('bad');
select t.ok(t.st('boss') = 'active' and t.st('own1') = 'active' and t.st('l2') = 'pending' and t.st('wait') = 'pending' and t.st('bad') = 'blocked',
            'נקודת הפתיחה: מוזמנים מאושרים, מי שנרשם לבד מחכה, וחשבון אחד חסום');

-- ===============================================================
-- הטבלאות סגורות לדפדפן
-- ===============================================================
select t.login(t.u('l1'));
select t.ok(t.denied('select 1 from campus.course_owners') and t.denied('select 1 from campus.course_invites')
            and t.denied('select 1 from campus.inquiries'),
            'לומד לא קורא ישירות את טבלאות האחראים, ההזמנות והפניות');
select t.ok(t.denied($$insert into campus.course_owners (course_id, email) values ('apollo', 'ro-l1@example.com')$$)
            and t.denied($$insert into campus.course_invites (course_id, email) values ('apollo', 'ro-x@example.com')$$)
            and t.denied($$insert into campus.inquiries (kind, details) values ('contact', '{}')$$),
            'לומד לא כותב ישירות לאף אחת מהן');
reset role;
select set_config('role', 'anon', true);
select t.ok(t.state('select campus.manage_courses()') = '42501' and t.state($$select campus.send_inquiry('contact', '{}')$$) = '42501'
            and t.state('select campus.my_inquiries()') = '42501' and t.state($$select campus.course_people('apollo')$$) = '42501',
            'מי שלא מחובר לא מפעיל אף פונקציה');
reset role;

-- ===============================================================
-- קורס בהקמה: רק מנהל מערכת יוצר, מעדכן ומוחק
-- ===============================================================
select t.login(t.u('l1'));
select t.ok(t.state($$select campus.admin_save_course('newc', '{"title":"קורס חדש"}')$$) = '42501'
            and t.state($$select campus.admin_delete_course('apollo')$$) = '42501'
            and t.state($$select campus.admin_set_course_owner('apollo', 'ro-l1@example.com')$$) = '42501'
            and t.state('select campus.manage_people()') = '42501'
            and t.state($$select campus.admin_invite(array['ro-x@example.com'])$$) = '42501'
            and t.state($$select campus.admin_cancel_invite('ro-x@example.com')$$) = '42501'
            and t.state('select campus.admin_inquiries()') = '42501'
            and t.state($$select campus.admin_set_inquiry(1, '{"status":"done"}')$$) = '42501',
            'לומד לא מפעיל אף פעולת ניהול');
reset role;

select t.login(t.u('boss'));
select t.ok(t.state($$select campus.admin_save_course('Bad Id', '{"title":"x"}')$$) = '22023'
            and t.state($$select campus.admin_save_course('newc', '{}')$$) = '22023'
            and t.state($$select campus.admin_save_course('newc', '{"title":"קורס","color":"red"}')$$) = '22023'
            and t.state($$select campus.admin_save_course('newc', '{"title":"קורס","status":"open"}')$$) = '22023'
            and t.state($$select campus.admin_save_course('newc', '{"title":"קורס","enroll_mode":"all"}')$$) = '22023'
            and t.state($$select campus.admin_save_course('newc', '{"title":"קורס","settings":[1]}')$$) = '22023',
            'קורס חדש נדחה כשהמזהה, השם, המצב או ההגדרות לא תקינים');
select campus.admin_save_course('newc', '{"title":"  תקשורת   לוויינית ","subtitle":"מבוא","settings":{"field":"תקשורת","unit":"גוף לדוגמה"}}') as nc \gset
select t.ok(:'nc'::jsonb ->> 'title' = 'תקשורת לוויינית' and :'nc'::jsonb ->> 'status' = 'hidden' and :'nc'::jsonb ->> 'enroll_mode' = 'open'
            and :'nc'::jsonb -> 'settings' = '{"stage":"planned","field":"תקשורת","unit":"גוף לדוגמה"}'::jsonb
            and (:'nc'::jsonb ->> 'position')::int > (select position from campus.courses where course_id = 'apollo'),
            'קורס חדש נוצר מוסתר, מסומן "בהקמה", בסוף הרשימה, והשם מנוקה מרווחים');
select campus.admin_save_course('newc', '{"title":"תקשורת לוויינית למתחילים","settings":{"stage":"building","unit":null}}') as nc2 \gset
select t.ok(:'nc2'::jsonb ->> 'title' = 'תקשורת לוויינית למתחילים' and :'nc2'::jsonb ->> 'subtitle' = 'מבוא'
            and :'nc2'::jsonb -> 'settings' = '{"stage":"building","field":"תקשורת"}'::jsonb,
            'לקורס בהקמה אפשר לשנות שם, וההגדרות מתמזגות (null מוחק מפתח)');
select t.ok(t.state($$select campus.admin_save_course('apollo', '{"title":"שם אחר"}')$$) = '22023'
            and (select title <> 'שם אחר' from campus.courses where course_id = 'apollo'),
            'לקורס שכבר יש לו תוכן אי אפשר לשנות שם: השם בא מקובצי הקורס');
select campus.admin_save_course('apollo', '{"enroll_mode":"staff"}');
select t.ok((select enroll_mode = 'staff' and status = 'active' from campus.courses where course_id = 'apollo'),
            'לקורס בנוי אפשר לשנות את אופן ההצטרפות');
select campus.admin_save_course('apollo', '{"enroll_mode":"open"}');
select t.ok(t.q($$select count(*) = 1 from campus.audit_log where action = 'course_created' and details ->> 'course_id' = 'newc'$$)
            and t.q($$select count(*) >= 3 from campus.audit_log where action = 'course_changed'$$),
            'יצירה ושינוי של קורס נרשמים ביומן הפעולות');
select t.ok(t.state($$select campus.admin_delete_course('apollo')$$) = '22023' and t.state($$select campus.admin_delete_course('nope')$$) = 'P0002',
            'קורס עם תוכן לא נמחק, וקורס שלא קיים מחזיר "לא נמצא"');
reset role;

-- ===============================================================
-- אחראי/ת קורס: מינוי לפי מייל
-- ===============================================================
select t.login(t.u('boss'));
select t.ok(t.state($$select campus.admin_set_course_owner('apollo', 'not-an-email')$$) = '22023'
            and t.state($$select campus.admin_set_course_owner('nope', 'ro-own1@example.com')$$) = 'P0002'
            and t.state($$select campus.admin_set_course_owner('apollo', 'ro-bad@example.com')$$) = '42501',
            'מינוי נדחה: מייל לא תקין, קורס שלא קיים, או חשבון חסום');
select campus.admin_set_course_owner('apollo', ' RO-Own1@Example.com ') as o1 \gset
select campus.admin_set_course_owner('apollo', 'ro-own2@example.com') as o2 \gset
select campus.admin_set_course_owner('newc', 'ro-own3@example.com') as o3 \gset
select t.ok((:'o1'::jsonb ->> 'invited')::boolean = false and (:'o2'::jsonb ->> 'invited')::boolean = true
            and t.q($$select count(*) = 2 from campus.course_owners where course_id = 'apollo'$$)
            and t.q($$select count(*) = 1 from campus.course_owners where email = 'ro-own1@example.com'$$),
            'אחראי ממונה לפי מייל (בלי תלות באותיות גדולות), גם לפני שנכנס לאתר');
select campus.admin_set_course_owner('apollo', 'ro-own1@example.com');
select t.ok(t.q($$select count(*) = 1 from campus.audit_log where action = 'course_owner_added' and details ->> 'email' = 'ro-own1@example.com'$$),
            'מינוי חוזר לא יוצר כפילות, ונרשם ביומן פעם אחת');
select campus.admin_set_course_owner('apollo', 'ro-l2@example.com');
select t.ok(t.st('l2') = 'active', 'מי שמונה כאחראי לא נשאר "ממתין": החשבון שלו מאושר');
select campus.admin_set_course_owner('apollo', 'ro-l2@example.com', false);
update campus.profiles set status = 'pending' where id = t.u('l2');
reset role;

select t.login(t.u('own1'));
select t.ok((select campus.me() -> 'campus' -> 'owner_of') = '["apollo"]'::jsonb and (select campus.me() ->> 'is_admin')::boolean = false,
            'אחראי רואה ב"מי אני" את הקורס שבאחריותו, ואינו מנהל');
select t.ok((select jsonb_array_length(campus.manage_courses() -> 'courses')) = 1
            and (select campus.manage_courses() #>> '{courses,0,course_id}') = 'apollo'
            and (select campus.manage_courses() ->> 'is_admin')::boolean = false,
            'אחראי רואה ברשימת הניהול רק את הקורס שלו');
select t.ok(t.state($$select campus.course_people('newc')$$) = '42501' and t.state($$select campus.course_invite('newc', array['ro-l1@example.com'])$$) = '42501'
            and t.state($$select campus.course_remove_learner('newc', 'ro-l1@example.com')$$) = '42501',
            'אחראי של קורס אחד לא רואה ולא משנה קורס אחר');
select t.ok(t.state($$select campus.admin_set_course_owner('apollo', 'ro-l1@example.com')$$) = '42501'
            and t.state($$select campus.admin_save_course('apollo', '{"status":"hidden"}')$$) = '42501',
            'אחראי לא ממנה אחראים ולא משנה את הגדרות הקורס');
reset role;

select t.login(t.u('l1'));
select t.ok((select campus.manage_courses() -> 'courses') = '[]'::jsonb and (select campus.me() -> 'campus' -> 'owner_of') = '[]'::jsonb
            and t.state($$select campus.course_people('apollo')$$) = '42501'
            and t.state($$select campus.course_invite('apollo', array['ro-x@example.com'])$$) = '42501',
            'לומד רגיל: רשימת ניהול ריקה, ואין לו גישה לאנשי הקורס');
reset role;
select t.login(t.u('wait'));
select t.ok(t.state('select campus.manage_courses()') = '42501' and (select campus.me() -> 'campus' -> 'hidden') = '[]'::jsonb,
            'חשבון שמחכה לאישור לא רואה שום דבר על הקורסים');
reset role;

-- אחראית שמונתה לפני שנכנסה: מאושרת בכניסה הראשונה
select t.signup('own2');
select t.ok(t.st('own2') = 'active'
            and t.q($$select count(*) = 1 from campus.audit_log where action = 'approved_by_course' and target_user = t.u('own2')$$),
            'מי שמונתה כאחראית לפני שנכנסה לאתר מאושרת בכניסה הראשונה, וזה נרשם ביומן');
select t.login(t.u('own2'));
select t.ok((select campus.me() -> 'campus' -> 'owner_of') = '["apollo"]'::jsonb and t.state($$select campus.course_people('apollo')$$) = 'ok',
            'והיא רואה מיד את הקורס שבאחריותה');
reset role;

-- ===============================================================
-- הזמנת לומדים: האחראי מזמין רשימת מיילים בעצמו
-- ===============================================================
select t.login(t.u('own1'));
select t.ok(t.state($$select campus.course_invite('apollo', '{}'::text[])$$) = '22023'
            and t.state($$select campus.course_invite('apollo', array(select 'p' || g || '@example.com' from generate_series(1, 201) g))$$) = '22023',
            'הזמנה נדחית כשהרשימה ריקה או ארוכה מ-200');
select campus.course_invite('apollo', array['ro-l1@example.com', ' RO-L2@example.com', 'ro-l3@example.com', 'ro-l4@example.com',
                                            'ro-gone@example.com', 'ro-bad@example.com', 'not an email', '', 'ro-l3@example.com']) as inv \gset
reset role;
select t.ok(t.res(:'inv', 'l1') = 'enrolled' and t.res(:'inv', 'l2') = 'enrolled' and t.res(:'inv', 'l3') = 'invited'
            and t.res(:'inv', 'bad') = 'blocked'
            and (select count(*) = 1 from jsonb_array_elements(:'inv'::jsonb -> 'results') x where x ->> 'result' = 'invalid'),
            'לכל מייל חוזרת תוצאה: נרשם, הוזמן, חסום או לא תקין (שורה ריקה מדולגת)');
select t.ok(t.enr('l1', 'apollo') = 'active' and (select source = 'staff' and decided_by = t.u('own1') from campus.course_enrollments where user_id = t.u('l1') and course_id = 'apollo'),
            'לומד עם חשבון מאושר נרשם לקורס מיד, ונרשם מי הוסיף אותו');
select t.ok(t.st('l2') = 'active' and t.enr('l2', 'apollo') = 'active',
            'הזמנה של אחראי מאשרת חשבון שחיכה לאישור, בלי לחכות למנהל');
select t.ok(t.st('bad') = 'blocked' and t.enr('bad', 'apollo') is null
            and not exists (select 1 from campus.course_invites where email = 'ro-bad@example.com'),
            'חשבון חסום נשאר חסום ולא נרשם לקורס');
select t.ok((select count(*) = 3 from campus.course_invites where course_id = 'apollo' and accepted_at is null)
            and (select count(*) = 2 from campus.course_invites where course_id = 'apollo' and accepted_at is not null)
            and not exists (select 1 from campus.invites where email in ('ro-l3@example.com', 'ro-l4@example.com', 'ro-gone@example.com')),
            'מי שעוד לא נכנס לאתר מחכה ברשימת ההזמנות של הקורס (פעם אחת גם אם הופיע פעמיים), בלי שורה ברשימת המוזמנים הכללית');
select t.ok((select count(*) = 5 from campus.audit_log where action = 'course_invited' and actor = t.u('own1')),
            'כל הזמנה נרשמת ביומן עם שם המזמין');

-- כניסה ראשונה של מוזמן: מאושר ורשום לקורס
select t.signup('l3');
select t.ok(t.st('l3') = 'active' and t.enr('l3', 'apollo') = 'active'
            and (select accepted_at is not null from campus.course_invites where email = 'ro-l3@example.com')
            and (select count(*) = 1 from campus.audit_log where action = 'course_invite_accepted' and target_user = t.u('l3')),
            'מוזמן שנכנס בפעם הראשונה מאושר, רשום לקורס, וההזמנה מסומנת כמנוצלת');
select t.login(t.u('l3'));
select t.ok((select campus.me() -> 'campus' -> 'enrolled') = '["apollo"]'::jsonb and (select campus.me() -> 'profile' ->> 'status') = 'active',
            'והוא רואה ב"מי אני" שהוא רשום לקורס');
reset role;

-- אנשי הקורס: מה האחראי רואה
select t.login(t.u('own1'));
select campus.course_people('apollo') as cp \gset
reset role;
select t.ok((select count(*) = 3 from jsonb_array_elements(:'cp'::jsonb -> 'learners') x where x ->> 'state' = 'active')
            and (select count(*) = 2 from jsonb_array_elements(:'cp'::jsonb -> 'learners') x where x ->> 'state' = 'invited')
            and jsonb_array_length(:'cp'::jsonb -> 'owners') = 2 and (:'cp'::jsonb ->> 'can_admin')::boolean = false
            and (:'cp'::jsonb #>> '{course,topics}')::int = 69,
            'האחראי רואה את הלומדים, את מי שהוזמן ועוד לא נכנס, ואת האחראים');
select t.ok(:'cp' not like '%phone%' and :'cp' not like '%"org"%'
            and (select bool_and(x ? 'email' and x ? 'topics_read') from jsonb_array_elements(:'cp'::jsonb -> 'learners') x where x ->> 'state' = 'active'),
            'האחראי מקבל שם, מייל והתקדמות בלבד: בלי טלפון ובלי פרטי הרשמה');

-- הסרה וביטול הזמנה
select t.login(t.u('own1'));
select t.ok(t.state($$select campus.course_remove_learner('apollo', 'ro-nobody@example.com')$$) = 'P0002'
            and t.state($$select campus.course_remove_learner('apollo', 'nope')$$) = '22023',
            'הסרה של מי שלא בקורס מחזירה "לא נמצא"');
select campus.course_remove_learner('apollo', 'ro-l2@example.com');
select campus.course_remove_learner('apollo', 'ro-gone@example.com');
reset role;
select t.ok(t.enr('l2', 'apollo') = 'removed' and t.st('l2') = 'active'
            and not exists (select 1 from campus.course_invites where email in ('ro-l2@example.com', 'ro-gone@example.com')),
            'לומד שהוסר מסומן "הוסר" והחשבון שלו לא משתנה. הזמנה שבוטלה נמחקת');
select t.signup('gone');
select t.ok(t.st('gone') = 'pending' and t.enr('gone', 'apollo') is null,
            'מי שההזמנה שלו בוטלה לפני שנכנס מחכה לאישור כמו כל נרשם חדש');
select t.login(t.u('l2'));
select t.ok(t.state($$select campus.enroll_course('apollo')$$) = '42501', 'לומד שהוסר לא חוזר לקורס בעצמו');
reset role;
select t.login(t.u('own1'));
select campus.course_invite('apollo', array['ro-l2@example.com']);
reset role;
select t.ok(t.enr('l2', 'apollo') = 'active', 'הזמנה חוזרת של האחראי מחזירה לומד שהוסר');
update campus.course_enrollments set status = 'completed', completed_at = now() where user_id = t.u('l1') and course_id = 'apollo';
select t.login(t.u('own1'));
select campus.course_invite('apollo', array['ro-l1@example.com']);
reset role;
select t.ok(t.enr('l1', 'apollo') = 'completed', 'מי שסיים את הקורס נשאר "סיים" גם אחרי הזמנה חוזרת');

-- אחראי שהוסר מאבד את הגישה מיד
select t.login(t.u('boss'));
select campus.admin_set_course_owner('apollo', 'ro-own2@example.com', false);
reset role;
select t.login(t.u('own2'));
select t.ok(t.state($$select campus.course_people('apollo')$$) = '42501' and (select campus.me() -> 'campus' -> 'owner_of') = '[]'::jsonb
            and (select campus.manage_courses() -> 'courses') = '[]'::jsonb,
            'אחראי שהוסר מאבד מיד את הגישה לאנשי הקורס');
reset role;
select t.ok((select count(*) = 1 from campus.audit_log where action = 'course_owner_removed' and target_user = t.u('own2')),
            'הסרת אחראי נרשמת ביומן');

-- ===============================================================
-- מנהל המערכת: תמונה אחת של כל האנשים, ואישור מראש ברשימה
-- ===============================================================
select t.login(t.u('boss'));
select campus.manage_courses() as mc \gset
select campus.manage_people() as mp \gset
reset role;
select t.ok((:'mc'::jsonb ->> 'is_admin')::boolean
            and (select count(*) from jsonb_array_elements(:'mc'::jsonb -> 'courses')) = (select count(*) from campus.courses where retired_at is null)
            and (select (x ->> 'learners')::int = 3 and (x ->> 'invited')::int = 1 and jsonb_array_length(x -> 'owners') = 1 and (x ->> 'topics')::int = 69
                   from jsonb_array_elements(:'mc'::jsonb -> 'courses') x where x ->> 'course_id' = 'apollo')
            and (select (x ->> 'units')::int = 0 and x #>> '{settings,stage}' = 'building' and x #>> '{owners,0,email}' = 'ro-own3@example.com'
                   from jsonb_array_elements(:'mc'::jsonb -> 'courses') x where x ->> 'course_id' = 'newc'),
            'מנהל רואה את כל הקורסים: כמה לומדים, כמה הוזמנו, מי האחראים, ואיזה קורס עוד בהקמה');
select t.ok((select count(*) from jsonb_array_elements(:'mp'::jsonb -> 'people')) = (select count(*) from campus.profiles)
            and (select x -> 'owner_of' = '["apollo"]'::jsonb and x ->> 'role' = 'student' from jsonb_array_elements(:'mp'::jsonb -> 'people') x where x ->> 'email' = 'ro-own1@example.com')
            and (select x -> 'courses' = '[{"status": "active", "course_id": "apollo"}]'::jsonb from jsonb_array_elements(:'mp'::jsonb -> 'people') x where x ->> 'email' = 'ro-l3@example.com')
            and (select (x ->> 'me')::boolean and x ->> 'role' = 'admin' from jsonb_array_elements(:'mp'::jsonb -> 'people') x where x ->> 'email' = 'ro-boss@example.com')
            and (select x -> 'courses' = '["apollo"]'::jsonb and x -> 'role' = 'null'::jsonb from jsonb_array_elements(:'mp'::jsonb -> 'invited') x where x ->> 'email' = 'ro-l4@example.com')
            and not exists (select 1 from jsonb_array_elements(:'mp'::jsonb -> 'invited') x where x ->> 'email' in ('ro-l3@example.com', 'ro-own2@example.com')),
            'מנהל רואה כל חשבון עם התפקיד והקורסים שלו, ואת מי שהוזמן ועוד לא נכנס');

select t.login(t.u('boss'));
select campus.admin_invite(array['ro-wait@example.com', 'ro-pre@example.com', 'ro-bad@example.com', 'x y z']) as ai \gset
reset role;
select t.ok(t.res(:'ai', 'wait') = 'active' and t.res(:'ai', 'pre') = 'invited' and t.res(:'ai', 'bad') = 'blocked'
            and t.st('wait') = 'active' and t.st('bad') = 'blocked'
            and (select role = 'student' and accepted_at is null from campus.invites where email = 'ro-pre@example.com'),
            'אישור מראש ברשימה: מי שחיכה מאושר, מי שעוד לא נכנס יאושר בכניסה, וחסום נשאר חסום');
select t.signup('pre');
select t.ok(t.st('pre') = 'active', 'מי שאושר מראש נכנס מאושר');

select t.login(t.u('boss'));
select campus.admin_set_course_owner('newc', 'ro-l4@example.com');
select t.ok(t.state($$select campus.admin_cancel_invite('ro-l3@example.com')$$) = '22023'
            and t.state($$select campus.admin_cancel_invite('ro-never@example.com')$$) = 'P0002',
            'ביטול הזמנה נדחה למי שכבר נכנס לאתר, ולמייל שלא מחכה לו כלום');
select campus.admin_cancel_invite('ro-l4@example.com') as ci \gset
reset role;
select t.ok((:'ci'::jsonb ->> 'removed')::int = 2 and not exists (select 1 from campus.course_invites where email = 'ro-l4@example.com')
            and not exists (select 1 from campus.course_owners where email = 'ro-l4@example.com'),
            'ביטול מוחק את כל מה שחיכה למייל: הזמנה לקורס ומינוי כאחראי');
select t.signup('l4');
select t.ok(t.st('l4') = 'pending' and t.enr('l4', 'apollo') is null, 'ואחרי הביטול הוא נכנס כנרשם רגיל שמחכה לאישור');

-- ===============================================================
-- "מי אני": מה הקמפוס מציג לכל חשבון
-- ===============================================================
select t.login(t.u('boss'));
select campus.admin_save_course('newc', '{"status":"active","enroll_mode":"staff"}');
reset role;
select t.login(t.u('l1'));
select t.ok((select campus.me() -> 'campus' -> 'hidden') ? 'space2' and not (select campus.me() -> 'campus' -> 'hidden') ? 'newc'
            and (select campus.me() -> 'campus' -> 'closed') = '["newc"]'::jsonb
            and (select campus.me() -> 'campus' -> 'enrolled') = '["apollo"]'::jsonb
            and (select (campus.me() -> 'campus' ->> 'inbox')::int) = 0,
            'לומד מקבל אילו קורסים מוסתרים, אילו סגורים ולאילו הוא רשום, ובלי מונה של המנהל');
select t.ok((select jsonb_array_length(campus.me() -> 'forms' -> 'course_request')) = 10
            and (select jsonb_array_length(campus.me() -> 'forms' -> 'contact')) = 2
            and (select jsonb_typeof(campus.me() -> 'forms' -> 'profile')) = 'array' and (select jsonb_typeof(campus.me() -> 'forms' -> 'enroll')) = 'array'
            and (select campus.me() ? 'cohorts' and campus.me() ? 'enrollments' and campus.me() ? 'staff'),
            '"מי אני" מחזירה גם את טופס הבקשה לקורס ואת טופס יצירת הקשר, וכל מה שהיה בה קודם');
reset role;

-- ===============================================================
-- פניות: יצירת קשר ובקשה לקורס חדש
-- ===============================================================
\set course_ok '{"title":"קורס חישה מרחוק","field":"חישה מרחוק","unit":"גוף לדוגמה","audience":"אנשי מקצוע חדשים","learners":"20 עד 50","format":"קורס דיגיטלי ללמידה עצמית","goal":"להבין את עקרונות החישה","materials":"יש חומרים חלקיים","when":"בחצי השנה הקרובה","secret":"x"}'
select t.login(t.u('gone'));   -- חשבון שמחכה לאישור
select t.ok(t.state($$select campus.send_inquiry('contact', '{"topic":"חשבון והרשאות","text":"נרשמתי ואני מחכה לאישור"}')$$) = 'ok'
            and t.state($$select campus.send_inquiry('course', '$$ || :'course_ok' || $$', true)$$) = '42501',
            'חשבון שמחכה לאישור יכול ליצור קשר, אבל לא לבקש קורס חדש');
reset role;
select t.login(t.u('bad'));
select t.ok(t.state($$select campus.send_inquiry('contact', '{"topic":"שאלה","text":"שלום"}')$$) = '42501', 'חשבון חסום לא שולח פניות');
reset role;

select t.login(t.u('l1'));
select t.ok(t.state($$select campus.send_inquiry('other', '{}')$$) = '22023'
            and t.state($$select campus.send_inquiry('contact', '{"topic":"שאלה"}')$$) = '22023'
            and t.state($$select campus.send_inquiry('contact', '{"topic":"משהו אחר","text":"שלום"}')$$) = '22023'
            and t.state($$select campus.send_inquiry('contact', '{"extra":"x"}')$$) = '22023'
            and t.state($$select campus.send_inquiry('course', '$$ || :'course_ok' || $$')$$) = '22023'
            and t.state($$select campus.send_inquiry('course', '{"title":"רק שם"}', true)$$) = '22023',
            'פנייה נדחית: סוג לא מוכר, שדה חובה חסר, אפשרות שלא ברשימה, או בקשה לקורס בלי אישור שהוא בלתי מסווג');
select campus.send_inquiry('course', :'course_ok', true) as q1 \gset
select campus.send_inquiry('contact', '{"topic":"תקלה באתר","text":"  הכפתור   לא עובד  "}') as q2 \gset
select t.ok((:'q1'::jsonb ->> 'status') = 'new' and (select jsonb_array_length(campus.my_inquiries())) = 2
            and (select campus.my_inquiries() -> 0 ->> 'kind') = 'contact'
            and not (select campus.my_inquiries()::text) like '%note%',
            'הפונה רואה את הפניות שלו, החדשה ראשונה, בלי ההערות הפנימיות');
reset role;
select t.ok((select details ->> 'title' = 'קורס חישה מרחוק' and not details ? 'secret' and details ->> 'learners' = '20 עד 50' and user_id = t.u('l1')
               from campus.inquiries where id = (:'q1'::jsonb ->> 'id')::bigint)
            and (select details ->> 'text' = 'הכפתור   לא עובד' from campus.inquiries where id = (:'q2'::jsonb ->> 'id')::bigint)
            and (select count(*) = 3 from campus.audit_log where action = 'inquiry_sent'),
            'נשמרים רק השדות שבטופס, מנוקים, והשליחה נרשמת ביומן');
select t.login(t.u('l1'));
select campus.send_inquiry('contact', '{"topic":"שאלה","text":"3"}'), campus.send_inquiry('contact', '{"topic":"שאלה","text":"4"}'),
       campus.send_inquiry('contact', '{"topic":"שאלה","text":"5"}');
select t.ok(t.state($$select campus.send_inquiry('contact', '{"topic":"שאלה","text":"6"}')$$) = '54000', 'תקרה: לא יותר מ-5 פניות ביממה מחשבון אחד');
reset role;

select t.login(t.u('own1'));
select t.ok((select campus.my_inquiries()) = '[]'::jsonb and t.state('select campus.admin_inquiries()') = '42501',
            'אחראי קורס לא רואה פניות של אחרים');
reset role;

select t.login(t.u('boss'));
select campus.admin_inquiries() as aq \gset
select t.ok((:'aq'::jsonb #>> '{counts,new}')::int = 6 and jsonb_array_length(:'aq'::jsonb -> 'inquiries') = 6
            and (select x #>> '{from,email}' = 'ro-l1@example.com' and x -> 'from' ? 'phone' from jsonb_array_elements(:'aq'::jsonb -> 'inquiries') x
                  where (x ->> 'id') = (:'q1'::jsonb ->> 'id'))
            and (select (campus.me() -> 'campus' ->> 'inbox')::int) = 6,
            'מנהל רואה את כל הפניות עם פרטי הפונה, ומונה הפריטים שמחכים לו מתעדכן');
select t.ok(t.state($$select campus.admin_inquiries('open')$$) = '22023'
            and t.state($$select campus.admin_set_inquiry(999999, '{"status":"done"}')$$) = 'P0002'
            and t.state(format($$select campus.admin_set_inquiry(%s, '{"status":"closed"}')$$, :'q1'::jsonb ->> 'id')) = '22023'
            and t.state(format($$select campus.admin_set_inquiry(%s, '{}')$$, :'q1'::jsonb ->> 'id')) = '22023'
            and t.state(format($$select campus.admin_set_inquiry(%s, '{"course_id":"nope"}')$$, :'q1'::jsonb ->> 'id')) = 'P0002'
            and t.state(format($$select campus.admin_set_inquiry(%s, '{"kind":"contact"}')$$, :'q1'::jsonb ->> 'id')) = '22023',
            'טיפול בפנייה נדחה: מצב לא מוכר, פנייה או קורס שלא קיימים, או מפתח שאסור לשנות');
select campus.admin_set_inquiry((:'q1'::jsonb ->> 'id')::bigint, '{"status":"in_work","reply":" קיבלנו, נחזור אליך השבוע ","note":"לבדוק עם הצוות","course_id":"newc"}') as s1 \gset
select campus.admin_set_inquiry((:'q2'::jsonb ->> 'id')::bigint, '{"status":"done"}');
select t.ok(:'s1'::jsonb ->> 'reply' = 'קיבלנו, נחזור אליך השבוע' and :'s1'::jsonb ->> 'course_id' = 'newc'
            and (select jsonb_array_length(campus.admin_inquiries('done') -> 'inquiries')) = 1
            and (select (campus.me() -> 'campus' ->> 'inbox')::int) = 4,
            'מנהל מעדכן מצב, כותב תשובה והערה, ומקשר את הפנייה לקורס שנפתח');
select campus.admin_set_inquiry((:'q1'::jsonb ->> 'id')::bigint, '{"note":""}');
reset role;
select t.ok((select status = 'in_work' and reply is not null and note is null and handled_by = t.u('boss') and handled_at is not null
               from campus.inquiries where id = (:'q1'::jsonb ->> 'id')::bigint),
            'עדכון של שדה אחד לא נוגע בשאר, וטקסט ריק מוחק את ההערה');
select t.login(t.u('l1'));
select t.ok((select x ->> 'reply' = 'קיבלנו, נחזור אליך השבוע' and x ->> 'status' = 'in_work' and not x ? 'note'
               from jsonb_array_elements(campus.my_inquiries()) x where (x ->> 'id') = (:'q1'::jsonb ->> 'id')),
            'הפונה רואה את התשובה ואת המצב החדש');
reset role;

-- חשבון שהשלים הרשמה ומחכה לאישור נספר במונה של המנהל
select t.login(t.u('l4'));
select campus.register('לומד רביעי', '0501234567', '{}'::jsonb, true);
reset role;
select t.login(t.u('boss'));
select t.ok((select (campus.me() -> 'campus' ->> 'inbox')::int) = 5, 'המונה של המנהל סופר גם חשבון שהשלים הרשמה ומחכה לאישור');

-- הטפסים של הפניות נערכים על ידי מנהל
select t.ok(t.state($$select campus.admin_set_setting('form:contact', '[{"key":"Bad Key","label":"x"}]')$$) = '22023'
            and t.state($$select campus.admin_set_setting('form:nope', '[]')$$) = '22023',
            'טופס לא תקין או מפתח לא מוכר נדחים');
select campus.admin_set_setting('form:contact', '[{"key":"text","label":"הודעה","type":"textarea","required":true,"max":300}]');
reset role;
update campus.inquiries set created_at = now() - interval '2 days' where user_id = t.u('l1');
select t.login(t.u('l1'));
select t.ok(t.state($$select campus.send_inquiry('contact', '{"text":"אחרי שינוי הטופס"}')$$) = 'ok'
            and (select jsonb_array_length(campus.me() -> 'forms' -> 'contact')) = 1,
            'מנהל משנה את טופס יצירת הקשר, והפנייה הבאה נבדקת לפי הטופס החדש');
reset role;

-- ===============================================================
-- מחיקות: קורס בהקמה, וחשבון
-- ===============================================================
select t.login(t.u('boss'));
select t.ok(t.state($$select campus.course_invite('newc', array['ro-l1@example.com'])$$) = 'ok'
            and t.state($$select campus.admin_delete_course('newc')$$) = '22023',
            'קורס שכבר יש בו לומדים לא נמחק');
reset role;
delete from campus.course_enrollments where course_id = 'newc';
select t.login(t.u('boss'));
select campus.admin_delete_course('newc');
reset role;
select t.ok(not exists (select 1 from campus.courses where course_id = 'newc')
            and not exists (select 1 from campus.course_owners where course_id = 'newc')
            and not exists (select 1 from campus.course_invites where course_id = 'newc')
            and (select course_id is null from campus.inquiries where id = (:'q1'::jsonb ->> 'id')::bigint)
            and (select count(*) = 1 from campus.audit_log where action = 'course_deleted'),
            'קורס בהקמה שהתרוקן נמחק עם האחראים וההזמנות שלו, והפנייה שקושרה אליו נשארת');
delete from auth.users where id = t.u('l1');
select t.ok(not exists (select 1 from campus.course_enrollments where user_id = t.u('l1'))
            and (select count(*) > 0 and bool_and(user_id is null) from campus.inquiries where details ->> 'title' = 'קורס חישה מרחוק'),
            'מחיקת חשבון מוחקת את ההרשמות שלו. הפניות נשארות בלי שם הפונה');

-- תקלה בזמן מימוש הזמנה לא עוצרת כניסה ראשונה לאתר
insert into campus.course_invites (course_id, email) values ('apollo', 'ro-own3@example.com');
alter table campus.course_enrollments add constraint t_break check (user_id <> t.u('own3')) not valid;
update campus.profiles set status = 'pending' where id = t.u('own3');
update campus.profiles set status = 'active' where id = t.u('own3');
select t.ok(t.st('own3') = 'active' and t.enr('own3', 'apollo') is null
            and (select count(*) = 1 from campus.audit_log where action = 'course_invite_failed' and target_user = t.u('own3')),
            'תקלה במימוש הזמנה נרשמת ביומן ולא חוסמת את אישור החשבון');
alter table campus.course_enrollments drop constraint t_break;

rollback;
\echo ALL ROLES TESTS PASSED
