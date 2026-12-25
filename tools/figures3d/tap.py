"""A tap over a clear bucket: power and energy as water (tap-valve.webp, tap-bucket.webp, tap-water.webp, tap-stream.webp).
python tap.py <what: valve (six turns of the lever), then strip (lays the six side by side) | bucket | water | stream | pack> <share of the full size> <samples> <threads>
pack writes the four pictures into campus/assets/ground/.
Metres, z up, the middle of the bucket's floor (inside) at 0. The camera looks from far away and a little from above (LOOK), so a level of water at the
height z stands on the picture at z * cos(LOOK), and its surface is an ellipse whose height is sin(LOOK) of its width."""
from kit import *
import numpy as np
R, H, LOOK, PX = 0.135, 0.30, 13.0, 1500                        # the bucket inside: radius and height; degrees; pixels in a metre
X0, X1 = -0.18, 0.18                                             # what a picture of the bucket holds (metres across)

def clear(name, tint=(1, 1, 1), ior=1.46, rough=0.0): return mat(name, tint, rough, Transmission_Weight=1.0, IOR=ior)

def bucket():
    g = clear('clear', (0.96, 0.985, 1.0), 1.40); t = 0.004
    wall = [(0, -0.010), (R - 0.006, -0.010), (R + t, -0.002), (R + t, H + 0.020), (R + 0.013, H + 0.020), (R + 0.013, H + 0.027), (R, H + 0.027), (R, 0.004), (R - 0.004, 0.0), (0, 0.0)]
    lathe('wall', wall, g, 192)
    steel = mat('steel', (0.66, 0.67, 0.69), 0.18, 1.0); white = mat('grip', (0.93, 0.94, 0.95), 0.35, 0, 0.6)
    for s in (-1, 1): o = lathe('ear', [(0, 0.012), (0.011, 0.012), (0.012, 0.010), (0.012, 0)], white, 48); o.location = (s * (R + t), 0, H - 0.012); o.rotation_euler = (0, s * math.pi / 2, 0)
    # the handle hangs in front: half a ring about the two ears, folded down until it touches the wall
    q = R + t + 0.013; tilt = math.radians(-34); pts = []
    for a in np.linspace(0, math.pi, 25): x, d = q * math.cos(a), q * math.sin(a) * 1.02; pts.append((x, -d * math.cos(tilt) , H - 0.012 + d * math.sin(tilt)))
    tube('handle', pts, 0.0021, steel); mid = pts[9:16]; tube('grip', mid, 0.0062, white)

def water():
    w = clear('water', (0.60, 0.83, 0.97), 1.333); lathe('water', [(0, 0.0006), (R - 0.0045, 0.0006), (R - 0.0006, 0.0045), (R - 0.0006, H), (0, H)], w, 192)

def valve(turn):
    """the pipe comes from the right, the lever on the ball valve turns with the flow (0 = shut, 90 = open), the water leaves at x = 0, z = 0"""
    chrome = mat('chrome', (0.80, 0.81, 0.83), 0.07, 1.0); brass = mat('nut', (0.72, 0.73, 0.75), 0.22, 1.0); red = mat('lever', (0.90, 0.26, 0.05), 0.32, 0, 0.7)
    tube('pipe', [(0.30, 0, 0.115), (0.24, 0, 0.115), (0.12, 0, 0.115), (0.075, 0, 0.115), (0.03, 0, 0.115), (0.0, 0, 0.110), (0, 0, 0.085), (0, 0, 0.05), (0, 0, 0.012)], 0.0165, chrome)
    lathe('mouth', [(0.0125, 0), (0.0205, 0), (0.0215, 0.003), (0.0215, 0.022), (0.0185, 0.027), (0.0165, 0.027)], brass, 96); lathe('dark', [(0, 0.004), (0.0125, 0.004), (0.0125, 0)], mat('dark', (0.02, 0.02, 0.025), 0.6), 64)
    for x, r, l in ((0.105, 0.0245, 0.020), (0.175, 0.0245, 0.020), (0.140, 0.0275, 0.052)): o = lathe('nut', [(0, -l / 2), (r - 0.002, -l / 2), (r, -l / 2 + 0.002), (r, l / 2 - 0.002), (r - 0.002, l / 2), (0, l / 2)], brass, 6 if r < 0.026 else 96, r > 0.026); o.location = (x, 0, 0.115); o.rotation_euler = (0, math.pi / 2, 0)
    lathe('neck', [(0.013, 0.138), (0.013, 0.158), (0.0095, 0.160), (0.0095, 0.172), (0, 0.172)], chrome, 64).location = (0.140, 0, 0)
    e = bpy.data.objects.new('turn', None); bpy.context.scene.collection.objects.link(e); e.location = (0.140, 0, 0.166); a = box('lever', (0.110, 0.021, 0.006), (0.043, 0, 0.004), red, 0.0028, 4); b = lathe('screw', [(0, 0.012), (0.006, 0.012), (0.008, 0.010), (0.008, 0.004)], brass, 6, False)
    for o in (a, b): o.parent = e
    e.rotation_euler = (0, 0, math.radians(-90 + turn))

def backdrop():
    """a bright wall behind, seen only through the water: so its body is light and its edges are dark, as in photographs of glass"""
    m = bpy.data.materials.new('back'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); r = nt.nodes.new('ShaderNodeValToRGB'); x = nt.nodes.new('ShaderNodeSeparateXYZ'); t = nt.nodes.new('ShaderNodeTexCoord')
    r.color_ramp.elements[0].color = (0.10, 0.36, 0.62, 1); r.color_ramp.elements[1].color = (0.62, 0.86, 1.0, 1); r.color_ramp.elements[0].position = 0.36; r.color_ramp.elements[1].position = 0.66; e.inputs['Strength'].default_value = 1.15
    nt.links.new(t.outputs['Generated'], x.inputs[0]); nt.links.new(x.outputs[1], r.inputs[0]); nt.links.new(r.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], o.inputs[0])
    p = plane('back', 2.2, 2.2, (0, 0.9, 0.05), m); p.rotation_euler = (math.pi / 2, 0, 0); p.visible_camera = False; p.visible_glossy = False; p.visible_diffuse = False; p.visible_shadow = False

def look(x0, x1, z0, z1, u):
    s = bpy.context.scene; s.render.resolution_x = round((x1 - x0) * PX * u); s.render.resolution_y = round((z1 - z0) * PX * u); e = math.radians(LOOK); m, D = (z0 + z1) / 2 / math.cos(e), 6; c = camera(((x0 + x1) / 2, -D * math.cos(e), m + D * math.sin(e)), ((x0 + x1) / 2, 0, m), 30, ortho=1); c.data.sensor_fit = 'VERTICAL'; c.data.ortho_scale = z1 - z0

def cut(name, left, top, x0, x1, z0, z1, u):
    """keeps only this part of a picture (metres of the picture): what the demonstration shows of it"""
    from PIL import Image
    k = PX * u; im = Image.open(OUT + name + '.png').copy(); im.crop((round((x0 - left) * k), round((top - z1) * k), round((x1 - left) * k), round((top - z0) * k))).save(OUT + name + '.png')

def pack():
    """PNG to webp. The clear wall of the bucket lets the page through (only its reflections stay), and the edges of the water are deep blue, not the black of the studio"""
    from PIL import Image
    to = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../campus/assets/ground/'); smooth = lambda v: v * v * (3 - 2 * v)
    def save(im, name, size, quality, **more): im.resize(size, Image.LANCZOS).save(to + name + '.webp', 'WEBP', quality=quality, method=6, **more)
    def light(a): return (a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11) / 255
    a = np.asarray(Image.open(OUT + 'tap-bucket.png').convert('RGBA')).astype(np.float32); a[..., 3] *= 0.34 + 0.66 * smooth(np.clip((light(a) - .03) / .25, 0, 1)); save(Image.fromarray(np.uint8(np.clip(a, 0, 255)), 'RGBA'), 'tap-bucket', (540, 630), 80, alpha_quality=70)
    a = np.asarray(Image.open(OUT + 'tap-water.png').convert('RGB')).astype(np.float32); l = light(a)[..., None]; u = smooth(np.clip(l / .42, 0, 1)); a = a * u + np.array([38, 96, 140], np.float32) * (0.75 + 0.9 * l) * (1 - u); save(Image.fromarray(np.uint8(np.clip(a, 0, 255))), 'tap-water', (420, 504), 84)
    save(Image.open(OUT + 'tap-stream.png').convert('RGBA'), 'tap-stream', (40, 540), 84); save(Image.open(OUT + 'tap-valve.png').convert('RGBA'), 'tap-valve', (2880, 309), 80, alpha_quality=80)

if __name__ == '__main__':
    if sys.argv[1] == 'pack': pack(); sys.exit()
    what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); s = clean(100, 100, n, True, th); s.view_settings.look = 'AgX - Medium High Contrast'; s.cycles.max_bounces = 16; s.cycles.transmission_bounces = 14
    hdri('studio_small_09', 0.9, 200)
    if what == 'valve':
        for k, a in enumerate((8, 24, 40, 56, 72, 90)):
            s = clean(100, 100, n, True, th); s.view_settings.look = 'AgX - Medium High Contrast'; hdri('studio_small_09', 0.9, 200); valve(a); look(-0.04, 0.28, -0.006, 0.20, u); render(f'tap-valve{k}')
    elif what == 'bucket': s.cycles.film_transparent_glass = True; s.cycles.film_transparent_roughness = 0.1; s.cycles.use_adaptive_sampling = False; bucket(); look(X0, X1, -0.05, 0.37, u); render('tap-bucket')
    elif what == 'water': bucket(); water(); backdrop(); look(X0, X1, -0.05, 0.37, u); render('tap-water'); cut('tap-water', X0, 0.37, -0.14, 0.14, -0.036, 0.30, u)
    elif what == 'strip':
        from PIL import Image
        q = [Image.open(f'{OUT}tap-valve{k}.png') for k in range(6)]; a = Image.new('RGBA', (q[0].width * 6, q[0].height)); [a.paste(i, (k * i.width, 0)) for k, i in enumerate(q)]; a.save(OUT + 'tap-valve.png')
    elif what == 'stream': w = clear('water', (0.72, 0.88, 0.98), 1.333); lathe('stream', [(0, 0.46), (0.0125, 0.46), (0.0118, 0.40), (0.0108, 0.25), (0.0100, 0.10), (0.0096, 0.0), (0, 0.0)], w, 96); backdrop(); look(-0.02, 0.02, 0.01, 0.45, u); render('tap-stream'); cut('tap-stream', -0.02, 0.45, -0.0135, 0.0135, 0.06, 0.42, u)
