"""A curling stone on ice, for the demonstrations of chapter 1 of spaceeng.
python stone.py <ice|frost|stone|above> <share of the full size> <samples> <threads>
ice, frost: what a camera sees that travels with the stone (rink.webp, rink-snow.webp); stone: the stone alone, cut out, in the same frame (rink-stone.webp); above: seen from straight above"""
from kit import *
what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])

def granite():
    m = mat('granite', (0.33, 0.34, 0.36), 0.16, coat=0.35); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord')
    a = nt.nodes.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 230; a.inputs['Detail'].default_value = 3
    b = nt.nodes.new('ShaderNodeTexVoronoi'); b.inputs['Scale'].default_value = 300
    r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = 0.36; r.color_ramp.elements[0].color = (0.055, 0.06, 0.07, 1); r.color_ramp.elements[1].position = 0.64; r.color_ramp.elements[1].color = (0.5, 0.52, 0.56, 1); e = r.color_ramp.elements.new(0.5); e.color = (0.2, 0.215, 0.24, 1)
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 0.35
    nt.links.new(tc.outputs['Object'], a.inputs['Vector']); nt.links.new(tc.outputs['Object'], b.inputs['Vector']); nt.links.new(a.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], mx.inputs[6]); nt.links.new(b.outputs['Color'], mx.inputs[7]); nt.links.new(mx.outputs[2], p.inputs['Base Color'])
    return m

def stone(at=(0, 0, 0), turn=25):
    R, H = 0.144, 0.114; pts = []
    # the running edge under it, the round side, the shallow cup on top
    pts += [(0.0, 0.006), (0.055, 0.004), (0.062, 0.0), (0.068, 0.002)]
    for k in range(0, 41):
        a = -math.pi / 2 + math.pi * k / 40; ca, sa = math.cos(a), math.sin(a); e = 0.62
        pts.append((0.076 + (R - 0.076) * abs(ca) ** e, H / 2 + (H / 2 - 0.001) * (1 if sa > 0 else -1) * abs(sa) ** 0.86))
    pts += [(0.07, H - 0.001), (0.05, H - 0.004), (0.0, H - 0.005)]
    o = lathe('stone', pts, granite(), 128)
    band = mat('band', (0.42, 0.44, 0.47), 0.62)
    b = lathe('band', [(R + 0.0002, H / 2 - 0.011), (R + 0.0009, H / 2 - 0.009), (R + 0.0009, H / 2 + 0.009), (R + 0.0002, H / 2 + 0.011)], band, 128)
    pl = mat('handle', (0.93, 0.52, 0.02), 0.22, coat=0.5)
    cap = lathe('cap', [(0.0, H + 0.013), (0.04, H + 0.013), (0.052, H + 0.010), (0.056, H + 0.003), (0.056, H - 0.004)], pl, 96)
    bolt = lathe('bolt', [(0.0, H + 0.019), (0.009, H + 0.019), (0.011, H + 0.0165), (0.011, H + 0.012)], mat('bolt', (0.7, 0.7, 0.72), 0.25, 1.0), 48)
    z = H + 0.012
    h = tube('goose', [(-0.036, 0, z - 0.004), (-0.036, 0, z + 0.012), (-0.035, 0, z + 0.034), (-0.02, 0, z + 0.045), (0.02, 0, z + 0.046), (0.07, 0, z + 0.044), (0.098, 0, z + 0.043)], 0.0125, pl)
    root = bpy.data.objects.new('root', None); bpy.context.scene.collection.objects.link(root); root.location = at; root.rotation_euler[2] = math.radians(turn)
    for q in (o, b, cap, bolt, h): q.parent = root
    return root

def ice():
    m = mat('ice', (0.52, 0.74, 0.90), 0.24); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord')
    a = nt.nodes.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 34; a.inputs['Detail'].default_value = 5
    b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.05; b.inputs['Distance'].default_value = 0.01
    nt.links.new(tc.outputs['Object'], a.inputs['Vector']); nt.links.new(a.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
    return m

def frost():
    """the same ice after snow fell on it: a rough ground that brakes the stone"""
    m = mat('frost', (0.86, 0.90, 0.95), 0.95, Specular_IOR_Level=0.15); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord')
    a = nt.nodes.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 24; a.inputs['Detail'].default_value = 8; a.inputs['Roughness'].default_value = 0.72
    g = nt.nodes.new('ShaderNodeTexNoise'); g.inputs['Scale'].default_value = 190; g.inputs['Detail'].default_value = 5
    mx = nt.nodes.new('ShaderNodeMath'); mx.operation = 'MULTIPLY_ADD'; mx.inputs[1].default_value = 0.35
    b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.9; b.inputs['Distance'].default_value = 0.02
    nt.links.new(tc.outputs['Object'], a.inputs['Vector']); nt.links.new(tc.outputs['Object'], g.inputs['Vector']); nt.links.new(g.outputs[0], mx.inputs[0]); nt.links.new(a.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
    return m

if what == 'above':
    clean(int(600 * u), int(600 * u), n, transparent=True, threads=th); hdri('studio_small_09', 0.8, 40); stone(turn=0); camera((0, 0, 4), (0, 0, 0), ortho=0.34)
else:
    s = clean(int(1200 * u), int(800 * u), n, transparent=(what == 'stone'), threads=th); s.view_settings.exposure = -0.75 if what == 'frost' else -0.5
    hdri('studio_small_09', 0.5, 200); stone(turn=-32); p = plane('ground', 80, 80, (0, 0, 0), frost() if what == 'frost' else ice()); p.visible_camera = what != 'stone'
    for q in (area((1.6, 2.4, 2.4), (0, 0, 0), 1.2, 80, (1, 0.98, 0.95)), area((-3, 3, 1.8), (0, 0, 0.1), 1.4, 60, (0.8, 0.9, 1))): q.visible_glossy = False
    if what == 'frost': sun((-0.4, 1.0, 0.42), 1.6, 3, (1, 0.97, 0.92))
    camera((-1.15, -1.55, 0.95), (0.30, 0.10, 0.0), 25)
render('stone-' + what)
