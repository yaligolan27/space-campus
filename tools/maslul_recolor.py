#!/usr/bin/env python3
"""TEMPORARY, with the old/new design switch (engine/ui.js, engine/maslul.css).

The current design paints its gold in two ways: through tokens (--star...), which the new design simply gives new values,
and as literal colours (rgba(244,199,103,.4) and the like) in about 140 rules: tints, hover rings, glows. This tool writes
engine/maslul-recolor.css: for every such rule, the same declaration under <html data-ui="new"> with the gold replaced by
the blue of the new design. A (selector, property) that engine/maslul.css styles by hand is left out, so the hand-written
rule always decides. Run it again after the stylesheets of the current design change:

    python3 tools/maslul_recolor.py            # writes engine/maslul-recolor.css
    python3 tools/maslul_recolor.py --check    # exit 1 if the file is stale, or if a rule of the new design is not
                                               # under <html data-ui="new"> (it would change the current design)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ["engine/tokens.css", "engine/campus.css", "campus/site.css", "campus/course.css", "campus/practice.css", "campus/me.css",
         "campus/riki.css", "campus/schedule.css", "campus/app.css", "campus/staff.css", "engine/mobile.css", "engine/light.css"]
OUT = ROOT / "engine" / "maslul-recolor.css"
HAND = ROOT / "engine" / "maslul.css"
PRE = ":root[data-ui=new]"
# gold of the night theme, then of the day theme -> the blue of the new design (as r,g,b where an alpha follows)
RGB = {"244,199,103": "61,107,242", "253,242,208": "195,210,255", "221,146,49": "38,71,181", "232,163,90": "61,107,242",
       "154,98,0": "42,93,232", "137,87,0": "42,93,232", "194,122,18": "42,93,232", "176,110,10": "27,67,184",
       "250,214,140": "120,160,255", "240,187,79": "42,93,232", "250,224,160": "150,180,255"}
HEX = {"#f4c767": "var(--m-pri)", "#fdf2d0": "var(--m-prii)", "#dd9231": "var(--m-prid)", "#f0bb4f": "var(--m-pri)",
       "#fbe2a2": "var(--m-pri)", "#d48a22": "var(--m-prid)", "#c27a12": "var(--m-pri)", "#e0a235": "var(--m-pri)",
       "#895700": "var(--m-prii)", "#7a4a00": "var(--m-prii)", "#e8a35a": "var(--m-prii)", "#231500": "#FFFFFF"}
# drawings whose gold is part of the picture, not of the interface: Riki's portrait, the medals of the personal area
ARTWORK = (".nova", ".bdg")
PAT = re.compile("|".join(re.escape(k) for k in list(RGB) + list(HEX)), re.I)


def rules(css, media=""):
    """(media, selector text, body) of every style rule, walking into @media and @supports."""
    i, n = 0, len(css)
    while i < n:
        j = css.find("{", i)
        if j < 0:
            break
        sel, depth, k = css[i:j].strip(), 1, j + 1
        while k < n and depth:
            depth += {"{": 1, "}": -1}.get(css[k], 0)
            k += 1
        body = css[j + 1:k - 1]
        if sel.startswith(("@media", "@supports")):
            yield from rules(body, (media + " " + sel).strip())
        elif not sel.startswith("@"):
            yield media, sel, body
        i = k


def clean(css):
    return re.sub(r"/\*.*?\*/", "", css, flags=re.S)


def split_selectors(sel):
    """a selector list cut at its top-level commas (not the ones inside :is(...) or :not(...))"""
    out, depth, cur = [], 0, ""
    for ch in sel:
        depth += {"(": 1, ")": -1}.get(ch, 0)
        if ch == "," and depth == 0:
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    return [s for s in out + [cur.strip()] if s]


def norm(s):
    return re.sub(r"\s+", " ", s.strip())


def by_hand():
    """(bare selector, property) pairs that engine/maslul.css sets itself"""
    done = set()
    for _, sel, body in rules(clean(HAND.read_text(encoding="utf-8"))):
        props = {d.split(":", 1)[0].strip() for d in body.split(";") if ":" in d}
        for s in split_selectors(sel):
            if s.startswith(PRE):
                bare = norm(re.sub(r'^\[data-theme="light"\]|^:not\(\[data-theme="light"\]\)', "", s[len(PRE):]))
                done |= {(bare, p) for p in props}
    return done


def build():
    done, groups = by_hand(), {}
    for f in FILES:
        for media, sel, body in rules(clean((ROOT / f).read_text(encoding="utf-8"))):
            decls = [d.strip() for d in body.split(";") if PAT.search(d)]
            for s in split_selectors(sel) if decls else []:
                light = False
                for head in (':root[data-theme="light"]', '[data-theme="light"]'):
                    if s.startswith(head):
                        s, light = s[len(head):], True
                        break
                if not light and s.startswith((":root", ".theme-dark", "[data-theme]")):
                    continue                                        # the token blocks themselves: engine/maslul.css re-values them
                bare = norm(s)
                if bare.startswith(ARTWORK):
                    continue
                keep = [d for d in decls if (bare, d.split(":", 1)[0].strip()) not in done]
                if keep:
                    new = ";".join(PAT.sub(lambda m: RGB.get(m.group(0)) or HEX[m.group(0).lower()], d) for d in keep)
                    full = PRE + ('[data-theme="light"]' if light else "") + " " + bare
                    groups.setdefault(media, []).append(f"{full}{{{new}}}")
    lines = ["/* GENERATED by tools/maslul_recolor.py: do not edit. The literal golds of the current design, in the blue of the new",
             "   one, for pages under <html data-ui=\"new\">. engine/maslul.css comes after this file and decides where they differ. */"]
    for media, rs in groups.items():
        lines += [media + "{"] + ["  " + r for r in rs] + ["}"] if media else rs
    return "\n".join(lines) + "\n"


def unscoped(text):
    """selectors that would also apply WITHOUT <html data-ui="new">: there must be none, this is what keeps the current
    design exactly as it is while the switch is off"""
    return [s for _, sel, _ in rules(clean(text)) for s in split_selectors(sel) if not s.startswith(PRE)]


if __name__ == "__main__":
    text = build()
    if "--check" in sys.argv:
        ok = OUT.exists() and OUT.read_text(encoding="utf-8") == text
        print("engine/maslul-recolor.css is " + ("up to date" if ok else "STALE: run python3 tools/maslul_recolor.py"))
        hand = HAND.read_text(encoding="utf-8")
        # the campus (hub/) has its own layer of the new design, under the same rule; a @font-face there only names a
        # face (a smaller Rubik for its headings) and styles nothing by itself
        hub = re.sub(r"@font-face\s*\{[^}]*\}", "", (ROOT / "hub" / "maslul.css").read_text(encoding="utf-8"))
        loose = unscoped(hand) + unscoped(text) + unscoped(hub)
        other = sorted(set(re.findall(r"@(?!media|supports)[a-z-]+", clean(hand) + clean(text) + clean(hub))))
        if loose or other:
            ok = False
            print("the new design must touch nothing while the switch is off, but these are not under " + PRE + ": " + ", ".join(loose[:8] + other))
        else:
            print(f"every rule of the new design is under {PRE}: the current design is untouched while the switch is off")
        sys.exit(0 if ok else 1)
    OUT.write_text(text, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}: {text.count(PRE)} rules, {len(text.encode('utf-8'))} bytes")
