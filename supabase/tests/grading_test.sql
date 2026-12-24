-- בדיקות הבדיקה בשרת (מבחני תרגול ומבחנים, שלב ב): רצות ב-CI אחרי כל המיגרציות ואחרי שמפתח התשובות נטען
-- (scripts/db-deploy.sh). כל כישלון עוצר את הבדיקה עם שגיאה. הכול בתוך טרנזקציה שמתבטלת בסוף.
-- משתמשים: alice ו-bob (חניכים מאושרים), eve (לא אושרה).
\set ON_ERROR_STOP 1
begin;

create schema t;
grant usage on schema t to authenticated, anon;
create function t.ok(cond boolean, what text) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAILED: %', what; end if;
  raise notice 'ok: %', what;
end $$;
-- הפקודה נכשלת עם השגיאה הזו (או עם כל שגיאה, כשלא נאמר איזו)
create function t.fails(cmd text, msg text default null) returns boolean language plpgsql as $$
begin
  execute cmd;
  return false;
exception when others then
  return msg is null or position(msg in sqlerrm) > 0;
end $$;
create function t.login(uid uuid) returns void language sql as $$
  select set_config('request.jwt.claim.sub', uid::text, true), set_config('role', 'authenticated', true);
$$;
create function t.u(n int) returns uuid language sql immutable as $$ select ('2e000000-0000-4000-8000-' || lpad(n::text, 12, '0'))::uuid $$;
-- התשובה הנכונה (או שגויה) לשאלה בגרסה שהוגשה, כמו שהדף שולח אותה. רץ כבעלים (security definer), רק לבדיקה.
create function t.answer(p_item text, p_v int, p_right boolean) returns jsonb language sql stable security definer as $$
  select case when it.qtype = 'mcq' then
           jsonb_build_object('choice', case when p_right then (it.forms -> p_v -> 'correct' ->> 0)::int
                                             else ((it.forms -> p_v -> 'correct' ->> 0)::int + 1) % (it.forms -> p_v ->> 'n')::int end)
         else jsonb_build_object('value', (it.forms -> p_v ->> 'answer')::numeric
                                          + case when p_right then 0 else 10 * (it.forms -> p_v ->> 'tol')::numeric + 1 end)
         end
    from campus_keys.items it where it.item_id = p_item and it.retired_at is null;
$$;
-- תשובות לכל השאלות של ניסיון: נכונות ל-k הראשונות, שגויות לשאר
create function t.answers(p_start jsonb, k int) returns jsonb language sql stable as $$
  select coalesce(jsonb_object_agg(i.value ->> 'id', t.answer(i.value ->> 'id', (i.value ->> 'v')::int, i.ordinality <= k)), '{}')
    from jsonb_array_elements(p_start -> 'items') with ordinality i;
$$;
create function t.saved(p_attempt bigint) returns jsonb language sql stable security definer as $$
  select s.answers from campus_private.attempt_serve s where s.attempt_id = p_attempt;
$$;
-- מפתח התשובות הנוכחי כמטען לטעינה. p_item מקבל גרסה חדשה (p_rev) עם מפתח אחר. p_back: הגרסה הזו יוצאת, והקודמת שלה חוזרת.
create function t.payload(p_item text, p_rev text, p_back text default null) returns jsonb language sql stable security definer as $$
  select jsonb_build_object('courses', jsonb_build_array(jsonb_build_object('course', 'apollo', 'items', jsonb_agg(
           jsonb_build_object('id', it.item_id, 'unit', it.unit_id, 'topic', it.topic_id, 'pool', it.pool, 'assessment', it.assessment_id,
                              'type', it.qtype, 'rev', case when it.item_id = p_item then p_rev else it.rev end,
                              'forms', case when it.item_id is distinct from p_item then it.forms
                                            when it.qtype = 'mcq' then jsonb_build_array(jsonb_set(it.forms -> 0, '{correct}',
                                              jsonb_build_array(((it.forms -> 0 -> 'correct' ->> 0)::int + 1) % (it.forms -> 0 ->> 'n')::int)))
                                            else jsonb_build_array(jsonb_set(it.forms -> 0, '{answer}', to_jsonb((it.forms -> 0 ->> 'answer')::numeric + 1000))) end)))))
    from campus_keys.items it
   where it.course_id = 'apollo'
     and case when p_back is null then it.retired_at is null
              else it.rev <> p_back and (it.retired_at is null
                                         or it.item_id = (select x.item_id from campus_keys.items x where x.rev = p_back)) end;
$$;
-- אותו מטען, עם שינוי בשאלה אחת
create function t.with_item(p jsonb, p_item text, p_path text[], p_val jsonb) returns jsonb language sql immutable as $$
  select jsonb_set(p, '{courses,0,items}', (select jsonb_agg(case when i ->> 'id' = p_item then jsonb_set(i, p_path, p_val) else i end order by o)
                                              from jsonb_array_elements(p -> 'courses' -> 0 -> 'items') with ordinality x(i, o)));
$$;
grant execute on all functions in schema t to authenticated, anon;
create table t.s (k text primary key, v jsonb);
grant all on t.s to authenticated;

insert into campus.invites (email, role, cohort_id) values ('gr-alice@example.com', 'student', null), ('gr-bob@example.com', 'student', null);
insert into auth.users (id, email, raw_user_meta_data) values
  (t.u(1), 'gr-alice@example.com', '{}'), (t.u(2), 'gr-bob@example.com', '{}'), (t.u(3), 'gr-eve@example.com', '{}');

-- ===============================================================
-- מפתח התשובות
-- ===============================================================
select t.ok((select count(*) from campus_keys.items where course_id = 'apollo' and retired_at is null) = 1158
            and (select count(*) from campus_keys.items where course_id = 'apollo' and pool = 'quiz' and retired_at is null) = 518
            and (select count(*) from campus_keys.items where course_id = 'apollo' and pool = 'exam' and retired_at is null) = 640,
            'מפתח התשובות של אפולו נטען: 1,158 שאלות, 518 במבחני התרגול של הנושאים ו-640 במאגרי המבחנים');
-- המפתח מחזיק את השאלות של כל הקורסים הדיגיטליים בקמפוס. המספרים למעלה הם של אפולו; את הסך הכול סופרים כאן פעם אחת,
-- כדי שהבדיקות למטה ("כל השאר לא נוגעים") לא יישברו כשקורס אחר מקבל פרק.
insert into t.s values ('total', to_jsonb((select count(*) from campus_keys.items where retired_at is null)));
select t.ok((select count(*) from campus.course_assessments ca where ca.kind = 'topic_quiz' and ca.course_id = 'apollo'
              and ca.items = (select count(*) from campus_keys.items it where it.assessment_id = ca.assessment_id and it.retired_at is null))
            = (select count(*) from campus.course_assessments where kind = 'topic_quiz' and course_id = 'apollo' and items is not null),
            'לכל מבחן תרגול של נושא יש במפתח בדיוק מספר השאלות שבקטלוג');
select t.ok((select count(*) from campus.course_assessments ca where ca.kind = 'unit_exam' and ca.course_id = 'apollo'
              and ca.pool = (select count(*) from campus_keys.items it where it.pool = 'exam' and it.unit_id = ca.unit_id and it.retired_at is null)) = 13,
            'לכל מבחן פרק יש במפתח בדיוק המאגר שבקטלוג');
-- האפשרות הנכונה לפי הסדר שבו הדף מקבל את האפשרויות (tools/build.py option_order), לא לפי הסדר בקובץ, שבו היא כמעט תמיד ראשונה.
-- הסדר הזה נקבע מהניסוח של האפשרויות ומשתנה כשמנסחים אותן מחדש, ולכן לא בודקים מספר קבוע: במקום של התשובה הנכונה צריך לעמוד ההסבר שלה.
select t.ok((select jsonb_array_length(forms) = 2 and qtype = 'mcq'
               and jsonb_array_length(forms -> 0 -> 'correct') = 1 and forms -> 0 -> 'why' ->> (forms -> 0 -> 'correct' ->> 0)::int like 'להעתק יש גודל%'
               and jsonb_array_length(forms -> 1 -> 'correct') = 1 and forms -> 1 -> 'why' ->> (forms -> 1 -> 'correct' ->> 0)::int like 'גודל המהירות הוא מספר אחד%'
               and jsonb_array_length(forms -> 0 -> 'why') = 4 from campus_keys.items where item_id = 'apollo-01/q-t1-z1')
            and (select (forms -> 0 ->> 'answer')::numeric = 13 and (forms -> 0 ->> 'tol')::numeric = 0.3 and (forms -> 1 ->> 'answer')::numeric = 10
                   from campus_keys.items where item_id = 'apollo-01/q-t1-z2'),
            'לשאלה יש כל הגרסאות שלה: האפשרות הנכונה, למה, והמספר עם הסטייה המותרת');

select t.login(t.u(1));
select t.ok(t.fails($$select 1 from campus_keys.items limit 1$$), 'חניך לא יכול לקרוא את מפתח התשובות');
select t.ok(t.fails($$select 1 from campus_private.attempt_serve limit 1$$), 'חניך לא יכול לקרוא את פרטי ההגשה');
select t.ok(t.fails($$select campus_private.items_apply('{"courses":[]}')$$), 'חניך לא יכול לטעון מפתח תשובות');
select t.ok(t.fails($$select campus_private.attempt_finalize(1, now())$$), 'חניך לא יכול לסגור ניסיון בעצמו');
select t.ok(campus.grading_mode('apollo') = '{"topic_quiz":"client","unit_exam":"client","part_exam":"client"}',
            'ברירת המחדל: כל המבחנים בתרגול, נבדקים בדפדפן');
reset role;

-- ===============================================================
-- מי יכול להתחיל
-- ===============================================================
select set_config('request.jwt.claim.sub', '', true), set_config('role', 'anon', true);
select t.ok(t.fails($$select campus.attempt_start('apollo-01/t1')$$), 'מבקר שלא נכנס לא מתחיל מבחן');
reset role;
select t.login(t.u(3));
select t.ok(t.fails($$select campus.attempt_start('apollo-01/t1')$$, 'not_active'), 'חשבון שלא אושר לא מתחיל מבחן');
select t.login(t.u(1));
select t.ok(t.fails($$select campus.attempt_start('apollo-99/t1')$$, 'unknown_assessment'), 'מבחן שלא קיים');
select t.ok(t.fails($$select campus.attempt_start('space2-u1')$$, 'unknown_assessment')
            or not exists (select 1 from campus.course_assessments where assessment_id = 'space2-u1'),
            'מבחן של קורס מוסתר לא נפתח לחניך');

-- ===============================================================
-- מבחן תרגול של נושא: משוב מיד, התשובה הראשונה נספרת
-- ===============================================================
insert into t.s values ('q1', campus.attempt_start('apollo-01/t1'));
select t.ok((select (v ->> 'total')::int = 8 and jsonb_array_length(v -> 'items') = 8 and v ->> 'kind' = 'topic_quiz'
                    and v -> 'expires_at' = 'null' and v ->> 'resumed' = 'false' and (v ->> 'pass_mark')::numeric = 0.8
               from t.s where k = 'q1'),
            'מבחן תרגול: כל 8 השאלות של הנושא, בלי שעון');
select t.ok((select bool_and((i ->> 'v')::int between 0 and 1) and count(distinct i ->> 'id') = 8
               from t.s, jsonb_array_elements(v -> 'items') i where k = 'q1'),
            'כל שאלה מוגשת פעם אחת, בגרסה אקראית מתוך הגרסאות שלה');
select t.ok((select not (v::text ~ '"correct"|"why"|"exp"|"answer"|"tol"') from t.s where k = 'q1'),
            'ההתחלה לא מגלה אף תשובה');
select t.ok((select status = 'started' and graded_by = 'server' and engine = 'server' and attempt_key like 'srv:%'
                    and array_length(item_ids, 1) = 8 and total = 8 and day is not null
               from campus.assessment_attempts where id = (select (v ->> 'attempt')::bigint from t.s where k = 'q1')),
            'הניסיון נרשם כפתוח, נבדק בשרת, עם השאלות שהוגשו');

-- תשובה נכונה לשאלה הראשונה, שגויה לשנייה
insert into t.s select 'a1', campus.attempt_answer((v ->> 'attempt')::bigint, v -> 'items' -> 0 ->> 'id',
                                                    t.answer(v -> 'items' -> 0 ->> 'id', (v -> 'items' -> 0 ->> 'v')::int, true)) from t.s where k = 'q1';
insert into t.s select 'a2', campus.attempt_answer((v ->> 'attempt')::bigint, v -> 'items' -> 1 ->> 'id',
                                                    t.answer(v -> 'items' -> 1 ->> 'id', (v -> 'items' -> 1 ->> 'v')::int, false)) from t.s where k = 'q1';
select t.ok((select v ->> 'correct' = 'true' and v ? 'key' and v ? 'exp' and (v ->> 'answered')::int = 1 and (v ->> 'right')::int = 1 from t.s where k = 'a1')
            and (select v ->> 'correct' = 'false' and v ? 'key' and (v ->> 'answered')::int = 2 and (v ->> 'right')::int = 1 from t.s where k = 'a2'),
            'תשובה נבדקת מיד: נכון או לא, התשובה הנכונה וההסבר');
-- ניסיון לתקן את השנייה: נשארת שגויה
select t.ok((select campus.attempt_answer((v ->> 'attempt')::bigint, v -> 'items' -> 1 ->> 'id',
                                          t.answer(v -> 'items' -> 1 ->> 'id', (v -> 'items' -> 1 ->> 'v')::int, true)) ->> 'correct' = 'false'
               from t.s where k = 'q1'),
            'התשובה הראשונה לשאלה היא שנספרת, תיקון לא משנה אותה');
select t.ok((select t.fails(format($f$select campus.attempt_answer(%s, 'apollo-02/q-t1-z1', '{"choice":0}')$f$, v ->> 'attempt'), 'unknown_item') from t.s where k = 'q1'),
            'אי אפשר לענות על שאלה שלא הוגשה בניסיון');
select t.ok((select bool_and(t.fails(format($f$select campus.attempt_answer(%s, %L, %L)$f$, v ->> 'attempt', v -> 'items' -> 2 ->> 'id', b), 'bad_answer'))
               from t.s, unnest(array['{"choice":9}', '{"value":"x"}', '{"choice":-1}', '{}', '[1]', '{"choice":"0"}']) b where k = 'q1'),
            'תשובה בצורה לא תקינה נדחית');
select t.ok((select t.fails(format($f$select campus.attempt_save(%s, '{}')$f$, v ->> 'attempt'), 'wrong_kind') from t.s where k = 'q1'),
            'במבחן תרגול של נושא אין טיוטה, רק תשובה אחרי תשובה');

-- bob לא נוגע בניסיון של alice
select t.login(t.u(2));
select t.ok((select t.fails(format($f$select campus.attempt_answer(%s, %L, '{"choice":0}')$f$, v ->> 'attempt', v -> 'items' -> 2 ->> 'id'), 'unknown_attempt')
                and t.fails(format($f$select campus.attempt_submit(%s)$f$, v ->> 'attempt'), 'unknown_attempt')
               from t.s where k = 'q1'),
            'חניך אחר לא יכול לענות או להגיש ניסיון שלא שלו');
select t.ok((select count(*) from campus.assessment_attempts where user_id = t.u(1)) = 0, 'וגם לא רואה אותו');
select t.login(t.u(1));

-- עוד 5 נכונות (סה"כ 6 מתוך 8), ושתיים בלי תשובה
select campus.attempt_answer((v ->> 'attempt')::bigint, i.value ->> 'id', t.answer(i.value ->> 'id', (i.value ->> 'v')::int, true))
  from t.s, jsonb_array_elements(v -> 'items') with ordinality i where k = 'q1' and i.ordinality between 3 and 7;
insert into t.s select 'r1', campus.attempt_submit((v ->> 'attempt')::bigint) from t.s where k = 'q1';
select t.ok((select (v ->> 'right')::int = 6 and (v ->> 'total')::int = 8 and (v ->> 'score')::numeric = 0.75
                    and v ->> 'passed' = 'false' and jsonb_array_length(v -> 'items') = 8 and v ->> 'late' = 'false'
               from t.s where k = 'r1'),
            'הגשה: 6 מתוך 8, תוצאה 0.75, לא עבר (עוברים מ-0.8)');
select t.ok((select count(*) filter (where (i ->> 'answered')::boolean) = 7 and count(*) filter (where (i ->> 'correct')::boolean) = 6
                    and bool_and(i ? 'key' and i ? 'exp')
               from t.s, jsonb_array_elements(v -> 'items') i where k = 'r1'),
            'בסוף: לכל שאלה אם נענתה, אם נכון, התשובה הנכונה וההסבר');
select t.ok((select count(*) = 8 and bool_and(source = 'quiz' and engine = 'server' and attempt_id is not null and first_try
                                             and unit_id = 'apollo-01' and topic_id = 'apollo-01/t1' and item_id like 'apollo-01/q-t1-%')
                    and count(*) filter (where correct) = 6 and count(*) filter (where answer ? 'skipped') = 1
               from campus.review_log where user_id = t.u(1)),
            'יומן התשובות: שורה לכל שאלה (גם לזו שלא נענתה), משויכת לניסיון, מסומנת שנבדקה בשרת');
select t.ok((select status = 'submitted' and right_count = 6 and score = 0.75 and not passed and submitted_at is not null and breakdown is null
               from campus.assessment_attempts where id = (select (v ->> 'attempt')::bigint from t.s where k = 'q1')),
            'הניסיון סגור עם התוצאה');
select t.ok((select best_score = 0.75 and last_score = 0.75 and not passed and attempts = 1
               from campus.assessment_results where user_id = t.u(1) and assessment_id = 'apollo-01/t1')
            and (select quiz_best = 0.75 and quiz_attempts = 1 and level = 1 and quiz_passed_at is null and 'server' = any (engines)
                   from campus.topic_progress where user_id = t.u(1) and topic_id = 'apollo-01/t1'),
            'התוצאה נכנסה לרשומת הלמידה: התוצאה המסכמת והנושא (עוד לא עבר)');
select t.ok((select v = (select campus.attempt_submit((x.v ->> 'attempt')::bigint) from t.s x where x.k = 'q1') from t.s where k = 'r1')
            and (select count(*) from campus.review_log where user_id = t.u(1)) = 8,
            'הגשה חוזרת מחזירה את אותה תוצאה ולא רושמת שוב');
select t.ok((select t.fails(format($f$select campus.attempt_answer(%s, %L, '{"choice":0}')$f$, v ->> 'attempt', v -> 'items' -> 7 ->> 'id'), 'attempt_closed') from t.s where k = 'q1'),
            'אחרי ההגשה אי אפשר לענות');

-- ניסיון שני: הכול נכון, עובר
insert into t.s values ('q2', campus.attempt_start('apollo-01/t1'));
select campus.attempt_answer((v ->> 'attempt')::bigint, i ->> 'id', t.answer(i ->> 'id', (i ->> 'v')::int, true))
  from t.s, jsonb_array_elements(v -> 'items') i where k = 'q2';
insert into t.s select 'r2', campus.attempt_submit((v ->> 'attempt')::bigint) from t.s where k = 'q2';
select t.ok((select (v ->> 'score')::numeric = 1 and v ->> 'passed' = 'true' and (v ->> 'best')::numeric = 1 and v ->> 'ever_passed' = 'true'
                    and (v ->> 'attempts')::int = 2 from t.s where k = 'r2'),
            'ניסיון שני: 8 מתוך 8, עבר, הטוב ביותר עודכן');
select t.ok((select level = 3 and status = 'quiz_passed' and quiz_best = 1 and quiz_last = 1 and quiz_attempts = 2 and quiz_passed_at is not null
               from campus.topic_progress where user_id = t.u(1) and topic_id = 'apollo-01/t1'),
            'הנושא עבר את מבחן התרגול (רמה 3), מבדיקה בשרת');

-- מבחן תרגול פתוח: התחלה מחדש סוגרת אותו בלי לספור, בלי p_restart ממשיכים אותו
insert into t.s values ('q3', campus.attempt_start('apollo-01/t2'));
select t.ok((select campus.attempt_start('apollo-01/t2') ->> 'attempt' = v ->> 'attempt' from t.s where k = 'q3'),
            'מבחן תרגול פתוח ממשיך מאותו מקום');
insert into t.s values ('q4', campus.attempt_start('apollo-01/t2', true));
select t.ok((select status = 'expired' from campus.assessment_attempts where id = (select (v ->> 'attempt')::bigint from t.s where k = 'q3'))
            and (select (v ->> 'attempt') <> (select v ->> 'attempt' from t.s where k = 'q3') from t.s where k = 'q4')
            and (select t.fails(format($f$select campus.attempt_submit(%s)$f$, v ->> 'attempt'), 'attempt_closed') from t.s where k = 'q3'),
            'התחלה מחדש: הניסיון הקודם נסגר בלי תוצאה ולא נספר');

-- ===============================================================
-- מבחן פרק: בזמן, טיוטה, משוב רק בסוף
-- ===============================================================
insert into t.s values ('x1', campus.attempt_start('apollo-01'));
select t.ok((select (v ->> 'total')::int = 20 and v ->> 'kind' = 'unit_exam' and (v ->> 'minutes')::int = 30
                    and (v ->> 'seconds_left')::int between 1795 and 1800 and (v ->> 'pass_mark')::numeric = 0.7
               from t.s where k = 'x1'),
            'מבחן פרק: 20 שאלות, 30 דקות');
select t.ok((select max(n) - min(n) <= 1 from (select count(*) n from t.s, jsonb_array_elements(v -> 'items') i where k = 'x1' group by i ->> 'topic') c)
            and (select count(distinct i ->> 'topic') = (select count(*) from campus.course_topics where unit_id = 'apollo-01' and retired_at is null)
                   from t.s, jsonb_array_elements(v -> 'items') i where k = 'x1'),
            'השאלות מתחלקות שווה בין כל הנושאים של הפרק');
select t.ok((select campus.attempt_start('apollo-01') ->> 'attempt' = v ->> 'attempt' and campus.attempt_start('apollo-01', true) ->> 'attempt' = v ->> 'attempt'
               from t.s where k = 'x1'),
            'מבחן פתוח ממשיך: אותן שאלות ואותו שעון, גם כשמבקשים להתחיל מחדש');
select t.ok((select t.fails(format($f$select campus.attempt_answer(%s, %L, '{"choice":0}')$f$, v ->> 'attempt', v -> 'items' -> 0 ->> 'id'), 'wrong_kind') from t.s where k = 'x1'),
            'במבחן אין משוב על שאלה בודדת');
-- טיוטה: 10 תשובות נכונות, ועוד שתי תשובות זבל שנזרקות
select t.ok((select (campus.attempt_save((v ->> 'attempt')::bigint, t.answers(v, 10) - array(select i.value ->> 'id' from jsonb_array_elements(v -> 'items') with ordinality i where i.ordinality > 10)
                                         || '{"apollo-02/q-x-01":{"choice":0},"zzz":1}') ->> 'saved')::int = 10
               from t.s where k = 'x1'),
            'טיוטה נשמרת רק לשאלות של הניסיון ובצורה תקינה');
select t.ok((select (campus.attempt_start('apollo-01') -> 'answers') = t.saved((v ->> 'attempt')::bigint)
               from t.s where k = 'x1')
            and (select jsonb_typeof(campus.attempt_start('apollo-01') -> 'answers') = 'object'),
            'בהמשך ניסיון הדף מקבל את התשובות שכבר נשמרו');
-- הגשה עם 15 נכונות
insert into t.s select 'y1', campus.attempt_submit((v ->> 'attempt')::bigint, t.answers(v, 15)) from t.s where k = 'x1';
select t.ok((select (v ->> 'right')::int = 15 and (v ->> 'score')::numeric = 0.75 and v ->> 'passed' = 'true'
                    and (select sum((b.value ->> 0)::int) = 15 and sum((b.value ->> 1)::int) = 20 from jsonb_each(v -> 'breakdown') b)
                    and (select bool_and(b.key like 'apollo-01/t%') from jsonb_each(v -> 'breakdown') b)
               from t.s where k = 'y1'),
            'מבחן פרק: 15 מתוך 20, עבר, ופירוט לפי נושא');
select t.ok((select count(*) = 20 and bool_and(source = 'exam' and engine = 'server' and first_try is null)
               from campus.review_log where attempt_id = (select (v ->> 'attempt')::bigint from t.s where k = 'x1')),
            'יומן התשובות: 20 שורות של מבחן');
select t.ok((select best_score = 0.75 and passed and attempts = 1 and kind = 'unit_exam'
               from campus.assessment_results where user_id = t.u(1) and assessment_id = 'apollo-01'),
            'התוצאה המסכמת של מבחן הפרק');
select t.ok((select bool_and(i ? 'exp' and not i ? 'key' and not i ? 'why' and not i ? 'why_right')
               from t.s, jsonb_array_elements(v -> 'items') i where k = 'y1'),
            'מבחן פרק: אחרי ההגשה רק ההסבר, בלי התשובה הנכונה (השאלות חוזרות בניסיון הבא)');

-- הזמן עבר: התשובות שנשלחות בהגשה מאוחרת לא נספרות, רק מה שנשמר בזמן
insert into t.s values ('x2', campus.attempt_start('apollo-02'));
select campus.attempt_save((v ->> 'attempt')::bigint, t.answers(v, 5) - array(select i.value ->> 'id' from jsonb_array_elements(v -> 'items') with ordinality i where i.ordinality > 5)) from t.s where k = 'x2';
reset role;
update campus.assessment_attempts set started_at = now() - interval '40 minutes', expires_at = now() - interval '10 minutes'
 where id = (select (v ->> 'attempt')::bigint from t.s where k = 'x2');
select t.login(t.u(1));
select t.ok((select t.fails(format($f$select campus.attempt_save(%s, '{}')$f$, v ->> 'attempt'), 'attempt_expired') from t.s where k = 'x2'),
            'אחרי שהזמן עבר אי אפשר לשמור');
insert into t.s select 'y2', campus.attempt_submit((v ->> 'attempt')::bigint, t.answers(v, 20)) from t.s where k = 'x2';
select t.ok((select (v ->> 'right')::int = 5 and v ->> 'late' = 'true' from t.s where k = 'y2')
            and (select submitted_at = expires_at from campus.assessment_attempts where id = (select (v ->> 'attempt')::bigint from t.s where k = 'x2')),
            'הגשה מאוחרת: נספרות רק 5 התשובות שנשמרו בזמן, והשעה היא סוף הזמן');

-- מבחן שננטש אחרי שהזמן עבר נסגר לבד כשמתחילים שוב, עם מה שנשמר
insert into t.s values ('x3', campus.attempt_start('apollo-03'));
select campus.attempt_save((v ->> 'attempt')::bigint, t.answers(v, 20)) from t.s where k = 'x3';
reset role;
update campus.assessment_attempts set expires_at = now() - interval '5 minutes' where id = (select (v ->> 'attempt')::bigint from t.s where k = 'x3');
select t.login(t.u(1));
insert into t.s values ('x4', campus.attempt_start('apollo-03'));
select t.ok((select status = 'submitted' and right_count = 20 and passed from campus.assessment_attempts where id = (select (v ->> 'attempt')::bigint from t.s where k = 'x3'))
            and (select v ->> 'resumed' = 'false' and v ->> 'attempt' <> (select v ->> 'attempt' from t.s where k = 'x3') from t.s where k = 'x4'),
            'מבחן שהזמן שלו עבר נסגר עם התשובות שנשמרו, וניסיון חדש מתחיל');

-- ===============================================================
-- מבחן חלק: אותו מספר שאלות מכל פרק, לפי סדר הפרקים
-- ===============================================================
insert into t.s values ('p1', campus.attempt_start('apollo-p1'));
select t.ok((select (v ->> 'total')::int = 30 and (v ->> 'minutes')::int = 45 from t.s where k = 'p1')
            and (select count(distinct i ->> 'unit') = 5 and min(n) = 6 and max(n) = 6
                   from (select i ->> 'unit' as u, count(*) over (partition by i ->> 'unit') n, i from t.s, jsonb_array_elements(v -> 'items') i where k = 'p1') x),
            'מבחן חלק א: 30 שאלות, 6 מכל אחד מ-5 הפרקים');
select t.ok((select bool_and(u >= lag_u) from (select i ->> 'unit' u, lag(i ->> 'unit', 1, '') over (order by o) lag_u
                                                   from t.s, jsonb_array_elements(v -> 'items') with ordinality x(i, o) where k = 'p1') z),
            'השאלות מסודרות לפי סדר הפרקים בקורס');
insert into t.s select 'q5', campus.attempt_submit((v ->> 'attempt')::bigint, t.answers(v, 21)) from t.s where k = 'p1';
select t.ok((select (v ->> 'score')::numeric = 0.7 and v ->> 'passed' = 'true' and (select count(*) from jsonb_object_keys(v -> 'breakdown')) = 5
                    and v -> 'breakdown' ? 'apollo-01'
               from t.s where k = 'q5'),
            'מבחן חלק: 21 מתוך 30 (0.7) עובר, ופירוט לפי פרק');
select t.ok((select bool_and(i ? 'key' and i ? 'exp') from t.s, jsonb_array_elements(v -> 'items') i where k = 'q5'),
            'מבחן חלק: אחרי ההגשה התשובה הנכונה וההסבר');

-- ===============================================================
-- כשהקורס עובר לבדיקה בשרת: מה שהדפדפן כותב לא קובע תוצאות
-- ===============================================================
reset role;
update campus.courses set settings = settings || '{"grading": {"unit_exam": "server", "part_exam": "server", "topic_quiz": "server"}}' where course_id = 'apollo';
select t.login(t.u(2));
select t.ok(campus.grading_mode('apollo') = '{"topic_quiz":"server","unit_exam":"server","part_exam":"server"}', 'הדף רואה שהקורס נבדק בשרת');
-- bob מזייף ציון מבחן פרק, מבחן תרגול שעבר ונושא שעבר, דרך מפתחות הסנכרון
insert into campus.user_state (key, value) values
  ('campus:apollo-04:exam', jsonb_build_object('score', 1, 'best', 1, 'passed', true, 'day', (now() at time zone 'Asia/Jerusalem')::date - date '1970-01-01')),
  ('campus:apollo-04:hist', jsonb_build_object('exam', jsonb_build_array(jsonb_build_object('d', (now() at time zone 'Asia/Jerusalem')::date - date '1970-01-01', 's', 1)),
                                               'quiz:t1', jsonb_build_array(jsonb_build_object('d', (now() at time zone 'Asia/Jerusalem')::date - date '1970-01-01', 's', 1)))),
  ('campus:apollo-04:quiz:t1', '1'),
  ('campus:apollo-04:done', '{"t1": 1}'),
  ('campus:apollo-04:read', '{"t1-s1": 1}');
select t.ok((select count(*) from campus.assessment_attempts where user_id = t.u(2)) = 0
            and (select count(*) from campus.assessment_results where user_id = t.u(2)) = 0,
            'ציון שנכתב מהדפדפן לא נרשם כניסיון ולא כתוצאה כשהקורס נבדק בשרת');
select t.ok((select level <= 2 and quiz_best is null and quiz_passed_at is null and quiz_attempts = 0 and status <> 'quiz_passed'
               from campus.topic_progress where user_id = t.u(2) and topic_id = 'apollo-04/t1'),
            'נושא לא נחשב כעבר את מבחן התרגול בלי בדיקה בשרת, והקריאה עדיין נרשמת');
reset role;
select t.ok(t.fails($$update campus.topic_progress set level = 3 where user_id = '2e000000-0000-4000-8000-000000000002'$$) or
            (select level <= 2 from campus.topic_progress where user_id = t.u(2) and topic_id = 'apollo-04/t1'),
            'גם עדכון ישיר לא מעלה נושא לרמה 3');
-- עכשיו בדיקה אמיתית בשרת: הכול נכון
select t.login(t.u(2));
insert into t.s values ('b1', campus.attempt_start('apollo-04/t1'));
select campus.attempt_answer((v ->> 'attempt')::bigint, i ->> 'id', t.answer(i ->> 'id', (i ->> 'v')::int, true)) from t.s, jsonb_array_elements(v -> 'items') i where k = 'b1';
select campus.attempt_submit((v ->> 'attempt')::bigint) from t.s where k = 'b1';
select t.ok((select level = 3 and quiz_best = 1 and quiz_passed_at is not null and quiz_attempts = 1
               from campus.topic_progress where user_id = t.u(2) and topic_id = 'apollo-04/t1')
            and (select best_score = 1 and passed and attempts = 1 from campus.assessment_results where user_id = t.u(2) and assessment_id = 'apollo-04/t1'),
            'מבחן תרגול שנבדק בשרת כן מעלה את הנושא ונרשם כתוצאה');
-- והסנכרון שבא אחריו (הדף כותב את אותה תוצאה למפתחות) לא מקלקל ולא מכפיל
update campus.user_state set value = '0.5' where user_id = t.u(2) and key = 'campus:apollo-04:quiz:t1';
select t.ok((select level = 3 and quiz_best = 1 from campus.topic_progress where user_id = t.u(2) and topic_id = 'apollo-04/t1')
            and (select count(*) from campus.assessment_attempts where user_id = t.u(2)) = 1,
            'סנכרון אחרי הבדיקה בשרת לא משנה את התוצאה ולא מוסיף ניסיון');
reset role;
-- מסכי הסגל (מערכת המפקדים ולוח הבקרה): מבחן שנבדק בשרת נקרא מהניסיונות שהשרת בדק, לא מהמפתח שהדפדפן כתב
select t.ok((select count(*) = 0 from jsonb_array_elements(campus_private.exam_results(t.u(2))) e where e ->> 'exam_id' = 'apollo-04'),
            'מסכי הסגל: הציון המזויף של מבחן הפרק לא מוצג כשהמבחן נבדק בשרת');
select t.ok((select (e ->> 'best')::numeric = 0.75 and (e ->> 'score')::numeric = 0.75 and (e ->> 'passed')::boolean and e ->> 'checked' = 'server'
                    and (e ->> 'day')::int = (now() at time zone 'Asia/Jerusalem')::date - date '1970-01-01'
               from jsonb_array_elements(campus_private.exam_results(t.u(1))) e where e ->> 'exam_id' = 'apollo-01')
            and (select (e ->> 'best')::numeric = 0.25 and not (e ->> 'passed')::boolean
                   from jsonb_array_elements(campus_private.exam_results(t.u(1))) e where e ->> 'exam_id' = 'apollo-02')
            and (select (e ->> 'best')::numeric = 0.7 and (e ->> 'passed')::boolean
                   from jsonb_array_elements(campus_private.exam_results(t.u(1))) e where e ->> 'exam_id' = 'apollo-p1')
            and (select count(*) = 4 from jsonb_array_elements(campus_private.exam_results(t.u(1)))),
            'מסכי הסגל: התוצאות של מבחני הפרק והחלק מהשרת (שיא, אחרון, עבר, יום), ורק ניסיונות שהוגשו');
select t.login(t.u(3));
select t.ok(t.fails($$select campus_private.exam_results('2e000000-0000-4000-8000-000000000001')$$)
            and t.fails($$select campus.admin_exam_results(null)$$),
            'לומד לא קורא תוצאות של אחרים');
reset role;
update campus.courses set settings = settings - 'grading' where course_id = 'apollo';
select t.ok((select (e ->> 'best')::numeric = 1 and e ->> 'checked' = 'browser'
               from jsonb_array_elements(campus_private.exam_results(t.u(2))) e where e ->> 'exam_id' = 'apollo-04')
            and (select count(*) = 0 from jsonb_array_elements(campus_private.exam_results(t.u(1)))),
            'כשהמתג כבוי מסכי הסגל קוראים מהדפדפן, כמו קודם');

-- ===============================================================
-- עדכון תוכן: שאלה ששונתה מקבלת גרסה חדשה, וניסיון שכבר התחיל נבדק לפי הגרסה שקיבל
-- ===============================================================
select t.login(t.u(2));
insert into t.s values ('c1', campus.attempt_start('apollo-05'));
reset role;
insert into t.s select 'c1key', jsonb_build_object('id', v -> 'items' -> 0 ->> 'id', 'right', t.answer(v -> 'items' -> 0 ->> 'id', (v -> 'items' -> 0 ->> 'v')::int, true))
  from t.s where k = 'c1';
-- טוענים שוב את אותו מפתח, עם שאלה אחת שהמפתח שלה השתנה (האפשרות הנכונה זזה, או המספר)
select t.ok(campus_private.items_apply(t.payload((select v ->> 'id' from t.s where k = 'c1key'), 'changed01'))
            @> jsonb_build_object('added', 1, 'retired', 1, 'current', (select v from t.s where k = 'total')),
            'טעינה חוזרת: שאלה שהשתנתה מקבלת גרסה חדשה והישנה יוצאת משימוש, כל השאר לא נוגעים');
select t.login(t.u(2));
select t.ok((select (campus.attempt_submit((x.v ->> 'attempt')::bigint, jsonb_build_object(k.v ->> 'id', k.v -> 'right')) ->> 'right')::int = 1
               from t.s x, t.s k where x.k = 'c1' and k.k = 'c1key'),
            'ניסיון שהתחיל לפני השינוי נבדק לפי הגרסה שהוגשה לו');
reset role;
select t.ok(campus_private.items_apply(t.payload(null, null, 'changed01')) @> jsonb_build_object('added', 0, 'retired', 1, 'changed', 1, 'current', (select v from t.s where k = 'total')),
            'גרסה ישנה שחזרה לתוכן חוזרת לשימוש');

-- טעינה בחלקים: חלק לא מוציא משימוש שאלות שלא נמצאות בו
select t.ok(campus_private.items_apply(jsonb_build_object('partial', true, 'courses', jsonb_build_array(jsonb_build_object('course', 'apollo',
              'items', jsonb_build_array((t.payload(null, null) -> 'courses' -> 0 -> 'items') -> 0))))) @> jsonb_build_object('added', 0, 'retired', 0, 'current', (select v from t.s where k = 'total')),
            'טעינה בחלקים לא נוגעת בשאלות שלא בחלק');

-- הגנות הטעינה: מטען שבור לא נטען בכלל
select t.ok(t.fails($$select campus_private.items_apply('{"courses": [{"course": "apollo", "items": []}]}')$$, 'no items'),
            'מטען ריק לקורס נדחה');
select t.ok(t.fails(format('select campus_private.items_apply(%L)', t.with_item(t.payload(null, null), 'apollo-01/q-t1-z1', '{forms,0,correct}', '[7]')), 'malformed')
            and t.fails(format('select campus_private.items_apply(%L)', t.with_item(t.payload(null, null), 'apollo-01/q-t1-z1', '{type}', '"essay"')), 'malformed')
            and t.fails(format('select campus_private.items_apply(%L)', t.with_item(t.payload(null, null), 'apollo-01/q-t1-z1', '{unit}', '"apollo-02"')), 'malformed'),
            'שאלה שהתשובה הנכונה שלה לא קיימת פוסלת את כל המטען');
select t.ok(t.fails(format('select campus_private.items_apply(%L)', jsonb_build_object('courses', jsonb_build_array(jsonb_build_object('course', 'apollo',
              'items', (t.payload(null, null) -> 'courses' -> 0 -> 'items') || ((t.payload(null, null) -> 'courses' -> 0 -> 'items') -> 0))))),
                    'appears twice'),
            'שאלה שמופיעה פעמיים פוסלת את כל המטען');
select t.ok(t.fails(format('select campus_private.items_apply(%L)', jsonb_build_object('courses', jsonb_build_array(jsonb_build_object('course', 'apollo',
              'items', jsonb_path_query_array(t.payload(null, null) -> 'courses' -> 0 -> 'items', '$[0 to 99]'))))),
                    'live items of course apollo'),
            'מטען שמוציא משימוש יותר מחצי מהשאלות נדחה');
select t.ok((select to_jsonb(count(*)) = (select v from t.s where k = 'total') from campus_keys.items where retired_at is null), 'ואחרי כל אלה המפתח לא השתנה');
select t.ok(campus_private.items_apply(jsonb_build_object('courses', jsonb_build_array(jsonb_build_object('course', 'apollo',
              'items', jsonb_path_query_array(t.payload(null, null) -> 'courses' -> 0 -> 'items', '$[0 to 99]')))), true) @> jsonb_build_object('retired', 1058, 'current', (select v::int - 1058 from t.s where k = 'total'))
            and campus_private.items_apply(t.payload(null, null)) @> jsonb_build_object('retired', 0, 'current', (select v from t.s where k = 'total')),
            'עם p_force זה נטען (קורס שהתכווץ באמת), ומטען מלא מחזיר הכול');

-- ===============================================================
-- תקרת הצפה
-- ===============================================================
insert into campus.assessment_attempts (user_id, course_id, assessment_id, kind, unit_id, topic_id, attempt_key, status, graded_by, engine, total, pass_mark)
select t.u(2), 'apollo', 'apollo-01/t3', 'topic_quiz', 'apollo-01', 'apollo-01/t3', 'srv:flood-' || g, 'expired', 'server', 'server', 8, 0.8
  from generate_series(1, 200) g;
select t.login(t.u(2));
select t.ok(t.fails($$select campus.attempt_start('apollo-01/t3')$$, 'too_many_attempts'), 'יותר מ-200 ניסיונות ביום נחסמים');
reset role;

rollback;
\echo ALL GRADING TESTS PASSED
