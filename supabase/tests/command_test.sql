-- בדיקות הרשמה, בקשות הצטרפות, מערכת המפקדים ונוכחות. רצות ב-CI אחרי כל המיגרציות.
-- משתמשים: yahli + yael (מנהלים), lead (סגל בכיר במחזור א), cmda + cmdb (מפקדים אישיים),
--          t1..t4 (חניכים), stranger (נרשם לקמפוס בלי קורס), other (חניך במחזור ב), pre (חניך שהוזמן מראש),
--          late + late2 (נרשמו בעצמם, והוזמנו רק אחר כך),
--          rc, rl, rs, ro, rk (בקשות עם תפקיד: מפקד, מרצה, מפקד בכיר, חניך שבחר מפקד בטעות, גרסה ישנה של האתר).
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
  select ('b0000000-0000-0000-0000-' || lpad(array_position(
    array['yahli','yael','lead','cmda','cmdb','t1','t2','t3','t4','stranger','other','pre','late','late2','rc','rl','rs','ro','rk','noform'], n)::text, 12, '0'))::uuid;
$$;
create function t.signup(n text) returns void language sql as $$
  insert into auth.users (id, email, raw_user_meta_data) values (t.u(n), n || '@example.com', jsonb_build_object('name', n));
$$;
-- מזהה ההרשמה של משתמש במחזור (ברירת מחדל: מחזור א)
create function t.e(n text, c uuid default 'c1000000-0000-0000-0000-000000000001') returns uuid
language sql stable security definer as $$
  select id from campus.enrollments where user_id = t.u(n) and cohort_id = c;
$$;
-- בדיקה שרצה בהרשאות בעל בסיס הנתונים (לקריאה מטבלאות שה-API חסום מהן) ומחזירה אמת או שקר
create function t.q(sql text) returns boolean language plpgsql security definer as $$
declare r boolean;
begin
  execute sql into r;
  return r;
end $$;
create function t.note(n text) returns uuid language sql stable security definer as $$
  select id from campus.trainee_notes where enrollment_id = t.e(n) order by created_at limit 1;
$$;
create function t.today() returns date language sql stable as $$ select (now() at time zone 'Asia/Jerusalem')::date $$;
grant execute on all functions in schema t to authenticated, anon;
revoke execute on function t.signup(text) from authenticated, anon;

\set c1 '''c1000000-0000-0000-0000-000000000001'''
\set c2 '''c1000000-0000-0000-0000-000000000002'''

insert into campus.cohorts (id, name, course_id) values (:c1, 'מחזור א', 'apollo'), (:c2, 'מחזור ב', 'apollo');
insert into campus.invites (email, role) values ('yahli@example.com', 'admin');
select t.signup('yahli');
select t.ok((select role = 'admin' and status = 'active' from campus.profiles where id = t.u('yahli')), 'המנהל הראשון נכנס דרך הזמנה');
select t.ok((select count(*) >= 1 from campus.cohorts where course_id = 'apollo' and name = 'אפולו · הקורס הפרונטלי'), 'המיגרציה פתחה מחזור ראשון לקורס אפולו');

-- ===================== הרשמה (מצב פתוח) =====================
select t.signup('t1');
select t.login(t.u('t1'));
select t.ok(campus.me() -> 'profile' ->> 'status' = 'pending' and campus.me() ->> 'registration_mode' = 'open'
            and campus.me() -> 'profile' ->> 'registered_at' is null, 'אחרי כניסה עם Google, לפני שהאתר רשם את החשבון: ממתין');
select t.ok(jsonb_array_length(campus.me() -> 'forms' -> 'profile') = 0 and jsonb_array_length(campus.me() -> 'forms' -> 'enroll') = 0,
            'האתר מקבל את הגדרת הטפסים: בהרשמה אין שדות, ובבקשת ההצטרפות רק תפקיד');
select t.ok(jsonb_array_length(campus.me() -> 'cohorts') = 0, 'מי שלא השלים הרשמה לא רואה מחזורים');
select t.ok(t.state($$select campus.register('דנה כהן', '12', '{}', true)$$) = '22023', 'טלפון לא תקין נדחה');
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{"team":"אלפא","rank":"סמל","age":20}')$$) = '42501', 'אין בקשת הצטרפות לפני הרשמה');
-- דפדפן עם גרסה ישנה של האתר עוד שולח את השדות שהורדו מהטופס. ההרשמה מצליחה, והם לא נשמרים.
select t.ok((campus.register('  דנה   כהן ', '050-123 4567', '{"org":"גוף כלשהו","role":"תפקיד כלשהו","hack":"x"}', true) -> 'profile' ->> 'status') = 'active', 'הרשמה עם שם וטלפון בלבד מפעילה את החשבון');
select t.ok((select full_name = 'דנה כהן' and display_name = 'דנה כהן' and phone = '0501234567'
                    and org = '{}'::jsonb and registered_at is not null and terms_at is not null
               from campus.profiles where id = t.u('t1')), 'נשמרים רק שם וטלפון: שיוך שנשלח מגרסה ישנה של האתר לא נשמר');
select t.ok(jsonb_array_length(campus.me() -> 'cohorts') >= 2, 'משתמש רשום רואה את המחזורים הפתוחים');
select t.ok(t.denied($$update campus.profiles set phone = '0500000000' where id = t.u('t1')$$), 'אי אפשר לשנות טלפון ישירות בטבלה');
select t.ok(t.denied($$update campus.profiles set registered_at = null where id = t.u('t1')$$), 'אי אפשר לאפס את ההרשמה ישירות');
select t.ok(t.denied($$update campus.profiles set role = 'admin' where id = t.u('t1')$$), 'נרשם לא יכול להפוך את עצמו למנהל');
select t.ok(t.state($$select campus.register('ד', '050-1234567', '{}')$$) = '22023', 'בעדכון פרטים, שם קצר מדי נדחה');
select t.ok((campus.register('דנה כהן-לוי', '+972501234567', '{}') -> 'profile' ->> 'phone') = '+972501234567', 'עדכון פרטים אחרי ההרשמה, בלי לאשר תנאים שוב');
select t.ok((select count(*) = 1 from campus.profiles), 'נרשם רואה רק את הפרופיל שלו');
reset role;
select t.ok((select count(*) = 1 from campus.audit_log where action = 'registered' and target_user = t.u('t1')), 'ההרשמה נרשמת ביומן הביקורת פעם אחת');

-- המנגנון של שדות נוספים בטופס ההרשמה נשאר, למקרה שמנהל יוסיף שדה: שדה חובה, אפשרות מרשימה, וניקוי של מה שלא בטופס.
-- הבדיקה מגדירה טופס משלה, ובסוף מחזירה את הטופס הריק. חשבון שכבר נרשם ומעדכן פרטים מול טופס ריק מאבד את התשובות הישנות.
update campus.settings set value = $json$[
  {"key":"track","label":"מסלול לימוד","type":"select","required":true,"options":["בוקר","ערב"]},
  {"key":"about","label":"כמה מילים עליי","type":"text","required":false,"max":80}
]$json$::jsonb where key = 'form:profile';
select t.login(t.u('t1'));
select t.ok(t.state($$select campus.register('דנה כהן-לוי', '+972501234567', '{}')$$) = '22023', 'טופס עם שדה חובה: שדה חובה חסר נדחה');
select t.ok(t.state($$select campus.register('דנה כהן-לוי', '+972501234567', '{"track":"לילה"}')$$) = '22023', 'אפשרות שלא ברשימה נדחית');
select campus.register('דנה כהן-לוי', '+972501234567', '{"track":"ערב","about":"לומדת בערבים","hack":"x"}');
reset role;
select t.ok((select org = '{"track":"ערב","about":"לומדת בערבים"}'::jsonb from campus.profiles where id = t.u('t1')), 'התשובות נשמרות נקיות, בלי שדות לא מוכרים');
update campus.settings set value = '[]'::jsonb where key = 'form:profile';
select t.login(t.u('t1'));
select campus.register('דנה כהן-לוי', '+972501234567', '{"track":"ערב"}');
reset role;
select t.ok((select org = '{}'::jsonb from campus.profiles where id = t.u('t1')), 'שדה שהורד מהטופס נמחק מהחשבון בעדכון הפרטים הבא');

-- הכניסה הראשונה בלי טופס (22.12.2026): בלי טלפון, בלי אישור סעיפים, ושם שמגיע מהפרופיל אם לא נשלח שם
update campus.settings set value = '[{"key":"track","label":"מסלול","type":"text","required":true}]'::jsonb where key = 'form:profile';
select t.signup('noform');
select t.login(t.u('noform'));
select t.ok((campus.register('', '', '{}', false) -> 'profile' ->> 'status') = 'active', 'כניסה ראשונה בלי טלפון ובלי אישור סעיפים מפעילה את החשבון, גם כשיש בטופס שדה חובה');
select t.ok((select phone is null and terms_at is null and registered_at is not null and char_length(full_name) >= 2 and org = '{}'::jsonb
               from campus.profiles where id = t.u('noform')), 'נשמר שם מהפרופיל, בלי טלפון ובלי תאריך אישור שלא היה');
reset role;
update campus.settings set value = '[]'::jsonb where key = 'form:profile';
select t.login(t.u('noform'));
select t.ok((campus.register('נועה בלי טלפון', '050-7654321', '{}') -> 'profile' ->> 'phone') = '0507654321', 'טלפון אפשר להוסיף אחר כך');
select t.ok((campus.register('נועה בלי טלפון', null, '{}') -> 'profile' ->> 'phone') is null, 'ואפשר גם למחוק אותו');
reset role;

-- אורח לא מחובר
select set_config('request.jwt.claim.sub', '', true), set_config('role', 'anon', true);
select t.ok(t.state($$select campus.me()$$) = '42501', 'אורח לא מחובר לא יכול לקרוא לפונקציות');
select t.ok(t.state($$select campus.register('אורח', '0501234567', '{}', true)$$) = '42501', 'אורח לא מחובר לא יכול להירשם');
select t.ok(t.state($$select campus.staff_home()$$) = '42501', 'אורח לא מחובר לא נכנס למערכת המפקדים');
reset role;

-- ===================== מצבי הרשמה: באישור מנהל, בהזמנה בלבד =====================
select t.login(t.u('t1'));
select t.ok(t.state($$select campus.admin_set_setting('registration_mode', '"invite"')$$) = '42501', 'רק מנהל משנה את מצב ההרשמה');
reset role;
select t.login(t.u('yahli'));
select t.ok(t.state($$select campus.admin_set_setting('registration_mode', '"whatever"')$$) = '22023', 'מצב הרשמה לא מוכר נדחה');
select t.ok(t.state($$select campus.admin_set_setting('secret', '1')$$) = '22023', 'הגדרה לא מוכרת נדחית');
select t.ok((campus.admin_set_setting('registration_mode', '"approval"') ->> 'ok')::boolean, 'מנהל עובר למצב "באישור מנהל"');
reset role;
select t.signup('stranger');
select t.login(t.u('stranger'));
select t.ok((campus.register('אורי זר', '0521112233', '{}', true) -> 'profile' ->> 'status') = 'pending', 'במצב אישור: נרשם נשאר ממתין');
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{"team":"אלפא","rank":"סמל","age":20}')$$) = '42501', 'ממתין לאישור לא יכול לבקש להצטרף לקורס');
select t.ok(t.denied($$insert into campus.user_state (key, value) values ('campus:x', '1')$$), 'ממתין לאישור לא כותב נתונים');
reset role;
select t.login(t.u('yahli'));
select t.ok((campus.staff_home() ->> 'pending_users')::int = 1, 'מנהל רואה שמישהו ממתין לאישור');
select t.ok((campus.admin_set_user(t.u('stranger'), 'active') ->> 'ok')::boolean, 'מנהל מאשר את הנרשם');
select t.ok((campus.admin_set_setting('registration_mode', '"invite"') ->> 'ok')::boolean, 'מנהל עובר למצב "בהזמנה בלבד"');
reset role;
select t.login(t.u('stranger'));
select t.ok(campus.me() -> 'profile' ->> 'status' = 'active', 'הנרשם שאושר פעיל');
reset role;
select t.signup('other');
select t.login(t.u('other'));
select t.ok(t.state($$select campus.register('נועם אחר', '0531112233', '{}', true)$$) = '42501', 'במצב הזמנה בלבד: מי שלא הוזמן לא נרשם');
reset role;
select t.login(t.u('yahli'));
select campus.admin_set_setting('registration_mode', '"open"');
reset role;
select t.login(t.u('other'));
select t.ok((campus.register('נועם אחר', '0531112233', '{}', true) -> 'profile' ->> 'status') = 'active', 'חזרה למצב פתוח: ההרשמה עובדת');
reset role;

-- ===================== סגל: מנהלים, סגל בכיר ומפקדים אישיים =====================
select t.login(t.u('t1'));
select t.ok(t.state($$select campus.admin_set_staff('c1000000-0000-0000-0000-000000000001', 't1@example.com', 'lead')$$) = '42501', 'חניך לא יכול למנות את עצמו לסגל');
select t.ok(t.state($$select campus.admin_add_admin('t1@example.com')$$) = '42501', 'חניך לא יכול להוסיף מנהלים');
reset role;
select t.login(t.u('yahli'));
select t.ok((campus.admin_set_staff(:c1, 'Lead@Example.com', 'lead') ->> 'invited')::boolean, 'מינוי סגל למי שעוד לא נכנס נשמר כהזמנה');
select t.ok((campus.admin_add_admin('yael@example.com') ->> 'invited')::boolean, 'הוספת מנהלת שעוד לא נכנסה נשמרת כהזמנה');
select t.ok(t.state($$select campus.admin_set_staff('c1000000-0000-0000-0000-000000000001', 'x@example.com', 'boss')$$) = '22023', 'תפקיד סגל לא מוכר נדחה');
select t.ok(jsonb_array_length(campus.staff_team(:c1) -> 'invites') = 1, 'מנהל רואה הזמנות סגל שעוד לא נוצלו');
reset role;
select t.signup('lead');
select t.signup('yael');
select t.ok((select status = 'active' from campus.profiles where id = t.u('lead'))
            and (select role = 'lead' from campus.course_staff where user_id = t.u('lead') and cohort_id = :c1), 'מי שהוזמן לסגל נכנס ישר לסגל המחזור');
select t.ok((select role = 'admin' and status = 'active' from campus.profiles where id = t.u('yael')), 'מפקדת הקורס נכנסת כמנהלת');
select t.signup('cmda');
select t.signup('cmdb');
select t.login(t.u('cmda'));
select campus.register('מפקד א', '0541112233', '{}', true);
reset role;
select t.login(t.u('yahli'));
select t.ok(not (campus.admin_set_staff(:c1, 'cmda@example.com', 'commander') ->> 'invited')::boolean, 'מינוי מפקד שכבר רשום נכנס מיד');
select t.ok(not (campus.admin_set_staff(:c1, 'cmdb@example.com', 'commander') ->> 'invited')::boolean, 'מינוי מפקד שנכנס ועוד לא השלים פרטים');
select t.ok((select status = 'active' from campus.profiles where id = t.u('cmdb')), 'מי שמונה לסגל הופך לפעיל');
select t.ok(jsonb_array_length(campus.staff_team(:c1) -> 'staff') = 3 and jsonb_array_length(campus.staff_team(:c1) -> 'admins') = 2
            and jsonb_array_length(campus.staff_team(:c1) -> 'invites') = 0, 'רשימת הסגל: בכיר אחד, שני מפקדים, שני מנהלים');
reset role;

-- חניך שהוזמן מראש למחזור מאושר בלי בקשה
insert into campus.invites (email, role, cohort_id) values ('pre@example.com', 'student', :c2);
select t.signup('pre');
select t.ok((select status = 'approved' from campus.enrollments where user_id = t.u('pre') and cohort_id = :c2), 'חניך שהוזמן מראש למחזור מאושר אוטומטית');

-- ===================== בקשות הצטרפות =====================
select t.signup('t2'); select t.signup('t3'); select t.signup('t4');
select t.login(t.u('t2')); select campus.register('חניך שתיים', '0502222222', '{}', true); reset role;
select t.login(t.u('t3')); select campus.register('חניכה שלוש', '0503333333', '{}', true); reset role;
select t.login(t.u('t4')); select campus.register('חניך ארבע', '0504444444', '{}', true); reset role;

-- טופס הבקשה ריק מאז 21.12.2026: בבקשה בוחרים רק תפקיד, ומה שדפדפן ישן שולח (צוות, דרגה, גיל) לא נשמר.
select t.ok((select value = '[]'::jsonb from campus.settings where key = 'form:enroll'), 'טופס בקשת ההצטרפות ריק: בלי צוות, דרגה, גיל והערה');
select t.ok(campus_private.clean_answers(campus_private.setting('form:enroll', '[]'::jsonb), '{"team":"אלפא","rank":"סמל","age":20,"note":"הערה"}'::jsonb) = '{}'::jsonb,
            'בקשה עם הטופס הריק שומרת {} גם כששולחים לה צוות, דרגה, גיל והערה');
-- מכאן הבדיקות רצות עם טופס לדוגמה (צוות, דרגה, גיל, הערה), כדי לבדוק את המנגנון: שדות חובה, טווח, רשימת בחירה, ניקוי, עריכה והצגה לסגל.
update campus.settings set value = $json$[
    {"key":"team","label":"צוות","type":"text","required":true,"max":60},
    {"key":"rank","label":"דרגה","type":"select","required":true,"options":["טוראי","רב״ט","סמל","סמ״ר","סגן","אחר"]},
    {"key":"age","label":"גיל","type":"number","required":true,"min":17,"max":70},
    {"key":"note","label":"הערה","type":"textarea","required":false,"max":400}
  ]$json$::jsonb where key = 'form:enroll';

select t.login(t.u('t1'));
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{"team":"אלפא","rank":"סמל","age":12}')$$) = '22023', 'גיל מחוץ לטווח נדחה');
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{"team":"אלפא","rank":"גנרל","age":20}')$$) = '22023', 'דרגה שלא ברשימה נדחית');
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{"rank":"סמל","age":20}')$$) = '22023', 'בקשה בלי צוות נדחית');
select t.ok(t.state($$select campus.request_enrollment('c9000000-0000-0000-0000-000000000009', '{"team":"אלפא","rank":"סמל","age":20}')$$) = 'P0002', 'מחזור שלא קיים');
select t.ok((campus.request_enrollment(:c1, '{"team":"אלפא","rank":"סמל","age":"20","note":"צריך לצאת מוקדם בימי שלישי","x":"y"}', true)
              -> 'enrollments' -> 0 ->> 'status') = 'requested', 'בקשת הצטרפות נשלחת');
select t.ok(t.q($$select answers = '{"team":"אלפא","rank":"סמל","age":20,"note":"צריך לצאת מוקדם בימי שלישי"}'::jsonb and location_consent_at is not null
               from campus.enrollments where id = t.e('t1')$$), 'התשובות נשמרות נקיות, כולל הסכמה לבדיקת מיקום');
select campus.request_enrollment(:c1, '{"team":"בטא","rank":"סמל","age":20}', true);
select t.ok(t.q($$select count(*) = 1 and bool_and(answers ->> 'team' = 'בטא') from campus.enrollments where user_id = t.u('t1')$$), 'שליחה חוזרת מעדכנת את אותה בקשה');
select t.ok((campus.withdraw_enrollment(t.e('t1')) -> 'enrollments' -> 0 ->> 'status') = 'withdrawn', 'אפשר לבטל בקשה שעוד לא טופלה');
select t.ok((campus.request_enrollment(:c1, '{"team":"אלפא","rank":"סמל","age":20}', true) -> 'enrollments' -> 0 ->> 'status') = 'requested', 'אפשר לבקש שוב אחרי ביטול');
select t.ok(t.denied($$select * from campus.enrollments$$), 'אין קריאה ישירה מטבלת הבקשות');
select t.ok(t.denied($$update campus.enrollments set status = 'approved'$$), 'חניך לא יכול לאשר לעצמו את הבקשה');
select t.ok(t.denied($$insert into campus.enrollments (user_id, cohort_id, status) values (t.u('t1'), 'c1000000-0000-0000-0000-000000000002', 'approved')$$), 'חניך לא יכול להכניס את עצמו למחזור');
select t.ok(not (campus.course_access('apollo') ->> 'member')::boolean, 'מי שרק ביקש עוד לא שייך לקורס');
select t.ok(t.state($$select campus.withdraw_enrollment(t.e('t2'))$$) = 'P0002', 'אי אפשר לבטל בקשה של מישהו אחר');
reset role;
select t.login(t.u('t2')); select campus.request_enrollment(:c1, '{"team":"אלפא","rank":"רב״ט","age":19}', false); reset role;
select t.login(t.u('t3')); select campus.request_enrollment(:c1, '{"team":"גמא","rank":"סגן","age":23}', true); reset role;
select t.login(t.u('t4')); select campus.request_enrollment(:c1, '{"team":"גמא","rank":"טוראי","age":18}', true); reset role;
select t.login(t.u('other')); select campus.request_enrollment(:c2, '{"team":"דלתא","rank":"סמל","age":21}', true); reset role;

-- מחזור שנסגר לבקשות
update campus.cohorts set accepting = false where id = :c2;
select t.login(t.u('stranger'));
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000002', '{"team":"אלפא","rank":"סמל","age":20}')$$) = '42501', 'מחזור סגור לא מקבל בקשות חדשות');
select t.ok(not exists (select 1 from jsonb_array_elements(campus.me() -> 'cohorts') c where c ->> 'id' = 'c1000000-0000-0000-0000-000000000002'), 'מחזור סגור לא מופיע ברשימה');
reset role;

-- ===================== החלטות של הסגל הבכיר =====================
select t.login(t.u('lead'));
select t.ok(jsonb_array_length(campus.staff_home() -> 'cohorts') = 1 and campus.staff_home() -> 'cohorts' -> 0 ->> 'role' = 'lead'
            and (campus.staff_home() -> 'cohorts' -> 0 ->> 'requested')::int = 4, 'סגל בכיר רואה את המחזור שלו ו-4 בקשות ממתינות');
select t.ok(jsonb_array_length(campus.staff_requests(:c1)) = 4, 'סגל בכיר רואה את רשימת הבקשות');
select t.ok(campus.staff_requests(:c1) -> 0 -> 'answers' ? 'team' and campus.staff_requests(:c1) -> 0 ->> 'phone' is not null, 'בבקשה מופיעים פרטי הטופס והטלפון');
select t.ok(t.state($$select campus.staff_requests('c1000000-0000-0000-0000-000000000002')$$) = '42501', 'סגל בכיר לא רואה בקשות של מחזור אחר');
select t.ok(t.state($$select campus.staff_decide(t.e('t1'), true, null, t.u('stranger'))$$) = '22023', 'אי אפשר להצמיד למי שאינו בסגל המחזור');
select t.ok((campus.staff_decide(t.e('t1'), true, null, t.u('cmda')) ->> 'ok')::boolean, 'אישור בקשה עם הצמדה למפקד');
select campus.staff_decide(t.e('t2'), true, null, t.u('cmdb'));
select campus.staff_decide(t.e('t3'), true);
select t.ok((campus.staff_decide(t.e('t4'), false, 'אין מקום במחזור הזה') ->> 'ok')::boolean, 'דחיית בקשה עם הסבר');
select t.ok(t.state($$select campus.staff_decide(t.e('t1'), true)$$) = '22023', 'אי אפשר להחליט פעמיים על אותה בקשה');
select t.ok(t.state($$select campus.staff_decide(t.e('other', 'c1000000-0000-0000-0000-000000000002'), true)$$) = '42501', 'סגל בכיר לא מאשר בקשה של מחזור אחר');
select t.ok(jsonb_array_length(campus.staff_roster(:c1) -> 'trainees') = 3 and jsonb_array_length(campus.staff_roster(:c1) -> 'commanders') = 3, 'סגל בכיר רואה את כל חניכי המחזור ואת המפקדים');
select t.ok(t.state($$select campus.staff_roster('c1000000-0000-0000-0000-000000000002')$$) = '42501', 'סגל בכיר לא רואה חניכים של מחזור אחר');
select t.ok((select count(*) = 4 from campus.profiles), 'סגל בכיר רואה את הפרופיל שלו ושל חניכי המחזור שלו בלבד');
select t.ok(t.state($$select campus.admin_users()$$) = '42501' and t.state($$select campus.admin_settings()$$) = '42501'
            and t.state($$select campus.admin_set_area('c1000000-0000-0000-0000-000000000001', 2.7183, 3.1416, 300)$$) = '42501'
            and t.state($$select campus.admin_save_cohort('c1000000-0000-0000-0000-000000000001', '{"accepting":false}')$$) = '42501'
            and t.state($$select campus.admin_remove_staff('c1000000-0000-0000-0000-000000000001', t.u('cmda'))$$) = '42501'
            and t.state($$select campus.admin_set_user(t.u('t1'), 'blocked')$$) = '42501', 'סגל בכיר אינו מנהל: לא סגל, לא הגדרות, לא משתמשים');
select t.ok(campus.course_access() ->> 'role' = 'lead', 'סגל בכיר שייך לקורס');
reset role;

select t.login(t.u('t4'));
select t.ok(campus.me() -> 'enrollments' -> 0 ->> 'status' = 'rejected' and campus.me() -> 'enrollments' -> 0 ->> 'decision_note' = 'אין מקום במחזור הזה', 'מי שנדחה רואה את ההסבר');
select t.ok(not (campus.course_access() ->> 'member')::boolean, 'מי שנדחה לא שייך לקורס');
reset role;

-- ===================== מפקד אישי רואה רק את החניכים שלו =====================
select t.login(t.u('cmda'));
select t.ok(campus.staff_home() -> 'cohorts' -> 0 ->> 'role' = 'commander' and (campus.staff_home() -> 'cohorts' -> 0 ->> 'trainees')::int = 1
            and (campus.staff_home() -> 'cohorts' -> 0 ->> 'requested')::int = 0, 'מפקד אישי רואה במסך הבית רק את מספר החניכים שלו');
select t.ok(jsonb_array_length(campus.staff_roster(:c1) -> 'trainees') = 1 and campus.staff_roster(:c1) -> 'trainees' -> 0 ->> 'name' = 'דנה כהן-לוי', 'מפקד אישי רואה ברשימה רק את החניכה שלו');
select t.ok(jsonb_array_length(campus.staff_roster(:c1) -> 'commanders') = 0, 'מפקד אישי לא מקבל את רשימת הסגל להצמדה');
select t.ok(t.state($$select campus.staff_requests('c1000000-0000-0000-0000-000000000001')$$) = '42501', 'מפקד אישי לא רואה בקשות הצטרפות');
select t.ok(t.state($$select campus.staff_trainee(t.e('t2'))$$) = '42501', 'מפקד אישי לא רואה חניך של מפקד אחר');
select t.ok(t.state($$select campus.staff_trainee(t.e('t3'))$$) = '42501', 'מפקד אישי לא רואה חניך שלא הוצמד לאף אחד');
select t.ok(campus.staff_trainee(t.e('t1')) ->> 'phone' = '+972501234567' and campus.staff_trainee(t.e('t1')) -> 'answers' ->> 'rank' = 'סמל', 'מפקד אישי רואה את פרטי החניכה שלו');
select t.ok((select count(*) = 2 from campus.profiles), 'מפקד אישי רואה רק את הפרופיל שלו ושל החניכה שלו');
select t.ok(t.state($$select campus.staff_decide(t.e('t4'), true)$$) = '42501' and t.state($$select campus.staff_assign(t.e('t1'), null)$$) = '42501'
            and t.state($$select campus.staff_remove(t.e('t1'))$$) = '42501' and t.state($$select campus.staff_update_answers(t.e('t1'), '{"team":"א","rank":"סמל","age":20}')$$) = '42501'
            and t.state($$select campus.staff_team('c1000000-0000-0000-0000-000000000001')$$) = '42501', 'מפקד אישי לא מאשר, לא מצמיד, לא מוציא ולא עורך');
reset role;
select t.login(t.u('lead'));
select t.ok(t.state($$select campus.staff_assign(t.e('t3'), t.u('stranger'))$$) = '22023', 'הצמדה למי שאינו בסגל נדחית');
select t.ok((campus.staff_assign(t.e('t3'), t.u('cmda')) ->> 'ok')::boolean, 'סגל בכיר מצמיד חניכה למפקד');
reset role;
select t.login(t.u('cmda'));
select t.ok(jsonb_array_length(campus.staff_roster(:c1) -> 'trainees') = 2, 'אחרי ההצמדה המפקד רואה שני חניכים');
reset role;

-- מי שאינו בסגל
select t.login(t.u('stranger'));
select t.ok(t.state($$select campus.staff_home()$$) = '42501' and t.state($$select campus.staff_roster('c1000000-0000-0000-0000-000000000001')$$) = '42501'
            and t.state($$select campus.staff_trainee(t.e('t1'))$$) = '42501', 'משתמש רגיל לא נכנס למערכת המפקדים');
select t.ok(campus.course_access() ->> 'status' = 'active' and not (campus.course_access() ->> 'member')::boolean, 'רשום לקמפוס שלא בקורס: לא שייך לקורס הפרונטלי');
reset role;
select t.login(t.u('t1'));
select t.ok(t.state($$select campus.staff_roster('c1000000-0000-0000-0000-000000000001')$$) = '42501' and t.state($$select campus.staff_trainee(t.e('t1'))$$) = '42501', 'חניכה לא נכנסת למערכת המפקדים, גם לא לכרטיס של עצמה');
select t.ok((select count(*) = 1 from campus.profiles), 'חניכה מאושרת רואה רק את הפרופיל שלה');
select t.ok(campus.course_access() ->> 'role' = 'trainee' and campus.me() -> 'enrollments' -> 0 ->> 'commander' = 'מפקד א', 'חניכה מאושרת שייכת לקורס ורואה מי המפקד שלה');
reset role;

-- מפקד במחזור אחד, סגל בכיר במחזור אחר: ההרשאות לא מתערבבות
insert into campus.course_staff (cohort_id, user_id, role) values (:c2, t.u('cmdb'), 'lead');
select t.login(t.u('cmdb'));
select t.ok(jsonb_array_length(campus.staff_home() -> 'cohorts') = 2, 'איש סגל בשני מחזורים רואה את שניהם');
select t.ok(jsonb_array_length(campus.staff_roster(:c1) -> 'trainees') = 1 and jsonb_array_length(campus.staff_roster(:c2) -> 'trainees') = 1, 'במחזור א רק החניך שלו, במחזור ב כל המאושרים');
select t.ok((campus.staff_decide(t.e('other', :c2), true) ->> 'ok')::boolean, 'כסגל בכיר במחזור ב הוא מאשר שם בקשות');
select t.ok(t.state($$select campus.staff_decide(t.e('t4'), true)$$) = '42501', 'אבל במחזור א הוא רק מפקד אישי');
reset role;
select t.login(t.u('lead'));
select t.ok((select count(*) = 4 from campus.profiles), 'סגל בכיר של מחזור א עדיין לא רואה את חניכי מחזור ב');
reset role;

-- ===================== הערות אישיות =====================
select t.login(t.u('cmda'));
select t.ok((campus.staff_save_note(t.e('t1'), 'permit', 'אישור לינה בבית', 'עד סוף השבוע', t.today(), t.today() + 3) ->> 'ok')::boolean, 'מפקד מוסיף אישור לחניכה שלו');
select t.ok(t.state($$select campus.staff_save_note(t.e('t2'), 'note', 'הערה')$$) = '42501', 'מפקד לא כותב הערה על חניך של מפקד אחר');
select t.ok(t.state($$select campus.staff_save_note(t.e('t1'), 'secret', 'הערה')$$) = '22023', 'סוג הערה לא מוכר נדחה');
select t.ok(t.state($$select campus.staff_save_note(t.e('t1'), 'permit', 'x', null, t.today(), t.today() - 1)$$) = '22023', 'תאריך סיום לפני תאריך התחלה נדחה');
select t.ok(t.state($$select campus.staff_save_note(t.e('t1'), 'note', '   ')$$) = '22023', 'הערה בלי כותרת נדחית');
select t.ok(jsonb_array_length(campus.staff_trainee(t.e('t1')) -> 'all_notes') = 1 and jsonb_array_length(campus.staff_trainee(t.e('t1')) -> 'notes') = 1
            and campus.staff_trainee(t.e('t1')) -> 'all_notes' -> 0 ->> 'by' = 'מפקד א', 'ההערה מופיעה בכרטיס החניכה עם שם הכותב');
reset role;
select t.login(t.u('lead'));
select campus.staff_save_note(t.e('t2'), 'exemption', 'פטור מריצה', null, t.today() - 10, t.today() - 1);
select t.ok(jsonb_array_length(campus.staff_trainee(t.e('t2')) -> 'all_notes') = 1 and jsonb_array_length(campus.staff_trainee(t.e('t2')) -> 'notes') = 0, 'פטור שפג תוקפו נשאר בהיסטוריה ולא מוצג כפעיל');
select t.ok((campus.staff_save_note(t.e('t2'), 'exemption', 'פטור מריצה ארוכה', 'לפי אישור', t.today() - 10, t.today() + 5,
              t.note('t2')) ->> 'ok')::boolean
            and t.q($$select count(*) = 1 and bool_and(title = 'פטור מריצה ארוכה') from campus.trainee_notes where enrollment_id = t.e('t2')$$), 'עריכת הערה קיימת');
select t.ok(t.state($$select campus.staff_save_note(t.e('t1'), 'note', 'x', null, null, null, t.note('t2'))$$) = 'P0002', 'אי אפשר להעביר הערה לחניך אחר דרך עריכה');
select campus.staff_archive_note(t.note('t1'));
select t.ok(jsonb_array_length(campus.staff_trainee(t.e('t1')) -> 'notes') = 0 and (campus.staff_trainee(t.e('t1')) -> 'all_notes' -> 0 ->> 'archived')::boolean, 'הערה שהועברה לארכיון לא מוצגת כפעילה');
select campus.staff_archive_note(t.note('t1'), false);
select t.ok(jsonb_array_length(campus.staff_trainee(t.e('t1')) -> 'notes') = 1, 'אפשר להחזיר הערה מהארכיון');
reset role;
select t.login(t.u('cmdb'));
select t.ok(t.state($$select campus.staff_archive_note(t.note('t1'))$$) = '42501', 'מפקד לא נוגע בהערה על חניכה של מפקד אחר');
reset role;
select t.login(t.u('t1'));
select t.ok(t.denied($$select * from campus.trainee_notes$$), 'חניכה לא קוראת את טבלת ההערות');
select t.ok(campus.me()::text not like '%לינה%' and campus.my_attendance()::text not like '%לינה%', 'ההערות של הסגל לא מגיעות לחניכה בשום קריאה');
reset role;
select t.ok((select count(*) = 2 and bool_and(details::text not like '%לינה%' and details::text not like '%ריצה%') from campus.audit_log where action = 'note_added'), 'יומן הביקורת רושם שנוספה הערה, בלי התוכן שלה');

-- ===================== נוכחות: חלון הסימון =====================
update campus.cohorts set attendance_on = true, checkin_days = '{0,1,2,3,4}', checkin_from = '06:30', checkin_until = '08:30',
       late_until = '10:00', starts_on = '2026-12-01', ends_on = '2026-12-31' where id = :c1;
select t.ok(campus_private.checkin_state(:c1, timestamptz '2026-12-06 06:00+02') = 'before', 'יום ראשון 06:00: לפני חלון הסימון');
select t.ok(campus_private.checkin_state(:c1, timestamptz '2026-12-06 07:00+02') = 'open', 'יום ראשון 07:00: החלון פתוח');
select t.ok(campus_private.checkin_state(:c1, timestamptz '2026-12-06 09:00+02') = 'late', 'יום ראשון 09:00: איחור');
select t.ok(campus_private.checkin_state(:c1, timestamptz '2026-12-06 10:30+02') = 'closed', 'יום ראשון 10:30: החלון נסגר');
select t.ok(campus_private.checkin_state(:c1, timestamptz '2026-12-05 07:00+02') = 'not_course_day', 'שבת: אין סימון');
select t.ok(campus_private.checkin_state(:c1, timestamptz '2027-01-03 07:00+02') = 'not_course_day', 'אחרי סוף הקורס: אין סימון');
select t.ok(campus_private.checkin_state(:c1, timestamptz '2026-12-06 04:45+00') = 'open', 'החלון נקבע לפי שעון ישראל, לא לפי שעון השרת');
update campus.cohorts set attendance_on = false where id = :c1;
select t.ok(campus_private.checkin_state(:c1) = 'off', 'נוכחות כבויה במחזור');

select t.login(t.u('t1'));
select t.ok(campus.check_in(2.7183, 3.1416, 20) ->> 'result' = 'off', 'כשהנוכחות כבויה אין סימון');
reset role;
select t.login(t.u('yahli'));
select t.ok((campus.admin_save_cohort(:c1, '{"attendance_on":true,"days":[0,1,2,3,4,5,6],"from":"00:00","until":"23:59:59.999","late_until":"","starts_on":"","ends_on":""}') ->> 'ok')::boolean, 'מנהל מפעיל נוכחות וקובע חלון');
select t.ok((select attendance_on and attendance_since = t.today() and checkin_days = '{0,1,2,3,4,5,6}' and late_until is null and starts_on is null
               from campus.cohorts where id = :c1), 'הגדרות הנוכחות נשמרו');
select t.ok(t.state($$select campus.admin_save_cohort('c1000000-0000-0000-0000-000000000001', '{"from":"09:00","until":"08:00"}')$$) <> 'ok', 'חלון שנגמר לפני שהתחיל נדחה');
select t.ok(t.state($$select campus.admin_save_cohort('c1000000-0000-0000-0000-000000000001', '{"days":[0,9]}')$$) <> 'ok', 'יום בשבוע שלא קיים נדחה');
reset role;

-- ===================== נוכחות: סימון עצמי לפי מיקום =====================
select t.login(t.u('t2'));
select t.ok(campus.check_in(2.7183, 3.1416, 20) ->> 'result' = 'consent_required', 'בלי הסכמה לבדיקת מיקום אין סימון עצמי');
select t.ok((campus.set_location_consent(t.e('t2'), true) -> 'enrollments' -> 0 ->> 'location_consent')::boolean, 'החניך נותן הסכמה');
select t.ok(t.state($$select campus.set_location_consent(t.e('t1'), false)$$) = 'P0002', 'אי אפשר לשנות הסכמה של מישהו אחר');
select t.ok(campus.check_in(2.7183, 3.1416, 20) ->> 'result' = 'no_area', 'כל עוד לא הוגדר אזור בסיס אין סימון עצמי');
reset role;
select t.login(t.u('cmda'));
select t.ok(t.state($$select campus.admin_set_area('c1000000-0000-0000-0000-000000000001', 2.7183, 3.1416, 300)$$) = '42501', 'מפקד אישי לא קובע את אזור הבסיס');
reset role;
select t.login(t.u('yahli'));
select t.ok(t.state($$select campus.admin_set_area('c1000000-0000-0000-0000-000000000001', 2.7183, 3.1416, 10)$$) = '22023', 'רדיוס קטן מדי נדחה');
select t.ok(t.state($$select campus.admin_set_area('c1000000-0000-0000-0000-000000000001', 132.0, 3.1416, 300)$$) = '22023', 'קו רוחב לא אפשרי נדחה');
select t.ok((campus.admin_set_area(:c1, 2.7183, 3.1416, 300) ->> 'ok')::boolean, 'מנהל קובע את אזור הבסיס');
select t.ok((campus.staff_home() -> 'cohorts' @> '[{"attendance":{"area_set":true,"radius_m":300}}]'::jsonb), 'המערכת יודעת שהוגדר אזור ומה הרדיוס');
select t.ok(campus.staff_home()::text not like '%3.1416%' and campus.staff_team(:c1)::text not like '%3.1416%' and campus.admin_settings()::text not like '%3.1416%'
            and campus.staff_roster(:c1)::text not like '%3.1416%', 'אף קריאה לא מחזירה את מיקום הבסיס, גם לא למנהל');
select t.ok(t.denied($$select * from campus_private.geofences$$), 'גם מנהל לא קורא את טבלת האזור דרך ה-API');
reset role;

select t.login(t.u('t1'));
select t.ok(campus.my_attendance() ->> 'state' = 'open' and (campus.my_attendance() ->> 'area_set')::boolean and (campus.my_attendance() ->> 'consent')::boolean
            and campus.my_attendance() -> 'mark' = 'null'::jsonb, 'החניכה רואה שהחלון פתוח ושעוד לא סימנה');
select t.ok(campus.check_in(1.7183, 3.1416, 20) ->> 'result' = 'outside', 'סימון מחוץ לאזור הבסיס לא נספר כנוכחות');
select t.ok(campus.check_in(2.7183, 3.1416, 900) ->> 'result' = 'low_accuracy', 'מיקום לא מדויק לא מתקבל');
select t.ok(campus.check_in(2.7183, 3.1416, null) ->> 'result' = 'low_accuracy', 'מיקום בלי נתון דיוק לא מתקבל');
select t.ok(t.state($$select campus.check_in(132.0, 3.1416, 10)$$) = '22023', 'מיקום לא אפשרי נדחה');
select t.ok(campus.check_in(2.7223, 3.1416, 200) ->> 'result' = 'outside', 'דיוק נמוך לא מרחיב את האזור ביותר מ-75 מטר');
select t.ok(campus.check_in(2.7213, 3.1416, 50) ->> 'result' = 'marked', 'סימון בתוך האזור (כולל מרווח הדיוק) נרשם כנוכחות');
select t.ok(campus.check_in(1.7183, 3.1416, 20) ->> 'result' = 'already', 'אחרי שסומן, אין סימון נוסף באותו יום');
select t.ok(campus.my_attendance() -> 'mark' ->> 'status' = 'present' and campus.my_attendance() -> 'mark' ->> 'source' = 'self'
            and (campus.my_attendance() ->> 'tries_today')::int = 5 and jsonb_array_length(campus.my_attendance() -> 'days') = 1, 'החניכה רואה שהיא מסומנת כנוכחת');
select t.ok(campus.my_attendance()::text not like '%3.1416%' and campus.me()::text not like '%3.1416%', 'מיקום הבסיס לא מגיע לחניכה');
select t.ok(t.denied($$insert into campus.attendance (enrollment_id, day, status, source) values (t.e('t1'), t.today() - 1, 'present', 'self')$$), 'חניכה לא יכולה לכתוב נוכחות ישירות');
select t.ok(t.denied($$select * from campus.attendance$$) and t.denied($$select * from campus.checkin_attempts$$) and t.denied($$select * from campus_private.geofences$$), 'טבלאות הנוכחות והאזור חסומות לקריאה ישירה');
reset role;
select t.ok((select count(*) = 0 from information_schema.columns
              where table_schema = 'campus' and table_name in ('attendance', 'checkin_attempts', 'enrollments', 'profiles')
                and (column_name ~ '(^|_)(lat|lng|lon|latitude|longitude|location|coords?|position)($|_)') and column_name <> 'location_consent_at'), 'אין אף עמודה ששומרת מיקום של חניך');
select t.ok((select count(*) = 0 from campus.audit_log where details::text like '%3.1416%' or details::text like '%2.718%'), 'גם יומן הביקורת לא מכיל קואורדינטות');
select t.ok((select count(*) = 1 and bool_and(details ->> 'radius_m' = '300') from campus.audit_log where action = 'area_set'), 'קביעת האזור נרשמת ביומן עם הרדיוס בלבד');

-- יותר מדי ניסיונות
select t.login(t.u('t2'));
select count(campus.check_in(1.7183, 3.1416, 10)) from generate_series(1, 12);
select t.ok(campus.check_in(2.7183, 3.1416, 10) ->> 'result' = 'too_many', 'אחרי 12 ניסיונות ביום הסימון העצמי ננעל');
reset role;

-- איחור וסגירה (החלון הרגיל הסתיים שנייה אחרי חצות)
update campus.cohorts set checkin_until = '00:00:01', late_until = '23:59:59.999' where id = :c1;
select t.login(t.u('t3'));
select t.ok(campus.check_in(2.7183, 3.1416, 15) ->> 'status' = 'late', 'סימון אחרי שעת ההתייצבות נרשם כאיחור');
reset role;
update campus.cohorts set late_until = null where id = :c1;
select t.login(t.u('t2'));
select t.ok(campus.check_in(2.7183, 3.1416, 15) ->> 'result' = 'closed', 'אחרי סגירת החלון אין סימון עצמי');
reset role;

-- ===================== נוכחות: סימון ידני ולוח הנוכחות =====================
select t.login(t.u('cmda'));
select t.ok((campus.staff_mark_attendance(t.e('t1'), t.today() - 1, 'absent', 'לא הגיעה') ->> 'ok')::boolean, 'מפקד מסמן חיסור לחניכה שלו');
select t.ok(t.state($$select campus.staff_mark_attendance(t.e('t2'), t.today(), 'present')$$) = '42501', 'מפקד לא מסמן נוכחות לחניך של מפקד אחר');
select t.ok(t.state($$select campus.staff_mark_attendance(t.e('t1'), t.today() + 1, 'present')$$) = '22023', 'אי אפשר לסמן נוכחות לעתיד');
select t.ok(t.state($$select campus.staff_mark_attendance(t.e('t1'), t.today() - 90, 'present')$$) = '22023', 'אי אפשר לשנות נוכחות ישנה מאוד');
select t.ok(t.state($$select campus.staff_mark_attendance(t.e('t1'), t.today(), 'maybe')$$) = '22023', 'סטטוס נוכחות לא מוכר נדחה');
select t.ok(jsonb_array_length(campus.staff_attendance(:c1, t.today() - 6, t.today()) -> 'rows') = 2
            and jsonb_array_length(campus.staff_attendance(:c1, t.today() - 6, t.today()) -> 'days') = 7, 'לוח הנוכחות של מפקד: רק החניכים שלו, 7 ימים');
select t.ok(t.state($$select campus.staff_attendance('c1000000-0000-0000-0000-000000000001', t.today() - 40, t.today())$$) = '22023', 'טווח ארוך מדי נדחה');
reset role;
select t.login(t.u('lead'));
select t.ok(jsonb_array_length(campus.staff_attendance(:c1, t.today() - 6, t.today()) -> 'rows') = 3, 'לוח הנוכחות של הסגל הבכיר: כל המחזור');
select t.ok((select r -> 'marks' -> (t.today() - 1)::text ->> 'status' = 'absent' and r -> 'marks' -> t.today()::text ->> 'source' = 'self'
               and jsonb_array_length(r -> 'notes') = 1 and (r -> 'outside' ->> t.today()::text)::int = 2
               from jsonb_array_elements(campus.staff_attendance(:c1, t.today() - 6, t.today()) -> 'rows') r where r ->> 'name' = 'דנה כהן-לוי'),
            'בלוח: הסימונים, האישור הפעיל ומספר הניסיונות מחוץ לבסיס');
select t.ok((campus.staff_mark_attendance(t.e('t1'), t.today(), 'excused', 'יצאה באישור') ->> 'ok')::boolean
            and t.q($$select status = 'excused' and source = 'staff' and marked_by = t.u('lead') from campus.attendance where enrollment_id = t.e('t1') and day = t.today()$$), 'סגל מתקן סימון עצמי, ונרשם מי תיקן');
select campus.staff_mark_attendance(t.e('t1'), t.today() - 1, null);
select t.ok(t.q($$select count(*) = 0 from campus.attendance where enrollment_id = t.e('t1') and day = t.today() - 1$$), 'אפשר למחוק סימון שגוי');
select t.ok((select (r -> 'today' ->> 'status') = 'excused' from jsonb_array_elements(campus.staff_roster(:c1) -> 'trainees') r where r ->> 'name' = 'דנה כהן-לוי')
            and (select (r ->> 'outside_today')::int = 12 and r -> 'today' = 'null'::jsonb from jsonb_array_elements(campus.staff_roster(:c1) -> 'trainees') r where r ->> 'name' = 'חניך שתיים'), 'ברשימת החניכים: מצב היום ומי ניסה לסמן מחוץ לבסיס');
select t.ok(jsonb_array_length(campus.staff_trainee(t.e('t2')) -> 'outside') = 12 and campus.staff_trainee(t.e('t2'))::text not like '%31.0%', 'בכרטיס החניך: מתי ניסה לסמן מחוץ לבסיס, בלי איפה');
reset role;
select t.ok((select count(*) >= 3 from campus.audit_log where action = 'attendance_marked'), 'סימון ידני נרשם ביומן הביקורת');
select t.login(t.u('t1'));
select t.ok(campus.my_attendance() -> 'mark' ->> 'status' = 'excused', 'החניכה רואה את הסימון המעודכן');
reset role;

-- ===================== ציונים והתקדמות מהסנכרון =====================
select t.login(t.u('t1'));
insert into campus.user_state (key, value) values
  ('campus:apollo-01:exam', '{"score":0.8,"best":0.9,"passed":true,"day":"2026-12-08"}'),
  ('campus:course:apollo:sum', '{"v":1,"pct":40}'),
  ('campus:course:apollo:time', '{"days":{"2026-12-08":1200}}');
select t.ok(t.denied($$insert into campus.user_state (key, value) values ('other:key', '1')$$), 'מצב למידה חייב להתחיל ב-campus:');
reset role;
select t.login(t.u('cmda'));
select t.ok(campus.staff_trainee(t.e('t1')) -> 'exams' -> 0 ->> 'exam_id' = 'apollo-01' and (campus.staff_trainee(t.e('t1')) -> 'exams' -> 0 ->> 'best')::numeric = 0.9
            and (campus.staff_trainee(t.e('t1')) -> 'summary' ->> 'pct')::int = 40 and campus.staff_trainee(t.e('t1')) -> 'time' ? 'days', 'מפקד רואה ציוני מבחנים והתקדמות של החניכה שלו');
select t.ok(campus.staff_trainee_state(t.e('t1')) -> 'state' ? 'campus:apollo-01:exam', 'מפקד יכול לפתוח את עמוד ההתקדמות של החניכה שלו');
select t.ok(t.state($$select campus.staff_trainee_state(t.e('t2'))$$) = '42501', 'אבל לא של חניך של מפקד אחר');
select t.ok((select count(*) = 3 from campus.user_state where user_id = t.u('t1')) and (select count(*) = 0 from campus.user_state where user_id = t.u('t2')), 'גם בקריאה ישירה: מצב הלמידה של החניכים שלו בלבד');
select t.ok(t.denied($$update campus.user_state set value = '{"best":1}' where user_id = t.u('t1')$$), 'מפקד לא יכול לשנות ציון של חניכה');
reset role;
select t.ok((select count(*) = 1 from campus.audit_log where action = 'trainee_state_viewed' and actor = t.u('cmda') and target_user = t.u('t1')), 'צפייה במצב הלמידה המלא נרשמת ביומן הביקורת');
-- מכסה: 600 מפתחות למשתמש
insert into campus.user_state (user_id, key, value) select t.u('t2'), 'campus:k' || g, '1' from generate_series(1, 600) g;
select t.login(t.u('t2'));
select t.ok(t.denied($$insert into campus.user_state (key, value) values ('campus:one-too-many', '1')$$), 'מכסת מצב הלמידה חוסמת משתמש שמנסה למלא את בסיס הנתונים');
select t.ok(not t.denied($$update campus.user_state set value = '2' where key = 'campus:k1'$$), 'עדכון של מפתח קיים עדיין עובד במכסה מלאה');
reset role;

-- ===================== ניהול =====================
select t.login(t.u('yahli'));
select t.ok(jsonb_array_length(campus.admin_users()) = (select count(*) from campus.profiles), 'מנהל רואה את כל המשתמשים');
select t.ok(t.state($$select campus.admin_set_user(t.u('yahli'), 'blocked')$$) = '22023', 'מנהל לא יכול לחסום את עצמו');
select t.ok(t.state($$select campus.admin_set_user(t.u('stranger'), 'deleted')$$) = '22023', 'סטטוס לא מוכר נדחה');
select t.ok((campus.admin_set_user(t.u('stranger'), 'blocked') ->> 'ok')::boolean, 'מנהל חוסם משתמש');
select t.ok(campus.admin_settings() ? 'form:enroll' and campus.admin_settings() ->> 'registration_mode' = 'open', 'מנהל קורא את ההגדרות');
select t.ok(t.state($$select campus.admin_set_setting('form:enroll', '[{"key":"Bad Key","label":"x"}]')$$) = '22023', 'שדה טופס עם מפתח לא תקין נדחה');
select t.ok(t.state($$select campus.admin_set_setting('form:enroll', '[{"key":"a","label":"x","type":"select"}]')$$) = '22023', 'שדה בחירה בלי אפשרויות נדחה');
select t.ok((campus.admin_set_setting('form:enroll', '[{"key":"team","label":"צוות","type":"text","required":true},{"key":"track","label":"מסלול","type":"select","options":["א","ב"],"required":true}]') ->> 'ok')::boolean, 'מנהל משנה את שדות טופס הבקשה');
select t.ok((campus.admin_save_cohort(null, '{"name":"מחזור ג","starts_on":"2027-02-01"}') ->> 'id') is not null, 'מנהל פותח מחזור חדש');
select t.ok((select starts_on = '2027-02-01' and course_id = 'apollo' and accepting from campus.cohorts where name = 'מחזור ג'), 'המחזור החדש נשמר עם תאריך התחלה ופתוח לבקשות');
select t.ok(t.state($$select campus.admin_save_cohort(null, '{"starts_on":"2027-02-01"}')$$) = '22023', 'מחזור חדש בלי שם נדחה');
reset role;
select t.login(t.u('t4'));
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{"team":"גמא","rank":"טוראי","age":18}')$$) = '22023', 'הטופס החדש נאכף: חסר שדה חובה חדש');
select t.ok((campus.request_enrollment(:c1, '{"team":"גמא","track":"ב","rank":"טוראי"}') -> 'enrollments' -> 0 ->> 'status') = 'requested'
            and t.q($$select answers = '{"team":"גמא","track":"ב"}'::jsonb from campus.enrollments where id = t.e('t4')$$), 'מי שנדחה יכול לבקש שוב, לפי הטופס החדש');
reset role;
select t.login(t.u('stranger'));
select t.ok(campus.me() -> 'profile' ->> 'status' = 'blocked' and jsonb_array_length(campus.me() -> 'cohorts') = 0, 'משתמש חסום רואה שהוא חסום ולא יותר');
select t.ok(t.state($$select campus.register('אורי זר', '0521112233', '{}', true)$$) = '42501', 'משתמש חסום לא יכול להירשם מחדש');
select t.ok(campus.course_access() ->> 'status' = 'blocked' and not (campus.course_access() ->> 'member')::boolean, 'משתמש חסום לא שייך לקורס');
reset role;
select t.login(t.u('yael'));
select t.ok((campus.me() ->> 'is_admin')::boolean and (campus.staff_home() ->> 'is_admin')::boolean
            and jsonb_array_length(campus.staff_home() -> 'cohorts') = (select count(*) from campus.cohorts), 'מפקדת הקורס מנהלת: רואה את כל המחזורים');
select t.ok(jsonb_array_length(campus.staff_roster(:c1) -> 'trainees') = 3 and jsonb_array_length(campus.staff_requests(:c1)) = 1
            and campus.course_access() ->> 'role' = 'admin', 'מנהלת רואה את כל החניכים והבקשות');
select t.ok((campus.staff_update_answers(t.e('t1'), '{"team":"בטא","track":"א"}') ->> 'ok')::boolean
            and t.q($$select answers ->> 'team' = 'בטא' from campus.enrollments where id = t.e('t1')$$), 'מנהלת עורכת את פרטי החניכה');
select t.ok((campus.admin_remove_staff(:c1, t.u('cmda')) ->> 'ok')::boolean
            and t.q($$select count(*) = 0 from campus.enrollments where commander_id = t.u('cmda')$$), 'הסרת מפקד מהסגל משחררת את החניכים שהוצמדו אליו');
reset role;
select t.login(t.u('cmda'));
select t.ok(t.state($$select campus.staff_home()$$) = '42501' and t.state($$select campus.staff_trainee(t.e('t1'))$$) = '42501'
            and (select count(*) = 1 from campus.profiles) and (select count(*) = 0 from campus.user_state where user_id = t.u('t1')), 'מי שהוסר מהסגל מאבד מיד את הגישה לחניכים');
reset role;
select t.login(t.u('lead'));
select t.ok((campus.staff_remove(t.e('t2'), 'עזב את הקורס') ->> 'ok')::boolean, 'סגל בכיר מוציא חניך מהמחזור');
reset role;
select t.login(t.u('t2'));
select t.ok(not (campus.course_access() ->> 'member')::boolean and campus.me() -> 'enrollments' -> 0 ->> 'status' = 'removed', 'חניך שהוצא כבר לא שייך לקורס');
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{"team":"אלפא","track":"א"}')$$) = '42501', 'חניך שהוצא לא יכול לבקש שוב בעצמו');
select t.ok(campus.check_in(2.7183, 3.1416, 10) ->> 'result' = 'not_enrolled', 'חניך שהוצא לא מסמן נוכחות');
reset role;
select t.login(t.u('lead'));
select t.ok((campus.staff_remove(t.e('t2'), null, true) ->> 'ok')::boolean and t.q($$select status = 'approved' from campus.enrollments where id = t.e('t2')$$), 'אפשר להחזיר חניך שהוצא');
reset role;

-- מנהל שרשום גם כמפקד אישי במחזור נשאר מנהל במסך הבית
insert into campus.course_staff (cohort_id, user_id, role) values (:c1, t.u('yahli'), 'commander');
select count(*) as c1_requested, count(*) filter (where status = 'approved') as c1_approved
  from campus.enrollments where cohort_id = :c1 and status in ('requested', 'approved') \gset
select t.login(t.u('yahli'));
select t.ok(x ->> 'role' = 'admin' and (x ->> 'requested')::int = :c1_requested - :c1_approved and (x ->> 'trainees')::int = :c1_approved,
            'מנהל שהוא גם מפקד אישי במחזור רואה את המחזור כמנהל, כולל כל הבקשות והחניכים')
  from jsonb_array_elements(campus.staff_home() -> 'cohorts') x where (x ->> 'id')::uuid = :c1;
reset role;

-- ===================== הזמנה למי שכבר נרשם =====================
-- ההרשמה פתוחה, אז אנשים נרשמים לפני שמזמינים אותם. הזמנה מאוחרת מעלה תפקיד, לא מורידה, ולא משחררת חסימה.
select t.signup('late'); select t.signup('late2');
select t.login(t.u('late')); select campus.register('מנהלת מאוחרת', '0505555555', '{}', true); reset role;
select t.login(t.u('late2')); select campus.register('מדריך מאוחר', '0506666666', '{}', true); reset role;
select t.ok((select bool_and(role = 'student' and status = 'active') from campus.profiles where id in (t.u('late'), t.u('late2'))), 'מי שנרשם בלי הזמנה הוא חניך פעיל');
insert into campus.invites (email, role) values ('late@example.com', 'admin');
select t.ok((select role = 'admin' and status = 'active' from campus.profiles where id = t.u('late')), 'הזמנת מנהל למי שכבר נרשם הופכת אותו למנהל');
select t.ok((select accepted_at is not null from campus.invites where email = 'late@example.com'), 'ההזמנה מסומנת כמנוצלת');
select t.ok(t.q($$select exists (select 1 from campus.audit_log where action = 'role_raised_by_invite' and target_user = t.u('late')
                                  and details ->> 'from' = 'student' and details ->> 'to' = 'admin')$$), 'העלאת התפקיד נרשמת ביומן הפעולות');
select t.login(t.u('late'));
select t.ok((campus.me() ->> 'is_admin')::boolean and jsonb_array_length(campus.admin_users()) = (select count(*) from campus.profiles), 'המנהל החדש מקבל מיד הרשאות מנהל');
-- מנהל מזמין מנהל אחר דרך הטבלה (כמו בעורך של Supabase): הזמנה עם תפקיד שווה לא משנה כלום
insert into campus.invites (email, role) values ('late2@example.com', 'student');
reset role;
select t.ok((select role = 'student' from campus.profiles where id = t.u('late2')), 'הזמנה עם אותו תפקיד לא משנה את התפקיד');
-- עדכון של הזמנה קיימת מעלה תפקיד, ועדכון לתפקיד נמוך יותר לא מוריד
update campus.invites set role = 'instructor' where email = 'late2@example.com';
select t.ok((select role = 'instructor' from campus.profiles where id = t.u('late2')), 'עדכון הזמנה לתפקיד גבוה יותר מעלה את התפקיד');
update campus.invites set role = 'student' where email = 'late@example.com';
select t.ok((select role = 'admin' from campus.profiles where id = t.u('late')), 'הזמנה עם תפקיד נמוך יותר לא מורידה תפקיד');
-- הזמנה לא משחררת חסימה
insert into campus.invites (email, role) values ('stranger@example.com', 'admin');
select t.ok((select role = 'student' and status = 'blocked' from campus.profiles where id = t.u('stranger')), 'הזמנה למשתמש חסום לא משחררת אותו ולא נותנת לו תפקיד');
select t.ok((select accepted_at is null from campus.invites where email = 'stranger@example.com'), 'ההזמנה של משתמש חסום נשארת פתוחה');

-- ===================== בקשת הצטרפות עם תפקיד =====================
-- המבקש/ת בוחר/ת: חניך/ה, מפקד/ת, מרצה או מפקד/ת בכיר/ה. תפקיד סגל מאשר רק מנהל. מנהל וסגל בכיר מתקנים תפקיד לפני ההחלטה.
select t.signup('rc'); select t.signup('rl'); select t.signup('rs'); select t.signup('ro'); select t.signup('rk');
select t.login(t.u('rc')); select campus.register('מפקדת חדשה', '0507000001', '{}', true); reset role;
select t.login(t.u('rl')); select campus.register('מרצה אורח', '0507000002', '{}', true); reset role;
select t.login(t.u('rs')); select campus.register('מפקד בכיר חדש', '0507000003', '{}', true); reset role;
select t.login(t.u('ro')); select campus.register('חניך מבולבל', '0507000004', '{}', true); reset role;
select t.login(t.u('rk')); select campus.register('חניכה בגרסה ישנה', '0507000005', '{}', true); reset role;

select t.login(t.u('rc'));
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{}', false, 'boss')$$) = '22023', 'תפקיד לא מוכר נדחה');
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{}', false, 'trainee')$$) = '22023', 'חניך/ה חייב/ת למלא את שדות החובה');
select t.ok((x ->> 'requested_role') = 'commander' and (x ->> 'status') = 'requested' and not (x ->> 'location_consent')::boolean
            and x -> 'answers' = '{"team":"דלתא"}'::jsonb, 'בקשה כמפקד/ת נשלחת בלי שדות החובה של חניכים, ובלי הסכמת מיקום')
  from jsonb_array_elements(campus.request_enrollment(:c1, '{"team":"דלתא"}', true, 'commander') -> 'enrollments') x where (x ->> 'cohort_id')::uuid = :c1;
reset role;
select t.login(t.u('rl')); select campus.request_enrollment(:c1, '{}', false, 'lecturer'); reset role;
select t.login(t.u('rs')); select campus.request_enrollment(:c1, '{"team":"הנהלה"}', false, 'lead'); reset role;
select t.login(t.u('ro'));
select campus.request_enrollment(:c1, '{"team":"אלפא","track":"א"}', true, 'commander');
select t.ok(campus.request_enrollment(:c1, '{"team":"אלפא","track":"א"}', true, 'lecturer') -> 'enrollments' -> 0 ->> 'requested_role' = 'lecturer',
            'כל עוד הבקשה ממתינה, המבקש/ת יכול/ה לשנות את התפקיד בעצמו/ה');
reset role;
select t.ok(t.q($$select exists (select 1 from campus.audit_log where action = 'request_role_changed' and target_user = t.u('ro')
                                  and details ->> 'from' = 'commander' and details ->> 'to' = 'lecturer')$$), 'שינוי תפקיד נרשם ביומן הפעולות');
-- האתר הישן (בלי תפקיד) עדיין עובד, ושומר על התפקיד שכבר נבחר
select t.login(t.u('rk'));
select t.ok(campus.request_enrollment(:c1, '{"team":"גמא","track":"ב"}') -> 'enrollments' -> 0 ->> 'requested_role' = 'trainee', 'בקשה בלי תפקיד היא בקשה של חניך/ה');
select campus.request_enrollment(:c1, '{"team":"גמא","track":"ב"}', false, 'lecturer');
select t.ok(campus.request_enrollment(:c1, '{"team":"גמא","track":"ב"}', false) -> 'enrollments' -> 0 ->> 'requested_role' = 'lecturer', 'עדכון בלי תפקיד לא מחזיר את הבקשה לחניך/ה');
reset role;

-- סגל בכיר: רואה את התפקיד, מתקן אותו, ומאשר רק חניכים
select t.login(t.u('lead'));
select t.ok((select count(*) = 3 from jsonb_array_elements(campus.staff_requests(:c1)) x
              where x ->> 'status' = 'requested' and x ->> 'requested_role' in ('commander', 'lead', 'lecturer')
                and (x ->> 'user_id')::uuid in (t.u('rc'), t.u('rs'), t.u('ro'))), 'סגל בכיר רואה בבקשות את התפקיד המבוקש');
select t.ok(t.state($$select campus.staff_decide(t.e('rc'), true)$$) = '42501', 'סגל בכיר לא מאשר בקשה לתפקיד סגל');
select t.ok(t.state($$select campus.staff_set_request_role(t.e('ro'), 'admin')$$) = '22023', 'אי אפשר לבקש תפקיד מנהל');
select t.ok((campus.staff_set_request_role(t.e('ro'), 'trainee') ->> 'ok')::boolean
            and t.q($$select requested_role = 'trainee' and status = 'requested' from campus.enrollments where id = t.e('ro')$$),
            'סגל בכיר מתקן בקשה של חניך שבחר תפקיד אחר בטעות');
select t.ok((campus.staff_decide(t.e('ro'), true) ->> 'ok')::boolean, 'אחרי התיקון, סגל בכיר מאשר אותו כחניך');
select t.ok(exists (select 1 from jsonb_array_elements(campus.staff_roster(:c1) -> 'trainees') x where (x ->> 'user_id')::uuid = t.u('ro')),
            'החניך שאושר נמצא ברשימת החניכים');
select t.ok(t.state($$select campus.staff_set_request_role(t.e('ro'), 'commander')$$) = '22023', 'אי אפשר לשנות תפקיד של בקשה שכבר אושרה');
select t.ok((campus.staff_decide(t.e('rk'), false, 'מרצים מצטרפים דרך מפקדת הקורס') ->> 'ok')::boolean, 'סגל בכיר יכול לדחות בקשה לתפקיד סגל');
reset role;
select t.login(t.u('cmdb'));
select t.ok(t.state($$select campus.staff_set_request_role(t.e('rc'), 'trainee')$$) = '42501', 'מפקד/ת אישי/ת לא משנה תפקיד של בקשה');
reset role;
select t.login(t.u('ro'));
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{"team":"אלפא","track":"א"}', false, 'commander')$$) = '22023',
            'חניך/ה מאושר/ת לא משנה לעצמו/ה תפקיד');
select t.ok(t.state($$select campus.staff_set_request_role(t.e('rc'), 'trainee')$$) = '42501', 'חניך/ה לא משנה תפקיד של בקשה אחרת');
reset role;

-- מנהל מאשר תפקידי סגל
select t.login(t.u('yahli'));
select t.ok((campus.staff_decide(t.e('rc'), true, null, t.u('cmdb')) ->> 'ok')::boolean
            and t.q($$select status = 'staff' and commander_id is null from campus.enrollments where id = t.e('rc')$$)
            and t.q($$select role = 'commander' from campus.course_staff where cohort_id = 'c1000000-0000-0000-0000-000000000001' and user_id = t.u('rc')$$),
            'מנהל מאשר בקשה כמפקד/ת: נכנס/ת לסגל המחזור');
select t.ok(not exists (select 1 from jsonb_array_elements(campus.staff_roster(:c1) -> 'trainees') x where (x ->> 'user_id')::uuid = t.u('rc'))
            and exists (select 1 from jsonb_array_elements(campus.staff_roster(:c1) -> 'commanders') x where (x ->> 'user_id')::uuid = t.u('rc')),
            'מפקד/ת שאושר/ה לא מופיע/ה כחניך/ה, ואפשר להצמיד אליו/ה חניכים');
select t.ok((x ->> 'status') = 'staff' and (x ->> 'staff_role') = 'commander', 'בבקשות שטופלו רואים שהבקשה אושרה לסגל')
  from jsonb_array_elements(campus.staff_requests(:c1)) x where (x ->> 'user_id')::uuid = t.u('rc');
select t.ok((campus.staff_decide(t.e('rs'), true) ->> 'ok')::boolean
            and t.q($$select role = 'lead' from campus.course_staff where cohort_id = 'c1000000-0000-0000-0000-000000000001' and user_id = t.u('rs')$$),
            'מנהל מאשר בקשה כמפקד/ת בכיר/ה');
select t.ok((campus.staff_set_request_role(t.e('rl'), 'lecturer') ->> 'ok')::boolean and (campus.staff_decide(t.e('rl'), true) ->> 'ok')::boolean
            and t.q($$select role = 'lecturer' from campus.course_staff where cohort_id = 'c1000000-0000-0000-0000-000000000001' and user_id = t.u('rl')$$),
            'מנהל מאשר בקשה כמרצה');
select t.ok(t.state($$select campus.staff_assign(t.e('ro'), t.u('rl'))$$) = '22023'
            and not exists (select 1 from jsonb_array_elements(campus.staff_roster(:c1) -> 'commanders') x where (x ->> 'user_id')::uuid = t.u('rl')),
            'אי אפשר להצמיד חניכים למרצה');
reset role;

-- מה כל אחד מקבל אחרי האישור
select t.login(t.u('rc'));
select t.ok((campus.staff_home() ->> 'is_admin')::boolean = false and campus.course_access() ->> 'role' = 'commander'
            and campus.me() -> 'enrollments' -> 0 ->> 'status' = 'staff', 'המפקד/ת החדש/ה נכנס/ת למערכת המפקדים');
select t.ok(t.state($$select campus.request_enrollment('c1000000-0000-0000-0000-000000000001', '{}', false, 'trainee')$$) = '22023', 'מי שכבר בסגל לא שולח בקשה נוספת');
reset role;
select t.login(t.u('rs'));
select t.ok(jsonb_typeof(campus.staff_requests(:c1)) = 'array' and campus.course_access() ->> 'role' = 'lead', 'המפקד/ת הבכיר/ה החדש/ה רואה את הבקשות');
reset role;
select t.login(t.u('rl'));
select t.ok(campus.course_access() ->> 'role' = 'lecturer' and (campus.course_access() ->> 'member')::boolean, 'מרצה שייך/ת לקורס: רואה את לוח הזמנים');
select t.ok(t.state($$select campus.staff_home()$$) = '42501' and t.state($$select campus.staff_roster('c1000000-0000-0000-0000-000000000001')$$) = '42501'
            and t.state($$select campus.staff_trainee(t.e('ro'))$$) = '42501' and t.state($$select campus.staff_requests('c1000000-0000-0000-0000-000000000001')$$) = '42501'
            and t.state($$select campus.staff_course_stats('c1000000-0000-0000-0000-000000000001')$$) = '42501',
            'מרצה לא נכנס/ת למערכת המפקדים ולא ללוח הבקרה');
select t.ok((select count(*) = 1 from campus.profiles) and (select count(*) = 0 from campus.user_state where user_id = t.u('ro')),
            'מרצה לא רואה פרטים או התקדמות של חניכים');
reset role;

-- הסרה מהסגל סוגרת את הבקשה, והחזרה מחזירה אותה לתור הבקשות
select t.login(t.u('yahli'));
select t.ok((campus.admin_remove_staff(:c1, t.u('rc')) ->> 'ok')::boolean
            and t.q($$select status = 'removed' from campus.enrollments where id = t.e('rc')$$), 'הסרה מהסגל סוגרת את בקשת הסגל');
select t.ok((campus.staff_remove(t.e('rc'), null, true) ->> 'ok')::boolean
            and t.q($$select status = 'requested' and requested_role = 'commander' from campus.enrollments where id = t.e('rc')$$),
            'החזרה של איש סגל שהוסר מחזירה את הבקשה לתור, לא לרשימת החניכים');
select t.ok(t.state($$select campus.admin_set_staff('c1000000-0000-0000-0000-000000000001', 'rk@example.com', 'boss')$$) = '22023'
            and (campus.admin_set_staff(:c1, 'rk@example.com', 'lecturer') ->> 'ok')::boolean
            and t.q($$select role = 'lecturer' from campus.course_staff where cohort_id = 'c1000000-0000-0000-0000-000000000001' and user_id = t.u('rk')$$),
            'מנהל מוסיף מרצה לסגל גם ישירות');
reset role;

-- ===================== הרשאות הפעלה ונעילת טבלאות =====================
select t.ok((select count(*) = 0 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
              where n.nspname = 'campus' and has_function_privilege('anon', p.oid, 'execute')), 'אף פונקציה ב-API לא פתוחה למי שלא מחובר');
select t.ok((select count(*) = 0 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
              where n.nspname in ('campus', 'campus_private') and p.prosecdef
                and not exists (select 1 from unnest(coalesce(p.proconfig, '{}')) c where c like 'search_path=%')), 'לכל פונקציה עם הרשאות מוגברות יש search_path נעול');
select t.ok((select bool_and(not has_table_privilege(r, c, p))
               from unnest(array['anon', 'authenticated']) r,
                    unnest(array['campus.settings', 'campus.enrollments', 'campus.course_staff', 'campus.trainee_notes',
                                 'campus.attendance', 'campus.checkin_attempts', 'campus_private.geofences']) c,
                    unnest(array['select', 'insert', 'update', 'delete']) p), 'הטבלאות החדשות סגורות לגמרי בפני ה-API');
select t.ok((select bool_and(relrowsecurity) from pg_class
              where oid in ('campus.settings'::regclass, 'campus.enrollments'::regclass, 'campus.course_staff'::regclass, 'campus.trainee_notes'::regclass,
                            'campus.attendance'::regclass, 'campus.checkin_attempts'::regclass, 'campus_private.geofences'::regclass)), 'RLS פעיל על כל הטבלאות החדשות');

rollback;
\echo ALL COMMAND TESTS PASSED
