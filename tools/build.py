#!/usr/bin/env python3
"""Build the static Space Campus site into site/.

  python3 tools/build.py                       whole site: the landing page (welcome/), home page, every course page (the course map, daily practice, personal area), every built chapter.
                                               The pages of the system share one navigation (NAV, side_nav below).
  python3 tools/build.py --chapter <slug>      one chapter only, e.g. --chapter 01-orbital-mechanics
                                               (this is what chapter authors run; it touches nothing outside that chapter's output)
  options: --course <id> (default: apollo)

Everything is plain files with relative links: the site opens from disk (file://), from any static host, and on a closed network.
"""
import argparse
import hashlib
import html
import json
import os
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
    "IC_RIKI": _ic('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'),
    "IC_PIN": _ic('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><path d="m9 10 2 2 4-4"/>'),
    "IC_CMD": _ic('<path d="M12 3.5l7 3v5c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9v-5z"/><path d="M9 12l2 2 4-4"/>'),
    "IC_REQ": _ic('<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6M16 11h6"/>'),
    "IC_KEY": _ic('<circle cx="8" cy="15.5" r="4"/><path d="M11 12.5 20 3.5M16.5 7l3 3M14 9.5l2 2"/>'),
    "IC_USERS": _ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>'),
    "IC_CHART": _ic('<path d="M3 20.5h18"/><path d="M6.5 17v-6M12 17V5M17.5 17v-9"/>'),
    "IC_MORE": _ic('<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>'),
    "IC_ACCT": _ic('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.2 18.8c1.2-2.3 3.3-3.4 5.8-3.4s4.6 1.1 5.8 3.4"/>'),
    "IC_HUB": _ic('<path d="M4 11.5 12 4.5l8 7"/><path d="M6.5 10v9.5h11V10"/><path d="M10 19.5v-5h4v5"/>'),
}

VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">'
# Phones: draw under the notch and the home bar (the page pads itself with env(safe-area-inset-*)), colour the browser's own bars
# like the page, and give "add to home screen" a proper icon and name. These pages have no web-app manifest: only the campus itself
# (maslul/index.html) is saved as an app, because an iPhone gives the daily notice only to one.
PHONE_HEAD = (
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    '<meta name="theme-color" content="#060a19">\n'
    '<meta name="format-detection" content="telephone=no">\n'
    '<meta name="apple-mobile-web-app-title" content="{{APP_NAME}}">\n'
    '<link rel="icon" type="image/png" sizes="192x192" href="{{ROOT}}assets/img/campus-logo-192.png">\n'
    '<link rel="apple-touch-icon" href="{{ROOT}}assets/img/campus-logo-180.png">'
)


# ---------- the navigation of the Apollo system ----------
# One list for every page that carries it: the course map, the daily practice, Riki, the personal area, the schedule, attendance
# and the commanders' system. The same element is drawn three ways (campus/site.css, engine/mobile.css):
#   a wide screen    a side bar on the right, under the top bar, with every page by name
#   a narrower one   a slim rail: the same rows as icons with a short name
#   a phone          the tab bar at the bottom with the places a person needs every day, and "עוד" opens the whole list as a sheet
# A row: (id, address from the site root, icon, name, short name, who sees it). "who" lists the notes engine/nav.js puts on <html>
# from the signed-in account, any one of them is enough; empty = everyone. The notes: out (nobody is signed in), in, c (belongs to
# the in-person course), k (marks attendance), s (commanders' system), sn (senior staff), a (admin), ln (senior staff who is not
# an admin), na (staff who is not an admin). They decide what is shown, never what is allowed: every page checks again in the
# database. The rules are the account menu's own (campus/auth.js, areas); a visitor who has not signed in yet sees the schedule
# and the attendance check too, and each of them asks for the sign-in.
# A new page of the system = one more row here.
ST = "apollo-system/staff/index.html"
NAV = [
    ("לימוד", "", [
        ("map", "apollo/index.html", "IC_MAP", "מפת הקורס", "קורס", ""),
        ("practice", "apollo/practice/index.html", "IC_PRACTICE", "תרגול יומי", "תרגול", ""),
        ("riki", "apollo/riki/index.html", "IC_RIKI", "מלמדים את ריקי", "ריקי", ""),
        ("me", "apollo/me/index.html", "IC_ME", "האזור האישי", "אישי", ""),
    ]),
    ("מהלך הקורס", "c k out", [
        ("schedule", "apollo-system/schedule/index.html", "IC_CAL", "לוח הזמנים", "לו״ז", "c out"),
        ("checkin", "apollo-system/checkin/index.html", "IC_PIN", "נוכחות", "נוכחות", "k out"),
    ]),
    ("ניהול הקורס", "s", [
        ("staff", ST + "#today", "IC_CMD", "מערכת המפקדים", "מפקדים", "s"),
        ("requests", ST + "#requests", "IC_REQ", "בקשות הצטרפות", "בקשות", "sn"),
        ("team", ST + "#team", "IC_KEY", "סגל והרשאות", "סגל", "a"),
        ("team", ST + "#team", "IC_KEY", "סגל המחזור", "סגל", "ln"),
        ("users", ST + "#users", "IC_USERS", "משתמשים", "משתמשים", "a"),
        ("dash", "admin/index.html", "IC_CHART", "לוח בקרה", "בקרה", "a"),
        ("dash", "admin/index.html#course", "IC_CHART", "סטטיסטיקת הקורס", "נתונים", "na"),
    ]),
]
NAV_PAGE = {"requests": "staff", "team": "staff", "users": "staff"}   # screens of the commanders' system: rows of their own, one page


def side_nav(active: str, root: str) -> str:
    """The navigation element of a page. active = the id of the page's own row, root = the way from the page to the site root."""
    def who(w):
        return f' data-for="{w}"' if w else ""

    def row(key, href, icon, label, short, w):
        here = key == active
        same = NAV_PAGE.get(key, key) == active                    # a screen of this very page: only the part after # changes
        link = "#" if here and "#" not in href else (href[href.index("#"):] if same and "#" in href else root + href)
        cur = ' aria-current="page" data-here' if here else ""
        pill = '<i class="tb-pill"></i>' if here else ""           # the highlight of the current tab: on phones it slides from tab to tab
        return (f'      <a class="tb-btn sn-row" data-id="{key}" href="{link}"{who(w)}{cur} title="{label}">{pill}{ICONS[icon]}'
                f'<span class="tb-lbl"><span class="sn-l">{label}</span><span class="sn-s">{short}</span></span></a>')
    out = ['<nav class="tb-tabs sn" id="sidenav" aria-label="ניווט ראשי">']
    for title, w, rows in NAV:
        out.append(f'    <div class="sn-g"{who(w)} role="group" aria-label="{title}">\n      <div class="sn-t">{title}</div>')
        out += [row(*r) for r in rows]
        out.append("    </div>")
    # phones only: the whole list as a sheet. In the sheet (engine/nav.js copies the groups above into it) the account and the
    # way back to the campus come last; on wider screens the account button of the top bar and the foot of the side bar do that.
    out.append(f'    <button class="tb-btn sn-more" type="button" aria-haspopup="dialog" aria-expanded="false">{ICONS["IC_MORE"]}<span class="tb-lbl">עוד</span></button>')
    out.append('    <div class="sn-g sn-foot">')
    out.append(f'      <a class="tb-btn sn-row sn-m" data-id="account" href="{root}account/index.html" data-for="in" title="החשבון שלי">{ICONS["IC_ACCT"]}<span class="tb-lbl"><span class="sn-l">החשבון שלי</span></span></a>')
    out.append(f'      <a class="tb-btn sn-row sn-m" data-id="account" href="{root}account/index.html" data-for="out" title="כניסה עם Google">{ICONS["IC_ACCT"]}<span class="tb-lbl"><span class="sn-l">כניסה עם Google</span></span></a>')
    out.append(f'      <a class="tb-btn sn-row sn-hub" data-id="hub" href="{root}index.html" title="קמפוס חלל: כל הקורסים">{ICONS["IC_HUB"]}<span class="tb-lbl"><span class="sn-l">קמפוס חלל</span><span class="sn-s">קמפוס</span></span></a>')
    out.append("    </div>")
    out.append("  </nav>")
    return "\n".join(out)


SKIP_LINK = """<a class="skip-link" href="#ID" onclick="var m=document.getElementById('ID');if(m){m.setAttribute('tabindex','-1');m.focus();m.scrollIntoView()}return false">דילוג לתוכן</a>"""
SKIP_CSS = (".skip-link{position:fixed;inset-block-start:8px;inset-inline-start:8px;z-index:10000;padding:10px 16px;border-radius:10px;"
            "background:var(--panel,#fff);color:var(--text,#111);box-shadow:0 0 0 2px var(--star,#e0a500);font-weight:700;"
            "text-decoration:none;transform:translateY(-300%)}\n"
            ".skip-link:focus{transform:none}\nmain:focus{outline:none}")


def emblems(root: str) -> str:
    """The emblem of the Space Directorate beside the name of the campus, the same on every page."""
    return read(ENGINE / "emblems.html").strip().replace("{{ROOT}}", root)


SITE_AT = "https://space-campus.vercel.app/"          # the address of the live campus


def share() -> str:
    """What WhatsApp and the like show under a link to the campus: the same on the two pages a visitor can open. They need the
    full address, and the picture (tools/share_image.mjs) carries a mark of what is in the file."""
    mark = hashlib.sha256((CAMPUS / "assets" / "img" / "share.jpg").read_bytes()).hexdigest()[:8]
    return read(ENGINE / "share.html").strip().replace("{{SITE_AT}}", SITE_AT).replace("{{SHARE_V}}", mark)


def fill(page: str, parts: dict) -> str:
    parts = dict(ICONS, APP_NAME="אפולו", LOGO_WORD=read(ENGINE / "logo-word.svg").strip(), LOGO_MARK=read(ENGINE / "logo-mark.svg").strip(), EMBLEMS=emblems(parts.get("ROOT", "")), **parts)
    if "NAV" in parts:
        parts["SIDENAV"] = side_nav(parts["NAV"], parts["ROOT"])
    if "CSS" in parts:                                             # every page: light-mode overrides, then the phone layer; theme switch before first paint
        parts["CSS"] = parts["CSS"] + "\n" + read(ENGINE / "light.css") + "\n" + read(ENGINE / "mobile.css")
        # the new design ("המסלול") as a layer of these pages: it applies only under <html data-ui="new">, which only a page of
        # the site itself sets in its own markup (the account page); the pages of the previous version stay exactly as they were
        parts["CSS"] += "\n" + read(ENGINE / "maslul-tokens.css") + "\n" + read(ENGINE / "maslul-recolor.css") + "\n" + read(ENGINE / "maslul.css")
        # keyboard and screen-reader users: the first Tab stop jumps over the navigation to the page's content.
        # Focus is moved by script and the address does not change, because several pages route by the hash.
        # Done on the bare template, before any script is inlined: the scripts mention <body> in their comments.
        m = re.search(r'<main\b[^>]*\bid="([\w-]+)"', page)
        if m and 'class="skip-link"' not in page:
            parts["CSS"] += "\n" + SKIP_CSS
            page = re.sub(r"^(<body\b[^>]*>)$", lambda b: b.group(1) + "\n" + SKIP_LINK.replace("ID", m.group(1)), page, count=1, flags=re.M)
        # in <head>, before the page paints: clearing what the old design switch left (engine/ui.js), the theme, then the feel of an app on a phone
        head = ("<script>\n" + read(ENGINE / "ui.js") + "</script>\n<script>\n" + read(ENGINE / "theme.js") + "</script>\n<script>\n"
                + read(ENGINE / "feel.js") + "</script>\n")
        if "NAV" in parts:                                         # a page of the system's navigation: who sees which row, before the first paint
            head += "<script>\n" + read(ENGINE / "nav.js") + "</script>\n"
        page = page.replace("<style>", head + "<style>", 1)
        page = page.replace(VIEWPORT, PHONE_HEAD, 1)
        # how deep the page is in the course (1: a page of the navigation, 2: a chapter, an exam):
        # a change of page on a phone slides in the direction of the change (engine/feel.js, engine/mobile.css)
        depth = str(parts.get("DEPTH") or ("1" if "NAV" in parts else "2"))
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


# Grading of quizzes and exams (docs/practice-exams.md). "client": the page checks the answers itself (practice, today).
# "server": the page asks the database (campus.attempt_start / attempt_answer / attempt_submit) and the answer keys, the
# "why" of every option and the explanations leave the page. Set per course in course.json, "grading": "server" or
# {"topic_quiz": "...", "unit_exam": "...", "part_exam": "..."}, only after the same value is set in the database
# (campus.courses.settings.grading). CAMPUS_GRADING=server forces every kind, for a local test build only.
GRADING_KINDS = ("topic_quiz", "unit_exam", "part_exam")


def grading_of(course: dict) -> dict:
    g = os.environ.get("CAMPUS_GRADING") or course.get("grading") or "client"
    if isinstance(g, str):
        return {k: "server" if g == "server" else "client" for k in GRADING_KINDS}
    return {k: "server" if g.get(k, g.get("default")) == "server" else "client" for k in GRADING_KINDS}


def option_order(opts: list, keep: bool = False) -> list:
    """The order a server-graded page ships a question's options in, as indexes into the file's order.
    In the files the right option is almost always written first. The page shuffles on screen, but its source would still
    show the file's order, so the options go out sorted by a hash of their text instead: the same every build, and
    unrelated to which one is right. tools/build_items.py keys the server's answer by this same order."""
    if keep:
        return list(range(len(opts)))
    return sorted(range(len(opts)), key=lambda i: (hashlib.sha256(("opt\0" + str(opts[i].get("text", ""))).encode()).hexdigest(), i))


def strip_keys(q: dict, keep: bool = None) -> dict:
    """A question as a server-graded page ships it: prompt, options and unit stay, every hint of the answer goes."""
    keep = bool(q.get("keepOrder")) if keep is None else keep
    out = {k: v for k, v in q.items() if k not in ("answer", "tolerance", "explanation")}
    if "options" in out:
        opts = out["options"]
        out["options"] = [{k: v for k, v in opts[i].items() if k not in ("correct", "why", "misconception")}
                          for i in option_order(opts, keep)]
    if "variants" in out:
        out["variants"] = [strip_keys(v, keep) for v in out["variants"]]
    out["srv"] = 1
    return out


def linked_media(ch: Path, rel: str, up: str) -> str:
    """Where a page finds a media file of its chapter. A file that is a link to a file of another chapter (a course that
    reuses a video of another course) is not copied into the site: the page plays the original, so every video is published
    once. `up` leads from the page to the root of the site."""
    f = ch / rel
    if rel and f.is_symlink() and f.is_file():
        try:
            parts = f.resolve().relative_to(ROOT / "courses").parts
        except ValueError:
            return rel
        if len(parts) >= 4 and parts[1] == "chapters":
            return up + "/".join((parts[0],) + parts[2:])
    return rel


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
    grading = grading_of(course)
    meta["grading"] = {k: grading[k] for k in ("topic_quiz", "unit_exam")}
    page_data = data
    if "server" in meta["grading"].values():                     # the page gets the questions without their answers
        hide = set()
        if grading["topic_quiz"] == "server":
            hide |= {qid for z in (data.get("quizzes") or {}).values() for qid in z.get("questions", [])}
        if grading["unit_exam"] == "server":
            hide |= set((data.get("exam") or {}).get("pool", []))
        page_data = dict(data, questions={qid: strip_keys(x) if qid in hide else x for qid, x in data.get("questions", {}).items()})
    videos = json.loads(json.dumps(data.get("videos") or {}))
    for v in videos.values():
        for x in [v] + list(v.get("versions") or []):
            for key in ("src", "poster", "captions"):
                if x.get(key):
                    x[key] = linked_media(ch, x[key], "../../")
    if videos != (data.get("videos") or {}):
        page_data = dict(page_data, videos=videos)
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
        "שאלות הבנה, מבחני תרגול וחזרות מרווחות. דף בעברית, מימין לשמאל.")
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
        "DATA": js_json(page_data),
        "ENGINE": read(ENGINE / "campus.js"),
        "SIMS": sims.replace("</script", "<\\/script"),
    })
    out = SITE / cid / slug
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")
    for d in ("videos", "img"):                                    # img: the photographs of the questions that open a step (data-pic)
        if (ch / d).is_dir():
            (out / d).mkdir(exist_ok=True)
            for f in (ch / d).iterdir():
                if f.suffix.lower() in MEDIA and linked_media(ch, f"{d}/{f.name}", "") == f"{d}/{f.name}":
                    shutil.copy2(f, out / d / f.name)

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
            "exam": {"title": x.get("title", "מבחן תרגול מסכם"), "count": x.get("count"), "pass": x.get("pass", 0.7)} if x else None}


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
            questions[key] = strip_keys(q) if grading_of(course)["part_exam"] == "server" else q
            keys.append(key)
        rows.append({"id": c["id"], "n": c["n"], "title": c["title"], "built": bool(c.get("built")), "href": f"../{c['slug']}/index.html", "pool": keys})
    data = {
        "course": {"id": cid, "name": course["name"]},
        "part": {"id": part["id"], "title": part["title"], "sub": part.get("sub", "")},
        "exam": {"id": x["id"], "title": x["title"], "count": x.get("count", 30), "minutes": x.get("minutes", 45), "pass": x.get("pass", 0.7),
                 "grading": grading_of(course)["part_exam"]},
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
        "TITLE": course["name"], "ROOT": "../", "CSS": css, "NAV": "map", "DATA": js_json(map_data(course, chapters, maps)),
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
        "TITLE": course["name"], "ROOT": "../../", "CSS": css, "NAV": "practice",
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
        "TITLE": course["name"], "ROOT": "../../", "CSS": css, "DATA": js_json(data), "NAV": "me",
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


def landing_film() -> tuple:
    """The film about the campus (docs/campus-film.md): the button on the first screen, and the player it opens. Both are on
    the page from the day campus/assets/entry/campus-film.mp4 is in the repository; until then the page says nothing about it, and
    a link stands in its place that goes straight to the screens of the campus."""
    entry = CAMPUS / "assets" / "entry"
    if not (entry / "campus-film.mp4").exists():
        return '<a class="film peek" id="peek" href="#inside"><i></i>מה יש בפנים?</a>', ""
    poster = "campus-film.webp" if (entry / "campus-film.webp").exists() else "open.webp"
    return ('<button class="film" type="button" id="film"><i></i>לסרטון</button>',
            f'<dialog class="theater" id="theater" aria-label="סרטון על הקמפוס"><video controls preload="none" playsinline poster="../assets/entry/{poster}">'
            '<source src="../assets/entry/campus-film.mp4" type="video/mp4"></video><button type="button">סגירה</button></dialog>')


def build_landing():
    """The entry page of the campus: site/welcome/index.html. One picture that moves with the scroll, and the way in.
    The one page a visitor sees before signing in (server/gate.mjs keeps it open), so it holds no learning material and
    loads files only from assets/. Written in the new design language (engine/maslul-tokens.css + campus/landing.css).
    It names no course (the user, 2026-12-23): the campus is about space, and the courses are inside."""
    page = read(CAMPUS / "landing.html")
    film, film_box = landing_film()
    parts = {
        "ROOT": "../",
        "LOGO_WORD": read(ENGINE / "logo-word.svg").strip(),
        "LOGO_MARK": read(ENGINE / "logo-mark.svg").strip(),
        "EMBLEMS": emblems("../"),
        "CSS": read(ENGINE / "maslul-tokens.css") + "\n" + read(CAMPUS / "landing.css"),
        "JS": "\n".join(read(CAMPUS / f) for f in ("landing.js", "landing-earth.js", "landing-trip.js")),
        "FILM": film,
        "FILM_BOX": film_box,
        "SHARE": share(),
    }
    page = re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: parts.get(m.group(1), m.group(0)), page)
    # The screens of the campus on the page are photographed again whenever its design changes (tools/landing_shots.mjs).
    # Browsers keep a picture for a week, so its address carries a mark of what is in the file.
    page = re.sub(r"assets/entry/((?:screen|phone)-[\w-]+\.webp)", lambda m: m.group(0) + "?v=" + hashlib.sha256(
        (CAMPUS / "assets" / "entry" / m.group(1)).read_bytes()).hexdigest()[:8], page)
    out = SITE / "welcome"
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")


LEGAL = (("privacy", "מדיניות פרטיות", "מדיניות הפרטיות של קמפוס חלל: איזה מידע נשמר, כולל מידע מחשבון Google, למה, מי רואה אותו ואיך מוחקים אותו."),
         ("terms", "תנאי שימוש", "תנאי השימוש בקמפוס חלל: החשבון, שימוש הוגן, הזכויות בתוכן והאחריות."))


def build_legal():
    """The privacy policy (/privacy/) and the terms of use (/terms/), from campus/legal/ (docs/legal.md). Who runs the campus and
    the address to write to are in operator.json alone; while one is missing the page marks its place, and tools/test_gate.mjs fails."""
    src = CAMPUS / "legal"
    who = json.loads(read(src / "operator.json"))
    esc = lambda t: t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")
    contact = esc(who["contact"])
    words = {
        "OPERATOR": esc(who["operator"]) or "<mark>שם המפעיל, להשלמה</mark>",
        "CONTACT": f'<a href="mailto:{contact}"><bdi>{contact}</bdi></a>' if contact else "<mark>מייל לפניות, להשלמה</mark>",
        "UPDATED": who["updated"], "ROOT": "../", "LOGO_WORD": read(ENGINE / "logo-word.svg").strip(),
        "CSS": read(ENGINE / "maslul-tokens.css") + "\n" + read(src / "legal.css"),
    }
    for name, title, desc in LEGAL:
        nav = "".join(f'<a href="../{n}/"{" aria-current=page" if n == name else ""}>{t}</a>' for n, t, _ in LEGAL)
        parts = dict(words, TITLE=title, DESC=desc, NAV=nav, BODY=read(src / f"{name}.html").strip())
        page = read(src / "page.html")
        for _ in range(2):                                     # the words of the page hold names of their own
            page = re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: parts.get(m.group(1), m.group(0)), page)
        out = SITE / name
        out.mkdir(parents=True, exist_ok=True)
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
    page = fill(read(CAMPUS / "schedule.html"), {"ROOT": "../../", "CSS": css, "NAV": "schedule", "DATA": js_json(data), "JS": read(CAMPUS / "schedule.js")})
    out = SITE / "apollo-system" / "schedule"
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")


def publish_account_scripts(cdatas):
    """assets/campus-auth.js (sign-in + calls to the campus database functions) and assets/campus-sync.js (progress sync).
    One cached copy each for the whole site. The project address and publishable key come from admin/config.js."""
    cfg = backend_config()
    auth = read(CAMPUS / "auth.js").replace("__CAMPUS_SB_URL__", cfg["url"]).replace("__CAMPUS_SB_KEY__", cfg["key"])
    (SITE / "assets" / "campus-auth.js").write_text(auth, encoding="utf-8")
    sync = read(CAMPUS / "sync.js").replace("__CAMPUS_SYNC_COURSES__", js_json({k: v for k, v in SYNC.items() if k in cdatas}))      # a secret course is not named here
    (SITE / "assets" / "campus-sync.js").write_text(sync, encoding="utf-8")
    # course media (podcast, slides, notebook link of a chapter): loaded only by the pages that show or upload them
    (SITE / "assets" / "campus-media.js").write_text(read(CAMPUS / "media.js"), encoding="utf-8")


def app_page(template: str, out: Path, root: str, scripts: list, data: dict, extra_css: list = (), nav: str = None, new_look: bool = False):
    """Account, attendance and the commanders' system: one template + campus/app.css + campus/app.js + the page's own script.
    new_look: a page of the site in its one design ("המסלול"): <html data-ui="new"> turns on that layer of the styles."""
    css = "\n".join(read(p) for p in [ENGINE / "tokens.css", ENGINE / "campus.css", CAMPUS / "site.css", CAMPUS / "app.css", *extra_css])
    js = "\n".join(read(CAMPUS / f) for f in ["app.js", *scripts])
    parts = {"ROOT": root, "CSS": css, "DATA": js_json(dict(data, root=root)), "JS": js, "SHARE": share()}
    if nav:
        parts["NAV"] = nav                                         # a page of the system's navigation (side_nav)
    page = fill(read(CAMPUS / template), parts)
    if new_look:
        page = page.replace('<html lang="he" dir="rtl"', '<html lang="he" dir="rtl" data-ui="new"', 1)
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")


def build_account_pages(cdatas: dict):
    """The campus account (/account/), the trainee's attendance page (/apollo-system/checkin/) and the commanders'
    system (/apollo-system/staff/). They talk to the database functions in supabase/migrations (campus.me, register, staff_* ...)."""
    app_page("account.html", SITE / "account", "../", ["account.js"], {}, new_look=True)   # the way into the site: its one design
    app_page("checkin.html", SITE / "apollo-system" / "checkin", "../../", ["checkin.js"], {}, nav="checkin")
    cd = cdatas.get("apollo") or {}
    exams = {c["id"]: f"פרק {c['n']}, {c['title'].split(':')[0]}" for c in cd.get("chapters", [])}      # inside a line, so the short name
    for part in cd.get("parts", []):
        if part.get("exam") and part["exam"].get("id"):
            exams[part["exam"]["id"]] = (part["exam"].get("title") or part.get("title")).replace(" · ", ", ")
    chapters = [{"id": c["id"], "n": c["n"], "title": c["title"], "built": bool(c.get("built"))} for c in cd.get("chapters", [])]
    app_page("staff.html", SITE / "apollo-system" / "staff", "../../", ["staff.js"], {"exams": exams, "chapters": chapters},
             extra_css=[CAMPUS / "staff.css"], nav="staff")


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
            built = build_course(json.loads(read(cj)))
            if not c.get("secret"):        # the pages below are open to visitors
                cdatas[c["id"]] = built
    build_home([c for c in courses if not c.get("secret")], cdatas)
    print("built site/apollo-system/index.html")
    build_landing()
    print("built site/welcome/index.html")
    build_legal()
    print("built site/privacy/, site/terms/")
    build_schedule(cdatas)
    print("built site/apollo-system/schedule/index.html")
    publish_account_scripts(cdatas)
    build_account_pages(cdatas)
    print("built site/account/, site/apollo-system/checkin/, site/apollo-system/staff/")


if __name__ == "__main__":
    main()
