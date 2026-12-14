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

Only question ids, keys and feedback go in, never the prompt or the option texts: the page still shows those.
"""
import argparse
import hashlib
import json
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


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--sql", action="store_true")
    ap.add_argument("--parts", type=int, default=0)
    ap.add_argument("--out")
    a = ap.parse_args()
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
