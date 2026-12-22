#!/usr/bin/env python3
"""The looks: the colour sets a learner can pick for their own campus (settings, "העיצוב שלי").
engine/looks.json holds, for each look, one value per colour role for day and for night. This writes <out>/looks.css, the
same --m-* names as engine/maslul-tokens.css under data-look="<id>", so a look changes colours only: no screen, size or
word. The campus' own colours stay in maslul-tokens.css and are the default; here they are repeated under
data-look="campus" only for the sample of them in the settings.

A look with text that is hard to read does not build: every pair below is checked for contrast (4.5:1 for text, 3:1 for a
filled shape and for a mark on it).

The same file lists the skies (the pictures behind the screens, maslul/media/sky/) and the worlds (colours, a sky and the
picture of the "continue" card that go together, picked in one press). A sky has six files: <id>-nw, -nt and -ns for the night
(wide, tall, and the small sample in the settings) and -dw, -dt, -ds for the day. The files hold no colours of a look: the
night ones are light added to the ground (blend mode screen), the day ones are ink on it (multiply), see app.css, "the sky".
How to add any of these: docs/looks.md.

Usage: python3 tools/build_looks.py <out folder>     (tools/build_maslul.py calls write() on every build)"""
from __future__ import annotations
import json, re, sys
from pathlib import Path

ENGINE = Path(__file__).resolve().parent.parent / "engine"
SKY = ENGINE.parent / "maslul" / "media" / "sky"
TEXT = [("ink", "bg"), ("ink", "sf"), ("ink", "sf2"), ("ink2", "bg"), ("ink2", "sf"), ("ink2", "sf2"), ("mut", "bg"), ("mut", "sf"), ("mut", "sf2"),
        ("prii", "bg"), ("prii", "sf"), ("prii", "pris"), ("suni", "sf"), ("suni", "suns"), ("oki", "sf"), ("oki", "oks"), ("corali", "sf"),
        ("corali", "corals"), ("teali", "teals"), ("vioi", "vios"), ("onpri", "pri"), ("onsun", "sun"), ("hink", "hero"), ("hsub", "hero"), ("hink", "hero2"), ("hsub", "hero2"), ("hbi", "hbtn")]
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
                if b in t and contrast(t[a], t[b]) < least:
                    bad.append(f"{look['id']} {mode}: {a} {t[a]} on {b} {t[b]} is {contrast(t[a], t[b]):.2f}, needs {least}")
    return bad


def declare(t: dict) -> str:
    """The values of one mode. The rest of the roles follow from them: the drawing on the "continue" card is made of the
    card's own colour and ink, and the ground is plain (the stars and the glow belong to the campus' own night). hero2, the
    second tone of a card that is folded in two, is written for every look, so a sample never takes the one of the page."""
    own = "".join(f"--m-{NAMES.get(k, k)}:{v};" for k, v in {"hero2": t["hero"], **t}.items())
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


def skies(rows: list[dict]) -> list[str]:
    """The pictures behind the screens with the menu, and their samples in the settings (.sky-s; data-m is a sample that keeps
    its own day or night). How they lie on the ground is in app.css, "the sky"."""
    css = []
    for k in rows:
        i = k["id"]
        lost = [f"{i}-{m}{v}.webp" for m in "nd" for v in "wts" if not (SKY / f"{i}-{m}{v}.webp").is_file()]
        if lost or not re.fullmatch(r"[a-z]{2,12}", i) or i == "none":
            raise SystemExit(f"looks: the sky '{i}' needs an id of small letters and these files in maslul/media/sky: {', '.join(lost)}")
        url = lambda f: f"{{background-image:url(media/sky/{i}-{f}.webp)}}"
        on, at = f':root[data-sky="{i}"]', "body:has(#sideNav)::before"
        css += [f"{on} {at}{url('nw')}", f'{on}[data-theme="light"] {at}{url("dw")}',
                f'@media (max-aspect-ratio:4/5){{{on} {at}{url("nt")}{on}[data-theme="light"] {at}{url("dt")}}}',
                f'.sky-s[data-b="{i}"]{url("ns")}', f':root[data-theme="light"] .sky-s[data-b="{i}"]:not([data-m="dark"]),.sky-s[data-b="{i}"][data-m="light"]{url("ds")}']
    return css


def ground(look: str, mode: str, looks: list[dict]) -> str:
    if look == "campus":
        return re.search(r"--m-bg:(#\w+)", tokens()[mode == "light"]).group(1)
    return next(k for k in looks if k["id"] == look)["day" if mode == "light" else "night"]["bg"]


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
    night, day = tokens()
    css = ["/* The looks (settings, \"העיצוב שלי\"). Written by tools/build_looks.py from engine/looks.json; not edited by hand. */",
           f'[data-look="campus"]{{{night}--m-hbtn:#FFFFFF;--m-hero2:initial;}}', f':root[data-theme="light"] [data-look="campus"]{{{day}}}']
    for k in looks:
        css.append(f'[data-look="{k["id"]}"]{{{declare(k["night"])}}}')
        css.append(f':root[data-theme="light"][data-look="{k["id"]}"],:root[data-theme="light"] [data-look="{k["id"]}"]{{{declare(k["day"])}}}')
    css += skies(data["skies"])
    (out / "looks.css").write_text("\n".join(css) + "\n", encoding="utf-8")
    there = {"c": {"campus", *ids}, "b": {"none", *(k["id"] for k in data["skies"])}}
    lost = [f"{w['id']}: {w[k]}" for w in data["worlds"] for k in there if w[k] not in there[k]]
    if lost:
        raise SystemExit("looks: a world of colours or a sky that is not there\n  " + "\n  ".join(lost))
    names = lambda rows: [{"id": k["id"], "n": k["n"]} for k in rows]
    worlds = [dict(w, **({"g": ground(w["c"], w["t"], looks)} if "t" in w else {})) for w in data["worlds"]]      # g: the ground of its sample
    return {"looks": names(looks), "skies": names(data["skies"]), "worlds": worlds}


if __name__ == "__main__":
    print(", ".join(k["id"] for k in write(Path(sys.argv[1]))["looks"]))
