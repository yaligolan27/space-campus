"""NASA's model of Voyager (science.nasa.gov/3d-resources/voyager-probe-a, public domain; FIG_IN/voyager/voyager.glb), in metres, in the materials of the
real spacecraft, seen from the side of its golden record: voyager.png. Two things in the model are only hinted at and are drawn here at their real size: the
three generators at the end of their boom, and the two antennas of ten metres. It prints where the parts of the spacecraft stand in the picture.
python voyager.py <samples> [talks]: talks = its dish looks to the right, toward the Earth: voyager-talks.png"""
from suit import *
from bpy_extras.object_utils import world_to_camera_view

TALKS = sys.argv[2:] == ['talks']
WIDE, TALL, M = (6.6, 5.6, 36.6) if TALKS else (9.7, 5.5, 36.6)                 # metres across the picture, and from the units of the model to metres (its dish is 3.66 m)
clean(1640, round(1640 * TALL / WIDE), int((sys.argv[1:] or [96])[0]), True, 4)
hdri('studio_small_09', 0.55, 200)
if TALKS: sun((0.40, 0.30, 1), 2.5, 0.8); sun((0.8, 0.5, -0.5), 0.8, 4, (0.75, 0.85, 1))       # the Sun stands behind the Earth, so it shines into the dish
else: sun((0.75, 0.35, 0.75), 3.4, 2); sun((0.2, -0.9, 0.25), 0.9, 4, (0.75, 0.85, 1))

def crinkle(m, size, depth):
    nt = m.node_tree; n = nt.nodes.new('ShaderNodeTexVoronoi'); n.inputs['Scale'].default_value = size; n.feature = 'SMOOTH_F1'; t = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(t.outputs['Object'], n.inputs['Vector'])
    b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = depth; b.inputs['Distance'].default_value = 0.03; nt.links.new(n.outputs['Distance'], b.inputs['Height']); nt.links.new(b.outputs[0], nt.nodes['Principled BSDF'].inputs['Normal']); return m
def fade(m, axis, whole, gone):
    """a long thing that leaves the picture melts away before its edge: it is whole at one place along x, y or z, and gone at the other"""
    nt = m.node_tree; o = nt.nodes['Material Output']; g = nt.nodes.new('ShaderNodeNewGeometry'); x = nt.nodes.new('ShaderNodeSeparateXYZ'); r = nt.nodes.new('ShaderNodeMapRange'); q = nt.nodes.new('ShaderNodeMixShader'); c = nt.nodes.new('ShaderNodeBsdfTransparent')
    r.inputs['From Min'].default_value = gone; r.inputs['From Max'].default_value = whole; nt.links.new(g.outputs['Position'], x.inputs[0]); nt.links.new(x.outputs[axis], r.inputs['Value']); nt.links.new(r.outputs[0], q.inputs[0])
    nt.links.new(c.outputs[0], q.inputs[1]); nt.links.new(nt.nodes['Principled BSDF'].outputs[0], q.inputs[2]); nt.links.new(q.outputs[0], o.inputs['Surface']); return m
BLANKET = crinkle(mat('blanket', (0.030, 0.031, 0.036), 0.34, 0.25, 0.4), 9, 0.55); FOIL = crinkle(mat('foil', (0.83, 0.56, 0.22), 0.30, 1), 11, 0.5); GOLD = mat('gold', (0.95, 0.68, 0.28), 0.36, 0.8)
WHITE = mat('white', (0.80, 0.80, 0.78), 0.55); GREY = mat('grey', (0.42, 0.44, 0.47), 0.45, 0.6); STRUT = mat('strut', (0.60, 0.62, 0.65), 0.38, 0.8); TRUSS = fade(mat('truss', (0.72, 0.62, 0.42), 0.5), 1, *((-1.6, -2.7) if TALKS else (-4.3, -5.15))); ROD = fade(mat('rod', (0.66, 0.68, 0.71), 0.38, 0.8), 2, *((-0.1, -0.62) if TALKS else (-1.0, -1.7))); DARK = mat('dark', (0.060, 0.063, 0.070), 0.42, 0.6)
LOOK = {'VoyagerBase': BLANKET, 'VoyagerDish': WHITE, 'VoyagerDishGold': GOLD, 'VoyagerDishRods': STRUT, 'VoyagerDiskEmblem': GOLD, 'VoyagerMidTriangle': FOIL, 'VoyagerRing': GREY, 'VoyagerDetailGold': TRUSS, 'VoyagerWhiteDetail-sm': WHITE, 'VoyagerGreyDetail': GREY, 'VoyagerGreyDetail-sm': DARK,
        'VoyagerSilverDetail': STRUT, 'VoyagerSilverDetail-sm': STRUT, 'VoyagerBronzeDetail': STRUT, 'VoyagerBronzeDetail-sm': FOIL, 'Default.003': GREY}
for i, c in enumerate(pieces_of(AS + 'voyager/voyager.glb')):
    P = c['P'] * M; lo, hi = P.min(0), P.max(0); name = c['mat'].name
    if hi[1] < -2.44 and hi[2] < 0.22 or hi[1] < -1.27 and name == 'VoyagerBronzeDetail' and hi[2] < 0.3: continue         # the stand-ins of the generators and of the long antennas
    m = LOOK.get(name, GREY)
    if name.startswith('VoyagerBronzeDetail') and lo[1] > 1.0 and lo[2] > 0.3: m = BLANKET if c['n'] > 11 and np.prod(hi - lo) > 0.01 else FOIL      # the instruments on their boom
    me = bpy.data.meshes.new('v%d' % i); me.from_pydata(P.tolist(), [], c['F'].tolist()); me.materials.append(m); me.update(); o = bpy.data.objects.new(me.name, me); bpy.context.scene.collection.objects.link(o)
    if c['n'] > 40: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(35))

# the model has a hole in the middle of its dish: a white plate closes it
lathe('plug', [(0, 0.790), (0.25, 0.803), (0.52, 0.850)], WHITE, 96)

# the generators: three in a row, each 58 cm long and 40 cm across its six fins, on the boom that carries them
SHELL = mat('shell', (0.13, 0.135, 0.15), 0.42, 0.7); CAP = mat('cap', (0.55, 0.57, 0.61), 0.35, 0.9); Y0, Z0, LONG = -2.42, -0.07, 0.585
def along(o): o.matrix_world = Matrix.Translation((0, 0, Z0)) @ Matrix.Rotation(math.radians(90), 4, 'X') @ o.matrix_world; return o      # its own z runs outwards, along -y
for k in range(3):
    a = -Y0 + k * (LONG + 0.03); along(lathe('g%d' % k, [(0, a), (0.115, a), (0.135, a + 0.03), (0.135, a + LONG - 0.03), (0.115, a + LONG), (0, a + LONG)], SHELL, 64, True))
    for e in (a + 0.012, a + LONG - 0.052): along(lathe('r%d' % k, [(0.128, e), (0.150, e), (0.150, e + 0.04), (0.128, e + 0.04)], CAP, 64, False))
    for f in range(6): o = box('f', (0.075, 0.012, LONG - 0.10), (0, 0, 0), SHELL, 0.002); o.matrix_world = Matrix.Rotation(math.radians(60 * f + 30), 4, 'Z') @ Matrix.Translation((0.165, 0, a + LONG / 2)); along(o)
along(lathe('end', [(0, -Y0 + 3 * (LONG + 0.03)), (0.10, -Y0 + 3 * (LONG + 0.03)), (0.05, -Y0 + 3 * (LONG + 0.03) + 0.07), (0, -Y0 + 3 * (LONG + 0.03) + 0.07)], CAP, 48))
# the two antennas, ten metres each, at a right angle to one another
for s in (-1, 1):
    d = Vector((0.7071 * s, -0.585, -0.397)); b = Vector((0.05 * s, -1.28, 0.24)); tube('w%d' % s, [b + d * t for t in (0, 3.3, 6.6, 10)], 0.013, ROD)

AT = (0, -0.42, 0.46); D = 30; e, y = math.radians(13), math.radians(-14)
if TALKS: AT = (0.1, 0, 0.35); q = Vector((0.42, 0.72, 0.55)).normalized() * D; camera(Vector(AT) + q, AT, 2 * math.degrees(math.atan(TALL / 2 / D)), up=(1, 0, 0))
else: camera((AT[0] + D * math.cos(e) * math.cos(y), AT[1] + D * math.cos(e) * math.sin(y), AT[2] + D * math.sin(e)), AT, 2 * math.degrees(math.atan(TALL / 2 / D)))
bpy.context.view_layer.update(); s = bpy.context.scene
for n, p in dict(gen=(0, -3.3, Z0), genA=(0, -2.5, Z0), genB=(0, -4.2, Z0), mag=(0, -4.6, 2.9), ant=(1.6, -2.6, -0.65), ant2=(-1.6, -2.6, -0.65), platform=(0.2, 3.35, 0.1), boom=(0, 2.35, 1.5), dish=(0, 0, 1.2), feed=(0, 0, 1.86), axis=(0, 0, 4), record=(1.25, 0, 0.03)).items():
    q = world_to_camera_view(s, s.camera, Vector(p)); print('AT', n, round(q.x, 4), round(1 - q.y, 4))
render('voyager-talks' if TALKS else 'voyager')
