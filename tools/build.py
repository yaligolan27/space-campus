#!/usr/bin/env python3
"""Build the static Space Campus site into site/.

  python3 tools/build.py                       whole site: home page, every course page (the course map, daily practice, personal area), every built chapter
  python3 tools/build.py --chapter <slug>      one chapter only, e.g. --chapter 01-orbital-mechanics
                                               (this is what chapter authors run; it touches nothing outside that chapter's output)
  options: --course <id> (default: apollo)

Everything is plain files with relative links: the site opens from disk (file://), from any static host, and on a closed network.
"""
import argparse
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from assemble import assemble  # noqa: E402
from riki import build_riki  # noqa: E402

SITE = ROOT / "site"
ENGINE = ROOT / "engine"
CAMPUS = ROOT / "campus"
MEDIA = (".mp4", ".webm", ".vtt", ".jpg", ".jpeg", ".png", ".webp", ".mp3")


def read(p: Path) -> str:
    return p.read_text(encoding="utf-8")


def js_json(obj) -> str:
    """JSON that is safe inside an inline <script>."""
    return json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")


# Icons of the navigation. They show on phones, where the main navigation becomes a tab bar at the bottom of the screen
# (engine/mobile.css). Same drawing style as the campus hub's own tab bar (hub/index.html).
def _ic(body: str) -> str:
    return ('<svg class="tb-ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" '
            'stroke-linecap="round" stroke-linejoin="round">' + body + "</svg>")


ICONS = {
    "IC_PATH": _ic('<path d="M5 19c4 0 3-6 7-6s3-6 7-6"/><circle cx="5" cy="19" r="1.6" fill="currentColor"/><circle cx="19" cy="7" r="2.2"/>'),
    "IC_MAP": _ic('<path d="M9 4.5 3.5 6.5v13l5.5-2 6 2 5.5-2v-13l-5.5 2z"/><path d="M9 4.5v13M15 6.5v13"/>'),
    "IC_PRACTICE": _ic('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
    "IC_ME": _ic('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5"/>'),
    "IC_TOC": _ic('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/>'),
    "IC_BOOK": _ic('<path d="M4 5.5h6.5a2 2 0 0 1 2 2V20a2.5 2.5 0 0 0-2.5-2.5H4zM20 5.5h-6.5a2 2 0 0 0-2 2V20a2.5 2.5 0 0 1 2.5-2.5H20z"/>'),
    "IC_CAL": _ic('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
}

VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">'
# Phones: draw under the notch and the home bar (the page pads itself with env(safe-area-inset-*)), colour the browser's own bars
# like the page, and give "add to home screen" a proper icon and name. No web-app manifest on purpose: a home-screen shortcut
# opens in the ordinary browser, so sign-in with Google behaves exactly as it does on a computer.
PHONE_HEAD = (
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    '<meta name="theme-color" content="#060a19">\n'
    '<meta name="format-detection" content="telephone=no">\n'
    '<meta name="apple-mobile-web-app-title" content="{{APP_NAME}}">\n'
    '<link rel="icon" type="image/png" sizes="192x192" href="{{ROOT}}assets/img/app-icon-192.png">\n'
    '<link rel="apple-touch-icon" href="{{ROOT}}assets/img/app-icon-180.png">'
)


def course_tabs(active: str, base: str = "") -> str:
    """The course's main navigation, the same on the course map (the course's own page), the daily practice and the personal area.
    Wide screens: pills in the top bar. Phones: a tab bar at the bottom of the screen, with icons (engine/mobile.css)."""
    def tab(key, href, icon, label, extra=""):
        cur = ' aria-current="page"' if key == active else ""
        pill = '<i class="tb-pill"></i>' if key == active else ""    # the highlight of the current tab: on phones it slides from tab to tab
        return f'    <a class="tb-btn{extra}" href="{"#" if key == active else base + href}"{cur}>{pill}{ICONS[icon]}<span class="tb-lbl">{label}</span></a>'
    rows = [
        tab("map", "index.html", "IC_MAP", '<span class="tb-x">מפת ה</span>קורס', " tb-cmap"),
        tab("practice", "practice/index.html", "IC_PRACTICE", 'תרגול<span class="tb-x"> יומי</span>'),
        tab("me", "me/index.html", "IC_ME", '<span class="tb-x">האזור ה</span>אישי', " tb-cmap"),
    ]
    return '<nav class="tb-group tb-tabs" aria-label="ניווט ראשי">\n' + "\n".join(rows) + "\n  </nav>"


def fill(page: str, parts: dict) -> str:
    parts = dict(ICONS, APP_NAME="אפולו", **parts)
    if "CSS" in parts:                                             # every page: light-mode overrides, then the phone layer; theme switch before first paint
        parts["CSS"] = parts["CSS"] + "\n" + read(ENGINE / "light.css") + "\n" + read(ENGINE / "mobile.css")
        # in <head>, before the page paints: the theme, then the feel of an app on a phone (springs, sheets, page changes)
        page = page.replace("<style>", "<script>\n" + read(ENGINE / "theme.js") + "</script>\n<script>\n" + read(ENGINE / "feel.js") + "</script>\n<style>", 1)
        page = page.replace(VIEWPORT, PHONE_HEAD, 1)
        # how deep the page is in the course (1: the course and its tabs, 2: a chapter, an exam, Riki, the schedule):
        # a change of page on a phone slides in the direction of the change (engine/feel.js, engine/mobile.css)
        depth = str(parts.get("DEPTH") or ("1" if "TABS" in parts else "2"))
        page = page.replace('<html lang="he" dir="rtl">', f'<html lang="he" dir="rtl" data-depth="{depth}">', 1)
    if "ROOT" in parts and "campus-auth.js" not in page:           # every learner page: the campus account (sign-in state + progress sync).
        tags = ('<script src="{{ROOT}}assets/campus-auth.js" defer></script>\n'   # Both do nothing for a visitor who never signed in.
                '<script src="{{ROOT}}assets/campus-sync.js" defer></script>\n')
        page = page.replace("</body>", tags + "</body>", 1)
    return re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: parts.get(m.group(1), m.group(0)), page)


SYNC = {}   # per course: what assets/campus-sync.js needs to write the short progress summary the commanders' list shows


def ordered_content(content_dir: Path):
    files = sorted(content_dir.glob("*.html"))
    first = [f for f in files if f.name == "opening.html"]
    last = [f for f in files if f.name == "summary.html"]
    return first + [f for f in files if f not in first + last] + last


def is_built(ch: Path) -> bool:
    return (ch / "content" / "opening.html").exists() and ((ch / "data").is_dir() or (ch / "chapter.json").exists())


def copy_assets():
    dst = SITE / "assets"
    if dst.exists():
        shutil.rmtree(dst)
    shutil.copytree(CAMPUS / "assets", dst)


def words_of(html: str) -> int:
    text = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", html, flags=re.S)
    return len(re.findall(r"\S+", re.sub(r"<[^>]+>", " ", text)))


def build_chapter(course: dict, entry: dict, built_slugs: list) -> dict:
    cid, slug = course["id"], entry["slug"]
    ch = ROOT / "courses" / cid / "chapters" / slug
    if (ch / "data").is_dir():
        assemble(ch)
    data = json.loads(read(ch / "chapter.json"))
    meta = data.setdefault("meta", {})
    meta.setdefault("id", entry["id"])
    meta.setdefault("title", entry["title"])
    meta.setdefault("guiding_question", entry.get("guiding_question", ""))
    meta.update({"course": course["name"], "course_id": cid, "n": entry["n"]})
    by_slug = {e["slug"]: e for e in course["chapters"]}
    i = built_slugs.index(slug) if slug in built_slugs else -1
    nav = {"course": {"href": f"../index.html#ch-{entry['n']}", "title": course["name"] + " · כל הפרקים"}}
    if i > 0:
        p = by_slug[built_slugs[i - 1]]
        nav["prev"] = {"href": f"../{p['slug']}/index.html", "title": f"פרק {p['n']} · {p['title']}"}
    if 0 <= i < len(built_slugs) - 1:
        n = by_slug[built_slugs[i + 1]]
        nav["next"] = {"href": f"../{n['slug']}/index.html", "title": f"פרק {n['n']} · {n['title']}"}
    if (ROOT / "courses" / cid / "riki.json").exists():
        nav["riki"] = {"href": "../riki/index.html"}   # "teach Riki" card after each topic quiz (engine wireRiki)
    meta["nav"] = nav

    content_files = ordered_content(ch / "content")
    content = "\n".join(read(f) for f in content_files)
    sim_files = sorted((ch / "sims").glob("*.js")) if (ch / "sims").is_dir() else []
    sims = "\n".join(f"/* {f.name} */\n" + read(f) for f in sim_files)
    shared = ROOT / "courses" / cid / "shared"
    if shared.is_dir() and ("ApolloKit" in sims or "ApolloView" in sims):   # the course kit (and the 2D/3D map switch), only for chapters that use it
        sims = "\n".join(f"/* shared/{f.name} */\n" + read(f) for f in sorted(shared.glob("*.js"))) + "\n" + sims
    search = meta.get("search") or (
        "פרק לימוד אינטראקטיבי בקורס " + course["name"] + ": " + meta["title"] + ". בלוג עם סימולציות, מפת פרק, מילון מונחים ונוסחאות, "
        "שאלות הבנה, מבחני נושא, מבחן מסכם וחזרות מרווחות. דף בעברית, מימין לשמאל.")
    page = fill(read(ENGINE / "shell.html"), {
        "SEARCH": search.replace('"', "&quot;"),
        "TITLE": meta["title"],
        "COURSE": course["name"],
        "COURSE_HREF": "../index.html",
        "MAP_HREF": f"../index.html#ch-{entry['n']}",        # the course map, open on this chapter
        "KICKER": f"פרק {entry['n']} · ",
        "ROOT": "../../",
        "CSS": read(ENGINE / "tokens.css") + "\n" + read(ENGINE / "campus.css"),
        "CONTENT": content,
        "DATA": js_json(data),
        "ENGINE": read(ENGINE / "campus.js"),
        "SIMS": sims.replace("</script", "<\\/script"),
    })
    out = SITE / cid / slug
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")
    if (ch / "videos").is_dir():
        (out / "videos").mkdir(exist_ok=True)
        for f in (ch / "videos").iterdir():
            if f.suffix.lower() in MEDIA:
                shutil.copy2(f, out / "videos" / f.name)

    q = data.get("questions", {})
    rv = data.get("review", {})
    topics = [{"id": n.get("id"), "title": n.get("title")} for n in data.get("map", {}).get("children", [])]
    keep = ("type", "prompt", "options", "explanation", "answer", "tolerance", "unit", "model", "selfCheck", "anchor", "atoms", "review", "topic", "variants", "keepOrder", "level")
    href = f"{slug}/index.html"
    review_q = {qid: dict({k: q[qid][k] for k in keep if k in q[qid]}, _href=href) for qid in rv.get("items", []) if qid in q}
    words = sum(words_of(read(f)) for f in content_files)
    pool = [qid for qid in data.get("exam", {}).get("pool", []) if qid in q and q[qid].get("type") in ("mcq", "numeric")]
    exam_q = {qid: {k: q[qid][k] for k in keep if k in q[qid] and k != "review"} for qid in pool}
    print(f"  chapter {entry['n']:>2} {slug}: {len(page) // 1024} KB, {words} words, {len(re.findall(r'Campus[.]sim[(]', sims))} sims, {len(q)} questions")
    return {
        "built": True, "href": href, "topics": topics, "words": words,
        "sims": len(re.findall(r"Campus[.]sim[(]", sims)), "nq": len(q),
        "review": {"schedule": rv.get("schedule", [3, 7, 14, 30]), "sessionSize": rv.get("sessionSize", 8), "items": rv.get("items", [])},
        "questions": review_q,
        "exam": {k: data.get("exam", {}).get(k) for k in ("count", "minutes", "pass")},
        "hasVideo": {k: bool(v.get("src")) for k, v in data.get("videos", {}).items()},
        "_exam": exam_q,
        "_me": me_chapter(data, content, rv, q),                    # for the progress page only (not in course-data.js)
        "_map": {                                                  # for the course map page only (not in course-data.js)
            "short": data.get("map", {}).get("title"),
            "topics": [{"id": t.get("id"), "title": t.get("title"), "anchor": t.get("anchor"), "summary": t.get("summary", ""),
                        "subs": [{"id": s.get("id"), "title": s.get("title"), "anchor": s.get("anchor"), "summary": s.get("summary", "")}
                                 for s in t.get("children", [])]}
                       for t in data.get("map", {}).get("children", [])],
            "gloss": [{"he": g.get("he"), "en": g.get("en"), "short": g.get("short", ""), "anchor": g.get("anchor")}
                      for g in data.get("glossary", []) if g.get("he") and g.get("anchor")],
        },
    }


def plain(html: str, n: int = 170) -> str:
    t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html or "")).strip()
    return t if len(t) <= n else t[: n - 1].rsplit(" ", 1)[0] + "…"


def me_chapter(data: dict, content: str, rv: dict, q: dict) -> dict:
    """What the progress page needs to know about one chapter: topics with their sub-topics (units of reading),
    inline checks, topic quiz and review atoms, plus the chapter's videos and exam."""
    checks = [i for i in re.findall(r'class="check"[^>]*data-q="([^"]+)"', content) if i in q and q[i].get("type") != "predict"]
    rv_atoms = []
    for qid in rv.get("items", []):
        for a in q.get(qid, {}).get("atoms", []):
            if a not in rv_atoms:
                rv_atoms.append(a)
    atom_text = {a.get("id"): a for a in data.get("atoms", [])}
    quiz_by_topic = {z.get("topic"): (zid, z) for zid, z in data.get("quizzes", {}).items()}
    videos = {k: v for k, v in data.get("videos", {}).items() if v.get("src") or v.get("versions")}
    topics = []
    for t in data.get("map", {}).get("children", []):
        tid = t.get("id")
        zid, z = quiz_by_topic.get(tid, (None, None))
        subs = t.get("children") or [t]
        topics.append({
            "id": tid, "title": t.get("title"), "anchor": t.get("anchor") or tid,
            "subs": [{"a": x.get("anchor") or x.get("id"), "t": x.get("title")} for x in subs],
            "checks": [{"id": i, "a": q[i].get("anchor"), "p": plain(q[i].get("prompt"))} for i in checks if q[i].get("topic") == tid],
            "quiz": {"id": zid, "title": z.get("title"), "pass": z.get("pass", 0.8), "n": len(z.get("questions", []))} if z else None,
            "atoms": [{"id": a, "x": atom_text.get(a, {}).get("text", ""), "core": bool(atom_text.get(a, {}).get("core"))}
                      for a in rv_atoms if atom_text.get(a, {}).get("topic") == tid],
            "video": tid in videos,
        })
    x = data.get("exam", {})
    return {"topics": topics, "videos": [{"id": k, "title": v.get("title", "")} for k, v in videos.items()],
            "exam": {"title": x.get("title", "מבחן מסכם"), "count": x.get("count"), "pass": x.get("pass", 0.7)} if x else None}


def build_part_exam(course: dict, part: dict, chapters: list, pools: dict) -> dict:
    """One page per part: site/<course>/exam-<part id>/index.html. Samples from the exam pools of the part's chapters."""
    cid, x = course["id"], part["exam"]
    rows, questions = [], {}
    for c in chapters:
        if c["slug"] not in part["chapters"]:
            continue
        keys = []
        for qid, q in pools.get(c["slug"], {}).items():
            key = f"{c['id']}:{qid}"
            questions[key] = q
            keys.append(key)
        rows.append({"id": c["id"], "n": c["n"], "title": c["title"], "built": bool(c.get("built")), "href": f"../{c['slug']}/index.html", "pool": keys})
    data = {
        "course": {"id": cid, "name": course["name"]},
        "part": {"id": part["id"], "title": part["title"], "sub": part.get("sub", "")},
        "exam": {"id": x["id"], "title": x["title"], "count": x.get("count", 30), "minutes": x.get("minutes", 45), "pass": x.get("pass", 0.7)},
        "chapters": rows, "questions": questions,
    }
    css = read(ENGINE / "tokens.css") + "\n" + read(ENGINE / "campus.css") + "\n" + read(CAMPUS / "site.css")
    page = fill(read(CAMPUS / "exam.html"), {
        "TITLE": x["title"], "COURSE": course["name"], "COURSE_HREF": "../index.html", "MAP_HREF": f"../index.html#exam-{part['id']}", "ROOT": "../../", "CSS": css,
        "DATA": js_json(data), "ENGINE": read(ENGINE / "campus.js"), "JS": read(CAMPUS / "exam.js"),
    })
    out = SITE / cid / f"exam-{part['id']}"
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")
    ready = sum(1 for r in rows if r["built"] and r["pool"])
    print(f"  part exam {x['id']}: {len(questions)} questions in the pool, {ready} of {len(rows)} chapters ready")
    return {"href": f"exam-{part['id']}/index.html", "ready": ready, "of": len(rows), "pool": len(questions)}


def build_course(course: dict, only: str = None):
    cid = course["id"]
    base = ROOT / "courses" / cid / "chapters"
    built = [e["slug"] for e in course["chapters"] if is_built(base / e["slug"])]
    if only:
        entry = next((e for e in course["chapters"] if e["slug"] == only), None)
        if not entry:
            sys.exit(f"course.json of '{cid}' has no chapter with slug '{only}'")
        if only not in built:
            sys.exit(f"chapter '{only}' is not ready to build: it needs content/opening.html and data/*.json")
        build_chapter(course, entry, built)                       # part exam pages are rebuilt by the whole-site build
        return
    out = SITE / cid
    out.mkdir(parents=True, exist_ok=True)
    chapters, pools, maps, mes = [], {}, {}, {}
    for e in course["chapters"]:
        info = dict(e)
        if e["slug"] in built:
            r = build_chapter(course, e, built)
            pools[e["slug"]] = r.pop("_exam")
            maps[e["slug"]] = r.pop("_map")
            mes[e["slug"]] = r.pop("_me")
            info.update(r)
        else:
            info.update({"built": False})
        chapters.append(info)
    SYNC[cid] = {"chapters": [
        {"id": c["id"], "s": [u["a"] for t in mes[c["slug"]]["topics"] for u in t["subs"]],
         "t": [t["id"] for t in mes[c["slug"]]["topics"]],
         "q": [t["quiz"]["id"] for t in mes[c["slug"]]["topics"] if t.get("quiz")]}
        for c in chapters if c["slug"] in mes]}
    # The wording of the in-chapter check questions, for the dashboard's "questions worth a look" table
    # (admin/admin.js reads it; the database only knows a question by its id). Public text, same as in the chapters.
    checks = {c["id"]: {k["id"]: {"p": k["p"], "a": k["a"], "t": t["title"]} for t in mes[c["slug"]]["topics"] for k in t["checks"]}
              for c in chapters if c["slug"] in mes}
    (out / "checks.json").write_text(json.dumps(checks, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    cdata = {k: v for k, v in course.items() if k not in ("chapters", "parts")}
    cdata["parts"] = []
    for part in course.get("parts", []):
        part = dict(part)
        if part.get("exam"):
            part["exam"] = dict(part["exam"], **build_part_exam(course, part, chapters, pools))
        cdata["parts"].append(part)
    cdata["chapters"] = chapters
    if (ROOT / "courses" / cid / "riki.json").exists():
        cdata["riki"] = "riki/index.html"   # course page shows the "teach Riki" entry card
    if (ROOT / "courses" / cid / "videos").is_dir():
        (out / "videos").mkdir(exist_ok=True)
        for f in (ROOT / "courses" / cid / "videos").iterdir():
            if f.suffix.lower() in MEDIA:
                shutil.copy2(f, out / "videos" / f.name)
    (out / "course-data.js").write_text("window.COURSE = " + js_json(cdata) + ";\n", encoding="utf-8")
    # The course's own page is its map: the next step, today's mission, and every chapter, topic and part exam on one line.
    css = read(ENGINE / "tokens.css") + "\n" + read(ENGINE / "campus.css") + "\n" + read(CAMPUS / "site.css") + "\n" + read(CAMPUS / "course.css")
    page = fill(read(CAMPUS / "course.html"), {
        "TITLE": course["name"], "ROOT": "../", "CSS": css, "TABS": course_tabs("map"), "DATA": js_json(map_data(course, chapters, maps)),
        "ENGINE": read(ENGINE / "campus.js"), "JS": read(CAMPUS / "review.js") + "\n" + read(CAMPUS / "course.js"),
    })
    (out / "index.html").write_text(page, encoding="utf-8")
    old_map_address(course)
    build_practice(course)
    build_me(course, cdata, mes)
    build_riki(course, chapters, ROOT, SITE, fill, read, js_json, ENGINE, CAMPUS)   # site/<course>/riki/ (tools/riki.py)
    return cdata


def build_practice(course: dict):
    """The daily practice page: site/<course>/practice/index.html. Reads ../course-data.js and runs campus/review.js (the spaced review)."""
    css = read(ENGINE / "tokens.css") + "\n" + read(ENGINE / "campus.css") + "\n" + read(CAMPUS / "site.css") + "\n" + read(CAMPUS / "practice.css")
    page = fill(read(CAMPUS / "practice.html"), {
        "TITLE": course["name"], "ROOT": "../../", "CSS": css, "TABS": course_tabs("practice", "../"),
        "ENGINE": read(ENGINE / "campus.js"), "JS": read(CAMPUS / "review.js") + "\n" + read(CAMPUS / "practice.js"),
    })
    out = SITE / course["id"] / "practice"
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")


def map_data(course: dict, chapters: list, maps: dict) -> dict:
    """What the course map adds to course-data.js: every topic and sub-topic of every chapter (anchor + one-line summary) and
    the glossary terms, for the open station and for the search."""
    rows = []
    for c in chapters:
        m = maps.get(c["slug"], {})
        rows.append({"id": c["id"], "n": c["n"], "short": m.get("short"), "topics": m.get("topics", []), "gloss": m.get("gloss", [])})
    print(f"  course map: {sum(len(r['topics']) for r in rows)} topics, {sum(len(r['gloss']) for r in rows)} glossary terms")
    return {"chapters": rows}


def old_map_address(course: dict):
    """Until 2026-12-13 the map was a page of its own at site/<course>/map/. Links to it are out there (bookmarks, messages),
    so the address stays and forwards to the course page, keeping the part after # (#ch-4 still opens chapter 4)."""
    page = ('<!DOCTYPE html>\n<html lang="he" dir="rtl">\n<head>\n<meta charset="utf-8">\n<title>מפת הקורס · ' + course["name"] + '</title>\n'
            '<meta name="robots" content="noindex">\n<link rel="canonical" href="../index.html">\n'
            '<script>location.replace("../index.html" + location.search + location.hash);</script>\n'
            '<noscript><meta http-equiv="refresh" content="0; url=../index.html"></noscript>\n</head>\n'
            '<body style="background:#040714;color:#f3f0e7;font-family:sans-serif;padding:24px">\n'
            '<p>מפת הקורס עברה אל <a href="../index.html" style="color:#f4c767">דף הקורס</a>.</p>\n</body>\n</html>\n')
    out = SITE / course["id"] / "map"
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")


def build_me(course: dict, cdata: dict, mes: dict):
    """The learner's personal area ("האזור האישי": progress and account details): site/<course>/me/index.html. It reads the course data (../course-data.js, for the
    daily review engine) plus this page's own data: the units the chapter engine tracks (sub-topics, checks, quizzes, atoms, videos)."""
    rows = []
    for c in cdata["chapters"]:
        m = mes.get(c["slug"], {})
        rows.append({"id": c["id"], "n": c["n"], "slug": c["slug"], "title": c["title"], "built": bool(c.get("built")),
                     "minutes": c.get("minutes"), **m})
    parts = []
    for p in cdata.get("parts", []):
        x = p.get("exam") or {}
        parts.append({"id": p["id"], "title": p["title"], "chapters": p["chapters"],
                      "exam": {"id": x.get("id"), "title": x.get("title"), "pass": x.get("pass", 0.7), "href": x.get("href"), "ready": x.get("ready", 0)} if x else None})
    data = {"id": course["id"], "name": course["name"], "parts": parts, "chapters": rows}
    if (ROOT / "courses" / course["id"] / "riki.json").exists():
        data["riki"] = "../riki/index.html"   # results of teaching Riki count in the understanding score (campus/me.js)
    css = read(ENGINE / "tokens.css") + "\n" + read(ENGINE / "campus.css") + "\n" + read(CAMPUS / "site.css") + "\n" + read(CAMPUS / "me.css")
    page = fill(read(CAMPUS / "me.html"), {
        "TITLE": course["name"], "ROOT": "../../", "CSS": css, "DATA": js_json(data), "TABS": course_tabs("me", "../"),
        "ENGINE": read(ENGINE / "campus.js"), "JS": read(CAMPUS / "review.js") + "\n" + read(CAMPUS / "me.js"),
    })
    out = SITE / course["id"] / "me"
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")
    print(f"  progress page: {sum(len(r.get('topics', [])) for r in rows)} topics, {sum(len(t['checks']) for r in rows for t in r.get('topics', []))} checks tracked")


def build_home(courses: list, cdatas: dict):
    cards = []
    for c in courses:
        card = dict(c)
        cd = cdatas.get(c["id"])
        if cd:
            card["href"] = f"{c['id']}/index.html"
            card["chapters"] = [{"id": ch["id"], "n": ch["n"], "title": ch["title"], "built": ch["built"], "href": f"{c['id']}/" + ch.get("href", "")} for ch in cd["chapters"]]
        cards.append(card)
    css = read(ENGINE / "tokens.css") + "\n" + read(ENGINE / "campus.css") + "\n" + read(CAMPUS / "site.css")
    # Apollo in-person course system home. The site root (/) is Space Campus (hub/), added by build_web.sh.
    for c in cards:
        c["href"] = "../" + c["href"] if c.get("href") else c.get("href")
        for ch in c.get("chapters", []):
            ch["href"] = "../" + ch["href"]
    page = fill(read(CAMPUS / "home.html"), {"ROOT": "../", "DEPTH": "1", "CSS": css, "DATA": js_json({"courses": cards}), "JS": read(CAMPUS / "home.js")})
    out = SITE / "apollo-system"
    out.mkdir(exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")


def backend_config() -> dict:
    """The campus Supabase project for Google sign-in: address + publishable key (both public by design), read from
    admin/config.js so there is one place to change them. `lib` = the vendored supabase-js, served from /admin/vendor/."""
    cfg = read(ROOT / "admin" / "config.js")
    url = re.search(r"url:\s*'([^']+)'", cfg)
    key = re.search(r"key:\s*'([^']+)'", cfg)
    if not (url and key):
        raise SystemExit("admin/config.js: Supabase url/key not found")
    return {"url": url.group(1), "key": key.group(1), "lib": "../../admin/vendor/supabase.js"}


def build_schedule(cdatas: dict):
    """Course schedule page of the in-person system: site/apollo-system/schedule/index.html.
    The schedule itself comes live from /api/apollo-schedule (api/apollo-schedule.mjs, which reads the course's Google Calendar)."""
    cd = cdatas.get("apollo") or {}
    chapters = [{"n": ch["n"], "title": ch["title"], "built": bool(ch.get("built")),
                 "href": "../../apollo/" + ch.get("href", "index.html") if ch.get("built") else "../../apollo/index.html"}
                for ch in cd.get("chapters", [])]
    data = {"api": "../../api/apollo-schedule", "remoteApi": "https://apollo-course-il.vercel.app/api/apollo-schedule",
            "reviewHref": "../../apollo/practice/index.html", "chapters": chapters, "backend": backend_config()}
    css = read(ENGINE / "tokens.css") + "\n" + read(ENGINE / "campus.css") + "\n" + read(CAMPUS / "site.css") + "\n" + read(CAMPUS / "schedule.css")
    page = fill(read(CAMPUS / "schedule.html"), {"ROOT": "../../", "CSS": css, "DATA": js_json(data), "JS": read(CAMPUS / "schedule.js")})
    out = SITE / "apollo-system" / "schedule"
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")


def publish_account_scripts():
    """assets/campus-auth.js (sign-in + calls to the campus database functions) and assets/campus-sync.js (progress sync).
    One cached copy each for the whole site. The project address and publishable key come from admin/config.js."""
    cfg = backend_config()
    auth = read(CAMPUS / "auth.js").replace("__CAMPUS_SB_URL__", cfg["url"]).replace("__CAMPUS_SB_KEY__", cfg["key"])
    (SITE / "assets" / "campus-auth.js").write_text(auth, encoding="utf-8")
    sync = read(CAMPUS / "sync.js").replace("__CAMPUS_SYNC_COURSES__", js_json(SYNC))
    (SITE / "assets" / "campus-sync.js").write_text(sync, encoding="utf-8")


def app_page(template: str, out: Path, root: str, scripts: list, data: dict, extra_css: list = ()):
    """Account, attendance and the commanders' system: one template + campus/app.css + campus/app.js + the page's own script."""
    css = "\n".join(read(p) for p in [ENGINE / "tokens.css", ENGINE / "campus.css", CAMPUS / "site.css", CAMPUS / "app.css", *extra_css])
    js = "\n".join(read(CAMPUS / f) for f in ["app.js", *scripts])
    page = fill(read(CAMPUS / template), {"ROOT": root, "CSS": css, "DATA": js_json(dict(data, root=root)), "JS": js})
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")


def build_account_pages(cdatas: dict):
    """The campus account (/account/), the trainee's attendance page (/apollo-system/checkin/) and the commanders'
    system (/apollo-system/staff/). They talk to the database functions in supabase/migrations (campus.me, register, staff_* ...)."""
    app_page("account.html", SITE / "account", "../", ["account.js"], {})
    app_page("checkin.html", SITE / "apollo-system" / "checkin", "../../", ["checkin.js"], {})
    cd = cdatas.get("apollo") or {}
    exams = {c["id"]: f"פרק {c['n']} · {c['title']}" for c in cd.get("chapters", [])}
    for part in cd.get("parts", []):
        if part.get("exam") and part["exam"].get("id"):
            exams[part["exam"]["id"]] = part["exam"].get("title") or part.get("title")
    chapters = [{"id": c["id"], "n": c["n"], "title": c["title"], "built": bool(c.get("built"))} for c in cd.get("chapters", [])]
    app_page("staff.html", SITE / "apollo-system" / "staff", "../../", ["staff.js"], {"exams": exams, "chapters": chapters},
             extra_css=[CAMPUS / "staff.css"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chapter")
    ap.add_argument("--course", default="apollo")
    a = ap.parse_args()
    courses = json.loads(read(ROOT / "courses" / "courses.json"))["courses"]
    if a.chapter:
        if not (SITE / "assets").exists():
            copy_assets()
        build_course(json.loads(read(ROOT / "courses" / a.course / "course.json")), a.chapter)
        print(f"built site/{a.course}/{a.chapter}/index.html")
        return
    SITE.mkdir(exist_ok=True)
    copy_assets()
    cdatas = {}
    for c in courses:
        cj = ROOT / "courses" / c["id"] / "course.json"
        if cj.exists():
            print(f"course {c['id']}")
            cdatas[c["id"]] = build_course(json.loads(read(cj)))
    build_home(courses, cdatas)
    print("built site/apollo-system/index.html")
    build_schedule(cdatas)
    print("built site/apollo-system/schedule/index.html")
    publish_account_scripts()
    build_account_pages(cdatas)
    print("built site/account/, site/apollo-system/checkin/, site/apollo-system/staff/")


if __name__ == "__main__":
    main()
