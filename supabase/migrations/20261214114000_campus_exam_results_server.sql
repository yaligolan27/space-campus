-- קמפוס חלל: מסכי הסגל קוראים את התוצאה מהשרת כשמבחן נבדק בשרת (המשך של 20261214110000)
--
-- ליבה משותפת לכל הקורסים, לא התאמה לאפולו.
--
-- עד היום מערכת המפקדים (campus_private.exam_results) ולוח הבקרה (campus.admin_exam_results) קראו את תוצאות מבחני
-- התרגול רק מהמפתח שהדפדפן מסנכרן (campus:<מבחן>:exam ב-campus.user_state). כשסוג מבחן בקורס נבדק בשרת
-- (campus.courses.settings.grading), חניך עדיין יכול לכתוב למפתח הזה כל ערך, ולכן מעכשיו:
--   מבחן שהקורס בודק בשרת: התוצאה נקראת רק מהניסיונות שהשרת בדק (campus.assessment_attempts, graded_by = 'server').
--     שיא = התוצאה הטובה ביותר, אחרון = הניסיון האחרון שהוגש, עבר = עבר באחד מהם.
--   כל מבחן אחר: כמו קודם, מהמפתח שהדפדפן מסנכרן.
-- לכל שורה נוסף שדה checked: 'server' או 'browser', כדי שהמסכים יגידו את זה. שאר השדות והצורה לא השתנו.
-- כשהמתג כבוי (כמו היום) שום דבר בתשובה לא משתנה חוץ מהשדה החדש.

create or replace function campus_private.exam_rows(p_user uuid)
returns table (user_id uuid, exam_id text, best numeric, score numeric, passed boolean, day text, updated_at timestamptz, checked text)
language sql stable security definer set search_path = ''
as $$
  with srv as (       -- מבחני פרק וחלק שהקורס שלהם בודק בשרת
    select ca.course_id, ca.assessment_id
      from campus.course_assessments ca
     where ca.kind in ('unit_exam', 'part_exam')
       and campus_private.grading(ca.course_id, ca.kind) = 'server'
  )
  select s.user_id,
         (regexp_match(s.key, '^campus:([^:]+):exam$'))[1],
         -- ציון בין 0 ל-1. ערך מעל 1 מתפרש כאחוזים, למקרה שהמנוע ישנה את הייצוג.
         round(least(greatest(case when v.best > 1 then v.best / 100 else v.best end, 0), 1), 4),
         round(least(greatest(case when v.last > 1 then v.last / 100 else v.last end, 0), 1), 4),
         coalesce(s.value -> 'passed' = 'true'::jsonb, false),
         s.value ->> 'day',
         s.updated_at,
         'browser'
    from campus.user_state s
   cross join lateral (
     select coalesce(
              case when jsonb_typeof(s.value -> 'best') = 'number' then (s.value ->> 'best')::numeric end,
              case when jsonb_typeof(s.value -> 'score') = 'number' then (s.value ->> 'score')::numeric end) as best,
            coalesce(
              case when jsonb_typeof(s.value -> 'score') = 'number' then (s.value ->> 'score')::numeric end,
              case when jsonb_typeof(s.value -> 'best') = 'number' then (s.value ->> 'best')::numeric end) as last
   ) v
   where (p_user is null or s.user_id = p_user)
     and s.key ~ '^campus:[^:]+:exam$'
     and jsonb_typeof(s.value) = 'object'
     and v.best is not null
     and not exists (select 1 from srv where srv.assessment_id = (regexp_match(s.key, '^campus:([^:]+):exam$'))[1])
  union all
  select a.user_id,
         a.assessment_id,
         round(max(a.score), 4),
         round((array_agg(a.score order by a.submitted_at desc, a.id desc))[1], 4),
         coalesce(bool_or(a.passed), false),
         -- אותו ייצוג כמו בדפדפן: מספר היום מאז 1.1.1970
         ((array_agg(a.day order by a.submitted_at desc, a.id desc))[1] - date '1970-01-01')::text,
         max(a.submitted_at),
         'server'
    from campus.assessment_attempts a
    join srv on srv.course_id = a.course_id and srv.assessment_id = a.assessment_id
   where a.graded_by = 'server' and a.status = 'submitted' and a.score is not null
     and (p_user is null or a.user_id = p_user)
   group by a.user_id, a.assessment_id;
$$;

-- מערכת המפקדים: תוצאות של משתמש אחד
create or replace function campus_private.exam_results(p_user uuid)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object('exam_id', r.exam_id, 'best', r.best, 'score', r.score, 'passed', r.passed,
                                               'day', r.day, 'updated_at', r.updated_at, 'checked', r.checked)
                            order by r.exam_id), '[]'::jsonb)
    from campus_private.exam_rows(p_user) r
   where p_user is not null;
$$;

-- לוח הבקרה (מנהל): משתמש אחד, או null לכולם
create or replace function campus.admin_exam_results(p_user uuid default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object('user_id', r.user_id, 'exam_id', r.exam_id, 'best', r.best, 'score', r.score,
                                                 'passed', r.passed, 'day', r.day, 'updated_at', r.updated_at, 'checked', r.checked)
                              order by r.exam_id, r.user_id), '[]'::jsonb)
      from campus_private.exam_rows(p_user) r
  );
end;
$$;

revoke execute on function campus_private.exam_rows(uuid), campus_private.exam_results(uuid) from public, anon, authenticated;
revoke execute on function campus.admin_exam_results(uuid) from public, anon;
grant execute on function campus.admin_exam_results(uuid) to authenticated, service_role;
