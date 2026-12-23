-- כניסה בשם משתמש וסיסמה, לצד Google (בקשת המשתמשת, 23.12.2026).
--
-- Supabase מחזיק חשבון עם סיסמה רק לפי מייל, ולכן לחשבון כזה יש כתובת פנימית: <שם משתמש>@campus.invalid.
-- הסיומת invalid שמורה בתקן האינטרנט ולא שייכת לאף אחד, אז לעולם לא נשלח לשם מייל, ואין אדם אמיתי עם כתובת כזאת.
-- החשבון נוצר רק בשירות supabase/functions/account, והמיגרציה הזאת היא מה ששומר עליו:
--
--   1. תפקידים, הזמנות ורשימות של מפקדים ניתנים לפי מייל. לכן אי אפשר לפתוח חשבון עם סיסמה על מייל אמיתי: מי שהיה עושה
--      את זה על כתובת שהוזמנה היה מקבל את התפקיד שלה. זה נחסם כאן, בלי תלות בהגדרה "Confirm email" של Supabase.
--   2. כתובת פנימית נוצרת רק אחרי שהשירות ביקש אותה (username_begin), וכך התקרות נגד הרשמה המונית תמיד חלות.
--   3. שם משתמש שנוצר פעם אחת לא חוזר לשימוש, גם אחרי מחיקת החשבון: אחרת מי שלוקח אותו היה יורש תפקידים שנשארו עליו.
--   4. תפקיד או הזמנה לשם משתמש ניתנים רק לחשבון שכבר קיים: אחרת מי שנרשם ראשון בשם הזה היה מקבל אותם.

create table campus_private.usernames (
  username   text primary key check (username ~ '^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$'),
  user_id    uuid not null,                    -- בכוונה בלי קשר ל-auth.users: השורה נשארת אחרי מחיקת החשבון
  created_at timestamptz not null default now()
);
comment on table campus_private.usernames is 'כל שם משתמש שנוצר אי פעם. שורה לא נמחקת עם החשבון, כדי שהשם לא יעבור לאדם אחר.';

-- בקשות לפתיחת חשבון: גם האישור שהטריגר דורש, וגם המונה של התקרות. who הוא גיבוב של כתובת הרשת, לא הכתובת עצמה.
create table campus_private.username_requests (
  id       bigint generated always as identity primary key,
  username text not null,
  who      text not null,
  at       timestamptz not null default now(),
  used     boolean not null default false
);
create index username_requests_at_idx on campus_private.username_requests (at);

alter table campus_private.usernames enable row level security;
alter table campus_private.username_requests enable row level security;
revoke all on campus_private.usernames, campus_private.username_requests from public, anon, authenticated;

-- שם המשתמש שמאחורי כתובת פנימית, או null לכל כתובת אחרת
create or replace function campus_private.username_of(p_email text)
returns text
language sql immutable set search_path = ''
as $$
  select case when lower(p_email) like '%@campus.invalid' then left(lower(p_email), -length('@campus.invalid')) end;
$$;

-- ---------------------------------------------------------------
-- השירות מבקש לפתוח חשבון. התשובה: ok, bad (שם לא תקין), taken, closed (ההרשמה בהזמנה בלבד), busy (תקרה).
-- כיתה שלמה יושבת לפעמים מאחורי כתובת רשת אחת, ולכן התקרה לרשת רחבה.
-- ---------------------------------------------------------------
create or replace function campus_private.username_begin(p_username text, p_who text, p_max_who integer default 60, p_max_day integer default 300)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_name text := lower(btrim(coalesce(p_username, '')));
begin
  if v_name !~ '^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$' then
    return 'bad';
  end if;
  if campus_private.setting('registration_mode', '"open"'::jsonb) #>> '{}' = 'invite' then
    return 'closed';
  end if;
  perform pg_advisory_xact_lock(hashtext('campus_username'));
  delete from campus_private.username_requests r where r.at < now() - interval '2 days';
  if (select count(*) from campus_private.username_requests r where r.who = p_who and r.at > now() - interval '1 hour') >= p_max_who
     or (select count(*) from campus_private.username_requests r where r.at > now() - interval '1 day') >= p_max_day then
    return 'busy';
  end if;
  if exists (select 1 from campus_private.usernames u where u.username = v_name)
     or exists (select 1 from auth.users u where lower(u.email) = v_name || '@campus.invalid') then
    return 'taken';
  end if;
  insert into campus_private.username_requests (username, who) values (v_name, coalesce(p_who, ''));
  return 'ok';
end;
$$;

-- ---------------------------------------------------------------
-- שומר על טבלת הכניסה של Supabase, מתחת לכל דרך להגיע אליה
-- ---------------------------------------------------------------
create or replace function campus_private.guard_auth_user()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_name text := campus_private.username_of(new.email);
  v_req  bigint;
begin
  if coalesce(current_setting('campus.restoring', true), '') = 'on' then
    return new;                                 -- חשבון שחוזר מגיבוי
  end if;

  if tg_op = 'UPDATE' then                      -- שם משתמש לא הופך למייל, ומייל לא הופך לשם משתמש
    if lower(new.email) is distinct from lower(old.email)
       and (v_name is not null or campus_private.username_of(old.email) is not null) then
      raise exception 'a username account keeps its name' using errcode = '42501';
    end if;
    return new;
  end if;

  if v_name is null then
    if to_jsonb(new) -> 'raw_app_meta_data' ->> 'provider' = 'email' then
      raise exception 'an email address signs in with Google only' using errcode = '42501';
    end if;
    return new;
  end if;

  select r.id into v_req from campus_private.username_requests r
   where r.username = v_name and not r.used and r.at > now() - interval '2 minutes'
   order by r.id desc limit 1 for update;
  if v_req is null then
    raise exception 'a username account is opened by the campus only' using errcode = '42501';
  end if;
  update campus_private.username_requests r set used = true where r.id = v_req;
  insert into campus_private.usernames (username, user_id) values (v_name, new.id);
  return new;
end;
$$;

create trigger campus_guard_auth_user_insert before insert on auth.users
  for each row execute function campus_private.guard_auth_user();
-- בלי "of email": טריגר שנשען על עמודה היה חוסם את Supabase מלשנות אותה בעדכון של מערכת הכניסה שלו
create trigger campus_guard_auth_user_email before update on auth.users
  for each row execute function campus_private.guard_auth_user();

-- ---------------------------------------------------------------
-- תפקיד, הזמנה או צירוף לשם משתמש: רק כשהחשבון כבר קיים. שם העמודה של המייל מגיע כפרמטר של הטריגר.
-- ---------------------------------------------------------------
-- הזמנה של רשימה עוברת כתובת-כתובת ועונה על כל אחת. שם משתמש שלא נפתח מעולם הוא "כתובת לא תקינה" ברשימה, ולא עוצר את
-- שאר הכתובות שבה. שם של חשבון שנמחק עדיין מתקבל כאן, כדי שאפשר יהיה להסיר אותו מרשימות.
create or replace function campus_private.clean_email(p_email text)
returns text
language sql stable security definer set search_path = ''
as $$
  select case when x.v like '%_@_%._%' and char_length(x.v) <= 200 and x.v !~ '[\s,;<>()"'']'
                   and (x.v not like '%@campus.invalid' or exists (select 1 from campus_private.usernames u where u.username = campus_private.username_of(x.v))) then x.v end
    from (select lower(btrim(coalesce(p_email, ''))) as v) x;
$$;

create or replace function campus_private.guard_username_exists()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_name text := campus_private.username_of(to_jsonb(new) ->> tg_argv[0]);
begin
  if v_name is not null and coalesce(current_setting('campus.restoring', true), '') <> 'on'
     and not exists (select 1 from campus.profiles p where lower(p.email) = v_name || '@campus.invalid') then
    raise exception 'username not found: %', left(v_name, 40) using errcode = 'P0002';
  end if;
  return new;
end;
$$;

create trigger campus_username_exists before insert or update of email on campus.invites
  for each row execute function campus_private.guard_username_exists('email');
create trigger campus_username_exists before insert or update of email on campus.course_invites
  for each row execute function campus_private.guard_username_exists('email');
create trigger campus_username_exists before insert or update of email on campus.course_owners
  for each row execute function campus_private.guard_username_exists('email');
create trigger campus_username_exists before insert or update of email on campus.campus_commanders
  for each row execute function campus_private.guard_username_exists('email');
create trigger campus_username_exists before insert or update of member on campus.campus_team
  for each row execute function campus_private.guard_username_exists('member');

-- ---------------------------------------------------------------
-- איפוס סיסמה: אין מייל לשלוח אליו קישור, ולכן מנהל מערכת מבקש סיסמה זמנית. השירות יוצר אותה, וכאן נבדק מי מבקש ונרשם ביומן.
-- ---------------------------------------------------------------
create or replace function campus_private.username_reset(p_actor uuid, p_user uuid)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_name text;
begin
  if not exists (select 1 from campus.profiles p where p.id = p_actor and p.role = 'admin' and p.status = 'active') then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_actor = p_user then
    raise exception 'cannot change your own access' using errcode = '42501';
  end if;
  select campus_private.username_of(u.email) into v_name from auth.users u where u.id = p_user;
  if v_name is null then
    raise exception 'user not found' using errcode = 'P0002';
  end if;
  insert into campus.audit_log (actor, action, target_user, details)
  values (p_actor, 'password_reset', p_user, jsonb_build_object('username', v_name));
  return v_name;
end;
$$;

-- רק השירות (שמתחבר ישירות לבסיס הנתונים) מגיע לאלה. שום דפדפן.
revoke execute on function
  campus_private.username_of(text), campus_private.username_begin(text, text, integer, integer),
  campus_private.guard_auth_user(), campus_private.guard_username_exists(), campus_private.username_reset(uuid, uuid)
  from public, anon, authenticated;
