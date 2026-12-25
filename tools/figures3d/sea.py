"""The sea that a radar looks at: two small fishing boats 24 metres apart, from the air, and the open sea up to the horizon. python sea.py <boats|strip> <share> <samples> <threads>"""
import sys
from kit import *
import numpy as np
from PIL import Image
what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
W, H = (640, 640) if what == 'boats' else (1500, 230)
s = clean(int(W * u), int(H * u), n, threads=th, transparent=True); hdri('kloofendal_48d_partly_cloudy_puresky', 0.9, 40); sun((-0.5, -0.35, 0.8), 2.4, 0.6, (1, 0.95, 0.86))
water = mat('water', (0.004, 0.032, 0.05), 0.06, IOR=1.333); nt = water.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord'); no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1.6; no.inputs['Detail'].default_value = 6; b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.35; b.inputs['Distance'].default_value = 0.05; nt.links.new(tc.outputs['Object'], no.inputs['Vector']); nt.links.new(no.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
def sea(size, rx, ry, at, scale, wind, res):
    me = bpy.data.meshes.new('sea'); me.from_pydata([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], [], [(0, 1, 2, 3)]); o = bpy.data.objects.new('sea', me); bpy.context.scene.collection.objects.link(o); o.location = at
    m = o.modifiers.new('o', 'OCEAN'); m.geometry_mode = 'GENERATE'; m.resolution = res; m.spatial_size = size; m.wave_scale = scale; m.wind_velocity = wind; m.choppiness = 1.1; m.random_seed = 5; m.repeat_x = rx; m.repeat_y = ry
    dg = bpy.context.evaluated_depsgraph_get(); me2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me2; me2.materials.clear(); me2.materials.append(water)
    for f in me2.polygons: f.use_smooth = True
    return o
def boat(at, turn, hull, cabin):
    """12 metres of a small fishing boat"""
    L, B = 6.0, 1.75; xs = np.linspace(-L, L, 25); rows = 7; V = []; F = []
    def half(x): t = (x + L) / (2 * L); return B * (0.86 + 0.14 * math.sin(min(1, t / 0.45) * math.pi / 2)) * (1 - max(0, (t - 0.45) / 0.55) ** 2.3) + 0.02
    def rim(x): t = (x + L) / (2 * L); return 0.95 + 0.85 * max(0, t - 0.35) ** 1.7 + 0.08 * (1 - t)
    for x in xs:
        for k in range(rows): a = k / (rows - 1); V.append((x + (0.55 * a * max(0, (x + L) / (2 * L) - 0.8) / 0.2), half(x) * (0.35 + 0.65 * a ** 0.6) if a else 0.0, -0.7 + (rim(x) + 0.7) * a))
    N = len(V); V += [(x, -y, z) for x, y, z in V]; m = len(xs)
    for i in range(m - 1):
        for k in range(rows - 1):
            a = i * rows + k; F.append((a, a + rows, a + rows + 1, a + 1)); F.append((N + a, N + a + 1, N + a + rows + 1, N + a + rows))
    for k in range(rows - 1): F.append((k, k + 1, N + k + 1, N + k))
    white, wood, dark, steel, red = mat('w', cabin, 0.35), mat('d', (0.34, 0.25, 0.16), 0.7), mat('g', (0.02, 0.03, 0.04), 0.08), mat('s', (0.5, 0.52, 0.55), 0.35, 0.8), mat('h', hull, 0.3, coat=0.4)
    me = bpy.data.meshes.new('hull'); me.from_pydata(V, [], F); me.update(); me.materials.append(red); h = bpy.data.objects.new('hull', me); parts = [h]; bpy.context.scene.collection.objects.link(h); so = h.modifiers.new('s', 'SOLIDIFY'); so.thickness = 0.1; so.offset = -1
    D = [(x, s_ * half(x) * 0.97, rim(x) - 0.42) for x in xs for s_ in (1, -1)]; me = bpy.data.meshes.new('deck'); me.from_pydata(D, [], [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(m - 1)]); me.materials.append(wood); d = bpy.data.objects.new('deck', me); bpy.context.scene.collection.objects.link(d); parts.append(d)
    rail = tube('rail', [(x + 0.03, half(x) + 0.02, rim(x) + 0.02) for x in xs], 0.07, white); rail2 = tube('rail2', [(x + 0.03, -half(x) - 0.02, rim(x) + 0.02) for x in xs], 0.07, white); parts += [rail, rail2]
    parts += [box('cab', (2.7, 2.0, 1.9), (0.9, 0, 1.55), white, 0.08), box('win', (2.74, 1.7, 0.62), (0.9, 0, 1.98), dark, 0.03), box('win2', (2.2, 2.04, 0.6), (0.95, 0, 1.98), dark, 0.03), box('roof', (3.1, 2.3, 0.12), (0.85, 0, 2.56), white, 0.05), box('hatch', (1.3, 1.1, 0.45), (-2.4, 0, 0.75), steel, 0.05), box('crate', (0.7, 0.5, 0.4), (-3.8, 0.7, 0.72), mat('o', (0.75, 0.28, 0.04), 0.5), 0.04), box('crate2', (0.7, 0.5, 0.4), (-4.0, -0.6, 0.72), mat('b', (0.05, 0.22, 0.45), 0.5), 0.04),
              tube('mast', [(0.3, 0, 2.6), (0.3, 0, 4.0), (0.3, 0, 5.6)], 0.06, white), tube('boom', [(0.3, 0, 3.0), (-1.6, 0, 3.5), (-3.7, 0, 4.3)], 0.05, white), tube('stay', [(0.3, 0, 5.5), (3.0, 0, 3.6), (5.9, 0, 1.75)], 0.025, steel)]
    e = bpy.data.objects.new('boat', None); bpy.context.scene.collection.objects.link(e); e.location = at; e.rotation_euler = (math.radians(3), math.radians(-1), math.radians(turn))
    for q in parts: q.parent = e
if what == 'boats':
    sea(50, 3, 3, (-75, -75, 0), 0.45, 5.0, 14); boat((-12, 0.5, 0), 24, (0.03, 0.12, 0.30), (0.86, 0.87, 0.86)); boat((12, -0.5, 0), -28, (0.72, 0.73, 0.72), (0.80, 0.82, 0.82))
    camera((-9, -72, 58), (0, 0.6, 0.6), 24.6)
else:
    sea(60, 22, 14, (-660, -40, 0), 0.7, 6.0, 8); camera((0, -34, 9.5), (0, 60, -1.0), 34)
render('sar-' + what)
if what == 'strip':                                          # from the first row that is all water
    a = Image.open(OUT + 'sar-strip.png').convert('RGBA'); row = np.asarray(a)[..., 3].min(1); a.crop((0, int(np.argmax(row > 200)) + 1, a.width, a.height)).convert('RGB').save(OUT + 'sar-strip.png')
