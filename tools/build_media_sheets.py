#!/usr/bin/env python3
"""What the admin's upload screen (/admin/media.html) needs to know about each course  [core: any course].

For every course in courses/ it writes <out>/courses/<course>/production.json: the chapters, the topics of each chapter in
order (the podcast's topic markers and the production sheet are built from them), and the course's own settings from
courses/<course>/media.json (who the audience is, which source document belongs to each chapter).

    python3 tools/build_media_sheets.py --out dist

The file sits under /courses/, behind the door of the learning materials, like course.json. Only the Python standard library.
"""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COURSES = ROOT / "courses"


def plain(text):
    """Chapter data may carry small HTML marks (<i>, <span dir>): the sheet is plain text."""
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", str(text or ""))).strip()


def sheet(course_dir: Path):
    course = json.loads((course_dir / "course.json").read_text(encoding="utf-8"))
    own_file = course_dir / "media.json"
    own = json.loads(own_file.read_text(encoding="utf-8")) if own_file.is_file() else {}
    chapters = []
    for entry in course.get("chapters", []):
        data_file = course_dir / "chapters" / entry.get("slug", "") / "chapter.json"
        if not data_file.is_file():
            continue                                  # a chapter that is planned but not written yet
        data = json.loads(data_file.read_text(encoding="utf-8"))
        cid = data.get("meta", {}).get("id") or entry.get("id")
        topics = [{"id": t.get("id", ""), "title": plain(t.get("title"))} for t in data.get("map", {}).get("children", [])]
        chapters.append({
            "id": cid, "n": entry.get("n"), "title": plain(entry.get("title")),
            "question": plain(entry.get("guiding_question")), "topics": topics,
            "source": own.get("sources", {}).get(cid, ""),
        })
    return {
        "course": course["id"], "name": plain(course.get("name")), "add": plain(course.get("add")),
        "audience": own.get("audience", ""), "notebook_name": own.get("notebook_name", plain(course.get("name"))),
        "chapters": chapters,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(ROOT / "dist"))
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args()
    n = 0
    for course_json in sorted(COURSES.glob("*/course.json")):
        data = sheet(course_json.parent)
        out = Path(args.out) / "courses" / data["course"]
        out.mkdir(parents=True, exist_ok=True)
        (out / "production.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        n += 1
        if not args.quiet:
            print(f"production sheet: {data['course']}, {len(data['chapters'])} chapters -> {out / 'production.json'}")
    return 0 if n else 1


if __name__ == "__main__":
    raise SystemExit(main())
