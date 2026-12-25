"""An empty NASA suit on a small platform in orbit, beside a net with ten balls: it throws them one by one and drifts the other way (cart-*.webp).
python cart.py <all|body|arm|net> <share of the full size> <samples> <threads> [frame of the throw 0..5]
python cart.py strip                                             the six pictures of the arm side by side in one, the last one first (its hand reaches the edge, so pack.py cuts nothing off)"""
from suit import *
TURN = 32                                                        # degrees that the suit looks to the left of the camera
def about_z(d, deg): a = math.radians(deg); return np.array([d[0] * math.cos(a) - d[1] * math.sin(a), d[0] * math.sin(a) + d[1] * math.cos(a), d[2]])
# the right arm before and after the throw: the way its upper and its lower part point (right, away from the reader, up)
READY, THROWN = ((-0.62, 0.10, -0.62), (-0.10, -0.62, 0.78)), ((-0.98, -0.10, 0.06), (-1.0, -0.12, 0.10))
EYE, AT, FOV = (0.15, -9.5, 1.9), (0.15, 0, 0.98), 16.5             # the drawing uses the same camera
NET = (0.52, 1.24, 0.05, 1.02)                                   # left, right, bottom and top of the net, in the plane y = 0

def sky():
    """black above and the bright Earth below: what lights the suit from underneath and shines in its visor"""
    nt = bpy.context.scene.world.node_tree; b = nt.nodes['Background']; t = nt.nodes.new('ShaderNodeTexCoord'); x = nt.nodes.new('ShaderNodeSeparateXYZ'); r = nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(t.outputs['Generated'], x.inputs[0]); nt.links.new(x.outputs[2], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs[0]); e = r.color_ramp.elements
    m = nt.nodes.new('ShaderNodeMapRange'); m.inputs[1].default_value = -1; m.inputs[2].default_value = 1; nt.links.new(x.outputs[2], m.inputs[0]); nt.links.new(m.outputs[0], r.inputs[0])
    e[0].position = 0.30; e[0].color = (0.20, 0.36, 0.62, 1); e[1].position = 0.5; e[1].color = (0.004, 0.006, 0.012, 1)
    for p, c in ((0.42, (0.46, 0.66, 0.92, 1)), (0.455, (0.10, 0.28, 0.85, 1))): q = e.new(p); q.color = c

def platform():
    ALU = mat('alu', (0.70, 0.72, 0.75), 0.36, 1.0); GOLD = mat('gold', (0.86, 0.60, 0.16), 0.30, 1.0); DARK = mat('dark', (0.03, 0.035, 0.04), 0.55); P = []
    x0, x1, y0, y1 = -0.62, 1.34, -0.42, 0.52; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    P.append(box('deck', (x1 - x0, y1 - y0, 0.03), (cx, cy, -0.02), DARK, 0.008, 3))
    for i in range(33): P.append(box('bar', (0.012, y1 - y0 - 0.06, 0.02), (x0 + 0.04 + i * (x1 - x0 - 0.08) / 32, cy, 0.0), ALU, 0.002, 2))
    for i in range(6): P.append(box('bar', (x1 - x0 - 0.06, 0.014, 0.018), (cx, y0 + 0.06 + i * (y1 - y0 - 0.12) / 5, 0.002), ALU, 0.002, 2))
    for y in (y0, y1): P.append(box('rim', (x1 - x0 + 0.05, 0.05, 0.075), (cx, y, -0.022), ALU, 0.014, 4))
    for x in (x0, x1): P.append(box('rim', (0.05, y1 - y0 + 0.05, 0.075), (x, cy, -0.022), ALU, 0.014, 4))
    for x in (-0.36, 0.36, 1.08): P.append(box('beam', (0.06, y1 - y0, 0.08), (x, cy, -0.07), ALU, 0.01, 3))
    return P, ALU, GOLD, DARK

def net(y, bulge, m):
    """a net of white cord between the posts; it swells by `bulge` in its middle"""
    l, r, lo, hi = NET[0] + 0.02, NET[1] - 0.02, NET[2], NET[3] + 0.04; d = 0.15; P = []
    for way in (1, -1):
        c = math.ceil((lo - way * (r if way > 0 else l)) / d) * d
        while c + (way * (l if way > 0 else r)) < hi:               # one cord: z = c + way * x
            q = [(x, c + way * x) for x in np.linspace(l, r, 25)]; q = [(x, z) for x, z in q if lo - 0.02 <= z <= hi + 0.02]
            if len(q) > 3: P.append(tube('cord', [(x, y + bulge * math.sin(math.pi * (x - l) / (r - l)) * math.sin(math.pi * np.clip((z - lo) / (hi - lo), 0, 1)) ** 0.5, z) for x, z in q], 0.0055, m))
            c += d
    return P

def strip():
    from PIL import Image
    fs = [Image.open(OUT + 'cart-arm%d.png' % k) for k in range(6)]; bs = [f.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox() for f in fs]; W, H = fs[0].size
    x0, y0, x1, y1 = min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs); w, h = x1 - x0, y1 - y0; out = Image.new('RGBA', (6 * w, h))
    for k, f in enumerate(reversed(fs)): out.paste(f.crop((x0, y0, x1, y1)), (k * w, 0))
    out.save(OUT + 'cart-arm.png'); print('one arm at', [round(v, 5) for v in (x0 / W, y0 / H, w / W, h / H)])

if __name__ == '__main__' and sys.argv[1] == 'strip': strip()
elif __name__ == '__main__':
    what, u, n, th = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); f = float((sys.argv[5:6] or [0])[0]) / 5
    s = clean(int(1400 * u), int(1400 * u), n, transparent=True, threads=th); sky()
    sun((-0.75, -0.75, 0.85), 4.2, 0.53, (1, 0.98, 0.95))
    way = [unit([a + (b - a) * f for a, b in zip(READY[k], THROWN[k])]) for k in (0, 1)]
    body, arm, hand = suit(*(about_z(d, TURN - 180) for d in way)); root = bpy.data.objects.new('root', None); s.collection.objects.link(root); root.rotation_euler[2] = math.radians(180 - TURN)
    for o in body + arm: o.parent = root
    for m in bpy.data.materials:                                 # the visor is a gold mirror
        if 'blinn3SG' in m.name and 'justbody' in m.name: p = m.node_tree.nodes['Principled BSDF']; p.inputs['Metallic'].default_value = 1; p.inputs['Roughness'].default_value = 0.09; p.inputs['Base Color'].default_value = (0.95, 0.62, 0.20, 1)
    deck, ALU, GOLD, DARK = platform(); left, right, low, top = NET
    for x in (left, right): deck.append(tube('post', [(x, 0.13, 0), (x, 0.13, 0.4), (x, 0.13, 0.8), (x, 0.13, top + 0.06)], 0.017, GOLD))
    deck.append(tube('bar', [(left, 0.13, top + 0.06), (left + 0.2, 0.13, top + 0.06), (right - 0.2, 0.13, top + 0.06), (right, 0.13, top + 0.06)], 0.017, GOLD))
    front = net(0.10, -0.24, mat('cord', (0.86, 0.87, 0.90), 0.7))
    if what == 'arm':
        for o in body + deck: o.is_holdout = True
    for o in {'body': arm + front, 'arm': front, 'net': body + arm + deck}.get(what, []): o.visible_camera = False
    camera(EYE, AT, FOV); print('hand', about_z(hand, 180 - TURN).round(3)); render('cart-' + what + ''.join(sys.argv[5:6]))
