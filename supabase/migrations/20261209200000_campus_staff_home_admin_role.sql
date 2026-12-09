-- מערכת המפקדים: מנהל שרשום גם בסגל של מחזור (למשל מפקדת הקורס שהיא גם מפקדת אישית של כמה חניכים)
-- קיבל במסך הבית את התפקיד מהסגל ולא "מנהל", ולכן לא ראה במסך את הבקשות ואת המסכים של הסגל הבכיר.
-- ההרשאות בבסיס הנתונים עצמו לא השתנו: campus_private.staff_role() כבר מחזירה 'admin' למנהל.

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
               case when v_admin then 'admin' else r.role end as role,
               jsonb_build_object(
                 'on', c.attendance_on, 'since', c.attendance_since, 'days', c.checkin_days,
                 'from', to_char(c.checkin_from, 'HH24:MI'), 'until', to_char(c.checkin_until, 'HH24:MI'),
                 'late_until', to_char(c.late_until, 'HH24:MI'),
                 'state', campus_private.checkin_state(c.id),
                 'area_set', g.cohort_id is not null, 'radius_m', g.radius_m, 'area_set_at', g.set_at) as attendance,
               (select count(*) from campus.enrollments e where e.cohort_id = c.id and e.status = 'requested'
                   and case when v_admin then 'admin' else r.role end in ('admin', 'lead')) as requested,
               (select count(*) from campus.enrollments e where e.cohort_id = c.id and e.status = 'approved'
                   and (case when v_admin then 'admin' else r.role end in ('admin', 'lead') or e.commander_id = v_uid)) as trainees
        from campus.cohorts c
        left join campus.course_staff r on r.cohort_id = c.id and r.user_id = v_uid
        left join campus_private.geofences g on g.cohort_id = c.id
        where v_admin or r.user_id is not null
      ) x)
  );
end;
$$;
