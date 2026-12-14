-- קמפוס חלל: תוצרי הלימוד של כל פרק (פודקאסט, מצגת, קישור למחברת)
-- [ליבה: משותף לכל קורס, דיגיטלי או פרונטלי. אין כאן שום דבר ששייך רק לאפולו.]
-- המיגרציה הזו רק מוסיפה. היא לא משנה אף טבלה, הרשאה או פונקציה קיימת.
--
-- מה נוסף:
--   campus.course_media                         שורה לכל תוצר: קורס, פרק, סוג (podcast / slides / notebook) ופרטים.
--   campus.course_media(p_course)               כל התוצרים של קורס. לכל חשבון פעיל (רשום ומאושר).
--   campus.admin_set_course_media(...)          שמירה או החלפה של תוצר. מנהלים בלבד.
--   campus.admin_delete_course_media(...)       מחיקה של תוצר. מנהלים בלבד.
--   מחסן קבצים סגור 'course-media'              הקבצים עצמם (שמע, שקפים, PDF). קריאה לחשבון פעיל, כתיבה למנהל.
--
-- למה כך: עד עכשיו קובץ פודקאסט נכנס לאתר רק דרך הקוד ובנייה מחדש. מעכשיו מנהל מעלה אותו ממסך באתר, והוא מופיע
-- בפרק מיד. הקבצים נשארים מאחורי הכניסה: המחסן סגור, והדפדפן מקבל קישור זמני רק אם החשבון פעיל.
-- קישור למחברת (NotebookLM) נשמר כקישור בלבד. המחברת עצמה נמצאת אצל Google.

-- ---------------------------------------------------------------
-- הטבלה
-- ---------------------------------------------------------------
create table campus.course_media (
  course_id  text not null check (course_id ~ '^[a-z0-9][a-z0-9-]{0,39}$'),
  chapter_id text not null check (chapter_id ~ '^[a-z0-9][a-z0-9-]{0,39}$'),   -- המזהה של הפרק, למשל apollo-01
  kind       text not null check (kind in ('podcast', 'slides', 'notebook')),
  data       jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object'),
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (course_id, chapter_id, kind)
);
comment on table campus.course_media is
  'תוצרי לימוד לכל פרק: פודקאסט, מצגת וקישור למחברת. הקבצים עצמם במחסן הקבצים course-media, כאן רק הפרטים.';

-- נעולה לגמרי: קוראים וכותבים רק דרך הפונקציות שלמטה
alter table campus.course_media enable row level security;
revoke all on table campus.course_media from public, anon, authenticated;

-- ---------------------------------------------------------------
-- בדיקת התוכן של תוצר, לפני שמירה
--   podcast:   { path | url, seconds?, bytes?, name?, topics?: [{ t: שניות, n: שם, id?: מזהה הנושא }] }
--   slides:    { pages: [path, ...], pdf?: path, bytes?, name? }  או  { url }
--   notebook:  { url }  (כתובת של Google בלבד)
-- path הוא שם קובץ במחסן, ותמיד מתחיל ב-<קורס>/<פרק>/ כדי שתוצר של פרק אחד לא יצביע על קובץ של פרק אחר.
-- ---------------------------------------------------------------
create or replace function campus_private.course_media_check(p_course text, p_chapter text, p_kind text, p_data jsonb)
returns jsonb
language plpgsql immutable set search_path = ''
as $$
declare
  v_prefix text := p_course || '/' || p_chapter || '/';
  v_path   constant text := '^[a-z0-9][a-z0-9./_-]{0,199}$';
  v_out    jsonb := '{}'::jsonb;
  v_url    text := nullif(btrim(p_data ->> 'url'), '');
  v_p      text;
  v_item   jsonb;
  v_list   jsonb := '[]'::jsonb;
  v_last   numeric := -1;
begin
  if p_data is null or jsonb_typeof(p_data) <> 'object' or length(p_data::text) > 20000 then
    raise exception 'invalid media' using errcode = '22023';
  end if;
  if v_url is not null and (length(v_url) > 500 or v_url !~ '^https://[a-z0-9.-]+\.[a-z]{2,}(/[^[:space:]<>"]*)?$') then
    raise exception 'invalid media link' using errcode = '22023';
  end if;

  if p_kind = 'notebook' then
    -- רק מחברת אצל Google: הלומד נשלח לשם עם החשבון האישי שלו, ולא לשום אתר אחר
    if v_url is null or v_url !~ '^https://(notebooklm|notebook|gemini)\.google\.com/' then
      raise exception 'invalid media link' using errcode = '22023';
    end if;
    return jsonb_build_object('url', v_url);
  end if;

  if p_kind = 'podcast' then
    v_p := nullif(p_data ->> 'path', '');
    if (v_p is null) = (v_url is null) then
      raise exception 'invalid media: a file or a link' using errcode = '22023';
    end if;
    if v_p is not null then
      if v_p !~ v_path or left(v_p, length(v_prefix)) <> v_prefix or v_p ~ '\.\.' then
        raise exception 'invalid media file' using errcode = '22023';
      end if;
      v_out := jsonb_build_object('path', v_p);
    else
      v_out := jsonb_build_object('url', v_url);
    end if;
    if jsonb_typeof(p_data -> 'topics') = 'array' then
      if jsonb_array_length(p_data -> 'topics') > 40 then
        raise exception 'invalid media topics' using errcode = '22023';
      end if;
      for v_item in select * from jsonb_array_elements(p_data -> 'topics') loop
        if jsonb_typeof(v_item -> 't') is distinct from 'number' or (v_item ->> 't')::numeric < 0 or (v_item ->> 't')::numeric > 36000
           or (v_item ->> 't')::numeric <= v_last
           or coalesce(length(btrim(v_item ->> 'n')), 0) not between 1 and 160 then
          raise exception 'invalid media topics' using errcode = '22023';
        end if;
        v_last := (v_item ->> 't')::numeric;
        v_list := v_list || jsonb_strip_nulls(jsonb_build_object(
          't', round(v_last, 1), 'n', btrim(v_item ->> 'n'), 'id', nullif(left(v_item ->> 'id', 40), '')));
      end loop;
      v_out := v_out || jsonb_build_object('topics', v_list);
    end if;
  elsif p_kind = 'slides' then
    if jsonb_typeof(p_data -> 'pages') = 'array' and jsonb_array_length(p_data -> 'pages') > 0 then
      if v_url is not null or jsonb_array_length(p_data -> 'pages') > 80 then
        raise exception 'invalid media: a file or a link' using errcode = '22023';
      end if;
      for v_p in select jsonb_array_elements_text(p_data -> 'pages') loop
        if v_p !~ v_path or left(v_p, length(v_prefix)) <> v_prefix or v_p ~ '\.\.' then
          raise exception 'invalid media file' using errcode = '22023';
        end if;
      end loop;
      v_out := jsonb_build_object('pages', p_data -> 'pages');
      v_p := nullif(p_data ->> 'pdf', '');
      if v_p is not null then
        if v_p !~ v_path or left(v_p, length(v_prefix)) <> v_prefix or v_p ~ '\.\.' then
          raise exception 'invalid media file' using errcode = '22023';
        end if;
        v_out := v_out || jsonb_build_object('pdf', v_p);
      end if;
    elsif v_url is not null then
      v_out := jsonb_build_object('url', v_url);
    else
      raise exception 'invalid media: a file or a link' using errcode = '22023';
    end if;
  else
    raise exception 'invalid media kind' using errcode = '22023';
  end if;

  -- פרטים לתצוגה בלבד: אורך בשניות, גודל בבייטים, שם הקובץ המקורי
  if jsonb_typeof(p_data -> 'seconds') = 'number' and (p_data ->> 'seconds')::numeric between 1 and 36000 then
    v_out := v_out || jsonb_build_object('seconds', round((p_data ->> 'seconds')::numeric));
  end if;
  if jsonb_typeof(p_data -> 'bytes') = 'number' and (p_data ->> 'bytes')::numeric between 1 and 1e10 then
    v_out := v_out || jsonb_build_object('bytes', round((p_data ->> 'bytes')::numeric));
  end if;
  if nullif(btrim(p_data ->> 'name'), '') is not null then
    v_out := v_out || jsonb_build_object('name', left(btrim(p_data ->> 'name'), 160));
  end if;
  return v_out;
end;
$$;
revoke execute on function campus_private.course_media_check(text, text, text, jsonb) from public, anon, authenticated;

-- ---------------------------------------------------------------
-- קריאה: כל התוצרים של קורס, לכל חשבון פעיל
-- ---------------------------------------------------------------
create or replace function campus.course_media(p_course text default 'apollo')
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if not campus_private.is_active() then
    raise exception 'account is not active' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object(
             'chapter', m.chapter_id, 'kind', m.kind, 'data', m.data, 'updated_at', m.updated_at)
             order by m.chapter_id, m.kind), '[]'::jsonb)
      from campus.course_media m
     where m.course_id = p_course);
end;
$$;
comment on function campus.course_media(text) is
  'תוצרי הלימוד של קורס (פודקאסט, מצגת, קישור למחברת), לפי פרק. לכל חשבון פעיל.';

-- ---------------------------------------------------------------
-- כתיבה: מנהלים בלבד
-- ---------------------------------------------------------------
create or replace function campus.admin_set_course_media(p_course text, p_chapter text, p_kind text, p_data jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_data jsonb;
  v_old  jsonb;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if coalesce(p_course, '') !~ '^[a-z0-9][a-z0-9-]{0,39}$' or coalesce(p_chapter, '') !~ '^[a-z0-9][a-z0-9-]{0,39}$' then
    raise exception 'invalid media: course or chapter' using errcode = '22023';
  end if;
  v_data := campus_private.course_media_check(p_course, p_chapter, p_kind, p_data);
  select m.data into v_old from campus.course_media m
   where m.course_id = p_course and m.chapter_id = p_chapter and m.kind = p_kind;
  insert into campus.course_media (course_id, chapter_id, kind, data, updated_by, updated_at)
  values (p_course, p_chapter, p_kind, v_data, (select auth.uid()), now())
  on conflict (course_id, chapter_id, kind)
  do update set data = excluded.data, updated_by = excluded.updated_by, updated_at = excluded.updated_at;
  perform campus_private.audit('course_media_set', null, jsonb_build_object(
    'course', p_course, 'chapter', p_chapter, 'kind', p_kind, 'replaced', v_old is not null));
  -- previous: מה שהיה שמור קודם, כדי שהמסך ימחק מהמחסן קבצים שכבר אף תוצר לא מצביע עליהם
  return jsonb_build_object('ok', true, 'data', v_data, 'previous', v_old);
end;
$$;
comment on function campus.admin_set_course_media(text, text, text, jsonb) is
  'שמירה או החלפה של תוצר לימוד של פרק (פודקאסט, מצגת, קישור למחברת). מנהלים בלבד.';

create or replace function campus.admin_delete_course_media(p_course text, p_chapter text, p_kind text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_old jsonb;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  delete from campus.course_media m
   where m.course_id = p_course and m.chapter_id = p_chapter and m.kind = p_kind
  returning m.data into v_old;
  if v_old is not null then
    perform campus_private.audit('course_media_deleted', null, jsonb_build_object(
      'course', p_course, 'chapter', p_chapter, 'kind', p_kind));
  end if;
  return jsonb_build_object('ok', true, 'previous', v_old);
end;
$$;
comment on function campus.admin_delete_course_media(text, text, text) is
  'מחיקה של תוצר לימוד של פרק. מנהלים בלבד. הקבצים עצמם נמחקים מהמחסן על ידי המסך.';

revoke execute on function campus.course_media(text), campus.admin_set_course_media(text, text, text, jsonb),
  campus.admin_delete_course_media(text, text, text) from public, anon;
grant execute on function campus.course_media(text), campus.admin_set_course_media(text, text, text, jsonb),
  campus.admin_delete_course_media(text, text, text) to authenticated, service_role;

-- ---------------------------------------------------------------
-- מחסן הקבצים: סגור. קריאה לחשבון פעיל, כתיבה ומחיקה למנהל פעיל.
-- 50MB לקובץ הוא גם התקרה של התוכנית החינמית. פודקאסט של NotebookLM שוקל כחצי מגה לדקה.
-- ---------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('course-media', 'course-media', false, 52428800,
        array['audio/mp4', 'audio/x-m4a', 'audio/m4a', 'audio/aac', 'audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/ogg', 'audio/webm',
              'application/pdf', 'image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "course media: active accounts read" on storage.objects;
create policy "course media: active accounts read" on storage.objects
  for select to authenticated
  using (bucket_id = 'course-media' and (select campus_private.is_active()));

drop policy if exists "course media: admins add" on storage.objects;
create policy "course media: admins add" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'course-media' and (select campus_private.is_admin()));

drop policy if exists "course media: admins change" on storage.objects;
create policy "course media: admins change" on storage.objects
  for update to authenticated
  using (bucket_id = 'course-media' and (select campus_private.is_admin()))
  with check (bucket_id = 'course-media' and (select campus_private.is_admin()));

drop policy if exists "course media: admins remove" on storage.objects;
create policy "course media: admins remove" on storage.objects
  for delete to authenticated
  using (bucket_id = 'course-media' and (select campus_private.is_admin()));
