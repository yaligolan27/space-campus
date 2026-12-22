#!/usr/bin/env python3
"""Writes a chapter of one course out of sub-topics of the chapters of another course.

    python3 tools/reuse_chapter.py courses/<id>/chapters/<slug>/plan/recipe.py [--report]

Why: a new course often teaches things an existing course already teaches well (the user, 2026-12-20: "recycle what
Apollo has: text, simulations, videos"). Copying by hand loses the links between a paragraph, its figure, its inline
question, the quiz and exam questions about it, the ideas (atoms) they test and the glossary terms it marks. This tool
copies a sub-topic WITH everything that hangs on it, and renumbers it all for the new chapter.

The recipe is a Python file (see courses/spaceeng/chapters/01-orbits/plan/recipe.py):
  SRC_COURSE   the course the sub-topics come from ("apollo")
  SOURCES      {key: chapter slug}, the source chapters by a short key ("1": "01-orbital-mechanics")
  TOPICS       the topics of the new chapter, each {title, sub, intro, sections, recap, recall, next}
               a section is {title, sum?, parts}; a part is ("new", html) or ("src", key, anchor, {options})
               options: from / until (keep from / up to a marker), deep=False (drop the "העמקה" boxes), drop=[regex],
               sub=[(old, new)], move=[(regex, marker)] (a passage goes to just before the marker, after the subs),
               no_q=[question ids of the source to leave out]
  SUBS         [(old, new)] exact replacements in the finished text (each must match exactly once), or
               ("re", pattern, new) for a sentence with markup inside (also exactly once; --subs prints what it replaced)
  DSUBS        [(old, new)] or ("re", pattern, new): replacements in every text of the data files (questions, ideas,
               misconceptions, glossary), wherever it is found (at least once)
  in new text  data-term="id" marks a term of any source's glossary (or of data/90-own.json); data-sim="key:id" and
               data-q="key:id" show a simulation or a question of a source; anchor "tN-s0" is the opening of a source topic
  NO_Q         {(key, question id)} questions of the taken sub-topics that are left out (they ask about text that was cut).
               A question that leans on an idea whose own sub-topic was not taken is left out by itself, and a review
               or exam question from another sub-topic that asks only about ideas taught here is taken in.
  FAR_OK       {(key, question id)} such questions to keep anyway (the far idea is only dropped from their list of ideas)
  QUIZ_MAX     questions in a topic quiz (the rest of the source's quiz questions join the exam pool)
  QUIZ_FIRST   {(key, question id)} quiz questions to prefer
  EXTRA_SIMS   {(key, simulation id): new id} simulations of a source that the hand-written pages show (the summary)
  JSUBS        [(old, new)] replacements in the text of the simulation files (each must be found)

  DETACHED     a sentence saying since when and why the chapter is edited by hand; the tool then refuses to run on it

What it writes (and nothing else): content/topic-NN.html, sims/a<key>-*.js, and data/10-atoms.json, 20-map.json,
30-glossary.json, 40-checks-tN.json, 50-quiz-tN.json, 60-exam.json, 70-review-tN.json.
By hand, and never touched here: content/opening.html, content/summary.html, data/00-meta.json, data/90-own.json
(the chapter's own atoms, terms and questions), plan/*.md, qa-report.md.

Rules it keeps:
  - "callout book" boxes (the source course's notes about its own textbook) are never copied.
  - an idea stays "core" only when the new chapter still has a quiz question, an exam question and review items of all
    four stages for it (tools/validate_chapter.py asks for that); otherwise it is kept as a supporting idea.
  - every idea in a review item leads an item of its own (campus/review.js; project rule of 2026-12-14).
  - only the simulations the text shows are copied; their ids get the new topic's number.
After a run: python3 tools/build.py --course <id> --chapter <slug>, tools/validate_chapter.py, tools/smoke_test.js.
"""
import importlib.util
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOK = re.compile(r"@@([QSG])\|([^|@]+)\|([^@]+)@@")


def words(h):
    return len(re.sub(r"<[^>]+>", " ", h).split())


class Src:
    def __init__(self, course, key, slug):
        self.key, self.slug = key, slug
        self.dir = ROOT / "courses" / course / "chapters" / slug
        self.data = json.loads((self.dir / "chapter.json").read_text(encoding="utf-8"))
        self.sections = {}
        for f in sorted((self.dir / "content").glob("topic-*.html")):
            t = f.read_text(encoding="utf-8")
            cut = t.find('<div class="recap"')
            body = t[:cut] if cut > 0 else t
            ms = list(re.finditer(r'<h3 id="(t\d+-s\d+)"[^>]*>(.*?)</h3>', body, flags=re.S))
            hm = re.search(r'<p class="topic-sub">.*?</p>', body, flags=re.S)
            if ms and hm:                                 # the text before the first sub-topic: "tN-s0"
                self.sections[ms[0].group(1).split("-")[0] + "-s0"] = ("", body[hm.end():ms[0].start()].strip())
            for i, m in enumerate(ms):
                end = ms[i + 1].start() if i + 1 < len(ms) else len(body)
                self.sections[m.group(1)] = (m.group(2).strip(), body[m.end():end].strip())
        self.summary = {n["anchor"]: n.get("summary", "") for t in self.data["map"]["children"] for n in t.get("children", [])}
        self.gloss = {g["id"]: g for g in self.data.get("glossary", [])}
        self.atoms = {a["id"]: a for a in self.data.get("atoms", [])}
        self.misc = {m["id"]: m for m in self.data.get("misconceptions", [])}
        # the sub-topic that teaches an idea: where its first review item stands, else where most of its questions stand
        self.home, seen = {}, {}
        for q in self.data.get("questions", {}).values():
            if q.get("atoms"):
                seen.setdefault(q["atoms"][0], []).append(q.get("anchor"))
                if (q.get("review") or {}).get("stage") == 1:
                    self.home.setdefault(q["atoms"][0], q.get("anchor"))
        for a, lst in seen.items():
            self.home.setdefault(a, max(set(lst), key=lst.count))


def take(src, anchor, opt):
    if anchor not in src.sections:
        sys.exit(f"source {src.slug}: no sub-topic '{anchor}'")
    h = src.sections[anchor][1]
    h = re.sub(r'<div class="callout book">.*?</div>\s*', "", h, flags=re.S)
    if opt.get("from"):
        if opt["from"] not in h:
            sys.exit(f"{src.key}:{anchor}: 'from' marker not found: {opt['from'][:50]}")
        h = h[h.index(opt["from"]):]
    if opt.get("until"):
        if opt["until"] not in h:
            sys.exit(f"{src.key}:{anchor}: 'until' marker not found: {opt['until'][:50]}")
        h = h[:h.index(opt["until"])]
    if opt.get("deep") is False:
        h = re.sub(r'<details class="deep">.*?</details>\s*', "", h, flags=re.S)
    for pat in opt.get("drop", []):
        h, n = re.subn(pat, "", h, count=1, flags=re.S)
        if n != 1:
            sys.exit(f"{src.key}:{anchor}: 'drop' pattern not found: {pat[:60]}")
    for old, new in opt.get("sub", []):
        if h.count(old) != 1:
            sys.exit(f"{src.key}:{anchor}: 'sub' text found {h.count(old)} times: {old[:60]}")
        h = h.replace(old, new)
    for pat, marker in opt.get("move", []):
        found = list(re.finditer(pat, h, flags=re.S))
        if len(found) != 1:
            sys.exit(f"{src.key}:{anchor}: 'move' pattern found {len(found)} times: {pat[:60]}")
        rest = h[:found[0].start()] + h[found[0].end():]
        if rest.count(marker) != 1:
            sys.exit(f"{src.key}:{anchor}: 'move' marker found {rest.count(marker)} times: {marker[:60]}")
        h = rest.replace(marker, found[0].group(0) + marker)
    for q in opt.get("no_q", []):
        h, n = re.subn(r'<div class="check" data-q="%s"></div>\s*' % re.escape(q), "", h)
        if n != 1:
            sys.exit(f"{src.key}:{anchor}: check '{q}' not found")
    k = src.key
    h = re.sub(r'data-(q|locked-by)="([^"]+)"', lambda m: f'data-{m.group(1)}="@@Q|{k}|{m.group(2)}@@"', h)
    h = re.sub(r'data-sim="([^"]+)"', lambda m: f'data-sim="@@S|{k}|{m.group(1)}@@"', h)
    h = re.sub(r'data-term="([^"]+)"', lambda m: f'data-term="@@G|{k}|{m.group(1)}@@"', h)
    return h.strip()


def tok_new(h):
    """New text of the recipe: a term is marked data-term="id" (any source's glossary, or the chapter's own);
    a simulation or a question of a source is named "key:id"."""
    h = re.sub(r'data-(q|locked-by)="([^":]+):([^"]+)"', lambda m: f'data-{m.group(1)}="@@Q|{m.group(2)}|{m.group(3)}@@"', h)
    h = re.sub(r'data-sim="([^":]+):([^"]+)"', lambda m: f'data-sim="@@S|{m.group(1)}|{m.group(2)}@@"', h)
    h = re.sub(r'data-term="([^"@]+)"', lambda m: f'data-term="@@G|*|{m.group(1)}@@"', h)
    return h


def js_blocks(text):
    """The top-level Campus.sim / Campus.gloss registrations of a simulations file: [(kind, id, first line, last line)]."""
    lines = text.split("\n")
    out, i = [], 0
    while i < len(lines):
        m = re.match(r"^  Campus\.(sim|gloss)\(\s*['\"]([^'\"]+)['\"]", lines[i])
        if not m:
            i += 1
            continue
        j = i
        if not (lines[i].rstrip().endswith(");") and "function" not in lines[i]):
            j = i + 1
            while j < len(lines) and not re.match(r"^  \}.*\);\s*$", lines[j]):
                j += 1
            if j >= len(lines):
                sys.exit(f"simulations: no end found for {m.group(1)} '{m.group(2)}'")
        out.append((m.group(1), m.group(2), i, j))
        i = j + 1
    return lines, out


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    rp = Path(sys.argv[1]).resolve()
    spec = importlib.util.spec_from_file_location("recipe", rp)
    R = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(R)
    if getattr(R, "DETACHED", ""):
        sys.exit(f"{rp.parent.parent.name} is edited by hand now, and this tool would overwrite it.\n{R.DETACHED}")
    out = rp.parent.parent
    srcs = {k: Src(R.SRC_COURSE, k, slug) for k, slug in R.SOURCES.items()}
    no_q = set(getattr(R, "NO_Q", set()))
    quiz_max = getattr(R, "QUIZ_MAX", 8)
    quiz_first = set(getattr(R, "QUIZ_FIRST", set()))

    # ---------- 1. the text, with tokens for everything that will be renumbered
    amap, sec_order, html_of, sec_of_topic, summaries = {}, [], {}, {}, {}
    for ti, T in enumerate(R.TOPICS, 1):
        tid = f"t{ti}"
        parts_html = [f'<section class="topic" id="{tid}">', f'<div class="topic-kicker">נושא {ti}</div>', f'<h2>{T["title"]}</h2>',
                      f'<p class="topic-sub">{T["sub"]}</p>', ""]
        intro = T.get("intro") or []
        for p in ([("new", intro)] if isinstance(intro, str) else intro):
            if p[0] == "new":
                parts_html.append(tok_new(p[1].strip()))
            else:
                if (p[1], p[2]) in amap:
                    sys.exit(f"sub-topic {p[1]}:{p[2]} is taken twice")
                amap[(p[1], p[2])] = tid
                parts_html.append(take(srcs[p[1]], p[2], p[3] if len(p) > 3 else {}))
        parts_html.append("")
        sec_of_topic[tid] = []
        for si, S in enumerate(T["sections"], 1):
            sid = f"{tid}-s{si}"
            sec_of_topic[tid].append(sid)
            sec_order.append(sid)
            parts_html.append(f'<h3 id="{sid}">{S["title"]}</h3>')
            summ = S.get("sum")
            for p in S["parts"]:
                if p[0] == "new":
                    parts_html.append(tok_new(p[1].strip()))
                else:
                    _, key, anchor = p[:3]
                    opt = p[3] if len(p) > 3 else {}
                    if (key, anchor) in amap:
                        sys.exit(f"sub-topic {key}:{anchor} is taken twice")
                    amap[(key, anchor)] = sid
                    parts_html.append(take(srcs[key], anchor, opt))
                    if summ is None:
                        summ = srcs[key].summary.get(anchor, "")
            summaries[sid] = summ or ""
            parts_html.append("")
        parts_html.append(f'<div class="recap" id="{tid}-recap"><h4>שלושה דברים לקחת מהנושא</h4>\n<ol>\n' + "\n".join(f"<li>{tok_new(x)}</li>" for x in T["recap"]) + "\n</ol></div>")
        parts_html.append('<div class="recall"><h4>נסה מהזיכרון</h4>\n<ol>\n' + "\n".join(f"<li>{tok_new(x)}</li>" for x in T["recall"]) + "\n</ol></div>")
        parts_html.append(f'<div class="video" data-video="{tid}"></div>')
        parts_html.append(f'<div class="quiz" data-quiz="{tid}"></div>')
        if T.get("next"):
            parts_html.append(f'<p class="next-up">{T["next"]}</p>')
        parts_html.append("</section>")
        html_of[tid] = "\n".join(parts_html) + "\n"
    sub_report = []
    for entry in getattr(R, "SUBS", []):
        if entry[0] == "re":                               # ("re", pattern, new): a pattern, for a sentence with markup inside
            pat = re.compile(entry[1], flags=re.S)
            found = [(t, m) for t in html_of for m in pat.finditer(html_of[t])]
            if len(found) != 1:
                sys.exit(f"SUBS: pattern found {len(found)} times: {entry[1][:70]}")
            t, m = found[0]
            if len(m.group(0)) > 900:
                sys.exit(f"SUBS: pattern matched {len(m.group(0))} characters, too wide: {entry[1][:70]}")
            new = m.expand(tok_new(entry[2]))
            sub_report.append((t, m.group(0), new))
            html_of[t] = html_of[t][:m.start()] + new + html_of[t][m.end():]
            continue
        old, new = entry
        hits = [t for t in html_of if old in html_of[t]]
        n = sum(html_of[t].count(old) for t in hits)
        if n != 1:
            sys.exit(f"SUBS: text found {n} times: {old[:70]}")
        html_of[hits[0]] = html_of[hits[0]].replace(old, tok_new(new))

    def section_at(tid, pos):
        """The sub-topic a position of a topic's text is in."""
        ids = [(m.start(), m.group(1)) for m in re.finditer(r'<h3 id="([^"]+)"', html_of[tid])]
        cur = sec_of_topic[tid][0]                         # text before the first sub-topic counts with it
        for at, sid in ids:
            if at <= pos:
                cur = sid
        return cur

    # ---------- 2. new ids: simulations, inline questions, glossary terms
    own_file = out / "data" / "90-own.json"
    own_terms = {g["id"] for g in json.loads(own_file.read_text(encoding="utf-8")).get("glossary", [])} if own_file.is_file() else set()
    simmap, qmap, gfirst, used_sim = {}, {}, {}, set()
    inline_order = []
    for tid in html_of:
        n = {"c": 0, "p": 0}
        for m in TOK.finditer(html_of[tid]):
            kind, key, old = m.groups()
            if kind == "S" and (key, old) not in simmap:
                name = re.sub(r"^t\d+-", "", old)
                new = f"{tid}-{name}"
                while new in used_sim:
                    new += "-b"
                used_sim.add(new)
                simmap[(key, old)] = new
            elif kind == "Q" and (key, old) not in qmap:
                q = srcs[key].data["questions"].get(old) if key in srcs else None
                if q is None:
                    sys.exit(f"{key}: inline question '{old}' is not in the source data")
                letter = "p" if q.get("type") == "predict" else "c"
                n[letter] += 1
                qmap[(key, old)] = f"q-{tid}-{letter}{n[letter]}"
                inline_order.append((key, old, tid, section_at(tid, m.start())))
            elif kind == "G" and old not in gfirst:
                if key == "*":                             # marked in new text: any source that has the term
                    key = next((k for k, s in srcs.items() if old in s.gloss), None)
                    if key is None:
                        if old not in own_terms:
                            sys.exit(f"term '{old}' is marked in new text, but no source has it and data/90-own.json does not define it")
                        continue
                gfirst[old] = (key, section_at(tid, m.start()))
    # which source defines a term: the one whose own sub-topic was taken, else the one that marks it first
    gsrc = {}
    for key, s in srcs.items():
        for gid, g in s.gloss.items():
            if (key, g.get("anchor")) in amap and gid not in gsrc:
                gsrc[gid] = key
    for gid, (key, _) in gfirst.items():
        if gid not in gsrc:
            gsrc[gid] = key if gid in srcs[key].gloss else next((k for k, s in srcs.items() if gid in s.gloss), None)
            if gsrc[gid] is None:
                sys.exit(f"term '{gid}' is marked in the text but no source has it in its glossary")

    def detok(m):
        kind, key, old = m.groups()
        return simmap[(key, old)] if kind == "S" else qmap[(key, old)] if kind == "Q" else old
    for tid in html_of:
        html_of[tid] = TOK.sub(detok, html_of[tid])

    # ---------- 3. the questions of the taken sub-topics
    topic_of = {sid: sid.split("-")[0] for sid in sec_order}
    checks, quiz_c, exam, review = {t: [] for t in html_of}, {t: [] for t in html_of}, [], {t: [] for t in html_of}
    def taught(key, a):
        """Does the new chapter take the sub-topic of the source that teaches this idea?"""
        s = srcs[key]
        if a not in s.atoms:
            return True
        h = s.home.get(a)
        return (key, h) in amap if h else any(k == key and an.split("-")[0] == s.atoms[a].get("topic") for k, an in amap)
    for key, old, tid, sid in inline_order:
        q = dict(srcs[key].data["questions"][old])
        q["_src"] = (key, old)
        q["topic"], q["anchor"] = tid, sid
        if q.get("atoms") and taught(key, q["atoms"][0]):
            q["atoms"] = [a for a in q["atoms"] if taught(key, a)]
        checks[tid].append((qmap[(key, old)], q))
    for k in list(amap):                                   # text taken into a topic's opening belongs to its first sub-topic
        if amap[k] in sec_of_topic:
            amap[k] = sec_of_topic[amap[k]][0]
    far_ok = set(getattr(R, "FAR_OK", ()))
    far_q = []                                             # questions that lean on a topic of the source that was not taken
    for sid in sec_order:
        for (key, anchor), new_sid in amap.items():
            if new_sid != sid:
                continue
            for qid, q0 in srcs[key].data["questions"].items():
                if q0.get("anchor") != anchor or (key, qid) in no_q or (key, qid) in qmap:
                    continue
                far = [a for a in q0.get("atoms") or [] if not taught(key, a)]
                if far and ((key, qid) not in far_ok or q0["atoms"][0] in far):
                    far_q.append(f"{key}:{qid} ({', '.join(far)})")
                    continue
                if far:                                    # kept by FAR_OK: the question stands without the far idea
                    q0 = dict(q0, atoms=[a for a in q0["atoms"] if a not in far])
                q = dict(q0)
                q["_src"] = (key, qid)
                q["topic"], q["anchor"] = topic_of[sid], sid
                if q.get("quiz"):
                    quiz_c[topic_of[sid]].append(q)
                elif q.get("exam"):
                    exam.append(q)
                elif (q.get("review") or {}).get("stage"):
                    review[topic_of[sid]].append(q)
                # an inline question that the text no longer shows is dropped
    # review and exam questions that stand in a sub-topic that was not taken, and ask only about ideas that are taught here
    # (the source keeps its "connect two ideas" items next to the second idea): they move to the sub-topic of their first idea
    moved_q = []
    for key, s in srcs.items():
        for qid, q0 in s.data["questions"].items():
            if (key, q0.get("anchor")) in amap or (key, qid) in no_q or (key, qid) in qmap or not q0.get("atoms"):
                continue
            if q0.get("quiz") or not (q0.get("exam") or (q0.get("review") or {}).get("stage")):
                continue
            if not all(a in s.atoms and taught(key, a) for a in q0["atoms"]):
                continue
            sid = amap[(key, s.home[q0["atoms"][0]])]
            q = dict(q0)
            q["_src"] = (key, qid)
            q["topic"], q["anchor"] = topic_of[sid], sid
            (exam if q.get("exam") else review[topic_of[sid]]).append(q)
            moved_q.append(f"{key}:{qid}")

    # the topic quiz: the preferred ones, then round-robin over the sub-topics, ideas not yet asked first
    quiz = {}
    for tid, cands in quiz_c.items():
        chosen, seen_atoms = [], set()
        pref = [q for q in cands if q["_src"] in quiz_first]
        rest = [q for q in cands if q["_src"] not in quiz_first]
        by_sec = {}
        for q in rest:
            by_sec.setdefault(q["anchor"], []).append(q)
        chosen.extend(pref[:quiz_max])
        for q in chosen:
            seen_atoms.update(q.get("atoms") or [])
        while len(chosen) < quiz_max and any(by_sec.values()):
            for sid in sec_of_topic[tid]:
                lst = by_sec.get(sid) or []
                if not lst or len(chosen) >= quiz_max:
                    continue
                lst.sort(key=lambda q: (0 if (q.get("atoms") or [None])[0] not in seen_atoms else 1,
                                        0 if srcs[q["_src"][0]].atoms.get((q.get("atoms") or [None])[0], {}).get("core") else 1))
                q = lst.pop(0)
                chosen.append(q)
                seen_atoms.update(q.get("atoms") or [])
        order = {id(q): i for i, q in enumerate(cands)}
        chosen.sort(key=lambda q: (sec_order.index(q["anchor"]), order[id(q)]))
        quiz[tid] = chosen
        for q in cands:                                   # the rest of the source's quiz questions join the exam pool
            if not any(q is c for c in chosen):
                q = dict(q)
                q.pop("quiz", None)
                q.pop("variants", None)
                q["exam"] = True
                exam.append(q)
    exam.sort(key=lambda q: sec_order.index(q["anchor"]))

    # ---------- 4. ideas (atoms), misconceptions
    atom_new, atom_src, atom_topic, atoms_out = {}, {}, {}, []

    def atom_id(key, a, tid):
        if (key, a) in atom_new:
            return atom_new[(key, a)]
        new = a                                           # the same id in two chapters of a course is the same idea
        atom_new[(key, a)] = new
        if new not in atom_src:
            atom_src[new], atom_topic[new] = key, tid
        return new
    all_q = [q for t in html_of for _, q in checks[t]] + [q for t in html_of for q in quiz[t]] + exam + [q for t in html_of for q in review[t]]
    for tid in html_of:                                    # the topic of an idea: where it is asked first, topic by topic
        for q in [q for _, q in checks[tid]] + quiz[tid] + [x for x in exam if x["topic"] == tid] + review[tid]:
            for a in q.get("atoms") or []:
                if a not in srcs[q["_src"][0]].atoms:
                    sys.exit(f"{q['_src']}: atom '{a}' is not in the source")
                atom_id(q["_src"][0], a, tid)
    for q in all_q:
        q["atoms"] = [atom_new[(q["_src"][0], a)] for a in q.get("atoms") or []]
    # review: an idea must lead its own items (else its topic can never be "remembered")
    leads = {q["atoms"][0] for t in html_of for q in review[t] if q["atoms"]}
    for t in html_of:
        for q in review[t]:
            q["atoms"] = q["atoms"][:1] + [a for a in q["atoms"][1:] if a in leads]
    in_quiz = {a for t in html_of for q in quiz[t] for a in q["atoms"]}
    in_exam = {a for q in exam for a in q["atoms"]}
    stages = {}                                            # as tools/validate_chapter.py counts: every idea of a review item
    for t in html_of:
        for q in review[t]:
            for a in q["atoms"]:
                stages.setdefault(a, set()).add(q["review"]["stage"])
    demoted = []
    for new, key in atom_src.items():
        at = dict(srcs[key].atoms[new])
        at["id"], at["topic"] = new, atom_topic[new]
        at.pop("sources", None)
        if at.get("core") and not (new in in_quiz and new in in_exam and stages.get(new, set()) >= {1, 2, 3, 4}):
            at["core"] = False
            demoted.append(new)
        atoms_out.append(at)
    atoms_out.sort(key=lambda a: int(a["topic"][1:]))
    misc_out, seen_m = [], set()
    for q in all_q:
        for o in (q.get("options") or []) + [o for v in q.get("variants") or [] for o in v.get("options") or []]:
            mid = o.get("misconception")
            if mid and mid not in seen_m:
                m = srcs[q["_src"][0]].misc.get(mid)
                if m is None:
                    o.pop("misconception")
                    continue
                seen_m.add(mid)
                misc_out.append(dict(m, topic=q["topic"]))
    misc_out.sort(key=lambda m: int(m["topic"][1:]))

    # ---------- 5. glossary (the terms the text marks + the terms of the taken sub-topics) and its small visuals
    gl_out, viz_need = [], {}
    gl_anchor = dict(getattr(R, "GLOSS_ANCHOR", {}))
    chosen_g = {}
    for gid, key in gsrc.items():
        g = srcs[key].gloss[gid]
        own = amap.get((key, g.get("anchor")))
        first = gfirst.get(gid, (None, None))[1]
        anchor = gl_anchor.get(gid) or own or first
        if anchor is None:
            continue
        if own and first and sec_order.index(first) < sec_order.index(own) and gid not in gl_anchor:
            anchor = first                               # marked before the sub-topic that explained it in the source
        chosen_g[gid] = (key, anchor)
    for gid, (key, anchor) in chosen_g.items():
        g = dict(srcs[key].gloss[gid])
        g["anchor"] = anchor
        g["related"] = [r for r in g.get("related") or [] if r in chosen_g]
        g.pop("sources", None)
        if g.get("viz"):
            viz_need[(key, g["viz"])] = g["viz"]
        gl_out.append(g)
    gl_out.sort(key=lambda g: sec_order.index(g["anchor"]))
    viz_ids = {}
    for (key, v) in list(viz_need):
        new = v
        while new in viz_ids and viz_ids[new] != key:
            new += "-b"
        viz_ids[new] = key
        viz_need[(key, v)] = new
    for g in gl_out:
        if g.get("viz"):
            g["viz"] = viz_need[(chosen_g[g["id"]][0], g["viz"])]

    # ---------- 6. simulations: only what the text shows (and those the hand-written pages ask for, EXTRA_SIMS)
    for (key, old), new in getattr(R, "EXTRA_SIMS", {}).items():
        if (key, old) in simmap or new in used_sim:
            sys.exit(f"EXTRA_SIMS: {key}:{old} is already shown in a topic, or the name '{new}' is taken")
        simmap[(key, old)] = new
        used_sim.add(new)
    jsubs = [[e, 0] for e in getattr(R, "JSUBS", [])]

    def jsub(text):
        for j in jsubs:
            n = text.count(j[0][0])
            if n:
                text = text.replace(j[0][0], j[0][1])
                j[1] += n
        return text
    sims_dir = out / "sims"
    sims_dir.mkdir(parents=True, exist_ok=True)
    for f in sims_dir.glob("a*-*.js"):
        f.unlink()
    for f in sims_dir.glob("00-a*-*.js"):
        f.unlink()
    sim_report = []
    for key, s in srcs.items():
        kept_any = False
        for f in sorted((s.dir / "sims").glob("*.js")):
            if f.name.startswith("00-"):
                continue
            lines, blocks = js_blocks(f.read_text(encoding="utf-8"))
            drop, n_keep = set(), 0
            for kind, bid, a, b in blocks:
                new = simmap.get((key, bid)) if kind == "sim" else viz_need.get((key, bid))
                if new is None:
                    drop.update(range(a, b + 1))
                else:
                    n_keep += 1
                    lines[a] = lines[a].replace(bid, new, 1)
            if not n_keep:
                continue
            kept_any = True
            text = "\n".join(l for i, l in enumerate(lines) if i not in drop)
            text = re.sub(r"\n{3,}", "\n\n", text)
            (sims_dir / f"a{key}-{f.name}").write_text(jsub(text), encoding="utf-8")
            sim_report.append(f"a{key}-{f.name}: {n_keep} of {len(blocks)}")
        if kept_any:
            for f in sorted((s.dir / "sims").glob("00-*.js")):
                (sims_dir / f"00-a{key}-{f.name[3:]}").write_text(jsub(f.read_text(encoding="utf-8")), encoding="utf-8")
    defined = set()
    for f in sims_dir.glob("*.js"):
        defined.update(re.findall(r"Campus[.]sim[(]\s*['\"]([^'\"]+)['\"]", f.read_text(encoding="utf-8")))
    missing = sorted(set(simmap.values()) - defined)
    if missing:
        sys.exit(f"simulations shown in the text but not found in the sources: {missing}")
    lost = [j[0][0][:60] for j in jsubs if not j[1]]
    if lost:
        sys.exit(f"JSUBS: not found in the simulations: {lost}")

    # ---------- 7. write
    (out / "content").mkdir(exist_ok=True)
    (out / "data").mkdir(exist_ok=True)
    for f in (out / "content").glob("topic-*.html"):
        f.unlink()
    for pat in ("10-atoms.json", "20-map.json", "30-glossary.json", "40-checks-t*.json", "50-quiz-t*.json", "60-exam.json", "70-review-t*.json"):
        for f in (out / "data").glob(pat):
            f.unlink()

    dsubs = [[e, 0] for e in getattr(R, "DSUBS", [])]

    def dsub(o):
        if isinstance(o, str):
            for d in dsubs:
                e = d[0]
                if e[0] == "re":
                    o, n = re.subn(e[1], e[2], o, flags=re.S)
                else:
                    n = o.count(e[0])
                    o = o.replace(e[0], e[1])
                d[1] += n
            return o
        if isinstance(o, list):
            return [dsub(x) for x in o]
        if isinstance(o, dict):
            return {k: dsub(v) for k, v in o.items()}
        return o

    def dump(name, obj):
        (out / "data" / name).write_text(json.dumps(dsub(obj), ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    def clean(q):
        return {k: v for k, v in q.items() if k not in ("_src", "sources")}
    for ti, tid in enumerate(html_of, 1):
        (out / "content" / f"topic-{ti:02d}.html").write_text(html_of[tid], encoding="utf-8")
        dump(f"40-checks-{tid}.json", {"questions": {qid: clean(q) for qid, q in checks[tid]}})
        zq = {}
        for i, q in enumerate(quiz[tid], 1):
            q["quiz"] = tid
            zq[f"q-{tid}-z{i}"] = clean(q)
        dump(f"50-quiz-{tid}.json", {"questions": zq})
        rq = {}
        for q in review[tid]:
            qid = f"q-r-{q['atoms'][0]}-{q['review']['stage']}"
            while qid in rq:
                qid += "b"
            rq[qid] = clean(q)
        dump(f"70-review-{tid}.json", {"questions": rq})
    width = 3 if len(exam) > 99 else 2
    dump("60-exam.json", {"questions": {f"q-x-{i:0{width}d}": clean(q) for i, q in enumerate(exam, 1)}})
    dump("10-atoms.json", {"atoms": atoms_out, "misconceptions": misc_out})
    dump("30-glossary.json", {"glossary": gl_out})
    dump("20-map.json", {"map": {"title": R.MAP_TITLE, "children": [
        {"id": f"t{ti}", "title": T["title"], "anchor": f"t{ti}", "summary": T["sum"], "children": [
            {"id": sid, "title": re.sub(r"<[^>]+>", "", S["title"]), "anchor": sid, "summary": summaries[sid]}
            for sid, S in zip(sec_of_topic[f"t{ti}"], T["sections"])]}
        for ti, T in enumerate(R.TOPICS, 1)]}})

    # ---------- 8. report
    print(f"{out.relative_to(ROOT)}: {len(html_of)} topics, {len(sec_order)} sub-topics, {len(simmap)} simulations, {len(gl_out)} terms, "
          f"{len(atoms_out)} ideas ({sum(1 for a in atoms_out if a.get('core'))} core), {len(misc_out)} misconceptions")
    for ti, tid in enumerate(html_of, 1):
        print(f"  {tid}: {words(html_of[tid])} words, {len(sec_of_topic[tid])} sub-topics, {len(re.findall('<figure', html_of[tid]))} figures, "
              f"{len(checks[tid])} checks, quiz {len(quiz[tid])} of {len(quiz_c[tid])}, review {len(review[tid])}")
    print(f"  exam pool: {len(exam)}")
    if "--subs" in sys.argv:
        for t, old, new in sub_report:
            print(f"  [{t}] - " + re.sub(r"\s+", " ", old))
            print(f"  [{t}] + " + re.sub(r"\s+", " ", new))
    unused = [d[0][1 if d[0][0] == "re" else 0] for d in dsubs if not d[1]]
    if unused:
        sys.exit("DSUBS: not found in the data: " + " | ".join(u[:60] for u in unused))
    if "--report" in sys.argv:
        print("  questions left out (they lean on an idea that is not taught here): " + "; ".join(far_q))
        print("  questions moved in from sub-topics that were not taken: " + "; ".join(moved_q))
        print("  simulations files: " + "; ".join(sim_report))
        print("  ideas kept as supporting (not core): " + ", ".join(sorted(demoted)))
        for tid in html_of:
            for q in quiz[tid]:
                print(f"  quiz {tid} {q['anchor']} {q['_src']} {q['atoms']}")


if __name__ == "__main__":
    main()
