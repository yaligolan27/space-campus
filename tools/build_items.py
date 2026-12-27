#!/usr/bin/env python3
"""Answer keys of the quizzes and exams, for checking answers on the server (docs/practice-exams.md).

The server can only compute a result the learner cannot forge if it knows the right answers. This tool reads every
question of a topic quiz or of a chapter exam pool from the chapter files and writes, for each one, what the server
needs to check an answer and to explain it afterwards: the right option (or the number and its tolerance), the
"why" of every option and the explanation. Each version of a question (its variants) is a form, numbered as the
engine numbers them: 0 is the question itself, 1.. are its variants in file order.

The payload is loaded by campus_private.items_apply(jsonb) from scripts/db-deploy.sh, after the migrations, so every
environment (CI and the cloud) checks answers against the same content as the site. It is not a migration file:
it is about 1.5 MB and changes with every reworded explanation.

  python3 tools/build_items.py            print a summary (items per course, pool and type)
  python3 tools/build_items.py --json     print the payload (one JSON object: {"courses": [...]})
  python3 tools/build_items.py --sql      print the SQL that loads it (what db-deploy.sh runs)
  python3 tools/build_items.py --sql --parts 10 --out DIR
                                          the same SQL in 10 files of about 150 KB, each loading part of the questions
                                          ("partial"), for a channel that limits the size of one statement
  python3 tools/build_items.py --exams apollo --out DIR
                                          the keys of the exams of one course alone, as short lines (EXAMS below), cut into parts
                                          with an md5 each, and the SQL that loads them. For a database that is reached without its
                                          password (docs/practice-exams.md, "בלי הסוד")
  python3 tools/build_items.py --exams-check
                                          is what was loaded that way still the key of the questions on the site? (EXAM_KEYS)

Only question ids, keys and feedback go in, never the prompt or the option texts: the page still shows those.
"""
import argparse
import hashlib
import json
import re
import secrets
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402  (tools/build.py: ROOT, read, is_built)

ROOT = build.ROOT
TYPES = ("mcq", "numeric")


def forms_of(q: dict) -> list:
    """Every version of a question as the engine renders it: pickVariant() lays a variant over the question."""
    out = []
    for v in [{}] + list(q.get("variants") or []):
        f = dict(q)
        f.update(v)
        if q["type"] == "mcq":
            opts = f.get("options") or []
            opts = [opts[i] for i in build.option_order(opts, bool(q.get("keepOrder")))]   # the order the page ships them in
            out.append({"n": len(opts),
                        "correct": [i for i, o in enumerate(opts) if o.get("correct")],
                        "why": [o.get("why") or "" for o in opts],
                        "exp": f.get("explanation") or ""})
        else:
            ans = float(f["answer"])
            tol = f.get("tolerance")
            out.append({"answer": ans,
                        "tol": float(tol) if tol is not None else abs(ans) * 0.05,    # the engine's default: 5%
                        "unit": f.get("unit") or "",
                        "exp": f.get("explanation") or ""})
    return out


def course_items(cid: str) -> dict:
    base = ROOT / "courses" / cid
    course = json.loads(build.read(base / "course.json"))
    items = []
    for e in course["chapters"]:
        ch = base / "chapters" / e["slug"]
        if not (build.is_built(ch) and (ch / "chapter.json").exists()):
            continue
        data = json.loads(build.read(ch / "chapter.json"))
        unit, q = e["id"], data.get("questions", {})
        member = {}
        for z in (data.get("quizzes") or {}).values():
            for qid in z.get("questions", []):
                member[qid] = ("quiz", unit + "/" + z.get("topic", ""))
        for qid in (data.get("exam") or {}).get("pool", []):
            member.setdefault(qid, ("exam", unit))
        for qid, (pool, assessment) in member.items():
            x = q.get(qid)
            if not x or x.get("type") not in TYPES or not x.get("topic"):
                continue
            forms = forms_of(x)
            rev = hashlib.sha256(json.dumps([x["type"], forms], ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:16]
            items.append({"id": unit + "/" + qid, "unit": unit, "topic": unit + "/" + x["topic"], "pool": pool,
                          "assessment": assessment, "type": x["type"], "rev": rev, "forms": forms})
    return {"course": cid, "items": items}


def payload() -> dict:
    """Every course with chapter pages (courses/<id>/course.json)."""
    return {"courses": [course_items(p.parent.name) for p in sorted((ROOT / "courses").glob("*/course.json"))]}


def parts(p: dict, n: int) -> list:
    """The payload cut into n loads of whole questions. Each is marked partial, so it does not retire the others."""
    out = []
    for c in p["courses"]:
        items = c["items"]
        size = -(-len(items) // n)
        for i in range(0, len(items), size):
            out.append({"partial": True, "courses": [{"course": c["course"], "items": items[i:i + size]}]})
    return out


def sql(p: dict) -> str:
    body = json.dumps(p, ensure_ascii=False, separators=(",", ":"))
    tag = "items_" + secrets.token_hex(6)
    while tag in body:
        tag = "items_" + secrets.token_hex(6)
    return ("-- answer keys for checking on the server, generated by tools/build_items.py: do not edit\n"
            f"select campus_private.items_apply(${tag}${body}${tag}$::jsonb);\n")


# ---------- the exams of one course, short enough to be loaded by hand ----------
# EXAMS: a line "#apollo-01" opens a chapter, and each line after it is a question of its exam:
#   01|t1|3|why           options: the number of the question, its topic, the right option (of four), the explanation
#   03|t1|=10~0.2 km|why  a number: the answer, the tolerance, the unit
# The "why" of every wrong option stays out: a chapter exam never shows it, and an exam of several chapters shows the right
# answer and the explanation. «…» is <span class='ltr'>…</span>, and ¦ is the mark U+200F, which can't be seen in a line.
EXAM_KEYS = ROOT / "supabase" / "exam-keys.json"      # what was loaded by hand: {course: {"key": md5, "said": md5, "at": date}}
MARKS = (("<span class='ltr'>", "«"), ("</span>", "»"), ("\u200f", "¦"))


def num(x: float) -> str:
    return repr(int(x)) if x == int(x) else repr(x)


def exam_lines(cid: str) -> list:
    """[(the line, the part of it that decides whether an answer is right)]"""
    out, unit = [], None
    for it in course_items(cid)["items"]:
        if it["pool"] != "exam":
            continue
        f, m, t = it["forms"][0], re.fullmatch(r".+/q-x-(\d\d)", it["id"]), it["topic"].split("/")
        if len(it["forms"]) != 1 or not m or t[0] != it["unit"] or it["assessment"] != it["unit"]:
            raise SystemExit(f"{it['id']}: a shape that the short lines don't have")
        if it["type"] == "mcq" and (f["n"] != 4 or len(f["correct"]) != 1):
            raise SystemExit(f"{it['id']}: not one right option of four")
        said = f["exp"]
        if any(mark in said for _, mark in MARKS) or "\n" in said:
            raise SystemExit(f"{it['id']}: the explanation has a mark that the short lines use")
        for was, mark in MARKS:
            said = said.replace(was, mark)
        if it["unit"] != unit:
            unit = it["unit"]
            out.append((f"#{unit}\n", f"#{unit}\n"))
        key = f"{m[1]}|{t[1]}|" + (str(f["correct"][0]) if it["type"] == "mcq" else f"={num(f['answer'])}~{num(f['tol'])} {f['unit']}")
        out.append((f"{key}|{said}\n", key + "\n"))
    return out


def exam_md5(lines: list) -> dict:
    return {k: hashlib.md5("".join(x[i] for x in lines).encode()).hexdigest() for k, i in (("said", 0), ("key", 1))}


def exam_sql(cid: str, lines: list, first: int, last: int) -> str:
    """Turns the parts that wait in campus_meta.install_stage into items, and loads them as items_apply() does."""
    n = sum(1 for x in lines if not x[0].startswith("#"))
    return f"""do $load$
declare v_text text; v_items jsonb; v_out jsonb;
begin
  select string_agg(part, '' order by n) into v_text from campus_meta.install_stage where n between {first} and {last};
  if md5(v_text) is distinct from '{exam_md5(lines)['said']}' then raise exception 'the parts are not the file'; end if;
  v_text := replace(replace(replace(v_text, '«', '<span class=''ltr''>'), '»', '</span>'), '¦', U&'\\200F');
  with l as (
    select x.line, x.ord, max(case when x.line like '#%' then x.ord end) over (order by x.ord) as u
      from regexp_split_to_table(v_text, E'\\n') with ordinality x (line, ord) where x.line <> ''
  ), q as (
    select substr(h.line, 2) as unit, l.ord, regexp_match(l.line, '^(\\d\\d)\\|(t\\d+)\\|(?:(\\d)|=([^~|]+)~([^ |]+) ([^|]*))\\|(.+)$') as m
      from l join l h on h.ord = l.u where l.line not like '#%'
  ), f as (
    select q.unit, q.ord, q.m, case when q.m[3] is not null
             then jsonb_build_object('n', 4, 'correct', jsonb_build_array(q.m[3]::integer), 'why', '[]'::jsonb, 'exp', q.m[7])
             else jsonb_build_object('answer', q.m[4]::numeric, 'tol', q.m[5]::numeric, 'unit', q.m[6], 'exp', q.m[7]) end as form
      from q
  )
  select jsonb_agg(jsonb_build_object('id', f.unit || '/q-x-' || f.m[1], 'unit', f.unit, 'topic', f.unit || '/' || f.m[2], 'pool', 'exam',
                                      'assessment', f.unit, 'type', case when f.m[3] is not null then 'mcq' else 'numeric' end,
                                      'rev', 'x' || substr(md5(f.unit || f.m[1] || f.form::text), 1, 15), 'forms', jsonb_build_array(f.form)) order by f.ord)
    into v_items from f;
  if jsonb_array_length(v_items) is distinct from {n} then raise exception 'expected {n} questions, got %', jsonb_array_length(v_items); end if;
  v_out := campus_private.items_apply(jsonb_build_object('courses', jsonb_build_array(jsonb_build_object('course', '{cid}', 'items', v_items))));
  if (v_out ->> 'items')::integer is distinct from {n} then raise exception 'loaded %', v_out; end if;
end
$load$;
"""


def exam_parts(cid: str, out: Path, first: int, size: int = 6500) -> int:
    lines, parts_ = exam_lines(cid), [""]
    for x, _ in lines:
        if len((parts_[-1] + x).encode()) > size:
            parts_.append("")
        parts_[-1] += x
    out.mkdir(parents=True, exist_ok=True)
    for i, t in enumerate(parts_):
        (out / f"part-{first + i}.txt").write_text(t, encoding="utf-8")
    (out / "parts.md5").write_text("".join(f"{first + i} {hashlib.md5(t.encode()).hexdigest()}\n" for i, t in enumerate(parts_)), encoding="utf-8")
    (out / "load.sql").write_text(exam_sql(cid, lines, first, first + len(parts_) - 1), encoding="utf-8")
    print(f"{cid}: {sum(1 for x in lines if x[0][0] != '#')} questions in {len(parts_)} parts, {exam_md5(lines)}")
    return 0


def exams_check() -> int:
    bad = 0
    for cid, was in (json.loads(build.read(EXAM_KEYS)) if EXAM_KEYS.exists() else {}).items():
        now = exam_md5(exam_lines(cid))
        if now["key"] != was["key"]:
            bad = 1
            print(f"{cid}: שאלות המבחן השתנו, והשרת עוד בודק לפי התשובות הקודמות. טוענים מחדש לפי docs/practice-exams.md, 'בלי הסוד'.")
        elif now["said"] != was["said"]:
            print(f"::warning::{cid}: הסבר של שאלת מבחן השתנה באתר ולא בשרת (docs/practice-exams.md, 'בלי הסוד').")
        else:
            print(f"{cid}: השרת בודק את המבחנים לפי השאלות שבאתר")
    return bad


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--sql", action="store_true")
    ap.add_argument("--parts", type=int, default=0)
    ap.add_argument("--out")
    ap.add_argument("--exams", metavar="COURSE")
    ap.add_argument("--first", type=int, default=601, help="the number of the first part (campus_meta.install_stage.n)")
    ap.add_argument("--exams-check", action="store_true")
    a = ap.parse_args()
    if a.exams_check:
        return exams_check()
    if a.exams:
        return exam_parts(a.exams, Path(a.out or "."), a.first)
    p = payload()
    if a.sql and a.parts and a.out:
        out = Path(a.out)
        out.mkdir(parents=True, exist_ok=True)
        for i, part in enumerate(parts(p, a.parts), 1):
            (out / f"items-{i:02d}.sql").write_text(sql(part), encoding="utf-8")
        print(f"{len(list(out.glob('items-*.sql')))} files in {out}")
    elif a.json:
        print(json.dumps(p, ensure_ascii=False))
    elif a.sql:
        sys.stdout.write(sql(p))
    else:
        for c in p["courses"]:
            n = {}
            for it in c["items"]:
                k = it["pool"] + "/" + it["type"]
                n[k] = n.get(k, 0) + 1
            forms = sum(len(it["forms"]) for it in c["items"])
            print(f"{c['course']}: {len(c['items'])} questions, {forms} forms, " + ", ".join(f"{k} {v}" for k, v in sorted(n.items())))
        print(f"payload: {len(json.dumps(p, ensure_ascii=False).encode()) / 1e6:.2f} MB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
