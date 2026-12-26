"""The case and its scale of case.py on the top of a mast that stands at the South Pole and rises into space (mast-top.webp, and mast-snow.webp: the same on the snow, before the mast rises).
python mast.py <top|snow> <pixels in one unit> <samples> <threads>
The camera stands in front of the platform and above it, and looks down: the mast goes straight down under it, to the point where the Earth is drawn by the
demonstration (t1-g-altitude). One unit = the tangent of 45 degrees from the axis of the camera; the demonstration lays the picture by the same numbers (AXIS, BOX)."""
from kit import *
import case as K
from case import case, scale, tex_wear
AXIS = -52.0                                   # the camera looks this much under the horizon
EYE = (0.0, -1.76, 1.84)
BOX = {'top': (-0.40, 0.40, 0.46, -0.80), 'snow': (-0.92, 0.92, 0.80, -0.72)}               # left, right, top, foot of a picture, in units
SUN = (-0.72, -0.45, 0.367)                    # 23.4 degrees over the horizon: the Sun of December at the South Pole

def bars(name, L, m):
    """many straight tubes in one mesh: L = [(from, to, radius)]"""
    vs, fs, n = [], [], 10
    for a, b, r in L:
        a, b = Vector(a), Vector(b); d = (b - a).normalized(); u = d.cross(Vector((0.3, 0.7, 0.64))).normalized(); v = d.cross(u); k = len(vs)
        for p in (a, b):
            for i in range(n): t = 2 * math.pi * i / n; vs.append(p + u * math.cos(t) * r + v * math.sin(t) * r)
        for i in range(n): j = (i + 1) % n; fs.append((k + i, k + j, k + n + j, k + n + i))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); return o

def platform(steel, dark):
    """a grating in a frame"""
    W, D, Y = 1.16, 1.10, -0.10
    for y in (-D / 2, D / 2): box('frame', (W + 0.05, 0.05, 0.09), (0, Y + y, -0.045), steel, 0.006, 2)
    for x in (-W / 2, W / 2): box('frame', (0.05, D, 0.09), (x, Y, -0.045), steel, 0.006, 2)
    for i in range(39): box('bar', (0.005, D, 0.03), (-W / 2 + W * (i + 0.5) / 39, Y, -0.015), steel)
    bars('rods', [((-W / 2, Y - D / 2 + D * (i + 0.5) / 10, -0.004), (W / 2, Y - D / 2 + D * (i + 0.5) / 10, -0.004), 0.004) for i in range(10)], steel)

GLASS = (0.72, 0.20)                           # the display: larger than the one of case.py, and turned to the camera
AT, TILT = Vector((0, -0.50, 0.13)), math.radians(-50)
def display():
    turn = Matrix.Rotation(TILT, 3, 'X'); n = turn @ Vector((0, -1, 0))
    for nme, size, at, m, bev in (('unit', (GLASS[0] + 0.08, 0.05, GLASS[1] + 0.07), AT, K.DARK, 0.014), ('glass', (GLASS[0], 0.008, GLASS[1]), AT + n * 0.0245, K.GLASS, 0.003)):
        o = box(nme, size, at, m, bev, 4); o.rotation_euler[0] = TILT
    for x in (-0.28, 0.28): bars('foot', [((x, -0.47, 0.0), (x, -0.47, 0.12), 0.016)], K.STEEL)
def on_glass(x, z):
    """a point of the display, in shares of it from its middle"""
    turn = Matrix.Rotation(TILT, 3, 'X'); return AT + turn @ Vector((x * GLASS[0], -0.0285, z * GLASS[1]))

def mast(steel, bays=260, a=0.80, b=0.70, h=0.92):
    """four legs with bars across, bay under bay; far down only the legs are left"""
    X, Y = a / 2, b / 2; C = [(-X, -Y), (X, -Y), (X, Y), (-X, Y)]; L = []; z0 = -0.09
    for x, y in C: L.append(((x, y, z0), (x, y, z0 - bays * h), 0.034)); L.append(((x, y, z0 - bays * h), (x, y, -6000), 0.034))
    for k in range(bays):
        z = z0 - k * h
        for i in range(4):
            p, q = C[i], C[(i + 1) % 4]; L.append(((*p, z - h), (*q, z - h), 0.02)); L.append((((*p, z) if k % 2 else (*q, z)), ((*q, z - h) if k % 2 else (*p, z - h)), 0.017))
    return bars('mast', L, steel)

def light_from_below(nt):
    tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); r = nt.nodes.new('ShaderNodeMapRange'); bg = nt.nodes['Background']
    r.inputs[1].default_value = -0.25; r.inputs[2].default_value = 0.05; r.inputs[3].default_value = 0.55; r.inputs[4].default_value = 0.012
    nt.links.new(tc.outputs['Generated'], sp.inputs[0]); nt.links.new(sp.outputs[2], r.inputs[0]); nt.links.new(r.outputs[0], bg.inputs['Strength']); bg.inputs['Color'].default_value = (0.80, 0.90, 1.0, 1)

def snow():
    """the ice of the Pole: low waves that the wind has cut, all in one direction, with a fine grain on them"""
    from mathutils import noise
    m = mat('snow', (0.90, 0.94, 0.98), 0.62); nt = m.node_tree; tc, ns, bp = nt.nodes.new('ShaderNodeTexCoord'), nt.nodes.new('ShaderNodeTexNoise'), nt.nodes.new('ShaderNodeBump')
    ns.inputs['Scale'].default_value = 70; ns.inputs['Detail'].default_value = 6; bp.inputs['Strength'].default_value = 0.35; bp.inputs['Distance'].default_value = 0.01
    nt.links.new(tc.outputs['Object'], ns.inputs['Vector']); nt.links.new(ns.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], nt.nodes['Principled BSDF'].inputs['Normal'])
    n, vs, fs = 420, [], []
    for j in range(n + 1):
        for i in range(n + 1):
            x, y = -5.5 + 11 * i / n, -2.4 + 11 * j / n; u, v = x * 0.86 + y * 0.5, -x * 0.5 + y * 0.86; q = noise.noise(Vector((u * 0.35, v * 1.1, 3.1)))
            h = 0.10 * q + 0.055 * (1 - abs(2 * noise.noise(Vector((u * 0.8, v * 2.9, 9.7))))) + 0.016 * noise.noise(Vector((u * 2.6, v * 9.0, 1.3))); d = math.hypot(max(0, abs(x) - 0.5), max(0, abs(y + 0.05) - 0.62)); vs.append((x, y, h * min(1, d / 0.8) - 0.004))
    for j in range(n):
        for i in range(n): k = j * (n + 1) + i; fs.append((k, k + 1, k + n + 2, k + n + 1))
    me = bpy.data.meshes.new('snow'); me.from_pydata(vs, [], fs); me.update()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new('snow', me); bpy.context.scene.collection.objects.link(o); me.materials.append(m)

if __name__ == '__main__':
    what, k, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
    l, r_, t, f = BOX[what]; T = 0.85; s = clean(int(round((r_ - l) * k)), int(round(2 * T * k)), n, transparent=what == 'top', threads=th)
    K.paint(); STEEL = mat('mast', (0.60, 0.62, 0.65), 0.42, 0.85); tex_wear(STEEL, scale=4)
    # the light: the Sun, and the white ice far below, which lights everything from under it; on the ground, the blue sky
    if what == 'snow': b = s.world.node_tree.nodes['Background']; b.inputs['Color'].default_value = (0.42, 0.62, 1.0, 1); b.inputs['Strength'].default_value = 0.62
    else: light_from_below(s.world.node_tree)
    sun(SUN, 6.4, 0.53)
    scale(False); case(0.11); display()
    if what == 'top': platform(STEEL, K.DARK); mast(STEEL)
    else: snow()
    a = math.radians(AXIS); camera(EYE, (0, EYE[1] + math.cos(a), EYE[2] + math.sin(a)), 2 * math.degrees(math.atan(T)))
    bpy.context.scene.camera.data.clip_end = 20000
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); cam = bpy.context.scene.camera
    for nme, p in (('glass left foot', on_glass(-0.5, -0.5)), ('glass right foot', on_glass(0.5, -0.5)), ('glass left top', on_glass(-0.5, 0.5)), ('glass right top', on_glass(0.5, 0.5)), ('case top', Vector((0, 0.25, 0.64))), ('nadir', Vector((0, EYE[1], -1e6)))):
        q = world_to_camera_view(s, cam, p); print('at', nme, 'x', round((q.x - 0.5) * (r_ - l), 4), 'y', round((q.y - 0.5) * 2 * T, 4))
    render('mast-' + what)
    from PIL import Image      # what is over and under the box is cut away
    i = Image.open(OUT + 'mast-' + what + '.png'); i.crop((0, round((T - t) * k), i.width, round((T - f) * k))).save(OUT + 'mast-' + what + '.png')
