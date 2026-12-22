/* Chapter 8 videos (optics and electro-optical imaging): what they share, over core.js, ch01_kit.js, hq.js and space3d.js, in this order; ch06_kit.js and ch07_kit.js are not needed.
   Copy ch08_opening.html for a new page. The end of the page's script must be:
     const VIDEO = makeVideo({ init() { G3.init(); FX8.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); }, scenes(t) { .. } });
     VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS8)]); }; window.VIDEO = VIDEO;

   WHAT HOLDS EVERYWHERE
   - Light comes from the left, the ground is at the bottom, radio is on the left and gamma on the right, in both languages. Rays, lenses, spectra and pictures of the ground are never mirrored; the chain, cards and
     lists follow reading order (chain8 does it by itself). To leave room for words at the reading-order start, move the ground under them: ground8(.., {cx: SX(-6)}).
   - Colours: light and the result C.star, optics C.a, spectrum and the invisible C.e, sharpness and the smallest detail C.c, detectors and numbers C.b, limits and errors C.d. The five topics: LINK8[k].col.
   - Nothing about a ray or a blur is drawn by eye: use geom8, bundle8, teleRays8, gsd8, airy8, K8.diffGround, K8.electrons. Units: metres, nanometres where a name says nm, height in km (Hkm).
   - The ground pictures are true to scale. px per metre = width of the box / m. They are photographs from an aircraft with 30 cm pixels (the same pixel as a good commercial imaging satellite): say 'aerial photograph with the same 30 cm pixel', never
     'a satellite picture'. port.jpg alone is a satellite picture (Landsat, 30 m).
   - Cost of a frame at scale 1: one tele8 or fly8, or one ground8 with sig or gsd over the whole frame, is fine; keep the many small ones small. Everything is a function of t only.

   NUMBERS AND MODELS: K8 (copied from the chapter's simulations sims/00-shared.js, so the video and the page give the same number)
     constants  C (km/s), HPL, KB, SIGMA, EV, T_SUN, S0, LAM_V (0.55 um), CAR_L 4.5, CAR_W 1.8 m, SUN_Z, TAU_ATM, OPT, QE, NP_PAN;  rng(seed) -> () => 0..1;  gauss, poisson(mean, r);  rgb(hex) -> [r, g, b]
     wavelength in MICROMETRES (0.55):  planck(um, T), sunIrr(um);  reflRad(um, rho, zenith) sunlight sent back and emitRad(um, eps, T) heat sent out, the same units;  trans(um) share of light that passes the air from top to ground, tauParts(um) by gas
        windowName(um) an English name that T() translates, or null;  refl(kind, um), REFL reflectance curves;  rta(kind, um) -> [reflected, transmitted, absorbed], MATTER: leaf, water, glass, paint
     wavelength in METRES (0.55e-6):    photonEV(m) eV;  diffGround, blurSigma, airy below.   nBK7(nm) index of glass, in nanometres;  refract(d, n, n1, n2);  LANDSAT [[from um, to um, name], ..]
     gsd(pixel, f, Hkm) m;  diffGround(D, lam, Hkm) = 1.22 lam H / D, m;  blurSigma(D, lam, Hkm) the same blur as a sigma in m, for ground8;  J1(x), airy(angle, D, lam) 0..1;  EYE 300 microradians;  vcirc, vg(Hkm) km/s of the satellite and of the ground point;  OMEGA500 rad/s
     electrons({H, gsd, D, tdi, rho}) -> {e, tline, snr} light in one pixel;  scene(..), image(..) the chapter's drawn street as numbers (SCENE_*)
     t2  the chapter's telescope: D 1.1, F1 2.2, B 0.6, DET 8 um, efl(d) focal length with the small mirror at d (13.2 m at 1.8), sec(r, d) its shape

   GENERAL
     ltr(s)                                      a number with a sign or a unit that must not turn inside Hebrew
     trackV(U0, F0, r, u), track8(lat, lon, hdg, r, u)   a place on a great circle, u radians on: {S place, F forward, U up, R right, m(v) own axes -> world}
     chase({lat, lon, hdg, r, u, cam, look, fov, sun, dx, dy, k, sat, earth})      a satellite and the ground it flies over, one camera -> {P, B, T}
     layer8(key, fn, w, h) -> {cv, r}            draws fn on a clear sheet (w, h: real pixels, no scale; left out = the frame)
     count8(s, full, x, y, size, col, align)     a running number that does not jump; full = its longest form
     note8(s, x, y, align)                       the small 26 px note. Ready in Hebrew: 'not to scale', 'illustration', 'altitude to scale', 'height not to scale', 'the strip is to scale', 'aerial photograph with the same 30 cm pixel'
     pill8(s, x, y, col, {size, max, ink, fill}) a name on a dark pill -> its width
     mag8(fx, fy, fr, cx, cy, r, fn, col)        a magnifier: a circle of radius r at (cx, cy) with what fn draws, two thin lines from the small place (fx, fy, radius fr); fr 0 = no lines
     brace8(x1, y1, x2, y2, p, col, {w, tick})   a measure between two points, grown to p
     plot8({x0, y0, x1, y1, xmin, xmax, ymin, ymax, xlog, ylog}) -> {X, Y, XI, frame, curve, tick}   a graph in the box: frame([y values of faint lines]), curve(fn, col, w, {p, x0, x1, fill, dash, n}) -> its last point, tick(v, text, col) on the x axis; XI(px) back to a value

   REAL GROUND  (assets/README.md has the sources)
     ground8(pic, x, y, w, h, m, {cx, cy, gsd, sig, e20, seed, r, grey})   the picture in a box, m metres across, centred cx m east and cy m north of its middle. pic: 'city' (15 km down to one parked car, any m from 15,000 to 3 in one zoom;
                                                 the middle is the white car, 4.5 m long, nose down), 'stadium' (360 m), 'fields' (3.2 km), 'port' (40 km). gsd: pixels of that size in m; sig: blur in m (K8.blurSigma); e20: electrons in a
                                                 pixel of reflectance 0.2 (K8.electrons(..).e), adds the true photon noise; seed: change it per frame for living noise; r: round corners; grey: 1
     rawGround8(pic, x, y, w, h, m, cx, cy)      the same with nothing done to it (cheap)
     bands8(mode, x, y, w, h, m, {cx, cy, r})    the fields in a band: 'true' | 'r' | 'g' | 'b' | 'nir' | 'false' (near infrared as red) | 'ndvi', from the real near-infrared band. Frame full width m = 3200: crops at (430, 288) px, bare soil at (1088, 456)
     bandCv8(mode)                               the same as a canvas, 1280 x 720
     edges8(x, y, w, h, m, a)                    the street after an edge filter
     corners8(x, y, w, h, col, lw, k), scaleBar8(x, y, pxPerM, metres, text, col)    corner marks of a frame; a bar of true length with its text over it, x = its middle

   LIGHT
     nm8(nm), nmCol8(nm, a), rainbow8(x, y, w, h, nm0, nm1, r)      the colour of a wavelength; a strip of the visible light
     spec8(x, y, w, h, {p, lit, names, wave, waveCol, t}) -> X(metres)   the whole spectrum, 1 km to 1 pm, logarithmic, the visible part in its true place and width; lit: 0 radio .. 6 gamma; wave: 1 = a wave over it that shortens to the right (illustration)
     wave8(x, y, L, lam, amp, {t, sp, col, nm, w, fade, p, ang, dots, size, seed})   a wave that runs; dots 0..1 turns it into portions
     photon8(x, y, r, col, a)                    one portion of light
     rope8(x0, x1, y, {t, t0, lam, amp, sp, hand, mark, w}) -> Y(x)  a real rope shaken by a hand from t0 on; mark = px along it of a painted point that only goes up and down. lam = sp / shakes per second

   OPTICS  (px; the light comes from the left)
     geom8({kind: 'pinhole' | 'lens' | 'mirror', x, y, R, f, dobj, di}) -> {di, m, xi, ray(yo, ya, ext)}   an image from 1/f = 1/do + 1/di: its distance, size (negative = upside down) and place; one ray from object height yo through the opening at ya
     bundle8(kind, x, y, R, f, angle, len, {n, ext, sph, nm, skip}) -> rays    light from far away through a lens or onto a parabolic mirror; sph spherical and nm colour errors of a lens; skip = the blocked middle
     rayPath8(points, col, w, p, {dash, solid})  one ray grown to p; solid: 1 where many overlap
     lensShape8(x, y, R, {t, a}), mirrorShape8(x, y, R, f, {t, hole, a})       glass and mirror from the side
     airy8(x, y, r1, {col, a, g})                the spot of a point of light, r1 = px to the first dark ring; g: 1 = as measured, 0.42 shows the rings
     gsd8(x, yL, f, h, q, n, {p, col, sel, row, lens}) -> {gx0, gx1, w, yg, yd}    a pixel and its place on the ground, two similar triangles: w = q h / f. Say 'not to scale'

   DETECTORS
     pix8(x, y, s, v, {col, a})                  one detector lit to v 0..1
     det8(x, y, nx, ny, s, val(i, j), {num(i, j), grey, gap, col, edge})        a grid of detectors, or of picture pixels (grey: 1), with numbers in them
     gauge8(x, y, w, h, u, {need, t}) -> {y, yn, col}    the light in one pixel as a glass filled to u; the dashed line = enough

   THE CHAIN     LINK8[k] {q: the topic's question, col};  link8(k, x, y, r, {t, on, glow}) the round sign of topic k + 1
     chain8(y, x0, x1, {p, on(k), r, R, t, num, car}) -> X(k)    from the car to the picture, five links; p = how far it is built; x0, x1 = the two ends in reading order

   THREE DIMENSIONS
     tele8({cam, look, fov, dx, dy, d, wings, rot, at, scale, sun}) -> B([x, y, z] m)      the chapter's telescope cut open, in its satellite: x along the light, main mirror at 0, small mirror at -d (1.8), detector at 0.6, y up
     teleRays8(degrees, {n, from, d}), teleDraw8(B, rays, col, p, w)    rays through both mirrors, traced on the true shapes; they meet at the detector, 13.2 m x tan(angle) off the axis. Over 0.3 degrees they leave the detector
     fly8(t, {t, x0, sw, speed, pic, h, cam, look, fov, scale, dim, haze, beam, line, follow, z0, sat, dx, dy}) -> {P, B, x, a, b, s, q}   the satellite takes port.jpg line by line, the ground speed true times speed (it crosses in 5 s at 1; 0.36 is calm). Say 'height not to scale'
     limb8(t, z, {t0, lat, lon, hdg, speed, sat, sun, dx, dy, key, fov0, clouds}) -> {P, q, g, T}      500 km to scale over the edge of the Earth: z 0 near .. 1 the whole globe; q the satellite, g the ground under it, px
     FX8.aim, FX8.projector                      for a new three.js picture of your own */
'use strict';
const ltr = (s) => '\u2066' + s + '\u2069';
Object.assign(DICT, {
  'not to scale': 'לא בקנה מידה', 'illustration': 'איור להמחשה', 'altitude to scale': 'הגובה בקנה מידה', 'height not to scale': 'הגובה לא בקנה מידה', 'the strip is to scale': 'הרצועה בקנה מידה',
  'aerial photograph with the same 30 cm pixel': 'צילום מהאוויר, עם אותו פיקסל של 30 ס״מ',
  'radio': 'רדיו', 'microwave': 'מיקרוגל', 'infrared': 'אינפרה-אדום', 'visible': 'אור נראה', 'ultraviolet': 'אולטרה-סגול', 'X-rays': 'קרני X', 'gamma': 'גמא',
  'What leaves the car?': 'מה יוצא מהמכונית?', 'How is a sharp image made?': 'איך נוצרת תמונה חדה?', 'Which light is worth measuring?': 'איזה אור כדאי למדוד?', 'What sets the smallest detail?': 'מה קובע את הפרט הקטן ביותר?', 'How does light become numbers?': 'איך אור הופך למספרים?',
  'visible window': 'חלון האור הנראה', 'near-infrared window': 'חלון האינפרה-אדום הקרוב', '1.6 micrometer window': 'החלון של 1.6 מיקרומטר', '2.2 micrometer window': 'החלון של 2.2 מיקרומטר', '3 to 5 micrometer window': 'החלון של 3 עד 5 מיקרומטר', 'thermal window, 8 to 14 micrometers': 'החלון התרמי, 8 עד 14 מיקרומטר', 'edge of the ultraviolet': 'קצה האולטרה-סגול'
});
/* ------------------------------------------------------------------ K8: the chapter's numbers and models, copied from sims/00-shared.js and sims/topic-02..05.js */
const K8 = (() => {
  var H = {}, K = { RE: RE, C_LIGHT: 299792.458, MU: 398600.4418, clamp: function (x, a, b) { return Math.max(a, Math.min(b, x)); }, vcirc: function (r) { return Math.sqrt(398600.4418 / r); } };
  H.C = K.C_LIGHT;                 // km/s, speed of light [f1]
  H.HPL = 6.62607015e-34;          // J s, Planck's constant [f5]
  H.KB = 1.380649e-23;             // J/K, Boltzmann's constant
  H.SIGMA = 5.670374419e-8;        // W/(m^2 K^4), Stefan-Boltzmann constant
  H.EV = 1.602176634e-19;          // J in one electron-volt
  H.T_SUN = 5772;                  // K, effective temperature of the Sun's surface [f7]
  H.S0 = 1361;                     // W/m^2, solar constant [f9]
  H.LAM_V = 0.55;                  // um, the "green" wavelength used for diffraction in the main text [f23]
  H.CAR_L = 4.5; H.CAR_W = 1.8;    // m, a private car [f49]

  /* Deterministic random numbers (so an image does not flicker between redraws). */
  H.rng = function (seed) {
    var s = (seed >>> 0) || 1;
    return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  };
  /* A normal deviate (Box-Muller) from a uniform generator r. */
  H.gauss = function (r) { var u = Math.max(1e-12, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  /* A Poisson count with mean m: exact for small means, normal approximation above 30. */
  H.poisson = function (m, r) {
    if (m <= 0) return 0;
    if (m > 30) return Math.max(0, Math.round(m + Math.sqrt(m) * H.gauss(r)));
    var L = Math.exp(-m), k = 0, p = 1;
    do { k++; p *= r(); } while (p > L);
    return k - 1;
  };
  /* "#rrggbb" to [r, g, b]. */
  H.rgb = function (hex) { var n = parseInt(hex.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };

  /* Photon energy in electron-volts for a wavelength in metres. [f6] */
  H.photonEV = function (lamM) { return H.HPL * H.C * 1000 / lamM / H.EV; };
  /* Black-body spectral radiance, W/(m^2 sr um), at wavelength lam (um) and temperature T (K). */
  H.planck = function (lam, T) {
    var l = lam * 1e-6, x = H.HPL * H.C * 1000 / (l * H.KB * T);
    if (x > 700) return 0;
    return 2 * H.HPL * Math.pow(H.C * 1000, 2) / Math.pow(l, 5) / (Math.exp(x) - 1) * 1e-6;
  };
  /* Sunlight at the top of the atmosphere, W/(m^2 um): the Sun as a black body of 5,772 K scaled to the solar constant. */
  H.sunIrr = function (lam) { return Math.PI * H.planck(lam, H.T_SUN) * H.S0 / (H.SIGMA * Math.pow(H.T_SUN, 4)); };
  /* Radiance leaving the ground toward the satellite, W/(m^2 sr um): sunlight reflected by a surface of reflectance rho, sun at zenith angle z (deg). */
  H.reflRad = function (lam, rho, zDeg) { return rho / Math.PI * H.sunIrr(lam) * Math.cos(zDeg * D2R); };
  /* Heat radiated by the ground itself: emissivity eps, temperature T. */
  H.emitRad = function (lam, eps, T) { return eps * H.planck(lam, T); };

  /* ---- the atmosphere: a simple model of the vertical transmission of a clear sky (a model, not a measurement) [f10, f33] ---- */
  var BANDS = [   // centre (um), width (um), peak optical depth, absorber
    [0.762, 0.004, 1.5, 'o2'], [0.72, 0.008, 0.3, 'h2o'], [0.82, 0.01, 0.3, 'h2o'], [0.94, 0.025, 1.2, 'h2o'], [1.13, 0.03, 1.5, 'h2o'],
    [1.38, 0.05, 8, 'h2o'], [1.87, 0.07, 8, 'h2o'], [2.0, 0.02, 0.4, 'co2'], [2.7, 0.15, 15, 'h2o'], [4.27, 0.08, 20, 'co2'],
    [6.3, 0.55, 30, 'h2o'], [9.6, 0.15, 1.0, 'o3'], [15, 0.6, 30, 'co2']];
  /* Optical depth of each absorber at lam (um). */
  H.tauParts = function (lam) {
    var t = { ray: 0.0088 * Math.pow(lam, -4.05), aer: 0.08 * Math.pow(lam / 0.55, -1.3), o3: 0, h2o: 0, co2: 0, o2: 0 };
    if (lam < 0.36) t.o3 += 0.3 * Math.pow(10, (0.32 - lam) / 0.012);
    BANDS.forEach(function (b) { var d = (lam - b[0]) / b[1]; if (Math.abs(d) < 6) t[b[3]] += b[2] * Math.exp(-d * d / 2); });
    if (lam > 8) t.h2o += 0.1;                                       // water-vapour continuum in the thermal window
    if (lam > 16) t.h2o += 40 / (1 + Math.exp(-(lam - 18) / 0.8));     // water's rotational band closes everything beyond about 17 um
    return t;
  };
  H.trans = function (lam) { var t = H.tauParts(lam), s = 0, k; for (k in t) s += t[k]; return Math.exp(-s); };
  /* The window the wavelength sits in (or null). */
  H.windowName = function (lam) {
    var W = [[0.4, 0.7, 'visible window'], [0.7, 1.35, 'near-infrared window'], [1.45, 1.8, '1.6 micrometer window'], [1.95, 2.5, '2.2 micrometer window'],
      [3.2, 5.2, '3 to 5 micrometer window'], [7.8, 14.5, 'thermal window, 8 to 14 micrometers'], [0.3, 0.4, 'edge of the ultraviolet']];
    for (var k = 0; k < W.length; k++) if (lam >= W[k][0] && lam < W[k][1]) return W[k][2];
    return null;
  };

  /* ---- reflectance curves (typical, simplified) [f34, f35, f36] ---- */
  function lin(knots) {
    return function (x) {
      if (x <= knots[0][0]) return knots[0][1];
      for (var k = 1; k < knots.length; k++) if (x <= knots[k][0]) { var a = knots[k - 1], b = knots[k]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
      return knots[knots.length - 1][1];
    };
  }
  var VEG = lin([[0.4, 4], [0.45, 5], [0.5, 6], [0.55, 12], [0.6, 7], [0.65, 5], [0.68, 4], [0.7, 10], [0.72, 30], [0.75, 45], [0.85, 48], [1.0, 47], [1.1, 46], [1.2, 42],
    [1.3, 40], [1.4, 22], [1.45, 15], [1.5, 25], [1.6, 32], [1.7, 33], [1.8, 28], [1.9, 8], [1.95, 6], [2.0, 10], [2.1, 17], [2.2, 20], [2.3, 15], [2.4, 10], [2.5, 8]]);
  var SICK = lin([[0.4, 5], [0.5, 7], [0.55, 11], [0.6, 10], [0.65, 9], [0.68, 9], [0.7, 12], [0.72, 20], [0.75, 28], [0.85, 30], [1.0, 31], [1.3, 32], [1.4, 24], [1.6, 34],
    [1.8, 32], [1.9, 14], [2.0, 16], [2.2, 26], [2.5, 18]]);
  var SOIL = lin([[0.4, 8], [0.5, 12], [0.6, 18], [0.7, 23], [0.8, 26], [1.0, 29], [1.2, 31], [1.4, 30], [1.6, 34], [1.8, 35], [1.9, 30], [2.0, 32], [2.2, 33], [2.5, 30]]);
  var WATER = lin([[0.4, 6], [0.45, 6], [0.5, 5], [0.55, 4], [0.6, 3], [0.7, 1.5], [0.8, 0.8], [0.9, 0.5], [1.0, 0.3], [2.5, 0.2]]);
  var SNOW = lin([[0.4, 92], [0.6, 92], [0.8, 85], [0.9, 78], [1.0, 65], [1.03, 52], [1.1, 55], [1.2, 45], [1.3, 40], [1.4, 15], [1.5, 5], [1.6, 10], [1.7, 12], [1.8, 10],
    [1.9, 2], [2.0, 3], [2.2, 6], [2.5, 2]]);
  var URBAN = lin([[0.4, 15], [0.5, 18], [0.6, 21], [0.7, 23], [0.9, 25], [1.2, 27], [1.6, 30], [2.2, 28], [2.5, 26]]);
  /* Reflectance (0 to 1) of a surface at lam (um), 0.4 to 2.5 um. */
  H.REFL = { veg: VEG, sick: SICK, soil: SOIL, water: WATER, snow: SNOW, urban: URBAN };
  H.refl = function (kind, lam) { return H.REFL[kind](lam) / 100; };

  /* Reflection, transmission and absorption of four everyday things, 0.3 to 15 um (typical values, simplified). */
  function logInterp(knots) {   // knots of [lam, ln(alpha)]
    var f = lin(knots); return function (x) { return Math.exp(f(x)); };
  }
  var W_ALPHA = logInterp([[0.3, Math.log(0.05)], [0.4, Math.log(0.0066)], [0.45, Math.log(0.009)], [0.5, Math.log(0.025)], [0.55, Math.log(0.06)], [0.6, Math.log(0.22)],
    [0.65, Math.log(0.34)], [0.7, Math.log(0.6)], [0.75, Math.log(2.6)], [0.8, Math.log(2.0)], [0.9, Math.log(6.8)], [0.98, Math.log(45)], [1.2, Math.log(120)], [1.45, Math.log(3000)], [15, Math.log(3000)]]);
  var GLASS_T = lin([[0.3, 0], [0.31, 0.02], [0.33, 0.5], [0.36, 0.86], [0.4, 0.9], [2.2, 0.9], [2.7, 0.8], [2.8, 0.55], [3.0, 0.7], [3.5, 0.5], [4.2, 0.15], [4.7, 0], [15, 0]]);
  var GLASS_R = lin([[0.3, 0.08], [4.5, 0.08], [6, 0.06], [8.5, 0.2], [9.5, 0.3], [11, 0.12], [15, 0.08]]);
  var PAINT_R = lin([[0.3, 0.04], [0.4, 0.05], [0.55, 0.05], [0.58, 0.08], [0.6, 0.3], [0.62, 0.5], [0.7, 0.6], [1.0, 0.55], [2.5, 0.4], [3, 0.1], [5, 0.05], [15, 0.05]]);
  H.MATTER = {
    leaf: { f: function (l) {
      var r = l <= 2.5 ? VEG(Math.max(0.4, l)) / 100 : K.clamp(0.08 - 0.004 * (l - 2.5), 0.03, 0.08), t;
      if (l < 0.4) r = 0.04;
      t = l < 0.4 ? 0.01 : l <= 2.5 ? r * (l > 0.72 && l < 1.35 ? 0.95 : 0.7) : 0;
      return [r, t]; } },
    water: { f: function (l) { var r = 0.02; return [r, (1 - r) * Math.exp(-W_ALPHA(l) * 1)]; } },
    glass: { f: function (l) { var r = GLASS_R(l); return [r, Math.min(1 - r, GLASS_T(l))]; } },
    paint: { f: function (l) { return [PAINT_R(l), 0]; } }
  };
  /* [reflected, transmitted, absorbed] fractions. */
  H.rta = function (kind, lam) { var p = H.MATTER[kind].f(lam); return [p[0], p[1], Math.max(0, 1 - p[0] - p[1])]; };

  /* ---- diffraction ---- */
  /* Bessel function J1 (Numerical Recipes approximation). */
  H.J1 = function (x) {
    var ax = Math.abs(x), y, a1, a2, z, xx, ans;
    if (ax < 8) {
      y = x * x;
      a1 = x * (72362614232.0 + y * (-7895059235.0 + y * (242396853.1 + y * (-2972611.439 + y * (15704.48260 + y * (-30.16036606))))));
      a2 = 144725228442.0 + y * (2300535178.0 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))));
      return a1 / a2;
    }
    z = 8 / ax; y = z * z; xx = ax - 2.356194491;
    a1 = 1 + y * (0.183105e-2 + y * (-0.3516396496e-4 + y * (0.2457520174e-5 + y * (-0.240337019e-6))));
    a2 = 0.04687499995 + y * (-0.2002690873e-3 + y * (0.8449199096e-5 + y * (-0.88228987e-6 + y * 0.105787412e-6)));
    ans = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * a1 - z * Math.sin(xx) * a2);
    return x < 0 ? -ans : ans;
  };
  /* Airy pattern: intensity (peak 1) at angle th (rad) for a circular aperture of diameter D (m) and wavelength lam (m). [f20] */
  H.airy = function (th, D, lam) { var u = Math.PI * D * th / lam; if (Math.abs(u) < 1e-6) return 1; var v = 2 * H.J1(u) / u; return v * v; };
  /* The smallest detail (m) that a mirror of diameter D (m) separates from altitude Hkm at wavelength lam (m): 1.22 lam / D times the distance. [f23] */
  H.diffGround = function (D, lam, Hkm) { return 1.22 * lam / D * Hkm * 1000; };

  /* ---- orbit and the signal in one pixel ---- */
  /* Speed of the sub-satellite point, km/s, for a circular orbit at altitude Hkm (Earth's rotation ignored). [f40] */
  H.vg = function (Hkm) { var r = K.RE + Hkm; return K.vcirc(r) * K.RE / r; };
  /* Photons per second per square metre of sunlight at the top of the atmosphere in the panchromatic band 450 to 800 nm (computed once). */
  H.NP_PAN = (function () {
    var n = 700, s = 0, l1 = 0.45, l2 = 0.8, k, l, e;
    for (k = 0; k < n; k++) { l = l1 + (l2 - l1) * (k + 0.5) / n; e = H.sunIrr(l) * (l2 - l1) / n; s += e / (H.HPL * H.C * 1000 / (l * 1e-6)); }
    return s;
  })();
  /* Electrons collected by one pixel in one line time (order-of-magnitude estimate) [f43, f44]:
     sun 30 deg from the zenith, atmosphere 0.85 each way, ground reflectance rho, optics 0.8, quantum efficiency 0.6.
     o: { H (km), gsd (m), D (m), tdi (stages), rho }. Returns { e, tline (s), snr }. */
  H.SUN_Z = 30; H.TAU_ATM = 0.85; H.OPT = 0.8; H.QE = 0.6;
  H.electrons = function (o) {
    var rho = o.rho == null ? 0.2 : o.rho, Hm = o.H * 1000, tline = o.gsd / (H.vg(o.H) * 1000);
    var L = rho * H.NP_PAN * Math.cos(H.SUN_Z * D2R) * H.TAU_ATM / Math.PI * H.TAU_ATM;    // photons /(s m^2 sr) at the satellite
    var omega = Math.PI * o.D * o.D / 4 / (Hm * Hm);
    var e = L * o.gsd * o.gsd * omega * tline * H.OPT * H.QE * (o.tdi || 1) * (o.slow || 1);
    return { e: e, tline: tline, snr: Math.sqrt(e) };
  };

  /* ---- a street seen from above, for the pictures of topics 4 and 5 ----
     A 20 m by 12 m patch on a fine grid of 5 cm; values are panchromatic reflectances. */
  H.SCENE_W = 20; H.SCENE_H = 12; H.SCENE_D = 0.05;
  var scene = null;
  H.scene = function () {
    if (scene) return scene;
    var nx = Math.round(H.SCENE_W / H.SCENE_D), ny = Math.round(H.SCENE_H / H.SCENE_D), a = new Float32Array(nx * ny), r = H.rng(7), i, j, x, y, v;
    function car(cx, cy, body, rx, ry) {   // a car seen from above, centred at (cx, cy), long side along x
      var dx = Math.abs(x - cx), dy = Math.abs(y - cy), L = H.CAR_L / 2, W = H.CAR_W / 2;
      if (dx > L || dy > W) return -1;
      if (dx > L - 0.25 && dy > W - 0.25 && Math.hypot(dx - (L - 0.25), dy - (W - 0.25)) > 0.25) return -1;   // rounded corners
      var u = x - cx;
      if (u > 0.35 && u < 1.25 && dy < W - 0.12) return 0.06;      // windscreen
      if (u < -1.2 && u > -1.75 && dy < W - 0.15) return 0.07;     // rear window
      if (dy > W - 0.08) return body * 0.8;                        // a darker rim
      return body;
    }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      x = (i + 0.5) * H.SCENE_D; y = (j + 0.5) * H.SCENE_D;
      v = 0.13 + 0.02 * Math.sin(x * 1.7 + Math.sin(y * 2.3)) + 0.015 * (r() - 0.5);       // grass and soil
      if (Math.hypot(x - 2.6, y - 1.8) < 1.9) v = 0.07 + 0.02 * r();                         // a tree
      if (y > 3.2 && y < 4.4) v = 0.24;                                                       // pavement
      if (y > 4.4 && y < 11.4) v = 0.085 + 0.01 * (r() - 0.5);                               // asphalt
      if (y > 7.83 && y < 7.97 && ((x % 6) + 6) % 6 < 3) v = 0.45;                            // dashed lane line, 15 cm wide
      var c1 = car(7.5, 6.1, 0.55), c2 = car(13.5, 9.65, 0.16);
      if (c1 >= 0) v = c1; if (c2 >= 0) v = c2;
      a[j * nx + i] = v;
    }
    scene = { nx: nx, ny: ny, a: a };
    return scene;
  };
  /* Box blur passes approximate a Gaussian of standard deviation s (cells). */
  function boxBlur(a, nx, ny, s) {
    if (s < 0.5) return a;
    var r = Math.max(1, Math.round(Math.sqrt(12 * s * s / 3 + 1) / 2)), b = new Float32Array(a.length), c = a, p, i, j, k, acc, n;
    for (p = 0; p < 3; p++) {
      for (j = 0; j < ny; j++) {      // rows
        acc = 0; n = 0;
        for (k = -r; k <= r; k++) if (k >= 0 && k < nx) { acc += c[j * nx + k]; n++; }
        for (i = 0; i < nx; i++) {
          b[j * nx + i] = acc / n;
          k = i - r; if (k >= 0) { acc -= c[j * nx + k]; n--; }
          k = i + r + 1; if (k < nx) { acc += c[j * nx + k]; n++; }
        }
      }
      var t = new Float32Array(a.length);
      for (i = 0; i < nx; i++) {      // columns
        acc = 0; n = 0;
        for (k = -r; k <= r; k++) if (k >= 0 && k < ny) { acc += b[k * nx + i]; n++; }
        for (j = 0; j < ny; j++) {
          t[j * nx + i] = acc / n;
          k = j - r; if (k >= 0) { acc -= b[k * nx + i]; n--; }
          k = j + r + 1; if (k < ny) { acc += b[k * nx + i]; n++; }
        }
      }
      c = t;
    }
    return c;
  }
  /* The street as the camera records it. o: { gsd (m), blur (m, standard deviation of the optical spot on the ground),
     e20 (electrons for reflectance 0.2, or 0 for no noise), seed }. Returns { nx, ny, v: Float32Array of reflectances }. */
  H.image = function (o) {
    var S = H.scene(), b = boxBlur(S.a, S.nx, S.ny, (o.blur || 0) / H.SCENE_D), g = Math.max(1, o.gsd / H.SCENE_D);
    var nx = Math.max(1, Math.round(S.nx / g)), ny = Math.max(1, Math.round(S.ny / g)), v = new Float32Array(nx * ny), n = new Float32Array(nx * ny), i, j, k, r;
    for (j = 0; j < S.ny; j++) for (i = 0; i < S.nx; i++) {
      k = Math.min(ny - 1, Math.floor(j / S.ny * ny)) * nx + Math.min(nx - 1, Math.floor(i / S.nx * nx));
      v[k] += b[j * S.nx + i]; n[k]++;
    }
    r = H.rng(o.seed || 11);
    for (k = 0; k < v.length; k++) {
      v[k] /= n[k];
      if (o.e20) v[k] = H.poisson(o.e20 * v[k] / 0.2, r) / o.e20 * 0.2;
    }
    return { nx: nx, ny: ny, v: v };
  };
  /* Optical blur on the ground: the Airy core approximated by a Gaussian of standard deviation 0.42 lam/D, times the distance (m). */
  H.blurSigma = function (D, lam, Hkm) { return 0.42 * lam / D * Hkm * 1000; };
  /* ---- from the topic simulations ---- */
  H.vcirc = function (Hkm) { return K.vcirc(RE + Hkm); };                                   // km/s in orbit: 7.62 at 500 km
  H.OMEGA500 = Math.sqrt(398600.4418 / Math.pow(RE + 500, 3));                               // rad/s around the Earth's centre at 500 km
  H.gsd = function (p, f, Hkm) { return p * Hkm * 1000 / f; };                              // m on the ground: detector p (m), focal length f (m), height (km). 8e-6, 13.3, 500 -> 0.30
  H.EYE = 300e-6;                                                                          // rad, what the eye resolves in the chapter: 150 m from 500 km
  var B7 = (1.5224 - 1.5143) / (1 / (0.486 * 0.486) - 1 / (0.656 * 0.656)); H.nBK7 = function (nm, x) { var l = nm / 1000, B = B7 * (x || 1), A = 1.5168 - B / (0.588 * 0.588); return A + B / (l * l); };      // glass index; x exaggerates the dispersion
  H.refract = function (d, n, n1, n2) { var c = -(d[0] * n[0] + d[1] * n[1]), m = n; if (c < 0) { m = [-n[0], -n[1]]; c = -c; } var r = n1 / n2, k = 1 - r * r * (1 - c * c); if (k < 0) return null; var q = r * c - Math.sqrt(k); return [r * d[0] + q * m[0], r * d[1] + q * m[1]]; };
  H.t2 = { D: 1.1, F1: 2.2, B: 0.6, DET: 8e-6, efl: function (d) { return 2.2 * (d + 0.6) / (2.2 - d); } };        // the example telescope (m); efl(1.8) = 13.2
  H.t2.sec = function (r, d) { var p = 2.2 - d, q = d + 0.6, m = q / p, c = (q - p) / (2 * p * q), k = -Math.pow((m + 1) / (m - 1), 2); return -d - c * r * r / (1 + Math.sqrt(1 - (1 + k) * c * c * r * r)); };        // x of the small mirror's surface (hyperbola) at height r
  H.LANDSAT = [[0.45, 0.51, 'blue'], [0.53, 0.59, 'green'], [0.64, 0.67, 'red'], [0.85, 0.88, 'near infrared'], [1.57, 1.65, 'SWIR 1'], [2.11, 2.29, 'SWIR 2'], [10.6, 11.19, 'thermal']];       // Landsat 8 and 9 bands, um
  return H;
})();

/* ------------------------------------------------------------------ general */
function trackV(U0, F0, r, u) {         // a place on a great circle, u radians on: S the place, F forward, U up, R to the right, m(v) own axes (forward, up, right) -> world
  const c = Math.cos(u || 0), s = Math.sin(u || 0), U = G3.add(G3.mul(U0, c), F0, s), F = G3.add(G3.mul(F0, c), U0, -s), Rr = G3.cross(F, U);
  return { S: G3.mul(U, r), U: U, F: F, R: Rr, m: (v) => [0, 1, 2].map((i) => F[i] * v[0] + U[i] * v[1] + Rr[i] * v[2]) };
}
function track8(lat, lon, hdg, r, u) {
  const a = lat * D2R, b = lon * D2R, h = hdg * D2R, U0 = G3.ll(lat, lon), N = [-Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)], Ea = [-Math.sin(b), 0, -Math.cos(b)];
  return trackV(U0, G3.add(G3.mul(N, Math.cos(h)), Ea, Math.sin(h)), r, u);
}
function chase(o) {                     // as in chapters 6 and 7
  const T0 = track8(o.lat, o.lon, o.hdg, o.r || 1.2, o.u), cam = o.cam || [3.4, 3.1, 6], look = o.look || [0, 0, 0], sun = o.sun || [0.55, 0.55, 0.62], dir = G3.add(look, cam, -1);
  const P = G3.earth(Object.assign({ cam: T0.S, look: G3.add(T0.S, T0.m(dir)), up: T0.U, fov: o.fov || 40, sun: T0.m(sun), sky: 'still' }, o.earth || {}));
  const B = o.sat === false ? null : G3.sat(Object.assign({ cam: G3.mul(cam, o.k || 1), look: look, fov: o.fov || 40, sun: sun, dx: o.dx || 0, dy: o.dy || 0 }, o.sat || {}));
  return { P: P, B: B, T: T0 };
}
const LAYERS8 = {};
function layer8(key, fn, w, h) {        // draws fn on a clear sheet (the frame's size, or w x h real pixels with no scale) and gives back {cv, r: what fn returned}
  const c = LAYERS8[key] || (LAYERS8[key] = document.createElement('canvas')), k = w ? 1 : K; w = w || Math.round(W * K); h = h || Math.round(H * K); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const keep = ctx, g = c.getContext('2d', { willReadFrequently: !!(k === 1 && w < 700) }); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.clearRect(0, 0, w, h); g.setTransform(k, 0, 0, k, 0, 0); ctx = g; let r; try { g.save(); r = fn(); g.restore(); } finally { ctx = keep; } return { cv: c, r: r };
}
const count8 = (s, full, x, y, z, col, a) => say(s, a === 'right' ? x : a === 'left' ? x + measure(full, F.SN(z)) : x + measure(full, F.SN(z)) / 2, y, z, col, 'right', { shadow: 24 });
const note8 = (s, x, y, al) => say(T(s), x, y, 26, C.ink2, al || 'center', { w: 600 });
function pill8(s, x, y, col, o) {
  o = o || {}; const str = T(s), z = o.max ? fitText(str, o.max, o.size || 32) : o.size || 32, w = measure(str, F.SN(z)) + z * 1.3, h = z * 1.8; ctx.save(); rrect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = o.fill || 'rgba(7,12,28,.84)'; ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 16 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = hx(col, 'aa'); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); say(str, x, y + 1, z, o.ink || col, 'center', { shadow: 0 }); return w;
}
function mag8(fx, fy, fr, cx, cy, r, fn, col) {      // a magnifier: circle of radius r at (cx, cy) with what fn draws, thin lines from the small place (fx, fy, radius fr) it enlarges; fr 0 = no lines
  if (fr) { const a = Math.atan2(cy - fy, cx - fx) + Math.PI / 2; ctx.save(); ctx.strokeStyle = 'rgba(243,240,231,.55)'; ctx.lineWidth = 2.5; [1, -1].forEach((s) => { ctx.beginPath(); ctx.moveTo(fx + s * fr * Math.cos(a), fy + s * fr * Math.sin(a)); ctx.lineTo(cx + s * r * Math.cos(a), cy + s * r * Math.sin(a)); ctx.stroke(); }); ctx.restore(); circle(fx, fy, fr, C.text, 3); }
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 30 * K; dot(cx, cy, r, '#0a1228'); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); fn(); ctx.restore(); circle(cx, cy, r, col || '#dfe7f6', 6); circle(cx, cy, r - 5, 'rgba(5,10,24,.6)', 3);
}
function brace8(x1, y1, x2, y2, p, col, o) {        // a measure between two points: end ticks and arrows that grow from the middle; o: {w, tick}
  if (p <= 0) return; o = o || {}; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L, k = o.tick === undefined ? 14 : o.tick, q = clamp(p), w = o.w || 5;
  if (L > 90) { glowArrow(mx, my, mx + (x2 - mx) * q, my + (y2 - my) * q, col, w); glowArrow(mx, my, mx + (x1 - mx) * q, my + (y1 - my) * q, col, w); } else glowLine(mx + (x1 - mx) * q, my + (y1 - my) * q, mx + (x2 - mx) * q, my + (y2 - my) * q, col, w);
  if (q > 0.9 && k) [[x1, y1], [x2, y2]].forEach(([x, y]) => line(x - nx * k, y - ny * k, x + nx * k, y + ny * k, col, w * 0.7));
}
/* A graph: o {x0, y0, x1, y1 (px), xmin, xmax, ymin, ymax, xlog, ylog} -> {X, Y, XI, frame(), curve(fn, col, w, {p, fill, n, x0, x1}), tick(v, str)} */
function plot8(o) {
  const f = (v, a, b, g) => g ? Math.log(v / a) / Math.log(b / a) : (v - a) / (b - a), X0 = (v) => o.x0 + clamp(f(v, o.xmin, o.xmax, o.xlog)) * (o.x1 - o.x0), Y0 = (v) => o.y1 - clamp(f(v, o.ymin, o.ymax, o.ylog)) * (o.y1 - o.y0), XI = (px) => { const u = (px - o.x0) / (o.x1 - o.x0); return o.xlog ? o.xmin * Math.pow(o.xmax / o.xmin, u) : o.xmin + (o.xmax - o.xmin) * u; };
  return { X: X0, Y: Y0, XI: XI, o: o,
    frame: (g) => { ctx.save(); ctx.strokeStyle = 'rgba(190,215,255,.45)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(o.x0, o.y0); ctx.lineTo(o.x0, o.y1); ctx.lineTo(o.x1, o.y1); ctx.stroke(); ctx.restore(); (g || []).forEach((v) => line(o.x0, Y0(v), o.x1, Y0(v), 'rgba(190,215,255,.13)', 1.5)); },
    curve: (fn, col, w, q) => { q = q || {}; const n = q.n || 240, a = q.x0 ? X0(q.x0) : o.x0, b = q.x1 ? X0(q.x1) : o.x1, m = Math.round(n * (q.p === undefined ? 1 : clamp(q.p))); if (m < 1) return; const pts = Array.from({ length: m + 1 }, (_, i) => { const px = a + (b - a) * i / n; return [px, Y0(fn(XI(px)))]; });
      if (q.fill) { const g = ctx.createLinearGradient(0, o.y0, 0, o.y1); g.addColorStop(0, rgba(col, q.fill)); g.addColorStop(1, rgba(col, 0.02)); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pts[0][0], o.y1); pts.forEach((s) => ctx.lineTo(s[0], s[1])); ctx.lineTo(pts[m][0], o.y1); ctx.closePath(); ctx.fill(); ctx.restore(); }
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 5; ctx.lineJoin = ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 10 * K; if (q.dash) ctx.setLineDash(q.dash); ctx.beginPath(); pts.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.stroke(); ctx.restore(); return pts[m]; },
    tick: (v, s, col) => { const px = X0(v); line(px, o.y1, px, o.y1 + 9, 'rgba(190,215,255,.6)', 3); say(s, px, o.y1 + 30, 26, col || C.ink2, 'center', { w: 600 }); } };
}

/* ------------------------------------------------------------------ real pictures of the ground, at a true scale */
/* m: the ground width of the picture in metres. city: four nested pictures, all centred on the same parked car. */
const PIC8 = {
  city: [['city15', 15360], ['city4', 3840], ['city1', 960], ['city0', 240]], stadium: [['stadium', 360]], fields: [['fields', 3200]], port: [['port', 40000]]
};
const IMGS8 = { city15: 'assets/city-15km.jpg', city4: 'assets/city-4km.jpg', city1: 'assets/city-1km.jpg', city0: 'assets/city-240m.jpg', stadium: 'assets/stadium.jpg', fields: 'assets/fields.jpg', nir: 'assets/fields-nir.jpg', port: 'assets/port.jpg', day: 'assets/earth-day.jpg' };
const SOFT8 = {};
function soft8(k) {                     // a picture with soft edges, so that a finer level melts into the coarser one round it
  if (SOFT8[k]) return SOFT8[k]; const im = IMG[k], c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'), e = im.width * 0.09; g.drawImage(im, 0, 0); g.globalCompositeOperation = 'destination-in';
  [[0, 0, c.width, 0], [0, 0, 0, c.height]].forEach(([x0, y0, x1, y1]) => { const q = g.createLinearGradient(x0, y0, x1, y1), f = e / (x1 || y1); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(f, '#000'); q.addColorStop(1 - f, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, c.width, c.height); }); return (SOFT8[k] = c);
}
function rawGround8(pic, x, y, w, h, m, cx, cy) {      // no pixels, no blur: the picture as it is; the coarse levels first, each finer one over it
  const s = w / m, L = PIC8[pic]; ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  L.forEach(([k, gm], i) => { const next = L[i + 1]; if (next && m * 1.25 + 2 * Math.abs(cx) < next[1] && (m * h / w) * 1.45 + 2 * Math.abs(cy) < next[1] * 9 / 16) return; if (i && gm < m * 0.05) return;
    const im = IMG[k], gw = gm * s, gh = gw * im.height / im.width, X0 = x + w / 2 - gw / 2 - cx * s, Y0 = y + h / 2 - gh / 2 + cy * s; ctx.save(); ctx.globalAlpha *= i ? clamp((gm / m - 0.05) * 6) : 1; ctx.drawImage(i ? soft8(k) : im, X0, Y0, gw, gh); ctx.restore(); });
  ctx.restore();
}
/* pic in the box (x, y, w, h), m metres across, centred cx metres east and cy metres north of the picture's middle (city: the parked car). o:
     gsd: pixel size in metres (0 = as it is); sig: optical blur on the ground in metres (K8.blurSigma); e20: electrons in a pixel of reflectance 0.2 (adds the true photon noise), seed; r: corner radius; grey: 1 = one band */
function ground8(pic, x, y, w, h, m, o) {
  o = o || {}; const cx = o.cx || 0, cy = o.cy || 0; ctx.save(); if (o.r) { rrect(x, y, w, h, o.r); ctx.clip(); } else { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); }
  if (!(o.gsd > 0) && !(o.sig > 0) && !o.e20 && !o.grey) { rawGround8(pic, x, y, w, h, m, cx, cy); ctx.restore(); return; }
  const s = w / m, nat = m / w, g = Math.max(o.gsd || 0, 0), p = Math.max(g, nat), nx = Math.ceil(m / p / 2) * 2 + 2, ny = Math.ceil(m * h / w / p / 2) * 2 + 2, pw = p * s, x0 = w / 2 - nx / 2 * pw, y0 = h / 2 - ny / 2 * pw, px = g > nat * 1.02 || !!o.e20;       // the grid of pixels is centred on the box
  const bl = (o.sig || 0) * s, pb = bl * 2.2, padx = Math.ceil(Math.max(pb, px ? -x0 : 0)), pady = Math.ceil(Math.max(pb, px ? -y0 : 0)), kw = Math.round(w + 2 * padx), kh = Math.round(h + 2 * pady);       // the scene as light, on a sheet of design pixels, a little larger than the box
  const A = layer8('g8a', () => { rawGround8(pic, 0, 0, kw, kh, m * kw / w, cx, cy); }, kw, kh).cv; let src = A;
  if (bl > 0.4 || o.grey) src = layer8('g8b', () => { ctx.filter = (bl > 0.4 ? 'blur(' + bl.toFixed(2) + 'px) ' : '') + (o.grey ? 'grayscale(1)' : ''); ctx.drawImage(A, 0, 0); ctx.filter = 'none'; }, kw, kh).cv;
  if (!px) { ctx.drawImage(src, x - padx, y - pady); ctx.restore(); return; }
  const Bc = layer8('g8c', () => { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(src, padx + x0, pady + y0, nx * pw, ny * pw, 0, 0, nx, ny);
    if (o.e20) { const d = ctx.getImageData(0, 0, nx, ny), r = K8.rng((o.seed || 7) + 1); for (let i = 0; i < nx * ny; i++) { const k = i * 4, lum = Math.pow((d.data[k] + d.data[k + 1] + d.data[k + 2]) / 765, 1.9) * 0.55 + 0.004, e = o.e20 * lum / 0.2, q = K8.poisson(e, r) / Math.max(e, 1e-6), f = Math.pow(Math.max(q, 0), 1 / 1.9), z = e < 0.5 && q > 0 ? 160 : 0; for (let j = 0; j < 3; j++) d.data[k + j] = clamp(z ? Math.min(z, d.data[k + j] * f) : d.data[k + j] * f, 0, 255); } ctx.putImageData(d, 0, 0); } }, nx, ny).cv;
  ctx.imageSmoothingEnabled = pw < 1.2; ctx.drawImage(Bc, x + x0, y + y0, nx * pw, ny * pw); ctx.restore();
}
/* The real fields in one spectral band or combination: mode 'true' | 'r' | 'g' | 'b' | 'nir' (grey) | 'false' (near infrared shown as red, red as green, green as blue) | 'ndvi'. Drawn once per mode, then reused. */
const BANDS8 = {};
function bandCv8(mode) {
  if (BANDS8[mode]) return BANDS8[mode]; const w = 1280, h = 720, get = (im) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data; };
  const A = BANDS8._rgb || (BANDS8._rgb = get(IMG.fields)), N = BANDS8._nir || (BANDS8._nir = get(IMG.nir)), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), im = g.createImageData(w, h), D = im.data, st = (v, a, b) => clamp((v - a) / (b - a)) * 255;
  for (let i = 0; i < w * h * 4; i += 4) { const r = A[i], gr = A[i + 1], b = A[i + 2], n = N[i]; let R0, G0, B0;
    if (mode === 'true') { R0 = st(r, 42, 214); G0 = st(gr, 46, 222); B0 = st(b, 50, 226); } else if (mode === 'false') { R0 = st(n, 70, 222); G0 = st(r, 50, 214); B0 = st(gr, 66, 222); }
    else if (mode === 'ndvi') { const v = (n - r * 0.82) / (n + r * 0.82), u = clamp((v + 0.02) / 0.62), q = u < 0.5 ? [mixN(150, 236, u * 2), mixN(104, 214, u * 2), mixN(70, 122, u * 2)] : [mixN(236, 22, u * 2 - 1), mixN(214, 138, u * 2 - 1), mixN(122, 74, u * 2 - 1)]; R0 = q[0]; G0 = q[1]; B0 = q[2]; }
    else { const v = mode === 'nir' ? st(n, 60, 225) : mode === 'r' ? st(r, 30, 220) : mode === 'g' ? st(gr, 40, 225) : st(b, 40, 225); R0 = G0 = B0 = v; } D[i] = R0; D[i + 1] = G0; D[i + 2] = B0; D[i + 3] = 255; }
  g.putImageData(im, 0, 0); return (BANDS8[mode] = c);
}
function bands8(mode, x, y, w, h, m, o) {              // the fields (3,200 m wide) in the box, m metres across, centred (cx, cy) metres off the middle; o: {cx, cy, r}
  o = o || {}; const s = w / m, gw = 3200 * s, gh = gw * 9 / 16; ctx.save(); if (o.r) { rrect(x, y, w, h, o.r); ctx.clip(); } else { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); } ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bandCv8(mode), x + w / 2 - gw / 2 - (o.cx || 0) * s, y + h / 2 - gh / 2 + (o.cy || 0) * s, gw, gh); ctx.restore();
}
function edges8(x, y, w, h, m, a) {                    // image processing on the same street: the edges a computer finds (Sobel), light on dark; for cards
  const nx = 320, ny = Math.round(320 * h / w), key = 'e8' + m + '_' + ny; if (!BANDS8[key]) { const c = layer8('e8src', () => rawGround8('city', 0, 0, nx, ny, m, 0, 0), nx, ny).cv, d = c.getContext('2d').getImageData(0, 0, nx, ny).data, o = document.createElement('canvas'); o.width = nx; o.height = ny; const g = o.getContext('2d'), im = g.createImageData(nx, ny), L = (i, j) => { const k = (clamp(j, 0, ny - 1) * nx + clamp(i, 0, nx - 1)) * 4; return d[k] * 0.3 + d[k + 1] * 0.6 + d[k + 2] * 0.1; };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const gx = L(i + 1, j - 1) + 2 * L(i + 1, j) + L(i + 1, j + 1) - L(i - 1, j - 1) - 2 * L(i - 1, j) - L(i - 1, j + 1), gy = L(i - 1, j + 1) + 2 * L(i, j + 1) + L(i + 1, j + 1) - L(i - 1, j - 1) - 2 * L(i, j - 1) - L(i + 1, j - 1), v = clamp((Math.hypot(gx, gy) - 60) / 330), k = (j * nx + i) * 4; im.data[k] = 10 + 110 * v; im.data[k + 1] = 18 + 215 * v; im.data[k + 2] = 38 + 175 * v; im.data[k + 3] = 255; } g.putImageData(im, 0, 0); BANDS8[key] = o; }
  ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(BANDS8[key], x, y, w, h); ctx.restore();
}
function corners8(x, y, w, h, col, lw, k) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 5; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 8 * K; k = k || 34; [[0, 0, 1, 1], [w, 0, -1, 1], [w, h, -1, -1], [0, h, 1, -1]].forEach(([a, b, i, j]) => { ctx.beginPath(); ctx.moveTo(x + a + i * k, y + b); ctx.lineTo(x + a, y + b); ctx.lineTo(x + a, y + b + j * k); ctx.stroke(); }); ctx.restore(); }
function scaleBar8(x, y, pxPerM, metres, str, col) {   // a bar of true length on a picture, its length written over it; x = its middle
  const L = metres * pxPerM; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 10 * K; line(x - L / 2, y, x + L / 2, y, col || C.text, 6); [-1, 1].forEach((s) => line(x + s * L / 2, y - 12, x + s * L / 2, y + 12, col || C.text, 5)); ctx.restore(); say(str, x, y - 34, 34, col || C.text);
}

/* ------------------------------------------------------------------ light */
function nm8(nm) {                      // the colour the eye gives to a wavelength in nm, [r, g, b] 0..255; fades to violet-grey outside 380 to 750
  let r = 0, g = 0, b = 0; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1; r = Math.min(r, 1);
  const f = nm < 420 ? 0.35 + 0.65 * clamp((nm - 380) / 40) : nm > 700 ? 0.35 + 0.65 * clamp((750 - nm) / 50) : 1; return [r, g, b].map((v) => Math.round(255 * Math.pow(v * f, 0.8)));
}
const nmCol8 = (nm, a) => { const c = nm8(nm); return a === undefined ? '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('') : 'rgba(' + c.join(',') + ',' + a + ')'; };
function rainbow8(x, y, w, h, l0, l1, r) { const g = ctx.createLinearGradient(x, 0, x + w, 0); for (let i = 0; i <= 24; i++) g.addColorStop(i / 24, nmCol8(mixN(l0 || 400, l1 || 700, i / 24))); ctx.save(); rrect(x, y, w, h, r === undefined ? 12 : r); ctx.fillStyle = g; ctx.fill(); ctx.restore(); }
/* The whole spectrum as a strip, radio on the left and gamma on the right (never mirrored), logarithmic from 1 km to 1 pm. o: {p: how far it is drawn 0..1, lit: a band index 0..6 or null, names: 1, wave: 1 = one wave over it whose length shrinks to the right, t}.
   Returns X(wavelength in metres) -> px. The visible part is drawn at its true place and width. */
const SPEC8 = [['radio', 1e3, 0.3], ['microwave', 0.3, 1e-3], ['infrared', 1e-3, 7e-7], ['visible', 7e-7, 4e-7], ['ultraviolet', 4e-7, 1e-8], ['X-rays', 1e-8, 1e-11], ['gamma', 1e-11, 1e-12]];
function spec8(x, y, w, h, o) {
  o = o || {}; const p = o.p === undefined ? 1 : clamp(o.p), X0 = (lam) => x + w * (3 - Math.log10(lam)) / 15; ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - 260, (w + 40) * p, h + 420); ctx.clip();
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 24 * K; rrect(x, y, w, h, 16); const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#2b2b55'); g.addColorStop(0.3, '#4a3f86'); g.addColorStop(0.58, '#7a4a78'); g.addColorStop(0.62, '#5a3fa0'); g.addColorStop(1, '#2a2350'); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  ctx.save(); rrect(x, y, w, h, 16); ctx.clip(); const sh = ctx.createLinearGradient(0, y, 0, y + h); sh.addColorStop(0, 'rgba(255,255,255,.22)'); sh.addColorStop(0.4, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = sh; ctx.fillRect(x, y, w, h);
  SPEC8.forEach(([n, a, b], i) => { if (o.lit === i && i !== 3) { ctx.fillStyle = 'rgba(214,190,255,.34)'; ctx.fillRect(X0(a), y, X0(b) - X0(a), h); } if (i) line(X0(a), y + 6, X0(a), y + h - 6, 'rgba(255,255,255,.28)', 2); }); ctx.restore();
  rainbow8(X0(7e-7), y - 5, X0(4e-7) - X0(7e-7), h + 10, 700, 400, 4);
  if (o.names) SPEC8.forEach(([n, a, b], i) => { const cx = (X0(a) + X0(b)) / 2, z = 26; if (i === 3) { line(cx, y + h + 8, cx, y + h + 54, C.text, 2.5); say(T(n), cx, y + h + 74, 28, C.text); } else say(T(n), cx + (i === 4 ? 14 : i === 6 ? -8 : 0), y + h + 28, z, o.lit === i ? C.star : C.ink2, 'center', { w: 600 }); });
  if (o.wave) { ctx.save(); ctx.lineWidth = 5; ctx.lineCap = ctx.lineJoin = 'round'; ctx.shadowColor = C.a; ctx.shadowBlur = 12 * K; const am = o.wave === 1 ? 44 : o.wave, y1 = y - am - 34; let ph = -(o.t || 0) * 2.2; ctx.beginPath(); for (let i = 0; i <= 1600; i++) { const u = i / 1600; ph += (2 * Math.PI / (190 * Math.pow(0.075, u))) * w / 1600; const px = x + w * u; i ? ctx.lineTo(px, y1 - am * Math.sin(ph)) : ctx.moveTo(px, y1 - am * Math.sin(ph)); } ctx.strokeStyle = o.waveCol || C.a; ctx.stroke(); ctx.restore(); }
  ctx.restore(); return X0;
}
/* A wave that runs to the right. o: {t, sp: px a second, col (or cols: [from, to]), w, fade: px at each end, dots: 0..1 turns it into a stream of portions, seed, ang: radians, nm} (x, y) = its start, L = its length, lam and amp in px. */
function wave8(x, y, L, lam, amp, o) {
  o = o || {}; const t = o.t || 0, sp = o.sp === undefined ? 150 : o.sp, q = clamp(o.dots || 0), col = o.nm ? nmCol8(o.nm) : o.col || C.star, fd = o.fade === undefined ? 60 : o.fade, p = o.p === undefined ? 1 : clamp(o.p); ctx.save(); ctx.translate(x, y); ctx.rotate(o.ang || 0);
  const Y = (u) => amp * Math.sin(2 * Math.PI * (u - sp * t) / lam), g = ctx.createLinearGradient(0, 0, L, 0), a = 1 - 0.82 * q; g.addColorStop(0, rgba(col, 0)); g.addColorStop(clamp(fd / L), rgba(col, a)); g.addColorStop(clamp(1 - fd / L), rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.strokeStyle = g; ctx.lineWidth = o.w || 6; ctx.lineCap = ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 16 * K; ctx.beginPath(); for (let u = 0; u <= L * p; u += 3) u ? ctx.lineTo(u, Y(u)) : ctx.moveTo(u, Y(u)); ctx.stroke();
  if (q > 0) { const n = Math.max(3, Math.round(L / (lam * 0.62))), rn = K8.rng(o.seed || 5); for (let i = 0; i < n; i++) { const j = (rn() - 0.5) * 0.7, u = ((((i + j) / n * L + sp * t) % L) + L) % L; if (u > L * p) continue; const e = clamp(Math.min(u, L - u) / fd); photon8(u, Y(u) * (1 - 0.35 * q), (o.size || 11) * q, col, e); } } ctx.restore();
}
function photon8(x, y, r, col, a) { if (r <= 0.3) return; ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; ctx.shadowColor = col; ctx.shadowBlur = 18 * K; const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, mix(col.slice(0, 7), '#ffffff', 0.35)); g.addColorStop(1, col); dot(x, y, r, g); ctx.restore(); }
/* A rope from a hand at (x0, y) to the right end x1; one end is shaken. o: {t, lam, amp (px), sp px a second, t0: the shaking starts, hand: 0 hides it, mark: px along the rope of a painted point that only bobs, w}. Returns Y(x). */
function rope8(x0, x1, y, o) {
  o = o || {}; const t = o.t || 0, lam = o.lam || 260, sp = o.sp || 240, amp = o.amp === undefined ? 70 : o.amp, dt = t - (o.t0 || 0), Y = (x) => { const u = dt * sp - (x - x0); return u <= 0 ? y : y - amp * Math.sin(2 * Math.PI * u / lam) * clamp(u / lam * 1.6); }, w = o.w || 17;
  const path = () => { ctx.beginPath(); for (let x = x0; x <= x1; x += 4) x === x0 ? ctx.moveTo(x, Y(x)) : ctx.lineTo(x, Y(x)); }; ctx.save(); ctx.lineCap = ctx.lineJoin = 'round'; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 20 * K; ctx.shadowOffsetY = 10 * K; ctx.strokeStyle = '#6b4a24'; ctx.lineWidth = w + 3; path(); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#c08f4e'; ctx.lineWidth = w - 2; path(); ctx.stroke(); ctx.strokeStyle = 'rgba(255,232,184,.55)'; ctx.lineWidth = w * 0.26; ctx.save(); ctx.translate(0, -w * 0.22); path(); ctx.stroke(); ctx.restore();
  ctx.lineWidth = 2.6; for (let x = x0 + 6; x < x1 - 4; x += 13) { const a = Math.atan2(Y(x + 3) - Y(x - 3), 6), c = Math.cos(a), s = Math.sin(a), f = (dx, dy) => [x + dx * c - dy * s, Y(x) + dx * s + dy * c], p = f(-6, w * 0.42), q = f(6, -w * 0.42), m = f(-1.5, 0); ctx.strokeStyle = 'rgba(74,46,16,.75)'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(m[0], m[1], q[0], q[1]); ctx.stroke(); }
  if (o.mark) { const x = x0 + o.mark; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 22 * K; dot(x, Y(x), w * 0.95, C.star); ctx.restore(); circle(x, Y(x), w * 0.95, '#fff4d2', 3); }
  if (o.hand !== 0) { const hy = Y(x0 + 2); ctx.save(); ctx.translate(x0, hy); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 16 * K; let g = ctx.createLinearGradient(-190, -30, -190, 40); g.addColorStop(0, '#3f6fb4'); g.addColorStop(1, '#1b3768'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-260, -36); ctx.lineTo(-62, -30); ctx.lineTo(-62, 32); ctx.lineTo(-260, 46); ctx.closePath(); ctx.fill();
    g = ctx.createLinearGradient(0, -34, 0, 38); g.addColorStop(0, '#f3c39a'); g.addColorStop(1, '#b97a50'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-66, -22); ctx.quadraticCurveTo(-34, -34, 2, -29); ctx.quadraticCurveTo(26, -26, 26, -6); ctx.lineTo(26, 20); ctx.quadraticCurveTo(22, 34, -8, 33); ctx.quadraticCurveTo(-40, 33, -66, 24); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(110,60,30,.55)'; ctx.lineWidth = 2.4; [-12, 1, 14].forEach((x, i) => { ctx.beginPath(); ctx.moveTo(x, -26 + i * 1.5); ctx.quadraticCurveTo(x + 5, 4, x - 1, 30 - i); ctx.stroke(); });
    ctx.fillStyle = '#e8b186'; ctx.beginPath(); ctx.ellipse(-8, -27, 27, 9.5, -0.10, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); return Y;
}

/* ------------------------------------------------------------------ optics: rays that are computed, not drawn by feel */
const V2 = { add: (a, b, k) => [a[0] + b[0] * (k === undefined ? 1 : k), a[1] + b[1] * (k === undefined ? 1 : k)], dot: (a, b) => a[0] * b[0] + a[1] * b[1], unit: (a) => { const l = Math.hypot(a[0], a[1]); return [a[0] / l, a[1] / l]; }, refl: (d, n) => { const k = 2 * (d[0] * n[0] + d[1] * n[1]); return [d[0] - k * n[0], d[1] - k * n[1]]; } };
function rayPath8(pts, col, w, p, o) {  // a ray through the points [[x, y], ..], drawn to fraction p of its length, with a glow; o: {dash, flow: seconds, head}
  if (p !== undefined && p <= 0) return; let L = 0; const seg = pts.slice(1).map((q, i) => { const l = Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]); L += l; return l; }); let left = L * (p === undefined ? 1 : clamp(p)); o = o || {};
  ctx.save(); ctx.globalCompositeOperation = o.solid ? 'source-over' : 'lighter'; ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineJoin = ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 10 * K; if (o.dash) ctx.setLineDash(o.dash); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 0; i < seg.length && left > 0; i++) { const u = Math.min(1, left / (seg[i] || 1)); ctx.lineTo(mixN(pts[i][0], pts[i + 1][0], u), mixN(pts[i][1], pts[i + 1][1], u)); left -= seg[i]; } ctx.stroke(); ctx.restore();
}
/* Imaging by a thin lens, a concave mirror or a pinhole, in px. (x, y) the middle of the optic, R its half height, f its focal length; the light comes from the left. The object stands do px in front of it. Everything follows from 1/f = 1/do + 1/di.
   geom8({kind, x, y, R, f, dobj}) -> {di: image distance, m: size of the image / size of the object (negative = upside down), xi: x of the image, ray(yo, ya): the points of one ray from the object point at height yo (px, up positive) through the opening at height ya, to the image} */
function geom8(o) {
  const di = o.kind === 'pinhole' ? (o.di || o.f) : 1 / (1 / o.f - 1 / o.dobj), s = o.kind === 'mirror' ? -1 : 1, m = -di / o.dobj, xi = o.x + s * di; return { di: di, m: m, xi: xi, ray: (yo, ya, ext) => { const a = o.kind === 'pinhole' ? ya : ya, xm = o.kind === 'mirror' ? o.x - ya * ya / (4 * o.f) : o.x, P0 = [o.x - o.dobj, o.y - yo], P1 = [xm, o.y - a]; const k = o.kind === 'pinhole' ? P1[1] + (P1[1] - P0[1]) / o.dobj * di : o.y - yo * m, P2 = [xi, k]; return ext ? [P0, P1, P2, V2.add(P2, V2.add(P2, P1, -1), ext)] : [P0, P1, P2]; } };
}
/* Light from far away: a bundle of n parallel rays at angle a (radians, positive = coming down to the right) through a lens or onto a concave mirror (a true parabola, true law of reflection). (x, y) middle of the optic, R half height, f focal length, len: length of the incoming part.
   Returns the rays as point lists; the lens is a perfect thin lens: every ray ends at (x + f, y + f tan a). o: {n, ext: the ray goes on past the focus by this fraction, sph: spherical aberration 0..1, nm: colour (a glass lens then bends blue more than red), skip: the middle part that is blocked, 0..1} */
function bundle8(kind, x, y, R, f, a, len, o) {
  o = o || {}; const n = o.n || 7, d = [Math.cos(a), Math.sin(a)], out = []; for (let i = 0; i < n; i++) { const h = R * (n === 1 ? 0 : -0.92 + 1.84 * i / (n - 1)); if (o.skip && Math.abs(h) < R * o.skip) continue;
    if (kind === 'lens') { let F0 = f; if (o.nm) F0 = f * (1.5168 - 1) / (K8.nBK7(o.nm) - 1) ; if (o.sph) F0 *= 1 - 0.22 * o.sph * (h / R) * (h / R); const P1 = [x, y + h], P2 = [x + F0, y + F0 * Math.tan(a)], e = o.ext || 0; out.push([V2.add(P1, d, -len), P1, e ? V2.add(P2, V2.add(P2, P1, -1), e) : P2]); }
    else { const P0 = [x - len, y + h - len * Math.tan(a)]; let u = len; for (let k = 0; k < 12; k++) { const px = P0[0] + d[0] * u, py = P0[1] + d[1] * u - y, F1 = px - x + py * py / (4 * f), dF = d[0] + py * d[1] / (2 * f); u -= F1 / dF; } const M = V2.add(P0, d, u), nn = V2.unit([1, (M[1] - y) / (2 * f)]), r = V2.refl(d, nn), k = (x - f - M[0]) / r[0]; out.push([P0, M, V2.add(M, r, k * (1 + (o.ext || 0)))]); } } return out;
}
function lensShape8(x, y, R, o) {       // a converging lens from the side; o: {t: half thickness, a}
  o = o || {}; const b = o.t || R * 0.17; ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; ctx.beginPath(); ctx.moveTo(x, y - R); ctx.quadraticCurveTo(x + 2 * b, y, x, y + R); ctx.quadraticCurveTo(x - 2 * b, y, x, y - R); ctx.closePath(); const g = ctx.createLinearGradient(x - b, 0, x + b, 0); g.addColorStop(0, 'rgba(190,232,255,.62)'); g.addColorStop(0.45, 'rgba(90,170,235,.28)'); g.addColorStop(1, 'rgba(200,236,255,.55)'); ctx.fillStyle = g; ctx.shadowColor = C.a; ctx.shadowBlur = 20 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#d8f1ff'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
}
function mirrorShape8(x, y, R, f, o) {  // a concave mirror (parabola of focal length f) from the side, hollow behind, light from the left; o: {t: thickness, hole: half height of the hole, a}
  o = o || {}; const th = o.t || R * 0.20, X0 = (h) => x - h * h / (4 * f), part = (a, b) => { ctx.beginPath(); for (let i = 0; i <= 24; i++) { const h = mixN(a, b, i / 24); i ? ctx.lineTo(X0(h), y + h) : ctx.moveTo(X0(h), y + h); } ctx.lineTo(x + th, y + b); ctx.lineTo(x + th, y + a); ctx.closePath(); const g = ctx.createLinearGradient(x - R * R / (4 * f), 0, x + th, 0); g.addColorStop(0, '#dcecff'); g.addColorStop(0.35, '#7f9cc8'); g.addColorStop(1, '#2b3a5c'); ctx.fillStyle = g; ctx.fill(); ctx.beginPath(); for (let i = 0; i <= 24; i++) { const h = mixN(a, b, i / 24); i ? ctx.lineTo(X0(h), y + h) : ctx.moveTo(X0(h), y + h); } ctx.strokeStyle = '#f4faff'; ctx.lineWidth = 5; ctx.shadowColor = C.a; ctx.shadowBlur = 14 * K; ctx.stroke(); };
  ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; if (o.hole) { part(-R, -o.hole); part(o.hole, R); } else part(-R, R); ctx.restore();
}
/* A point of light through a round opening: the Airy pattern itself, computed. (x, y) centre, r1 = px to the first dark ring. o: {col, a, g: gamma (0.42 shows the rings, 1 = as the detector measures it)} */
function airy8(x, y, r1, o) {
  o = o || {}; const g = o.g || 0.42, col = o.col || C.star, key = 'airy' + g + col; if (!BANDS8[key]) { const n = 512, c = document.createElement('canvas'); c.width = c.height = n; const q = c.getContext('2d'), im = q.createImageData(n, n), A = rgb(col); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const r = Math.hypot(i - n / 2 + 0.5, j - n / 2 + 0.5) / (n / 2) * 4.2, u = r * 3.8317, v = u < 1e-4 ? 1 : Math.pow(2 * K8.J1(u) / u, 2), e = Math.pow(v, g) * clamp((4.2 - r) * 1.4), w = Math.pow(v, 0.8), k = (j * n + i) * 4; for (let z = 0; z < 3; z++) im.data[k + z] = A[z] + (255 - A[z]) * w; im.data[k + 3] = 255 * clamp(e); } q.putImageData(im, 0, 0); BANDS8[key] = c; }
  const R0 = r1 * 4.2; ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(BANDS8[key], x - R0, y - R0, 2 * R0, 2 * R0); ctx.restore();
}
/* The two similar triangles of a pixel on the ground. (x, yL) the lens or mirror, f px up to the detector, h px down to the ground; the detector is q px wide, so the footprint is q h / f: computed. n: detectors in the row. o: {p: how far the rays have come, col, sel: which detector is lit, row: alpha of the others, lens: 0 hides it}. Returns {gx0, gx1, w: footprint px, yg, yd}. Say 'not to scale'. */
function gsd8(x, yL, f, h, q, n, o) {
  o = o || {}; const p = o.p === undefined ? 1 : clamp(o.p), k = h / f, sel = o.sel === undefined ? (n - 1) / 2 : o.sel, X0 = (i) => x + (i - n / 2) * q, yd = yL - f, yg = yL + h, col = o.col || C.star, x0 = X0(sel), x1 = X0(sel + 1), g0 = x - (x0 - x) * k, g1 = x - (x1 - x) * k;       // straight through the middle of the lens, so the picture is turned over
  ctx.save(); if (p > 0) { const yb = mixN(yg, yL, clamp(p / 0.7)), u = (yg - yb) / h, bx = (g) => mixN(g, x, u); ctx.fillStyle = rgba(col, 0.30); ctx.beginPath(); ctx.moveTo(g0, yg); ctx.lineTo(bx(g0), yb); ctx.lineTo(bx(g1), yb); ctx.lineTo(g1, yg); ctx.closePath(); ctx.fill(); if (p > 0.7) { const v = (p - 0.7) / 0.3; ctx.beginPath(); ctx.moveTo(x, yL); ctx.lineTo(mixN(x, x0, v), yL - f * v); ctx.lineTo(mixN(x, x1, v), yL - f * v); ctx.closePath(); ctx.fillStyle = rgba(col, 0.55); ctx.fill(); }
    [[g0, x0], [g1, x1]].forEach(([g, d]) => rayPath8([[g, yg], [x, yL], [d, yd]], col, 3.5, p * 1, { solid: 1 })); } for (let i = 0; i < n; i++) { const on = i === Math.floor(sel) && p >= 0.98; pix8(X0(i), yd - q * 0.9, q, on ? 1 : 0.12, { col: col, a: i === Math.floor(sel) ? 1 : o.row === undefined ? 0.9 : o.row }); }
  if (o.lens !== 0) { ctx.save(); ctx.translate(x, yL); ctx.rotate(Math.PI / 2); lensShape8(0, 0, Math.max(52, q * n * 0.75), { t: 13 }); ctx.restore(); } ctx.restore(); return { gx0: Math.min(g0, g1), gx1: Math.max(g0, g1), w: Math.abs(g1 - g0), yg: yg, yd: yd };
}

/* ------------------------------------------------------------------ detectors */
function pix8(x, y, s, v, o) {          // one detector, a square of side s with its corner at (x, y), lit to v 0..1
  o = o || {}; const e = Math.max(1, s * 0.05), col = o.col || C.star; ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; const g = ctx.createLinearGradient(x, y, x + s, y + s); g.addColorStop(0, mix('#22345c', col, v)); g.addColorStop(1, mix('#101a34', mix(col, '#7a4a10', 0.25), v)); rrect(x + e, y + e, s - 2 * e, s - 2 * e, s * 0.10); if (v > 0.6) { ctx.shadowColor = col; ctx.shadowBlur = 14 * K * v; } ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(160,190,240,.55)'; ctx.lineWidth = Math.max(1.2, s * 0.035); ctx.stroke(); ctx.restore();
}
/* A grid of detectors, or of a picture's pixels: val(i, j) -> 0..1 brightness; o: {num(i, j) -> text in the cell or null, grey: 1 = shades of grey as a picture, gap, a, col, edge} */
function det8(x, y, nx, ny, s, val, o) {
  o = o || {}; const gap = o.gap === undefined ? Math.max(1.5, s * 0.05) : o.gap; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = clamp(val(i, j)), px = x + i * s, py = y + j * s; if (o.grey) { const c = Math.round(14 + 236 * Math.pow(v, 0.85)); ctx.fillStyle = 'rgb(' + c + ',' + c + ',' + Math.min(255, c + 4) + ')'; ctx.fillRect(px + gap / 2, py + gap / 2, s - gap, s - gap); } else pix8(px, py, s, v, { col: o.col }); const q = o.num && o.num(i, j); if (q !== null && q !== undefined && q !== false && q !== '') text(String(q), px + s / 2, py + s / 2 + 1, v > (o.grey ? 0.40 : 0.55) ? C.onStar : C.text, F.SN(Math.round(s * (String(q).length > 3 ? 0.30 : 0.38)))); } if (o.edge) { ctx.save(); ctx.strokeStyle = o.edge; ctx.lineWidth = 4; rrect(x - 4, y - 4, nx * s + 8, ny * s + 8, 8); ctx.stroke(); ctx.restore(); }
}
function gauge8(x, y, w, h, u, o) {     // light in one pixel: an upright glass filled to u; green when it is enough, pink when it is short. (x, y) top left. o: {need: the level that is enough (0.45), t}
  o = o || {}; const need = o.need === undefined ? 0.45 : o.need, col = mix(C.d, C.star, clamp((u - need * 0.75) / (need * 0.4))), yy = y + h - (h - 8) * clamp(u) - 4; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 20 * K; rrect(x, y, w, h, w * 0.26); ctx.fillStyle = 'rgba(12,20,42,.88)'; ctx.fill(); ctx.restore(); ctx.save(); rrect(x + 4, y + 4, w - 8, h - 8, w * 0.22); ctx.clip(); const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, mix(col, '#000000', 0.15)); g.addColorStop(0.35, mix(col, '#ffffff', 0.45)); g.addColorStop(1, col); ctx.fillStyle = g; ctx.shadowColor = col; ctx.shadowBlur = 20 * K; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, yy); for (let i = 0; i <= 12; i++) ctx.lineTo(x + w * i / 12, yy + 2.5 * Math.sin(i * 0.9 + (o.t || 0) * 5)); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.save(); rrect(x, y, w, h, w * 0.26); ctx.strokeStyle = 'rgba(235,242,255,.8)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); const yn = y + h - (h - 8) * need - 4; line(x - 12, yn, x + w + 12, yn, C.text, 3.5, [8, 8]); return { y: yy, yn: yn, col: col };
}

/* ------------------------------------------------------------------ the chapter's chain: from the car to the picture, five links */
const LINK8 = [{ q: 'What leaves the car?', col: C.star }, { q: 'How is a sharp image made?', col: C.a }, { q: 'Which light is worth measuring?', col: C.e }, { q: 'What sets the smallest detail?', col: C.c }, { q: 'How does light become numbers?', col: C.b }];
function link8(k, x, y, r, o) {         // the round sign of topic k + 1: 0 a wave and portions, 1 a mirror and its focus, 2 the spectrum with one band, 3 a spot on pixels, 4 a row of detectors and a number. o: {t, on: false = dim}
  o = o || {}; const t = o.t || 0, col = LINK8[k].col, s = r / 50; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.on === false) ctx.globalAlpha *= 0.5; ctx.save(); ctx.shadowColor = o.glow ? col : 'rgba(0,3,12,.7)'; ctx.shadowBlur = (o.glow ? 30 : 16) * K; const g0 = ctx.createRadialGradient(-14, -18, 4, 0, 0, 54); g0.addColorStop(0, '#1c2a4d'); g0.addColorStop(1, '#080e20'); dot(0, 0, 50, g0); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 47, 0, 7); ctx.clip(); ctx.lineCap = ctx.lineJoin = 'round';
  if (k === 0) { ctx.strokeStyle = C.star; ctx.lineWidth = 5; ctx.beginPath(); for (let i = -50; i <= 50; i += 2) { const v = -8 - 17 * Math.sin((i - t * 30) * 0.165); i > -50 ? ctx.lineTo(i, v) : ctx.moveTo(i, v); } ctx.stroke(); for (let i = 0; i < 5; i++) { const u = ((i * 22 + t * 30) % 110) - 55; photon8(u, 25, 6, C.star); } }
  if (k === 1) { mirrorShape8(32, 0, 32, 34, { t: 8 }); [-24, -12, 12, 24].forEach((h) => { const xm = 32 - h * h / 136; line(-50, h, xm, h, C.star, 3.2); line(xm, h, -2, 0, C.star, 3.2); }); photon8(-2, 0, 6, C.star); }
  if (k === 2) { rainbow8(-44, -10, 88, 30, 700, 400, 6); ctx.fillStyle = 'rgba(6,10,26,.60)'; ctx.fillRect(-44, -10, 30, 30); ctx.fillRect(8, -10, 40, 30); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.strokeRect(-14, -16, 22, 42); tri([-3, -20], [-11, -34], [5, -34], '#ffffff'); }
  if (k === 3) { for (let i = -2; i <= 2; i++) { line(i * 19 + 9.5, -50, i * 19 + 9.5, 50, 'rgba(160,190,240,.55)', 2); line(-50, i * 19 + 9.5, 50, i * 19 + 9.5, 'rgba(160,190,240,.55)', 2); } airy8(0, 0, 17 + 3 * Math.sin(t * 2), { col: '#67dab2', g: 0.5 }); }
  if (k === 4) { for (let i = 0; i < 4; i++) pix8(-42 + i * 21, -26, 21, [0.2, 0.55, 1, 0.35][(i + Math.floor(t * 2)) % 4], { col: C.b }); text('184', 0, 20, C.text, F.SN(30)); }
  ctx.restore(); circle(0, 0, 49, col, o.glow ? 5 : 3.5); ctx.restore();
}
/* The whole chain on one line, in reading order: a round picture of the car, five links, the finished picture. o: {p: how far it is drawn 0..1, on: k -> brightness 0..1 of link k (default 1), r: radius of a link (46), R: of the two ends (66), t, num: 1 = numbers under the links}. x0 and x1: the centres of the two ends in reading order. Returns X(k): px of link k. */
function chain8(y, x0, x1, o) {
  o = o || {}; const t = o.t || 0, r = o.r || 46, R0 = o.R || 66, p = o.p === undefined ? 1 : clamp(o.p), Xk = (k) => X(mixN(x0, x1, (k + 1) / 6)); const on = o.on || (() => 1);
  for (let k = 0; k < 6; k++) { const a = X(mixN(x0, x1, k / 6)), b = X(mixN(x0, x1, (k + 1) / 6)), sg = Math.sign(b - a), ra = k ? r : R0, rb = k === 5 ? R0 : r, u = clamp(p * 6 - k); if (u > 0) { const xa = a + sg * (ra - 6), xb = b - sg * (rb - 6), q = xa + (xb - xa) * u, n = 3, lw = Math.max(5, r * 0.16); ctx.save(); ctx.beginPath(); ctx.rect(Math.min(xa, q), y - 60, Math.abs(q - xa), 120); ctx.clip(); for (let i = 0; i < n; i++) { const cx = mixN(xa, xb, (i + 0.5) / n), wl = Math.abs(xb - xa) / n * 0.72; ctx.strokeStyle = '#0a1022'; ctx.lineWidth = lw + 4; rrect(cx - wl * 0.72, y - (i % 2 ? 4 : r * 0.24), wl * 1.44, i % 2 ? 8 : r * 0.48, r * 0.24); ctx.stroke(); const g = ctx.createLinearGradient(0, y - r * 0.3, 0, y + r * 0.3); g.addColorStop(0, '#f1f5fd'); g.addColorStop(0.5, '#8794b0'); g.addColorStop(1, '#4a5674'); ctx.strokeStyle = g; ctx.lineWidth = lw; ctx.stroke(); } ctx.restore(); } }
  const end = (x, fn, a) => { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(0.6 + 0.4 * a, 0.6 + 0.4 * a); ctx.translate(-x, -y); ctx.globalAlpha *= clamp(a * 1.5); mag8(0, 0, 0, x, y, R0, fn); ctx.restore(); }; end(X(x0), () => ground8('city', X(x0) - R0, y - R0, 2 * R0, 2 * R0, o.car || 9, { cy: -0.2 }), 1);
  for (let k = 0; k < 5; k++) { const u = eo3(clamp(p * 6 - k - 0.55)); if (u <= 0) continue; const x = Xk(k), b = on(k); ctx.save(); ctx.translate(x, y); ctx.scale(0.5 + 0.5 * u, 0.5 + 0.5 * u); ctx.translate(-x, -y); ctx.globalAlpha *= u; link8(k, x, y, r, { t: t, on: b > 0.3, glow: b > 0.95 }); ctx.restore(); if (o.num) grp(u, () => badge(k + 1, x, y + r + 26, 17, LINK8[k].col, b > 0.3)); }
  end(X(x1), () => ground8('city', X(x1) - R0, y - R0, 2 * R0, 2 * R0, o.car || 9, { cy: -0.2, gsd: 0.6, grey: 1 }), eo3(clamp(p * 6 - 5.3) / 0.7)); return Xk;
}

/* ------------------------------------------------------------------ the 3-D layer of this chapter: a telescope cut open, and the ground under the satellite */
const FX8 = (() => {
  let Rn = null, env = null, TL8 = null, GR = null; const HP = Math.PI / 2;
  const aim = (c, o) => { c.fov = o.fov || 30; c.up.set(...(o.up || [0, 1, 0])); c.position.set(...o.cam); c.lookAt(...(o.look || [0, 0, 0])); c.setViewOffset(W, H, -(o.dx || 0), -(o.dy || 0), W, H); c.updateProjectionMatrix(); c.updateMatrixWorld(); };
  const projector = (c, g) => { const m = new THREE.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); if (g) { g.updateMatrixWorld(); m.multiply(g.matrixWorld); } const v = new THREE.Vector4(); return (a) => { v.set(a[0], a[1], a[2] || 0, 1).applyMatrix4(m); return { x: (v.x / v.w * 0.5 + 0.5) * W, y: (0.5 - v.y / v.w * 0.5) * H, d: v.w, off: v.w <= 0 }; }; };
  function init() {
    if (!Rn) { Rn = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); Rn.toneMapping = THREE.ACESFilmicToneMapping; Rn.shadowMap.enabled = true; Rn.shadowMap.type = THREE.PCFSoftShadowMap;
      const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: 'varying vec3 d; void main(){ vec3 q = normalize(d); vec3 c = vec3(.03,.04,.07) + vec3(.16,.30,.52) * smoothstep(-.1,-.9,q.y) * 1.3 + vec3(1.,.94,.84) * 9. * smoothstep(.93,.99,dot(q, normalize(vec3(-.35,.6,.7)))) + vec3(.6,.7,.95) * .9 * smoothstep(.2,1.,dot(q, normalize(vec3(-.9,.1,.45)))); gl_FragColor = vec4(c,1.); }' }))); env = new THREE.PMREMGenerator(Rn).fromScene(es, 0.03).texture; }
    Rn.setPixelRatio(1); Rn.setSize(Math.round(W * K), Math.round(H * K), false);
  }
  function put(s, c) { Rn.setClearColor(0x000000, 0); Rn.render(s, c); ctx.drawImage(Rn.domElement, 0, 0, W, H); }
  /* ---- the telescope: metres, x along the light (it comes from -x), the front of the main mirror at x = 0, everything with z > 0 is cut away */
  function buildTele() {
    const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, W / H, 0.05, 100), g = new THREE.Group(); s.add(g); s.environment = env; const std = (col, r, m, o) => new THREE.MeshStandardMaterial(Object.assign({ color: col, roughness: r, metalness: m, side: THREE.DoubleSide, envMapIntensity: 1.1 }, o || {}));
    const M = { foil: std(0xf0b452, 0.40, 0.62), dark: std(0x3a4663, 0.62, 0.35), alu: std(0xc9d1de, 0.36, 0.85), cut: std(0xe8edf6, 0.55, 0.2), glassCut: std(0x9fc6e8, 0.35, 0.1), mir: std(0xf2f7ff, 0.06, 1, { envMapIntensity: 1.6 }), ccd: std(0x1b3f8f, 0.25, 0.4), box: std(0x55637f, 0.5, 0.5), cell: std(0x163274, 0.28, 0.4) };
    const add = (geo, m, p, par) => { const x = new THREE.Mesh(geo, m); if (p) x.position.set(...p); x.castShadow = x.receiveShadow = true; (par || g).add(x); return x; };
    const half = (pts, m, par) => { const q = new THREE.LatheGeometry(pts.map(([x, r]) => new THREE.Vector2(r, x)), 72, HP, Math.PI), x = add(q, m, null, par); x.rotation.z = -HP; return x; };           // a turned part, half of it: [x, r] pairs
    const face = (poly, m, par, z) => { [1, -1].forEach((k) => { const sh = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x, y * k))); const q = add(new THREE.ShapeGeometry(sh), m, [0, 0, z || 0], par); q.castShadow = false; }); };      // the cut surface, above and below the axis
    const F1 = K8.t2.F1, Rm = K8.t2.D / 2, sag = (r) => -r * r / (4 * F1), hole = 0.10, N = 26, front = Array.from({ length: N + 1 }, (_, i) => { const r = mixN(hole, Rm, i / N); return [sag(r), r]; });
    half(front, M.mir); half([[0.14, hole], [0.14, Rm]], M.box); half([[sag(Rm), Rm], [0.14, Rm]], M.glassCut); half([[0, hole], [0.14, hole]], M.box);
    const skin = 0.014; face(front.concat(front.slice().reverse().map(([x, r]) => [x + skin, r])), M.glassCut); face([[0.14 - skin, hole], [0.14, hole], [0.14, Rm], [0.14 - skin, Rm]], M.glassCut); for (let i = 0; i <= 7; i++) { const r = mixN(hole, Rm - skin, i / 7); face([[sag(r), r], [0.14, r], [0.14, r + skin], [sag(r), r + skin]], M.glassCut); }       // hollow behind, with ribs
    const x0 = -2.12, x1 = 0.24, ro = 0.655, ri = 0.625; half([[x0, ro], [x1, ro]], M.foil); half([[x0, ri], [x1, ri]], M.dark); half([[x0, ri], [x0, ro]], M.alu); face([[x0, ri], [x1, ri], [x1, ro], [x0, ro]], M.cut); half([[x1, 0.12], [x1, ro]], M.alu); face([[x1, 0.12], [x1 + 0.035, 0.12], [x1 + 0.035, ro], [x1, ro]], M.cut);
    [-1.75, -1.4, -1.05, -0.7, -0.35].forEach((x) => { half([[x, 0.575], [x, ri]], M.dark); face([[x, 0.575], [x + 0.012, 0.575], [x + 0.012, ri], [x, ri]], M.box); }); half([[-0.62, 0.070], [0.05, 0.095]], M.dark); face([[-0.62, 0.070], [0.05, 0.095], [0.05, 0.105], [-0.62, 0.080]], M.box);
    // the small mirror on its three arms
    const sec = new THREE.Group(); g.add(sec); const r2 = 0.112, S2 = Array.from({ length: 13 }, (_, i) => { const r = r2 * i / 12; return [K8.t2.sec(r, 1.8) + 1.8, r]; }); half(S2, M.mir, sec); face(S2.concat([[-0.05, r2], [-0.05, 0]]), M.glassCut, sec); half([[-0.05, 0.001], [-0.05, r2], [S2[12][0], r2]], M.box, sec); half([[-0.16, 0.001], [-0.16, 0.075], [-0.05, 0.075]], M.alu, sec); face([[-0.16, 0], [-0.05, 0], [-0.05, 0.075], [-0.16, 0.075]], M.box, sec);
    [[0, -1], [0.88, -0.47], [-0.88, -0.47]].forEach(([y, z]) => { const a = add(new THREE.BoxGeometry(0.05, 0.55, 0.012), M.alu, [-0.10, y * 0.35, z * 0.35], sec); a.rotation.x = Math.atan2(z, y); });
    // the detector and the body of the satellite behind the telescope
    add(new THREE.BoxGeometry(0.05, 0.30, 0.30), M.box, [0.60 + 0.030, 0, -0.10]); add(new THREE.BoxGeometry(0.012, 0.20, 0.20), M.ccd, [0.60, 0, -0.10]);
    const bx = [x1 + 0.035, 1.55], bh = 0.76; add(new THREE.BoxGeometry(bx[1] - bx[0], 2 * bh, 0.02), M.dark, [(bx[0] + bx[1]) / 2, 0, -bh]); [1, -1].forEach((k) => { add(new THREE.BoxGeometry(bx[1] - bx[0], 0.03, bh), M.foil, [(bx[0] + bx[1]) / 2, k * bh, -bh / 2]); }); add(new THREE.BoxGeometry(0.03, 2 * bh, bh), M.foil, [bx[1], 0, -bh / 2]); face([[bx[0], bh - 0.02], [bx[1], bh - 0.02], [bx[1], bh + 0.015], [bx[0], bh + 0.015]], M.cut, null, 0.002); face([[bx[1] - 0.015, 0], [bx[1] + 0.02, 0], [bx[1] + 0.02, bh], [bx[1] - 0.015, bh]], M.cut, null, 0.002);
    [[1.12, 0.42, 0.42, 0.34], [1.12, -0.40, 0.42, 0.36], [0.72, 0.52, 0.26, 0.22], [0.72, -0.50, 0.26, 0.24]].forEach(([x, y, w, h]) => add(new THREE.BoxGeometry(w, h, 0.4), M.box, [x, y, -0.42]));
    const cc = document.createElement('canvas'); cc.width = 256; cc.height = 512; const q = cc.getContext('2d'); q.fillStyle = '#93a2bd'; q.fillRect(0, 0, 256, 512); for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const k = q.createLinearGradient(i * 64, j * 64, i * 64 + 64, j * 64 + 64); k.addColorStop(0, '#24509f'); k.addColorStop(1, '#0d2257'); q.fillStyle = k; q.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); q.fillStyle = 'rgba(200,215,245,.4)'; q.fillRect(i * 64 + 21, j * 64 + 3, 2, 58); q.fillRect(i * 64 + 42, j * 64 + 3, 2, 58); }
    const tx = new THREE.CanvasTexture(cc); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; M.cells = std(0xffffff, 0.3, 0.35, { map: tx }); const wings = new THREE.Group(); g.add(wings); [1, -1].forEach((k) => { add(new THREE.BoxGeometry(0.05, 0.34, 0.05), M.alu, [0.95, k * (bh + 0.17), -0.4], wings); for (let i = 0; i < 2; i++) { add(new THREE.BoxGeometry(0.86, 1.30, 0.03), M.alu, [0.95, k * (bh + 1.0 + i * 1.36), -0.42], wings); add(new THREE.PlaneGeometry(0.82, 1.26), M.cells, [0.95, k * (bh + 1.0 + i * 1.36), -0.40], wings); } });
    const key = new THREE.DirectionalLight(0xfff3e0, 2.6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 20 }); key.shadow.bias = -0.002; key.shadow.normalBias = 0.02; s.add(key, key.target, new THREE.AmbientLight(0x9fb4e8, 0.55)); TL8 = { s: s, c: c, g: g, sec: sec, key: key, wings: wings };
  }
  function tele(o) {
    if (!TL8) buildTele(); const M = TL8; aim(M.c, Object.assign({ cam: [-0.9, 1.0, 7.2], look: [-0.45, 0, 0], fov: 28 }, o)); M.key.position.set(...G3.mul(G3.unit(o.sun || [-0.45, 0.62, 0.72]), 9)); M.g.scale.setScalar(o.scale || 1); M.g.rotation.set(...(o.rot || [0, 0, 0])); M.g.position.set(...(o.at || [0, 0, 0])); M.sec.position.set(-(o.d || 1.8), 0, 0); M.wings.visible = o.wings !== false; put(M.s, M.c); return projector(M.c, M.g);
  }
  /* ---- the ground: a real picture lying flat, kilometres, x along the flight, z towards the viewer, height y */
  function buildGround() {
    const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(36, W / H, 0.1, 400), tex = {}, u = (v) => ({ value: v });
    Object.entries({ port: IMG.port, city: IMG.city15 }).forEach(([k, im]) => { if (!im) return; const t = new THREE.Texture(im); t.needsUpdate = true; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; tex[k] = t; });
    const m = new THREE.ShaderMaterial({ transparent: true, toneMapped: false, uniforms: { tx: u(null), sz: u(new THREE.Vector2(40, 22.5)), a0: u(-99), a1: u(-99), z0: u(0), hw: u(6.5), dimv: u(0.45), cp: u(new THREE.Vector3()), hz: u(0.35) }, vertexShader: 'varying vec3 p; void main(){ p = position; vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'uniform sampler2D tx; uniform vec2 sz; uniform float a0, a1, z0, hw, dimv, hz; uniform vec3 cp; varying vec3 p; void main(){ vec2 uv = vec2(p.x / sz.x + .5, .5 - p.z / sz.y); vec3 c = texture2D(tx, uv).rgb; float e = min(min(uv.x, 1. - uv.x), min(uv.y, 1. - uv.y)); float in1 = step(a0, p.x) * step(p.x, a1) * step(abs(p.z - z0), hw); float g = dot(c, vec3(.3, .6, .1)); c = mix(mix(vec3(g), c, .55) * dimv, c * 1.12, in1); float d = length(cp - p); c = mix(c, vec3(.36, .55, .82), hz * smoothstep(14., 60., d)); gl_FragColor = vec4(c, smoothstep(0., .035, e)); }' });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); pl.rotation.x = -HP; s.add(pl); GR = { s: s, c: c, m: m, pl: pl, tex: tex };
  }
  function ground(o) {
    if (!GR) buildGround(); const Q = GR, U = Q.m.uniforms, big = o.pic === 'city' ? [15.36, 8.64] : [40, 22.5]; aim(Q.c, o); Q.pl.scale.set(big[0], big[1], 1); U.tx.value = Q.tex[o.pic === 'city' ? 'city' : 'port']; U.sz.value.set(big[0], big[1]); U.a0.value = o.a0 === undefined ? -99 : o.a0; U.a1.value = o.a1 === undefined ? -99 : o.a1; U.z0.value = o.z0 || 0; U.hw.value = o.hw || 6.5; U.dimv.value = o.dim === undefined ? 0.45 : o.dim; U.hz.value = o.haze === undefined ? 0.35 : o.haze; U.cp.value.set(...o.cam); put(Q.s, Q.c); return projector(Q.c);
  }
  return { init, tele, ground, aim, projector };
})();
/* The telescope of the chapter's example (main mirror 1.1 m, its focal length 2.2 m, small mirror at o.d = 1.8 m, detector 0.6 m behind the main mirror: 13.2 m of focal length in a 2.4 m telescope), cut open along its axis, with the satellite's body and panels.
   o: options of the camera {cam, look, fov, dx, dy} plus {d, wings: false, rot, scale, sun}. Returns B([x, y, z] in metres) -> {x, y}: x along the light, main mirror at 0, detector at 0.6, y up. */
const tele8 = (o) => FX8.tele(o || {});
/* Rays through that telescope: exact parabola, exact hyperbola, exact law of reflection. ang: direction of the incoming light in degrees (0 = along the axis; it is the ground point seen); d as above. Returns lists of points in metres: [entry, main mirror, small mirror, detector].
   teleRays8 only computes; teleDraw8(B, rays, col, p, w) draws them, grown to p 0..1. o: {n: rays (6), from: x where they start (-3.4)} */
function teleRays8(ang, o) {
  o = o || {}; const d = o.d || 1.8, T2 = K8.t2, a = (ang || 0) * D2R, D0 = [Math.cos(a), Math.sin(a)], n = o.n || 6, out = [], x0 = o.from === undefined ? -3.4 : o.from, hs = Array.from({ length: n / 2 }, (_, i) => mixN(0.24, 0.53, n > 2 ? i / (n / 2 - 1) : 0.7)); [1, -1].forEach((s) => hs.forEach((h) => {
    const P0 = [x0, s * h + (x0) * Math.tan(a)], solve = (P, D, f, u) => { for (let k = 0; k < 30; k++) { const e = 1e-6, v = f(V2.add(P, D, u)), w = f(V2.add(P, D, u + e)); u -= v / ((w - v) / e); } return u; }, norm = (P, f) => { const e = 1e-6, v = f(P); return V2.unit([(f([P[0] + e, P[1]]) - v) / e, (f([P[0], P[1] + e]) - v) / e]); };
    const prim = (P) => P[0] + P[1] * P[1] / (4 * T2.F1), sec = (P) => P[0] - T2.sec(P[1], d), M = V2.add(P0, D0, solve(P0, D0, prim, -x0)), D1 = V2.refl(D0, norm(M, prim)), S0 = V2.add(M, D1, solve(M, D1, sec, d)), D2 = V2.refl(D1, norm(S0, sec)), u = (T2.B - S0[0]) / D2[0]; out.push([P0, M, S0, V2.add(S0, D2, u)]); })); return out;
}
function teleDraw8(B, rays, col, p, w) { rays.forEach((r) => rayPath8(r.map((q) => { const z = B([q[0], q[1], 0]); return [z.x, z.y]; }), rgba(col, 0.92), w || 3, p, { solid: 1 })); }
/* The satellite over a real picture of the ground, taking it line by line. Everything on the ground is to scale: the port is 40 x 22.5 km, the strip sw km wide, the line of pixels moves at the true ground speed (K8.vg(500) = 7.06 km/s) times o.speed. The height of the satellite is not: say 'height not to scale'.
   o: {t: seconds since the start, x0: km where the line starts (-17), sw (9), speed (1), pic: 'port' | 'city' (15.4 x 8.6 km), h: height drawn in km (5.4), cam, look, fov, scale: size of the satellite, dim: brightness of the ground not yet taken, beam: 0..1, line: 0..1, tdi: rows, follow: how much the camera moves along 0..1}. Returns {P, B, x: km of the line, a, b: ends of the line in px, s: the camera of the satellite in px} */
function fly8(t, o) {
  o = o || {}; const v = K8.vg(500) * (o.speed === undefined ? 1 : o.speed), x = (o.x0 === undefined ? -17 : o.x0) + v * (o.t === undefined ? t : o.t), hw = (o.sw || 9) / 2, fx = x * (o.follow || 0), cam = G3.add(o.cam || [-8, 17, 10.5], [fx, 0, 0]), look = G3.add(o.look || [-8, 0, 0.2], [fx, 0, 0]), h = o.h || 5.4, c = { cam: cam, look: look, fov: o.fov || 34, dx: o.dx || 0, dy: o.dy || 0 };
  const P = FX8.ground(Object.assign({ pic: o.pic, a0: o.x0 === undefined ? -17 : o.x0, a1: x, hw: hw, dim: o.dim, haze: o.haze, z0: o.z0 }, c)), q = P([x, h, o.z0 || 0]), a = P([x, 0, (o.z0 || 0) - hw]), b = P([x, 0, (o.z0 || 0) + hw]), dir = G3.unit(G3.add(cam, [x, h, o.z0 || 0], -1)), bm = o.beam === undefined ? 1 : o.beam, S0 = { cam: G3.mul(dir, 9), fov: 36, scale: o.scale || 0.5, dx: q.x - 640, dy: q.y - 360, sun: [-0.5, 0.8, 0.5], bloom: 0.18 };
  const m = { x: q.x, y: q.y + 26 * (o.scale || 0.5) * 2 }; if (bm > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(m.x, m.y, (a.x + b.x) / 2, (a.y + b.y) / 2); g.addColorStop(0, rgba(C.star, 0.42 * bm)); g.addColorStop(1, rgba(C.star, 0.10 * bm)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.closePath(); ctx.fill(); ctx.restore(); line(m.x, m.y, a.x, a.y, rgba(C.star, 0.5 * bm), 2); line(m.x, m.y, b.x, b.y, rgba(C.star, 0.5 * bm), 2); }
  if (o.line !== 0) { const n = 34, wx = 0.34; for (let i = 0; i < n; i++) { const z0 = (o.z0 || 0) - hw + 2 * hw * (i + 0.1) / n, z1 = (o.z0 || 0) - hw + 2 * hw * (i + 0.9) / n, r = [P([x - wx, 0, z0]), P([x + wx, 0, z0]), P([x + wx, 0, z1]), P([x - wx, 0, z1])]; ctx.save(); ctx.globalAlpha *= o.line === undefined ? 1 : o.line; ctx.fillStyle = i % 2 ? '#ffd97f' : C.star; ctx.shadowColor = C.star; ctx.shadowBlur = 10 * K; ctx.beginPath(); r.forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  const B = o.sat === false ? null : G3.sat(S0); return { P: P, B: B, x: x, a: a, b: b, s: m, q: q };
}
/* The satellite 500 km up, to scale, seen from the side over the edge of the Earth; z 0 (near, the height fills the frame) .. 1 (the whole globe, the satellite a dot). It passes over (lat, lon) at t = o.t0 with the true angular speed. o: {t0, lat, lon, hdg, sat: size (0.9; 0 = a dot), sun, dx, dy, key: star field, fov0: the near view (2.45)}.
   Returns {P, q: the satellite in px, g: the ground point under it in px, T} */
function limb8(t, z, o) {
  o = o || {}; const w = K8.OMEGA500, T0 = track8(o.lat === undefined ? 45.5 : o.lat, o.lon === undefined ? -122.6 : o.lon, o.hdg === undefined ? 190 : o.hdg, 1 + 500 / RE, w * (o.speed || 1) * (t - (o.t0 || 0))), up = mixN(1.035, 0.2, z || 0), fv = o.fov0 || 2.45, fov = fv * Math.pow(27 / fv, z || 0), sun = T0.m(o.sun || [0.35, 0.75, 0.75]);
  skyBack(t, { key: o.key || 9 }); const P = G3.earth({ cam: G3.add(G3.mul(T0.U, up), T0.R, 6), look: G3.mul(T0.U, up), up: T0.U, fov: fov, sun: sun, sky: false, bloom: 0.2, dx: o.dx || 0, dy: o.dy || 0, clouds: o.clouds === undefined ? 0.85 : o.clouds }), q = P(T0.S), g = P(T0.U), k = Math.pow(1 - (z || 0), 1.6), sz = o.sat === undefined ? 0.9 : o.sat;
  if (sz * k > 0.03) G3.sat({ cam: [3.4, 1.5, 9], fov: 40, sun: o.sun || [0.35, 0.75, 0.75], dx: q.x - 640, dy: q.y - 360, scale: sz * k, bloom: 0.2 }); else { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(q.x, q.y, 6, C.starHot); ctx.restore(); } return { P: P, q: q, g: g, T: T0 };
}
