"""Bodies and places cut out of real photographs of NASA (public domain). The photographs are not in the repository: download them into FIG_IN (names and addresses in README.md).
python3 -I photos.py places <share>    the places behind the case: writes weigh-<place>.png, with the case of case.py laid over each
python3 -I photos.py drift             the suit, the bag, the wall of the station, the edge of the Earth
python3 -I photos.py chamber           the wall of the vacuum chamber
python3 -I photos.py field             the night field behind the mast of tower.py
python3 -I photos.py edge              black space above the edge of the Earth, behind the platform of cart.py
python3 -I photos.py engines [names]   eleven real engines, most of them at work: engine-<name>
python3 -I photos.py jets              two electric engines at work, with the jet going down: jet-hall, jet-ion
python3 -I photos.py row               ten engines in the order of their specific impulse, in one row of squares: engine-row
python3 -I photos.py pipes             the pictures of pipe.py on one sheet: pipe-parts
python3 -I photos.py sky               the sky low above the ground, behind an engine that fires: sky-low
python3 -I photos.py hills             far hills without their sky: echo-hills
python3 -I photos.py clouds            a bank of clouds without its sky: echo-clouds
python3 -I photos.py sun               the Sun as a disc with a clean edge: sun-disk
python3 -I photos.py limb              the right edge of the Sun, for a drawing that has the Sun at its side: sun-limb
python3 -I photos.py planets           the eight planets in one row, in their order from the Sun, which shines from the left: planets
python3 -I photos.py orbit             everything a mirror in orbit can show: the Earth from 700 km, its edge and dark space: sky-orbit
python3 -I photos.py bay fetch         two satellite pictures of Monterey Bay from the same day, out of NASA's map service into FIG_IN
python3 -I photos.py bay               the two joined, the sharp one in the natural colours of the other: see-bay
python3 -I photos.py plains fetch      two satellite pictures of the plains north of the farm of fields-60km, out of NASA's map service into FIG_IN
python3 -I photos.py plains            both as they are seen from straight above the farm, in the colours of fields-60km: fields-240km, fields-1000km
python3 -I photos.py strips fetch      eight satellite pictures of places near one orbit of our satellite, from Greenland to Patagonia, out of NASA's map service into FIG_IN
python3 -I photos.py strips            the eight side by side: orbit-strips
python3 -I photos.py dust fetch        two satellite pictures of the eastern Canary Islands, two days apart, out of NASA's map service into FIG_IN
python3 -I photos.py dust              the clean day above, and the day of a dust storm below: see-dust
python3 -I photos.py jobs              eight jobs of the engines of a satellite, from the launch to the end: job-<name>
python3 -I photos.py things            familiar things to measure a speed and a force with, in one row of squares: things"""
import io, math, os, sys
import numpy as np
from PIL import Image, ImageCms, ImageDraw, ImageFilter, ImageOps
IN = os.path.join(os.environ.get('FIG_IN', '/tmp/figures/in'), ''); OUT = os.path.join(os.environ.get('FIG_OUT', '/tmp/figures/out'), '')

# ---------------------------------------------------------------- places: 1300 x 1000, the horizon at 0.36 of the height, like the camera of case.py
def places(k):
    W, H, HZ = int(1300 * k), int(1000 * k), 0.36

    def panorama(f, u0, wide):
        """a flat picture out of a photograph of the whole round (equirectangular); u0 = where its middle stands, 0 to 1"""
        a = Image.open(f).convert('RGB'); w, h = a.size; F = (W / 2) / math.tan(math.radians(wide) / 2); px = np.asarray(a)
        x, y = np.meshgrid(np.arange(W) + 0.5 - W / 2, HZ * H - np.arange(H) - 0.5); az = np.arctan2(x, F); el = np.arctan2(y, np.hypot(x, F))
        sx = ((u0 + az / (2 * math.pi)) % 1) * w - 0.5; sy = (0.5 - el / math.pi) * h - 0.5
        x0 = np.floor(sx).astype(int); y0 = np.floor(sy).astype(int); fx = (sx - x0)[..., None].astype(np.float32); fy = (sy - y0)[..., None].astype(np.float32)
        at = lambda i, j: px[np.clip(j, 0, h - 1), i % w].astype(np.float32)
        q = (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) + (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy
        return Image.fromarray(q.clip(0, 255).astype(np.uint8))

    def crop(f, box): return Image.open(f).convert('RGB').crop(box).resize((W, H), Image.LANCZOS)

    def studio():
        y = np.linspace(0, 1, H)[:, None]; x = np.linspace(-1, 1, W)[None, :]
        wall = 0.20 + 0.10 * np.clip(y / 0.6, 0, 1); floor = 0.33 - 0.10 * np.clip((y - 0.6) / 0.4, 0, 1); m = np.clip((y - 0.52) / 0.16, 0, 1); m = m * m * (3 - 2 * m)
        v = (wall * (1 - m) + floor * m) * (1 - 0.35 * x ** 2) * np.ones((H, W))
        return Image.fromarray((v[..., None] * np.array([0.62, 0.80, 1.08]) * 255).clip(0, 255).astype(np.uint8))

    back = {'earth': lambda: panorama(IN + 'champagne_castle_1.jpg', 0.44, 50), 'moon': lambda: crop(IN + 'as15-87-11849.jpg', (380, 150, 3980, 2919)),
            'mars': lambda: crop(IN + 'PIA17760.jpg', (420, 0, 2190, 1362)), 'lab': studio}
    for n, make in back.items():
        case = Image.open(OUT + 'case-' + n + '.png').convert('RGBA').resize((W, H), Image.LANCZOS); b = make(); b.paste(case, (0, 0), case); b.save(OUT + 'weigh-' + n + '.png'); print(n, b.size)

# ---------------------------------------------------------------- bodies against the black of space
def solid(a, low, near, grow=1, close=3, soft=0.9):
    """the mask of the body that the point `near` belongs to; dark places inside it stay solid"""
    g = np.asarray(a.convert('RGB')).max(2); m = Image.fromarray(((g > low) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * close + 1)).filter(ImageFilter.MinFilter(2 * close + 1))
    ImageDraw.floodfill(m, near, 77); only = Image.fromarray(((np.asarray(m) == 77) * 255).astype(np.uint8))
    e = ImageOps.expand(only, 1, 0); ImageDraw.floodfill(e, (0, 0), 128); full = Image.fromarray(((np.asarray(e.crop((1, 1, e.width - 1, e.height - 1))) != 128) * 255).astype(np.uint8))
    return (full.filter(ImageFilter.MinFilter(2 * grow + 1)) if grow else full).filter(ImageFilter.GaussianBlur(soft))

def held(a, m):
    b = a.convert('RGBA'); b.putalpha(m); return b.crop(m.point(lambda v: 255 if v > 12 else 0).getbbox())

def drift():
    a = Image.open(IN + 'iss012e16907.jpg').convert('RGB').crop((1610, 700, 1810, 1110)); ImageOps.flip(held(a, solid(a, 46, (95, 200)))).save(OUT + 'drift-suit.png')      # its feet are up in the photograph
    a = Image.open(IN + 's126e008146.jpg').convert('RGB'); x, y = int(0.46 * a.width) - 70, int(0.46 * a.height) - 30; a = a.crop((x, y, x + 300, y + 215))
    held(a, solid(a, 92, (170, 100), grow=0, close=2, soft=0.7)).save(OUT + 'drift-bag.png')
    a = Image.open(IN + 'iss017e009056.jpg').convert('RGB'); e = a.crop((1150, 1560, 3032, 2008)); e = e.resize((1600, round(e.height * 1600 / e.width)), Image.LANCZOS)
    v = np.clip(np.arange(e.height) / (e.height * 0.45), 0, 1)[:, None] * np.ones((1, e.width)); e = e.convert('RGBA'); e.putalpha(Image.fromarray((v * v * (3 - 2 * v) * 255).astype(np.uint8))); e.save(OUT + 'drift-earth.png')
    a = a.rotate(90, expand=True); f = a.width / 596; c = a.crop((int(40 * f), int(20 * f), int(420 * f), int(330 * f))).rotate(9.6, Image.BICUBIC, center=(int(240 * f), int(155 * f))).crop((566, 170, 850, 1040))      # turned so that the edge of the wall stands upright
    m = np.asarray(solid(c, 58, (100, 400), grow=1)).copy(); m[:, :200] = 255; m[:, 262:] = 0; b = c.convert('RGBA'); b.putalpha(Image.fromarray(m)); b.crop((0, 0, Image.fromarray(m).getbbox()[2], c.height)).save(OUT + 'drift-wall.png')

def field(ppm=12, x0=-14, x1=72, z0=-22, z1=80, far=120.0, eye=1.7, u0=0.105):
    """what stands behind a mast `far` metres away: ppm pixels for a metre at the mast, x and z in metres from its foot"""
    a = Image.open(IN + 'kloppenheim_02.jpg').convert('RGB'); w, h = a.size; px = np.asarray(a); W, H = int((x1 - x0) * ppm), int((z1 - z0) * ppm)
    x, z = np.meshgrid(x0 + (np.arange(W) + 0.5) / ppm - (x0 + x1) / 2, z1 - (np.arange(H) + 0.5) / ppm); az = np.arctan2(x, far); el = np.arctan2(z - eye, np.hypot(x, far))
    sx = ((u0 + az / (2 * math.pi)) % 1) * w - 0.5; sy = (0.5 - el / math.pi) * h - 0.5; i = np.floor(sx).astype(int); j = np.floor(sy).astype(int); fx = (sx - i)[..., None].astype(np.float32); fy = (sy - j)[..., None].astype(np.float32)
    at = lambda i, j: px[np.clip(j, 0, h - 1), i % w].astype(np.float32); q = (at(i, j) * (1 - fx) + at(i + 1, j) * fx) * (1 - fy) + (at(i, j + 1) * (1 - fx) + at(i + 1, j + 1) * fx) * fy
    Image.fromarray((q * np.array([0.50, 0.54, 0.62])).clip(0, 255).astype(np.uint8)).save(OUT + 'fall-field.png')      # darker, so that the balls and the words stand out

def chamber():
    a = Image.open(IN + 'GRC-1969-C-02599.jpg').convert('RGB'); w, h = a.size; a = a.crop((int(0.42 * w), int(0.05 * h), int(0.80 * w), int(0.52 * h))).filter(ImageFilter.GaussianBlur(1.3))      # a little out of focus and darker, so that what falls before it stands out
    Image.fromarray(np.clip(np.asarray(a).astype(np.float32) * 0.82 * np.array([0.94, 1.0, 1.10]), 0, 255).astype(np.uint8)).save(OUT + 'chamber.png')

def srgb(a, colours):
    return ImageCms.profileToProfile(a, io.BytesIO(colours), ImageCms.createProfile('sRGB')) if colours else a

def edge():
    a = Image.open(IN + 'iss051e039977.jpg'); w, h = a.size; colours = a.info.get('icc_profile'); a = a.convert('RGB').crop((int(0.10 * w), int(0.19 * h), int(0.79 * w), int(0.62 * h))).resize((1700, 707), Image.LANCZOS)      # below the Moon that stands in the photograph: here it would look like a ball
    srgb(a, colours).save(OUT + 'cart-edge.png')

ENGINES = {'f1': ('6527705', (90, 90, 2910, 2205), 1), 'rs25': ('SSC-20240229-s00310', (390, 0, 1650, 965), 1), 'orion': ('art001e001683', (0, 560, 2500, 2460), 1),      # name: the photograph, the part of it, how much lighter
           'draco': ('iss073e0814070', (1500, 3050, 4700, 5450), 1.5), 'hall': ('PIA23879', (0, 620, 3024, 2900), 1), 'ion': ('PIA04247', (560, 330, 1870, 1330), 1),
           'gas': ('s84-27017', (0, 40, 1905, 1469), 1), 'solid': ('8903737', (0, 200, 1534, 1350), 1), 'nuclear': ('GRC-1964-C-69680', (0, 0, 2048, 1536), 1),
           'methane': ('SSC-20121108-S01645P', (180, 690, 1944, 2013), 1), 'aeps': ('GRC-2019-C-13121', (560, 480, 6720, 5131), 1)}
def engines(*only):
    for n in only or ENGINES:
        f, box, light = ENGINES[n]; a = Image.open(IN + f + '.jpg'); colours = a.info.get('icc_profile'); a = a.convert('RGB').crop(box); a = srgb(a.resize((960, round(960 * a.height / a.width)), Image.LANCZOS), colours)
        (a if light == 1 else a.point(lambda v: min(255, round(255 * (v / 255) ** (1 / light))))).save(OUT + 'engine-' + n + '.png'); print(n, a.size)

JETS = {'hall': ('PIA23879', (0, 620, 3024, 2900), 90, (1250, 1367), 1222), 'ion': ('PIA04247', (560, 330, 1870, 1330), -90, (553, 610), 590)}      # the photograph, the part of it, how it is turned, and then the middle of the engine and its width
def jets(W=480, H=1500, wide=355, mid=(240, 300), end=470):
    """two electric engines at work, turned so that the jet goes down; both stand at one place in one size on black. From the row end on the light of the jet is carried on: wider and weaker"""
    for n, (f, box, turn, (cx, cy), size) in JETS.items():
        a = Image.open(IN + f + '.jpg'); colours = a.info.get('icc_profile'); a = srgb(a.convert('RGB').crop(box), colours).rotate(turn, expand=True); k = size / wide; h = min(H, int((a.height - cy) / k) + mid[1])
        a = a.transform((round(W * k), round(h * k)), Image.AFFINE, (1, 0, cx - mid[0] * k, 0, 1, cy - mid[1] * k), Image.BILINEAR).resize((W, h), Image.LANCZOS); p = np.zeros((H, W, 3), np.float32); p[:h] = np.asarray(a)
        y = np.arange(H)[:, None, None]; x = np.arange(W); one = p[end - 25:end + 25].mean(0); one = np.stack([np.convolve(np.pad(one[:, c], 20, 'edge'), np.ones(41) / 41, 'valid') for c in range(3)], 1) - np.array([0, 2, 5]); on = np.zeros_like(p)      # the colours of the jet across, without the faint light of the room
        for j in range(end - 60, H): on[j] = np.stack([np.interp((x - mid[0]) / (1 + max(0, j - end) / 900) + mid[0], x, np.clip(one[:, c], 0, 255)) for c in range(3)], 1) * math.exp(-max(0, j - end) / 460)
        m = np.clip((y - end + 60) / 120, 0, 1); m = m * m * (3 - 2 * m); p = p * (1 - m) + on * m; side = (np.clip(np.minimum(x, W - 1 - x) / 48, 0, 1) * np.exp(-(np.abs(x - mid[0]) / 196) ** 4))[None, :, None]; side = side + (1 - side) * np.clip((330 - y) / 60, 0, 1) * np.clip(np.minimum(x, W - 1 - x) / 48, 0, 1)[None, :, None]; m = np.clip(y / 200, 0, 1) * side * np.clip((H - 1 - y) / 300, 0, 1); m = m * m * (3 - 2 * m)
        Image.fromarray(np.clip(p * m, 0, 255).astype(np.uint8)).save(OUT + 'jet-' + n + '.png'); print(n, round(k, 2), h)

ROUND = {'gas': (.32, .03, .50), 'mono': (.13, .09, .58), 'solid': (.27, .21, .54), 'draco': (.44, .22, .42), 'f1': (.30, .27, .44),      # the part of each engine that a round window shows: left, top and width, in shares of the width
         'methane': (.29, .21, .52), 'rs25': (.24, .03, .52), 'nuclear': (.38, .00, .52), 'hall': (.28, .15, .52), 'ion': (.27, .13, .48)}
def row(s=176):
    """ten engines in the order of their specific impulse, out of the pictures that are already in campus/assets/ground"""
    out = Image.new('RGB', (s * len(ROUND), s)); ground = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'campus', 'assets', 'ground', 'engine-')
    for k, (n, (x, y, w)) in enumerate(ROUND.items()):
        a = Image.open(ground + n + '.webp').convert('RGB'); out.paste(a.crop([round(v * a.width) for v in (x, y, x + w, y + w)]).resize((s, s), Image.LANCZOS), (k * s, 0))
    out.save(OUT + 'engine-row.png'); print('engine-row', out.size)

def pipes():
    """the four pictures of pipe.py on one sheet, one under the other, turned over so that the heat goes to the left as Hebrew is read; the drop of metal lies in the empty place of the last one"""
    a = [Image.open(OUT + 'pipe-' + n + '.png').convert('RGBA').transpose(Image.FLIP_LEFT_RIGHT) for n in ('bar', 'wet', 'dry', 'none')]; w, h = a[0].size; out = Image.new('RGBA', (w, 4 * h))
    for k, b in enumerate(a): out.paste(b, (0, k * h))
    d = Image.open(OUT + 'pipe-bead.png').convert('RGBA'); out.paste(d, (round(w * 7.45 / 14) - d.width // 2, 3 * h + (h - d.height) // 2)); out.save(OUT + 'pipe-parts.png'); print('pipe-parts', out.size)

def sky(W=1000, H=1120, az=-6, up=21, tall=60):
    """a camera that looks 21 degrees up, out of a photograph of the whole round (equirectangular); az = where it looks, in degrees from the middle of the photograph"""
    Image.MAX_IMAGE_PIXELS = None; px = np.asarray(Image.open(IN + 'champagne_castle_1.jpg').convert('RGB')); h, w = px.shape[:2]; F = H / 2 / math.tan(math.radians(tall / 2)); p = math.radians(up)
    x, y = np.meshgrid((np.arange(W) + 0.5 - W / 2) / F, (H / 2 - np.arange(H) - 0.5) / F); high = y * math.cos(p) + math.sin(p); deep = math.cos(p) - y * math.sin(p)
    lon = np.arctan2(x, deep) + math.radians(az); lat = np.arctan2(high, np.hypot(x, deep))
    Image.fromarray(px[np.clip((0.5 - lat / math.pi) * h, 0, h - 1).astype(int), ((lon / (2 * math.pi) + 0.5) % 1 * w).astype(int) % w]).save(OUT + 'sky-low.png')

def hills(w=1500, up=230, down=80):
    """the horizon of a photograph of the whole round: what is as light as the sky above it becomes empty, and the crest takes the colour of the ground beside it"""
    Image.MAX_IMAGE_PIXELS = None; a = Image.open(IN + 'champagne_castle_1.jpg').convert('RGB'); cx, y = round(a.width * 0.5375), a.height // 2; a = np.asarray(a.crop((cx - w // 2, y - up, cx + w // 2, y + down))).astype(np.float32) / 255
    grey = np.array([0.3, 0.59, 0.11], np.float32); air = a[:12].mean(0)[None]; m = np.clip((0.97 - (a @ grey) / np.maximum(0.05, air @ grey)) / 0.30, 0, 1)
    for x in range(w): m[min(len(m) - 1, (int(np.argmax(m[:, x] > 0.9)) if (m[:, x] > 0.9).any() else len(m) - 1) + 14):, x] = 1      # under the crest everything is ground
    soft = lambda v: np.asarray(Image.fromarray(np.uint8(np.clip(v, 0, 1) * 255)).filter(ImageFilter.GaussianBlur(5))).astype(np.float32) / 255; body = (m > 0.95).astype(np.float32)
    near = np.dstack([soft(a[..., k] * body) for k in range(3)]) / np.maximum(soft(body), 0.02)[..., None]; c = np.clip(np.where(m[..., None] > 0.95, a, near * 0.8) * 1.18, 0, 1)
    Image.fromarray((np.dstack([c, m]) * 255).astype(np.uint8), 'RGBA').save(OUT + 'echo-hills.png')

def clouds():
    """a cloud is grey and the sky behind it is blue: the more red against its blue, the fuller the pixel"""
    Image.MAX_IMAGE_PIXELS = None; a = Image.open(IN + 'kloofendal_48d_partly_cloudy_puresky.jpg').convert('RGB'); k = a.width / 1600; a = a.crop((int(880 * k), int(62 * k), int(1510 * k), int(222 * k))); a = np.asarray(a.resize((1400, int(1400 * a.height / a.width)), Image.LANCZOS)).astype(np.float32) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; step = lambda v: np.clip(v, 0, 1) ** 2 * (3 - 2 * np.clip(v, 0, 1)); h, w = r.shape; y, x = np.linspace(0, 1, h)[:, None], np.linspace(0, 1, w)[None]
    edge = np.clip(y / 0.12, 0, 1) * np.clip((1 - y) / 0.16, 0, 1) * np.clip(x / 0.05, 0, 1) * np.clip((1 - x) / 0.05, 0, 1); light = np.clip(0.25 * r + 0.35 * g + 0.4 * b, 0, 1)
    Image.fromarray((np.dstack([light * 0.98, light * 0.99, light, step((r / np.maximum(b, 0.02) - 0.62) / 0.30) * step(edge)]) * 255).astype(np.uint8), 'RGBA').save(OUT + 'echo-clouds.png')

def sun(n=192):
    """the whole disc of the Sun, lighter and more yellow than in the photograph, whose red is only a colour given to ultraviolet light"""
    a = Image.open(IN + 'GSFC_20171208_Archive_e001770.jpg').convert('RGB'); x, y, r = 1030, 983, 811; a = np.asarray(a.crop((x - r, y - r, x + r, y + r)).resize((n - 4, n - 4), Image.LANCZOS)).astype(np.float32) / 255; g = a[..., 1] ** 0.45
    c = np.dstack([a[..., 0] ** 0.68, g, np.clip(g * 0.55 - 0.2, 0, 1) ** 1.3]); c = Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)); m = Image.new('L', (4 * n, 4 * n), 0); ImageDraw.Draw(m).ellipse((9, 9, 4 * n - 10, 4 * n - 10), fill=255)
    o = Image.new('RGB', (n, n), (190, 120, 10)); o.paste(c, (2, 2)); o.putalpha(m.resize((n, n), Image.LANCZOS)); o.save(OUT + 'sun-disk.png')

def limb(h=900):
    """the same photograph: the right edge of the Sun, 1/1.1 of its radius high and 0.24 wide, whose right side is 1.04 radii from the middle"""
    a = Image.open(IN + 'GSFC_20171208_Archive_e001770.jpg').convert('RGB'); x, y, r = 1030, 983, 811; b = (x + 0.80 * r, y - r / 2.2, x + 1.04 * r, y + r / 2.2); w = round(h * 0.24 * 1.1)
    c = np.asarray(a.resize((w, h), Image.LANCZOS, box=b)).astype(np.float32) / 255; g = c[..., 1] ** 0.45; c = np.dstack([c[..., 0] ** 0.68, g, np.clip(g * 0.55 - 0.2, 0, 1) ** 1.3])
    v, u = np.mgrid[0:h, 0:w]; d = np.hypot(0.80 + 0.24 * (u + 0.5) / w, ((v + 0.5) / h - 0.5) / 1.1); m = np.clip((0.999 - d) * h * 1.1 + 0.5, 0, 1); hot = np.clip((d - 0.90) / 0.1, 0, 1)[..., None] ** 2 * 0.35
    c = c * (1 - hot) + np.array([1.0, 0.95, 0.72]) * hot; Image.fromarray((np.clip(np.dstack([c, m]), 0, 1) * 255).astype(np.uint8), 'RGBA').save(OUT + 'sun-limb.png')

def planets(n=128):
    """tiles of n x n. Mercury, Venus, the Earth, Uranus and Neptune from their photographs, Mars, Jupiter and Saturn from the ones that are cut out already"""
    here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'campus', 'assets', 'ground', ''); row = Image.new('RGBA', (8 * n, n), (0, 0, 0, 0)); q = 4 * n
    def disc(f, box=None, light=1.0, night=0.0):
        a = Image.open(IN + f).convert('RGB'); a = a.crop((0, 0, int(a.width * box), a.height)) if box else a; g = np.asarray(a.convert('L')).astype(np.float32); on = g > max(14, g.max() * 0.09); ys = np.where(on.sum(1) > 6)[0]; xs = np.where(on.sum(0) > 6)[0]
        r = (ys[-1] - ys[0] + 1) / 2; cy = (ys[-1] + ys[0]) / 2; cx = xs[0] + r; a = np.asarray(a.resize((q, q), Image.LANCZOS, box=(max(0, cx - r), max(0, cy - r), min(a.width, cx + r), min(a.height, cy + r)))).astype(np.float32) / 255
        v, u = np.mgrid[0:q, 0:q]; u = (u + 0.5) / q * 2 - 1; v = (v + 0.5) / q * 2 - 1; z = np.sqrt(np.clip(1 - u * u - v * v, 0, 1)); lit = np.clip((-0.72 * u - 0.2 * v + 0.66 * z) * 1.25, 0, 1) ** 0.7; a = np.clip(a * light * (1 - night + night * lit)[..., None], 0, 1)
        return Image.fromarray((np.dstack([a, np.clip((0.995 - np.hypot(u, v)) * q / 2 + 0.5, 0, 1)]) * 255).astype(np.uint8), 'RGBA')
    for i, (name, make) in enumerate([('mercury', lambda: disc('PIA15163.jpg', None, 1.35, 0.85)), ('venus', lambda: disc('PIA23791.jpg', 0.42, 1.0, 0.25)), ('earth', lambda: disc('GSFC_20171208_Archive_e000676.jpg', None, 1.25, 0.6)), ('mars', None), ('jupiter', None), ('saturn', None), ('uranus', lambda: disc('PIA18182.jpg', None, 1.0, 0.45)), ('neptune', lambda: disc('PIA00046.jpg', None, 1.2, 0.0))]):
        a = make() if make else Image.open(here + 'far-' + name + '.webp').convert('RGBA'); k = (n - 4) / max(a.size); b = a.resize((round(a.width * k), round(a.height * k)), Image.LANCZOS); row.paste(b, (i * n + (n - b.width) // 2, (n - b.height) // 2))
    row.save(OUT + 'planets.png')

def orbit(n=384, h=700.0, lat=33.0, lon=-119.0):
    """the sky around a satellite as a map: its middle is straight down to the Earth, its edge a quarter of a turn away from there. S.draw lays it on a mirror (k: 12)"""
    here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'campus', 'assets', 'entry', 'globe', ''); R = 6371.0; D = math.pi / 180
    y, x = np.mgrid[0:2 * n, 0:2 * n]; x = (x + 0.5) / n - 1; y = (y + 0.5) / n - 1; r = np.hypot(x, y); a = np.minimum(r, 1) * math.pi / 2; b = np.arctan2(x, -y)      # b: from north, clockwise
    q = np.sin(a) * (R + h) / R; on = q < 1; g = np.where(on, np.arcsin(np.minimum(q, 1)) - a, 0); la = np.arcsin(math.sin(lat * D) * np.cos(g) + math.cos(lat * D) * np.sin(g) * np.cos(b)); lo = lon * D + np.arctan2(np.sin(b) * np.sin(g) * math.cos(lat * D), np.cos(g) - math.sin(lat * D) * np.sin(la))
    def look(f):
        p = np.asarray(Image.open(here + f).convert('RGB')).astype(np.float32) / 255; H, W = p.shape[:2]; v, u = (0.5 - la / math.pi) * H - 0.5, (lo / (2 * math.pi) + 0.5) % 1 * W - 0.5; j, i = np.floor(v).astype(int), np.floor(u).astype(int); fv, fu = (v - j)[..., None], (u - i)[..., None]
        at = lambda j, i: p[np.clip(j, 0, H - 1), i % W]; return (at(j, i) * (1 - fu) + at(j, i + 1) * fu) * (1 - fv) + (at(j + 1, i) * (1 - fu) + at(j + 1, i + 1) * fu) * fv
    day, cloud = look('day.webp') ** 2.1, look('cloud.webp')[..., :1] ** 1.1; c = day * 1.25 * (1 - np.minimum(cloud * 1.25, 1)) + np.array([0.95, 0.97, 1.0]) * np.minimum(cloud * 1.25, 1)
    f = np.clip(q, 0, 1)[..., None] ** 9; c = c * (1 - f * 0.8) + np.array([0.24, 0.5, 1.0]) * f * 0.8; edge = math.asin(R / (R + h)); air = np.exp(-np.maximum(a - edge, 0) / 0.022)[..., None] * np.array([0.24, 0.5, 1.0]) * 0.9
    c = np.where(on[..., None], c, air + np.array([0.0004, 0.0006, 0.0014])); c = np.clip((1 - np.exp(-c * 1.35)), 0, 1) ** (1 / 2.2)
    Image.fromarray((c * 255).astype(np.uint8)).resize((n, n), Image.LANCZOS).save(OUT + 'sky-orbit.png')

BAY = (36.965, -122.002, 80.0, '2022-05-19')      # the harbour of see-harbor, half of the width in km, the day on which it was photographed
def bay(how=''):
    lat, lon, half, day = BAY
    if how == 'fetch':
        import urllib.request
        dy, dx = half / 111.2, half / (111.2 * math.cos(math.radians(lat)))
        for f, layer in (('landsat', 'HLS_L30_Nadir_BRDF_Adjusted_Reflectance'), ('modis', 'MODIS_Terra_CorrectedReflectance_TrueColor')):
            u = 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&CRS=EPSG:4326&WIDTH=1600&HEIGHT=1600&FORMAT=image/png&LAYERS=%s&TIME=%s&BBOX=%.4f,%.4f,%.4f,%.4f' % (layer, day, lat - dy, lon - dx, lat + dy, lon + dx)
            open(IN + 'bay-' + f + '.png', 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (course builder)'}), timeout=60).read())
        return
    def soft(a, r):
        def one(c):
            p = np.pad(c, 3 * r, mode='edge'); k = lambda n, f: np.exp(-2 * (math.pi * r * f(n)) ** 2); return np.fft.irfft2(np.fft.rfft2(p) * k(p.shape[0], np.fft.fftfreq)[:, None] * k(p.shape[1], np.fft.rfftfreq)[None], s=p.shape)[3 * r:-3 * r, 3 * r:-3 * r]
        return one(a) if a.ndim == 2 else np.dstack([one(a[..., i]) for i in range(3)])
    sharp, true = [np.asarray(Image.open(IN + 'bay-' + f + '.png').convert('RGB')).astype(np.float32) / 255 for f in ('landsat', 'modis')]; calm = soft(true, 5)
    empty = np.clip(soft((sharp.max(2) < 0.02).astype(np.float32), 6) * 3, 0, 1); flat = true.mean(2); rough = np.sqrt(np.maximum(soft(flat * flat, 9) - soft(flat, 9) ** 2, 0))
    sea = np.clip(soft(((rough < 0.016) & (calm.mean(2) < 0.4) & (calm[..., 1] - calm[..., 2] < 0.028)).astype(np.float32), 6) * 2.2 - 0.4, 0, 1)      # there the sharp one has nothing, or only noise
    grey = sharp ** 2.2 @ np.array([0.3, 0.5, 0.2], np.float32); fine = 1 + (np.clip((grey + 0.004) / (soft(grey, 5) + 0.004), 0.35, 2.6) - 1) * np.clip(1 - empty - sea, 0, 1)
    c = true ** 2.2 * (1 - sea[..., None]) + calm ** 2.2 * sea[..., None]; c = c * fine[..., None] * np.array([1.0, 1.05, 1.13]); c = np.clip(1 - np.exp(-c * 4.0), 0, 1) ** (1 / 2.05)
    Image.fromarray((c * 255).astype(np.uint8)).resize((1000, 1000), Image.LANCZOS).save(OUT + 'see-bay.png')

PLAINS = {'fields-240km': ('Landsat_WELD_CorrectedReflectance_TrueColor_Global_Annual', '&TIME=2000-12-01', (37.38, -101.96, 39.76, -99.82), (1640, 1840), 160, 240, 85, 0.16),
          'fields-1000km': ('BlueMarble_ShadedRelief', '', (31, -109, 45, -93), (1600, 1400), 1000, 800, 250, 1.0)}      # layer, day, box, size; then width and height in km, how far north its middle stands, km to a pixel
def plains(how='', lat=37.7415, lon=-100.8915, R=6371.0):
    near = np.asarray(Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'campus', 'assets', 'ground', 'fields-60km.webp')).convert('RGB')).astype(np.float32) / 255; want = (near ** 2.2).mean((0, 1)); D = math.pi / 180
    for name, (layer, day, box, size, wide, high, north, km) in PLAINS.items():
        if how == 'fetch':
            import urllib.request
            u = 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&CRS=EPSG:4326&WIDTH=%d&HEIGHT=%d&FORMAT=image/png&LAYERS=%s%s&BBOX=%s' % (size + (layer, day, ','.join(map(str, box))))
            open(IN + name + '.png', 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (course builder)'}), timeout=90).read()); continue
        a = np.asarray(Image.open(IN + name + '.png').convert('RGB')).astype(np.float32) / 255; h, w = a.shape[:2]
        x, y = np.meshgrid((np.arange(round(wide / km)) + 0.5) * km - wide / 2, north + high / 2 - (np.arange(round(high / km)) + 0.5) * km); q = np.hypot(x, y) + 1e-9; c = q / R; s, k = np.sin(c), np.cos(c)
        la = np.arcsin(k * math.sin(lat * D) + y * s * math.cos(lat * D) / q) / D; lo = lon + np.arctan2(x * s, q * math.cos(lat * D) * k - y * math.sin(lat * D) * s) / D
        u, v = (lo - box[1]) / (box[3] - box[1]) * w - 0.5, (box[2] - la) / (box[2] - box[0]) * h - 0.5; i, j = np.clip(np.floor(u).astype(int), 0, w - 2), np.clip(np.floor(v).astype(int), 0, h - 2); fu, fv = np.clip(u - i, 0, 1)[..., None], np.clip(v - j, 0, 1)[..., None]
        b = ((a[j, i] * (1 - fu) + a[j, i + 1] * fu) * (1 - fv) + (a[j + 1, i] * (1 - fu) + a[j + 1, i + 1] * fu) * fv) ** 2.2
        g = want / b[(np.abs(y) < 20) & (np.abs(x) < 30)].mean(0); m = float(np.exp(np.log(g).mean())); b = b * m * 0.62 * (g / m) ** 0.35; t = b.mean(2, keepdims=True); b = np.clip(t + (b - t) * 1.18, 0, None); b = b / (1 + np.maximum(b - 0.4, 0) * 1.4)
        Image.fromarray((np.clip(b, 0, 1) ** (1 / 2.2) * 255 + 0.5).astype(np.uint8)).save(OUT + name + '.png'); print(name, b.shape, 'corners', round(float(la.min()), 2), round(float(la.max()), 2), round(float(lo.min()), 2), round(float(lo.max()), 2))

STRIPS = [(66.4, -38.3, 'L', '2022-08-12'), (2.05, -60.9, 'L', '2023-10-10'), (-1.4, -61.9, 'L', '2023-08-23'), (-14.6, -65.0, 'L', '2022-08-12'), (-19.95, -67.65, 'L', '2022-08-19'), (-25.6, -67.6, 'L', '2022-08-20'), (-46.6, -72.3, 'S', '2023-01-30'), (-49.8, -73.1, 'S', '2023-01-17')]      # middle, satellite (Landsat 8 and 9, or Sentinel-2), a day without clouds
def strips(how='', wide=60.0, long=160.0, w=180, h=480):
    """eight strips of 60 x 160 km near one orbit of our satellite (no more than 175 km from its track): Greenland, a savanna that ends in a forest, the meeting of the rivers Negro and Branco, the river Mamore, the salt of Uyuni, the salt of Antofalla, a lake in the Andes, the ice of Patagonia"""
    row = Image.new('RGB', (w * len(STRIPS), h))
    for i, (lat, lon, sat, day) in enumerate(STRIPS):
        f = IN + 'strip-%d.png' % i; dy, dx = long / 2 / 111.2, wide / 2 / (111.2 * math.cos(math.radians(lat)))
        if how == 'fetch':
            import urllib.request
            u = 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&CRS=EPSG:4326&WIDTH=720&HEIGHT=1920&FORMAT=image/png&LAYERS=HLS_%s30_Nadir_BRDF_Adjusted_Reflectance&TIME=%s&BBOX=%.4f,%.4f,%.4f,%.4f' % (sat, day, lat - dy, lon - dx, lat + dy, lon + dx)
            open(f, 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (course builder)'}), timeout=60).read()); continue
        a = np.asarray(Image.open(f).convert('RGB').resize((w, h), Image.LANCZOS)).astype(np.float32) / 255; row.paste(Image.fromarray((np.clip(a, 0, 1) ** 0.84 * 0.93 * 255 + 0.5).astype(np.uint8)), (i * w, 0))      # the dark forests a little brighter, and the ice and the salt not as bright as a lamp
    if how != 'fetch': row.save(OUT + 'orbit-strips.png'); print(row.size)

def dust(how='', lat=28.18, lon=-13.46, half=1.049, w=720, h=510):
    """the islands Lanzarote and Fuerteventura and the coast of Africa from the satellite Terra: a clean day, and two days later a storm that blows dust of the Sahara over them"""
    dx = half * w / h / math.cos(math.radians(lat)); both = Image.new('RGB', (w, 2 * h))
    for i, day in enumerate(('2020-02-20', '2020-02-22')):
        f = IN + 'dust-%d.png' % i
        if how == 'fetch':
            import urllib.request
            u = 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&CRS=EPSG:4326&WIDTH=%d&HEIGHT=%d&FORMAT=image/png&LAYERS=MODIS_Terra_CorrectedReflectance_TrueColor&TIME=%s&BBOX=%.4f,%.4f,%.4f,%.4f' % (w, h, day, lat - half, lon - dx, lat + half, lon + dx)
            open(f, 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (course builder)'}), timeout=60).read()); continue
        both.paste(Image.open(f).convert('RGB'), (0, i * h))
    if how != 'fetch': both.save(OUT + 'see-dust.png'); print(both.size)

# ---------------------------------------------------------------- the eight jobs of propulsion, and familiar things to measure them with
def part(f, x, y, w, size, colours=True):
    """a piece of a photograph: its middle (x, y) and its width w, in shares of the photograph"""
    a = ImageOps.exif_transpose(Image.open(IN + f)); icc = a.info.get('icc_profile'); a = a.convert('RGB'); W = w * a.width; H = W * size[1] / size[0]; l = min(max(0, x * a.width - W / 2), a.width - W); t = min(max(0, y * a.height - H / 2), a.height - H)
    return srgb(a.resize(size, Image.LANCZOS, (l, t, l + W, t + H)), icc)

JOBS = {'launch': ('NHQ202211160203', .585, .5, .72), 'rise': ('9301572', .50, .5, .876), 'free': ('S83-35764', .5, .40, .90), 'drag': ('iss074e0103137', .444, .5, .888),
        'dodge': ('s89e5190', .54, .5, .888), 'turn': ('iss070e022098', .625, .5, .748), 'burn': ('iss040e098592', .52, .5, .88)}
def jobs(size=(1000, 750)):
    for n, (f, x, y, w) in JOBS.items(): part(f + '.jpg', x, y, w, size).save(OUT + 'job-' + n + '.png'); print(n)
    # no photograph shows a satellite in the high orbit: the Earth as a satellite there really saw it, and in front of it the relay satellite of craft.py, whose dishes face the Earth
    k = size[0] / 450; W, H = size[0] * 2, size[1] * 2; a = Image.new('RGB', (W, H), (4, 5, 9)); r = round(158 * k); e = Image.open(IN + 'GSFC_20171208_Archive_e002012.jpg').convert('RGB'); q = e.width / 700
    e = e.crop([round(v * q) for v in (41.5, 53.5, 658.5, 670.5)]).resize((2 * r, 2 * r), Image.LANCZOS); m = Image.new('L', (2 * r, 2 * r)); ImageDraw.Draw(m).ellipse((3, 3, 2 * r - 4, 2 * r - 4), fill=255)
    a.paste(e, (round(672 * k) - r, round(228 * k) - r), m.filter(ImageFilter.GaussianBlur(1.6))); g = Image.open(OUT + 'craft-geo.png').convert('RGBA'); w = round(640 * k)
    g = g.resize((w, round(w * g.height / g.width)), Image.LANCZOS).rotate(-38, Image.BICUBIC, expand=True); a.paste(g, (round(330 * k) - g.width // 2, round(396 * k) - g.height // 2), g); a.resize(size, Image.LANCZOS).save(OUT + 'job-stay.png'); print('stay')

THINGS = [('KSC-2014-2853', .425, .60, .56), ('as11-40-5877', .515, .66, .40), ('2010-3865', .50, .735, .64), ('ED08-0306-131', .50, .50, .76), ('as11-44-6642', .47, .52, .74), ('s82e5937', .60, .47, .50),
          ('KSC-2014-4339', .513, .475, .17), None, ('iss038e042112', .52, .545, .33)]
def things(n=176):
    """a tortoise, a footprint, a car, a jumbo jet, a spacecraft around the Moon, a telescope around the Earth, a bee, a sheet of paper, an apple"""
    row = Image.new('RGB', (n * len(THINGS), n))
    for i, t in enumerate(THINGS):
        if t: b = part(t[0] + '.jpg', t[1], t[2], t[3], (n, n))
        else: b = Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'campus', 'assets', 'ground', 'desk-sheet.webp')).convert('RGB'); c = min(b.size); b = b.crop(((b.width - c) // 2, (b.height - c) // 2, (b.width + c) // 2, (b.height + c) // 2)).resize((n, n), Image.LANCZOS)
        row.paste(b, (i * n, 0))
    row.save(OUT + 'things.png'); print(row.size)

if __name__ == '__main__': {'orbit': orbit, 'limb': limb, 'planets': planets, 'bay': lambda: bay(*sys.argv[2:3]), 'plains': lambda: plains(*sys.argv[2:3]), 'strips': lambda: strips(*sys.argv[2:3]), 'dust': lambda: dust(*sys.argv[2:3]), 'sky': sky, 'places': lambda: places(float(sys.argv[2])), 'drift': drift, 'chamber': chamber, 'field': field, 'edge': edge, 'engines': lambda: engines(*sys.argv[2:]), 'jets': jets, 'row': row, 'pipes': pipes, 'hills': hills, 'clouds': clouds, 'sun': sun, 'jobs': jobs, 'things': things}[sys.argv[1]]()
