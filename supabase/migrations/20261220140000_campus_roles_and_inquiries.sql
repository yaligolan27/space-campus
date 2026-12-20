-- תשתית הקמפוס: תפקידים, הזמנה לקורס לפי מייל, קורסים בהקמה, ופניות (יצירת קשר ובקשה לקורס חדש)
--
-- שלושה תפקידים בקמפוס הדיגיטלי:
--   * מנהל/ת מערכת   profiles.role = 'admin' (קיים). רואה ומשנה הכל.
--   * אחראי/ת קורס   שורה ב-campus.course_owners לקורס מסוים, לפי מייל. רואה את הלומדים של הקורס שלו
--                     ומזמין אליו לומדים בעצמו. לא רואה קורסים אחרים, לא משנה חשבונות ולא ממנה אחראים.
--   * לומד/ת          ברירת המחדל של כל חשבון מאושר. אף אחד לא צריך לתת אותה.
-- מפקדים נשארים רק במערכות של קורסים פרונטליים (campus.course_staff לכל מחזור), בלי שינוי.
--
-- כדי שניהול ההרשאות לא יעיק:
--   * הרשאה ניתנת לפי מייל, גם לפני שהאדם נכנס לאתר. בכניסה הראשונה הוא מאושר ומקבל את מה שהוכן לו.
--   * אחראי קורס מזמין רשימת מיילים בבת אחת (עד 200), בלי לחכות למנהל. הזמנה לקורס היא גם אישור החשבון.
--   * כל שינוי נרשם ביומן הפעולות (campus.audit_log): מי, למי, מה ומתי.
--
-- המיגרציה מוסיפה בלבד, חוץ משתי פונקציות שמוגדרות מחדש עם תוספת:
--   * campus.me(): מחזירה גם את החלק 'campus' (אילו קורסים באחריותי, אילו מוסתרים או סגורים, לאילו אני רשום,
--     וכמה פריטים מחכים למנהל) ואת שני הטפסים החדשים.
--   * campus.admin_set_setting(): מקבלת גם את 'form:course_request' ו-'form:contact'.
-- אין שינוי בטבלאות קיימות ואין מחיקת נתונים.

-- ===============================================================
-- 1. טבלאות
-- ===============================================================
create table campus.course_owners (
  course_id  text not null references campus.courses (course_id) on delete cascade,
  email      text not null check (email = lower(email) and email like '%_@_%' and char_length(email) <= 200),
  added_by   uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (course_id, email)
);
create index course_owners_email_idx on campus.course_owners (email);
comment on table campus.course_owners is 'אחראי/ת קורס דיגיטלי, לפי מייל (אפשר למנות לפני שהאדם נכנס לאתר). רק מנהל מערכת ממנה ומסיר.';

create table campus.course_invites (
  course_id   text not null references campus.courses (course_id) on delete cascade,
  email       text not null check (email = lower(email) and email like '%_@_%' and char_length(email) <= 200),
  invited_by  uuid default auth.uid() references auth.users (id) on delete set null,
  created_at  timestamptz not null default now(),
  accepted_at timestamptz,
  primary key (course_id, email)
);
create index course_invites_email_idx on campus.course_invites (email) where accepted_at is null;
comment on table campus.course_invites is 'לומדים שהוזמנו לקורס דיגיטלי לפי מייל, על ידי אחראי הקורס או מנהל. הזמנה שעוד לא נוצלה מאשרת את החשבון בכניסה הראשונה ורושמת לקורס.';

create table campus.inquiries (
  id         bigint generated always as identity primary key,
  kind       text not null check (kind in ('course', 'contact')),
  user_id    uuid references auth.users (id) on delete set null,
  status     text not null default 'new' check (status in ('new', 'in_work', 'done')),
  details    jsonb not null default '{}'::jsonb
             check (jsonb_typeof(details) = 'object' and pg_column_size(details) <= 16384),
  reply      text check (reply is null or char_length(reply) <= 2000),
  note       text check (note is null or char_length(note) <= 2000),
  course_id  text references campus.courses (course_id) on delete set null,
  handled_by uuid,
  handled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index inquiries_status_idx on campus.inquiries (status, created_at desc);
create index inquiries_user_idx on campus.inquiries (user_id, created_at desc);
comment on table campus.inquiries is 'פניות למנהלי הקמפוס: יצירת קשר (contact) ובקשה לקורס חדש (course). reply מוצג לפונה, note למנהלים בלבד. נקרא ונכתב רק דרך פונקציות.';

alter table campus.course_owners  enable row level security;
alter table campus.course_invites enable row level security;
alter table campus.inquiries      enable row level security;
-- בלי מדיניות קריאה או כתיבה: הדפדפן מגיע לטבלאות האלה רק דרך הפונקציות שלמטה, וכל אחת בודקת מי הקורא.
revoke all on campus.course_owners, campus.course_invites, campus.inquiries from public, anon, authenticated;
revoke all on sequence campus.inquiries_id_seq from public, anon, authenticated;

create trigger campus_inquiries_touch before update on campus.inquiries
  for each row execute function campus_private.touch_updated_at();

-- הטפסים של הפניות, באותו מבנה כמו טופס ההרשמה: מנהל יכול לערוך אותם בלי שינוי קוד.
insert into campus.settings (key, value) values
  ('form:course_request', $json$[
    {"key":"title","label":"שם הקורס","type":"text","required":true,"max":120},
    {"key":"field","label":"תחום","type":"text","required":true,"max":80,
     "help":"למשל: תקשורת לוויינית, חישה מרחוק, ניווט."},
    {"key":"unit","label":"יחידה או גוף","type":"text","required":true,"max":80,
     "help":"שם כללי בלבד. בלי מספר יחידה ובלי מידע מסווג."},
    {"key":"audience","label":"למי הקורס מיועד","type":"text","required":true,"max":200},
    {"key":"learners","label":"כמה לומדים בשנה, בערך","type":"select","required":true,
     "options":["עד 20","20 עד 50","50 עד 200","יותר מ-200","עוד לא ידוע"]},
    {"key":"format","label":"איזה סוג קורס","type":"select","required":true,
     "options":["קורס דיגיטלי ללמידה עצמית","מערכת לקורס פרונטלי (לוח זמנים, נוכחות)","גם וגם","עוד לא הוחלט"]},
    {"key":"goal","label":"מה הלומדים צריכים לדעת בסוף הקורס","type":"textarea","required":true,"max":1000},
    {"key":"materials","label":"אילו חומרים כבר קיימים","type":"select","required":true,
     "options":["יש חומרים מסודרים (מצגות, מסמכים)","יש חומרים חלקיים","אין חומרים, בונים מאפס"]},
    {"key":"when","label":"מתי צריך את הקורס","type":"select","required":true,
     "options":["בחודש הקרוב","בשלושת החודשים הקרובים","בחצי השנה הקרובה","אין תאריך יעד"]},
    {"key":"note","label":"משהו נוסף שחשוב שנדע","type":"textarea","required":false,"max":600}
  ]$json$::jsonb),
  ('form:contact', $json$[
    {"key":"topic","label":"על מה הפנייה","type":"select","required":true,
     "options":["שאלה","תקלה באתר","חשבון והרשאות","רעיון לשיפור","אחר"]},
    {"key":"text","label":"מה רצית לכתוב לנו","type":"textarea","required":true,"max":1000,
     "help":"בלי מידע מסווג ובלי פרטים אישיים של אנשים אחרים."}
  ]$json$::jsonb)
on conflict (key) do nothing;

-- ===============================================================
-- 2. פונקציות עזר (לשרת בלבד)
-- ===============================================================

-- מייל נקי באותיות קטנות, או null אם הוא לא נראה כמו מייל
create or replace function campus_private.clean_email(p_email text)
returns text
language sql immutable set search_path = ''
as $$
  select case when x.v like '%_@_%._%' and char_length(x.v) <= 200 and x.v !~ '[\s,;<>()"'']' then x.v end
    from (select lower(btrim(coalesce(p_email, ''))) as v) x;
$$;

-- המייל של המחובר, רק אם החשבון שלו מאושר
create or replace function campus_private.my_email()
returns text
language sql stable security definer set search_path = ''
as $$
  select lower(p.email) from campus.profiles p where p.id = (select auth.uid()) and p.status = 'active';
$$;

-- האם המחובר אחראי על הקורס: מנהל מערכת, או אחראי/ת הקורס הזה
create or replace function campus_private.owns_course(p_course text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select campus_private.is_admin() or exists (
    select 1 from campus.course_owners o
     where o.course_id = p_course and o.email = campus_private.my_email());
$$;

-- מי שנבחר לקורס (כאחראי או כלומד) לא נשאר "ממתין": חשבון קיים שממתין מאושר במקום.
-- state: active (חשבון קיים ומאושר), invited (עוד לא נכנס לאתר), blocked (חשבון חסום: רק מנהל משחרר, דרך admin_set_user).
create or replace function campus_private.let_in(p_email text, out state text, out user_id uuid)
language plpgsql security definer set search_path = ''
as $$
declare
  v_status text;
begin
  select p.id, p.status into user_id, v_status from campus.profiles p where lower(p.email) = p_email;
  if user_id is null then
    state := 'invited';
  elsif v_status = 'blocked' then
    state := 'blocked';
  else
    if v_status = 'pending' then
      update campus.profiles set status = 'active' where id = user_id;   -- נרשם ביומן על ידי הטריגר של הפרופיל
    end if;
    state := 'active';
  end if;
end;
$$;

-- רושם לומד לקורס דיגיטלי, או מחזיר אותו אליו. מי שסיים את הקורס נשאר "סיים".
create or replace function campus_private.course_let_in(p_course text, p_user uuid, p_by uuid)
returns void
language sql security definer set search_path = ''
as $$
  insert into campus.course_enrollments as e (user_id, course_id, status, source, decided_by, decided_at)
  values (p_user, p_course, 'active', 'staff', p_by, now())
  on conflict (user_id, course_id) do update
     set status = 'active', decided_by = excluded.decided_by, decided_at = excluded.decided_at
   where e.status in ('requested', 'paused', 'left', 'removed');
$$;

-- מממש את ההזמנות לקורסים שמחכות למייל הזה. מחזיר כמה מומשו.
create or replace function campus_private.apply_course_invites(p_user uuid, p_email text)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  r record;
  n integer := 0;
begin
  for r in
    select i.course_id, i.invited_by
      from campus.course_invites i
      join campus.courses k on k.course_id = i.course_id and k.retired_at is null
     where i.email = p_email and i.accepted_at is null
  loop
    perform campus_private.course_let_in(r.course_id, p_user, r.invited_by);
    update campus.course_invites i set accepted_at = now() where i.course_id = r.course_id and i.email = p_email;
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'course_invite_accepted', p_user, jsonb_build_object('course_id', r.course_id, 'email', p_email));
    n := n + 1;
  end loop;
  return n;
end;
$$;

-- פרופיל חדש, או פרופיל שאושר: מי שמחכה לו מינוי כאחראי קורס או הזמנה לקורס מאושר מיד, וההזמנות שלו מתממשות.
-- תקלה כאן לא עוצרת כניסה ראשונה לאתר: היא נרשמת ביומן, והחשבון נשאר כמו שהיה.
create or replace function campus_private.on_profile_for_courses()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := lower(new.email);
begin
  if v_email is null or coalesce(current_setting('campus.restoring', true), '') = 'on' then
    return null;
  end if;
  begin
    if tg_op = 'INSERT' and new.status = 'pending' and (
         exists (select 1 from campus.course_owners o
                   join campus.courses k on k.course_id = o.course_id and k.retired_at is null
                  where o.email = v_email)
         or exists (select 1 from campus.course_invites i
                      join campus.courses k on k.course_id = i.course_id and k.retired_at is null
                     where i.email = v_email and i.accepted_at is null)) then
      -- העדכון מפעיל את הטריגר הזה שוב (שינוי סטטוס), ושם ההזמנות מתממשות
      update campus.profiles set status = 'active' where id = new.id;
      insert into campus.audit_log (actor, action, target_user, details)
      values (null, 'approved_by_course', new.id, jsonb_build_object('email', v_email));
    elsif new.status = 'active' and (tg_op = 'INSERT' or old.status is distinct from 'active') then
      perform campus_private.apply_course_invites(new.id, v_email);
    end if;
  exception when others then
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'course_invite_failed', new.id, jsonb_build_object('error', left(sqlerrm, 300)));
  end;
  return null;
end;
$$;

create trigger campus_profiles_courses
  after insert or update of status on campus.profiles
  for each row execute function campus_private.on_profile_for_courses();

-- ===============================================================
-- 3. מי אני: התוספת של הקמפוס
--    הפונקציה זהה לזו שבמיגרציה 20261213110000, בתוספת 'campus' ושני הטפסים של הפניות.
-- ===============================================================
create or replace function campus.me()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid    uuid := (select auth.uid());
  v_p      campus.profiles%rowtype;
  v_active boolean;
  v_admin  boolean;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  select * into v_p from campus.profiles p where p.id = v_uid;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  v_active := v_p.status = 'active';
  v_admin := v_active and v_p.role = 'admin';

  return jsonb_build_object(
    'profile', jsonb_build_object(
      'id', v_p.id, 'email', v_p.email, 'display_name', v_p.display_name, 'full_name', v_p.full_name,
      'phone', v_p.phone, 'org', v_p.org, 'avatar_url', v_p.avatar_url, 'role', v_p.role,
      'status', v_p.status, 'registered_at', v_p.registered_at),
    'is_admin', v_admin,
    'registration_mode', campus_private.setting('registration_mode', '"open"'::jsonb) #>> '{}',
    'forms', jsonb_build_object(
      'profile', campus_private.setting('form:profile', '[]'::jsonb),
      'enroll', campus_private.setting('form:enroll', '[]'::jsonb),
      'course_request', campus_private.setting('form:course_request', '[]'::jsonb),
      'contact', campus_private.setting('form:contact', '[]'::jsonb)),
    -- מחזורים שפתוחים לבקשות
    'cohorts', case when v_active then (
      select coalesce(jsonb_agg(jsonb_build_object(
               'id', c.id, 'name', c.name, 'course_id', c.course_id, 'starts_on', c.starts_on, 'ends_on', c.ends_on,
               'attendance_on', c.attendance_on) order by c.starts_on nulls last, c.name), '[]'::jsonb)
        from campus.cohorts c where c.accepting) else '[]'::jsonb end,
    'enrollments', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'id', e.id, 'cohort_id', e.cohort_id, 'cohort', c.name, 'course_id', c.course_id,
               'status', e.status, 'requested_role', e.requested_role,
               'answers', e.answers, 'created_at', e.created_at, 'updated_at', e.updated_at,
               'decided_at', e.decided_at,
               'decision_note', case when e.status in ('rejected', 'removed') then e.decision_note end,
               'commander', (select cp.display_name from campus.profiles cp where cp.id = e.commander_id),
               'location_consent', e.location_consent_at is not null,
               'attendance_on', c.attendance_on) order by e.created_at desc), '[]'::jsonb)
        from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id
       where e.user_id = v_uid),
    'staff', case when v_active then (
      select coalesce(jsonb_agg(jsonb_build_object(
               'cohort_id', s.cohort_id, 'cohort', c.name, 'course_id', c.course_id, 'role', s.role) order by c.name), '[]'::jsonb)
        from campus.course_staff s join campus.cohorts c on c.id = s.cohort_id
       where s.user_id = v_uid) else '[]'::jsonb end,
    -- הקמפוס הדיגיטלי: מה החשבון הזה רואה ומנהל
    'campus', case when v_active then jsonb_build_object(
      'owner_of', (
        select coalesce(jsonb_agg(o.course_id order by o.course_id), '[]'::jsonb)
          from campus.course_owners o
          join campus.courses k on k.course_id = o.course_id and k.retired_at is null
         where o.email = lower(v_p.email)),
      'hidden', (
        select coalesce(jsonb_agg(k.course_id order by k.course_id), '[]'::jsonb)
          from campus.courses k where k.retired_at is null and k.status = 'hidden'),
      'closed', (
        select coalesce(jsonb_agg(k.course_id order by k.course_id), '[]'::jsonb)
          from campus.courses k where k.retired_at is null and k.status = 'active' and k.enroll_mode <> 'open'),
      'enrolled', (
        select coalesce(jsonb_agg(e.course_id order by e.course_id), '[]'::jsonb)
          from campus.course_enrollments e where e.user_id = v_uid and e.status in ('active', 'completed')),
      'inbox', case when v_admin then
          (select count(*) from campus.inquiries q where q.status = 'new')
          + (select count(*) from campus.profiles p where p.status = 'pending' and p.registered_at is not null)
        else 0 end)
      else jsonb_build_object('owner_of', '[]'::jsonb, 'hidden', '[]'::jsonb, 'closed', '[]'::jsonb,
                              'enrolled', '[]'::jsonb, 'inbox', 0) end
  );
end;
$$;

-- ===============================================================
-- 4. אחראי קורס והזמנת לומדים
-- ===============================================================

-- מינוי או הסרה של אחראי/ת קורס, לפי מייל. מנהל מערכת בלבד.
create or replace function campus.admin_set_course_owner(p_course text, p_email text, p_on boolean default true)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := campus_private.clean_email(p_email);
  v_in    record;
  v_user  uuid;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if v_email is null then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if not exists (select 1 from campus.courses k where k.course_id = p_course and k.retired_at is null) then
    raise exception 'course not found' using errcode = 'P0002';
  end if;

  if coalesce(p_on, true) then
    if (select count(*) from campus.course_owners o where o.course_id = p_course) >= 20 then
      raise exception 'too many owners' using errcode = '54000';
    end if;
    select * into v_in from campus_private.let_in(v_email);
    if v_in.state = 'blocked' then
      raise exception 'account is blocked' using errcode = '42501';
    end if;
    insert into campus.course_owners (course_id, email, added_by) values (p_course, v_email, (select auth.uid()))
    on conflict (course_id, email) do nothing;
    if found then
      perform campus_private.audit('course_owner_added', v_in.user_id, jsonb_build_object('course_id', p_course, 'email', v_email));
    end if;
    return jsonb_build_object('ok', true, 'invited', v_in.state = 'invited');
  end if;

  delete from campus.course_owners o where o.course_id = p_course and o.email = v_email;
  if found then
    select p.id into v_user from campus.profiles p where lower(p.email) = v_email;
    perform campus_private.audit('course_owner_removed', v_user, jsonb_build_object('course_id', p_course, 'email', v_email));
  end if;
  return jsonb_build_object('ok', true, 'invited', false);
end;
$$;

-- הזמנת לומדים לקורס לפי רשימת מיילים (עד 200 בקריאה). אחראי הקורס או מנהל.
-- מי שכבר יש לו חשבון נרשם לקורס מיד (וחשבון ממתין מאושר). מי שעוד לא נכנס לאתר יאושר ויירשם בכניסה הראשונה.
-- התשובה: שורה לכל מייל עם result: enrolled | invited | blocked | invalid.
create or replace function campus.course_invite(p_course text, p_emails text[])
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_raw   text;
  v_email text;
  v_in    record;
  v_res   text;
  v_seen  text[] := '{}';
  v_out   jsonb := '[]'::jsonb;
begin
  if v_uid is null or not campus_private.owns_course(p_course) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if not exists (select 1 from campus.courses k where k.course_id = p_course and k.retired_at is null) then
    raise exception 'course not found' using errcode = 'P0002';
  end if;
  if p_emails is null or cardinality(p_emails) not between 1 and 200 then
    raise exception 'between 1 and 200 emails' using errcode = '22023';
  end if;
  if (select count(*) from campus.course_invites i where i.course_id = p_course and i.accepted_at is null)
     + cardinality(p_emails) > 2000 then
    raise exception 'too many requests' using errcode = '54000';
  end if;

  foreach v_raw in array p_emails loop
    v_email := campus_private.clean_email(v_raw);
    if v_email is null then
      if btrim(coalesce(v_raw, '')) <> '' then
        v_out := v_out || jsonb_build_object('email', left(btrim(v_raw), 80), 'result', 'invalid');
      end if;
      continue;
    end if;
    if v_email = any (v_seen) then
      continue;                      -- מייל שהופיע פעמיים ברשימה מטופל פעם אחת
    end if;
    v_seen := v_seen || v_email;
    select * into v_in from campus_private.let_in(v_email);
    if v_in.state = 'blocked' then
      v_out := v_out || jsonb_build_object('email', v_email, 'result', 'blocked');
      continue;
    end if;
    insert into campus.course_invites as i (course_id, email, invited_by, accepted_at)
    values (p_course, v_email, v_uid, case when v_in.user_id is not null then now() end)
    on conflict (course_id, email) do update
       set invited_by = excluded.invited_by, accepted_at = coalesce(i.accepted_at, excluded.accepted_at);
    if v_in.user_id is not null then
      perform campus_private.course_let_in(p_course, v_in.user_id, v_uid);
      v_res := 'enrolled';
    else
      v_res := 'invited';
    end if;
    perform campus_private.audit('course_invited', v_in.user_id, jsonb_build_object('course_id', p_course, 'email', v_email));
    v_out := v_out || jsonb_build_object('email', v_email, 'result', v_res);
  end loop;
  return jsonb_build_object('course_id', p_course, 'results', v_out);
end;
$$;

-- הסרת לומד מהקורס, או ביטול הזמנה שעוד לא נוצלה. אחראי הקורס או מנהל. החשבון עצמו לא משתנה.
create or replace function campus.course_remove_learner(p_course text, p_email text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := campus_private.clean_email(p_email);
  v_user  uuid;
  v_hit   boolean := false;
begin
  if (select auth.uid()) is null or not campus_private.owns_course(p_course) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if v_email is null then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  delete from campus.course_invites i where i.course_id = p_course and i.email = v_email;
  v_hit := found;
  select p.id into v_user from campus.profiles p where lower(p.email) = v_email;
  if v_user is not null then
    update campus.course_enrollments e
       set status = 'removed', decided_by = (select auth.uid()), decided_at = now()
     where e.course_id = p_course and e.user_id = v_user and e.status <> 'removed';
    v_hit := v_hit or found;
  end if;
  if not v_hit then
    raise exception 'not enrolled' using errcode = 'P0002';
  end if;
  perform campus_private.audit('course_learner_removed', v_user, jsonb_build_object('course_id', p_course, 'email', v_email));
  return jsonb_build_object('ok', true);
end;
$$;

-- האנשים של קורס אחד: האחראים, הלומדים (עם ההתקדמות שנשמרה בשרת) וההזמנות שעוד לא נוצלו.
-- אחראי הקורס או מנהל. אחראי רואה שם, מייל והתקדמות בקורס שלו בלבד: לא טלפון ולא פרטי הרשמה.
create or replace function campus.course_people(p_course text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  c campus.courses%rowtype;
begin
  if (select auth.uid()) is null or not campus_private.owns_course(p_course) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  select * into c from campus.courses k where k.course_id = p_course and k.retired_at is null;
  if not found then
    raise exception 'course not found' using errcode = 'P0002';
  end if;
  return jsonb_build_object(
    'course', jsonb_build_object(
      'course_id', c.course_id, 'title', c.title, 'subtitle', c.subtitle, 'status', c.status,
      'enroll_mode', c.enroll_mode, 'settings', c.settings,
      'units', (select count(*) from campus.course_units u where u.course_id = c.course_id and u.retired_at is null),
      'topics', (select count(*) from campus.course_topics t where t.course_id = c.course_id and t.retired_at is null)),
    'can_admin', campus_private.is_admin(),
    'owners', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'email', o.email, 'name', coalesce(p.full_name, p.display_name), 'joined', p.id is not null,
               'added_at', o.created_at) order by o.created_at), '[]'::jsonb)
        from campus.course_owners o
        left join campus.profiles p on lower(p.email) = o.email
       where o.course_id = c.course_id),
    'learners', (
      select coalesce(jsonb_agg(x.item order by x.ord, x.at desc), '[]'::jsonb)
        from (
          select jsonb_build_object(
                   'user_id', e.user_id, 'email', p.email, 'name', coalesce(p.full_name, p.display_name),
                   'state', e.status, 'source', e.source, 'started_at', e.started_at,
                   'last_activity_at', e.last_activity_at, 'completed_at', e.completed_at,
                   'topics_started', coalesce(g.started, 0), 'topics_read', coalesce(g.read_n, 0),
                   'topics_passed', coalesce(g.passed, 0)) as item,
                 case e.status when 'requested' then 0 when 'active' then 1 when 'completed' then 2 else 3 end as ord,
                 coalesce(e.last_activity_at, e.started_at) as at
            from campus.course_enrollments e
            join campus.profiles p on p.id = e.user_id
            left join lateral (
              select count(*) filter (where tp.level >= 1) as started, count(*) filter (where tp.level >= 2) as read_n,
                     count(*) filter (where tp.level >= 3) as passed
                from campus.topic_progress tp
                join campus.course_topics ct on ct.course_id = tp.course_id and ct.topic_id = tp.topic_id and ct.retired_at is null
               where tp.user_id = e.user_id and tp.course_id = e.course_id) g on true
           where e.course_id = c.course_id
          union all
          select jsonb_build_object('user_id', null, 'email', i.email, 'name', null, 'state', 'invited',
                                    'source', 'staff', 'started_at', i.created_at),
                 4, i.created_at
            from campus.course_invites i
           where i.course_id = c.course_id and i.accepted_at is null
          limit 3000) x)
  );
end;
$$;

-- ===============================================================
-- 5. ניהול קורסים
-- ===============================================================

-- הקורסים שהמחובר מנהל: מנהל מערכת רואה את כולם, אחראי קורס את שלו. למי שלא מנהל כלום חוזרת רשימה ריקה.
create or replace function campus.manage_courses()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_admin boolean := campus_private.is_admin();
  v_email text := campus_private.my_email();
begin
  if v_email is null and not v_admin then
    raise exception 'account is not active' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'is_admin', v_admin,
    'courses', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'course_id', k.course_id, 'title', k.title, 'subtitle', k.subtitle, 'status', k.status,
               'enroll_mode', k.enroll_mode, 'settings', k.settings, 'position', k.position, 'created_at', k.created_at,
               'units', (select count(*) from campus.course_units u where u.course_id = k.course_id and u.retired_at is null),
               'topics', (select count(*) from campus.course_topics t where t.course_id = k.course_id and t.retired_at is null),
               'owners', (select coalesce(jsonb_agg(jsonb_build_object(
                                   'email', o.email, 'name', coalesce(p.full_name, p.display_name), 'joined', p.id is not null)
                                   order by o.created_at), '[]'::jsonb)
                            from campus.course_owners o left join campus.profiles p on lower(p.email) = o.email
                           where o.course_id = k.course_id),
               'learners', (select count(*) from campus.course_enrollments e
                             where e.course_id = k.course_id and e.status in ('active', 'completed')),
               'waiting', (select count(*) from campus.course_enrollments e
                            where e.course_id = k.course_id and e.status = 'requested'),
               'invited', (select count(*) from campus.course_invites i
                            where i.course_id = k.course_id and i.accepted_at is null))
               order by k.position, k.course_id), '[]'::jsonb)
        from campus.courses k
       where k.retired_at is null
         and (v_admin or exists (select 1 from campus.course_owners o where o.course_id = k.course_id and o.email = v_email)))
  );
end;
$$;

-- יצירת קורס בהקמה, או עדכון קורס קיים. מנהל מערכת בלבד.
-- p: title, subtitle, status (active | hidden), enroll_mode (open | request | staff), settings (אובייקט שמתמזג).
-- קורס חדש נוצר מוסתר, עם settings.stage = "planned". התוכן שלו נבנה אחר כך בקובצי הקורס, עם אותו מזהה,
-- ואז הקטלוג (campus_private.catalog_apply) ממלא את אותה שורה. לכן לקורס שכבר יש לו תוכן אי אפשר לשנות כאן שם.
create or replace function campus.admin_save_course(p_course text, p jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  c       campus.courses%rowtype;
  v_title text;
  v_sub   text;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if coalesce(p_course, '') !~ '^[a-z0-9][a-z0-9_-]{0,39}$' then
    raise exception 'invalid course id' using errcode = '22023';
  end if;
  if p is null or jsonb_typeof(p) <> 'object'
     or exists (select 1 from jsonb_object_keys(p) k where k not in ('title', 'subtitle', 'status', 'enroll_mode', 'settings')) then
    raise exception 'allowed keys: title, subtitle, status, enroll_mode, settings' using errcode = '22023';
  end if;
  if p ? 'status' and coalesce(p ->> 'status', '') not in ('active', 'hidden') then
    raise exception 'status is active or hidden' using errcode = '22023';
  end if;
  if p ? 'enroll_mode' and coalesce(p ->> 'enroll_mode', '') not in ('open', 'request', 'staff') then
    raise exception 'enroll_mode is open, request or staff' using errcode = '22023';
  end if;
  if p ? 'settings' and (jsonb_typeof(p -> 'settings') <> 'object' or pg_column_size(p -> 'settings') > 8192) then
    raise exception 'settings is an object' using errcode = '22023';
  end if;
  v_title := btrim(regexp_replace(coalesce(p ->> 'title', ''), '\s+', ' ', 'g'));
  v_sub := nullif(btrim(regexp_replace(coalesce(p ->> 'subtitle', ''), '\s+', ' ', 'g')), '');
  if (p ? 'title' and char_length(v_title) not between 1 and 200) or char_length(coalesce(v_sub, '')) > 200 then
    raise exception 'invalid title' using errcode = '22023';
  end if;

  select * into c from campus.courses k where k.course_id = p_course for update;
  if not found then
    if not p ? 'title' then
      raise exception 'invalid title' using errcode = '22023';
    end if;
    insert into campus.courses (course_id, title, subtitle, position, status, enroll_mode, settings)
    values (p_course, v_title, v_sub, (select coalesce(max(k.position), 0) + 1 from campus.courses k),
            coalesce(p ->> 'status', 'hidden'), coalesce(p ->> 'enroll_mode', 'open'),
            jsonb_strip_nulls('{"stage":"planned"}'::jsonb || coalesce(p -> 'settings', '{}'::jsonb)))
    returning * into c;
    perform campus_private.audit('course_created', null, jsonb_build_object('course_id', p_course, 'title', v_title));
  else
    if c.retired_at is not null then
      raise exception 'course not found' using errcode = 'P0002';
    end if;
    if ((p ? 'title' and v_title is distinct from c.title) or (p ? 'subtitle' and v_sub is distinct from c.subtitle))
       and exists (select 1 from campus.course_units u where u.course_id = p_course and u.retired_at is null) then
      raise exception 'the name of a built course comes from its content' using errcode = '22023';
    end if;
    update campus.courses k
       set title = case when p ? 'title' then v_title else k.title end,
           subtitle = case when p ? 'subtitle' then v_sub else k.subtitle end,
           status = coalesce(p ->> 'status', k.status),
           enroll_mode = coalesce(p ->> 'enroll_mode', k.enroll_mode),
           settings = case when p ? 'settings' then jsonb_strip_nulls(k.settings || (p -> 'settings')) else k.settings end
     where k.course_id = p_course
    returning * into c;
    perform campus_private.audit('course_changed', null, jsonb_build_object('course_id', p_course, 'patch', p));
  end if;
  return jsonb_build_object('course_id', c.course_id, 'title', c.title, 'subtitle', c.subtitle, 'status', c.status,
                            'enroll_mode', c.enroll_mode, 'settings', c.settings, 'position', c.position);
end;
$$;

-- מחיקת קורס בהקמה שעוד אין בו כלום: לא תוכן, לא לומדים ולא מחזורים. קורס שכבר בשימוש רק מסתירים.
create or replace function campus.admin_delete_course(p_course text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if not exists (select 1 from campus.courses k where k.course_id = p_course) then
    raise exception 'course not found' using errcode = 'P0002';
  end if;
  if exists (select 1 from campus.course_units u where u.course_id = p_course)
     or exists (select 1 from campus.course_enrollments e where e.course_id = p_course)
     or exists (select 1 from campus.cohorts h where h.course_id = p_course) then
    raise exception 'the course is in use' using errcode = '22023';
  end if;
  begin
    delete from campus.courses k where k.course_id = p_course;
  exception when foreign_key_violation then
    raise exception 'the course is in use' using errcode = '22023';
  end;
  perform campus_private.audit('course_deleted', null, jsonb_build_object('course_id', p_course));
  return jsonb_build_object('ok', true);
end;
$$;

-- ===============================================================
-- 6. אנשים והרשאות: תמונה אחת למנהל המערכת
-- ===============================================================

-- כל החשבונות עם התפקיד שלהם בקמפוס, ומי שהוזמן ועוד לא נכנס. מנהל מערכת בלבד.
create or replace function campus.manage_people()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'people', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'id', p.id, 'name', coalesce(p.full_name, p.display_name), 'email', p.email,
               'status', p.status, 'role', p.role, 'registered', p.registered_at is not null,
               'created_at', p.created_at, 'me', p.id = (select auth.uid()),
               'owner_of', (select coalesce(jsonb_agg(o.course_id order by o.course_id), '[]'::jsonb)
                              from campus.course_owners o where o.email = lower(p.email)),
               'courses', (select coalesce(jsonb_agg(jsonb_build_object('course_id', e.course_id, 'status', e.status)
                                    order by e.course_id), '[]'::jsonb)
                             from campus.course_enrollments e
                            where e.user_id = p.id and e.status in ('requested', 'active', 'paused', 'completed')),
               'systems', (select coalesce(jsonb_agg(y.x order by y.x ->> 'cohort'), '[]'::jsonb)
                             from (select jsonb_build_object('cohort', h.name, 'course_id', h.course_id, 'role', s.role) as x
                                     from campus.course_staff s join campus.cohorts h on h.id = s.cohort_id
                                    where s.user_id = p.id
                                   union all
                                   select jsonb_build_object('cohort', h.name, 'course_id', h.course_id, 'role', 'trainee')
                                     from campus.enrollments e join campus.cohorts h on h.id = e.cohort_id
                                    where e.user_id = p.id and e.status = 'approved') y))
               order by (p.status = 'pending' and p.registered_at is not null) desc, p.created_at desc), '[]'::jsonb)
        from campus.profiles p),
    'invited', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'email', w.email, 'created_at', w.at,
               'role', (select i.role from campus.invites i where i.email = w.email),
               'system', coalesce((select i.cohort_id is not null from campus.invites i where i.email = w.email), false),
               'owner_of', (select coalesce(jsonb_agg(o.course_id order by o.course_id), '[]'::jsonb)
                              from campus.course_owners o where o.email = w.email),
               'courses', (select coalesce(jsonb_agg(ci.course_id order by ci.course_id), '[]'::jsonb)
                             from campus.course_invites ci where ci.email = w.email and ci.accepted_at is null))
               order by w.at desc), '[]'::jsonb)
        from (
          select u.email, min(u.at) as at
            from (select i.email, i.created_at as at from campus.invites i where i.accepted_at is null
                  union all
                  select o.email, o.created_at from campus.course_owners o
                  union all
                  select ci.email, ci.created_at from campus.course_invites ci where ci.accepted_at is null) u
           where not exists (select 1 from campus.profiles p where lower(p.email) = u.email)
           group by u.email) w)
  );
end;
$$;

-- אישור מראש של רשימת מיילים (עד 200): מי שכבר נרשם וממתין מאושר, ומי שעוד לא נכנס יאושר בכניסה הראשונה.
-- מנהל מערכת בלבד. מינוי מנהל נוסף נשאר פעולה נפרדת ומכוונת (admin_add_admin).
create or replace function campus.admin_invite(p_emails text[])
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_raw   text;
  v_email text;
  v_in    record;
  v_seen  text[] := '{}';
  v_out   jsonb := '[]'::jsonb;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_emails is null or cardinality(p_emails) not between 1 and 200 then
    raise exception 'between 1 and 200 emails' using errcode = '22023';
  end if;
  foreach v_raw in array p_emails loop
    v_email := campus_private.clean_email(v_raw);
    if v_email is null then
      if btrim(coalesce(v_raw, '')) <> '' then
        v_out := v_out || jsonb_build_object('email', left(btrim(v_raw), 80), 'result', 'invalid');
      end if;
      continue;
    end if;
    if v_email = any (v_seen) then
      continue;
    end if;
    v_seen := v_seen || v_email;
    select * into v_in from campus_private.let_in(v_email);
    if v_in.state = 'invited' then
      insert into campus.invites (email, role) values (v_email, 'student') on conflict (email) do nothing;
    end if;
    v_out := v_out || jsonb_build_object('email', v_email, 'result', v_in.state);
  end loop;
  return jsonb_build_object('results', v_out);
end;
$$;

-- ביטול כל מה שמחכה למייל שעוד לא נכנס לאתר: אישור מראש, הזמנות לקורסים ומינוי כאחראי. מנהל מערכת בלבד.
create or replace function campus.admin_cancel_invite(p_email text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := campus_private.clean_email(p_email);
  n       integer := 0;
  k       integer;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if v_email is null then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if exists (select 1 from campus.profiles p where lower(p.email) = v_email) then
    raise exception 'this person has already joined' using errcode = '22023';
  end if;
  delete from campus.invites i where i.email = v_email and i.accepted_at is null;   -- נרשם ביומן על ידי הטריגר של ההזמנות
  get diagnostics k = row_count; n := n + k;
  delete from campus.course_invites ci where ci.email = v_email and ci.accepted_at is null;
  get diagnostics k = row_count; n := n + k;
  delete from campus.course_owners o where o.email = v_email;
  get diagnostics k = row_count; n := n + k;
  if n = 0 then
    raise exception 'invite not found' using errcode = 'P0002';
  end if;
  perform campus_private.audit('invite_cancelled', null, jsonb_build_object('email', v_email, 'rows', n));
  return jsonb_build_object('ok', true, 'removed', n);
end;
$$;

-- ===============================================================
-- 7. פניות: יצירת קשר ובקשה לקורס חדש
-- ===============================================================

-- שליחת פנייה. contact: כל חשבון מחובר שאינו חסום (גם מי שעוד מחכה לאישור). course: חשבון מאושר בלבד,
-- ורק אחרי אישור שהקורס המבוקש בלתי מסווג (p_confirm). התשובות מנוקות לפי הטופס שבהגדרות.
-- תקרה: 5 פניות ביממה לחשבון, ולא יותר מ-10 פניות פתוחות.
create or replace function campus.send_inquiry(p_kind text, p_answers jsonb, p_confirm boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid     uuid := (select auth.uid());
  v_p       campus.profiles%rowtype;
  v_details jsonb;
  v_id      bigint;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  select * into v_p from campus.profiles p where p.id = v_uid;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  if v_p.status = 'blocked' then
    raise exception 'account is blocked' using errcode = '42501';
  end if;
  if p_kind is null or p_kind not in ('course', 'contact') then
    raise exception 'invalid kind' using errcode = '22023';
  end if;
  if p_kind = 'course' then
    if v_p.status <> 'active' then
      raise exception 'account is not active' using errcode = '42501';
    end if;
    if p_confirm is not true then
      raise exception 'confirm that the course is unclassified' using errcode = '22023';
    end if;
  end if;
  if (select count(*) from campus.inquiries q where q.user_id = v_uid and q.created_at > now() - interval '24 hours') >= 5
     or (select count(*) from campus.inquiries q where q.user_id = v_uid and q.status <> 'done') >= 10 then
    raise exception 'too many requests' using errcode = '54000';
  end if;
  v_details := campus_private.clean_answers(
    campus_private.setting(case p_kind when 'course' then 'form:course_request' else 'form:contact' end, '[]'::jsonb),
    p_answers);
  if v_details = '{}'::jsonb then
    raise exception 'empty inquiry' using errcode = '22023';
  end if;
  insert into campus.inquiries (kind, user_id, details) values (p_kind, v_uid, v_details) returning id into v_id;
  perform campus_private.audit('inquiry_sent', v_uid, jsonb_build_object('id', v_id, 'kind', p_kind));
  return jsonb_build_object('id', v_id, 'status', 'new');
end;
$$;

-- הפניות של המחובר, עם המצב והתשובה שקיבל
create or replace function campus.my_inquiries()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(x.item order by x.at desc, x.id desc), '[]'::jsonb)
      from (select jsonb_build_object('id', q.id, 'kind', q.kind, 'status', q.status, 'details', q.details,
                                      'reply', q.reply, 'created_at', q.created_at, 'updated_at', q.updated_at) as item,
                   q.created_at as at, q.id
              from campus.inquiries q where q.user_id = v_uid
             order by q.created_at desc, q.id desc limit 30) x);
end;
$$;

-- כל הפניות, למנהל מערכת. p_status: new | in_work | done, או null לכולן (300 האחרונות).
create or replace function campus.admin_inquiries(p_status text default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_status is not null and p_status not in ('new', 'in_work', 'done') then
    raise exception 'status is new, in_work or done' using errcode = '22023';
  end if;
  return jsonb_build_object(
    'counts', (select jsonb_build_object(
                 'new', count(*) filter (where q.status = 'new'),
                 'in_work', count(*) filter (where q.status = 'in_work'),
                 'done', count(*) filter (where q.status = 'done')) from campus.inquiries q),
    'inquiries', (
      select coalesce(jsonb_agg(x.item order by x.ord, x.at desc, x.id desc), '[]'::jsonb)
        from (select jsonb_build_object(
                       'id', q.id, 'kind', q.kind, 'status', q.status, 'details', q.details, 'reply', q.reply,
                       'note', q.note, 'course_id', q.course_id, 'created_at', q.created_at, 'updated_at', q.updated_at,
                       'handled_at', q.handled_at,
                       'from', case when p.id is not null then jsonb_build_object(
                                 'id', p.id, 'name', coalesce(p.full_name, p.display_name), 'email', p.email,
                                 'phone', p.phone, 'org', p.org, 'status', p.status) end) as item,
                     case q.status when 'new' then 0 when 'in_work' then 1 else 2 end as ord,
                     q.created_at as at, q.id
                from campus.inquiries q
                left join campus.profiles p on p.id = q.user_id
               where p_status is null or q.status = p_status
               order by q.created_at desc, q.id desc limit 300) x)
  );
end;
$$;

-- טיפול בפנייה: מצב, תשובה לפונה, הערה פנימית, והקורס שנפתח בעקבותיה. רק המפתחות שנשלחו משתנים.
create or replace function campus.admin_set_inquiry(p_id bigint, p_patch jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  q campus.inquiries%rowtype;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_patch is null or jsonb_typeof(p_patch) <> 'object' or p_patch = '{}'::jsonb
     or exists (select 1 from jsonb_object_keys(p_patch) k where k not in ('status', 'reply', 'note', 'course_id')) then
    raise exception 'allowed keys: status, reply, note, course_id' using errcode = '22023';
  end if;
  if p_patch ? 'status' and coalesce(p_patch ->> 'status', '') not in ('new', 'in_work', 'done') then
    raise exception 'status is new, in_work or done' using errcode = '22023';
  end if;
  if char_length(coalesce(p_patch ->> 'reply', '')) > 2000 or char_length(coalesce(p_patch ->> 'note', '')) > 2000 then
    raise exception 'text is too long' using errcode = '22023';
  end if;
  if p_patch ->> 'course_id' is not null
     and not exists (select 1 from campus.courses k where k.course_id = p_patch ->> 'course_id') then
    raise exception 'course not found' using errcode = 'P0002';
  end if;
  update campus.inquiries x
     set status = coalesce(p_patch ->> 'status', x.status),
         reply = case when p_patch ? 'reply' then nullif(btrim(p_patch ->> 'reply'), '') else x.reply end,
         note = case when p_patch ? 'note' then nullif(btrim(p_patch ->> 'note'), '') else x.note end,
         course_id = case when p_patch ? 'course_id' then p_patch ->> 'course_id' else x.course_id end,
         handled_by = (select auth.uid()), handled_at = now()
   where x.id = p_id
  returning * into q;
  if not found then
    raise exception 'inquiry not found' using errcode = 'P0002';
  end if;
  perform campus_private.audit('inquiry_changed', q.user_id, jsonb_build_object('id', q.id, 'status', q.status));
  return jsonb_build_object('id', q.id, 'status', q.status, 'reply', q.reply, 'note', q.note, 'course_id', q.course_id);
end;
$$;

-- ההגדרות: גם הטפסים של הפניות נערכים על ידי מנהל. זהה למיגרציה 20261209170000, בתוספת שני המפתחות.
create or replace function campus.admin_set_setting(p_key text, p_value jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_key = 'registration_mode' then
    if p_value is null or jsonb_typeof(p_value) <> 'string' or (p_value #>> '{}') not in ('open', 'approval', 'invite') then
      raise exception 'registration_mode is open, approval or invite' using errcode = '22023';
    end if;
  elsif p_key in ('form:profile', 'form:enroll', 'form:course_request', 'form:contact') then
    perform campus_private.check_form(p_value);
  else
    raise exception 'unknown setting' using errcode = '22023';
  end if;
  insert into campus.settings (key, value, updated_by) values (p_key, p_value, (select auth.uid()))
  on conflict (key) do update set value = excluded.value, updated_at = now(), updated_by = excluded.updated_by;
  perform campus_private.audit('setting_changed', null, jsonb_build_object('key', p_key));
  return jsonb_build_object('ok', true);
end;
$$;

-- ===============================================================
-- 8. הרשאות הפעלה: פונקציות העזר לשרת בלבד. הפונקציות ב-campus למשתמש מחובר, וכל אחת בודקת מי הקורא.
-- ===============================================================
do $$
declare
  f record;
begin
  for f in
    select p.oid::regprocedure as sig, n.nspname
      from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace
     where (n.nspname = 'campus_private'
            and p.proname in ('clean_email', 'my_email', 'owns_course', 'let_in', 'course_let_in',
                              'apply_course_invites', 'on_profile_for_courses'))
        or (n.nspname = 'campus'
            and p.proname in ('me', 'admin_set_setting', 'admin_set_course_owner', 'course_invite', 'course_remove_learner',
                              'course_people', 'manage_courses', 'admin_save_course', 'admin_delete_course',
                              'manage_people', 'admin_invite', 'admin_cancel_invite',
                              'send_inquiry', 'my_inquiries', 'admin_inquiries', 'admin_set_inquiry'))
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.sig);
    if f.nspname = 'campus' then
      execute format('grant execute on function %s to authenticated, service_role', f.sig);
    end if;
  end loop;
end $$;
