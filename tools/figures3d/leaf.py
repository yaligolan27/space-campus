"""One green leaf, spread out and seen from straight above: leaf-green.
python leaf.py <share of the full size> <samples> <threads>
The leaf is one of the photographed leaves of anthurium_botany_01 (Poly Haven, CC0), kept in FIG_IN. In the model it hangs on its plant; here its outline is taken from the flat
picture that covers it, and only bent a little along its middle, so that the light runs over it."""
from kit import *
u, n, th = float(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
s = clean(int(1200 * u), int(560 * u), n, transparent=True, threads=th); src = [o for o in model('anthurium_botany_01').children if o.name.startswith('anthurium_botany_05_e')][0].data
BOX = (0.478, 0.993, 0.757, 0.979); uv = src.uv_layers[0].data; at, vs, fs = {}, [], []                       # where this leaf lies in the picture of the model
def spot(q):
    k = (round(q[0], 4), round(q[1], 4))
    if k not in at: x, y = (k[0] - 0.7355) * 10, (k[1] - 0.872) * 10; at[k] = len(vs); vs.append((x, y, 0.34 * abs(y) ** 1.35 - 0.05 * x * x))
    return at[k]
for p in src.polygons:
    q = [uv[i].uv for i in p.loop_indices]
    if all(BOX[0] <= a[0] <= BOX[1] and BOX[2] <= a[1] <= BOX[3] for a in q): fs.append([spot(a) for a in q])
me = bpy.data.meshes.new('leaf'); me.from_pydata(vs, [], fs); me.update(); lay = me.uv_layers.new(name='uv'); back = {v: k for k, v in at.items()}
for l in me.loops: lay.data[l.index].uv = back[l.vertex_index]
for p in me.polygons: p.use_smooth = True
o = bpy.data.objects.new('leaf', me); s.collection.objects.link(o); w = o.modifiers.new('fine', 'SUBSURF'); w.levels = w.render_levels = 3
for x in list(bpy.data.objects):
    if x.type == 'MESH' and x is not o: x.hide_render = True
m = mat('leaf', rough=0.5); nt = m.node_tree; b = nt.nodes['Principled BSDF']; me.materials.append(m)
def img(kind, plain):
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = [i for i in bpy.data.images if kind in i.name][0]; t.interpolation = 'Cubic'
    if plain: t.image.colorspace_settings.name = 'Non-Color'
    return t.outputs['Color']
g = nt.nodes.new('ShaderNodeGamma'); g.inputs['Gamma'].default_value = 0.80; k = nt.nodes.new('ShaderNodeMix'); k.data_type = 'RGBA'; k.blend_type = 'MULTIPLY'; k.inputs[0].default_value = 1; k.inputs[7].default_value = (1.2, 1.62, 0.8, 1)
nt.links.new(img('diff', False), g.inputs['Color']); nt.links.new(g.outputs[0], k.inputs[6]); nt.links.new(k.outputs[2], b.inputs['Base Color'])
f = nt.nodes.new('ShaderNodeNormalMap'); f.inputs['Strength'].default_value = 1.3; nt.links.new(img('nor_gl', True), f.inputs['Color']); nt.links.new(f.outputs[0], b.inputs['Normal'])
hdri('studio_small_09', 0.38, 40); sun((-0.55, 0.75, 0.85), 4.2, 3, (1, 0.96, 0.88)); camera((0, 0, 9), (0, 0, 0), ortho=5.5); render('leaf-green')
