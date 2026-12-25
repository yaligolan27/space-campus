#!/usr/bin/env python3
"""The words of a film as a file of their own: videos/<name>-<lang>.vtt, beside videos/<name>-<lang>.mp4.

The Hebrew captions are drawn into the picture of every film, at its foot. On a phone that is held upright they are 8 to 10
pixels high, and nobody can read them; there the lesson shows the picture without its foot, and under it the words of the
moment, large, from this file (spoken() in maslul/app.js, .spoken in maslul/lesson.css).

  python3 tools/film_words.py            every film that a learner sees has its words, and they fit its length (site-check.sh)
  python3 tools/film_words.py --write    writes the missing ones, from the timeline that the film was drawn by

The timeline (videos/<name>/timeline.<lang>.json) may run ahead of its film: it was recorded again, and the film was not drawn
yet. So the words are written when a film is put in its place (publish.py and publish_video.py in tools/video call write()),
and a line at the head of the file says for how long a film they are. Words of another length are never shown. The same line says
where the foot of the film begins, when that is not at FOOT: a film whose captions all take one line shows more of its picture.
Standard library only.
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FOOT, LOW = 612, 650      # the line (of 720) under which nothing but the captions stands: when they take two lines, and when they take one
MOST = 74          # letters at one time: two lines of .les-cc on every phone (measured in section 5i of tools/e2e_maslul.mjs)
LINE = 38          # letters that stand in one line there with room to spare
THINK = "זמן לחשוב. אפשר גם לעצור את הסרטון."      # what the film itself writes at its foot while it waits for an answer


def letters(s):
    """How long a text takes to say, more or less: its letters, without the vowel points that the narrator's text has."""
    return len(re.sub(r"[\u0591-\u05c7\u200e\u200f]", "", s))


def sentences(s):
    return [x for x in re.split(r"(?<=[.?!])\s+", s.strip()) if x]


def lines(text):
    """What is read at one time, in one line or in two: they part where a sentence ends, else at a comma, and only then between
    words, and then in the middle."""
    if len(text) <= LINE:
        return text
    w = text.split()

    def cost(i):
        a, b, last = len(" ".join(w[:i])), len(" ".join(w[i:])), w[i - 1]
        end = 0 if last[-1] in ".?!" else 2 if last[-1] in ":;" else 3 if last[-1] == "," else 20 if re.search(r"\d$", last) or len(last) < 3 else 9
        return end + 2 * max(0, max(a, b) - LINE) ** 1.5 + abs(a - b) / 6 + (6 if min(a, b) < 10 else 0)      # one short word does not stand alone
    i = min(range(1, len(w)), key=cost)
    return " ".join(w[:i]) + "\n" + " ".join(w[i:])


def pieces(text):
    """A text in parts of at most MOST letters. They end where a sentence ends, else at a comma, and only then between words;
    a part of one or two words is avoided."""
    w = text.split()
    best = [(0, 0)] + [(float("inf"), 0)] * len(w)
    for j in range(1, len(w) + 1):
        end = 0 if j == len(w) or w[j - 1][-1] in ".?!" else 3 if w[j - 1][-1] in ":;" else 4 if w[j - 1][-1] == "," else 14
        if end == 14 and (re.search(r"\d$", w[j - 1]) or len(w[j - 1]) < 3):
            end = 24                                             # not between a number and its unit, nor after a word of one or two letters
        for i in range(j - 1, -1, -1):
            part = " ".join(w[i:j])
            n = len(part)
            if n > MOST and i < j - 1:
                break
            cost = best[i][0] + 2 + end + (6 if n < 18 else 0) + 4 * (1 - n / MOST) ** 2
            if max(map(len, lines(part).split("\n"))) > LINE + 2:
                cost += 30                                       # it would be a line that touches the edges of a phone
            if cost < best[j][0]:
                best[j] = (cost, i)
    out, j = [], len(w)
    while j:
        i = best[j][1]
        out.append(" ".join(w[i:j]))
        j = i
    return out[::-1]


def clock(cap, say, a, b):
    """When a letter of the caption is said, between a and b: sentence by sentence where the narrator says as many of them."""
    mine, his = sentences(cap), sentences(say or "")
    share = [letters(x) + 3 for x in (his if len(his) == len(mine) else mine)]
    at, t, p, whole = [], a, 0, sum(share)
    for x, k in zip(mine, share):
        d = (b - a) * k / whole
        at.append((p, len(x), t, d))
        p, t = p + len(x) + 1, t + d

    def when(n):
        for p, size, t, d in at:
            if n <= p + size:
                return t + d * max(0, n - p) / size
        return b
    return when


def words(tl):
    """[from, to, text] of everything that is written at the foot of a film, by its timeline."""
    out = []

    def put(a, b, text, when):
        n, got = 0, []
        for x in pieces(text):
            got.append([when(n) if n else a, b, x])
            n += len(x) + 1
        for x, y in zip(got, got[1:]):
            x[1] = y[0]
        out.extend(got)

    if tl.get("caps"):                                           # tools/video/film: every line with its own time
        for a, b, lines in tl["caps"]:
            text = " ".join(" ".join(lines).split())
            put(a, b, text, clock(text, "", a, b))
        return out
    for r in tl["rows"]:                                         # tools/video/core.js: a line for each part of the story
        a, b = r["t"], r["t"] + r["d"]
        text = " ".join((r.get("cap") or (THINK if r.get("think") else "")).split())
        if text:
            v = r.get("voice") or [0, r["d"]]
            put(a, b, text, clock(text, r.get("say"), a + v[0], min(b, a + v[0] + v[1])))
    return out


def stamp(t):
    return f"{int(t // 60):02d}:{t % 60:06.3f}"


def write(mp4, tl):
    """The words of a film beside it. tl: the timeline it was drawn by."""
    rows = words(tl)
    body = [f"{stamp(a)} --> {stamp(b)}\n{html.escape(lines(x), quote=False)}\n" for a, b, x in rows]
    low = f" {LOW}" if tl.get("caps") and all(len(x) == 1 for _, _, x in tl["caps"]) else ""
    f = mp4.with_suffix(".vtt")
    f.write_text("\n".join(["WEBVTT\n", f"NOTE {tl['duration']:.2f}{low}\n"] + body), encoding="utf-8")
    return f


def foot(vtt):
    """The line of a film where its foot begins, by the file of its words."""
    m = re.search(r"^NOTE [\d.]+ (\d+)$", vtt.read_text(encoding="utf-8"), re.M)
    return int(m[1]) if m else FOOT


def of(mp4, seconds):
    """The words of a film that is so many seconds long, or None: when there are none, or they are those of another cut of it."""
    f = mp4.resolve().with_suffix(".vtt")
    m = f.is_file() and re.search(r"^NOTE ([\d.]+)(?: \d+)?$", f.read_text(encoding="utf-8"), re.M)
    return f if m and seconds and abs(float(m[1]) - seconds) < 0.5 else None


def films():
    """Every film that a learner sees, once, and its timeline: what tools/build_hub_apollo.py puts in the packs, and the film about
    the daily practice (#/practice/why)."""
    yield ROOT / "maslul/media/streak-why.mp4", ROOT / "tools/video/streak_why/timeline.he.json"
    seen = set()
    for meta in sorted(ROOT.glob("courses/*/chapters/*/data/00-meta.json")):
        for v in (json.loads(meta.read_text(encoding="utf-8")).get("videos") or {}).values():
            ver = next((x for x in v.get("versions", []) if x.get("lang") == "he"), None) or v
            f = ver.get("src") and (meta.parent.parent / ver["src"])
            if f and f.is_file() and f.resolve() not in seen:
                f = f.resolve()
                seen.add(f)
                name, lang = f.stem.rsplit("-", 1)
                yield f, f.parent / name / f"timeline.{lang}.json"


def main():
    from build_hub_apollo import media_seconds
    bad = n = 0
    for f, t in films():
        n += 1
        size = media_seconds(f)
        if of(f, size):
            continue
        tl = json.loads(t.read_text(encoding="utf-8")) if t.is_file() else None
        if "--write" in sys.argv and tl and abs(tl["duration"] - size) < 0.5:
            print("written:", write(f, tl).relative_to(ROOT))
            continue
        bad += 1
        print(f"no words for {f.relative_to(ROOT)} ({size:.1f} s)" + (f": its timeline is {tl['duration']:.1f} s" if tl else ": it has no timeline"))
    print(f"films: {n}, with their words: {n - bad}")
    return bad


if __name__ == "__main__":
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    sys.exit(1 if main() else 0)
