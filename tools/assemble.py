#!/usr/bin/env python3
"""Merge a chapter's data fragments (data/*.json, in name order) into chapter.json.

Usage: python3 tools/assemble.py <chapter-dir>

Why fragments: a chapter holds 100+ questions; small files are easier to write, review and fix than one huge JSON.
Merge rules: objects merge key by key, lists are concatenated, anything else is overwritten by the later file.
Derived automatically, so there are no id lists to keep in sync by hand:
  question with "quiz": "t1"          -> appended to quizzes.t1.questions
  question with "exam": true          -> appended to exam.pool
  question with "review": {"stage":N} -> appended to review.items
"""
import json
import sys
from pathlib import Path


def no_dupes(pairs):
    out = {}
    for k, v in pairs:
        if k in out:
            raise ValueError(f"duplicate key '{k}'")
        out[k] = v
    return out


def merge(a, b, path=""):
    for k, v in b.items():
        if k in a and isinstance(a[k], dict) and isinstance(v, dict):
            if path + k == "questions":
                dup = set(a[k]) & set(v)
                if dup:
                    raise ValueError(f"question ids defined twice: {sorted(dup)}")
            merge(a[k], v, path + k + ".")
        elif k in a and isinstance(a[k], list) and isinstance(v, list):
            a[k].extend(v)
        else:
            a[k] = v
    return a


def assemble(chapter: Path) -> dict:
    data_dir = chapter / "data"
    files = sorted(data_dir.glob("*.json"))
    if not files:
        raise SystemExit(f"{data_dir} has no .json fragments")
    data = {}
    for f in files:
        try:
            part = json.loads(f.read_text(encoding="utf-8"), object_pairs_hook=no_dupes)
        except ValueError as ex:
            raise SystemExit(f"{f.name}: {ex}")
        try:
            merge(data, part)
        except ValueError as ex:
            raise SystemExit(f"{f.name}: {ex}")

    questions = data.setdefault("questions", {})
    quizzes = data.setdefault("quizzes", {})
    exam = data.setdefault("exam", {})
    review = data.setdefault("review", {})
    exam.setdefault("title", "מבחן תרגול מסכם")
    exam.setdefault("count", 20)
    exam.setdefault("minutes", 30)
    exam.setdefault("pass", 0.7)
    review.setdefault("schedule", [3, 7, 14, 30])
    review.setdefault("sessionSize", 12)
    pool, items = list(exam.get("pool", [])), list(review.get("items", []))
    for qid, q in questions.items():
        z = q.get("quiz")
        if z:
            quiz = quizzes.setdefault(z, {})
            quiz.setdefault("topic", z)
            quiz.setdefault("pass", 0.8)
            quiz.setdefault("questions", [])
            if qid not in quiz["questions"]:
                quiz["questions"].append(qid)
        if q.get("exam") and qid not in pool:
            pool.append(qid)
        if (q.get("review") or {}).get("stage") and qid not in items:
            items.append(qid)
    exam["pool"], review["items"] = pool, items
    topics = {n.get("id"): n.get("title") for n in data.get("map", {}).get("children", [])}
    for z, quiz in quizzes.items():
        quiz.setdefault("title", "מבחן תרגול: " + topics.get(quiz.get("topic"), z))
    (chapter / "chapter.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    return data


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    d = assemble(Path(sys.argv[1]).resolve())
    q = d["questions"]
    print(f"chapter.json: {len(q)} questions | checks+predicts {sum(1 for x in q.values() if not (x.get('quiz') or x.get('exam') or x.get('review')))}"
          f" | quiz {sum(len(z['questions']) for z in d['quizzes'].values())} | exam pool {len(d['exam']['pool'])} | review {len(d['review']['items'])}"
          f" | glossary {len(d.get('glossary', []))} | atoms {len(d.get('atoms', []))}")
