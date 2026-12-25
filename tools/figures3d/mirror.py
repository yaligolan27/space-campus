"""A telescope's mirror seen from its front, its axis at the reader: a round one of polished glass with a silver coat, one of 18 gold hexagons like Webb's, and, as the measure
of a person beside them, NASA's empty suit standing straight. What a mirror shows is the photographed sky around it: light = its name, turn and tilt = where the mirror looks.
python mirror.py <round|webb|suit> <share of the full size> <samples> <threads> [light] [turn] [tilt] [strength]"""
import sys
from kit import *
def stand():
    root = bpy.data.objects.new('root', None); bpy.context.scene.collection.objects.link(root)
    for o in bpy.data.objects:
        if o.type == 'MESH': o.parent = root
    root.rotation_euler[0] = math.radians(90)
arg = lambda i, d: (sys.argv[i:i + 1] or [d])[0]
LIGHT, TURN, TILT, FORCE = arg(5, 'studio_small_09'), float(arg(6, 0)), float(arg(7, 0)), float(arg(8, 1))
def tip():
    for q in bpy.context.scene.world.node_tree.nodes:
        if q.type == 'MAPPING': q.inputs['Rotation'].default_value[0] = math.radians(TILT)
what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
if what == 'round':
    s = clean(int(900 * u), int(900 * u), n, threads=th); hdri(LIGHT, FORCE, TURN); tip()
    SIL = mat('silver', (0.93, 0.94, 0.95), 0.035, 1.0); GLS = mat('glass', (0.30, 0.42, 0.44), 0.12, 0.0, 0.6); DARK = mat('dark', (0.02, 0.022, 0.026), 0.6)
    R, hole, f = 1.0, 0.13, 2.6          # the radius, its hole, and how far its focus is
    pts = [(hole + (R - 0.012 - hole) * k / 60, ((hole + (R - 0.012 - hole) * k / 60) ** 2) / (4 * f)) for k in range(61)]
    m = lathe('mirror', pts, SIL, 256)
    zr = pts[-1][1]; lathe('edge', [(R - 0.012, zr), (R - 0.002, zr - 0.006), (R, zr - 0.02), (R, -0.16), (R - 0.03, -0.18)], GLS, 256); lathe('in', [(hole, pts[0][1]), (hole - 0.006, pts[0][1] - 0.006), (hole - 0.008, -0.2)], GLS, 128); lathe('back', [(0, -0.19), (hole, -0.19)], DARK, 64)
    stand(); camera((0, -14, 0), (0, 0, 0), ortho=2.02); render('mirror-round')
elif what == 'webb':
    s = clean(int(900 * u), int(900 * u), n, threads=th); hdri(LIGHT, FORCE, TURN); tip(); s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
    G = mat('gold', (1.0, 0.58, 0.13), 0.04, 1.0); B = mat('edge', (0.25, 0.24, 0.22), 0.5, 0.6); DARK = mat('dark', (0.015, 0.016, 0.02), 0.7)
    a = 1.32; r = a / math.sqrt(3)             # flat to flat, and the corner
    cells = []
    for q in range(-2, 3):
        for w in range(-2, 3):
            if abs(q + w) > 2 or (q == 0 and w == 0): continue
            cells.append((a * 1.006 * (q * math.cos(math.radians(30))), a * 1.006 * (w + q / 2)))
    for x, y in cells:
        vs = [(0, 0, 0)]; k = 0; N = 14; me = None
        # a hexagon with a very shallow hollow, tilted to the common focus
        ring = lambda t: [(t * (r - 0.012) * math.cos(math.radians(60 * j)), t * (r - 0.012) * math.sin(math.radians(60 * j))) for j in range(6)]
        V, F = [], []; M = 10
        for i in range(M + 1):
            for j in range(6):
                p0, p1 = ring(i / M)[j], ring(i / M)[(j + 1) % 6]
                for e in range(M): V.append((p0[0] + (p1[0] - p0[0]) * e / M, p0[1] + (p1[1] - p0[1]) * e / M))
        P = [(x + v[0], y + v[1], ((x + v[0]) ** 2 + (y + v[1]) ** 2) / (4 * 15.9)) for v in V]; K_ = 6 * M
        for i in range(M):
            for j in range(K_): F.append((i * K_ + j, (i + 1) * K_ + j, (i + 1) * K_ + (j + 1) % K_, i * K_ + (j + 1) % K_))
        me = bpy.data.meshes.new('hex'); me.from_pydata(P, [], F); me.update(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); o = bpy.data.objects.new('hex', me); bpy.context.scene.collection.objects.link(o); me.materials.append(G)
        z0 = max(0, math.hypot(x, y) - r) ** 2 / (4 * 15.9); top = [(x + r * 1.012 * math.cos(math.radians(60 * j)), y + r * 1.012 * math.sin(math.radians(60 * j))) for j in range(6)]
        me = bpy.data.meshes.new('side'); me.from_pydata([(p[0], p[1], z0 - 0.02) for p in top] + [(p[0], p[1], z0 - 0.09) for p in top], [], [(j, (j + 1) % 6, 6 + (j + 1) % 6, 6 + j) for j in range(6)] + [tuple(range(6))]); me.update(); o = bpy.data.objects.new('side', me); bpy.context.scene.collection.objects.link(o); me.materials.append(DARK)
    stand(); camera((0, -40, 0), (0, 0, 0), ortho=6.72); render('mirror-webb')
else:
    from suit import suit
    s = clean(int(700 * u), int(1000 * u), n, threads=th); hdri('studio_small_09', 0.32, 60)
    sun((-0.75, -0.62, 0.95), 4.3, 3)
    body, arm, hand = suit(); root = bpy.data.objects.new('root', None); s.collection.objects.link(root); root.rotation_euler[2] = math.radians(156)      # a little turned
    for o in body + arm: o.parent = root
    for m in bpy.data.materials:
        if 'blinn3SG' in m.name and 'justbody' in m.name: p = m.node_tree.nodes['Principled BSDF']; p.inputs['Metallic'].default_value = 1; p.inputs['Roughness'].default_value = 0.09; p.inputs['Base Color'].default_value = (0.95, 0.62, 0.20, 1)
    camera((0, -12, 1.0), (0, 0, 1.0), ortho=2.1); render('suit-standing')
