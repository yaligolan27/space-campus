#!/usr/bin/env python3
"""The looks: the colour sets a learner can pick for their own campus (settings, "העיצוב שלי").
engine/looks.json holds, for each look, one value per colour role. This writes <out>/looks.css, the same --m-* names as
engine/maslul-tokens.css under data-look="<id>", so a look changes colours only: no screen, size or word. The campus' own
colours stay in maslul-tokens.css and are the default; here they are repeated under data-look="campus" only for the sample of
them in the settings. The campus is always dark (photographs of space are behind the words), so the ground of every look is
dark too.

A look with text that is hard to read does not build: every pair below is checked for contrast (4.5:1 for text, 3:1 for a
filled shape and for a mark on it).

The same file lists the skies (the pictures behind the screens that have no photograph of their own, maslul/media/sky/) and the
worlds (colours and a sky that go together, picked in one press). A sky has three files: <id>-nw (wide), <id>-nt (tall, a
phone) and <id>-ns (the small sample in the settings). They hold no colours of a look, only light that is added to the ground
(blend mode screen), see app.css, "the sky". How to add any of these: docs/looks.md.

Usage: python3 tools/build_looks.py <out folder>     (tools/build_maslul.py calls write() on every build)"""
from __future__ import annotations
import json, re, sys
from pathlib import Path

ENGINE = Path(__file__).resolve().parent.parent / "engine"
SKY = ENGINE.parent / "maslul" / "media" / "sky"
TEXT = [("ink", "bg"), ("ink", "sf"), ("ink", "sf2"), ("ink2", "bg"), ("ink2", "sf"), ("ink2", "sf2"), ("mut", "bg"), ("mut", "sf"), ("mut", "sf2"),
        ("prii", "bg"), ("prii", "sf"), ("prii", "pris"), ("suni", "sf"), ("suni", "suns"), ("oki", "sf"), ("oki", "oks"), ("corali", "sf"),
        ("corali", "corals"), ("teali", "teals"), ("vioi", "vios"), ("onpri", "pri"), ("onsun", "sun")]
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
    t = look["set"]
    return [f"{look['id']}: {a} {t[a]} on {b} {t[b]} is {contrast(t[a], t[b]):.2f}, needs {least}"
            for pairs, least in ((TEXT, 4.5), (SHAPE, 3.0)) for a, b in pairs if contrast(t[a], t[b]) < least]


def declare(t: dict) -> str:
    return "".join(f"--m-{NAMES.get(k, k)}:{v};" for k, v in t.items())


def own() -> str:
    """The campus' own colours, as maslul-tokens.css has them."""
    css = re.sub(r"/\*.*?\*/", "", (ENGINE / "maslul-tokens.css").read_text(encoding="utf-8"), flags=re.S)
    root = re.search(r":root\{(.*?)\}", css, re.S)
    if not root:
        raise SystemExit("looks: engine/maslul-tokens.css has no values")
    return re.sub(r"\s*\n\s*", "", re.sub(r"--m-(font|stars|glow):[^;]*;", "", root.group(1)))


def skies(rows: list[dict]) -> list[str]:
    """The pictures behind the screens with the menu, and their samples in the settings (.sky-s). How they lie on the ground is in
    app.css, "the sky"."""
    css = []
    for k in rows:
        i = k["id"]
        lost = [f"{i}-n{v}.webp" for v in "wts" if not (SKY / f"{i}-n{v}.webp").is_file()]
        if lost or not re.fullmatch(r"[a-z]{2,12}", i) or i == "none":
            raise SystemExit(f"looks: the sky '{i}' needs an id of small letters and these files in maslul/media/sky: {', '.join(lost)}")
        url = lambda f: f"{{background-image:url(media/sky/{i}-{f}.webp)}}"
        at = f':root[data-sky="{i}"] body:has(#bar)::before'
        css += [f"{at}{url('nw')}", f"@media (max-aspect-ratio:4/5){{{at}{url('nt')}}}", f'.sky-s[data-b="{i}"]{url("ns")}']
    return css


def write(out: Path) -> dict:
    """looks.css, and what the settings have to know: the names of the colours, the skies and the worlds."""
    data = json.loads((ENGINE / "looks.json").read_text(encoding="utf-8"))
    looks = data["looks"]
    ids = [k["id"] for k in looks]
    if len(set(ids)) != len(ids) or "campus" in ids:
        raise SystemExit("looks: every look has an id of its own, and 'campus' is the campus' own colours")
    bad = [b for k in looks for b in check(k)]
    if bad:
        raise SystemExit("looks: text that is hard to read\n  " + "\n  ".join(bad))
    css = ["/* The looks (settings, \"העיצוב שלי\"). Written by tools/build_looks.py from engine/looks.json; not edited by hand. */",
           f'[data-look="campus"]{{{own()}}}'] + [f'[data-look="{k["id"]}"]{{{declare(k["set"])}}}' for k in looks]
    css += skies(data["skies"])
    (out / "looks.css").write_text("\n".join(css) + "\n", encoding="utf-8")
    there = {"c": {"campus", *ids}, "b": {"none", *(k["id"] for k in data["skies"])}}
    lost = [f"{w['id']}: {w[k]}" for w in data["worlds"] for k in there if w[k] not in there[k]]
    if lost:
        raise SystemExit("looks: a world of colours or a sky that is not there\n  " + "\n  ".join(lost))
    names = lambda rows: [{"id": k["id"], "n": k["n"]} for k in rows]
    return {"looks": names(looks), "skies": names(data["skies"]), "worlds": data["worlds"]}


if __name__ == "__main__":
    print(", ".join(k["id"] for k in write(Path(sys.argv[1]))["looks"]))
