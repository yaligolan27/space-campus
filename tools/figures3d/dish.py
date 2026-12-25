"""A home dish on a wall, and the southern half of an evening sky behind it (sky-dish.webp, sky-south.webp).
python dish.py <dish | wall | pack> <share of the full size> <samples> <threads>
dish: the dish on its mast, cut out, with its soft shadow; wall: the top of the wall it is bolted to; pack: lays the wall under the sky and writes the two
pictures into campus/assets/ground/.
Metres; x to the right, y away from the camera, z up from the top of the wall. The dish points to the south at TILT degrees above the horizon (a satellite that
stands over the equator, seen from latitude 31.5), and the camera stands behind it and TURN degrees to its side, as someone who looks at the south-west.
sky-south is a map of the sky: 180 degrees of the horizon across (east, south, west) and from TOP degrees above the horizon to LOW degrees under it."""
from kit import *
import numpy as np
TILT, TURN, F, OFF, RIM = 53.3, 61.0, 0.35, 0.33, 0.30            # degrees; focal length, distance of the middle of the dish from the axis of its paraboloid, half its width (m)
TOP, LOW, WALL = 80.0, -20.0, 7.0                                   # degrees of the sky map; the wall covers its lowest WALL degrees
EYE, HUB = (0.0, -2.3, 0.62), 0.37                                  # the camera; the top of the mast

def light():
    hdri('kiara_9_dusk', 0.55, 150); area((1.5, -2.2, 2.0), (0, 0, 0.35), 0.5, 26, (1.0, 0.80, 0.56)); area((-1.6, 1.8, 0.9), (0, 0, 0.4), 1.4, 9, (0.62, 0.76, 1.0))

def wall(catch=False):
    m = surface('concrete', 'concrete_wall_004', 1.5, (0.62, 0.62, 0.64), None, 0.0, 0.5); c = surface('cap', 'concrete_wall_004', 0.9, (0.80, 0.79, 0.78), None, 0.0, 0.3)
    for o in (box('wall', (9, 0.24, 1.2), (0, 0, -0.65), m), box('cap', (9, 0.34, 0.05), (0, 0, -0.025), c, 0.006)):
        if catch: o.is_shadow_catcher = True

def frame():
    """the axes of the paraboloid in the world: x across, y from its axis to the middle of the dish, z where it points"""
    a, e = math.radians(TURN), math.radians(TILT); z = Vector((-math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e))); y = (Vector((0, 0, 1)) - z * z.z).normalized(); return Matrix((y.cross(z), y, z)).transposed()

def dish():
    paint = mat('paint', (0.70, 0.71, 0.72), 0.42, 0.0, 0.25); steel = mat('steel', (0.60, 0.61, 0.62), 0.34, 1.0); white = mat('plastic', (0.82, 0.82, 0.80), 0.45); black = mat('cable', (0.02, 0.02, 0.022), 0.55); dark = mat('dark', (0.05, 0.05, 0.055), 0.5)
    M = frame(); mid = Vector((0, OFF, OFF * OFF / (4 * F))); hub = Vector((0, 0, HUB)); back = Vector((0, -2 * OFF / (4 * F), 1)).normalized()          # back: the direction in which the middle of the dish looks
    at = lambda p: hub + M @ (Vector(p) - mid + back * 0.055)
    vs, fs, nr, na = [at((0, OFF, OFF * OFF / (4 * F)))], [], 14, 96
    for i in range(1, nr + 1):
        for j in range(na): r, t = RIM * i / nr, 2 * math.pi * j / na; x, y = r * math.cos(t), OFF + r * math.sin(t) * 1.06; vs.append(at((x, y, (x * x + y * y) / (4 * F))))
    for j in range(na): fs.append((0, 1 + j, 1 + (j + 1) % na))
    for i in range(nr - 1):
        for j in range(na): p, q = 1 + i * na, 1 + (i + 1) * na; k = (j + 1) % na; fs.append((p + j, q + j, q + k, p + k))
    me = bpy.data.meshes.new('dish'); me.from_pydata([tuple(v) for v in vs], [], fs); me.update(); o = bpy.data.objects.new('dish', me); bpy.context.scene.collection.objects.link(o); me.materials.append(paint)
    for p in me.polygons: p.use_smooth = True
    s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = 0.0024; s.offset = 0
    tube('rim', [tuple(vs[1 + (nr - 1) * na + j]) for j in range(na)], 0.0042, paint, True)
    # the plate and the ribs behind it, the clamp and the mast
    b = lambda x, y, d: tuple(at((x, y, (x * x + y * y) / (4 * F))) - M @ back * d)
    pl = box('plate', (0.15, 0.17, 0.006), b(0, OFF, 0.012), steel, 0.002); pl.rotation_euler = (M @ Matrix((Vector((1, 0, 0)), back.cross(Vector((1, 0, 0))), back)).transposed()).to_euler()
    for x in (-0.05, 0.05): tube('rib', [b(x, OFF - 0.07, 0.016), b(x, OFF, 0.045), b(x, OFF + 0.07, 0.016)], 0.006, steel)
    for sx in (-0.05, 0.05):
        for sy in (-0.06, 0.06): q = lathe('nut', [(0, 0), (0.008, 0), (0.008, 0.007), (0, 0.007)], steel, 6, False); q.location = b(sx, OFF + sy, 0.022); q.rotation_euler = pl.rotation_euler
    lathe('mast', [(0.0, HUB), (0.021, HUB), (0.021, 0.006)], steel, 64); lathe('top', [(0, HUB + 0.006), (0.019, HUB + 0.006), (0.023, HUB + 0.002), (0.023, HUB - 0.015), (0.021, HUB - 0.015)], dark, 64)
    for z in (HUB - 0.11, HUB - 0.04): lathe('clamp', [(0.021, z), (0.031, z), (0.033, z + 0.002), (0.033, z + 0.020), (0.031, z + 0.022), (0.021, z + 0.022)], steel, 64)
    tube('neck', [(0, 0, HUB - 0.03), tuple((Vector((0, 0, HUB - 0.03)) + Vector(b(0, OFF, 0.05))) / 2), b(0, OFF, 0.02)], 0.017, steel)
    box('base', (0.17, 0.17, 0.008), (0, 0, 0.004), steel, 0.002); lathe('foot', [(0.021, 0.008), (0.029, 0.008), (0.022, 0.024), (0.021, 0.024)], steel, 64)
    for sx in (-0.062, 0.062):
        for sy in (-0.062, 0.062): q = lathe('bolt', [(0, 0.018), (0.009, 0.018), (0.009, 0.008), (0, 0.008)], steel, 6, False); q.location = (sx, sy, 0)
    # the arm from under the dish to the focus, and the receiver that looks back at the dish
    foc = Vector((0, 0, F)); look = (mid - foc).normalized(); arm = [b(0, OFF - 0.05, 0.03), b(0, OFF - 0.24, 0.045), tuple(at((0, -0.045, 0.06))), tuple(at((0, -0.075, F - 0.09))), tuple(at((0, -0.040, F + 0.018)))]
    tube('arm', arm, 0.0105, steel); Q = lambda d: (M @ d).to_track_quat('Z', 'Y').to_euler()
    q = lathe('horn', [(0, -0.055), (0.021, -0.055), (0.023, -0.050), (0.023, -0.004), (0.031, 0.0), (0.031, 0.026), (0.026, 0.031), (0, 0.033)], white, 64); q.location = at(foc); q.rotation_euler = Q(look)
    q = box('lnb', (0.048, 0.040, 0.080), at(foc - look * 0.085), white, 0.008); q.rotation_euler = Q(look)
    tube('cable', [tuple(at(foc - look * 0.125)), tuple(at((0.012, -0.10, F - 0.10))), tuple(at((0.014, -0.075, 0.10))), b(0.014, OFF - 0.24, 0.062), b(0.02, OFF - 0.05, 0.06), (0.03, -0.026, HUB - 0.14), (0.026, -0.024, 0.13), (0.026, -0.026, 0.05), (0.05, -0.05, 0.012), (0.12, -0.12, 0.006), (0.13, -0.19, -0.04), (0.13, -0.18, -0.4)], 0.0036, black)

def shot(name, u, samples, threads, w, h, at, fov):
    s = bpy.context.scene; s.render.resolution_x = round(w * u); s.render.resolution_y = round(h * u); s.cycles.samples = samples; s.render.threads = threads; camera(EYE, at, fov); render(name)

def pack():
    """the wall under the sky, both in the light of the evening: the sky dark at the top, the glow only above the hills"""
    from PIL import Image
    to = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../campus/assets/ground/'); W, H = 1260, 700; k = 8192 / 360; x0 = 4352 - 90 * k                   # the glow stands a little to the west of the south
    pan = Image.open(AS + 'kiara_9_dusk.jpg').convert('RGB'); im = pan.crop((round(x0), round((90 - TOP) * k), round(x0 + 180 * k), round((90 - LOW) * k))).resize((W, H), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255; el = np.linspace(TOP, LOW, H)[:, None, None]; g = np.clip(el / 62, 0, 1) ** 0.55; day = a ** 1.5
    sky = day * ((1 - g) * np.array([0.60, 0.56, 0.66], np.float32) + g * np.array([0.05, 0.085, 0.22], np.float32)); land = day * np.array([0.30, 0.31, 0.42], np.float32)
    lum = a.mean(axis=2, keepdims=True); m = np.clip((el - 9) / 3, 0, 1); m = np.maximum(m, np.clip((lum - 0.52) / 0.10, 0, 1) * (el > -0.5)); out = sky * m + land * (1 - m)
    w = Image.open(OUT + 'dish-wall.png').convert('RGBA'); hw = round(H * WALL / (TOP - LOW)); w = np.asarray(w.resize((W, hw), Image.LANCZOS)).astype(np.float32) / 255; al = w[..., 3:]; out[H - hw:] = out[H - hw:] * (1 - al) + w[..., :3] * np.array([0.62, 0.62, 0.72], np.float32) * al
    Image.fromarray(np.uint8(np.clip(out, 0, 1) * 255)).save(to + 'sky-south.webp', 'WEBP', quality=84, method=6)
    d = np.asarray(Image.open(OUT + 'dish-dish.png').convert('RGBA')).astype(np.float32); d[..., :3] *= np.array([0.86, 0.86, 0.93], np.float32); d = Image.fromarray(np.uint8(d), 'RGBA'); d = d.crop(d.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()); print('dish', d.size); d.save(to + 'sky-dish.webp', 'WEBP', quality=86, method=6, alpha_quality=90)

if __name__ == '__main__':
    what, u, samples, threads = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
    if what == 'pack': pack(); sys.exit()
    clean(100, 100, samples, True, threads); light()
    if what == 'dish': wall(True); dish(); shot('dish-dish', u, samples, threads, 800, 760, (-0.04, 0, 0.32), 23)
    if what == 'wall': wall(); shot('dish-wall', u, samples, threads, 1260, 130, (0, 0, -0.10), 5.2)
