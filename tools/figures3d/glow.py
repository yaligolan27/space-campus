"""The last touch of cuts.py: a dark ground behind the engine, the light that hot metal spreads around it, and the gas that leaves the nozzle.
python3 glow.py <mono|coil|arc>: reads cut-<kind>.png of FIG_OUT and writes engine-<kind>.png there."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
MID, WIDE, RE, LONG = -0.38, 8.4, 1.62, 3.5                      # as in cuts.py: the picture, the radius of the exit, the length of the bell
GAS = {'mono': ((0.80, 0.88, 1.0), 0.20, 0.0), 'coil': ((1.0, 0.80, 0.62), 0.24, 0.0), 'arc': ((0.60, 0.52, 1.0), 0.95, 1.0)}      # its colour, its strength, how white its core is
kind = sys.argv[1]; OUT = os.path.join(os.environ.get('FIG_OUT', '/tmp/figures/out'), ''); im = Image.open(OUT + f'cut-{kind}.png').convert('RGBA'); W, H = im.size; k = W / WIDE
y, x = np.mgrid[0:H, 0:W].astype(np.float32); X = (x - W / 2) / k + MID; R = np.abs(y - H / 2) / k
g = np.clip(1 - np.hypot((x / W - 0.42) / 0.75, (y / H - 0.46) / 0.72), 0, 1)[..., None] ** 1.3; rng = np.random.default_rng(3)
ground = np.array((9, 11, 17), np.float32) + g * np.array((34, 38, 48), np.float32) + rng.normal(0, 1.1, (H, W, 1)).astype(np.float32)
a = np.asarray(im, np.float32); al = a[..., 3:] / 255; p = ground * (1 - al) + a[..., :3] * al
# the gas: narrow at the throat, as wide as the bell at its end, and thinner the wider it is
color, power, white = GAS[kind]; r = np.interp(X, [-0.55, -0.42, -0.1, 0.14, 0.8, 1.8, LONG, 6], [0.03, 0.06, 0.15, 0.20, 0.52, 0.98, RE * 0.86, 2.6]); s = r * 0.52; on = np.clip((X + (0.46 if white else 0.10)) / 0.10, 0, 1) * np.clip((4.9 - X) / 2.6, 0, 1) ** 1.2
f = power * on * np.exp(-0.5 * (R / s) ** 2) * (0.20 / np.maximum(r, 0.20)) ** 0.75
core = white * on * np.exp(-0.5 * (R / (s * 0.52)) ** 2) * np.interp(X, [-0.46, 0.1, 0.9, 2.2], [1, 1, 0.55, 0])
def screen(p, q): return 255 - (255 - p) * (1 - np.clip(q, 0, 1))
p = screen(p, f[..., None] * np.array(color, np.float32)); p = screen(p, core[..., None] * np.array((1.0, 0.95, 1.0), np.float32))
# what is bright shines on its surroundings (worked out on a quarter of the size)
hot = np.clip(p - np.array((150, 205, 225), np.float32), 0, 255) * (np.clip((p[..., :1] - p[..., 2:]) / 60, 0, 1) if not white else 1); q = Image.fromarray(np.clip(hot * 1.6, 0, 255).astype(np.uint8)).resize((W // 4, H // 4), Image.BILINEAR); b = np.zeros_like(p)
for radius, w in ((W / 4 * 0.010, 0.45), (W / 4 * 0.035, 0.55)): b += w * np.asarray(q.filter(ImageFilter.GaussianBlur(radius)).resize((W, H), Image.BICUBIC), np.float32)
Image.fromarray(np.clip(screen(p, b / 255), 0, 255).astype(np.uint8)).save(OUT + f'engine-{kind}.png'); print('==', kind, (W, H))
