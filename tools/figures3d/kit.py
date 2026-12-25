"""What the pictures of tools/figures3d share: a clean scene, light from a photographed place, materials, simple bodies, a camera, a render.
It needs Blender as a Python library (see README.md). FIG_IN = the folder of what was downloaded, FIG_OUT = where the pictures go."""
import bpy, math, sys, os, time
from mathutils import Vector, Matrix
AS = os.path.join(os.environ.get('FIG_IN', '/tmp/figures/in'), ''); OUT = os.path.join(os.environ.get('FIG_OUT', '/tmp/figures/out'), '')

def clean(w=1000, h=800, samples=64, transparent=True, threads=4):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    c.device = 'CPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.03; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
    c.max_bounces = 8; c.caustics_reflective = False; c.caustics_refractive = False
    s.render.threads_mode = 'FIXED'; s.render.threads = threads
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.film_transparent = transparent
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'None'
    w_ = bpy.data.worlds.new('w'); s.world = w_; w_.use_nodes = True
    return s

def hdri(name, strength=1.0, turn=0, back=None):
    """light from a photographed place; back = a plain colour that the camera sees instead of it"""
    s = bpy.context.scene; nt = s.world.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputWorld'); b = nt.nodes.new('ShaderNodeBackground'); e = nt.nodes.new('ShaderNodeTexEnvironment'); m = nt.nodes.new('ShaderNodeMapping'); t = nt.nodes.new('ShaderNodeTexCoord')
    e.image = bpy.data.images.load(name if name.startswith('/') else AS + name + '_1k.hdr'); m.inputs['Rotation'].default_value[2] = math.radians(turn); b.inputs['Strength'].default_value = strength
    nt.links.new(t.outputs['Generated'], m.inputs['Vector']); nt.links.new(m.outputs['Vector'], e.inputs['Vector']); nt.links.new(e.outputs['Color'], b.inputs['Color'])
    if back is None: nt.links.new(b.outputs[0], o.inputs[0]); return
    lp = nt.nodes.new('ShaderNodeLightPath'); mx = nt.nodes.new('ShaderNodeMixShader'); b2 = nt.nodes.new('ShaderNodeBackground'); b2.inputs['Color'].default_value = (*back, 1)
    nt.links.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); nt.links.new(b.outputs[0], mx.inputs[1]); nt.links.new(b2.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0])

def mat(name, color=(0.8, 0.8, 0.8), rough=0.5, metal=0.0, coat=0.0, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (*color, 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    if coat: p.inputs['Coat Weight'].default_value = coat; p.inputs['Coat Roughness'].default_value = 0.08
    for k, v in kw.items(): p.inputs[k.replace('_', ' ')].default_value = v
    return m

def surface(name, folder, size=1.0, tint=None, rough=None, metal=0.0, bump=0.4):
    """a photographed surface of Poly Haven, laid on every body as if it were cut from one big piece; size = metres of one tile"""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; p = nt.nodes['Principled BSDF']; p.inputs['Metallic'].default_value = metal
    tc = nt.nodes.new('ShaderNodeTexCoord'); e = bpy.data.objects.get('world0') or bpy.data.objects.new('world0', None); tc.object = e; mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = [1 / size] * 3; nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])
    def img(f, plain=True):
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{AS}{folder}/{f}.jpg'); t.projection = 'BOX'; t.projection_blend = 0.1; nt.links.new(mp.outputs['Vector'], t.inputs['Vector'])
        if plain: t.image.colorspace_settings.name = 'Non-Color'
        return t.outputs['Color']
    c = img('color', False)
    if tint:
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; mx.inputs[7].default_value = (*tint, 1); nt.links.new(c, mx.inputs[6]); c = mx.outputs[2]
    nt.links.new(c, p.inputs['Base Color'])
    if rough is None: nt.links.new(img('rough'), p.inputs['Roughness'])
    else: p.inputs['Roughness'].default_value = rough
    b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = 0.02; nt.links.new(img('height'), b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
    return m

def lathe(name, pts, m=None, n=96, smooth=True, bevel=None):
    """a profile of (radius, height) turned about z"""
    vs, fs = [], []
    for i in range(n):
        a = 2 * math.pi * i / n
        for r, z in pts: vs.append((r * math.cos(a), r * math.sin(a), z))
    k = len(pts)
    for i in range(n):
        j = (i + 1) % n
        for q in range(k - 1): fs.append((i * k + q, j * k + q, j * k + q + 1, i * k + q + 1))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); me.validate()
    if smooth:
        for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    return o

def tube(name, pts, r, m=None, cyclic=False):
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 8; c.use_fill_caps = True; c.resolution_u = 16
    s = c.splines.new('NURBS'); s.points.add(len(pts) - 1)
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    s.use_endpoint_u = True; s.order_u = 4; s.use_cyclic_u = cyclic
    o = bpy.data.objects.new(name, c); bpy.context.scene.collection.objects.link(o)
    if m: c.materials.append(m)
    return o

def box(name, size, at=(0, 0, 0), m=None, bevel=0.0, seg=3):
    x, y, z = (v / 2 for v in size); vs = [(a * x, b * y, c * z) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    fs = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); o = bpy.data.objects.new(name, me); o.location = at; bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg
        for p in me.polygons: p.use_smooth = True
        o.modifiers.new('n', 'WEIGHTED_NORMAL')
    return o

def plane(name, sx, sy, at=(0, 0, 0), m=None):
    me = bpy.data.meshes.new(name); me.from_pydata([(-sx / 2, -sy / 2, 0), (sx / 2, -sy / 2, 0), (sx / 2, sy / 2, 0), (-sx / 2, sy / 2, 0)], [], [(0, 1, 2, 3)]); me.update()
    uv = me.uv_layers.new(name='uv'); [setattr(uv.data[i], 'uv', q) for i, q in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]
    o = bpy.data.objects.new(name, me); o.location = at; bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    return o

def camera(eye, at, fov=30, ortho=None, up=None):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o
    f = (Vector(at) - Vector(eye)).normalized(); u = Vector(up or ((0, 1, 0) if abs(f.z) > 0.999 else (0, 0, 1))); r = f.cross(u).normalized(); u = r.cross(f)
    o.matrix_world = Matrix(((r.x, u.x, -f.x, eye[0]), (r.y, u.y, -f.y, eye[1]), (r.z, u.z, -f.z, eye[2]), (0, 0, 0, 1)))
    s = bpy.context.scene
    if ortho: c.type = 'ORTHO'; c.ortho_scale = ortho
    else: c.sensor_fit = 'VERTICAL'; c.angle_y = math.radians(fov)       # fov = the height of the picture, as in Sat3.camera
    c.clip_start = 0.01; c.clip_end = 500
    return o

def sun(direction, strength=3, angle=0.53, color=(1, 1, 1)):
    """light that comes from this direction (a vector from the scene to the sun)"""
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = strength; l.angle = math.radians(angle); l.color = color
    o = bpy.data.objects.new('sun', l); bpy.context.scene.collection.objects.link(o); o.rotation_euler = Vector(direction).to_track_quat('Z', 'Y').to_euler(); return o

def area(at, to, size, power, color=(1, 1, 1), size_y=None):
    l = bpy.data.lights.new('area', 'AREA'); l.energy = power; l.size = size; l.color = color
    if size_y: l.shape = 'RECTANGLE'; l.size_y = size_y
    o = bpy.data.objects.new('area', l); bpy.context.scene.collection.objects.link(o); o.location = at; o.rotation_euler = (Vector(at) - Vector(to)).to_track_quat('Z', 'Y').to_euler(); return o

def model(name):
    """the parts of a model of Poly Haven (CC0), joined under one empty object"""
    f = f'{AS}{name}/{name}.blend'
    with bpy.data.libraries.load(f) as (a, b): b.objects = a.objects
    root = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(root)
    for o in b.objects:
        if o and o.type == 'MESH':
            bpy.context.scene.collection.objects.link(o)
            if o.parent is None: o.parent = root
    for im in bpy.data.images:
        if im.filepath.startswith('//'): im.filepath = f'{AS}{name}/' + im.filepath[2:].replace('\\', '/')
    return root

def size_of(root):
    bpy.context.view_layer.update(); lo = [1e9] * 3; hi = [-1e9] * 3
    for o in root.children_recursive if hasattr(root, 'children_recursive') else [root]:
        if o.type != 'MESH': continue
        for c in o.bound_box:
            p = o.matrix_world @ Vector(c)
            for i in range(3): lo[i] = min(lo[i], p[i]); hi[i] = max(hi[i], p[i])
    return lo, hi

def render(name):
    s = bpy.context.scene; s.render.filepath = OUT + name + '.png'; t = time.time(); bpy.ops.render.render(write_still=True); print(f'== {name} {time.time() - t:.0f} s', flush=True)
