"""Bodies and places cut out of real photographs of NASA (public domain). The photographs are not in the repository: download them into FIG_IN (names and addresses in README.md).
python3 -I photos.py places <share>    the places behind the case: writes weigh-<place>.png, with the case of case.py laid over each
python3 -I photos.py drift             the suit, the bag, the wall of the station, the edge of the Earth
python3 -I photos.py chamber           the wall of the vacuum chamber
python3 -I photos.py field             the night field behind the mast of tower.py
python3 -I photos.py edge              black space above the edge of the Earth, behind the platform of cart.py
python3 -I photos.py engines           nine real engines, most of them at work: engine-<name>
python3 -I photos.py sky               the sky low above the ground, behind an engine that fires: sky-low
python3 -I photos.py hills             far hills without their sky: echo-hills
python3 -I photos.py clouds            a bank of clouds without its sky: echo-clouds
python3 -I photos.py sun               the Sun as a disc with a clean edge: sun-disk"""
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
           'gas': ('s84-27017', (0, 40, 1905, 1469), 1), 'solid': ('8903737', (0, 200, 1534, 1350), 1), 'nuclear': ('GRC-1964-C-69680', (0, 0, 2048, 1536), 1)}
def engines():
    for n, (f, box, light) in ENGINES.items():
        a = Image.open(IN + f + '.jpg'); colours = a.info.get('icc_profile'); a = a.convert('RGB').crop(box); a = srgb(a.resize((960, round(960 * a.height / a.width)), Image.LANCZOS), colours)
        (a if light == 1 else a.point(lambda v: min(255, round(255 * (v / 255) ** (1 / light))))).save(OUT + 'engine-' + n + '.png'); print(n, a.size)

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

if __name__ == '__main__': {'sky': sky, 'places': lambda: places(float(sys.argv[2])), 'drift': drift, 'chamber': chamber, 'field': field, 'edge': edge, 'engines': engines, 'hills': hills, 'clouds': clouds, 'sun': sun}[sys.argv[1]]()
