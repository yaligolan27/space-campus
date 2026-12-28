#!/usr/bin/env python3
"""A digital course of the Space Campus, in the campus's own template (any course: --course <id>, Apollo by default).

Every digital course is written the same way (docs/adding-a-course.md): courses/<id>/course.json with a "campus" block
(the prefix of its pack ids, what the campus says about it, the look of its parts) and its chapters in
courses/<id>/chapters/<slug>/, made with the chapter builder. Below, "apollo" and "ap" stand for <id> and its prefix.

Reads the course sources (courses/<id>/...) and writes campus packs in the "precise" flow, the same format as
hub/packs/space2 (the second course of the campus), so the campus app shows Apollo exactly like its other courses:

  <out>/packs/apollo/domain.json       the course: 4 parts, 13 chapters
  <out>/packs/apollo/apNN.json         one pack per chapter
  <out>/apollo-sims/                   the chapter simulations, each shown in a frame inside the deep reading
  <out>/media/apNN/nlm/nlm.json        empty NotebookLM slot (keeps the campus from asking for a missing file)

How an Apollo chapter maps onto the campus template:
  topic            -> lesson (L1..Ln)
  sub-topic (h3)   -> section; its short reading ("לקרוא") = the map summary, the dictionary explanation of each concept
                      the sub-topic introduces, and its knowledge atoms
  topic text       -> the lesson's "סיכום מעמיק" (deep reading), simulations included
  topic quiz       -> the lesson test, form A; the written variants of the same questions are form B
  in-text checks   -> one "בדוק את עצמך" per section; the rest go to the lesson practice
  exam pool        -> the chapter test (20 fixed questions) and the lesson practice
  review deck      -> the campus review cards (one per atom, the later stages are its variants)
  glossary         -> the chapter dictionary and the concepts of the chapter map
  topic video      -> the lesson's "לצפות"
Left out on purpose (the campus template has no place for them): daily missions and streak, part exams, the course map,
glossary drawings, open questions, Riki.

Podcast and slides (made outside, for example in NotebookLM) are picked up from hub/media/apNN/:
  podcast.m4a | .mp3 | .wav            the chapter podcast
  slides/*.png | .jpg | .webp          the chapter slides, in name order  (or slides.pdf, opened as a file)
  podcast-L<k>.m4a | .mp3 | .wav       a podcast for lesson k only (the template's own "להאזין")

Usage: python3 tools/build_hub_apollo.py [--course apollo] [--out dist/hub]     (tools/build_web.sh runs it; standard library only)
"""
import argparse
import datetime
import html
import json
import math
import re
import struct
import sys
from html.parser import HTMLParser
from pathlib import Path

import film_words
import formulas
import photo_depth

ROOT = Path(__file__).resolve().parent.parent
COURSE = ROOT / "courses" / "apollo"   # the course being built (main() sets it from --course)
WHOLE_TIME = False                     # course.json, campus.study_time "whole": the minutes of a topic count everything in it
CID, PREFIX, SIMS = "apollo", "ap", "apollo-sims"   # its id, the prefix of its pack ids (ap01) and its simulations folder
HUB = ROOT / "hub"
ENGINE = ROOT / "engine"
WARN = []


def held(t):
    """A line of a caption does not end between a number and the word it counts ("240 ואט"), between a name and its number ("Landsat 8",
    "Sentinel-2"), or inside a word that begins in Hebrew and goes on in English ("ל-GEO"): held() in maslul/app.js, for the captions."""
    t = re.sub(r"([A-Za-z]{2}-)(?=\d|[A-Z]\d*\b)", "\\1\u2060", t)
    t = re.sub(r"([A-Z][A-Za-z]{2,}) (?=\d{1,4}(?!\d|[.,]\d))", "\\1\u00a0", t)
    t = re.sub(r"([A-Za-z]{2}(?:\u00a0|-\u2060)\d+)|(\d) (?=[א-ת])", lambda m: m.group(1) or m.group(2) + "\u00a0", t)
    return re.sub(r"([א-ת]-)(?=[A-Za-z])", "\\1\u2060", t)


def warn(msg):
    WARN.append(msg)


# ---------------------------------------------------------------- a tiny DOM (the chapter HTML is ours and well formed)
VOID = {"br", "hr", "img", "input", "meta", "link", "source", "track", "wbr", "col", "mprescripts", "none", "mspace"}


class Node:
    __slots__ = ("tag", "attrs", "kids", "parent")

    def __init__(self, tag, attrs=None, parent=None):
        self.tag, self.attrs, self.kids, self.parent = tag, dict(attrs or {}), [], parent

    @property
    def cls(self):
        return (self.attrs.get("class") or "").split()

    def els(self):
        return [k for k in self.kids if isinstance(k, Node)]

    def text(self):
        return "".join(k if isinstance(k, str) else k.text() for k in self.kids)

    def find_all(self, pred):
        for k in self.kids:
            if isinstance(k, Node):
                if pred(k):
                    yield k
                yield from k.find_all(pred)


class Builder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root")
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, [(k, v if v is not None else "") for k, v in attrs], self.cur)
        self.cur.kids.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.kids.append(Node(tag, [(k, v if v is not None else "") for k, v in attrs], self.cur))

    def handle_endtag(self, tag):
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.kids.append(data)


def parse(text):
    b = Builder()
    b.feed(text)
    b.close()
    return b.root


# ---------------------------------------------------------------- text
# The campus prints questions, summaries and dictionary lines as plain text, so markup becomes characters.
SUB_OK = "0123456789+-−=()aehklmnopstxiruv"
SUB_TO = "₀₁₂₃₄₅₆₇₈₉₊₋₋₌₍₎ₐₑₕₖₗₘₙₒₚₛₜₓᵢᵣᵤᵥ"
SUP_OK = "0123456789+-−=()n"
SUP_TO = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁼⁽⁾ⁿ"
SUB = str.maketrans(SUB_OK, SUB_TO)
SUP = str.maketrans(SUP_OK, SUP_TO)


def _sub(m):
    s = re.sub(r"<[^>]+>", "", m.group(1))
    return s.translate(SUB) if len(s) <= 3 and all(c in SUB_OK for c in s) else "_" + s


def _sup(m):
    s = re.sub(r"<[^>]+>", "", m.group(1))
    return s.translate(SUP) if all(c in SUP_OK for c in s) else "^" + s


LTR = re.compile(r"<(span|bdi)\b[^>]*=['\"]ltr['\"][^>]*>(.*?)</\1>", re.S)


def plain(s):
    """Text with light markup -> plain text. A part that its writer marked to be read from left to right (a point, a row of
    numbers, a formula) keeps its mark, between U+2066 and U+2069: inside Hebrew it would turn round. See prose() in maslul/app.js."""
    if s is None:
        return ""
    s = LTR.sub("\u2066\\2\u2069", str(s))
    s = re.sub(r"<sub>(.*?)</sub>", _sub, s, flags=re.S)
    s = re.sub(r"<sup>(.*?)</sup>", _sup, s, flags=re.S)
    s = re.sub(r"<br\s*/?>", " ", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    s = s.replace("{", "(").replace("}", ")")          # the campus fills {key} with pack facts
    return re.sub(r"\s+", " ", s).strip()


def raw_html(node):
    """Inner markup of a node, as written (used only to feed plain())."""
    out = []
    for k in node.kids:
        if isinstance(k, str):
            out.append(html.escape(k, quote=False))
        elif k.tag in ("sub", "sup"):
            out.append(f"<{k.tag}>{raw_html(k)}</{k.tag}>")
        else:
            out.append(raw_html(k))
    return "".join(out)


def ptext(node):
    return plain(raw_html(node))


def words(text):
    return len(re.findall(r"\S+", text))


def esc(s):
    return html.escape(str(s), quote=True)


def num_text(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int) or (isinstance(v, float) and v.is_integer() and abs(v) < 1e15):
        return f"{int(v):,}"
    s = repr(float(v))
    if "e" in s or "E" in s:
        return s
    a, _, b = s.partition(".")
    neg = a.startswith("-")
    a = f"{int(a.lstrip('-') or 0):,}"
    return ("−" if neg else "") + a + ("." + b if b else "")


# ---------------------------------------------------------------- the deep reading: Apollo HTML -> campus blocks
COLORS = {"c-a": "blue", "c-b": "orange", "c-c": "green", "c-d": "rose", "c-e": "violet", "c-you": "gold"}
MATHML = {"math", "mrow", "mi", "mo", "mn", "msub", "msup", "msubsup", "mfrac", "msqrt", "mroot", "mtext", "mspace", "mover",
          "munder", "munderover", "mtable", "mtr", "mtd", "mstyle", "mpadded", "mphantom", "menclose", "mfenced"}
MATH_ATTRS = {"display", "mathvariant", "width", "stretchy", "fence", "separator", "lspace", "rspace", "accent", "columnalign", "displaystyle", "scriptlevel", "linethickness", "form", "largeop", "movablelimits", "minsize", "maxsize", "data-l"}
SKIP_DIVS = {"video", "quiz", "exam", "topic-kicker", "chapter-kicker", "brief"}


LETTERS = {}              # the formulas of the chapter being built whose letters can be pressed: the names of their letters (build_pack sets it)


def math_html(n, root=True):
    if n.tag not in MATHML:
        warn(f"math: dropped <{n.tag}>")
        return ihtml(n.kids)
    attrs = "".join(f' {k}="{esc(v)}"' for k, v in n.attrs.items() if k in MATH_ATTRS)
    if root:
        formulas.tidy(n)
        attrs = ' class="tx"' + attrs
        f = n.attrs.get("data-f")
        if f and (f not in LETTERS or formulas.letters(n, LETTERS[f])):
            raise SystemExit(f"a formula with data-f=\"{f}\": the guide does not know it, or it does not have all the letters {LETTERS.get(f)}")
    if n.tag in VOID:
        return f"<{n.tag}{attrs}>" if n.tag != "mspace" else f"<mspace{attrs}></mspace>"
    inner = "".join(html.escape(k, quote=False) if isinstance(k, str) else math_html(k, False) for k in n.kids)
    return f"<{n.tag}{attrs}>{inner}</{n.tag}>"


def equation(n):
    """A formula on a line of its own. With data-f, its letters can be pressed (guide.formulas, docs/lesson.md)."""
    of = f' data-f="{esc(n.attrs["data-f"])}"' if n.attrs.get("data-f") else ""
    return f'<div class="xeq" dir="ltr"{of}>{math_html(n)}</div>'


TERM_IDS = set()          # the glossary ids of the chapter being built (build_pack sets it)


def ihtml(kids):
    """Inline content -> the small set of tags the campus reading styles know."""
    out = []
    for k in kids:
        if isinstance(k, str):
            out.append(html.escape(k, quote=False))
            continue
        t, c = k.tag, k.cls
        if t in ("b", "strong"):
            out.append(f"<b>{ihtml(k.kids)}</b>")
        elif t in ("i", "em"):
            out.append(f"<i>{ihtml(k.kids)}</i>")
        elif t in ("sub", "sup"):
            out.append(f"<{t}>{ihtml(k.kids)}</{t}>")
        elif t == "br":
            out.append("<br>")
        elif t == "span":
            col = next((COLORS[x] for x in c if x in COLORS), None)
            if col:
                out.append(f'<b class="xc x-{col}">{ihtml(k.kids)}</b>')
            elif "ltr" in c:
                out.append(f'<bdi dir="ltr">{ihtml(k.kids)}</bdi>')
            elif "term" in c and k.attrs.get("data-term") in TERM_IDS:
                # a word of the chapter glossary: the new screens open its card on a tap (the campus marks its own terms)
                out.append(f'<span class="xt" data-term="{esc(k.attrs["data-term"])}" role="button" tabindex="0">{ihtml(k.kids)}</span>')
            else:
                if "term" in c:
                    warn(f"term '{k.attrs.get('data-term')}' is not in the glossary of its chapter")
                out.append(ihtml(k.kids))
        elif t == "a":
            if "sim-set" in c and k.attrs.get("data-sim"):
                out.append(f'<a class="apx-set" role="button" tabindex="0" data-sim="{esc(k.attrs["data-sim"])}" data-state="{esc(k.attrs.get("data-state", "{}"))}">{ihtml(k.kids)}</a>')
            elif re.match(r"https?://", k.attrs.get("href", "")):
                out.append(f'<a href="{esc(k.attrs["href"])}" target="_blank" rel="noopener">{ihtml(k.kids)}</a>')
            else:
                out.append(ihtml(k.kids))
        elif t == "math":
            out.append(math_html(k))
        elif t in ("ul", "ol"):
            out.append(list_html(k, top=False))
        elif t == "details":
            out.append(details_html(k, top=False))
        elif t == "p":
            out.append(f"<p>{ihtml(k.kids)}</p>")
        elif t in ("code", "kbd") or (t == "bdi" and k.attrs.get("dir") == "ltr"):
            out.append(f'<bdi dir="ltr">{ihtml(k.kids)}</bdi>')
        else:
            if t not in ("small", "u", "mark", "div"):
                warn(f"inline: unwrapped <{t} class='{' '.join(c)}'>")
            out.append(ihtml(k.kids))
    return "".join(out)


def list_html(n, top=True):
    items = "".join(f"<li>{ihtml(li.kids)}</li>" for li in n.els() if li.tag == "li")
    cls = ' class="xlist"' if top else ""
    return f"<{n.tag}{cls}>{items}</{n.tag}>"


def table_html(n):
    def span(c):                            # colspan: a heading row over the whole table (the design card groups its rows by chapter); rowspan: one question with two answers
        return "".join(f' {k}="{int(c.attrs[k])}"' for k in ("colspan", "rowspan") if c.attrs.get(k))
    rows, under = [], 0                     # under: how many of the next rows stand under the first cell of a row before them; such a row begins at the second column ("sub")
    for tr in n.find_all(lambda x: x.tag == "tr"):
        own = [c for c in tr.els() if c.tag in ("th", "td")]
        cells = "".join(f"<{c.tag}{span(c)}>{ihtml(c.kids)}</{c.tag}>" for c in own)
        rows.append(f'<tr class="sub">{cells}</tr>' if under else f"<tr>{cells}</tr>")
        under = under - 1 if under else int(own[0].attrs.get("rowspan") or 1) - 1 if own else 0
    cap = next(n.find_all(lambda x: x.tag == "caption"), None)
    return f'<div class="xtblw"><table class="xtbl">{f"<caption>{ihtml(cap.kids)}</caption>" if cap else ""}{"".join(rows)}</table></div>'


def inner_blocks(n):
    """Block content of a box (callout, details, recap...) as plain HTML."""
    out, run = [], []

    def flush():
        if run and "".join(x if isinstance(x, str) else "x" for x in run).strip():
            out.append(f"<p>{ihtml(run)}</p>")
        run.clear()

    for k in n.kids:
        if isinstance(k, Node) and k.tag in ("p", "ul", "ol", "table", "math", "details", "h4", "h5", "div", "summary", "figure"):
            flush()
            if k.tag == "p":
                out.append(f"<p>{ihtml(k.kids)}</p>")
            elif k.tag in ("ul", "ol"):
                out.append(list_html(k, top=False))
            elif k.tag == "table":
                out.append(table_html(k))
            elif k.tag == "math":
                if k.attrs.get("display") == "block" or "formula" in k.cls:
                    out.append(equation(k))
                else:
                    run.append(k)
            elif k.tag == "details":
                out.append(details_html(k, top=False))
            elif k.tag in ("h4", "h5"):
                out.append(f'<p class="xb-h"><b>{ihtml(k.kids)}</b></p>')
            elif k.tag == "summary":
                pass
            elif k.tag == "figure":
                warn("a simulation inside a box was left out")
            else:
                out.append(inner_blocks(k))
        else:
            run.append(k)
    flush()
    return "".join(out)


def details_html(n, top=True):
    s = next((k for k in n.els() if k.tag == "summary"), None)
    if "ans" in n.cls:                    # the answer to a question of the text ("נסו מהזיכרון", "עצרו וחשבו"): closed until it is tapped
        return f'<details class="xans"><summary>{ihtml(s.kids) if s else "התשובה"}</summary><div class="xans-b">{inner_blocks(n)}</div></details>'
    cls = ' class="xdeep"' if top else ' class="xdeep in"'
    return f'<details{cls}><summary>{ihtml(s.kids) if s else "העמקה"}</summary><div class="xdeep-b">{inner_blocks(n)}</div></details>'


def hblock(markup, fig=False):
    b = {"t": "html", "html": markup, "w": words(plain(markup))}
    if fig:
        b["fig"] = 1
        b["w"] = 0
    return b


def study_minutes(blocks):
    """Minutes of work in the blocks of a topic: the text (without the boxes that are optional), the simulations, the questions."""
    n = m = 0
    for b in blocks:
        if b["t"] in ("check", "guess"):
            m += 0.5
        elif b.get("fig"):
            m += 1.25
        elif b["t"] == "html":
            n += words(plain(re.sub(r'<details class="xdeep.*?</details>', " ", b["html"], flags=re.S)))
    return n / 160 + m


def aside(label, n, kind=""):
    body = inner_blocks(n).replace(f"<b>{esc(label)}: ", "<b>", 1)      # a remark that says itself what it is does not say it twice
    lab = f'<b class="xa-l">{esc(label)}</b> '
    head = re.match(r"<p>\s*<b>((?:(?!</?b>).)+)</b>\s*(?:<br\s*/?>|(?=</p>))", body, re.S)      # a line of its own in bold is the name of the remark: no full stop
    if head:
        lab, body = lab + f'<b class="xa-h">{re.sub(r"[.]$", "", head.group(1).strip())}</b> ', "<p>" + body[head.end():].lstrip()
    body = body.replace("<p>", "<p>" + lab, 1) if body.startswith("<p>") else lab + body
    return hblock(f'<div class="xaside{" x-" + kind if kind else ""}">{body}</div>')


class Deep:
    """Collects the blocks of one lesson's deep reading."""

    def __init__(self, ch, slug, secs, check_sec, guesses=None):
        self.ch, self.slug, self.secs, self.check_sec, self.guesses = ch, slug, secs, check_sec, guesses or {}
        self.blocks, self.sims, self.placed, self.asks = [], {}, set(), {}      # sims: simulation -> its caption; asks: -> the control that the text asks for (data-ctl)

    def add(self, b):
        self.blocks.append(b)

    def head(self, text, sec=None):
        b = {"t": "h", "text": text}
        if sec:
            b["sec"] = sec
        self.add(b)

    def walk(self, kids):
        for k in kids:
            if isinstance(k, str):
                if k.strip():
                    self.add(hblock(f'<p class="xp">{html.escape(k.strip(), quote=False)}</p>'))
                continue
            t, c = k.tag, set(k.cls)
            if t == "h3":
                sid = k.attrs.get("id")
                self.head(ptext(k), sid if sid in self.secs else None)
            elif t == "p":
                cls = "xp x-lead" if c & {"topic-sub", "guiding-q"} else "xp x-next" if "next-up" in c else "xp x-try" if "try" in c else "xp"
                self.add(hblock(f'<p class="{cls}">{ihtml(k.kids)}</p>'))
            elif t == "div" and "check" in c:
                qid = k.attrs.get("data-q")
                sec = self.check_sec.get(qid)
                if "guess" in c and qid in self.guesses:      # a guess before a simulation: next to the check of its section, never instead of it
                    b = {"t": "guess", "q": self.guesses[qid]}
                    if k.attrs.get("data-pic"):               # the photograph it is asked on: img/<name>.webp of the chapter
                        at = photo(self.ch, self.slug, k.attrs["data-pic"])
                        if at:
                            b["pic"] = at
                        else:
                            warn(f'{self.slug}: img/{k.attrs["data-pic"]}.webp is missing')
                    if k.attrs.get("data-state"):             # the state of the simulation in which its answer is seen
                        b["state"] = json.loads(k.attrs["data-state"])
                    self.add(b)
                    if sec:
                        self.placed.add(sec)
                elif sec and sec not in self.placed:
                    self.placed.add(sec)
                    self.add({"t": "check", "sec": sec})
            elif t == "figure" and "sim" in c:
                self.sim(k)
            elif t == "div" and "pause" in c:
                self.add(aside("עצרו וחשבו", k, "pause"))
            elif t == "div" and "callout" in c:
                if "book" in c:
                    self.add(aside("הבדל מספר הקורס", k, "book"))
                elif "honest" in c:
                    self.add(aside("פישטנו", k))
                elif "eng" in c:          # the engineer's view of an idea
                    self.add(aside("מבט הנדסי", k, "note"))
                else:
                    self.add(aside("שימו לב", k, "note"))
            elif t == "div" and "worked" in c:      # a calculation solved step by step, then one the learner finishes
                self.add(hblock(f'<div class="xworked">{inner_blocks(k)}</div>'))
            elif t == "div" and "stop" in c:        # a good place to stop in a long topic
                self.add(hblock(f'<div class="xstop">{inner_blocks(k)}</div>'))
            elif t == "div" and c & {"recap", "recall"}:
                kind = "recap" if "recap" in c else "recall"
                self.add(hblock(f'<div class="xbox x-{kind}">{inner_blocks(k)}</div>'))
            elif t == "div" and "capstone" in c:
                h = next((x for x in k.els() if x.tag in ("h3", "h4")), None)
                self.head(ptext(h) if h else "משימת סיכום")
                self.walk([x for x in k.kids if x is not h])
            elif t == "math":
                self.add(hblock(equation(k)))
            elif t == "details":
                self.add(hblock(details_html(k)))
            elif t in ("ul", "ol"):     # also the sources list of the summary, under its heading "מקורות להעמקה"
                self.add(hblock(list_html(k)))
            elif t == "table":
                self.add(hblock(table_html(k)))
            elif t in ("h4", "h5"):
                self.add(hblock(f'<p class="xp xb-h"><b>{ihtml(k.kids)}</b></p>'))
            elif t in ("h1", "h2") or (t == "div" and c & SKIP_DIVS):
                continue
            elif t in ("section", "div"):
                self.walk(k.kids)
            else:
                warn(f"{self.slug}: block <{t} class='{' '.join(sorted(c))}'> kept as a paragraph")
                self.add(hblock(f'<p class="xp">{ihtml(k.kids)}</p>'))

    def sim(self, fig):
        sid = fig.attrs.get("data-sim", "")
        cap = next((x for x in fig.els() if x.tag == "figcaption"), None)
        title = ptext(cap)[:110] if cap else sid
        self.sims[sid] = ihtml(cap.kids).strip() if cap else ""
        if fig.attrs.get("data-ctl"):
            self.asks[sid] = fig.attrs["data-ctl"]
        self.add(hblock(
            f'<figure class="xsim" data-sim="{esc(sid)}"><div class="xsim-frame"><iframe loading="lazy" scrolling="no" '
            f'title="סימולציה: {esc(title)}" src="{SIMS}/{esc(self.slug)}.html#{esc(sid)}"></iframe></div>'
            f'{f"<figcaption>{ihtml(cap.kids)}</figcaption>" if cap else ""}</figure>', fig=True))


# ---------------------------------------------------------------- questions
def join_text(*parts):
    out = []
    for p in parts:
        p = (p or "").strip()
        if p and all(p not in q and q not in p for q in out):
            out.append(p)
    return " ".join(out)


def item(q, base=None):
    """An Apollo question -> a campus item (mcq or num). None when the template has no such kind (open questions)."""
    src = dict(base or {})
    src.update(q)
    typ = src.get("type")
    if typ in ("mcq", "predict"):
        opts = src.get("options") or []
        ok = next((i for i, o in enumerate(opts) if o.get("correct")), None)
        if ok is None or len(opts) < 2:
            return None
        return {
            "type": "mcq", "q": plain(src.get("prompt")), "options": [plain(o.get("text")) for o in opts], "ok": ok,
            "why": ["" if i == ok else plain(o.get("why")) for i, o in enumerate(opts)],
            "a": plain(opts[ok].get("text")).rstrip(". "),
            "explain": join_text(plain(opts[ok].get("why")), plain(src.get("explanation"))),
        }
    if typ == "numeric":
        ans, tol = src.get("answer"), src.get("tolerance") or 0
        if not isinstance(ans, (int, float)) or ans == 0:
            return None
        unit = plain(src.get("unit"))
        return {
            "type": "num", "q": plain(src.get("prompt")), "answer": repr(ans), "tol": round(max(abs(tol / ans), 0.005), 4), "unit": unit,
            "a": "פי " + num_text(ans) if unit == "פי" else (num_text(ans) + ("" if unit[:1] in ("°", "%") else " ") + unit).strip(),
            "explain": plain(src.get("explanation")),
        }
    return None


def spread(seq, k):
    """k items of seq, evenly spaced, in order."""
    n = len(seq)
    if k >= n:
        return list(seq)
    if k <= 0:
        return []
    if k == 1:
        return [seq[n // 2]]
    idx = sorted({round(i * (n - 1) / (k - 1)) for i in range(k)})
    return [seq[i] for i in idx]


# ---------------------------------------------------------------- media
def atoms_of(f, start, end):
    pos = start
    while pos + 8 <= end:
        f.seek(pos)
        size, typ = struct.unpack(">I4s", f.read(8))
        head = 8
        if size == 1:
            size = struct.unpack(">Q", f.read(8))[0]
            head = 16
        elif size == 0:
            size = end - pos
        if size < head:
            return
        yield typ, pos + head, pos + size
        pos += size


MP3_KBPS = {1: (0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320), 2: (0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160)}
MP3_HZ = {3: (44100, 48000, 32000), 2: (22050, 24000, 16000), 0: (11025, 12000, 8000)}


def mp3_seconds(f, size):
    """Length of an mp3: from the frame count of its Xing/Info header when it has one, else from the bitrate of the first frame."""
    head = f.read(10)
    start = 10 + ((head[6] & 127) << 21 | (head[7] & 127) << 14 | (head[8] & 127) << 7 | (head[9] & 127)) if head[:3] == b"ID3" else 0
    f.seek(start)
    d = f.read(65536)
    for i in range(len(d) - 200):
        if d[i] == 0xFF and d[i + 1] & 0xE6 == 0xE2:                      # frame sync, layer III
            ver, br, sr = d[i + 1] >> 3 & 3, d[i + 2] >> 4, d[i + 2] >> 2 & 3
            if ver == 1 or br in (0, 15) or sr == 3:
                continue
            hz, kbps = MP3_HZ[ver][sr], MP3_KBPS[1 if ver == 3 else 2][br]
            per_frame = 1152 if ver == 3 else 576
            x = d.find(b"Xing", i, i + 200)
            x = x if x >= 0 else d.find(b"Info", i, i + 200)
            if x >= 0 and struct.unpack(">I", d[x + 4:x + 8])[0] & 1:
                return struct.unpack(">I", d[x + 8:x + 12])[0] * per_frame / hz
            return (size - start - i) * 8 / (kbps * 1000)
    return 0


def media_url(ch, rel, cid, slug):
    """Address of a media file of a chapter, from the screens of the campus. A file that is a link to a file of another chapter
    (a course that reuses a video of another course) plays from the original: tools/build.py does not copy it."""
    f = ch / rel
    if f.is_symlink():
        try:
            parts = f.resolve().relative_to(ROOT / "courses").parts
        except ValueError:
            parts = ()
        if len(parts) >= 4 and parts[1] == "chapters":
            return "../" + "/".join((parts[0],) + parts[2:])
    return f"../{cid}/{slug}/{rel}"


PHOTOS = {}               # the photographs of the chapter that is being built: address -> [what is seen in it, who took it]


def photo(ch, slug, name):
    """Address of img/<name>.webp of a chapter, or "" when there is no such file. What img/credits.json says about it goes
    with the chapter (PHOTOS), and the lesson writes it under the photograph."""
    f = ch / "img" / f"{name}.webp"
    if not f.is_file():
        return ""
    at, own = photo_depth.marked(media_url(ch, f"img/{name}.webp", CID, slug), f), ch / "img" / "credits.json"
    c = json.loads(own.read_text(encoding="utf-8")).get(name, {}) if own.is_file() else {}
    if c.get("say"):
        PHOTOS[at] = [c["say"], c.get("by", "")]
    return at


def media_seconds(path):
    """Length of an mp4 / m4a / mp3 / wav file in seconds (0 when it cannot be read; the player then asks the file itself)."""
    try:
        size = path.stat().st_size
        with open(path, "rb") as f:
            if path.suffix.lower() == ".wav":
                d = f.read(44)
                rate = struct.unpack("<I", d[28:32])[0]
                return (size - 44) / rate if rate else 0
            if path.suffix.lower() == ".mp3":
                return mp3_seconds(f, size)
            for typ, s, e in atoms_of(f, 0, size):
                if typ == b"moov":
                    for t2, s2, _ in atoms_of(f, s, e):
                        if t2 == b"mvhd":
                            f.seek(s2)
                            d = f.read(32)
                            if d[0] == 1:
                                ts, dur = struct.unpack(">IQ", d[20:32])
                            else:
                                ts, dur = struct.unpack(">II", d[12:20])
                            return dur / ts if ts else 0
    except (OSError, struct.error, IndexError, KeyError):
        pass
    return 0


def begins(vid, v, src):
    """The second a film begins at here ("from", beside the file in chapter.json): a film that was made for another course opens with a title that names a chapter and a topic of that course."""
    cut = next((x for x in v.get("versions", []) if x.get("src") == src), v)
    if cut.get("from"):
        vid["from"] = cut["from"]


def said(vid, f):
    """What is said in a film, for a phone: the file of its words, and the line where its foot begins when that is not the usual one."""
    vtt = film_words.of(f, media_seconds(f))
    if vtt:
        vid["words"] = vid["file"][:-4] + ".vtt"
        if film_words.foot(vtt) != film_words.FOOT:
            vid["foot"] = film_words.foot(vtt)


def clock(sec):
    sec = int(round(sec))
    return f"{sec // 60}:{sec % 60:02d}" if sec > 0 else ""


def natural(p):
    return [int(x) if x.isdigit() else x.lower() for x in re.split(r"(\d+)", p.name)]


AUDIO = (".m4a", ".mp3", ".wav")
IMAGES = (".png", ".jpg", ".jpeg", ".webp")


def media_slot(pid, title, n_lessons):
    """Podcast and slides the course owner dropped into hub/media/<pid>/ (see the top of this file)."""
    d = HUB / "media" / pid
    out = {"podcast": None, "slides": None, "lessons": {}}
    if not d.is_dir():
        return out
    pod = next((d / ("podcast" + e) for e in AUDIO if (d / ("podcast" + e)).is_file()), None)
    if pod:
        out["podcast"] = {"file": f"media/{pid}/{pod.name}", "length": clock(media_seconds(pod)), "n": title}
    pages = sorted((p for p in (d / "slides").iterdir() if p.suffix.lower() in IMAGES), key=natural) if (d / "slides").is_dir() else []
    if pages:
        out["slides"] = {"pages": [f"media/{pid}/slides/{p.name}" for p in pages]}
    elif (d / "slides.pdf").is_file():
        out["slides"] = {"pdf": f"media/{pid}/slides.pdf"}
    for k in range(1, n_lessons + 1):
        lp = next((d / (f"podcast-L{k}" + e) for e in AUDIO if (d / (f"podcast-L{k}" + e)).is_file()), None)
        if lp:
            out["lessons"][k] = {"file": f"media/{pid}/{lp.name}", "length": clock(media_seconds(lp))}
    return out


# ---------------------------------------------------------------- one chapter -> one pack
EN = {1: "Orbital mechanics", 2: "Orbital elements", 3: "Ground track and passes", 4: "Orbit types", 5: "Perturbations and maneuvers",
      6: "Time, frames and attitude", 7: "The space environment", 8: "Optics and EO imaging", 9: "Signals and RF", 10: "Radar and SAR",
      11: "GNSS and geolocation", 12: "Image processing and compression", 13: "Ground station and the mission chain"}


def topic_root(text):
    root = parse(text)
    secs = [k for k in root.els() if k.tag == "section"]
    return secs[0] if len(secs) == 1 else root


def best_section(votes, candidates, text, sec_text):
    """The section a piece of knowledge belongs to: where its questions sit; without questions, where its words are."""
    got = [(votes.get(s, 0), -i, s) for i, s in enumerate(candidates)]
    top = max(got)
    if top[0] > 0:
        return top[2]
    w = set(re.findall(r"[֐-׿A-Za-z]{3,}", text))
    score = [(len(w & set(re.findall(r"[֐-׿A-Za-z]{3,}", sec_text[s]))), i, s) for i, s in enumerate(candidates)]
    return max(score)[2] if score else None


def plain_words(path=ROOT / "courses" / "plain-words.txt"):
    """The words of the glossaries that need no explanation in the text, by their names (the list and why: the head of the file)."""
    lines = path.read_text(encoding="utf-8").splitlines() if path.is_file() else []
    return {x.strip() for x in lines if x.strip() and not x.startswith("#")}


PLAIN_WORDS = plain_words()


def glossary_term(g):
    """One word of the chapter glossary. t/en/d are what the campus (hub) reads; the rest is the full card of the new
    screens (maslul): id (the data-term of the marks in the text), k type, l the long explanation, f the formula (MathML),
    s its symbols, a the section that explains it, r related ids, v the id of its drawing in the chapter's simulations,
    p a word that everybody knows, so it is not marked in the text."""
    t = {"t": plain(g["he"]), "en": plain(g.get("en")), "d": plain(g.get("short") or g.get("long")), "id": g.get("id", "")}
    if t["t"] in PLAIN_WORDS or re.sub(r"\s*\([^)]*\)$", "", t["t"]) in PLAIN_WORDS:
        t["p"] = 1
    if g.get("type") and g["type"] != "term":
        t["k"] = g["type"]
    if g.get("long") and plain(g["long"]) != t["d"]:
        t["l"] = ihtml(parse(g["long"]).kids)
    if g.get("formula"):
        m = next((x for x in parse(g["formula"]).els() if x.tag == "math"), None)
        if m is not None:
            t["f"] = math_html(m)
    if g.get("symbols"):
        t["s"] = [ihtml(parse(x).kids) for x in g["symbols"]]
    if g.get("anchor"):
        t["a"] = g["anchor"]
    if g.get("related"):
        t["r"] = [r for r in g["related"] if r in TERM_IDS]
    if g.get("viz") and g["viz"] in GLOSS_DEFS:
        t["v"] = g["viz"]
    return t


GLOSS_DEFS = set()        # the glossary drawings that the chapter's simulation code defines (Campus.gloss)


def gloss_defs(slug):
    sd = COURSE / "chapters" / slug / "sims"
    js = "\n".join(f.read_text(encoding="utf-8") for f in sorted(sd.glob("*.js"))) if sd.is_dir() else ""
    return set(re.findall(r"Campus[.]gloss[(]\s*['\"]([^'\"]+)['\"]", js))


def guide_of(g, pid, ch, slug, topics):
    """What the author of a chapter chose for the lesson screen (data/80-flow.json, "guide"; docs/lesson.md): the
    questions on the way, the pictures of what to take, the challenge of each topic, the formulas whose letters can be
    pressed, the concept map and the task of the chapter. Here only its topics get their numbers in the campus, its
    pictures their address, and the letters of a formula the order that the marks in it count by."""
    def pics(x):
        if isinstance(x, list):
            return [pics(y) for y in x]
        if not isinstance(x, dict):
            return x
        out = {k: pics(v) for k, v in x.items()}
        if out.get("pic"):                # "sunrise", or "01-orbits/earth-air": a photograph of another chapter of the course
            of, _, name = out["pic"].rpartition("/")
            at = photo(ch.parent / of if of else ch, of or slug, name)
            if not at:
                raise SystemExit(f"{slug}: guide: there is no photograph {out['pic']}")
            out["pic"] = at
        return out
    out, at = pics(g), {t["id"]: f"L{j + 1}" for j, t in enumerate(topics)}
    if out.get("topics"):
        out["topics"] = {at[k]: {**v, **({"ask": [f"{pid}-{q}" for q in v["ask"]]} if "ask" in v else {})} for k, v in out["topics"].items()}
    for f in (out.get("formulas") or {}).values():
        f["letters"] = [{"l": k, **v} for k, v in f["letters"].items()]
    return out


def build_pack(entry, built):
    n, slug = entry["n"], entry["slug"]
    pid = f"{PREFIX}{n:02d}"
    ch = COURSE / "chapters" / slug
    data = json.loads((ch / "chapter.json").read_text(encoding="utf-8"))
    if data.get("meta", {}).get("id") != f"{CID}-{n:02d}":
        warn(f"{slug}: meta.id is '{data.get('meta', {}).get('id')}', the campus expects '{CID}-{n:02d}' (docs/adding-a-course.md)")
    TERM_IDS.clear()
    TERM_IDS.update(g["id"] for g in data.get("glossary", []) if g.get("id"))
    LETTERS.clear()
    LETTERS.update((k, list(f["letters"])) for k, f in (data.get("guide") or {}).get("formulas", {}).items())
    GLOSS_DEFS.clear()
    PHOTOS.clear()
    GLOSS_DEFS.update(gloss_defs(slug))
    Q = data.get("questions", {})
    topics = data["map"]["children"]
    title = entry["title"]

    sec_topic, sec_meta, order = {}, {}, []
    for t in topics:
        for s in t.get("children", []):
            sec_topic[s["anchor"]] = t["id"]
            sec_meta[s["anchor"]] = s
            order.append(s["anchor"])
    secs_of = {t["id"]: [s["anchor"] for s in t.get("children", [])] for t in topics}
    sec_text = {a: sec_meta[a]["title"] + " " + sec_meta[a].get("summary", "") for a in order}

    # where each atom and each misconception lives
    a_votes, m_votes = {}, {}
    for q in Q.values():
        anchor = q.get("anchor")
        if anchor not in sec_meta:
            continue
        for a in q.get("atoms", []):
            a_votes.setdefault(a, {}).setdefault(anchor, 0)
            a_votes[a][anchor] += 1
        for o in (q.get("options") or []):
            m = o.get("misconception")
            if m:
                m_votes.setdefault(m, {}).setdefault(anchor, 0)
                m_votes[m][anchor] += 1
    atom_sec, sec_atoms = {}, {a: [] for a in order}
    for a in data.get("atoms", []):
        cand = secs_of.get(a.get("topic"), [])
        if not cand:
            continue
        s = best_section(a_votes.get(a["id"], {}), cand, a.get("text", ""), sec_text)
        atom_sec[a["id"]] = s
        sec_atoms[s].append(a)
    sec_myth = {}
    for m in data.get("misconceptions", []):
        cand = secs_of.get(m.get("topic"), [])
        if not cand:
            continue
        v = m_votes.get(m["id"], {})
        s = best_section(v, cand, m.get("text", "") + " " + m.get("fix", ""), sec_text)
        sec_myth.setdefault(s, []).append((v.get(s, 0), m))

    def kc_of(q):
        a = next((x for x in q.get("atoms", []) if x in atom_sec), None)
        return f"{pid}k-{a}" if a else None

    def as_item(qid, q, suffix="", base=None):
        it = item(q, base)
        if not it:
            return None
        src = base or q
        out = {"id": f"{pid}-{qid}{suffix}", "sec": src.get("anchor") if src.get("anchor") in sec_meta else secs_of[src["topic"]][0]}
        k = kc_of(src)
        if k:
            out["kc"] = k
        out.update(it)
        return out

    # --- questions by role
    by = lambda rx: [(k, q) for k, q in Q.items() if re.match(rx, k)]
    checks = by(r"q-t\d+-c\d+")
    predicts = by(r"q-t\d+-p\d+")
    pool = [(k, Q[k]) for k in data.get("exam", {}).get("pool", []) if k in Q and Q[k].get("type") in ("mcq", "numeric")]

    # the chapter test: 20 fixed questions, spread over the topics
    want = min(20, len(pool))
    per_topic = {t["id"]: [x for x in pool if x[1].get("topic") == t["id"]] for t in topics}
    quota = {t: 0 for t in per_topic}
    left = want
    while left > 0:
        moved = False
        for t in sorted(per_topic, key=lambda x: (quota[x], -len(per_topic[x]))):
            if left > 0 and quota[t] < len(per_topic[t]):
                quota[t] += 1
                left -= 1
                moved = True
        if not moved:
            break
    test_ids = set()
    for t in per_topic:
        test_ids |= {k for k, _ in spread(per_topic[t], quota[t])}
    test = [x for x in (as_item(k, q) for k, q in pool if k in test_ids) if x]
    spare = {t: [x for x in per_topic[t] if x[0] not in test_ids] for t in per_topic}

    # one check per section: an in-text check, else a prediction, else a spare exam question on that section
    check_of, check_sec, used = {}, {}, set()
    for group in (checks, predicts):
        for k, q in group:
            a = q.get("anchor")
            if a in sec_meta and a not in check_of and item(q):
                check_of[a] = (k, q)
                check_sec[k] = a
                used.add(k)
    for a in order:
        if a in check_of:
            continue
        cand = [x for x in spare[sec_topic[a]] if x[1].get("anchor") == a and x[0] not in used]
        cand.sort(key=lambda x: x[1].get("type") != "mcq")
        if cand:
            check_of[a] = cand[0]
            used.add(cand[0][0])

    sections, kcs = [], []
    gloss_at = {}
    for g in data.get("glossary", []):
        gloss_at.setdefault(g.get("anchor"), []).append(g)
    for a in order:
        m = sec_meta[a]
        atoms = sec_atoms[a]
        # the short reading of a section: its one line, the full dictionary explanation of each concept it introduces, then what to remember
        explain = [f"{plain(g['he'])}: {plain(g.get('long') or g.get('short'))}" for g in gloss_at.get(a, []) if g.get("long") or g.get("short")]
        s = {"id": a, "n": plain(m["title"]), "claims": [{"id": f"{pid}c-{x['id']}", "t": plain(x["text"])} for x in atoms],
             "short": plain(m.get("summary")), "notes": [],
             "sum": {"lead": plain(m.get("summary")), "paras": explain + [plain(x["text"]) for x in atoms]}}
        for x in atoms:
            kcs.append({"id": f"{pid}k-{x['id']}", "n": plain(x["text"]), "claims": [f"{pid}c-{x['id']}"]})
        myths = sorted(sec_myth.get(a, []), key=lambda x: -x[0])
        if myths:
            mm = myths[0][1]
            s["sum"]["myth"] = {"belief": plain(mm["text"]), "fix": plain(mm["fix"])}
        if a in check_of:
            k, q = check_of[a]
            it = item(q)
            s["check"] = {"id": f"{pid}-{k}", **it}
        con = [{"id": f"{pid}g-{g['id']}", "n": plain(g["he"]), "d": plain(g.get("short") or g.get("long")), "notes": []} for g in gloss_at.get(a, [])]
        if con:
            s["concepts"] = con
        sections.append(s)

    # --- videos (the Hebrew version when there is one)
    videos, video_of, video_min = [], {}, {}
    for t in topics:
        v = (data.get("videos") or {}).get(t["id"]) or {}
        ver = next((x for x in v.get("versions", []) if x.get("lang") == "he"), None) or v
        src = ver.get("src")
        if not src or not (ch / src).is_file():
            continue
        vid = {"id": f"v-{pid}-{t['id']}", "n": plain(v.get("title") or t["title"]), "file": media_url(ch, src, CID, slug), "length": clock(media_seconds(ch / src))}
        if ver.get("poster") and (ch / ver["poster"]).is_file():
            vid["poster"] = media_url(ch, ver["poster"], CID, slug)
        begins(vid, v, src)
        said(vid, ch / src)
        videos.append(vid)
        video_of[t["id"]] = vid["id"]
        video_min[t["id"]] = (media_seconds(ch / src) or 0) / 60
    # the opening and the summary videos of the chapter (the first and last stage of a chapter in the new screens)
    stage_videos = {}
    for key, name in (("opening", "open"), ("summary", "sum")):
        v = (data.get("videos") or {}).get(key) or {}
        ver = next((x for x in v.get("versions", []) if x.get("lang") == "he"), None) or v
        src = ver.get("src")
        if not src or not (ch / src).is_file():
            continue
        vid = {"id": f"v-{pid}-{name}", "n": plain(v.get("title") or ("סרטון הפתיחה של הפרק" if name == "open" else "סרטון הסיכום של הפרק")),
               "file": media_url(ch, src, CID, slug), "length": clock(media_seconds(ch / src))}
        if ver.get("poster") and (ch / ver["poster"]).is_file():
            vid["poster"] = media_url(ch, ver["poster"], CID, slug)
        begins(vid, v, src)
        said(vid, ch / src)
        stage_videos[name] = vid

    media = media_slot(pid, title, len(topics))

    # --- lessons
    opening = parse((ch / "content" / "opening.html").read_text(encoding="utf-8")) if (ch / "content" / "opening.html").is_file() else None
    summary = topic_root((ch / "content" / "summary.html").read_text(encoding="utf-8")) if (ch / "content" / "summary.html").is_file() else None
    # the guesses of the text (<div class="check guess">): asked before a simulation, never graded or recorded
    guesses = {k: {"id": f"{pid}-{k}", **item(q)} for k, q in Q.items() if q.get("type") == "predict" and item(q)}
    lessons, problems, all_sims, asks = [], [], {}, {}
    for j, t in enumerate(topics):
        tid = t["id"]
        f = ch / "content" / f"topic-{j + 1:02d}.html"
        deep = Deep(ch, slug, set(secs_of[tid]), check_sec, guesses)
        if j == 0 and opening is not None:
            intro = [k for k in opening.els() if k.tag == "p" or (k.tag == "div" and "callout" in k.cls)]
            if intro:
                deep.head("על מה הפרק")
                deep.walk(intro)
                deep.head(plain(t["title"]))
        own = len(deep.blocks)
        if f.is_file():
            deep.walk(topic_root(f.read_text(encoding="utf-8")).kids)
        else:
            warn(f"{slug}: {f.name} is missing")
        whole_min = study_minutes(deep.blocks[own:])
        if j == len(topics) - 1 and summary is not None:
            deep.head("סיכום הפרק")
            deep.walk(summary.kids)
        # a section whose check never appeared in the text still gets it, at the end of that section
        for a in secs_of[tid]:
            if a in check_of and a not in deep.placed:
                at = max((i for i, b in enumerate(deep.blocks) if b.get("sec") == a), default=None)
                if at is None:
                    continue
                end = next((i for i in range(at + 1, len(deep.blocks)) if deep.blocks[i]["t"] == "h"), len(deep.blocks))
                deep.blocks.insert(end, {"t": "check", "sec": a})
                deep.placed.add(a)
        all_sims.update(deep.sims)
        asks.update(deep.asks)

        quiz = [(k, Q[k]) for k in (data.get("quizzes", {}).get(tid, {}).get("questions") or []) if k in Q]
        form_a, form_b = [], []
        for k, q in quiz:
            a = as_item(k, q)
            if not a:
                continue
            v = (q.get("variants") or [None])[0]
            b = as_item(k, v, "b", base=q) if v else None
            form_a.append(a)
            form_b.append(b or {**a, "id": a["id"] + "b"})
        L = {"id": f"L{j + 1}", "n": plain(t["title"]), "sections": list(secs_of[tid])}

        # practice: the in-text checks that did not become a section check, then spare exam questions, a few per lesson
        cand = [(k, q) for k, q in checks if q.get("topic") == tid and k not in used] + [x for x in spare[tid] if x[0] not in used]
        picked, seen_sec = [], set()
        for k, q in cand:                                      # first one per section, then fill
            if q.get("anchor") not in seen_sec and len(picked) < 5:
                picked.append((k, q))
                seen_sec.add(q.get("anchor"))
        for k, q in cand:
            if len(picked) >= 5:
                break
            if (k, q) not in picked:
                picked.append((k, q))
        picked.sort(key=lambda x: (order.index(x[1]["anchor"]) if x[1].get("anchor") in order else 999))
        ids = []
        for k, q in picked:
            it = as_item(k, q)
            if not it:
                continue
            it["id"] = f"{pid}-p-{k}"
            it["kind"] = "solo"
            if it["type"] == "mcq":
                steps = [{"t": "התשובה: " + it["a"], "why": plain(q["options"][it["ok"]].get("why"))}]
                if plain(q.get("explanation")) and plain(q.get("explanation")) not in steps[0]["why"]:
                    steps.append({"t": plain(q.get("explanation"))})
            else:
                steps = [{"t": it["explain"] or "מציבים את הנתונים בנוסחה של הסעיף."}, {"t": "התשובה: " + it["a"]}]
            it["steps"] = [s for s in steps if s.get("t")]
            problems.append(it)
            ids.append(it["id"])
            used.add(k)
        L["practice"] = ids
        if form_a:
            L["test"] = {"pass": math.ceil(0.8 * len(form_a)), "forms": [form_a, form_b]}
        L["deep"] = {"kind": CID, "palette": {}, "blocks": deep.blocks}
        if tid in video_of:
            L["video"] = {"id": video_of[tid]}
        if (j + 1) in media["lessons"]:
            L["podcast"] = {**media["lessons"][j + 1], "n": L["n"]}
        read_w = sum(words(" ".join([s["sum"]["lead"]] + s["sum"]["paras"])) for s in sections if s["id"] in L["sections"])
        L["minutes"] = max(3, round(read_w / 160)) + (max(5, round(len(ids) * 1.1)) if ids else 0) + (10 if form_a else 0)
        if WHOLE_TIME:      # the time the topic really takes: also its reading in full, its simulations and its video
            L["minutes"] = round(whole_min + 0.75 * len(form_a or []) + video_min.get(tid, 0))
        lessons.append(L)

    # --- review cards: one per atom; the later review stages are its variants
    cards = []
    rv = {}
    for k in data.get("review", {}).get("items", []):
        q = Q.get(k)
        m = re.match(r"q-r-(.+)-(\d+)$", k)
        if q and m:
            rv.setdefault(m.group(1), []).append((int(m.group(2)), k, q))
    for atom, lst in rv.items():
        its = [(k, q, item(q)) for _, k, q in sorted(lst)]
        its = [x for x in its if x[2]]
        if not its:
            continue
        k, q, first = its[0]
        sec = atom_sec.get(atom) or (q.get("anchor") if q.get("anchor") in sec_meta else None)
        if not sec:
            continue
        card = {"id": f"{pid}-r-{atom}", "sec": sec, "kc": f"{pid}k-{atom}" if atom in atom_sec else None, **first}
        if card["kc"] is None:
            del card["kc"]
        if len(its) > 1:
            card["variants"] = [x[2] for x in its[1:]]
        cards.append(card)

    # --- sources, dictionary, what you will know
    sources = []
    if summary is not None:
        for ul in summary.find_all(lambda x: x.tag == "ul" and "sources" in x.cls):
            for li in ul.els():
                a = next(li.find_all(lambda x: x.tag == "a" and re.match(r"https?://", x.attrs.get("href", ""))), None)
                sources.append({"id": f"S-{pid}-{len(sources) + 1}", "kind": "read", "title": ptext(li), "publisher": "", "url": a.attrs["href"] if a else ""})
    cans = []
    if opening is not None:
        brief = next(opening.find_all(lambda x: x.tag == "div" and "brief" in x.cls), None)
        ul = next((x for x in brief.els() if x.tag == "ul"), None) if brief else None
        cans = [ptext(li).rstrip(". ") for li in ul.els()] if ul else []
    if not cans:
        cans = [plain(x).rstrip(". ") for x in data.get("objectives", [])]
    terms = [glossary_term(g) for g in data.get("glossary", [])]

    hours = max(1, round(entry.get("minutes", 120) / 60))
    pack = {
        "id": pid, "domain": CID, "slug": slug, "n": title, "en": entry.get("en") or (EN.get(n, "") if CID == "apollo" else ""), "num": n, "version": 1, "built": built, "flow": "precise",
        "learner": {"role": CAMPUS.get("learner", {}).get("role", ""), "goal": CAMPUS.get("learner", {}).get("goal", "הבנה ויישום")},
        "finalCan": "; ".join(cans) + ".", "cans": cans, "why": plain(entry.get("guiding_question")), "hours": hours,
        "srcNote": "מקורות להעמקה, מתוך הפרק",
        "kc": kcs, "facts": {}, "sources": sources, "terms": terms, "sections": sections, "lessons": lessons, "cards": cards,
        "exercises": [], "problems": problems, "test": test, "explain": [], "sims": [], "videos": videos, "stageVideos": stage_videos,
        # key: which rows of campus.course_media belong to this pack (what an admin uploads on /admin/media.html)
        "media": {"podcast": media["podcast"], "slides": media["slides"], "key": {"course": CID, "chapter": data["meta"]["id"]}},
    }
    if data.get("guide"):
        pack["guide"] = guide_of(data["guide"], pid, ch, slug, topics)
    if PHOTOS:
        pack["photos"] = dict(PHOTOS)
    stats = {"lessons": len(lessons), "sections": len(sections), "checks": sum(1 for s in sections if "check" in s), "sims": len(all_sims),
             "problems": len(problems), "test": len(test), "cards": len(cards), "videos": len(videos),
             "deep_words": sum(b.get("w", 0) for L in lessons for b in L["deep"]["blocks"])}
    return pack, all_sims, asks, stats, hours, cans


# ---------------------------------------------------------------- the course (domain)
# What the campus says about a course and the look of its parts come from the "campus" block of its course.json
# (docs/adding-a-course.md); a part without its own look takes one of these.
PART_LOOKS = [
    {"hue": "#7FB2F0", "photo": "media/slides/s1-iss-over-earth.jpg", "credit": "תחנת החלל הבין־לאומית מעל קימור כדור הארץ, 2010 · NASA"},
    {"hue": "#F2B66D", "photo": "media/slides/sp0-sdo-x-flare.jpg", "credit": "התלקחות מסוג X, כפי שצילמה החללית SDO באור על-סגול קיצוני (29.3.2014) · NASA/SDO"},
    {"hue": "#7FD6B0", "photo": "media/crop_iss040e073872.jpg", "credit": "קהיר וישראל בלילה, מתחנת החלל · NASA"},
    {"hue": "#C3A6F2", "photo": "media/crop_KSC-20250115-PH-FMX02_0001.jpg", "credit": "שיגור Falcon 9 בלילה, 2025 · NASA"},
]
CAMPUS = {}   # the "campus" block of the course being built (main() sets it)


def build_domain(course, packs_meta):
    by_slug = {e["slug"]: e for e in course["chapters"]}
    branches, parts, labels = [], [], []
    for i, p in enumerate(course["parts"]):
        name = plain(p["title"]).split("·", 1)[-1].strip()
        own = (CAMPUS.get("parts") or [])
        P = {"n": name, "role": plain(p.get("sub")), "why": plain(p.get("sub")), "label": name, **PART_LOOKS[i % len(PART_LOOKS)], **(own[i] if i < len(own) else {})}
        tops = []
        for slug in p["chapters"]:
            e = by_slug[slug]
            m = packs_meta.get(slug)
            if not m:
                continue
            tops.append({"id": m["id"], "n": e["title"], "en": e.get("en") or (EN.get(e["n"], "") if CID == "apollo" else ""), "c": "core", "h": m["hours"],
                         "what": plain(e.get("guiding_question")), "can": "; ".join(m["cans"]) + ".", "pre": [], "inPath": True, "site": f"פרק {e['n']}"})
        if not tops:
            continue
        branches.append({"id": f"{PREFIX}b{i + 1}", "n": name or P["n"], "why": P["why"], "hue": P["hue"], "role": P["role"], "photo": P["photo"], "credit": P["credit"], "topics": tops})
        labels.append(P["label"])
        parts.append({"n": plain(p["title"]), "w": plain(p.get("sub")), "ids": [t["id"] for t in tops], "why": P["why"], "kind": "topics"})
    C = CAMPUS
    name = C.get("name") or course.get("name") or CID
    return {
        "id": CID, "n": C.get("n") or name, "name": name, "add": C.get("add") or course.get("add", ""), "en": C.get("en") or course.get("en", ""),
        "basis": C.get("basis") or "נבנה אוטומטית מחומרי הקורס (tools/build_hub_apollo.py).",
        "learner": {"role": (C.get("learner") or {}).get("role", ""), "goal": (C.get("learner") or {}).get("goal", "הבנה ויישום"),
                    "final": (C.get("learner") or {}).get("final") or course.get("goal", "")},
        "one": C.get("one") or course.get("goal", ""),
        "unitOne": "פרק", "unitMany": "פרקים", "patchLabels": labels,
        "branches": branches, "side": [], "parts": parts,
        "packs": {m["id"]: f"packs/{CID}/{m['id']}.json" for m in packs_meta.values()},
    }


# ---------------------------------------------------------------- the simulations, each on a page of its own
def name_over(at, two, three):
    """Two sliders or more under a wide drawing stand side by side, two or three in a line (three, from deck() in engine/campus.js), and each has its name and its number over it,
    as in a narrow place and on the whole screen of a computer: every slider has the whole width of its column. All in one line, a long name or number ran over the slider beside it.
    at: what the page is there; two, three: the places that are wide enough."""
    return f"""@media{two}{{
  {at} .dk-many .dk-slide{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 30px;align-items:end}}
  {at} .dk-many .ctl{{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 10px;align-items:end;min-height:0}}
  {at} .dk-many .ctl-name{{max-width:none;line-height:1.3}}
  {at} .dk-many .ctl-val{{grid-area:1/2;min-width:0;font-size:17px;line-height:1.2;text-align:left}}
  {at} .dk-many .ctl input[type=range]{{grid-area:2/1/auto/span 2;width:100%;margin:-2px 0 0}}
}}
@media{three}{{
  {at} .dk-many .dk-slide.three{{grid-template-columns:repeat(3,minmax(0,1fr));column-gap:26px}}
}}
"""


def tablet(w):
    """The whole screen, at least w wide, where the controls stand under the drawing: neither a phone on its side nor a computer, which have them beside it (html.full in EMBED_CSS)."""
    return ",".join(f"(min-width:{w}px) and (min-height:461px) and {x}" for x in ("(max-width:899px)", "(max-aspect-ratio:1499/1000)", "(max-height:599px) and (hover:none)"))


EMBED_CSS = """
/* one simulation in a frame inside the Space Campus deep reading */
html{background:transparent;scroll-behavior:auto;scroll-padding-top:0;margin:0!important;padding:0!important}
/* a finger on a figure: no flash of the browser and no selected words, as on the screen around it (maslul/app.css) */
html{-webkit-tap-highlight-color:transparent}
.sim-btn,[role=button],[role=slider]{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
body{background:transparent;overflow:hidden;font-size:16px;line-height:1.7;display:block!important;margin:0!important;padding:0!important}
body::before,body::after{display:none}
figure.sim{margin:0!important}
figure.sim.locked .sim-stage,figure.sim.locked .sim-controls{filter:none;pointer-events:auto;opacity:1}
figure.sim.locked::after{display:none}
/* a simulation that fills the box its screen gives it: the stage of a lesson (?stage, every simulation of the chapter, one at a
   time) or one simulation alone (?fill). The picture takes all the height that the controls leave, on the colour of the
   screen behind it, with no frame and no caption of its own */
html.fill{color-scheme:dark}      /* as the screen around it, else the browser paints a white page behind the drawing */
html.fill,html.fill body{height:100%}
html.fill figure.sim{height:100%;display:flex;flex-direction:column;padding:0;background:none;box-shadow:none;border-radius:0}
html.fill .sim-stage{flex:1 1 0;min-height:0;position:relative;display:grid;place-items:center;overflow:hidden}
html.fill .sim-stage canvas{border-radius:0;max-height:100%}
html.fill .sim-controls{flex:none;margin:0;display:grid;gap:8px;padding:10px 0 0}
html.fill figure.sim figcaption{display:none}
html.fill .dk-line{display:flex;align-items:center;gap:10px;min-width:0}
html.fill .dk-slide{flex:1 1 0;min-width:0;display:flex;flex-wrap:wrap;gap:4px 30px}
html.fill .dk-names,html.fill .dk-open{display:none}
html.fill .dk-row{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;min-width:0}
html.fill .dk-line>.dk-row{flex:1 1 0}
html.fill .ctl-val{flex:none;white-space:nowrap}      /* a number stays with its unit; it is the name beside it that breaks into lines */
html.fill .dk-bar{display:flex;align-items:center;gap:8px;min-height:50px}
html.fill .dk-words{flex:1 1 0;min-width:0;display:grid}
html.fill .dk-words>*{grid-area:1/1;min-width:0}
html.fill .dk-words>.sim-readout{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;min-height:0;line-height:1.5;visibility:hidden}
html.fill .said .dk-words>.sim-readout{visibility:visible}
html.fill .dk-i,html.fill .dk-open,html.fill .dk-play{position:relative;flex:none;width:44px;height:44px;place-items:center;color:var(--ink-2)}
html.fill :is(.dk-i,.dk-open,.dk-play):active{opacity:.55}
html.fill .dk-i{display:grid;margin-inline-start:auto;font:600 15px/1 "Rubik",sans-serif}
html.fill .dk-i::before{content:"";position:absolute;inset:9px;border:1.5px solid currentColor;border-radius:50%;opacity:.7}
html.fill :is(.dk-open,.dk-play) svg{width:22px;height:22px}
/* where the device asks for less motion a drawing that can move has a button that gives it its time, and takes it back (plays() in engine/campus.js). While there is nothing to start its place
   is kept, so the line does not jump; and it is still seen, faint, under a hand that has just pressed it */
html.fill .dk-play{display:grid;padding:0}
html.fill .dk-play span{display:none}
html.fill .dk-play+.dk-open{margin-inline-start:-6px}      /* each of the two has room of its own around its sign */
html.fill .dk-play.off{opacity:.35}
html.fill .dk-play.off:not(:focus){visibility:hidden}
/* the sandbox of a mission (data-ctl="*"): where there is no room for all its controls, one button with words opens it with all of them */
html.fill .dk-line.all{display:none}
html.fill :is(.dk-open.dk-all,.dk-none .dk-play){flex:1 1 0;max-width:420px;margin-inline:auto;width:auto;grid-auto-flow:column;justify-content:center;gap:10px;padding:0 16px;color:var(--text);font:600 16px/1.2 "Rubik",sans-serif;isolation:isolate}
html.fill :is(.dk-all,.dk-none .dk-play)::before{content:"";position:absolute;inset:2px 0;z-index:-1;border-radius:99px;background:var(--panel-3);box-shadow:inset 0 0 0 1px var(--hair)}
html.fill .dk-none .dk-play span{display:inline}      /* it stands there alone, so it says what it does */
html.fill .dk-note{position:absolute;inset-inline:12px;inset-block-end:8px;z-index:3;background:rgba(10,14,30,.94);border-radius:14px;padding:12px 16px}
html.fill .dk-note[hidden]{display:none}
html.fill .dk-note .sim-note{color:var(--text);font-size:14px;line-height:1.55}
html.fill .dk-note .sim-note::before{content:none}
/* its caption, in the words of the chapter: what is seen, and what every line and colour of it is. Beside a text that is read (html.cap:
   the screen says so) it stands under the controls. A hand on the figure brings the line of this moment to the same place, and then the
   caption waits behind the small button, with what the drawing simplifies */
html.fill .dk-cap{display:none;color:var(--muted);font-size:14.5px;line-height:1.5;text-wrap:pretty}
html.cap:not(.full) .dk-bar{align-items:flex-start}
html.cap:not(.full) .dk-words>.dk-cap{display:block}
html.cap:not(.full) .dk-words>.sim-readout{font-size:14.5px;color:var(--muted)}
html.cap:not(.full) .said .dk-words>.dk-cap:has(+.sim-readout:not(:empty)){visibility:hidden}
html.cap:not(.full) .dk-i{margin-top:-10px}      /* its ring is on the first line */
html.cap:not(.full) .said .dk-note .dk-cap{display:block;color:var(--text);margin-bottom:.6em}
/* the stage: the simulations lie one on the other, and the one that is asked for is seen */
html.stage #stage{position:absolute;inset:0;overflow:hidden}
html.stage figure.sim{position:absolute;inset:0;height:auto;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s}
html.stage figure.sim.on{opacity:1;visibility:visible}
html.stage figure.sim.swap{transition:none}      /* the other form of the same drawing, in a place that changed: at once */
/* beside a text that is read a figure takes the room it needs, and no more: the drawing stands on its controls, and the two are one
   figure in the middle of the place (stand() in engine/campus.js) */
@media(max-width:480px) and (min-height:331px),(min-width:481px) and (min-height:381px){
  html.stage.cap:not(.full) figure.sim{translate:0 var(--up,0)}
  html.stage.cap:not(.full) .sim-stage>canvas{translate:0 var(--down,0)}
  html.stage.cap:not(.full) .view-toggle{translate:0 var(--switch,0)}
  html.stage figure.glides{transition:opacity .3s ease,visibility .3s,translate .32s cubic-bezier(.77,0,.175,1)}
  html.stage .glides .sim-stage>:is(canvas,.view-toggle){transition:translate .32s cubic-bezier(.77,0,.175,1)}
}
/* "drag here", over the drawing: only where there is no control to press. Elsewhere the line beside the drawing says what to try */
html.stage .sim-stage .grab-hint,html.stage .sim-stage .orbit-hint{position:absolute;inset:auto 8px 6px auto;margin:0}
html.stage figure.sim:has(.sim-controls :is(input,.sim-btn)) :is(.grab-hint,.orbit-hint){display:none}
@media(max-width:480px){
  html.stage .sim-controls,html.fill .sim-controls{padding-inline:16px 6px}
  html.fill .ctl{flex-wrap:nowrap;min-width:0}
  html.fill .ctl-name{flex:0 1 auto;font-size:14px;line-height:1.25}
  html.fill .ctl input[type=range]{min-width:96px}      /* a long name breaks into two lines, and the slider keeps a way to go */
  html.fill .sim-readout{font-size:15px}
  /* beside the reading: one line */
  html.fill:not(.full) .sim-controls{padding-top:4px}
  html.fill:not(.full) .dk-open{display:grid}
  html.fill:not(.full) .dk-line.all{display:flex;padding-inline-end:10px}      /* as far from the one side as from the other */
  html.fill:not(.full) .dk-bar,html.fill:not(.full) :is(.dk-line~.dk-row,.sim-controls>.dk-slide),html.fill:not(.full) .ctl:not(.on){display:none}
  html.fill:not(.full) .dk-line>.dk-row{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
  html.fill:not(.full) .dk-line>.dk-row>*{flex:none}
  /* on the whole screen: everything, one slider at a time chosen by its name */
  html.full .dk-many .dk-names{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}
  html.full .dk-name{flex:none;min-height:44px;padding:0 12px;font-size:15px;color:var(--muted);border-radius:99px;white-space:nowrap}
  html.full .dk-name[aria-pressed=true]{color:var(--text);font-weight:600}
  html.full .dk-many .ctl:not(.on),html.full .dk-many .ctl-name{display:none}
  html.full .sim-stage{flex:1 0 max(190px,42vh)}      /* and the drawing is never less than this: on a low screen the controls under it roll */
  html.full .sim-controls{flex:0 1 auto;min-height:0;padding-bottom:18px}
}
/* the narrow places, a small phone and a phone on its side: a smaller number, and where there is height for it the name and the number
   stand over the slider, which keeps its whole way */
@media(max-width:374px){
  html.stage .ctl{gap:8px}
  html.stage .ctl-val{font-size:16px;min-width:64px}
  html.stage .ctl input[type=range]{min-width:76px}
}
@media(max-width:330px),(max-width:374px) and (min-height:260px){
  html.stage .ctl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 8px}
  html.stage .ctl-name{max-width:none}
  html.stage .ctl-val{grid-area:1/2;min-width:0;text-align:left}      /* over the end of its slider */
  html.stage .ctl input[type=range]{grid-area:2/1/auto/span 2;width:100%}
}
/* so it is in every narrow place where a second button stands in the line (.dk-play) */
@media(max-width:480px) and (min-height:260px){
  html.stage:not(.full) .plays .ctl.on{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 8px}
  html.stage:not(.full) .plays .ctl-name{max-width:none}
  html.stage:not(.full) .plays .ctl-val{grid-area:1/2;min-width:0;text-align:left}
  html.stage:not(.full) .plays .ctl input[type=range]{grid-area:2/1/auto/span 2;width:100%}
}
/* and where one line is all there is, above the text on a phone, the slider may be as short as on the smallest one, or a long number runs under that button */
@media(max-width:480px) and (max-height:259px){ html.stage:not(.full) .plays .ctl input[type=range]{min-width:76px} }
/* wide but low, in an article in a low window of a computer and on a phone on its side: one line here too, or little is left for the drawing. Up to 380px, and
   the engine (lies() in engine/campus.js) and the lesson (tight() in maslul/lesson.js) go by the same number */
@media(min-width:481px) and (max-height:380px){
  html.stage:not(.full) .sim-controls{padding:4px 6px 0}
  html.stage:not(.full) .dk-open{display:grid}
  html.stage:not(.full) .dk-line.all{display:flex}
  html.stage:not(.full) .dk-bar,html.stage:not(.full) :is(.dk-line~.dk-row,.sim-controls>.dk-slide),html.stage:not(.full) .ctl:not(.on){display:none}
  html.stage:not(.full) .dk-line>.dk-row{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
  html.stage:not(.full) .dk-line>.dk-row>*{flex:none}
}
/* everywhere else it has all its controls under it already, and the button that opens it stands at the corner of the drawing, over the
   end of the first line; so it does in the sandbox of a mission, which needs no words there */
@media(min-width:481px) and (min-height:381px){
  html.stage:not(.full) .dk-open{display:grid}
  html.stage :is(.dk-open,.dk-play){align-self:start}
  html.stage:not(.full) .sim-controls{position:relative}
  html.stage:not(.full) :where(figure:not(.dk-wait)) .dk-line.all{display:flex;position:absolute;inset-inline-end:0;top:10px}
  html.stage:not(.full) :where(figure:not(.dk-wait)) .dk-all{flex:none;width:44px;margin:0;padding:0;color:var(--ink-2)}
  html.stage:not(.full) :where(figure:not(.dk-wait)) .dk-all::before{content:none}
  html.stage:not(.full) :where(figure:not(.dk-wait)) .dk-all span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  /* a sandbox with many sliders: they wait for the whole screen, so the drawing has the room, and the button says where they are */
  html.stage:not(.full) .dk-wait .dk-line.all{display:flex}
  html.stage:not(.full) .dk-wait .dk-line~:is(.dk-slide,.dk-row){display:none}
  html.stage:not(.full) .all~:is(.dk-slide,.dk-row){margin-inline-end:54px}
  html.stage:not(.full) .plays .all~:is(.dk-slide,.dk-row){margin-inline-end:108px}
}
/* there, and on the whole screen of a tablet, the names stand over the sliders (name_over). A place 520 px wide, beside the text on a wide computer screen, is high: there each slider has a line of its own */
""" + name_over("html.fill:not(.full)", "(min-width:530px) and (min-height:381px),(min-width:481px) and (min-height:381px) and (max-height:460px)", "(min-width:600px) and (min-height:381px)") \
    + name_over("html.full", tablet(530), tablet(700)) + """\
/* a line of buttons that rolls: where more of them are hidden it fades (lines() in engine/campus.js) */
html.stage:not(.full) .dk-line>.dk-row.long,html.full .dk-names.long{
  -webkit-mask-image:linear-gradient(to right,rgba(0,0,0,calc(1 - var(--cl,1))),#000 30px,#000 calc(100% - 30px),rgba(0,0,0,calc(1 - var(--cr,0))));
  mask-image:linear-gradient(to right,rgba(0,0,0,calc(1 - var(--cl,1))),#000 30px,#000 calc(100% - 30px),rgba(0,0,0,calc(1 - var(--cr,0))))}
/* narrow but tall, beside the text of a study page: it says by itself what it shows, under its controls (tells() in maslul/lesson.js) */
@media(max-width:480px) and (min-height:400px){
  html.stage:not(.full) .dk-bar{display:flex;align-items:flex-start;min-height:4.6em}
  html.stage:not(.full) .dk-words>.sim-readout{-webkit-line-clamp:3;font-size:14.5px;color:var(--muted)}
}
/* while the drawing grows to its large place, or goes back to its small one (grow() in maslul/lesson.js), what stands beside it waits, and comes when it is there */
html.grows .sim-controls{animation:comes .24s cubic-bezier(.23,1,.32,1) .2s backwards}
@keyframes comes{from{opacity:0}}
/* controls that are more than their room roll, and the last line fades to say so. What has rolled up fades too (--cu, from lines() in engine/campus.js), and before the way
   back where that stands over them (--head) */
html.full .sim-controls{grid-auto-rows:max-content;align-content:start;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;--head:0px;
  -webkit-mask-image:linear-gradient(rgba(0,0,0,calc(1 - var(--cu,0))) var(--head),#000 calc(var(--head) + 10px),#000 calc(100% - 18px),transparent);
  mask-image:linear-gradient(rgba(0,0,0,calc(1 - var(--cu,0))) var(--head),#000 calc(var(--head) + 10px),#000 calc(100% - 18px),transparent);
  clip-path:inset(calc(var(--cu,0)*var(--head)) 0 0);scroll-padding-block:calc(var(--head) + 10px) 20px}      /* what is not seen there is not pressed either, and what the keyboard comes to is not under it */
/* on the whole screen both are there in full, the caption first: under it room for four lines is kept, so a slider does not move
   away from the finger when the simulation says one line more */
html.full .dk-bar{align-items:flex-start}
html.full .dk-words{display:block}
html.full .plays .dk-line{display:flex}
html.full .dk-words>.dk-cap{display:block;margin-bottom:.5em}
html.full .dk-words>.sim-readout{display:block;min-height:6em;visibility:visible}
@media(min-width:481px){html.full .sim-controls{padding:10px 20px 18px}}
/* on the whole screen of a phone that lies on its side, and of a computer, the drawing takes the whole height, and in a column beside it stand, one under the
   other, the way back to the reading (.les-shut in maslul/lesson.css, on the line of the small button), the controls and the words. Both questions stand in
   lesson.css too, that of a computer with a higher window: under the frame there may be a line of what is asked for */
@media(min-width:481px) and (max-height:460px),(min-width:900px) and (min-aspect-ratio:3/2) and (hover:hover),(min-width:900px) and (min-aspect-ratio:3/2) and (min-height:600px){
  html.full figure.sim{--col:clamp(270px,38vw,340px);flex-direction:row-reverse;align-items:stretch}
  html.full .sim-controls{position:relative;--head:42px;width:var(--col);box-sizing:border-box;gap:6px;padding:50px 20px 16px}
  html.full .dk-slide{display:grid;grid-template-columns:minmax(0,1fr);gap:0 26px}
  html.full .dk-line{flex-wrap:wrap}
  html.full .dk-line>:is(.dk-slide,.dk-row){flex:1 1 100%}
  html.full .dk-play{order:-1;width:auto;min-height:40px;height:auto;grid-auto-flow:column;gap:8px;padding:6px 14px 6px 18px;border-radius:99px;background:var(--panel-3);box-shadow:inset 0 0 0 1px var(--hair);color:var(--text);font-size:15px}
  html.full .dk-play svg{width:18px;height:18px}
  html.full .dk-play span{display:inline}
  html.full .ctl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 12px;align-items:start}      /* not baseline: there Safari 15 gives each part only the width of its words */
  html.full .ctl-name{max-width:none;padding-top:4px;font-size:inherit}
  html.full .ctl-val{grid-area:1/2;min-width:0;text-align:left}
  html.full .ctl input[type=range]{grid-area:2/1/auto/span 2;width:100%}
  html.full .dk-words>.sim-readout{min-height:0}
  html.full .dk-i{position:absolute;top:6px;right:calc(var(--col) - 58px);margin:0}
  html.full .dk-note{inset:0 0 auto auto;max-width:460px}      /* under the hand that asked for it, at the corner beside the button */
}
/* on the phone the column is longer than the screen: the lines of the sliders, which are high for a finger, stand closer, and once a hand has moved something the numbers
   take the place of the caption, as beside a text that is read */
@media(min-width:481px) and (max-height:460px) and (pointer:coarse){
  html.full .ctl input[type=range]{margin:-6px 0}
  html.full .said .dk-words>.dk-cap:has(+.sim-readout:not(:empty)){display:none}
  html.full .said .dk-note .dk-cap{display:block;color:var(--text);margin-bottom:.6em}
  html.full .dk-note{inset:8px 8px auto;max-width:none}      /* the drawing is hardly wider than the note there: a strip of it at one side would look like a fault */
}
/* a computer has the room for a wider column and for air, also around the drawing */
@media(min-width:900px) and (min-aspect-ratio:3/2) and (hover:hover),(min-width:900px) and (min-aspect-ratio:3/2) and (min-height:600px){
  html.full figure.sim{--col:clamp(330px,28vw,420px)}
  html.full .sim-stage{margin:20px 4px 20px 20px}
  html.full .sim-stage canvas{border-radius:14px}
  html.full .sim-controls{align-content:safe center;gap:14px;padding:58px 28px 20px 24px}
  html.full .dk-slide{gap:clamp(4px,1.6vh,18px) 26px}
  html.full .dk-bar{margin-top:6px;padding-top:16px;border-top:1px solid var(--hair)}
  html.full .dk-cap{font-size:15.5px}
  html.full .dk-words>.sim-readout{min-height:7.5em}
  @media(min-height:600px){html.full .ctl-choice,html.full .ctl-choice>.ctl-name{flex:0 0 100%;margin:0}}      /* each on lines of its own, and its name over it, as over a slider */
  /* more than six sliders (dk-wait) stand two in a line, in a wider column. In a low window so do five or more, and there is less air */
  html.full figure.dk-wait{--col:clamp(440px,38vw,540px)}
  html.full .dk-wait .dk-slide{grid-template-columns:repeat(2,minmax(0,1fr))}
  @media(max-height:740px){
    html.full .sim-controls{gap:12px;padding-block:52px 14px}
    html.full .dk-slide{row-gap:clamp(2px,1.1vh,8px)}
    html.full .dk-bar{margin-top:0;padding-top:12px}
    html.full .dk-words>.sim-readout{min-height:6em}
  }
  @media(max-height:690px){
    html.full figure.sim:has(.dk-slide>.ctl:nth-child(5)){--col:clamp(440px,38vw,540px)}
    html.full .dk-slide:has(>.ctl:nth-child(5)){grid-template-columns:repeat(2,minmax(0,1fr))}
  }
}
@media(prefers-reduced-motion:reduce){html.stage figure.sim,html.stage .glides .sim-stage>:is(canvas,.view-toggle){transition:none}}
/* on the light paper of a study page (the screen says so: st.day), and in the glossary beside it (?gl=light&day): the colours of the drawings, dark enough to be read on it. EMBED_JS changes
   those that a drawing names by itself */
html.day :is(.theme-dark,figure.sim){color-scheme:light}      /* the page itself keeps the scheme of its frame, else it is painted and not clear */
html.day,html.day .theme-dark,html.day figure.sim{
  --bg:#EEF2F7;--bg2:#E2E8F1;--panel:#FDFEFF;--panel-3:#DFE6F0;--line:#B4C0D4;--sky:#EEF2F7;--sky-sunk:#EEF2F7;--sheet:#FFFFFF;
  --hair:rgba(20,27,61,.12);--hair-2:rgba(20,27,61,.24);--lip:rgba(255,255,255,.8);--shadow:rgba(40,44,70,.22);
  --text:#141B3D;--ink-2:#353E63;--muted:#56608A;
  --star:#E0950C;--star-hot:#7A4A00;--star-deep:#C88A00;--on-star:#FFFFFF;--flare:#A9371B;--ice:#1F4BD0;
  --a:#2580C4;--b:#DE5B22;--c:#12916C;--d:#D9446D;--e:#7E58D6;--you:#E0950C;      /* words in these colours are drawn darker (ink). No colour here is plain white: on a map each of them goes back to its night (night), and a white that a drawing names stays white */
  --accent:#1F4BD0;--ok:#0F8A50;--bad:#BD2E45
}
html.day :is(.ctl-val,.sim-readout b){color:#875000}
html:is(.day,.gl-light) .ctl input[type=range]{--knob:#C27800;--groove:rgba(20,27,61,.18)}      /* an amber deep enough to stand out from the paper (3:1) */
html.day .dk-note{background:rgba(255,255,255,.96);box-shadow:0 6px 24px rgba(40,44,70,.16)}
html.day :is(.view-toggle,.orbit-hint,.grab-hint){background:rgba(255,255,255,.88)}
html.day .view-btn[aria-pressed="true"]{color:#141B3D}
/* a drawing inside a card of the glossary (the address carries ?gl=light or ?gl=dark, the theme of the screen around it):
   as the chapter pages drew it (.gl-viz in campus.css), straight on the card with no box of its own, small, its controls
   in small type; and in the colours of the screen, so in the light theme its lines are dark on the light card */
html.gl figure.sim{padding:0;background:none;box-shadow:none;border-radius:0}
html.gl body{font-family:"Rubik","Noto Sans Hebrew","Segoe UI",Arial,sans-serif;font-size:13px;line-height:1.6;color:var(--text)}
html.gl .sim-stage canvas{border-radius:8px}
/* small (the user, 2026-12-21: "make them smaller"): at most 230 px wide, in the middle of the card */
html.gl .sim-stage{position:relative;max-width:230px;margin-inline:auto}
/* its time in the learner's hands (Campus.embed, timeHold): a small row under the picture, the pause button and the hint */
html.gl .tm-bar{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:4px}
html.gl .tm-pp{flex:none;width:26px;height:26px;padding:0;display:grid;place-items:center;border-radius:50%;
  border:1px solid var(--line);background:var(--panel);color:var(--muted);font:12px/1 "Rubik",sans-serif;cursor:pointer;opacity:.85}
html.gl .tm-pp:hover,html.gl .tm-pp:focus-visible{opacity:1;color:var(--text);border-color:var(--accent)}
html.gl .tm-pp:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
html.gl .sim-stage .grab-hint,html.gl .sim-stage .orbit-hint{position:static;width:fit-content;max-width:100%;margin:4px auto 0;padding:0 8px;
  font-size:11.5px;line-height:1.6;color:var(--muted);background:none;box-shadow:none}
html.gl .sim-stage .tm-bar .grab-hint,html.gl .sim-stage .tm-bar .orbit-hint{margin:0}
html.gl .view-3d .tm-bar .scrub-hint{display:none}   /* there a drag turns the globe, and does not run the time */
html.gl .grab-stage.grab-used .grab-hint:not(.scrub-hint),html.gl .scrub-stage.scrub-used .scrub-hint,html.gl .orbit-stage.orbit-used .orbit-hint{opacity:.5}
html.gl .sim-controls{gap:6px 12px;margin-top:6px}
html.gl .ctl{flex-basis:100%;font-size:13px;gap:8px}
html.gl .ctl input[type=range]{min-width:0}
html.gl .ctl-val{min-width:0;font-size:16px}
html.gl .sim-readout,html.gl figure.sim figcaption,html.gl .sim-btn{font-size:13px}
html.gl figure.sim figcaption{margin-top:4px}
html.gl-dark{color-scheme:dark}
html.gl-dark,html.gl-dark .theme-dark,html.gl-dark figure.sim{
  --bg:#1C2656;--bg2:#1C2656;--panel:#151D45;--panel-3:#27316A;--line:#3A4688;--sky-sunk:#1C2656;
  --text:#F2F5FF;--ink-2:#D5DBF5;--muted:#A1ABD6;--you:#FFC233;--star:#FFC233;--star-hot:#FFD978;--accent:#9DB6FF;
}
html.gl-light{color-scheme:light}
/* No colour of the engine is pure white here: `night` in EMBED_JS would take every white word on a photograph for that colour, and write it in the dark one it has at night. */
html.gl-light,html.gl-light .theme-dark,html.gl-light figure.sim{
  --bg:#EBF0FA;--bg2:#EBF0FA;--panel:#FDFEFF;--panel-3:#E0E6F3;--line:#B9C4DE;--sky-sunk:#EBF0FA;--sky:#EBF0FA;--sheet:#FFFFFF;
  --hair:rgba(20,27,61,.11);--hair-2:rgba(20,27,61,.2);--lip:rgba(255,255,255,.8);--shadow:rgba(40,44,70,.22);
  --text:#141B3D;--ink-2:#353E63;--muted:#59628A;
  --star:#B97A00;--star-hot:#6E4B00;--star-deep:#C88A00;--on-star:#FFFFFF;--flare:#A9371B;--ice:#1F4BD0;
  --a:#196B9C;--b:#A94717;--c:#0E745A;--d:#B83453;--e:#7046C4;--you:#895700;
  --accent:#1F4BD0;--ok:#0F9153;--bad:#BD2E45;
}
"""
# The first script of the page of a simulation, before the engine and the drawings. A drawing lives in a frame, and the site's log of faults
# (admin/report-errors.js) is kept by the page around it: what goes wrong here is handed over, with the name of the drawing. Nobody sees the console of a learner.
FAULT_JS = """window.campusFault = function (e, id, n) {
  var log, top = window.parent !== window; try { log = top && window.parent.CampusErrors; } catch (x) { return; }
  if (log) log.report('sim ' + (id || location.hash.slice(1) || '?') + ': ' + (e && e.message || e), { source: 'sim', stack: e && e.stack });
  else if (top && !(n > 3)) setTimeout(window.campusFault, 4000, e, id, (n || 0) + 1);      /* the log comes a little after the page */
};
window.addEventListener('error', function (e) {
  if (e.message && (window.Campus || e.error instanceof SyntaxError)) window.campusFault(e.error || e.message, window.campusNow && window.campusNow());      /* without the engine: a file that did not come, and the page is asked for anew */
});
"""

EMBED_JS = """/* Shows the one simulation named in the address (#id) and tells the campus page how tall it is, or is the stage of a lesson. */
(function () {
  /* The drawings are the largest file of this page, and the first that a weak line loses. Without it there is nothing to show: "ready" is not
     said, and the campus asks for the page anew (bring() in maslul/app.js) */
  if (!window.Campus || window.Campus.any && !window.Campus.any()) return;
  var id = decodeURIComponent(location.hash.slice(1)), fig = document.getElementById('fig');
  var gl = /[?&]gl=(light|dark)(&|$)/.exec(location.search);       /* a drawing inside a card of the glossary, in the theme of the screen */
  if (gl) document.documentElement.className = 'gl gl-' + gl[1] + (/[?&]day(&|$)/.test(location.search) ? ' day' : '');
  function post(m) { try { if (window.parent !== window) window.parent.postMessage(m, '*'); } catch (e) {} }
  function mode(n) { return new RegExp('[?&]' + n + '(=|&|$)').test(location.search); }
  /* words that stand at the very edge of a drawing move in by the few pixels that would have been cut off them, and a little more (SIDE): on a
     phone the side of the drawing is the side of the screen. Words that follow something out of the picture leave with it: the further out, the
     weaker the pull, so nothing jumps */
  var pen = CanvasRenderingContext2D.prototype, write = pen.fillText, root = document.documentElement, SIDE = 5;
  function pull(out, most) { return out <= 0 ? 0 : out <= most ? out : Math.max(0, 2 * most - out); }
  /* What is read from left to right in a line of Hebrew (785 N, a minus sign with its number) is written between the marks U+2066 and U+2069. On a canvas Safari passes
     over them, and the number and its unit change places. So the piece is written in the older marks, which every browser knows: as an embedding, with a mark of the
     direction of the words around it on each side of it, so that the rest of the line stays where it was */
  var WORDS = 'A-Za-z\\u00c0-\\u00d6\\u00d8-\\u00f6\\u00f8-\\u02af\\u0370-\\u03ff\\u0590-\\u08ff\\u200e\\u200f\\u2066\\u2067', LETTER = new RegExp('[' + WORDS + ']'), ALL = new RegExp(LETTER.source, 'g'), NEXT = new RegExp('[0-9' + WORDS + ']');
  function rtl(sign) { return /[\\u0590-\\u08ff\\u200f\\u2067]/.test(sign); }
  function kept(s, c) {
    var q, a, z, way = c.direction; s = String(s); if (!/[\\u2066-\\u2068]/.test(s)) return s;
    if (way !== 'ltr' && way !== 'rtl') way = c.canvas.isConnected ? getComputedStyle(c.canvas).direction : 'ltr'; way = way === 'rtl';
    while ((q = /([\\u2066-\\u2068])([^\\u2066-\\u2069]*)\\u2069/.exec(s))) {
      a = s.slice(0, q.index).match(ALL); a = a ? rtl(a.pop()) : way;
      z = NEXT.exec(s.slice(q.index + q[0].length).replace(/[\\u2066-\\u2068][^\\u2066-\\u2069]*\\u2069/g, '')); z = !z ? way : /[0-9]/.test(z[0]) ? a : rtl(z[0]);      /* a number goes with the word before it */
      a = (a === z ? a : way) ? '\\u200f' : '\\u200e'; z = q[1] === '\\u2068' ? (LETTER.exec(q[2]) || [''])[0] : q[1];
      s = s.slice(0, q.index) + a + (rtl(z) ? '\\u202b' : '\\u202a') + q[2] + '\\u202c' + a + s.slice(q.index + q[0].length);
    }
    return s;
  }
  pen.fillText = function (s, x, y, most) {
    s = kept(s, this); var T = this.getTransform(), m, X, Y, was = this.fillStyle, now = was, paper = false, at = PAPER, on;
    if (!T.b && !T.c && T.a > 0 && T.d > 0) {
      m = this.measureText(s); X = x + T.e / T.a; Y = y + T.f / T.d;
      var l = m.actualBoundingBoxLeft - X, r = X + m.actualBoundingBoxRight - this.canvas.width / T.a, air = this.canvas.isConnected ? Math.min(SIDE, Math.max(0, -(l + r) / 2)) : 0;
      var a = pull(l + air, 24 + air), z = pull(r + air, 24 + air);
      if (!a || !z) x += a - z;
      y += pull(m.actualBoundingBoxAscent - Y, 16) || -pull(Y + m.actualBoundingBoxDescent - this.canvas.height / T.d, 8);
    }
    if (light(this)) {
      if (this.canvas.land && !m) m = this.measureText(s);
      paper = !this.canvas.land || !over(this, x - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent, x + m.actualBoundingBoxRight, y + m.actualBoundingBoxDescent); now = paper ? ink(was, 4.5, 1) : night(was);
    }
    if (most === undefined) most = 1e4;
    var o = X !== undefined && word(this, T, m, [s, x, y, most], now, paper);
    if (o && paper && (on = stands(this.canvas.marks, o)) && on !== SHEET) { at = shown(on, 0.8); o.fill = now = lum(on[0], on[1], on[2]) < 0.18 ? night(was) : ink(was, 4.5, 1, on); }      /* on a dark bar the letters are light, as at night */
    if (now !== was) this.fillStyle = now;
    if (paper) edge(this, at, [s, x, y, most]);
    write.call(this, s, x, y, most); if (now !== was) this.fillStyle = was;
  };
  var SHEET = [238, 242, 247], PAPER = shown(SHEET, 0.8), halo = pen.strokeText, save = pen.save, restore = pen.restore, place = pen.setTransform, fill = pen.fill, stroke = pen.stroke, clip = pen.clip;
  pen.strokeText = function (s, x, y, most) { halo.call(this, kept(s, this), x, y, most === undefined ? 1e4 : most); };
  function shown(c, a) { return 'rgba(' + [0, 1, 2].map(function (n) { return Math.round(c[n]); }) + ',' + a + ')'; }
  function edge(c, colour, what) {      /* a thin edge around the letters, in the colour of what they stand on: of the page, or of a bar or a day of a calendar that was painted on it */
    var line = c.strokeStyle, w = c.lineWidth, j = c.lineJoin, dash = c.getLineDash();
    c.strokeStyle = colour; c.lineWidth = 3.5; c.lineJoin = 'round'; c.setLineDash([]); halo.apply(c, what);
    c.strokeStyle = line; c.lineWidth = w; c.lineJoin = j; c.setLineDash(dash);
  }
  /* No line runs through a word, as on a printed map. The words and the lines of a frame are kept until it is drawn, and then a word that a line crosses, one that
     was drawn before it or after it, is written once more over the line, with a thin edge in the colour of what it stands on (`grounds`). What was laid on a word
     (a plate, a point that is dragged) stays on it. */
  function marked(c) {
    var v = c.canvas, f = v.marks; if (f) return f;
    f = v.marks = { words: [], lines: [], grounds: [], rims: [] }; Promise.resolve().then(function () { v.marks = null; if (f.lines.length) f.words.forEach(function (o) { if (f.lines.some(function (q) { return meets(q, o); })) again(c, f, o); }); corners(c, f.grounds, f.rims); }); return f;
  }
  function word(c, T, m, what, fill, paper) {
    if (!c.canvas.isConnected || c.globalAlpha < 0.35 || !(m.width > 1)) return;
    var W = marked(c).words, x = what[1], y = what[2], b = { x0: T.e + T.a * (x - m.actualBoundingBoxLeft), y0: T.f + T.d * (y - m.actualBoundingBoxAscent), x1: T.e + T.a * (x + m.actualBoundingBoxRight), y1: T.f + T.d * (y + m.actualBoundingBoxDescent) };
    var o = { b: b, T: T, on: c.canvas.marks.grounds.length, what: what, fill: fill, paper: paper, font: c.font, align: c.textAlign, base: c.textBaseline, way: c.direction, alpha: c.globalAlpha };
    if (W.length < 200 && !(c.frame && !within(b, c.frame))) W.push(o); return o;
  }
  function line(c, m) {      /* m.P: straight pieces, in the pixels of the canvas; m.A: arcs */
    var P = m.P, A = m.A, q, i, L, a; if (!P || !P.length && !A || strong(c.strokeStyle) * c.globalAlpha < 0.25 || (L = marked(c).lines).length > 600) return;
    q = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, P: P, A: A };
    for (i = 0; i < P.length; i += 2) { if (P[i] < q.x0) q.x0 = P[i]; if (P[i] > q.x1) q.x1 = P[i]; if (P[i + 1] < q.y0) q.y0 = P[i + 1]; if (P[i + 1] > q.y1) q.y1 = P[i + 1]; }
    for (i = 0; A && i < A.length; i++) { a = A[i]; if (a.X - a.r < q.x0) q.x0 = a.X - a.r; if (a.X + a.r > q.x1) q.x1 = a.X + a.r; if (a.Y - a.r < q.y0) q.y0 = a.Y - a.r; if (a.Y + a.r > q.y1) q.y1 = a.Y + a.r; }
    L.push(q);
  }
  function laid(c, x0, y0, x1, y1, picture, m) {      /* something is laid on what was drawn until now */
    if (x0 > x1) { var x = x0; x0 = x1; x1 = x; } if (y0 > y1) { var y = y0; y0 = y1; y1 = y; } if (x1 - x0 < 10 || y1 - y0 < 10 || !c.canvas.isConnected) return;
    var f = marked(c), k = (picture ? 1 : strong(c.fillStyle)) * c.globalAlpha, b; if (k < 0.04) return;
    var whole = b = bounds(c, x0, y0, x1, y1); if (c.frame) b = cut(b, c.frame);
    if (k >= 0.45 && f.words.length) f.words = f.words.filter(function (o) { return o.b.x1 < b.x0 || o.b.x0 > b.x1 || o.b.y1 < b.y0 || o.b.y0 > b.y1; });
    if (k >= 0.45 && f.rims.length) f.rims = f.rims.filter(function (o) { return !within(o.b, b); });
    if (f.grounds.length < 400) return f.grounds[f.grounds.push({ x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1, P: m && m.P, A: m && m.A, k: k, is: !picture && typeof c.fillStyle === 'string' && c.fillStyle, im: picture, of: whole, round: b.round, by: c.frame && c.frame.by, how: c.globalCompositeOperation }) - 1];
  }
  /* A picture in a drawing has the corners of the photographs of the page: every photograph, map and dark scene that a drawing lays is cut to them, when the
     frame is done, and a frame around it goes round them with it. A corner is cut only where the picture ends inside the screen: at a side of the screen, where
     a drawing on a phone goes from side to side, it stays square (Campus.atSides). It is not cut where a ground goes on beside it, also one that is seen through:
     the land under a sky, a larger picture that it lies on, the strip of a chart behind its dark bands. A view that is drawn piece by piece is not known by
     itself: the drawing says where it stands (Campus.scene, which answers whether its corners are cut). On a card of the glossary a photograph and a map end the
     same way; the gas in a nozzle, and a picture that the drawing itself has rounded (asked at n, close to its corner), stay as they are. */
  var CORNER = 14, SCENE = { ground: 'map' }, atSides = window.Campus.atSides || function () { return [false, false]; };      /* an engine that a browser kept from before */
  window.Campus.scene = function (c, x, y, w, h) {
    if (!c.canvas.isConnected) return false; var b = bounds(c, x, y, x + w, y + h); if (c.frame) b = cut(b, c.frame);
    marked(c).grounds.push({ x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1, k: 1, im: SCENE, of: b, by: c.frame && c.frame.by }); return true;
  };
  function ends(c, all, g) {      /* the picture g as it is seen, how round it is (r), and which of its corners are its own (at) */
    var v = c.canvas, s = v.width / v.clientWidth, x0 = Math.max(0, g.x0), y0 = Math.max(0, g.y0), x1 = Math.min(v.width, g.x1), y1 = Math.min(v.height, g.y1), w = (x1 - x0) / s, h = (y1 - y0) / s, e = 3 * s, n = gl ? 1.2 * s : e;
    if (g.round || gl && g.P && !g.im || !(g.im ? g.k > 0.2 && w > 40 && h > (w > 0.6 * v.clientWidth ? 30 : 40) && g.im.width !== 1 && (picture(g.im) === 'map' || picture(g.im) && full(x0, y0) && full(x1, y0) && full(x1, y1) && full(x0, y1)) : g.k > 0.6 && w > 0.6 * v.clientWidth && h > 56 && deep(g.is) || w > 90 && h > 90 && black(g))) return null;
    var side = atSides(v, x0 / s, x1 / s);
    function full(x, y) { var o = g.of; return Math.hypot(x - (o.x0 + o.x1) / 2, y - (o.y0 + o.y1) / 2) < 0.48 * (o.x1 - o.x0); }      /* a globe so large that it fills its place is a picture of the ground */
    function on(x, y) { return all.some(function (o) { return o !== g && o.k > 0.2 && !o.round && !(o.im && !picture(o.im)) && x > o.x0 && x < o.x1 && y > o.y0 && y < o.y1 && (!o.P || holds(o, x, y)); }); }
    return { r: Math.min(CORNER, 0.16 * Math.min(w, h)) * s, at: [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]].map(function (q) {
      var x = q[0], y = q[1], X = x - q[2] * e, Y = y - q[3] * e, i = x + q[2] * e, j = y + q[3] * e;
      return (side[q[2] > 0 ? 0 : 1] || g.P && !holds(g, i, j) || g.by && !g.by.every(function (o) { return holds(o, x + q[2] * n, y + q[3] * n); }) || X > 0 && X < v.width && on(X, j) || Y > 0 && Y < v.height && on(i, Y)) ? null : q;
    }) };
  }
  function black(g) {      /* a field that is dark on the light page as well: space outside a wall, a dark room, what a camera sees. Only a plain rectangle, so not the gas in a nozzle */
    var s = g.now, t; if (!s || g.P || !(g.a > 0.7) || g.how !== 'source-over') return false;
    if (typeof s !== 'string') return s.lit < 0.09; t = tone(s); return !!t && t[3] > 0.97 && lum(t[0], t[1], t[2]) < 0.09;
  }
  function corners(c, all, rims) {
    var p = null, at = new Path2D();
    all.forEach(function (g) {
      var E = ends(c, all, g), r = E && E.r;
      if (E) E.at.forEach(function (q) { if (!q) return; var x = q[0], y = q[1], a = q[2], b = q[3]; p = p || new Path2D(); p.moveTo(x - a, y - b); p.lineTo(x + a * r, y - b); p.lineTo(x + a * r, y); p.arcTo(x, y, x, y + b * r, r); p.lineTo(x - a, y + b * r); p.closePath(); at.rect(x - 4 * a, y - 4 * b, a * (r + 4), b * (r + 4)); });
    });
    if (!p) return;
    save.call(c); place.call(c, 1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'destination-out'; c.shadowColor = 'transparent'; c.fillStyle = '#000'; fill.call(c, p);
    c.globalCompositeOperation = 'source-over'; if (rims.length) clip.call(c, at);      /* the cut took the frames there too */
    rims.forEach(function (o) { place.call(c, o.T); c.globalAlpha = o.alpha; c.strokeStyle = o.s; c.lineWidth = o.w; c.setLineDash(o.dash); stroke.call(c, o.p); }); restore.call(c);
  }
  function framed(c, x, y, w, h, o) {      /* the way of a frame around a photograph or a dark field, or around two that share it. o: how round its own corners are */
    var f = c.canvas.marks, r = [o || 0, o || 0, o || 0, o || 0], own = false, hit = false, b, e, k, p; if (!f) return null;
    b = bounds(c, x, y, x + w, y + h); e = 5 * c.canvas.width / c.canvas.clientWidth; k = 1 / Math.abs(turn(c).a || 1);
    f.grounds.forEach(function (g) {
      var E; [['x0', 'y0', 1], ['x1', 'y0', -1], ['x1', 'y1', -1], ['x0', 'y1', 1]].forEach(function (q, i) { if (Math.abs(g[q[0]] - b[q[0]]) < e && Math.abs(g[q[1]] - b[q[1]]) < e && (E = E || ends(c, f.grounds, g)) && E.at[i]) { r[i] = Math.max(0, E.r + (g[q[0]] - b[q[0]]) * q[2]) * k; hit = true; own = own || !!g.im || black(g); } });
    });
    if (!hit) return null;
    p = new Path2D();
    p.moveTo(x + r[0], y); p.lineTo(x + w - r[1], y); p.arcTo(x + w, y, x + w, y + r[1], r[1]); p.lineTo(x + w, y + h - r[2]); p.arcTo(x + w, y + h, x + w - r[2], y + h, r[2]); p.lineTo(x + r[3], y + h); p.arcTo(x, y + h, x, y + h - r[3], r[3]); p.lineTo(x, y + r[0]); p.arcTo(x, y, x + r[0], y, r[0]); p.closePath(); p.b = b; p.own = own;      /* own: what is in it is seen to end without a line, also on the light page */
    return p;
  }
  function hoop(c) {      /* a path that goes once round its box, with small round corners or without, is a frame as well: its box */
    var P = made.P, a = 0, i, b; if (made.round || made.n !== 1 || made.X !== made.X0 || made.Y !== made.Y0 || !c.canvas.marks || !c.canvas.marks.grounds.length) return null;
    for (i = 0; i < P.length; i += 4) a += P[i] * P[i + 3] - P[i + 2] * P[i + 1];
    b = bounds(c, made.x0, made.y0, made.x1, made.y1); a = Math.abs(a) / 2 / (b.x1 - b.x0) / (b.y1 - b.y0); return a > 0.95 && a < 1.01 ? framed(c, made.x0, made.y0, made.x1 - made.x0, made.y1 - made.y0, made.r) : null;
  }
  function rim(c, p) { c.canvas.marks.rims.push({ p: p, b: p.b, T: turn(c), s: c.strokeStyle, w: c.lineWidth, alpha: c.globalAlpha, dash: c.getLineDash() }); stroke.call(c, p); }
  function deep(s) { var t = s ? tone(s) : [0, 0, 0]; return t && lum(t[0], t[1], t[2]) < 0.15; }      /* a scene: dark, or in more than one colour */
  function meets(q, o) {      /* the line goes into the letters, and does not only touch them */
    var e = o.T.a * 1.2, x0 = o.b.x0 + e, y0 = o.b.y0 + e, x1 = o.b.x1 - e, y1 = o.b.y1 - e, A = q.A, i, a, near, far, in_ = function (P) { for (var k = 0; k < P.length; k += 4) if (cuts(P[k], P[k + 1], P[k + 2], P[k + 3], x0, y0, x1, y1)) return true; return false; };
    if (x1 <= x0 || y1 <= y0 || q.x1 < x0 || q.x0 > x1 || q.y1 < y0 || q.y0 > y1) return false;
    if (in_(q.P)) return true;
    for (i = 0; A && i < A.length; i++) {
      a = A[i]; near = Math.hypot(Math.max(x0 - a.X, 0, a.X - x1), Math.max(y0 - a.Y, 0, a.Y - y1)); far = Math.hypot(Math.max(a.X - x0, x1 - a.X), Math.max(a.Y - y0, y1 - a.Y));
      if (near <= a.r && (a.oval || far >= a.r) && in_(bow(a))) return true;
    }
    return false;
  }
  function bow(a) {      /* an arc as straight pieces */
    var n = Math.max(3, Math.ceil(Math.abs(a.d) * (2 + Math.sqrt(a.r) / 1.5))), T = a.T, c = Math.cos(a.way), s = Math.sin(a.way), P = [], i, u, v, x, y, X, Y;
    for (i = 0; i <= n; i++) { u = a.a * Math.cos(a.from + a.d * i / n); v = a.b * Math.sin(a.from + a.d * i / n); x = a.x + u * c - v * s; y = a.y + u * s + v * c; u = T.a * x + T.c * y + T.e; v = T.b * x + T.d * y + T.f; if (i) P.push(X, Y, u, v); X = u; Y = v; }
    return P;
  }
  function cuts(x, y, X, Y, x0, y0, x1, y1) {      /* a straight piece and a box */
    if (Math.max(x, X) < x0 || Math.min(x, X) > x1 || Math.max(y, Y) < y0 || Math.min(y, Y) > y1) return false;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1 || X >= x0 && X <= x1 && Y >= y0 && Y <= y1) return true;
    var side = function (u, v) { return (X - x) * (v - y) - (Y - y) * (u - x) > 0; }, a = side(x0, y0); return side(x1, y0) !== a || side(x0, y1) !== a || side(x1, y1) !== a;
  }
  function holds(g, x, y) {      /* a point and a shape; every part of it is closed, as in a fill */
    var P = g.P, i, k = 0; if (g.A) { P = []; g.A.forEach(function (q) { P = P.concat(g.P.slice(k, q.i), bow(q)); k = q.i; }); P = P.concat(g.P.slice(k)); }
    var odd = false, n = P.length, a = 0, e = function (p, q, u, v) { if (q > y !== v > y && x < p + (y - q) * (u - p) / (v - q)) odd = !odd; };
    for (i = 0; i < n; i += 4) { e(P[i], P[i + 1], P[i + 2], P[i + 3]); if (i + 4 >= n || Math.abs(P[i + 4] - P[i + 2]) + Math.abs(P[i + 5] - P[i + 3]) > 0.01) { e(P[i + 2], P[i + 3], P[a], P[a + 1]); a = i + 4; } }
    return odd;
  }
  function again(c, f, o) {
    save.call(c); place.call(c, o.T); c.globalAlpha = o.alpha; c.globalCompositeOperation = 'source-over'; c.shadowColor = 'transparent'; c.font = o.font; c.textAlign = o.align; c.textBaseline = o.base; c.direction = o.way;
    edge(c, under(f, o), o.what); c.fillStyle = o.fill; write.apply(c, o.what); restore.call(c);
  }
  function stands(f, o) {      /* the colour that a word stands on: of the page, and of all that was laid there before it. null: it is not known, as on a photograph */
    var day = root.classList.contains('day'), page = o.paper ? SHEET : day ? null : dark(), c = page;      /* by day, off the paper: a word on a map or on a photograph, where the colours are those of the night */
    f.grounds.slice(0, o.on).forEach(function (g) {
      if (!g.k || !within(o.b, g) || g.P && !holds(g, (o.b.x0 + o.b.x1) / 2, (o.b.y0 + o.b.y1) / 2)) return;
      if (g.is && g.how === 'destination-out') { if (g.k > 0.97) c = page; return; }      /* a hole for the word: the page is seen through it */
      var is = g.is && /^source/.test(g.how) && tone(o.paper ? g.now : day ? night(g.is) : g.is), k = o.paper && is ? is[3] * g.a : g.k; c = !is ? null : k > 0.97 ? is : c && [0, 1, 2].map(function (n) { return c[n] + (is[n] - c[n]) * k; });
    });
    return c;
  }
  function under(f, o) {      /* the edge around a word. Where the ground is not known it is a soft one: dark around light letters, light around dark ones */
    var c = stands(f, o), w; if (c) return shown(c, o.paper ? 0.8 : 0.85); if (o.paper) return PAPER;
    w = tone(o.fill); return w && lum(w[0], w[1], w[2]) < 0.18 ? 'rgba(238,242,247,.5)' : 'rgba(6,10,25,.5)';
  }
  var TONES = {}, tones = 0, DARK = [];
  function tone(s) { if (typeof s !== 'string') return null; var c = TONES[s]; if (c === undefined) { if (++tones > 2000) { TONES = {}; tones = 1; } c = TONES[s] = part(s) || null; } return c; }      /* a colour by its numbers; null: more than one */
  function strong(s) { var c = tone(s); return c ? c[3] : 1; }
  function dark() {      /* the page at night: of a lesson, or of a card in the glossary */
    if (DARK[0] !== root.className) DARK = [root.className, part(getComputedStyle(root).getPropertyValue('--bg').trim()) || [6, 10, 25]];
    return DARK[1];
  }
  /* On the light paper of a study page (html.day). A drawing takes most of its colours from the engine, which has a set of them
     for paper (EMBED_CSS). What it names by itself was chosen for the night: there white is ink here, a pale colour gets darker
     until it can be seen, a dark plate under words is a light one, and words have a thin edge of paper, as on a printed map, for
     those that stand on a photograph. What is dark because the thing itself is dark stays so: the night side of the Earth, a body
     in the shade, a grey pixel, black paint. And what stands wholly on a map or on a photograph keeps the colours of the night,
     because there nothing has changed: `land` of a canvas is the list of such grounds in this frame, in the order they were drawn. */
  var INK = {}, grid, NIGHT, NIGHTS = {}, lit = false, made = {};      /* made: the path that is being built, its box and what it is made of */
  function grow(x, y) { if (x < made.x0) made.x0 = x; if (x > made.x1) made.x1 = x; if (y < made.y0) made.y0 = y; if (y > made.y1) made.y1 = y; }
  function plain(x, y, w, h) { made.box = true; grow(x, y); grow(x + w, y + h); step(this, x, y, true); step(this, x + w, y); step(this, x + w, y + h); step(this, x, y + h); step(this, x, y); }
  function soft(x, y, w, h, r) {      /* a box with one radius, or with four: each corner goes through the middle of its arc */
    var c = this, q = [].concat(r === undefined ? 0 : r), most = Math.min(Math.abs(w), Math.abs(h)) / 2, first = true; made.box = true; grow(x, y); grow(x + w, y + h);
    [[x, y + h, 1, -1, 3], [x, y, 1, 1, 0], [x + w, y, -1, 1, 1], [x + w, y + h, -1, -1, 2], [x, y + h, 1, -1, 3]].forEach(function (o, i) {
      var n = q[o[4] % q.length], e = made.r = Math.min(most, +(n && n.x !== undefined ? n.x : n) || 0), up = o[2] === o[3], in_ = [o[0], o[1] + o[3] * e], out = [o[0] + o[2] * e, o[1]], m = [o[0] + o[2] * e * 0.293, o[1] + o[3] * e * 0.293];
      (i === 0 ? [in_] : i === 4 ? [out, m, in_] : up ? [in_, m, out] : [out, m, in_]).forEach(function (p) { step(c, p[0], p[1], first); first = false; });
    });
  }
  /* the same path as straight pieces in the pixels of the canvas (line), P: x, y, X, Y of each */
  function step(c, x, y, lift) {
    var T = turn(c), X = T.a * x + T.c * y + T.e, Y = T.b * x + T.d * y + T.f;
    if (lift || made.X === undefined) { made.X0 = X; made.Y0 = Y; made.n = (made.n || 0) + 1; } else made.P.push(made.X, made.Y, X, Y);
    made.X = X; made.Y = Y;
  }
  function curve(c, a, b, u, v, x, y) {      /* from the last point, with its two handles */
    if (made.X === undefined) step(c, a, b, true);
    var T = turn(c), X = made.X, Y = made.Y, t, k, i, on = function (p, q) { return [T.a * p + T.c * q + T.e, T.b * p + T.d * q + T.f]; }, A = on(a, b), B = on(u, v), Z = on(x, y);
    for (i = 1; i <= 12; i++) {
      t = i / 12; k = 1 - t; var g = k * k * k * X + 3 * k * k * t * A[0] + 3 * k * t * t * B[0] + t * t * t * Z[0], h = k * k * k * Y + 3 * k * k * t * A[1] + 3 * k * t * t * B[1] + t * t * t * Z[1];
      made.P.push(made.X, made.Y, g, h); made.X = g; made.Y = h;
    }
  }
  function round(c, x, y, a, b, way, from, to, back) {
    var all = 2 * Math.PI, d = to - from, T = turn(c), u = Math.hypot(T.a, T.b), v = Math.hypot(T.c, T.d), r = Math.max(a, b) * Math.max(u, v), C = way ? Math.cos(way) : 1, S = way ? Math.sin(way) : 0; if (r < 5) return;      /* a dot is not a line */
    if (Math.abs(d) >= all && d < 0 === !!back) d = back ? -all : all; else if (back ? d > 0 : d < 0) d = d % all + (back ? -all : all);
    var go = function (t) { var X = a * Math.cos(t), Y = b * Math.sin(t); step(c, x + X * C - Y * S, y + X * S + Y * C); };
    go(from); (made.A = made.A || []).push({ i: made.P.length, x: x, y: y, a: a, b: b, way: way || 0, from: from, d: d, T: T, X: T.a * x + T.c * y + T.e, Y: T.b * x + T.d * y + T.f, r: r, oval: a !== b || Math.abs(u - v) > u / 100 });
    if (Math.abs(d) < all) { var X0 = made.X0, Y0 = made.Y0; made.X = undefined; go(from + d); made.X0 = X0; made.Y0 = Y0; }
  }
  var TRACE = {
    beginPath: function () { lit = this.canvas.isConnected; made = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, area: 0, P: [] }; },
    moveTo: function (x, y) { grow(x, y); made.x = made.x2 = x; made.y = made.y2 = y; step(this, x, y, true); },
    lineTo: function (x, y) { grow(x, y); made.area += made.x * y - x * made.y; made.x = x; made.y = y; step(this, x, y); }, rect: plain, roundRect: soft,
    closePath: function () { if (made.X !== undefined) { made.P.push(made.X, made.Y, made.X0, made.Y0); made.X = made.X0; made.Y = made.Y0; } },
    arcTo: function (a, b, x, y, r) { made.box = true; made.r = r; grow(a, b); grow(x, y); step(this, a, b); step(this, x, y); },
    quadraticCurveTo: function (a, b, x, y) { made.box = true; made.r = Math.abs(x - a) + Math.abs(y - b); grow(a, b); grow(x, y); curve(this, a, b, a, b, x, y); },      /* close enough to the true one */
    bezierCurveTo: function (a, b, c, d, x, y) { grow(a, b); grow(c, d); grow(x, y); curve(this, a, b, c, d, x, y); },
    arc: function (x, y, r, from, to, back) { made.round = true; grow(x - r, y - r); grow(x + r, y + r); round(this, x, y, r, r, 0, from, to, back); },
    ellipse: function (x, y, a, b, way, from, to, back) { var r = Math.max(a, b); made.round = true; grow(x - r, y - r); grow(x + r, y + r); round(this, x, y, a, b, way, from, to, back); },
    save: function () { (this.kept = this.kept || []).push(this.frame); },
    restore: function () { this.turn = null; if (this.kept && this.kept.length) this.frame = this.kept.pop(); },
    clip: function () { if (lit && made.x1 > made.x0) { var b = bounds(this, made.x0, made.y0, made.x1, made.y1), f = this.frame; b.round = made.round && !made.box; this.frame = f ? cut(b, f) : b; this.frame.by = (f && f.by || []).concat({ P: made.P, A: made.A }); } },
    clearRect: function (x, y, w, h) {
      var v = this.canvas, L = v.land, f = v.marks, b; this.turn = null; if (!L && !f) return;
      b = bounds(this, x, y, x + w, y + h);
      var all = within({ x0: 0, y0: 0, x1: v.width, y1: v.height }, b), left = function (g) { return !within(g, b); };
      if (f && all) f.words = [], f.lines = [], f.grounds = [], f.rims = []; else if (f) { f.words = f.words.filter(function (o) { return left(o.b); }); f.lines = f.lines.filter(left); f.grounds.forEach(function (g) { if (!left(g)) g.k = 0; }); }
      if (!L) return; L = all ? [] : L.filter(left);
      v.land = L.length ? L : null;
    }
  };
  Object.keys(TRACE).forEach(function (k) {
    var own = pen[k], all = /^(beginPath|save|restore|clip|clearRect)$/.test(k);
    if (own) pen[k] = function () { if (lit || all) TRACE[k].apply(this, arguments); return own.apply(this, arguments); };
  });
  /* the transform of a canvas, read again only after it has changed: a map of coverage is seven thousand small rects */
  ['setTransform', 'resetTransform', 'transform', 'translate', 'scale', 'rotate'].forEach(function (k) { var own = pen[k]; if (own) pen[k] = function () { this.turn = null; return own.apply(this, arguments); }; });
  function turn(c) { var T = c.turn; if (!T) { T = c.getTransform(); T = c.turn = { a: T.a, b: T.b, c: T.c, d: T.d, e: T.e, f: T.f }; } return T; }
  function bounds(c, x0, y0, x1, y1) {      /* in the pixels of the canvas */
    var T = turn(c), X = (T.a * (x0 + x1) + T.c * (y0 + y1)) / 2 + T.e, Y = (T.b * (x0 + x1) + T.d * (y0 + y1)) / 2 + T.f, w = (x1 - x0) / 2, h = (y1 - y0) / 2, W = Math.abs(T.a * w) + Math.abs(T.c * h), H = Math.abs(T.b * w) + Math.abs(T.d * h);
    return { x0: X - W, y0: Y - H, x1: X + W, y1: Y + H };
  }
  function within(a, b) { return a.x0 >= b.x0 - 3 && a.y0 >= b.y0 - 3 && a.x1 <= b.x1 + 3 && a.y1 <= b.y1 + 3; }
  function cut(a, b) { return { x0: Math.max(a.x0, b.x0), y0: Math.max(a.y0, b.y0), x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1), round: a.round && within(a, b) || b.round && within(b, a) }; }
  function lay(c, x0, y0, x1, y1, dark, round) {
    var L = c.canvas.land, g, T, r, X, Y; if (!dark && !L) return;
    if (round) {      /* a ball that is drawn turned is still a ball */
      T = turn(c); r = (x1 - x0) / 2 * Math.sqrt(Math.abs(T.a * T.d - T.b * T.c)); X = (x0 + x1) / 2; Y = (y0 + y1) / 2; x0 = T.a * X + T.c * Y + T.e; y0 = T.b * X + T.d * Y + T.f;
      g = { x0: x0 - r, y0: y0 - r, x1: x0 + r, y1: y0 + r, round: true };
    } else g = bounds(c, x0, y0, x1, y1);
    if (c.frame) g = cut(g, c.frame); g.dark = dark; if (g.x1 - g.x0 < 16 || g.y1 - g.y0 < 16) return;
    L = c.canvas.land = (L || []).filter(function (o) { return !within(o, g); }); L.push(g); if (L.length > 300) L.shift();
  }
  function rolls(P, g, rx, ry) {      /* a line on a ball that reaches its rim, as a track that goes on behind the globe: every point is on it, and most of them well inside. So not the ring around it */
    for (var i = 0, n = 0, d; i < P.length; i += 2) { d = Math.pow((P[i] - g.x0 - rx) / rx, 2) + Math.pow((P[i + 1] - g.y0 - ry) / ry, 2); if (d > 1.05) return false; if (d < 0.9) n++; }
    return n > P.length / 4;
  }
  function over(c, x0, y0, x1, y1, P, frame) {      /* does this stand wholly on a map or a photograph? P: its points, when it is a line (step). A frame stands on what is under the thing that it goes around */
    var L = c.canvas.land, b = bounds(c, x0, y0, x1, y1), X = (b.x0 + b.x1) / 2, Y = (b.y0 + b.y1) / 2, i, g, rx, ry;
    if (c.frame) b = cut(b, c.frame);
    for (i = L.length - 1; i >= 0; i--) {
      g = L[i]; if (frame && within(g, b)) continue; if (!g.dark) { if (X > g.x0 && X < g.x1 && Y > g.y0 && Y < g.y1) return false; continue; }
      if (!within(b, g)) continue;
      if (!g.round) return true;
      rx = (g.x1 - g.x0) / 2; ry = (g.y1 - g.y0) / 2;
      if ([[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]].every(function (p) { return Math.pow((p[0] - g.x0 - rx) / rx, 2) + Math.pow((p[1] - g.y0 - ry) / ry, 2) < 1.05; }) || P && P.length && rolls(P, g, rx, ry)) return true;
    }
    return false;
  }
  /* A line that comes from the paper and goes on over something dark, as an orbit that passes in front of the Earth: there it has the colour of the night.
     Each part is drawn by itself, so that a line that is half transparent stays so */
  function halves(c, was, now, draw, args) {
    var v = c.canvas, dim = night(was), a = tone(dim), b = tone(now), P = made.P, G = [], i, k, g, hit, on, out, T;
    if (!a || !b || !(lum(a[0], a[1], a[2]) > lum(b[0], b[1], b[2]) + 0.08)) return false;
    if (made.A) { P = []; k = 0; made.A.forEach(function (q) { P = P.concat(made.P.slice(k, q.i), bow(q)); k = q.i; }); P = P.concat(made.P.slice(k)); }
    for (i = v.land.length - 1; i >= 0; i--) {
      g = v.land[i]; hit = false;
      for (k = 0; k < P.length && !hit; k += 4) hit = goes(g, P[k], P[k + 1], P[k + 2], P[k + 3]);
      if (hit && !g.dark) break;      /* something light lies there */
      if (hit && !G.some(function (o) { return o.x0 < g.x1 && o.x1 > g.x0 && o.y0 < g.y1 && o.y1 > g.y0; })) G.push(g);
    }
    if (!G.length) return false;
    on = new Path2D(); G.forEach(function (g) { var x = (g.x1 - g.x0) / 2, y = (g.y1 - g.y0) / 2; if (!g.round) on.rect(g.x0, g.y0, 2 * x, 2 * y); else { on.moveTo(g.x1, g.y0 + y); on.ellipse(g.x0 + x, g.y0 + y, x, y, 0, 0, 2 * Math.PI); } });
    out = new Path2D(on); out.rect(0, 0, v.width, v.height); T = c.getTransform();
    [[out, now], [on, dim]].forEach(function (q) { save.call(c); place.call(c, 1, 0, 0, 1, 0, 0); clip.call(c, q[0], 'evenodd'); place.call(c, T); c.strokeStyle = q[1]; draw.apply(c, args); restore.call(c); });
    return true;
  }
  function goes(g, x, y, X, Y) {      /* a straight piece goes into a ground, and does not only touch its rim */
    var e = 3; if (!g.round) return cuts(x, y, X, Y, g.x0 + e, g.y0 + e, g.x1 - e, g.y1 - e);
    var a = (g.x1 - g.x0) / 2, b = (g.y1 - g.y0) / 2, u, v, t; x = (x - g.x0 - a) / a; y = (y - g.y0 - b) / b; u = (X - g.x0 - a) / a - x; v = (Y - g.y0 - b) / b - y;
    t = u * u + v * v; t = t ? Math.max(0, Math.min(1, -(x * u + y * v) / t)) : 0; return Math.pow(x + u * t, 2) + Math.pow(y + v * t, 2) < 0.92;      /* the place of the piece that is nearest to the middle */
  }
  function dusk(g) {      /* the same for a colour that fades: its twin, step by step */
    if (g.dusk) return g.dusk; g.dusk = g; if (!g.how || !g.steps.some(function (p) { return night(p[1]) !== p[1]; })) return g;
    var n = g.how[0].apply(g.how[1], g.how[2]); g.steps.forEach(function (p) { n.addColorStop(p[0], night(p[1])); }); return g.dusk = n;
  }
  function night(s) {      /* a colour of the engine for paper, back to the one it has at night */
    if (typeof s !== 'string') return s instanceof CanvasGradient ? dusk(s) : s;
    if (s in NIGHTS) return NIGHTS[s];
    if (!NIGHT) {
      var was = root.className, probe = document.createElement('div'), read = function () { var c = getComputedStyle(probe); return ['bg', 'bg2', 'panel', 'line', 'text', 'muted', 'a', 'b', 'c', 'd', 'e', 'you', 'ok', 'bad', 'accent'].map(function (n) { return part(c.getPropertyValue('--' + n).trim()); }); }, day, dim;
      probe.className = 'theme-dark'; probe.hidden = true; document.body.appendChild(probe);
      day = read(); root.className = was.replace(/(^| )day( |$)/, ' ').replace('gl-light', 'gl-dark'); dim = read(); root.className = was; probe.remove();
      NIGHT = {}; day.forEach(function (c, i) { if (c && dim[i]) NIGHT[c.slice(0, 3)] = dim[i].slice(0, 3); });
    }
    var c = part(s), n = c && NIGHT[c.slice(0, 3)]; return (NIGHTS[s] = n ? 'rgba(' + n + ',' + c[3] + ')' : s);
  }
  function picture(im) {      /* an opaque picture is a ground; one with holes (a satellite, a scene in 3D) is a thing on the paper */
    if (im.ground === undefined) {
      im.ground = '';
      try {
        if ((im.naturalWidth || im.width) > 3 && !(im instanceof HTMLCanvasElement && !im.getContext('2d'))) {
          var c = document.createElement('canvas'), x, d, i, full = true; c.width = c.height = 9; x = c.getContext('2d', { willReadFrequently: true });
          x.drawImage(im, 0, 0, 9, 9); d = x.getImageData(0, 0, 9, 9).data; for (i = 3; i < d.length; i += 4) if (d[i] < 250) full = false;
          if (full) im.ground = 'map';
        }
      } catch (e) {}
    }
    return im.ground;
  }
  var paint = pen.drawImage;
  pen.drawImage = function (im) {
    var a = arguments, n = a.length > 5 ? 5 : 1; paint.apply(this, a);
    laid(this, a[n], a[n + 1], a[n] + (a[n + 2] || im.width), a[n + 1] + (a[n + 3] || im.height), im);
    if (light(this) && this.globalAlpha > 0.85 && picture(im)) lay(this, a[n], a[n + 1], a[n] + (a[n + 2] || im.width), a[n + 1] + (a[n + 3] || im.height), true, im.ground === 'ball');
  };
  function light(c) { return root.classList.contains('day') && c.canvas.isConnected; }
  function lum(r, g, b) { function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
  function part(s) {      /* a colour as a canvas gives it back: #rrggbb, or rgba(r, g, b, a); or as a drawing writes it: #rgb, #rrggbbaa */
    if (s.charAt(0) === '#') { if (s.length < 7) s = '#' + s.slice(1).replace(/./g, '$&$&'); return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), s.length > 8 ? parseInt(s.slice(7, 9), 16) / 255 : 1]; }
    var m = /rgba?[(]([^)]+)[)]/.exec(s); return m ? m[1].split(',').map(Number).concat(1).slice(0, 4) : null;
  }
  function quiet(s) { grid = grid || part(getComputedStyle(root).getPropertyValue('--line').trim()); var c = grid && typeof s === 'string' && part(s); return !!c && [0, 1, 2].every(function (n) { return c[n] === grid[n]; }); }      /* the lines of a grid, full or half transparent */
  function ink(s, need, words, on) {      /* need: how strongly it has to stand out from the paper, or from the colour that it stands on. Words are measured as they are seen: a colour that is half transparent is a paler one */
    if (typeof s !== 'string') return s; on = on || SHEET;
    var k = s + need + (on === SHEET ? '' : on.map(function (v) { return ',' + (v >> 3); })), c, m, i; if (k in INK) return INK[k];
    c = part(s); if (!c || !c[3] || quiet(s)) return (INK[k] = s);      /* they stay as quiet as the engine means them */
    var grey = Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) < 46, a = words ? Math.max(c[3], 0.72) : c[3], paper = lum(on[0], on[1], on[2]) + 0.05, seen = function (n) { return words ? on[n] + (c[n] - on[n]) * a : c[n]; };
    for (i = 0; i < 24 && paper / (lum(seen(0), seen(1), seen(2)) + 0.05) < need; i++) {      /* darker, and fuller: the weakest of the three goes down first, so a pale blue stays blue */
      if (grey) { c = [20, 27, 61]; break; }
      m = Math.min(c[0], c[1], c[2]); c = [0, 1, 2].map(function (n) { return (c[n] - (c[n] === m && m > 60 ? 16 : 0)) * (n === 1 ? 0.9 : 0.92); });
    }
    return (INK[k] = 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + a + ')');
  }
  /* the ground of a thing. is: 'box' = a plate, 'high' = a black field higher than a few lines of words, '' = a body or a shade of any other shape */
  function plate(s, is) {
    if (typeof s !== 'string') return s;
    var k = s + '|' + is, c; if (k in INK) return INK[k];
    c = part(s); if (!c || !c[3]) return (INK[k] = s);
    var hi = Math.max(c[0], c[1], c[2]), lo = Math.min(c[0], c[1], c[2]), a = c[3], own = c[0] === 20 && c[1] === 27 && c[2] === 61;      /* own: the ink of the engine */
    if (hi < 66 && a > 0.3 && !own) {
      if (a >= 0.95) { if (is && hi > 15 && lo > 3 && lo < 48 && hi - lo > 3) s = '#DAE2EE'; }      /* greys, deep reds and black are what a picture shows */
      else if (is === 'high' && !hi || !is && a < 0.45) s = 'rgba(20,27,61,' + a * 0.26 + ')';      /* a shadow that falls on paper */
      else if (is || a > 0.8) s = 'rgba(238,242,247,' + (is === 'high' ? a : Math.max(0.82, a)) + ')';
    } else if (hi - lo < 46 && hi > 170 && a < 0.95) s = 'rgba(20,27,61,' + (a < 0.6 ? a * 0.7 : a) + ')';
    return (INK[k] = s);
  }
  function mark(c, full, a) {      /* a line, or something that is laid */
    var box = a.length > 3, was = made;
    if (full) return box ? laid(c, a[0], a[1], a[0] + a[2], a[1] + a[3]) : made.x1 > made.x0 ? laid(c, made.x0, made.y0, made.x1, made.y1, false, made) : null;
    if (box) { made = { P: [] }; plain.apply(c, a); }
    line(c, made); made = was;
  }
  var shade = CanvasGradient.prototype, stop = shade.addColorStop;      /* a field that is dark from end to end (space around a satellite) is a dark field too: how light its lightest colour is */
  shade.addColorStop = function (at, s) { var c = tone(s); this.lit = Math.max(this.lit || 0, c && c[3] > 0.97 ? lum(c[0], c[1], c[2]) : 1); if (this.steps) this.steps.push([at, s]); stop.call(this, at, s); };
  ['createLinearGradient', 'createRadialGradient', 'createConicGradient'].forEach(function (k) { var make = pen[k]; if (make) pen[k] = function () { var g = make.apply(this, arguments); g.how = [make, this, arguments]; g.steps = []; return g; }; });      /* how it was made: for dusk() */
  ['stroke', 'strokeRect', 'fill', 'fillRect'].forEach(function (k) {
    var draw = pen[k], style = k.slice(0, 4) === 'fill' ? 'fillStyle' : 'strokeStyle', full = style === 'fillStyle';
    pen[k] = function (x, y, w, h) {
      var p = k === 'strokeRect' ? framed(this, x, y, w, h) : k === 'stroke' && !x ? hoop(this) : null, g = this.canvas.isConnected && !(x instanceof Path2D) && mark(this, full, arguments);
      if (!light(this)) { if (g && arguments.length > 3) { g.now = plate(this[style], Math.abs(h) > 40 ? 'high' : 'box'); g.a = this.globalAlpha; } return p ? rim(this, p) : draw.apply(this, arguments); }      /* by night too it is known what stays dark on the light page: black() */
      var was = this[style], rect = arguments.length > 3, x0 = made.x0, y0 = made.y0, x1 = made.x1, y1 = made.y1, now, is = '', c;
      if (rect) { x0 = Math.min(x, x + w); x1 = Math.max(x, x + w); y0 = Math.min(y, y + h); y1 = Math.max(y, y + h); }
      if (full) is = rect ? y1 - y0 > 40 ? 'high' : 'box' : made.box && !made.round ? 'box' : '';
      if (this.canvas.land && (x instanceof Path2D || x1 >= x0 && over(this, x0, y0, x1, y1, !rect && made.P, !full && (rect || made.box) && !quiet(was)))) now = night(was);
      else now = full ? plate(was, is) : ink(was, 2.4);
      if (g) { g.now = now; g.a = this.globalAlpha; }      /* the colour in which it really stands on the paper: under() */
      if (now !== was) this[style] = now; if (!p) { if (full || rect || x || !this.canvas.land || !halves(this, was, now, draw, arguments)) draw.apply(this, arguments); } else if (!(p.own && quiet(was))) rim(this, p);
      if (now !== was) this[style] = was;
      /* a dark field of the drawing itself (the sea, the picture of a camera, a large pixel) is a ground too, and so is a light plate on it */
      if (!full || x1 - x0 < 8 || y1 - y0 < 8 || typeof now !== 'string' && !(now.lit < 0.09)) return;
      if (!is && (made.round || Math.abs(made.area + made.x * made.y2 - made.x2 * made.y) / 2 < 0.85 * (x1 - x0) * (y1 - y0))) return;      /* a line that goes round nearly all of its box: the sea under a low wave */
      if (this.globalCompositeOperation === 'source-over' && (c = typeof now === 'string' ? part(now) : [0, 0, 0, 1]) && c[3] * this.globalAlpha > 0.7) lay(this, x0, y0, x1, y1, lum(c[0], c[1], c[2]) < 0.09);
    };
  });
  /* What was painted can be gone: a computer that wakes up, a graphics driver that begins anew, a phone that needs its memory let go of every picture of
     a page, the drawing and all that it had painted for later. So this page tells the campus, which asks for it anew and shows what the words ask for
     (_lost in maslul/app.js). mark is one more picture, that nothing paints on. Chrome and Firefox say when it is gone. Safari does not, so there it is
     looked at when the reader comes back. Not twice in ten seconds: a graphics card that is broken would never let the page rest */
  (function () {
    var mark = document.createElement('canvas'), c, told = false; mark.width = mark.height = 300; c = mark.getContext('2d');
    function gone() {      /* every dot of it is empty. A browser that answers with noise, so that nobody is known by their pictures, never says so */
      var x = document.createElement('canvas'), p, i, d; x.width = x.height = 4; p = x.getContext('2d', { willReadFrequently: true });
      p.drawImage(mark, 0, 0, 4, 4); d = p.getImageData(0, 0, 4, 4).data; for (i = 0; i < 64; i++) if (d[i] > 8) return false; return true;
    }
    function look() { if (told || document.hidden || !gone()) return; told = true; setTimeout(post, Math.max(0, 1e4 - performance.now()), { campusLost: 1 }); }
    c.fillStyle = '#fff'; c.fillRect(0, 0, 300, 300); if (gone()) return;      /* a browser that does not let a page read its own pictures */
    mark.addEventListener('contextrestored', look);
    document.addEventListener('visibilitychange', function () { look(); setTimeout(look, 1500); });
  })();
  if (mode('stage')) {      /* the stage of a lesson: the screen says which simulation is shown and in what state (Campus.stage) */
    var box = document.createElement('div'); box.id = 'stage'; fig.replaceWith(box);
    document.documentElement.classList.add('fill', 'stage');
    var st = window.Campus.stage(box, function (m) { m.campusStage = 1; post(m); }, JSON.parse(document.getElementById('caps').textContent), JSON.parse(document.getElementById('rooms').textContent), JSON.parse(document.getElementById('asks').textContent));
    window.Campus.photos('../../assets/entry/globe/');      /* the Earth of the figures is a photograph here */
    window.campusNow = function () { return st.now; };      /* the drawing that a fault belongs to (FAULT_JS) */
    window.addEventListener('message', function (e) {
      var d = e.data || {}; if (e.source !== window.parent || d.campusStage !== 1) return;
      ['full', 'cap', 'free'].forEach(function (n) { if (n in d) st.place(n, !!d[n]); });
      if ('day' in d) st.day(!!d.day);      /* before a drawing is built: it takes the colours of the page */
      if ('ready' in d) st.ready(d.ready);
      if ('show' in d) st.show(d.show, d.state, d.ms, d.fresh, d.ask, d.led, d.from);
      if ('rest' in d) st.rest(d.rest);
      if ('take' in d) st.take(d.take === 'open');
    });
    /* the frame stands inside the text that rolls (maslul/lesson.js), so a wheel or a finger over the simulation rolls the lesson
       by itself. The keys that go from passage to passage are handed over, also when the hand is on the simulation */
    document.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !/^(Arrow(Down|Up|Left|Right)|PageDown|PageUp| |Enter|Escape)$/.test(e.key)) return;
      if (e.key !== 'Escape' && e.target.closest && e.target.closest('input,button,select,a,[role=slider],[tabindex]')) return;
      e.preventDefault(); post({ campusStage: 1, key: e.key, shift: e.shiftKey });
    });
    post({ campusStage: 1, ready: true });
    return;
  }
  if (mode('fill')) { document.documentElement.classList.add('fill'); fig.classList.add('fill'); }
  if (mode('full')) document.documentElement.classList.add('full');
  fig.setAttribute('data-sim', id);
  if (gl) {      /* the small drawings of the glossary: photographs of the ground, and the Earth is a photograph as on the stage */
    if (window.Sat3) window.Sat3.photos('../../assets/entry/globe/');
    window.Campus.photos('../../assets/entry/globe/');
  }
  var api = window.Campus.embed(fig), last = 0;
  /* the simulation is built when it comes near the screen; until then the frame keeps the height the campus page gave it */
  function size() { if (!fig.querySelector('.sim-stage, .sim-missing')) return; var h = Math.ceil(fig.getBoundingClientRect().height); if (h && h !== last) { last = h; post({ apolloSim: id, h: h }); } }
  if (window.ResizeObserver) new ResizeObserver(size).observe(fig);
  window.addEventListener('load', size); window.addEventListener('resize', size); size();
  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (e.source === window.parent && d.apolloSimSet === id && d.state && typeof d.state === 'object') api.set(d.state, d.ms);      /* ms: how long the sliders travel to it */
  });
  post({ apolloSim: id, ready: true });
})();
"""


def sims_fonts():
    """The fonts of the page of a simulation. The drawings name the two fonts of the first version: "Noto Sans Hebrew" for
    words and "Handjet", digits made of dots, for numbers. Here both names lead to Rubik, the font of the screens around them.
    A digit of Handjet is narrow, so under its name Rubik is set smaller and a number keeps about the place it had."""
    faces = [x for x in (ROOT / "campus" / "assets" / "fonts" / "fonts.css").read_text(encoding="utf-8").splitlines() if x.startswith("@font-face")]
    rubik = [x for x in faces if "font-family:'Rubik';" in x]
    if len(rubik) != 2:
        raise SystemExit("fonts.css: the simulations need the two faces of Rubik (Hebrew and Latin)")
    out = [x for x in faces if "font-family:'STIX " in x] + rubik
    for name, size in (("Noto Sans Hebrew", ""), ("Handjet", "size-adjust:76%;")):
        out += [x.replace("'Rubik'", f"'{name}'").replace("font-weight:300 900;", "font-weight:100 900;" + size) for x in rubik]
    return "\n".join(out).replace("url(", "url(../../assets/fonts/") + "\n"


def build_sims(out, course, sims_by_slug, asks_by_slug):
    d = out / SIMS
    d.mkdir(parents=True, exist_ok=True)
    (d / "fonts.css").write_text(sims_fonts(), encoding="utf-8")
    css = "\n".join((ENGINE / f).read_text(encoding="utf-8") for f in ("tokens.css", "campus.css", "mobile.css") if (ENGINE / f).is_file()) + EMBED_CSS
    (d / "engine.css").write_text(css, encoding="utf-8")
    (d / "engine.js").write_text((ENGINE / "campus.js").read_text(encoding="utf-8"), encoding="utf-8")
    (d / "embed.js").write_text(EMBED_JS, encoding="utf-8")
    shared_dir = COURSE / "shared"
    for slug in sims_by_slug:
        sd = COURSE / "chapters" / slug / "sims"
        files = sorted(sd.glob("*.js")) if sd.is_dir() else []
        js = "\n".join(f"/* {f.name} */\n" + f.read_text(encoding="utf-8") for f in files)
        if shared_dir.is_dir() and ("ApolloKit" in js or "ApolloView" in js):
            js = "\n".join(f"/* shared/{f.name} */\n" + f.read_text(encoding="utf-8") for f in sorted(shared_dir.glob("*.js"))) + "\n" + js
        (d / f"{slug}.js").write_text(js, encoding="utf-8")
        defined = set(re.findall(r"Campus[.]sim[(]\s*['\"]([^'\"]+)['\"]", js))
        for s in sims_by_slug[slug]:
            if s not in defined:
                warn(f"{slug}: the text shows simulation '{s}' but no code defines it")
        caps = json.dumps({k: held(v) for k, v in sims_by_slug[slug].items() if v}, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
        rooms = sd / "rooms.json"      # the rows of its sheet that every drawing leaves empty (written by tools/e2e_sims.mjs --rooms)
        rooms = json.dumps(json.loads(rooms.read_text(encoding="utf-8")), separators=(",", ":")) if rooms.is_file() else "{}"
        asks = json.dumps(asks_by_slug[slug], ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
        (d / f"{slug}.html").write_text(
            '<!doctype html>\n<html lang="he" dir="rtl" class="theme-dark">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width,initial-scale=1">\n<meta name="robots" content="noindex">\n'
            f'<title>סימולציה · {esc(course["name"])}</title>\n<script>\n{FAULT_JS}</script>\n<link rel="stylesheet" href="fonts.css">\n'
            '<link rel="stylesheet" href="engine.css">\n</head>\n<body>\n<figure class="sim" id="fig"></figure>\n<div id="tip" class="tip" role="tooltip"></div>\n'
            f'<script type="application/json" id="caps">{caps}</script>\n<script type="application/json" id="rooms">{rooms}</script>\n'
            f'<script type="application/json" id="asks">{asks}</script>\n'
            f'<script src="engine.js"></script>\n<script src="{esc(slug)}.js"></script>\n<script src="embed.js"></script>\n</body>\n</html>\n', encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--out", default=str(ROOT / "dist" / "hub"), help="the built campus folder (default: dist/hub)")
    ap.add_argument("--course", default="apollo", help="the course to build: courses/<id>/ (default: apollo)")
    ap.add_argument("--courses", default=str(ROOT / "courses"), help="the folder of the courses (default: courses/)")
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args()
    out = Path(args.out).resolve()
    global COURSE, CID, PREFIX, SIMS, WHOLE_TIME
    COURSE = Path(args.courses).resolve() / args.course
    course = json.loads((COURSE / "course.json").read_text(encoding="utf-8"))
    WHOLE_TIME = (course.get("campus") or {}).get("study_time") == "whole"
    CID = course.get("id") or args.course
    CAMPUS.clear()
    CAMPUS.update(course.get("campus") or {})
    PREFIX = CAMPUS.get("prefix") or ""
    if not re.fullmatch(r"[a-z]{2,3}", PREFIX):
        raise SystemExit(f"{CID}: course.json needs campus.prefix, 2-3 small English letters, unique to the course (docs/adding-a-course.md)")
    SIMS = f"{CID}-sims"
    built = datetime.date.today().isoformat()
    (out / "packs" / CID).mkdir(parents=True, exist_ok=True)
    meta, sims_by_slug, asks_by_slug, total = {}, {}, {}, 0
    for e in course["chapters"]:
        ch = COURSE / "chapters" / e["slug"]
        if not (ch / "chapter.json").is_file() or not (ch / "content").is_dir():
            continue
        pack, sims, asks, st, hours, cans = build_pack(e, built)
        text = json.dumps(pack, ensure_ascii=False, separators=(",", ":"))
        (out / "packs" / CID / f"{pack['id']}.json").write_text(text, encoding="utf-8")
        total += len(text.encode("utf-8"))
        meta[e["slug"]] = {"id": pack["id"], "hours": hours, "cans": cans}
        sims_by_slug[e["slug"]], asks_by_slug[e["slug"]] = sims, asks
        nlm = out / "media" / pack["id"] / "nlm" / "nlm.json"
        if not nlm.is_file():
            nlm.parent.mkdir(parents=True, exist_ok=True)
            nlm.write_text('{"items":{}}\n', encoding="utf-8")
        if not args.quiet:
            print(f"  {pack['id']} {e['slug']}: {len(text) // 1024} KB · " + " · ".join(f"{k} {v}" for k, v in st.items()))
    (out / "packs" / CID / "domain.json").write_text(json.dumps(build_domain(course, meta), ensure_ascii=False, indent=1), encoding="utf-8")
    build_sims(out, course, sims_by_slug, asks_by_slug)
    for w in sorted(set(WARN)):
        print("  ! " + w, file=sys.stderr)
    print(f"{CID} in the campus: {len(meta)} chapters, {total // 1024} KB of packs, {sum(len(v) for v in sims_by_slug.values())} simulations -> {out}")


if __name__ == "__main__":
    main()
