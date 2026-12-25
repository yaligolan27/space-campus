"""A mast of steel, 20 metres high, for the two falling balls (fall-tower.webp). Its red and white parts are 2.5 metres each, so the mast is also a ruler.
python tower.py <share of the full size> <samples> <threads>        The photograph of the night behind it: photos.py field"""
from kit import *
u, n, th = float(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); PPM = 36       # pixels for a metre
s = clean(int(6 * PPM * u), int(23 * PPM * u), n, transparent=True, threads=th)
hdri('kloppenheim_02', 1.6, 60)
RED, WHITE, GREY, LAMP = mat('red', (0.50, 0.035, 0.02), 0.45), mat('white', (0.72, 0.73, 0.74), 0.45), mat('grey', (0.35, 0.36, 0.38), 0.45, 0.7), mat('lamp', (1, 0.8, 0.5))
LAMP.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, 0.72, 0.38, 1); LAMP.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 14
W, N, STEP = 0.85, 8, 2.5
def bar(a, b, r, m): return tube('bar', [a, tuple((p + q) / 2 for p, q in zip(a, b)), b], r, m)
box('foot', (2.6, 2.6, 0.30), (0, 0, 0.02), mat('concrete', (0.33, 0.32, 0.30), 0.9), 0.03)
for i in range(N):
    m = RED if i % 2 == 0 else WHITE; z0, z1 = i * STEP, (i + 1) * STEP - (0.14 if i == N - 1 else 0)
    for a in (-W, W):
        for b in (-W, W): box('leg', (0.13, 0.13, z1 - z0), (a, b, (z0 + z1) / 2), m, 0.01, 2)
    for zz in (z0 + 0.02, (z0 + z1) / 2):
        for a in (-W, W): bar((a, -W, zz), (a, W, zz), 0.035, m); bar((-W, a, zz), (W, a, zz), 0.035, m)
    for h0, h1 in ((z0, (z0 + z1) / 2), ((z0 + z1) / 2, z1)):
        for a in (-W, W):
            bar((-W, a, h0), (W, a, h1), 0.028, m); bar((W, a, h0), (-W, a, h1), 0.028, m); bar((a, -W, h0), (a, W, h1), 0.028, m); bar((a, W, h0), (a, -W, h1), 0.028, m)
# the platform, a little longer on the side of the fall, with its rail
box('deck', (3.5, 2.3, 0.14), (0.35, 0, 19.93), GREY, 0.02, 2)
for x in (-1.3, -0.2, 0.9, 1.95):
    for y in (-1.05, 1.05): bar((x, y, 20.0), (x, y, 21.1), 0.03, WHITE)
for zz in (20.55, 21.1):
    for y in (-1.05, 1.05): bar((-1.3, y, zz), (1.95, y, zz), 0.028, WHITE)
    bar((-1.3, -1.05, zz), (-1.3, 1.05, zz), 0.028, WHITE)
bar((-1.3, 0, 20), (-1.3, 0, 22.0), 0.04, GREY); b = lathe('lamp', [(0.0, 22.24), (0.09, 22.20), (0.12, 22.1), (0.09, 22.0), (0.0, 21.97)], LAMP, 32); b.location = (-1.3, 0, 0)
area((14, -26, 3), (0, 0, 11), 5, 3000, (1, 0.90, 0.76)); area((-12, -14, 24), (0, 0, 14), 4, 900, (0.72, 0.84, 1))
camera((0, -60, 10.6), (0, 0, 10.6), ortho=23)
render('fall-tower')
