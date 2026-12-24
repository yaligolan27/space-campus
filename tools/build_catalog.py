#!/usr/bin/env python3
"""The course catalog of the database, built from the content files.

The database keeps one learning record per learner (docs/learning-model.md). To know what a key such as
campus:apollo-01:done belongs to, and to compute a topic's level exactly like the personal area does, it needs
the list of courses, units (chapters), topics, review atoms and assessments. That list is this catalog. It is
loaded by campus_private.catalog_apply() from a data migration, so every environment gets it with the schema.

  python3 tools/build_catalog.py              print a summary of what the content holds now
  python3 tools/build_catalog.py --check      exit 1 when the structure of the content no longer matches the newest catalog
                                              migration (CI); a reworded title alone is only a warning
  python3 tools/build_catalog.py --migration  write a new data migration (after chapters, topics or quizzes changed)
  python3 tools/build_catalog.py --json       print the payloads (one JSON object per course)
  python3 tools/build_catalog.py --secret ID  print the catalog of one hidden course, to keep in the private repository

A hidden course (tools/private_courses.py) is in none of the first four, so no migration of this public repository names it.
Its own file opens its row as hidden before the catalog is loaded: catalog_apply() alone gives a new course to everyone.

Only structure goes in: ids, titles, counts and pass marks. No question text and no answers.
The per-topic lists come from tools/build.py me_chapter(), the same function that feeds the personal area,
and the atom owner rule is the one of campus/review.js, so the server and the site cannot drift apart silently.
"""
import argparse
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402  (tools/build.py: me_chapter, ordered_content, is_built, read)

ROOT = build.ROOT
MIGRATIONS = ROOT / "supabase" / "migrations"
SUFFIX = "_campus_learning_catalog.sql"
COURSES = ROOT / "courses"


def secret_ids() -> set:
    return {c["id"] for c in json.loads(build.read(COURSES / "courses.json"))["courses"] if c.get("secret")}


def site_course(cid: str, position: int) -> dict:
    """A course of the chapter pages (courses/<id>/): units are chapters."""
    base = COURSES / cid
    course = json.loads(build.read(base / "course.json"))
    part_of = {slug: p for p in course.get("parts", []) for slug in p.get("chapters", [])}
    chapters = []
    for e in course["chapters"]:
        ch = base / "chapters" / e["slug"]
        data = json.loads(build.read(ch / "chapter.json")) if build.is_built(ch) and (ch / "chapter.json").exists() else None
        chapters.append((e, ch, data))

    # owner of an atom: the first chapter with a review item whose first atom it is (campus/review.js, ATOM)
    owner = {}
    for e, ch, data in chapters:
        if not data:
            continue
        q = data.get("questions", {})
        for qid in data.get("review", {}).get("items", []):
            atoms = q.get(qid, {}).get("atoms") or []
            if atoms and atoms[0] not in owner:
                owner[atoms[0]] = {"unit": e["id"], "topic": q[qid].get("topic")}

    units = []
    for e, ch, data in chapters:
        part = part_of.get(e["slug"])
        unit = {"id": e["id"], "n": e.get("n"), "title": e["title"], "built": bool(data), "minutes": e.get("minutes"),
                "part": part["id"] if part else None, "part_title": part["title"] if part else None, "topics": []}
        if data:
            q, rv = data.get("questions", {}), data.get("review", {})
            content = "\n".join(build.read(f) for f in build.ordered_content(ch / "content"))
            me = build.me_chapter(data, content, rv, q)
            core = {a.get("id"): bool(a.get("core")) for a in data.get("atoms", [])}
            for t in me["topics"]:
                unit["topics"].append({
                    "id": t["id"], "title": t["title"],
                    "sections": [s["a"] for s in t["subs"]],
                    "checks": [c["id"] for c in t["checks"]],
                    "atoms": [a["id"] for a in t["atoms"]],
                    **({"quiz": {"items": t["quiz"]["n"], "pass": t["quiz"]["pass"]}} if t.get("quiz") and t["quiz"]["n"] else {}),
                })
            x = data.get("exam") or {}
            if x.get("count"):
                pool = [i for i in x.get("pool", []) if i in q and q[i].get("type") in ("mcq", "numeric")]
                unit["exam"] = {"title": x.get("title", "מבחן מסכם"), "items": min(x["count"], len(pool)) if pool else x["count"],
                                "pool": len(pool), "minutes": x.get("minutes"), "pass": x.get("pass", 0.7)}
            unit["atoms"] = [[a, o["topic"], 1 if core.get(a) else 0] for a, o in owner.items() if o["unit"] == e["id"]]
        units.append(unit)

    part_exams = []
    for p in course.get("parts", []):
        x = p.get("exam")
        if x:
            ids = [e["id"] for e, _, _ in chapters if e["slug"] in p.get("chapters", [])]
            part_exams.append({"id": x["id"], "part": p["id"], "title": x.get("title", p["title"]), "units": ids,
                               "items": x.get("count"), "minutes": x.get("minutes"), "pass": x.get("pass", 0.7)})
    return {"course": {"id": cid, "title": course["name"], "subtitle": course.get("add"), "position": position},
            "units": units, "part_exams": part_exams}


def hub_course(entry: dict, position: int) -> dict:
    """A course that exists only in the campus template (hub/packs/<id>/): units are packs, topics are lessons."""
    hub = ROOT / "hub"
    domain = json.loads(build.read(hub / entry["domain"]))
    units = []
    order = [t["id"] for b in domain.get("branches", []) for t in b.get("topics", [])]
    for n, pid in enumerate([p for p in order if p in domain.get("packs", {})], 1):
        pack = json.loads(build.read(hub / domain["packs"][pid]))
        topics = []
        for lesson in pack.get("lessons", []):
            t = {"id": lesson["id"], "title": lesson.get("n", lesson["id"]), "sections": list(lesson.get("sections", [])), "checks": [], "atoms": []}
            forms = (lesson.get("test") or {}).get("forms") or []
            if forms and forms[0]:
                t["quiz"] = {"items": len(forms[0]), "pass": round(lesson["test"].get("pass", len(forms[0])) / len(forms[0]), 4)}
            topics.append(t)
        units.append({"id": pid, "n": n, "title": pack.get("n", pid), "built": True, "minutes": None, "part": None, "part_title": None, "topics": topics})
    return {"course": {"id": entry["id"], "title": entry.get("name", entry["id"]), "subtitle": entry.get("add"), "position": position},
            "units": units, "part_exams": []}


def catalog() -> list:
    """Every digital course of the campus but the hidden ones, in the order of the campus home (hub/courses.json)."""
    out, seen = [], secret_ids()
    hub = json.loads(build.read(ROOT / "hub" / "courses.json"))
    for i, entry in enumerate(hub.get("courses", []), 1):
        if not entry.get("domain"):
            continue                                              # a link to another system, not a digital course
        cid = entry["id"]
        if (COURSES / cid / "course.json").exists():
            out.append(site_course(cid, i))                       # the hub pack is generated from the same chapters
        else:
            out.append(hub_course(entry, i))
        seen.add(cid)
    for i, d in enumerate(sorted(COURSES.glob("*/course.json")), len(out) + 1):
        if d.parent.name not in seen:
            out.append(site_course(d.parent.name, i))
    return out


def check_ids(courses: list):
    """The database needs ids that are unique across the campus. Fail here, with a clear message, instead of in a migration."""
    units, asm, errors = {}, {}, []
    for c in courses:
        cid = c["course"]["id"]
        for u in c["units"]:
            if u["id"] in units:
                errors.append(f"unit id {u['id']} is used by {units[u['id']]} and by {cid}")
            units[u["id"]] = cid
            local = [t["id"] for t in u["topics"]]
            if len(local) != len(set(local)):
                errors.append(f"{u['id']}: a topic id repeats")
            if any("/" in t or ":" in t for t in local) or "/" in u["id"] or ":" in u["id"]:
                errors.append(f"{u['id']}: ids may not contain / or :")
        for a in [u["id"] for u in c["units"] if u.get("exam")] + [p["id"] for p in c["part_exams"]]:
            if a in asm:
                errors.append(f"assessment id {a} is used twice")
            asm[a] = cid
        locals_ = [a[0] for u in c["units"] for a in u.get("atoms", [])]
        if len(locals_) != len(set(locals_)):
            errors.append(f"{cid}: an atom has two owners")
    if errors:
        sys.exit("catalog: " + "; ".join(errors))


def dump(course: dict) -> str:
    return json.dumps(course, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def digest(courses: list) -> str:
    return hashlib.sha256("\n".join(dump(c) for c in courses).encode("utf-8")).hexdigest()


WORDING = {"title", "subtitle", "part_title", "position"}


def structure(node):
    """The catalog without its wording: ids, lists, counts and pass marks. A reworded title is not a structure change."""
    if isinstance(node, dict):
        return {k: structure(v) for k, v in node.items() if k not in WORDING}
    if isinstance(node, list):
        return [structure(v) for v in node]
    return node


def stamps(path: Path) -> dict:
    """The two hashes a catalog migration was written with: all of it, and its structure alone."""
    text = path.read_text(encoding="utf-8")
    return {k: m.group(1) for k in ("hash", "structure")
            if (m := re.search(rf"^-- catalog-{k}: ([0-9a-f]{{64}})$", text, flags=re.M))}


def newest_migration():
    files = sorted(MIGRATIONS.glob("*" + SUFFIX))
    return files[-1] if files else None


def summary(courses: list) -> str:
    rows = []
    for c in courses:
        topics = sum(len(u["topics"]) for u in c["units"])
        quizzes = sum(1 for u in c["units"] for t in u["topics"] if t.get("quiz"))
        exams = sum(1 for u in c["units"] if u.get("exam")) + len(c["part_exams"])
        rows.append(f"{c['course']['id']}: {len(c['units'])} units ({sum(1 for u in c['units'] if u['built'])} built), {topics} topics, "
                    f"{sum(len(u.get('atoms', [])) for u in c['units'])} atoms, {quizzes} topic quizzes, {exams} exams")
    return "\n".join(rows)


def prefix_of(cid: str) -> str:
    f = ROOT / "courses" / cid / "course.json"
    return ((json.loads(f.read_text(encoding="utf-8")).get("campus") or {}).get("prefix") or "") if f.is_file() else ""


def write_migration(courses: list, version: str = None) -> Path:
    stamp = version or datetime.now(timezone.utc).strftime("%Y%m%d%H%M%S")
    last = newest_migration()
    if last and last.name[:14] >= stamp:
        if version:
            sys.exit(f"--version must be later than {last.name[:14]}")
        stamp = str(int(last.name[:14]) + 1)
    out = MIGRATIONS / (stamp + SUFFIX)
    tag = "catalog"
    body = ["-- קטלוג הקורסים של רשומת הלמידה (ליבה): קורסים, יחידות, נושאים, רעיונות ומבחנים, כפי שהם בקובצי התוכן.",
            "-- הקובץ נוצר אוטומטית: python3 tools/build_catalog.py --migration. לא לערוך ביד.",
            "-- מבנה בלבד: מזהים, כותרות, מספרים ורפי מעבר. בלי נוסח שאלות ובלי תשובות.",
            "-- הטעינה גם ממלאת מחדש את הרשומה מכל מה שכבר סונכרן (campus_private.learning_rebuild).",
            f"-- catalog-hash: {digest(courses)}",
            f"-- catalog-structure: {digest(structure(courses))}",
            ""]
    for c in courses:
        text = dump(c)
        while f"${tag}$" in text:
            tag += "x"
        body.append(f"select campus_private.catalog_apply(${tag}${text}${tag}$::jsonb);")
        pre = prefix_of(c["course"]["id"])
        if pre:       # the chapters of a learner's record are named by it (ap01): campus_private.dig_chapters()
            body.append(f"update campus.courses set settings = settings || '{{\"prefix\": \"{pre}\"}}'::jsonb where course_id = '{c['course']['id']}';")
    out.write_text("\n".join(body) + "\n", encoding="utf-8")
    return out


def secret_sql(cid: str, others: list) -> str:
    """One hidden course: first its row, hidden, and then its catalog. A row that is there keeps the level an admin gave it."""
    if cid not in secret_ids():
        sys.exit(f"{cid} is not a secret course of courses.json: --migration writes the others")
    course = site_course(cid, len(others) + 1)
    check_ids(others + [course])
    text, tag = dump(course), "catalog"
    while f"${tag}$" in text:
        tag += "x"
    return "\n".join([
        f"-- הקטלוג של קורס מוסתר. נוצר אוטומטית: python3 tools/build_catalog.py --secret {cid}. לא לערוך ביד.",
        "-- נשמר רק במאגר הפרטי ומותקן ישירות בבסיס הנתונים. לא נכנס למיגרציות של המאגר הציבורי.",
        "-- קודם השורה, מוסתרת: קורס חדש שנכנס רק דרך הקטלוג פתוח לכולם. אם השורה קיימת, רמת הגישה שלה לא משתנה.",
        "insert into campus.courses (course_id, title, status)",
        f"values ('{cid}', ${tag}${course['course']['title']}${tag}$, 'hidden')",
        "on conflict (course_id) do nothing;",
        f"select campus_private.catalog_apply(${tag}${text}${tag}$::jsonb);"])


def main():
    global COURSES
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--migration", action="store_true")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--secret", metavar="ID")
    ap.add_argument("--courses", default=str(COURSES), help="another courses/ directory (tests)")
    ap.add_argument("--version", help="14 digits for the new migration file; default: now (UTC)")
    a = ap.parse_args()
    COURSES = Path(a.courses)
    courses = catalog()
    check_ids(courses)
    if a.secret:
        print(secret_sql(a.secret, courses))
        return
    if a.json:
        print("\n".join(dump(c) for c in courses))
        return
    if a.migration:
        last = newest_migration()
        if last and stamps(last).get("hash") == digest(courses):
            print(f"the catalog already matches {last.name}; nothing written")
            return
        if a.version and not re.fullmatch(r"[0-9]{14}", a.version):
            sys.exit("--version is 14 digits, like 20261214101000")
        out = write_migration(courses, a.version)
        print(f"wrote {out.relative_to(ROOT)}\n{summary(courses)}")
        return
    print(summary(courses))
    if a.check:
        last = newest_migration()
        have = stamps(last) if last else {}
        if have.get("hash") == digest(courses):
            print(f"the catalog matches {last.name}")
        elif have.get("structure") == digest(structure(courses)):
            # only wording moved (a title, a subtitle, the order of the courses): the record still lands in the right
            # rows, so this does not fail the check. The server shows the old wording until the next catalog migration.
            print(f"::warning::קטלוג הקורסים שבשרת ({last.name}) מחזיק ניסוח ישן של כותרת. המבנה זהה, ולכן זה לא כישלון. "
                  "לעדכן: python3 tools/build_catalog.py --migration")
        else:
            sys.exit("מבנה הקורס בתוכן (יחידה, נושא, שאלת הבנה, רעיון לזיכרון או מבחן) כבר לא תואם לקטלוג שבשרת "
                     f"({last.name if last else 'עוד אין מיגרציית קטלוג'}).\n"
                     "להריץ: python3 tools/build_catalog.py --migration   ולהוסיף ל-PR את הקובץ החדש שנוצר ב-supabase/migrations/.\n"
                     "הסבר: docs/learning-model.md")


if __name__ == "__main__":
    main()
