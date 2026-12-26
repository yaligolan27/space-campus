"""A solar cell at work: the cell in bright light, a box that sets its voltage, and a small lamp that gets all of its power (cell-bench.webp, cell-lamp.webp, cell-wire.webp).
python bench.py <dark | lit> <share of the full size> <samples> <threads>, both of them, then: python bench.py pack
dark = the lamp is off; lit = the lamp shines. pack writes the first as it is, and what the lamp adds to it as a second picture on black: laid over the first
with 'lighter' it lights the lamp, the table and the box together. The third is the wire that glows inside the lamp, alone: a square of 160 points of the full size
around it, that the drawing colours by its heat. The places of the display, the knob, the wires and the lamp are printed (shares of the picture).
One unit is ten centimetres, z up, the camera looks along +y. The bulb is lightbulb_01 of Poly Haven (CC0)."""
from kit import *
import json
import numpy as np
from bpy_extras.object_utils import world_to_camera_view
W, H = 1680, 1040; LAMP = (0.7502, 0.4371)      # the lamp's wire in the picture, as spots() prints it
WIRES = {'in': [(-0.62, -0.52, 0.16), (-0.82, -0.40, 0.03), (-0.92, -0.10, 0.022), (-0.84, 0.18, 0.022), (-0.62, 0.30, 0.05), (-0.38, 0.32, 0.13)],
         'out': [(0.46, 0.32, 0.13), (0.62, 0.30, 0.05), (0.76, 0.20, 0.022), (0.82, 0.02, 0.022), (0.80, -0.14, 0.03), (0.78, -0.24, 0.05)]}

def table():
    """a bench for optics: black metal with a grid of threaded holes, 25 mm apart"""
    m = mat('table', (0.055, 0.058, 0.066), 0.40, 0.25); nt = m.node_tree; p = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexCoord'); x = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(t.outputs['Object'], x.inputs[0])
    def op(k, a, b=None):
        n = nt.nodes.new('ShaderNodeMath'); n.operation = k
        for i, v in enumerate((a, b)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: nt.links.new(v, n.inputs[i])
        return n.outputs[0]
    q = [op('SUBTRACT', op('FRACT', op('ADD', op('DIVIDE', x.outputs[i], 0.25), 40.5)), 0.5) for i in (0, 1)]; r = op('SQRT', op('ADD', op('POWER', q[0], 2), op('POWER', q[1], 2)))
    c = nt.nodes.new('ShaderNodeValToRGB'); e = c.color_ramp.elements; e[0].position = 0.118; e[0].color = (0.002, 0.002, 0.002, 1); e[1].position = 0.128; e[1].color = (0.20, 0.205, 0.22, 1); a = e.new(0.158); a.color = (0.16, 0.165, 0.18, 1); b = e.new(0.170); b.color = (0.055, 0.058, 0.066, 1)
    nt.links.new(r, c.inputs[0]); nt.links.new(c.outputs[0], p.inputs['Base Color'])
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3.0; n.inputs['Detail'].default_value = 6; k = nt.nodes.new('ShaderNodeMapRange'); k.inputs[3].default_value = 0.30; k.inputs[4].default_value = 0.52; nt.links.new(n.outputs[0], k.inputs[0]); nt.links.new(k.outputs[0], p.inputs['Roughness'])
    plane('table', 30, 14, (0, 4.5, 0), m)

def cell():
    """a triple junction cell of 4 x 8 cm with two cut corners, on a plate that leans toward the light"""
    from PIL import Image, ImageDraw
    w, h = 1600, 800; im = Image.new('RGB', (w, h), (10, 22, 66)); d = ImageDraw.Draw(im)
    for i in range(1, 40): d.line([(i * w / 40, 26), (i * w / 40, h)], fill=(150, 158, 176), width=3)
    d.rectangle([0, 14, w, 40], fill=(196, 202, 214))
    for x in (0.2, 0.5, 0.8): d.rectangle([x * w - 45, 0, x * w + 45, 60], fill=(214, 218, 226))
    im.save(OUT + 'cell.png'); m = mat('cell', (1, 1, 1), 0.24, 0.35, 1.0); t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(OUT + 'cell.png'); m.node_tree.links.new(t.outputs[0], m.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
    a, b, c = 0.40, 0.20, 0.075; q = [(-a, -b), (a, -b), (a, b - c), (a - c, b), (-a + c, b), (-a, b - c)]
    me = bpy.data.meshes.new('cell'); me.from_pydata([(x, y, 0) for x, y in q], [], [tuple(range(6))]); me.update(); uv = me.uv_layers.new(name='uv'); [setattr(uv.data[i], 'uv', ((x + a) / 2 / a, (b - y) / 2 / b)) for i, (x, y) in enumerate(q)]
    o = bpy.data.objects.new('cell', me); me.materials.append(m); bpy.context.scene.collection.objects.link(o)
    grey = mat('plate', (0.10, 0.104, 0.115), 0.45, 0.6); e = bpy.data.objects.new('stand', None); bpy.context.scene.collection.objects.link(e); e.location = (-0.47, -0.72, 0.23); e.rotation_euler = (math.radians(44), 0, math.radians(-10))
    o.location = (0, 0, 0.0135); p = box('plate', (0.94, 0.50, 0.024), (0, 0, 0), grey, 0.006); o.parent = e; p.parent = e
    for s in (-1, 1): k = box('foot', (0.03, 0.34, 0.03), (s * 0.3, 0.16, -0.16), grey, 0.005); k.rotation_euler = (math.radians(-100), 0, 0); k.parent = e
    return e

def case():
    """the box: a leaning front with a display and a knob. It stands between the cell and the lamp"""
    at = (0.05, 0.40, 0); prof = [(-0.33, 0.02), (-0.33, 0.09), (-0.12, 0.53), (0.30, 0.53), (0.30, 0.02)]; L = 0.46
    vs = [(s * L, y, z) for s in (-1, 1) for y, z in prof]; n = len(prof); fs = [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    me = bpy.data.meshes.new('case'); me.from_pydata(vs, [], fs); me.update(); o = bpy.data.objects.new('case', me); bpy.context.scene.collection.objects.link(o); o.location = at; me.materials.append(mat('case', (0.44, 0.45, 0.47), 0.38, 0.25, 0.2))
    b = o.modifiers.new('b', 'BEVEL'); b.width = 0.022; b.segments = 4; o.modifiers.new('n', 'WEIGHTED_NORMAL')
    for p in me.polygons: p.use_smooth = True
    e = bpy.data.objects.new('front', None); bpy.context.scene.collection.objects.link(e); lean = math.atan2(0.21, 0.44); e.location = (at[0], at[1] - 0.225, at[2] + 0.31); e.rotation_euler = (math.pi / 2 - lean, 0, 0)       # x to the right, y up the front, z out of it
    rim = mat('rim', (0.05, 0.052, 0.058), 0.45); glass = mat('glass', (0.004, 0.006, 0.008), 0.08, 0, 1.0); knob = mat('knob', (0.035, 0.036, 0.04), 0.35, 0, 0.3); steel = mat('steel', (0.7, 0.71, 0.73), 0.25, 1.0); q = []
    q.append(box('bezel', (0.56, 0.34, 0.02), (-0.13, 0, 0.004), rim, 0.012)); q.append(box('window', (0.51, 0.29, 0.012), (-0.13, 0, 0.0125), glass, 0.004))
    k = lathe('skirt', [(0, 0), (0.108, 0), (0.108, 0.012), (0.090, 0.022), (0.086, 0.085), (0.078, 0.094), (0, 0.094)], knob, 96); k.location = (0.295, 0, 0.004); q.append(k)
    k = lathe('cap', [(0, 0.0965), (0.064, 0.0965), (0.066, 0.094)], steel, 96); k.location = (0.295, 0, 0.004); q.append(k)
    for i in q: i.parent = e
    for x in (-0.36, 0.36):
        for y in (0.04, 0.38): f = lathe('leg', [(0, 0), (0.035, 0), (0.035, 0.03), (0, 0.03)], rim, 24); f.location = (at[0] + x, at[1] - 0.24 + y, 0)
    return e

def lamp(on):
    at = (0.86, -0.36, 0); z = 0.88; r = model('lightbulb_01'); r.scale = [10 * z] * 3; r.location = (at[0], at[1], 0.17); r.rotation_euler = (0, 0, math.radians(25))
    white = mat('china', (0.86, 0.85, 0.82), 0.22, 0, 0.8); o = lathe('holder', [(0, 0), (0.30, 0), (0.305, 0.012), (0.29, 0.05), (0.20, 0.075), (0.175, 0.10), (0.170, 0.20), (0.160, 0.212), (0.140, 0.212), (0.135, 0.19), (0.135, 0.06), (0, 0.06)], white, 128); o.location = at
    f = Vector((at[0], at[1], 0.17 + 0.047 * 10 * z))
    g = bpy.data.materials['lightbulb_01_glass']; b = bpy.data.materials['lightbulb_01_base'].node_tree.nodes['Principled BSDF']; b.inputs['Emission Strength'].default_value = 160 if on else 0
    for m in (g, bpy.data.materials['lightbulb_01_base']): m.use_transparent_shadow = True
    for o in r.children_recursive: o.visible_shadow = not on        # the light of the lamp itself goes through its glass
    if on: l = bpy.data.lights.new('fire', 'POINT'); l.energy = 13; l.color = (1.0, 0.70, 0.38); l.shadow_soft_size = 0.05; k = bpy.data.objects.new('fire', l); bpy.context.scene.collection.objects.link(k); k.location = f; k.visible_camera = k.visible_transmission = False      # its light is seen on the glass and on the table, and it is not seen itself: what glows is the wire
    return f

def spots(front, light):
    s = bpy.context.scene; bpy.context.view_layer.update(); c = s.camera
    def at(p): q = world_to_camera_view(s, c, Vector(p)); return [round(q.x, 4), round(1 - q.y, 4)]
    M = front.matrix_world; out = {'display': [at(M @ Vector((-0.13 + a * 0.255, b * 0.145, 0.019))) for a, b in ((-1, 1), (1, 1), (1, -1), (-1, -1))], 'knob': at(M @ Vector((0.295, 0, 0.1005))), 'knobX': at(M @ Vector((0.295 + 0.064, 0, 0.1005))), 'knobY': at(M @ Vector((0.295, 0.064, 0.1005))), 'lamp': at(light)}
    for k in WIRES:
        for j, col in enumerate(('red', 'black')):
            o = bpy.data.objects[f'{k}-{col}'].evaluated_get(bpy.context.evaluated_depsgraph_get()); sp = bpy.data.objects[f'{k}-{col}'].data.splines[0]
            pts = np.array([p.co[:3] for p in sp.points]); u = np.linspace(0, 1, 25); out[f'{k}-{col}'] = [at(Vector(nurbs(pts, t))) for t in u]
    print('SPOTS', json.dumps(out))

def nurbs(P, t, k=4):
    """a point of the tube: the same curve as in kit.tube (order 4, it begins and ends at its end points)"""
    n = len(P); U = np.concatenate([np.zeros(k - 1), np.linspace(0, 1, n - k + 2), np.ones(k - 1)]); t = min(max(t, 0), 1 - 1e-9); N = [1.0 if U[i] <= t < U[i + 1] else 0.0 for i in range(n + k - 1)]
    for d in range(1, k): N = [(0 if U[i + d] == U[i] else (t - U[i]) / (U[i + d] - U[i]) * N[i]) + (0 if U[i + d + 1] == U[i + 1] else (U[i + d + 1] - t) / (U[i + d + 1] - U[i + 1]) * N[i + 1]) for i in range(len(N) - 1)]
    return sum(N[i] * P[i] for i in range(n))

def pack():
    from PIL import Image, ImageFilter
    a, b = (np.asarray(Image.open(OUT + n + '.png').convert('RGB')).astype(np.float32) for n in ('bench-dark', 'bench-lit')); h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w]; x = x / w * 2 - 1; y = y / h * 2 - 1
    soft = lambda v: np.clip(v, 0, 1) ** 2 * (3 - 2 * np.clip(v, 0, 1)); edge = (soft((1 - np.abs(x)) / 0.16) * soft((1 - np.abs(y)) / 0.16))[..., None]      # the picture ends in black on every side
    add = np.clip(b - a, 0, 255); im = Image.fromarray(np.uint8(add)); far = sum(np.asarray(im.point(lambda v: max(0, v - 120) * 2).filter(ImageFilter.GaussianBlur(r * w / 1680))).astype(np.float32) * k for r, k in ((12, 0.30), (40, 0.30), (110, 0.28)))
    to = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../campus/assets/ground/')
    cx, cy = round(LAMP[0] * w), round(LAMP[1] * h); wire = np.clip((b.min(2)[cy - 80:cy + 80, cx - 80:cx + 80] - 232) / 18, 0, 1); yy, xx = np.mgrid[-80:80, -80:80]; wire *= (yy < 14) & (xx > -46)       # the wire is the only thing there that is wholly white
    m = Image.fromarray(np.uint8(wire * 255)); wire = np.clip(sum(np.asarray(m.filter(ImageFilter.GaussianBlur(r))).astype(np.float32) * k for r, k in ((0.8, 1.0), (5, 0.55), (15, 0.75))), 0, 255); wire *= soft((78 - np.hypot(yy, xx)) / 30)
    for n, p, q, z in (('cell-bench', a * edge, 86, (1260, 780)), ('cell-lamp', np.clip(add + far, 0, 255) * edge, 84, (1260, 780)), ('cell-wire', np.repeat(wire[..., None], 3, 2), 90, (120, 120))):
        Image.fromarray(np.uint8(p)).resize(z, Image.LANCZOS).save(to + n + '.webp', 'WEBP', quality=q, method=6); print(n, os.path.getsize(to + n + '.webp') // 1024, 'KB')

if __name__ == '__main__':
    if sys.argv[1] == 'pack': pack(); sys.exit()
    on, u = sys.argv[1] == 'lit', float(sys.argv[2]); s = clean(round(W * u), round(H * u), int(sys.argv[3]), False, int(sys.argv[4])); s.view_settings.look = 'AgX - Medium High Contrast'
    hdri('studio_small_09', 0.16, 200, (0, 0, 0)); area((-2.75, -1.75, 3.1), (-0.3, -0.3, 0.1), 0.42, 330, (1.0, 0.98, 0.94))
    table(); cell(); f = case(); p = lamp(on)
    red, black = mat('red', (0.62, 0.02, 0.02), 0.35, 0, 0.4), mat('black', (0.018, 0.018, 0.02), 0.35, 0, 0.4)
    for k, q in WIRES.items():
        for j, m in ((0, red), (1, black)): tube(f'{k}-{m.name}', [(x, y - 0.075 * j, z) for x, y, z in q], 0.019, m)
    e = math.radians(31); at = Vector((0.06, -0.08, 0.27)); d = 7.4; camera(at + Vector((0, -d * math.cos(e), d * math.sin(e))), at, 16.1); spots(f, p); render('bench-lit' if on else 'bench-dark')
