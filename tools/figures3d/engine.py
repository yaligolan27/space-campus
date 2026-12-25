"""A rocket engine from outside: one chamber with its pump, and under it a short nozzle for the ground or a huge one for vacuum (engine-sl.webp, engine-vac.webp).
python engine.py <sl|vac> <share of the full size> <samples> <threads>
Metres, z up, the throat at 0. The camera stands at the height of the exit, so the exit is a straight line and a plume that a canvas draws begins on it."""
from kit import *
import numpy as np
RT = 0.127                                                       # radius of the throat
BELL = {'sl': (0.55, 1.26, 30, 9), 'vac': (1.695, 4.68, 36, 7)}      # radius of the exit (0.95 and 9.0 square metres, as in the demonstration), length, angle of the wall behind the throat and at the exit
VIEW = {'sl': (9, -0.80, 0.80, -1.32, 1.12, 330), 'vac': (24, -1.80, 1.80, -4.80, 1.12, 190)}     # how far the camera stands, what the picture holds (left, right, bottom, top), pixels in a metre

def bell(kind, n=90):
    """the wall from the throat to the exit: a short arc, then a parabola [(radius, height)]"""
    re, L, a, b = BELL[kind]; a, b = math.radians(a), math.radians(b); q = 0.382 * RT; pts = [(RT + q * (1 - math.cos(a * i / 8)), -q * math.sin(a * i / 8)) for i in range(9)]
    r0, x0 = pts[-1][0], -pts[-1][1]; m1, m2 = math.tan(a), math.tan(b); xq = ((re - m2 * L) - (r0 - m1 * x0)) / (m1 - m2); rq = r0 + m1 * (xq - x0)
    for i in range(1, n + 1): t = i / n; pts.append(((1 - t) ** 2 * r0 + 2 * t * (1 - t) * rq + t * t * re, -((1 - t) ** 2 * x0 + 2 * t * (1 - t) * xq + t * t * L)))
    return pts

def metal(name, color, rough, spread=0.12, stain=None, scale=5.0, metallic=1.0, hot=None):
    """metal that was used: its shine and its colour change a little from place to place. hot = (colour, height where it is all of it, height where it ends)"""
    m = mat(name, color, rough, metallic); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord'); no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = scale; no.inputs['Detail'].default_value = 6; nt.links.new(tc.outputs['Object'], no.inputs['Vector'])
    r = nt.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value = 0.3; r.inputs[2].default_value = 0.7; r.inputs[3].default_value = rough - spread / 2; r.inputs[4].default_value = rough + spread; nt.links.new(no.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], p.inputs['Roughness'])
    if stain:
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*color, 1); mx.inputs[7].default_value = (*stain, 1); s = nt.nodes.new('ShaderNodeMapRange'); s.inputs[1].default_value = 0.42; s.inputs[2].default_value = 0.72; nt.links.new(no.outputs[0], s.inputs[0]); nt.links.new(s.outputs[0], mx.inputs[0]); nt.links.new(mx.outputs[2], p.inputs['Base Color'])
    if hot:
        x = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'], x.inputs[0]); h = nt.nodes.new('ShaderNodeMapRange'); h.inputs[1].default_value = hot[2]; h.inputs[2].default_value = hot[1]; nt.links.new(x.outputs[2], h.inputs[0])
        m2 = nt.nodes.new('ShaderNodeMix'); m2.data_type = 'RGBA'; m2.inputs[7].default_value = (*hot[0], 1); nt.links.new(h.outputs[0], m2.inputs[0])
        if stain: nt.links.new(mx.outputs[2], m2.inputs[6])
        else: m2.inputs[6].default_value = (*color, 1)
        nt.links.new(m2.outputs[2], p.inputs['Base Color'])
    return m

def ribs(name, pts, n, depth, m):
    """a wall made of n thin tubes that lie side by side from the top to the bottom"""
    k = 6; N = n * k; vs, fs, q = [], [], len(pts)
    for i in range(N):
        a = 2 * math.pi * i / N; u = (i % k) / k * 2 - 1; up = depth * math.sqrt(max(0, 1 - u * u))
        for r, z in pts: vs.append(((r + up) * math.cos(a), (r + up) * math.sin(a), z))
    for i in range(N):
        j = (i + 1) % N
        for t in range(q - 1): fs.append((i * q + t, i * q + t + 1, j * q + t + 1, j * q + t))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); [setattr(p, 'use_smooth', True) for p in me.polygons]; o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); return o

def ring(r, z, w, h, m, x=0, y=0): return lathe('ring', [(r, z - h / 2), (r + w - 0.004, z - h / 2), (r + w, z - h / 2 + 0.004), (r + w, z + h / 2 - 0.004), (r + w - 0.004, z + h / 2), (r, z + h / 2)], m, 160, False) if not (x or y) else at(ring(r, z, w, h, m), x, y)
def at(o, x, y, z=0): o.location = (x, y, z); return o
def torus(r, z, t, m, x=0, y=0): return at(lathe('torus', [(r + t * math.cos(a), z + t * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)], m, 160), x, y)
def bolts(r, z, n, m, size=0.012, x=0, y=0):
    for i in range(n): a = 2 * math.pi * (i + 0.5) / n; at(lathe('bolt', [(0, size), (size, size), (size, -size * 0.4)], m, 6, False), x + r * math.cos(a), y + r * math.sin(a), z)
def bellows(x, y, z0, z1, r, m):
    n = int((z1 - z0) / 0.022); return at(lathe('bellows', [(r + 0.011 * math.cos(2 * math.pi * i / 8), z0 + (z1 - z0) * i / (8 * n)) for i in range(8 * n + 1)], m, 72), x, y)
def drum(x, y, pts, m, n=96): return at(lathe('drum', pts, m, n), x, y)
def pipe(pts, r, m, clamp=None):
    o = tube('pipe', pts, r, m)
    if clamp:
        for p, d in ((pts[0], np.subtract(pts[1], pts[0])), (pts[-1], np.subtract(pts[-1], pts[-2]))):          # a flange at each end
            f = lathe('flange', [(r, -0.014), (r + 0.024, -0.014), (r + 0.024, 0.014), (r, 0.014)], clamp, 48, False); f.location = p; f.rotation_euler = Vector(d).to_track_quat('Z', 'Y').to_euler()
    return o

def engine(kind):
    STEEL = metal('steel', (0.50, 0.47, 0.44), 0.25, stain=(0.34, 0.28, 0.23)); TUBES = metal('tubes', (0.46, 0.42, 0.38), 0.27, stain=(0.33, 0.26, 0.21), scale=3, hot=((0.24, 0.15, 0.13), -0.18, -0.85)); CAST = metal('cast', (0.33, 0.33, 0.34), 0.40, scale=9)
    DARK = metal('dark', (0.075, 0.075, 0.085), 0.40, 0.16, (0.13, 0.115, 0.11), 2.2, 0.85); WHITE = mat('white', (0.78, 0.78, 0.75), 0.62); COPPER = metal('copper', (0.72, 0.42, 0.26), 0.30); BLACK = mat('black', (0.02, 0.02, 0.022), 0.55); GOLD = metal('gold', (0.80, 0.58, 0.24), 0.34)
    wall = bell(kind); cold = wall if kind == 'sl' else [p for p in wall if p[0] < 0.60]; zc = cold[-1][1]; rc = cold[-1][0]
    # the bell: cooled by fuel that runs in thin tubes; the huge one goes on as a thin sheet of dark metal
    ribs('bell', [(r + 0.012, z) for r, z in cold if z < -0.03], 96, 0.013, TUBES); lathe('inner', wall, DARK, 160)
    def rad(z): return float(np.interp(-z, [-p[1] for p in wall], [p[0] for p in wall]))
    for f in ((0.24, 0.40, 0.56, 0.72, 0.88) if kind == 'sl' else (0.36, 0.62)): z = zc * f; ring(rad(z) + 0.018, z, 0.020, 0.020, STEEL)
    if kind == 'sl': torus(rc + 0.030, zc + 0.034, 0.030, STEEL)
    else:
        ring(rc, zc, 0.055, 0.045, STEEL); bolts(rc + 0.036, zc + 0.022, 48, CAST, 0.009); skirt = [p for p in wall if p[1] <= zc]; lathe('skirt', [(r + 0.006, z) for r, z in skirt], DARK, 220)
        for f in (0.30, 0.52, 0.74, 0.985): z = zc + (skirt[-1][1] - zc) * f; ring(rad(z), z, 0.030, 0.022, DARK)
    # the chamber, the throat with its collar, the head with its dome
    lathe('chamber', [(0.150, -0.10), (0.160, -0.04), (0.163, 0.0), (0.168, 0.04), (0.186, 0.09), (0.214, 0.14), (0.238, 0.19), (0.250, 0.24), (0.250, 0.57)], STEEL, 160)
    for z in (0.27, 0.33, 0.39, 0.45, 0.51): ring(0.248, z, 0.016, 0.014, STEEL)
    ring(0.24, 0.585, 0.070, 0.040, CAST); bolts(0.288, 0.607, 32, STEEL); torus(0.258, 0.655, 0.040, STEEL); lathe('dome', [(0.262, 0.605), (0.262, 0.64), (0.250, 0.68), (0.215, 0.725), (0.150, 0.765), (0.070, 0.785), (0, 0.79)], CAST, 128)
    torus(rad(-0.20) + 0.040, -0.20, 0.036, STEEL)                 # the ring that gives the tubes their fuel
    # what holds it: a joint that lets it tilt, two rods that push it, a plate of the rocket
    drum(0, 0, [(0.085, 0.77), (0.085, 0.83), (0.05, 0.85), (0.05, 0.90), (0.10, 0.92), (0.10, 0.965)], STEEL); lathe('plate', [(0, 0.965), (0.60, 0.965), (0.61, 0.975), (0.61, 1.03), (0.60, 1.04), (0, 1.04)], CAST, 128, False); bolts(0.55, 0.955, 40, STEEL, 0.010)
    for x, y in ((0.0, -0.42), (0.30, -0.30), (-0.30, -0.30)): box('beam', (0.05, 0.30, 0.05), (x, y, 0.945), CAST, 0.006).rotation_euler[2] = math.atan2(-x, -y) if x else 0
    for a, b in (((0.30, -0.12, 0.40), (0.56, -0.20, 0.96)), ((0.12, 0.30, 0.40), (0.30, 0.50, 0.96))):
        a, b = np.array(a), np.array(b); c = a + (b - a) * 0.58; tube('rod', [tuple(a), tuple(a + (c - a) / 3), tuple(a + (c - a) * 2 / 3), tuple(c)], 0.040, CAST); tube('rod', [tuple(c), tuple(c + (b - c) / 3), tuple(c + (b - c) * 2 / 3), tuple(b)], 0.021, STEEL); box('eye', (0.07, 0.06, 0.07), tuple(a), CAST, 0.012); box('eye', (0.07, 0.06, 0.06), tuple(b), CAST, 0.012)
    # the pump beside it: oxygen above, fuel under it, and the turbine that turns both at the bottom
    X, Y = -0.50, -0.06
    drum(X, Y, [(0, 0.66), (0.075, 0.66), (0.082, 0.64), (0.082, 0.60), (0.105, 0.585), (0.125, 0.56), (0.125, 0.50), (0.10, 0.475), (0.080, 0.46), (0.080, 0.38), (0.105, 0.365), (0.130, 0.34), (0.130, 0.27), (0.105, 0.245), (0.088, 0.235), (0.088, 0.17), (0.120, 0.155), (0.145, 0.13), (0.145, 0.07), (0.115, 0.045), (0.07, 0.03), (0.065, -0.02)], CAST)
    torus(0.120, 0.53, 0.046, CAST, X, Y); torus(0.125, 0.305, 0.050, CAST, X, Y); torus(0.140, 0.10, 0.034, STEEL, X, Y)
    for z, r in ((0.475, 0.098), (0.42, 0.096), (0.235, 0.104), (0.165, 0.118)): at(ring(r - 0.02, z, 0.028, 0.018, STEEL), X, Y); bolts(r + 0.002, z + 0.010, 20, STEEL, 0.007, X, Y)
    bellows(X, Y, 0.67, 0.955, 0.078, STEEL); bellows(X + 0.02, Y - 0.24, 0.55, 0.955, 0.064, STEEL); pipe([(X + 0.02, Y - 0.24, 0.55), (X + 0.02, Y - 0.24, 0.46), (X + 0.02, Y - 0.24, 0.36), (X + 0.01, Y - 0.14, 0.31)], 0.060, STEEL)
    pipe([(X + 0.10, Y - 0.08, 0.53), (X + 0.24, Y - 0.16, 0.55), (X + 0.26, Y - 0.18, 0.74), (X + 0.36, Y - 0.12, 0.83), (-0.10, -0.06, 0.80), (-0.06, -0.03, 0.74)], 0.044, WHITE, STEEL)
    pipe([(X + 0.10, Y - 0.08, 0.31), (X + 0.22, Y - 0.20, 0.29), (-0.22, -0.34, 0.16), (-0.13, -0.33, -0.02), (-0.08, -0.28, -0.15), (-0.07, -0.24, -0.20)], 0.040, STEEL, STEEL)
    for q in (((-0.42, -0.10, 0.60), (-0.27, -0.05, 0.60)), ((-0.40, -0.08, 0.20), (-0.21, -0.05, 0.20))): a, b = np.array(q[0]), np.array(q[1]); tube('strut', [tuple(a + (b - a) * i / 3) for i in range(4)], 0.018, STEEL)
    # the burner that drives the turbine, and the pipe that takes its gas away
    drum(X - 0.17, Y - 0.05, [(0, 0.36), (0.035, 0.36), (0.06, 0.34), (0.066, 0.31), (0.066, 0.19), (0.05, 0.15), (0.035, 0.13)], CAST); pipe([(X - 0.17, Y - 0.05, 0.14), (X - 0.17, Y - 0.05, 0.10), (X - 0.15, Y - 0.05, 0.09), (X - 0.10, Y - 0.03, 0.09)], 0.034, STEEL)
    if kind == 'sl':
        pipe([(X, Y, 0.0), (X, Y, -0.12), (X - 0.02, Y, -0.30), (X - 0.12, Y, -0.55), (X - 0.14, Y, -0.80), (X - 0.14, Y, -1.02)], 0.062, STEEL, STEEL); drum(X - 0.14, Y, [(0.060, -1.00), (0.078, -1.10), (0.074, -1.10), (0.056, -1.00)], DARK)
        for z in (-0.62, -0.86): tube('strut', [(-0.62, Y, z), (-0.56, Y, z + 0.01), (-0.50, Y, z + 0.02), (-rad(z) + 0.01, Y, z + 0.03)], 0.014, STEEL)
    else:
        z = -0.60; torus(rad(z) + 0.070, z, 0.062, STEEL); pipe([(X, Y, 0.0), (X, Y, -0.14), (X - 0.02, Y - 0.02, -0.30), (X - 0.03, Y - 0.04, -0.42), (X - 0.03, Y - 0.05, -0.52), (X - 0.02, Y - 0.05, -0.60)], 0.062, STEEL, STEEL)
    # valves on the pipes, each with its motor
    for p, d, r in (((-0.19, -0.35, 0.10), (0.20, -0.95, 0.25), 0.046), ((X + 0.25, Y - 0.17, 0.66), (0.1, -1, 0), 0.050)):
        for q, z0, z1, m in ((r * 1.45, -r, r, CAST), (r * 0.9, -r * 2.1, -r, STEEL), (r * 1.1, r, r * 2.3, CAST), (r * 0.55, r * 2.3, r * 2.8, STEEL)): o = lathe('valve', [(0, z0), (q - 0.004, z0), (q, z0 + 0.004), (q, z1 - 0.004), (q - 0.004, z1), (0, z1)], m, 48); o.location = p; o.rotation_euler = Vector(d).to_track_quat('Z', 'Y').to_euler()
    # the computer of the engine, with its cables: they go up to the rocket side by side
    box('case', (0.20, 0.07, 0.17), (0.10, -0.31, 0.36), BLACK, 0.012); box('lid', (0.17, 0.012, 0.14), (0.10, -0.348, 0.36), CAST, 0.004)
    for x in (0.02, 0.18):
        for z in (0.30, 0.42): o = lathe('bolt', [(0, 0.006), (0.007, 0.006), (0.007, -0.006)], STEEL, 6, False); o.location = (x, -0.354, z); o.rotation_euler = (math.pi / 2, 0, 0)
    for k in range(6): x = 0.03 + 0.027 * k; tube('cable', [(x, -0.31, 0.44), (x, -0.32, 0.54), (x * 0.9, -0.35, 0.62), (x * 0.9, -0.36, 0.72), (x, -0.34, 0.86), (x, -0.33, 0.96)], 0.0085, (BLACK, STEEL, BLACK, BLACK, COPPER, BLACK)[k])
    # thin tubes that measure pressure and heat, clamped to the wall
    for a, z0, z1, m, r in ((-1.02, 0.30, -0.16, STEEL, 0.008), (-0.92, 0.30, -0.16, COPPER, 0.008), (-2.35, 0.50, -0.16, STEEL, 0.009), (-0.45, 0.56, -0.16, STEEL, 0.008)):
        q = []
        for z in np.linspace(z0, z1, 11): b = (rad(z) + 0.055) if z < -0.02 else float(np.interp(z, (-0.02, 0.10, 0.24, 0.6), (rad(-0.02) + 0.055, 0.215, 0.276, 0.276))); q.append((b * math.cos(a), b * math.sin(a), z))
        tube('line', q, r, m)
    for a, m in ((-2.02, STEEL), (-1.96, COPPER), (-0.98, STEEL)):
        tube('line', [((rad(z) + 0.046) * math.cos(a), (rad(z) + 0.046) * math.sin(a), z) for z in np.linspace(-0.24, zc * 0.95, 13)], 0.007, m)
        for f in (0.30, 0.48, 0.64, 0.80): z = zc * f; o = box('clip', (0.05, 0.016, 0.014), ((rad(z) + 0.05) * math.cos(a), (rad(z) + 0.05) * math.sin(a), z), STEEL, 0.003); o.rotation_euler[2] = a + math.pi / 2

if __name__ == '__main__':
    kind, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); D, x0, x1, z0, z1, px = VIEW[kind]
    clean(int((x1 - x0) * px * u), int((z1 - z0) * px * u), n, transparent=True, threads=th); bpy.context.scene.view_settings.look = 'AgX - Medium High Contrast'; hdri((sys.argv[5:6] or ['champagne_castle_1'])[0], 0.80, float((sys.argv[6:7] or [120])[0])); engine(kind)
    sun((-0.65, -0.70, 0.55), 2.6, 3, (1, 0.96, 0.90)); area((3.5, -2.0, -1.0), (0, 0, -0.5), 3, 60 if kind == 'sl' else 240, (0.75, 0.86, 1))
    H = z1 - z0; ze = -BELL[kind][1]; c = camera((0, -D, ze), (0, 0, ze), math.degrees(2 * math.atan(H / 2 / D))).data; c.shift_y = ((z0 + z1) / 2 - ze) / H; c.shift_x = (x0 + x1) / 2 / H
    print('exit line at', round((z1 - ze) / H, 4), 'of the height'); render('engine-' + kind)
