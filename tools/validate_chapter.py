#!/usr/bin/env python3
"""Check a chapter folder for broken links between its parts and for coverage gaps.

Usage: python3 validate_chapter.py <chapter-dir>

Errors mean something on the page will not work (a term with no glossary entry, a map node pointing nowhere,
a core idea that no question tests). Warnings mean a budget from the method is off (topic too long, too few
simulations). Exit code is 1 when there are errors.

A right answer must not be recognisable by its length: it may not be 1.2 times (or more) as long as the longest wrong
option, and it may be the longest option in at most 40% of the topic quizzes, of the exam pool, of the review deck and
of the checks in the text. The reason an answer is right belongs in its "why", not in the option. Courses written before
this rule (LENGTH_RULE_SINCE) only get a warning.
"""
import json
import re
import sys
from html import unescape
from html.parser import HTMLParser
from pathlib import Path

from formula_font import SIGNS


LENGTH_RATIO = 1.2       # right option / longest wrong option
LENGTH_SLACK = 3         # characters: "2.7" against "10" is not a hint
LENGTH_SHARE = 0.4       # chance is 0.25 with four options
LENGTH_RULE_SINCE = {"space2"}  # courses older than the rule: a warning, not an error
FORMULA_LINE = 80        # letters of what a pressed letter of a formula says: one line on a computer, two on a phone


def visible(text):
    return len(re.sub(r"<[^>]+>", "", text or "").strip())


def strings(x):
    """Every text in a value read from JSON."""
    if isinstance(x, str):
        yield x
    elif isinstance(x, (dict, list)):
        for v in x.values() if isinstance(x, dict) else x:
            yield from strings(v)


def odd_signs(text):
    """The signs in the formulas of a text that their font does not have (tools/formula_font.py). Hebrew words in a formula have the font of the text."""
    inside = unescape(re.sub(r"<[^>]+>", "", "".join(re.findall(r"<math.*?</math>", text, re.S))))
    return sorted({c for c in inside if ord(c) not in SIGNS and not c.isspace() and not "\u0590" <= c <= "\u05ff"})


# the name of a misconception, a question, a term or a drawing, where a learner reads words; or what is left of a table: "| m-..."
INNER = re.compile(r"(?<![\w./-])(?:m|q|g|t\d|sum)-[a-z][a-z0-9]+(?:-[a-z0-9]+)*|^\s*\|")


def stuck(src):
    """The simulations whose time stops as soon as it runs: a loop that moves its slider with set() is taken for a hand
    (onInput, which stops the run), and the step of the slider rounds a small move away. roll() is made for this."""
    for name, body in re.findall(r"Campus\.sim\('([^']+)'(.*?)(?=Campus\.(?:sim|gloss)\('|\Z)", src, re.S):
        for loop in re.findall(r"\b(?:alive|loop)\((?:[^\n]*\n?){1,3}", body):
            back = {x for x in re.findall(r"\b(\w+)\.value \+ dt", loop) if f"{x}.roll(" not in body}
            for x in sorted(back | set(re.findall(r"\b(\w+)\.set\(", loop))):
                hand = re.search(rf"\b{x} = [\w.]+\([^\n]*?onInput: function \(\w*\) \{{([^\n]*?)\}} \}}\)", body)
                if x in back or hand and re.search(r"\b(?:run|running|held) = ", hand.group(1)) and "if (!" not in hand.group(1):
                    yield name, x


def length_hints(groups, questions):
    """[(group, message)] for right answers that can be guessed because they are the longest option."""
    out = []
    for group, ids in groups.items():
        longest = total = 0
        for qid in ids:
            q = questions.get(qid)
            if not q:
                continue
            for v in [q] + q.get("variants", []):
                if v.get("type", q.get("type")) not in ("mcq", "predict"):
                    continue
                opts = v.get("options", q.get("options", []))
                right = [visible(o.get("text")) for o in opts if o.get("correct")]
                wrong = [visible(o.get("text")) for o in opts if not o.get("correct")]
                if len(right) != 1 or not wrong:
                    continue
                total += 1
                longest += right[0] > max(wrong)
                if right[0] >= LENGTH_RATIO * max(wrong) and right[0] - max(wrong) > LENGTH_SLACK:
                    out.append((group, f"question '{qid}': the right option is {right[0]} characters and the longest wrong one {max(wrong)}; "
                                       "shorten it (the reason goes in its 'why') or fill out a wrong one"))
        if total >= 12 and longest > LENGTH_SHARE * total:
            out.append((group, f"{group}: the right option is the longest one in {longest} of {total} questions; at most {LENGTH_SHARE:.0%}"))
    return out


class Scan(HTMLParser):
    """Collects ids, references and visible text from one content file."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.terms, self.sims, self.asks, self.checks, self.guesses = [], [], [], [], [], []
        self.quizzes, self.videos, self.locked, self.sim_links = [], [], [], []
        self.external, self.text, self.classes = [], [], []
        self.pics, self.guess_states, self.tries, self._try = [], [], [], False
        self.formulas = []  # the ones whose letters can be pressed
        self.recap_items, self._in_recap, self._skip = [], 0, 0
        self.order = []  # (kind, value) in document order, for first-use checks

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = (a.get("class") or "").split()
        self.classes.extend(cls)
        if tag in ("script", "style"):
            self._skip += 1
        if "id" in a:
            self.ids.append(a["id"])
            self.order.append(("id", a["id"]))
        if "data-term" in a:
            self.terms.append(a["data-term"])
            self.order.append(("term", a["data-term"]))
        if tag == "figure" and "data-sim" in a:
            self.sims.append(a["data-sim"])
            if "data-ctl" in a:
                self.asks.append((a["data-sim"], a["data-ctl"]))
            if "data-locked-by" in a:
                self.locked.append(a["data-locked-by"])
        if tag == "a" and "sim-set" in cls:
            self.sim_links.append((a.get("data-sim"), a.get("data-state")))
        if tag == "math" and "data-f" in a:
            self.formulas.append(a["data-f"])
        if "check" in cls and "data-q" in a:
            self.checks.append(a["data-q"])
            if "guess" in cls:
                self.guesses.append(a["data-q"])
            if a.get("data-pic"):
                self.pics.append(a["data-pic"])
            if a.get("data-state"):
                self.guess_states.append((a["data-q"], a["data-state"]))
        if tag == "p":
            self._try = "try" in cls
            if self._try:
                self.tries.append("")
        if "data-quiz" in a:
            self.quizzes.append(a["data-quiz"])
        if "data-video" in a:
            self.videos.append(a["data-video"])
        for key in ("src", "poster"):
            if re.match(r"\s*(https?:)?//", a.get(key) or ""):
                self.external.append(a[key])
        if tag == "link" and re.match(r"\s*(https?:)?//", a.get("href") or ""):
            self.external.append(a["href"])
        if "recap" in cls:
            self._in_recap += 1
            self.recap_items.append(0)
        elif self._in_recap and tag == "li":
            self.recap_items[-1] += 1

    def handle_endtag(self, tag):
        if tag in ("script", "style") and self._skip:
            self._skip -= 1
        if tag == "div" and self._in_recap:
            self._in_recap -= 1
        if tag == "p":
            self._try = False

    def handle_data(self, data):
        if not self._skip:
            self.text.append(data)
        if self._try:
            self.tries[-1] += data

    def words(self):
        return len(re.findall(r"\S+", " ".join(self.text)))


def guide_errors(guide, topics, steps, used_sims, asked, photo, formulas):
    """What is wrong in the author's choices for the lesson screen (data/80-flow.json, "guide"; docs/lesson.md).
    steps: how many steps every topic has; asked: the questions in the text of every topic; photo(name): is there a photograph;
    formulas: the ones in the text whose letters can be pressed (data-f)."""
    out = []

    def seen(where, x):
        if x.get("sim") and x["sim"] not in used_sims:
            out.append(f"{where}: simulation '{x['sim']}' is not on the page")
        if x.get("pic") and not photo(x["pic"]):
            out.append(f"{where}: there is no photograph '{x['pic']}'")

    def challenge(where, t, whole):
        need = ["n", "sim", "state", "ok", "done"] + (["goal", "hints", "show"] if whole else [])
        for k in need:
            if not t.get(k):
                out.append(f"{where}: '{k}' is missing")
        seen(where, t)
        if whole and len(t.get("hints") or []) != 2:
            out.append(f"{where}: needs exactly two hints, found {len(t.get('hints') or [])}")
        if whole and t.get("state") == t.get("show"):
            out.append(f"{where}: the start is already the solution")
        for j, o in enumerate(t.get("ok") or []):
            if not o.get("t") or bool(o.get("set")) == bool(o.get("say")):
                out.append(f"{where}: goal {j + 1} needs its words (t), and either 'set' or 'say'")
            if o.get("say"):
                try:
                    re.compile(o["say"])
                except re.error as ex:
                    out.append(f"{where}: goal {j + 1}: {ex}")
            if o.get("set") and not {"is", "min", "max"} & set(o):
                out.append(f"{where}: goal {j + 1} does not say what '{o['set']}' has to be (is, min or max)")
            if o.get("with") is not None and not 0 <= o["with"] < len(t["ok"]):
                out.append(f"{where}: goal {j + 1} goes with a goal that does not exist")

    for tid, g in (guide.get("topics") or {}).items():
        if tid not in topics:
            out.append(f"guide: there is no topic '{tid}'")
            continue
        for q in g.get("ask") or []:
            if q not in asked[tid]:
                out.append(f"guide {tid}: question '{q}' is not in the text of the topic")
        if "ask" in g and not 2 <= len(g["ask"]) <= 4:
            out.append(f"guide {tid}: {len(g['ask'])} questions on the way; between two and four")
        if "take" in g and len(g["take"]) != 3:
            out.append(f"guide {tid}: {len(g['take'])} pictures for the three things to take")
        for x in g.get("take") or []:
            seen(f"guide {tid}, take", x)
        if g.get("task"):
            challenge(f"guide {tid}, task", g["task"], True)
    if guide.get("task"):
        challenge("guide, task of the chapter", guide["task"], False)
    told = guide.get("formulas") or {}
    for fid in sorted(set(told) ^ set(formulas)):
        out.append(f"formula '{fid}': " + ("it is in the guide and not in the text (data-f)" if fid in told else "the guide says nothing about its letters"))
    for fid in sorted({x for x in formulas if formulas.count(x) > 1}):
        out.append(f"formula '{fid}': the text has it more than once")
    for fid, f in told.items():
        where, sim, base, letters = f"guide, formula '{fid}'", f.get("sim"), f.get("base") or {}, f.get("letters") or {}
        sets = [x["set"] for x in letters.values() if "set" in x]      # {}: what the letter says is true at the start, so the simulation goes there
        if sim:
            seen(where, f)
        if (base or sets) and not (sim and base and any(sets)):
            out.append(f"{where}: a letter that changes something (set) needs a simulation (sim) and where it starts (base)")
        if bool(sim) != bool(sets or any(x.get("c") for x in letters.values())):
            out.append(f"{where}: a simulation (sim) and letters that change something in it or have a color of it go together")
        if not letters:
            out.append(f"{where}: its letters are missing")
        for name, x in letters.items():
            say = re.sub(r"<[^>]+>", "", f"{x.get('n', '')}: {x.get('t', '')}")
            if not x.get("n") or not x.get("t"):
                out.append(f"{where}, '{name}': needs its name (n) and what is seen (t)")
            elif len(say) > FORMULA_LINE:
                out.append(f"{where}, '{name}': {len(say)} letters; the line under the formula has room for {FORMULA_LINE}")
            if x.get("c") and x["c"] not in ("blue", "orange", "green", "violet", "rose"):
                out.append(f"{where}, '{name}': the color '{x['c']}'; blue, orange, green, violet or rose, as the drawing paints it")
            for k in sorted(set(x.get("set") or {}) - set(base)):
                out.append(f"{where}, '{name}': the start (base) does not say what '{k}' is")
    m = guide.get("map")
    if m:
        ids = [n.get("id") for n in m.get("nodes") or []]
        if not m.get("q") or not 7 <= len(ids) <= 11 or len(set(ids)) != len(ids):
            out.append("guide, map: needs a question (q) and 7 to 11 circles, each with an id of its own")
        for n in m.get("nodes") or []:
            where = f"guide, map, '{n.get('n') or n.get('id')}'"
            for k in ("n", "say", "to"):
                if not n.get(k):
                    out.append(f"{where}: '{k}' is missing")
            seen(where, n)
            if bool(n.get("pic")) == bool(n.get("num")):
                out.append(f"{where}: a circle shows a photograph (pic) or a number (num)")
            for k in ("x", "y", "mx", "my"):
                if not isinstance(n.get(k), (int, float)) or not 0 <= n[k] <= 100:
                    out.append(f"{where}: '{k}' is its place in percent, 0 to 100")
            to = re.fullmatch(r"L(\d+)/s(\d+)", n.get("to") or "")
            if not to or not 1 <= int(to[1]) <= len(topics) or not 1 <= int(to[2]) <= steps[topics[int(to[1]) - 1]]:
                out.append(f"{where}: '{n.get('to')}' is not a step of the chapter")
        holes = sum(1 for n in m.get("nodes") or [] if n.get("hole"))
        if not 4 <= holes <= 7:
            out.append(f"guide, map: {holes} circles for the learner to complete; between four and seven")
        for l in m.get("links") or []:
            if l.get("a") not in ids or l.get("b") not in ids or not l.get("t"):
                out.append(f"guide, map: the line {l} needs two circles of the map and its words (t)")
        for i in sorted(set(ids) - {l.get(k) for l in m.get("links") or [] for k in ("a", "b")}):
            out.append(f"guide, map: no line reaches '{i}'")
    return out


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    ch = Path(sys.argv[1]).resolve()
    errors, warns = [], []
    E, W = errors.append, warns.append

    try:
        data = json.loads((ch / "chapter.json").read_text(encoding="utf-8"))
    except Exception as ex:  # noqa: BLE001
        sys.exit(f"chapter.json cannot be read: {ex}")

    meta = data.get("meta", {})
    for key in ("id", "title", "guiding_question"):
        if not meta.get(key):
            E(f"chapter.json: meta.{key} is missing")
    for key in ("map", "glossary", "questions", "quizzes", "exam", "review", "atoms"):
        if key not in data:
            E(f"chapter.json: '{key}' is missing")

    questions = data.get("questions", {})
    glossary = {g.get("id"): g for g in data.get("glossary", [])}
    quizzes = data.get("quizzes", {})
    exam = data.get("exam", {})
    review = data.get("review", {})
    schedule = review.get("schedule", [3, 7, 14, 30])

    # ---- scan content ----
    scans = {}
    for f in sorted((ch / "content").glob("*.html")):
        s = Scan()
        s.feed(f.read_text(encoding="utf-8"))
        scans[f.name] = s
    if not scans:
        E("content/ has no .html files")
    all_ids = [i for s in scans.values() for i in s.ids]
    idset = set(all_ids)
    for i in sorted({i for i in all_ids if all_ids.count(i) > 1}):
        E(f"content: id '{i}' appears more than once")
    for name, s in scans.items():
        for url in s.external:
            E(f"{name}: loads an external resource ({url}); the page must work with no network")

    # ---- formulas ----
    for name, text in [(f.name, f.read_text(encoding="utf-8")) for f in sorted((ch / "content").glob("*.html"))] + [("chapter.json", "\n".join(strings(data)))]:
        for c in odd_signs(text):
            E(f"{name}: the sign {c} (U+{ord(c):04X}) in a formula is not in the font of the formulas; add it to tools/formula_font.py and make the font again")

    # ---- sims ----
    sims_src = "\n".join(f.read_text(encoding="utf-8") for f in sorted((ch / "sims").glob("*.js"))) if (ch / "sims").exists() else ""
    sim_defs = set(re.findall(r"Campus\.sim\(\s*['\"]([^'\"]+)['\"]", sims_src))
    gloss_defs = set(re.findall(r"Campus\.gloss\(\s*['\"]([^'\"]+)['\"]", sims_src))
    for bad in ("fetch(", "XMLHttpRequest", "importScripts(", "http://", "https://"):
        if bad in sims_src:
            E(f"sims: contains '{bad}'; simulations must not make network requests or load libraries")
    for sim, x in stuck(sims_src):
        E(f"sims: the time of '{sim}' stops as soon as it runs; a loop moves its slider with {x}.roll(value), not with {x}.set(value)")
    used_sims = [x for s in scans.values() for x in s.sims]
    for name, s in scans.items():
        for sim in s.sims:
            if sim not in sim_defs:
                E(f"{name}: figure data-sim='{sim}' has no Campus.sim('{sim}', ...) in sims/")
        for sim, ctl in s.asks:      # which of its controls stands beside the text ("*": a button that opens it with all of them); that it is seen there: tools/e2e_sims.mjs
            if ctl != "*" and f"'{ctl}'" not in sims_src:
                E(f"{name}: figure data-sim='{sim}' has data-ctl='{ctl}', and no control of the simulations is called so")
        for sim, state in s.sim_links:
            if sim not in used_sims:
                E(f"{name}: sim-set link points to simulation '{sim}' that is not on the page")
            try:
                json.loads(state or "")
            except Exception:  # noqa: BLE001
                E(f"{name}: sim-set link for '{sim}' has data-state that is not valid JSON")
    for sim in sorted(sim_defs - set(used_sims)):
        W(f"sims: '{sim}' is registered but not placed in the content")

    # ---- map ----
    def walk(nodes, depth=1):
        for n in nodes or []:
            yield n, depth
            yield from walk(n.get("children"), depth + 1)

    topics = [n.get("id") for n in data.get("map", {}).get("children", [])]
    for n, depth in walk(data.get("map", {}).get("children")):
        if n.get("anchor") not in idset:
            E(f"map: node '{n.get('title')}' points to anchor '{n.get('anchor')}' that is not in the content")
        summ = n.get("summary", "")
        if not summ:
            W(f"map: node '{n.get('title')}' has no summary for the hover box")
        elif len(summ.split()) > 40:
            W(f"map: summary of '{n.get('title')}' is {len(summ.split())} words; keep it under 40")
        if depth > 3:
            W(f"map: node '{n.get('title')}' is at depth {depth}; the tree should stay within 3 levels")
    if not 3 <= len(topics) <= 6:
        W(f"map: {len(topics)} topics; the method aims for 3-6")

    # ---- glossary ----
    marked = [t for s in scans.values() for t in s.terms]
    for name, s in scans.items():
        for t in s.terms:
            if t not in glossary:
                E(f"{name}: term '{t}' is marked in the text but has no glossary entry")
    order = [x for name in sorted(scans, key=lambda n: (n != "opening.html", n == "summary.html", n)) for x in scans[name].order]
    pos = {}
    for i, (kind, value) in enumerate(order):
        pos.setdefault((kind, value), i)
    for gid, g in glossary.items():
        for key in ("he", "short", "anchor"):
            if not g.get(key):
                E(f"glossary: '{gid}' is missing '{key}'")
        if g.get("anchor") and g["anchor"] not in idset:
            E(f"glossary: '{gid}' points to anchor '{g['anchor']}' that is not in the content")
        if g.get("viz") and g["viz"] not in gloss_defs:
            E(f"glossary: '{gid}' names visual '{g['viz']}' with no Campus.gloss('{g['viz']}', ...) in sims/")
        if gid not in marked:
            W(f"glossary: '{gid}' is never marked in the text")
        if len((g.get("short") or "").split()) > 30:
            W(f"glossary: short definition of '{gid}' is over 30 words; it has to fit a hover box")
        if g.get("type") == "formula" and not g.get("formula"):
            E(f"glossary: '{gid}' has type 'formula' but no formula")
        for r in g.get("related", []):
            if r not in glossary:
                E(f"glossary: '{gid}' lists related term '{r}' that does not exist")

    # ---- questions ----
    placed_checks = [q for s in scans.values() for q in s.checks]
    credits = json.loads((ch / "img" / "credits.json").read_text(encoding="utf-8")) if (ch / "img" / "credits.json").is_file() else {}
    for qid, q in questions.items():
        kind = q.get("type", "mcq")
        for v in [q] + list(q.get("variants", [])):
            vt = v.get("type", kind)
            if not v.get("prompt"):
                E(f"question '{qid}': a variant has no prompt")
            for text in [v.get("prompt"), v.get("explanation")] + [x for o in v.get("options", []) for x in (o.get("text"), o.get("why"))]:
                mark = INNER.search(re.sub(r"<[^>]+>", "", text or ""))
                if mark:
                    E(f"question '{qid}': a learner reads '{mark.group(0)}', a name that only the files know: {text[:60]}")
            if vt in ("mcq", "predict"):
                opts = v.get("options", q.get("options", []))
                right = [o for o in opts if o.get("correct")]
                if vt == "mcq":
                    if len(right) != 1:
                        E(f"question '{qid}': needs exactly one correct option, found {len(right)}")
                    if len(opts) < 3:
                        E(f"question '{qid}': needs at least 3 options")
                    elif len(opts) != 4:
                        W(f"question '{qid}': {len(opts)} options; the method uses 4")
                    for o in opts:
                        if not o.get("correct") and not o.get("why"):
                            W(f"question '{qid}': option '{o.get('text', '')[:30]}' has no 'why' feedback")
                elif len(opts) < 2:
                    E(f"question '{qid}': a prediction needs at least 2 options")
            elif vt == "numeric" and "answer" not in v and "answer" not in q:
                E(f"question '{qid}': numeric question without 'answer'")
            elif vt == "open" and not (v.get("model") or q.get("model")):
                E(f"question '{qid}': open question without a model answer")
        if kind != "predict" and not q.get("explanation"):
            E(f"question '{qid}': no explanation")
        if q.get("anchor") and q["anchor"] not in idset:
            E(f"question '{qid}': anchor '{q['anchor']}' is not in the content")
        if not q.get("anchor"):
            W(f"question '{qid}': no anchor, so a wrong answer cannot link back to the explanation")
        if kind != "predict" and not q.get("atoms"):
            W(f"question '{qid}': not linked to any knowledge atom")

    for name, s in scans.items():
        for qid in s.checks:
            if qid not in questions:
                E(f"{name}: check '{qid}' is not in chapter.json questions")
            elif (questions[qid].get("type") == "predict") != (qid in s.guesses):
                E(f"{name}: '{qid}': a question of type predict stands in <div class=\"check guess\">, and only it; without the mark the campus may drop it")
        for pic in s.pics:                          # the photograph a guess is asked on
            if not (ch / "img" / f"{pic}.webp").is_file():
                E(f"{name}: the photograph img/{pic}.webp is not in the folder of the chapter")
        for qid, st in s.guess_states:              # the state in which the answer to a guess is seen
            try:
                ok = isinstance(json.loads(st), dict) and json.loads(st)
            except ValueError:
                ok = False
            if not ok:
                E(f"{name}: '{qid}': data-state of a guess is not a JSON object with a value")
        for t in s.tries:
            if len(t.split()) > 18:
                W(f"{name}: a line to try has {len(t.split())} words; the method uses up to 15: '{t.strip()[:50]}'")
        for qid in s.locked:
            if qid not in placed_checks:
                E(f"{name}: a simulation is locked by '{qid}' but that question is not placed as a check")
        for z in s.quizzes:
            if z not in quizzes:
                E(f"{name}: quiz '{z}' is not in chapter.json quizzes")
        for v in s.videos:
            if v not in data.get("videos", {}):
                E(f"{name}: video '{v}' is not in chapter.json videos")
    for zid, z in quizzes.items():
        for qid in z.get("questions", []):
            if qid not in questions:
                E(f"quiz '{zid}': question '{qid}' does not exist")
        if not 6 <= len(z.get("questions", [])) <= 8:
            W(f"quiz '{zid}': {len(z.get('questions', []))} questions; the method uses 6-8")
    pool = exam.get("pool", [])
    for qid in pool:
        if qid not in questions:
            E(f"exam: question '{qid}' does not exist")
    if exam and len(pool) < 2 * exam.get("count", 0):
        W(f"exam: pool has {len(pool)} questions for an exam of {exam.get('count')}; aim for at least twice as many so retakes differ")
    for qid in review.get("items", []):
        if qid not in questions:
            E(f"review: item '{qid}' does not exist")
        else:
            st = (questions[qid].get("review") or {}).get("stage")
            if st not in range(1, len(schedule) + 1):
                E(f"review: item '{qid}' needs review.stage between 1 and {len(schedule)}")

    # ---- right answers that give themselves away by their length ----
    hints = length_hints({
        "checks in the text": [q for s in scans.values() for q in s.checks],
        "topic quizzes": [q for z in quizzes.values() for q in z.get("questions", [])],
        "exam pool": pool,
        "review deck": review.get("items", []),
    }, questions)
    if ch.parent.parent.name in LENGTH_RULE_SINCE:
        if hints:
            W(f"answer length: {len(hints)} hints; the right option is often the longest one (the course is older than this rule)")
    else:
        for _, m in hints:
            E(m)

    # ---- the photographs of the lesson: where each is from, who took it, and what stands under it ----
    for f in sorted((ch / "img").glob("*.webp")):
        if not f.stem.endswith("-depth"):
            c = credits.get(f.stem) or {}
            for k in ("say", "source", "id", "by"):
                if not c.get(k):
                    E(f"the photograph '{f.stem}' has no '{k}' in img/credits.json")
            if len(c.get("say", "")) > 125:
                W(f"the line of the photograph '{f.stem}' has {len(c['say'])} letters; there is room for about 120 under it")

    # ---- the author's choices for the lesson screen ----
    if data.get("guide"):
        def photo(name):
            of, _, n = name.rpartition("/")
            return ((ch.parent / of if of else ch) / "img" / f"{n}.webp").is_file()
        steps = {n.get("id"): len(n.get("children") or []) for n in data.get("map", {}).get("children", [])}
        asked = {t: next((s.checks for name, s in scans.items() if name == f"topic-{int(t[1:]):02d}.html"), []) for t in topics}
        for m in guide_errors(data["guide"], topics, steps, set(used_sims), asked, photo, [f for s in scans.values() for f in s.formulas]):
            E(m)

    # ---- coverage of core atoms ----
    def atoms_of(ids):
        return {a for qid in ids if qid in questions for a in questions[qid].get("atoms", [])}

    quiz_atoms = atoms_of(q for z in quizzes.values() for q in z.get("questions", []))
    exam_atoms = atoms_of(pool)
    stage_atoms = {}
    for qid in review.get("items", []):
        q = questions.get(qid, {})
        for a in q.get("atoms", []):
            stage_atoms.setdefault(a, set()).add((q.get("review") or {}).get("stage"))
    atom_ids = {a.get("id") for a in data.get("atoms", [])}
    for qid, q in questions.items():
        for a in q.get("atoms", []):
            if a not in atom_ids:
                E(f"question '{qid}': atom '{a}' is not in chapter.json atoms")
    core = [a for a in data.get("atoms", []) if a.get("core")]
    for a in core:
        aid = a["id"]
        if aid not in quiz_atoms:
            E(f"coverage: core atom '{aid}' is not tested in any topic quiz")
        if aid not in exam_atoms:
            E(f"coverage: core atom '{aid}' is not in the exam pool")
        missing = set(range(1, len(schedule) + 1)) - stage_atoms.get(aid, set())
        if missing:
            E(f"coverage: core atom '{aid}' has no review item for stage(s) {sorted(missing)}")
    if core and not 8 <= len(core) <= 24:
        W(f"atoms: {len(core)} core atoms; the method aims for 12-20 per chapter")

    # ---- per-topic budgets ----
    for name, s in scans.items():
        if not name.startswith("topic-"):
            continue
        w = s.words()
        if not 900 <= w <= 2300:
            W(f"{name}: {w} words; the method aims for 1,200-2,000 per topic")
        if not 3 <= len(s.sims) <= 6:
            W(f"{name}: {len(s.sims)} simulations; the method aims for 3-6 per topic")
        n_checks = len([q for q in s.checks if questions.get(q, {}).get("type") != "predict"])
        if not 2 <= n_checks <= 4:
            W(f"{name}: {n_checks} understanding checks; the method aims for 2-4 per topic")
        for part, label in (("recap", "recap"), ("recall", "try-from-memory block"), ("quiz", "topic quiz"), ("video", "summary video")):
            if part not in s.classes:
                W(f"{name}: no {label}")
        for n in s.recap_items:
            if n != 3:
                W(f"{name}: recap has {n} points; it should have exactly 3")

    # ---- term used before it is explained ----
    for gid, g in glossary.items():
        first_use, explained = pos.get(("term", gid)), pos.get(("id", g.get("anchor")))
        if first_use is not None and explained is not None and first_use < explained:
            W(f"glossary: '{gid}' is marked in the text before the section that explains it ('{g.get('anchor')}')")

    print(f"chapter: {meta.get('title', '?')}  |  topics {len(topics)}  questions {len(questions)}  glossary {len(glossary)}  sims {len(sim_defs)}  core atoms {len(core)}")
    for m in errors:
        print("ERROR  ", m)
    for m in warns:
        print("warning", m)
    print(f"{len(errors)} errors, {len(warns)} warnings")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
