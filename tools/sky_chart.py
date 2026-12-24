#!/usr/bin/env python3
"""The sky of a learner (#/me in the campus, maslul/sky.js): every topic that was finished lights a real star.

  python3 tools/sky_chart.py <d3-celestial data dir> [<equirectangular Milky Way .npy>]

Writes maslul/media/sky/mine.json, and with the second argument also maslul/media/sky/mine-haze.webp (the Milky Way alone, in the
same projection). The places, the brightness, the colours and the lines of the constellations are real: d3-celestial 0.7.35
(github.com/ofrohn/d3-celestial, licence in maslul/media/sky/LICENSE-d3-celestial.txt), from the package on npm, folder data/.

The view is a stereographic one, as from the ground looking up (north is up and east is LEFT), centred on the winter stars round
Orion. One unit is a degree at the centre; x to the right, y down.

mine.json:
  s   the stars that are seen by eye, base64 of 4 bytes each: x+100 and y+100 in steps of .05 (12 bits each), brightness in
      steps of half a magnitude (4 bits), colour 0 (blue) to 7 (red) (4 bits)
  c   the constellations in the order they are lit: n the name, t where the name is written (its middle, in a place with no star and
      no line; none for the second part of Orion), p the stars [x, y, magnitude, colour] in the order they are lit, so that every
      star but the first is joined to one that is lit already, l the lines [from, to]
"""
import base64
import json
import math
import sys
from pathlib import Path

RA0, DEC0, ROLL, REACH = 87.0, 8.0, -9.0, 78.0
OUT = Path(__file__).resolve().parent.parent / "maslul" / "media" / "sky"
# the order: Orion itself first (nine stars, about a first chapter), then what stands round it, always next to what is lit.
# name in Hebrew, and the lines that are taken: all, their numbers, or down to a declination (the river Eridanus goes on far below).
# More courses, more topics: tools/test_sky.mjs fails when there are fewer stars here than topics in the campus; add constellations
# at the end, near the ones that are here, so that the camera does not have to go far.
ORDER = [("Ori", "אוריון", (2, 3)), ("Tau", "שור", None), ("CMi", "כלב קטן", None), ("Gem", "תאומים", None), ("Aur", "עגלון", None),
         ("CMa", "כלב גדול", None), ("Lep", "ארנבת", None), ("Ori", "המגן של אוריון", (0, 1)), ("Mon", "חד קרן", None), ("Per", "פרסאוס", None),
         ("Cnc", "סרטן", None), ("Eri", "ארידנוס", -20.0), ("Col", "יונה", None), ("Pup", "ירכתי הספינה", None), ("Ari", "טלה", None),
         ("Tri", "משולש", None), ("Lyn", "לינקס", None)]


def plane(ra, dec):
    a, d, d0 = math.radians(ra - RA0), math.radians(dec), math.radians(DEC0)
    c = math.sin(d0) * math.sin(d) + math.cos(d0) * math.cos(d) * math.cos(a)
    k = 2 / (1 + max(c, -.99)) * 180 / math.pi
    x, y = -k * math.cos(d) * math.sin(a), -k * (math.cos(d0) * math.sin(d) - math.sin(d0) * math.cos(d) * math.cos(a))
    r = math.radians(ROLL)
    return x * math.cos(r) - y * math.sin(r), x * math.sin(r) + y * math.cos(r), math.degrees(math.acos(max(-1, min(1, c))))


def tint(bv):
    try:
        b = float(bv)
    except (TypeError, ValueError):
        b = .5
    return max(0, min(7, round((b + .3) / 2.1 * 7)))


def main():
    data = Path(sys.argv[1])
    read = lambda n: json.loads((data / n).read_text(encoding="utf-8"))["features"]
    stars = [(f["geometry"]["coordinates"], float(f["properties"]["mag"]), tint(f["properties"].get("bv"))) for f in read("stars.6.json")]
    lines = {}
    for f in read("constellations.lines.json"):
        lines.setdefault(f["id"], []).extend(f["geometry"]["coordinates"])
    raw = bytearray()
    n = 0
    for (ra, dec), m, t in sorted(stars, key=lambda s: s[1]):
        x, y, c = plane(ra, dec)
        if c > REACH or abs(x) >= 100 or abs(y) >= 100:
            continue
        a, b = round((x + 100) / .05), round((y + 100) / .05)
        raw += (a << 20 | b << 8 | max(0, min(15, round((m + 1.5) * 2))) << 4 | t).to_bytes(4, "big")
        n += 1
    out = []
    for cid, name, take in ORDER:
        ways = [w for i, w in enumerate(lines[cid]) if not isinstance(take, tuple) or i in take]
        if isinstance(take, float):
            ways = [[p for p in w if p[1] > take] for w in ways]
        spots, joins = [], set()
        for w in ways:
            ids = []
            for p in w:
                near = min(stars, key=lambda s: math.hypot(((s[0][0] - p[0] + 180) % 360 - 180) * math.cos(math.radians(p[1])), s[0][1] - p[1]))
                if near not in spots:
                    spots.append(near)
                ids.append(spots.index(near))
            joins |= {tuple(sorted(e)) for e in zip(ids, ids[1:]) if e[0] != e[1]}
        first = min(range(len(spots)), key=lambda i: spots[i][1])
        lit = [first]
        while len(lit) < len(spots):
            can = {b if a in lit else a for a, b in joins if (a in lit) != (b in lit)}
            can = can or set(range(len(spots))) - set(lit)      # a second part, joined to nothing: from its brightest star
            lit.append(min(can, key=lambda i: spots[i][1]))
        pts = []
        for i in lit:
            x, y, _ = plane(*spots[i][0])
            pts.append([round(x, 2), round(y, 2), round(spots[i][1], 1), spots[i][2]])
        ls = sorted([sorted((lit.index(a), lit.index(b))) for a, b in joins], key=lambda e: e[1])
        out.append({"n": name, "p": pts, "l": ls})
    names(out)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "mine.json").write_text(json.dumps({"s": base64.b64encode(raw).decode(), "c": out}, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"mine.json: {n} stars, {len(out)} constellations, {sum(len(c['p']) for c in out)} stars to light, {(OUT / 'mine.json').stat().st_size} bytes")
    if len(sys.argv) > 2:
        haze(sys.argv[2])


def names(out):
    """the place of every name: near its stars, on no star, no line and no other name (as it is at 7 pixels a degree, 14 pixel letters)"""
    import numpy as np
    stars = np.array([p[:2] for c in out for p in c["p"]])
    ends = np.array([(c["p"][a][:2], c["p"][b][:2]) for c in out for a, b in c["l"]])
    line = (ends[:, 0, None] + (ends[:, 1] - ends[:, 0])[:, None] * np.linspace(0, 1, 25)[None, :, None]).reshape(-1, 2)
    taken = []
    for i, c in enumerate(out):
        if any(c["n"] != o["n"] and c["n"].endswith(o["n"]) for o in out[:i]):      # a second part: its name is there
            continue
        own, w, h = np.array([p[:2] for p in c["p"]]), len(c["n"]) * .6 + .9, 1.5
        x, y = np.meshgrid(np.arange(round(own[:, 0].min()) - 6, own[:, 0].max() + 6, .5), np.arange(round(own[:, 1].min()) - 4, own[:, 1].max() + 4, .5))
        off = lambda at: (abs(at[:, 0, None, None] - x), abs(at[:, 1, None, None] - y))
        dx, dy = off(own)
        bad = abs(np.hypot(np.maximum(0, dx - w), np.maximum(0, dy - h)).min(0) - .6) + .06 * np.hypot(x - own[:, 0].mean(), y - own[:, 1].mean())
        dx, dy = off(stars)
        bad += 5 * ((dx < w + .5) & (dy < h + .5)).sum(0)
        dx, dy = off(line)
        bad += ((dx < w + .2) & (dy < h - .2)).sum(0)
        for tx, ty, tw in taken:
            bad += 9 * ((abs(tx - x) < w + tw) & (abs(ty - y) < h * 2))
        j = np.unravel_index(bad.argmin(), bad.shape)
        c["t"] = [float(x[j]), float(y[j])]
        taken.append((*c["t"], w))


def haze(path):
    """the Milky Way, 640 x 640 for x and y from -100 to 100 (galactic, centre of the Galaxy in the middle, longitude to the left)"""
    import numpy as np
    from PIL import Image
    from scipy.ndimage import gaussian_filter, map_coordinates
    n, d = 640, np.pi / 180
    g = (np.arange(n) + .5) * 200 / n - 100
    x, y = np.meshgrid(g.astype("f4"), g.astype("f4"))
    r = -ROLL * d
    x, y = x * np.cos(r) - y * np.sin(r), x * np.sin(r) + y * np.cos(r)
    u, v = -x * d, -y * d                                      # east and north on the plane
    q = u * u + v * v
    c = (4 - q) / (4 + q)
    e, w, s = 4 * u / (4 + q), 4 * v / (4 + q), DEC0 * d
    dec, ra = np.arcsin(np.clip(w * np.cos(s) + c * np.sin(s), -1, 1)), RA0 * d + np.arctan2(e, c * np.cos(s) - w * np.sin(s))
    ag, dg = 192.85948 * d, 27.12825 * d
    b = np.arcsin(np.sin(dec) * np.sin(dg) + np.cos(dec) * np.cos(dg) * np.cos(ra - ag))
    lon = 122.93192 - np.arctan2(np.cos(dec) * np.sin(ra - ag), np.sin(dec) * np.cos(dg) - np.cos(dec) * np.sin(dg) * np.cos(ra - ag)) / d
    m = np.load(path).astype("f4")
    h, wd = m.shape[:2]
    at = [(90 - b / d) * h / 180 - .5, ((180 - lon) % 360) * wd / 360 - .5]
    a = np.stack([map_coordinates(m[..., i], at, order=1, mode="wrap") for i in range(3)], -1)
    a = np.arcsinh(a * 60) / np.arcsinh(6)
    a = np.stack([gaussian_filter(a[..., i], 2) for i in range(3)], -1)
    a = np.clip(a - .1, 0, 1)
    top = a.max(-1)
    al = np.clip(top * 1.15, 0, 1) * np.clip((96 - np.hypot(x, y)) / 26, 0, 1)      # its light is its cover, so it lies on any ground; and it ends softly
    rgb = a / np.maximum(top, .02)[..., None]
    im = Image.fromarray(np.dstack([(rgb * 255 + .5).astype("u1"), (al * 255 + .5).astype("u1")]), "RGBA")
    im.save(OUT / "mine-haze.webp", quality=50, method=6)
    print("mine-haze.webp:", (OUT / "mine-haze.webp").stat().st_size, "bytes")


if __name__ == "__main__":
    main()
