-- מפקדים בקמפוס הדיגיטלי: התפקיד הרביעי (החלטת המשתמשת, 20.12.2026: "ארבעה, כולל מפקדים")
--
-- ארבעה תפקידים בקמפוס:
--   * מנהל/ת מערכת   profiles.role = 'admin'. רואה ומשנה הכל.
--   * אחראי/ת קורס   campus.course_owners, לקורס מסוים. רואה את הלומדים של הקורס שלו.
--   * מפקד/ת          campus.campus_commanders, לפי מייל. רואה את ההתקדמות של האנשים שלו בכל הקורסים הדיגיטליים.
--   * לומד/ת          ברירת המחדל של כל חשבון מאושר.
-- מפקדים של קורס פרונטלי (campus.course_staff, לכל מחזור) נשארים כמו שהם ואינם קשורים לטבלאות האלה.
--
-- כדי שהשיוך של לומדים למפקד לא יעיק:
--   * מנהל/ת מערכת ממנה מפקד/ת לפי מייל, פעם אחת. גם לפני שהמפקד נכנס לאתר.
--   * המפקד מוסיף את האנשים שלו בעצמו: רשימת מיילים בבת אחת (עד 200). ההוספה היא גם אישור החשבון,
--     כמו הזמנה לקורס, כך שאף אחד לא מחכה למנהל. מנהל יכול לעשות את זה במקומו.
--   * לומד יכול להיות אצל כמה מפקדים, והוא רואה באזור האישי מי המפקדים שרואים את ההתקדמות שלו.
--   * כל מינוי, הוספה והסרה נרשמים ביומן הפעולות.
--
-- מה מפקד רואה: שם, מייל, מצב החשבון, והתקציר campus:dig:sum שהדפדפן של הלומד שומר בחשבון שלו
-- (שיעורים ופרקים בכל קורס, ימי הלימוד האחרונים והרצף). בלי תשובות, בלי תוצאות, בלי טלפון ובלי פרטי הרשמה.
-- אותו תקציר מוצג מעכשיו גם לאחראי קורס, לקורס שלו בלבד (campus.course_people).
--
-- המיגרציה מוסיפה שתי טבלאות וחמש פונקציות, ומגדירה מחדש חמש פונקציות קיימות עם תוספת בלבד:
--   campus.me() (החלק 'campus' עובר לפונקציית עזר, ונוספים בו commander, team, commanders),
--   campus_private.on_profile_for_courses(), campus.course_people(), campus.manage_people(), campus.admin_cancel_invite().
-- אין שינוי בטבלאות קיימות ואין מחיקת נתונים.

-- ===============================================================
-- 1. טבלאות
-- ===============================================================
create table campus.campus_commanders (
  email      text primary key check (email = lower(email) and email like '%_@_%' and char_length(email) <= 200),
  added_by   uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
comment on table campus.campus_commanders is 'מפקדים בקמפוס הדיגיטלי, לפי מייל (אפשר למנות לפני שהאדם נכנס לאתר). רק מנהל מערכת ממנה ומסיר.';

create table campus.campus_team (
  commander  text not null references campus.campus_commanders (email) on delete cascade,
  member     text not null check (member = lower(member) and member like '%_@_%' and char_length(member) <= 200),
  added_by   uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (commander, member),
  check (member <> commander)
);
create index campus_team_member_idx on campus.campus_team (member);
comment on table campus.campus_team is 'מי האנשים של כל מפקד בקמפוס הדיגיטלי, לפי מייל. המפקד מוסיף ומסיר את האנשים שלו, וגם מנהל מערכת.';

alter table campus.campus_commanders enable row level security;
alter table campus.campus_team       enable row level security;
-- בלי מדיניות קריאה או כתיבה: הדפדפן מגיע לטבלאות האלה רק דרך הפונקציות שלמטה, וכל אחת בודקת מי הקורא.
revoke all on campus.campus_commanders, campus.campus_team from public, anon, authenticated;

-- ===============================================================
-- 2. פונקציות עזר (לשרת בלבד)
-- ===============================================================

-- האם המחובר מפקד בקמפוס (חשבון מאושר שמונה)
create or replace function campus_private.is_commander()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from campus.campus_commanders c where c.email = campus_private.my_email());
$$;

-- התקציר של הקמפוס הדיגיטלי שהדפדפן של הלומד שמר בחשבון (campus:dig:sum). מוחזר רק אם הוא אובייקט קטן:
-- הערך נכתב על ידי הלומד עצמו, ולכן מי שמציג אותו לא מניח עליו דבר.
create or replace function campus_private.dig_sum(p_user uuid, out sum jsonb, out at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select case when jsonb_typeof(s.value) = 'object' and length(s.value::text) <= 16384 then s.value end, s.updated_at
    from campus.user_state s
   where s.user_id = p_user and s.key = 'campus:dig:sum';
$$;

-- פרופיל חדש, או פרופיל שאושר: מי שמחכה לו מינוי (אחראי קורס, מפקד), הזמנה לקורס או שיוך למפקד מאושר מיד,
-- וההזמנות שלו לקורסים מתממשות. זהה למיגרציה 20261220140000, בתוספת המפקדים והאנשים שלהם.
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
                     where i.email = v_email and i.accepted_at is null)
         or exists (select 1 from campus.campus_commanders c where c.email = v_email)
         or exists (select 1 from campus.campus_team t where t.member = v_email)) then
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

-- ===============================================================
-- 3. מי אני: החלק של הקמפוס עובר לפונקציית עזר, כדי שתוספת הבאה לא תצטרך להגדיר מחדש את me()
-- ===============================================================
create or replace function campus_private.me_campus(p_user uuid, p_email text, p_active boolean, p_admin boolean)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select case when p_active then jsonb_build_object(
      'owner_of', (
        select coalesce(jsonb_agg(o.course_id order by o.course_id), '[]'::jsonb)
          from campus.course_owners o
          join campus.courses k on k.course_id = o.course_id and k.retired_at is null
         where o.email = p_email),
      'hidden', (
        select coalesce(jsonb_agg(k.course_id order by k.course_id), '[]'::jsonb)
          from campus.courses k where k.retired_at is null and k.status = 'hidden'),
      'closed', (
        select coalesce(jsonb_agg(k.course_id order by k.course_id), '[]'::jsonb)
          from campus.courses k where k.retired_at is null and k.status = 'active' and k.enroll_mode <> 'open'),
      'enrolled', (
        select coalesce(jsonb_agg(e.course_id order by e.course_id), '[]'::jsonb)
          from campus.course_enrollments e where e.user_id = p_user and e.status in ('active', 'completed')),
      'inbox', case when p_admin then
          (select count(*) from campus.inquiries q where q.status = 'new')
          + (select count(*) from campus.profiles p where p.status = 'pending' and p.registered_at is not null)
        else 0 end,
      -- מפקד/ת בקמפוס: האם מוניתי, וכמה אנשים יש לי
      'commander', exists (select 1 from campus.campus_commanders c where c.email = p_email),
      'team', (select count(*) from campus.campus_team t where t.commander = p_email),
      -- שקיפות ללומד: מי המפקדים שרואים את ההתקדמות שלי (שם בלבד, ורק מי שכבר נכנס לאתר)
      'commanders', (
        select coalesce(jsonb_agg(jsonb_build_object('name', coalesce(p.full_name, p.display_name)) order by t.created_at), '[]'::jsonb)
          from campus.campus_team t
          join campus.profiles p on lower(p.email) = t.commander and p.status = 'active'
         where t.member = p_email))
    else jsonb_build_object('owner_of', '[]'::jsonb, 'hidden', '[]'::jsonb, 'closed', '[]'::jsonb, 'enrolled', '[]'::jsonb,
                            'inbox', 0, 'commander', false, 'team', 0, 'commanders', '[]'::jsonb) end;
$$;

-- זהה למיגרציה 20261220140000, חוץ מהחלק 'campus' שנבנה בפונקציית העזר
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
    'campus', campus_private.me_campus(v_uid, lower(v_p.email), v_active, v_admin)
  );
end;
$$;

-- ===============================================================
-- 4. מפקדים והאנשים שלהם
-- ===============================================================

-- מינוי או הסרה של מפקד/ת בקמפוס, לפי מייל. מנהל מערכת בלבד. הסרה מוחקת גם את רשימת האנשים של המפקד.
create or replace function campus.admin_set_commander(p_email text, p_on boolean default true)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := campus_private.clean_email(p_email);
  v_in    record;
  v_user  uuid;
  v_team  integer;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if v_email is null then
    raise exception 'invalid email' using errcode = '22023';
  end if;

  if coalesce(p_on, true) then
    if (select count(*) from campus.campus_commanders) >= 500 then
      raise exception 'too many commanders' using errcode = '54000';
    end if;
    select * into v_in from campus_private.let_in(v_email);
    if v_in.state = 'blocked' then
      raise exception 'account is blocked' using errcode = '42501';
    end if;
    insert into campus.campus_commanders (email, added_by) values (v_email, (select auth.uid()))
    on conflict (email) do nothing;
    if found then
      perform campus_private.audit('commander_added', v_in.user_id, jsonb_build_object('email', v_email));
    end if;
    return jsonb_build_object('ok', true, 'invited', v_in.state = 'invited');
  end if;

  select count(*) into v_team from campus.campus_team t where t.commander = v_email;
  delete from campus.campus_commanders c where c.email = v_email;
  if not found then
    raise exception 'not a commander' using errcode = 'P0002';
  end if;
  select p.id into v_user from campus.profiles p where lower(p.email) = v_email;
  perform campus_private.audit('commander_removed', v_user, jsonb_build_object('email', v_email, 'team', v_team));
  return jsonb_build_object('ok', true, 'invited', false);
end;
$$;

-- על איזו רשימה המחובר פועל: שלו (p_commander ריק), או של מפקד אחר כשהמחובר מנהל מערכת. שגיאה אם אין לו הרשאה.
create or replace function campus_private.team_of(p_commander text)
returns text
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_me  text := campus_private.my_email();
  v_cmd text := case when p_commander is null or btrim(p_commander) = '' then v_me else campus_private.clean_email(p_commander) end;
begin
  if (select auth.uid()) is null or v_me is null then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if v_cmd is null then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if v_cmd <> v_me and not campus_private.is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if not exists (select 1 from campus.campus_commanders c where c.email = v_cmd) then
    if v_cmd = v_me then
      raise exception 'not a commander' using errcode = '42501';
    end if;
    raise exception 'not a commander' using errcode = 'P0002';
  end if;
  return v_cmd;
end;
$$;

-- הוספת אנשים למפקד לפי רשימת מיילים (עד 200 בקריאה, עד 500 אנשים למפקד). המפקד לעצמו, או מנהל למפקד מסוים.
-- מי שכבר יש לו חשבון מצורף מיד (וחשבון ממתין מאושר). מי שעוד לא נכנס לאתר יאושר בכניסה הראשונה.
-- התשובה: שורה לכל מייל עם result: added | invited | blocked | invalid | self.
create or replace function campus.team_add(p_emails text[], p_commander text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_cmd   text := campus_private.team_of(p_commander);
  v_uid   uuid := (select auth.uid());
  v_raw   text;
  v_email text;
  v_in    record;
  v_seen  text[] := '{}';
  v_out   jsonb := '[]'::jsonb;
begin
  if p_emails is null or cardinality(p_emails) not between 1 and 200 then
    raise exception 'between 1 and 200 emails' using errcode = '22023';
  end if;
  if (select count(*) from campus.campus_team t where t.commander = v_cmd) + cardinality(p_emails) > 500 then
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
    if v_email = v_cmd then
      v_out := v_out || jsonb_build_object('email', v_email, 'result', 'self');
      continue;
    end if;
    select * into v_in from campus_private.let_in(v_email);
    if v_in.state = 'blocked' then
      v_out := v_out || jsonb_build_object('email', v_email, 'result', 'blocked');
      continue;
    end if;
    insert into campus.campus_team (commander, member, added_by) values (v_cmd, v_email, v_uid)
    on conflict (commander, member) do nothing;
    if found then
      perform campus_private.audit('team_added', v_in.user_id, jsonb_build_object('commander', v_cmd, 'email', v_email));
    end if;
    v_out := v_out || jsonb_build_object('email', v_email, 'result', case when v_in.user_id is not null then 'added' else 'invited' end);
  end loop;
  return jsonb_build_object('commander', v_cmd, 'results', v_out);
end;
$$;

-- הסרת אדם מהרשימה של מפקד. המפקד לעצמו, או מנהל למפקד מסוים. החשבון של האדם לא משתנה.
create or replace function campus.team_remove(p_email text, p_commander text default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_cmd   text := campus_private.team_of(p_commander);
  v_email text := campus_private.clean_email(p_email);
  v_user  uuid;
begin
  if v_email is null then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  delete from campus.campus_team t where t.commander = v_cmd and t.member = v_email;
  if not found then
    raise exception 'not in the team' using errcode = 'P0002';
  end if;
  select p.id into v_user from campus.profiles p where lower(p.email) = v_email;
  perform campus_private.audit('team_removed', v_user, jsonb_build_object('commander', v_cmd, 'email', v_email));
  return jsonb_build_object('ok', true);
end;
$$;

-- האנשים של מפקד, עם ההתקדמות שלהם בקורסים הדיגיטליים. המפקד לעצמו, או מנהל למפקד מסוים.
-- לכל אדם: שם, מייל, מצב החשבון, והתקציר שנשמר בחשבון שלו. לא טלפון ולא פרטי הרשמה.
create or replace function campus.my_team(p_commander text default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_cmd text := campus_private.team_of(p_commander);
begin
  return jsonb_build_object(
    'commander', (
      select jsonb_build_object('email', v_cmd, 'name', coalesce(p.full_name, p.display_name), 'joined', p.id is not null)
        from (select 1) one left join campus.profiles p on lower(p.email) = v_cmd),
    'mine', v_cmd = campus_private.my_email(),
    'can_admin', campus_private.is_admin(),
    'people', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'email', t.member, 'name', coalesce(p.full_name, p.display_name),
               'state', case when p.id is null then 'invited' else p.status end,
               'added_at', t.created_at,
               'sum', case when p.status = 'active' then d.sum end,
               'sum_at', case when p.status = 'active' then d.at end)
               order by (p.id is null), coalesce(p.full_name, p.display_name, t.member), t.member), '[]'::jsonb)
        from campus.campus_team t
        left join campus.profiles p on lower(p.email) = t.member
        left join lateral campus_private.dig_sum(p.id) d on true
       where t.commander = v_cmd)
  );
end;
$$;

-- ===============================================================
-- 5. אחראי קורס רואה את ההתקדמות של הלומדים שלו בקורס
--    זהה למיגרציה 20261220140000, בתוספת dig (התקציר של הלומד לקורס הזה) ו-dig_at לכל לומד.
-- ===============================================================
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
                   'topics_passed', coalesce(g.passed, 0),
                   'dig', case when jsonb_typeof(d.sum -> 'c') = 'object' then d.sum -> 'c' -> c.course_id end,
                   'dig_at', d.at) as item,
                 case e.status when 'requested' then 0 when 'active' then 1 when 'completed' then 2 else 3 end as ord,
                 coalesce(e.last_activity_at, e.started_at) as at
            from campus.course_enrollments e
            join campus.profiles p on p.id = e.user_id
            left join lateral campus_private.dig_sum(e.user_id) d on true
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
-- 6. אנשים והרשאות: התמונה של מנהל המערכת, עם המפקדים
--    זהה למיגרציה 20261220140000, בתוספת: לכל חשבון commander, team ו-commanders; ברשימת המוזמנים commander ו-team_of;
--    ורשימה חדשה 'commanders' של כל המפקדים עם מספר האנשים של כל אחד.
-- ===============================================================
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
               'commander', exists (select 1 from campus.campus_commanders c where c.email = lower(p.email)),
               'team', (select count(*) from campus.campus_team t where t.commander = lower(p.email)),
               'commanders', (select coalesce(jsonb_agg(t.commander order by t.commander), '[]'::jsonb)
                                from campus.campus_team t where t.member = lower(p.email)),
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
               'commander', exists (select 1 from campus.campus_commanders c where c.email = w.email),
               'team_of', (select coalesce(jsonb_agg(t.commander order by t.commander), '[]'::jsonb)
                             from campus.campus_team t where t.member = w.email),
               'courses', (select coalesce(jsonb_agg(ci.course_id order by ci.course_id), '[]'::jsonb)
                             from campus.course_invites ci where ci.email = w.email and ci.accepted_at is null))
               order by w.at desc), '[]'::jsonb)
        from (
          select u.email, min(u.at) as at
            from (select i.email, i.created_at as at from campus.invites i where i.accepted_at is null
                  union all
                  select o.email, o.created_at from campus.course_owners o
                  union all
                  select ci.email, ci.created_at from campus.course_invites ci where ci.accepted_at is null
                  union all
                  select c.email, c.created_at from campus.campus_commanders c
                  union all
                  select t.member, t.created_at from campus.campus_team t) u
           where not exists (select 1 from campus.profiles p where lower(p.email) = u.email)
           group by u.email) w),
    'commanders', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'email', c.email, 'name', coalesce(p.full_name, p.display_name), 'joined', p.id is not null,
               'people', (select count(*) from campus.campus_team t where t.commander = c.email),
               'created_at', c.created_at)
               order by coalesce(p.full_name, p.display_name, c.email), c.email), '[]'::jsonb)
        from campus.campus_commanders c
        left join campus.profiles p on lower(p.email) = c.email)
  );
end;
$$;

-- ביטול כל מה שמחכה למייל שעוד לא נכנס לאתר: אישור מראש, הזמנות לקורסים, מינוי כאחראי, מינוי כמפקד ושיוך למפקד.
-- מנהל מערכת בלבד. זהה למיגרציה 20261220140000, בתוספת שתי הטבלאות של המפקדים.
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
  delete from campus.campus_team t where t.member = v_email;
  get diagnostics k = row_count; n := n + k;
  delete from campus.campus_commanders c where c.email = v_email;                    -- עם רשימת האנשים שלו
  get diagnostics k = row_count; n := n + k;
  if n = 0 then
    raise exception 'invite not found' using errcode = 'P0002';
  end if;
  perform campus_private.audit('invite_cancelled', null, jsonb_build_object('email', v_email, 'rows', n));
  return jsonb_build_object('ok', true, 'removed', n);
end;
$$;

-- ===============================================================
-- 7. הרשאות הפעלה: פונקציות העזר לשרת בלבד. הפונקציות ב-campus למשתמש מחובר, וכל אחת בודקת מי הקורא.
-- ===============================================================
do $$
declare
  f record;
begin
  for f in
    select p.oid::regprocedure as sig, n.nspname
      from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace
     where (n.nspname = 'campus_private'
            and p.proname in ('is_commander', 'dig_sum', 'on_profile_for_courses', 'me_campus', 'team_of'))
        or (n.nspname = 'campus'
            and p.proname in ('me', 'admin_set_commander', 'team_add', 'team_remove', 'my_team',
                              'course_people', 'manage_people', 'admin_cancel_invite'))
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.sig);
    if f.nspname = 'campus' then
      execute format('grant execute on function %s to authenticated, service_role', f.sig);
    end if;
  end loop;
end $$;
