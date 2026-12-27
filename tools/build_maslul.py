#!/usr/bin/env python3
"""The data of "המסלול", the new experience of the campus (maslul/): small files per course, from the campus packs.

The home, the course path and the daily practice need the shape of a course and its review questions, not its full text.
The campus packs hold all of it (13 packs, about 7 MB), so this reads them once at build time and writes:

  <out>/data/catalog.json       the digital courses of the campus, in order (courses/courses.json: kind "digital";
                                status "live" for everybody, "draft" for admins only, "hidden" not built)
  <out>/data/<course>.json      parts -> chapters -> lessons {id, n, min, fast, lead, steps}   (the outline), for every course
  <out>/data/<course>-cards.json  the review questions of every chapter, for the daily practice of the campus (one
                                practice for all the digital courses): the first question of every idea, and how many it has (n)
  <out>/data/<course>-cards/<chapter>.json  its other questions, idea -> [question]: an idea that comes back is asked
                                in other words. The practice reads the file of a chapter when one of them is due
                                and the looks a learner can pick (colours, skies, worlds)
  <out>/data/<course>-big/<exam>.json  the big practice exams, one of every part and one of the whole course, for a course
                                that has them in courses/<course>/exams.json (tools/big_exams.py)
  <out>/looks.css               the colours of those looks (tools/build_looks.py, from engine/looks.json)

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

  <out>/data/apollo-exams/<chapter>.json   {unit, items: {<id>: [version 0, 1, ...]}, at: {<id>: the step where it was learnt}},
                                           a version: {t: mcq, q, o} or {t: num, q, u}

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
import big_exams  # noqa: E402
import build_looks  # noqa: E402
import photo_depth  # noqa: E402
from build_lessons import fast_minutes, topic_minutes  # noqa: E402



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


ASKED = ("q", "options", "ok", "why", "a", "explain")      # what the practice needs of a question


def course(packs: Path, cid: str, courses_dir: Path = None):
    dom = json.loads((packs / cid / "domain.json").read_text(encoding="utf-8"))
    topics = {t["id"]: t for b in dom.get("branches", []) for t in b.get("topics", [])}
    chapters, cards, later, terms, built = [], [], {}, [], {}
    for p in dom.get("parts", []):
        for pid in p["ids"]:
            f = packs / cid / f"{pid}.json"
            if not f.exists():
                continue
            pk = json.loads(f.read_text(encoding="utf-8"))
            built[pk.get("slug") or pid] = pid
            t = topics.get(pid, {})
            lessons, time, fast = [], topic_minutes(pk), fast_minutes(pk)
            for L in pk.get("lessons", []):
                blocks = (L.get("deep") or {}).get("blocks") or []
                lessons.append({
                    "id": L["id"], "n": L["n"], "min": time[L["id"]] or 20, "fast": max(1, round(fast[L["id"]])), "lead": lead_of(blocks),
                    "steps": len(L.get("sections") or []),
                })
            chapters.append({
                "id": pid, "num": pk.get("num"), "n": pk["n"], "short": short(pk["n"]), "why": pk.get("why") or t.get("what", ""),
                "hours": pk.get("hours"), "fast": max(1, round(sum(fast.values()))), "lessons": lessons,
                "test": sum(q.get("type") in ("mcq", "num") for q in pk.get("test") or []),      # the questions of its practice exam: a minute for each (howFar() in app.js)
            })
            # the words of the glossary of the chapter, short: the chapter screen marks them in the text of every chapter of
            # the course, and its small window says the word, what it is and where it is explained (lesson, sub-topic)
            for g in pk.get("terms", []):
                at = next(((L["id"], L["sections"].index(g["a"]) + 1) for L in pk.get("lessons", []) if g.get("a") in (L.get("sections") or [])), None)
                terms.append({"id": g["id"], "t": g["t"], "d": g.get("d", ""), "ch": pid} | ({"en": g["en"]} if g.get("en") else {}) | ({"p": 1} if g.get("p") else {})
                             | ({"L": at[0], "s": at[1]} if at else {}))
            later[pid] = {}
            for c in pk.get("cards", []):
                qs = [{k: q[k] for k in ASKED if k in q} for q in [c] + c.get("variants", []) if q.get("type") == "mcq" and q.get("options")]
                if not qs:
                    continue
                cards.append({"id": c["id"], "sec": c["sec"]} | qs[0] | {"ch": pid} | ({"n": len(qs)} if qs[1:] else {}))
                if qs[1:]:
                    later[pid][c["id"]] = qs[1:]
    parts = [{"n": p["n"], "short": p["n"].split("·")[-1].strip(), "w": p.get("w", ""), "ids": p["ids"]} for p in dom.get("parts", [])]
    if courses_dir:
        parts = soon_parts(courses_dir, cid, parts, built)
    outline = {"id": cid, "name": dom.get("name"), "add": dom.get("add"), "n": dom.get("n"), "parts": parts, "chapters": chapters}
    return outline, cards, later, terms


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
    """My progress in the in-person system (#/sys/me): what the personal-area page of the chapter pages knows
    (site/<course>/me, built by tools/build.py build_me) that the new screens do not: which ideas each topic has, the pass
    mark of each topic quiz, the chapter exams and the part exams. Keyed by the ids of the new screens. The words of an
    idea are not here: the screen names topics, and the ideas themselves come up in the practice."""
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
                   "a": [[a["id"]] for a in tp.get("atoms", [])]} for tp in c.get("topics", [])],
        }
    src = json.loads((Path(__file__).resolve().parent.parent / "courses" / cid / "course.json").read_text(encoding="utf-8"))
    count = {(p.get("exam") or {}).get("id"): (p.get("exam") or {}).get("count") for p in src.get("parts", [])}   # questions in a part exam
    parts = []
    for p in d.get("parts", []):
        x = p.get("exam") or {}
        parts.append({"t": p["title"], "ids": [slug[s] for s in p["chapters"] if s in slug],
                      "x": {"id": x["id"], "t": x.get("title", "").replace(" · ", ", "), "n": count.get(x.get("id")) or 20, "pass": x.get("pass", 0.7)} if x.get("id") else None})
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
LEVELS = ("base", "deep")           # the two kinds of courses ("level"; without it, base)


# The photograph on the card of a course: real pictures, never a drawing (the user, 2026-12-22: "אהבתי את התמונות הראליסטיות").
# One folder for all of them, campus/assets/covers (served at /assets/covers/, open to everyone, so the landing page shows the
# same ones); a course names its own in courses.json ("cover"), and one that names none gets a photograph nobody else has.
COVERS = Path(__file__).resolve().parent.parent / "campus" / "assets" / "covers"
SYSTEM_COVER = "dish"                       # the in-person system (ART.system in maslul/app.js, and the landing page)


def photo_url(folder: str, name: str) -> str:
    """The address of a photograph from the app, with the hash of the file, so a new picture is not hidden by the cache of the
    browser. Empty when there is no such file."""
    f = COVERS.parent / folder / f"{name}.webp"
    return photo_depth.marked(f"../assets/{folder}/{name}.webp?v={hashlib.sha1(f.read_bytes()).hexdigest()[:8]}", f) if f.is_file() else ""


def photo_lines(folder: Path) -> dict:
    """name -> [what is seen in the photograph, who took it]: credits.json beside the photographs. The lesson writes it under the
    photograph of the chapter, when that one stands beside the text (tale() in maslul/lesson.js)."""
    f = folder / "credits.json"
    return {k: [c["say"], c["by"]] for k, c in json.loads(f.read_text(encoding="utf-8")).items()} if f.is_file() else {}


def own_photos(folder: Path, cid: str, out: Path):
    """A secret course keeps its photographs with itself (courses/<id>/photos), and they are served from data/<id>-pics/, behind
    the door that lets in its people alone; /assets/ is open to everyone. Answers like photo_url."""
    names = {"covers": "cover", "covers/s": "cover-s", "walls": "wall"}

    def url(kind: str, name: str) -> str:
        n = names.get(kind) or (name + "-s" if kind.endswith("/s") else name)
        f = folder / f"{n}.webp"
        if not f.is_file():
            return ""
        to = out / f"{cid}-pics"
        to.mkdir(parents=True, exist_ok=True)
        for p in (f, photo_depth.map_of(f)):
            if p.is_file():
                (to / p.name).write_bytes(p.read_bytes())
        return photo_depth.marked(f"data/{cid}-pics/{n}.webp?v={hashlib.sha1(f.read_bytes()).hexdigest()[:8]}", f)
    return url


def covers(regs: list[dict]) -> dict:
    """course id -> the name of its photograph: covers/<name>.webp on its card, walls/<name>.webp behind a whole screen."""
    have = sorted(p.stem for p in COVERS.glob("*.webp"))
    named = {c["id"]: c["cover"] for c in regs if c.get("cover")}
    lost = [f"{k}: {v}" for k, v in named.items() if v not in have]
    if lost:
        raise SystemExit(f"maslul: no such photograph in campus/assets/covers ({', '.join(lost)}). There are: {', '.join(have)}")
    free = [p for p in have if p != SYSTEM_COVER and p not in named.values()]
    rest = [c["id"] for c in regs if c["id"] not in named]
    return named | {cid: free[k % len(free)] for k, cid in enumerate(rest)}


# The constellation of a course on the screen "ההתקדמות שלי": each of its chapters is a star (tools/sky_figures.py, maslul/sky.js).
SKY = Path(__file__).resolve().parent.parent / "maslul" / "media" / "sky"


def skies(regs: list[dict], stars: dict) -> dict:
    """course id -> its constellation, from media/sky/figures.json. stars: course id -> how many it needs, one for every chapter, also those
    in preparation. A course names its own in courses.json ("sky"). One that names none, or has outgrown it, gets one with exactly that many
    stars, else the next larger, first of all one that no other course has."""
    figs = json.loads((SKY / "figures.json").read_text(encoding="utf-8"))
    named = {c["id"]: c["sky"] for c in regs if c.get("sky") and c["id"] in stars}
    lost = [f"{k}: {v}" for k, v in named.items() if v not in figs]
    if lost:
        raise SystemExit(f"maslul: no such constellation in maslul/media/sky/figures.json ({', '.join(lost)}). There are: {', '.join(figs)}")
    named = {k: v for k, v in named.items() if len(figs[v]["p"]) >= stars[k]}
    for cid, n in stars.items():
        fit = sorted((k for k, f in figs.items() if len(f["p"]) >= n), key=lambda k: (k in named.values(), len(figs[k]["p"])))
        if cid not in named and not fit:
            raise SystemExit(f"maslul: '{cid}' has {n} chapters, and no constellation has as many stars. Add one to FIG in tools/sky_figures.py")
        named.setdefault(cid, fit[0] if fit else None)
    pic = lambda k: f"media/sky/c-{k}.webp?v={hashlib.sha1((SKY / f'c-{k}.webp').read_bytes()).hexdigest()[:8]}"
    return {cid: {"id": k, **figs[k], "u": pic(k)} for cid, k in named.items()}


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
        if c.get("level", "base") not in LEVELS:
            raise SystemExit(f"courses.json: the level of '{c['id']}' is one of {', '.join(LEVELS)}")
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
        unit, q, items, at = e["id"], data.get("questions", {}), {}, {}
        steps = {t["id"]: [s["anchor"] for s in t.get("children", [])] for t in data["map"]["children"]}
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
            own = steps.get(x["topic"]) or []           # as the questions of the campus packs (build_hub_apollo.py, as_item)
            at[unit + "/" + qid] = x["anchor"] if x.get("anchor") in sum(steps.values(), []) else own[0] if own else ""
        if items:
            out[unit] = {"unit": unit, "items": items, "at": at}
    return out


def logo(page: Path):
    """The logo of the campus goes into the page itself: it is on the first thing a screen draws, and its colours follow day and
    night."""
    if not page.is_file():                                             # data alone was asked for, with no page beside it
        return
    s = page.read_text(encoding="utf-8")
    for name in ("logo-word.svg", "logo-mark.svg", "emblems.html"):
        art = (Path(__file__).resolve().parent.parent / "engine" / name).read_text(encoding="utf-8").strip().replace("{{ROOT}}", "../")
        s = s.replace("{{" + name.split(".")[0].upper().replace("-", "_") + "}}", art)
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
    catalog, outlines, photos = [], {}, covers([r for r in regs if not r.get("secret")])
    for reg in regs:
        cid = reg["id"]
        if not (Path(a.packs) / cid / "domain.json").is_file():
            raise SystemExit(f"maslul: no packs for course '{cid}' in {a.packs} (tools/build_hub_apollo.py --course {cid})")
        c, cards, later, terms = course(Path(a.packs), cid, Path(a.courses))
        if not c["chapters"]:
            print(f"maslul: {cid} has no built chapter yet, left out of the campus until it has one")
            continue
        c["status"] = reg["status"]
        # The photographs that fill a whole screen: one of the course (campus/assets/walls/<cover>.webp, the same photograph as on
        # its card, 1920x1200) and one of each chapter, with its id for a name (campus/assets/chapters/<id>.webp). A chapter that
        # has none yet stands on the photograph of its course, and a course without one on that of its first chapter
        pic = own_photos(Path(a.courses) / cid / "photos", cid, out) if reg.get("secret") else photo_url
        cover = pic("covers", photos.get(cid, ""))
        if not cover:
            raise SystemExit(f"maslul: course '{cid}' has no photograph (courses/{cid}/photos/cover.webp)")
        wall = pic("walls", photos.get(cid, "")) or pic("chapters", c["chapters"][0]["id"]) or cover
        win = pic("covers/s", photos.get(cid, "")) or cover         # the middle of the same photograph, small: its round window, here and on every screen
        said = photo_lines(Path(a.courses) / cid / "photos" if reg.get("secret") else COVERS.parent / "chapters")
        for ch in c["chapters"]:
            ch["pic"] = pic("chapters", ch["id"]) or wall
            if ch["pic"] != wall and ch["id"] in said:
                ch["cap"] = said[ch["id"]]
            ch["win"] = pic("chapters/s", ch["id"]) or win          # the same photograph, small: its round window in the wheel of the chapters
        # a chapter in preparation shows its photograph too, under the id it will have when it is built
        for x in (x for p in c["parts"] for x in p.get("soon", [])):
            pid = f"{reg['prefix']}{x['num']:02d}"
            x |= {k: u for k, u in (("pic", pic("chapters", pid)), ("win", pic("chapters/s", pid))) if u}
        (out / f"{cid}-cards.json").write_text(json.dumps({"course": cid, "cards": cards}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        (out / f"{cid}-cards").mkdir(exist_ok=True)
        for pid, qs in later.items():
            (out / f"{cid}-cards" / f"{pid}.json").write_text(json.dumps(qs, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        (out / f"{cid}-terms.json").write_text(json.dumps({"course": cid, "terms": terms}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        big = big_exams.write(out, Path(a.courses) / cid, reg["prefix"], Path(a.packs) / cid, c)
        n = sum(len(ch["lessons"]) for ch in c["chapters"])
        row = {"id": cid, "prefix": reg["prefix"], "status": reg["status"], "name": c.get("name") or reg.get("name"),
                        "add": c.get("add") or reg.get("add", ""), "n": c.get("n"), "what": reg.get("what", ""),
                        "chapters": len(c["chapters"]), "lessons": n, "cards": len(cards), "cover": cover, "win": win, "wall": wall}
        if reg.get("line"):              # the course in one short sentence, where a whole screen speaks of it
            row["line"] = reg["line"]
        if reg.get("building"):          # open to learners while more chapters are on the way: the card and the map say so
            row["building"] = True
        if str(reg.get("spotify", "")).startswith("https://open.spotify.com/"):   # the course podcast is also on Spotify
            row["spotify"] = reg["spotify"]
        soon = sum(len(p.get("soon", [])) for p in c["parts"])
        if soon:                         # chapters still in preparation: grey stations on the course map
            row["soon"] = soon
        if reg.get("level") == "deep":   # everything about one subject; without it, a first acquaintance with a field
            row["level"] = "deep"
        # A course that only who has access may know of is in no list that everybody reads: its row goes with its own outline,
        # which the door gives to its people alone (server/gate.mjs)
        if reg.get("secret"):
            c["row"] = row
        else:
            catalog.append(row)
        outlines[cid] = (c, row)
        print(f"maslul: {cid} ({reg['status']}), {len(c['chapters'])} chapters, {n} lessons, {len(cards)} ideas in the daily practice, {len(cards) + sum(len(q) for x in later.values() for q in x.values())} questions, {big} big exams -> {out}")
    sky = skies(regs, {cid: row["chapters"] + row.get("soon", 0) for cid, (_, row) in outlines.items()})
    for cid, (c, row) in outlines.items():
        row["sky"] = sky[cid]
        (out / f"{cid}.json").write_text(json.dumps(c, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    looks = build_looks.write(Path(a.out))      # looks.css, beside the app's own styles; the settings list them by name
    (out / "catalog.json").write_text(json.dumps({"courses": catalog, **looks}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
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
