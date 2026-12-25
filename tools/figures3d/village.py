"""The village of chapter 7 of space engineering (E.town in 07-observation/sims/01-eye.js) as two pictures: its ground from straight above (village-ground) and the skins of its walls, roofs and
trees (village-skins). Colours only, without a sun: the drawing itself casts light and shadows. The plan is read from the drawing, so that the soft shade at the foot of every house and tree
falls where they stand. FIG_IN holds Poly Haven's surfaces (fetch.py texture leafy_grass aerial_grass_rock asphalt_02 farm_soil damp_sand clay_roof_tiles_03 white_plaster_02 concrete_wall_007)
python3 village.py [ground] [skins]"""
import json, os, re, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); IN = os.environ.get('FIG_IN', '/tmp/figures/in') + '/'; OUT = os.environ.get('FIG_OUT', '/tmp/figures/out') + '/'
JS = os.environ.get('VILLAGE_JS', os.path.join(HERE, '../../courses/spaceeng/chapters/07-observation/sims/01-eye.js'))
PLAN = json.loads(re.search(r'var PLAN = (\{.*?\});', open(JS, encoding='utf8').read(), re.S).group(1)); rng = np.random.default_rng(7)
U = 8.0                                                      # metres in one unit of the plan

def tex(name, metres, px, w, h):
    """a photographed surface that is `metres` wide, laid over w x h pixels at px pixels a metre"""
    n = max(4, int(round(metres * px))); t = np.asarray(Image.open(f'{IN}{name}/color.jpg').convert('RGB').resize((n, n), Image.LANCZOS), np.float32) / 255
    return np.tile(t, (h // n + 1, w // n + 1, 1))[:h, :w]

def noise(size, cells, seed):
    """smooth noise from 0 to 1"""
    a = np.random.default_rng(seed).random((cells + 1, cells + 1)) * 255; im = Image.fromarray(a.astype(np.uint8)).resize((size, size), Image.BICUBIC); return np.asarray(im, np.float32) / 255

def mix(a, b, m): return a * (1 - m[..., None]) + b * m[..., None]
def tone(t, rgb, keep=0.55):
    """the grain of a photograph around a colour of our own"""
    g = t.mean(-1, keepdims=True); return np.clip(np.array(rgb, np.float32) / 255 * (1 + keep * (g / g.mean() - 1)), 0, 1)
def save(a, name): Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save(OUT + name + '.png'); print(name, a.shape)

def ground():
    N, half = 1536, PLAN['half']; px = N / (2 * half * U)                      # pixels in a metre
    P = lambda x, y: ((x + half) / (2 * half) * N, (y + half) / (2 * half) * N)       # x of the plan runs along the rows of the picture's width, y downward
    def mask(draw, blur=0.0):
        im = Image.new('L', (N, N), 0); draw(ImageDraw.Draw(im)); im = im.filter(ImageFilter.GaussianBlur(blur * px)) if blur else im.filter(ImageFilter.GaussianBlur(0.7)); return np.asarray(im, np.float32) / 255
    def rect(d, x0, y0, x1, y1, v=255): a, b = P(x0, y0), P(x1, y1); d.rectangle([min(a[0], b[0]), min(a[1], b[1]), max(a[0], b[0]), max(a[1], b[1])], fill=v)
    n1, n2, n3 = noise(N, 9, 1), noise(N, 26, 2), noise(N, 90, 3)
    lawn = tone(tex('leafy_grass', 3.0, px * 1.6, N, N), (96, 112, 56), 0.9); dry = tone(tex('aerial_grass_rock', 15, px, N, N), (141, 134, 86), 0.7); wild = np.clip(tex('aerial_grass_rock', 15, px, N, N) * np.array([0.98, 1.0, 1.05]), 0, 1)
    g = mix(lawn, dry, np.clip(n1 * 1.5 + n2 * 0.9 - 0.95, 0, 1)); g = mix(g, wild, np.clip(n2 * 1.2 + n3 * 0.5 - 0.95, 0, 0.6))
    # fields behind the gardens: rows of a crop, ploughed soil, stubble
    xs = np.arange(N) / px
    for x0, y0, x1, y1, kind, along in PLAN['fields']:
        m = mask(lambda d: rect(d, x0, y0, x1, y1)); r = (xs[None, :] if along == 'y' else xs[:, None]) * np.ones((N, N)); w = 0.5 + 0.5 * np.cos(2 * np.pi * r / (2.1 if kind == 'crop' else 1.4))
        soil = tone(tex('farm_soil', 2.0, px * 1.5, N, N), (118, 90, 62), 0.6)
        f = mix(soil, tone(tex('leafy_grass', 3.0, px * 1.6, N, N), (74, 104, 44), 0.9), np.clip(w * 1.3 - 0.1 + 0.4 * (n3 - 0.5), 0, 1)) if kind == 'crop' else mix(soil, soil * 0.78, w * 0.8) if kind == 'soil' else mix(tone(tex('damp_sand', 2.0, px * 1.5, N, N), (178, 152, 98), 0.8), soil, w * 0.35)
        g = mix(g, f * (0.9 + 0.2 * n2[..., None]), m)
        edge = mask(lambda d: (rect(d, x0, y0, x1, y1), rect(d, x0 + 0.12, y0 + 0.12, x1 - 0.12, y1 - 0.12, 0))); g = mix(g, dry * 0.95, edge * 0.8)
    pave = tone(tex('white_plaster_02', 2.5, px, N, N), (170, 160, 143), 1.0); slab = pave * (1 - 0.12 * ((np.mod(xs, 1.0) < 0.2)[None, :, None] | (np.mod(xs, 1.0) < 0.2)[:, None, None]))
    tar = tone(tex('asphalt_02', 3.0, px, N, N), (92, 93, 96), 1.1) * (0.92 + 0.16 * n2[..., None])
    # yards: a greener lawn and a paved strip round every house, a drive to the road
    y_ = mask(lambda d: [rect(d, h[0] - h[2] / 2 - 0.7, h[1] - h[3] / 2 - 0.7, h[0] + h[2] / 2 + 0.7, h[1] + h[3] / 2 + 0.7) for h in PLAN['houses']]); g = mix(g, tone(tex('leafy_grass', 3.0, px * 1.6, N, N), (86, 112, 50), 0.9), y_ * 0.85)
    g = mix(g, slab, mask(lambda d: [rect(d, h[0] - h[2] / 2 - 0.17, h[1] - h[3] / 2 - 0.17, h[0] + h[2] / 2 + 0.17, h[1] + h[3] / 2 + 0.17) for h in PLAN['houses'] + PLAN['blocks']])); g = mix(g, slab, mask(lambda d: [rect(d, *r) for r in PLAN['paths']]))
    # roads: a kerb and a pavement on both sides, a broken line in the middle
    g = mix(g, slab * 1.03, mask(lambda d: [rect(d, r[0] - 0.2, r[1] - 0.2, r[2] + 0.2, r[3] + 0.2) for r in PLAN['roads']])); g = mix(g, tar, mask(lambda d: [rect(d, *r) for r in PLAN['roads'] + PLAN['parking']]))
    def lines(d):
        for x0, y0, x1, y1 in PLAN['roads']:
            along = x1 - x0 > y1 - y0; a, b, c = (x0, x1, (y0 + y1) / 2) if along else (y0, y1, (x0 + x1) / 2); t = a + 0.2
            while t < b - 0.3: rect(d, *((t, c - 0.018, t + 0.38, c + 0.018) if along else (c - 0.018, t, c + 0.018, t + 0.38)), 210); t += 0.8
        for x0, y0, x1, y1 in PLAN['parking']:
            t = x0
            while t <= x1 + 0.01: rect(d, t - 0.014, y0 + 0.05, t + 0.014, y1 - 0.05, 190); t += 0.33
        for x, y, n, along in PLAN['zebra']:
            for i in range(n): rect(d, *((x - 0.2, y + i * 0.125, x + 0.2, y + i * 0.125 + 0.065) if along else (x + i * 0.125, y - 0.2, x + i * 0.125 + 0.065, y + 0.2)), 230)
    g = mix(g, np.full_like(g, 0.86), mask(lines) * 0.9)
    # beds of soil under the trees, and the shade that the sky leaves at the foot of things
    def trees(d, k, v=255):
        for t in PLAN['trees']: a = P(t[0], t[1]); r = t[2] * k * N / (2 * half); d.ellipse([a[0] - r, a[1] - r, a[0] + r, a[1] + r], fill=v)
    g = mix(g, tone(tex('farm_soil', 2.0, px * 1.5, N, N), (112, 92, 66), 0.6), mask(lambda d: trees(d, 0.55), 0.6) * 0.65)
    def bodies(d): [rect(d, h[0] - h[2] / 2 - 0.05, h[1] - h[3] / 2 - 0.05, h[0] + h[2] / 2 + 0.05, h[1] + h[3] / 2 + 0.05) for h in PLAN['houses'] + PLAN['blocks']]
    ao = (1 - 0.55 * mask(bodies, 1.0)) * (1 - 0.25 * mask(bodies, 3.0)) * (1 - 0.5 * mask(lambda d: trees(d, 0.95), 1.1)) * (1 - 0.45 * mask(lambda d: [rect(d, c[0] - (0.29 if c[2] == 'x' else 0.125), c[1] - (0.125 if c[2] == 'x' else 0.29), c[0] + (0.29 if c[2] == 'x' else 0.125), c[1] + (0.125 if c[2] == 'x' else 0.29)) for c in PLAN['cars']], 0.35))
    save(g * ao[..., None], 'village-ground')

def skins():
    """places in a sheet of 1024, in the order x, y, width, height: the same table stands in the drawing (SKIN)"""
    S = np.full((1024, 1024, 3), 0.5, np.float32); K = PLAN['skins']
    def put(name, a): x, y, w, h = K[name]; S[y:y + h, x:x + w] = np.clip(a[:h, :w], 0, 1)
    def size(name): return K[name][2], K[name][3]
    # a slope of a roof: rows of clay tiles, older in patches, the gutter at its foot
    for name, rgb, seed in (('tiles0', (176, 92, 58), 4), ('tiles1', (160, 98, 74), 5)):
        w, h = size(name); px = w / 12.0; t = tone(tex('clay_roof_tiles_03', 2.2, px, w, h), rgb, 1.0); own = tex('clay_roof_tiles_03', 2.2, px, w, h); n = np.asarray(Image.fromarray((np.random.default_rng(seed).random((7, 12)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
        a = (0.55 * t + 0.45 * own) * (0.78 + 0.42 * n[..., None]); a[:4] *= 1.15; a[-5:] = np.array([0.62, 0.6, 0.57]); put(name, a)
    def wall(name, metres, rgb, floors, bays, win, door=None, balcony=False, top=0.0):
        """a wall with rows of windows: metres (w, h), win (w, h) of a window"""
        w, h = size(name); px, py = w / metres[0], h / metres[1]; a = tone(tex('white_plaster_02', 3.0, px, w, h), rgb, 0.8); im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); d = ImageDraw.Draw(im); fh = (metres[1] - top) / floors; bw = metres[0] / bays; r = np.random.default_rng(len(name) + floors * 7 + bays)
        def box(x0, y0, x1, y1, c): d.rectangle([x0 * px, y0 * py, x1 * px - 1, y1 * py - 1], fill=c)
        for f in range(floors):
            for b in range(bays):
                cx, y0 = (b + 0.5) * bw, top + f * fh + 0.55 * (fh - win[1])
                if door is not None and f == floors - 1 and b == door: box(cx - 0.55, metres[1] - 2.2, cx + 0.55, metres[1], (92, 62, 44)); box(cx - 0.75, metres[1] - 2.45, cx + 0.75, metres[1] - 2.2, tuple(int(v * 0.72) for v in rgb)); continue
                shut = r.random() < 0.22; box(cx - win[0] / 2 - 0.14, y0 - 0.14, cx + win[0] / 2 + 0.14, y0 + win[1] + 0.14, tuple(min(255, int(v * 1.12)) for v in rgb)); k = int(r.integers(-8, 14)); box(cx - win[0] / 2, y0, cx + win[0] / 2, y0 + win[1], (196, 192, 184) if shut else (44 + k, 54 + k, 66 + k))
                if not shut: box(cx - win[0] / 2, y0, cx + win[0] / 2, y0 + win[1] * 0.3, (78 + k, 94 + k, 112 + k)); box(cx - 0.04, y0, cx + 0.05, y0 + win[1], (206, 206, 204))
                box(cx - win[0] / 2 - 0.2, y0 + win[1] + 0.1, cx + win[0] / 2 + 0.2, y0 + win[1] + 0.32, tuple(int(v * 0.74) for v in rgb))
            if balcony: box(0, top + (f + 1) * fh - 0.2, metres[0], top + (f + 1) * fh, tuple(int(v * 0.82) for v in rgb))
        a = np.asarray(im, np.float32) / 255; a = a * np.linspace(1.03, 0.86, h)[:, None, None]; put(name, a)
    wall('long0', (12, 6), (214, 200, 176), 2, 4, (1.5, 1.3), door=1); wall('short0', (9, 6), (214, 200, 176), 2, 2, (1.4, 1.3))
    wall('long1', (12, 6), (201, 172, 138), 2, 3, (1.7, 1.3), door=2); wall('short1', (9, 6), (201, 172, 138), 2, 2, (1.2, 1.3))
    wall('block', (11, 17.6), (205, 203, 196), 5, 4, (1.7, 1.5), balcony=True, top=1.0); wall('tower', (13, 41.6), (196, 202, 208), 13, 4, (2.0, 1.75), balcony=True, top=1.2)
    # a flat roof: whitewashed, stained, a low wall round it
    w, h = size('flat'); a = tone(tex('concrete_wall_007', 3.0, w / 11.0, w, h), (188, 186, 180), 0.9) * (0.86 + 0.24 * noise(max(w, h), 6, 9)[:h, :w, None]); b = 9; a[:b] *= 1.1; a[-b:] *= 1.1; a[:, :b] *= 1.1; a[:, -b:] *= 1.1; a[b:b + 5, b:-b] *= 0.72; a[b:-b, b:b + 5] *= 0.76; put('flat', a)
    # leaves: light at the top of the crown, dark below
    for name, rgb, seed in (('leaf0', (92, 108, 48), 11), ('leaf1', (62, 86, 44), 12), ('leaf2', (118, 122, 70), 13)):
        w, h = size(name); t = tone(tex('leafy_grass', 2.4, w / 9.0, w, h), rgb, 1.5); r = np.random.default_rng(seed); spots = np.asarray(Image.fromarray((r.random((h // 7, w // 7)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255; a = t * (0.5 + 0.95 * spots[..., None]) * np.linspace(1.18, 0.42, h)[:, None, None]; put(name, a)
    for name, rgb in PLAN['paint'].items(): x, y, w, h = K[name]; S[y:y + h, x:x + w] = np.array(rgb, np.float32) / 255
    save(S, 'village-skins')

for f in sys.argv[1:] or ['ground', 'skins']: {'ground': ground, 'skins': skins}[f]()
