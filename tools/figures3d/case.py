"""A case of equipment on a digital scale, seen by one camera in the light of different places (weigh-*.webp).
python case.py <earth|moon|mars|lab> <all|case|scale> <share of the full size> <samples> <threads>
The place itself is laid behind it by photos.py. The demonstration uses the same camera (R.scale in 00-z-real.js), so what it draws falls on the picture."""
from kit import *
def tex_wear(m, dark=(0.03, 0.035, 0.04), k=0.5, scale=7):
    nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord'); a = nt.nodes.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = scale; a.inputs['Detail'].default_value = 9; a.inputs['Roughness'].default_value = 0.7
    r = nt.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value = 0.42; r.inputs[2].default_value = 0.72; r.inputs[3].default_value = p.inputs['Roughness'].default_value - 0.08; r.inputs[4].default_value = p.inputs['Roughness'].default_value + 0.22
    nt.links.new(tc.outputs['Object'], a.inputs['Vector']); nt.links.new(a.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], p.inputs['Roughness'])

def paint():
    """the materials; they have to be made after clean()"""
    global ALU, SHELL, DARK, STEEL, GLASS
    ALU = mat('alu', (0.78, 0.79, 0.81), 0.34, 1.0); tex_wear(ALU)
    SHELL = mat('shell', (0.83, 0.47, 0.02), 0.40, 0.0, 0.15); tex_wear(SHELL, scale=11)
    DARK = mat('dark', (0.018, 0.02, 0.024), 0.5); STEEL = mat('steel', (0.62, 0.63, 0.65), 0.30, 1.0); tex_wear(STEEL, scale=3); GLASS = mat('glass', (0.012, 0.02, 0.02), 0.12, 0.0, 0.6)

def case(z0, W=0.78, D=0.5, H=0.52):
    P = []
    # the shell in two halves, with ribs, a frame of aluminium between them
    P.append(box('low', (W, D, H * 0.62), (0, 0, z0 + 0.012 + H * 0.31), SHELL, 0.022, 4)); P.append(box('top', (W, D, H * 0.36), (0, 0, z0 + 0.012 + H * 0.62 + 0.016 + H * 0.18), SHELL, 0.022, 4))
    P.append(box('frame', (W + 0.012, D + 0.012, 0.03), (0, 0, z0 + 0.012 + H * 0.62 + 0.004), ALU, 0.004, 2))
    for x in (-0.27, -0.09, 0.09, 0.27):
        P.append(box('rib', (0.034, D + 0.022, H * 0.5), (x, 0, z0 + 0.012 + H * 0.29), SHELL, 0.008, 3)); P.append(box('rib2', (0.034, D + 0.022, H * 0.22), (x, 0, z0 + 0.012 + H * 0.84), SHELL, 0.008, 3))
    # corners
    for a in (-1, 1):
        for b in (-1, 1):
            for z in (0.045, H - 0.0): P.append(box('corner', (0.075, 0.075, 0.075), (a * (W / 2 - 0.03), b * (D / 2 - 0.03), z0 + 0.012 + z - (0.01 if z < 0.1 else 0.022)), ALU, 0.02, 4))
    # the latches at the sides, and a straight grip between them (a round handle under two latches looks like a smiling face)
    y = -D / 2; h1 = z0 + 0.012 + H * 0.62 + 0.004
    for x in (-0.29, 0.29):
        P.append(box('latch', (0.062, 0.02, 0.1), (x, y - 0.014, h1 + 0.004), STEEL, 0.006, 3)); P.append(box('latch2', (0.036, 0.016, 0.045), (x, y - 0.028, h1 - 0.012), DARK, 0.005, 2))
    h0 = z0 + H * 0.36
    for x in (-0.125, 0.125): P.append(box('ear', (0.03, 0.05, 0.05), (x, y - 0.022, h0), STEEL, 0.006, 3))
    P.append(box('plate', (0.31, 0.008, 0.085), (0, y - 0.012, h0), ALU, 0.003, 2)); P.append(box('grip', (0.235, 0.026, 0.03), (0, y - 0.036, h0), DARK, 0.011, 4))
    return P

def scale(display=True):
    """display = the numbers stand on the front of the scale itself"""
    P = [box('plate', (0.98, 0.70, 0.022), (0, 0, 0.099), STEEL, 0.006, 3), box('body', (0.94, 0.66, 0.05), (0, 0, 0.062), DARK, 0.01, 3)]
    for a in (-1, 1):
        for b in (-1, 1): P.append(lathe('foot', [(0.0, 0.0), (0.034, 0.0), (0.036, 0.004), (0.03, 0.03), (0.016, 0.034), (0.016, 0.05)], DARK, 40)); P[-1].location = (a * 0.4, b * 0.26, 0)
    # the display, tilted toward the reader
    if not display: return P
    for nme, size, at, m, bev in (('unit', (0.56, 0.05, 0.15), (0, -0.405, 0.078), DARK, 0.012), ('glass', (0.48, 0.008, 0.108), (0, -0.4295, 0.0855), GLASS, 0.003)):
        P.append(box(nme, size, at, m, bev, 4)); P[-1].rotation_euler[0] = math.radians(-20)
    return P

if __name__ == '__main__':
    what, layers, u, n, th = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
    W, H = 1300, 1000
    s = clean(int(W * u), int(H * u), n, transparent=True, threads=th)
    EYE, AT, FOV = (0.0, -4.15, 0.78), (0, 0, 0.545), 21.5      # the camera of every picture; the drawing uses the same one
    U0 = {'earth': 0.44}                                         # which part of the photographed place stands behind the case
    paint()
    if what == 'earth': hdri('champagne_castle_1', 1.0, 90 - 360 * U0['earth'])
    if what == 'lab': hdri('studio_small_09', 0.7, 150)
    if what == 'moon':
        bpy.context.scene.world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.012, 0.012, 0.013, 1); sun((-0.80, -0.55, 0.55), 5.2, 0.53)
    if what == 'mars':
        bpy.context.scene.world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.42, 0.27, 0.17, 1); bpy.context.scene.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.8; sun((-0.7, -0.6, 0.8), 2.3, 3.0, (1, 0.86, 0.72))
    g = plane('ground', 60, 60, (0, 0, 0), mat('g', {'moon': (0.12, 0.118, 0.112), 'mars': (0.30, 0.16, 0.09), 'earth': (0.10, 0.13, 0.05)}.get(what, (0.30, 0.31, 0.33)), 0.95)); g.is_shadow_catcher = True
    if layers in ('all', 'scale'): scale()
    if layers in ('all', 'case'): case(0.11)
    camera(EYE, AT, FOV)
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); cam = bpy.context.scene.camera
    for nme, p in (('ground', (0, 0, 0)), ('plate', (0, 0, 0.11)), ('case top', (0, -0.25, 0.65)), ('case middle', (0, -0.25, 0.37)), ('glass a', (-0.24, -0.434, 0.085)), ('glass b', (0.24, -0.434, 0.085)), ('glass up', (0, -0.416, 0.136)), ('glass low', (0, -0.452, 0.035))):
        q = world_to_camera_view(bpy.context.scene, cam, Vector(p)); print('at', nme, round(q.x, 4), round(1 - q.y, 4))
    render('case-' + what + ('' if layers == 'all' else '-' + layers))
