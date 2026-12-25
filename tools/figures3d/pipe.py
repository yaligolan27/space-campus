"""A bar and a heat pipe between a hot box and a radiator, seen from the front and a little from above (pipe-parts.webp).
python pipe.py <bar|wet|dry|none|bead> <share of the full size> <samples> <threads>
Centimetres, x along the pipe, z up; the camera looks to +y and has no perspective. The bar and the pipe are extruded, so along x nothing in them changes: a drawing can stretch what stands between the
box and the radiator. wet and dry = the pipe with and without liquid in its grooves, none = the box and the radiator alone."""
from engine import *
import random
PX = 70                                                          # pixels in a centimetre
PART = {k: (-1.7, 12.3, -2.75, 3.75) for k in ('bar', 'wet', 'dry', 'none')}      # what the picture holds: left, right, bottom, top
PART['bead'] = (-1.1, 1.1, -1.1, 1.1)
UP = math.radians(20)                                            # the camera looks down by this angle
END = 10.6                                                       # the pipe goes from 0 to here; the box is behind its first part, the radiator behind the last one
WAY = (2.35, 7.35)                                               # between the box and the radiator

def streaks(name, color, rough, amount=0.10, scale=7.0, metallic=1.0):
    """metal that was pulled through a die: it changes across, and never along x"""
    m = mat(name, color, rough, metallic); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (0, scale, scale); no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Detail'].default_value = 5
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector']); nt.links.new(mp.outputs[0], no.inputs['Vector']); r = nt.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value = 0.3; r.inputs[2].default_value = 0.7; r.inputs[3].default_value = rough - amount / 2; r.inputs[4].default_value = rough + amount
    nt.links.new(no.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], p.inputs['Roughness']); b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.10; b.inputs['Distance'].default_value = 0.02; nt.links.new(no.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal']); return m

def pull(name, prof, x0, x1, m, face=None, smooth=False):
    """a closed profile [(y, z)] pulled from x0 to x1; its two ends have a material of their own"""
    k = len(prof); vs = [(x, y, z) for x in (x0, x1) for y, z in prof]; fs = [(j, k + j, k + (j + 1) % k, (j + 1) % k) for j in range(k)] + [tuple(range(k)), tuple(range(k, 2 * k))[::-1]]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.materials.append(m); me.materials.append(face or m); me.update(); import bmesh; b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free()
    for p in me.polygons: p.use_smooth = smooth and p.index < k; p.material_index = 1 if p.index >= k else 0
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if smooth: s = o.modifiers.new('edges', 'EDGE_SPLIT'); s.split_angle = math.radians(35)
    return o

TIP, FLOOR, LIQ = 0.60, 0.80, 0.66                               # radius of the tips of the fins, of the floor of the grooves, of the face of the liquid
def bore(n=13):
    """the inner wall of the half that is left, from the top to the bottom: fins with grooves between them [(y, z)]"""
    out = [(0, FLOOR)]; step = math.pi / n
    for i in range(n):
        a = i * step
        for f, r in ((0.27, FLOOR), (0.32, TIP), (0.68, TIP), (0.73, FLOOR)):
            t = a + f * step; out.append((r * math.sin(t), r * math.cos(t)))
    return out + [(0, -FLOOR)]

def pipe_(wet):
    SKIN = streaks('skin', (0.72, 0.73, 0.75), 0.34); CUT = streaks('cut', (0.90, 0.90, 0.92), 0.24, 0.06); IN = streaks('in', (0.62, 0.64, 0.68), 0.30)
    w = 0.9; a, b = 0.0, END
    # the two ends are whole; between them the front half is gone
    for x0, x1 in ((a, a + w), (b - w, b)): o = box('end', (x1 - x0, 2, 2), ((x0 + x1) / 2, 0, 0), SKIN, 0.06)
    half = [(0, 1), (1, 1), (1, -1), (0, -1), (0, -FLOOR)] + bore()[::-1][1:-1] + [(0, FLOOR)]
    o = pull('half', half, a + w - 0.02, b - w + 0.02, IN, CUT); me = o.data; me.materials.append(SKIN); me.materials.append(CUT)
    for p in me.polygons:
        if p.index in (0, 1, 2): p.material_index = 2
        elif p.index in (3, len(half) - 1): p.material_index = 3
    if wet:
        L_ = mat('liquid', (0.10, 0.46, 1.0), 0.03, Transmission_Weight=0.35, IOR=1.34, Emission_Color=(0.05, 0.30, 0.85, 1), Emission_Strength=0.05); n = 48
        pts = [(LIQ * math.sin(math.pi * i / n), LIQ * math.cos(math.pi * i / n)) for i in range(n + 1)] + [((FLOOR - 0.01) * math.sin(math.pi * i / n), (FLOOR - 0.01) * math.cos(math.pi * i / n)) for i in range(n, -1, -1)]
        pull('liquid', pts, a + w, b - w, L_, None, True)
    # the tube through which the ammonia went in, pinched and closed
    o = lathe('fill', [(0, 0.62), (0.05, 0.62), (0.10, 0.50), (0.15, 0.34), (0.15, 0)], SKIN, 40); o.location = (b, 0, 0); o.rotation_euler = (0, math.pi / 2, 0)

def bar():
    box('bar', (END, 2, 2), (END / 2, 0, 0), streaks('skin', (0.78, 0.79, 0.81), 0.33), 0.06)

def places():
    """the box that makes the heat, and the radiator with its small mirrors"""
    BODY = metal('body', (0.055, 0.060, 0.070), 0.42, 0.10, (0.075, 0.080, 0.092), 1.4, 0.7); EDGE = metal('edge', (0.60, 0.61, 0.63), 0.28); STEEL = metal('steel', (0.66, 0.66, 0.68), 0.24); GOLD = metal('gold', (0.92, 0.68, 0.28), 0.22); BLACK = mat('black', (0.02, 0.02, 0.022), 0.5); BLUE = mat('blue', (0.05, 0.16, 0.42), 0.45)
    y = 1.02; x0, x1, z0, z1 = -1.45, WAY[0], -2.35, 2.75; cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
    box('case', (x1 - x0, 1.7, z1 - z0), (cx, y + 0.98, cz), BODY, 0.10, 4); box('lid', (x1 - x0 - 0.36, 0.16, z1 - z0 - 0.36), (cx, y + 0.08, cz), BODY, 0.06)
    for i in range(5):
        for z in (z0 + 0.36, z1 - 0.36): o = lathe('screw', [(0, 0.05), (0.085, 0.05), (0.10, 0.03), (0.10, 0)], STEEL, 24); o.location = (x0 + 0.42 + (x1 - x0 - 0.84) * i / 4, y, z); o.rotation_euler = (math.pi / 2, 0, 0)
    for z in (z0 + 1.0, z1 - 1.05):
        for x in (x0 + 0.36, x1 - 0.36): o = lathe('screw', [(0, 0.05), (0.085, 0.05), (0.10, 0.03), (0.10, 0)], STEEL, 24); o.location = (x, y, z); o.rotation_euler = (math.pi / 2, 0, 0)
    for x in (cx - 0.95, cx + 0.05):                             # two round plugs on the top
        drum(x, y + 0.9, [(0, z1), (0.24, z1), (0.24, z1 + 0.08), (0.15, z1 + 0.10), (0.15, z1 + 0.20), (0.21, z1 + 0.21), (0.21, z1 + 0.40), (0.19, z1 + 0.42), (0, z1 + 0.42)], GOLD, 24)
    # the radiator: a plate, and on it mirrors with thin lines between them
    PLATE = metal('plate', (0.80, 0.81, 0.83), 0.36); X0, X1, Z0, Z1 = WAY[1], 11.95, -2.35, 2.75; box('plate', (X1 - X0, 0.28, Z1 - Z0), ((X0 + X1) / 2, y + 0.16, (Z0 + Z1) / 2), PLATE, 0.05); n, m = 9, 10; random.seed(7); sx, sz = (X1 - X0 - 0.24) / n, (Z1 - Z0 - 0.24) / m
    TILE = [mat('tile%d' % i, c, 0.07, 1.0, 0.6) for i, c in enumerate(((0.80, 0.84, 0.92), (0.74, 0.79, 0.90), (0.86, 0.89, 0.95)))]
    for i in range(n):
        for j in range(m):
            o = box('tile', (sx - 0.045, 0.04, sz - 0.045), (X0 + 0.12 + sx * (i + 0.5), y + 0.0, Z0 + 0.12 + sz * (j + 0.5)), random.choice(TILE), 0.008, 2); o.rotation_euler = (random.uniform(-1, 1) * 0.030, 0, random.uniform(-1, 1) * 0.030)

if __name__ == '__main__':
    kind, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); x0, x1, z0, z1 = PART[kind]; W, H = round((x1 - x0) * PX * u), round((z1 - z0) * PX * u)
    s = clean(W, H, n, transparent=True, threads=th); s.view_settings.look = 'AgX - Medium High Contrast'; hdri('studio_small_09', 0.38, float((sys.argv[5:6] or [160])[0]))
    if kind == 'bead': lathe('bead', [(math.sin(a), -math.cos(a)) for a in np.linspace(0, math.pi, 64)], mat('bead', (0.88, 0.89, 0.91), 0.05, 1.0), 128)
    else:
        places()
        if kind == 'bar': bar()
        elif kind != 'none': pipe_(kind == 'wet')
    area((5, -9, 15), (5, 0, 0), 60.0, 6200, (1, 0.97, 0.92), 4); area((5, -14, -3), (5, 0, 0), 60.0, 1500, (0.66, 0.80, 1), 5)
    cx, cz = (x0 + x1) / 2, (z0 + z1) / 2; D = 40; d = (0, math.cos(UP), -math.sin(UP)); up = (0, math.sin(UP), math.cos(UP)); at_ = (cx, up[1] * cz, up[2] * cz)
    camera((at_[0], at_[1] - D * d[1], at_[2] - D * d[2]), at_, ortho=max(x1 - x0, z1 - z0)); render('pipe-' + kind)
