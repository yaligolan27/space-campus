-- קמפוס חלל: מונה שימוש בשירותי AI (ריקי) ותקרות הוצאה
-- המיגרציה הזו רק מוסיפה. היא לא משנה אף טבלה, הרשאה או פונקציה קיימת.
--   1. campus_private.ai_usage      מונים יומיים: קריאות, טוקנים ודולרים, לכל האתר, לכל מכשיר ולכל כתובת רשת
--   2. campus_private.ai_take()     לפני קריאה ל-AI: בודקת את כל התקרות ושומרת מקום, או מחזירה קוד סירוב
--   3. campus_private.ai_record()   אחרי הקריאה: מוסיפה את הטוקנים והעלות בפועל
--   4. campus_private.ai_status()   כמה נשאר היום למכשיר, וכמה הוצא החודש
-- רק השירות בצד השרת (supabase/functions/riki) קורא לפונקציות, בחיבור ישיר לבסיס הנתונים.
-- דפדפנים (anon / authenticated) לא רואים את הטבלה ולא יכולים להריץ את הפונקציות.
-- לא נשמר תוכן שיחה. מזהה מכשיר וכתובת רשת נשמרים רק כגיבוב (hash) מקוצר, ונמחקים אחרי 90 יום.

create table campus_private.ai_usage (
  feature       text           not null,              -- 'riki'
  day           date           not null,              -- יום לפי שעון ישראל
  who           text           not null,              -- 'all' = כל האתר, 'd:<hash>' = מכשיר, 'i:<hash>' = כתובת רשת
  calls         integer        not null default 0,    -- יחידות שימוש (שיחה = 1, שיפוט = 3)
  input_tokens  bigint         not null default 0,
  output_tokens bigint         not null default 0,
  usd           numeric(12, 6) not null default 0,
  primary key (feature, day, who)
);

comment on table campus_private.ai_usage is 'מונים יומיים של שירותי AI (ריקי) לצורך תקרות הוצאה. בלי תוכן שיחה; מכשיר ו-IP כגיבוב בלבד. נכתב רק דרך ai_take/ai_record.';

alter table campus_private.ai_usage enable row level security;
revoke all on campus_private.ai_usage from public, anon, authenticated;

-- ---------------------------------------------------------------
-- ai_take: בודקת תקרות ושומרת מקום לפני קריאה ל-AI
-- p_whos/p_limits: עד שני מזהים (מכשיר ואז כתובת רשת) והתקרה היומית של כל אחד.
-- מחזירה כמה יחידות נשארו היום למזהה הראשון (0 ומעלה), או קוד סירוב שלילי:
--   -1 המכשיר הגיע לתקרה היומית   -2 כתובת הרשת הגיעה לתקרה היומית
--   -3 כל האתר הגיע לתקרה היומית   -4 תקרת ההוצאה החודשית (בדולרים) נוצלה
-- ---------------------------------------------------------------
create or replace function campus_private.ai_take(
  p_feature   text,
  p_whos      text[],
  p_limits    integer[],
  p_cost      integer default 1,
  p_day_limit integer default null,
  p_month_usd numeric default null
)
returns integer
language plpgsql
set search_path = ''
as $$
declare
  v_day  date := (now() at time zone 'Asia/Jerusalem')::date;
  v_n    integer := coalesce(array_length(p_whos, 1), 0);
  v_cost integer := greatest(coalesce(p_cost, 1), 1);
  v_used integer;
  v_usd  numeric;
  v_left integer;
begin
  if p_feature is null or v_n > 2 then
    raise exception 'ai_take: feature required, at most 2 ids';
  end if;

  -- קריאות במקביל לא עוקפות את התקרה
  perform pg_advisory_xact_lock(hashtext('campus.ai_take:' || p_feature));

  if p_month_usd is not null then
    select coalesce(sum(u.usd), 0) into v_usd
    from campus_private.ai_usage u
    where u.feature = p_feature and u.who = 'all' and u.day >= date_trunc('month', v_day)::date;
    if v_usd >= p_month_usd then
      return -4;
    end if;
  end if;

  if p_day_limit is not null then
    select u.calls into v_used from campus_private.ai_usage u
    where u.feature = p_feature and u.day = v_day and u.who = 'all';
    if coalesce(v_used, 0) + v_cost > p_day_limit then
      return -3;
    end if;
  end if;

  for i in 1 .. v_n loop
    if p_limits[i] is not null then
      v_used := null;
      select u.calls into v_used from campus_private.ai_usage u
      where u.feature = p_feature and u.day = v_day and u.who = p_whos[i];
      if coalesce(v_used, 0) + v_cost > p_limits[i] then
        return -i;
      end if;
    end if;
  end loop;

  insert into campus_private.ai_usage (feature, day, who, calls)
  select distinct p_feature, v_day, w, v_cost
  from unnest(array['all'] || coalesce(p_whos, '{}'::text[])) as w
  where w is not null
  on conflict (feature, day, who) do update
    set calls = campus_private.ai_usage.calls + excluded.calls;

  -- פרטיות: מונים של מכשירים וכתובות נמחקים אחרי 90 יום (הסיכום של כל האתר נשאר)
  if random() < 0.02 then
    delete from campus_private.ai_usage where day < v_day - 90 and who <> 'all';
  end if;

  if v_n >= 1 and p_limits[1] is not null then
    select greatest(p_limits[1] - u.calls, 0) into v_left from campus_private.ai_usage u
    where u.feature = p_feature and u.day = v_day and u.who = p_whos[1];
    return coalesce(v_left, 0);
  end if;
  return 999999;
end $$;

comment on function campus_private.ai_take(text, text[], integer[], integer, integer, numeric) is
  'בודקת את תקרות השימוש ב-AI ושומרת מקום. מחזירה יחידות שנותרו למכשיר, או -1 מכשיר / -2 רשת / -3 יום / -4 חודש.';

-- ---------------------------------------------------------------
-- ai_record: אחרי הקריאה, מוסיפה טוקנים ועלות בפועל
-- ---------------------------------------------------------------
create or replace function campus_private.ai_record(
  p_feature       text,
  p_whos          text[],
  p_input_tokens  bigint,
  p_output_tokens bigint,
  p_usd           numeric
)
returns void
language sql
set search_path = ''
as $$
  insert into campus_private.ai_usage (feature, day, who, input_tokens, output_tokens, usd)
  select distinct p_feature, (now() at time zone 'Asia/Jerusalem')::date, w,
         greatest(coalesce(p_input_tokens, 0), 0), greatest(coalesce(p_output_tokens, 0), 0), greatest(coalesce(p_usd, 0), 0)
  from unnest(array['all'] || coalesce(p_whos, '{}'::text[])) as w
  where w is not null
  on conflict (feature, day, who) do update
    set input_tokens  = campus_private.ai_usage.input_tokens  + excluded.input_tokens,
        output_tokens = campus_private.ai_usage.output_tokens + excluded.output_tokens,
        usd           = campus_private.ai_usage.usd           + excluded.usd;
$$;

-- ---------------------------------------------------------------
-- ai_status: לתצוגה בעמוד (כמה נשאר היום) ולמעקב הוצאות
-- ---------------------------------------------------------------
create or replace function campus_private.ai_status(p_feature text, p_who text)
returns table (who_calls integer, day_calls integer, month_usd numeric)
language sql
stable
set search_path = ''
as $$
  select
    coalesce((select u.calls from campus_private.ai_usage u
              where u.feature = p_feature and u.who = p_who
                and u.day = (now() at time zone 'Asia/Jerusalem')::date), 0),
    coalesce((select u.calls from campus_private.ai_usage u
              where u.feature = p_feature and u.who = 'all'
                and u.day = (now() at time zone 'Asia/Jerusalem')::date), 0),
    coalesce((select sum(u.usd) from campus_private.ai_usage u
              where u.feature = p_feature and u.who = 'all'
                and u.day >= date_trunc('month', (now() at time zone 'Asia/Jerusalem'))::date), 0);
$$;

revoke execute on function
  campus_private.ai_take(text, text[], integer[], integer, integer, numeric),
  campus_private.ai_record(text, text[], bigint, bigint, numeric),
  campus_private.ai_status(text, text)
from public, anon, authenticated;
