-- קמפוס חלל: מבחנים בשליטת הסגל (בקשת המשתמשת, 20.12). docs/practice-exams.md, "מבחנים בשליטת הסגל".
--
-- בקורס שבו courses.settings.exam_control = true, מבחן פרק ומבחן חלק נעולים לחניך עד שהסגל פותח אותם למחזור שלו,
-- בחלון זמן (פתיחה וסגירה). בכל חלון כל חניך נבחן פעם אחת. מועד ב: הסגל נותן לחניך עוד ניסיון אחד, בחלון משלו.
-- הכול נאכף ב-campus.attempt_start, ולכן זה חל רק על מבחן שנבדק בשרת (settings.grading של אותו סוג = server).
-- מבחני התרגול של הנושאים לא נעולים.
--
-- מי: פתיחה, שינוי וסגירה של מבחן למחזור: מנהל או מפקד בכיר (lead) של המחזור. מועד ב: גם המפקד האישי של החניך.
-- הסגל עצמו ומנהלים לא נעולים ולא נספרים: נכנסים למבחן בכל עת, כדי לראות אותו.
-- מי שלא חניך מאושר באף מחזור של הקורס (לומד בקמפוס הדיגיטלי) לא נעול: אצלו זה מבחן תרגול.
-- פתיחה מחדש (שעת פתיחה חדשה) נותנת לכל המחזור ניסיון חדש: הניסיונות נספרים מתחילת החלון הנוכחי.
-- מועד ב ניתן גם למי שהחלון נסגר בלי שנבחן (למשל היה חולה). מועד ב שלא נוצל ונסגר: אפשר לתת חדש.

-- ===============================================================
-- 1. טבלאות (נעולות, רק דרך הפונקציות למטה)
-- ===============================================================
create table campus.exam_windows (
  cohort_id     uuid not null references campus.cohorts (id) on delete cascade,
  course_id     text not null,
  assessment_id text not null,
  opens_at      timestamptz not null,
  closes_at     timestamptz not null,
  set_by        uuid,
  updated_at    timestamptz not null default now(),
  primary key (cohort_id, assessment_id),
  foreign key (course_id, assessment_id) references campus.course_assessments (course_id, assessment_id) on delete cascade,
  check (closes_at > opens_at)
);
comment on table campus.exam_windows is 'חלון הזמן שבו מבחן פרק או מבחן חלק פתוח לחניכי מחזור (רק בקורס עם settings.exam_control).';

create table campus.exam_retakes (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references auth.users (id) on delete cascade,
  cohort_id     uuid not null references campus.cohorts (id) on delete cascade,
  course_id     text not null,
  assessment_id text not null,
  reason        text check (reason is null or char_length(reason) <= 300),
  opens_at      timestamptz not null default now(),
  closes_at     timestamptz not null,
  granted_by    uuid,
  granted_at    timestamptz not null default now(),
  revoked_at    timestamptz,
  revoked_by    uuid,
  foreign key (course_id, assessment_id) references campus.course_assessments (course_id, assessment_id) on delete cascade,
  check (closes_at > opens_at)
);
create index exam_retakes_user_idx on campus.exam_retakes (user_id, assessment_id);
comment on table campus.exam_retakes is 'מועד ב: ניסיון נוסף אחד במבחן, שהסגל נתן לחניך, בחלון משלו.';

alter table campus.exam_windows enable row level security;
alter table campus.exam_retakes enable row level security;
revoke all on campus.exam_windows, campus.exam_retakes from public, anon, authenticated;

-- ===============================================================
-- 2. המצב של מבחן לחניך
-- ===============================================================
create or replace function campus_private.exam_control(p_course text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce((select jsonb_typeof(c.settings -> 'exam_control') = 'boolean' and (c.settings ->> 'exam_control')::boolean
                     from campus.courses c where c.course_id = p_course), false);
$$;

-- האם המשתמש הוא סגל של מחזור כלשהו של הקורס, או מנהל: הוא לא נעול ולא נספר
create or replace function campus_private.exam_staff(p_user uuid, p_course text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from campus.profiles p where p.id = p_user and p.status = 'active' and p.role = 'admin')
      or exists (select 1 from campus.course_staff s join campus.cohorts c on c.id = s.cohort_id
                  where s.user_id = p_user and c.course_id = p_course and s.role in ('lead', 'commander'));
$$;

-- המצב של מבחן אחד לחניך אחד ברגע הזה:
--   free       לא בשליטת הסגל (מבחן תרגול של נושא, קורס בלי exam_control, או שהמשתמש סגל)
--   locked     הסגל עוד לא פתח אותו למחזור
--   scheduled  נקבע, ייפתח ב-opens_at
--   open       פתוח עכשיו, ועוד לא נבחן
--   closed     החלון נסגר והוא לא נבחן (או שמועד ב שלו נסגר בלי שנבחן בו)
--   used       נבחן בחלון (או במועד ב האחרון שקיבל)
--   retake     מועד ב פתוח עכשיו
--   retake_scheduled  מועד ב נקבע לזמן מאוחר יותר
create or replace function campus_private.exam_gate(p_user uuid, p_assessment text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  x       campus.course_assessments%rowtype;
  w       campus.exam_windows%rowtype;
  r       campus.exam_retakes%rowtype;
  v_used  integer;
  v_extra integer;
  v_state text;
begin
  select * into x from campus.course_assessments ca where ca.assessment_id = p_assessment and ca.retired_at is null;
  if not found or x.kind not in ('unit_exam', 'part_exam') or not campus_private.exam_control(x.course_id)
     or campus_private.exam_staff(p_user, x.course_id) then
    return jsonb_build_object('state', 'free');
  end if;
  -- הנעילה שייכת למחזור הפרונטלי: מי שלא חניך מאושר באף מחזור של הקורס (לומד בקמפוס הדיגיטלי) מתרגל בחופשיות
  if not exists (select 1 from campus.enrollments e join campus.cohorts c on c.id = e.cohort_id
                  where e.user_id = p_user and e.status = 'approved' and c.course_id = x.course_id) then
    return jsonb_build_object('state', 'free');
  end if;

  select ew.* into w
    from campus.exam_windows ew
    join campus.enrollments e on e.cohort_id = ew.cohort_id and e.user_id = p_user and e.status = 'approved'
   where ew.assessment_id = x.assessment_id
   order by ew.opens_at desc limit 1;
  if not found then
    return jsonb_build_object('state', 'locked', 'used', 0, 'allowed', 1);
  end if;

  select count(*) into v_used from campus.assessment_attempts a
   where a.user_id = p_user and a.assessment_id = x.assessment_id and a.graded_by = 'server' and a.started_at >= w.opens_at;
  select count(*) into v_extra from campus.exam_retakes er
   where er.user_id = p_user and er.assessment_id = x.assessment_id and er.revoked_at is null and er.granted_at >= w.opens_at;
  -- מועד ב (האחרון שניתן בחלון הזה) קובע: ניסיון אחד בחלון שלו, ונוצל כשהתחיל ניסיון אחרי שניתן
  select er.* into r from campus.exam_retakes er
   where er.user_id = p_user and er.assessment_id = x.assessment_id and er.revoked_at is null and er.granted_at >= w.opens_at
   order by er.granted_at desc, er.id desc limit 1;
  if found then
    if exists (select 1 from campus.assessment_attempts a where a.user_id = p_user and a.assessment_id = x.assessment_id
                  and a.graded_by = 'server' and a.started_at >= r.granted_at) then
      v_state := 'used';
    else
      v_state := case when now() < r.opens_at then 'retake_scheduled' when now() < r.closes_at then 'retake' else 'closed' end;
    end if;
    return jsonb_build_object('state', v_state, 'used', v_used, 'allowed', 1 + v_extra, 'opens_at', r.opens_at, 'closes_at', r.closes_at);
  end if;
  -- בלי מועד ב: ניסיון אחד בחלון של המחזור
  if v_used > 0 then
    v_state := 'used';
  else
    v_state := case when now() < w.opens_at then 'scheduled' when now() < w.closes_at then 'open' else 'closed' end;
  end if;
  return jsonb_build_object('state', v_state, 'used', v_used, 'allowed', 1, 'opens_at', w.opens_at, 'closes_at', w.closes_at);
end;
$$;

-- ===============================================================
-- 3. התחלת מבחן: כמו קודם, ועכשיו גם בודקת שהמבחן פתוח לחניך ושיש לו ניסיון
-- ===============================================================
create or replace function campus.attempt_start(p_assessment text, p_restart boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_user  uuid := (select auth.uid());
  x       campus.course_assessments%rowtype;
  v_open  campus.assessment_attempts%rowtype;
  v_items jsonb;
  v_id    bigint;
  v_today integer;
  v_gate  jsonb;
begin
  if v_user is null then
    raise exception 'not_signed_in' using errcode = '42501';
  end if;
  if not campus_private.is_active() then
    raise exception 'not_active' using errcode = '42501';
  end if;
  select * into x from campus.course_assessments ca where ca.assessment_id = p_assessment and ca.retired_at is null;
  if not found or not exists (select 1 from campus.courses c where c.course_id = x.course_id and c.retired_at is null
                                                                and (c.status = 'active' or campus_private.is_staff())) then
    raise exception 'unknown_assessment' using errcode = 'P0002';
  end if;

  perform campus_private.attempt_sweep(v_user, p_assessment);
  select * into v_open from campus.assessment_attempts a
   where a.user_id = v_user and a.assessment_id = p_assessment and a.graded_by = 'server' and a.status = 'started'
   for update;
  if found then
    if x.kind = 'topic_quiz' and p_restart then
      update campus.assessment_attempts set status = 'expired' where id = v_open.id;
    else
      -- ניסיון שכבר התחיל ממשיך עד הזמן שלו, גם אם החלון נסגר בינתיים
      return campus_private.attempt_view(v_open.id) || jsonb_build_object('resumed', true, 'title', x.title, 'minutes', x.minutes);
    end if;
  end if;

  -- מבחן בשליטת הסגל: רק כשהוא פתוח לחניך ויש לו ניסיון
  v_gate := campus_private.exam_gate(v_user, p_assessment);
  if v_gate ->> 'state' not in ('free', 'open', 'retake') then
    raise exception 'exam_%', v_gate ->> 'state' using errcode = '42501';
  end if;

  -- תקרת הצפה: לומד אמיתי לא מתחיל יותר מ-200 ניסיונות ביום
  select count(*) into v_today from campus.assessment_attempts a
   where a.user_id = v_user and a.graded_by = 'server' and a.created_at > now() - interval '1 day';
  if v_today >= 200 then
    raise exception 'too_many_attempts' using errcode = '54000';
  end if;

  v_items := campus_private.attempt_pick(x);
  if jsonb_array_length(v_items) = 0 then
    raise exception 'no_items' using errcode = 'P0002';
  end if;
  insert into campus.assessment_attempts (user_id, course_id, assessment_id, kind, unit_id, topic_id, attempt_key,
    status, graded_by, engine, item_ids, started_at, expires_at, day, total, pass_mark)
  values (v_user, x.course_id, x.assessment_id, x.kind, x.unit_id, x.topic_id, 'srv:' || gen_random_uuid(),
    'started', 'server', 'server', array(select i ->> 'id' from jsonb_array_elements(v_items) i), now(),
    case when x.minutes is not null and x.kind <> 'topic_quiz' then now() + make_interval(mins => x.minutes) end,
    campus_private.lm_today(), jsonb_array_length(v_items), x.pass_mark)
  returning id into v_id;
  insert into campus_private.attempt_serve (attempt_id, items) values (v_id, v_items);
  return campus_private.attempt_view(v_id) || jsonb_build_object('resumed', false, 'title', x.title, 'minutes', x.minutes);
end;
$$;

-- ===============================================================
-- 4. מה החניך רואה: כל מבחני הפרק והחלק של הקורס, המצב שלו בכל אחד והתוצאה מהשרת
-- ===============================================================
create or replace function campus.my_exams(p_course text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_user uuid := (select auth.uid());
begin
  if v_user is null then
    raise exception 'not_signed_in' using errcode = '42501';
  end if;
  if not campus_private.is_active() then
    raise exception 'not_active' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'course', p_course,
    'control', campus_private.exam_control(p_course),
    'grading', campus.grading_mode(p_course),
    'staff', campus_private.exam_staff(v_user, p_course),
    'exams', coalesce((
      select jsonb_agg(campus_private.exam_gate(v_user, ca.assessment_id) || jsonb_build_object(
               'assessment', ca.assessment_id, 'kind', ca.kind, 'unit', ca.unit_id, 'part', ca.part_id, 'title', ca.title,
               'items', ca.items, 'minutes', ca.minutes, 'pass_mark', ca.pass_mark,
               'in_progress', exists (select 1 from campus.assessment_attempts a where a.user_id = v_user and a.assessment_id = ca.assessment_id
                                         and a.graded_by = 'server' and a.status = 'started' and (a.expires_at is null or a.expires_at > now())),
               'last', (select jsonb_build_object('score', a.score, 'passed', a.passed, 'at', a.submitted_at)
                          from campus.assessment_attempts a
                         where a.user_id = v_user and a.assessment_id = ca.assessment_id and a.graded_by = 'server'
                           and a.status = 'submitted' and a.score is not null
                         order by a.submitted_at desc limit 1),
               'best', (select max(a.score) from campus.assessment_attempts a
                         where a.user_id = v_user and a.assessment_id = ca.assessment_id and a.graded_by = 'server'
                           and a.status = 'submitted'))
             order by ca.kind <> 'unit_exam', ca.position)
        from campus.course_assessments ca
       where ca.course_id = p_course and ca.kind in ('unit_exam', 'part_exam') and ca.retired_at is null), '[]'::jsonb));
end;
$$;

-- ===============================================================
-- 5. מה הסגל רואה ועושה
-- ===============================================================
-- החניכים שהמחובר רואה במחזור: מנהל ומפקד בכיר את כולם, מפקד אישי את שלו
create or replace function campus_private.exam_trainees(p_cohort uuid)
returns table (enrollment_id uuid, user_id uuid)
language sql stable security definer set search_path = ''
as $$
  select e.id, e.user_id from campus.enrollments e
   where e.cohort_id = p_cohort and e.status = 'approved'
     and case campus_private.staff_role(p_cohort)
           when 'admin' then true when 'lead' then true
           when 'commander' then e.commander_id = (select auth.uid())
           else false end
     and not exists (select 1 from campus.course_staff s where s.cohort_id = e.cohort_id and s.user_id = e.user_id);
$$;

-- כל מבחני הפרק והחלק של המחזור: החלון, וכמה מהחניכים שהמחובר רואה נבחנו ועברו
create or replace function campus.staff_exams(p_cohort uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_role   text := campus_private.staff_role(p_cohort);
  v_course text;
begin
  if v_role is null then
    raise exception 'staff only' using errcode = '42501';
  end if;
  select c.course_id into v_course from campus.cohorts c where c.id = p_cohort;
  return jsonb_build_object(
    'cohort', p_cohort, 'course', v_course, 'role', v_role,
    'can_open', v_role in ('admin', 'lead'),
    'control', campus_private.exam_control(v_course),
    'grading', campus.grading_mode(v_course),
    'trainees', (select count(*) from campus_private.exam_trainees(p_cohort)),
    'exams', coalesce((
      select jsonb_agg(jsonb_build_object(
               'assessment', ca.assessment_id, 'kind', ca.kind, 'unit', ca.unit_id, 'part', ca.part_id, 'title', ca.title,
               'items', ca.items, 'minutes', ca.minutes, 'pass_mark', ca.pass_mark,
               'opens_at', w.opens_at, 'closes_at', w.closes_at,
               'window', case when w.cohort_id is null then 'none' when now() < w.opens_at then 'scheduled'
                              when now() < w.closes_at then 'open' else 'closed' end,
               'taken', (select count(distinct a.user_id) from campus.assessment_attempts a
                          join campus_private.exam_trainees(p_cohort) t on t.user_id = a.user_id
                         where a.assessment_id = ca.assessment_id and a.graded_by = 'server' and a.status = 'submitted'
                           and (w.opens_at is null or a.started_at >= w.opens_at)),
               'passed', (select count(distinct a.user_id) from campus.assessment_attempts a
                           join campus_private.exam_trainees(p_cohort) t on t.user_id = a.user_id
                          where a.assessment_id = ca.assessment_id and a.graded_by = 'server' and a.status = 'submitted' and a.passed
                            and (w.opens_at is null or a.started_at >= w.opens_at)),
               'retakes', (select count(*) from campus.exam_retakes er join campus_private.exam_trainees(p_cohort) t on t.user_id = er.user_id
                            where er.assessment_id = ca.assessment_id and er.revoked_at is null
                              and (w.opens_at is null or er.granted_at >= w.opens_at)))
             order by ca.kind <> 'unit_exam', ca.position)
        from campus.course_assessments ca
        left join campus.exam_windows w on w.cohort_id = p_cohort and w.assessment_id = ca.assessment_id
       where ca.course_id = v_course and ca.kind in ('unit_exam', 'part_exam') and ca.retired_at is null), '[]'::jsonb));
end;
$$;

-- החניכים במבחן אחד: מצב, ניסיונות, תוצאה אחרונה וטובה, ומועד ב
create or replace function campus.staff_exam_people(p_cohort uuid, p_assessment text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_role text := campus_private.staff_role(p_cohort);
  w      campus.exam_windows%rowtype;
begin
  if v_role is null then
    raise exception 'staff only' using errcode = '42501';
  end if;
  select * into w from campus.exam_windows ew where ew.cohort_id = p_cohort and ew.assessment_id = p_assessment;
  return coalesce((
    select jsonb_agg(campus_private.exam_gate(t.user_id, p_assessment) || jsonb_build_object(
             'enrollment', t.enrollment_id, 'user', t.user_id,
             'name', coalesce(nullif(p.full_name, ''), p.display_name, p.email),
             'last', (select jsonb_build_object('score', a.score, 'passed', a.passed, 'at', a.submitted_at)
                        from campus.assessment_attempts a
                       where a.user_id = t.user_id and a.assessment_id = p_assessment and a.graded_by = 'server'
                         and a.status = 'submitted' and a.score is not null
                       order by a.submitted_at desc limit 1),
             'in_progress', exists (select 1 from campus.assessment_attempts a where a.user_id = t.user_id and a.assessment_id = p_assessment
                                       and a.graded_by = 'server' and a.status = 'started' and (a.expires_at is null or a.expires_at > now())),
             'retake', (select jsonb_build_object('id', er.id, 'opens_at', er.opens_at, 'closes_at', er.closes_at, 'reason', er.reason,
                                                  'by', coalesce(nullif(g.full_name, ''), g.display_name, g.email), 'at', er.granted_at)
                          from campus.exam_retakes er left join campus.profiles g on g.id = er.granted_by
                         where er.user_id = t.user_id and er.assessment_id = p_assessment and er.revoked_at is null
                           and (w.opens_at is null or er.granted_at >= w.opens_at)
                         order by er.granted_at desc limit 1))
           order by coalesce(nullif(p.full_name, ''), p.display_name, p.email))
      from campus_private.exam_trainees(p_cohort) t join campus.profiles p on p.id = t.user_id), '[]'::jsonb);
end;
$$;

-- פתיחה או שינוי של החלון של מבחן למחזור (מנהל או מפקד בכיר)
create or replace function campus.staff_open_exam(p_cohort uuid, p_assessment text, p_opens timestamptz, p_closes timestamptz)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_role   text := campus_private.staff_role(p_cohort);
  x        campus.course_assessments%rowtype;
  v_course text;
begin
  if v_role is null or v_role not in ('admin', 'lead') then
    raise exception 'admin or lead only' using errcode = '42501';
  end if;
  select c.course_id into v_course from campus.cohorts c where c.id = p_cohort;
  select * into x from campus.course_assessments ca where ca.assessment_id = p_assessment and ca.retired_at is null;
  if not found or x.course_id is distinct from v_course or x.kind not in ('unit_exam', 'part_exam') then
    raise exception 'unknown_assessment' using errcode = 'P0002';
  end if;
  if p_opens is null or p_closes is null or p_closes <= p_opens then
    raise exception 'closes_at must be after opens_at' using errcode = '22023';
  end if;
  if p_closes <= now() then
    raise exception 'closes_at is in the past' using errcode = '22023';
  end if;
  if p_closes - p_opens > interval '60 days' then
    raise exception 'a window is at most 60 days' using errcode = '22023';
  end if;
  insert into campus.exam_windows (cohort_id, course_id, assessment_id, opens_at, closes_at, set_by)
  values (p_cohort, v_course, p_assessment, p_opens, p_closes, (select auth.uid()))
  on conflict (cohort_id, assessment_id) do update
    set opens_at = excluded.opens_at, closes_at = excluded.closes_at, set_by = excluded.set_by, updated_at = now();
  perform campus_private.audit('exam_window_set', null, jsonb_build_object('cohort', p_cohort, 'assessment', p_assessment,
                                                                            'opens_at', p_opens, 'closes_at', p_closes));
  return jsonb_build_object('assessment', p_assessment, 'opens_at', p_opens, 'closes_at', p_closes);
end;
$$;

-- סגירה עכשיו. חלון שעוד לא נפתח מתבטל. ניסיון שכבר התחיל ממשיך עד הזמן שלו.
create or replace function campus.staff_close_exam(p_cohort uuid, p_assessment text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_role text := campus_private.staff_role(p_cohort);
  w      campus.exam_windows%rowtype;
begin
  if v_role is null or v_role not in ('admin', 'lead') then
    raise exception 'admin or lead only' using errcode = '42501';
  end if;
  select * into w from campus.exam_windows ew where ew.cohort_id = p_cohort and ew.assessment_id = p_assessment for update;
  if not found then
    raise exception 'not open' using errcode = 'P0002';
  end if;
  if w.opens_at >= now() then
    delete from campus.exam_windows ew where ew.cohort_id = p_cohort and ew.assessment_id = p_assessment;
  elsif w.closes_at > now() then
    update campus.exam_windows ew set closes_at = now(), set_by = (select auth.uid()), updated_at = now()
     where ew.cohort_id = p_cohort and ew.assessment_id = p_assessment;
  end if;
  perform campus_private.audit('exam_window_closed', null, jsonb_build_object('cohort', p_cohort, 'assessment', p_assessment));
  return jsonb_build_object('assessment', p_assessment, 'closed', true);
end;
$$;

-- מועד ב: עוד ניסיון אחד לחניך שנבחן, או שהחלון נסגר בלי שנבחן (מנהל, מפקד בכיר, או המפקד האישי שלו)
create or replace function campus.staff_grant_retake(p_enrollment uuid, p_assessment text, p_reason text default null,
                                                     p_closes timestamptz default null, p_opens timestamptz default null)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  e      campus.enrollments%rowtype;
  x      campus.course_assessments%rowtype;
  v_gate jsonb;
  v_open timestamptz := coalesce(p_opens, now());
  v_end  timestamptz;
  v_id   bigint;
begin
  select * into e from campus.enrollments en where en.id = p_enrollment;
  if not found or e.status <> 'approved' or not campus_private.can_view_enrollment(p_enrollment) then
    raise exception 'not your trainee' using errcode = '42501';
  end if;
  select * into x from campus.course_assessments ca where ca.assessment_id = p_assessment and ca.retired_at is null;
  if not found or x.kind not in ('unit_exam', 'part_exam')
     or x.course_id is distinct from (select c.course_id from campus.cohorts c where c.id = e.cohort_id) then
    raise exception 'unknown_assessment' using errcode = 'P0002';
  end if;
  v_gate := campus_private.exam_gate(e.user_id, p_assessment);
  if v_gate ->> 'state' not in ('used', 'closed') then          -- נבחן, או שהחלון נסגר בלי שנבחן (למשל היה חולה)
    raise exception 'retake_not_needed: %', v_gate ->> 'state' using errcode = '55000';
  end if;
  v_end := coalesce(p_closes, greatest(v_open, now()) + interval '3 days');
  if v_end <= v_open or v_end <= now() or v_end - v_open > interval '30 days' then
    raise exception 'bad retake window' using errcode = '22023';
  end if;
  insert into campus.exam_retakes (user_id, cohort_id, course_id, assessment_id, reason, opens_at, closes_at, granted_by)
  values (e.user_id, e.cohort_id, x.course_id, p_assessment, nullif(btrim(left(coalesce(p_reason, ''), 300)), ''), v_open, v_end,
          (select auth.uid()))
  returning id into v_id;
  perform campus_private.audit('exam_retake_granted', e.user_id, jsonb_build_object('assessment', p_assessment, 'retake', v_id,
                                                                                     'opens_at', v_open, 'closes_at', v_end, 'reason', p_reason));
  return jsonb_build_object('retake', v_id, 'opens_at', v_open, 'closes_at', v_end);
end;
$$;

-- ביטול מועד ב שעוד לא התחיל
create or replace function campus.staff_revoke_retake(p_retake bigint)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  r campus.exam_retakes%rowtype;
  v_enrollment uuid;
begin
  select * into r from campus.exam_retakes er where er.id = p_retake and er.revoked_at is null for update;
  if not found then
    raise exception 'no such retake' using errcode = 'P0002';
  end if;
  select en.id into v_enrollment from campus.enrollments en where en.user_id = r.user_id and en.cohort_id = r.cohort_id;
  if v_enrollment is null or not campus_private.can_view_enrollment(v_enrollment) then
    raise exception 'not your trainee' using errcode = '42501';
  end if;
  if exists (select 1 from campus.assessment_attempts a where a.user_id = r.user_id and a.assessment_id = r.assessment_id
                and a.graded_by = 'server' and a.started_at >= r.granted_at) then
    raise exception 'retake_already_used' using errcode = '55000';
  end if;
  update campus.exam_retakes set revoked_at = now(), revoked_by = (select auth.uid()) where id = p_retake;
  perform campus_private.audit('exam_retake_revoked', r.user_id, jsonb_build_object('assessment', r.assessment_id, 'retake', p_retake));
  return jsonb_build_object('retake', p_retake, 'revoked', true);
end;
$$;

-- ===============================================================
-- 6. הרשאות
-- ===============================================================
revoke execute on function campus_private.exam_control(text), campus_private.exam_staff(uuid, text),
  campus_private.exam_gate(uuid, text), campus_private.exam_trainees(uuid) from public, anon, authenticated;
revoke execute on function campus.attempt_start(text, boolean), campus.my_exams(text), campus.staff_exams(uuid),
  campus.staff_exam_people(uuid, text), campus.staff_open_exam(uuid, text, timestamptz, timestamptz),
  campus.staff_close_exam(uuid, text), campus.staff_grant_retake(uuid, text, text, timestamptz, timestamptz),
  campus.staff_revoke_retake(bigint) from public, anon;
grant execute on function campus.attempt_start(text, boolean), campus.my_exams(text), campus.staff_exams(uuid),
  campus.staff_exam_people(uuid, text), campus.staff_open_exam(uuid, text, timestamptz, timestamptz),
  campus.staff_close_exam(uuid, text), campus.staff_grant_retake(uuid, text, text, timestamptz, timestamptz),
  campus.staff_revoke_retake(bigint) to authenticated;
