#!/usr/bin/env python3
"""The lessons of the campus, cut into short steps and short moments, from the campus packs.

A topic is written as one page. A learner meets it in steps of about three minutes (a part here, a section in the chapter),
and inside a step in moments: a few lines, and the picture that belongs to them. Nothing is written again here. The text,
the simulations, the links that set them and the questions are the ones of the chapter, in their order; this only finds
where one moment ends and the next begins, and which picture each moment talks about.

  <out>/lessons/<course>/<pack id>.json   {id, open: {q, m}, topics: {<lesson id>: {q, parts: [...], end: [moments], quiz, task}}, sum: [{n, m}], src, map, task, formulas}

  open    the opening of the chapter: q the question that the chapter answers, m its moments
  topic   q the question that the topic answers, parts, and end: what closes it (take, recall, next)
  part    {n: its name, sec: its number in the topic (the place saved in the learner's record), min, m: [moments]}
  sum     the summary of the chapter in its sections (the first has no name), src the list of sources (html)
  moment  {k: kind, h: html, v: the simulation beside it (its id; absent = the photograph of the course), s: the state its
           text speaks about, w: words}
          kinds: say     a few lines of the text (with the formula they lead to, when there is one)
                 try     one line that sends the hand to the simulation above it
                 list    a list, table   a table, note   a remark with a name of its own (h starts with its label)
                 think   a question to stop on, without an answer to mark
                 more    an optional closer look, closed until it is asked for (n: its name)
                 work    a worked example
                 ask     a question of the chapter (q: "check:<sec>")
                 guess   the question that opens a step (q: "guess:<n>"). pic: its photograph; v and s: the simulation that
                         answers it and the state in which the answer is seen, when a simulation follows it (without s it stands as it opens)
                 take    the three things to take from the topic, recall  the questions to answer from memory
                 next    the last line, which leads to the next topic
          x: 1    on an ask or a guess: the learner is not stopped by it on the way (chosen()). A guess is then only the question
                  that opens the step, and an ask waits with the other questions at the end of the topic
          see     on take: what is seen beside each of its lines, {v, s} or {pic}
  quiz    the short quiz of the topic: {pass, forms: [[question ids]]}, five questions of the chapter's own forms (quizzes())
  task    the challenge of the topic, and map and the second task those of the chapter: as their author wrote them (guide_of() in
          tools/build_hub_apollo.py, docs/lesson.md)
  formulas  what the letters of a formula say and change when they are pressed, from the same place: {<data-f of the formula>: {sim, base, letters}}
  caps    what stands under every simulation, and photos under every photograph: {address: [what is seen in it, who took it]}

The build fails if a word of the text is lost on the way (check()).

Usage: python3 tools/build_lessons.py --packs dist/hub/packs --out dist/maslul     (tools/build_web.sh runs it)
       ... --stats    prints what came out: words in a moment, moments in a part, parts in a topic
"""
import argparse
import html
import json
import re
from pathlib import Path

TOK = re.compile(r"<[^>]+>|[^<]+")
VOID = {"br", "img", "hr", "wbr", "input", "source"}
ASK, QUIZ = 4, 5                     # questions on the way through a topic at most, and in the short quiz that closes it
LONG, FULL, SHORT = 44, 34, 9        # words: a moment never passes LONG when it can be cut, is closed from FULL on, and is not left alone under SHORT


def plain(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s or ""))).strip()


def words(s):
    """How much there is to read: a formula in the line counts as two words."""
    s = re.sub(r"<math\b.*?</math>", " x x ", s or "", flags=re.S)
    return len(plain(s).split())


def sentences(inner):
    """The sentences of a paragraph, each with its own markup whole. A cut is made only outside every tag."""
    out, cur, depth, last = [], "", 0, ""
    for t in TOK.findall(inner):
        if t.startswith("<"):
            name = re.match(r"</?\s*([a-zA-Z0-9]+)", t)
            name = name.group(1).lower() if name else ""
            if t.startswith("</"):
                depth = max(0, depth - 1)
            elif name not in VOID and not t.endswith("/>"):
                depth += 1
            cur += t
            continue
        if depth:
            cur += t
            last = t.rstrip()[-1:] or last
            continue
        at = 0
        for m in re.finditer(r"\s+", t):
            before = (t[at:m.start()] or "").rstrip('"״”)\u2069')
            end = before[-1:] if before else (last if m.start() == at else "")
            if end and end in ".?!" and not re.search(r"(?:^|\s)[\u05d0-\u05ea]\.$|\d\.$" if m.end() < len(t) and t[m.end()].isdigit() else r"(?!)", before):
                cur += t[at:m.start()]
                out.append(cur.strip())
                cur, at = "", m.end()
        cur += t[at:]
        last = t.rstrip()[-1:] or last
    if cur.strip():
        out.append(cur.strip())
    return [x for x in out if plain(x) or "<" in x]


def cut(inner):
    """A paragraph -> its moments: whole sentences, together as long as they stay short."""
    out = []
    for s in sentences(inner):
        n = words(s)
        if out and (out[-1][1] + n <= FULL or out[-1][1] < SHORT or (n < SHORT and out[-1][1] + n <= LONG + 6)):
            out[-1][0] += " " + s
            out[-1][1] += n
        else:
            out.append([s, n])
    if len(out) > 1 and out[-1][1] < SHORT:
        s, n = out.pop()
        out[-1][0] += " " + s
        out[-1][1] += n
    return out


STATE = re.compile(r'<a class="apx-set"[^>]*data-sim="([^"]+)"[^>]*data-state="([^"]*)"')
POINTS = re.compile(r"הדגמה|סימולציה|בתמונה|באיור|בתרשים|המחוון|גררו|גרור|הזיזו|הזז|לחצו על|לחץ על")


def state_of(h):
    """The picture and the state that a moment speaks about: the first link in it that sets a simulation."""
    m = STATE.search(h)
    if not m:
        return None, None
    try:
        return m.group(1), json.loads(html.unescape(m.group(2)))
    except ValueError:
        return m.group(1), None


def moments(blocks):
    """The blocks of one part -> its moments, each with the simulation beside it."""
    out, shown = [], None                 # shown: the simulation that stands now
    guess = None                          # a guess that waits for the simulation that answers it, then for the state of the answer
    waiting = []                          # moments whose picture is not known yet: they may belong to the simulation that comes next

    def put(m, wait=True):
        out.append(m)
        if wait:
            waiting.append(m)

    def settle(sim, last_only):
        """The simulation has come: the moments that lead to it get it. A moment that belongs to the one before keeps it."""
        nonlocal waiting
        for i, m in enumerate(waiting):
            near = i == len(waiting) - 1 or (i == len(waiting) - 2 and POINTS.search(plain(m.get("h", ""))))
            m["v"] = sim if (not last_only or near) else m["v"]
        waiting = []

    for b in blocks:
        t = b["t"]
        if t == "h":
            if not b.get("sec"):
                put({"k": "say", "h": f'<p><b>{html.escape(b["text"], quote=False)}</b></p>', "w": words(b["text"]), "v": shown})
            continue
        if t in ("check", "guess"):
            if t == "check":
                out.append({"k": "ask", "q": f'check:{b["sec"]}', "v": shown})
                guess = None
            else:
                guess = {"k": "guess", "q": f'guess:{b["n"]}'}
                if b.get("pic"):
                    guess["pic"] = b["pic"]
                if b.get("state"):
                    guess["s"] = b["state"]
                out.append(guess)
            waiting = []                  # what stood before a question does not wait for the simulation after it
            continue
        h = b["html"]
        cls = re.match(r'\s*<(\w+)(?: class="([^"]*)")?', h)
        tag, c = cls.group(1), (cls.group(2) or "").split()
        if tag == "figure":
            sim = re.search(r'data-sim="([^"]+)"', h).group(1)
            settle(sim, shown is not None)
            shown = sim
            if guess:
                if guess.get("v"):
                    guess = None          # a second simulation: the first one answered
                else:
                    guess["v"] = sim
            continue
        if tag == "p":
            inner = re.sub(r"^\s*<p[^>]*>|</p>\s*$", "", h)
            if "x-next" in c:
                out.append({"k": "next", "h": inner, "w": words(inner)})
                continue
            if "x-lead" in c:
                continue                  # the question of the topic is its title
            if "x-try" in c:
                out.append({"k": "try", "h": f'<p class="x-try">{inner}</p>', "w": words(inner), "v": shown})
                continue
            for s, n in cut(inner):
                sim, st = state_of(s)
                m = {"k": "say", "h": f"<p>{s}</p>", "w": n, "v": shown}
                if st is not None:
                    m["s"] = st
                    if guess and guess.get("v") == sim:      # the first state that the text sets is the answer to the guess, unless the guess names its own
                        then = out[next(i for i, x in enumerate(out) if x is guess) + 1:]
                        if not then or then[0]["k"] == "try":      # a chapter without try lines goes on to tell what the simulation shows when it opens: there it counts only in the first words
                            guess.setdefault("s", st)
                        guess = None
                if sim and sim != shown:
                    m["on"] = sim         # it speaks about a simulation that stands elsewhere in the topic
                put(m)
            continue
        if "xeq" in c:                    # a formula belongs to the lines that lead to it
            if out and out[-1]["k"] == "say":
                out[-1]["h"] += h
            else:
                put({"k": "say", "h": h, "w": 2, "v": shown})
            continue
        if "xdeep" in c:
            n = re.search(r"<summary>(.*?)</summary>", h, re.S)
            body = re.sub(r"^\s*<details[^>]*>\s*<summary>.*?</summary>|</details>\s*$", "", h, flags=re.S)
            out.append({"k": "more", "n": re.sub(r"^העמקה:\s*", "", plain(n.group(1)) if n else "העמקה"), "h": body, "w": 0, "v": shown})
            continue
        kind = ("take" if "x-recap" in c else "recall" if "x-recall" in c else "work" if "xworked" in c else "think" if "x-pause" in c
                else "note" if "xaside" in c or "xstop" in c else "list" if "xlist" in c else "table" if "xtblw" in c else None)
        if kind is None:
            raise SystemExit(f"build_lessons: a block it does not know: {h[:120]}")
        m = {"k": kind, "h": h, "w": words(h), "v": shown}
        sim, st = state_of(h)
        if st is not None:
            m["s"] = st
        if sim and sim != shown:
            m["on"] = sim
        put(m, kind in ("list", "table", "note", "think"))
    for m in out:
        if not m.get("v"):
            m.pop("v", None)
    return out


def minutes(ms):
    sims = len({m["v"] for m in ms if m.get("v")})
    return max(1, round(sum(m.get("w", 0) for m in ms) / 160 + sims * 1.25 + 0.5 * sum(m["k"] in ("ask", "guess") and not m.get("x") for m in ms)))


def lead(bl):
    """The line under a title that says what will be answered, without a full stop at its end."""
    return next((re.sub(r"\.$", "", plain(b["html"])) for b in bl if b["t"] == "html" and "x-lead" in b["html"][:30]), "")


def ends(pk):
    """The opening of the chapter and its summary, which the pack keeps in the first and in the last topic: screens of their own."""
    Ls, op, su = pk.get("lessons") or [], [], []
    if not Ls:
        return op, su
    a, z = ((L.get("deep") or {}).get("blocks") or [] for L in (Ls[0], Ls[-1]))
    i = next((i for i, b in enumerate(a) if b["t"] == "h" and not b.get("sec") and b["text"] == Ls[0]["n"]), 0)
    j = next((i for i, b in enumerate(z) if b["t"] == "h" and not b.get("sec") and b["text"] == "סיכום הפרק"), len(z))
    op = a[:i]
    return (op[1:] if op and op[0]["t"] == "h" else op), z[j + 1:]      # its heading, "על מה הפרק", says nothing that the screen does not


def summary(where, bl):
    """The summary in its sections: the first has no name, then what the learner makes, and last the sources."""
    secs, src = [{"n": "", "b": []}], ""
    for b in bl:
        if b["t"] == "h":
            secs.append({"n": b["text"], "b": []})
        else:
            secs[-1]["b"].append(b)
    out = []
    for x in secs:
        if x["n"] == "מקורות להעמקה":
            src = "".join(b["html"] for b in x["b"])
        elif x["b"]:
            out.append({"n": x["n"], "q": lead(x["b"]), "m": moments(x["b"])})
            check(f"{where} {x['n']}", out[-1]["m"], x["b"])
    return out, src


def topic(pk, L, first, last):
    """The steps of one topic."""
    bl = list((L.get("deep") or {}).get("blocks") or [])
    if first:
        for i, b in enumerate(bl):
            if b["t"] == "h" and not b.get("sec") and b["text"] == L["n"]:
                bl = bl[i + 1:]
                break
    if last:
        for i, b in enumerate(bl):
            if b["t"] == "h" and not b.get("sec") and b["text"] == "סיכום הפרק":
                bl = bl[:i]
                break
    n = 0
    for b in bl:
        if b["t"] == "guess":
            b["n"] = n
            n += 1
    heads = [i for i, b in enumerate(bl) if b["t"] == "h" and b.get("sec")]
    parts, tail = [], []
    for k, i in enumerate(heads):
        seg = bl[i + 1:heads[k + 1] if k + 1 < len(heads) else len(bl)]
        if k == 0:
            seg = bl[:i] + seg
        if k == len(heads) - 1:           # what closes the topic is not a part of its last idea
            j = next((x for x, b in enumerate(seg) if b["t"] == "html" and re.search(r'class="xbox x-re(cap|call)"|class="xp x-next"', b["html"][:60])), len(seg))
            seg, tail = seg[:j], seg[j:]
            seg += [b for b in tail if b["t"] in ("check", "guess")]      # a question written under the closing box asks about the last idea
            tail = [b for b in tail if b["t"] not in ("check", "guess")]
        parts.append({"n": bl[i]["text"], "sec": k + 1, "min": 0, "m": moments(seg)})
    own = ((pk.get("guide") or {}).get("topics") or {}).get(L["id"]) or {}
    chosen(pk, L, bl, parts, own.get("ask"))
    for p in parts:
        p["min"] = minutes(p["m"])
    out = {"q": lead(bl), "parts": parts, "end": moments(tail)}
    for m in out["end"]:
        if m["k"] == "take":
            m["see"] = own.get("take") or beside(m["h"], parts)
            if own.get("take"):
                m["see"] = [{**({"v": x["sim"]} if "sim" in x else {}), **({"s": x["state"]} if "state" in x else {}), **({"pic": x["pic"]} if "pic" in x else {})} for x in m["see"]]
    if own.get("task"):
        out["task"] = own["task"]
    return out, bl


def chosen(pk, L, bl, parts, want):
    """The questions that stop the learner on the way: two to four in a topic, and never two in one step (the user, 2026-12-23).
    The author's choice, or else in every step the question that teaches most there: a guess that a simulation answers, then
    a question to choose from, then the others; guesses and questions in turn, spread over the topic."""
    ids = [b["q"]["id"] for b in bl if b["t"] == "guess"]
    checks = {x["id"]: x["check"] for x in pk.get("sections") or [] if x.get("check")}
    rows = [(k, m, ids[int(m["q"][6:])] if m["k"] == "guess" else (checks.get(m["q"][6:]) or {}).get("id")) for k, p in enumerate(parts) for m in p["m"] if m["k"] in ("ask", "guess")]
    if want:
        lost = set(want) - {i for _, _, i in rows}
        if lost:
            raise SystemExit(f"build_lessons: {pk['id']}/{L['id']}: guide.ask names questions that are not in the topic: {', '.join(sorted(lost))}")
        keep = {i for i in want}
    else:
        best, last = {}, ""
        for k in sorted({k for k, _, _ in rows}):
            def worth(m):
                w = (3 if m.get("v") else 1) if m["k"] == "guess" else 2 if (checks.get(m["q"][6:]) or {}).get("type") == "mcq" else 1
                return w + (1.5 if m["k"] != last else 0)
            best[k] = max(((m, i) for j, m, i in rows if j == k), key=lambda x: worth(x[0]))
            last = best[k][0]["k"]
        ks = sorted(best)
        if len(ks) > ASK:
            ks = [ks[round(j * (len(ks) - 1) / (ASK - 1))] for j in range(ASK)]
        keep = {best[k][1] for k in ks}
    for _, m, i in rows:
        if i not in keep:
            m["x"] = 1


def beside(h, parts):
    """What is seen beside each line of "what to take": the simulation, in the state, of the moment that says the same thing."""
    say = [m for p in parts for m in p["m"] if m.get("v") and m["k"] in ("say", "try", "work", "list", "note")]
    bag = lambda s: {w for w in re.findall(r"[\u05d0-\u05ea]{3,}|\d[\d.,]*", plain(s))}
    sim = lambda m: m.get("on") or m["v"]                       # the simulation that its state belongs to
    bags, df = [bag(m.get("h", "")) for m in say], {}
    for b in bags:
        for w in b:
            df[w] = df.get(w, 0) + 1
    out, used = [], set()
    for li in re.findall(r"<li>(.*?)</li>", h, re.S):
        mine = bag(li)
        score = [sum(1 / df[w] for w in mine & b) - (0.6 if sim(m) in used else 0) for m, b in zip(say, bags)]
        i = max(range(len(say)), key=lambda j: score[j]) if say else -1
        if i < 0 or score[i] <= 0:
            out.append({})
            continue
        used.add(sim(say[i]))
        out.append({"v": sim(say[i]), **({"s": say[i]["s"]} if say[i].get("s") else {})})
    return out


def quizzes(pk, ts):
    """The short quiz of every topic: five questions out of the forms that the chapter has for it, one from a step, and first
    from the steps that asked nothing on the way. From the second topic on, one of the five comes back from an earlier
    topic: what was learned is met again after a while, and beside other things (the learning method, docs/lesson.md)."""
    Ls, left = pk.get("lessons") or [], {}
    for i, L in enumerate(Ls):
        T, forms, out = ts[L["id"]], (L.get("test") or {}).get("forms") or [], []
        asked = {p["sec"] for p in T["parts"] for m in p["m"] if m["k"] in ("ask", "guess") and not m.get("x")}
        step = lambda q: int((re.search(r"-s(\d+)$", q.get("sec") or "") or [0, 0])[1])
        spare = []
        for f, form in enumerate(forms):
            back = None
            if i:
                for n in range(i):            # the earlier topics take turns; one that has no question left gives way to the next
                    j = (i * (i - 1) // 2 + f + n) % i
                    back = next((q for q in left.get(j, []) if q["type"] == "mcq"), None)
                    if back:
                        left[j].remove(back)
                        break
            k = min(len(form), QUIZ - (1 if back else 0))
            by, got = {}, []
            for q in form:
                by.setdefault(step(q), []).append(q)
            order = sorted(by, key=lambda s: (s in asked, s))
            while len(got) < k:
                for s in order:
                    if by[s] and len(got) < k:
                        got.append(by[s].pop(0))
            if not any(q["type"] != "mcq" for q in got):      # something to work out, when the form has it
                num = next((q for q in form if q["type"] != "mcq"), None)
                if num:
                    same = next((q for q in got if step(q) == step(num)), None) or max(got, key=lambda q: step(q) in asked)
                    got[got.index(same)] = num
            spare += [q for q in form if q not in got]
            out.append([q["id"] for q in form if q in got] + ([back["id"]] if back else []))
        left[i] = spare[::-1]                 # from the later form first: the learner met the first one
        if out:
            T["quiz"] = {"pass": max(1, round(0.8 * len(out[0]))), "forms": out}


def quiz_tries(pk):
    """Which try of the short quiz of its topic asks a question first: {question: 0, 1 ...}. A question of the chapter's forms that is
    not here is never asked in them (tools/big_exams.py)."""
    Ls, ts, out = pk.get("lessons") or [], {}, {}
    for i, L in enumerate(Ls):
        ts[L["id"]] = topic(pk, L, i == 0, i == len(Ls) - 1)[0]
    quizzes(pk, ts)
    for t in ts.values():
        for n, form in enumerate((t.get("quiz") or {}).get("forms") or []):
            for q in form:
                out[q] = min(n, out.get(q, n))
    return out


def film_minutes(v):
    """The length of a film of the pack ("3:23"), in minutes; 0 when it is not there."""
    m = re.match(r"(\d+):(\d\d)$", (v or {}).get("length") or "") if (v or {}).get("file") else None
    return int(m[1]) + int(m[2]) / 60 if m else 0


def fast_minutes(pk):
    """How long the fast track of a chapter takes (shortWay() in maslul/lesson.js): for every topic its film and what to take from
    it, or with no film its steps in a line each; and at its end ("sum") the film and the words that sum up the chapter."""
    Ls, out = pk.get("lessons") or [], {}
    films = {v["id"]: v for v in pk.get("videos") or []}
    line = {x["id"]: x.get("short") or "" for x in pk.get("sections") or []}
    read = lambda ms: sum(m.get("w", 0) for m in ms) / 160
    for i, L in enumerate(Ls):
        t, _ = topic(pk, L, i == 0, i == len(Ls) - 1)
        film = film_minutes(films.get((L.get("video") or {}).get("id")))
        out[L["id"]] = film + read([m for m in t["end"] if m["k"] == "take"]) + (0 if film else sum(len(line.get(x, "").split()) + 4 for x in L.get("sections") or []) / 160)
    parts, _ = summary(pk["id"] + "/sum", ends(pk)[1])
    out["sum"] = film_minutes((pk.get("stageVideos") or {}).get("sum")) + read([m for x in parts if not x.get("n") for m in x["m"]])
    return out


def topic_minutes(pk):
    """How long each topic of a chapter takes: its film, its parts and its short quiz. The one number of minutes on every
    screen of the campus (tools/build_maslul.py puts it in the outline of the course)."""
    Ls, out = pk.get("lessons") or [], {}
    films = {v["id"]: v for v in pk.get("videos") or []}
    for i, L in enumerate(Ls):
        t, _ = topic(pk, L, i == 0, i == len(Ls) - 1)
        forms = (L.get("test") or {}).get("forms") or []
        out[L["id"]] = round(sum(p["min"] for p in t["parts"]) + (0.75 * min(QUIZ, len(forms[0])) if forms else 0) + film_minutes(films.get((L.get("video") or {}).get("id"))))
    return out


CAPTION = re.compile(r'\s*<figure[^>]*data-sim="([^"]+)"[^>]*>.*<figcaption>(.*?)</figcaption>', re.S)


def captions(bl):
    """What stands under every simulation of these blocks, for a screen where the simulation itself has no room for it."""
    return {m[1]: m[2] for b in bl if b["t"] == "html" and (m := CAPTION.match(b["html"]))}


def check(where, ms, bl):
    """Every word of the text is in the moments, once, in its order."""
    want = " ".join(plain(b["html"]) for b in bl if b["t"] == "html" and not b["html"].lstrip().startswith("<figure") and "x-lead" not in b["html"][:30])
    got = " ".join(plain((f'<summary>{m["n"]}</summary>' if m["k"] == "more" else "") + m.get("h", "")) for m in ms)
    a, b = re.sub(r"\s+", "", want.replace("העמקה:", "")), re.sub(r"\s+", "", got.replace("העמקה:", ""))
    sub = [x for x in bl if x["t"] == "h" and not x.get("sec")]
    if not sub and a != b:
        i = next((i for i, (x, y) in enumerate(zip(a, b)) if x != y), min(len(a), len(b)))
        raise SystemExit(f"build_lessons: {where}: the text changed on the way: ...{a[max(0, i - 40):i + 40]} | {b[max(0, i - 40):i + 40]}")


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--packs", default="dist/hub/packs")
    ap.add_argument("--out", default="dist/maslul")
    ap.add_argument("--stats", action="store_true")
    a = ap.parse_args()
    st = {"topics": 0, "parts": [], "m": [], "w": [], "min": [], "sims": 0, "nov": 0, "on": 0, "s": 0, "k": {}}
    files = 0
    for dom in sorted(Path(a.packs).glob("*/domain.json")):
        cid = dom.parent.name
        d = Path(a.out) / "lessons" / cid
        d.mkdir(parents=True, exist_ok=True)
        for f in sorted(dom.parent.glob("*.json")):
            if f.name == "domain.json":
                continue
            pk = json.loads(f.read_text(encoding="utf-8"))
            Ls, out, caps = pk.get("lessons") or [], {}, {}
            for i, L in enumerate(Ls):
                t, bl = topic(pk, L, i == 0, i == len(Ls) - 1)
                caps.update(captions(bl))
                check(f"{f.stem}/{L['id']}", [m for p in t["parts"] for m in p["m"]] + t["end"], bl)
                asked, asks = sum(b["t"] in ("check", "guess") for b in bl), sum(m["k"] in ("ask", "guess") for p in t["parts"] for m in p["m"])
                odd = {m["k"] for m in t["end"]} - {"take", "recall", "next"}
                if asked != asks or odd:      # the end of a topic shows only what to take, what to recall and the way on
                    raise SystemExit(f"build_lessons: {f.stem}/{L['id']}: {asked} questions in the text, {asks} in its steps; not shown at its end: {', '.join(sorted(odd)) or 'nothing'}")
                out[L["id"]] = t
                st["topics"] += 1
                st["parts"].append(len(t["parts"]))
                for p in t["parts"]:
                    st["m"].append(len(p["m"]))
                    st["min"].append(p["min"])
                    for m in p["m"]:
                        st["k"][m["k"]] = st["k"].get(m["k"], 0) + 1
                        st["nov"] += "v" not in m
                        st["on"] += "on" in m
                        st["s"] += "s" in m
                        if m["k"] == "say":
                            st["w"].append(m["w"])
            quizzes(pk, out)
            op, su = ends(pk)
            opening = {"q": lead(op), "m": moments(op)}
            check(f.stem + "/open", opening["m"], op)
            sections, src = summary(f.stem + "/sum", su)
            whole = {k: v for k, v in (pk.get("guide") or {}).items() if k in ("map", "task", "formulas")}
            (d / f.name).write_text(json.dumps({"id": f.stem, "open": opening, "topics": out, "sum": sections, "src": src, "caps": caps, "photos": pk.get("photos") or {}, **whole}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
            files += 1
    q = lambda v, k: sorted(v)[min(len(v) - 1, int(len(v) * k))] if v else 0
    print(f"lessons: {files} chapters, {st['topics']} topics in {sum(st['parts'])} parts (about {q(st['min'], .5)} minutes each), {sum(st['m'])} moments -> {a.out}/lessons")
    if a.stats:
        print("parts in a topic", q(st["parts"], 0), q(st["parts"], .5), q(st["parts"], 1), "| minutes in a part", q(st["min"], 0), q(st["min"], .5), q(st["min"], .9), q(st["min"], 1))
        print("moments in a part", q(st["m"], 0), q(st["m"], .5), q(st["m"], .9), q(st["m"], 1), "| words in a moment of text", q(st["w"], .1), q(st["w"], .5), q(st["w"], .9), q(st["w"], 1))
        print("kinds", st["k"], "| with no picture of their own", st["nov"], "| with a state", st["s"], "| about a picture elsewhere", st["on"])


if __name__ == "__main__":
    main()
