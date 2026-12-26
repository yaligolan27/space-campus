-- ההתראה היומית: למי היא פתוחה, איזה מכשיר נרשם, מתי מגיע לשלוח ומה, פעם אחת ביום, ומה הדפדפן לא רואה. רץ בטרנזקציה ומתבטל בסוף.
\set ON_ERROR_STOP on
begin;
create schema t;
create function t.u(k integer) returns uuid language sql immutable as $$ select ('0d000000-0000-4000-8000-00000000000' || k)::uuid $$;
create function t.ok(c boolean, what text) returns void language plpgsql as $$ begin if c is not true then raise exception 'FAILED: %', what; end if; end $$;
create function t.fails(q text, want text) returns void language plpgsql as $$
begin
  execute q;
  raise exception 'FAILED: ran, wanted "%": %', want, q;
exception when others then
  if sqlerrm like 'FAILED:%' or sqlerrm not like '%' || want || '%' then raise exception 'FAILED: got "%", wanted "%"', sqlerrm, want; end if;
end $$;
create function t.me(k integer) returns void language sql as $$ select set_config('request.jwt.claim.sub', case when k > 0 then t.u(k)::text else '' end, true) $$;
create function t.end(k text) returns text language sql immutable as $$ select 'https://fcm.googleapis.com/fcm/send/' || k || ':APA91b_x-1' $$;
create function t.on(k text, p_site text default 'https://space-campus.vercel.app') returns jsonb language sql as $$
  select campus.notice_on(t.end(k), rpad('B', 87, 'k'), rpad('a', 22, '9'), p_site) $$;
create function t.next(k integer, v jsonb) returns void language sql as $$
  insert into campus.user_state (user_id, key, value) values (t.u(k), 'campus:next', v)
  on conflict (user_id, key) do update set value = excluded.value, updated_at = now() $$;
create function t.dev(k text) returns campus_private.notice_devices language sql as $$ select d from campus_private.notice_devices d where d.endpoint = t.end(k) $$;
-- שעון ישראל, בחורף ובקיץ
create function t.il(s text) returns timestamptz language sql immutable as $$ select s::timestamp at time zone 'Asia/Jerusalem' $$;

insert into campus.settings (key, value) values ('registration_mode', '"open"') on conflict (key) do update set value = excluded.value;
insert into campus.invites (email, role) values ('boss@notice.example', 'admin');
insert into auth.users (id, email, raw_user_meta_data, raw_app_meta_data)
  select t.u(k), case k when 1 then 'boss' else 'l' || k end || '@notice.example', '{}', '{"provider":"google"}' from generate_series(1, 4) k;
update campus.profiles set status = 'active' where id in (t.u(1), t.u(2), t.u(3), t.u(4));

-- ---------- למי זה פתוח ----------
select t.ok((select value from campus.settings where key = 'daily_notice') = '"all"', 'open to every active account');
update campus.settings set value = '"admins"' where key = 'daily_notice';      -- וכשהיא פתוחה רק למנהלים:
select t.me(1);
select t.ok(campus.notice_key() is null, 'no key yet, no switch');
select t.ok(campus_private.notice_keep(rpad('B', 87, 'x'), rpad('p', 43, 'x')) ->> 'public' = rpad('B', 87, 'x'), 'the first keys are kept');
select t.ok(campus_private.notice_keep(rpad('B', 87, 'y'), rpad('q', 43, 'y')) = jsonb_build_object('public', rpad('B', 87, 'x'), 'private', rpad('p', 43, 'x')), 'who comes second gets the first ones');
select t.ok(campus.notice_key() = rpad('B', 87, 'x'), 'an admin gets the public key');
select t.me(2);
select t.ok(campus.notice_key() is null, 'a learner does not see it');
select t.fails($$select t.on('l2')$$, 'not open to this account');
select t.me(0);
select t.ok(campus.notice_key() is null, 'nor does a visitor');
select t.fails($$select t.on('x')$$, 'not open to this account');
update campus.settings set value = '"all"' where key = 'daily_notice';
select t.me(2);
select t.ok(campus.notice_key() is not null and t.on('l2') ->> 'ok' = 'true', 'open to all: a learner turns it on');
update campus.profiles set status = 'blocked' where id = t.u(2);
select t.ok(campus.notice_key() is null and not campus_private.notice_open(t.u(2)), 'a blocked account is out');
update campus.profiles set status = 'active' where id = t.u(2);

-- ---------- איזה מכשיר נרשם ----------
select t.fails(format('select campus.notice_on(%L, rpad(''B'', 87, ''k''), rpad(''a'', 22, ''9''), '''')', e), 'invalid device')
  from unnest(array['http://fcm.googleapis.com/fcm/send/abcdefghij', 'https://evil.example/fcm.googleapis.com/abc', 'https://fcm.googleapis.com.evil.example/abc', 'https://evilgoogleapis.com/abcdefgh',
    'https://user@fcm.googleapis.com/abcdefg', 'https://fcm.googleapis.com:8443/abcdefg', 'https://169.254.169.254/latest/meta-data', 'https://web.push.apple.com/a b', 'https://web.push.apple.com/', '',
    'https://web.push.apple.com/' || repeat('x', 1000)]) e;
select t.fails($$select campus.notice_on(t.end('z'), 'short', rpad('a', 22, '9'), '')$$, 'invalid device');
select t.fails($$select campus.notice_on(t.end('z'), rpad('B', 87, 'k'), 'a', '')$$, 'invalid device');
select t.me(3);
select t.ok(campus.notice_on(e, rpad('B', 87, 'k'), rpad('a', 22, '9'), 'https://evil.example') ->> 'ok' = 'true', e)
  from unnest(array['https://web.push.apple.com/QGuQyavXutnMH9kG7wIDAQAB-_', 'https://updates.push.services.mozilla.com/wpush/v2/gAAAAABl', 'https://wns2-am3p.notify.windows.com/w/?token=BQYAAAB%2bxy%3d',
    'https://fcm.googleapis.com/wp/cXz-9:APA91bF']) e;
select t.ok((select count(*) = 4 and bool_and(site = 'https://space-campus.vercel.app') from campus_private.notice_devices where user_id = t.u(3)), 'the four services are known, and an unknown address of a site becomes the campus');
select t.ok(t.on('l3', 'https://apollo-course-il.vercel.app') ->> 'ok' = 'true' and (t.dev('l3')).site = 'https://apollo-course-il.vercel.app', 'the address of the Apollo system is kept');
do $$ begin for i in 1..12 loop perform t.on('many' || i); update campus_private.notice_devices set seen_at = now() - make_interval(secs => 60 - i) where endpoint = t.end('many' || i); end loop; perform t.on('last'); end $$;
select t.ok((select count(*) = 10 from campus_private.notice_devices where user_id = t.u(3)) and (t.dev('last')).id is not null and (t.dev('many12')).id is not null and (t.dev('many1')).id is null, 'ten devices for one person, the newest');

-- אותו מכשיר, אדם אחר
update campus_private.notice_devices set sent_on = '2026-12-06', fails = 3 where endpoint = t.end('l2');
select t.me(2);
select t.ok(t.on('l2') ->> 'ok' = 'true' and (t.dev('l2')).sent_on = '2026-12-06' and (t.dev('l2')).fails = 0, 'turned on again: today is not sent twice');
select t.me(4);
select t.ok(t.on('l2') ->> 'ok' = 'true' and (t.dev('l2')).user_id = t.u(4) and (t.dev('l2')).sent_on is null, 'the device goes to who is signed in on it now');

-- כיבוי
select t.me(2);
select t.ok((campus.notice_off(t.end('l2')) ->> 'removed')::integer = 0 and (t.dev('l2')).id is not null, 'nobody turns off a device of another person');
select t.me(4);
select t.ok((campus.notice_off(t.end('l2')) ->> 'removed')::integer = 1 and (t.dev('l2')).id is null, 'the owner does');
select t.on('a'), t.on('b'), t.on('c');
select t.ok((campus.notice_off(t.end('b'), true) ->> 'removed')::integer = 2 and (t.dev('b')).id is not null, 'signing out of the other devices turns them off too');
select t.ok((campus.notice_off(null, true) ->> 'removed')::integer = 1, 'also when this one never had it');
delete from campus_private.notice_devices;

-- ---------- מה מחכה, ומתי ----------
-- 2026-12-07 הוא יום שני
select t.ok((s).n = 0 and (s).run = 0 and not (s).sys and (s).remind = '20:00', 'nothing is known: nothing waits') from (select campus_private.notice_state(t.u(2), '2026-12-07') s) x;
select t.next(2, '{"v":1,"h":"18:33","t":"2026-12-07","w":8,"q":[["2026-12-08",3],["2026-12-10",14]],"r":[12,"2026-12-06"]}');
select t.ok((s).n = 8 and (s).run = 12 and (s).remind = '18:30', 'today: what is left of it, and the run it keeps') from (select campus_private.notice_state(t.u(2), '2026-12-07') s) x;
select t.ok((s).n = 3 and (s).run = 0, 'a weekday was missed: the run is over, and it is not mentioned') from (select campus_private.notice_state(t.u(2), '2026-12-08') s) x;
select t.ok((campus_private.notice_state(t.u(2), '2026-12-09')).n = 3 and (campus_private.notice_state(t.u(2), '2026-12-10')).n = 14 and (campus_private.notice_state(t.u(2), '2026-12-21')).n = 14, 'later days');
select t.ok((campus_private.notice_state(t.u(2), '2026-12-22')).n = 0, 'whoever has not been in for two weeks gets no more');
select t.next(2, '{"v":1,"t":"2026-12-10","w":0,"q":[["2026-12-13",5]],"r":[7,"2026-12-10"]}');
select t.ok((campus_private.notice_state(t.u(2), '2026-12-10')).n = 0, 'the practice of today is done');
select t.ok((campus_private.notice_state(t.u(2), '2026-12-11')).n = 0, 'nothing waits before the first day of the list');
select t.ok((s).n = 5 and (s).run = 7, 'Friday and Saturday do not break the run') from (select campus_private.notice_state(t.u(2), '2026-12-13') s) x;
select t.next(2, '{"v":1,"t":"2026-12-07","w":4,"q":[],"r":[3,"2026-12-07"]}');
select t.ok((s).n = 4 and (s).run = 0, 'today is counted already: no run at risk') from (select campus_private.notice_state(t.u(2), '2026-12-07') s) x;
select t.next(2, '{"v":1,"t":"2026-12-07","w":0,"q":[],"r":[0,null],"s":"2026-12-06"}');
select t.ok((campus_private.notice_state(t.u(2), '2026-12-07')).sys and not (campus_private.notice_state(t.u(2), '2026-12-22')).sys, 'the practice of the in-person course waits, for two weeks as well');
select t.next(2, '{"v":1,"t":"2026-12-07","w":6,"q":[],"r":[0,null],"s":"2026-12-07"}');
select t.ok(not (s).sys and (s).n = 6, 'it is done, and the one of the campus waits') from (select campus_private.notice_state(t.u(2), '2026-12-07') s) x;
do $$ declare v text; s record; begin
  foreach v in array array['"x"', '7', '[]', '{}', 'null', '{"t":"2026-12-01","q":"x"}', '{"t":"2026-12-01","q":[["2026-12-01","x"]]}', '{"t":"2026-12-01","q":[7,[null]]}', '{"t":"2026-12-07","w":"many"}', '{"t":"2026-12-07","w":-4}', '{"t":7,"w":[]}'] loop
    perform t.next(2, v::jsonb); select * into s from campus_private.notice_state(t.u(2), '2026-12-07');
    perform t.ok(s.n = 0 and s.run = 0 and not s.sys, 'a broken value is nothing: ' || v);
  end loop;
  perform t.next(2, '{"t":"2026-12-07","w":5,"r":"x"}'); select * into s from campus_private.notice_state(t.u(2), '2026-12-07');
  perform t.ok(s.run = 0, 'and a broken run is no run');
end $$;
select t.next(2, '{"v":1,"h":"99:99","t":"2026-12-07","w":999,"q":[],"r":[99999999,"2026-12-06"]}');
select t.ok((s).n = 30 and (s).run = 9999 and (s).remind = '20:00', 'numbers stay in their bounds') from (select campus_private.notice_state(t.u(2), '2026-12-07') s) x;

-- ---------- למי שולחים עכשיו ----------
select t.me(2), t.on('p2'); select t.me(3), t.on('p3'); select t.me(4), t.on('p4');
select t.next(2, '{"v":1,"h":"20:00","t":"2026-12-07","w":8,"q":[["2026-12-08",9]],"r":[12,"2026-12-06"]}');
select t.next(3, '{"v":1,"h":"20:00","t":"2026-12-07","w":0,"q":[["2026-12-08",4]],"r":[2,"2026-12-07"]}');
select t.next(4, '{"v":1,"h":"07:15","t":"2026-12-07","w":2,"q":[["2026-12-08",2]],"r":[0,null]}');
create function t.due(s text) returns text language sql stable as $$
  select coalesce(string_agg(right(p.email, -1)::text, ',' order by p.email), '') from campus_private.notice_due(t.il(s)) x
    join campus_private.notice_devices d on d.id = x.device join (select id, left(email, 2) as email from auth.users) p on p.id = d.user_id $$;
select t.ok(t.due('2026-12-07 19:59') = '' and t.due('2026-12-07 20:00') = '2' and t.due('2026-12-07 20:29') = '2' and t.due('2026-12-07 20:30') = '', 'half an hour from the hour that was chosen, and only who still has a practice');
select t.ok(t.due('2026-12-07 07:15') = '4' and t.due('2026-12-08 20:05') = '2,3' and t.due('2026-12-08 07:20') = '4', 'each at their own hour, and the next day whoever has questions');
select t.ok(t.due('2026-12-11 20:00') = '' and t.due('2026-12-12 20:00') = '' and t.due('2026-12-13 20:00') = '2,3', 'not on Friday and Saturday');
select t.next(2, '{"v":1,"h":"20:00","t":"2026-07-01","w":0,"q":[["2026-07-02",9]],"r":[0,null]}');
select t.ok(t.due('2026-07-07 20:00') = '2' and (t.il('2026-07-07 20:00') at time zone 'UTC')::time = '17:00' and (t.il('2026-12-07 20:00') at time zone 'UTC')::time = '18:00', 'the hour of Israel, in summer and in winter');
update campus.settings set value = '"admins"' where key = 'daily_notice';
select t.ok(t.due('2026-12-07 20:00') = '', 'closed to learners: nothing is sent, also to a device that was turned on');
update campus.settings set value = '"all"' where key = 'daily_notice';

-- ---------- סבב: נפתח רק כשיש למי, נלקח פעם אחת, ואף אחד לא מקבל שתיים באותו יום ----------
select t.next(2, '{"v":1,"h":"20:00","t":"2026-12-07","w":8,"q":[["2026-12-08",9]],"r":[12,"2026-12-06"]}');
select t.ok(campus_private.notice_tick(t.il('2026-12-07 19:55')) is null and not exists (select 1 from campus_private.notice_runs), 'nobody now: no run, and the service is not called');
create temp table r as select campus_private.notice_tick(t.il('2026-12-07 20:00')) as a, campus_private.notice_tick(t.il('2026-12-07 20:00')) as b;
create temp table c as select campus_private.notice_claim(a, t.il('2026-12-07 20:00')) as j from r;
select t.ok(jsonb_array_length(j -> 'list') = 1 and j -> 'keys' ->> 'private' = rpad('p', 43, 'x') and j -> 'list' -> 0 @> jsonb_build_object('endpoint', t.end('p2'), 'n', 8, 'run', 12, 'sys', false, 'site', 'https://space-campus.vercel.app'), 'the service gets the keys, and to whom to send what') from c;
select t.ok(campus_private.notice_claim(a, t.il('2026-12-07 20:00')) is null, 'a run is taken once') from r;
select t.ok(campus_private.notice_claim(b, t.il('2026-12-07 20:05')) -> 'list' = '[]', 'a second run of the same hour finds nobody') from r;
select t.ok(campus_private.notice_tick(t.il('2026-12-07 20:05')) is null and (t.dev('p2')).sent_on = '2026-12-07', 'sent today: no more today');
select t.ok(campus_private.notice_tick(t.il('2026-12-08 20:00')) is not null, 'tomorrow again');
select t.ok(campus_private.notice_claim(gen_random_uuid()) is null and campus_private.notice_claim(null) is null, 'a number that was made up opens nothing');
insert into campus_private.notice_runs (id, kind, at) values (t.u(9), 'day', now() - interval '11 minutes'), (t.u(8), 'day', now() - interval '31 days');
select t.ok(campus_private.notice_claim(t.u(9)) is null, 'nor does an old one');

-- מה קרה
select campus_private.notice_done(a, jsonb_build_array(jsonb_build_object('id', (t.dev('p2')).id, 'status', 201))) from r;
select t.ok((select sent = 1 and gone = 0 and failed = 0 from campus_private.notice_runs where id = a), 'counted') from r;
select campus_private.notice_done(b, jsonb_build_array(jsonb_build_object('id', (t.dev('p2')).id, 'status', 503), jsonb_build_object('id', (t.dev('p3')).id, 'status', 410))) from r;
select t.ok((select sent = 0 and gone = 1 and failed = 1 from campus_private.notice_runs where id = b) and (t.dev('p2')).fails = 1 and (t.dev('p3')).id is null, 'a device that is gone is forgotten, a failure is counted') from r;
do $$ begin for i in 1..5 loop perform campus_private.notice_done(null, jsonb_build_array(jsonb_build_object('id', (t.dev('p2')).id, 'status', 0))); end loop; end $$;
select t.ok((t.dev('p2')).fails = 6, 'six in a row');
select campus_private.notice_done(null, jsonb_build_array(jsonb_build_object('id', (t.dev('p2')).id, 'status', 200)));
select t.ok((t.dev('p2')).fails = 0, 'one that arrived clears them');
do $$ begin for i in 1..7 loop perform campus_private.notice_done(null, jsonb_build_array(jsonb_build_object('id', (t.dev('p2')).id, 'status', 0))); end loop; end $$;
select t.ok((t.dev('p2')).id is null, 'after seven in a row the device is forgotten');
select t.me(2), t.on('p2');
select t.ok(campus_private.notice_tick(t.il('2026-12-08 20:00')) is not null, 'a device that is turned on again gets one');
select t.ok(not exists (select 1 from campus_private.notice_runs where id = t.u(8)), 'runs of a month ago are deleted');

-- ---------- דוגמה ----------
select t.me(4);
select t.fails($$select campus.notice_try(t.end('p2'))$$, 'invalid device');
create temp table y as select campus.notice_try(t.end('p4')) as j;
select t.ok(j = '{"ok": false}', 'there is no way out of the test database, and it says so') from y;
select t.ok(jsonb_array_length(j -> 'list') = 1 and j -> 'list' -> 0 ->> 'endpoint' = t.end('p4') and (j -> 'list' -> 0 ->> 'try')::boolean and (t.dev('p4')).sent_on is null, 'the sample goes to this device alone, and is not the one of today')
  from (select campus_private.notice_claim(id) as j from campus_private.notice_runs where kind = 'try' and user_id = t.u(4)) x;
do $$ begin for i in 1..4 loop perform campus.notice_try(t.end('p4')); end loop; end $$;
select t.fails($$select campus.notice_try(t.end('p4'))$$, 'too many requests');

-- הקריאה לשירות: רק מספר הסבב יוצא
create schema net;
create table net.q (url text, body jsonb, headers jsonb, ms integer);
create function net.http_post(url text, body jsonb default '{}', params jsonb default '{}', headers jsonb default '{}', timeout_milliseconds integer default 5000) returns bigint language sql as $$
  insert into net.q values (url, body, headers, timeout_milliseconds) returning 1::bigint $$;
create temp table z as select campus_private.notice_start() as id;
select t.ok((select url = 'https://nnwacphiiwauzytzhsgw.supabase.co/functions/v1/notice' and body = jsonb_build_object('run', z.id) from net.q), 'the service is called with the number of the run, and nothing else') from z;
select t.ok(campus_private.notice_claim(id) = jsonb_build_object('keys', jsonb_build_object('public', rpad('B', 87, 'x'), 'private', rpad('p', 43, 'x')), 'list', '[]'::jsonb), 'the first run only brings the keys') from z;

-- ---------- מה הדפדפן לא רואה, מה לא נכנס לגיבוי, ומה נמחק עם החשבון ----------
select t.ok(not has_function_privilege(r, p.oid, 'execute'), r || ' ' || p.proname)
  from unnest(array['anon', 'authenticated']) r, pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'campus_private' and p.proname like 'notice\_%';
select t.ok(not has_table_privilege(r, c.oid, 'select, insert, update, delete') and c.relrowsecurity, r || ' ' || c.relname)
  from unnest(array['anon', 'authenticated']) r, pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'campus_private' and c.relkind = 'r' and c.relname like 'notice\_%';
select t.ok(not has_function_privilege('anon', p.oid, 'execute') and has_function_privilege('authenticated', p.oid, 'execute'), p.proname)
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'campus' and p.proname like 'notice\_%';
select t.ok(not exists (select 1 from campus_private.backup_tables() where tbl like '%notice%') and exists (select 1 from campus_private.backup_tables() where tbl = 'campus.user_state'), 'the addresses of devices are not copied to the backups');
delete from auth.users where id = t.u(4);
select t.ok((t.dev('p4')).id is null and not exists (select 1 from campus_private.notice_runs where user_id = t.u(4)), 'deleted with the account');
rollback;
\echo ALL DAILY NOTICE TESTS PASSED
