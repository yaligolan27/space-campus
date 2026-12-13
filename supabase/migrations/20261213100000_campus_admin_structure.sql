-- מבנה הבאקאנד כפי שהוא עכשיו, למסך "מבנה" בלוח הבקרה (מנהלים בלבד).
-- הפונקציה קוראת את המבנה מבסיס הנתונים עצמו בכל קריאה, כך שהמסך תמיד מראה מה באמת בנוי:
-- הטבלאות (עם מספר שורות, תיאור, והאם הן נעולות), הפונקציות שהאתר קורא להן, ועדכוני המבנה שהותקנו.
-- אין כאן שום תוכן של טבלה, רק שמות ומונים.

create or replace function campus.admin_structure()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_tables jsonb := '[]'::jsonb;
  v_rows   bigint;
  v_t      record;
begin
  if not campus_private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;

  for v_t in
    select n.nspname as schema, c.relname as name, c.oid, c.relrowsecurity as rls,
           pg_catalog.obj_description(c.oid, 'pg_class') as about,
           (select count(*) from pg_catalog.pg_policy p where p.polrelid = c.oid) as policies,
           pg_catalog.has_table_privilege('authenticated', c.oid, 'select') as api_read
      from pg_catalog.pg_class c
      join pg_catalog.pg_namespace n on n.oid = c.relnamespace
     where n.nspname in ('campus', 'campus_private') and c.relkind = 'r'
     order by n.nspname, c.relname
  loop
    execute format('select count(*) from %I.%I', v_t.schema, v_t.name) into v_rows;
    v_tables := v_tables || jsonb_build_object(
      'schema', v_t.schema, 'name', v_t.name, 'rows', v_rows, 'rls', v_t.rls,
      'policies', v_t.policies, 'api_read', v_t.api_read, 'about', v_t.about,
      'size_bytes', pg_catalog.pg_total_relation_size(v_t.oid));
  end loop;

  return jsonb_build_object(
    'generated_at', now(),
    'tables', v_tables,
    'functions', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'name', p.proname,
               'about', pg_catalog.obj_description(p.oid, 'pg_proc'),
               'api', pg_catalog.has_function_privilege('authenticated', p.oid, 'execute'))
               order by p.proname), '[]'::jsonb)
        from pg_catalog.pg_proc p
        join pg_catalog.pg_namespace n on n.oid = p.pronamespace
       where n.nspname = 'campus' and p.prorettype <> 'pg_catalog.trigger'::pg_catalog.regtype),
    'migrations', (
      select coalesce(jsonb_agg(jsonb_build_object('version', m.version, 'name', m.name, 'applied_at', m.applied_at)
               order by m.version desc), '[]'::jsonb)
        from campus_meta.applied_migrations m),
    'settings', jsonb_build_object(
      'registration_mode', campus_private.setting('registration_mode', '"open"'::jsonb),
      'cohorts', (select count(*) from campus.cohorts),
      'areas_set', (select count(*) from campus_private.geofences))
  );
end;
$$;

comment on function campus.admin_structure() is 'מבנה הבאקאנד כרגע (טבלאות, פונקציות, עדכוני מבנה), למסך "מבנה" בלוח הבקרה. מנהלים בלבד, בלי תוכן של טבלאות.';

revoke execute on function campus.admin_structure() from public, anon;
grant execute on function campus.admin_structure() to authenticated, service_role;
