-- בקשת הצטרפות עם תפקיד: חניך/ה, מפקד/ת אישי/ת, מרצה או מפקד/ת בכיר/ה
--
-- מי שמבקש/ת להצטרף לקורס הפרונטלי בוחר/ת עכשיו בטופס את התפקיד שלו/ה בקורס.
--   * חניך/ה (trainee): כמו עד היום. סגל בכיר או מנהל מאשרים, והחניך נכנס לרשימת החניכים.
--   * מפקד/ת אישי/ת (commander), מפקד/ת בכיר/ה (lead), מרצה (lecturer): בקשה להצטרף לסגל.
--     רק מנהל (profiles.role = 'admin', יהלי ויעל) מאשר אותה, כי סגל רואה מידע אישי של חיילים.
--     באישור, האדם נכנס לסגל המחזור (course_staff) והבקשה מסומנת 'staff' ("צורף/ה לסגל"),
--     כך שהוא לא נספר בשום מקום כחניך.
--   * מנהל וסגל בכיר יכולים לתקן את התפקיד של בקשה לפני ההחלטה (למשל חניך שבחר "מפקד" בטעות).
--
-- תפקיד חדש בסגל: מרצה (lecturer). מרצה שייך לקורס: רואה את לוח הזמנים ואת חומרי הקורס,
-- אבל לא רואה שום מידע על חניכים ולא נכנס למערכת המפקדים. לכן is_staff() ו-staff_role()
-- מתעלמות ממנו, והוא לא מופיע ברשימת המפקדים האישיים שאפשר להצמיד אליהם חניכים.

-- ---------------------------------------------------------------
-- טבלאות
-- ---------------------------------------------------------------
alter table campus.enrollments
  add column requested_role text not null default 'trainee'
    check (requested_role in ('trainee', 'commander', 'lecturer', 'lead'));
comment on column campus.enrollments.requested_role is
  'התפקיד שהמבקש/ת בחר/ה: trainee, commander, lecturer, lead. מנהל או סגל בכיר יכולים לתקן לפני ההחלטה.';

-- 'staff' = בקשה לתפקיד סגל שאושרה. התפקיד עצמו נשמר ב-course_staff.
alter table campus.enrollments drop constraint enrollments_status_check;
alter table campus.enrollments add constraint enrollments_status_check
  check (status in ('requested', 'approved', 'rejected', 'withdrawn', 'removed', 'staff'));

alter table campus.course_staff drop constraint course_staff_role_check;
alter table campus.course_staff add constraint course_staff_role_check
  check (role in ('lead', 'commander', 'lecturer'));
comment on table campus.course_staff is 'סגל של מחזור. lead: רואה את כל חניכי המחזור ומאשר בקשות. commander: מפקד אישי, רואה רק את החניכים שהוצמדו אליו. lecturer: מרצה, רואה את לוח הזמנים וחומרי הקורס, בלי מידע על חניכים.';

alter table campus.invites drop constraint invites_staff_role_check;
alter table campus.invites add constraint invites_staff_role_check
  check (staff_role is null or staff_role in ('lead', 'commander', 'lecturer'));

-- ---------------------------------------------------------------
-- פונקציות הרשאה: מרצה אינו "סגל" לעניין מידע על חניכים
-- ---------------------------------------------------------------
create or replace function campus_private.is_staff()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from campus.profiles p
    where p.id = (select auth.uid()) and p.status = 'active'
      and (p.role = 'admin'
           or exists (select 1 from campus.course_staff s where s.user_id = p.id and s.role in ('lead', 'commander')))
  );
$$;

create or replace function campus_private.staff_role(p_cohort uuid)
returns text
language sql stable security definer set search_path = ''
as $$
  select case
    when campus_private.is_admin() then 'admin'
    else (select s.role
            from campus.course_staff s
            join campus.profiles p on p.id = s.user_id and p.status = 'active'
           where s.cohort_id = p_cohort and s.user_id = (select auth.uid()) and s.role in ('lead', 'commander'))
  end;
$$;

-- ---------------------------------------------------------------
-- האזור האישי: התפקיד המבוקש מוצג למבקש/ת
-- ---------------------------------------------------------------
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
       where s.user_id = v_uid) else '[]'::jsonb end
  );
end;
$$;

-- ---------------------------------------------------------------
-- שליחת בקשה עם תפקיד. p_role null = משאירים את התפקיד שכבר נבחר (חניך/ה בבקשה חדשה).
-- לתפקידי סגל שדות הטופס לא חובה (הם נבנו לחניכים), ואין הסכמה לבדיקת מיקום.
-- ---------------------------------------------------------------
create or replace function campus.request_enrollment(p_cohort uuid, p_answers jsonb, p_location_consent boolean, p_role text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_uid     uuid := (select auth.uid());
  v_p       campus.profiles%rowtype;
  v_c       campus.cohorts%rowtype;
  v_e       campus.enrollments%rowtype;
  v_role    text;
  v_form    jsonb;
  v_consent boolean;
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
  v_role := coalesce(nullif(btrim(p_role), ''), v_e.requested_role, 'trainee');
  if v_role not in ('trainee', 'commander', 'lecturer', 'lead') then
    raise exception 'invalid role' using errcode = '22023';
  end if;
  if v_e.id is null and not v_c.accepting then
    raise exception 'this course is not accepting requests' using errcode = '42501';
  end if;
  if v_e.status = 'removed' then
    raise exception 'the course staff closed this enrollment' using errcode = '42501';
  end if;
  if v_e.status = 'staff' then
    raise exception 'already on the course staff' using errcode = '22023';
  end if;
  if v_e.status = 'approved' and v_role <> v_e.requested_role then
    raise exception 'the role of an approved request is changed by the course staff' using errcode = '22023';
  end if;
  if v_e.id is null and (select count(*) from campus.enrollments e where e.user_id = v_uid) >= 5 then
    raise exception 'too many requests' using errcode = '54000';
  end if;

  v_form := campus_private.setting('form:enroll', '[]'::jsonb);
  if v_role <> 'trainee' and jsonb_typeof(v_form) = 'array' then
    v_form := (select coalesce(jsonb_agg(f - 'required'), '[]'::jsonb) from jsonb_array_elements(v_form) f);
  end if;
  v_answers := campus_private.clean_answers(v_form, p_answers);
  v_consent := coalesce(p_location_consent, false) and v_role = 'trainee';

  if v_e.id is null then
    insert into campus.enrollments (user_id, cohort_id, answers, location_consent_at, requested_role)
    values (v_uid, p_cohort, v_answers, case when v_consent then now() end, v_role);
    perform campus_private.audit('enrollment_requested', v_uid, jsonb_build_object('cohort', p_cohort, 'role', v_role));
  else
    -- חניך מאושר משלים או מתקן פרטים בלי לחזור לתור. בקשה שנדחתה או בוטלה חוזרת להמתנה.
    update campus.enrollments
       set answers = v_answers,
           requested_role = v_role,
           status = case when status = 'approved' then 'approved' else 'requested' end,
           location_consent_at = case when v_consent then coalesce(location_consent_at, now()) end,
           updated_at = now()
     where id = v_e.id;
    if v_e.status <> 'approved' and v_e.status <> 'requested' then
      perform campus_private.audit('enrollment_requested', v_uid, jsonb_build_object('cohort', p_cohort, 'role', v_role, 'again', true));
    elsif v_e.requested_role <> v_role then
      perform campus_private.audit('request_role_changed', v_uid,
        jsonb_build_object('enrollment', v_e.id, 'from', v_e.requested_role, 'to', v_role, 'by', 'self'));
    end if;
  end if;
  return campus.me();
end;
$$;

-- הגרסה הישנה (בלי תפקיד) נשארת לאתר שעוד לא התעדכן: משאירה את התפקיד שכבר נבחר
create or replace function campus.request_enrollment(p_cohort uuid, p_answers jsonb default '{}'::jsonb,
                                                     p_location_consent boolean default false)
returns jsonb
language sql security definer set search_path = ''
as $$
  select campus.request_enrollment(p_cohort, p_answers, p_location_consent, null::text);
$$;

-- ---------------------------------------------------------------
-- שורת בקשה/חניך במערכת המפקדים: עם התפקיד המבוקש
-- ---------------------------------------------------------------
create or replace function campus_private.trainee_row(p_e campus.enrollments, p_today date)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'enrollment_id', p_e.id, 'user_id', p_e.user_id, 'status', p_e.status, 'requested_role', p_e.requested_role,
    'staff_role', case when p_e.status = 'staff' then (
        select s.role from campus.course_staff s where s.cohort_id = p_e.cohort_id and s.user_id = p_e.user_id) end,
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

-- ---------------------------------------------------------------
-- תיקון התפקיד של בקשה לפני ההחלטה (מנהל או סגל בכיר)
-- ---------------------------------------------------------------
create or replace function campus.staff_set_request_role(p_enrollment uuid, p_role text)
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
  if p_role is null or p_role not in ('trainee', 'commander', 'lecturer', 'lead') then
    raise exception 'invalid role' using errcode = '22023';
  end if;
  if v_e.status not in ('requested', 'rejected') then
    raise exception 'only a request that waits for a decision can change role' using errcode = '22023';
  end if;
  if p_role = v_e.requested_role then
    return jsonb_build_object('ok', true);
  end if;
  update campus.enrollments
     set requested_role = p_role,
         -- בדיקת מיקום שייכת רק לחניכים
         location_consent_at = case when p_role = 'trainee' then location_consent_at end,
         updated_at = now()
   where id = p_enrollment;
  perform campus_private.audit('request_role_changed', v_e.user_id,
    jsonb_build_object('enrollment', p_enrollment, 'from', v_e.requested_role, 'to', p_role));
  return jsonb_build_object('ok', true);
end;
$$;

-- ---------------------------------------------------------------
-- החלטה על בקשה. חניך/ה: מנהל או סגל בכיר. תפקיד סגל: רק מנהל מאשר.
-- ---------------------------------------------------------------
create or replace function campus.staff_decide(p_enrollment uuid, p_approve boolean, p_note text default null,
                                               p_commander uuid default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_e    campus.enrollments%rowtype;
  v_role text;
begin
  select * into v_e from campus.enrollments e where e.id = p_enrollment for update;
  v_role := campus_private.staff_role(v_e.cohort_id);
  if v_e.id is null or coalesce(v_role, '') not in ('admin', 'lead') then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if v_e.status not in ('requested', 'rejected') then
    raise exception 'this request is not waiting for a decision' using errcode = '22023';
  end if;

  if v_e.requested_role <> 'trainee' then
    if p_approve and v_role <> 'admin' then
      raise exception 'only an admin approves a request to join the course staff' using errcode = '42501';
    end if;
    if p_approve then
      insert into campus.course_staff (cohort_id, user_id, role, added_by)
      values (v_e.cohort_id, v_e.user_id, v_e.requested_role, (select auth.uid()))
      on conflict (cohort_id, user_id) do update set role = excluded.role;
    end if;
    update campus.enrollments
       set status = case when p_approve then 'staff' else 'rejected' end,
           commander_id = null, location_consent_at = null,
           decided_by = (select auth.uid()), decided_at = now(),
           decision_note = nullif(left(btrim(coalesce(p_note, '')), 300), ''),
           updated_at = now()
     where id = p_enrollment;
    perform campus_private.audit(case when p_approve then 'staff_request_approved' else 'enrollment_rejected' end,
                                 v_e.user_id, jsonb_build_object('enrollment', p_enrollment, 'cohort', v_e.cohort_id,
                                                                 'role', v_e.requested_role));
    return jsonb_build_object('ok', true);
  end if;

  if p_approve and p_commander is not null
     and not exists (select 1 from campus.course_staff s where s.cohort_id = v_e.cohort_id and s.user_id = p_commander
                       and s.role in ('lead', 'commander')) then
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

-- הצמדת חניך למפקד אישי: רק מפקד או סגל בכיר, לא מרצה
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
     and not exists (select 1 from campus.course_staff s where s.cohort_id = v_e.cohort_id and s.user_id = p_commander
                       and s.role in ('lead', 'commander')) then
    raise exception 'the commander is not on this course staff' using errcode = '22023';
  end if;
  update campus.enrollments set commander_id = p_commander, updated_at = now() where id = p_enrollment;
  perform campus_private.audit('commander_assigned', v_e.user_id,
    jsonb_build_object('enrollment', p_enrollment, 'commander', jsonb_build_array(v_e.commander_id, p_commander)));
  return jsonb_build_object('ok', true);
end;
$$;

-- רשימת החניכים: ברשימת המפקדים להצמדה אין מרצים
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
       where s.cohort_id = p_cohort and s.role in ('lead', 'commander')) else '[]'::jsonb end
  );
end;
$$;

-- הוצאה מהקורס והחזרה: בקשת סגל שהוסרה חוזרת לתור הבקשות, לא לרשימת החניכים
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
    update campus.enrollments
       set status = case when requested_role = 'trainee' then 'approved' else 'requested' end,
           decided_by = (select auth.uid()), decided_at = now(),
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

-- ---------------------------------------------------------------
-- ניהול הסגל: גם מרצים
-- ---------------------------------------------------------------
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
  if p_role is null or p_role not in ('lead', 'commander', 'lecturer') or v_email not like '%_@_%._%' or char_length(v_email) > 200
     or not exists (select 1 from campus.cohorts c where c.id = p_cohort) then
    raise exception 'invalid staff details' using errcode = '22023';
  end if;
  select p.id into v_user from campus.profiles p where lower(p.email) = v_email;
  if v_user is not null then
    insert into campus.course_staff (cohort_id, user_id, role, added_by)
    values (p_cohort, v_user, p_role, (select auth.uid()))
    on conflict (cohort_id, user_id) do update set role = excluded.role;
    -- מרצה לא מפקד על חניכים: מי שהוצמדו אליו משתחררים
    if p_role = 'lecturer' then
      update campus.enrollments set commander_id = null, updated_at = now()
       where cohort_id = p_cohort and commander_id = v_user;
    end if;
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

-- הסרה מהסגל: גם בקשת הסגל שאושרה נסגרת, כדי שהיא לא תיראה כאילו האדם עדיין בסגל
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
    update campus.enrollments set status = 'removed', decided_by = (select auth.uid()), decided_at = now(), updated_at = now()
     where cohort_id = p_cohort and user_id = p_user and status = 'staff';
    perform campus_private.audit('staff_removed', p_user, jsonb_build_object('cohort', p_cohort));
  end if;
  if p_email is not null then
    delete from campus.invites i
     where i.email = lower(btrim(p_email)) and i.cohort_id = p_cohort and i.staff_role is not null and i.accepted_at is null;
  end if;
  return jsonb_build_object('ok', true);
end;
$$;

-- הרשאות הפעלה לפונקציות החדשות (רק למחוברים; הבדיקות במסד הנתונים עצמו)
revoke execute on function campus.request_enrollment(uuid, jsonb, boolean, text), campus.staff_set_request_role(uuid, text)
  from public, anon;
grant execute on function campus.request_enrollment(uuid, jsonb, boolean, text), campus.staff_set_request_role(uuid, text)
  to authenticated, service_role;

comment on function campus.request_enrollment(uuid, jsonb, boolean, text) is
  'בקשת הצטרפות לקורס פרונטלי עם תפקיד (trainee, commander, lecturer, lead). לתפקידי סגל השדות לא חובה ואין בדיקת מיקום.';
comment on function campus.staff_set_request_role(uuid, text) is
  'מנהל או סגל בכיר מתקנים את התפקיד של בקשה שעוד לא הוחלטה. בקשה לתפקיד סגל מאשר רק מנהל.';
