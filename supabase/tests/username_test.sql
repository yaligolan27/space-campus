-- חשבונות בשם משתמש: מי יכול לפתוח, מה נחסם, ומי מאפס סיסמה. רץ בטרנזקציה ומתבטל בסוף.
\set ON_ERROR_STOP on
begin;
create schema t;
create function t.u(k integer) returns uuid language sql immutable as $$ select ('0c000000-0000-4000-8000-00000000000' || k)::uuid $$;
create function t.ok(c boolean, what text) returns void language plpgsql as $$ begin if c is not true then raise exception 'FAILED: %', what; end if; end $$;
create function t.fails(q text, want text) returns void language plpgsql as $$
begin
  execute q;
  raise exception 'FAILED: ran, wanted "%": %', want, q;
exception when others then
  if sqlerrm like 'FAILED:%' or sqlerrm not like '%' || want || '%' then raise exception 'FAILED: got "%", wanted "%"', sqlerrm, want; end if;
end $$;
create function t.add(k integer, p_email text, p_provider text default 'email') returns void language sql as $$
  insert into auth.users (id, email, raw_user_meta_data, raw_app_meta_data) values (t.u(k), p_email, '{}', jsonb_build_object('provider', p_provider)) $$;

insert into campus.settings (key, value) values ('registration_mode', '"open"') on conflict (key) do update set value = excluded.value;
insert into campus.invites (email, role) values ('boss@un.example', 'admin'), ('guest@un.example', 'admin');

-- מייל אמיתי נכנס רק עם Google: אי אפשר לתפוס את ההזמנה של אדם אחר עם סיסמה
select t.fails($$select t.add(1, 'guest@un.example')$$, 'signs in with Google only');
select t.ok((select accepted_at is null from campus.invites where email = 'guest@un.example'), 'the invitation still waits for its owner');
select t.add(1, 'boss@un.example', 'google');
select t.ok((select role = 'admin' and status = 'active' from campus.profiles where id = t.u(1)), 'the invited address gets its role with Google');

-- שם משתמש נוצר רק דרך השירות, פעם אחת לכל בקשה
select t.fails($$select t.add(2, 'noa@campus.invalid')$$, 'opened by the campus only');
select t.ok(campus_private.username_begin('No', 'n1') = 'bad' and campus_private.username_begin('נועה', 'n1') = 'bad', 'bad names');
select t.ok(campus_private.username_begin(' Noa ', 'n1') = 'ok', 'asked');
select t.add(2, 'noa@campus.invalid');
select t.ok((select role = 'student' and status = 'pending' and display_name = 'noa' from campus.profiles where id = t.u(2)), 'an ordinary account named by its user name');
select t.ok(campus_private.username_begin('noa', 'n1') = 'taken', 'a name is taken once');
select t.fails($$update auth.users set email = 'guest@un.example' where id = t.u(2)$$, 'keeps its name');
select t.fails($$update auth.users set email = 'noa@campus.invalid' where id = t.u(1)$$, 'keeps its name');

-- נכנסים לקמפוס בלי טופס, כמו עם Google
select set_config('request.jwt.claim.sub', t.u(2)::text, true);
select t.ok((campus.register('noa', '') -> 'profile' ->> 'status') = 'active', 'registered and in');

-- תפקיד לשם משתמש: רק לחשבון קיים
select set_config('request.jwt.claim.sub', t.u(1)::text, true);
select t.fails($$select campus.admin_add_admin('dana@campus.invalid')$$, 'username not found: dana');
select t.ok(campus.admin_invite(array['dana@campus.invalid', 'real@example.com'])::text ~ 'invalid.*invited|"invalid"', 'a list goes on after a user name that does not exist');
select t.ok(exists (select 1 from campus.invites where email = 'real@example.com') and not exists (select 1 from campus.invites where email = 'dana@campus.invalid'), 'the address after it is invited, the missing name is not');
select t.fails($$insert into campus.invites (email) values ('dana@campus.invalid')$$, 'username not found: dana');
select t.fails($$select campus.admin_set_commander('dana@campus.invalid', true)$$, 'invalid email');
select campus.admin_set_commander('noa@campus.invalid', true);
select t.ok(campus.team_add(array['dana@campus.invalid'], 'noa@campus.invalid')::text like '%"invalid"%', 'a missing name on the list of a commander is told');
select t.ok(exists (select 1 from campus.campus_commanders where email = 'noa@campus.invalid'), 'an existing user name is appointed');

-- איפוס: רק מנהל, רק לשם משתמש, לא לעצמו, ונרשם ביומן
select t.ok(campus_private.username_reset(t.u(1), t.u(2)) = 'noa', 'an admin resets');
select t.ok((select count(*) = 1 from campus.audit_log where action = 'password_reset' and actor = t.u(1) and target_user = t.u(2)), 'written in the log');
select t.fails($$select campus_private.username_reset(t.u(2), t.u(1))$$, 'admin only');
select t.fails($$select campus_private.username_reset(t.u(1), t.u(1))$$, 'cannot change your own access');
select t.fails($$select campus_private.username_reset(t.u(1), t.u(9))$$, 'user not found');

-- השם לא חוזר לשימוש אחרי מחיקה, ולכן גם לא המינוי שנשאר עליו
delete from auth.users where id = t.u(2);
select t.ok(campus_private.username_begin('noa', 'n1') = 'taken', 'a deleted name stays taken');

-- תקרות, והרשמה בהזמנה בלבד
select t.ok(campus_private.username_begin('one', 'n2', 1) = 'ok' and campus_private.username_begin('two', 'n2', 1) = 'busy' and campus_private.username_begin('two', 'n3', 1) = 'ok', 'per network');
select t.ok(campus_private.username_begin('six', 'n4', 60, 2) = 'busy', 'per day');
update campus.settings set value = '"invite"' where key = 'registration_mode';
select t.ok(campus_private.username_begin('six', 'n4') = 'closed', 'closed when by invitation only');

-- שום דפדפן לא מגיע לפונקציות ולטבלאות
select t.ok(not has_function_privilege(r, f, 'execute'), r || ' ' || f)
  from unnest(array['anon', 'authenticated']) r,
       unnest(array['campus_private.username_begin(text,text,integer,integer)', 'campus_private.username_reset(uuid,uuid)', 'campus_private.username_of(text)']) f;
select t.ok(not has_table_privilege(r, f, 'select'), r || ' ' || f)
  from unnest(array['anon', 'authenticated']) r, unnest(array['campus_private.usernames', 'campus_private.username_requests']) f;
rollback;
\echo ALL USERNAME TESTS PASSED
