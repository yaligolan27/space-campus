"""One pellet of nuclear fuel on a dark plate, at ten temperatures, from cold to white hot (fuel-heat.webp): the demonstration goes from one to the next as the heat of the fuel falls.
python fuel.py render <share of the full size> <samples> <threads>      two pictures in linear light: the pellet under a dim lamp, and the pellet in its own light only
python fuel.py heat                                                     lays the ten temperatures side by side
A pellet as wide as it is high, like the ones in the generators of NASA. z is up, the radius is 0.5; the camera looks a little from above."""
import sys, os, math
import numpy as np
SIDE, N = 420, 5                                                 # pixels of a tile, tiles in a row
HOT = [760, 800, 900, 1000, 1120, 1300, 1600, 2100, 2900, 4100]    # degrees Kelvin of the ten tiles: the same list is in the demonstration
LIGHT = [0, 0.045, 0.16, 0.42, 0.85, 1.45, 2.1, 2.8, 3.3, 3.8]       # how strongly the picture shows the light of the pellet itself: a camera closes its eye before a hot body, else all of it would be plain white
OUT = os.path.join(os.environ.get('FIG_OUT', '/tmp/figures/out'), '')

def render(u, samples, threads):
    import bpy
    from mathutils import noise, Vector
    from kit import clean, lathe, mat, camera, area, box
    rng = np.random.default_rng(7)
    def pellet(m):
        """pressed and sintered ceramic: its edge is broken a little here and there"""
        prof = [(0.001, 0.5)] + [(r, 0.5) for r in np.linspace(0.02, 0.452, 60)] + [(0.468, 0.496), (0.484, 0.484), (0.496, 0.468)] + [(0.5, z) for z in np.linspace(0.452, -0.452, 130)] + [(0.496, -0.468), (0.484, -0.484), (0.468, -0.496)] + [(r, -0.5) for r in np.linspace(0.45, 0.001, 12)]
        o = lathe('pellet', prof, m, 420); chips = []
        for k in range(15): a = rng.uniform(0, 2 * math.pi); chips.append((Vector((0.506 * math.cos(a), 0.506 * math.sin(a), 0.507 if k < 10 else -0.507)), rng.uniform(0.018, 0.062)))
        for v in o.data.vertices:
            p = v.co.copy(); n = Vector((p.x, p.y, 0)).normalized() if abs(p.z) < 0.46 else Vector((0, 0, 1 if p.z > 0 else -1)); d = 0.0035 * noise.noise(p * 9) + 0.0016 * noise.noise(p * 34)
            for c, r in chips:
                q = (p - c).length
                if q < r * 1.5: d -= max(0, r - q * (0.85 + 0.5 * noise.noise(p * 26))) * 0.62; n = (p - Vector((0, 0, p.z * 0.4))).normalized()
            v.co = p + n * d
        return o
    def ceramic():
        m = mat('ceramic', (0.10, 0.086, 0.072), 0.8); nt = m.node_tree; p = nt.nodes['Principled BSDF']; tc = nt.nodes.new('ShaderNodeTexCoord')
        def tex(kind, scale, **kw):
            t = nt.nodes.new('ShaderNodeTex' + kind); t.inputs['Scale'].default_value = scale
            for k, v in kw.items(): t.inputs[k].default_value = v
            nt.links.new(tc.outputs['Object'], t.inputs['Vector']); return t.outputs[0]
        def rng_(src, a, b, c, d): r = nt.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value, r.inputs[2].default_value, r.inputs[3].default_value, r.inputs[4].default_value = a, b, c, d; nt.links.new(src, r.inputs[0]); return r.outputs[0]
        def do(op, a, b=None):
            q = nt.nodes.new('ShaderNodeMath'); q.operation = op
            for i, v in enumerate((a, b)):
                if v is None: continue
                if isinstance(v, (int, float)): q.inputs[i].default_value = v
                else: nt.links.new(v, q.inputs[i])
            return q.outputs[0]
        grain = tex('Noise', 34, Detail=6); spots = tex('Noise', 5, Detail=4); c = nt.nodes.new('ShaderNodeMix'); c.data_type = 'RGBA'; nt.links.new(rng_(spots, 0.35, 0.68, 0, 1), c.inputs[0]); c.inputs[6].default_value = (0.070, 0.060, 0.052, 1); c.inputs[7].default_value = (0.150, 0.128, 0.104, 1); nt.links.new(c.outputs[2], p.inputs['Base Color'])
        b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.55; b.inputs['Distance'].default_value = 0.010; nt.links.new(grain, b.inputs['Height']); nt.links.new(b.outputs[0], p.inputs['Normal'])
        # thin cracks: where the cells of a Voronoi pattern meet, and only in some places
        v = nt.nodes.new('ShaderNodeTexVoronoi'); v.feature = 'DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value = 2.1; wob = nt.nodes.new('ShaderNodeVectorMath'); wob.operation = 'ADD'; ns = nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 5; ns.inputs['Detail'].default_value = 5; nt.links.new(tc.outputs['Object'], ns.inputs['Vector']); sc = nt.nodes.new('ShaderNodeVectorMath'); sc.operation = 'SCALE'; sc.inputs[3].default_value = 0.30; nt.links.new(ns.outputs['Color'], sc.inputs[0]); nt.links.new(tc.outputs['Object'], wob.inputs[0]); nt.links.new(sc.outputs[0], wob.inputs[1]); nt.links.new(wob.outputs[0], v.inputs['Vector'])
        crack = do('MULTIPLY', rng_(v.outputs['Distance'], 0.004, 0.013, 1, 0), rng_(tex('Noise', 1.7, Detail=2), 0.50, 0.60, 0, 1))
        # its own light: the edges lose heat to two sides and are cooler; a crack lets the hotter inside be seen
        xyz = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'], xyz.inputs[0]); r = do('SQRT', do('ADD', do('MULTIPLY', xyz.outputs[0], xyz.outputs[0]), do('MULTIPLY', xyz.outputs[1], xyz.outputs[1])))
        edge = do('MAXIMUM', do('SUBTRACT', 0.5, r), do('SUBTRACT', 0.5, do('ABSOLUTE', xyz.outputs[2]))); s = rng_(edge, 0.0, 0.36, 0.34, 1.0); s = do('MULTIPLY', s, rng_(grain, 0.30, 0.72, 0.72, 1.16)); s = do('MULTIPLY', s, rng_(spots, 0.30, 0.70, 0.84, 1.10)); s = do('ADD', s, do('MULTIPLY', crack, 0.75))
        return m, p, s, nt, crack
    for own in (0, 1):
        s = clean(int(SIDE * u), int(SIDE * u), samples, transparent=False, threads=threads); s.view_settings.view_transform = 'Raw'; s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_mode = 'RGB'; s.render.image_settings.color_depth = '16'
        nt = s.world.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputWorld'); b = nt.nodes.new('ShaderNodeBackground'); b.inputs['Color'].default_value = (0.5, 0.62, 0.85, 1); b.inputs['Strength'].default_value = 0 if own else 0.05; nt.links.new(b.outputs[0], o.inputs[0])
        m, p, glow, mt, crack = ceramic(); pellet(m)
        if own: p.inputs['Emission Color'].default_value = (1, 1, 1, 1); mt.links.new(glow, p.inputs['Emission Strength'])
        else: area((-2.4, -1.6, 3.0), (0, 0, 0), 1.3, 170, (0.86, 0.93, 1.0)); area((2.8, 1.4, 1.2), (0, 0, 0.1), 0.8, 60, (0.75, 0.86, 1.0))
        plate = mat('plate', (0.050, 0.052, 0.058), 0.34, 0.6); box('plate', (14, 14, 0.2), (0, 0, -0.605), plate)
        camera((0, -6.4, 2.75), (0, 0, -0.10), 19.5); s.render.filepath = OUT + ('fuel-own.exr' if own else 'fuel-lamp.exr'); bpy.ops.render.render(write_still=True); print('==', s.render.filepath, flush=True)

def heat():
    """what a camera sees: the lamp and the light of the pellet itself add up, and every colour of the film fills in its turn, first red, then green, then blue"""
    import bpy
    from PIL import Image
    def read(f): im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; return np.array(im.pixels[:], np.float32).reshape(h, w, -1)[::-1, :, :3]
    lamp, own = read(OUT + 'fuel-lamp.exr'), read(OUT + 'fuel-own.exr').mean(2); h, w = own.shape; body = np.clip((own - 0.10) / 0.16, 0, 1); lamp = lamp * body[..., None]      # the plate is seen only in the light of the pellet
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); d = np.hypot((x / w - 0.5) / 0.5, (y / h - 0.5) / 0.5); hole = np.clip((1 - d) / 0.62, 0, 1); hole = hole * hole * (3 - 2 * hole)      # nothing is left at the sides of a tile
    def blur(a, r):
        q = np.asarray(Image.fromarray(a).resize((w // 4, h // 4), Image.BOX)); r /= 4; n = int(r * 3) + 1; g = np.exp(-0.5 * (np.arange(-n, n + 1) / r) ** 2); g /= g.sum()
        for ax in (0, 1): q = np.apply_along_axis(lambda v: np.convolve(np.pad(v, n), g, 'valid'), ax, q)
        return np.asarray(Image.fromarray(q.astype(np.float32)).resize((w, h), Image.BICUBIC))
    halo = blur(own, w * 0.020) * 0.09 + blur(own, w * 0.070) * 0.060
    def black_body(T):
        """the colour of a body of T degrees, in the red, green and blue of a screen (linear), the strongest of them 1"""
        l = np.array((610e-9, 545e-9, 455e-9)); c = 1 / (l ** 5 * (np.exp(1.4388e-2 / (l * T)) - 1)); return c / c.max()
    tiles = []
    for T in HOT:
        k = float(np.interp(T, HOT, LIGHT)); far = 1 + min(1.6, k * 0.5); L = lamp * (1 - 0.68 * min(1, k / 0.5)) + (own ** (1 + k * 0.18) + halo * far)[..., None] * k * black_body(T) ** 0.86
        p = 1 - np.exp(-1.5 * L); p = np.where(p <= 0.0031308, p * 12.92, 1.055 * np.maximum(p, 1e-6) ** (1 / 2.4) - 0.055) * hole[..., None]; a = np.maximum(p.max(2), body)      # what is dark and is not the pellet lets the ground through
        tiles.append(np.clip(np.dstack((p / np.maximum(a, 1e-3)[..., None], a)) * 255 + 0.5, 0, 255).astype(np.uint8))
    rows = [np.concatenate(tiles[i:i + N], 1) for i in range(0, len(tiles), N)]; im = Image.fromarray(np.concatenate(rows, 0)); im.save(OUT + 'fuel-heat.png'); print('==', im.size)

if __name__ == '__main__':
    if sys.argv[1] == 'render': render(float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]))
    else: heat()
