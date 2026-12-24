#!/usr/bin/env python3
"""The looks: the colour sets a learner can pick for their own campus (settings, "העיצוב שלי").
engine/looks.json holds, for each look, one value per colour role. This writes <out>/looks.css under data-look="<id>", so a look
changes colours only: no screen, size or word. Every look has two sets of the same roles:
  --m-*   its night, as looks.json has it (the campus' own night is in engine/maslul-tokens.css, and is the default).
  --d-*   its day, for the light mode (maslul/light.css). Nobody writes it: day() below makes it out of the night, the same hues
          on a light ground, dark enough to be read. The campus' own day is DAY, the only one that was picked by eye.

A look with text that is hard to read does not build: every pair below is checked for contrast (4.5:1 for text, 3:1 for a
filled shape and for a mark on it), at night and by day.

The same file lists the skies (the pictures behind the screens that have no photograph of their own, maslul/media/sky/) and the
worlds (colours and a sky that go together, picked in one press). A sky has three files: <id>-nw (wide), <id>-nt (tall, a
phone) and <id>-ns (the small sample in the settings). They hold no colours of a look, only light that is added to the ground
(blend mode screen), see app.css, "the sky". How to add any of these: docs/looks.md.

Usage: python3 tools/build_looks.py <out folder>     (tools/build_maslul.py calls write() on every build)"""
from __future__ import annotations
import json, math, re, sys
from pathlib import Path

ENGINE = Path(__file__).resolve().parent.parent / "engine"
SKY = ENGINE.parent / "maslul" / "media" / "sky"
TEXT = [("ink", "bg"), ("ink", "sf"), ("ink", "sf2"), ("ink2", "bg"), ("ink2", "sf"), ("ink2", "sf2"), ("mut", "bg"), ("mut", "sf"), ("mut", "sf2"),
        ("prii", "bg"), ("prii", "sf"), ("prii", "pris"), ("suni", "sf"), ("suni", "suns"), ("oki", "sf"), ("oki", "oks"), ("corali", "sf"),
        ("corali", "corals"), ("teali", "teals"), ("vioi", "vios"), ("onpri", "pri"), ("onsun", "sun")]
SHAPE = [("pri", "sf"), ("ok", "sf"), ("coral", "sf"), ("onok", "ok"), ("oncoral", "coral"), ("onvio", "vio"), ("onteal", "teal")]
NAMES = {"onpri": "on-pri", "onsun": "on-sun", "onok": "on-ok", "oncoral": "on-coral", "onvio": "on-vio", "onteal": "on-teal"}
# the campus' own day. A colour of eight digits is a thin layer: it lies on the paper and on a white sheet
DAY = {"bg": "#EEF2F7", "sf": "#FFFFFF", "sf2": "#FFFFFF", "ink": "#0A1124", "ink2": "#333C52", "mut": "#566077", "line": "#0A112421", "line2": "#0A112447",
       "pri": "#0A1124", "prid": "#2A3553", "onpri": "#FFFFFF", "pris": "#0A112412", "prii": "#0A1124",
       "sun": "#F0A000", "sund": "#B87900", "onsun": "#231500", "suns": "#F0A00029", "suni": "#8A5200",
       "ok": "#0C8A55", "okd": "#086240", "onok": "#FFFFFF", "oks": "#0C8A551C", "oki": "#076B41",
       "coral": "#D8432A", "oncoral": "#FFFFFF", "corals": "#D8432A1A", "corali": "#A92C17",
       "teal": "#0B8F74", "onteal": "#FFFFFF", "teals": "#0B8F741F", "teali": "#07604E",
       "vio": "#6B4FD0", "onvio": "#FFFFFF", "vios": "#6B4FD01A", "vioi": "#4E35AD"}


def lum(h: str) -> float:
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contrast(a: str, b: str) -> float:
    x, y = lum(a), lum(b)
    return (max(x, y) + 0.05) / (min(x, y) + 0.05)


def over(top: str, ground: str) -> str:
    """A thin layer (#RRGGBBAA) on what lies under it."""
    if len(top) < 9:
        return top
    a = int(top[7:9], 16) / 255
    return "#" + "".join(f"{round(int(top[i:i + 2], 16) * a + int(ground[i:i + 2], 16) * (1 - a)):02X}" for i in (1, 3, 5))


def check(name: str, t: dict) -> list[str]:
    return [f"{name}: {a} {t[a]} on {b} {t[b]} is {contrast(t[a], over(t[b], under)):.2f}, needs {least}"
            for pairs, least in ((TEXT, 4.5), (SHAPE, 3.0)) for a, b in pairs
            for under in ((t["bg"], t["sf"]) if len(t[b]) > 7 else (t["bg"],)) if contrast(t[a], over(t[b], under)) < least]


# ---- a day out of a night. The arithmetic is OKLCH: lightness, strength and hue as the eye sees them ----
def lch(h: str) -> tuple[float, float, float]:
    r, g, b = (v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))
    x = (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b) ** (1 / 3)
    y = (0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b) ** (1 / 3)
    z = (0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b) ** (1 / 3)
    p, q = 1.9779984951 * x - 2.4285922050 * y + 0.4505937099 * z, 0.0259040371 * x + 0.7827717662 * y - 0.8086757660 * z
    return 0.2104542553 * x + 0.7936177850 * y - 0.0040720468 * z, math.hypot(p, q), math.degrees(math.atan2(q, p)) % 360


def colour(light: float, strong: float, hue: float) -> str:
    """The colour, as strong as a screen can show it."""
    while True:
        p, q = strong * math.cos(math.radians(hue)), strong * math.sin(math.radians(hue))
        x, y, z = (light + 0.3963377774 * p + 0.2158037573 * q) ** 3, (light - 0.1055613458 * p - 0.0638541728 * q) ** 3, (light - 0.0894841775 * p - 1.2914855480 * q) ** 3
        c = (4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z, -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z, -0.0041960863 * x - 0.7034186147 * y + 1.7076147010 * z)
        if strong <= 0 or all(-0.0005 <= v <= 1.0005 for v in c):
            return "#" + "".join(f"{round(255 * (12.92 * v if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055)):02X}" for v in (min(1, max(0, v)) for v in c))
        strong = max(0, strong - 0.002)


def darker(light: float, strong: float, hue: float, on: list[str], least: float) -> str:
    """The lightest one, from this lightness down, that stands out enough on all of these."""
    while light > 0 and min(contrast(colour(light, strong, hue), g) for g in on) < least:
        light -= 0.004
    return colour(light, strong, hue)


def day(night: dict) -> dict:
    """The same look on a light ground: the hue of its ground is in the paper and in the ink, and its two colours go darker until
    they are read there. A main colour that is white or gold at night, which no light ground can carry, is the ink by day."""
    (_, gc, gh), (_, pc, ph), (sl, sc, sh) = lch(night["bg"]), lch(night["pri"]), lch(night["sun"])
    gc = 0 if gc < 0.006 else gc
    paper, white = colour(0.96, min(0.012, gc), gh), "#FFFFFF"
    ink = colour(0.185, min(0.042, gc * 1.2), gh)
    t = {**DAY, "bg": paper, "ink": ink, "ink2": colour(0.355, min(0.042, gc), gh), "mut": darker(0.5, min(0.04, gc), gh, [paper, white], 5), "line": ink + "21", "line2": ink + "47"}
    plain = pc < 0.03 or 60 < ph < 115
    main = colour(0.29, min(0.1, gc * 2), gh) if plain else darker(0.56, min(0.19, max(0.1, pc * 1.3)), ph, [paper, white], 4.9)
    t.update(pri=main, prii=main, pris=main + "17", prid=colour(max(0.1, lch(main)[0] - (-0.1 if plain else 0.09)), lch(main)[1], lch(main)[2]))
    if contrast(main, over(t["pris"], paper)) < 4.5:
        t["prii"] = darker(lch(main)[0], lch(main)[1], lch(main)[2], [over(t["pris"], paper)], 4.6)
    warm = 45 < sh < 130                                       # amber, gold and lime shine on a light ground as they are; a pink or a blue has to be a little darker
    sun = darker(min(sl, 0.8), max(sc * (1.1 if sc > 0.02 else 4), 0.03), sh, [paper], 1.85 if warm else 2.7)
    l, c, h = lch(sun)
    t.update(sun=sun, sund=colour(l - 0.14, c, h), suns=sun + "29", onsun=ink if contrast(ink, sun) >= 4.5 else white)
    t["suni"] = darker(0.5, min(c, 0.13), h, [paper, white, over(t["suns"], paper)], 4.6)
    return t


def declare(t: dict, day: bool = False) -> str:
    return "".join(f"--{'d' if day else 'm'}-{NAMES.get(k, k)}:{v};" for k, v in t.items())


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
        at = f':root[data-sky="{i}"] body:has(#bar)::before,:root[data-sky="{i}"] #eye'      # #eye: the window of the light mode
        css += [f"{at}{url('nw')}", f"@media (max-aspect-ratio:4/5){{{at}{url('nt')}}}", f'.sky-s[data-b="{i}"]{url("ns")}']
    return css


def write(out: Path) -> dict:
    """looks.css, and what the settings have to know: the names of the colours, the skies and the worlds."""
    data = json.loads((ENGINE / "looks.json").read_text(encoding="utf-8"))
    looks = data["looks"]
    ids = [k["id"] for k in looks]
    if len(set(ids)) != len(ids) or "campus" in ids:
        raise SystemExit("looks: every look has an id of its own, and 'campus' is the campus' own colours")
    days = {k["id"]: day(k["set"]) for k in looks}
    bad = [b for k in looks for b in check(k["id"], k["set"]) + check(k["id"] + " by day", days[k["id"]])] + check("campus by day", DAY)
    if bad:
        raise SystemExit("looks: text that is hard to read\n  " + "\n  ".join(bad))
    css = ["/* The looks (settings, \"העיצוב שלי\"). Written by tools/build_looks.py from engine/looks.json; not edited by hand. */",
           f':root:not([data-look]),[data-look="campus"]{{{own()}{declare(DAY, True)}}}']
    css += [f':root[data-look="{k["id"]}"],[data-look="{k["id"]}"]{{{declare(k["set"])}{declare(days[k["id"]], True)}}}' for k in looks]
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
