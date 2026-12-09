-- קמפוס חלל: הרשמה לקמפוס, בקשות הצטרפות לקורס הפרונטלי, מערכת המפקדים ונוכחות
--
--   1. הרשמה: אחרי כניסה עם Google משלימים פרטים (שם מלא, טלפון, שיוך ארגוני) דרך campus.register().
--      מי רשאי להירשם נקבע בהגדרה registration_mode: open (כל אחד), approval (באישור מנהל), invite (מוזמנים בלבד).
--   2. קורס פרונטלי: מחזור (cohorts) מקבל בקשות הצטרפות (enrollments). מפקדי הקורס מאשרים או דוחים.
--   3. סגל (course_staff): lead רואה את כל חניכי המחזור, commander רואה רק את החניכים שהוצמדו אליו.
--      מנהל (profiles.role = 'admin') רואה ומנהל הכול. התפקיד הגלובלי 'instructor' כבר לא נותן גישה לנתוני אחרים.
--   4. הערות על חניך (פטורים, אישורים, אירועים) ונוכחות יומית.
--   5. נוכחות לפי מיקום: הדפדפן שולח מיקום פעם אחת ברגע הסימון, השרת משווה לאזור הבסיס ושומר רק "בפנים" או "בחוץ".
--      הקואורדינטות של החייל לא נשמרות בשום מקום. אזור הבסיס עצמו נשמר בסכמה הפרטית ואף פונקציה לא מחזירה אותו.
--   6. כל הגישה לטבלאות החדשות היא דרך פונקציות (RPC) שבודקות הרשאה, מנקות קלט ורושמות ביומן הביקורת.
-- אין כאן אף פקודת DROP על טבלה או עמודה: שום מידע קיים לא נמחק.

-- ---------------------------------------------------------------
-- הגדרות מערכת (מצב הרשמה, שדות הטפסים)
-- ---------------------------------------------------------------
create table campus.settings (
  key        text primary key check (char_length(key) between 1 and 60),
  value      jsonb not null check (pg_column_size(value) <= 32768),
  updated_at timestamptz not null default now(),
  updated_by uuid
);
comment on table campus.settings is 'הגדרות מערכת: מצב ההרשמה ושדות טופס ההרשמה וטופס הבקשה. נקרא ונכתב רק דרך פונקציות.';
alter table campus.settings enable row level security;
revoke all on campus.settings from anon, authenticated;

insert into campus.settings (key, value) values
  ('registration_mode', '"open"'::jsonb),
  ('form:profile', $json$[
    {"key":"org","label":"גוף","type":"select","required":true,
     "options":["חיל האוויר","מנהלת החלל","חיל אחר בצה״ל","משרד הביטחון","תעשייה","אקדמיה","אחר"]},
    {"key":"role","label":"תפקיד, בכמה מילים","type":"text","required":false,"max":80,
     "help":"תיאור כללי בלבד. בלי מספרי יחידות ובלי מידע מסווג."}
  ]$json$::jsonb),
  ('form:enroll', $json$[
    {"key":"team","label":"צוות","type":"text","required":true,"max":60,
     "help":"שם הצוות בלבד, בלי מספר יחידה."},
    {"key":"rank","label":"דרגה","type":"select","required":true,
     "options":["טוראי","רב״ט","סמל","סמ״ר","רס״ל","רס״ר","רס״מ","רס״ב","רנ״ג","סג״מ","סגן","סרן","רס״ן","סא״ל","אל״מ","אזרח/ית עובד/ת צה״ל","אחר"]},
    {"key":"age","label":"גיל","type":"number","required":true,"min":17,"max":70},
    {"key":"note","label":"משהו שחשוב שמפקדי הקורס ידעו","type":"textarea","required":false,"max":400,
     "help":"בלי מידע רפואי מפורט ובלי מידע מסווג."}
  ]$json$::jsonb)
on conflict (key) do nothing;

create or replace function campus_private.setting(p_key text, p_default jsonb default null)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select coalesce((select s.value from campus.settings s where s.key = p_key), p_default);
$$;

-- ---------------------------------------------------------------
-- פרופיל: פרטי ההרשמה
-- ---------------------------------------------------------------
alter table campus.profiles
  add column full_name     text check (full_name is null or char_length(full_name) between 2 and 80),
  add column phone         text check (phone is null or phone ~ '^\+?[0-9]{9,15}$'),
  add column org           jsonb not null default '{}'::jsonb check (pg_column_size(org) <= 4096),
  add column registered_at timestamptz,
  add column terms_at      timestamptz;

comment on column campus.profiles.phone is 'טלפון, ספרות בלבד. מידע אישי: נראה רק לבעל החשבון, למפקד שלו ולמנהלים.';
comment on column campus.profiles.org is 'שיוך ארגוני, לפי שדות הטופס form:profile. ניסוח גלוי בלבד.';
comment on column campus.profiles.registered_at is 'מתי הושלמה ההרשמה (שם, טלפון, שיוך). ריק = נכנס עם Google ועוד לא השלים פרטים.';

-- ---------------------------------------------------------------
-- מחזור = הרצה של קורס פרונטלי. הגדרות הנוכחות יושבות עליו.
-- ---------------------------------------------------------------
alter table campus.cohorts
  add column course_id        text not null default 'apollo' check (course_id ~ '^[a-z0-9][a-z0-9_-]{0,39}$'),
  add column ends_on          date,
  add column accepting        boolean not null default true,
  add column attendance_on    boolean not null default false,
  add column attendance_since date,
  add column checkin_days     smallint[] not null default '{0,1,2,3,4}',   -- 0 = ראשון
  add column checkin_from     time not null default '06:30',
  add column checkin_until    time not null default '08:30',
  add column late_until       time,
  add constraint cohorts_dates_ok check (ends_on is null or starts_on is null or ends_on >= starts_on),
  add constraint cohorts_window_ok check (checkin_until > checkin_from and (late_until is null or late_until >= checkin_until)),
  add constraint cohorts_days_ok check (checkin_days <@ '{0,1,2,3,4,5,6}'::smallint[]);

comment on column campus.cohorts.accepting is 'האם המחזור פתוח לבקשות הצטרפות.';
comment on column campus.cohorts.attendance_on is 'האם חניכים מסמנים נוכחות במחזור הזה.';

insert into campus.cohorts (name, course_id)
select 'אפולו · הקורס הפרונטלי', 'apollo'
where not exists (select 1 from campus.cohorts c where c.course_id = 'apollo');

-- ---------------------------------------------------------------
-- בקשות הצטרפות וחניכים מאושרים
-- ---------------------------------------------------------------
create table campus.enrollments (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid not null references auth.users (id) on delete cascade,
  cohort_id           uuid not null references campus.cohorts (id) on delete cascade,
  status              text not null default 'requested'
                      check (status in ('requested', 'approved', 'rejected', 'withdrawn', 'removed')),
  answers             jsonb not null default '{}'::jsonb check (pg_column_size(answers) <= 8192),
  commander_id        uuid references auth.users (id) on delete set null,   -- המפקד האישי
  location_consent_at timestamptz,                                           -- הסכמה לבדיקת מיקום בזמן סימון נוכחות
  decided_by          uuid,
  decided_at          timestamptz,
  decision_note       text check (decision_note is null or char_length(decision_note) <= 300),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  unique (user_id, cohort_id)
);
create index enrollments_cohort_idx on campus.enrollments (cohort_id, status);
create index enrollments_commander_idx on campus.enrollments (commander_id);
comment on table campus.enrollments is 'בקשת הצטרפות של משתמש למחזור של קורס פרונטלי, ומצבה. answers: התשובות לטופס form:enroll (צוות, דרגה, גיל).';

-- ---------------------------------------------------------------
-- סגל המחזור
-- ---------------------------------------------------------------
create table campus.course_staff (
  cohort_id  uuid not null references campus.cohorts (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  role       text not null check (role in ('lead', 'commander')),
  added_by   uuid,
  created_at timestamptz not null default now(),
  primary key (cohort_id, user_id)
);
create index course_staff_user_idx on campus.course_staff (user_id);
comment on table campus.course_staff is 'סגל של מחזור. lead: רואה את כל חניכי המחזור ומאשר בקשות. commander: מפקד אישי, רואה רק את החניכים שהוצמדו אליו.';

-- הזמנה יכולה לשאת גם תפקיד סגל: מי שהוזמן כמפקד נכנס ישר לסגל המחזור
alter table campus.invites
  add column staff_role text check (staff_role is null or staff_role in ('lead', 'commander'));

-- ---------------------------------------------------------------
-- הערות על חניך: מידע כללי, פטורים, אישורים (יציאה מוקדמת, לינה בבית, חדר כושר) ואירועים
-- ---------------------------------------------------------------
create table campus.trainee_notes (
  id            uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references campus.enrollments (id) on delete cascade,
  kind          text not null check (kind in ('note', 'exemption', 'permit', 'event')),
  title         text not null check (char_length(title) between 1 and 120),
  body          text check (body is null or char_length(body) <= 1000),
  valid_from    date,
  valid_until   date,
  created_by    uuid,
  created_at    timestamptz not null default now(),
  updated_by    uuid,
  updated_at    timestamptz not null default now(),
  archived_at   timestamptz,
  check (valid_until is null or valid_from is null or valid_until >= valid_from)
);
create index trainee_notes_enrollment_idx on campus.trainee_notes (enrollment_id, created_at desc);
comment on table campus.trainee_notes is 'הערות של הסגל על חניך. נראות רק למנהלים, לסגל הבכיר של המחזור ולמפקד האישי של החניך. החניך עצמו לא רואה אותן.';

-- ---------------------------------------------------------------
-- נוכחות יומית
-- ---------------------------------------------------------------
create table campus.attendance (
  enrollment_id uuid not null references campus.enrollments (id) on delete cascade,
  day           date not null,
  status        text not null check (status in ('present', 'late', 'absent', 'excused')),
  source        text not null check (source in ('self', 'staff')),
  checked_at    timestamptz not null default now(),
  marked_by     uuid,                 -- איש הסגל שסימן (ריק בסימון עצמי)
  note          text check (note is null or char_length(note) <= 200),
  updated_at    timestamptz not null default now(),
  primary key (enrollment_id, day)
);
create index attendance_day_idx on campus.attendance (day);
comment on table campus.attendance is 'נוכחות יומית של חניך. source = self: החניך סימן והמיקום שלו באותו רגע היה באזור הבסיס. staff: מפקד סימן ידנית.';

-- ניסיונות סימון: נשמרת רק התוצאה (בפנים / בחוץ / דיוק נמוך), בלי קואורדינטות
create table campus.checkin_attempts (
  id            bigint generated always as identity primary key,
  enrollment_id uuid not null references campus.enrollments (id) on delete cascade,
  day           date not null,
  at            timestamptz not null default now(),
  result        text not null check (result in ('inside', 'outside', 'low_accuracy'))
);
create index checkin_attempts_idx on campus.checkin_attempts (enrollment_id, day);
comment on table campus.checkin_attempts is 'תוצאות של ניסיונות סימון נוכחות. אין כאן מיקום, רק האם הסימון היה באזור הבסיס. נמחק אחרי 60 יום.';

-- אזור הבסיס לכל מחזור. בסכמה הפרטית: לא נחשף ל-API, ואף פונקציה לא מחזירה את הקואורדינטות.
create table campus_private.geofences (
  cohort_id uuid primary key references campus.cohorts (id) on delete cascade,
  lat       double precision not null check (lat between -90 and 90),
  lng       double precision not null check (lng between -180 and 180),
  radius_m  integer not null check (radius_m between 50 and 5000),
  set_by    uuid,
  set_at    timestamptz not null default now()
);
revoke all on campus_private.geofences from public, anon, authenticated;

-- הטבלאות החדשות נעולות בפני ה-API: ניגשים אליהן רק דרך הפונקציות שבהמשך
alter table campus.enrollments      enable row level security;
alter table campus.course_staff     enable row level security;
alter table campus.trainee_notes    enable row level security;
alter table campus.attendance       enable row level security;
alter table campus.checkin_attempts enable row level security;
alter table campus_private.geofences enable row level security;
revoke all on campus.enrollments, campus.course_staff, campus.trainee_notes, campus.attendance, campus.checkin_attempts
  from anon, authenticated;

-- ---------------------------------------------------------------
-- פונקציות הרשאה
-- ---------------------------------------------------------------
-- סגל = מנהל פעיל, או מי שרשום בסגל של מחזור כלשהו. (התפקיד הגלובלי instructor כבר לא נספר.)
create or replace function campus_private.is_staff()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from campus.profiles p
    where p.id = (select auth.uid()) and p.status = 'active'
      and (p.role = 'admin' or exists (select 1 from campus.course_staff s where s.user_id = p.id))
  );
$$;

-- התפקיד של המחובר במחזור: admin / lead / commander, או null
create or replace function campus_private.staff_role(p_cohort uuid)
returns text
language sql stable security definer set search_path = ''
as $$
  select case
    when campus_private.is_admin() then 'admin'
    else (select s.role
            from campus.course_staff s
            join campus.profiles p on p.id = s.user_id and p.status = 'active'
           where s.cohort_id = p_cohort and s.user_id = (select auth.uid()))
  end;
$$;

-- האם המחובר רשאי לראות את נתוני הלמידה והפרופיל של משתמש אחר:
-- מנהל, סגל בכיר במחזור שבו המשתמש חניך מאושר, או המפקד האישי שלו.
create or replace function campus_private.can_view_user(p_user uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select campus_private.is_admin() or exists (
    select 1
      from campus.enrollments e
      join campus.course_staff s on s.cohort_id = e.cohort_id and s.user_id = (select auth.uid())
      join campus.profiles me on me.id = s.user_id and me.status = 'active'
     where e.user_id = p_user and e.status = 'approved'
       and (s.role = 'lead' or (s.role = 'commander' and e.commander_id = s.user_id))
  );
$$;

-- האם המחובר רשאי לטפל בחניך הזה (הערות, נוכחות, פרטים). סגל בכיר רואה גם בקשות שעוד לא אושרו.
create or replace function campus_private.can_view_enrollment(p_enrollment uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from campus.enrollments e
     where e.id = p_enrollment
       and case campus_private.staff_role(e.cohort_id)
             when 'admin' then true
             when 'lead' then true
             when 'commander' then e.status = 'approved' and e.commander_id = (select auth.uid())
             else false
           end
  );
$$;

revoke execute on function campus_private.setting(text, jsonb) from public, anon, authenticated;
revoke execute on function campus_private.staff_role(uuid), campus_private.can_view_user(uuid),
  campus_private.can_view_enrollment(uuid) from public, anon;
grant execute on function campus_private.staff_role(uuid), campus_private.can_view_user(uuid),
  campus_private.can_view_enrollment(uuid) to authenticated, service_role;

-- ---------------------------------------------------------------
-- הרשאות (RLS): "מדריך רואה הכול" מוחלף ב"מפקד רואה את החניכים שלו"
-- ---------------------------------------------------------------
alter policy "profiles: read own or staff" on campus.profiles
  using (id = (select auth.uid()) or campus_private.can_view_user(id));
alter policy "topic_progress: read own or staff" on campus.topic_progress
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
alter policy "review_log: read own or staff" on campus.review_log
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
alter policy "streaks: read own or staff" on campus.streaks
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
alter policy "user_state: read own or staff" on campus.user_state
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
alter policy "streak_pauses: read own or staff" on campus.streak_pauses
  using ((user_id = (select auth.uid()) and (select campus_private.is_active())) or campus_private.can_view_user(user_id));
-- רשימת המוזמנים כוללת כתובות מייל: מנהלים בלבד
alter policy "invites: staff read" on campus.invites
  using ((select campus_private.is_admin()));

-- ---------------------------------------------------------------
-- שמירה על הפרופיל: משתמש רגיל משנה ישירות רק שם תצוגה ותמונה.
-- שם מלא, טלפון ושיוך נכתבים רק דרך campus.register(), שמנקה ובודקת אותם.
-- ---------------------------------------------------------------
create or replace function campus.prevent_role_change()
returns trigger
language plpgsql security invoker set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') and not campus_private.is_admin() then
    if new.role is distinct from old.role
       or new.status is distinct from old.status
       or new.cohort_id is distinct from old.cohort_id
       or new.email is distinct from old.email
       or new.id is distinct from old.id then
      raise exception 'only an admin can change role, status, cohort or email'
        using errcode = '42501';
    end if;
    if new.full_name is distinct from old.full_name
       or new.phone is distinct from old.phone
       or new.org is distinct from old.org
       or new.registered_at is distinct from old.registered_at
       or new.terms_at is distinct from old.terms_at then
      raise exception 'registration details are changed through campus.register()'
        using errcode = '42501';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

-- ---------------------------------------------------------------
-- מכסה על מצב הלמידה המסונכרן: עם הרשמה פתוחה, משתמש אחד לא יכול למלא את בסיס הנתונים
-- ---------------------------------------------------------------
create or replace function campus_private.user_state_quota()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_keys  integer;
  v_bytes bigint;
begin
  if current_setting('role', true) in ('authenticated', 'anon') then
    if new.key not like 'campus:%' then
      raise exception 'state keys must start with campus:' using errcode = '22023';
    end if;
    select count(*), coalesce(sum(pg_column_size(s.value)), 0) into v_keys, v_bytes
      from campus.user_state s where s.user_id = new.user_id and s.key <> new.key;
    if v_keys >= 600 or v_bytes + pg_column_size(new.value) > 4194304 then
      raise exception 'state quota reached' using errcode = '54000';
    end if;
  end if;
  return new;
end;
$$;

create trigger campus_user_state_quota
  before insert or update on campus.user_state
  for each row execute function campus_private.user_state_quota();

revoke execute on function campus_private.user_state_quota() from public, anon, authenticated;

-- ---------------------------------------------------------------
-- עזרי קלט
-- ---------------------------------------------------------------
create or replace function campus_private.clean_phone(p_phone text)
returns text
language plpgsql immutable set search_path = ''
as $$
declare
  v text := regexp_replace(coalesce(p_phone, ''), '[\s\-().]', '', 'g');
begin
  if v !~ '^\+?[0-9]{9,15}$' then
    raise exception 'invalid phone' using errcode = '22023';
  end if;
  return v;
end;
$$;

-- בודק הגדרת טופס: מערך של שדות {key, label, type, required, options, min, max, help}
create or replace function campus_private.check_form(p_form jsonb)
returns void
language plpgsql immutable set search_path = ''
as $$
declare
  f    jsonb;
  seen text[] := '{}';
begin
  if p_form is null or jsonb_typeof(p_form) <> 'array' or jsonb_array_length(p_form) > 20 then
    raise exception 'a form is a list of up to 20 fields' using errcode = '22023';
  end if;
  for f in select * from jsonb_array_elements(p_form) loop
    if jsonb_typeof(f) <> 'object'
       or coalesce(f ->> 'key', '') !~ '^[a-z][a-z0-9_]{0,30}$'
       or (f ->> 'key') = any (seen)
       or char_length(coalesce(f ->> 'label', '')) not between 1 and 80
       or coalesce(f ->> 'type', 'text') not in ('text', 'textarea', 'number', 'select')
       or char_length(coalesce(f ->> 'help', '')) > 200 then
      raise exception 'invalid form field: %', left(f::text, 80) using errcode = '22023';
    end if;
    if (f ->> 'type') = 'select' and (
         jsonb_typeof(f -> 'options') is distinct from 'array'
         or jsonb_array_length(f -> 'options') not between 1 and 40
         or exists (select 1 from jsonb_array_elements(f -> 'options') o
                     where jsonb_typeof(o) <> 'string' or char_length(o #>> '{}') not between 1 and 60)) then
      raise exception 'a select field needs 1 to 40 short options: %', f ->> 'key' using errcode = '22023';
    end if;
    seen := seen || (f ->> 'key');
  end loop;
end;
$$;

-- מנקה תשובות לפי הגדרת הטופס: רק שדות מוכרים, אורכים מוגבלים, אפשרויות ומספרים נבדקים
create or replace function campus_private.clean_answers(p_form jsonb, p_answers jsonb)
returns jsonb
language plpgsql immutable set search_path = ''
as $$
declare
  f     jsonb;
  k     text;
  t     text;
  v     text;
  n     numeric;
  v_out jsonb := '{}'::jsonb;
begin
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then
    p_answers := '{}'::jsonb;
  end if;
  for f in select * from jsonb_array_elements(coalesce(p_form, '[]'::jsonb)) loop
    k := f ->> 'key';
    t := coalesce(f ->> 'type', 'text');
    v := btrim(regexp_replace(coalesce(p_answers ->> k, ''), '[\u0000-\u0008\u000B\u000C\u000E-\u001F]', '', 'g'));
    if v = '' then
      if coalesce((f ->> 'required')::boolean, false) then
        raise exception 'missing field: %', k using errcode = '22023';
      end if;
      continue;
    end if;
    if t = 'number' then
      begin
        n := v::numeric;
      exception when others then
        raise exception 'invalid number: %', k using errcode = '22023';
      end;
      if n <> trunc(n) or n < coalesce((f ->> 'min')::numeric, 0) or n > coalesce((f ->> 'max')::numeric, 1000000) then
        raise exception 'number out of range: %', k using errcode = '22023';
      end if;
      v_out := v_out || jsonb_build_object(k, n);
    elsif t = 'select' then
      if not coalesce((f -> 'options') ? v, false) then
        raise exception 'invalid option: %', k using errcode = '22023';
      end if;
      v_out := v_out || jsonb_build_object(k, v);
    else
      v_out := v_out || jsonb_build_object(k, left(v, least(coalesce((f ->> 'max')::integer, 120), 1000)));
    end if;
  end loop;
  return v_out;
end;
$$;

create or replace function campus_private.audit(p_action text, p_target uuid, p_details jsonb default '{}'::jsonb)
returns void
language sql security definer set search_path = ''
as $$
  insert into campus.audit_log (actor, action, target_user, details)
  values ((select auth.uid()), p_action, p_target, coalesce(p_details, '{}'::jsonb));
$$;

-- מרחק בין שתי נקודות על פני כדור הארץ, במטרים
create or replace function campus_private.distance_m(lat1 double precision, lng1 double precision,
                                                    lat2 double precision, lng2 double precision)
returns double precision
language sql immutable set search_path = ''
as $$
  select 2 * 6371000 * asin(least(1, sqrt(
           power(sin(radians(lat2 - lat1) / 2), 2)
           + cos(radians(lat1)) * cos(radians(lat2)) * power(sin(radians(lng2 - lng1) / 2), 2))));
$$;

-- מצב חלון הסימון של מחזור ברגע נתון (שעון ישראל):
-- off / not_course_day / before / open / late / closed
create or replace function campus_private.checkin_state(p_cohort uuid, p_now timestamptz default now())
returns text
language sql stable security definer set search_path = ''
as $$
  select case
    when not c.attendance_on then 'off'
    when not (extract(dow from l.ts)::smallint = any (c.checkin_days))
         or (c.starts_on is not null and l.ts::date < c.starts_on)
         or (c.ends_on is not null and l.ts::date > c.ends_on) then 'not_course_day'
    when l.ts::time < c.checkin_from then 'before'
    when l.ts::time <= c.checkin_until then 'open'
    when c.late_until is not null and l.ts::time <= c.late_until then 'late'
    else 'closed'
  end
  from campus.cohorts c, lateral (select p_now at time zone 'Asia/Jerusalem' as ts) l
  where c.id = p_cohort;
$$;

-- ציוני מבחנים של משתמש, מתוך מצב הלמידה המסונכרן (אותה קריאה כמו בלוח הבקרה למפתחים)
create or replace function campus_private.exam_results(p_user uuid)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select coalesce(jsonb_agg(to_jsonb(r) order by r.exam_id), '[]'::jsonb)
  from (
    select (regexp_match(s.key, '^campus:([^:]+):exam$'))[1] as exam_id,
           round(least(greatest(case when v.best > 1 then v.best / 100 else v.best end, 0), 1), 4) as best,
           round(least(greatest(case when v.last > 1 then v.last / 100 else v.last end, 0), 1), 4) as score,
           coalesce(s.value -> 'passed' = 'true'::jsonb, false) as passed,
           s.value ->> 'day' as day,
           s.updated_at
    from campus.user_state s
    cross join lateral (
      select coalesce(
               case when jsonb_typeof(s.value -> 'best') = 'number' then (s.value ->> 'best')::numeric end,
               case when jsonb_typeof(s.value -> 'score') = 'number' then (s.value ->> 'score')::numeric end) as best,
             coalesce(
               case when jsonb_typeof(s.value -> 'score') = 'number' then (s.value ->> 'score')::numeric end,
               case when jsonb_typeof(s.value -> 'best') = 'number' then (s.value ->> 'best')::numeric end) as last
    ) v
    where s.user_id = p_user
      and s.key ~ '^campus:[^:]+:exam$'
      and jsonb_typeof(s.value) = 'object'
      and v.best is not null
  ) r;
$$;

revoke execute on function
  campus_private.clean_phone(text), campus_private.check_form(jsonb), campus_private.clean_answers(jsonb, jsonb),
  campus_private.audit(text, uuid, jsonb), campus_private.distance_m(double precision, double precision, double precision, double precision),
  campus_private.checkin_state(uuid, timestamptz), campus_private.exam_results(uuid)
from public, anon, authenticated;

-- ---------------------------------------------------------------
-- הרשמה אוטומטית של פרופיל: עכשיו גם תפקיד סגל והצמדה למחזור מתוך ההזמנה
-- ---------------------------------------------------------------
create or replace function campus_private.apply_invite(p_user uuid, p_invite campus.invites)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if p_invite.cohort_id is null then
    return;
  end if;
  if p_invite.staff_role is not null then
    insert into campus.course_staff (cohort_id, user_id, role, added_by)
    values (p_invite.cohort_id, p_user, p_invite.staff_role, p_invite.invited_by)
    on conflict (cohort_id, user_id) do update set role = excluded.role;
  elsif p_invite.role = 'student' then
    -- חניך שהוזמן מראש למחזור: מאושר בלי להגיש בקשה. את פרטי הבקשה הוא משלים אחר כך.
    insert into campus.enrollments (user_id, cohort_id, status, decided_by, decided_at)
    values (p_user, p_invite.cohort_id, 'approved', p_invite.invited_by, now())
    on conflict (user_id, cohort_id) do nothing;
  end if;
end;
$$;

create or replace function campus.handle_new_user()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_email  text := lower(new.email);
  v_invite campus.invites%rowtype;
begin
  select * into v_invite from campus.invites i where i.email = v_email;

  insert into campus.profiles (id, display_name, email, avatar_url, role, status, cohort_id)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name',
                  new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)), 80),
    v_email,
    new.raw_user_meta_data ->> 'avatar_url',
    coalesce(v_invite.role, 'student'),
    case when v_invite.email is not null then 'active' else 'pending' end,
    v_invite.cohort_id
  )
  on conflict (id) do nothing;

  if v_invite.email is not null then
    update campus.invites set accepted_at = now() where email = v_email and accepted_at is null;
    perform campus_private.apply_invite(new.id, v_invite);
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'invite_accepted', new.id, jsonb_build_object('email', v_email, 'role', v_invite.role, 'staff_role', v_invite.staff_role));
  else
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'signup_pending', new.id, jsonb_build_object('email', v_email));
  end if;
  return new;
end;
$$;

-- הזמנה שנוספה אחרי שהאדם כבר נכנס: מפעילה אותו מיד, כולל תפקיד הסגל או ההצמדה למחזור
create or replace function campus_private.on_invite_created()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid;
begin
  update campus.profiles p
     set status = 'active', role = new.role, cohort_id = coalesce(new.cohort_id, p.cohort_id)
   where lower(p.email) = new.email and p.status = 'pending';
  select p.id into v_user from campus.profiles p where lower(p.email) = new.email and p.status = 'active';
  if v_user is not null then
    new.accepted_at := now();
    perform campus_private.apply_invite(v_user, new);
  end if;
  insert into campus.audit_log (actor, action, details)
  values ((select auth.uid()), 'invite_created',
          jsonb_build_object('email', new.email, 'role', new.role, 'staff_role', new.staff_role));
  return new;
end;
$$;

revoke execute on function campus_private.apply_invite(uuid, campus.invites), campus.handle_new_user(),
  campus_private.on_invite_created() from public, anon, authenticated;

-- ---------------------------------------------------------------
-- סטריק של משתמש אחר: רק מי שרשאי לראות אותו
-- ---------------------------------------------------------------
create or replace function campus.streak(p_user uuid default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_caller uuid := (select auth.uid());
  v_user   uuid := coalesce(p_user, (select auth.uid()));
  v_today  date := (now() at time zone 'Asia/Jerusalem')::date;
  v_days   date[];
  v_first  date;
  v_d      date;
  v_cur    integer := 0;
  v_best   integer := 0;
  v_run    integer := 0;
  v_today_count integer;
begin
  if v_user is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if v_caller is not null then
    if not campus_private.is_active() then
      raise exception 'account is not active' using errcode = '42501';
    end if;
    if v_user <> v_caller and not campus_private.can_view_user(v_user) then
      raise exception 'not allowed' using errcode = '42501';
    end if;
  end if;

  select coalesce(array_agg(d order by d), '{}'), min(d) into v_days, v_first
  from (
    select (r.reviewed_at at time zone 'Asia/Jerusalem')::date as d
    from campus.review_log r where r.user_id = v_user
    group by 1 having count(*) >= 3
  ) x;

  select count(*) into v_today_count from campus.review_log r
   where r.user_id = v_user and (r.reviewed_at at time zone 'Asia/Jerusalem')::date = v_today;

  if v_first is not null then
    v_d := v_first;
    while v_d <= v_today loop
      if v_d = any (v_days) then
        v_run := v_run + 1;
        v_best := greatest(v_best, v_run);
      elsif v_d <> v_today
            and extract(dow from v_d) not in (5, 6)
            and not exists (select 1 from campus.streak_pauses p
                            where p.user_id = v_user and v_d between p.from_date and p.until_date) then
        v_run := 0;
      end if;
      v_d := v_d + 1;
    end loop;

    v_d := case when v_today = any (v_days) then v_today else v_today - 1 end;
    while v_d >= v_first loop
      if v_d = any (v_days) then
        v_cur := v_cur + 1;
      elsif extract(dow from v_d) not in (5, 6)
            and not exists (select 1 from campus.streak_pauses p
                            where p.user_id = v_user and v_d between p.from_date and p.until_date) then
        exit;
      end if;
      v_d := v_d - 1;
    end loop;
  end if;

  return jsonb_build_object(
    'current', v_cur,
    'best', greatest(v_best, v_cur),
    'total_days', coalesce(array_length(v_days, 1), 0),
    'today_done', v_today = any (v_days),
    'today_count', v_today_count,
    'today', v_today);
end;
$$;

-- ===============================================================
-- פונקציות לכל משתמש מחובר
-- ===============================================================

-- כל מה שהאתר צריך לדעת על המחובר, בקריאה אחת
create or replace function campus.me()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid    uuid := (select auth.uid());
  v_p      campus.profiles%rowtype;
  v_active boolean;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  select * into v_p from campus.profiles p where p.id = v_uid;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  v_active := v_p.status = 'active';

  return jsonb_build_object(
    'profile', jsonb_build_object(
      'id', v_p.id, 'email', v_p.email, 'display_name', v_p.display_name, 'full_name', v_p.full_name,
      'phone', v_p.phone, 'org', v_p.org, 'avatar_url', v_p.avatar_url, 'role', v_p.role,
      'status', v_p.status, 'registered_at', v_p.registered_at),
    'is_admin', v_active and v_p.role = 'admin',
    'registration_mode', campus_private.setting('registration_mode', '"open"'::jsonb) #>> '{}',
    'forms', jsonb_build_object(
      'profile', campus_private.setting('form:profile', '[]'::jsonb),
      'enroll', campus_private.setting('form:enroll', '[]'::jsonb)),
    -- מחזורים שפתוחים לבקשות
    'cohorts', case when v_active then (
      select coalesce(jsonb_agg(jsonb_build_object(
               'id', c.id, 'name', c.name, 'course_id', c.course_id, 'starts_on', c.starts_on, 'ends_on', c.ends_on,
               'attendance_on', c.attendance_on) order by c.starts_on nulls last, c.name), '[]'::jsonb)
        from campus.cohorts c where c.accepting) else '[]'::jsonb end,
    'enrollments', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'id', e.id, 'cohort_id', e.cohort_id, 'cohort', c.name, 'course_id', c.course_id,
               'status', e.status, 'answers', e.answers, 'created_at', e.created_at, 'updated_at', e.updated_at,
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
       where s.user_id = v_uid) else '[]'::jsonb end
  );
end;
$$;

-- השלמת הרשמה ועדכון פרטים
create or replace function campus.register(p_full_name text, p_phone text, p_org jsonb default '{}'::jsonb,
                                           p_accept boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_p     campus.profiles%rowtype;
  v_mode  text := campus_private.setting('registration_mode', '"open"'::jsonb) #>> '{}';
  v_name  text := btrim(regexp_replace(coalesce(p_full_name, ''), '\s+', ' ', 'g'));
  v_phone text;
  v_org   jsonb;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  select * into v_p from campus.profiles p where p.id = v_uid for update;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  if v_p.status = 'blocked' then
    raise exception 'account is blocked' using errcode = '42501';
  end if;
  if v_p.status = 'pending' and v_mode = 'invite' then
    raise exception 'registration is by invitation only' using errcode = '42501';
  end if;
  if char_length(v_name) not between 2 and 80 then
    raise exception 'invalid name' using errcode = '22023';
  end if;
  if v_p.registered_at is null and p_accept is not true then
    raise exception 'terms not accepted' using errcode = '22023';
  end if;
  v_phone := campus_private.clean_phone(p_phone);
  v_org := campus_private.clean_answers(campus_private.setting('form:profile', '[]'::jsonb), p_org);

  update campus.profiles
     set full_name = v_name, display_name = v_name, phone = v_phone, org = v_org,
         registered_at = coalesce(registered_at, now()),
         terms_at = coalesce(terms_at, now()),
         status = case when status = 'pending' and v_mode = 'open' then 'active' else status end
   where id = v_uid;

  if v_p.registered_at is null then
    perform campus_private.audit('registered', v_uid, jsonb_build_object('mode', v_mode));
  end if;
  return campus.me();
end;
$$;

-- בקשת הצטרפות למחזור של קורס פרונטלי (או עדכון בקשה שעוד לא אושרה)
create or replace function campus.request_enrollment(p_cohort uuid, p_answers jsonb default '{}'::jsonb,
                                                     p_location_consent boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid     uuid := (select auth.uid());
  v_p       campus.profiles%rowtype;
  v_c       campus.cohorts%rowtype;
  v_e       campus.enrollments%rowtype;
  v_answers jsonb;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  select * into v_p from campus.profiles p where p.id = v_uid;
  if v_p.status is distinct from 'active' or v_p.registered_at is null then
    raise exception 'complete the registration first' using errcode = '42501';
  end if;
  select * into v_c from campus.cohorts c where c.id = p_cohort;
  if not found then
    raise exception 'cohort not found' using errcode = 'P0002';
  end if;
  select * into v_e from campus.enrollments e where e.user_id = v_uid and e.cohort_id = p_cohort for update;
  if v_e.id is null and not v_c.accepting then
    raise exception 'this course is not accepting requests' using errcode = '42501';
  end if;
  if v_e.status = 'removed' then
    raise exception 'the course staff closed this enrollment' using errcode = '42501';
  end if;
  if v_e.id is null and (select count(*) from campus.enrollments e where e.user_id = v_uid) >= 5 then
    raise exception 'too many requests' using errcode = '54000';
  end if;
  v_answers := campus_private.clean_answers(campus_private.setting('form:enroll', '[]'::jsonb), p_answers);

  if v_e.id is null then
    insert into campus.enrollments (user_id, cohort_id, answers, location_consent_at)
    values (v_uid, p_cohort, v_answers, case when p_location_consent then now() end);
    perform campus_private.audit('enrollment_requested', v_uid, jsonb_build_object('cohort', p_cohort));
  else
    -- חניך מאושר משלים או מתקן פרטים בלי לחזור לתור. בקשה שנדחתה או בוטלה חוזרת להמתנה.
    update campus.enrollments
       set answers = v_answers,
           status = case when status = 'approved' then 'approved' else 'requested' end,
           location_consent_at = case when p_location_consent then coalesce(location_consent_at, now()) end,
           updated_at = now()
     where id = v_e.id;
    if v_e.status <> 'approved' and v_e.status <> 'requested' then
      perform campus_private.audit('enrollment_requested', v_uid, jsonb_build_object('cohort', p_cohort, 'again', true));
    end if;
  end if;
  return campus.me();
end;
$$;

create or replace function campus.withdraw_enrollment(p_enrollment uuid)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  update campus.enrollments set status = 'withdrawn', updated_at = now()
   where id = p_enrollment and user_id = v_uid and status = 'requested';
  if not found then
    raise exception 'no open request to withdraw' using errcode = 'P0002';
  end if;
  perform campus_private.audit('enrollment_withdrawn', v_uid, jsonb_build_object('enrollment', p_enrollment));
  return campus.me();
end;
$$;

create or replace function campus.set_location_consent(p_enrollment uuid, p_on boolean)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  update campus.enrollments
     set location_consent_at = case when p_on then coalesce(location_consent_at, now()) end, updated_at = now()
   where id = p_enrollment and user_id = v_uid;
  if not found then
    raise exception 'enrollment not found' using errcode = 'P0002';
  end if;
  perform campus_private.audit('location_consent', v_uid, jsonb_build_object('enrollment', p_enrollment, 'on', coalesce(p_on, false)));
  return campus.me();
end;
$$;

-- האם המחובר שייך לקורס הפרונטלי (חניך מאושר, סגל או מנהל). השרת של לוח הזמנים שואל את זה.
create or replace function campus.course_access(p_course text default 'apollo')
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid    uuid := (select auth.uid());
  v_status text;
  v_role   text;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  select p.status into v_status from campus.profiles p where p.id = v_uid;
  if v_status = 'active' then
    v_role := case
      when campus_private.is_admin() then 'admin'
      else coalesce(
        (select min(s.role) from campus.course_staff s join campus.cohorts c on c.id = s.cohort_id
          where s.user_id = v_uid and c.course_id = p_course),   -- 'commander' < 'lead' לפי סדר האותיות, מספיק לנו שיש תפקיד
        (select 'trainee' from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id
          where e.user_id = v_uid and c.course_id = p_course and e.status = 'approved' limit 1))
    end;
  end if;
  return jsonb_build_object('status', coalesce(v_status, 'none'), 'member', v_role is not null, 'role', v_role);
end;
$$;

-- ===============================================================
-- נוכחות: הצד של החניך
-- ===============================================================

-- החניך המאושר של המחובר במחזור שבו מסמנים נוכחות (האחרון, אם יש כמה)
create or replace function campus_private.my_attendance_enrollment()
returns campus.enrollments
language sql stable security definer set search_path = ''
as $$
  select e.*
    from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id
   where e.user_id = (select auth.uid()) and e.status = 'approved'
   order by c.attendance_on desc, e.decided_at desc nulls last
   limit 1;
$$;
revoke execute on function campus_private.my_attendance_enrollment() from public, anon, authenticated;

create or replace function campus.my_attendance()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_e     campus.enrollments%rowtype;
  v_c     campus.cohorts%rowtype;
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
begin
  if not campus_private.is_active() then
    raise exception 'account is not active' using errcode = '42501';
  end if;
  v_e := campus_private.my_attendance_enrollment();
  if v_e.id is null then
    return jsonb_build_object('enrolled', false);
  end if;
  select * into v_c from campus.cohorts c where c.id = v_e.cohort_id;
  return jsonb_build_object(
    'enrolled', true,
    'enrollment_id', v_e.id,
    'cohort', v_c.name,
    'today', v_today,
    'state', campus_private.checkin_state(v_c.id),
    'window', jsonb_build_object('from', to_char(v_c.checkin_from, 'HH24:MI'), 'until', to_char(v_c.checkin_until, 'HH24:MI'),
                                 'late_until', to_char(v_c.late_until, 'HH24:MI'), 'days', v_c.checkin_days),
    'consent', v_e.location_consent_at is not null,
    'area_set', exists (select 1 from campus_private.geofences g where g.cohort_id = v_c.id),
    'mark', (select jsonb_build_object('status', a.status, 'source', a.source, 'at', a.checked_at)
               from campus.attendance a where a.enrollment_id = v_e.id and a.day = v_today),
    'tries_today', (select count(*) from campus.checkin_attempts t where t.enrollment_id = v_e.id and t.day = v_today),
    'days', (
      select coalesce(jsonb_agg(jsonb_build_object('day', a.day, 'status', a.status, 'source', a.source) order by a.day desc), '[]'::jsonb)
        from campus.attendance a where a.enrollment_id = v_e.id and a.day > v_today - 30)
  );
end;
$$;

-- סימון נוכחות עצמי. המיקום מגיע מהדפדפן, נבדק כאן מול אזור הבסיס, ולא נשמר.
-- מחזיר result: marked / already / outside / low_accuracy / closed / before / not_course_day / off /
--               no_area / consent_required / too_many / not_enrolled
create or replace function campus.check_in(p_lat double precision, p_lng double precision,
                                           p_accuracy double precision default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e      campus.enrollments%rowtype;
  v_g      campus_private.geofences%rowtype;
  v_a      campus.attendance%rowtype;
  v_today  date := (now() at time zone 'Asia/Jerusalem')::date;
  v_state  text;
  v_dist   double precision;
  v_status text;
begin
  if not campus_private.is_active() then
    raise exception 'account is not active' using errcode = '42501';
  end if;
  v_e := campus_private.my_attendance_enrollment();
  if v_e.id is null then
    return jsonb_build_object('result', 'not_enrolled');
  end if;
  v_state := campus_private.checkin_state(v_e.cohort_id);
  if v_state not in ('open', 'late') then
    return jsonb_build_object('result', v_state);
  end if;
  select * into v_a from campus.attendance a where a.enrollment_id = v_e.id and a.day = v_today;
  if v_a.enrollment_id is not null then
    return jsonb_build_object('result', 'already', 'status', v_a.status, 'source', v_a.source, 'at', v_a.checked_at);
  end if;
  if v_e.location_consent_at is null then
    return jsonb_build_object('result', 'consent_required');
  end if;
  select * into v_g from campus_private.geofences g where g.cohort_id = v_e.cohort_id;
  if v_g.cohort_id is null then
    return jsonb_build_object('result', 'no_area');
  end if;
  if (select count(*) from campus.checkin_attempts t where t.enrollment_id = v_e.id and t.day = v_today) >= 12 then
    return jsonb_build_object('result', 'too_many');
  end if;
  if p_lat is null or p_lng is null or p_lat not between -90 and 90 or p_lng not between -180 and 180 then
    raise exception 'invalid location' using errcode = '22023';
  end if;

  delete from campus.checkin_attempts t where t.at < now() - interval '60 days';

  if p_accuracy is null or p_accuracy < 0 or p_accuracy > 250 then
    insert into campus.checkin_attempts (enrollment_id, day, result) values (v_e.id, v_today, 'low_accuracy');
    return jsonb_build_object('result', 'low_accuracy');
  end if;

  v_dist := campus_private.distance_m(p_lat, p_lng, v_g.lat, v_g.lng);
  if v_dist > v_g.radius_m + least(p_accuracy, 75) then
    insert into campus.checkin_attempts (enrollment_id, day, result) values (v_e.id, v_today, 'outside');
    return jsonb_build_object('result', 'outside');
  end if;

  v_status := case when v_state = 'late' then 'late' else 'present' end;
  insert into campus.checkin_attempts (enrollment_id, day, result) values (v_e.id, v_today, 'inside');
  insert into campus.attendance (enrollment_id, day, status, source) values (v_e.id, v_today, v_status, 'self');
  return jsonb_build_object('result', 'marked', 'status', v_status, 'at', now());
end;
$$;

-- ===============================================================
-- מערכת המפקדים
-- ===============================================================

-- המחזורים שהמחובר שייך לסגל שלהם (מנהל: כולם), עם מונים
create or replace function campus.staff_home()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_admin boolean := campus_private.is_admin();
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
begin
  if not campus_private.is_staff() then
    raise exception 'staff only' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'is_admin', v_admin,
    'today', v_today,
    'me', v_uid,
    'registration_mode', campus_private.setting('registration_mode', '"open"'::jsonb) #>> '{}',
    'pending_users', case when v_admin then (select count(*) from campus.profiles p where p.status = 'pending' and p.registered_at is not null) end,
    'cohorts', (
      select coalesce(jsonb_agg(to_jsonb(x) order by x.starts_on nulls last, x.name), '[]'::jsonb)
      from (
        select c.id, c.name, c.course_id, c.starts_on, c.ends_on, c.accepting,
               coalesce(r.role, 'admin') as role,
               jsonb_build_object(
                 'on', c.attendance_on, 'since', c.attendance_since, 'days', c.checkin_days,
                 'from', to_char(c.checkin_from, 'HH24:MI'), 'until', to_char(c.checkin_until, 'HH24:MI'),
                 'late_until', to_char(c.late_until, 'HH24:MI'),
                 'state', campus_private.checkin_state(c.id),
                 'area_set', g.cohort_id is not null, 'radius_m', g.radius_m, 'area_set_at', g.set_at) as attendance,
               (select count(*) from campus.enrollments e where e.cohort_id = c.id and e.status = 'requested'
                   and coalesce(r.role, 'admin') in ('admin', 'lead')) as requested,
               (select count(*) from campus.enrollments e where e.cohort_id = c.id and e.status = 'approved'
                   and (coalesce(r.role, 'admin') in ('admin', 'lead') or e.commander_id = v_uid)) as trainees
        from campus.cohorts c
        left join campus.course_staff r on r.cohort_id = c.id and r.user_id = v_uid
        left join campus_private.geofences g on g.cohort_id = c.id
        where v_admin or r.user_id is not null
      ) x)
  );
end;
$$;

-- שורה אחת על חניך, למסך הרשימה ולמסך הנוכחות
create or replace function campus_private.trainee_row(p_e campus.enrollments, p_today date)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'enrollment_id', p_e.id, 'user_id', p_e.user_id, 'status', p_e.status,
    'name', coalesce(p.full_name, p.display_name), 'phone', p.phone, 'email', p.email, 'org', p.org,
    'answers', p_e.answers, 'requested_at', p_e.created_at, 'decided_at', p_e.decided_at,
    'decision_note', p_e.decision_note,
    'commander_id', p_e.commander_id,
    'commander', (select coalesce(cp.full_name, cp.display_name) from campus.profiles cp where cp.id = p_e.commander_id),
    'location_consent', p_e.location_consent_at is not null,
    'exams', case when p_e.status = 'approved' then campus_private.exam_results(p_e.user_id) else '[]'::jsonb end,
    'summary', case when p_e.status = 'approved' then (
        select s.value from campus.user_state s
         where s.user_id = p_e.user_id and s.key = 'campus:course:' || c.course_id || ':sum') end,
    'last_sync', case when p_e.status = 'approved' then (
        select max(s.updated_at) from campus.user_state s where s.user_id = p_e.user_id) end,
    'today', (select jsonb_build_object('status', a.status, 'source', a.source, 'at', a.checked_at, 'note', a.note)
                from campus.attendance a where a.enrollment_id = p_e.id and a.day = p_today),
    'outside_today', (select count(*) from campus.checkin_attempts t
                       where t.enrollment_id = p_e.id and t.day = p_today and t.result = 'outside'),
    'att', (select jsonb_build_object(
                     'present', count(*) filter (where a.status = 'present'),
                     'late', count(*) filter (where a.status = 'late'),
                     'absent', count(*) filter (where a.status = 'absent'),
                     'excused', count(*) filter (where a.status = 'excused'))
              from campus.attendance a where a.enrollment_id = p_e.id and a.day > p_today - 30),
    'notes', (select coalesce(jsonb_agg(jsonb_build_object(
                       'id', n.id, 'kind', n.kind, 'title', n.title, 'from', n.valid_from, 'until', n.valid_until)
                       order by n.valid_until nulls last, n.created_at desc), '[]'::jsonb)
                from campus.trainee_notes n
               where n.enrollment_id = p_e.id and n.archived_at is null
                 and (n.valid_until is null or n.valid_until >= p_today))
  )
  from campus.profiles p, campus.cohorts c
  where p.id = p_e.user_id and c.id = p_e.cohort_id;
$$;
revoke execute on function campus_private.trainee_row(campus.enrollments, date) from public, anon, authenticated;

-- בקשות ההצטרפות של מחזור (מנהל וסגל בכיר)
create or replace function campus.staff_requests(p_cohort uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
begin
  if coalesce(campus_private.staff_role(p_cohort), '') not in ('admin', 'lead') then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(campus_private.trainee_row(e, v_today)
                              order by (e.status = 'requested') desc, e.updated_at desc), '[]'::jsonb)
      from campus.enrollments e
     where e.cohort_id = p_cohort and e.status <> 'approved');
end;
$$;

-- החניכים המאושרים שהמחובר רואה במחזור: סגל בכיר ומנהל רואים את כולם, מפקד אישי רק את שלו
create or replace function campus.staff_roster(p_cohort uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_role  text := campus_private.staff_role(p_cohort);
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
begin
  if v_role is null then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'role', v_role,
    'today', v_today,
    'trainees', (
      select coalesce(jsonb_agg(campus_private.trainee_row(e, v_today)
                                order by coalesce(p.full_name, p.display_name)), '[]'::jsonb)
        from campus.enrollments e join campus.profiles p on p.id = e.user_id
       where e.cohort_id = p_cohort and e.status = 'approved'
         and (v_role in ('admin', 'lead') or e.commander_id = v_uid)),
    -- מי יכול להיות מפקד אישי (לבחירה בהצמדה)
    'commanders', case when v_role in ('admin', 'lead') then (
      select coalesce(jsonb_agg(jsonb_build_object(
               'user_id', s.user_id, 'name', coalesce(p.full_name, p.display_name), 'role', s.role)
               order by coalesce(p.full_name, p.display_name)), '[]'::jsonb)
        from campus.course_staff s join campus.profiles p on p.id = s.user_id
       where s.cohort_id = p_cohort) else '[]'::jsonb end
  );
end;
$$;

-- כל הפרטים על חניך אחד
create or replace function campus.staff_trainee(p_enrollment uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_e     campus.enrollments%rowtype;
  v_c     campus.cohorts%rowtype;
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
begin
  if not campus_private.can_view_enrollment(p_enrollment) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  select * into v_e from campus.enrollments e where e.id = p_enrollment;
  select * into v_c from campus.cohorts c where c.id = v_e.cohort_id;
  return campus_private.trainee_row(v_e, v_today) || jsonb_build_object(
    'cohort_id', v_c.id, 'cohort', v_c.name, 'course_id', v_c.course_id,
    'role', campus_private.staff_role(v_c.id),
    'today_date', v_today,
    'all_notes', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'id', n.id, 'kind', n.kind, 'title', n.title, 'body', n.body, 'from', n.valid_from, 'until', n.valid_until,
               'created_at', n.created_at, 'archived', n.archived_at is not null,
               'by', (select coalesce(p.full_name, p.display_name) from campus.profiles p where p.id = n.created_by))
               order by n.archived_at is not null, n.created_at desc), '[]'::jsonb)
        from campus.trainee_notes n where n.enrollment_id = v_e.id),
    'attendance', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'day', a.day, 'status', a.status, 'source', a.source, 'at', a.checked_at, 'note', a.note) order by a.day desc), '[]'::jsonb)
        from campus.attendance a where a.enrollment_id = v_e.id and a.day > v_today - 60),
    'outside', (
      select coalesce(jsonb_agg(jsonb_build_object('day', t.day, 'at', t.at) order by t.at desc), '[]'::jsonb)
        from campus.checkin_attempts t
       where t.enrollment_id = v_e.id and t.result = 'outside' and t.day > v_today - 14),
    'time', case when v_e.status = 'approved' then (
      select s.value from campus.user_state s
       where s.user_id = v_e.user_id and s.key = 'campus:course:' || v_c.course_id || ':time') end,
    'streak', case when v_e.status = 'approved' then (
      select s.value from campus.user_state s
       where s.user_id = v_e.user_id and s.key = 'campus:course:' || v_c.course_id || ':streak') end
  );
end;
$$;

-- מצב הלמידה המלא של חניך (המפתחות שהדפדפן שלו מסנכרן), לצפייה בעמוד "ההתקדמות שלי" שלו
create or replace function campus.staff_trainee_state(p_enrollment uuid)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e campus.enrollments%rowtype;
begin
  select * into v_e from campus.enrollments e where e.id = p_enrollment;
  if v_e.id is null or v_e.status <> 'approved' or not campus_private.can_view_enrollment(p_enrollment) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  perform campus_private.audit('trainee_state_viewed', v_e.user_id, jsonb_build_object('enrollment', p_enrollment));
  return jsonb_build_object(
    'name', (select coalesce(p.full_name, p.display_name) from campus.profiles p where p.id = v_e.user_id),
    'synced_at', (select max(s.updated_at) from campus.user_state s where s.user_id = v_e.user_id),
    'state', (select coalesce(jsonb_object_agg(s.key, s.value), '{}'::jsonb)
                from campus.user_state s where s.user_id = v_e.user_id and s.key like 'campus:%'));
end;
$$;

-- אישור או דחייה של בקשה
create or replace function campus.staff_decide(p_enrollment uuid, p_approve boolean, p_note text default null,
                                               p_commander uuid default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e campus.enrollments%rowtype;
begin
  select * into v_e from campus.enrollments e where e.id = p_enrollment for update;
  if v_e.id is null or coalesce(campus_private.staff_role(v_e.cohort_id), '') not in ('admin', 'lead') then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if v_e.status not in ('requested', 'rejected') then
    raise exception 'this request is not waiting for a decision' using errcode = '22023';
  end if;
  if p_approve and p_commander is not null
     and not exists (select 1 from campus.course_staff s where s.cohort_id = v_e.cohort_id and s.user_id = p_commander) then
    raise exception 'the commander is not on this course staff' using errcode = '22023';
  end if;
  update campus.enrollments
     set status = case when p_approve then 'approved' else 'rejected' end,
         commander_id = case when p_approve then coalesce(p_commander, commander_id) else commander_id end,
         decided_by = (select auth.uid()), decided_at = now(),
         decision_note = nullif(left(btrim(coalesce(p_note, '')), 300), ''),
         updated_at = now()
   where id = p_enrollment;
  perform campus_private.audit(case when p_approve then 'enrollment_approved' else 'enrollment_rejected' end,
                               v_e.user_id, jsonb_build_object('enrollment', p_enrollment, 'cohort', v_e.cohort_id));
  return jsonb_build_object('ok', true);
end;
$$;

-- הצמדת חניך למפקד אישי (או ביטול ההצמדה)
create or replace function campus.staff_assign(p_enrollment uuid, p_commander uuid)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e campus.enrollments%rowtype;
begin
  select * into v_e from campus.enrollments e where e.id = p_enrollment for update;
  if v_e.id is null or coalesce(campus_private.staff_role(v_e.cohort_id), '') not in ('admin', 'lead') then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_commander is not null
     and not exists (select 1 from campus.course_staff s where s.cohort_id = v_e.cohort_id and s.user_id = p_commander) then
    raise exception 'the commander is not on this course staff' using errcode = '22023';
  end if;
  update campus.enrollments set commander_id = p_commander, updated_at = now() where id = p_enrollment;
  perform campus_private.audit('commander_assigned', v_e.user_id,
    jsonb_build_object('enrollment', p_enrollment, 'commander', jsonb_build_array(v_e.commander_id, p_commander)));
  return jsonb_build_object('ok', true);
end;
$$;

-- עריכת פרטי הבקשה של חניך (צוות, דרגה, גיל) על ידי מנהל או סגל בכיר
create or replace function campus.staff_update_answers(p_enrollment uuid, p_answers jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e campus.enrollments%rowtype;
begin
  select * into v_e from campus.enrollments e where e.id = p_enrollment for update;
  if v_e.id is null or coalesce(campus_private.staff_role(v_e.cohort_id), '') not in ('admin', 'lead') then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  update campus.enrollments
     set answers = campus_private.clean_answers(campus_private.setting('form:enroll', '[]'::jsonb), p_answers), updated_at = now()
   where id = p_enrollment;
  perform campus_private.audit('enrollment_edited', v_e.user_id, jsonb_build_object('enrollment', p_enrollment));
  return jsonb_build_object('ok', true);
end;
$$;

-- הוצאת חניך מהמחזור (הנתונים נשארים, הגישה נסגרת), או החזרה שלו
create or replace function campus.staff_remove(p_enrollment uuid, p_note text default null, p_restore boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e campus.enrollments%rowtype;
begin
  select * into v_e from campus.enrollments e where e.id = p_enrollment for update;
  if v_e.id is null or coalesce(campus_private.staff_role(v_e.cohort_id), '') not in ('admin', 'lead') then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_restore then
    if v_e.status <> 'removed' then
      raise exception 'this enrollment is not removed' using errcode = '22023';
    end if;
    update campus.enrollments set status = 'approved', decided_by = (select auth.uid()), decided_at = now(),
           decision_note = null, updated_at = now() where id = p_enrollment;
  else
    if v_e.status <> 'approved' then
      raise exception 'only an approved trainee can be removed' using errcode = '22023';
    end if;
    update campus.enrollments set status = 'removed', decided_by = (select auth.uid()), decided_at = now(),
           decision_note = nullif(left(btrim(coalesce(p_note, '')), 300), ''), updated_at = now() where id = p_enrollment;
  end if;
  perform campus_private.audit(case when p_restore then 'enrollment_restored' else 'enrollment_removed' end,
                               v_e.user_id, jsonb_build_object('enrollment', p_enrollment));
  return jsonb_build_object('ok', true);
end;
$$;

-- הערה חדשה או עדכון הערה. ביומן הביקורת נרשם רק שהייתה פעולה, לא התוכן.
create or replace function campus.staff_save_note(p_enrollment uuid, p_kind text, p_title text, p_body text default null,
                                                  p_from date default null, p_until date default null, p_id uuid default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e     campus.enrollments%rowtype;
  v_id    uuid;
  v_title text := btrim(coalesce(p_title, ''));
  v_body  text := nullif(btrim(coalesce(p_body, '')), '');
begin
  select * into v_e from campus.enrollments e where e.id = p_enrollment;
  if v_e.id is null or v_e.status <> 'approved' or not campus_private.can_view_enrollment(p_enrollment) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_kind is null or p_kind not in ('note', 'exemption', 'permit', 'event')
     or char_length(v_title) not between 1 and 120 or char_length(coalesce(v_body, '')) > 1000
     or (p_from is not null and p_until is not null and p_until < p_from) then
    raise exception 'invalid note' using errcode = '22023';
  end if;
  if p_id is null then
    insert into campus.trainee_notes (enrollment_id, kind, title, body, valid_from, valid_until, created_by, updated_by)
    values (p_enrollment, p_kind, v_title, v_body, p_from, p_until, (select auth.uid()), (select auth.uid()))
    returning id into v_id;
  else
    update campus.trainee_notes
       set kind = p_kind, title = v_title, body = v_body, valid_from = p_from, valid_until = p_until,
           updated_by = (select auth.uid()), updated_at = now()
     where id = p_id and enrollment_id = p_enrollment
    returning id into v_id;
    if v_id is null then
      raise exception 'note not found' using errcode = 'P0002';
    end if;
  end if;
  perform campus_private.audit(case when p_id is null then 'note_added' else 'note_edited' end, v_e.user_id,
                               jsonb_build_object('note', v_id, 'kind', p_kind));
  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

create or replace function campus.staff_archive_note(p_id uuid, p_archive boolean default true)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_n campus.trainee_notes%rowtype;
  v_user uuid;
begin
  select * into v_n from campus.trainee_notes n where n.id = p_id;
  if v_n.id is null or not campus_private.can_view_enrollment(v_n.enrollment_id) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  update campus.trainee_notes
     set archived_at = case when p_archive then coalesce(archived_at, now()) end,
         updated_by = (select auth.uid()), updated_at = now()
   where id = p_id;
  select e.user_id into v_user from campus.enrollments e where e.id = v_n.enrollment_id;
  perform campus_private.audit(case when p_archive then 'note_archived' else 'note_restored' end, v_user,
                               jsonb_build_object('note', p_id, 'kind', v_n.kind));
  return jsonb_build_object('ok', true);
end;
$$;

-- סימון נוכחות ידני על ידי הסגל. p_status ריק מוחק את הסימון של אותו יום.
create or replace function campus.staff_mark_attendance(p_enrollment uuid, p_day date, p_status text, p_note text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e     campus.enrollments%rowtype;
  v_old   text;
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
  v_stat  text := nullif(btrim(coalesce(p_status, '')), '');
begin
  select * into v_e from campus.enrollments e where e.id = p_enrollment;
  if v_e.id is null or v_e.status <> 'approved' or not campus_private.can_view_enrollment(p_enrollment) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_day is null or p_day > v_today or p_day < v_today - 60 then
    raise exception 'the day is outside the allowed range' using errcode = '22023';
  end if;
  if v_stat is not null and v_stat not in ('present', 'late', 'absent', 'excused') then
    raise exception 'invalid status' using errcode = '22023';
  end if;
  select a.status into v_old from campus.attendance a where a.enrollment_id = p_enrollment and a.day = p_day;
  if v_stat is null then
    delete from campus.attendance a where a.enrollment_id = p_enrollment and a.day = p_day;
  else
    insert into campus.attendance (enrollment_id, day, status, source, marked_by, note)
    values (p_enrollment, p_day, v_stat, 'staff', (select auth.uid()), nullif(left(btrim(coalesce(p_note, '')), 200), ''))
    on conflict (enrollment_id, day) do update
      set status = excluded.status, source = 'staff', marked_by = excluded.marked_by, note = excluded.note,
          checked_at = now(), updated_at = now();
  end if;
  perform campus_private.audit('attendance_marked', v_e.user_id,
    jsonb_build_object('enrollment', p_enrollment, 'day', p_day, 'status', jsonb_build_array(v_old, v_stat)));
  return jsonb_build_object('ok', true);
end;
$$;

-- לוח נוכחות לטווח ימים (עד 31), לחניכים שהמחובר רואה
create or replace function campus.staff_attendance(p_cohort uuid, p_from date, p_to date)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_uid   uuid := (select auth.uid());
  v_role  text := campus_private.staff_role(p_cohort);
  v_c     campus.cohorts%rowtype;
  v_today date := (now() at time zone 'Asia/Jerusalem')::date;
begin
  if v_role is null then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_from is null or p_to is null or p_to < p_from or p_to - p_from > 31 then
    raise exception 'invalid range' using errcode = '22023';
  end if;
  select * into v_c from campus.cohorts c where c.id = p_cohort;
  return jsonb_build_object(
    'role', v_role, 'today', v_today, 'state', campus_private.checkin_state(p_cohort),
    'on', v_c.attendance_on, 'since', v_c.attendance_since,
    -- ימי הקורס בטווח: לפי ימי השבוע של המחזור ותאריכי ההתחלה והסיום שלו
    'days', (
      select coalesce(jsonb_agg(d::date order by d), '[]'::jsonb)
        from generate_series(p_from, p_to, interval '1 day') d
       where extract(dow from d)::smallint = any (v_c.checkin_days)
         and (v_c.starts_on is null or d::date >= v_c.starts_on)
         and (v_c.ends_on is null or d::date <= v_c.ends_on)),
    'rows', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'enrollment_id', e.id, 'name', coalesce(p.full_name, p.display_name),
               'team', e.answers ->> 'team', 'commander_id', e.commander_id,
               'marks', (select coalesce(jsonb_object_agg(a.day, jsonb_build_object(
                                  'status', a.status, 'source', a.source, 'at', a.checked_at, 'note', a.note)), '{}'::jsonb)
                           from campus.attendance a where a.enrollment_id = e.id and a.day between p_from and p_to),
               'outside', (select coalesce(jsonb_object_agg(o.day, o.n), '{}'::jsonb)
                             from (select t.day, count(*) as n from campus.checkin_attempts t
                                    where t.enrollment_id = e.id and t.result = 'outside' and t.day between p_from and p_to
                                    group by t.day) o),
               'notes', (select coalesce(jsonb_agg(jsonb_build_object(
                                  'kind', n.kind, 'title', n.title, 'from', n.valid_from, 'until', n.valid_until)), '[]'::jsonb)
                           from campus.trainee_notes n
                          where n.enrollment_id = e.id and n.archived_at is null and n.kind in ('permit', 'exemption')
                            and coalesce(n.valid_from, p_from) <= p_to and coalesce(n.valid_until, p_to) >= p_from))
               order by coalesce(p.full_name, p.display_name)), '[]'::jsonb)
        from campus.enrollments e join campus.profiles p on p.id = e.user_id
       where e.cohort_id = p_cohort and e.status = 'approved'
         and (v_role in ('admin', 'lead') or e.commander_id = v_uid))
  );
end;
$$;

-- ===============================================================
-- ניהול: מנהלים בלבד
-- ===============================================================

-- סגל המחזור והזמנות סגל שעוד לא נוצלו (מנהל וסגל בכיר קוראים, רק מנהל משנה)
create or replace function campus.staff_team(p_cohort uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_role text := campus_private.staff_role(p_cohort);
begin
  if coalesce(v_role, '') not in ('admin', 'lead') then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'role', v_role,
    'staff', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'user_id', s.user_id, 'name', coalesce(p.full_name, p.display_name), 'email', p.email, 'phone', p.phone,
               'role', s.role, 'registered', p.registered_at is not null, 'status', p.status,
               'trainees', (select count(*) from campus.enrollments e
                             where e.cohort_id = p_cohort and e.commander_id = s.user_id and e.status = 'approved'))
               order by s.role desc, coalesce(p.full_name, p.display_name)), '[]'::jsonb)
        from campus.course_staff s join campus.profiles p on p.id = s.user_id
       where s.cohort_id = p_cohort),
    'invites', case when v_role = 'admin' then (
      select coalesce(jsonb_agg(jsonb_build_object('email', i.email, 'role', i.staff_role, 'created_at', i.created_at)
                                order by i.created_at desc), '[]'::jsonb)
        from campus.invites i
       where i.cohort_id = p_cohort and i.staff_role is not null and i.accepted_at is null) else '[]'::jsonb end,
    'admins', case when v_role = 'admin' then (
      select coalesce(jsonb_agg(jsonb_build_object('user_id', p.id, 'name', coalesce(p.full_name, p.display_name), 'email', p.email)
                                order by coalesce(p.full_name, p.display_name)), '[]'::jsonb)
        from campus.profiles p where p.role = 'admin' and p.status = 'active') else '[]'::jsonb end
  );
end;
$$;

-- הוספת איש סגל לפי מייל. אם עוד לא נרשם, נשמרת הזמנה והוא ייכנס לסגל ברגע שייכנס עם Google.
create or replace function campus.admin_set_staff(p_cohort uuid, p_email text, p_role text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_user  uuid;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_role is null or p_role not in ('lead', 'commander') or v_email not like '%_@_%._%' or char_length(v_email) > 200
     or not exists (select 1 from campus.cohorts c where c.id = p_cohort) then
    raise exception 'invalid staff details' using errcode = '22023';
  end if;
  select p.id into v_user from campus.profiles p where lower(p.email) = v_email;
  if v_user is not null then
    insert into campus.course_staff (cohort_id, user_id, role, added_by)
    values (p_cohort, v_user, p_role, (select auth.uid()))
    on conflict (cohort_id, user_id) do update set role = excluded.role;
    -- מי שמונה לסגל לא נשאר "ממתין": מנהל בחר בו
    update campus.profiles set status = 'active' where id = v_user and status = 'pending';
    perform campus_private.audit('staff_set', v_user, jsonb_build_object('cohort', p_cohort, 'role', p_role));
    return jsonb_build_object('ok', true, 'invited', false);
  end if;
  insert into campus.invites (email, role, cohort_id, staff_role)
  values (v_email, 'student', p_cohort, p_role)
  on conflict (email) do update set cohort_id = excluded.cohort_id, staff_role = excluded.staff_role;
  return jsonb_build_object('ok', true, 'invited', true);
end;
$$;

create or replace function campus.admin_remove_staff(p_cohort uuid, p_user uuid default null, p_email text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_user is not null then
    delete from campus.course_staff s where s.cohort_id = p_cohort and s.user_id = p_user;
    -- החניכים שהיו מוצמדים אליו נשארים בלי מפקד אישי, עד שיוצמדו מחדש
    update campus.enrollments set commander_id = null, updated_at = now()
     where cohort_id = p_cohort and commander_id = p_user;
    perform campus_private.audit('staff_removed', p_user, jsonb_build_object('cohort', p_cohort));
  end if;
  if p_email is not null then
    delete from campus.invites i
     where i.email = lower(btrim(p_email)) and i.cohort_id = p_cohort and i.staff_role is not null and i.accepted_at is null;
  end if;
  return jsonb_build_object('ok', true);
end;
$$;

-- פתיחה או עדכון של מחזור, כולל הגדרות הנוכחות
create or replace function campus.admin_save_cohort(p_id uuid, p jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_id   uuid := p_id;
  v_days smallint[];
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p is null or jsonb_typeof(p) <> 'object' then
    raise exception 'invalid cohort' using errcode = '22023';
  end if;
  if p ? 'days' then
    select coalesce(array_agg(distinct x::smallint order by x::smallint), '{}') into v_days
      from jsonb_array_elements_text(p -> 'days') x;
  end if;
  if p ? 'name' and char_length(btrim(coalesce(p ->> 'name', ''))) not between 2 and 80 then
    raise exception 'invalid cohort name' using errcode = '22023';
  end if;
  if v_id is null then
    if not p ? 'name' then
      raise exception 'a new cohort needs a name' using errcode = '22023';
    end if;
    insert into campus.cohorts (name, course_id)
    values (btrim(p ->> 'name'), coalesce(nullif(p ->> 'course_id', ''), 'apollo'))
    returning id into v_id;
  end if;
  update campus.cohorts c
     set name          = case when p ? 'name' then btrim(p ->> 'name') else c.name end,
         starts_on     = case when p ? 'starts_on' then nullif(p ->> 'starts_on', '')::date else c.starts_on end,
         ends_on       = case when p ? 'ends_on' then nullif(p ->> 'ends_on', '')::date else c.ends_on end,
         accepting     = case when p ? 'accepting' then (p ->> 'accepting')::boolean else c.accepting end,
         attendance_on = case when p ? 'attendance_on' then (p ->> 'attendance_on')::boolean else c.attendance_on end,
         attendance_since = case
           when p ? 'attendance_on' and (p ->> 'attendance_on')::boolean and not c.attendance_on
             then (now() at time zone 'Asia/Jerusalem')::date
           else c.attendance_since end,
         checkin_days  = case when p ? 'days' then v_days else c.checkin_days end,
         checkin_from  = case when p ? 'from' then (p ->> 'from')::time else c.checkin_from end,
         checkin_until = case when p ? 'until' then (p ->> 'until')::time else c.checkin_until end,
         late_until    = case when p ? 'late_until' then nullif(p ->> 'late_until', '')::time else c.late_until end
   where c.id = v_id;
  if not found then
    raise exception 'cohort not found' using errcode = 'P0002';
  end if;
  perform campus_private.audit('cohort_saved', null, jsonb_build_object('cohort', v_id, 'fields', (select jsonb_agg(k) from jsonb_object_keys(p) k)));
  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

-- קביעת אזור הבסיס לבדיקת הנוכחות. הקואורדינטות נשמרות בסכמה הפרטית ולא מוחזרות לאף אחד.
-- ביומן הביקורת נרשם רק שהאזור נקבע ומה הרדיוס.
create or replace function campus.admin_set_area(p_cohort uuid, p_lat double precision, p_lng double precision,
                                                 p_radius_m integer)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_lat is null or p_lng is null or p_lat not between -90 and 90 or p_lng not between -180 and 180
     or p_radius_m is null or p_radius_m not between 50 and 5000 then
    raise exception 'invalid area' using errcode = '22023';
  end if;
  insert into campus_private.geofences (cohort_id, lat, lng, radius_m, set_by)
  values (p_cohort, p_lat, p_lng, p_radius_m, (select auth.uid()))
  on conflict (cohort_id) do update
    set lat = excluded.lat, lng = excluded.lng, radius_m = excluded.radius_m, set_by = excluded.set_by, set_at = now();
  perform campus_private.audit('area_set', null, jsonb_build_object('cohort', p_cohort, 'radius_m', p_radius_m));
  return jsonb_build_object('ok', true);
end;
$$;

create or replace function campus.admin_clear_area(p_cohort uuid)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  delete from campus_private.geofences g where g.cohort_id = p_cohort;
  perform campus_private.audit('area_cleared', null, jsonb_build_object('cohort', p_cohort));
  return jsonb_build_object('ok', true);
end;
$$;

-- כל המשתמשים הרשומים בקמפוס
create or replace function campus.admin_users()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object(
             'id', p.id, 'name', coalesce(p.full_name, p.display_name), 'email', p.email, 'phone', p.phone, 'org', p.org,
             'role', p.role, 'status', p.status, 'registered_at', p.registered_at, 'created_at', p.created_at,
             'courses', (select coalesce(jsonb_agg(jsonb_build_object('cohort', c.name, 'status', e.status)), '[]'::jsonb)
                           from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id where e.user_id = p.id),
             'staff', (select coalesce(jsonb_agg(jsonb_build_object('cohort', c.name, 'role', s.role)), '[]'::jsonb)
                         from campus.course_staff s join campus.cohorts c on c.id = s.cohort_id where s.user_id = p.id))
             order by p.created_at desc), '[]'::jsonb)
      from campus.profiles p);
end;
$$;

-- שינוי סטטוס (אישור, חסימה) או תפקיד (מנהל / רגיל) של משתמש. אי אפשר לשנות את עצמך, כדי שלא יישאר קמפוס בלי מנהל.
create or replace function campus.admin_set_user(p_user uuid, p_status text default null, p_role text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if p_user = (select auth.uid()) then
    raise exception 'you cannot change your own access' using errcode = '22023';
  end if;
  if (p_status is not null and p_status not in ('pending', 'active', 'blocked'))
     or (p_role is not null and p_role not in ('student', 'admin')) then
    raise exception 'invalid status or role' using errcode = '22023';
  end if;
  update campus.profiles
     set status = coalesce(p_status, status), role = coalesce(p_role, role)
   where id = p_user;
  if not found then
    raise exception 'user not found' using errcode = 'P0002';
  end if;
  return jsonb_build_object('ok', true);   -- השינוי נרשם ביומן הביקורת על ידי הטריגר של הפרופיל
end;
$$;

-- הוספת מנהל לפי מייל (למשל מפקדת הקורס). אם עוד לא נכנסה, תיכנס כמנהלת בכניסה הראשונה.
create or replace function campus.admin_add_admin(p_email text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_user  uuid;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if v_email not like '%_@_%._%' or char_length(v_email) > 200 then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  select p.id into v_user from campus.profiles p where lower(p.email) = v_email;
  if v_user is not null then
    update campus.profiles set role = 'admin', status = 'active' where id = v_user;
    return jsonb_build_object('ok', true, 'invited', false);
  end if;
  insert into campus.invites (email, role) values (v_email, 'admin')
  on conflict (email) do update set role = 'admin';
  return jsonb_build_object('ok', true, 'invited', true);
end;
$$;

-- הגדרות: מצב ההרשמה ושדות הטפסים
create or replace function campus.admin_settings()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  return (select coalesce(jsonb_object_agg(s.key, s.value), '{}'::jsonb) from campus.settings s);
end;
$$;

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
  elsif p_key in ('form:profile', 'form:enroll') then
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

-- ---------------------------------------------------------------
-- הרשאות הפעלה: רק משתמש מחובר. כל פונקציה בודקת בעצמה מי הקורא.
-- ---------------------------------------------------------------
do $$
declare
  f record;
begin
  for f in
    select p.oid::regprocedure as sig
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'campus'
       and p.proname in (
         'me', 'register', 'request_enrollment', 'withdraw_enrollment', 'set_location_consent', 'course_access',
         'my_attendance', 'check_in',
         'staff_home', 'staff_requests', 'staff_roster', 'staff_trainee', 'staff_trainee_state', 'staff_decide',
         'staff_assign', 'staff_update_answers', 'staff_remove', 'staff_save_note', 'staff_archive_note',
         'staff_mark_attendance', 'staff_attendance', 'staff_team',
         'admin_set_staff', 'admin_remove_staff', 'admin_save_cohort', 'admin_set_area', 'admin_clear_area',
         'admin_users', 'admin_set_user', 'admin_add_admin', 'admin_settings', 'admin_set_setting')
  loop
    execute format('revoke execute on function %s from public, anon', f.sig);
    execute format('grant execute on function %s to authenticated, service_role', f.sig);
  end loop;
end $$;

revoke execute on function campus.streak(uuid) from public, anon;
grant execute on function campus.streak(uuid) to authenticated, service_role;
