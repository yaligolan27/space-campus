"""The ground that a radar meets, cut open along the plane of its beam: a calm lake, damp sand, pebbles, ploughed soil, and a house in a paved yard. The top edge of the cut is the true profile of
the bumps, so the waves that a drawing lays over it are to the same scale. python echo.py <lake|sand|stones|soil|house> <share> <samples> <threads>"""
import sys
from kit import *
import numpy as np
from PIL import Image, ImageFilter
what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
k = 10.0 if what == 'house' else 1.0                         # the yard is ten times larger than the other pieces of ground, seen from ten times as far
W, H = 1500, 700; s = clean(int(W * u), int(H * u), n, threads=th); hdri('kloofendal_48d_partly_cloudy_puresky', 0.55, 60)
sun((-0.62, -0.5, 0.75), 2.6, 1.0, (1, 0.96, 0.9))
if what == 'lake':                                           # a calm lake mirrors a clean blue sky
    nt = s.world.node_tree; nt.nodes.clear(); o_ = nt.nodes.new('ShaderNodeOutputWorld'); b_ = nt.nodes.new('ShaderNodeBackground'); tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); cr = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'], sp.inputs[0]); nt.links.new(sp.outputs[2], cr.inputs[0]); nt.links.new(cr.outputs[0], b_.inputs[0]); nt.links.new(b_.outputs[0], o_.inputs[0])
    e = cr.color_ramp.elements; e[0].position = 0.0; e[0].color = (0.012, 0.05, 0.055, 1); e[1].position = 1; e[1].color = (0.03, 0.10, 0.28, 1); q = e.new(0.035); q.color = (0.02, 0.07, 0.075, 1); q = e.new(0.05); q.color = (0.20, 0.38, 0.62, 1); q = e.new(0.35); q.color = (0.07, 0.20, 0.44, 1)
EYE, AT, FOV = (0.16 * k, -2.6 * k, 0.22 * k), (0.16 * k, 0, 0.06 * k), 20

def photo(name, folder, tile, rough=None, bump=0.6, tint=None, dist=0.01, spec=0.08):
    """a photographed surface laid by its own coordinates (uv in metres)"""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; p = nt.nodes['Principled BSDF']; uv = nt.nodes.new('ShaderNodeUVMap'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / tile, 1 / tile, 1); nt.links.new(uv.outputs[0], mp.inputs['Vector'])
    def img(f, data):
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{AS}{folder}/{f}.jpg'); nt.links.new(mp.outputs[0], t.inputs[0])
        if data: t.image.colorspace_settings.name = 'Non-Color'
        return t.outputs[0]
    p.inputs['Specular IOR Level'].default_value = spec; c = img('color', False)
    if tint: mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; mx.inputs[7].default_value = (*tint, 1); nt.links.new(c, mx.inputs[6]); c = mx.outputs[2]
    nt.links.new(c, p.inputs['Base Color'])
    if rough is None: nt.links.new(img('rough', True), p.inputs['Roughness'])
    else: p.inputs['Roughness'].default_value = rough
    if bump: b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = dist; nt.links.new(img('height', True), b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
    return m

def heights(folder, tile, g, soft=0):
    """the bumps of the photographed surface: from their low places to their high ones there are g metres"""
    im = Image.open(f'{AS}{folder}/height.jpg').convert('L'); a = np.asarray(im, float)
    if soft: a = 0.86 * np.asarray(im.filter(ImageFilter.GaussianBlur(soft)), float) + 0.14 * np.asarray(im.filter(ImageFilter.GaussianBlur(1.2)), float)
    lo, hi = np.percentile(a, 3), np.percentile(a, 97); a = (a - (lo + hi) / 2) / (hi - lo) * g; h, w = a.shape
    def f(x, y):
        px, py = (x / tile) % 1 * w, (1 - (y / tile) % 1) * h; x0, y0 = np.floor(px).astype(int), np.floor(py).astype(int); fx, fy = px - x0, py - y0
        g_ = lambda i, j: a[j % h, i % w]
        return (g_(x0, y0) * (1 - fx) + g_(x0 + 1, y0) * fx) * (1 - fy) + (g_(x0, y0 + 1) * (1 - fx) + g_(x0 + 1, y0 + 1) * fx) * fy
    return f

def back(first, last, grow=1.011):
    out = [0.0]; d = first
    while out[-1] < last: out.append(out[-1] + d); d *= grow
    return np.array(out)

def sheet(name, xs, ys, z, m):
    X, Y = np.meshgrid(xs, ys); X = EYE[0] + (X - EYE[0]) * (1 - Y / EYE[1]); Z = z(X, Y); nx, ny = len(xs), len(ys); V = np.stack([X, Y, Z], -1).reshape(-1, 3); i = np.arange((nx - 1) * (ny - 1)); r, c = i // (nx - 1), i % (nx - 1); a = r * nx + c; F = np.stack([a, a + 1, a + nx + 1, a + nx], 1)
    me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, 4)); me.polygons.foreach_set('loop_total', np.full(len(F), 4))
    me.update(); me.uv_layers.new(name='uv').data.foreach_set('uv', V[F.ravel()][:, :2].ravel()); me.polygons.foreach_set('use_smooth', [True] * len(F)); me.materials.append(m); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o

def cut(xs, z, depth, m):
    """the face of the cut, from the profile down"""
    top = z(xs, np.zeros_like(xs)); N = len(xs); V = [(x, 0, t) for x, t in zip(xs, top)] + [(x, 0, -depth) for x in xs]; F = [(N + i, N + i + 1, i + 1, i) for i in range(N - 1)]
    me = bpy.data.meshes.new('cut'); me.from_pydata(V, [], F); me.update(); q = me.uv_layers.new(name='uv')
    for l in me.loops: v = me.vertices[l.vertex_index].co; q.data[l.index].uv = (v.x, v.z)
    me.materials.append(m); o = bpy.data.objects.new('cut', me); bpy.context.scene.collection.objects.link(o); return o

flat = lambda x, y: np.zeros_like(x)
if what in ('sand', 'stones', 'soil'):
    folder, tile, g = {'sand': ('damp_sand', 0.9, 0.004), 'stones': ('ganges_river_pebbles', 0.55, 0.013), 'soil': ('farm_soil', 1.25, 0.045)}[what]
    M = photo('top', folder, tile, None, 0.8, {'sand': (1, 0.95, 0.88), 'stones': (0.74, 0.74, 0.76), 'soil': (1.15, 1.0, 0.86)}[what], dist=0.004); z = heights(folder, tile, g, 9 if what == 'soil' else 0); st = 0.003
    sheet('top', np.arange(-1.3, 1.6, st), back(st, 60), z, M)
    cut(np.arange(-1.7, 2.0, st / 2), z, 0.7, photo('soil', 'excavated_soil_wall', 1.3, 0.9, 1.0, {'sand': (0.95, 0.85, 0.75), 'stones': (0.62, 0.58, 0.55), 'soil': (0.62, 0.50, 0.42)}[what], 0.03))
elif what == 'lake':
    r = np.random.default_rng(3); w = [(r.uniform(4, 26), r.uniform(0, 2 * math.pi), r.uniform(0, 6)) for _ in range(26)]
    def z(x, y): return sum(np.sin(q * (x * math.cos(a) + y * math.sin(a)) + p) / q for q, a, p in w) * 0.0022
    top = mat('water', (0.012, 0.05, 0.07), 0.015, 0.0, 0.0, IOR=1.33); D = 0.34; X0, X1 = -1.3, 1.6
    sheet('near', np.linspace(X0, X1, 900), back(0.004, 60), z, top)
    # the face of the cut: water behind glass, lighter near the surface
    m = bpy.data.materials.new('face'); m.use_nodes = True; nt = m.node_tree; p = nt.nodes['Principled BSDF']; uv = nt.nodes.new('ShaderNodeUVMap'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(uv.outputs[0], sep.inputs[0]); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -D; mr.inputs[2].default_value = 0; nt.links.new(sep.outputs[1], mr.inputs[0])
    r_ = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(mr.outputs[0], r_.inputs[0]); e = r_.color_ramp.elements; e[0].position = 0; e[0].color = (0.006, 0.035, 0.06, 1); e[1].position = 1; e[1].color = (0.05, 0.27, 0.33, 1); q = e.new(0.75); q.color = (0.016, 0.115, 0.165, 1); q = e.new(0.97); q.color = (0.035, 0.20, 0.26, 1)
    nt.links.new(r_.outputs[0], p.inputs['Base Color']); nt.links.new(r_.outputs[0], p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = 0.55; p.inputs['Roughness'].default_value = 0.25
    cut(np.linspace(X0, X1, 900), z, D + 0.05, m)
    hz = heights('damp_sand', 0.9, 0.012); M = photo('bed', 'damp_sand', 0.9, 0.9, 0.8, (0.9, 0.95, 0.9)); o = cut(np.linspace(X0, X1, 900), lambda x, y: hz(x, y) + 0.02 * np.sin(x * 2.3) - D, 1.0, photo('soil', 'excavated_soil_wall', 1.3, 0.9, 1.0, (0.75, 0.68, 0.6), 0.03)); o.location.y = -0.01
else:
    z = heights('asphalt_02', 5.0, 0.012); A = photo('yard', 'asphalt_02', 5.0, None, 0.5, dist=0.02); sheet('near', np.linspace(-13, 16, 900), back(0.05, 45), z, A); cut(np.linspace(-17, 20, 900), z, 7, photo('soil', 'excavated_soil_wall', 9, 0.9, 1.0, (0.55, 0.47, 0.42), 0.2))
    WALL = photo('wall', 'white_plaster_02', 4.0, 0.85, 0.4, (1.0, 0.93, 0.82), 0.02); ROOF = photo('roof', 'clay_roof_tiles_03', 2.6, None, 1.0, None, 0.05); WOOD = mat('wood', (0.16, 0.085, 0.045), 0.5); FR = mat('frame', (0.86, 0.85, 0.82), 0.45); GL = mat('glass', (0.02, 0.03, 0.045), 0.04, 0.0, 1.0); ST = photo('base', 'concrete_wall_007', 2.0, 0.9, 0.6, (0.62, 0.6, 0.58), 0.02)
    x0, x1, y0, y1, h = 0.0, 7.0, 0.02, 6.0, 5.1
    def face(name, P, m, uv):
        me = bpy.data.meshes.new(name); me.from_pydata(P, [], [tuple(range(len(P)))]); me.update(); q = me.uv_layers.new(name='uv')
        for l in me.loops: q.data[l.index].uv = uv[l.vertex_index]
        me.materials.append(m); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o
    face('front', [(x0, y0, 0), (x1, y0, 0), (x1, y0, h), (x0, y0, h)], WALL, [(0, 0), (7, 0), (7, h), (0, h)]); top = h + 2.3; ym = (y0 + y1) / 2
    face('side', [(x0, y1, 0), (x0, y0, 0), (x0, y0, h), (x0, ym, top), (x0, y1, h)], WALL, [(0, 0), (6, 0), (6, h), (3, top), (0, h)]); face('side2', [(x1, y0, 0), (x1, y1, 0), (x1, y1, h), (x1, ym, top), (x1, y0, h)], WALL, [(0, 0), (6, 0), (6, h), (3, top), (0, h)])
    ov = 0.45; sl = (top - h) / (ym - y0)
    for d in (0, 1):
        ya, yb = (y0 - ov, ym) if d == 0 else (y1 + ov, ym); za = h - ov * sl; L_ = math.hypot(ym - y0 + ov, top - za)
        for dz, m in ((0.12, ROOF), (0.0, WOOD)): face('roof', [(x0 - ov, ya, za + dz), (x1 + ov, ya, za + dz), (x1 + ov, yb, top + dz), (x0 - ov, yb, top + dz)], m, [(0, 0), (x1 - x0 + 2 * ov, 0), (x1 - x0 + 2 * ov, L_), (0, L_)])
        box('gutter', (x1 - x0 + 2 * ov, 0.12, 0.16), ((x0 + x1) / 2, ya, za + 0.05), WOOD, 0.03)
    for x in (x0 - ov, x1 + ov):
        for ya, yb in ((y0 - ov, ym), (y1 + ov, ym)): tube('verge', [(x, ya, h - ov * sl + 0.07), (x, (ya + yb) / 2, (h - ov * sl + top) / 2 + 0.07), (x, yb, top + 0.07)], 0.07, WOOD)
    box('ridge', (x1 - x0 + 2 * ov, 0.26, 0.14), ((x0 + x1) / 2, ym, top + 0.16), mat('ridge', (0.42, 0.13, 0.06), 0.8), 0.06)
    box('chimney', (0.7, 0.7, 1.5), (x1 - 1.7, ym + 0.6, top + 0.35), ST, 0.03); box('cap', (0.9, 0.9, 0.12), (x1 - 1.7, ym + 0.6, top + 1.12), FR, 0.02)
    face('base', [(x0 - 0.05, y0 - 0.05, 0), (x1 + 0.05, y0 - 0.05, 0), (x1 + 0.05, y0 - 0.05, 0.55), (x0 - 0.05, y0 - 0.05, 0.55)], ST, [(0, 0), (7, 0), (7, 0.55), (0, 0.55)]); face('base2', [(x0 - 0.05, y1, 0), (x0 - 0.05, y0 - 0.05, 0), (x0 - 0.05, y0 - 0.05, 0.55), (x0 - 0.05, y1, 0.55)], ST, [(0, 0), (6, 0), (6, 0.55), (0, 0.55)])
    def window(x, z0, w, hh):
        box('glass', (w, 0.02, hh), (x, y0 - 0.01, z0 + hh / 2), GL)
        for dx in (-w / 2, 0, w / 2): box('bar', (0.075 if dx else 0.05, 0.09, hh + 0.08), (x + dx, y0 - 0.04, z0 + hh / 2), FR, 0.01)
        for dz in (0, hh * 0.62, hh): box('bar', (w + 0.08, 0.09, 0.05 if dz == hh * 0.62 else 0.075), (x, y0 - 0.04, z0 + dz), FR, 0.01)
        box('sill', (w + 0.36, 0.24, 0.07), (x, y0 - 0.10, z0 - 0.07), ST, 0.015)
        for sgn in (-1, 1):
            box('shutter', (w * 0.5, 0.05, hh + 0.06), (x + sgn * (w * 0.76 + 0.02), y0 - 0.04, z0 + hh / 2), mat('green', (0.055, 0.16, 0.13), 0.55), 0.012)
            for j in range(9): box('slat', (w * 0.4, 0.03, 0.05), (x + sgn * (w * 0.76 + 0.02), y0 - 0.075, z0 + hh * (0.08 + 0.105 * j)), mat('green2', (0.08, 0.22, 0.18), 0.55), 0.008)
    for x in (1.6, 5.4): window(x, 3.0, 0.95, 1.35)
    window(1.6, 0.95, 0.95, 1.3); window(5.4, 0.95, 0.95, 1.3)
    box('door', (1.0, 0.06, 2.15), (3.5, y0 - 0.06, 1.08), WOOD, 0.02)
    for dx in (-0.24, 0.24):
        for zz, hh in ((0.6, 0.7), (1.52, 0.75)): box('panel', (0.34, 0.05, hh), (3.5 + dx, y0 - 0.095, zz), WOOD, 0.02)
    for dx in (-0.55, 0.55): box('post', (0.12, 0.12, 2.3), (3.5 + dx, y0 - 0.08, 1.15), FR, 0.015)
    box('lintel', (1.3, 0.14, 0.14), (3.5, y0 - 0.08, 2.28), FR, 0.015); box('step', (1.6, 0.7, 0.16), (3.5, y0 - 0.0, 0.08), ST, 0.02); box('canopy', (1.7, 0.9, 0.08), (3.5, y0 - 0.0, 2.55), WOOD, 0.02)
if what == 'house':                                          # its roof stands above the frame of the others: 300 more rows on top (and under, cut off afterwards)
    s.render.resolution_y = int(1300 * u); FOV = 2 * math.degrees(math.atan(math.tan(math.radians(FOV / 2)) * 1300 / 700))
c = camera(EYE, AT, FOV); c.data.clip_end = 5000; render('echo-' + what)
if what == 'house': a = Image.open(OUT + 'echo-house.png'); a.crop((0, 0, a.width, round(a.height * 1000 / 1300))).save(OUT + 'echo-house.png')
