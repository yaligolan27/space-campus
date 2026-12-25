"""The hammer and the feather, each alone on nothing, lit like things inside a big steel chamber. python drop.py <hammer|feather> <share of the full size> <samples> <threads>        (drop-hammer.webp, drop-feather.webp)
The hammer is a model of Poly Haven (cross_pein_hammer, CC0), kept in FIG_IN."""
import random
from kit import *
what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
s = clean(int(700 * u), int(700 * u), n, transparent=True, threads=th)
hdri('studio_small_09', 0.55, 150); area((-1.2, -1.4, 1.8), (0, 0, 0), 0.8, 26, (0.93, 0.97, 1.0)); area((1.4, 0.9, 0.9), (0, 0, 0), 0.6, 16, (1, 0.93, 0.84))
if what == 'hammer':
    r = model('cross_pein_hammer'); lo, hi = size_of(r); print('size', [round(b - a, 3) for a, b in zip(lo, hi)], [round(a, 3) for a in lo])
    c = [(a + b) / 2 for a, b in zip(lo, hi)]; L = max(b - a for a, b in zip(lo, hi)); e = bpy.data.objects.new('hold', None); bpy.context.scene.collection.objects.link(e); r.parent = e; r.location = [-v for v in c]
    e.rotation_euler = (math.radians(float(sys.argv[5]) if len(sys.argv) > 5 else 0), math.radians(float(sys.argv[6]) if len(sys.argv) > 6 else 0), math.radians(float(sys.argv[7]) if len(sys.argv) > 7 else 0)); e.scale = [1 / L] * 3
    camera((0, -4, 0.35), (0, 0, 0), 16.5)
else:
    random.seed(7); R = random.random
    m = mat('vane', (0.80, 0.74, 0.64), 0.6); m2 = mat('dark', (0.20, 0.14, 0.095), 0.62); q = mat('rachis', (0.86, 0.80, 0.68), 0.35, 0, 0.3); d = mat('down', (0.86, 0.84, 0.80), 0.8)
    def shaft(t): return Vector((-0.5 + t, 0.0, 0.055 * math.sin(t * 2.6) - 0.02))       # the quill, a slow bend, from its tip (0) to the end of the vane (1)
    def width(t, side):       # how wide the vane is at t: narrow before, wide behind, a round end
        w = (0.075 if side > 0 else 0.135) * min(1, ((t - 0.2) / 0.13)) ** 0.6 * (1 - ((t - 0.2) / 0.8) ** 5) ** 0.55 if t < 0.9995 and t > 0.2 else 0.0; return w
    c = bpy.data.curves.new('q', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = 0.0062; c.bevel_resolution = 4; sp = c.splines.new('POLY'); sp.points.add(60)
    for i, p in enumerate(sp.points): t = i / 60; v = shaft(t); p.co = (*v, 1); p.radius = 1.15 - 1.0 * t
    c.materials.append(q); o = bpy.data.objects.new('q', c); bpy.context.scene.collection.objects.link(o)
    def barbs(name, mt, rows, r0):
        cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r0; cu.bevel_resolution = 1; cu.materials.append(mt)
        for pts in rows:
            sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
            for i, (p, v) in enumerate(zip(sp.points, pts)): p.co = (*v, 1); p.radius = 1.0 - 0.72 * i / (len(pts) - 1)
        ob = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(ob)
    light, dark = [], []
    N = 430; gaps = [(0.47, 1), (0.71, -1), (0.62, 1), (0.86, -1)]
    for side in (1, -1):
        for i in range(N):
            t = 0.205 + 0.79 * i / N; w = width(t, side) * (1 + 0.03 * (R() - 0.5)); a = shaft(t); lean = 0.95 + 0.12 * (R() - 0.5) * 0.3; pts = []
            for g, sd in gaps:       # small splits, where barbs let go of each other
                if sd == side: lean += 0.25 * math.exp(-((t - g) / 0.012) ** 2) * (1 if t > g else -1)
            for k in range(9):
                f = k / 8; pts.append((a[0] + w * f * lean * (0.6 + 0.55 * f), a[1] - 0.018 * math.sin(f * 2.4) + 0.0012 * (R() - 0.5), a[2] + side * w * f * (1 - 0.16 * f)))
            # bars across the vane, as on the feather of a falcon; the edge of a bar is a little ragged
            (dark if math.sin((t - 0.2) * 36 + (0.7 if side > 0 else 0)) + 0.22 * (R() - 0.5) > 0.32 else light).append(pts)
    down = []
    for i in range(130):
        t = 0.10 + 0.13 * R(); a = shaft(t); sd = 1 if i % 2 else -1; l = 0.05 + 0.06 * R(); an = 0.5 + 0.9 * R(); y = 0.06 * (R() - 0.5); wv = 5 + 6 * R(); pts = []
        for k in range(10): f = k / 9; pts.append((a[0] + l * f * math.cos(an) + 0.006 * math.sin(f * wv), a[1] + y * f, a[2] + sd * l * f * math.sin(an) + 0.006 * math.cos(f * wv)))
        down.append(pts)
    barbs('light', m, light, 0.0013); barbs('dark', m2, dark, 0.0013); barbs('down', d, down, 0.0008)
    camera((0, -4, 0.0), (0.0, 0, 0.0), 15.2)
render('drop-' + what)
