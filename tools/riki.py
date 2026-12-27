"""Riki: the learner teaches a topic to a virtual student, and the gaps in the explanation show up.

Built from what every chapter already has, so a new chapter gets Riki with no extra authoring:
  - Riki's mistakes ("holes") are the topic's misconceptions (data/10-atoms.json: misconceptions[] with topic, text, fix).
    Each one links to the sub-topic where the chapter fixes it (the anchor its questions point to most).
  - Riki's final quiz (answered only from her notebook) is 4 questions from the topic quiz, written as question + answer.
  - The personas and the AI service address live in courses/<course>/riki.json.

Every text leaves here plain: a formula of a chapter carries tags (R<sub>min</sub>), and Riki's screens and her service show words,
not tags. A part that is read from left to right keeps its mark (plain() in build_hub_apollo.py, prose() in maslul/app.js).

Output: site/<course>/riki/index.html (the page) and site/<course>/riki/data.json (the same data, read by the AI service
so it never trusts topic content sent by a browser). See docs/riki.md.
"""
import json
import re
from collections import Counter
from pathlib import Path

from build_hub_apollo import plain

VISUAL = re.compile(r"בהדגמה|בסימולציה|באיור|בתמונה|בגרף|בתרשים|שבאיור|למעלה|למטה|שראית")
FIRST_SENTENCE = re.compile(r"^(.+?[.!?])(\s|$)")


def _first_sentence(text: str) -> str:
    text = plain(text)
    m = FIRST_SENTENCE.match(text)
    return (m.group(1) if m else text)[:220]


def _answer(q: dict) -> str:
    if q.get("type") == "mcq":
        right = plain(next((o.get("text", "") for o in q.get("options", []) if o.get("correct")), ""))
        extra = _first_sentence(q.get("explanation", ""))
        return right if len(right) >= 30 or not extra else f"{right}. {extra}"
    if q.get("type") == "numeric":
        unit = plain(q.get("unit", ""))
        return f"{q.get('answer')}{'' if unit in ('°', '%') else ' '}{unit}".strip() + (". " + _first_sentence(q.get("explanation", "")) if q.get("explanation") else "")
    return ""


def _quiz(data: dict, topic: str, n: int = 4) -> list:
    """n questions from the topic quiz: self-contained (no 'in the demo'), mcq or numeric, different atoms first."""
    ids = (data.get("quizzes", {}).get(topic) or {}).get("questions", [])
    qs = data.get("questions", {})
    pool = [(qid, qs[qid]) for qid in ids if qid in qs and qs[qid].get("type") in ("mcq", "numeric")
            and not VISUAL.search(qs[qid].get("prompt", ""))]
    picked, seen = [], set()
    for qid, q in pool:                                            # first pass: a new atom each time
        atoms = tuple(q.get("atoms", []))
        if atoms and atoms in seen:
            continue
        seen.add(atoms)
        picked.append((qid, q))
        if len(picked) == n:
            break
    for qid, q in pool:                                            # top up if the topic has few atoms
        if len(picked) == n:
            break
        if all(qid != p[0] for p in picked):
            picked.append((qid, q))
    return [{"id": qid, "q": plain(q.get("prompt", "")), "a": _answer(q), "anchor": q.get("anchor", topic)} for qid, q in picked]


def _holes(data: dict, topic: str) -> list:
    qs = data.get("questions", {})
    uses, anchors = Counter(), {}
    for q in qs.values():
        for o in q.get("options", []) or []:
            m = o.get("misconception")
            if m:
                uses[m] += 1
                anchors.setdefault(m, Counter())[q.get("anchor") or q.get("topic") or topic] += 1
    ms = [m for m in data.get("misconceptions", []) if m.get("topic") == topic]
    ms.sort(key=lambda m: -uses[m["id"]])                          # the most common mistakes first: the first persona gets them
    out = []
    for m in ms:
        a = anchors.get(m["id"]) or Counter()
        own = [x for x, _ in a.most_common() if x == topic or str(x).startswith(topic + "-")]   # prefer a section of this topic
        anchor = own[0] if own else (a.most_common(1)[0][0] if a else topic)
        out.append({"id": m["id"], "belief": plain(m.get("text", "")), "fix": plain(m.get("fix", "")), "anchor": anchor})
    return out


def _persona_holes(holes: list, personas: list) -> dict:
    """Each persona starts with 3 of the topic's mistakes (all of them when there are 3 or fewer). The windows start at evenly
    spread offsets, so every persona gets a different mix and together they cover all the mistakes."""
    n, k = len(holes), min(3, len(holes))
    if not n:
        return {p["id"]: [] for p in personas}
    return {p["id"]: [holes[(round(i * n / len(personas)) + j) % n]["id"] for j in range(k)] for i, p in enumerate(personas)}


def riki_data(course: dict, chapters: list, root: Path, cfg: dict) -> dict:
    rows = []
    for c in chapters:
        if not c.get("built"):
            rows.append({"id": c["id"], "n": c["n"], "title": c["title"], "built": False, "topics": []})
            continue
        data = json.loads((root / "courses" / course["id"] / "chapters" / c["slug"] / "chapter.json").read_text(encoding="utf-8"))
        topics = []
        for t in data.get("map", {}).get("children", []):
            holes = _holes(data, t["id"])
            topics.append({
                "id": t["id"], "title": plain(t.get("title", "")), "anchor": t.get("anchor", t["id"]), "summary": plain(t.get("summary", "")),
                "subs": [{"title": plain(s.get("title", "")), "anchor": s.get("anchor", "")} for s in t.get("children", [])],
                "holes": holes, "personas": _persona_holes(holes, cfg["personas"]), "quiz": _quiz(data, t["id"]),
            })
        rows.append({"id": c["id"], "n": c["n"], "slug": c["slug"], "title": c["title"], "built": True,
                     "href": f"../{c['slug']}/index.html", "topics": topics})
    return {
        "v": 1, "course": {"id": course["id"], "name": course["name"]},
        "backend": cfg.get("backend", ""), "minTurns": cfg.get("minTurns", 3), "pass": cfg.get("pass", {"holes": 0.6, "quiz": 0.75}),
        "agents": cfg.get("agents", []), "personas": cfg["personas"], "chapters": rows,
    }


def build_riki(course: dict, chapters: list, root: Path, site: Path, fill, read, js_json, engine: Path, campus: Path):
    cfg_path = root / "courses" / course["id"] / "riki.json"
    if not cfg_path.exists():
        return
    cfg = json.loads(read(cfg_path))
    data = riki_data(course, chapters, root, cfg)
    out = site / course["id"] / "riki"
    out.mkdir(parents=True, exist_ok=True)
    (out / "data.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    css = "\n".join(read(p) for p in (engine / "tokens.css", engine / "campus.css", campus / "site.css", campus / "riki.css"))
    page = fill(read(campus / "riki.html"), {
        "COURSE": course["name"], "COURSE_HREF": "../index.html", "ROOT": "../../", "CSS": css, "NAV": "riki",
        "DATA": js_json(data), "ENGINE": read(engine / "campus.js"), "JS": read(campus / "riki.js"),
    })
    (out / "index.html").write_text(page, encoding="utf-8")
    n_topics = sum(len(c["topics"]) for c in data["chapters"])
    n_holes = sum(len(t["holes"]) for c in data["chapters"] for t in c["topics"])
    print(f"  riki: {n_topics} topics, {n_holes} misconceptions, {len(cfg['personas'])} personas")
