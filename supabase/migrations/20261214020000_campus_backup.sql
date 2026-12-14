-- קמפוס חלל: גיבוי יומי בתוך בסיס הנתונים, ודרך בדוקה להחזיר ממנו שורות.
--
-- למה: בתוכנית החינמית של Supabase אין גיבויים, והגיבוי החיצוני (db-backup.yml) מעולם לא רץ. מחיקה אחת של משתמש
-- בלוח של Supabase מוחקת איתה בשרשרת את הפרופיל, ההתקדמות, הבקשות, הנוכחות והערות המפקדים שלו, ואין דרך חזרה.
--
-- מה יש כאן:
--   סכמה campus_backup          עותקים של כל הטבלאות (campus, campus_private, campus_meta, ומשתמשי הכניסה), עותק אחד ביום.
--                               חוץ ממיקום הבסיס (campus_private.geofences), שלא מועתק לשום מקום.
--   campus_private.backup_take()     לוקח עותק עכשיו.
--   campus_private.backup_prune()    שומר 14 יום אחורה, ואחר כך עותק אחד לשבוע עד 8 שבועות, ולא יותר מ-100MB בסך הכול.
--   campus_private.backup_restore()  מחזיר שורות מעותק. ברירת המחדל רק מדווחת מה חסר, בלי לשנות דבר.
--   campus.admin_backup_status()     ללוח הבקרה: מתי נלקח העותק האחרון, והאם יש גיבוי גם מחוץ ל-Supabase. מנהל בלבד.
--   משימה יומית (pg_cron)             00:15 UTC, בערך 02:15 בלילה בישראל.
--
-- מה זה לא: העותקים יושבים באותו פרויקט. הם מגינים ממחיקה בטעות, מבאג ומעדכון מבנה שהשתבש, אבל לא מאובדן של
-- הפרויקט כולו. לזה צריך גיבוי מחוץ לפרויקט (db-backup.yml, מוצפן) או תוכנית בתשלום. ראו docs/backup.md.
--
-- פרטיות: עותק מכיל את אותם נתונים אישיים שבטבלאות, ולכן שורה שנמחקה נשארת בעותקים עד 8 שבועות.
-- אף דפדפן לא מגיע לסכמה הזאת: היא לא חשופה ב-API, אין עליה הרשאות ל-anon או ל-authenticated, ו-RLS חוסם הכול.
-- המיגרציה מוסיפה בלבד, חוץ משינוי אחד: campus.handle_new_user() מדלג כשמשתמש מוחזר מגיבוי (שלוש שורות בראשו).

create schema if not exists campus_backup;
revoke all on schema campus_backup from public, anon, authenticated;

create table campus_backup.snapshots (
  id        bigint generated always as identity primary key,
  taken_at  timestamptz not null default now(),
  reason    text not null default 'manual',     -- daily | manual | before:<גרסת מיגרציה>
  tables    integer not null default 0,
  row_count bigint not null default 0,
  bytes     bigint not null default 0            -- גודל התוכן של העותק הזה (לפני שיתוף עם עותקים זהים)
);

-- התוכן עצמו, לפי טביעת אצבע: טבלה שלא השתנתה מאתמול נשמרת פעם אחת בלבד.
create table campus_backup.blobs (
  hash       text primary key,
  data       jsonb not null,                    -- מערך של שורות, כל שורה כפי ש-to_jsonb מחזיר אותה
  bytes      bigint not null,
  created_at timestamptz not null default now()
);

create table campus_backup.snapshot_tables (
  snapshot_id bigint not null references campus_backup.snapshots (id) on delete cascade,
  tbl         text not null,                    -- schema.table
  row_count   integer not null,
  hash        text not null references campus_backup.blobs (hash),
  primary key (snapshot_id, tbl)
);
create index snapshot_tables_hash_idx on campus_backup.snapshot_tables (hash);

-- הגיבוי שמחוץ ל-Supabase (scripts/db-backup.sh) רושם כאן כל ריצה שהצליחה, כדי שלוח הבקרה ידע אם הוא קיים בכלל.
create table campus_backup.offsite_runs (
  id       bigint generated always as identity primary key,
  taken_at timestamptz not null default now(),
  bytes    bigint,
  note     text
);

alter table campus_backup.offsite_runs enable row level security;
alter table campus_backup.snapshots enable row level security;
alter table campus_backup.blobs enable row level security;
alter table campus_backup.snapshot_tables enable row level security;
revoke all on all tables in schema campus_backup from public, anon, authenticated;

-- ---------------------------------------------------------------
-- אילו טבלאות נכנסות לעותק: כל מה שבסכמות של הקמפוס, ומשתמשי הכניסה (בלעדיהם אי אפשר להחזיר חשבון שנמחק).
-- טבלה חדשה בסכמות האלה נכנסת לבד, בלי לגעת בקוד הזה.
-- יוצא מן הכלל אחד, בכוונה: campus_private.geofences. מיקום הבסיס נשמר במקום אחד בלבד ולא מועתק לשום מקום,
-- גם לא לגיבוי. אחרי החזרה של מחזור שנמחק, מגדירים את האזור מחדש במסך ההגדרות של הסגל.
-- ---------------------------------------------------------------
create or replace function campus_private.backup_tables()
returns table (tbl text, rel regclass)
language sql stable
set search_path = ''
as $$
  select format('%I.%I', n.nspname, c.relname), c.oid::regclass
  from pg_catalog.pg_class c
  join pg_catalog.pg_namespace n on n.oid = c.relnamespace
  where c.relkind = 'r'
    and (n.nspname in ('campus', 'campus_private', 'campus_meta')
         or (n.nspname = 'auth' and c.relname in ('users', 'identities')))
    and not (n.nspname = 'campus_private' and c.relname = 'geofences')
  order by 1;
$$;

-- ---------------------------------------------------------------
-- מה נשמר ולכמה זמן
-- ---------------------------------------------------------------
create or replace function campus_private.backup_prune(
  p_daily_days   integer default 14,
  p_weekly_weeks integer default 8,
  p_max_mb       integer default 100)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_deleted integer := 0;
  v_oldest  bigint;
begin
  -- ישן מחלון השבועות: נמחק. ישן מחלון הימים: נשאר רק העותק הראשון של כל שבוע.
  with gone as (
    delete from campus_backup.snapshots s
    where s.taken_at < now() - make_interval(weeks => p_weekly_weeks)
       or (s.taken_at < now() - make_interval(days => p_daily_days)
           and exists (select 1 from campus_backup.snapshots o
                       where date_trunc('week', o.taken_at at time zone 'UTC') = date_trunc('week', s.taken_at at time zone 'UTC')
                         and o.taken_at >= now() - make_interval(weeks => p_weekly_weeks)
                         and o.id < s.id))
    returning 1)
  select count(*) into v_deleted from gone;
  delete from campus_backup.blobs b
   where not exists (select 1 from campus_backup.snapshot_tables t where t.hash = b.hash);

  -- תקרת נפח: בסיס הנתונים החינמי מוגבל ל-500MB. מוחקים מהישן לחדש, ותמיד נשארים שני העותקים האחרונים.
  loop
    exit when (select coalesce(sum(b.bytes), 0) from campus_backup.blobs b) <= p_max_mb::bigint * 1024 * 1024;
    exit when (select count(*) from campus_backup.snapshots) <= 2;
    select min(id) into v_oldest from campus_backup.snapshots;
    delete from campus_backup.snapshots where id = v_oldest;
    delete from campus_backup.blobs b
     where not exists (select 1 from campus_backup.snapshot_tables t where t.hash = b.hash);
    v_deleted := v_deleted + 1;
  end loop;
  return v_deleted;
end;
$$;

-- ---------------------------------------------------------------
-- לקיחת עותק
-- ---------------------------------------------------------------
create or replace function campus_private.backup_take(p_reason text default 'manual')
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id    bigint;
  v_t     record;
  v_data  jsonb;
  v_text  text;
  v_hash  text;
  v_n     integer := 0;
  v_rows  bigint := 0;
  v_bytes bigint := 0;
begin
  perform pg_advisory_xact_lock(hashtext('campus_backup'));      -- עותק אחד בכל רגע
  insert into campus_backup.snapshots (reason)
  values (left(coalesce(nullif(btrim(p_reason), ''), 'manual'), 80))
  returning id into v_id;

  for v_t in select * from campus_private.backup_tables() loop
    -- סדר קבוע של השורות, כדי שטבלה שלא השתנתה תקבל אותה טביעת אצבע כמו אתמול
    execute format('select coalesce(jsonb_agg(to_jsonb(t) order by to_jsonb(t)::text), ''[]''::jsonb) from %s t', v_t.rel)
      into v_data;
    v_text := v_data::text;
    v_hash := encode(sha256(convert_to(v_text, 'UTF8')), 'hex');
    insert into campus_backup.blobs (hash, data, bytes)
    values (v_hash, v_data, octet_length(v_text))
    on conflict (hash) do nothing;
    insert into campus_backup.snapshot_tables (snapshot_id, tbl, row_count, hash)
    values (v_id, v_t.tbl, jsonb_array_length(v_data), v_hash);
    v_n := v_n + 1;
    v_rows := v_rows + jsonb_array_length(v_data);
    v_bytes := v_bytes + octet_length(v_text);
  end loop;

  update campus_backup.snapshots set tables = v_n, row_count = v_rows, bytes = v_bytes where id = v_id;
  perform campus_private.backup_prune();
  return v_id;
end;
$$;

-- ---------------------------------------------------------------
-- החזרה מעותק
--   p_tables  אילו טבלאות ('campus.user_state' ...). null = כל מה שבעותק.
--   p_mode    'missing'   מחזיר רק שורות שאינן קיימות היום (לפי כל מפתח ייחודי). שורה קיימת לא משתנה.
--             'overwrite' גם מחזיר שורות קיימות לערכים שבעותק (לפי המפתח הראשי). שורות שאינן בעותק לא נמחקות.
--   p_user    רק השורות של חשבון אחד (המקרה הנפוץ: משתמש שנמחק בטעות). טבלאות שאינן אישיות מדולגות.
--   p_apply   false (ברירת המחדל): רק דוח, שום דבר לא משתנה. true: מבצע.
-- שום מצב לא מוחק שורות. הטבלאות מוחזרות בסדר שמכבד את הקשרים ביניהן (קודם משתמש, אחר כך מה שתלוי בו).
-- בזמן ההחזרה הטריגרים של הטבלאות כבויים, כדי שהשורות יחזרו בדיוק כפי שהיו (בלי תאריך עדכון חדש ובלי רישום כפול).
-- ---------------------------------------------------------------
create or replace function campus_private.backup_restore(
  p_snapshot bigint,
  p_tables   text[]  default null,
  p_mode     text    default 'missing',
  p_user     uuid    default null,
  p_apply    boolean default false)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_snap     record;
  v_left     text[];
  v_round    text[];
  v_tbl      text;
  v_rel      regclass;
  v_data     jsonb;
  v_cols     text;
  v_sel      text;
  v_lost     bigint;
  v_pk       text[];
  v_match    text;
  v_set      text;
  v_key      text;
  v_enrolls  jsonb;
  v_missing  bigint;
  v_written  bigint;
  v_total    bigint := 0;
  v_ours     boolean;
  v_seq      record;
  v_report   jsonb := '{}'::jsonb;
begin
  if p_mode is null or p_mode not in ('missing', 'overwrite') then
    raise exception 'p_mode must be missing or overwrite' using errcode = '22023';
  end if;
  select s.id, s.taken_at, s.reason into v_snap from campus_backup.snapshots s where s.id = p_snapshot;
  if not found then
    raise exception 'no such snapshot: %', p_snapshot using errcode = '22023';
  end if;

  select array_agg(t.tbl order by t.tbl) into v_left
  from campus_backup.snapshot_tables t
  where t.snapshot_id = p_snapshot and (p_tables is null or t.tbl = any (p_tables));
  if p_tables is not null and coalesce(array_length(v_left, 1), 0) <> (select count(distinct x) from unnest(p_tables) x) then
    raise exception 'not in snapshot %: %', p_snapshot,
      (select string_agg(x, ', ') from unnest(p_tables) x where not (x = any (coalesce(v_left, '{}'::text[]))))
      using errcode = '22023';
  end if;

  if p_user is not null then           -- הבקשות של החשבון, כדי למצוא את הנוכחות וההערות שתלויות בהן
    select coalesce(jsonb_agg(e -> 'id'), '[]'::jsonb) into v_enrolls
    from campus_backup.snapshot_tables t
    join campus_backup.blobs b on b.hash = t.hash
    cross join lateral jsonb_array_elements(b.data) e
    where t.snapshot_id = p_snapshot and t.tbl = 'campus.enrollments' and e ->> 'user_id' = p_user::text;
  end if;

  if p_apply then
    perform pg_advisory_xact_lock(hashtext('campus_backup'));
    perform set_config('campus.restoring', 'on', true);       -- campus.handle_new_user() מדלג: המשתמש חוזר עם הפרופיל שלו
  end if;

  while coalesce(array_length(v_left, 1), 0) > 0 loop
    -- הסיבוב הבא: טבלאות שכל מה שהן תלויות בו כבר הוחזר (או שאינו חלק מההחזרה הזאת)
    select array_agg(x order by x) into v_round
    from unnest(v_left) x
    where to_regclass(x) is null
       or not exists (
            select 1 from pg_catalog.pg_constraint k
            where k.contype = 'f' and k.conrelid = to_regclass(x) and k.confrelid <> k.conrelid
              and exists (select 1 from unnest(v_left) y where to_regclass(y) = k.confrelid));
    if v_round is null then v_round := v_left; end if;          -- תלות מעגלית: ממשיכים לפי סדר השמות

    foreach v_tbl in array v_round loop
      v_rel := to_regclass(v_tbl);
      if v_rel is null then
        v_report := v_report || jsonb_build_object(v_tbl, jsonb_build_object('skipped', 'the table no longer exists'));
        continue;
      end if;
      select b.data into v_data
      from campus_backup.snapshot_tables t join campus_backup.blobs b on b.hash = t.hash
      where t.snapshot_id = p_snapshot and t.tbl = v_tbl;

      if p_user is not null then
        v_key := case
          when v_tbl in ('auth.users', 'campus.profiles') then 'id'
          when exists (select 1 from pg_catalog.pg_attribute a where a.attrelid = v_rel and a.attname = 'user_id' and not a.attisdropped) then 'user_id'
          when exists (select 1 from pg_catalog.pg_attribute a where a.attrelid = v_rel and a.attname = 'enrollment_id' and not a.attisdropped) then 'enrollment_id'
          else null end;
        if v_key is null then
          v_report := v_report || jsonb_build_object(v_tbl, jsonb_build_object('skipped', 'not a per-account table'));
          continue;
        end if;
        select coalesce(jsonb_agg(e), '[]'::jsonb) into v_data
        from jsonb_array_elements(v_data) e
        where case when v_key = 'enrollment_id' then v_enrolls @> jsonb_build_array(e -> 'enrollment_id')
                   else e ->> v_key = p_user::text end;
      end if;

      if jsonb_array_length(v_data) = 0 then
        v_report := v_report || jsonb_build_object(v_tbl, jsonb_build_object('in_snapshot', 0, 'missing', 0));
        continue;
      end if;

      -- עמודות שקיימות היום, שאינן מחושבות, ושהיו בעותק. עמודה שנוספה מאז מקבלת את ברירת המחדל שלה.
      -- בעותק, null של JSON ו-NULL של בסיס הנתונים נראים אותו דבר. בעמודת JSON שחייבת ערך זה יכול להיות רק null של JSON.
      select string_agg(quote_ident(a.attname), ', ' order by a.attnum),
             string_agg(case when a.attnotnull and a.atttypid in ('jsonb'::regtype, 'json'::regtype)
                             then format('coalesce(s.%I, ''null''::%s)', a.attname, a.atttypid::regtype)
                             else format('s.%I', a.attname) end, ', ' order by a.attnum)
        into v_cols, v_sel
      from pg_catalog.pg_attribute a
      where a.attrelid = v_rel and a.attnum > 0 and not a.attisdropped and a.attgenerated = '' and (v_data -> 0) ? a.attname;
      select array_agg(a.attname order by k.ord) into v_pk
      from pg_catalog.pg_index i
      cross join lateral unnest(i.indkey) with ordinality k (attnum, ord)
      join pg_catalog.pg_attribute a on a.attrelid = i.indrelid and a.attnum = k.attnum
      where i.indrelid = v_rel and i.indisprimary;

      v_missing := null;
      if v_pk is not null then
        select string_agg(format('t.%1$I = s.%1$I', c), ' and ') into v_match from unnest(v_pk) c;
        execute format('select count(*) from jsonb_populate_recordset(null::%s, $1) s where not exists (select 1 from %s t where %s)',
                       v_rel, v_rel, v_match)
          into v_missing using v_data;
      end if;

      v_written := null;
      if p_apply then
        v_ours := split_part(v_tbl, '.', 1) in ('campus', 'campus_private', 'campus_meta');
        if v_ours then execute format('alter table %s disable trigger user', v_rel); end if;
        v_set := null;
        if p_mode = 'overwrite' and v_pk is not null then
          select string_agg(format('%1$I = excluded.%1$I', a.attname), ', ' order by a.attnum) into v_set
          from pg_catalog.pg_attribute a
          where a.attrelid = v_rel and a.attnum > 0 and not a.attisdropped and a.attgenerated = ''
            and (v_data -> 0) ? a.attname and not (a.attname = any (v_pk));
        end if;
        if v_set is not null then
          execute format('insert into %s (%s) overriding system value select %s from jsonb_populate_recordset(null::%s, $1) s on conflict (%s) do update set %s',
                         v_rel, v_cols, v_sel, v_rel,
                         (select string_agg(quote_ident(c), ', ') from unnest(v_pk) c), v_set)
            using v_data;
        else
          execute format('insert into %s (%s) overriding system value select %s from jsonb_populate_recordset(null::%s, $1) s on conflict do nothing',
                         v_rel, v_cols, v_sel, v_rel)
            using v_data;
        end if;
        get diagnostics v_written = row_count;
        if v_ours then execute format('alter table %s enable trigger user', v_rel); end if;
        v_total := v_total + v_written;

        -- שורה שלא חזרה כי שורה אחרת כבר מחזיקה באותו ערך ייחודי (למשל: מי שנמחק נכנס שוב וקיבל חשבון חדש עם אותו מייל).
        -- עוצרים הכול, כדי לא להחזיר חצי חשבון. שום דבר לא משתנה עד שמחליטים מה לעשות עם השורה החדשה.
        if v_pk is not null then
          execute format('select count(*) from jsonb_populate_recordset(null::%s, $1) s where not exists (select 1 from %s t where %s)',
                         v_rel, v_rel, v_match)
            into v_lost using v_data;
          if v_lost > 0 then
            raise exception 'restore stopped, nothing was changed: % row(s) of % cannot come back because a newer row already holds the same unique value', v_lost, v_tbl
              using errcode = '23505',
                    hint = 'Typical case: the person signed in again after the deletion and got a new, empty account with the same e-mail. Remove the new row first, then run the restore again.';
          end if;
        end if;

        -- מספור אוטומטי: ממשיך אחרי המספר הגבוה ביותר שחזר
        for v_seq in
          select a.attname, pg_get_serial_sequence(v_tbl, a.attname) as seq
          from pg_catalog.pg_attribute a
          where a.attrelid = v_rel and a.attnum > 0 and not a.attisdropped
        loop
          if v_seq.seq is not null then
            execute format('select setval(%L, greatest((select coalesce(max(%I), 1) from %s), (select last_value from %s)))',
                           v_seq.seq, v_seq.attname, v_rel, v_seq.seq);
          end if;
        end loop;
      end if;

      v_report := v_report || jsonb_build_object(v_tbl, jsonb_strip_nulls(jsonb_build_object(
        'in_snapshot', jsonb_array_length(v_data), 'missing', v_missing, 'written', v_written)));
    end loop;

    v_left := array(select x from unnest(v_left) x where not (x = any (v_round)) order by x);
  end loop;

  if p_apply then
    perform set_config('campus.restoring', 'off', true);
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'backup_restored', p_user, jsonb_build_object(
      'snapshot', p_snapshot, 'taken_at', v_snap.taken_at, 'mode', p_mode, 'rows', v_total, 'tables', p_tables));
  end if;

  return jsonb_build_object(
    'snapshot', p_snapshot, 'taken_at', v_snap.taken_at, 'reason', v_snap.reason,
    'mode', p_mode, 'user', p_user, 'applied', p_apply, 'rows_written', case when p_apply then v_total end,
    'tables', v_report);
end;
$$;

-- נקרא בסוף ריצה מוצלחת של הגיבוי החיצוני. שומר את 200 הרישומים האחרונים.
create or replace function campus_private.backup_offsite_mark(p_bytes bigint default null, p_note text default null)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id bigint;
begin
  insert into campus_backup.offsite_runs (bytes, note) values (p_bytes, left(p_note, 200)) returning id into v_id;
  delete from campus_backup.offsite_runs r where r.id <= v_id - 200;
  return v_id;
end;
$$;

-- ---------------------------------------------------------------
-- משתמש שחוזר מגיבוי חוזר עם הפרופיל, הבקשות והתפקידים שהיו לו. הטריגר של הרשמה חדשה לא אמור לרוץ עליו:
-- הוא היה יוצר לו פרופיל ריק ("ממתין"), מפעיל מחדש הזמנה ישנה ורושם "הרשמה חדשה" ביומן.
-- הפונקציה זהה לזו שבמיגרציה 20261209170000, בתוספת הבדיקה שבראשה.
-- ---------------------------------------------------------------
create or replace function campus.handle_new_user()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_email  text := lower(new.email);
  v_invite campus.invites%rowtype;
begin
  if coalesce(current_setting('campus.restoring', true), '') = 'on' then
    return new;                      -- campus_private.backup_restore() מחזיר את השורות בעצמו
  end if;

  select * into v_invite from campus.invites i where i.email = v_email;

  insert into campus.profiles (id, display_name, email, avatar_url, role, status, cohort_id)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name',
                  new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)), 80),
    v_email,
    new.raw_user_meta_data ->> 'avatar_url',
    coalesce(v_invite.role, 'student'),
    case when v_invite.email is not null then 'active' else 'pending' end,
    v_invite.cohort_id
  )
  on conflict (id) do nothing;

  if v_invite.email is not null then
    update campus.invites set accepted_at = now() where email = v_email and accepted_at is null;
    perform campus_private.apply_invite(new.id, v_invite);
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'invite_accepted', new.id, jsonb_build_object('email', v_email, 'role', v_invite.role, 'staff_role', v_invite.staff_role));
  else
    insert into campus.audit_log (actor, action, target_user, details)
    values (null, 'signup_pending', new.id, jsonb_build_object('email', v_email));
  end if;
  return new;
end;
$$;

-- ---------------------------------------------------------------
-- מצב הגיבוי, ללוח הבקרה
-- ---------------------------------------------------------------
create or replace function campus_private.backup_status()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_last record;
  v_job  jsonb;
  v_run  jsonb;
begin
  select s.id, s.taken_at, s.reason, s.tables, s.row_count, s.bytes into v_last
  from campus_backup.snapshots s order by s.id desc limit 1;

  begin      -- המשימה היומית (אם pg_cron מותקן)
    execute 'select jsonb_build_object(''schedule'', j.schedule, ''active'', j.active)
             from cron.job j where j.jobname = ''campus-backup-daily''' into v_job;
  exception when others then v_job := null;
  end;
  begin      -- הריצה האחרונה שלה, כדי לראות כישלון
    execute 'select jsonb_build_object(''status'', d.status, ''at'', coalesce(d.end_time, d.start_time), ''message'', left(d.return_message, 200))
             from cron.job_run_details d join cron.job j on j.jobid = d.jobid
             where j.jobname = ''campus-backup-daily'' order by d.runid desc limit 1' into v_run;
  exception when others then v_run := null;
  end;

  return jsonb_build_object(
    'last_at', v_last.taken_at,
    'last_reason', v_last.reason,
    'last_tables', v_last.tables,
    'last_rows', v_last.row_count,
    'last_bytes', v_last.bytes,
    'fresh', coalesce(v_last.taken_at > now() - interval '36 hours', false),
    'count', (select count(*) from campus_backup.snapshots),
    'oldest_at', (select min(s.taken_at) from campus_backup.snapshots s),
    'stored_bytes', (select coalesce(sum(b.bytes), 0) from campus_backup.blobs b),
    'scheduled', coalesce((v_job ->> 'active')::boolean, false),
    'schedule', v_job ->> 'schedule',
    'last_run', v_run,
    'offsite_last_at', (select max(r.taken_at) from campus_backup.offsite_runs r),
    'offsite_count', (select count(*) from campus_backup.offsite_runs));
end;
$$;

create or replace function campus.admin_backup_status()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
  return campus_private.backup_status();
end;
$$;

comment on function campus_private.backup_take(text) is
  'לוקח עותק של כל טבלאות הקמפוס ומשתמשי הכניסה אל campus_backup. רץ כל לילה (pg_cron) ולפני כל עדכון מבנה.';
comment on function campus_private.backup_restore(bigint, text[], text, uuid, boolean) is
  'מחזיר שורות מעותק. ברירת המחדל רק מדווחת (p_apply=false). לא מוחק שורות בשום מצב. ראו docs/backup.md.';
comment on function campus.admin_backup_status() is
  'ללוח הבקרה: מתי נלקח העותק האחרון, כמה עותקים שמורים, והאם המשימה היומית פעילה. מנהל בלבד.';

revoke execute on function campus_private.backup_tables() from public, anon, authenticated;
revoke execute on function campus_private.backup_prune(integer, integer, integer) from public, anon, authenticated;
revoke execute on function campus_private.backup_take(text) from public, anon, authenticated;
revoke execute on function campus_private.backup_restore(bigint, text[], text, uuid, boolean) from public, anon, authenticated;
revoke execute on function campus_private.backup_status() from public, anon, authenticated;
revoke execute on function campus_private.backup_offsite_mark(bigint, text) from public, anon, authenticated;
revoke execute on function campus.admin_backup_status() from public, anon;
grant execute on function campus.admin_backup_status() to authenticated, service_role;

-- ---------------------------------------------------------------
-- המשימה היומית. pg_cron קיים ב-Supabase; בסביבת הבדיקות (Postgres רגיל) הוא לא קיים, ואז מדלגים.
-- ---------------------------------------------------------------
do $$
begin
  if exists (select 1 from pg_catalog.pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron with schema pg_catalog;
    perform cron.schedule('campus-backup-daily', '15 0 * * *', 'select campus_private.backup_take(''daily'')');
  else
    raise notice 'pg_cron is not available here: the daily backup job was not scheduled';
  end if;
end $$;

-- עותק ראשון, מיד
select campus_private.backup_take('first');
