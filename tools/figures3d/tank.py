"""A round tank of glass on a small satellite engine: the demonstration draws what is left of the propellant behind the glass (tank-engine.webp).
python tank.py <share of the full size> <samples> <threads>
Metres, z up, the middle of the tank at 0: a ball of 0.29 m inside holds 100 kg of hydrazine. The camera looks a little from above (LOOK)."""
from engine import *
R, LOOK = 0.29, 7.0                                              # radius of the inside of the tank; degrees
X0, X1, Z0, Z1, PX = -0.42, 0.42, -1.08, 0.46, 560                # what the picture holds (metres) and pixels in a metre

def tank():
    STEEL = metal('steel', (0.62, 0.62, 0.64), 0.24, stain=(0.46, 0.45, 0.46)); CAST = metal('cast', (0.40, 0.41, 0.43), 0.38, scale=9); DARK = metal('dark', (0.10, 0.09, 0.095), 0.34, 0.14, (0.20, 0.14, 0.11), 6, 0.9, ((0.30, 0.17, 0.12), -0.62, -0.80)); BLACK = mat('black', (0.02, 0.02, 0.022), 0.5); COPPER = metal('copper', (0.72, 0.42, 0.26), 0.30)
    glass = mat('glass', (1, 1, 1), 0.015, Transmission_Weight=1.0, IOR=1.46)
    ball = [(r * math.sin(a), -r * math.cos(a)) for r, a in [(R + 0.007, a) for a in np.linspace(0.10, math.pi - 0.10, 60)] + [(R, a) for a in np.linspace(math.pi - 0.10, 0.10, 60)]]; lathe('glass', ball + ball[:1], glass, 160)
    # the belt that holds it, the caps, the rods from the plate above to the plate below
    ring(R + 0.007, 0, 0.022, 0.030, STEEL)
    for i in range(24): a = 2 * math.pi * (i + 0.5) / 24; o = lathe('bolt', [(0, 0.005), (0.006, 0.005), (0.006, -0.006)], CAST, 6, False); o.location = ((R + 0.030) * math.cos(a), (R + 0.030) * math.sin(a), 0); o.rotation_euler = (0, math.pi / 2, a)
    lathe('cap', [(0, 0.355), (0.028, 0.355), (0.030, 0.33), (0.030, 0.315), (0.062, 0.300), (0.066, 0.284), (0.050, 0.284)], CAST, 96); lathe('cap', [(0.050, -0.284), (0.066, -0.284), (0.062, -0.300), (0.032, -0.315), (0.028, -0.36), (0.028, -0.40), (0, -0.40)], CAST, 96)
    lathe('plate', [(0.03, 0.375), (0.20, 0.375), (0.205, 0.380), (0.205, 0.395), (0.20, 0.400), (0.03, 0.400)], STEEL, 96, False); lathe('plate', [(0.03, -0.405), (0.17, -0.405), (0.175, -0.400), (0.175, -0.385), (0.17, -0.380), (0.03, -0.380)], STEEL, 96, False)
    for k in range(4):
        a = math.radians(38 + 90 * k); c, s = math.cos(a), math.sin(a); q = R + 0.040; box('ear', (0.040, 0.030, 0.036), (q * c, q * s, 0), CAST, 0.006).rotation_euler[2] = a
        for z0, r0, z1, r1 in ((0.018, q, 0.375, 0.185), (-0.018, q, -0.380, 0.155)): p0, p1 = np.array((r0 * c, r0 * s, z0)), np.array((r1 * c, r1 * s, z1)); tube('rod', [tuple(p0 + (p1 - p0) * i / 3) for i in range(4)], 0.0095, STEEL)
    # the pipe, two valves, the small engine: a chamber, a throat, a long thin bell
    drum(0, 0, [(0, -0.40), (0.020, -0.40), (0.020, -0.43), (0.036, -0.432), (0.036, -0.475), (0.024, -0.478), (0.024, -0.49), (0.058, -0.492), (0.060, -0.498), (0.060, -0.512), (0.058, -0.516), (0.040, -0.52)], CAST); bolts(0.050, -0.490, 10, STEEL, 0.005)
    for x in (-0.062, 0.062): drum(x, 0, [(0, -0.425), (0.018, -0.425), (0.020, -0.430), (0.020, -0.478), (0.018, -0.482), (0, -0.482)], STEEL, 48); tube('wire', [(x, -0.018, -0.44), (x * 1.6, -0.06, -0.44), (x * 1.9, -0.09, -0.41), (x * 1.9, -0.10, -0.39)], 0.004, BLACK)
    rt, zt, re, L = 0.013, -0.625, 0.150, 0.420; wall = [(0.040, -0.52), (0.042, -0.53), (0.042, -0.575), (0.036, -0.597), (0.024, -0.613), (rt + 0.004, zt)]; b, d = math.radians(38), math.radians(8); q = 0.01
    m1, m2 = math.tan(b), math.tan(d); r0, x0 = rt + 0.004, 0.0; xq = ((re - m2 * L) - (r0 - m1 * x0)) / (m1 - m2); rq = r0 + m1 * (xq - x0); wall += [((1 - t) ** 2 * r0 + 2 * t * (1 - t) * rq + t * t * re, zt - ((1 - t) ** 2 * x0 + 2 * t * (1 - t) * xq + t * t * L)) for t in np.linspace(0.02, 1, 50)]
    lathe('bell', wall + [(r - 0.003, z) for r, z in wall[::-1]], DARK, 160)
    for z in (-0.70, -0.80): ring(float(np.interp(-z, [-p[1] for p in wall], [p[0] for p in wall])) - 0.001, z, 0.005, 0.008, DARK)
    ring(re - 0.002, zt - L + 0.004, 0.006, 0.008, DARK); tube('line', [(0.0, -0.038, -0.52), (0.03, -0.07, -0.55), (0.02, -0.075, -0.60), (0.0, -0.045, -0.64)], 0.004, COPPER)

if __name__ == '__main__':
    u, n, th = float(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); s = clean(int((X1 - X0) * PX * u), int((Z1 - Z0) * PX * u), n, transparent=True, threads=th); s.cycles.film_transparent_glass = True; s.cycles.film_transparent_roughness = 0.2; s.cycles.max_bounces = 12
    s.view_settings.look = 'AgX - Medium High Contrast'; hdri('studio_small_09', 0.75, 200); tank(); sun((-0.7, -0.6, 0.8), 2.4, 2, (1, 0.97, 0.93))
    D = 9; e = math.radians(LOOK); m = (Z0 + Z1) / 2; camera((0, -D * math.cos(e), m + D * math.sin(e)), (0, 0, m), math.degrees(2 * math.atan((Z1 - Z0) / 2 / D))); render('tank-engine')
