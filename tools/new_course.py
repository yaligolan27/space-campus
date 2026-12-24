#!/usr/bin/env python3
"""Opens a new digital course in the campus: the folder, its course.json and its row in courses/courses.json.

    python3 tools/new_course.py <id> --prefix <xx> --name "<שם הקורס>" [--add "<תת-כותרת>"] [--what "<משפט על הקורס>"]

  <id>        the course id: small English letters and digits (it is in addresses: #/course/<id>, /hub/packs/<id>/)
  --prefix    2-3 small English letters, unique in the campus: the chapter ids are <prefix>01, <prefix>02, ...
              (one record and one daily practice hold the chapters of every course, so they must never clash)

The course starts as "draft": the build puts it in the campus, but only admins see it, so it can be checked on the live
site chapter by chapter. Opening it to everybody = "status": "live" in courses/courses.json. The whole way, from the
first chapter to opening the course: docs/adding-a-course.md.
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("id")
    ap.add_argument("--prefix", required=True)
    ap.add_argument("--name", required=True)
    ap.add_argument("--add", default="")
    ap.add_argument("--what", default="")
    ap.add_argument("--level", choices=("base", "deep"), default="base", help="base: a first acquaintance with a field; deep: everything about one subject")
    ap.add_argument("--courses", default=str(ROOT / "courses"), help="the folder of the courses (default: courses/)")
    a = ap.parse_args()
    base = Path(a.courses)
    if not re.fullmatch(r"[a-z][a-z0-9]*", a.id):
        sys.exit("the course id: small English letters and digits, starting with a letter")
    if not re.fullmatch(r"[a-z]{2,3}", a.prefix):
        sys.exit("--prefix: 2-3 small English letters")
    reg_file = base / "courses.json"
    reg = json.loads(reg_file.read_text(encoding="utf-8"))
    if any(c["id"] == a.id for c in reg["courses"]) or (base / a.id).exists():
        sys.exit(f"course '{a.id}' already exists")
    for c in reg["courses"]:
        cj = base / c["id"] / "course.json"
        pre = (json.loads(cj.read_text(encoding="utf-8")).get("campus") or {}).get("prefix") if cj.is_file() else None
        if pre == a.prefix:
            sys.exit(f"the prefix '{a.prefix}' belongs to course '{c['id']}'")
    d = base / a.id
    (d / "chapters").mkdir(parents=True)
    (d / "chapters" / ".gitkeep").write_text("", encoding="utf-8")
    course = {
        "id": a.id, "name": a.name, "add": a.add, "en": "", "goal": a.what,
        "campus": {
            "prefix": a.prefix, "n": a.name + (" · " + a.add if a.add else ""), "name": a.name, "add": a.add, "en": "",
            "learner": {"role": "", "goal": "הבנה ויישום", "final": a.what},
            "one": a.what,
            "parts": [{"n": "חלק א", "role": "", "why": "", "label": "חלק א"}],
        },
        "parts": [{"id": "p1", "title": "חלק א · ", "sub": "", "chapters": []}],
        "chapters": [],
    }
    (d / "course.json").write_text(json.dumps(course, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    reg["courses"].append({"id": a.id, "kind": "digital", "status": "draft", "name": a.name, "add": a.add, "en": "", "what": a.what, **({"level": "deep"} if a.level == "deep" else {})})
    reg_file.write_text(json.dumps(reg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"courses/{a.id}/ opened (draft, admins only). Next: its chapters, docs/adding-a-course.md")


if __name__ == "__main__":
    main()
