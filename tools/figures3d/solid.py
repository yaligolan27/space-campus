"""A solid motor that was cut across, seen from its front: the steel case with its bolts, and the block of propellant in it. The hole of the block is not here: a demonstration cuts it, in every shape and at every moment of the burn (solid-motor.webp, made by atlas.py out of the parts).
python solid.py <part or all> <share of the full size> <samples> <threads>
The inside of the case has a radius of 1. z is up, the axis of the motor runs to the camera."""
from engine import *
PX = 260                                                         # pixels in a unit
# what each picture holds: left, right, bottom, top
PART = {'ring': (-1.17, 1.17, -1.17, 1.17), 'face': (-1.02, 1.02, -1.02, 1.02)}

def turned(*things):
    for o in things: o.rotation_euler = (math.pi / 2, 0, 0)      # what was turned around z now looks at the camera
def steel(name, color, rough, stain, groove=0.0):
    """turned steel: thin rings that the lathe left, and a shine that is not the same everywhere"""
    m = metal(name, color, rough, 0.10, stain, 3.0); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord'); le = nt.nodes.new('ShaderNodeVectorMath'); le.operation = 'LENGTH'; fl = nt.nodes.new('ShaderNodeVectorMath'); fl.operation = 'MULTIPLY'; fl.inputs[1].default_value = (1, 1, 0); nt.links.new(tc.outputs['Object'], fl.inputs[0]); nt.links.new(fl.outputs[0], le.inputs[0])
    no = nt.nodes.new('ShaderNodeTexNoise'); no.noise_dimensions = '1D'; no.inputs['Scale'].default_value = 110; no.inputs['Detail'].default_value = 5; nt.links.new(le.outputs['Value'], no.inputs['W']); b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = groove; b.inputs['Distance'].default_value = 0.01; nt.links.new(no.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal']); return m

def ring_part():
    STEEL = steel('steel', (0.56, 0.55, 0.54), 0.27, (0.42, 0.38, 0.34), 0.22); EDGE = steel('edge', (0.70, 0.69, 0.68), 0.20, (0.56, 0.54, 0.52), 0.1); RUBBER = mat('rubber', (0.018, 0.017, 0.017), 0.7); BOLT = metal('bolt', (0.42, 0.40, 0.38), 0.24, stain=(0.25, 0.20, 0.17), scale=14); DARK = mat('dark', (0.02, 0.02, 0.022), 0.6)
    turned(lathe('case', [(1.0, -0.5), (1.0, 0.030), (1.006, 0.036), (1.030, 0.036), (1.036, 0.030), (1.036, 0.0)], EDGE, 256), lathe('groove', [(1.036, 0.002), (1.044, 0.002)], DARK, 256, False),
        lathe('flange', [(1.044, 0.0), (1.044, 0.014), (1.050, 0.020), (1.130, 0.020), (1.140, 0.010), (1.140, -0.06), (1.10, -0.09), (1.06, -0.30)], STEEL, 256), lathe('liner', [(0.978, 0.012), (0.984, 0.020), (1.0, 0.020)], RUBBER, 256))
    n = 44
    for i in range(n):
        a = 2 * math.pi * (i + 0.5) / n; x, z = 1.090 * math.cos(a), 1.090 * math.sin(a)
        for prof, m, seg in (([(0, 0.027), (0.030, 0.027), (0.032, 0.025), (0.032, 0.020)], EDGE, 32), ([(0, 0.052), (0.013, 0.052), (0.021, 0.047), (0.022, 0.026)], BOLT, 6), ([(0, 0.0535), (0.009, 0.0535), (0.009, 0.050)], DARK, 6)):
            o = lathe('bolt', prof, m, seg, seg > 6); o.location = (x, 0, z); o.rotation_euler = (math.pi / 2, a * 1.7 * i, 0) if seg == 6 else (math.pi / 2, 0, 0)

def face_part():
    """rubber that is full of fine powder: grey and brown, a little shine of aluminium, the marks of the tool that evened it"""
    m = mat('fuel', (0.20, 0.165, 0.145), 0.62); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord')
    def noise(scale, detail=4, dist=0.0):
        t = nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = detail; t.inputs['Distortion'].default_value = dist; nt.links.new(tc.outputs['Object'], t.inputs['Vector']); return t.outputs[0]
    def rng(src, a, b, c, d): r = nt.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value, r.inputs[2].default_value, r.inputs[3].default_value, r.inputs[4].default_value = a, b, c, d; nt.links.new(src, r.inputs[0]); return r.outputs[0]
    def mix(f, a, b):
        x = nt.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; nt.links.new(f, x.inputs[0])
        for s, v in ((6, a), (7, b)):
            if isinstance(v, tuple): x.inputs[s].default_value = (*v, 1)
            else: nt.links.new(v, x.inputs[s])
        return x.outputs[2]
    c = mix(rng(noise(2.6, 6, 0.6), 0.35, 0.68, 0, 1), (0.150, 0.122, 0.106), (0.265, 0.220, 0.192)); c = mix(rng(noise(46, 2), 0.60, 0.72, 0, 0.55), c, (0.42, 0.38, 0.35)); c = mix(rng(noise(30, 3), 0.62, 0.74, 0, 0.6), c, (0.055, 0.045, 0.040)); nt.links.new(c, p.inputs['Base Color'])
    b1 = nt.nodes.new('ShaderNodeBump'); b1.inputs['Strength'].default_value = 0.5; b1.inputs['Distance'].default_value = 0.012; nt.links.new(noise(38, 5), b1.inputs['Height']); b2 = nt.nodes.new('ShaderNodeBump'); b2.inputs['Strength'].default_value = 0.35; b2.inputs['Distance'].default_value = 0.05; nt.links.new(noise(3.2, 3, 0.4), b2.inputs['Height']); nt.links.new(b1.outputs[0], b2.inputs['Normal']); nt.links.new(b2.outputs[0], p.inputs['Normal'])
    turned(lathe('face', [(0, 0), (0.5, 0), (1.01, 0)], m, 256, False))

def part(name):
    ring_part() if name == 'ring' else face_part()
    k = 1.7 if name == 'ring' else 1.0; area((-2.2, -2.6, 3.0), (0, 0, 0), 1.6, 150 * k, (1, 0.96, 0.90)); area((3.0, -1.8, -1.6), (0, 0, 0), 2.0, 34 * k, (0.72, 0.84, 1))
    camera((0, -14, 0), (0, 0, 0), ortho=PART[name][1] - PART[name][0]); render('solid-' + name)

if __name__ == '__main__':
    which, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
    for name in (PART if which == 'all' else [which]):
        x0, x1, z0, z1 = PART[name]; clean(round((x1 - x0) * PX * u), round((z1 - z0) * PX * u), n, transparent=True, threads=th); bpy.context.scene.view_settings.look = 'AgX - Medium High Contrast'; hdri('champagne_castle_1', 0.50 if name == 'ring' else 0.30, 120); part(name)
