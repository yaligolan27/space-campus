#!/usr/bin/env python3
"""The Moon of the daily practice, from two maps of NASA: maslul/media/moon-map.webp, moon-map-m.webp and moon-s.webp.

moon() in maslul/app.js lights the Moon in the browser, at any phase, and the craters along the edge of the light throw real
shadows. For that every dot of the disc carries three things, side by side in one picture (three squares):

  1. its colour, with no shadow in it;
  2. how the ground leans on the way to the sun (grey is level): v = 0.5 + 0.5 * sign(lean) * sqrt(|lean| / 0.45);
  3. how high the ground stands on that way, as the sine of an angle: v = sqrt(h / 0.4). A lower sun than that is hidden.

One way is enough: the sun of this Moon always stands over its equator, so near the edge of the light, where a shadow matters,
it stands on the great circle through that dot whatever the phase is.

  python3 tools/moon_map.py            (needs: pip install numpy scipy pillow; downloads 34 MB on the first run)

Both maps are in the public domain:
  the colour   CGI Moon Kit, NASA's Scientific Visualization Studio, from the camera of the Lunar Reconnaissance Orbiter
  the ground   LDEM_16, the laser altimeter of the same spacecraft (LOLA), heights to 0.5 m, 16 points a degree"""
import sys
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

COLOUR = "https://assets.science.nasa.gov/dynamicimage/assets/science/cds/svs/a000000/a004700/a004720/lroc_color_2k.jpg?w=2048"
GROUND = "https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/cylindrical/img/ldem_16.img"
OUT = Path(__file__).resolve().parent.parent / "maslul" / "media"
CACHE = Path.home() / ".cache" / "space-campus"
RADIUS = 1737400.0
LEAN, HIGH = 0.45, 0.4             # the same numbers are in moon(), maslul/app.js


def fetch(url: str, name: str) -> Path:
    f = CACHE / name
    if not f.is_file():
        CACHE.mkdir(parents=True, exist_ok=True)
        print("downloading", name)
        part = f.with_suffix(".part")
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "moon-map/1.0"}), timeout=300) as r:
            part.write_bytes(r.read())
        part.rename(f)
    return f


def at(field, x, y, z, west=0.0):
    """The value of a map of the whole Moon (longitudes along it, from `west`) at points of the unit ball. z looks at us."""
    per = field.shape[1] / 360
    lat = np.degrees(np.arcsin(np.clip(y, -1, 1)))
    lon = (np.degrees(np.arctan2(x, z)) - west) % 360
    return nd.map_coordinates(field, [np.clip((90 - lat) * per - 0.5, 0, field.shape[0] - 1), lon * per - 0.5], order=1, mode="grid-wrap")


def disc(n: int, colour, ground) -> Image.Image:
    a = (np.arange(n) + 0.5) / n * 2 - 1
    x, y = np.meshgrid(a, -a)
    k = np.minimum(1, 0.9985 / np.maximum(np.hypot(x, y), 1e-6))       # past the edge: the colour of the edge, so it does not darken
    x, y = x * k, y * k
    z = np.sqrt(np.clip(1 - x * x - y * y, 0, 1))
    soft = 1152 / n                                                    # a dot of the disc covers this many points of the map
    c = np.stack([at(nd.gaussian_filter(colour[..., i], 0.45 * soft * colour.shape[1] / 5760 + 0.2, mode=("nearest", "wrap")), x, y, z, -180.0) for i in range(3)], -1)
    g = nd.gaussian_filter(ground, 0.62 * soft, mode=("nearest", "wrap"))
    step = np.radians(360 / g.shape[1])
    lat = np.radians(90 - (np.arange(g.shape[0]) + 0.5) * 180 / g.shape[0])[:, None]
    east = (np.roll(g, -1, 1) - np.roll(g, 1, 1)) / (2 * step * RADIUS * np.maximum(np.cos(lat), 0.02))
    lean = at(east, x, y, z)
    # the horizon to the east, along the great circle through this dot and the sun when it stands on the horizon
    w = np.sqrt(x * x + z * z) + 1e-9
    ex, ez, here, high = z / w, -x / w, at(g, x, y, z), np.zeros((n, n))
    for t in np.radians(np.concatenate([np.arange(0.08, 1, 0.08), np.arange(1, 3, 0.16), np.arange(3, 9, 0.4)])):
        co, si = np.cos(t), np.sin(t)
        there = RADIUS + at(g, x * co + ex * si, y * co, z * co + ez * si)
        high = np.maximum(high, (there * co - RADIUS - here) / (there * si))
    high = np.sin(np.arctan(high))
    edge = np.clip(z / 0.25, 0, 1)
    edge = edge * edge * (3 - 2 * edge)                                # at the very edge the ground is seen along itself: a smooth ball
    lean, high = np.clip(lean * edge, -LEAN, LEAN), np.clip(high * edge, 0, HIGH)
    grey = [0.5 + 0.5 * np.sign(lean) * np.sqrt(np.abs(lean) / LEAN), np.sqrt(high / HIGH)]
    sheet = np.concatenate([c / 255] + [np.repeat(v[..., None], 3, -1) for v in grey], 1)
    return Image.fromarray(np.clip(sheet * 255, 0, 255).round().astype(np.uint8))


def main() -> int:
    colour = np.asarray(Image.open(fetch(COLOUR, "moon-colour.jpg")).convert("RGB"), np.float32)
    ground = np.fromfile(fetch(GROUND, "ldem_16.img"), "<i2").reshape(2880, 5760).astype(np.float32) * 0.5
    for name, n, q in (("moon-map", 720, 62), ("moon-map-m", 200, 80)):
        disc(n, colour, ground).save(OUT / f"{name}.webp", "WEBP", quality=q, method=6)
    # a day that was done, in the row of the week: the full Moon, small
    big = disc(384, colour, ground).crop((0, 0, 384, 384)).convert("RGBA")
    a = (np.arange(384) + 0.5) / 192 - 1
    round_ = np.clip((1 - np.hypot(*np.meshgrid(a, a))) * 192 + 0.5, 0, 1)
    big.putalpha(Image.fromarray((round_ * 255).astype(np.uint8)))
    big.resize((96, 96), Image.LANCZOS).save(OUT / "moon-s.webp", "WEBP", quality=88, method=6)
    for f in ("moon-map", "moon-map-m", "moon-s"):
        print(f"maslul/media/{f}.webp  {(OUT / (f + '.webp')).stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
