"""One real place, at night, by day and before rain, to stand around a ground station.

    python3 place.py                    # all six pictures and the slab, into campus/assets/ground/
    python3 place.py --out /tmp/look    # somewhere else, to look at them first

Three panoramas of Poly Haven (CC0) were taken from the same spot: "Rogland Clear Night", "Rogland Moonlit Night" and
"Rogland Overcast". Each is cut to the same part of the view (HALF degrees to each side, from LO to HI above the horizon), so
that a demonstration can change the hour of the day and nothing else moves. There is no panorama of the place by day: the one
in the light of the Moon has a lit ground and a blue sky, so its stars are taken out and its sky is made as bright as its ground.

S.place() in 04-attitude-control/sims/00-scene.js of the course space engineering lays a picture on the ground and the sky
around a scene; HALF, HI and LO stand once more in 06-comms-ground/sims/01-link.js."""
import argparse
import os

import numpy as np
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
IN = os.environ.get("FIG_IN", "/tmp/figures/in")
HERE = os.path.dirname(os.path.abspath(__file__))
HALF, HI, LO = 80, 62, -42
WIDTH, PHONE = 2240, (1344, 874)
# the panorama of each hour, where the middle of the picture lies in it (share of its width), and the quality of the file
HOURS = {"night": ("rogland_clear_night", 0.486, 60), "day": ("rogland_moonlit_night", 0.1579, 64), "rain": ("rogland_overcast", 0.106, 58)}


def cut(name, middle):
    """The part of a panorama that a demonstration can see. A panorama goes around: what leaves it at one side comes in at the other."""
    im = Image.open(f"{IN}/{name}.jpg")
    im.draft("RGB", (8192, 4096))
    im = im.convert("RGB")
    w, h = im.size
    x0, x1 = int((middle - HALF / 360) * w), int((middle + HALF / 360) * w)
    y0, y1 = int((90 - HI) / 180 * h), int((90 - LO) / 180 * h)
    out = Image.new("RGB", (x1 - x0, y1 - y0))
    for turn in (-1, 0, 1):
        out.paste(im.crop((0, y0, w, y1)), (turn * w - x0, 0))
    return out.resize((WIDTH, round(WIDTH * out.size[1] / out.size[0])), Image.LANCZOS)


def skyline(im):
    """For every column, the row where the ground begins: warm, or a dark bush near the horizon."""
    w, h = im.size
    b = np.asarray(im.filter(ImageFilter.MedianFilter(5)), np.int16)
    red, green, blue = b[..., 0], b[..., 1], b[..., 2]
    high = int(0.42 * h)
    ground = (red > blue + 4) | (np.maximum(np.maximum(red, green), blue) < 92) & (np.arange(h)[:, None] > 0.42 * h)
    y = np.zeros(w, int)
    for x in range(w):
        k = high
        while k < h - 12 and ground[k:k + 12, x].sum() < 10:
            k += 1
        y[x] = k
    return np.minimum.reduce([np.roll(y, d) for d in range(-3, 4)])


def day(im):
    w, h = im.size
    y = skyline(im)
    rows = np.arange(h)[:, None]
    # the sky without its points of light: the darkest of a small square, then the brightest of it, then the middle one
    s = im
    for f in (ImageFilter.MinFilter(9), ImageFilter.MaxFilter(7), ImageFilter.MedianFilter(9)):
        s = s.filter(f)
    e = np.asarray(s).astype(np.float32)
    # the sky goes on behind the hills, so that they leave no shade in it when it is made smooth
    top = np.maximum(y - 14, 0)
    edge = np.stack([e[np.maximum(top - d, 0), np.arange(w)] for d in range(0, 30, 6)]).mean(0)
    e = np.where((rows > top[None, :])[..., None], edge[None], e).astype(np.uint8)
    s = Image.fromarray(e).resize((w // 4, h // 4), Image.BILINEAR).filter(ImageFilter.GaussianBlur(2.2)).resize((w, h), Image.BICUBIC)
    a = np.asarray(s).astype(np.float32)

    def heal(cx, cy, r):
        """A cloud of stars is painted over with the sky at its two sides."""
        x0, x1, y0, y1 = int(cx - r), int(cx + r), max(0, int(cy - r)), int(cy + r)
        left, right = a[y0:y1, max(0, x0 - 12):x0].mean(1, keepdims=True), a[y0:y1, x1:x1 + 12].mean(1, keepdims=True)
        u = np.linspace(0, 1, x1 - x0)[None, :, None]
        yy, xx = np.mgrid[y0:y1, x0:x1]
        m = np.minimum(1, np.clip(1.35 - np.hypot(xx - cx, yy - cy) / r * 1.35, 0, 1)[..., None] * 2.2)
        a[y0:y1, x0:x1] = a[y0:y1, x0:x1] * (1 - m) + (left * (1 - u) + right * u) * m

    k = w / 1500
    heal(267 * k, 128 * k, 78 * k)
    heal(521 * k, 194 * k, 42 * k)
    t = np.clip(np.arange(h) / (0.6 * h), 0, 1)[:, None, None]
    gain = 1.62 * (1 - t) + 1.12 * t
    a = 255 * (1 - np.exp(-a / 255 * gain * 1.25)) / (1 - np.exp(-1.25 * 1.12)) * 0.98
    a += np.random.default_rng(3).normal(0, 1.1, a.shape[:2])[..., None]        # a little grain, so that a smooth sky shows no steps
    m = np.clip((y[None, :] - 2 - rows) / 3.0, 0, 1).astype(np.float32)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)), np.float32)[..., None] / 255
    out = np.clip(a * m + np.asarray(im, np.float32) * (1 - m), 0, 255).astype(np.uint8)
    out[:, :6] = out[:, 6:7]                                                    # the smoothing leaves a stripe at the left edge
    return Image.fromarray(out)


def slab(by_day):
    """The concrete slab under the station, three by three plates, with sand of the place blown on its edges."""
    n = 512
    rng = np.random.default_rng(5)
    c = np.asarray(Image.open(f"{IN}/concrete_wall_007/color.jpg").convert("RGB").resize((n, n), Image.LANCZOS)).astype(np.float32)
    sand = np.asarray(by_day.crop((1160, 1000, 1300, 1140)).resize((n, n), Image.LANCZOS)).astype(np.float32)
    drift = np.zeros((n, n), np.float32)
    for size, k in ((8, 1.0), (24, 0.6), (80, 0.35)):
        drift += k * np.asarray(Image.fromarray((rng.random((size, size)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), np.float32) / 255
    drift = (drift - drift.min()) / (drift.max() - drift.min())
    y, x = np.mgrid[0:n, 0:n] / (n - 1.0)
    edge = np.minimum(np.minimum(x, 1 - x), np.minimum(y, 1 - y))
    m = np.clip((0.10 + 0.17 * drift - edge) / 0.10, 0, 1)[..., None] * 0.85
    c = (c.mean(2, keepdims=True) * 0.55 + c * 0.45) * 1.22
    for t in (1 / 3, 2 / 3):
        for a in (x, y):
            c *= 1 - 0.55 * np.clip(1 - np.abs(a - t) * n / 2.2, 0, 1)[..., None]
    return Image.fromarray(np.clip(c * (1 - m) + sand * 0.95 * m, 0, 255).astype(np.uint8))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--out", default=os.path.join(HERE, "../../campus/assets/ground"))
    out = p.parse_args().out
    os.makedirs(out, exist_ok=True)

    def save(im, name, quality):
        path = f"{out}/{name}.webp"
        im.save(path, quality=quality, method=6)
        print(name, im.size, os.path.getsize(path) // 1024, "KB")

    for hour, (name, middle, quality) in HOURS.items():
        im = cut(name, middle)
        if hour == "day":
            im = day(im)
            save(slab(im), "place-pad", 62)
        save(im, f"place-{hour}", quality)
        save(im.resize(PHONE, Image.LANCZOS), f"place-{hour}-m", quality)


if __name__ == "__main__":
    main()
