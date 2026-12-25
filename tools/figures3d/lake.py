"""A frozen lake seen from straight above, for the stone on a string (lake-ice.webp, lake-stone.webp).
python lake.py <ice|stone> <share of the full size> <samples> <threads>        The snow and the stone wear photographed surfaces of Poly Haven (CC0), kept in FIG_IN."""
from kit import *
from mathutils import noise
what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])

def black_ice():
    """clear dark ice with white cracks, bubbles that froze in it, and a little snow that the wind left"""
    m = mat('ice', (0.012, 0.045, 0.062), 0.10); nt = m.node_tree; N, link, p = nt.nodes, nt.links.new, nt.nodes['Principled BSDF']; tc = N.new('ShaderNodeTexCoord')
    def noise(scale, detail=4, rough=0.55, vec=None):
        t = N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = detail; t.inputs['Roughness'].default_value = rough; link(vec or tc.outputs['Object'], t.inputs['Vector']); return t
    def ramp(v, lo, hi, a=0.0, b=1.0):
        r = N.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHSTEP'; r.inputs[1].default_value = lo; r.inputs[2].default_value = hi; r.inputs[3].default_value = a; r.inputs[4].default_value = b; link(v, r.inputs[0]); return r.outputs[0]
    def mul(a, b):
        q = N.new('ShaderNodeMath'); q.operation = 'MULTIPLY'; link(a, q.inputs[0])
        if hasattr(b, 'links'): link(b, q.inputs[1])
        else: q.inputs[1].default_value = b
        return q.outputs[0]
    def bend(k, scale):
        w = noise(scale, 5); s = N.new('ShaderNodeVectorMath'); s.operation = 'SCALE'; s.inputs['Scale'].default_value = k; a = N.new('ShaderNodeVectorMath'); a.operation = 'ADD'; link(w.outputs['Color'], s.inputs[0]); link(tc.outputs['Object'], a.inputs[0]); link(s.outputs[0], a.inputs[1]); return a.outputs[0]
    def cracks(scale, width, k, wob, shift=0.0):
        v = N.new('ShaderNodeTexVoronoi'); v.feature = 'DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value = scale; o = N.new('ShaderNodeVectorMath'); o.operation = 'ADD'; o.inputs[1].default_value = (shift, shift * 0.6, 0); link(bend(k, wob), o.inputs[0]); link(o.outputs[0], v.inputs['Vector'])
        return mul(ramp(v.outputs['Distance'], 0.0, width, 1.0, 0.0), ramp(noise(scale * 1.7, 3).outputs[0], 0.40, 0.62))
    def layer(under, over, k):
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; link(k, x.inputs[0]); link(under, x.inputs[6]) if hasattr(under, 'links') else setattr(x.inputs[6], 'default_value', (*under, 1)); x.inputs[7].default_value = (*over, 1); return x.outputs[2]
    c = layer((0.010, 0.040, 0.056), (0.030, 0.115, 0.145), ramp(noise(0.55, 5).outputs[0], 0.35, 0.70))
    c = layer(c, (0.10, 0.26, 0.31), mul(cracks(0.9, 0.09, 0.35, 1.3, 0.05), 0.45))      # deep in the ice, soft
    c = layer(c, (0.50, 0.68, 0.74), mul(cracks(0.62, 0.011, 0.30, 1.6), 0.62)); c = layer(c, (0.42, 0.60, 0.67), mul(cracks(1.5, 0.010, 0.22, 2.4), 0.40)); c = layer(c, (0.34, 0.52, 0.60), mul(cracks(4.2, 0.012, 0.10, 5.0), 0.22))
    b = N.new('ShaderNodeTexVoronoi'); b.inputs['Scale'].default_value = 15; link(tc.outputs['Object'], b.inputs['Vector']); c = layer(c, (0.60, 0.76, 0.80), mul(mul(ramp(b.outputs['Distance'], 0.05, 0.12, 1.0, 0.0), ramp(noise(1.2, 2).outputs[0], 0.56, 0.66)), 0.55))
    snow = mul(ramp(noise(0.8, 12, 0.74).outputs[0], 0.58, 0.78), 0.22); c = layer(c, (0.72, 0.80, 0.84), snow)
    near = N.new('ShaderNodeAttribute'); near.attribute_name = 'near'; c = layer(c, (0.78, 0.85, 0.90), mul(ramp(near.outputs['Fac'], -0.42, 0.02), ramp(noise(7, 10, 0.78).outputs[0], 0.36, 0.70)))      # a thin dust before the snow begins
    link(c, p.inputs['Base Color']); link(ramp(noise(5, 6).outputs[0], 0.3, 0.8, 0.10, 0.30), p.inputs['Roughness'])
    return m

def sheet(name, m, W, D, n, z):
    """a sheet of n steps along its width; z(x, y) gives the height of every point, and what is kept beside it as `near`"""
    vs, fs, near, k = [], [], [], round(n * D / W)
    for j in range(k + 1):
        for i in range(n + 1): x, y = (i / n - 0.5) * W, (j / k - 0.5) * D; h, q = z(x, y); vs.append((x, y, h)); near.append(q)
    for j in range(k):
        for i in range(n): a = j * (n + 1) + i; fs.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); me.materials.append(m); me.attributes.new('near', 'FLOAT', 'POINT').data.foreach_set('value', near)
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o

def snow(x, y):
    """how high the snow lies here that the wind left at the edges; under 0 there is bare ice"""
    far = max(abs(x) / 3.1, abs(y) / 2.35); return 0.62 * (noise.fractal(Vector((x * 0.42 + 3.1, y * 0.42 - 1.7, 0.4)), 0.9, 2.1, 5) + 0.05) + 0.95 * (far - 0.98) + 0.05 * noise.noise(Vector((x * 5, y * 2.5, 2.0)))

def pebble(m, r=(0.066, 0.052, 0.034)):
    """a stone that a river made round, and a cord tied around it"""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=1); o = bpy.context.object
    def skin(d): return 1 + 0.17 * noise.noise(d * 1.1 + Vector((1.7, 0.2, 4.0))) + 0.05 * noise.noise(d * 2.7) + 0.010 * noise.fractal(d * 9, 0.8, 2, 4)
    for v in o.data.vertices: d = v.co.normalized(); k = skin(d); v.co = Vector((d.x * r[0], d.y * r[1], d.z * r[2])) * k
    for p in o.data.polygons: p.use_smooth = True
    o.data.materials.append(m); o.location = (0, 0, r[2]); cord = mat('cord', (0.80, 0.70, 0.52), 0.85)
    for x in (-0.0036, 0.0036):
        ring = []
        for i in range(40): a = 2 * math.pi * i / 40; d = Vector((x / r[0], math.cos(a), math.sin(a))).normalized(); k = skin(d) * 1.02; ring.append((d.x * r[0] * k, d.y * r[1] * k, d.z * r[2] * k + r[2]))
        tube('cord', ring, 0.0024, cord, True)
    return o

if what == 'ice':
    s = clean(int(1240 * u), int(940 * u), n, transparent=False, threads=th); hdri('studio_small_09', 0.55, 40); sheet('ice', black_ice(), 9, 7, 180, lambda x, y: (0, snow(x, y))); sheet('drifts', surface('snow', 'snow_02', 2.0, (1.25, 1.31, 1.40), 0.8, bump=0.6), 9, 7, 420, lambda x, y: ((lambda h: 0.10 * h if h < 0 else 0.30 * h / (0.6 + h))(snow(x, y)), 0)); sun((-0.75, 0.75, 0.55), 3.4, 3, (1, 0.96, 0.90)); camera((0, 0, 9), (0, 0, 0), ortho=6.2)
else:
    s = clean(int(420 * u), int(420 * u), n, transparent=True, threads=th); hdri('studio_small_09', 0.4, 40); pebble(surface('granite', 'rock_surface', 0.35, (1.3, 1.22, 1.10), 0.55, bump=0.3)); sun((-0.75, 0.75, 0.75), 4.2, 4, (1, 0.96, 0.90)); camera((0, 0, 2), (0, 0, 0), ortho=0.168)
render('lake-' + what)
