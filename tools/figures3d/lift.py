"""A goods lift of steel, for weighing the case while it speeds up, slows down and falls (lift-*.webp).
python lift.py <cage|case|wall> <share of the full size> <samples> <threads>
cage: the lift with the scale on its floor, cut out; case: the case alone, in the same frame, so that it can float when the lift falls; wall: the shaft, a strip that repeats every 3 metres"""
from kit import *
import case as K
what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
s = clean(*((int(1488 * u), int(720 * u)) if what == 'wall' else (int(840 * u), int(1000 * u))), n, transparent=(what != 'wall'), threads=th)

def cage(W=1.5, D=1.3, H=1.62):
    paint = mat('paint', (0.055, 0.105, 0.155), 0.38, 0.0, 0.25); K.tex_wear(paint, scale=9); steel = mat('steel', (0.50, 0.52, 0.55), 0.34, 1.0); K.tex_wear(steel, scale=5); wire = mat('wire', (0.42, 0.44, 0.47), 0.4, 1.0); floor = surface('floor', 'metal_plate', 0.7, tint=(0.62, 0.66, 0.72), metal=0.7)
    yellow, black, glow = mat('yellow', (0.80, 0.52, 0.02), 0.5), mat('black', (0.015, 0.015, 0.018), 0.55), mat('glow', (1, 1, 1))
    g = glow.node_tree.nodes['Principled BSDF']; g.inputs['Emission Color'].default_value = (1, 0.95, 0.86, 1); g.inputs['Emission Strength'].default_value = 9
    box('floor', (W, D, 0.05), (0, 0, -0.025), floor, 0.004, 2); box('under', (W, D, 0.07), (0, 0, -0.085), paint, 0.006, 2)
    for i in range(20): box('stripe', (W / 20, 0.006, 0.05), (-W / 2 + W / 20 * (i + 0.5), -D / 2 - 0.002, -0.025), yellow if i % 2 else black)
    for x in (-1, 1):
        for y in (-1, 1): box('post', (0.055, 0.055, H - 0.08), (x * (W / 2 - 0.0275), y * (D / 2 - 0.0275), (H - 0.08) / 2), paint, 0.006, 2)
    for y in (-1, 1): box('top', (W, 0.055, 0.08), (0, y * (D / 2 - 0.0275), H - 0.04), paint, 0.006, 2)
    for x in (-1, 1): box('top2', (0.055, D - 0.11, 0.08), (x * (W / 2 - 0.0275), 0, H - 0.04), paint, 0.006, 2)
    box('roof', (W - 0.02, D - 0.02, 0.012), (0, 0, H + 0.004), paint)
    # the beam that carries it, and the hook of the cable
    for y in (-0.09, 0.09): box('beam', (W * 0.92, 0.012, 0.15), (0, y, H + 0.08), steel, 0.003, 2); box('flange', (W * 0.92, 0.06, 0.012), (0, y, H + 0.155), steel, 0.003, 2)
    box('hook', (0.15, 0.13, 0.16), (0, 0, H + 0.17), steel, 0.02, 3); lathe('eye', [(0.0, H + 0.25), (0.045, H + 0.25), (0.045, H + 0.30), (0.028, H + 0.33), (0.022, H + 0.40), (0.0, H + 0.40)], steel, 40)
    # wire mesh behind and at the sides, with a rail for the hands
    a, b = W / 2 - 0.05, D / 2 - 0.03
    for i in range(1, 20): z = i * 0.08; tube('m', [(-a, b, z), (0, b, z), (a, b, z)], 0.0028, wire); [tube('m', [(x * (W / 2 - 0.03), -b, z), (x * (W / 2 - 0.03), 0, z), (x * (W / 2 - 0.03), b, z)], 0.0028, wire) for x in (-1, 1)]
    for i in range(1, 18): x = -a + i * 2 * a / 18; tube('m', [(x, b, 0), (x, b, H / 2), (x, b, H - 0.08)], 0.0028, wire)
    for i in range(1, 16): y = -b + i * 2 * b / 16; [tube('m', [(q * (W / 2 - 0.03), y, 0), (q * (W / 2 - 0.03), y, H / 2), (q * (W / 2 - 0.03), y, H - 0.08)], 0.0028, wire) for q in (-1, 1)]
    for z in (0.52, 0.98): tube('rail', [(-a, b - 0.05, z), (0, b - 0.05, z), (a, b - 0.05, z)], 0.014, steel)
    box('lamp', (0.95, 0.05, 0.035), (0, b - 0.06, H - 0.12), glow, 0.01, 2)
    # what the scale shows stands behind the case, big enough to be read from outside
    box('panel', (0.92, 0.06, 0.31), (0, b - 0.10, 1.13), K.DARK, 0.014, 3); box('panel glass', (0.84, 0.008, 0.235), (0, b - 0.134, 1.13), K.GLASS, 0.004, 2)
    for x in (-0.3, 0.3): box('arm', (0.03, 0.05, 0.32), (x, b - 0.05, 1.13), steel, 0.004, 2)

def wall(P=3.0):
    """three floors of the shaft; the camera sees exactly the middle one, so its upper edge fits its lower edge"""
    concrete = surface('concrete', 'concrete_wall_007', P, tint=(0.72, 0.78, 0.86), bump=0.6); steel = mat('steel', (0.33, 0.35, 0.38), 0.45, 0.9); K.tex_wear(steel, scale=2.5); paint = mat('paint', (0.05, 0.09, 0.13), 0.5); pipe = mat('pipe', (0.30, 0.31, 0.32), 0.5, 0.6); glow = mat('glow', (1, 0.8, 0.5)); g = glow.node_tree.nodes['Principled BSDF']; g.inputs['Emission Color'].default_value = (1, 0.70, 0.36, 1); g.inputs['Emission Strength'].default_value = 12
    box('back', (9, 0.2, 5 * P), (0, 0.1, P / 2), concrete)
    for x in (-0.95, 0.95): box('rail', (0.09, 0.016, 5 * P), (x, -0.10, P / 2), steel, 0.002, 2); box('rail2', (0.018, 0.09, 5 * P), (x, -0.15, P / 2), steel, 0.002, 2)
    for x, r in ((-1.72, 0.032), (-1.62, 0.022), (1.9, 0.045), (-2.75, 0.05), (2.62, 0.03), (2.74, 0.03)): tube('pipe', [(x, -0.06, -2 * P), (x, -0.06, 0), (x, -0.06, P), (x, -0.06, 3 * P)], r, pipe)
    for k in range(-2, 4):
        z = k * P + 0.55
        box('beam', (9, 0.10, 0.20), (0, -0.05, z), paint, 0.006, 2); box('lip', (9, 0.14, 0.018), (0, -0.07, z + 0.10), paint, 0.004, 2); box('lip2', (9, 0.14, 0.018), (0, -0.07, z - 0.10), paint, 0.004, 2)
        for x in (-0.95, 0.95):
            box('clamp', (0.20, 0.05, 0.12), (x, -0.13, z), steel, 0.006, 2)
            for dx in (-0.07, 0.07): b = lathe('bolt', [(0.0, 0.022), (0.013, 0.022), (0.015, 0.018), (0.015, 0.0)], steel, 6, False); b.rotation_euler = (math.radians(90), 0, 0); b.location = (x + dx, -0.155, z)
        for x in (-1.45, 1.45):
            b = lathe('lamp', [(0.0, 0.075), (0.035, 0.07), (0.06, 0.045), (0.066, 0.0)], glow, 40); b.rotation_euler = (math.radians(90), 0, 0); b.location = (x, -0.02, k * P + 2.15)
            box('hood', (0.20, 0.05, 0.05), (x, -0.045, k * P + 2.245), paint, 0.01, 2); area((x, -0.45, k * P + 2.12), (x, 0.3, k * P + 1.7), 0.18, 7, (1, 0.76, 0.46))

if what == 'wall':
    hdri('studio_small_09', 0.10, 150); wall(); camera((0, -20, 1.5), (0, 0, 1.5), ortho=6.2)
else:
    K.paint(); hdri('studio_small_09', 0.22, 150); area((0, 0.05, 1.54), (0, 0, 0), 1.0, 34, (1, 0.95, 0.87), size_y=0.8); area((-1.4, -3.2, 2.0), (0, 0, 0.5), 1.0, 60, (0.82, 0.90, 1)); area((1.8, -2.6, 0.9), (0, 0, 0.5), 0.8, 22, (1, 0.88, 0.72))
    if what == 'cage': cage(); K.scale(display=False)
    else: K.case(0.11)
    camera((0, -6.0, 1.0), (0, 0, 1.0), 26.3)
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update()
    for nme, p in (('floor', (0, -0.65, 0)), ('eye', (0, 0, 2.02)), ('glass a', (-0.42, 0.482, 1.2475)), ('glass b', (0.42, 0.482, 1.0125)), ('case low', (0, -0.25, 0.122))):
        q = world_to_camera_view(s, s.camera, Vector(p)); print('at', nme, round(q.x, 4), round(1 - q.y, 4))
render('lift-' + what)
