"""A launcher in parts that stand on one another: a demonstration makes every stage as high as it needs, looks into its tanks and lets it go (launcher-parts.webp, made by atlas.py out of the parts).
python launcher.py <part or all> <share of the full size> <samples> <threads>
Metres, z up, the axis of the launcher at x = 0. Every part is seen from far away, straight from the front: its lower and its upper edge are straight lines, and it fits on the next one."""
from engine import *
RB, IN = 1.83, 1.77                                              # radius of the body, and of the inside of its wall
HALF = math.radians(56)                                          # a window in the front of a tank: half of its angle
PX = 100                                                         # pixels in a metre
PART = {   # what each picture holds: left, right, bottom, top
    'skin': (-1.95, 1.95, 0.0, 3.0), 'open': (-1.95, 1.95, 0.0, 3.0), 'dome': (-1.6, 1.6, -0.02, 1.10), 'skirt': (-1.95, 1.95, 0.0, 1.65), 'nine': (-1.95, 1.95, -1.25, 0.10), 'inter': (-1.95, 1.95, 0.0, 2.20),
    'big': (-1.35, 1.35, -2.65, 0.55), 'vac': (-1.35, 1.35, -3.70, 0.0), 'nose': (-2.2, 2.2, 0.0, 5.50), 'bay': (-2.2, 2.2, 0.0, 5.50), 'sat': (-1.0, 1.0, 0.0, 3.25), 'pad': (-3.2, 3.2, -2.9, 1.7)}

def arc(name, r, z0, z1, a0, a1, m, n=160):
    """a part of a cylinder, from the angle a0 to a1"""
    A = [a0 + (a1 - a0) * i / n for i in range(n + 1)]; vs = [(r * math.cos(a), r * math.sin(a), z) for a in A for z in (z0, z1)]; fs = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n)]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); [setattr(p, 'use_smooth', True) for p in me.polygons]; o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); return o

def paint(name, color, rough, dirt, streak=0.10):
    """paint on metal: a little dirt that ran down, and a shine that is not the same everywhere"""
    m = mat(name, color, rough, 0.0, 0.25); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (2.2, 2.2, 0.22); nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])
    a = nt.nodes.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 2.2; a.inputs['Detail'].default_value = 7; nt.links.new(mp.outputs['Vector'], a.inputs['Vector'])
    s = nt.nodes.new('ShaderNodeMapRange'); s.inputs[1].default_value = 0.46; s.inputs[2].default_value = 0.80; s.inputs[4].default_value = streak * 6; nt.links.new(a.outputs[0], s.inputs[0])
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*color, 1); mx.inputs[7].default_value = (*dirt, 1); nt.links.new(s.outputs[0], mx.inputs[0]); nt.links.new(mx.outputs[2], p.inputs['Base Color'])
    r = nt.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value = 0.3; r.inputs[2].default_value = 0.7; r.inputs[3].default_value = rough - 0.08; r.inputs[4].default_value = rough + 0.14; nt.links.new(a.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], p.inputs['Roughness'])
    return m

def mats():
    return dict(WHITE=paint('white', (0.80, 0.80, 0.78), 0.36, (0.52, 0.50, 0.46)), BLACK=paint('black', (0.030, 0.031, 0.036), 0.42, (0.09, 0.085, 0.08)), STEEL=metal('steel', (0.55, 0.54, 0.53), 0.28, stain=(0.40, 0.37, 0.34)), CAST=metal('cast', (0.33, 0.33, 0.35), 0.40, scale=9),
        ALU=metal('alu', (0.66, 0.67, 0.69), 0.36, stain=(0.55, 0.56, 0.58), scale=1.6), RIB=metal('rib', (0.74, 0.75, 0.77), 0.30), EDGE=mat('edge', (0.86, 0.80, 0.66), 0.5), DARK=metal('dark', (0.085, 0.080, 0.085), 0.38, 0.16, (0.16, 0.13, 0.115), 2.2, 0.85), GROOVE=mat('groove', (0.10, 0.10, 0.11), 0.7), BLANKET=mat('blanket', (0.10, 0.10, 0.11), 0.85))

def skin(M, z0, z1, step=1.5):
    lathe('skin', [(RB, z0), (RB, z1)], M['WHITE'], 256)
    for i in range(int(z0 / step) - 1, int(z1 / step) + 2): z = i * step; ring(RB - 0.02, z, 0.030, 0.050, M['WHITE']); ring(RB - 0.02, z + 0.036, 0.0225, 0.014, M['GROOVE'])

def opened(M, z0, z1, seen=True, step=1.0):
    """the barrel with a window in its front: the wall, the inside with its ribs, the frames"""
    a0, a1 = -math.pi / 2 + HALF, 1.5 * math.pi - HALF; got = [arc('out', RB, z0, z1, a0, a1, M['WHITE']), arc('in', IN, z0, z1, a0, a1, M['ALU'])]
    for a in (a0, a1):          # the cut edge of the wall
        c, s = math.cos(a), math.sin(a); me = bpy.data.meshes.new('edge'); me.from_pydata([(IN * c, IN * s, z0), (RB * c, RB * s, z0), (RB * c, RB * s, z1), (IN * c, IN * s, z1)], [], [(0, 1, 2, 3)]); me.update(); o = bpy.data.objects.new('edge', me); bpy.context.scene.collection.objects.link(o); me.materials.append(M['EDGE']); got.append(o)
    for i in range(29):
        a = a0 + (a1 - a0) * (i + 0.5) / 29; o = box('rib', (0.045, 0.012, z1 - z0), ((IN - 0.022) * math.cos(a), (IN - 0.022) * math.sin(a), (z0 + z1) / 2), M['RIB']); o.rotation_euler[2] = a; got.append(o)
    k = int(z0 / step) - 1
    while k * step < z1:
        z = (k + 0.5) * step; k += 1; n = 120; A = [a0 + (a1 - a0) * i / n for i in range(n + 1)]; vs, fs = [], []
        for a in A: vs += [(r * math.cos(a), r * math.sin(a), h) for r, h in ((IN, z - 0.02), (IN - 0.13, z - 0.02), (IN - 0.13, z + 0.02), (IN, z + 0.02))]
        for i in range(n): fs += [(4 * i + q, 4 * i + 4 + q, 4 * i + 5 + q, 4 * i + 1 + q) for q in range(3)]
        me = bpy.data.meshes.new('frame'); me.from_pydata(vs, [], fs); me.update(); o = bpy.data.objects.new('frame', me); bpy.context.scene.collection.objects.link(o); me.materials.append(M['RIB']); got.append(o)
    if not seen: [setattr(o, 'visible_camera', False) for o in got]

def nine(M):
    """nine engines like engine-sl.webp"""
    wall = [(r * 0.88, z * 0.88) for r, z in bell('sl')]; TUBES = metal('tubes', (0.34, 0.31, 0.29), 0.30, stain=(0.22, 0.17, 0.15), scale=3, hot=((0.13, 0.085, 0.075), -0.25, -1.05))
    for x, y in [(0, 0)] + [(1.31 * math.cos(math.pi / 4 * i), 1.31 * math.sin(math.pi / 4 * i)) for i in range(8)]:
        o = ribs('bell', [(r + 0.010, z) for r, z in wall if z < -0.03], 72, 0.011, TUBES); o.location = (x, y, 0); at(lathe('inner', wall, M['DARK'], 96), x, y)
        for f in (0.45, 0.70): z = wall[-1][1] * f; at(ring(float(np.interp(-z, [-p[1] for p in wall], [p[0] for p in wall])) + 0.014, z, 0.016, 0.018, M['STEEL']), x, y)
        torus(wall[-1][0] + 0.022, wall[-1][1] + 0.028, 0.024, M['STEEL'], x, y); drum(x, y, [(0.30, -0.16), (0.36, -0.10), (0.38, 0.02), (0.38, 0.10)], M['BLANKET'], 64)
    skirt(M)

def skirt(M):
    lathe('shield', [(0, 0.02), (RB - 0.03, 0.02), (RB, 0.05), (RB, 0.10)], M['CAST'], 200, False); lathe('skirt', [(RB, 0.10), (RB, 1.40)], M['BLACK'], 256); ring(RB - 0.01, 0.12, 0.030, 0.08, M['CAST']); ring(RB - 0.01, 1.40, 0.028, 0.07, M['STEEL']); bolts(RB + 0.004, 1.34, 90, M['STEEL'], 0.012)
    for i in range(16):          # its panels, each with six screws
        a = 2 * math.pi * (i + 0.5) / 16; o = box('panel', (0.02, 0.50, 0.96), ((RB + 0.004) * math.cos(a), (RB + 0.004) * math.sin(a), 0.75), M['BLACK'], 0.008); o.rotation_euler[2] = a
        for h in (0.34, 1.16):
            for q in (-0.10, 0, 0.10): b = a + q; o = lathe('screw', [(0, 0.008), (0.012, 0.008), (0.012, -0.004)], M['CAST'], 6, False); o.location = ((RB + 0.016) * math.cos(b), (RB + 0.016) * math.sin(b), h); o.rotation_euler = (0, math.pi / 2, b)
    skin(M, 1.43, 4.0)

def big(M):
    """one big engine: its throat stands at 0, and it tilts around the joint that is hidden in the skirt"""
    small('sl', 2.0, 0)

def small(kind, k, z):
    before = set(bpy.data.objects); engine(kind); e = bpy.data.objects.new('size', None); bpy.context.scene.collection.objects.link(e)
    for o in set(bpy.data.objects) - before - {e}: o.parent = e
    e.scale = (k, k, k); e.location = (0, 0, z)

def inter(M):
    lathe('ring', [(RB, 0.0), (RB, 2.20)], M['BLACK'], 256); ring(RB - 0.01, 0.06, 0.034, 0.12, M['STEEL']); ring(RB - 0.01, 2.14, 0.034, 0.12, M['STEEL']); bolts(RB + 0.012, 0.09, 80, M['CAST'], 0.014); bolts(RB + 0.012, 2.10, 80, M['CAST'], 0.014)
    for i in range(12):
        a = 2 * math.pi * (i + 0.5) / 12; c, s = math.cos(a), math.sin(a); o = box('pusher', (0.05, 0.16, 0.42), ((RB + 0.012) * c, (RB + 0.012) * s, 1.80), M['CAST'], 0.02); o.rotation_euler[2] = a
        for h in (0.55, 0.80, 1.05): o = box('vent', (0.02, 0.20, 0.07), ((RB + 0.002) * c, (RB + 0.002) * s, h), M['GROOVE'], 0.01); o.rotation_euler[2] = a
    skin(M, -4, -0.001); skin(M, 2.201, 7)

def vac(M):
    """the engine of an upper stage, a small sister of engine-vac.webp"""
    small('vac', 0.62, -0.66)

PROFILE = [(RB, 0.0), (RB + 0.01, 0.10), (2.04, 0.58), (2.06, 0.66)] + [(2.06, z) for z in np.linspace(0.8, 1.9, 5)] + [(2.06 * math.sqrt(max(0.0, 1 - ((z - 1.9) / 3.52) ** 2)) ** 1.10, z) for z in np.linspace(2.0, 5.415, 60)]
def nose(M, window=False):
    if not window:
        lathe('fairing', PROFILE, M['WHITE'], 256)
        for x in (-0.022, 0.022): tube('seam', [(x, -float(np.interp(z, [p[1] for p in PROFILE], [p[0] for p in PROFILE])) - 0.002, z) for z in np.linspace(0.62, 5.2, 30)], 0.007, M['GROOVE'])
    else:
        a0, a1 = -math.pi / 2 + HALF, 1.5 * math.pi - HALF
        for off, m in ((0, M['WHITE']), (-0.07, M['ALU'])):
            pts = [(max(0, r + off), z + (off if z > 3.5 else 0)) for r, z in PROFILE]; n, q = 160, len(pts); vs = [(r * math.cos(a), r * math.sin(a), z) for a in [a0 + (a1 - a0) * i / n for i in range(n + 1)] for r, z in pts]; fs = [(i * q + j, i * q + q + j, i * q + q + j + 1, i * q + j + 1) for i in range(n) for j in range(q - 1)]
            me = bpy.data.meshes.new('half'); me.from_pydata(vs, [], fs); me.update(); [setattr(p, 'use_smooth', True) for p in me.polygons]; o = bpy.data.objects.new('half', me); bpy.context.scene.collection.objects.link(o); me.materials.append(m)
        for a in (a0, a1):
            q = [(max(0, r), z) for r, z in PROFILE]; p = [(max(0, r - 0.07), z - (0.07 if z > 3.5 else 0)) for r, z in PROFILE]; vs = [(r * math.cos(a), r * math.sin(a), z) for r, z in q + p]; k = len(q); me = bpy.data.meshes.new('edge'); me.from_pydata(vs, [], [(i, i + 1, k + i + 1, k + i) for i in range(k - 1)]); me.update(); o = bpy.data.objects.new('edge', me); bpy.context.scene.collection.objects.link(o); me.materials.append(M['EDGE'])
        lathe('tip', [(0.30, 5.31), (0.20, 5.365), (0.10, 5.40), (0, 5.42)], M['WHITE'], 64); lathe('floor', [(0, 0.56), (1.96, 0.56), (1.96, 0.62), (0, 0.62)], M['CAST'], 160, False); lathe('cone', [(0.95, 0.62), (0.62, 1.00), (0.62, 1.05), (0, 1.05)], M['BLACK'], 128, False)
    ring(RB - 0.01, 0.04, 0.034, 0.08, M['STEEL']); skin(M, -4, -0.001)

def sat(M):
    """a satellite that is folded for the launch"""
    foil = metal('foil', (0.95, 0.64, 0.20), 0.24, 0.12, (0.84, 0.50, 0.13), 4, 0.45); nt = foil.node_tree; b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.20; b.inputs['Distance'].default_value = 0.05; v = nt.nodes.new('ShaderNodeTexNoise'); v.inputs['Scale'].default_value = 5; v.inputs['Detail'].default_value = 1; v.inputs['Distortion'].default_value = 0.8; tc = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'], v.inputs['Vector']); nt.links.new(v.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], nt.nodes['Principled BSDF'].inputs['Normal'])
    CELL = mat('cell', (0.012, 0.022, 0.075), 0.18, 0.2, 0.6); W = mat('dish', (0.84, 0.84, 0.82), 0.4)
    box('body', (1.25, 1.25, 1.90), (0, 0, 1.10), foil, 0.03); lathe('foot', [(0.60, 0.0), (0.60, 0.05), (0.42, 0.15), (0, 0.15)], M['CAST'], 96, False)
    for s in (-1, 1):
        for k in range(3): box('wing', (0.030, 1.10, 1.62), (s * (0.70 + 0.055 * k), 0, 1.12), CELL, 0.006)
        box('frame', (0.02, 1.16, 1.68), (s * 0.835, 0, 1.12), M['RIB'], 0.004)
    for z in (0.62, 1.12, 1.62): box('line', (1.27, 0.012, 0.02), (0, -0.63, z), M['CAST'])
    box('eye', (0.46, 0.05, 0.46), (0, -0.64, 0.86), M['BLACK'], 0.02); o = lathe('lens', [(0, 0.05), (0.17, 0.05), (0.19, 0.03), (0.19, -0.03)], M['DARK'], 96); o.location = (0, -0.67, 0.86); o.rotation_euler = (math.pi / 2, 0, 0)
    drum(0, 0, [(0, 2.05), (0.10, 2.05), (0.10, 2.32), (0, 2.32)], M['CAST'], 48); drum(0, 0, [(0.02, 2.34), (0.25, 2.40), (0.45, 2.52), (0.62, 2.72), (0.60, 2.72), (0.43, 2.54), (0.24, 2.42), (0.02, 2.36)], W, 128)
    for a in (0.5, 2.6, 4.7): tube('leg', [(0.55 * math.cos(a), 0.55 * math.sin(a), 2.66), (0.3 * math.cos(a), 0.3 * math.sin(a), 2.90), (0, 0, 3.10)], 0.012, M['STEEL'])
    drum(0, 0, [(0, 3.02), (0.06, 3.04), (0.05, 3.16), (0, 3.18)], M['STEEL'], 32)

def pad(M):
    """the mount that the launcher stands on: a deck on two legs of concrete, four arms that hold it, and under it the wedge that throws the fire to both sides"""
    CON = paint('concrete', (0.40, 0.39, 0.37), 0.85, (0.20, 0.19, 0.18), 0.16); STEEL = metal('mount', (0.30, 0.30, 0.31), 0.42, stain=(0.22, 0.17, 0.13), scale=2.5)
    for s in (-1, 1):
        box('leg', (1.15, 5.6, 2.4), (s * 2.5, 0, -1.75), CON, 0.05); box('beam', (1.42, 6.0, 0.34), (s * 2.40, 0, -0.37), STEEL, 0.03); box('rail', (1.42, 0.06, 0.05), (s * 2.40, -3.0, -0.16), M['STEEL'], 0.01)
        for k in range(5): box('rib', (0.05, 0.05, 0.30), (s * (1.80 + 0.30 * k), -3.02, -0.37), M['CAST'], 0.01)
        for y in (-1.25, 1.25):          # an arm: a post that leans on the skirt, and a brace behind it
            box('foot', (0.52, 0.50, 0.10), (s * 2.14, y, -0.15), M['CAST'], 0.02); tube('post', [(s * 2.20, y, -0.15), (s * 2.06, y, 0.75), (s * 1.98, y, 1.42)], 0.085, STEEL); tube('brace', [(s * 2.72, y, -0.15), (s * 2.10, y, 0.92)], 0.05, M['STEEL']); box('head', (0.30, 0.34, 0.22), (s * 1.93, y, 1.46), M['CAST'], 0.03)
    box('front', (6.2, 0.30, 0.26), (0, 2.8, -0.36), STEEL, 0.03); box('floor', (6.4, 9, 0.2), (0, 0, -3.0), CON, 0.02)
    me = bpy.data.meshes.new('wedge'); me.from_pydata([(-1.95, -2.7, -2.9), (1.95, -2.7, -2.9), (0, -2.7, -1.35), (-1.95, 2.7, -2.9), (1.95, 2.7, -2.9), (0, 2.7, -1.35)], [], [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2)]); me.update(); o = bpy.data.objects.new('wedge', me); bpy.context.scene.collection.objects.link(o); me.materials.append(CON)
    box('back', (3.9, 0.1, 2.8), (0, 2.95, -1.6), M['BLACK'])

def part(name):
    M = mats()
    if name == 'skin': skin(M, -7.5, 10.5)
    elif name == 'open': opened(M, -7, 10)
    elif name == 'dome':
        opened(M, -7, 8, False); cap = [(1.755 * math.cos(a), 1.02 * math.sin(a)) for a in np.linspace(0, math.pi / 2, 40)]; lathe('cap', cap, M['ALU'], 200)
        for a in np.linspace(0, math.pi, 7)[:-1]: tube('weld', [(1.757 * math.cos(u) * math.cos(a), 1.757 * math.cos(u) * math.sin(a), 1.022 * math.sin(u)) for u in np.linspace(0.03, math.pi - 0.03, 40)], 0.012, M['RIB'])
        lathe('hub', [(0.30, 0.99), (0.32, 1.02), (0.30, 1.05), (0, 1.06)], M['STEEL'], 64)
    elif name == 'skirt': skirt(M)
    elif name == 'nine': nine(M)
    elif name == 'big': big(M)
    elif name == 'inter': inter(M)
    elif name == 'vac': vac(M)
    elif name == 'nose': nose(M)
    elif name == 'bay': nose(M, True)
    elif name == 'sat': sat(M)
    elif name == 'pad': pad(M)

if __name__ == '__main__':
    which, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
    for name in (PART if which == 'all' else which.split(',')):
        x0, x1, z0, z1 = PART[name]; clean(round((x1 - x0) * PX * u), round((z1 - z0) * PX * u), n, transparent=True, threads=th); bpy.context.scene.view_settings.look = 'AgX - Medium High Contrast'; hdri('champagne_castle_1', 0.30, 120); part(name)
        sun((-0.86, -0.42, 0.38), 4.4, 3, (1, 0.96, 0.90)); area((6, -2.5, 1), (0, 0, 1), 4, 130, (0.70, 0.83, 1)); camera(((x0 + x1) / 2, -40, (z0 + z1) / 2), ((x0 + x1) / 2, 0, (z0 + z1) / 2), ortho=max(x1 - x0, z1 - z0)); render('lv-' + name)
