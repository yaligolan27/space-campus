#!/usr/bin/env python3
"""The constellations of "ההתקדמות שלי" (#/me in the campus, maslul/sky.js): every course is a real constellation, and every one of its
chapters is a star of it. There is one for every number of chapters up to 14, and one for as many as 20.

  python3 tools/sky_figures.py <maps> <d3-celestial data> [ids...]

Writes maslul/media/sky/figures.json, a photograph of the real sky round each constellation, maslul/media/sky/c-<id>.webp, and the
star itself in its three colours, star-0.webp to star-2.webp (alone: the id "star", which reads no maps). The build
(tools/build_maslul.py, skies) gives every course one of them: the one its row in courses/courses.json names ("sky"), else the first
free one with as many stars as the course has chapters.

  <maps>       a folder with milkyway_16k.exr and hiptyc_16k.exr, NASA's Deep Star Maps 2020 (svs.gsfc.nasa.gov/4851, public domain;
               the map is equirectangular, right ascension grows to the left, 0h in the middle)
  <data>       the data/ folder of d3-celestial 0.7.35 (npm; licence in maslul/media/sky/LICENSE-d3-celestial.txt): stars.6.json
  needs: numpy, scipy, pillow, OpenEXR

A constellation in FIG:
  name    in Hebrew
  stars   [right ascension, declination] in degrees, about; each one is taken from the catalog (the brightest star nearby). Their order is
          the order of the chapters: from the right of the screen to the left, along the lines, as the page is read
  lines   pairs of stars
  at, roll, px   where the photograph looks, how it is turned (degrees), and how many of its pixels are a degree
The stars of the constellation itself are taken out of the photograph: the page draws them, each as far as its chapter is.

figures.json: {id: {n: name, px, size: of the photograph, at: the middle of the view in it, p: [[x, y in degrees from there (x to the right,
y down), colour: 0 blue, 1 white, 2 orange]], l: [[from, to]]}}
"""
import json
import sys
from pathlib import Path

import Imath
import numpy as np
import OpenEXR
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates

OUT = Path(__file__).resolve().parent.parent / "maslul" / "media" / "sky"
D = np.pi / 180
SIZE, MID = (2400, 1560), (1200, 780)
RING = lambda n: [(i, (i + 1) % n) for i in range(n)]
WAY = lambda n, *more: [(i, i + 1) for i in range(n - 1)] + list(more)
FIG = {
    "tri": dict(name="המשולש", at=(31.2, 32.6), roll=0, px=74, stars=[(28.27, 29.58), (32.39, 34.99), (34.33, 33.85)], lines=RING(3)),
    "crv": dict(name="עורב", at=(185.7, -20.0), roll=-8, px=62, stars=[(183.95, -17.54), (187.47, -16.52), (188.60, -23.40), (182.53, -22.62)], lines=RING(4)),
    "cas": dict(name="קסיופאה", at=(13.0, 60.0), roll=8, px=54, stars=[(2.29, 59.15), (10.13, 56.54), (14.18, 60.72), (21.45, 60.24), (28.60, 63.67)], lines=WAY(5)),
    "aur": dict(name="עגלון", at=(81.6, 37.6), roll=0, px=40, stars=[(75.49, 43.82), (79.17, 46.00), (89.88, 44.95), (89.93, 37.21), (81.57, 28.61), (74.25, 33.17)], lines=RING(6)),
    "uma": dict(name="העגלה הגדולה", at=(184.5, 55.0), roll=-18, px=32, stars=[(165.93, 61.75), (165.46, 56.38), (178.46, 53.70), (183.86, 57.03), (193.51, 55.96), (200.98, 54.93), (206.89, 49.31)], lines=WAY(7, (3, 0))),
    "umi": dict(name="העגלה הקטנה", at=(236.0, 80.5), roll=96, px=44, stars=[(37.95, 89.26), (263.05, 86.59), (251.49, 82.04), (236.01, 77.79), (244.38, 75.76), (230.18, 71.83), (222.68, 74.16)], lines=WAY(7, (6, 3))),
    "sgr": dict(name="קנקן התה", at=(279.6, -29.6), roll=0, px=58, stars=[(271.45, -30.42), (275.25, -29.83), (276.99, -25.42), (281.41, -26.99), (283.82, -26.30), (286.73, -27.67), (285.65, -29.88), (276.04, -34.38)], lines=WAY(8, (7, 0), (7, 1), (3, 1), (6, 3))),
    "leo": dict(name="אריה", at=(161.6, 19.2), roll=0, px=34, stars=[(146.46, 23.77), (148.19, 26.01), (154.17, 23.42), (154.99, 19.84), (151.83, 16.76), (152.09, 11.97), (168.56, 15.43), (177.26, 14.57), (168.53, 20.52)], lines=WAY(9, (8, 3), (8, 6))),
    "cyg": dict(name="ברבור", at=(302.6, 40.4), roll=0, px=38, stars=[(289.28, 53.37), (292.43, 51.73), (296.24, 45.13), (305.56, 40.26), (310.36, 45.28), (311.55, 33.97), (318.23, 30.23), (299.08, 35.08), (294.84, 30.15), (292.68, 27.96)], lines=[(0, 1), (1, 2), (2, 3), (3, 4), (3, 5), (5, 6), (3, 7), (7, 8), (8, 9)]),
    "peg": dict(name="פגסוס", at=(344.6, 18.6), roll=0, px=30, stars=[(326.05, 9.88), (332.55, 6.20), (340.37, 10.83), (346.19, 15.21), (3.31, 15.18), (2.10, 29.09), (345.94, 28.08), (340.75, 30.22), (342.50, 24.60), (331.75, 25.35), (326.16, 25.65)], lines=[(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (6, 3), (6, 7), (6, 8), (8, 9), (9, 10)]),
    "gem": dict(name="תאומים", at=(105.6, 22.4), roll=0, px=38, stars=[(93.72, 22.51), (95.74, 22.51), (100.98, 25.13), (107.78, 30.25), (113.65, 31.89), (116.33, 28.03), (113.98, 26.90), (110.03, 21.98), (106.03, 20.57), (99.43, 16.40), (109.52, 16.54), (101.32, 12.90)], lines=[(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (6, 7), (7, 8), (8, 9), (7, 10), (10, 11)]),
    "sco": dict(name="עקרב", at=(252.6, -31.6), roll=0, px=27, stars=[(241.36, -19.81), (240.08, -22.62), (239.71, -26.11), (245.30, -25.59), (247.35, -26.43), (248.97, -28.22), (252.54, -34.29), (252.97, -38.05), (253.65, -42.36), (258.04, -43.24), (264.33, -43.00), (265.62, -39.03), (263.40, -37.10)], lines=[(0, 1), (1, 2), (1, 3)] + [(i, i + 1) for i in range(3, 12)]),
    "dra": dict(name="דרקון", at=(238.0, 67.0), roll=0, px=30, stars=[(172.85, 69.33), (188.37, 69.79), (211.10, 64.38), (231.23, 58.97), (240.47, 58.57), (246.00, 61.51), (257.20, 65.71), (275.26, 72.73), (297.04, 70.27), (288.14, 67.66), (268.38, 56.87), (263.05, 55.17), (262.61, 52.30), (269.15, 51.49)], lines=WAY(14, (13, 10))),
    "eri": dict(name="ארידנוס", at=(52.0, -31.0), roll=0, px=15, stars=[(24.43, -57.24), (28.99, -51.61), (34.13, -51.51), (36.75, -47.70), (40.17, -39.86), (44.57, -40.30), (49.98, -43.07), (57.15, -37.62), (64.47, -33.80), (68.89, -30.56),
                (59.98, -24.02), (56.71, -23.25), (49.88, -21.76), (45.60, -23.62), (41.28, -18.57), (44.11, -8.90), (53.23, -9.46), (59.51, -13.51), (62.97, -6.84), (76.96, -5.09)], lines=WAY(20)),
}


def fwd(f, ra, dec):
    """a place in the sky, on the view (stereographic): degrees at its middle, x to the right and y down; east is to the left"""
    a, e, e0 = (ra - f["at"][0]) * D, dec * D, f["at"][1] * D
    c = np.sin(e0) * np.sin(e) + np.cos(e0) * np.cos(e) * np.cos(a)
    k = 2 / (1 + c) / D
    x, y = -k * np.cos(e) * np.sin(a), -k * (np.cos(e0) * np.sin(e) - np.sin(e0) * np.cos(e) * np.cos(a))
    r = f["roll"] * D
    return x * np.cos(r) - y * np.sin(r), x * np.sin(r) + y * np.cos(r)


def back(f, x, y):
    r = -f["roll"] * D
    x, y = x * np.cos(r) - y * np.sin(r), x * np.sin(r) + y * np.cos(r)
    u, v = -x * D, -y * D
    q = u * u + v * v
    c, e, w, s = (4 - q) / (4 + q), 4 * u / (4 + q), 4 * v / (4 + q), f["at"][1] * D
    return f["at"][0] + np.arctan2(e, c * np.cos(s) - w * np.sin(s)) / D, np.arcsin(np.clip(w * np.cos(s) + c * np.sin(s), -1, 1)) / D


class Map:
    """rows of a large picture (.exr), without all of it in memory"""

    def __init__(self, path):
        self.f = OpenEXR.InputFile(str(path))
        w = self.f.header()["dataWindow"]
        self.W, self.H = w.max.x + 1, w.max.y + 1

    def rows(self, a, b):
        half = Imath.PixelType(Imath.PixelType.HALF)
        return np.stack([np.frombuffer(c, "f2").reshape(b - a, self.W) for c in self.f.channels(["R", "G", "B"], half, a, b - 1)], -1).astype("f4")


def take(m, f, wipe=()):
    x, y = np.meshgrid(np.arange(SIZE[0], dtype="f4"), np.arange(SIZE[1], dtype="f4"))
    ra, dec = back(f, (x - MID[0]) / f["px"], (y - MID[1]) / f["px"])
    a, b = max(0, int((90 - dec.max()) * m.H / 180) - 4), min(m.H, int((90 - dec.min()) * m.H / 180) + 5)
    s = m.rows(a, b)
    for r, e in wipe:                                          # the light of the stars that the page draws
        cx, cy, h = int(((.5 - r / 360) % 1) * m.W), int((90 - e) * m.H / 180) - a, 14
        w = min(m.W // 2 - 1, int(h / max(.01, np.cos(e * D))) + 1)
        cols = np.arange(cx - w, cx + w + 1) % m.W
        top, foot = max(0, cy - h), min(len(s), cy + h + 1)
        s[top:foot, cols] = np.median(s[top:foot, cols].reshape(-1, 3), 0)
    at = [(90 - dec) * m.H / 180 - .5 - a, ((.5 - ra / 360) % 1) * m.W - .5]
    return np.stack([map_coordinates(s[..., i], at, order=1, mode="nearest") for i in range(3)], -1)


def tone(milky, stars, seed):
    """the Milky Way with its millions of faint stars, a little smoothed, and the stars one sees, each with the small bloom of a lens.
    A sky with the bright heart of the Milky Way in it is lit less, so that the words and the stars of the page stand on every one of them"""
    blur = lambda m, r: np.stack([gaussian_filter(m[..., i], r) for i in range(3)], -1)
    m = milky * .62 + blur(milky, 9) * .55
    gain = min(26, .27 / float(np.percentile(m.max(-1), 97)))
    t = np.arcsinh(m * gain * 8) / np.arcsinh(12) * .58
    b = blur(stars, .55) * 1.5 + blur(stars, 1.6) * 1.2 + blur(stars, 6) * 2.2
    u = np.arcsinh(b * 26) / np.arcsinh(26)
    o = 1 - (1 - np.clip(t, 0, 1)) * (1 - np.clip(u, 0, 1))
    g = o @ np.array([.3, .59, .11], "f4")
    o = np.clip(g[..., None] + (o - g[..., None]) * 1.28, 0, 1)
    grain = np.random.default_rng(seed).normal(0, 1.1, o.shape[:2])[..., None]        # a dark sky needs it, else its shades show as steps
    return Image.fromarray(np.clip(o * 255 + np.array((3, 6, 14), "f4") * (1 - o) + grain + .5, 0, 255).astype("u1")), gain


def star():
    """a bright star as a telescope photographs it whose small mirror hangs on four thin arms: a hot middle, a halo, and four rays"""
    n = 360
    y, x = np.mgrid[-n // 2:n // 2, -n // 2:n // 2].astype("f4") + .5
    r = np.hypot(x, y)
    ray = lambda a, p: np.exp(-(np.abs(p) / (1.05 + np.abs(a) * .004)) ** 1.5) / (1 + (np.abs(a) / 17)) ** 1.9 * np.clip(1 - np.abs(a) / 172, 0, 1)
    light = 6 / (1 + (r / 3.4) ** 3.2) + .16 / (1 + (r / 9) ** 2.5) + .02 * np.exp(-(r / 46) ** 1.3) + .55 * (ray(x, y) + ray(y, x))
    light *= np.clip((n / 2 - r) / 40, 0, 1) ** .7
    for i, tint in enumerate(((.62, .80, 1.12), (.94, .97, 1.03), (1.15, .74, .42))):
        o = (1 - np.exp(-(light[..., None] * np.array(tint, "f4")) * 1.9)) ** .78
        top = o.max(-1)
        col, hot = np.clip(o / np.maximum(top, 1e-4)[..., None], 0, 1), np.clip((light - .9) / 2.4, 0, 1)[..., None]
        rgba = np.dstack([col * (1 - hot) + hot, np.clip(top - .012, 0, 1)])
        Image.fromarray((rgba * 255 + .5).astype("u1"), "RGBA").save(OUT / f"star-{i}.webp", quality=88, method=6, alpha_quality=94)


def main():
    maps, data, ids = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3:] or ["star", *FIG]
    if "star" in ids:
        star()
        ids.remove("star")
    if not ids:
        return
    cat = [(*f["geometry"]["coordinates"], float(f["properties"]["mag"]), f["properties"].get("bv")) for f in json.loads((data / "stars.6.json").read_text(encoding="utf-8"))["features"]]
    out = OUT / "figures.json"
    figs = json.loads(out.read_text(encoding="utf-8")) if out.exists() else {}
    milky, hip = Map(maps / "milkyway_16k.exr"), Map(maps / "hiptyc_16k.exr")
    for k in ids:
        f, spots, pts = FIG[k], [], []
        for r, e in f["stars"]:
            far = lambda s: float(np.hypot(((s[0] - r + 180) % 360 - 180) * np.cos(e * D), s[1] - e))
            s = min((s for s in cat if far(s) < .4), key=lambda s: s[2])
            assert s not in spots, (k, r, e, "the same star twice")
            spots.append(s)
            x, y = fwd(f, s[0], s[1])
            bv = float(s[3] or .5)
            pts.append([round(float(x), 2), round(float(y), 2), 0 if bv < .35 else 1 if bv < 1.05 else 2])
        im, gain = tone(take(milky, f), take(hip, f, [s[:2] for s in spots]), 7)
        for q in (82, 74, 66, 58):                             # the thick of the Milky Way is millions of points: no more than about 400 KB
            im.save(OUT / f"c-{k}.webp", quality=q, method=5)
            if (OUT / f"c-{k}.webp").stat().st_size < 4e5:
                break
        figs[k] = dict(n=f["name"], px=f["px"], size=SIZE, at=MID, p=pts, l=f["lines"])
        print(k, len(pts), "stars, magnitudes", [s[2] for s in spots], "gain", round(gain, 1), "quality", q, (OUT / f"c-{k}.webp").stat().st_size // 1024, "KB", flush=True)
    out.write_text(json.dumps({k: figs[k] for k in FIG if k in figs}, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
