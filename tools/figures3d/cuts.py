"""A small engine of a satellite, cut open along its middle. Three engines with one body, and what heats the gas in each: grains that take the hydrazine apart, a hot coil, an electric arc (engine-mono.webp, engine-coil.webp, engine-arc.webp).
python cuts.py <mono|coil|arc> <share of the full size> <samples> <threads>
The axis of the engine is x, the gas flows to +x, the throat is at 0 and the chamber has a radius of 1. The half behind the plane y = 0 is left, and the camera looks at the cut."""
from engine import *
import random
W, H = 960, 720                                                  # pixels
MID, WIDE = -0.38, 8.4                                            # the middle of the picture and what it holds from side to side (glow.py needs them too)
WALL = 0.17
IN = [(-3.30, 1.00), (-1.25, 1.00), (-1.05, 0.975), (-0.85, 0.89), (-0.55, 0.64), (-0.32, 0.42), (-0.16, 0.29), (0, 0.235), (0.14, 0.262)]

def inside():
    """the inner wall [(x, radius)]: a chamber, a throat, a bell that ends at x = 3.5"""
    r0, x0, re, L = 0.262, 0.14, 1.62, 3.5; m1, m2 = math.tan(math.radians(33)), math.tan(math.radians(9)); xq = ((re - m2 * L) - (r0 - m1 * x0)) / (m1 - m2); rq = r0 + m1 * (xq - x0)
    return IN + [((1 - t) ** 2 * x0 + 2 * t * (1 - t) * xq + t * t * L, (1 - t) ** 2 * r0 + 2 * t * (1 - t) * rq + t * t * re) for t in [i / 44 for i in range(1, 45)]]

def half(name, prof, skin, face, n=120):
    """a closed profile [(x, radius)] turned by half a turn about x; what was cut (the two flat faces) has a material of its own"""
    k = len(prof); vs = [(x, r * math.sin(math.pi * i / n), r * math.cos(math.pi * i / n)) for i in range(n + 1) for x, r in prof]; fs = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n) for j in range(k)]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs + [tuple(range(k)), tuple(range(n * k, n * k + k))[::-1]]); me.materials.append(skin); me.materials.append(face); me.update()
    for p in me.polygons: p.use_smooth = p.index < n * k; p.material_index = 0 if p.index < n * k else 1
    b = me; o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); m = o.modifiers.new('edges', 'EDGE_SPLIT'); m.split_angle = math.radians(38); return o

def warm(m, color, x0, w, power):
    """the metal glows around x0, and the glow is gone after w"""
    nt = m.node_tree; p = nt.nodes['Principled BSDF']; e = bpy.data.objects.get('world0') or bpy.data.objects.new('world0', None); tc = nt.nodes.new('ShaderNodeTexCoord'); tc.object = e; x = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'], x.inputs[0])
    d = nt.nodes.new('ShaderNodeMath'); d.operation = 'SUBTRACT'; d.inputs[1].default_value = x0; nt.links.new(x.outputs[0], d.inputs[0]); a = nt.nodes.new('ShaderNodeMath'); a.operation = 'ABSOLUTE'; nt.links.new(d.outputs[0], a.inputs[0])
    r = nt.nodes.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHSTEP'; r.inputs[1].default_value = 0; r.inputs[2].default_value = w; r.inputs[3].default_value = power; r.inputs[4].default_value = 0; nt.links.new(a.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], p.inputs['Emission Strength']); p.inputs['Emission Color'].default_value = (*color, 1); return m

def body(heat, hole=0.17):
    SKIN = metal('skin', (0.36, 0.345, 0.335), 0.34, stain=(0.24, 0.20, 0.175), scale=1.6); FACE = metal('face', (0.74, 0.72, 0.70), 0.30, 0.10, (0.62, 0.59, 0.56), 7); STEEL = metal('steel', (0.60, 0.60, 0.61), 0.25, stain=(0.44, 0.43, 0.43), scale=2); CAST = metal('cast', (0.33, 0.33, 0.34), 0.40, scale=3)
    if heat: warm(SKIN, heat[0], heat[1], heat[2], heat[3]); warm(FACE, heat[0], heat[1], heat[2] * 0.85, heat[3] * 0.75)
    a = inside(); b = [(x, r + WALL * (1.25 if x < -0.2 else 1.25 - 0.62 * min(1, (x + 0.2) / 2.2))) for x, r in a]; half('body', a + b[::-1], SKIN, FACE)
    xe, re = a[-1]; half('lip', [(xe - 0.10, re + 0.09), (xe, re + 0.09), (xe, re + 0.20), (xe - 0.10, re + 0.20)], SKIN, FACE)
    # the plate that closes the chamber, its flange and its bolts
    half('plate', [(-3.60, hole), (-3.30, hole), (-3.30, 1.0), (-3.30, 1.52), (-3.60, 1.52)], STEEL, FACE); half('flange', [(-3.30, 1.21), (-3.06, 1.21), (-3.06, 1.52), (-3.30, 1.52)], STEEL, FACE)
    for i in range(9):
        t = math.radians(12 + 156 * i / 8); o = lathe('bolt', [(0, 0.10), (0.085, 0.10), (0.10, 0.085), (0.10, 0)], CAST, 6, False); o.location = (-3.06, 1.37 * math.sin(t), 1.37 * math.cos(t)); o.rotation_euler = (0, math.pi / 2, 0)
        o = lathe('bolt', [(0, 0.10), (0.085, 0.10), (0.10, 0.085), (0.10, 0)], CAST, 6, False); o.location = (-3.60, 1.37 * math.sin(t), 1.37 * math.cos(t)); o.rotation_euler = (0, -math.pi / 2, 0)
    return SKIN, FACE, STEEL, CAST

def ball(r, m, n=20):
    o = lathe('ball', [(r * math.sin(a), -r * math.cos(a)) for a in np.linspace(0, math.pi, n)], m, 2 * n); return o
def copy(o, at): c = o.copy(); c.location = at; bpy.context.scene.collection.objects.link(c); return c

def mono():
    """the liquid meets grains that take it apart: cold at the pipe, and hot before the throat"""
    SKIN, FACE, STEEL, CAST = body(((1.0, 0.13, 0.02), -0.80, 1.45, 0.20))
    half('pipe', [(-5.4, 0.085), (-3.18, 0.085), (-3.18, 0.17), (-5.4, 0.17)], STEEL, FACE); half('valve', [(-5.05, 0.17), (-4.20, 0.17), (-4.20, 0.62), (-4.26, 0.68), (-4.99, 0.68), (-5.05, 0.62)], CAST, FACE)
    wire = metal('net', (0.55, 0.54, 0.52), 0.35)
    for x in (-2.92, -1.12):                                     # a net at each end holds the grains
        for i in range(-9, 10):
            z = i * 0.105; q = math.sqrt(max(0, 0.985 ** 2 - z * z))
            if q > 0.05: tube('net', [(x, 0, z), (x, q / 3, z), (x, q * 2 / 3, z), (x, q, z)], 0.017, wire)
        for i in range(0, 10):
            y = 0.02 + i * 0.105; q = math.sqrt(max(0, 0.985 ** 2 - y * y))
            if q > 0.05: tube('net', [(x, y, -q), (x, y, -q / 3), (x, y, q / 3), (x, y, q)], 0.017, wire)
    G = mat('grain', (0.085, 0.080, 0.078), 0.62); warm(G, (1.0, 0.15, 0.02), -1.00, 1.60, 0.85); random.seed(4); r = 0.098; seeds = [ball(r * s, G, 12) for s in (0.86, 0.95, 1.0)]; put = []
    step = r * 1.90; layer = 0; x = -2.92 + r + 0.02
    while x < -1.12 - r:                                         # close layers, each grain a little out of its place
        for i in range(-8, 9):
            for j in range(0, 8):
                y = 0.03 + j * step * 0.87 + (0.29 * step if layer % 2 else 0); z = (i + (0.5 if (j + layer) % 2 else 0)) * step; y += random.uniform(-0.016, 0.016); z += random.uniform(-0.018, 0.018)
                if y * y + z * z < (1.0 - r * 0.98) ** 2: copy(random.choice(seeds), (x + random.uniform(-0.016, 0.016), max(0.0, y), z))
        x += step * 0.82; layer += 1
    for s in seeds: s.location = (0, -60, 0)                      # the first ones stand behind the camera
    DROP = mat('drop', (0.80, 0.90, 1.0), 0.02, Transmission_Weight=0.9, IOR=1.4); d = ball(0.040, DROP, 14); d.location = (0, -60, 0)
    for i in range(46):                                          # the liquid as it leaves the pipe
        t = random.random(); a = random.uniform(-0.95, 0.95); c = copy(d, (-3.14 + 0.18 * t, random.uniform(0.0, 0.35) * t + 0.02, a * t * 1.0)); c.scale = [random.uniform(0.5, 1.15)] * 3

def coil():
    """gas flows along a wire that electricity heats"""
    SKIN, FACE, STEEL, CAST = body(((1.0, 0.16, 0.02), -1.7, 2.0, 0.13))
    half('pipe', [(-5.4, 0.085), (-3.18, 0.085), (-3.18, 0.17), (-5.4, 0.17)], STEEL, FACE)
    HOT = mat('hot', (0.30, 0.20, 0.15), 0.5, Emission_Color=(1.0, 0.27, 0.045, 1), Emission_Strength=3.4); CER = mat('ceramic', (0.86, 0.84, 0.80), 0.42); CABLE = mat('cable', (0.50, 0.09, 0.05), 0.5)
    n, x0, x1, R = 11, -2.72, -1.16, 0.60; pts = [(x0 + (x1 - x0) * i / (n * 24), R * math.sin(2 * math.pi * i / 24), R * math.cos(2 * math.pi * i / 24)) for i in range(n * 24 + 1)]
    pts = [(-3.25, 0.05, 0.78), (-3.0, 0.03, 0.76), (-2.84, 0.0, 0.68)] + pts + [(-1.08, 0.12, 0.45), (-1.05, 0.10, 0.12), (-1.10, 0.06, -0.02), (-1.4, 0.05, -0.05), (-2.4, 0.05, -0.05), (-2.85, 0.05, -0.30), (-3.0, 0.05, -0.72), (-3.25, 0.05, -0.78)]
    c = tube('coil', pts, 0.052, HOT); c.data.resolution_u = 6
    for s in (1, -1):
        o = lathe('bush', [(0.06, 0.0), (0.15, 0.0), (0.15, 0.50), (0.11, 0.56), (0.06, 0.56)], CER, 48); o.location = (-3.24, 0.06, 0.78 * s); o.rotation_euler = (0, -math.pi / 2, 0)
        tube('cable', [(-3.72, 0.06, 0.78 * s), (-4.1, 0.06, 0.80 * s), (-4.6, 0.2, 1.0 * s), (-5.5, 0.5, 1.15 * s)], 0.07, CABLE)

def arc():
    """a spark that does not stop: from the tip of the rod, through the throat, to the wall"""
    SKIN, FACE, STEEL, CAST = body(((1.0, 0.24, 0.045), 0.02, 1.25, 1.25), 0.60)
    CER = mat('ceramic', (0.86, 0.84, 0.80), 0.42); W_ = metal('rod', (0.46, 0.45, 0.45), 0.30, stain=(0.34, 0.33, 0.33), scale=4); warm(W_, (1.0, 0.38, 0.09), -0.42, 0.95, 5.0); CABLE = mat('cable', (0.50, 0.09, 0.05), 0.5)
    half('holder', [(-4.05, 0.20), (-1.95, 0.20), (-1.87, 0.28), (-1.87, 0.50), (-1.97, 0.59), (-3.60, 0.59), (-3.60, 0.80), (-3.70, 0.86), (-3.96, 0.86), (-4.05, 0.78)], CER, CER)
    o = lathe('rod', [(0, -5.0), (0.19, -5.0), (0.19, -0.86), (0.165, -0.76), (0.035, -0.44), (0, -0.42)], W_, 96); o.rotation_euler = (0, math.pi / 2, 0)
    o = lathe('clamp', [(0.19, -4.75), (0.30, -4.75), (0.32, -4.72), (0.32, -4.42), (0.30, -4.39), (0.19, -4.39)], STEEL, 64, False); o.rotation_euler = (0, math.pi / 2, 0); tube('cable', [(-4.95, 0, 0), (-5.2, 0, 0.02), (-5.5, 0.1, 0.1), (-6.0, 0.4, 0.3)], 0.10, CABLE)
    tube('pipe', [(-3.58, 0.16, 1.02), (-4.0, 0.16, 1.02), (-4.4, 0.20, 1.10), (-5.6, 0.4, 1.5)], 0.075, STEEL)

if __name__ == '__main__':
    kind, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); s = clean(round(W * u), round(H * u), n, transparent=True, threads=th); s.view_settings.look = 'AgX - Medium High Contrast'; hdri('studio_small_09', 0.42, 160)
    {'mono': mono, 'coil': coil, 'arc': arc}[kind](); area((-5, -7, 7), (-0.5, 0, 0), 3.0, 900, (1, 0.96, 0.90)); area((6, -4, -4), (0, 0, 0), 3.5, 260, (0.62, 0.78, 1))
    camera((MID, -26, 2.6), (MID, 0, 0), math.degrees(2 * math.atan(WIDE * H / W / 2 / math.hypot(26, 2.6)))); render('cut-' + kind)
