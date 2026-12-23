-- בדיקות לגיבוי שבתוך בסיס הנתונים (campus_backup): העותק שלם, ההחזרה מחזירה בדיוק את מה שהיה, ואף דפדפן לא מגיע אליו.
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
create function t.err(cmd text) returns text language plpgsql as $$
begin
  execute cmd;
  return '';
exception when others then return sqlerrm;
end $$;
create function t.u(n integer) returns uuid language sql immutable as $$
  select ('b1000000-0000-4000-8000-00000000000' || n)::uuid $$;
create function t.login(uid uuid) returns void language sql as $$
  select set_config('request.jwt.claim.sub', uid::text, true), set_config('role', 'authenticated', true);
$$;
-- טביעת אצבע של כל טבלה שנכנסת לגיבוי (חוץ מיומן הפעולות, שההחזרה עצמה כותבת בו שורה)
create function t.fp() returns jsonb language plpgsql as $$
declare v jsonb := '{}'::jsonb; r record; h text;
begin
  for r in select * from campus_private.backup_tables() loop
    continue when r.tbl = 'campus.audit_log';
    execute format('select md5(coalesce(jsonb_agg(to_jsonb(x) order by to_jsonb(x)::text), ''[]''::jsonb)::text) from %s x', r.rel) into h;
    v := v || jsonb_build_object(r.tbl, h);
  end loop;
  return v;
end $$;
create function t.diff(a jsonb, b jsonb) returns text language sql as $$
  select coalesce(string_agg(k, ', ' order by k), '') from (select jsonb_object_keys(a || b) k) x where a -> k is distinct from b -> k $$;
grant execute on all functions in schema t to authenticated, anon;

-- טבלאות הכניסה כמו שהן באמת ב-Supabase (העמודות, העמודות המחושבות והמפתחות הייחודיים הועתקו מהפרויקט בענן, 14.12.2026).
-- ה-stub של הבדיקות מחזיק רק שלוש עמודות, וההחזרה צריכה לעבוד מול הצורה האמיתית.
alter table auth.users
  alter column email type character varying(255),
  add column instance_id uuid,
  add column aud character varying(255),
  add column role character varying(255),
  add column encrypted_password character varying(255),
  add column email_confirmed_at timestamptz,
  add column invited_at timestamptz,
  add column confirmation_token character varying(255),
  add column recovery_token character varying(255),
  add column email_change_token_new character varying(255),
  add column email_change character varying(255),
  add column last_sign_in_at timestamptz,
  add column if not exists raw_app_meta_data jsonb,
  add column is_super_admin boolean,
  add column created_at timestamptz,
  add column updated_at timestamptz,
  add column phone text default null::character varying,
  add column phone_confirmed_at timestamptz,
  add column phone_change text default ''::character varying,
  add column phone_change_token character varying(255) default ''::character varying,
  add column confirmed_at timestamptz generated always as (least(email_confirmed_at, phone_confirmed_at)) stored,
  add column email_change_token_current character varying(255) default ''::character varying,
  add column email_change_confirm_status smallint default 0 check (email_change_confirm_status between 0 and 2),
  add column banned_until timestamptz,
  add column reauthentication_token character varying(255) default ''::character varying,
  add column is_sso_user boolean not null default false,
  add column deleted_at timestamptz,
  add column is_anonymous boolean not null default false;
create unique index users_email_partial_key on auth.users (email) where (is_sso_user = false);
create unique index users_phone_key on auth.users (phone);
create unique index confirmation_token_idx on auth.users (confirmation_token) where ((confirmation_token)::text !~ '^[0-9 ]*$'::text);
create unique index recovery_token_idx on auth.users (recovery_token) where ((recovery_token)::text !~ '^[0-9 ]*$'::text);
create table auth.identities (
  provider_id text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  identity_data jsonb not null,
  provider text not null,
  last_sign_in_at timestamptz,
  created_at timestamptz,
  updated_at timestamptz,
  email text generated always as (lower((identity_data ->> 'email'::text))) stored,
  id uuid primary key default gen_random_uuid(),
  constraint identities_provider_id_provider_unique unique (provider_id, provider));

-- ---------- אנשים ונתונים ----------
-- כך נראית שורה של מי שנכנס עם Google: אסימונים ריקים, בלי סיסמה, בלי טלפון
create function t.signup(n integer, p_email text, p_name text, p_sub text default null) returns void language sql as $$
  insert into auth.users (instance_id, id, aud, role, email, email_confirmed_at, confirmation_token, recovery_token, email_change_token_new, email_change,
                          last_sign_in_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
  values ('00000000-0000-0000-0000-000000000000', t.u(n), 'authenticated', 'authenticated', p_email, now() - interval '9 days', '', '', '', '',
          now() - interval '1 day', '{"provider": "google", "providers": ["google"]}',
          jsonb_build_object('full_name', p_name, 'name', p_name, 'email', p_email, 'email_verified', true, 'iss', 'https://accounts.google.com', 'sub', coalesce(p_sub, 'g-' || n)),
          now() - interval '9 days', now() - interval '1 day');
  insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (coalesce(p_sub, 'g-' || n), t.u(n), jsonb_build_object('email', upper(p_email), 'sub', coalesce(p_sub, 'g-' || n), 'full_name', p_name), 'google',
          now() - interval '1 day', now() - interval '9 days', now() - interval '1 day');
$$;
select t.signup(1, 'noa@example.com', 'נועה לוי'), t.signup(2, 'omer@example.com', 'עומר כהן'), t.signup(3, 'yael@example.com', 'יעל המנהלת');
select t.ok((select count(*) from campus.profiles where id in (t.u(1), t.u(2), t.u(3)) and status = 'pending') = 3
            and (select bool_and(confirmed_at is not null) from auth.users where id in (t.u(1), t.u(2), t.u(3))),
            'שלוש הרשמות רגילות יצרו שלושה פרופילים');

set local session_replication_role = replica;          -- נתוני בדיקה נכנסים ישר לטבלאות, בלי הטריגרים של האתר
-- רשומת הלמידה שנגזרת מ-campus.user_state נבדקת ב-learning_test.sql (כולל החזרה שלה מעותק). כאן הגזירה כבויה,
-- כדי שהספירות בקובץ הזה יישארו על הגיבוי עצמו.
insert into campus.settings (key, value) values ('learning_derive', 'false');
update campus.profiles set status = 'active', registered_at = now() - interval '3 days' where id in (t.u(1), t.u(2), t.u(3));
update campus.profiles set role = 'admin' where id = t.u(3);
insert into campus.cohorts (id, name, course_id) values ('cb000000-0000-4000-8000-000000000001', 'מחזור בדיקת הגיבוי', 'apollo');
insert into campus.enrollments (id, user_id, cohort_id, status, answers, updated_at) values
  ('eb000000-0000-4000-8000-000000000001', t.u(1), 'cb000000-0000-4000-8000-000000000001', 'approved', '{"unit": "א"}', now() - interval '2 days'),
  ('eb000000-0000-4000-8000-000000000002', t.u(2), 'cb000000-0000-4000-8000-000000000001', 'requested', '{}', now() - interval '1 day');
insert into campus.course_staff (cohort_id, user_id, role) values ('cb000000-0000-4000-8000-000000000001', t.u(3), 'lead');
insert into campus.attendance (enrollment_id, day, status, source, updated_at) values
  ('eb000000-0000-4000-8000-000000000001', current_date - 1, 'present', 'self', now() - interval '1 day'),
  ('eb000000-0000-4000-8000-000000000001', current_date, 'late', 'staff', now() - interval '1 hour');
insert into campus.trainee_notes (enrollment_id, kind, title, body, created_by) values
  ('eb000000-0000-4000-8000-000000000001', 'exemption', 'פטור מריצה', 'עד סוף השבוע', t.u(3));
insert into campus.user_state (user_id, key, value, updated_at) values
  (t.u(1), 'campus:apollo-01:exam', '{"score": 0.85, "best": 0.9, "passed": true, "day": "2026-12-10"}', now() - interval '4 days'),
  (t.u(1), 'campus:course:apollo:riki', '{"v": 1, "topics": {"apollo-01/t1": {"best": 0.75, "hist": [1, 2, 3], "note": "מהירות היא \"וקטור\""}}}', now() - interval '2 days'),
  (t.u(1), 'campus:streak', '[1, null, true, "ג׳"]', now() - interval '1 day'),
  (t.u(1), 'campus:null-value', 'null', now() - interval '6 hours'),
  (t.u(2), 'campus:apollo-01:exam', '{"score": 0.4}', now() - interval '3 days');
insert into campus.topic_progress (user_id, course_id, chapter_id, topic_id, status, best_score, quiz_passed_at, updated_at) values
  (t.u(1), 'apollo', 'apollo-01', 't1', 'quiz_passed', 0.9, now() - interval '5 days', now() - interval '5 days');
insert into campus.review_log (user_id, client_event_id, course_id, topic_id, item_id, correct, response_ms, reviewed_at)
  select t.u(1), gen_random_uuid(), 'apollo', 't1', 'q' || g, g % 2 = 0, 1200 + g, now() - make_interval(hours => g) from generate_series(1, 5) g;
insert into campus.streaks (user_id) values (t.u(1));
insert into campus.invites (email, role) values ('late@example.com', 'student');
insert into campus_private.geofences (cohort_id, lat, lng, radius_m, set_by) values ('cb000000-0000-4000-8000-000000000001', 10.5, 20.25, 300, t.u(3));
set local session_replication_role = origin;

-- ---------- העותק שלם ----------
select campus_private.backup_take('test') as s1 \gset
select t.ok((select count(*) from campus_backup.snapshot_tables where snapshot_id = :s1) = (select count(*) from campus_private.backup_tables()),
            'העותק מכיל כל טבלה שברשימה');
select t.ok((select count(*) from campus_backup.snapshot_tables where snapshot_id = :s1
              and tbl in ('auth.users', 'auth.identities', 'campus.profiles', 'campus.user_state', 'campus.enrollments', 'campus.attendance',
                          'campus.trainee_notes', 'campus.settings', 'campus.audit_log', 'campus_private.ai_usage',
                          'campus_meta.applied_migrations')) = 11,
            'כולל משתמשי הכניסה, הנתונים האישיים, ההגדרות, והטבלאות הפרטיות');
select t.ok(exists (select 1 from campus_private.geofences)
            and not exists (select 1 from campus_backup.snapshot_tables where tbl like '%geofences%')
            and not exists (select 1 from campus_backup.blobs where data::text like '%20.25%'),
            'מיקום הבסיס לא מועתק לגיבוי');
select t.ok((select row_count from campus_backup.snapshot_tables where snapshot_id = :s1 and tbl = 'campus.user_state') = (select count(*) from campus.user_state),
            'מספר השורות שנרשם לטבלה שווה למספר השורות בה');
select t.ok((select row_count from campus_backup.snapshots where id = :s1) = (select sum(row_count) from campus_backup.snapshot_tables where snapshot_id = :s1)
            and (select tables from campus_backup.snapshots where id = :s1) = (select count(*) from campus_private.backup_tables()),
            'הסיכום של העותק נכון');
select t.ok(not exists (select 1 from campus_backup.snapshot_tables where tbl like 'campus_backup.%'), 'העותק לא מגבה את עצמו');

-- טבלה שלא השתנתה לא נשמרת פעמיים
select count(*) as blobs1 from campus_backup.blobs \gset
select campus_private.backup_take('test') as s2 \gset
select t.ok((select count(*) from campus_backup.blobs) = :blobs1, 'עותק שני בלי שינוי לא תופס מקום נוסף');
update campus.user_state set value = '{"score": 0.5}' where user_id = t.u(2);
select campus_private.backup_take('test') as s3 \gset
select t.ok((select count(*) from campus_backup.blobs) = :blobs1 + 1, 'שינוי בטבלה אחת מוסיף רק את הטבלה הזאת');
select t.ok((select hash from campus_backup.snapshot_tables where snapshot_id = :s1 and tbl = 'campus.user_state')
            <> (select hash from campus_backup.snapshot_tables where snapshot_id = :s3 and tbl = 'campus.user_state'),
            'העותק הישן שומר את הערך הישן');

-- דוח בלי שינוי
select campus_private.backup_restore(:s3) as r \gset
select t.ok((:'r'::jsonb ->> 'applied')::boolean = false and :'r'::jsonb -> 'rows_written' = 'null'::jsonb, 'ברירת המחדל של ההחזרה היא דוח בלבד');
select t.ok(not exists (select 1 from jsonb_each(:'r'::jsonb -> 'tables') e where coalesce((e.value ->> 'missing')::int, 0) <> 0),
            'כשלא נמחק דבר, הדוח אומר שלא חסר דבר');

-- ---------- תרחיש 1: משתמש נמחק בטעות (מחיקה אחת מוחקת בשרשרת את כל מה שלו) ----------
select t.fp() as before \gset
select count(*) as audit_before from campus.audit_log \gset
delete from auth.users where id = t.u(1);
delete from campus.user_state where user_id = t.u(2);                 -- שורה של מישהו אחר שחסרה גם היא: החזרה של חשבון אחד לא אמורה לגעת בה
alter table campus.review_log alter column id restart with 1;         -- כאילו המספור האוטומטי התאפס
select t.ok(not exists (select 1 from campus.profiles where id = t.u(1))
            and not exists (select 1 from campus.user_state where user_id = t.u(1))
            and not exists (select 1 from campus.enrollments where user_id = t.u(1))
            and not exists (select 1 from campus.attendance where enrollment_id = 'eb000000-0000-4000-8000-000000000001')
            and not exists (select 1 from campus.trainee_notes where enrollment_id = 'eb000000-0000-4000-8000-000000000001')
            and not exists (select 1 from auth.identities where user_id = t.u(1)),
            'המחיקה באמת מחקה את הפרופיל, ההתקדמות, הבקשה, הנוכחות, ההערות והזהות');

select campus_private.backup_restore(:s3, null, 'missing', t.u(1), false) as r \gset
select t.ok((:'r'::jsonb #>> '{tables,auth.users,missing}')::int = 1 and (:'r'::jsonb #>> '{tables,campus.profiles,missing}')::int = 1
            and (:'r'::jsonb #>> '{tables,campus.user_state,missing}')::int = 4 and (:'r'::jsonb #>> '{tables,campus.attendance,missing}')::int = 2
            and (:'r'::jsonb #>> '{tables,campus.trainee_notes,missing}')::int = 1 and (:'r'::jsonb #>> '{tables,campus.review_log,missing}')::int = 5
            and (:'r'::jsonb #>> '{tables,auth.identities,missing}')::int = 1,
            'הדוח מונה בדיוק מה חסר לחשבון שנמחק');
select t.ok(:'r'::jsonb #>> '{tables,campus.settings,skipped}' is not null and :'r'::jsonb #>> '{tables,campus.cohorts,skipped}' is not null,
            'בהחזרה של חשבון אחד, טבלאות שאינן אישיות מדולגות');
select t.ok(not exists (select 1 from auth.users where id = t.u(1)), 'הדוח לא שינה דבר');

select campus_private.backup_restore(:s3, null, 'missing', t.u(1), true) as r \gset
select t.ok((:'r'::jsonb ->> 'rows_written')::int = 1 + 1 + 1 + 1 + 2 + 1 + 4 + 1 + 5 + 1, 'ההחזרה כתבה את כל 18 השורות של החשבון');
select t.ok((select value from campus.user_state where user_id = t.u(1) and key = 'campus:null-value') = 'null'::jsonb, 'ערך שהוא null של JSON חוזר כ-null של JSON ולא נכשל');
select t.ok(not exists (select 1 from campus.user_state where user_id = t.u(2)), 'החזרה של חשבון אחד לא מחזירה שורות של חשבון אחר');
select t.ok((campus_private.backup_restore(:s3, array['campus.user_state'], 'missing', t.u(2), true) ->> 'rows_written')::int = 1, 'והשורה של החשבון האחר חוזרת כשמבקשים אותה');
select t.ok(t.fp() = :'before'::jsonb, 'אחרי ההחזרה כל הטבלאות זהות למה שהיה לפני המחיקה, כולל תאריכים ומזהים. שונה: ' || t.diff(t.fp(), :'before'::jsonb));
select t.ok((select status from campus.profiles where id = t.u(1)) = 'active' and (select registered_at from campus.profiles where id = t.u(1)) is not null,
            'הפרופיל חזר רשום ופעיל, לא כהרשמה חדשה שממתינה');
select t.ok((select email from auth.identities where user_id = t.u(1)) = 'noa@example.com'
            and (select confirmed_at = email_confirmed_at from auth.users where id = t.u(1)), 'עמודות מחושבות חושבו מחדש ולא נכתבו ישירות');
select t.ok((select (aud, role, confirmation_token, is_sso_user, raw_app_meta_data ->> 'provider') = ('authenticated', 'authenticated', '', false, 'google')
               and phone is null and encrypted_password is null from auth.users where id = t.u(1)),
            'שורת הכניסה חזרה כמו שהייתה: אפשר להיכנס שוב עם אותו חשבון Google');
select t.ok(not exists (select 1 from campus.audit_log where target_user = t.u(1) and action in ('signup_pending', 'invite_accepted') and id > (select max(id) - 1 from campus.audit_log where action = 'backup_restored'))
            and (select count(*) from campus.audit_log) = :audit_before + 2,
            'ההחזרה לא נרשמה כהרשמה חדשה: נוספו ליומן רק שתי שורות ההחזרה');
select t.ok((select details ->> 'snapshot' from campus.audit_log where action = 'backup_restored' order by id desc limit 1)::bigint = :s3
            and (select array_agg(target_user order by id) from campus.audit_log where action = 'backup_restored') = array[t.u(1), t.u(2)],
            'שורת היומן אומרת מאיזה עותק ולאיזה חשבון');

-- אחרי החזרה, מספור אוטומטי ממשיך בלי להתנגש, והרשמה חדשה עובדת כרגיל
set local session_replication_role = replica;
insert into campus.review_log (user_id, client_event_id, course_id, topic_id, item_id, correct) values (t.u(1), gen_random_uuid(), 'apollo', 't1', 'q-new', true);
set local session_replication_role = origin;
select t.ok((select max(id) from campus.review_log) = (select id from campus.review_log where item_id = 'q-new') and (select count(*) from campus.review_log) = 6,
            'שורה חדשה אחרי ההחזרה מקבלת מספר חדש, גם כשהמספור התאפס בינתיים');
select t.signup(9, 'new@example.com', 'חדש לגמרי');
select t.ok((select status from campus.profiles where id = t.u(9)) = 'pending'
            and exists (select 1 from campus.audit_log where target_user = t.u(9) and action = 'signup_pending'),
            'הרשמה חדשה אחרי החזרה יוצרת פרופיל ונרשמת ביומן כרגיל');

-- החזרה חוזרת לא משכפלת
select campus_private.backup_restore(:s3, null, 'missing', t.u(1), true) as r \gset
select t.ok((:'r'::jsonb ->> 'rows_written')::int = 0, 'החזרה שנייה של אותו חשבון לא כותבת דבר');

-- ---------- מי שנמחק נכנס שוב לפני ההחזרה וקיבל חשבון חדש וריק עם אותו מייל ----------
select campus_private.backup_take('test') as s3b \gset
select t.fp() as before \gset
delete from auth.users where id = t.u(2);
select t.signup(8, 'omer@example.com', 'עומר כהן', 'g-2');                -- אותו אדם, אותו חשבון Google, מזהה חדש
select t.ok(t.err(format('select campus_private.backup_restore(%s, null, ''missing'', %L, true)', :s3b, t.u(2))) like 'restore stopped, nothing was changed: 1 row(s) of auth.users %',
            'החזרה של חשבון שהמייל שלו כבר תפוס בחשבון חדש נעצרת עם הסבר');
select t.ok(not exists (select 1 from auth.users where id = t.u(2)) and not exists (select 1 from campus.user_state where user_id = t.u(2)),
            'וכשהיא נעצרת, שום דבר לא הוחזר חלקית');
delete from auth.users where id = t.u(8);                             -- מוחקים את החשבון החדש והריק, ואז ההחזרה עובדת
select campus_private.backup_restore(:s3b, null, 'missing', t.u(2), true) as r \gset
select t.ok(t.fp() = :'before'::jsonb, 'אחרי מחיקת החשבון הכפול ההחזרה מחזירה הכול. שונה: ' || t.diff(t.fp(), :'before'::jsonb));

-- ---------- תרחיש 2: ערכים שנדרסו (באג או עדכון שגוי) ----------
select campus_private.backup_take('test') as s4 \gset
select t.fp() as before \gset
update campus.user_state set value = '"דרוס"', updated_at = now() where user_id = t.u(1);
update campus.profiles set display_name = 'שם שגוי' where id = t.u(1);
insert into campus.user_state (user_id, key, value) values (t.u(1), 'campus:after-snapshot', '1');

select campus_private.backup_restore(:s4, array['campus.user_state'], 'missing', null, true) as r \gset
select t.ok((:'r'::jsonb ->> 'rows_written')::int = 0 and (select count(*) from campus.user_state where user_id = t.u(1) and value = '"דרוס"') = 4,
            'מצב missing לא נוגע בשורות קיימות');
select campus_private.backup_restore(:s4, array['campus.user_state'], 'overwrite', null, true) as r \gset
select t.ok((select value ->> 'best' from campus.user_state where user_id = t.u(1) and key = 'campus:apollo-01:exam') = '0.9'
            and (select value #>> '{topics,apollo-01/t1,note}' from campus.user_state where user_id = t.u(1) and key = 'campus:course:apollo:riki') = 'מהירות היא "וקטור"',
            'מצב overwrite מחזיר את הערכים שבעותק, כולל עברית, מירכאות ומבנה מקונן');
select t.ok(exists (select 1 from campus.user_state where user_id = t.u(1) and key = 'campus:after-snapshot'), 'שורה שנוספה אחרי העותק לא נמחקת');
select t.ok((select display_name from campus.profiles where id = t.u(1)) = 'שם שגוי', 'טבלה שלא התבקשה לא משתנה');
delete from campus.user_state where key = 'campus:after-snapshot';
select campus_private.backup_restore(:s4, array['campus.profiles'], 'overwrite', t.u(1), true) as r \gset
select t.ok(t.fp() = :'before'::jsonb, 'אחרי overwrite של שתי הטבלאות הכול חזר למה שהיה. שונה: ' || t.diff(t.fp(), :'before'::jsonb));

-- ---------- תרחיש 3: מחזור נמחק (מוחק בשרשרת בקשות, סגל, נוכחות והערות של כולם) ----------
select campus_private.backup_take('test') as s5 \gset
select t.fp() as before \gset
delete from campus.cohorts where id = 'cb000000-0000-4000-8000-000000000001';
delete from campus.settings;
select t.ok(not exists (select 1 from campus.enrollments) and not exists (select 1 from campus.course_staff where user_id = t.u(3))
            and not exists (select 1 from campus.attendance), 'מחיקת המחזור מחקה את הבקשות, הסגל והנוכחות');
select campus_private.backup_restore(:s5, null, 'missing', null, true) as r \gset
select t.ok(t.fp() = :'before'::jsonb, 'החזרה מלאה מחזירה את המחזור וכל מה שהיה תלוי בו, בסדר הנכון. שונה: ' || t.diff(t.fp(), :'before'::jsonb));
select t.ok(not exists (select 1 from campus_private.geofences), 'מיקום הבסיס לא חוזר מהגיבוי: מגדירים אותו מחדש במסך ההגדרות');

-- ---------- שינוי מבנה אחרי העותק ----------
create table campus.zz_gone (id integer primary key, note text);
insert into campus.zz_gone values (1, 'a');
create table campus.zz_grows (id integer primary key, note text);
insert into campus.zz_grows values (1, 'a'), (2, 'b');
select campus_private.backup_take('test') as s6 \gset
drop table campus.zz_gone;
alter table campus.zz_grows add column added_later text not null default 'ברירת מחדל';
delete from campus.zz_grows where id = 2;
select campus_private.backup_restore(:s6, array['campus.zz_gone', 'campus.zz_grows'], 'missing', null, true) as r \gset
select t.ok(:'r'::jsonb #>> '{tables,campus.zz_gone,skipped}' is not null, 'טבלה שכבר לא קיימת מדולגת, עם הסבר');
select t.ok((select added_later from campus.zz_grows where id = 2) = 'ברירת מחדל', 'עמודה שנוספה אחרי העותק מקבלת את ברירת המחדל שלה');
drop table campus.zz_grows;

-- ---------- בקשות שגויות נעצרות ----------
select t.ok(t.denied('select campus_private.backup_restore(999999999)'), 'עותק שלא קיים: שגיאה');
select t.ok(t.denied(format('select campus_private.backup_restore(%s, null, ''delete'')', :s5)), 'מצב לא מוכר: שגיאה');
select t.ok(t.denied(format('select campus_private.backup_restore(%s, array[''campus.no_such_table''])', :s5)), 'טבלה שאינה בעותק: שגיאה');

-- ---------- מה נשמר ולכמה זמן ----------
delete from campus_backup.snapshots;
delete from campus_backup.blobs;
insert into campus_backup.snapshots (taken_at, reason)
  select now() - make_interval(days => d, hours => 1), 'daily' from generate_series(0, 70) d;
select t.ok((select count(*) from campus_backup.snapshots) = 71, '71 עותקים יומיים לבדיקה');
select campus_private.backup_prune();
select t.ok((select count(*) from campus_backup.snapshots where taken_at > now() - interval '14 days') = 14, 'כל העותקים של 14 הימים האחרונים נשמרים');
select t.ok(not exists (select 1 from campus_backup.snapshots where taken_at < now() - interval '8 weeks'), 'אין עותק ישן מ-8 שבועות');
select t.ok(not exists (select 1 from campus_backup.snapshots a join campus_backup.snapshots b
                         on a.id <> b.id and a.taken_at < now() - interval '14 days' and b.taken_at < now() - interval '14 days'
                        and date_trunc('week', a.taken_at at time zone 'UTC') = date_trunc('week', b.taken_at at time zone 'UTC')),
            'מעבר ל-14 יום נשאר עותק אחד לכל שבוע');
select t.ok((select count(*) from campus_backup.snapshots where taken_at < now() - interval '14 days') between 6 and 7, 'שישה או שבעה עותקים שבועיים');

-- עותק אחרון ישן מדי, או שאין עותק בכלל: המצב אומר שהגיבוי לא טרי (זה מה שמדליק את האזהרה בלוח הבקרה)
delete from campus_backup.snapshots where taken_at > now() - interval '2 days';
select t.ok((campus_private.backup_status() ->> 'fresh')::boolean = false and (campus_private.backup_status() ->> 'count')::int > 0,
            'כשהעותק האחרון בן יותר מ-36 שעות, המצב אומר שהגיבוי לא טרי');
delete from campus_backup.snapshots;
select t.ok((campus_private.backup_status() ->> 'fresh')::boolean = false and (campus_private.backup_status() ->> 'count')::int = 0
            and campus_private.backup_status() -> 'last_at' = 'null'::jsonb, 'כשאין אף עותק, המצב אומר זאת');

-- תקרת הנפח: נשארים תמיד שני העותקים האחרונים, ותוכן שאף עותק לא מצביע עליו נמחק
delete from campus_backup.snapshots;
select campus_private.backup_take('test') as a1 \gset
update campus.user_state set value = '{"n": 1}' where user_id = t.u(2);
select campus_private.backup_take('test') as a2 \gset
update campus.user_state set value = '{"n": 2}' where user_id = t.u(2);
select campus_private.backup_take('test') as a3 \gset
select campus_private.backup_prune(14, 8, 0);
select t.ok((select array_agg(id order by id) from campus_backup.snapshots) = array[:a2, :a3]::bigint[], 'מעל תקרת הנפח נמחקים הישנים, ושני האחרונים נשארים');
select t.ok(not exists (select 1 from campus_backup.blobs b where not exists (select 1 from campus_backup.snapshot_tables s where s.hash = b.hash)),
            'תוכן של עותק שנמחק לא נשאר מיותם');
select t.ok(exists (select 1 from campus_backup.snapshot_tables s join campus_backup.blobs b on b.hash = s.hash where s.snapshot_id = :a2 and s.tbl = 'campus.user_state'),
            'התוכן של העותקים שנשארו שלם');

-- ---------- מצב הגיבוי, ומי רואה מה ----------
select t.ok((campus_private.backup_status() ->> 'count')::int = 2 and (campus_private.backup_status() ->> 'fresh')::boolean
            and (campus_private.backup_status() ->> 'last_at') is not null, 'מצב הגיבוי: יש עותקים, והאחרון טרי');

-- הגיבוי שמחוץ ל-Supabase: עד שהוא רץ, המצב אומר שאין כזה
select t.ok(campus_private.backup_status() -> 'offsite_last_at' = 'null'::jsonb and (campus_private.backup_status() ->> 'offsite_count')::int = 0,
            'כל עוד הגיבוי החיצוני לא רץ, המצב אומר שאין גיבוי מחוץ ל-Supabase');
select campus_private.backup_offsite_mark(123456, 'test');
select t.ok((campus_private.backup_status() ->> 'offsite_last_at')::timestamptz > now() - interval '1 minute' and (campus_private.backup_status() ->> 'offsite_count')::int = 1,
            'ריצה מוצלחת של הגיבוי החיצוני נרשמת ומופיעה במצב');

select t.login(t.u(3));
select t.ok((campus.admin_backup_status() ->> 'count')::int = 2, 'מנהל רואה את מצב הגיבוי בלוח הבקרה');
reset role;
select t.login(t.u(1));
select t.ok(t.denied('select campus.admin_backup_status()'), 'חניך לא רואה את מצב הגיבוי');
select t.ok(t.denied('select * from campus_backup.snapshots'), 'חניך לא קורא את טבלת העותקים');
select t.ok(t.denied('select * from campus_backup.blobs'), 'חניך לא קורא את התוכן של העותקים');
select t.ok(t.denied('select campus_private.backup_take(''x'')'), 'חניך לא לוקח עותק');
select t.ok(t.denied(format('select campus_private.backup_restore(%s, null, ''overwrite'', null, true)', :a3)), 'חניך לא מחזיר מעותק');
select t.ok(t.denied('select campus_private.backup_prune(0, 0, 0)'), 'חניך לא מוחק עותקים');
select t.ok(t.denied('select campus_private.backup_status()'), 'חניך לא קורא את המצב הפנימי');
select t.ok(t.denied('select campus_private.backup_offsite_mark(1, ''x'')'), 'חניך לא רושם גיבוי חיצוני שלא היה');
select t.ok(t.denied('select * from campus_backup.offsite_runs'), 'חניך לא קורא את רישום הגיבויים החיצוניים');
select t.ok(t.denied('select set_config(''campus.restoring'', ''on'', true); insert into auth.users (id, email) values (gen_random_uuid(), ''x@example.com'')'),
            'חניך לא יכול להכניס משתמש, גם אם ינסה לסמן "החזרה מגיבוי"');
reset role;
select t.login(t.u(3));
select t.ok(t.denied('select * from campus_backup.blobs'), 'גם מנהל לא קורא את תוכן העותקים דרך ה-API');
select t.ok(t.denied(format('select campus_private.backup_restore(%s, null, ''missing'', null, true)', :a3)), 'גם מנהל לא מחזיר מעותק דרך ה-API');
reset role;
set local role anon;
select t.ok(t.denied('select * from campus_backup.snapshots'), 'אורח לא קורא את טבלת העותקים');
select t.ok(t.denied('select campus.admin_backup_status()'), 'אורח לא רואה את מצב הגיבוי');
select t.ok(t.denied('select campus_private.backup_take(''x'')'), 'אורח לא לוקח עותק');
reset role;

rollback;
\echo ALL BACKUP TESTS PASSED
