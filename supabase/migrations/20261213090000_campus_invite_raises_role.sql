-- הזמנה למי שכבר נרשם: מעלה את התפקיד שלו
--
-- מאז שההרשמה פתוחה, אנשים נכנסים ונרשמים לפני שמישהו מזמין אותם, ומקבלים תפקיד 'student'.
-- עד עכשיו הזמנה (שורה ב-campus.invites) עדכנה תפקיד רק לפרופיל "ממתין", ולכן הזמנה עם
-- role = 'admin' למי שכבר נרשם לא הפכה אותו למנהל.
--
-- מעכשיו:
--   * הזמנה מעלה את התפקיד גם לפרופיל פעיל, אם התפקיד בהזמנה גבוה יותר
--     (student < instructor < admin). היא אף פעם לא מורידה תפקיד.
--   * פרופיל חסום נשאר חסום ולא מקבל תפקיד: רק מנהל משחרר חסימה (admin_set_user).
--   * אותו דבר כשמעדכנים הזמנה קיימת (תפקיד, מחזור או תפקיד סגל).
--   * כל העלאת תפקיד נרשמת ביומן הפעולות עם התפקיד הקודם והחדש.
--
-- זה לא מוסיף הרשאה חדשה: רק מנהל יכול להוסיף או לעדכן הזמנות (מדיניות RLS על campus.invites),
-- ומנהל כבר יכול להפוך משתמש קיים למנהל דרך campus.admin_add_admin().

create or replace function campus_private.role_rank(p_role text)
returns int
language sql immutable set search_path = ''
as $$
  select case p_role when 'admin' then 3 when 'instructor' then 2 when 'student' then 1 else 0 end;
$$;

create or replace function campus_private.on_invite_created()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid;
  v_role text;
begin
  -- עדכון הזמנה בלי שינוי בתוכן שלה (למשל סימון "נוצלה") לא מפעיל כלום
  if tg_op = 'UPDATE'
     and new.email = old.email
     and new.role is not distinct from old.role
     and new.cohort_id is not distinct from old.cohort_id
     and new.staff_role is not distinct from old.staff_role then
    return new;
  end if;

  -- מי שנכנס ועוד לא הופעל: מופעל עם התפקיד שבהזמנה
  update campus.profiles p
     set status = 'active', role = new.role, cohort_id = coalesce(new.cohort_id, p.cohort_id)
   where lower(p.email) = new.email and p.status = 'pending';

  select p.id, p.role into v_user, v_role
    from campus.profiles p where lower(p.email) = new.email and p.status = 'active';

  if v_user is not null then
    -- מי שכבר פעיל: התפקיד עולה אם ההזמנה נותנת תפקיד גבוה יותר, ולא יורד אף פעם
    if campus_private.role_rank(new.role) > campus_private.role_rank(v_role) then
      update campus.profiles set role = new.role where id = v_user;
      insert into campus.audit_log (actor, action, target_user, details)
      values ((select auth.uid()), 'role_raised_by_invite', v_user,
              jsonb_build_object('email', new.email, 'from', v_role, 'to', new.role));
    end if;
    new.accepted_at := coalesce(new.accepted_at, now());
    perform campus_private.apply_invite(v_user, new);
  end if;

  insert into campus.audit_log (actor, action, target_user, details)
  values ((select auth.uid()), case when tg_op = 'UPDATE' then 'invite_updated' else 'invite_created' end, v_user,
          jsonb_build_object('email', new.email, 'role', new.role, 'staff_role', new.staff_role));
  return new;
end;
$$;

create or replace trigger campus_invites_created
  before insert or update of email, role, cohort_id, staff_role on campus.invites
  for each row execute function campus_private.on_invite_created();

revoke execute on function campus_private.role_rank(text), campus_private.on_invite_created()
  from public, anon, authenticated;
