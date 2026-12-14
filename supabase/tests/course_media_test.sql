-- בדיקות לתוצרי הלימוד של פרק (campus.course_media + מחסן הקבצים course-media):
-- מי קורא, מי כותב, מה נדחה, ושקובץ במחסן נפתח רק לחשבון פעיל ונכתב רק על ידי מנהל.
-- רץ ב-CI אחרי המיגרציות, בתוך טרנזקציה שמתבטלת בסוף.
\set ON_ERROR_STOP 1
begin;

create schema t;
grant usage on schema t to authenticated, anon;
create function t.ok(cond boolean, what text) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAILED: %', what; end if;
  raise notice 'ok: %', what;
end $$;
create function t.err(cmd text) returns text language plpgsql as $$
begin
  execute cmd;
  return '';
exception when others then return sqlerrm;
end $$;
create function t.denied(cmd text) returns boolean language sql as $$ select t.err(cmd) <> '' $$;
create function t.u(n integer) returns uuid language sql immutable as $$
  select ('d1000000-0000-4000-8000-00000000000' || n)::uuid $$;
create function t.login(uid uuid) returns void language sql as $$
  select set_config('request.jwt.claim.sub', uid::text, true), set_config('role', 'authenticated', true);
$$;
create function t.logout() returns void language sql as $$
  select set_config('request.jwt.claim.sub', '', true), set_config('role', 'none', true);
$$;
grant execute on all functions in schema t to authenticated, anon;

-- ארבעה אנשים בדויים: 1 מנהל, 2 לומד פעיל, 3 נרשם ומחכה לאישור, 4 חסום
insert into auth.users (id, email, raw_user_meta_data)
select t.u(n), 'media' || n || '@example.com', '{}'::jsonb from generate_series(1, 4) n;
update campus.profiles set status = 'active' where id in (t.u(1), t.u(2));
update campus.profiles set role = 'admin' where id = t.u(1);
update campus.profiles set status = 'blocked' where id = t.u(4);

-- ---------- הטבלה נעולה: אף דפדפן לא קורא או כותב בה ישירות ----------
select t.login(t.u(2));
select t.ok(t.denied($$select * from campus.course_media$$), 'לומד לא קורא את הטבלה ישירות');
select t.ok(t.denied($$insert into campus.course_media (course_id, chapter_id, kind) values ('apollo', 'apollo-01', 'podcast')$$), 'לומד לא כותב לטבלה ישירות');
select t.login(t.u(1));
select t.ok(t.denied($$insert into campus.course_media (course_id, chapter_id, kind) values ('apollo', 'apollo-01', 'podcast')$$), 'גם מנהל כותב רק דרך הפונקציה');
select t.logout();
set local role anon;
select t.ok(t.denied($$select campus.course_media('apollo')$$), 'אורח לא קורא תוצרים');
select t.ok(t.denied($$select campus.admin_set_course_media('apollo', 'apollo-01', 'notebook', '{"url":"https://notebooklm.google.com/notebook/x"}')$$), 'אורח לא שומר תוצר');
reset role;

-- ---------- שמירה: מנהלים בלבד ----------
select t.login(t.u(2));
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'notebook', '{"url":"https://notebooklm.google.com/notebook/abc"}')$$) ~ 'admin only', 'לומד פעיל לא שומר תוצר');
select t.ok(t.err($$select campus.admin_delete_course_media('apollo', 'apollo-01', 'notebook')$$) ~ 'admin only', 'לומד פעיל לא מוחק תוצר');
select t.login(t.u(3));
select t.ok(t.err($$select campus.course_media('apollo')$$) ~ 'not active', 'חשבון שמחכה לאישור לא קורא תוצרים');
select t.login(t.u(4));
select t.ok(t.err($$select campus.course_media('apollo')$$) ~ 'not active', 'חשבון חסום לא קורא תוצרים');

select t.login(t.u(1));
select t.ok((campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', jsonb_build_object(
  'path', 'apollo/apollo-01/podcast-1.m4a', 'seconds', 1201.4, 'bytes', 9600000, 'name', 'פרק 1.m4a', 'junk', 'x',
  'topics', jsonb_build_array(jsonb_build_object('t', 0, 'n', 'פתיחה'), jsonb_build_object('t', 95.26, 'n', ' כוחות וחוקי ניוטון ', 'id', 't2')))
  ) -> 'data') = '{"path":"apollo/apollo-01/podcast-1.m4a","seconds":1201,"bytes":9600000,"name":"פרק 1.m4a","topics":[{"t":0.0,"n":"פתיחה"},{"t":95.3,"n":"כוחות וחוקי ניוטון","id":"t2"}]}'::jsonb,
  'פודקאסט נשמר: רק השדות המוכרים, זמנים מעוגלים, שמות בלי רווחים מיותרים');
select t.ok((campus.admin_set_course_media('apollo', 'apollo-01', 'slides', '{"pages":["apollo/apollo-01/slides-1/01.webp","apollo/apollo-01/slides-1/02.webp"],"pdf":"apollo/apollo-01/slides-1/deck.pdf"}') ->> 'ok')::boolean, 'מצגת נשמרת: שקפים וקובץ להורדה');
select t.ok((campus.admin_set_course_media('apollo', 'apollo-01', 'notebook', '{"url":"https://notebooklm.google.com/notebook/abc-123?usp=sharing"}') ->> 'ok')::boolean, 'קישור למחברת נשמר');
select t.ok((campus.admin_set_course_media('apollo', 'apollo-02', 'notebook', '{"url":"https://notebook.google.com/notebook/291bcfda"}') ->> 'ok')::boolean, 'גם הכתובת החדשה של Google מתקבלת');
select t.ok((campus.admin_set_course_media('apollo', 'apollo-02', 'podcast', '{"url":"https://example.org/files/ch2.m4a"}') -> 'data') = '{"url":"https://example.org/files/ch2.m4a"}'::jsonb, 'פודקאסט כקישור במקום קובץ');

-- החלפה מחזירה את מה שהיה, כדי שהמסך ימחק את הקובץ הישן מהמחסן
select t.ok((campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"path":"apollo/apollo-01/podcast-2.m4a"}') -> 'previous' ->> 'path') = 'apollo/apollo-01/podcast-1.m4a', 'החלפה מחזירה את הקובץ הקודם');
select t.ok((select count(*) from campus.audit_log where action = 'course_media_set') = 6, 'כל שמירה נרשמת ביומן הפעולות');

-- ---------- מה נדחה ----------
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'video', '{"url":"https://example.org/a"}')$$) ~ 'invalid media kind', 'סוג לא מוכר נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', '../x', 'podcast', '{"url":"https://example.org/a"}')$$) ~ 'course or chapter', 'מזהה פרק לא תקין נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"path":"apollo/apollo-02/podcast.m4a"}')$$) ~ 'invalid media file', 'קובץ של פרק אחר נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"path":"apollo/apollo-01/../apollo-02/p.m4a"}')$$) ~ 'invalid media file', 'נתיב עם .. נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"path":"apollo/apollo-01/p.m4a","url":"https://example.org/a"}')$$) ~ 'a file or a link', 'קובץ וגם קישור יחד נדחים');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{}')$$) ~ 'a file or a link', 'תוצר ריק נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"url":"http://example.org/a.m4a"}')$$) ~ 'invalid media link', 'קישור שאינו https נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"url":"javascript:alert(1)"}')$$) ~ 'invalid media link', 'קישור שאינו כתובת אתר נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'notebook', '{"url":"https://evil.example.com/notebook"}')$$) ~ 'invalid media link', 'מחברת שאינה אצל Google נדחית');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'notebook', '{"url":"https://notebooklm.google.com.evil.example/notebook"}')$$) ~ 'invalid media link', 'כתובת שמתחזה ל-Google נדחית');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"path":"apollo/apollo-01/p.m4a","topics":[{"t":50,"n":"ב"},{"t":20,"n":"א"}]}')$$) ~ 'invalid media topics', 'נושאים שלא בסדר עולה נדחים');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"path":"apollo/apollo-01/p.m4a","topics":[{"n":"בלי זמן"}]}')$$) ~ 'invalid media topics', 'נושא בלי זמן נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'podcast', '{"path":"apollo/apollo-01/p.m4a","topics":[{"t":5,"n":""}]}')$$) ~ 'invalid media topics', 'נושא בלי שם נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'slides', '{"pages":["apollo/apollo-01/s/01.webp","other/x.webp"]}')$$) ~ 'invalid media file', 'שקף מחוץ לתיקיית הפרק נדחה');
select t.ok(t.err($$select campus.admin_set_course_media('apollo', 'apollo-01', 'slides', '{"pages":[]}')$$) ~ 'a file or a link', 'מצגת בלי שקפים נדחית');

-- ---------- קריאה: כל חשבון פעיל, ורק הקורס שביקש ----------
select t.login(t.u(2));
select t.ok(jsonb_array_length(campus.course_media('apollo')) = 5, 'לומד פעיל רואה את חמשת התוצרים של הקורס');
select t.ok((select x -> 'data' ->> 'path' from jsonb_array_elements(campus.course_media('apollo')) x
              where x ->> 'chapter' = 'apollo-01' and x ->> 'kind' = 'podcast') = 'apollo/apollo-01/podcast-2.m4a', 'הפודקאסט הוא הקובץ האחרון שנשמר');
select t.ok(campus.course_media('other') = '[]'::jsonb, 'קורס בלי תוצרים: רשימה ריקה');

-- ---------- מחיקה ----------
select t.login(t.u(1));
select t.ok((campus.admin_delete_course_media('apollo', 'apollo-02', 'podcast') -> 'previous' ->> 'url') = 'https://example.org/files/ch2.m4a', 'מחיקה מחזירה את מה שנמחק');
select t.ok((campus.admin_delete_course_media('apollo', 'apollo-02', 'podcast') -> 'previous') = 'null'::jsonb, 'מחיקה של מה שלא קיים לא נכשלת');
select t.ok(jsonb_array_length(campus.course_media('apollo')) = 4, 'אחרי המחיקה נשארו ארבעה');
select t.ok((select count(*) from campus.audit_log where action = 'course_media_deleted') = 1, 'מחיקה נרשמת ביומן פעם אחת');

-- ---------- מחסן הקבצים: סגור, קריאה לחשבון פעיל, כתיבה למנהל ----------
select t.logout();
select t.ok((select not public and file_size_limit = 52428800 from storage.buckets where id = 'course-media'), 'המחסן סגור, ועד 50MB לקובץ');
insert into storage.buckets (id, name, public) values ('other-bucket', 'other-bucket', false);

select t.login(t.u(1));
select t.ok(not t.denied($$insert into storage.objects (bucket_id, name) values ('course-media', 'apollo/apollo-01/podcast-2.m4a')$$), 'מנהל מעלה קובץ למחסן');
select t.ok(t.denied($$insert into storage.objects (bucket_id, name) values ('other-bucket', 'x.m4a')$$), 'מנהל לא מעלה למחסן אחר דרך ההרשאה הזו');
select t.login(t.u(2));
select t.ok((select count(*) from storage.objects where bucket_id = 'course-media') = 1, 'לומד פעיל מקבל את הקובץ');
select t.ok(t.denied($$insert into storage.objects (bucket_id, name) values ('course-media', 'apollo/apollo-01/hack.m4a')$$), 'לומד פעיל לא מעלה קובץ');
with d as (delete from storage.objects where bucket_id = 'course-media' returning 1)
select t.ok((select count(*) from d) = 0, 'לומד פעיל לא מוחק קובץ');
with u as (update storage.objects set name = 'apollo/apollo-01/renamed.m4a' where bucket_id = 'course-media' returning 1)
select t.ok((select count(*) from u) = 0, 'לומד פעיל לא משנה קובץ');
select t.login(t.u(3));
select t.ok((select count(*) from storage.objects where bucket_id = 'course-media') = 0, 'חשבון שמחכה לאישור לא רואה קבצים');
select t.login(t.u(4));
select t.ok((select count(*) from storage.objects where bucket_id = 'course-media') = 0, 'חשבון חסום לא רואה קבצים');
select t.logout();
set local role anon;
select t.ok((select count(*) from storage.objects where bucket_id = 'course-media') = 0, 'אורח לא רואה קבצים');
reset role;
select t.login(t.u(1));
with d as (delete from storage.objects where bucket_id = 'course-media' returning 1)
select t.ok((select count(*) from d) = 1, 'מנהל מוחק קובץ מהמחסן');
select t.logout();

rollback;
\echo ALL COURSE MEDIA TESTS PASSED
