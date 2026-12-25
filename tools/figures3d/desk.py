"""A sheet of paper on a wooden table under a lamp, a drawing pin and a pencil: for the ellipse that a string draws (desk-*.webp). All seen from straight above.
python desk.py <sheet|pin|pencil> <share of the full size> <samples> <threads>
The pencil is a model of Poly Haven (stationery_supplies, CC0), kept in FIG_IN. Units: 1 = 10 centimetres."""
from kit import *
what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
if what == 'sheet':
    # 44 x 40 centimetres of the table, with a sheet of 33 x 29.7 in the middle; the lamp stands at the upper left
    s = clean(int(1232 * u), int(1120 * u), n, transparent=False, threads=th); wood = surface('wood', 'wood_table_001', 7.0, tint=(0.62, 0.50, 0.42), bump=0.2)
    paper = mat('paper', (0.80, 0.765, 0.69), 0.92); nt = paper.node_tree; tc = nt.nodes.new('ShaderNodeTexCoord'); a = nt.nodes.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 55; a.inputs['Detail'].default_value = 6; b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.12; b.inputs['Distance'].default_value = 0.01
    nt.links.new(tc.outputs['Object'], a.inputs['Vector']); nt.links.new(a.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], nt.nodes['Principled BSDF'].inputs['Normal'])
    plane('table', 12, 12, (0, 0, 0), wood); box('sheet', (3.3, 2.97, 0.006), (0, 0, 0.004), paper)
    hdri('studio_small_09', 0.10, 40); area((-1.9, 2.0, 3.4), (-0.2, 0.2, 0), 0.7, 118, (1, 0.90, 0.74)); camera((0, 0, 8), (0, 0, 0), ortho=4.4)
elif what == 'pin':
    s = clean(int(420 * u), int(420 * u), n, transparent=True, threads=th); red = mat('red', (0.62, 0.05, 0.02), 0.22, coat=0.6); steel = mat('steel', (0.75, 0.75, 0.77), 0.2, 1.0)
    head = lathe('head', [(0.0, 0.215), (0.050, 0.215), (0.060, 0.207), (0.060, 0.196), (0.046, 0.187), (0.034, 0.172), (0.030, 0.140), (0.034, 0.112), (0.056, 0.098), (0.066, 0.090), (0.066, 0.080), (0.055, 0.072), (0.0, 0.072)], red, 96); pin = lathe('pin', [(0.0, 0.10), (0.0062, 0.10), (0.0062, 0.012), (0.0, 0.0)], steel, 24)
    for o in (head, pin): o.rotation_euler = (math.radians(-13), math.radians(15), 0)
    g = plane('paper', 6, 6, (0, 0, 0), mat('p', (0.8, 0.765, 0.69), 0.9)); g.is_shadow_catcher = True
    hdri('studio_small_09', 0.35, 40); area((-1.9, 2.0, 3.4), (-0.2, 0.2, 0), 0.5, 118, (1, 0.90, 0.74)); camera((0.09, -0.09, 8), (0.09, -0.09, 0), ortho=0.56)
else:
    # the pencil as a hand holds it: its point at the origin, its body rising to the right; without a shadow, because it turns while the shadow does not
    s = clean(int(900 * u), int(150 * u), n, transparent=True, threads=th); r = model('stationery_supplies')
    for o in list(r.children): o.hide_render = not o.name.endswith('pencil_used')
    p = [o for o in r.children if o.name.endswith('pencil_used')][0]; bpy.context.view_layer.update(); xs = [(p.matrix_world @ Vector(c)) for c in p.bound_box]; print('pencil', [round(min(c[i] for c in xs), 4) for i in range(3)], [round(max(c[i] for c in xs), 4) for i in range(3)])
    side = float(sys.argv[5]) if len(sys.argv) > 5 else 1; lo, hi = min(c[0] for c in xs), max(c[0] for c in xs); cy, cz = (sum(c[i] for c in xs) / 8 for i in (1, 2)); hold = bpy.data.objects.new('hold', None); bpy.context.scene.collection.objects.link(hold); r.parent = hold
    tip = lo if side > 0 else hi; r.location = (-tip, -cy, -cz); hold.scale = (10, 10, 10); hold.rotation_euler = (0, math.radians(-38), 0 if side > 0 else math.pi)
    hdri('studio_small_09', 0.5, 40); area((-1.9, 2.0, 3.4), (0.3, 0, 0.3), 0.6, 90, (1, 0.92, 0.80)); camera((0.47, 0, 8), (0.47, 0, 0), ortho=1.02)
render('desk-' + what)
