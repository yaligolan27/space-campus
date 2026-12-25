"""Three spacecraft and the tanks of six engines, for the choice of an engine (chapter 2 of spaceeng, t6-choose): craft-moon, craft-dawn, craft-geo, ball-metal, ball-fibre, ball-motor.
python craft.py <moon|dawn|geo|metal|fibre|motor> <share of the full size> <samples> <threads>
Metres, z up, seen from so far away that a metre has the same length everywhere: a canvas may put them side by side at one scale. VIEW says how wide and how high each picture is.
The lunar module and Dawn are NASA's own models (science.nasa.gov/3d-resources/apollo-lunar-module and /dawn, public domain; FIG_IN/lm/lm.glb, FIG_IN/dawn/dawn.glb) with the materials of the real ones."""
from suit import pieces_of
from engine import *
VIEW = {   # from which side (degrees), how far above; the middle of the picture; metres across and up; pixels in a metre
    'moon': (-62, 7, (0, 0, 3.45), 9.7, 7.9, 100), 'dawn': (-22, 9, (0, 0, 0), 9.4, 5.4, 110), 'geo': (-114, 10, (0, 0, 0.1), 11.6, 7.0, 90),
    'metal': (-90, 7, (0, 0, 0), 2.24, 2.24, 230), 'fibre': (-90, 7, (0, 0, 0), 2.24, 2.24, 230), 'motor': (-90, 7, (0, 0, -0.62), 2.24, 3.50, 200)}

def crinkle(m, size, depth):
    """a blanket of thin foil: small creases that catch the light"""
    nt = m.node_tree; n = nt.nodes.new('ShaderNodeTexVoronoi'); n.inputs['Scale'].default_value = size; n.feature = 'SMOOTH_F1'; t = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(t.outputs['Object'], n.inputs['Vector'])
    b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = depth; b.inputs['Distance'].default_value = 0.03; nt.links.new(n.outputs['Distance'], b.inputs['Height']); nt.links.new(b.outputs[0], nt.nodes['Principled BSDF'].inputs['Normal']); return m
def cells(name, wide, high, color=(0.008, 0.015, 0.052), rough=0.34, flat='UV'):
    """solar cells under glass: dark blue, with thin silver lines between them; wide, high = metres of one cell; flat = 'xz': they lie in the plane of x and z"""
    m = mat(name, color, rough, 0.2, 0.25); nt = m.node_tree; b = nt.nodes.new('ShaderNodeTexBrick'); t = nt.nodes.new('ShaderNodeTexCoord'); p = nt.nodes['Principled BSDF']; b.offset = 0; b.squash = 1
    for k, v in (('Color1', (*color, 1)), ('Color2', (color[0] * 1.7, color[1] * 1.6, color[2] * 1.35, 1)), ('Mortar', (0.30, 0.31, 0.34, 1)), ('Scale', 1.0), ('Mortar Size', 0.010), ('Mortar Smooth', 0.1), ('Bias', 0), ('Brick Width', wide), ('Row Height', high)): b.inputs[k].default_value = v
    if flat == 'xz': x = nt.nodes.new('ShaderNodeSeparateXYZ'); y = nt.nodes.new('ShaderNodeCombineXYZ'); nt.links.new(t.outputs['Object'], x.inputs[0]); nt.links.new(x.outputs[0], y.inputs[0]); nt.links.new(x.outputs[2], y.inputs[1]); nt.links.new(y.outputs[0], b.inputs['Vector'])
    else: nt.links.new(t.outputs['UV'], b.inputs['Vector'])
    nt.links.new(b.outputs['Color'], p.inputs['Base Color']); return m
def sheet(name, at, u, v, m):
    """a flat plate: its middle, and half of its sides as two vectors; its picture is laid in metres"""
    c, u, v = (np.array(q, float) for q in (at, u, v)); me = bpy.data.meshes.new(name); me.from_pydata([tuple(c - u - v), tuple(c + u - v), tuple(c + u + v), tuple(c - u + v)], [], [(0, 1, 2, 3)]); me.update()
    a, b = 2 * np.linalg.norm(u), 2 * np.linalg.norm(v); uv = me.uv_layers.new(name='uv'); [setattr(uv.data[i], 'uv', q) for i, q in enumerate([(0, 0), (a, 0), (a, b), (0, b)])]
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); return o
def placed(path, k, look, up=0):
    """a model of NASA in metres, every part in the material that look names for it (or in its own)"""
    for i, c in enumerate(pieces_of(AS + path)):
        m = look(c); P = c['P'] * k + (0, 0, up)
        if m is None: continue
        me = bpy.data.meshes.new('v%d' % i); me.from_pydata(P.tolist(), [], c['F'].tolist()); me.materials.append(m); me.update()
        if c['uv'] is not None and len(me.loops) == len(c['uv']) * 3: me.uv_layers.new(name='uv').data.foreach_set('uv', np.asarray(c['uv'], float).ravel())
        o = bpy.data.objects.new(me.name, me); bpy.context.scene.collection.objects.link(o)
        if c['n'] > 40: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(35))

def moon():
    """the lunar module of Apollo: 7 m high, 9.4 m from foot to foot (the model stands in units of 1.46 m)"""
    FOIL = crinkle(mat('foil', (0.80, 0.50, 0.13), 0.30, 1), 3.2, 0.75); AMBER = crinkle(mat('amber', (0.60, 0.25, 0.05), 0.34, 1), 4, 0.6); SKIN = metal('skin', (0.56, 0.55, 0.52), 0.46, 0.10, (0.44, 0.43, 0.41), 1.4, 0.55); GREY = metal('grey', (0.42, 0.42, 0.42), 0.42, scale=2, metallic=0.6)
    DARK = mat('dark', (0.055, 0.055, 0.060), 0.46, 0.3); BLACK = crinkle(mat('black', (0.020, 0.020, 0.023), 0.42, 0.2, 0.2), 4, 0.4); WHITE = mat('white', (0.78, 0.78, 0.76), 0.5); BELL = metal('bell', (0.13, 0.12, 0.125), 0.36, 0.12, (0.20, 0.16, 0.13), 2)
    L = {'blinn1SG': FOIL, 'blinn4SG': SKIN, 'blinn3SG': SKIN, 'blinn5SG': BELL, 'blinn2SG': DARK, 'blinn6SG': BLACK, 'initialShadingGr': GREY, 'blinn9SG': AMBER, 'blinn7SG': WHITE, 'blinn10SG': GREY}
    placed('lm/lm.glb', 1.46, lambda c: L.get(c['mat'].name.split('.')[0], c['mat']), -0.10 * 1.46)
def dawn():
    """Dawn: a body of 1.6 m and two wings, 19.7 m from tip to tip"""
    BLACK = crinkle(mat('black', (0.030, 0.030, 0.035), 0.30, 0.3, 0.5), 9, 0.6); FOIL = crinkle(mat('foil', (0.83, 0.56, 0.20), 0.28, 1), 10, 0.5); SILVER = crinkle(mat('silver', (0.72, 0.73, 0.76), 0.26, 1), 9, 0.4); PLAIN = mat('plain0', (0.55, 0.56, 0.59), 0.40, 0.7); SUN = cells('cells', 0.33, 0.265, flat='xz')
    def look(c):
        n = c['mat'].name
        if n.startswith('plain') and c['n'] == 12: return None                    # a cube that marks the middle of the model
        return BLACK if 'krinkle' in n else FOIL if n == 'foil_gold' else SILVER if 'silver' in n else SUN if n == 'shiny_panel' else PLAIN if n.startswith('plain') else c['mat']
    placed('dawn/dawn.glb', 1, look)
def geo():
    """a satellite that relays television and telephone from the geostationary orbit: a body of 2.2 x 2.2 x 3.5 m, two folding dishes, two wings of three panels, 23 m from tip to tip"""
    FOIL = crinkle(mat('foil', (0.80, 0.55, 0.22), 0.28, 1), 5, 0.55); BLACK = crinkle(mat('black', (0.028, 0.028, 0.032), 0.34, 0.3, 0.4), 6, 0.5); MIRROR = cells('mirror', 0.16, 0.16, (0.50, 0.52, 0.56)); STRUT = mat('strut', (0.10, 0.10, 0.11), 0.45, 0.2, 0.3); WHITE = mat('white', (0.80, 0.80, 0.79), 0.42, 0, 0.2); SUN = cells('cells', 0.30, 0.24, (0.016, 0.032, 0.100)); BACK = mat('back', (0.055, 0.056, 0.062), 0.5, 0.1); STEEL = metal('steel', (0.60, 0.60, 0.62), 0.28); HORN = mat('horn', (0.62, 0.44, 0.20), 0.35, 1)
    a, h = 1.1, 1.75; box('body', (2 * a, 2 * a, 2 * h), (0, 0, 0), FOIL, 0.05)
    for s in (-1, 1): sheet('radiator', (0, s * (a + 0.012), 0), (a * 0.94, 0, 0), (0, 0, h * 0.95), MIRROR); box('frame', (2 * a + 0.05, 0.02, 2 * h + 0.03), (0, s * a, 0), STEEL, 0.006)
    box('deck', (2 * a * 0.98, 2 * a * 0.98, 0.05), (0, 0, h + 0.03), BLACK, 0.01)
    # the feeds of the dishes and a small dish on the side that faces the Earth
    for x, y, r, t in ((-0.62, 0.42, 0.17, 0.62), (-0.62, -0.42, 0.17, 0.62), (0.62, 0.42, 0.17, 0.62), (0.62, -0.42, 0.17, 0.62)): o = lathe('horn', [(0.05, 0), (0.06, t * 0.35), (r, t), (r - 0.012, t), (0.045, t * 0.35)], HORN, 48); o.location = (x, y, h + 0.05); o.rotation_euler = (0, -0.42 * math.copysign(1, x), 0)
    o = lathe('small', [(0.0, 0.0), (0.20, 0.025), (0.36, 0.085), (0.46, 0.14), (0.455, 0.15), (0.35, 0.10), (0.0, 0.02)], WHITE, 64); o.location = (0, 0, h + 0.42); tube('mast', [(0, 0, h), (0, 0, h + 0.44)], 0.035, STRUT); tube('feed', [(0, 0, h + 0.42), (0, 0, h + 0.72)], 0.012, STRUT)
    # two dishes of 2.6 m that opened on hinges, each turned to its horns
    for s in (-1, 1):
        R, f = 1.30, 1.9; pts = [(R * i / 24, (R * i / 24) ** 2 / 4 / f) for i in range(25)]; o = lathe('dish', pts + [(r, z - 0.03) for r, z in pts[::-1]], WHITE, 128); o.location = (s * (a + 1.42), 0, 0.10); o.rotation_euler = (0, -s * math.radians(28), 0)
        for y in (-0.5, 0.5): tube('arm', [(s * a, y, -h * 0.55), (s * (a + 0.6), y * 0.9, -h * 0.42), (s * (a + 1.30), y * 0.8, -0.10)], 0.030, STRUT)
    # the wings, turned to the Sun: a yoke and three panels of 3 x 2.5 m
    wide = np.array([math.cos(math.radians(62)), 0, math.sin(math.radians(62))]); out = np.cross(wide, (0, 1, 0)); out = out / np.linalg.norm(out)
    for s in (-1, 1):
        for q in (-1, 1): tube('yoke', [(0, s * a, 0), (0, s * (a + 0.5), 0), tuple(np.array([0, s * (a + 1.6), 0]) + wide * q * 0.95)], 0.032, STRUT)
        for k in range(3):
            y = s * (a + 1.65 + 3.0 * k + 1.47); c = np.array([0, y, 0]); sheet('cells', c + out * 0.02, (0, 1.45, 0), wide * 1.25, SUN); sheet('back', c - out * 0.02, (0, 1.45, 0), wide * 1.25, BACK)
            for q in (-1, 1): e = c + wide * 1.25 * q; tube('edge', [tuple(e + np.array([0, -1.45, 0])), tuple(e), tuple(e + np.array([0, 1.45, 0]))], 0.018, STEEL)
    # the engine that lifts it to its orbit, on the side that looks away from the Earth
    o = lathe('bell', [(0.05, 0), (0.09, -0.10), (0.20, -0.30), (0.28, -0.55), (0.27, -0.55), (0.19, -0.30), (0.08, -0.10)], metal('bell', (0.14, 0.13, 0.13), 0.35), 96); o.location = (0, 0, -h)

def ball(kind):
    """a tank: a ball with a radius of 1, a boss on each pole; metal = two halves welded together, fibre = carbon threads wound on it"""
    if kind == 'fibre':
        S = mat('fibre', (0.022, 0.023, 0.026), 0.26, 0, 0.7); nt = S.node_tree; p = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexCoord'); w = []
        for tilt in (38, -38):
            m = nt.nodes.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value = (0, math.radians(tilt), 0); nt.links.new(t.outputs['Object'], m.inputs['Vector']); v = nt.nodes.new('ShaderNodeTexWave'); v.bands_direction = 'Z'; v.inputs['Scale'].default_value = 5.2; v.inputs['Distortion'].default_value = 0.35; v.inputs['Detail'].default_value = 2; nt.links.new(m.outputs['Vector'], v.inputs['Vector']); w.append(v)
        x = nt.nodes.new('ShaderNodeMath'); x.operation = 'MULTIPLY'; nt.links.new(w[0].outputs['Fac'], x.inputs[0]); nt.links.new(w[1].outputs['Fac'], x.inputs[1]); r = nt.nodes.new('ShaderNodeMix'); r.data_type = 'RGBA'; r.inputs[6].default_value = (0.012, 0.013, 0.015, 1); r.inputs[7].default_value = (0.095, 0.100, 0.112, 1); nt.links.new(x.outputs[0], r.inputs[0]); nt.links.new(r.outputs[2], p.inputs['Base Color'])
        b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.35; b.inputs['Distance'].default_value = 0.02; nt.links.new(x.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
    else: S = metal('titanium', (0.60, 0.585, 0.57), 0.30, 0.10, (0.50, 0.485, 0.475), 2.2)
    M = metal('boss', (0.62, 0.62, 0.64), 0.26); lathe('ball', [(math.sin(a), -math.cos(a)) for a in np.linspace(0.002, math.pi - 0.002, 180)], S, 256)
    if kind == 'metal':
        W = metal('weld', (0.50, 0.46, 0.44), 0.38, 0.1, (0.38, 0.33, 0.33), 14); ring(0.985, 0, 0.034, 0.050, W)
        for z in (-0.62, 0.62): r = math.sqrt(1 - z * z); torus(r, z, 0.006, M)
        for k in range(8): a = math.pi * (k + 0.5) / 4; o = box('lug', (0.10, 0.12, 0.030), (1.05 * math.cos(a), 1.05 * math.sin(a), 0), M, 0.008); o.rotation_euler[2] = a
    for s in (-1, 1): lathe('boss', [(0, 1.075 * s), (0.075, 1.075 * s), (0.085, 1.06 * s), (0.085, 1.03 * s), (0.17, 1.012 * s), (0.18, 0.975 * s)], M, 96); bolts(0.13, 1.018 * s, 12, M, 0.014)
def motor():
    """a solid motor of a spacecraft: the case is the tank, and the nozzle is part of it"""
    S = metal('case', (0.56, 0.55, 0.54), 0.32, 0.10, (0.47, 0.455, 0.44), 2.2); M = metal('ring', (0.66, 0.66, 0.68), 0.24); N = mat('nozzle', (0.060, 0.050, 0.044), 0.55); E = mat('edge', (0.20, 0.145, 0.10), 0.6)
    lathe('ball', [(math.sin(a), -math.cos(a)) for a in np.linspace(0.36, math.pi - 0.002, 180)], S, 256); ring(0.985, 0, 0.085, 0.030, M); ring(0.985, 0.06, 0.030, 0.045, M); ring(0.985, -0.06, 0.030, 0.045, M)
    for i in range(40): a = 2 * math.pi * (i + 0.5) / 40; o = lathe('hole', [(0, 0.017), (0.014, 0.017), (0.014, -0.017), (0, -0.017)], N, 12, False); o.location = (1.045 * math.cos(a), 1.045 * math.sin(a), 0)
    lathe('collar', [(0.33, -0.93), (0.40, -0.935), (0.40, -0.985), (0.30, -1.0), (0.24, -1.03)], M, 128); bolts(0.37, -0.985, 24, M, 0.013)
    w = [(0.24, -1.02), (0.235, -1.06), (0.30, -1.20), (0.40, -1.42), (0.50, -1.72), (0.585, -2.06), (0.615, -2.22)]; lathe('nozzle', w + [(0.585, -2.22)] + [(r - 0.03, z) for r, z in w[:-1][::-1]], N, 160); ring(0.60, -2.20, 0.025, 0.045, E); ring(0.395, -1.44, 0.018, 0.04, E)
    lathe('igniter', [(0, 1.10), (0.06, 1.10), (0.07, 1.085), (0.07, 1.04), (0.15, 1.022), (0.16, 0.98)], M, 96); bolts(0.115, 1.03, 10, M, 0.012)

if __name__ == '__main__':
    what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); y, e, at0, wide, high, px = VIEW[what]
    s = clean(int(wide * px * u), int(high * px * u), n, True, th); s.view_settings.look = 'AgX - Medium High Contrast'; hdri('studio_small_09', 0.62, 200 + y + 90)
    {'moon': moon, 'dawn': dawn, 'geo': geo, 'metal': lambda: ball('metal'), 'fibre': lambda: ball('fibre'), 'motor': motor}[what]()
    y, e = math.radians(y), math.radians(e); to = np.array([math.cos(e) * math.cos(y), math.cos(e) * math.sin(y), math.sin(e)]); right = np.array([-math.sin(y), math.cos(y), 0]); high_ = np.cross(to, right)
    sun(tuple(to * 0.55 - right * 0.62 + high_ * 0.62), 3.2, 2, (1, 0.98, 0.95)); D = 60; camera(tuple(np.array(at0) + to * D), at0, ortho=max(wide, high))
    render(('craft-' if what in ('moon', 'dawn', 'geo') else 'ball-') + what)
