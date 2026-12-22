#!/usr/bin/env python3
"""The looks: the colour sets a learner can pick for their own campus (settings, "העיצוב שלי").
engine/looks.json holds, for each look, one value per colour role for day and for night. This writes <out>/looks.css, the
same --m-* names as engine/maslul-tokens.css under data-look="<id>", so a look changes colours only: no screen, size or
word. The campus' own colours stay in maslul-tokens.css and are the default; here they are repeated under
data-look="campus" only for the sample of them in the settings.

A look with text that is hard to read does not build: every pair below is checked for contrast (4.5:1 for text, 3:1 for a
filled shape and for a mark on it).

Usage: python3 tools/build_looks.py <out folder>     (tools/build_maslul.py calls write() on every build)"""
from __future__ import annotations
import json, re, sys
from pathlib import Path

ENGINE = Path(__file__).resolve().parent.parent / "engine"
TEXT = [("ink", "bg"), ("ink", "sf"), ("ink", "sf2"), ("ink2", "bg"), ("ink2", "sf"), ("ink2", "sf2"), ("mut", "bg"), ("mut", "sf"), ("mut", "sf2"),
        ("prii", "bg"), ("prii", "sf"), ("prii", "pris"), ("suni", "sf"), ("suni", "suns"), ("oki", "sf"), ("oki", "oks"), ("corali", "sf"),
        ("corali", "corals"), ("teali", "teals"), ("vioi", "vios"), ("onpri", "pri"), ("onsun", "sun"), ("hink", "hero"), ("hsub", "hero"), ("hbi", "hbtn")]
SHAPE = [("pri", "sf"), ("ok", "sf"), ("coral", "sf"), ("onok", "ok"), ("oncoral", "coral"), ("onvio", "vio"), ("onteal", "teal")]
NAMES = {"onpri": "on-pri", "onsun": "on-sun", "onok": "on-ok", "oncoral": "on-coral", "onvio": "on-vio", "onteal": "on-teal"}


def lum(h: str) -> float:
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contrast(a: str, b: str) -> float:
    x, y = lum(a), lum(b)
    return (max(x, y) + 0.05) / (min(x, y) + 0.05)


def check(look: dict) -> list[str]:
    bad = []
    for mode in ("day", "night"):
        t = look[mode]
        for pairs, least in ((TEXT, 4.5), (SHAPE, 3.0)):
            for a, b in pairs:
                if contrast(t[a], t[b]) < least:
                    bad.append(f"{look['id']} {mode}: {a} {t[a]} on {b} {t[b]} is {contrast(t[a], t[b]):.2f}, needs {least}")
    return bad


def declare(t: dict) -> str:
    """The values of one mode. The rest of the roles follow from them: the drawing on the "continue" card is made of the
    card's own colour and ink, and the ground is plain (the stars and the glow belong to the campus' own night)."""
    own = "".join(f"--m-{NAMES.get(k, k)}:{v};" for k, v in t.items())
    mix = lambda name, p: f"--m-h-{name}:color-mix(in srgb,{t['hink']} {p}%,{t['hero']});"
    return own + "--m-todo:var(--m-mut);--m-glow:none;--m-stars:none;" + mix("p", 26) + mix("g", 58) + mix("r", 80) + mix("w", 40) + mix("o", 72) + f"--m-h-b:{t['hbtn']};"


def tokens() -> tuple[str, str]:
    css = (ENGINE / "maslul-tokens.css").read_text(encoding="utf-8")
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    night = re.search(r":root\{(.*?)\}", css, re.S)
    day = re.search(r':root\[data-theme="light"\]\{(.*?)\}', css, re.S)
    if not (night and day):
        raise SystemExit("looks: engine/maslul-tokens.css does not have the two sets of values")
    flat = lambda s: re.sub(r"\s*\n\s*", "", re.sub(r"--m-(font|stars|glow):[^;]*;", "", s))
    return flat(night.group(1)), flat(day.group(1))


def write(out: Path) -> list[dict]:
    looks = json.loads((ENGINE / "looks.json").read_text(encoding="utf-8"))["looks"]
    ids = [k["id"] for k in looks]
    if len(set(ids)) != len(ids) or "campus" in ids:
        raise SystemExit("looks: every look has an id of its own, and 'campus' is the campus' own colours")
    bad = [b for k in looks for b in check(k)]
    if bad:
        raise SystemExit("looks: text that is hard to read\n  " + "\n  ".join(bad))
    night, day = tokens()
    css = ["/* The looks (settings, \"העיצוב שלי\"). Written by tools/build_looks.py from engine/looks.json; not edited by hand. */",
           f'[data-look="campus"]{{{night}--m-hbtn:#FFFFFF;}}', f':root[data-theme="light"] [data-look="campus"]{{{day}}}']
    for k in looks:
        css.append(f'[data-look="{k["id"]}"]{{{declare(k["night"])}}}')
        css.append(f':root[data-theme="light"][data-look="{k["id"]}"],:root[data-theme="light"] [data-look="{k["id"]}"]{{{declare(k["day"])}}}')
    (out / "looks.css").write_text("\n".join(css) + "\n", encoding="utf-8")
    return [{"id": k["id"], "n": k["n"]} for k in looks]


if __name__ == "__main__":
    print(", ".join(k["id"] for k in write(Path(sys.argv[1]))))
