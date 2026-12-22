-- נכנסים לקמפוס בלי טופס הרשמה: הכניסה עם Google היא ההרשמה.
--
-- המשתמשת ביקשה ב-22.12.2026 להוריד לגמרי את המסך "השלמת הרשמה" (שם, טלפון ושני סעיפי אישור).
-- האתר קורא ל-campus.register() לבד בכניסה הראשונה, ולכן:
--   * הטלפון לא חובה. ערך ריק נשמר כריק, ומי שרוצה מוסיף טלפון באזור האישי. מספר שכן נכתב נבדק כמו קודם.
--   * השם מגיע מחשבון Google. בהרשמה ראשונה, אם אין שם תקין, נלקח השם שכבר בפרופיל, ואם גם הוא קצר מדי, כתובת המייל.
--   * אין יותר תנאי של אישור סעיפים. terms_at נכתב רק כשמישהו באמת אישר (p_accept), ולכן הוא ריק אצל מי שנרשם מעכשיו.
--   * הרשמה ראשונה לא נעצרת על שדה חובה בטופס form:profile, אם מנהל יוסיף כזה: השדות נשאלים בעריכת הפרטים.
-- מה שלא משתנה: מצבי ההרשמה (פתוחה, באישור, בהזמנה), חשבון חסום, ויומן הביקורת.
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
  v_org   jsonb := '{}'::jsonb;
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
  if v_p.registered_at is null and char_length(v_name) not between 2 and 80 then
    v_name := btrim(left(btrim(regexp_replace(coalesce(v_p.display_name, ''), '\s+', ' ', 'g')), 80));
    if char_length(v_name) < 2 then
      v_name := left(coalesce(v_p.email, ''), 80);
    end if;
  end if;
  if char_length(v_name) not between 2 and 80 then
    raise exception 'invalid name' using errcode = '22023';
  end if;
  if btrim(coalesce(p_phone, '')) <> '' then
    v_phone := campus_private.clean_phone(p_phone);
  end if;
  if v_p.registered_at is not null or coalesce(p_org, '{}'::jsonb) <> '{}'::jsonb then
    v_org := campus_private.clean_answers(campus_private.setting('form:profile', '[]'::jsonb), p_org);
  end if;

  update campus.profiles
     set full_name = v_name, display_name = v_name, phone = v_phone, org = v_org,
         registered_at = coalesce(registered_at, now()),
         terms_at = case when p_accept then coalesce(terms_at, now()) else terms_at end,
         status = case when status = 'pending' and v_mode = 'open' then 'active' else status end
   where id = v_uid;

  if v_p.registered_at is null then
    perform campus_private.audit('registered', v_uid, jsonb_build_object('mode', v_mode));
  end if;
  return campus.me();
end;
$$;

comment on column campus.profiles.phone is 'טלפון, ספרות בלבד, לא חובה (מאז 22.12.2026). מידע אישי: נראה רק לבעל החשבון, למפקד שלו ולמנהלים.';
comment on column campus.profiles.registered_at is 'מתי נרשם: הכניסה הראשונה לקמפוס עם Google. ריק = נכנס עם Google בגרסה ישנה ועוד לא חזר, או שההרשמה בהזמנה בלבד.';
comment on column campus.profiles.terms_at is 'מתי אושרו סעיפי ההרשמה, כשהיו כאלה (עד 22.12.2026). ריק אצל מי שנרשם אחרי זה.';
