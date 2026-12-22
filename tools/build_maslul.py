#!/usr/bin/env python3
"""The data of "המסלול", the new experience of the campus (maslul/): small files per course, from the campus packs.

The home, the course path and the daily practice need the shape of a course and its review questions, not its full text.
The campus packs hold all of it (13 packs, about 7 MB), so this reads them once at build time and writes:

  <out>/data/catalog.json       the digital courses of the campus, in order (courses/courses.json: kind "digital";
                                status "live" for everybody, "draft" for admins only, "hidden" not built)
  <out>/data/<course>.json      parts -> chapters -> lessons {id, n, min, lead, steps}   (the outline), for every course
  <out>/data/<course>-cards.json  the review questions of every chapter, for the daily practice of the campus (one
                                practice for all the digital courses)
                                and the names of the looks a learner can pick
  <out>/looks.css               the colours of those looks (tools/build_looks.py, from engine/looks.json)
  <out>/data/covers/<course>.svg  the picture of the course on its card: courses/<course>/cover.svg, or, for a course that
                                has none yet, one drawn here from its id, so no two courses share a picture

Adding a course: docs/adding-a-course.md. Nothing here names a course but Apollo's in-person system below.

A lesson itself is read from its pack (hub/packs/apollo/apNN.json) when it is opened.

The in-person system of Apollo has its own daily practice (the ladder of campus/review.js: an idea returns after 3, 7,
14 and 30 days, the question deepens at each station). Its questions are the review items of the chapter pages
(<site>/apollo/course-data.js, 2 MB), so this also writes them in a short form, one file per chapter, plus an index:

  <out>/data/apollo-review.json        chapters {id, n, title, topics} and every idea: [chapter, topic, chapters with items]
  <out>/data/apollo-review/<id>.json   the review items of one chapter, read only when an idea of it is open

Ids are the chapter pages' own (apollo-01/q-r-...), so a session saved on one design is resumed on the other.

The commanders' system of the in-person course (#/sys/staff) is the code of its page, /apollo-system/staff/ (campus/app.js +
campus/staff.js), mounted into the new screens. This writes it as one script with the page's data (the exam and chapter names):

  <out>/commanders.js                  loaded by app.js the first time a screen of the system opens

The dashboard (#/sys/admin) is the code of /admin/ the same way (admin/config.js + demo.js + admin.js), for admins and staff:

  <out>/dashboard.js                   loaded by app.js the first time a screen of the dashboard opens

When the course checks its chapter and part exams on the server (docs/practice-exams.md), the exam of the in-person system
asks the server which questions to show (campus.attempt_start: ids like apollo-01/q-t1-z1 and a version of each) and sends
back the number of the option picked. These files hold every question of the chapter's exam pool in every version, in the
order of options the server's answer key uses (tools/build.py option_order), without the answers:

  <out>/data/apollo-exams/<chapter>.json   {unit, items: {<id>: [version 0, 1, ...]}}, version: {t: mcq, q, o} or {t: num, q, u}

Usage: python3 tools/build_maslul.py --packs dist/hub/packs --site dist --out dist/maslul    (tools/build_web.sh runs it)
"""
import argparse
import hashlib
import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_looks  # noqa: E402



def plain(s: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s or ""))).strip()


def lead_of(blocks: list) -> str:
    """The opening question of a lesson: the first block marked x-lead in its deep reading."""
    for b in blocks:
        if b.get("t") == "html" and "x-lead" in (b.get("html") or ""):
            return plain(b["html"])
    return ""


def short(name: str) -> str:
    """'מכניקה מסלולית: כוחות, כבידה ותנועה במסלול' -> 'מכניקה מסלולית' (the name on a station of the path)."""
    return name.split(":")[0].strip()


def soon_parts(courses_dir: Path, cid: str, parts: list, built: dict) -> list:
    """The parts of the course map with the chapters still in preparation. A chapter listed in course.json whose folder
    is not built yet (the user, 2026-12-21: show the rest of the chapters in grey, "in preparation"; each one lights up
    when it is built) becomes a grey station ("soon": number, name and question) in its part, after its built chapters
    when its number is higher. built: slug -> pack id of the built chapters. With nothing in preparation the parts of
    the pack stay as they are."""
    cj = courses_dir / cid / "course.json"
    if not cj.is_file():
        return parts
    src = json.loads(cj.read_text(encoding="utf-8"))
    by = {e["slug"]: e for e in src.get("chapters", [])}
    if all(s in built for p in src.get("parts", []) for s in p.get("chapters", []) if s in by):
        return parts
    out = []
    for p in src.get("parts", []):
        slugs = [s for s in p.get("chapters", []) if s in by]
        soon = [{"num": by[s]["n"], "n": by[s]["title"], "short": short(by[s]["title"]), "why": plain(by[s].get("guiding_question", ""))}
                for s in slugs if s not in built]
        ids = [built[s] for s in slugs if s in built]
        if not ids and not soon:
            continue
        n = plain(p["title"])
        out.append({"n": n, "short": n.split("·")[-1].strip(), "w": plain(p.get("sub", "")), "ids": ids, **({"soon": soon} if soon else {})})
    return out


def course(packs: Path, cid: str, courses_dir: Path = None):
    dom = json.loads((packs / cid / "domain.json").read_text(encoding="utf-8"))
    topics = {t["id"]: t for b in dom.get("branches", []) for t in b.get("topics", [])}
    chapters, cards, terms, built = [], [], [], {}
    for p in dom.get("parts", []):
        for pid in p["ids"]:
            f = packs / cid / f"{pid}.json"
            if not f.exists():
                continue
            pk = json.loads(f.read_text(encoding="utf-8"))
            built[pk.get("slug") or pid] = pid
            t = topics.get(pid, {})
            lessons = []
            for L in pk.get("lessons", []):
                blocks = (L.get("deep") or {}).get("blocks") or []
                lessons.append({
                    "id": L["id"], "n": L["n"], "min": L.get("minutes") or 20, "lead": lead_of(blocks),
                    "steps": len(L.get("sections") or []),
                })
            chapters.append({
                "id": pid, "num": pk.get("num"), "n": pk["n"], "short": short(pk["n"]), "why": pk.get("why") or t.get("what", ""),
                "hours": pk.get("hours"), "lessons": lessons,
            })
            # the words of the glossary of the chapter, short: the chapter screen marks them in the text of every chapter of
            # the course, and its small window says the word, what it is and where it is explained (lesson, sub-topic)
            for g in pk.get("terms", []):
                at = next(((L["id"], L["sections"].index(g["a"]) + 1) for L in pk.get("lessons", []) if g.get("a") in (L.get("sections") or [])), None)
                terms.append({"id": g["id"], "t": g["t"], "d": g.get("d", ""), "ch": pid} | ({"en": g["en"]} if g.get("en") else {})
                             | ({"L": at[0], "s": at[1]} if at else {}))
            for c in pk.get("cards", []):
                if c.get("type") != "mcq" or not c.get("options"):
                    continue
                cards.append({k: c[k] for k in ("id", "sec", "q", "options", "ok", "why", "a", "explain") if k in c} | {"ch": pid})
    parts = [{"n": p["n"], "short": p["n"].split("·")[-1].strip(), "w": p.get("w", ""), "ids": p["ids"]} for p in dom.get("parts", [])]
    if courses_dir:
        parts = soon_parts(courses_dir, cid, parts, built)
    outline = {"id": cid, "name": dom.get("name"), "add": dom.get("add"), "n": dom.get("n"), "parts": parts, "chapters": chapters}
    return outline, cards, terms


LTR = re.compile(r"<span class=['\"]ltr['\"]>(.*?)</span>", re.S)


def text(s) -> str:
    """The text of a field of the chapter pages: a formula marked ltr becomes a left-to-right isolate, other tags are dropped."""
    s = LTR.sub(lambda m: "\u2066" + m.group(1) + "\u2069", s or "")
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


KINDS = {"mcq": "m", "numeric": "n", "open": "o"}


def review(site: Path, cid: str):
    """The review items of the chapter pages, as campus/review.js indexes them (only items with ideas; an idea belongs
    to the chapter where it first leads an item)."""
    t = (site / cid / "course-data.js").read_text(encoding="utf-8")
    data = json.loads(t[t.index("{"): t.rindex("}") + 1])
    chapters, atoms, per = [], {}, {}
    for c in data["chapters"]:
        if not c.get("built"):
            continue
        ci = len(chapters)
        chapters.append({"id": c["id"], "n": c["n"], "title": c["title"], "topics": {x["id"]: x["title"] for x in c.get("topics", [])}})
        items = per.setdefault(c["id"], [])
        for qid in (c.get("review") or {}).get("items") or []:
            q = (c.get("questions") or {}).get(qid)
            if not q or not q.get("atoms") or q.get("type") not in KINDS:
                continue
            it = {"id": c["id"] + "/" + qid, "s": (q.get("review") or {}).get("stage") or 1, "a": q["atoms"], "t": q.get("topic"),
                  "k": KINDS[q["type"]], "q": text(q.get("prompt"))}
            if q["type"] == "mcq":
                it["o"] = [[text(o.get("text")), 1 if o.get("correct") else 0, text(o.get("why"))] for o in q.get("options") or []]
                if sum(o[1] for o in it["o"]) != 1:
                    raise SystemExit(f"review item {it['id']}: needs exactly one right option")
            elif q["type"] == "numeric":
                it["n"] = q["answer"]
                if q.get("tolerance") is not None:
                    it["tol"] = q["tolerance"]
                if q.get("unit"):
                    it["u"] = text(q["unit"])
            else:
                it["m"] = text(q.get("model"))
                if q.get("selfCheck"):
                    it["sc"] = [text(x) for x in q["selfCheck"]]
            if q.get("explanation"):
                it["x"] = text(q["explanation"])
            items.append(it)
            for i, a in enumerate(q["atoms"]):
                if i == 0 and a not in atoms:
                    atoms[a] = [ci, q.get("topic"), []]
    for c in chapters:                                              # where the items of each idea are (usually its own chapter)
        for it in per[c["id"]]:
            for a in it["a"]:
                if a in atoms and chapters.index(c) not in atoms[a][2]:
                    atoms[a][2].append(chapters.index(c))
    return {"course": cid, "chapters": chapters, "atoms": atoms}, per


def me(site: Path, cid: str):
    """The personal area of the in-person system (#/sys/me): what the personal-area page of the chapter pages knows
    (site/<course>/me, built by tools/build.py build_me) that the new screens do not: the ideas of each topic with their
    text, the pass mark of each topic quiz, the chapter exams and the part exams. Keyed by the ids of the new screens."""
    t = (site / cid / "me" / "index.html").read_text(encoding="utf-8")
    m = re.search(r"<script>window\.ME = (\{.*?\});</script>", t, re.S)
    if not m:
        raise SystemExit("maslul: the personal-area page has no window.ME")
    d = json.loads(m.group(1))
    slug = {c["slug"]: "ap" + c["id"][-2:] for c in d["chapters"]}
    chs = {}
    for c in d["chapters"]:
        if not c.get("built"):
            continue
        x = c.get("exam") or None
        chs["ap" + c["id"][-2:]] = {
            "x": {"n": x.get("count") or 20, "pass": x.get("pass", 0.7)} if x else None,
            "t": [{"q": (tp.get("quiz") or {}).get("pass") if tp.get("quiz") else None,
                   "a": [[a["id"], text(a.get("x"))] for a in tp.get("atoms", [])]} for tp in c.get("topics", [])],
        }
    src = json.loads((Path(__file__).resolve().parent.parent / "courses" / cid / "course.json").read_text(encoding="utf-8"))
    count = {(p.get("exam") or {}).get("id"): (p.get("exam") or {}).get("count") for p in src.get("parts", [])}   # questions in a part exam
    parts = []
    for p in d.get("parts", []):
        x = p.get("exam") or {}
        parts.append({"t": p["title"], "ids": [slug[s] for s in p["chapters"] if s in slug],
                      "x": {"id": x["id"], "t": x.get("title"), "n": count.get(x.get("id")) or 20, "pass": x.get("pass", 0.7)} if x.get("id") else None})
    return {"course": cid, "riki": bool(d.get("riki")), "parts": parts, "ch": chs}


def commanders(site: Path) -> str:
    """The commanders' system for the new screens: the same two scripts as its page, and that page's data (window.APP of
    <site>/apollo-system/staff, built by tools/build.py build_account_pages) without its site root (the new screens set their own)."""
    t = (site / "apollo-system" / "staff" / "index.html").read_text(encoding="utf-8")
    m = re.search(r"<script>window\.APP = (\{.*?\});</script>", t, re.S)
    if not m:
        raise SystemExit("maslul: the commanders' page has no window.APP")
    d = json.loads(m.group(1))
    d.pop("root", None)
    src = Path(__file__).resolve().parent.parent / "campus"
    head = ("/* GENERATED by tools/build_maslul.py, do not edit: the commanders' system (campus/app.js + campus/staff.js, the same code as\n"
            "   /apollo-system/staff/) for the new screens. maslul/app.js sets window.STAFF_CFG and loads this at #/sys/staff. */\n")
    data = "window.STAFF_CFG = window.STAFF_CFG || {};\nwindow.STAFF_CFG.data = " + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ";\n"
    return head + data + (src / "app.js").read_text(encoding="utf-8") + "\n" + (src / "staff.js").read_text(encoding="utf-8")


def dashboard() -> str:
    """The dashboard for the new screens: the three scripts of its page /admin/, as they are (admin.js mounts itself when
    window.ADMIN_CFG is set)."""
    src = Path(__file__).resolve().parent.parent / "admin"
    head = ("/* GENERATED by tools/build_maslul.py, do not edit: the dashboard (admin/config.js + demo.js + admin.js, the same code as\n"
            "   /admin/) for the new screens. maslul/app.js sets window.ADMIN_CFG and loads this at #/sys/admin. */\n")
    return head + "".join((src / f).read_text(encoding="utf-8") + "\n" for f in ("config.js", "demo.js", "admin.js"))


STATUS = ("live", "draft")          # built into the campus; "hidden" (or no status) is not


# the drawn picture of a course with no cover.svg of its own: a planet with a ring, its moon and a satellite, in colours
# and places taken from the course id, so every course gets a picture of its own (the user, 2026-12-21: "לכל אחד יהיה
# תמונה אחרת"). Same size and style as the covers drawn by hand (280 x 128, flat, no text).
COVER_LOOKS = [  # sky top, sky bottom, planet, its bands, ring
    ("#2A1257", "#5B2A9E", "#F2A65A", "#FFD08A", "#FFE6A3"),
    ("#062F3A", "#0D6B73", "#7BE6D9", "#3CC2B4", "#FFD978"),
    ("#3A0E2E", "#8A2353", "#FF8A6B", "#FFC2A8", "#FFD978"),
    ("#0B1A3F", "#24407F", "#B9A1FF", "#8E72F0", "#7BE6D9"),
    ("#12341E", "#2C6E45", "#FFD978", "#F2B66D", "#CFE0FF"),
    ("#1B1F3B", "#3B4A8F", "#FF6F91", "#FFB3C6", "#9DF0C8"),
]


def drawn_cover(cid: str, k: int) -> str:
    """k: the place of the course in courses.json, so the colours differ from course to course; the id moves the rest."""
    h = hashlib.sha1(cid.encode()).digest()
    sky, sky2, planet, band, ring = COVER_LOOKS[k % len(COVER_LOOKS)]
    px = 116 + h[1] % 48                       # the planet stays near the middle (the phone shows the middle only)
    py = 58 + h[2] % 20
    r = 26 + h[3] % 10
    tilt = -24 + h[4] % 48
    mx, my = (px + 70 + h[5] % 40) % 270 + 5, 16 + h[6] % 30
    sx, sy = 30 + h[7] % 50, 82 + h[8] % 30
    stars = "".join(f'<circle cx="{3 + h[9 + i] % 274}" cy="{3 + h[(14 + i) % 20] % 122}" r="{0.8 + (h[(5 + i) % 20] % 5) / 10:.1f}" opacity=".{5 + h[(8 + i) % 20] % 4}"/>' for i in range(10))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 128" preserveAspectRatio="xMidYMid slice">'
            f'<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky}"/><stop offset="1" stop-color="{sky2}"/></linearGradient>'
            f'<clipPath id="p"><circle cx="{px}" cy="{py}" r="{r}"/></clipPath></defs>'
            f'<rect width="280" height="128" fill="url(#s)"/><g fill="#FFFFFF">{stars}</g>'
            f'<g transform="rotate({tilt} {px} {py})">'
            f'<path d="M{px - r * 2.1} {py}a{r * 2.1} {r * 0.62} 0 0 1 {r * 4.2} 0" fill="none" stroke="{ring}" stroke-width="3" opacity=".9"/>'
            f'<circle cx="{px}" cy="{py}" r="{r}" fill="{planet}"/>'
            f'<g clip-path="url(#p)" fill="{band}" opacity=".75"><rect x="{px - r}" y="{py - r * 0.5}" width="{2 * r}" height="{r * 0.28:.1f}"/><rect x="{px - r}" y="{py + r * 0.15:.1f}" width="{2 * r}" height="{r * 0.4:.1f}"/></g>'
            f'<circle cx="{px}" cy="{py}" r="{r}" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="2"/>'
            f'<path d="M{px - r * 2.1} {py}a{r * 2.1} {r * 0.62} 0 0 0 {r * 4.2} 0" fill="none" stroke="{ring}" stroke-width="3"/></g>'
            f'<circle cx="{mx}" cy="{my}" r="7" fill="#E8ECF8"/><circle cx="{mx - 2}" cy="{my - 1}" r="1.8" fill="#C3CAE0"/><circle cx="{mx + 2.5}" cy="{my + 2.5}" r="1.2" fill="#C3CAE0"/>'
            f'<g transform="translate({sx} {sy}) rotate(-24)"><rect x="-20" y="-4.5" width="13" height="9" rx="1.5" fill="#8FB4FF" stroke="#FFFFFF" stroke-width="1.2"/>'
            f'<rect x="7" y="-4.5" width="13" height="9" rx="1.5" fill="#8FB4FF" stroke="#FFFFFF" stroke-width="1.2"/>'
            f'<rect x="-6" y="-7" width="12" height="14" rx="3" fill="#FFB81C" stroke="#FFFFFF" stroke-width="1.6"/></g></svg>\n')


def cover(courses_dir: Path, cid: str, k: int, out: Path) -> str:
    """Writes the picture of a course to <out>/covers/<id>.svg and returns its address from the app, with the hash of the
    picture, so a new picture is not hidden by the cache of the browser."""
    own = courses_dir / cid / "cover.svg"
    svg = own.read_text(encoding="utf-8") if own.is_file() else drawn_cover(cid, k)
    (out / "covers").mkdir(exist_ok=True)
    (out / "covers" / f"{cid}.svg").write_text(svg, encoding="utf-8")
    return f"data/covers/{cid}.svg?v={hashlib.sha1(svg.encode()).hexdigest()[:8]}"


def digital_courses(courses_dir: Path) -> list:
    """The digital courses to build, in the order of courses/courses.json, after checking what the campus relies on:
    a course.json, a unique id and a unique prefix of its chapter ids (ap01, ...), since one record and one daily practice
    hold the chapters of every course."""
    reg = json.loads((courses_dir / "courses.json").read_text(encoding="utf-8"))["courses"]
    out, seen = [], {}
    for c in reg:
        if c.get("kind") != "digital" or c.get("status") not in STATUS:
            continue
        cj = courses_dir / c["id"] / "course.json"
        if not re.fullmatch(r"[a-z][a-z0-9]*", c["id"]):
            raise SystemExit(f"courses.json: course id '{c['id']}' must be small English letters and digits")
        if not cj.is_file():
            raise SystemExit(f"courses.json: course '{c['id']}' is {c['status']} but courses/{c['id']}/course.json is missing")
        pre = (json.loads(cj.read_text(encoding="utf-8")).get("campus") or {}).get("prefix") or ""
        if not re.fullmatch(r"[a-z]{2,3}", pre):
            raise SystemExit(f"courses/{c['id']}/course.json: campus.prefix must be 2-3 small English letters")
        if pre in seen:
            raise SystemExit(f"courses: '{c['id']}' and '{seen[pre]}' share the chapter prefix '{pre}'")
        seen[pre] = c["id"]
        out.append(dict(c, prefix=pre))
    return out


def exam_bank(courses_dir: Path, cid: str) -> dict:
    """The questions of every chapter's exam pool as the server serves them (see the top of this file). [Apollo adaptation]
    The same selection and the same versions as tools/build_items.py, so every id and version the server picks is here."""
    import build                     # tools/build.py: option_order, the order of options in the server's key
    import build_hub_apollo as hub   # plain(): the same text as the questions of the campus packs
    base = courses_dir / cid
    course = json.loads((base / "course.json").read_text(encoding="utf-8"))
    out = {}
    for e in course["chapters"]:
        ch = base / "chapters" / e["slug"]
        if not (build.is_built(ch) and (ch / "chapter.json").exists()):
            continue
        data = json.loads(build.read(ch / "chapter.json"))
        unit, q, items = e["id"], data.get("questions", {}), {}
        for qid in (data.get("exam") or {}).get("pool", []):
            x = q.get(qid)
            if not x or x.get("type") not in ("mcq", "numeric") or not x.get("topic"):
                continue
            forms = []
            for v in [{}] + list(x.get("variants") or []):
                f = dict(x)
                f.update(v)
                if x["type"] == "mcq":
                    opts = f.get("options") or []
                    forms.append({"t": "mcq", "q": hub.plain(f.get("prompt")),
                                  "o": [hub.plain(opts[i].get("text")) for i in build.option_order(opts, bool(x.get("keepOrder")))]})
                else:
                    forms.append({"t": "num", "q": hub.plain(f.get("prompt")), "u": hub.plain(f.get("unit"))})
            items[unit + "/" + qid] = forms
        if items:
            out[unit] = {"unit": unit, "items": items}
    return out


def logo(page: Path):
    """The logo of the campus goes into the page itself: it is on the first thing a screen draws, and its colours follow day and night."""
    if not page.is_file():                                             # data alone was asked for, with no page beside it
        return
    s = page.read_text(encoding="utf-8")
    for name in ("word", "mark"):
        s = s.replace("{{LOGO_" + name.upper() + "}}", (Path(__file__).resolve().parent.parent / "engine" / f"logo-{name}.svg").read_text(encoding="utf-8").strip())
    page.write_text(s, encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--packs", default="dist/hub/packs")
    ap.add_argument("--site", default="dist")
    ap.add_argument("--out", default="dist/maslul")
    ap.add_argument("--courses", default=str(Path(__file__).resolve().parent.parent / "courses"), help="the folder of courses.json")
    ap.add_argument("--list-courses", action="store_true", help="print the ids of the digital courses to build, one per line")
    ap.add_argument("--only-campus", action="store_true", help="write the campus data only (no in-person system files)")
    a = ap.parse_args()
    regs = digital_courses(Path(a.courses))
    if a.list_courses:
        print("\n".join(c["id"] for c in regs))
        return
    logo(Path(a.out) / "index.html")
    out = Path(a.out) / "data"
    out.mkdir(parents=True, exist_ok=True)
    catalog = []
    for reg in regs:
        cid = reg["id"]
        if not (Path(a.packs) / cid / "domain.json").is_file():
            raise SystemExit(f"maslul: no packs for course '{cid}' in {a.packs} (tools/build_hub_apollo.py --course {cid})")
        c, cards, terms = course(Path(a.packs), cid, Path(a.courses))
        if not c["chapters"]:
            print(f"maslul: {cid} has no built chapter yet, left out of the campus until it has one")
            continue
        c["status"] = reg["status"]
        (out / f"{cid}.json").write_text(json.dumps(c, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        (out / f"{cid}-cards.json").write_text(json.dumps({"course": cid, "cards": cards}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        (out / f"{cid}-terms.json").write_text(json.dumps({"course": cid, "terms": terms}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        n = sum(len(ch["lessons"]) for ch in c["chapters"])
        catalog.append({"id": cid, "prefix": reg["prefix"], "status": reg["status"], "name": c.get("name") or reg.get("name"),
                        "add": c.get("add") or reg.get("add", ""), "n": c.get("n"), "what": reg.get("what", ""),
                        "chapters": len(c["chapters"]), "lessons": n, "cards": len(cards), "cover": cover(Path(a.courses), cid, regs.index(reg), out)})
        if reg.get("building"):          # open to learners while more chapters are on the way: the card and the map say so
            catalog[-1]["building"] = True
        if str(reg.get("spotify", "")).startswith("https://open.spotify.com/"):   # the course podcast is also on Spotify
            catalog[-1]["spotify"] = reg["spotify"]
        soon = sum(len(p.get("soon", [])) for p in c["parts"])
        if soon:                         # chapters still in preparation: grey stations on the course map
            catalog[-1]["soon"] = soon
        print(f"maslul: {cid} ({reg['status']}), {len(c['chapters'])} chapters, {n} lessons, {len(cards)} review questions -> {out}")
    looks = build_looks.write(Path(a.out))      # looks.css, beside the app's own styles; the settings list them by name
    (out / "catalog.json").write_text(json.dumps({"courses": catalog, "looks": looks}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    if a.only_campus or not any(c["id"] == "apollo" for c in regs):
        return
    # [Apollo adaptation] the in-person system of Apollo (#/sys)
    idx, per = review(Path(a.site), "apollo")
    (out / "apollo-review").mkdir(exist_ok=True)
    (out / "apollo-review.json").write_text(json.dumps(idx, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for cid, items in per.items():
        (out / "apollo-review" / f"{cid}.json").write_text(json.dumps({"chapter": cid, "items": items}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"maslul: apollo in-person practice, {len(idx['atoms'])} ideas, {sum(len(v) for v in per.values())} review items in {len(per)} chapters")
    md = me(Path(a.site), "apollo")
    (out / "apollo-me.json").write_text(json.dumps(md, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    bank = exam_bank(Path(a.courses), "apollo")
    (out / "apollo-exams").mkdir(exist_ok=True)
    for unit, b in bank.items():
        (out / "apollo-exams" / f"{unit}.json").write_text(json.dumps(b, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"maslul: apollo exams checked on the server, {sum(len(b['items']) for b in bank.values())} questions in {len(bank)} chapters")
    (Path(a.out) / "commanders.js").write_text(commanders(Path(a.site)), encoding="utf-8")
    (Path(a.out) / "dashboard.js").write_text(dashboard(), encoding="utf-8")
    print(f"maslul: apollo personal area, {sum(len(c['t']) for c in md['ch'].values())} topics, {sum(len(t['a']) for c in md['ch'].values() for t in c['t'])} ideas, {len(md['parts'])} parts")

if __name__ == "__main__":
    main()
