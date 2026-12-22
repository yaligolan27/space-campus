/* Chapter 7 videos (the space environment): what they share, over core.js, ch01_kit.js, hq.js and space3d.js, in this order; ch06_kit.js is not needed.
   Copy ch07_opening.html for a new page. The page's init() must be: init() { G3.init(); FX7.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); }

   WHAT HOLDS EVERYWHERE
   - One unit = one Earth radius, world axes of space3d.js (y = north pole). cam below = the options object given to G3.earth ({cam, look, up, fov, sun, spin, dx, dy}): give the same object to
     belts7, bubble7 and anomaly7 and they sit on the globe. P = the projector that G3.earth returns; P(v).hid is true behind the globe. Order: G3.earth, then belts7 / bubble7, then lines and dots.
   - The Sun is always on the left (sun: [-1, 0, 0] or near it), in both languages. Pictures of space are not mirrored; move a globe aside with dx: SX(190).
   - Colours: air C.a, heat C.b, cold C.ice, damage and debris C.d, field and trapped particles C.e, protection C.c, result C.star. Inner belt BELT_IN (pink), outer belt BELT_OUT (violet).
   - Near the Earth and for narrow lenses (fov under 15) use sky: 'still' in G3.earth. A camera lower than about 300 km needs a small hs (hs = height in radii / 4.6), or the glow is cut at eye level.
   - Every picture is a function of t only. Cost of one frame at scale 1: belts7, bubble7, star7 40 to 120 ms each; one globe + one satellite + two of these is a good limit.

   NUMBERS AND MODELS: K7 (copied from the chapter's simulations sims/00-shared.js and t1..t5, so the video and the page give the same number)
     K7.rho(h, act) density in kg/m3 at h km, act 0 quiet Sun, 1 mean, 2 extreme;  gasT(h, act) K;  molm(h) g/mol;  ncm3(h, act) molecules per cm3;  above(h) share of the air above h
     K7.field(lat, lon, h, n) field in nT (IGRF-14 to order n);  dipole(mlat, r) nT;  B0;  TILT 9.2 degrees;  POLE_LAT, POLE_LON the geomagnetic pole
     K7.sub({a, inc, node, M0}, t) -> [lat, lon, a, u] ground point after t seconds, the Earth's turn included;  period(a) s;  eclipse(h, beta) share of the orbit;  R_GEO;  ISS_H 420;  degC(kelvin) text
     K7.SSN, SSN_S monthly and smoothed sunspot numbers from SSN_Y0;  PRED, PRED_T0 the forecast;  SSN_LAST
     K7.t2  COAT.black|white|alu|osr {a, e};  balance(coat, angle) -> {q, T};  cycle(coat, mm, orbits);  cool(t0C, eps, air, minutes);  halfTime(hist);  blanket(layers, tOut);  T_ORB, ECL, T_HOT, T_COLD, T_WALL
     K7.t3  mass(mm) kg and energy(mm, km/s) J of an aluminium ball;  count(mm) objects larger than mm;  cascade(alt, p, stop, years);  shift(dv, t) m along the track;  POP, TRACKED, SHELL
     K7.t4  beta(MeV);  tLight, tProton(MeV), tCloud(km/s) seconds from the Sun;  ssn, smooth, cycleOf, peak;  gyro(v, B) -> {r, T};  ram(n, v) nPa;  standoff(n, v) nose in radii;  mpause(r0, angle) shape;  GEO_RE 6.6
     K7.t5  PART.p|e;  mirrorLat(pitch), mirrorAlt(pitch, L), lossCone(L) degrees;  periods(part, L, pitch) s;  inner(L), outer(L) strength 0..1;  DOSE, dose(key, mm) rad a year;  saaDay(h, inc);  B_BELT 20,500 nT;  COTS, HARD rad

   GENERAL
     ltr(s)                                      a number with a sign or a unit that must not turn inside Hebrew
     trackV(U0, F0, r, u), track7(lat, lon, hdg, r, u)   a place on a great circle, u radians on: {S place, F forward, U up, R right, m(v) own axes -> world}
     chase({lat, lon, hdg, r, u, cam, look, fov, sun, dx, dy, k, sat: {options of G3.sat} | false, earth: {...}})   a satellite and the ground it flies over, one camera -> {P, B, T}
     layer7(key, fn, w, h)                       draws fn on a clear sheet -> {cv, r: what fn returned}; to move, fade or tint a whole picture
     count7(s, full, x, y, size, col)            a running number that does not jump; full = its longest form
     note7(s, x, y, align)                       the small 26 px note ('not to scale', 'illustration', 'altitude to scale', 'sizes not to scale' are translated here)
     pill7(s, x, y, col, {size, a, fill})        a name on a dark pill -> its width
     thermo7(x, y, h, u, col, {marks: [[u, text]], side: 1 | -1})   a glass thermometer: bulb at (x, y), h px tall, filled to u 0..1; marks are ready texts (use K7.degC or ltr) at a height u; gives back the y of the top of the liquid

   THE FIELD AND THE PARTICLES
     axis7(spin, tilt)                           unit vector to the geomagnetic north pole for an Earth turned by spin (true tilt and longitude unless tilt is given)
     frame7(Z, ref) -> {X, Y, Z, p(L, latitude, longitude)}   magnetic axes; ref = where longitude 0 points (default +x: that line lies in the plane of the picture for a camera on +z)
     lam7(L, r), linePts7(A, L, phi, n, p)       the latitude where a line meets radius r; the points of one field line
     dipole7(P, {spin, tilt, ref, L: [1.5, 2.3, 3.6, 5.4], n, p, col, w, a, back, arrows, axis, axisL, phi, glow, depth}) -> A   the dipole's lines: n meridians, p grows them 0..1, arrows run south to north, axis shows the rod
     spiral7(P, A, L, t, {alpha, rho, gy, bo, dr, e, phi, ph, col, tail, size})   one trapped particle: circles, bounces between its true mirror latitudes and drifts (protons west, electrons (e: 1) east); rates are for the eye
     belts7(cam, {spin, tilt | axis, cut, dir, inner, outer, face, ci, co, q})    both belts to scale, glowing, open by cut degrees to each side of dir (default: the camera); inner, outer, face are brightness 0..1
     sunFrame7(sun, axis), magLines7(r0)         axes that point to the Sun; the traced lines of the pressed field
     bubble7(cam, P, {r0, spin, axis, lines, shell, wind, fill, tail, w, side, q}) -> F0   the magnetosphere: nose at r0 radii (10 quiet, 5.7 storm), pressed on the day side, tail on the night side. r0 may change from frame to frame
     wind7(P, F0, t, {r0, n, speed, from, to, b, col, len, w, a, plane, seed})    the solar wind, away from the Sun and around the bubble (r0: 0 = nothing in its way)
     anomaly7(cam, {thr, a, full, r, q}), weak7(lat, lon, thr)    the weak spot over the South Atlantic at 420 km on the globe; is this place inside it. Good camera: G3.mul(G3.ll(-20, -42), 2.95)

   THE SUN
     star7(x, y, r, t, {cor, act, fl, fa, fd, cm, cd, cw, q})     a living star in px. Flare: fl 0..1 at angle fa (radians, counter-clockwise from the right) and distance fd (radii). Cloud: cm = its front in radii (over 1), cd direction, cw half-width
     rays7(x, y, w, h, angle, n, t, {col, a, lw})                 sunlight in parallel beams across a box (sunGlow of hq.js for the small bright Sun)

   DEBRIS
     debris7(P, t, {n, rate, size, a, max, min, col})             up to 2,600 objects, each on its own orbit, thick at 800 to 1,000 km as in the catalogue; dots far larger than life
     metal7([{x, y, r, kind: 'sheet' | 'bolt' | 'cell' | 'block', seed, rate, rot}], t, {sun, bloom})   torn pieces in three dimensions, px, tumbling; one call for all pieces of a frame
     shard7(x, y, r, t, {seed, sun, rate, col, flat})             a small flat-shaded piece, for icons and many small ones
     streak7(x0, y0, x1, y1, u, col, w, len)                      a grain that shoots across, u 0..1

   AIR AND HEAT
     air7(P, T0, {top, n, wide, depth, pw, a, size, col, act, t}) grains of air over the limb, thinner with height by the density model to the power pw (say 'not to scale'); T0 = track7(lat, lon, hdg, 1, u)
     heat7(options of G3.sat, {hot, cold, dir, w, x, y}) -> B     the satellite, orange towards dir (default left) and blue behind; w = half-width of the change in px, (x, y) its middle
     waves7(x, y, angle, n, len, t, col, {gap, w, p})             heat that leaves as radiation, n wavy arrows

   THE STATION
     station7({cam, look, up, fov, dx, dy, sun, scale, at, rot, wing, bloom}) -> B    1 unit = 10 m, x along the truss. Good view: cam [-5.5, 5.4, 12.5], fov 38, sun [-0.6, 0.7, 0.5], wing 34 (keep the camera on the lit side)
     window7(z, a)                               the wall and the window around a picture already on the frame; z 1 fills the frame, 3 = we are out

   ICONS: haz7(k, x, y, r, {t, a, on})           k = 0 thin air, 1 hot and cold, 2 debris, 3 the Sun and the field, 4 the belts (topics 1 to 5); HAZ7[k].col is the topic's colour */
'use strict';
const ltr = (s) => '\u2066' + s + '\u2069';
Object.assign(DICT, { 'not to scale': 'לא בקנה מידה', 'illustration': 'איור להמחשה', 'altitude to scale': 'הגובה בקנה מידה', 'sizes not to scale': 'הגדלים לא בקנה מידה' });
/* ------------------------------------------------------------------ K7: the chapter's numbers and models, copied from sims/00-shared.js and sims/topic-02..05.js */
const K7 = (() => {
  const X = {}, D2R = Math.PI / 180, TAU = 2 * Math.PI, MU_E = 398600.4418;
  const K = { RE: RE, D2R: D2R, R2D: 180 / Math.PI, C_LIGHT: 299792.458, R_GEO: 42164.17, ROT: 360 / 86164.0905, clamp: (x, a, b) => Math.max(a, Math.min(b, x)), wrap: (x) => ((x + 180) % 360 + 360) % 360 - 180, period: (a) => TAU * Math.sqrt(a * a * a / MU_E),
    eclipse: (h, beta) => { const r = RE + h, x = Math.sqrt(r * r - RE * RE) / (r * Math.cos((beta || 0) * D2R)); return x >= 1 ? 0 : Math.acos(x) / Math.PI; },
    sub: (o, t) => { const u = Math.sqrt(MU_E / (o.a * o.a * o.a)) * t + (o.M0 || 0) * D2R, i = o.inc * D2R, su = Math.sin(u), cu = Math.cos(u); return [Math.asin(Math.sin(i) * su) / D2R, K.wrap((o.node || 0) + Math.atan2(Math.cos(i) * su, cu) / D2R - K.ROT * t), o.a, u]; } };
  X.period = K.period; X.sub = K.sub; X.eclipse = K.eclipse; X.R_GEO = K.R_GEO;
  /* ---- physical constants ---- */
  X.SIGMA = 5.670374e-8;     // W/(m^2 K^4), Stefan-Boltzmann constant
  X.S0 = 1361;               // W/m^2, solar constant (total solar irradiance at 1 AU)
  X.AU = 149597870.7;        // km, astronomical unit
  X.G0 = 9.80665;            // m/s^2
  X.AMU = 1.66054e-27;       // kg
  X.QE = 1.602177e-19;       // C, elementary charge
  X.MP_MEV = 938.272;        // proton rest energy, MeV
  X.ME_MEV = 0.510999;       // electron rest energy, MeV
  X.C = 2.99792458e8;        // m/s
  X.YEAR_S = 3.15576e7;      // s in a year
  X.ISS_H = 420;             // km, the station's altitude used throughout the course
  X.A_REF = 6371.2;          // km, reference radius of the geomagnetic model

  /* ---- atmosphere: density by altitude ----
     0-80 km: US Standard Atmosphere 1976. 100-900 km: MSISE-90 model, tabulated for three levels of solar activity
     (low: F10.7 = 70; mean: F10.7 = 140; extremely high: F10.7 = 380). Rows: [altitude km, rho low, rho mean, rho high] in kg/m^3. */
  X.ATM = [[0,1.225,1.225,1.225],[5,0.7361,0.7361,0.7361],[10,0.4127,0.4127,0.4127],[15,0.1937,0.1937,0.1937],[20,0.088,0.088,0.088],[25,0.03947,0.03947,0.03947],[30,0.01801,0.01801,0.01801],[40,0.003851,0.003851,0.003851],[50,0.0009775,0.0009775,0.0009775],[60,0.0002883,0.0002883,0.0002883],[70,7.424e-05,7.424e-05,7.424e-05],[80,1.57e-05,1.57e-05,1.57e-05],[100,5.77e-07,5.08e-07,2.78e-07],[120,1.7e-08,1.8e-08,2.34e-08],[140,2.96e-09,3.26e-09,4.93e-09],[160,9.65e-10,1.18e-09,2.23e-09],[180,3.9e-10,5.51e-10,1.28e-09],[200,1.75e-10,2.91e-10,8.28e-10],[220,8.47e-11,1.66e-10,5.69e-10],[240,4.31e-11,9.91e-11,4.08e-10],[260,2.3e-11,6.16e-11,3e-10],[280,1.27e-11,3.94e-11,2.25e-10],[300,7.22e-12,2.58e-11,1.71e-10],[320,4.21e-12,1.72e-11,1.32e-10],[340,2.5e-12,1.16e-11,1.03e-10],[360,1.51e-12,7.99e-12,8.05e-11],[380,9.2e-13,5.55e-12,6.35e-11],[400,5.68e-13,3.89e-12,5.04e-11],[420,3.54e-13,2.75e-12,4.02e-11],[440,2.23e-13,1.96e-12,3.23e-11],[460,1.42e-13,1.4e-12,2.6e-11],[480,9.2e-14,1.01e-12,2.1e-11],[500,6.03e-14,7.3e-13,1.7e-11],[520,4.03e-14,5.31e-13,1.38e-11],[540,2.75e-14,3.88e-13,1.13e-11],[560,1.93e-14,2.85e-13,9.21e-12],[580,1.39e-14,2.11e-13,7.55e-12],[600,1.03e-14,1.56e-13,6.2e-12],[620,7.9e-15,1.17e-13,5.1e-12],[640,6.24e-15,8.79e-14,4.2e-12],[660,5.06e-15,6.65e-14,3.47e-12],[680,4.21e-15,5.08e-14,2.88e-12],[700,3.58e-15,3.91e-14,2.38e-12],[720,3.09e-15,3.04e-14,1.98e-12],[740,2.7e-15,2.39e-14,1.65e-12],[760,2.39e-15,1.9e-14,1.37e-12],[780,2.13e-15,1.53e-14,1.15e-12],[800,1.91e-15,1.25e-14,9.59e-13],[820,1.73e-15,1.03e-14,8.04e-13],[840,1.56e-15,8.64e-15,6.74e-13],[860,1.42e-15,7.32e-15,5.67e-13],[880,1.3e-15,6.28e-15,4.77e-13],[900,1.18e-15,5.46e-15,4.03e-13]];
  /* exospheric side: gas temperature in kelvin, rows [altitude km, T low, T mean, T high] (MSISE-90) */
  X.ATM_T = [[100,169,184,297],[120,357,375,431],[140,546,636,876],[160,630,788,1144],[180,668,878,1314],[200,685,931,1424],[220,693,963,1494],[240,696,982,1539],[260,698,994,1568],[280,699,1001,1587],[300,699,1005,1599],[320,699,1008,1607],[340,699,1009,1612],[360,699,1010,1616],[380,699,1011,1618],[400,699,1011,1619],[420,699,1011,1620],[440,699,1011,1621],[460,699,1011,1621],[480,699,1011,1622],[500,699,1011,1622],[520,699,1012,1622],[540,699,1012,1622],[560,699,1012,1622],[580,699,1012,1622],[600,699,1012,1622],[620,699,1012,1622],[640,699,1012,1622],[660,699,1012,1622],[680,699,1012,1622],[700,699,1012,1622],[720,699,1012,1622],[740,699,1012,1622],[760,699,1012,1622],[780,699,1012,1622],[800,699,1012,1622],[820,699,1012,1622],[840,699,1012,1622],[860,699,1012,1622],[880,699,1012,1622],[900,699,1012,1622]];
  /* mean molecular mass (atomic mass units) by altitude, US Standard Atmosphere 1976 */
  X.MOLM = [[0, 28.96], [86, 28.95], [100, 28.40], [150, 24.10], [200, 21.30], [300, 17.73], [400, 15.98], [500, 14.33], [600, 11.51], [700, 8.00], [800, 5.54], [900, 4.40]];
  X.H_MAX = 900;             // km, top of the density table

  function seg(tab, h) { var i = 1; while (i < tab.length - 1 && tab[i][0] < h) i++; return i; }
  function lin(tab, h, col) { var i = seg(tab, h), a = tab[i - 1], b = tab[i], f = K.clamp((h - a[0]) / (b[0] - a[0]), 0, 1); return a[col] + (b[col] - a[col]) * f; }
  function logi(tab, h, col) { var i = seg(tab, h), a = tab[i - 1], b = tab[i], f = K.clamp((h - a[0]) / (b[0] - a[0]), 0, 1); return Math.exp(Math.log(a[col]) + (Math.log(b[col]) - Math.log(a[col])) * f); }
  /* Density in kg/m^3 at altitude h (km). act: 0 = quiet Sun, 1 = mean, 2 = extremely active; values between are log-interpolated. */
  X.rho = function (h, act) {
    act = act == null ? 1 : K.clamp(act, 0, 2);
    var c = Math.min(1, Math.floor(act)), f = act - c, a = logi(X.ATM, h, 1 + c), b = logi(X.ATM, h, 2 + c);
    return Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * f);
  };
  X.gasT = function (h, act) {
    act = act == null ? 1 : K.clamp(act, 0, 2);
    var c = Math.min(1, Math.floor(act)), f = act - c; return lin(X.ATM_T, h, 1 + c) * (1 - f) + lin(X.ATM_T, h, 2 + c) * f;
  };
  X.molm = function (h) { return lin(X.MOLM, h, 1); };
  /* particles per cubic centimetre (mean activity) */
  X.ncm3 = function (h, act) { return X.rho(h, act) / (X.molm(h) * X.AMU) / 1e6; };
  /* fraction of the whole atmosphere's mass that lies above altitude h: weight of the column above, over the weight of the whole column */
  var COL = null;
  X.above = function (h) {
    var i, a, b, g, s;
    if (!COL) {
      COL = [0]; s = 0;
      for (i = X.ATM.length - 1; i > 0; i--) {
        a = X.ATM[i - 1]; b = X.ATM[i]; g = X.G0 * Math.pow(K.RE / (K.RE + (a[0] + b[0]) / 2), 2);
        s += (a[2] - b[2]) * (b[0] - a[0]) * 1000 / Math.log(a[2] / b[2]) * g; COL[i - 1] = s;
      }
      COL[X.ATM.length - 1] = 0;
    }
    i = seg(X.ATM, h); a = X.ATM[i - 1]; b = X.ATM[i];
    var f = K.clamp((h - a[0]) / (b[0] - a[0]), 0, 1), pa = COL[i - 1], pb = Math.max(COL[i], pa * 1e-6);
    return Math.exp(Math.log(pa) + (Math.log(pb) - Math.log(pa)) * f) / COL[0];
  };

  /* ---- sunspots: monthly mean international sunspot number (SILSO, as published by NOAA SWPC), from January SSN_Y0 ---- */
  X.SSN_Y0 = 1985;
  X.SSN = [18,21,17,20,32,28,40,10,4,22,18,16,3,28,14,22,16,1,18,10,5,40,15,6,10,3,17,46,39,19,38,48,42,63,49,29,70,45,91,109,74,124,131,139,143,156,157,231,210,209,170,166,195,284,180,232,225,212,238,211,227,172,192,190,175,153,191,252,169,199,179,197,195,240,197,198,167,225,240,241,169,197,160,213,198,231,151,142,94,98,114,92,94,133,130,122,81,128,102,94,79,70,80,62,31,71,48,68,85,55,48,27,30,40,51,34,40,67,30,32,33,46,46,22,19,22,20,18,16,31,14,15,13,8,13,7,8,16,12,20,3,1,25,14,7,11,12,23,25,21,13,36,60,33,50,56,44,50,82,71,74,90,97,121,132,78,97,119,86,98,104,94,150,207,174,142,106,169,188,117,133,166,218,192,166,188,244,180,156,142,158,143,143,122,166,162,142,203,123,162,238,194,177,213,185,170,147,187,188,129,161,176,188,151,147,135,134,76,101,98,87,119,128,115,78,98,83,72,61,75,75,59,73,66,84,70,49,74,70,29,48,44,40,39,62,57,62,60,37,13,28,59,21,6,17,50,37,24,22,21,24,15,36,22,29,18,7,5,20,21,15,10,4,2,3,17,4,3,16,4,5,5,1,0,1,4,7,1,1,1,1,1,3,6,6,0,7,8,7,16,20,28,24,10,14,19,25,30,36,34,34,24,27,48,79,76,58,56,64,66,120,126,139,109,94,48,87,86,96,92,100,95,94,76,88,57,96,61,78,107,120,77,86,92,54,114,114,124,117,146,129,112,112,103,100,107,130,90,104,113,93,67,54,75,89,66,66,64,79,64,62,58,57,56,54,38,52,20,32,50,45,33,21,18,26,26,18,32,19,19,18,33,44,13,6,8,7,11,2,9,13,16,2,9,3,5,5,3,8,1,9,9,10,1,1,0,1,0,0,2,6,0,2,5,0,6,6,8,1,15,34,23,10,8,17,24,21,25,34,22,51,37,35,68,55,61,79,84,96,70,91,75,96,96,80,113,144,111,123,98,137,160,160,115,134,100,107,114,126,123,104,137,172,164,197,216,141,166,154,155,137,156,134,141,78,115,126,134,130,115,92,124,115,77,87,79,102,93,78,76,60,46,67];
  /* 13-month smoothed number, same start; null where not yet defined */
  X.SSN_S = [25.2,23.5,21.7,21.3,21.4,20.8,19.9,19.6,19.8,19.7,19.1,17.3,15.2,14.3,14.3,15.1,15.8,15.2,15.1,14.4,13.5,14.7,16.6,18.3,19.9,22.3,25.5,28.0,30.3,32.7,36.2,40.5,45.3,51.0,55.1,60.9,69.2,76.9,84.9,93.0,101.4,114.3,128.5,141.1,151.2,156.9,164.4,176.1,184.8,190.7,198.0,203.8,209.5,212.1,212.0,211.1,210.5,212.4,212.5,206.2,201.2,202.4,200.9,198.1,195.1,192.0,190.1,191.6,194.6,195.2,195.2,197.8,202.8,204.4,203.9,203.8,202.9,202.8,203.5,203.3,200.9,196.7,191.4,183.1,172.6,161.1,151.8,146.0,142.1,137.1,128.5,119.3,113.0,109.0,106.3,104.5,101.9,99.3,95.4,90.2,84.2,78.6,76.5,73.6,68.3,63.2,58.4,55.1,52.6,50.2,49.4,49.6,48.7,46.4,42.7,40.1,39.7,39.4,38.7,37.6,35.6,33.7,32.0,29.4,27.3,25.9,24.4,22.0,19.0,17.0,15.9,15.1,14.5,14.2,13.7,12.0,11.2,11.6,11.3,11.2,11.3,12.0,13.4,14.3,14.5,15.2,18.3,22.0,24.4,27.2,30.4,33.6,38.2,43.1,47.1,52.0,58.4,65.4,72.0,76.9,80.8,85.4,89.8,93.5,96.4,98.2,102.3,110.4,118.4,122.5,122.3,125.0,132.6,136.3,138.1,142.9,150.5,159.3,164.1,164.0,166.1,170.6,174.3,175.2,172.9,172.7,174.2,172.8,168.8,165.3,163.1,162.7,158.3,152.5,155.1,160.7,163.7,167.4,172.0,175.8,177.1,177.3,180.3,179.1,177.6,179.7,178.2,174.4,171.3,166.9,161.5,155.4,149.5,143.9,136.0,131.4,129.6,125.7,118.7,111.9,107.0,101.7,96.0,92.9,91.8,89.1,86.9,84.1,80.1,76.4,73.2,71.0,69.5,67.1,64.8,63.0,60.2,57.9,56.6,55.7,54.5,53.2,52.3,49.3,45.0,44.5,44.6,41.9,39.4,38.9,38.4,36.0,33.0,29.7,27.4,27.0,27.4,26.2,25.0,25.9,26.0,23.7,21.1,20.2,19.8,19.0,17.7,16.4,14.4,12.8,11.6,9.9,9.6,9.9,9.2,7.9,6.6,5.6,5.1,5.1,5.4,4.8,4.0,3.8,3.2,2.4,2.3,2.2,2.5,2.7,2.9,3.3,3.5,4.1,5.5,7.4,9.5,10.9,11.7,12.7,14.0,16.1,18.5,20.8,23.1,24.6,25.2,26.4,29.5,34.5,39.1,42.5,45.7,48.8,53.8,61.1,69.3,77.2,83.6,86.3,86.6,87.4,89.4,92.5,95.5,98.1,98.3,95.1,90.9,86.6,84.5,85.1,85.3,85.8,87.7,88.1,86.8,86.1,84.4,84.3,87.0,90.9,94.6,99.0,104.6,107.0,106.9,107.6,109.3,110.5,114.3,116.4,115.0,114.1,112.6,108.3,101.9,97.3,94.7,92.2,89.3,86.1,82.1,78.9,76.1,72.1,68.3,66.4,65.9,64.3,61.2,57.8,54.4,52.5,50.4,47.8,44.8,41.5,38.5,36.0,33.2,31.5,29.9,28.5,27.8,26.5,25.7,24.8,23.3,22.2,21.0,19.6,18.3,16.7,15.4,15.1,14.2,12.6,9.9,7.8,7.5,7.2,7.0,6.7,6.5,6.8,6.7,6.0,5.4,5.0,4.6,4.3,3.9,3.7,3.5,3.4,3.1,2.6,2.0,1.8,2.2,2.7,3.0,3.6,5.6,7.9,9.0,9.5,10.5,11.9,13.6,15.3,17.3,19.0,21.7,24.8,25.8,27.6,31.4,35.4,40.2,45.2,50.8,55.9,60.1,64.7,68.7,73.0,77.4,81.1,86.7,92.6,96.5,98.9,101.2,106.7,113.3,117.8,121.1,122.9,124.2,125.3,124.6,124.3,124.0,124.8,127.9,129.5,131.2,136.9,141.4,144.4,149.1,152.8,155.0,156.8,159.4,160.9,157.2,151.2,146.2,139.8,135.9,133.3,128.6,124.7,122.5,118.4,113.1,108.5,106.9,107.0,104.1,99.7,94.4,88.6,84.7,null,null,null,null,null,null];
  /* NOAA SWPC predicted smoothed number, monthly, starting at PRED_T0 (decimal year) */
  X.PRED_T0 = 2026.4583;
  X.PRED = [84.5,82.0,80.0,80.7,80.4,80.6,80.9,81.4,81.8,81.6,80.7,79.1,76.8,74.2,71.3,68.4,65.6,62.9,60.3,57.8,55.3,53.1,50.8,48.6,46.4,44.3,42.3,40.2,38.4,36.5,34.7,32.9,31.2,29.7,28.1,26.6,25.2,23.8,22.5,21.2,20.0,18.8,17.7,16.6,15.6,14.7,13.8,12.9,12.1,11.3,10.6,9.9,9.2,8.6,8.0];
  X.SSN_LAST = 2026.875;   // decimal year of the last observed month

  /* ---- geomagnetic field: IGRF-14, epoch 2025.0, Schmidt coefficients up to degree and order 6 (nT) ---- */
  var GH = {"g":{"1,0":-29350.0,"1,1":-1410.3,"2,0":-2556.2,"2,1":2950.9,"2,2":1648.7,"3,0":1360.9,"3,1":-2404.2,"3,2":1243.8,"3,3":453.4,"4,0":894.7,"4,1":799.6,"4,2":55.8,"4,3":-281.1,"4,4":12.0,"5,0":-232.9,"5,1":369.0,"5,2":187.2,"5,3":-138.7,"5,4":-141.9,"5,5":20.9,"6,0":64.3,"6,1":63.8,"6,2":76.7,"6,3":-115.7,"6,4":-40.9,"6,5":14.9,"6,6":-60.8},"h":{"1,1":4545.5,"2,1":-3133.6,"2,2":-814.2,"3,1":-56.9,"3,2":237.6,"3,3":-549.6,"4,1":278.6,"4,2":-134.0,"4,3":212.0,"4,4":-375.4,"5,1":45.3,"5,2":220.0,"5,3":-122.9,"5,4":42.9,"5,5":106.2,"6,1":-18.4,"6,2":16.8,"6,3":48.9,"6,4":-59.8,"6,5":10.9,"6,6":72.8}};
  X.IGRF_N = 6;
  X.B0 = Math.sqrt(GH.g['1,0'] * GH.g['1,0'] + GH.g['1,1'] * GH.g['1,1'] + GH.h['1,1'] * GH.h['1,1']);   // nT, dipole field at the magnetic equator on the ground
  X.TILT = Math.atan2(Math.sqrt(GH.g['1,1'] * GH.g['1,1'] + GH.h['1,1'] * GH.h['1,1']), -GH.g['1,0']) * K.R2D;   // deg, tilt of the dipole axis
  X.POLE_LAT = 90 - X.TILT;                                             // geomagnetic north pole (the dipole axis), deg
  X.POLE_LON = Math.atan2(GH.h['1,1'], GH.g['1,1']) * K.R2D - 180;
  /* Field strength in nT at geocentric latitude and longitude (deg) and altitude h (km). nmax = 1 gives the centred tilted dipole. */
  X.field = function (lat, lon, h, nmax) {
    var N = nmax || X.IGRF_N, th = (90 - lat) * K.D2R, ph = lon * K.D2R, ct = Math.cos(th), st = Math.max(1e-6, Math.sin(th));
    var P = [[1]], dP = [[0]], n, m, k, a, b, Br = 0, Bt = 0, Bp = 0, f, gg, hh, c, s, r = X.A_REF / (X.A_REF + h);
    for (n = 1; n <= N; n++) {
      P[n] = []; dP[n] = [];
      for (m = 0; m <= n; m++) {
        if (n === m) {
          k = n > 1 ? Math.sqrt(1 - 1 / (2 * n)) : 1;
          P[n][n] = k * st * P[n - 1][n - 1]; dP[n][n] = k * (st * dP[n - 1][n - 1] + ct * P[n - 1][n - 1]);
        } else {
          a = (2 * n - 1) / Math.sqrt(n * n - m * m); b = n - 2 >= m ? Math.sqrt(((n - 1) * (n - 1) - m * m) / (n * n - m * m)) : 0;
          P[n][m] = a * ct * P[n - 1][m] - (n - 2 >= m ? b * P[n - 2][m] : 0);
          dP[n][m] = a * (ct * dP[n - 1][m] - st * P[n - 1][m]) - (n - 2 >= m ? b * dP[n - 2][m] : 0);
        }
      }
    }
    for (n = 1; n <= N; n++) {
      f = Math.pow(r, n + 2);
      for (m = 0; m <= n; m++) {
        gg = GH.g[n + ',' + m] || 0; hh = GH.h[n + ',' + m] || 0;
        c = gg * Math.cos(m * ph) + hh * Math.sin(m * ph); s = -gg * Math.sin(m * ph) + hh * Math.cos(m * ph);
        Br += (n + 1) * f * c * P[n][m]; Bt -= f * c * dP[n][m]; Bp -= f * m * s * P[n][m] / st;
      }
    }
    return Math.sqrt(Br * Br + Bt * Bt + Bp * Bp);
  };
  /* Pure dipole: field strength in nT at magnetic latitude (deg) and distance r (km) from Earth's centre. */
  X.dipole = function (mlat, r) { var s = Math.sin(mlat * K.D2R); return X.B0 * Math.pow(X.A_REF / r, 3) * Math.sqrt(1 + 3 * s * s); };
  X.degC = (kelvin) => ltr((kelvin < 273.15 - 0.5 ? '−' : '') + Math.abs(Math.round(kelvin - 273.15)) + '°C');      // a temperature as one token

  /* ---- topic 2: temperature ---- */
  (function () {
    var SIG = X.SIGMA, S0 = X.S0;
    var T_ROOM = 293.15;                 // K, the laboratory around the cooling block (20 C)
    var H_CONV = 8;                      // W/(m^2 K), natural convection in still air (typical textbook value, held constant)
    var BLOCK = { area: 0.06, heat: 2.7 * 900 };   // a 10 cm aluminium cube: surface in m^2, heat capacity in J/K (2.7 kg at 900 J/kg/K)
    var AL_CA = 2700 * 900 / 1000;       // J/(m^2 K) per millimetre of aluminium plate
    /* coatings: share of sunlight absorbed (alpha) and infrared emissivity (epsilon), typical handbook values */
    var COAT = {
      black: { name: 'black paint', a: 0.95, e: 0.87, col: '#30343c' },
      white: { name: 'white paint', a: 0.20, e: 0.90, col: '#e8ecf2' },
      alu: { name: 'bare aluminium', a: 0.12, e: 0.04, col: '#aab4c4' },
      osr: { name: 'radiator mirror', a: 0.08, e: 0.80, col: '#cfe0ee' }
    };
    var Q_EARTH = 237, F_EARTH = 0.15;   // W/m^2 of Earth's own heat radiation, and the share of it that reaches the plate (a simplification)
    var T_ORB = K.period(K.RE + X.ISS_H), ECL = K.eclipse(X.ISS_H, 0) * T_ORB;   // s: the station's period and its longest eclipse
    var EPS_FOIL = 0.05;                 // emissivity of one aluminised layer of a thermal blanket
    var EPS_LEAK = 0.003;                // extra effective emissivity of a real blanket: seams, edges and points of contact
    var EPS_WALL = 0.85;                 // painted wall without a blanket
    var T_WALL = 293.15;                 // K, the wall the blanket protects (20 C)
    var T_HOT = 393.15, T_COLD = 173.15; // K, the outside of the blanket in sunlight (+120 C) and in shadow (-100 C)
    var KZ = 273.15;

    /* ---- models (also used to recompute the numbers quoted in the text) ---- */
    var M = X.t2 = {};
    /* Cooling block: temperature history in kelvin, one sample per minute. air = true adds convection. */
    M.cool = function (t0C, eps, air, minutes) {
      var T = t0C + KZ, out = [T], k, j, dt = 6;
      for (k = 0; k < minutes; k++) {
        for (j = 0; j < 10; j++) T -= (eps * SIG * BLOCK.area * (Math.pow(T, 4) - Math.pow(T_ROOM, 4)) + (air ? H_CONV * BLOCK.area * (T - T_ROOM) : 0)) * dt / BLOCK.heat;
        out.push(T);
      }
      return out;
    };
    M.halfTime = function (hist) { var mid = (hist[0] + T_ROOM) / 2, k; for (k = 0; k < hist.length; k++) if (hist[k] <= mid) return k; return null; };   // minutes
    /* Plate facing the Sun at angle ang (deg from the normal), back insulated: absorbed W/m^2 and equilibrium temperature in K. */
    M.balance = function (c, ang) { var q = c.a * S0 * Math.cos(ang * K.D2R); return { q: q, T: Math.pow(q / (c.e * SIG), 0.25) }; };
    /* One orbit of a sun-facing plate, repeated until the cycle settles. Returns samples [t (s), T (K)] over n orbits and the extremes. */
    M.cycle = function (c, mm, n) {
      var ca = AL_CA * mm, dt = 8, T = 330, t, k, steps = Math.round(T_ORB / dt), settle = Math.max(8, Math.ceil(mm * 1.2)), p = [], lo = 1e9, hi = 0, lit;
      for (k = 0; k < settle + n; k++) for (t = 0; t < steps; t++) {
        lit = t * dt < T_ORB - ECL;
        T += (c.a * S0 * (lit ? 1 : 0) + c.e * Q_EARTH * F_EARTH - c.e * SIG * Math.pow(T, 4)) * dt / ca;
        if (k >= settle) { if (t % 4 === 0) p.push([((k - settle) * steps + t) * dt, T]); if (T < lo) lo = T; if (T > hi) hi = T; }
      }
      return { p: p, lo: lo, hi: hi };
    };
    /* Heat through a blanket of n layers, W/m^2, positive into the wall. n = 0 is the bare painted wall. */
    M.blanket = function (n, tOut) {
      var d = SIG * (Math.pow(tOut, 4) - Math.pow(T_WALL, 4));
      return n ? d * (1 / ((n + 1) * (2 / EPS_FOIL - 1)) + EPS_LEAK) : d * EPS_WALL;
    };

    M.COAT = COAT; M.T_ORB = T_ORB; M.ECL = ECL; M.T_HOT = T_HOT; M.T_COLD = T_COLD; M.T_WALL = T_WALL;
  })();
  /* ---- topic 3: debris ---- */
  (function () {
    var RHO_AL = 2700;                   // kg/m^3, the aluminium sphere used as the standard debris particle
    /* ESA model of the population, November 2026: objects larger than 1 mm, 1 cm and 10 cm (cumulative), and the number tracked in catalogues */
    var POP = [[1, 68450 + 1.5e6 + 2.3e8], [10, 68450 + 1.5e6], [100, 68450]], TRACKED = 47520;
    /* toy cascade model of one altitude shell */
    var SHELL = { 550: { tau: 5 }, 800: { tau: 150 }, 1000: { tau: 1000 } };   // tau: years a fragment stays up
    var CAS = { D0: 1500, F0: 6000, launch: 100, perHit: 1500, rate0: 0.05, cap: 1e6 };   // derelicts and fragments today, satellites launched per year, fragments per collision, collisions per year today
    CAS.k = CAS.rate0 / (CAS.D0 * (CAS.F0 + CAS.D0 / 2));
    var N_ORB = 2 * Math.PI / K.period(K.RE + X.ISS_H);   // rad/s, mean motion of the reference orbit

    var M = X.t3 = {};
    M.mass = function (dmm) { return RHO_AL * Math.PI / 6 * Math.pow(dmm / 1000, 3); };            // kg
    M.energy = function (dmm, vkms) { return 0.5 * M.mass(dmm) * vkms * vkms * 1e6; };             // J
    M.count = function (dmm) {                                                                   // objects larger than dmm, power law between the model's three points
      var i = dmm < 10 ? 0 : 1, a = POP[i], b = POP[i + 1], f = Math.log(dmm / a[0]) / Math.log(b[0] / a[0]);
      return Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * K.clamp(f, 0, 1));
    };
    /* Cascade: yearly steps. p = share of satellites removed at end of life (0..1), stop = no more launches. Returns fragments per year and the last collision rate. */
    M.cascade = function (alt, p, stop, years) {
      var tau = SHELL[alt].tau, D = CAS.D0, F = CAS.F0, out = [F], y, R = 0, s, n = 10;
      for (y = 0; y < years; y++) {
        for (s = 0; s < n; s++) {
          R = CAS.k * D * (F + D / 2);
          F += (CAS.perHit * R - F / tau) / n;
          D += ((stop ? 0 : (1 - p) * CAS.launch) - D / (4 * tau) - R) / n;      // a dead satellite is denser than a fragment and stays up longer
          if (D < 0) D = 0;
          if (F > CAS.cap) F = CAS.cap;                                          // beyond this the toy model means nothing: the shell is lost
        }
        out.push(F);
      }
      return { F: out, rate: R, D: D };
    };
    /* Along-track shift (m) of a satellite, t seconds after a small push dv (m/s) along its motion. Linearised relative motion on a circular orbit. */
    M.shift = function (dv, t) { return 3 * dv * t - 4 * dv / N_ORB * Math.sin(N_ORB * t); };

    M.POP = POP; M.TRACKED = TRACKED; M.SHELL = SHELL;
  })();
  /* ---- topic 4: the Sun and the field ---- */
  (function () {
    var C_KMS = K.C_LIGHT;                         // km/s
    var SPIRAL_AU = 1.2;                           // AU, length of the curved magnetic field line that energetic particles follow from the Sun to Earth
    var P_FAST = 100, P_SLOW = 10;                 // MeV, the range of proton energies shown
    var MINIMA = [1986.71, 1996.62, 2008.96, 2019.96];   // start of solar cycles 22-25 (SILSO)
    var FIRST_CYCLE = 22;
    var MP_KG = 1.672622e-27, MU0 = 4e-7 * Math.PI;
    var RE_KM = X.A_REF, GEO_RE = K.R_GEO / RE_KM;
    var SHAPE = 0.58;                              // flaring exponent of the magnetopause shape (empirical, Shue et al.)

    var M = X.t4 = {};
    M.beta = function (mev) { var g = 1 + mev / X.MP_MEV; return Math.sqrt(1 - 1 / (g * g)); };            // proton speed as a share of light speed
    M.tLight = X.AU / C_KMS;                                                                              // s
    M.tProton = function (mev) { return SPIRAL_AU * X.AU / (M.beta(mev) * C_KMS); };                      // s
    M.tCloud = function (v) { return X.AU / v; };                                                         // s
    M.ssn = function (m) { return m < X.SSN.length ? X.SSN[m] : null; };
    M.smooth = function (m) {
      if (m < X.SSN_S.length && X.SSN_S[m] != null) return X.SSN_S[m];
      var k = Math.round((X.SSN_Y0 + (m + 0.5) / 12 - X.PRED_T0) * 12); return k >= 0 && k < X.PRED.length ? X.PRED[k] : (k < 0 ? X.PRED[0] : null);
    };
    M.cycleOf = function (t) { var k = 0; while (k < MINIMA.length - 1 && MINIMA[k + 1] <= t) k++; return t < MINIMA[0] ? -1 : k; };
    M.peak = function (k) {                                                                               // [decimal year, smoothed value] of the maximum of cycle k
      var a = Math.round((MINIMA[k] - X.SSN_Y0) * 12), b = k + 1 < MINIMA.length ? Math.round((MINIMA[k + 1] - X.SSN_Y0) * 12) : X.SSN_S.length, best = [0, 0], m;
      for (m = a; m < b; m++) if (X.SSN_S[m] != null && X.SSN_S[m] > best[1]) best = [X.SSN_Y0 + (m + 0.5) / 12, X.SSN_S[m]];
      return best;
    };
    /* Proton on a circle: radius in km and period in s, for speed v (km/s) across a field B (nT). */
    M.gyro = function (v, B) { var w = X.QE * B * 1e-9 / MP_KG; return { r: v / w, T: 2 * Math.PI / w }; };
    /* Solar-wind ram pressure in nPa (protons only) and the distance of the magnetopause nose in Earth radii (pressure balance with the compressed dipole). */
    M.ram = function (n, v) { return n * 1e6 * MP_KG * v * v * 1e6 * 1e9; };
    M.standoff = function (n, v) { return Math.pow(2 * Math.pow(X.B0 * 1e-9, 2) / (MU0 * M.ram(n, v) * 1e-9), 1 / 6); };
    M.MINIMA = MINIMA; M.SPIRAL_AU = SPIRAL_AU; M.GEO_RE = GEO_RE; M.SHAPE = SHAPE;
    M.mpause = (r0, th) => r0 * Math.pow(2 / (1 + Math.cos(th)), SHAPE);      // magnetopause: distance from the Earth's centre at the angle th from the Sun line, for a nose at r0
  })();
  /* ---- topic 5: radiation ---- */
  (function () {
    var RE_KM = X.A_REF, RE_M = RE_KM * 1000;
    var ATM_KM = 100;                                  // km: a mirror point below this lies in the atmosphere, and the particle is lost
    var PART = {                                       // the two particles of t5-trap
      p: { name: 'proton', mev: 10, rest: X.MP_MEV, kg: 1.672622e-27, drift: -1 },   // protons drift westward
      e: { name: 'electron', mev: 1, rest: X.ME_MEV, kg: 9.109384e-31, drift: 1 }     // electrons drift eastward
    };
    /* belt model: relative intensity against L (distance of the field line from Earth's centre at the equator, in Earth radii).
       Inner belt (protons): peak L 1.47 (about 3,000 km), 1% edges about 1,000 and 6,000 km. Outer belt (electrons): peak L 4.3
       (about 21,000 km), 1% edges about 13,000 and 60,000 km. Shapes are illustrative; positions follow the fact log (f57, f58). */
    var INNER = [1.47, 0.146, 0.22], OUTER = [4.3, 0.587, 2.85];
    var B_BELT = 20500;                                // nT: in t5-saa the inner belt reaches every place where the field is weaker than this
    /* yearly dose behind 5 mm of aluminium (NASA mission radiation modelling, Table 3) split into an electron-like part (most of it
       stopped within a few mm, the rest, hard electrons and the X-rays they make, falling slowly) and a proton-like part that the
       shield barely slows. Fitted to the 1 mm value of the same study and to its remark that 20 mm halves the dose of 5 mm. */
    var DOSE = {
      l0: { name: 'LEO, equator', e: 3, p: 133 },
      l51: { name: 'LEO, 51 degrees', e: 110, p: 320 },
      lp: { name: 'LEO, polar', e: 100, p: 233 },
      geo: { name: 'GEO', e: 5800, p: 130 },
      gto: { name: 'GTO', e: 45000, p: 14630 }
    };
    var COTS = 10000, HARD = 100000;                   // rad: tolerance of an ordinary commercial part and of a hardened part (typical)

    var M = X.t5 = {};
    /* speed of a particle of kinetic energy mev: [beta, gamma] */
    M.beta = function (part) { var g = 1 + part.mev / part.rest; return [Math.sqrt(1 - 1 / (g * g)), g]; };
    /* latitude (deg) of the mirror point for equatorial pitch angle a (deg), dipole field: cos^6(lat)/sqrt(1+3 sin^2(lat)) = sin^2(a) */
    M.mirrorLat = function (a) {
      var s2 = Math.pow(Math.sin(a * D2R), 2), lo = 0, hi = 89.999, k, m, c, f;
      if (s2 >= 1) return 0;
      for (k = 0; k < 60; k++) { m = (lo + hi) / 2; c = Math.cos(m * D2R); f = Math.pow(c, 6) / Math.sqrt(1 + 3 * (1 - c * c)); if (f > s2) lo = m; else hi = m; }
      return (lo + hi) / 2;
    };
    /* altitude (km) of the mirror point on field line L */
    M.mirrorAlt = function (a, L) { var c = Math.cos(M.mirrorLat(a) * D2R); return (L * c * c - 1) * RE_KM; };
    /* loss cone: the smallest equatorial pitch angle (deg) whose mirror point is still above the atmosphere */
    M.lossCone = function (L) {
      var c2 = (1 + ATM_KM / RE_KM) / L; if (c2 >= 1) return 90;
      return Math.asin(Math.sqrt(Math.pow(c2, 3) / Math.sqrt(1 + 3 * (1 - c2)))) / D2R;
    };
    /* gyration (at the equator), bounce and drift periods in seconds (standard dipole approximations) */
    M.periods = function (part, L, a) {
      var bg = M.beta(part), v = bg[0] * X.C, g = bg[1], B = X.B0 * 1e-9 / (L * L * L), sa = Math.sin(a * D2R);
      return {
        g: 2 * Math.PI * g * part.kg / (X.QE * B),
        b: 4 * L * RE_M / v * (1.30 - 0.56 * sa),
        d: 4 * Math.PI * X.QE * X.B0 * 1e-9 * RE_M * RE_M / (3 * g * part.kg * v * v * L * (0.7 + 0.3 * sa))
      };
    };
    function bell(L, b) { var s = L < b[0] ? b[1] : b[2]; return L < 1 ? 0 : Math.exp(-Math.pow((L - b[0]) / s, 2)); }
    M.inner = function (L) { return bell(L, INNER); };
    M.outer = function (L) { return bell(L, OUTER); };
    /* dose per year (rad) behind t mm of aluminium */
    M.dose = function (key, t) { var d = DOSE[key]; return d.e * (0.3 * Math.exp(-(t - 5) / 0.777) + 0.7 * Math.pow(5 / t, 0.35)) + d.p * Math.pow(5 / t, 0.6); };
    M.DOSE = DOSE;
    /* one day of a circular orbit at altitude h and inclination inc, against the field model: share of time and passes inside the belt */
    M.saaDay = function (h, inc, nmax) {
      var o = { a: K.RE + h, e: 0, inc: inc, node: 0, argp: 0, M0: 0 }, T = K.period(o.a), dt = 20, n = Math.round(86164 / dt), k, p, inside, was = false,
        count = 0, orbits = {}, run = 0, longest = 0, pts = [];
      for (k = 0; k <= n; k++) {
        p = K.sub(o, k * dt); inside = X.field(p[0], p[1], h, nmax) < B_BELT;
        pts.push([p[0], p[1], inside]);
        if (inside) { count++; run += dt; orbits[Math.floor(k * dt / T)] = 1; if (!was) run = dt; longest = Math.max(longest, run); }
        was = inside;
      }
      return { share: count / (n + 1), orbits: Object.keys(orbits).length, perDay: 86164 / T, longest: longest, pts: pts };
    };

    M.PART = PART; M.B_BELT = B_BELT; M.COTS = COTS; M.HARD = HARD;
  })();
  return X;
})();
/* ------------------------------------------------------------------ FX7: this chapter's own pictures on the graphics card */
/* One screen-sized quad, one material per picture; the camera is the one of G3.earth ({cam, look, up, fov, dx, dy, roll}), so a picture lands
   on the Earth drawn with the same options. q: resolution against the frame (soft pictures need less). */
const FX7 = (() => {
  let Rn = null, sc, quad, cam, M = {}, st = null; const V3 = () => ({ value: new THREE.Vector3() }), U = (v) => ({ value: v });
  const VS = 'uniform mat4 iP; uniform mat3 cw; varying vec3 D; varying vec2 xy; void main(){ vec4 v = iP * vec4(position.xy, 1., 1.); D = cw * (v.xyz / v.w); xy = vec2((position.x * .5 + .5) * 1280., (.5 - position.y * .5) * 720.); gl_Position = vec4(position.xy, 0., 1.); }';
  const NOISE = `float hs(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float ns(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hs(i), hs(i + vec3(1,0,0)), f.x), mix(hs(i + vec3(0,1,0)), hs(i + vec3(1,1,0)), f.x), f.y), mix(mix(hs(i + vec3(0,0,1)), hs(i + vec3(1,0,1)), f.x), mix(hs(i + vec3(0,1,1)), hs(i + vec3(1,1,1)), f.x), f.y), f.z); }
    float fb(vec3 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * ns(p); p = p * 2.03 + vec3(11.3, 4.7, 7.1); a *= .5; } return s; }`;
  const mat = (u, fs) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: THREE.NoBlending, uniforms: Object.assign({ iP: U(new THREE.Matrix4()), cw: U(new THREE.Matrix3()), cp: V3() }, u), vertexShader: VS, fragmentShader: 'precision highp float; uniform vec3 cp; varying vec3 D; varying vec2 xy;\n' + fs });
  function init() {
    if (!Rn) {
      Rn = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); Rn.autoClear = false; Rn.shadowMap.enabled = true; Rn.shadowMap.type = THREE.PCFSoftShadowMap;
      sc = new THREE.Scene(); cam = new THREE.PerspectiveCamera(35, W / H, 0.0005, 400); quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null); quad.frustumCulled = false; sc.add(quad);
      M.belts = mat({ ax: V3(), cd: V3(), ca: U(0), gi: U(1), go: U(1), fg: U(1), ci: V3(), co: V3(), jt: U(1) }, `
        uniform vec3 ax, cd, ci, co; uniform float ca, gi, go, fg, jt;
        float bell(float L, float c, float a, float b){ float z = (L - c) / (L < c ? a : b); return exp(-z * z); }
        vec2 raw(vec3 q){ float r = length(q); if (r < 1.0157) return vec2(0.); float s = dot(q, ax) / r, c2 = max(1. - s * s, 1e-3), L = r / c2, B = sqrt(1. + 3. * s * s) / (c2 * c2 * c2); return vec2(bell(L, 1.47, .146, .22) * pow(B, -.62), bell(L, 4.3, .587, 2.85) * pow(B, -.50)); }
        vec2 dens(vec3 q){ vec2 v = raw(q); return smoothstep(vec2(.05, .14), vec2(1.), v) * v; }
        void main(){
          vec3 rd = normalize(D); float b = dot(cp, rd), h = b * b - dot(cp, cp) + 108., T = 1.; if (h < 0.) { gl_FragColor = vec4(0.); return; } h = sqrt(h);
          float t = max(-b - h, 0.), t1 = -b + h, e = b * b - dot(cp, cp) + 1.; if (e > 0. && -b - sqrt(e) > 0.) t1 = min(t1, -b - sqrt(e));
          vec3 acc = vec3(0.), h1 = cd * cos(ca) + cross(ax, cd) * sin(ca), h2 = cd * cos(ca) - cross(ax, cd) * sin(ca), n1 = cross(ax, h1), n2 = cross(ax, h2);
          float f1 = -dot(cp, n1) / dot(rd, n1), f2 = -dot(cp, n2) / dot(rd, n2); if (ca <= 0. || dot(cp + rd * f1, h1) < 0.) f1 = 1e9; if (ca <= 0. || dot(cp + rd * f2, h2) < 0.) f2 = 1e9;
          float cc = cos(ca), rn = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); t += .05 * rn * jt;
          for (int i = 0; i < 130; i++) {
            if (t > t1 || T < .02) break; vec3 q = cp + rd * t; float r = length(q), ds = clamp(.03 + .085 * (r - 1.), .03, .45);
            for (int k = 0; k < 2; k++) { float f = k == 0 ? f1 : f2; if (f > 0. && f <= t && f > t - 5. && f < t1) { vec2 v = raw(cp + rd * f), in1 = smoothstep(vec2(.02, .02), vec2(.07, .05), v), rim = exp(-pow((v - vec2(.06, .045)) / vec2(.05, .03), vec2(2.))) * step(vec2(.004), v), d = in1 * (.16 + .84 * pow(v, vec2(1.25))); vec3 hot = vec3(1., .95, 1.);
              float A = clamp(d.x * 1.3 * gi + (in1.y * .34 + d.y * .66) * go, 0., .95); acc += T * fg * (mix(ci, hot, .75 * v.x * v.x) * (d.x + rim.x * .20) * gi + mix(co, hot, .60 * v.y * v.y) * (.92 * d.y + rim.y * .10) * go * (1. - in1.x)); T *= 1. - A * fg; if (k == 0) f1 = 1e9; else f2 = 1e9; } }
            vec3 p = q - ax * dot(q, ax); float cut = ca > 0. ? smoothstep(-.006, .006, dot(normalize(p), cd) - cc) : 0.;
            if (cut < 1.) { vec2 d = dens(q) * (1. - cut); acc += T * (ci * d.x * 1.5 * gi + co * d.y * .20 * go) * ds; T *= exp(-(d.x * 1.8 * gi + d.y * .10 * go) * ds); }
            t += ds;
          }
          float a = max(1. - T, max(acc.r, max(acc.g, acc.b))); gl_FragColor = vec4(min(acc, vec3(1.)), clamp(a, 0., 1.));
        }`);
      M.bubble = mat({ sx: V3(), r0: U(10), sh: U(1), bw: U(1), fi: U(1), cs: V3(), cb: V3(), tl: U(26) }, `
        uniform vec3 sx, cs, cb; uniform float r0, sh, bw, fi, tl;
        float mp(vec3 q, float n, float al){ float r = max(length(q), 1e-3), c = dot(q, sx) / r; return r - n * pow(2. / max(1. + c, .02), al); }
        void main(){
          vec3 rd = normalize(D), o = cp + sx * tl * .42; float R = tl * .78 + r0, b = dot(o, rd), h = b * b - dot(o, o) + R * R; if (h < 0.) { gl_FragColor = vec4(0.); return; } h = sqrt(h);
          float t = max(-b - h, 0.), t1 = -b + h, bb = dot(cp, rd), e = bb * bb - dot(cp, cp) + 1.; if (e > 0. && -bb - sqrt(e) > 0.) t1 = min(t1, -bb - sqrt(e));
          vec3 acc = vec3(0.); float w = r0 * .042, wb = r0 * .034; t += .2 * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          for (int i = 0; i < 120; i++) {
            if (t > t1) break; vec3 q = cp + rd * t; float x = dot(q, sx), f = mp(q, r0, .58), g = mp(q, r0 * 1.32, .66), fade = exp(-max(0., -x - r0 * .4) / (tl * .33)), ds = clamp(min(abs(f), abs(g)) * .42, w * .55, 1.4);
            float day = .55 + .45 * smoothstep(-r0 * .6, r0, x);
            acc += cs * exp(-(f / w) * (f / w)) * ds * .30 * sh * day * fade / w * .5; acc += cs * step(f, 0.) * ds * .0050 * fi * fade * 10. / r0;
            acc += cb * exp(-(g / wb) * (g / wb)) * ds * .055 * bw * fade / wb * smoothstep(-r0 * 1.4, r0 * .9, x); t += ds;
          }
          acc = 1. - exp(-acc * 1.25); gl_FragColor = vec4(acc, max(acc.r, max(acc.g, acc.b)));
        }`);
      M.sun = mat({ c: U(new THREE.Vector2()), r: U(100), t: U(0), fl: U(0), fa: U(0), fd: U(0.8), cm: U(0), cd: U(0), cwd: U(0.55), cor: U(1), act: U(1) }, NOISE + `
        uniform vec2 c; uniform float r, t, fl, fa, fd, cm, cd, cwd, cor, act;
        float gau(float x, float w){ return exp(-x * x / (w * w)); }
        void main(){
          vec2 d = vec2(xy.x - c.x, c.y - xy.y) / r; float R = length(d), px = 1.2 / r; vec3 col = vec3(0.); float al = 0., an = atan(d.y, d.x); vec2 dir = vec2(cos(fa), sin(fa));
          if (R > 6.5) { gl_FragColor = vec4(0.); return; }
          vec2 er = d / max(R, 1e-3);
          float str = fb(vec3(er * 2.6, 3.1 + t * .015)), fine = fb(vec3(er * 9., R * .55 - t * .05)), I = cor * (.62 * exp(-(R - 1.) * 5.2) + .30 * exp(-(R - 1.) * 1.55) * (.35 + 1.5 * str * str + .5 * fine));
          col = mix(vec3(1., .50, .16), vec3(1., .82, .58), clamp((R - 1.) * .9, 0., 1.)) * I * step(1. - px, R); al = max(col.r, max(col.g, col.b));
          for (int k = 0; k < 4; k++) {                                                              // loops of glowing gas standing on the edge
            float a0 = k == 0 ? .62 : k == 1 ? 2.55 : k == 2 ? 3.95 : 5.45, sz = k == 0 ? .10 : k == 1 ? .15 : k == 2 ? .08 : .12; vec2 u = vec2(dot(d, vec2(cos(a0), sin(a0))) - 1., dot(d, vec2(-sin(a0), cos(a0)))); u.x *= .8; float q = length(u), wv = fb(vec3(u * 16., t * .12 + float(k)));
            u.y += .05 * (wv - .5) + .25 * u.x * (k == 1 ? 1. : -.7); q = length(u * vec2(1., 1.25)); float lo = (gau(q - sz * (.62 + .75 * wv), .010) * (.35 + 1.1 * wv * wv) + gau(q - sz * (.30 + .75 * wv), .008) * .55) * smoothstep(-.015, .02, u.x); col += vec3(1., .42, .12) * lo * act * step(1. - .02, R); al = max(al, lo * act); }
          if (cm > 1.) {                                                                              // the cloud: a bright front, a dark cavity, a core, all rooted on the disc
            float da = an - cd; da = mod(da + 3.14159265, 6.2831853) - 3.14159265; float z = da / cwd, sp = sqrt(max(1. - z * z, 0.)), Rf = 1. + (cm - 1.) * pow(sp, .8), nz = fb(vec3(d * 2.4 / pow(cm, .5), 1.7 + t * .06)), nf = fb(vec3(d * 7. / pow(cm, .5), 4.7)), th = .05 + .055 * (cm - 1.), fade = 1. / (1. + .10 * (cm - 1.) * (cm - 1.));
            float ry = fb(vec3(an * 13., R * 1.3 - t * .1, 9.)), en = 1. - smoothstep(.86, 1.04, abs(z)); float fr = (gau(R - Rf * (.93 + .14 * nz), th * 1.35) * (.25 + 1.5 * nf * nf + .5 * ry) + .5 * gau(R - Rf * (.80 + .16 * nf), th * 1.1) * ry) * en, bod = en * smoothstep(Rf * 1.02, Rf * .60, R) * (.10 + .75 * ry * ry * nz), cr = gau(length(d - vec2(cos(cd), sin(cd)) * (1. + (cm - 1.) * .52)), .10 + .13 * (cm - 1.)) * (.2 + 1.3 * nf * nf), v = (fr * 1.05 + bod + cr * .9) * fade * step(1., R);
            col += mix(vec3(1., .46, .15), vec3(1., .84, .56), clamp(fr * .8 + nf * .3, 0., 1.)) * v; al = max(al, clamp(v, 0., 1.)); }
          float cover = 1. - smoothstep(1. - px, 1. + px, R);
          if (cover > 0.) {
            float z = sqrt(max(1. - R * R, 0.)); vec3 N = vec3(d, z); float sp = t * .02; vec3 s = vec3(N.x * cos(sp) - N.z * sin(sp), N.y, N.x * sin(sp) + N.z * cos(sp));
            float g1 = fb(s * 7. + vec3(0., 0., t * .03)), g2 = fb(s * 24. + vec3(t * .05, 0., 0.)), ht = .45 * g1 + .55 * g2; vec3 g = mix(vec3(.55, .10, .008), vec3(1., .42, .05), smoothstep(.28, .52, ht)); g = mix(g, vec3(1., .78, .30), smoothstep(.50, .68, ht));
            for (int k = 0; k < 5; k++) { vec3 a = normalize(k == 0 ? vec3(.42, .36, .83) : k == 1 ? vec3(-.35, .30, .88) : k == 2 ? vec3(-.62, -.34, .70) : k == 3 ? vec3(.20, -.38, .90) : vec3(.80, -.30, .52)); float q = distance(s, a), sz = k == 0 ? .20 : k == 1 ? .15 : .11, pl = exp(-q * q / (sz * sz)) * smoothstep(.30, .62, fb(s * 19. + float(k) * 3.)); g = mix(g, vec3(1., .92, .66), pl * act); float sq = distance(s * vec3(1., 1.5, 1.), a * vec3(1., 1.5, 1.)) + .02 * (g2 - .5); g *= 1. - .82 * act * (1. - smoothstep(sz * .20, sz * .46, sq)); }
            g *= .42 + .66 * pow(z, .5); g += vec3(1., .38, .08) * pow(1. - z, 4.) * .55; col = mix(col, g, cover); al = mix(al, 1., cover);
          }
          if (fl > 0.) { vec2 f = d - dir * fd; float q = length(f), cor2 = exp(-q * q / .0045) * 1.6 + exp(-q * 7.5) * .75 + exp(-abs(f.y) * 60.) * exp(-abs(f.x) * 3.2) * .55; cor2 *= fl; col += vec3(1., .95, .85) * cor2; al = max(al, clamp(cor2, 0., 1.)); }
          col = min(col, vec3(1.)); gl_FragColor = vec4(col, clamp(max(al, max(col.r, max(col.g, col.b))), 0., 1.));
        }`);
      M.field = mat({ mp: U(fieldTex()), spin: U(0), thr: U(K7.t5.B_BELT), rs: U(1.004), al: U(1), full: U(0), cc: V3() }, `
        uniform sampler2D mp; uniform float spin, thr, rs, al, full; uniform vec3 cc; const float TAU = 6.2831853;
        void main(){
          vec3 rd = normalize(D); float b = dot(cp, rd), h = b * b - dot(cp, cp) + rs * rs; if (h < 0. || -b - sqrt(h) < 0.) { gl_FragColor = vec4(0.); return; }
          vec3 N = normalize(cp + rd * (-b - sqrt(h))); vec2 u = vec2(fract(.5 + (atan(-N.z, N.x) - spin) / TAU), .5 + asin(clamp(N.y, -1., 1.)) / 3.14159265); float B = textureLod(mp, u, 0.).r * 40000. + 16000., ce = max(dot(N, -rd), 0.);
          float in1 = smoothstep(thr + 60., thr - 60., B), deep = clamp((thr - B) / 1700., 0., 1.), ed = exp(-pow((B - thr) / clamp(fwidth(B) * 3.2, 12., 230.), 2.)), halo = exp(-max(B - thr, 0.) / 1500.) * (1. - in1);
          float a = (in1 * (.34 + .36 * deep) + ed * .75 + halo * .16) * smoothstep(0., .22, ce) * al; vec3 col = mix(cc, vec3(1.), ed * .35) * a;
          if (full > 0.) { float z = clamp((B - 18000.) / 34000., 0., 1.); vec3 f = mix(vec3(.72, .42, 1.), vec3(.10, .22, .46), z); float bd = exp(-pow(abs(fract(B / 4000. + .5) - .5) * 4000. / 130., 2.)); float fa = (.55 + .3 * bd) * full * smoothstep(0., .2, ce); col = col + f * fa * (1. - a); a = a + fa * (1. - a); }
          gl_FragColor = vec4(min(col, vec3(1.)), clamp(a, 0., 1.));
        }`);
    }
    Rn.setPixelRatio(1); Rn.setSize(Math.round(W * K), Math.round(H * K), false);
  }
  function fieldTex() {                      // the field at 420 km (IGRF-14 to degree 6) on a grid of one degree
    const w = 360, h = 181, d = new Float32Array(w * h * 4); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const B = K7.field(clamp(j - 90, -89.5, 89.5), i - 179.5, K7.ISS_H), k = (j * w + i) * 4; d[k] = (B - 16000) / 40000; d[k + 3] = 1; }
    const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); t.wrapS = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
  }
  function aim(c, o) { c.fov = o.fov || 35; c.up.set(...(o.up || [0, 1, 0])); c.position.set(...(o.cam || [0, 0, 5])); c.lookAt(...(o.look || [0, 0, 0])); if (o.roll) c.rotateZ(o.roll); c.setViewOffset(W, H, -(o.dx || 0), -(o.dy || 0), W, H); c.updateProjectionMatrix(); c.updateMatrixWorld(); }
  function show(w, h, mode) { ctx.save(); if (mode) ctx.globalCompositeOperation = mode; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(Rn.domElement, 0, Rn.domElement.height - h, w, h, 0, 0, W, H); ctx.restore(); }
  function pass(name, o, u, q, mode) {
    aim(cam, o); const m = M[name], X = m.uniforms; Object.keys(u).forEach((k) => { const v = u[k]; if (Array.isArray(v)) X[k].value.set(...v); else X[k].value = v; });
    X.cp.value.copy(cam.position); X.iP.value.copy(cam.projectionMatrixInverse); X.cw.value.setFromMatrix4(cam.matrixWorld); quad.material = m;
    const w = Math.round(W * K * (q || 0.5)), h = Math.round(H * K * (q || 0.5)); Rn.setViewport(0, 0, w, h); Rn.setScissor(0, 0, w, h); Rn.setScissorTest(true); Rn.toneMapping = THREE.NoToneMapping; Rn.setClearColor(0, 0); Rn.clear(); Rn.render(sc, cam); show(w, h, mode);
  }
  function model(scene, camera, bloom) {     // a scene of solid parts at full size, with light from its own lamps
    Rn.setScissorTest(false); Rn.setViewport(0, 0, Math.round(W * K), Math.round(H * K)); Rn.toneMapping = THREE.ACESFilmicToneMapping; Rn.setClearColor(0, 0); Rn.clear(); Rn.render(scene, camera); show(Math.round(W * K), Math.round(H * K));
    if (bloom) { const w = Math.round(W * K / 6), h = Math.round(H * K / 6), s = layer7('bloom', () => {}, w, h), g = s.cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'brightness(.62) contrast(2.1) blur(' + (3 * K).toFixed(1) + 'px)'; g.drawImage(Rn.domElement, 0, 0, w, h); g.filter = 'none'; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= bloom; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(s.cv, 0, 0, W, H); ctx.restore(); }
  }
  return { init, pass, model, aim, get R() { return Rn; } };
})();
/* ------------------------------------------------------------------ general helpers */
function trackV(U0, F0, r, u) {         // the satellite's own directions from two unit vectors, up and forward at u = 0: S the place, F forward, U up, R to the right; m(v): own axes -> world
  const c = Math.cos(u || 0), s = Math.sin(u || 0), Up = G3.add(G3.mul(U0, c), F0, s), F1 = G3.add(G3.mul(F0, c), U0, -s), Rr = G3.cross(F1, Up);
  return { S: G3.mul(Up, r), U: Up, F: F1, R: Rr, m: (v) => [0, 1, 2].map((i) => F1[i] * v[0] + Up[i] * v[1] + Rr[i] * v[2]) };
}
function track7(lat, lon, hdg, r, u) {   // the same from a place and a heading (degrees), moved u radians along its great circle
  const a = lat * D2R, b = lon * D2R, h = hdg * D2R, U0 = G3.ll(lat, lon), N = [-Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)], Ea = [-Math.sin(b), 0, -Math.cos(b)];
  return trackV(U0, G3.add(G3.mul(N, Math.cos(h)), Ea, Math.sin(h)), r, u);
}
function chase(o) {                      // the satellite and the ground it flies over, one camera for both; see the head of the file
  const T0 = track7(o.lat, o.lon, o.hdg, o.r || 1.2, o.u), cm = o.cam || [3.4, 3.1, 6], lk = o.look || [0, 0, 0], sn = o.sun || [0.55, 0.55, 0.62], dir = G3.add(lk, cm, -1);
  const P = G3.earth(Object.assign({ cam: T0.S, look: G3.add(T0.S, T0.m(dir)), up: T0.U, fov: o.fov || 40, sun: T0.m(sn), sky: 'still' }, o.earth || {}));
  const B = o.sat === false ? null : G3.sat(Object.assign({ cam: G3.mul(cm, o.k || 1), look: lk, fov: o.fov || 40, sun: sn, dx: o.dx || 0, dy: o.dy || 0 }, o.sat || {}));
  return { P: P, B: B, T: T0 };
}
const LAYERS = {};
function layer7(key, fn, w, h) {         // draws fn on a clear sheet the size of the frame and gives back {cv, r: what fn returned}
  const c = LAYERS[key] || (LAYERS[key] = document.createElement('canvas')); w = w || Math.round(W * K); h = h || Math.round(H * K); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const keep = ctx, g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.setTransform(K, 0, 0, K, 0, 0); ctx = g; let r; try { g.save(); r = fn(); g.restore(); } finally { ctx = keep; } return { cv: c, r: r };
}
const count7 = (s, full, x, y, z, col) => say(s, x + measure(full, F.SN(z)) / 2, y, z, col, 'right', { shadow: 24 });       // a running number centred on x: its right edge stays, so it does not jump
const note7 = (s, x, y, al) => say(T(s), x, y, 26, C.ink2, al || 'center', { w: 600 });
function pill7(s, x, y, col, o) {        // a name on a dark pill, centred on (x, y); o: {size, a, fill}; returns its width
  o = o || {}; const z = o.size || 32, w = measure(T(s), F.SN(z)) + z * 1.3, h = z * 1.8; ctx.save(); rrect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = o.fill || 'rgba(7,12,28,.82)'; ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 16 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = hx(col, 'aa'); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); say(T(s), x, y + 1, z, col, 'center', { shadow: 0 }); return w;
}
function thermo7(x, y, h, u, col, o) {   // a glass thermometer, bulb centred on (x, y), h px tall, filled to u (0..1); o: {marks: [[u, text]], side: 1 right | -1 left}
  o = o || {}; const r = h * 0.105, w = r * 0.92, top = y - h; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 18 * K; ctx.fillStyle = 'rgba(214,226,246,.20)'; rrect(x - w / 2 - 4, top, w + 8, h, w); ctx.fill(); dot(x, y, r + 5, 'rgba(214,226,246,.30)'); ctx.restore();
  ctx.save(); rrect(x - w / 2 - 4, top, w + 8, h, w); ctx.strokeStyle = 'rgba(235,242,255,.75)'; ctx.lineWidth = 2.5; ctx.stroke(); const y1 = y - r * 0.5, y0 = y1 - (h - r * 1.6) * clamp(u); ctx.shadowColor = col; ctx.shadowBlur = 14 * K; const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, mix(col, '#000000', 0.18)); g.addColorStop(0.35, mix(col, '#ffffff', 0.45)); g.addColorStop(1, col); ctx.fillStyle = g; rrect(x - w * 0.32, y0, w * 0.64, y1 - y0 + r * 0.5, w * 0.3); ctx.fill(); dot(x, y, r, col); ctx.restore();
  dot(x - r * 0.3, y - r * 0.32, r * 0.24, 'rgba(255,255,255,.6)'); for (let i = 0; i <= 8; i++) { const yy = y1 - (h - r * 1.6) * i / 8, s = o.side || 1; line(x + s * (w / 2 + 9), yy, x + s * (w / 2 + (i % 4 ? 17 : 25)), yy, 'rgba(235,242,255,.65)', i % 4 ? 2 : 3); }
  (o.marks || []).forEach(([v, s]) => { const yy = y1 - (h - r * 1.6) * clamp(v), d = o.side || 1; line(x + d * (w / 2 + 6), yy, x + d * (w / 2 + 29), yy, C.text, 3.5); say(s, x + d * (w / 2 + 38), yy + 1, 28, C.text, d > 0 ? 'left' : 'right'); });
  return y0;
}

/* ------------------------------------------------------------------ the magnetic field */
/* The dipole axis in world axes for an Earth turned by spin: the geomagnetic north pole (80.8 N, 72.7 W). tilt (degrees) replaces the true 9.2. */
function axis7(spin, tilt) { const t = tilt === undefined ? K7.TILT : tilt; return G3.spinY(G3.ll(90 - t, K7.POLE_LON), spin || 0); }
function frame7(Z, ref) { const z = G3.unit(Z), r = ref || [1, 0, 0], x = G3.unit(G3.add(r, z, -G3.dot(r, z))), y = G3.cross(z, x); return { X: x, Y: y, Z: z, p: (L, lam, phi) => { const c = Math.cos(lam), rr = L * c * c, h = rr * c, v = rr * Math.sin(lam); return [0, 1, 2].map((i) => x[i] * h * Math.cos(phi) + y[i] * h * Math.sin(phi) + z[i] * v); } }; }
const lam7 = (L, r) => Math.acos(Math.sqrt(Math.min(1, (r || 1) / L)));                     // the latitude where the line L meets the sphere of radius r
function linePts7(A, L, phi, n, p) {     // one field line from its southern foot to its northern one, drawn to fraction p
  const l0 = lam7(L), N = n || 72, q = p === undefined ? 1 : clamp(p); return Array.from({ length: N + 1 }, (_, i) => A.p(L, -l0 + 2 * l0 * q * i / N, phi));
}
/* The field lines of the tilted dipole on a projector P. o: {spin, tilt, ref (world direction of the first meridian), L: [..], n: meridians, p: growth, col, w, a, back (alpha behind the Earth, 0), arrows: 0..1, axis: 0..1} */
function dipole7(P, o) {
  o = o || {}; const A = frame7(axis7(o.spin, o.tilt), o.ref), n = o.n || 6, col = o.col || C.e, Ls = o.L || [1.5, 2.3, 3.6, 5.4];
  Ls.forEach((L, j) => { for (let k = 0; k < n; k++) { const phi = k * 2 * Math.PI / n + (o.phi || 0), pts = linePts7(A, L, phi, 64, o.p); const m = A.p(L, 0, phi), q = P(m), far = o.depth === false ? 1 : clamp(1.15 - (q.d - P([0, 0, 0]).d) / (2.6 * L)); grp((o.a === undefined ? 0.9 : o.a) * mixN(0.35, 1, clamp(far)), () => G3.path3(P, pts, col, (o.w || 3) * mixN(0.7, 1.05, clamp(far)), { back: o.back || 0, glow: o.glow === undefined ? 7 : o.glow }));
    if (o.arrows && j > 0 && far > 0.5) { const a = P(A.p(L, -0.06, phi)), b = P(A.p(L, 0.06, phi)); if (!a.hid && !b.hid) grp(o.arrows * far, () => chevron7((a.x + b.x) / 2, (a.y + b.y) / 2, Math.atan2(b.y - a.y, b.x - a.x), 9 + (o.w || 3) * 1.6, col)); } } });
  if (o.axis) { const e = o.axisL || 1.55; [[1, 1], [-1, 1]].forEach(([s]) => { const a = P(G3.mul(A.Z, s)), b = P(G3.mul(A.Z, s * mixN(1, e, clamp(o.axis)))); if (!a.hid) line(a.x, a.y, b.x, b.y, col, 5); }); }
  return A;
}
function chevron7(x, y, a, s, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * 0.75, s * 0.72); ctx.lineTo(-s * 0.3, 0); ctx.lineTo(-s * 0.75, -s * 0.72); ctx.closePath(); ctx.fill(); ctx.restore(); }
/* A trapped particle on the line (L, phi0) of the frame A = frame7(...): circles around the line, turns back at the mirror points, drifts (protons west, electrons east).
   o: {alpha: equatorial pitch angle in degrees (40), rho: drawn circle radius at the equator in Earth radii (0.07), gy, bo, dr: turns per second of the three motions, e: 1 for an electron, col, tail: seconds, phi, size}. The three rates are for the eye, not to scale. */
function spiral7(P, A, L, t, o) {
  o = o || {}; const lm = K7.t5.mirrorLat(o.alpha || 40) * D2R, s = o.e ? 1 : -1, gy = o.gy || 2.2, bo = o.bo || 0.22, dr = o.dr === undefined ? 0.02 : o.dr, col = o.col || C.e, tail = o.tail || 0.9, N = Math.round(tail * 60 * Math.max(1, gy / 2));
  const at = (T1) => { const lam = lm * Math.sin(2 * Math.PI * bo * T1 + (o.ph || 0)), phi = (o.phi || 0) + s * 2 * Math.PI * dr * T1, c = A.p(L, lam, phi), d = G3.add(A.p(L, lam + 0.01, phi), A.p(L, lam - 0.01, phi), -1), b = G3.unit(d), e1 = G3.unit(G3.cross(b, [0.31, 0.2, 0.93])), e2 = G3.cross(b, e1), cl = Math.cos(lam), sB = Math.sqrt(1 + 3 * Math.sin(lam) * Math.sin(lam)) / Math.pow(cl, 6), r = (o.rho || 0.07) / Math.sqrt(sB), w = s * 2 * Math.PI * gy * T1; return G3.add(G3.add(c, e1, r * Math.cos(w)), e2, r * Math.sin(w)); };
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 6 * K; let q0 = null; for (let i = 0; i <= N; i++) { const q = P(at(t - tail * (1 - i / N))); if (q0 && !q.hid && !q0.hid) { ctx.globalAlpha = Math.pow(i / N, 1.4) * 0.9; ctx.lineWidth = 1.2 + (o.size || 5) * 0.55 * i / N; ctx.beginPath(); ctx.moveTo(q0.x, q0.y); ctx.lineTo(q.x, q.y); ctx.stroke(); } q0 = q; } ctx.restore();
  const q = P(at(t)); if (!q.hid) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 16 * K; dot(q.x, q.y, o.size || 5, '#ffffff'); ctx.restore(); } return q;
}
/* The two belts, glowing bodies with depth, open where they are cut. cam: the options given to G3.earth. o: {spin, tilt | axis: unit vector, cut: half-angle of the opening in degrees (0 = whole), dir: world direction the opening faces (the camera),
   inner, outer: brightness 0..1, face: brightness of the cut faces, ci, co: colours, q} */
function belts7(cam, o) {
  o = o || {}; const ax = o.axis || axis7(o.spin, o.tilt), d0 = o.dir || cam.cam, cd = G3.unit(G3.add(d0, ax, -G3.dot(d0, ax))), c3 = (h) => rgb(h).map((v) => Math.pow(v / 255, 1.25));
  FX7.pass('belts', cam, { ax: ax, cd: cd, ca: (o.cut || 0) * D2R, gi: o.inner === undefined ? 1 : o.inner, go: o.outer === undefined ? 1 : o.outer, fg: o.face === undefined ? 1 : o.face, ci: c3(o.ci || BELT_IN), co: c3(o.co || BELT_OUT) }, o.q || 0.5); return { ax: ax, cd: cd };
}
const BELT_IN = '#ff8fd8', BELT_OUT = '#9a7bff';

/* The field pressed by the wind. Traced once in Sun axes (x to the Sun, z along the dipole, y completes): a dipole, its image beyond the nose (it doubles the field there and closes the
   day side) and the current sheet of the tail (pulls the night side out). Lines end where they leave the bubble. r0: distance of the nose in Earth radii (10 in a quiet wind, 5.7 in a storm). */
const MAG7 = {};
function magLines7(r0) {
  const key = r0.toFixed(2); if (MAG7[key]) return MAG7[key]; const f = 2 * r0, Bt = 9.2e-4 * Math.pow(10 / r0, 3), out = [];
  const dip = (x, y, z) => { const r2 = x * x + y * y + z * z, r = Math.sqrt(r2), k = 3 * z / (r2 * r2 * r), m = 1 / (r2 * r); return [-k * x, -k * y, m - k * z]; };
  const B = (q) => { const a = dip(q[0], q[1], q[2]), b = dip(q[0] - f, q[1], q[2]), w = clamp((-q[0] - r0 * 0.35) / (r0 * 0.8)); return [a[0] + b[0] + Bt * w * Math.tanh(q[2] / (r0 * 0.12)), a[1] + b[1], a[2] + b[2]]; };
  const R = (q) => { const r = G3.len(q), c = q[0] / r; return c < -0.985 ? 99 : K7.t4.mpause(r0, Math.acos(clamp(c, -1, 1))); };
  const trace = (lat, mlt, s) => { const a = lat * D2R, h = mlt * Math.PI / 12; let q = [1.001 * Math.cos(a) * -Math.cos(h), 1.001 * Math.cos(a) * -Math.sin(h), 1.001 * Math.sin(a)]; const p = [q]; let open = false;
    for (let i = 0; i < 2400; i++) { const r = G3.len(q), ds = s * (0.02 + 0.035 * r) * (r > 3 ? 0.8 : 0.6), b1 = G3.unit(B(q)), m = G3.add(q, b1, ds / 2), b2 = G3.unit(B(m)); q = G3.add(q, b2, ds); const rr = G3.len(q); if (rr < 1) break; if (rr > R(q) * 0.985 || q[0] < -60) { open = true; break; } p.push(q); } return { pts: p, open: open, mlt: mlt, lat: lat }; };
  [[12, [58, 64, 68, 71, 73.5, 76]], [0, [56, 62, 65, 67.5, 69.5, 71.5, 74, 78, 83]], [6, [60, 68]], [18, [60, 68]], [9, [66]], [15, [66]], [3, [63]], [21, [63]]].forEach(([mlt, ls]) => ls.forEach((la) => { const n = trace(la, mlt, -1); out.push(n); if (n.open) out.push(trace(-la, mlt, 1)); }));
  return (MAG7[key] = out);
}
function sunFrame7(sun, ax) { const x = G3.unit(sun), z = G3.unit(G3.add(ax, x, -G3.dot(ax, x))), y = G3.cross(z, x); return { x: x, y: y, z: z, w: (q) => [0, 1, 2].map((i) => x[i] * q[0] + y[i] * q[1] + z[i] * q[2]) }; }
/* The bubble. cam: the options of G3.earth (cam.sun is the direction of the Sun). P: its projector. o: {r0, spin, axis, lines: 0..1, shell, wind (bow wave), fill, tail: length in Earth radii, w, side: true for all meridians, false for noon and midnight only} */
function bubble7(cam, P, o) {
  o = o || {}; const r0 = o.r0 || 10, F0 = sunFrame7(cam.sun, o.axis || axis7(o.spin)); FX7.pass('bubble', cam, { sx: F0.x, r0: r0, sh: o.shell === undefined ? 1 : o.shell, bw: o.wind === undefined ? 1 : o.wind, fi: o.fill === undefined ? 1 : o.fill, tl: o.tail || 34, cs: [0.62, 0.50, 1.0], cb: [1.0, 0.52, 0.26] }, o.q || 0.5);
  const a = o.lines === undefined ? 1 : o.lines; const rq = Math.round(r0 * 5) / 5, dk = r0 / rq - 1, fine = (q) => (dk ? G3.mul(q, 1 + dk * clamp((G3.len(q) - 1) / 3)) : q); if (a > 0) magLines7(rq).forEach((l) => { const mid = l.mlt === 0 || l.mlt === 12; if (!mid && o.side === false) return; grp(a * (mid ? 0.92 : 0.38), () => G3.path3(P, l.pts.filter((_, i, A) => i % 3 === 0 || i === A.length - 1).map((q) => F0.w(fine(q))), C.e, (o.w || 2.6) * (mid ? 1 : 0.8), { back: 0, glow: mid ? 5 : 0 })); });
  return F0;
}
/* The solar wind: bright grains that stream away from the Sun and part around the bubble. F0: from bubble7 / sunFrame7. o: {r0, n, speed (Earth radii per second on screen), from, to (x range), b: widest distance from the axis, col, len, w, a, plane: true keeps them in the noon-midnight plane} */
function wind7(P, F0, t, o) {
  o = o || {}; const r0 = (o.r0 || 10) * 1.12, n = o.n || 260, x0 = o.from === undefined ? 34 : o.from, x1 = o.to === undefined ? -30 : o.to, L = x0 - x1, rnd = prng(o.seed || 71), v = o.speed || 9, bm = o.b || 20, len = o.len || 1.5, col = o.col || C.b;
  const edge = (x) => { if (o.r0 === 0) return 0; let lo = 0, hi = 60; if (x >= r0) return 0; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2, r = Math.hypot(x, m); (r < K7.t4.mpause(r0, Math.acos(clamp(x / r, -0.98, 1)))) ? lo = m : hi = m; } return lo; };
  const tab = wind7.tab && wind7.tab.k === r0 + '|' + x0 + '|' + x1 + '|' + (o.r0 === 0) ? wind7.tab : (wind7.tab = { k: r0 + '|' + x0 + '|' + x1 + '|' + (o.r0 === 0), v: Array.from({ length: 161 }, (_, i) => edge(x0 - L * i / 160)) }), E0 = (x) => { const u = clamp((x0 - x) / L) * 160, i = Math.min(159, Math.floor(u)); return mixN(tab.v[i], tab.v[i + 1], u - i); };
  ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const b = bm * Math.pow(rnd(), 0.62), th = o.plane ? (rnd() < 0.5 ? 1 : -1) * Math.PI / 2 : rnd() * 2 * Math.PI, u = ((rnd() * L + v * t * (0.85 + 0.3 * rnd())) % L), x = x0 - u, at = (X1) => { const rho = Math.hypot(b, E0(X1)); return F0.w([X1, rho * Math.cos(th), rho * Math.sin(th)]); };
    const q = P(at(x)), p = P(at(x + len)); if (q.hid || p.hid || q.off || p.off) continue; const a = (o.a === undefined ? 0.85 : o.a) * Math.min(1, u / 4, (L - u) / 5); const g = ctx.createLinearGradient(p.x, p.y, q.x, q.y); g.addColorStop(0, rgba(col, 0)); g.addColorStop(1, rgba(col, a)); ctx.strokeStyle = g; ctx.lineWidth = o.w || 3; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); dot(q.x, q.y, (o.w || 3) * 0.62, rgba('#ffe2c4', a)); } ctx.restore();
}
/* The weak spot of the field over the South Atlantic at 420 km, from the field model. cam: the options of G3.earth. o: {thr: edge in nT (20,500), a, full: 0..1 the strength of the whole field as colour} */
function anomaly7(cam, o) { o = o || {}; FX7.pass('field', cam, { spin: cam.spin || 0, thr: o.thr || K7.t5.B_BELT, rs: o.r || 1.004, al: o.a === undefined ? 1 : o.a, full: o.full || 0, cc: [0.80, 0.52, 1.0] }, o.q || 0.6); }
const weak7 = (lat, lon, thr) => K7.field(lat, lon, K7.ISS_H) < (thr || K7.t5.B_BELT);

/* ------------------------------------------------------------------ the Sun */
/* A living star with centre (x, y) and radius r in px. o: {cor: corona, act: spots and loops 0..1, fl: flash of a flare 0..1 at the angle fa (radians, counter-clockwise from the right) and distance fd (radii),
   cm: distance of the front of a cloud of gas from the centre in radii (under 1 = none), cd: its direction, cw: its half-width, q} */
function star7(x, y, r, t, o) { o = o || {}; FX7.pass('sun', { cam: [0, 0, 5] }, { 'c': new THREE.Vector2(x, y), r: r, t: t, fl: o.fl || 0, fa: o.fa || 0, fd: o.fd === undefined ? 0.8 : o.fd, cm: o.cm || 0, cd: o.cd || 0, cwd: o.cw || 0.55, cor: o.cor === undefined ? 1 : o.cor, act: o.act === undefined ? 1 : o.act }, o.q || (r > 150 ? 0.8 : 1)); }
function rays7(x, y, w, h, ang, n, t, o) {   // sunlight as parallel beams across a box, flowing along ang (radians, canvas sense); o: {col, a, lw}
  o = o || {}; const c = Math.cos(ang), s = Math.sin(ang), L = Math.hypot(w, h), cx = x + w / 2, cy = y + h / 2; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const d = (i + 0.5 - n / 2) * (L / n), ox = cx - s * d, oy = cy + c * d, g = ctx.createLinearGradient(ox - c * L / 2, oy - s * L / 2, ox + c * L / 2, oy + s * L / 2), k = ((t * 0.35 + i * 0.37) % 1); const A = (o.a || 0.5); g.addColorStop(0, rgba(o.col || C.star, A * 0.75)); g.addColorStop(clamp(k - 0.10), rgba(o.col || C.star, A * 0.35)); g.addColorStop(clamp(k), rgba(C.starHot, A)); g.addColorStop(clamp(k + 0.10), rgba(o.col || C.star, A * 0.35)); g.addColorStop(1, rgba(o.col || C.star, 0)); ctx.strokeStyle = g; ctx.lineWidth = o.lw || 5; ctx.beginPath(); ctx.moveTo(ox - c * L / 2, oy - s * L / 2); ctx.lineTo(ox + c * L / 2, oy + s * L / 2); ctx.stroke(); } ctx.restore();
}

/* ------------------------------------------------------------------ debris and grains */
const JUNK7 = (() => { const r = prng(2009), o = []; const pick = (a) => { let u = r() * a.reduce((s, q) => s + q[1], 0); for (const q of a) { u -= q[1]; if (u <= 0) return q[0]; } return a[0][0]; };
  for (let i = 0; i < 2600; i++) { const g = r() < 0.07, far = !g && r() < 0.10, h = g ? 35786 + (r() - 0.5) * 300 : far ? 1500 + 21000 * Math.pow(r(), 1.6) : (() => { for (;;) { const x = 300 + 1700 * r(); if (r() < 0.12 + 0.88 * Math.exp(-Math.pow((x - 850) / 190, 2)) + 0.30 * Math.exp(-Math.pow((x - 1450) / 120, 2)) * 0.9 + 0.35 * Math.exp(-Math.pow((x - 530) / 60, 2))) return x; } })();
    o.push({ r: 1 + h / RE, h: h, inc: g ? 12 * r() * r() : pick([[98, 34], [82, 20], [74, 12], [65, 10], [53, 14], [51.6, 5], [28, 5]]) + (r() - 0.5) * 3, raan: r() * 360, u: r() * 2 * Math.PI, s: 0.55 + 0.9 * Math.pow(r(), 3), k: Math.floor(r() * 3) }); } return o; })();
/* Objects around the Earth, each on its own orbit (dots far larger than life). o: {n (900), rate: radians per second of a low orbit, size, a, max: highest altitude in km, min, col} */
function debris7(P, t, o) {
  o = o || {}; const n = o.n || 900, rt = o.rate === undefined ? 0.10 : o.rate, z = o.size || 2.1; let k = 0; const cs = [o.col || C.d, mix(o.col || C.d, '#ffffff', 0.45), '#cfd6e4'];
  for (let i = 0; i < JUNK7.length && k < n; i++) { const j = JUNK7[i]; if (j.h > (o.max || 1e9) || j.h < (o.min || 0)) continue; k++; const u = j.u + rt * Math.pow(j.r / 1.1, -1.5) * t, c = Math.cos(u), s = Math.sin(u), I = j.inc * D2R, O = j.raan * D2R, q = P(G3.eci(j.r * (Math.cos(O) * c - Math.sin(O) * s * Math.cos(I)), j.r * (Math.sin(O) * c + Math.cos(O) * s * Math.cos(I)), j.r * s * Math.sin(I))); if (q.hid || q.off || q.x < -9 || q.x > W + 9 || q.y < -9 || q.y > H + 9) continue; ctx.save(); ctx.globalAlpha *= o.a === undefined ? 0.95 : o.a; const w = z * j.s; dot(q.x, q.y, w * 2.1, rgba(cs[j.k], 0.20)); dot(q.x, q.y, w, cs[j.k]); ctx.restore(); }
}
/* A piece of torn metal, r px large, tumbling. o: {seed, sun: [x, y, z] with y down and z to the viewer, rate, col, flat: 0.2 a sheet .. 1 a block} */
function shard7(x, y, r, t, o) {
  o = o || {}; const rnd = prng(o.seed || 5), f = o.flat || 0.35, w = o.rate === undefined ? 1 : o.rate, a = 0.9 * w * t + (o.seed || 5), b = 0.63 * w * t + 1.3 * (o.seed || 5), V0 = []; for (let i = 0; i < 8; i++) V0.push([(i & 1 ? 1 : -1) * (0.55 + 0.5 * rnd()), (i & 2 ? 1 : -1) * (0.45 + 0.5 * rnd()), (i & 4 ? 1 : -1) * f * (0.6 + 0.6 * rnd())]);
  const ro = (v) => { const X1 = v[0] * Math.cos(a) - v[2] * Math.sin(a), Z1 = v[0] * Math.sin(a) + v[2] * Math.cos(a); return [X1, v[1] * Math.cos(b) - Z1 * Math.sin(b), v[1] * Math.sin(b) + Z1 * Math.cos(b)]; }, Q = V0.map(ro), s = G3.unit(o.sun || [-0.6, -0.6, 0.55]), base = o.col || '#aeb8c8';
  [[0, 1, 3], [0, 3, 2], [4, 6, 7], [4, 7, 5], [0, 4, 5], [0, 5, 1], [2, 3, 7], [2, 7, 6], [0, 2, 6], [0, 6, 4], [1, 5, 7], [1, 7, 3]].map((F1) => { const p = F1.map((i) => Q[i]), N = G3.cross(G3.add(p[1], p[0], -1), G3.add(p[2], p[0], -1)), c = G3.mul(G3.add(G3.add(p[0], p[1]), p[2]), 1 / 3); let n1 = G3.unit(N); if (G3.dot(n1, c) < 0) n1 = G3.mul(n1, -1); return { p: p, n: n1, z: c[2] }; }).filter((q) => q.n[2] > -0.05).sort((m, n1) => m.z - n1.z).forEach((q) => { const d = Math.max(0, G3.dot(q.n, s)), h = Math.pow(Math.max(0, 2 * G3.dot(q.n, s) * q.n[2] - s[2]), 14), col = mix(mix('#0a0f1e', base, 0.10 + 0.86 * d), '#ffffff', clamp(h * 0.85)); ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 0.8; ctx.lineJoin = 'round'; ctx.beginPath(); q.p.forEach((v, i) => (i ? ctx.lineTo(x + r * v[0], y + r * v[1]) : ctx.moveTo(x + r * v[0], y + r * v[1]))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
}
/* Torn pieces in three dimensions, all in one picture. list: [{x, y, r (px), kind: 'sheet' | 'bolt' | 'cell' | 'block', seed, rate, rot: [x, y, z]}]; o: {sun: [x up-right to the viewer], bloom} */
let MT7 = null;
function metal7(list, t, o) {
  o = o || {}; if (!MT7) { const s = new THREE.Scene(), c = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 4000); c.position.set(0, 0, 2000); s.environment = env7(); const k = new THREE.DirectionalLight(0xfff1dc, 4.4), a = new THREE.AmbientLight(0x9fb2e0, 0.5), e = new THREE.DirectionalLight(0x6aa8ff, 0.8); e.position.set(0.2, -1, 0.3); s.add(k, a, e); MT7 = { s: s, c: c, k: k, p: {} }; }
  const M7 = MT7; Object.values(M7.p).forEach((m) => { m.visible = false; }); list.forEach((q, i) => { const key = (q.kind || 'sheet') + (q.seed || 1) + '#' + i; if (!M7.p[key]) { M7.p[key] = piece7(q.kind || 'sheet', q.seed || 1); M7.s.add(M7.p[key]); } const m = M7.p[key], w = q.rate === undefined ? 1 : q.rate, h = (q.seed || 1) * 1.37, r = q.rot || [0, 0, 0]; m.visible = true; m.position.set(q.x - W / 2, H / 2 - q.y, 0); m.scale.setScalar(q.r); m.rotation.set(r[0] + 0.63 * w * t + h, r[1] + 0.9 * w * t + 2 * h, r[2] + 0.21 * w * t); });
  M7.k.position.set(...G3.unit(o.sun || [-0.6, 0.6, 0.55])); FX7.model(M7.s, M7.c, o.bloom === undefined ? 0.2 : o.bloom);
}
function piece7(kind, seed) {
  const r = prng(seed * 977 + 5), std = (o) => new THREE.MeshStandardMaterial(Object.assign({ side: THREE.DoubleSide, flatShading: true }, o)), g = new THREE.Group(), add = (geo, m, p, rt) => { const q = new THREE.Mesh(geo, m); if (p) q.position.set(...p); if (rt) q.rotation.set(...rt); g.add(q); return q; };
  if (kind === 'bolt') { const m = std({ color: 0xc3c9d4, roughness: 0.32, metalness: 0.95, flatShading: false }); add(new THREE.CylinderGeometry(0.42, 0.42, 0.32, 6), std({ color: 0xc3c9d4, roughness: 0.3, metalness: 0.95 }), [0, 0.75, 0]); add(new THREE.CylinderGeometry(0.21, 0.21, 1.4, 24), m, [0, -0.08, 0]); for (let i = 0; i < 9; i++) add(new THREE.TorusGeometry(0.215, 0.028, 6, 24), m, [0, 0.12 - i * 0.095, 0], [Math.PI / 2, 0, 0]); return g; }
  const n = 9, V0 = [], I = [], cut = 0.62 + 0.2 * r(), P0 = Array.from({ length: 5 }, () => [r() * 6.3, 1 + r() * 3.2, 1 + r() * 3.2, 0.05 + 0.11 * r()]), edge = Array.from({ length: 9 }, () => 0.62 + 0.42 * r()), lim = (a) => { const u = ((a / (2 * Math.PI)) % 1 + 1) % 1 * 9, i = Math.floor(u) % 9; return mixN(edge[i], edge[(i + 1) % 9], u % 1); };
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { let x = i / n * 2 - 1, y = j / n * 2 - 1; const a = Math.atan2(y, x), L = Math.max(Math.abs(x), Math.abs(y)), k = L * lim(a) / (Math.hypot(x, y) || 1); x = x * k; y = y * k * cut; let z = 0; P0.forEach((p) => { z += p[3] * Math.sin(p[0] + p[1] * x * 2 + p[2] * y * 2); }); z += 0.35 * x * x * (seed % 2 ? 1 : -0.6); V0.push(x, y, kind === 'block' ? z * 0.35 : z); }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + 1, a + n + 2, a, a + n + 2, a + n + 1); }
  const geo = new THREE.BufferGeometry(), N = V0.length / 3, th = kind === 'block' ? 0.34 : 0.05, A = V0.slice(); for (let i = 0; i < N; i++) A.push(V0[i * 3], V0[i * 3 + 1], V0[i * 3 + 2] - th); const J = I.slice(); for (let i = 0; i < I.length; i += 3) J.push(I[i] + N, I[i + 2] + N, I[i + 1] + N); const ring = []; for (let i = 0; i < n; i++) ring.push(i); for (let j = 0; j < n; j++) ring.push(j * (n + 1) + n); for (let i = n; i > 0; i--) ring.push(n * (n + 1) + i); for (let j = n; j > 0; j--) ring.push(j * (n + 1)); ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; J.push(a, a + N, b, b, a + N, b + N); });
  geo.setAttribute('position', new THREE.Float32BufferAttribute(A, 3)); const uv = []; for (let i = 0; i < A.length / 3; i++) uv.push(A[i * 3] * 0.5 + 0.5, A[i * 3 + 1] * 0.5 + 0.5); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(J); geo.computeVertexNormals();
  if (kind === 'cell') { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#aab4c4'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = mix('#16306e', '#2650a8', r()); x.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); x.fillStyle = 'rgba(215,225,245,.5)'; x.fillRect(i * 64 + 3, j * 64 + 31, 58, 2); } const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; add(geo, std({ map: tx, roughness: 0.3, metalness: 0.35 })); return g; }
  add(geo, std({ color: kind === 'block' ? 0xa7afbd : seed % 3 === 0 ? 0xd9a048 : 0xc6ccd8, roughness: 0.38, metalness: 0.9 })); return g;
}
function streak7(x0, y0, x1, y1, u, col, w, len) {  // a grain that shoots from (x0, y0) to (x1, y1), u 0..1, with a trail; the head is bright
  if (u <= 0 || u >= 1) return; const L = len || 0.22, a = Math.max(0, u - L), X0 = mixN(x0, x1, a), Y0 = mixN(y0, y1, a), X1 = mixN(x0, x1, u), Y1 = mixN(y0, y1, u), g = ctx.createLinearGradient(X0, Y0, X1, Y1); g.addColorStop(0, rgba(col, 0)); g.addColorStop(1, rgba(col, 0.95)); ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 10 * K; ctx.strokeStyle = g; ctx.lineWidth = w || 5; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X1, Y1); ctx.stroke(); dot(X1, Y1, (w || 5) * 0.75, '#ffffff'); ctx.restore();
}

/* ------------------------------------------------------------------ air that thins with height */
/* Grains of air over a piece of the ground, on a projector P. T0: a place on the way (track7 with r = 1): its F runs along the horizon, U up. o: {top: km of the highest grain, n, wide: radians to each side, depth: radians towards and away from the camera,
   pw: grains follow density^pw (1 = true, and then almost all of them lie under 15 km; 0.16 shows the trend up to 400 km: write 'not to scale'), a, size, col, act: activity of the Sun 0..2, t: time (slow heat motion)} */
const AIR7 = {};
function air7(P, T0, o) {
  o = o || {}; const n = o.n || 1400, top = o.top || 400, pw = o.pw || 0.16, act = o.act === undefined ? 1 : o.act, key = [n, top, pw, act].join('|'); if (!AIR7[key]) { const r = prng(33), c = [0]; for (let i = 1; i <= 400; i++) c.push(c[i - 1] + Math.pow(K7.rho(top * (i - 0.5) / 400, act), pw)); AIR7[key] = Array.from({ length: n }, () => { const u = r() * c[400]; let lo = 0, hi = 400; while (hi - lo > 1) { const m = (lo + hi) >> 1; c[m] < u ? lo = m : hi = m; } return { h: top * (lo + (u - c[lo]) / (c[hi] - c[lo])) / 400, a: r() * 2 - 1, b: r() * 2 - 1, p: r() * 6.28, s: 0.6 + 0.8 * r() }; }); }
  const w = o.wide || 0.12, dp = o.depth || 0.05, tt = o.t || 0, col = o.col || C.a; ctx.save(); AIR7[key].forEach((g) => { const jit = 0.0022 * Math.sin(tt * 1.7 * g.s + g.p), a = g.a * w + jit, b = g.b * dp, v = G3.mul(G3.unit(G3.add(G3.add(T0.U, T0.F, Math.tan(a)), T0.R, Math.tan(b))), 1 + (g.h + 3 * Math.sin(tt * 2.1 * g.s + g.p * 2)) / RE), q = P(v); if (q.hid || q.off || q.x < -5 || q.x > W + 5 || q.y < -5 || q.y > H + 5) return; dot(q.x, q.y, (o.size || 2.4) * g.s, rgba(col, (o.a === undefined ? 0.8 : o.a) * (0.45 + 0.55 * g.s / 1.4))); }); ctx.restore();
}

/* ------------------------------------------------------------------ the satellite, hot on one side and cold on the other */
/* o: options of G3.sat (o.sun gives the light). h: {hot: 0..1, cold: 0..1, dir: angle on the frame that points to the hot side (radians, canvas sense; default to the left), w: half-width of the change in px, x, y: its middle} */
function heat7(o, h) {
  h = h || {}; const L = layer7('heat', () => G3.sat(Object.assign({ bloom: 0 }, o))), m = L.r([0, 0, 0]), x = h.x === undefined ? m.x : h.x, y = h.y === undefined ? m.y : h.y, a = h.dir === undefined ? Math.PI : h.dir, w = h.w || 150, c = Math.cos(a), s = Math.sin(a);
  const keep = ctx; ctx = L.cv.getContext('2d'); ctx.save(); ctx.globalCompositeOperation = 'source-atop'; const g = ctx.createLinearGradient(x + c * w, y + s * w, x - c * w, y - s * w); g.addColorStop(0, rgba('#ff5a1e', 0.72 * (h.hot || 0))); g.addColorStop(0.42, rgba('#ff9b4a', 0.42 * (h.hot || 0))); g.addColorStop(0.52, rgba('#c9b6c0', 0.05)); g.addColorStop(0.62, rgba('#7fc4ff', 0.42 * (h.cold || 0))); g.addColorStop(1, rgba('#4fa6ff', 0.70 * (h.cold || 0))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx = keep;
  if (h.hot > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= 0.55 * h.hot; ctx.filter = 'blur(' + (16 * K).toFixed(0) + 'px)'; ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); ctx.clip(); const G = layer7('heat2', () => { ctx.drawImage(L.cv, 0, 0, W, H); ctx.globalCompositeOperation = 'source-in'; const q = ctx.createLinearGradient(x + c * w, y + s * w, x, y); q.addColorStop(0, 'rgba(255,110,40,1)'); q.addColorStop(1, 'rgba(255,110,40,0)'); ctx.fillStyle = q; ctx.fillRect(0, 0, W, H); }); ctx.drawImage(G.cv, 0, 0, W, H); ctx.restore(); }
  ctx.drawImage(L.cv, 0, 0, W, H); return L.r;
}
function waves7(x, y, ang, n, len, t, col, o) {     // heat that leaves as radiation: n wavy arrows side by side from (x, y) along ang; o: {gap, w, p}
  o = o || {}; const gap = o.gap || 34, p = o.p === undefined ? 1 : clamp(o.p); if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); for (let i = 0; i < n; i++) { const oy = (i - (n - 1) / 2) * gap, L = len * p; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = o.w || 5; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 8 * K; ctx.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40 * Math.max(0, L - 16), e = Math.min(1, u / 18, Math.max(0, (L - 16 - u) / 14)); const yy = oy + 8 * e * Math.sin(u * 0.17 - t * 7); k ? ctx.lineTo(u, yy) : ctx.moveTo(u, yy); } ctx.stroke(); ctx.restore(); chevron7(L - 8, oy, 0, 13, col); } ctx.restore();
}

/* ------------------------------------------------------------------ the space station and its window */
let ST7 = null, EN7 = null;
function env7() {                        // what metal reflects out there: black space, a small bright Sun, the lit Earth below
  if (EN7) return EN7; const e = new THREE.Scene(); e.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 d; void main(){ vec3 q = normalize(d), c = vec3(.02, .026, .05); c += vec3(.16, .34, .62) * smoothstep(-.05, -.8, q.y) * 1.6; c += vec3(1., .93, .8) * 20. * smoothstep(.95, .995, dot(q, normalize(vec3(-.6, .7, .5)))); c += vec3(.5, .56, .7) * .7 * smoothstep(.5, 1., dot(q, normalize(vec3(.8, .3, .55)))); gl_FragColor = vec4(c, 1.); }' })));
  FX7.R.setScissorTest(false); const g = new THREE.PMREMGenerator(FX7.R); EN7 = g.fromScene(e, 0.03).texture; return EN7;
}
function buildStation7() {
  const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, W / H, 0.05, 400), g = new THREE.Group(); s.add(g);
  s.environment = env7(); const cv = (w, h, fn) => { const q = document.createElement('canvas'); q.width = w; q.height = h; fn(q.getContext('2d'), w, h); const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const cells = cv(256, 1024, (x, w, h) => { x.fillStyle = '#6d7488'; x.fillRect(0, 0, w, h); const r = prng(8); for (let i = 0; i < 6; i++) for (let j = 0; j < 32; j++) { const u = r(), G = x.createLinearGradient(i * w / 6, 0, (i + 1) * w / 6, 0); G.addColorStop(0, mix('#1a3a86', '#2550ac', u)); G.addColorStop(1, mix('#0e2358', '#183a80', u)); x.fillStyle = G; x.fillRect(i * w / 6 + 3, j * h / 32 + 3, w / 6 - 5, h / 32 - 5); x.fillStyle = 'rgba(205,220,250,.30)'; x.fillRect(i * w / 6 + 3, j * h / 32 + h / 64, w / 6 - 5, 1.5); } x.fillStyle = '#c9a25a'; x.fillRect(w / 2 - 3, 0, 6, h); });
  const skin = cv(512, 256, (x, w, h) => { x.fillStyle = '#c3c8d0'; x.fillRect(0, 0, w, h); const r = prng(3); for (let i = 0; i < 90; i++) { x.fillStyle = 'rgba(' + (r() < 0.5 ? '255,255,255' : '96,104,120') + ',' + (0.05 + 0.13 * r()) + ')'; x.fillRect(r() * w, r() * h, 20 + r() * 70, 10 + r() * 40); } x.strokeStyle = 'rgba(70,78,94,.55)'; x.lineWidth = 2; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * w / 8, 0); x.lineTo(i * w / 8, h); x.stroke(); } for (let i = 0; i <= 5; i++) { x.beginPath(); x.moveTo(0, i * h / 5); x.lineTo(w, i * h / 5); x.stroke(); } });
  const std = (o) => new THREE.MeshStandardMaterial(o), Mw = std({ map: skin, roughness: 0.62, metalness: 0.22 }), Ma = std({ color: 0xa9b0bd, roughness: 0.45, metalness: 0.7 }), Md = std({ color: 0x2a303c, roughness: 0.6, metalness: 0.4 }), Mr = std({ color: 0xe9ecf2, roughness: 0.5, metalness: 0.05 }), Mc = std({ map: cells, roughness: 0.36, metalness: 0.30, side: THREE.FrontSide }), Mb = std({ color: 0xb4722e, roughness: 0.55, metalness: 0.25 }), Mg = std({ color: 0xc89a45, roughness: 0.4, metalness: 0.8 });
  const add = (geo, m, p, r, par) => { const q = new THREE.Mesh(geo, m); q.position.set(...p); if (r) q.rotation.set(...r); q.castShadow = q.receiveShadow = true; (par || g).add(q); return q; }, HP = Math.PI / 2, box = (a, b, d) => new THREE.BoxGeometry(a, b, d), cyl = (a, b, h, n) => new THREE.CylinderGeometry(a, b, h, n || 36);
  // the truss along x, 10.9 units (1 unit = 10 m), with its lattice
  [-1, 1].forEach((i) => [-1, 1].forEach((j) => add(box(10.8, 0.05, 0.05), Ma, [0, 0.42 + i * 0.19, j * 0.19]))); for (let i = 0; i < 28; i++) { const x = -5.4 + i * 0.4; [-1, 1].forEach((j) => { add(box(0.035, 0.42, 0.035), Ma, [x, 0.42, j * 0.19]); add(box(0.56, 0.025, 0.025), Ma, [x + 0.2, 0.42, j * 0.19], [0, 0, i % 2 ? 0.75 : -0.75]); }); add(box(0.035, 0.035, 0.42), Ma, [x, 0.42 + 0.19, 0]); }
  [-3, -1.6, 0, 1.6, 3].forEach((x) => add(box(0.62, 0.30, 0.30), Mr, [x, 0.42, 0]));
  // the modules along z (forward), and two across
  [[0, 0, 0.2, 0.9], [0, 0, 1.15, 0.85], [0, 0, -0.75, 0.75], [0, 0, -1.85, 1.25], [0, 0, -3.1, 1.2]].forEach(([x, y, z, L]) => { add(cyl(0.22, 0.22, L), Mw, [x, y, z], [HP, 0, 0]); add(cyl(0.16, 0.22, 0.1), Ma, [x, y, z + L / 2 + 0.05], [HP, 0, 0]); add(cyl(0.22, 0.16, 0.1), Ma, [x, y, z - L / 2 - 0.05], [HP, 0, 0]); });
  add(cyl(0.22, 0.22, 1.1), Mw, [-0.80, 0, 1.45], [0, 0, HP]); add(cyl(0.22, 0.22, 0.7), Mw, [0.62, 0, 1.45], [0, 0, HP]); add(cyl(0.2, 0.2, 0.55), Mw, [0.5, 0, -0.2], [0, 0, HP]); add(cyl(0.17, 0.17, 0.5), Mr, [0, -0.42, 0.15]); add(cyl(0.15, 0.10, 0.12, 6), Md, [0, -0.72, 0.15]); add(new THREE.ConeGeometry(0.17, 0.34, 32), Mr, [0, 0, 1.95], [HP, 0, 0]);
  [[-1.0, -3.1], [1.0, -3.1]].forEach(([x, z]) => { add(box(1.5, 0.02, 0.36), Mc, [x, 0, z], [0, 0, 0]); });
  // white radiators
  [-1.15, 1.15].forEach((x) => [-0.42, 0, 0.42].forEach((d) => { for (let i = 0; i < 4; i++) add(box(0.33, 0.02, 0.48), Mr, [x + d, 0.32, -0.55 - i * 0.5], [0.05 * (i % 2 ? 1 : -1), 0, 0]); }));
  // eight wings; they turn together (st.wing)
  const wings = []; [-4.95, -3.45, 3.45, 4.95].forEach((x) => { const w = new THREE.Group(); w.position.set(x, 0.42, 0); g.add(w); wings.push(w); [-1, 1].forEach((k) => { add(cyl(0.035, 0.035, 3.7), Mg, [0, 0, k * 1.95], [HP, 0, 0], w); [-1, 1].forEach((j) => { const p = add(new THREE.PlaneGeometry(0.50, 3.3), Mc, [j * 0.30, 0.012, k * 2.12], [-HP, 0, 0], w), b = add(new THREE.PlaneGeometry(0.50, 3.3), Mb, [j * 0.30, -0.012, k * 2.12], [HP, 0, 0], w); }); add(box(1.12, 0.04, 0.05), Ma, [0, 0, k * 0.45], null, w); add(box(1.12, 0.04, 0.05), Ma, [0, 0, k * 3.79], null, w); }); });
  const key = new THREE.DirectionalLight(0xfff1dc, 4.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 40 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; const er = new THREE.DirectionalLight(0x6aa8ff, 1.5), am = new THREE.AmbientLight(0x9fb2e0, 0.75); s.add(key, key.target, er, er.target, am);
  ST7 = { s: s, c: c, g: g, wings: wings, key: key, er: er };
}
/* The station (109 m wide; 1 unit = 10 m; x along the truss, y up, z forward). o: {cam, look, up, fov, dx, dy, sun, scale, at, rot: [rx, ry, rz] in radians, wing: degrees the big panels turn, bloom}. Returns B(point of the station) -> {x, y} */
function station7(o) {
  o = o || {}; if (!ST7) buildStation7(); const S0 = ST7; FX7.aim(S0.c, Object.assign({ cam: [6, 4, 12], fov: 34 }, o)); S0.key.position.set(...G3.mul(G3.unit(o.sun || [-0.6, 0.7, 0.5]), 18)); S0.er.position.set(0, -10, 0); S0.g.scale.setScalar(o.scale || 1); S0.g.position.set(...(o.at || [0, 0, 0])); S0.g.rotation.set(...(o.rot || [0, 0, 0])); S0.wings.forEach((w) => { w.rotation.z = (o.wing || 0) * D2R; });
  FX7.model(S0.s, S0.c, o.bloom === undefined ? 0.25 : o.bloom); S0.g.updateMatrixWorld(); const m = new THREE.Matrix4().multiplyMatrices(S0.c.projectionMatrix, S0.c.matrixWorldInverse).multiply(S0.g.matrixWorld), v = new THREE.Vector4(); return (a) => { v.set(a[0], a[1], a[2], 1).applyMatrix4(m); return { x: (v.x / v.w * 0.5 + 0.5) * W, y: (0.5 - v.y / v.w * 0.5) * H, d: v.w }; };
}
/* The window of the station, seen from inside: draws the wall around a picture that is already on the frame. z: 1 the window fills the frame, larger = the viewer moves out through it (3 = the wall is gone); a: alpha */
function window7(z, a) {
  z = z || 1; if (a === 0 || z >= 3) return; const cx = 640, cy = 322; ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
  const main = (d) => { ctx.roundRect(212 - d, 44 - d, 856 + 2 * d, 548 + 2 * d, 92 + d); }, side = (s, d) => { const f = (x) => (s > 0 ? x : W - x), p = [[-80, 92], [110, 128], [134, 170], [134, 470], [110, 512], [-80, 552]], c = [30, 318]; p.forEach((q, i) => { const X1 = f(q[0] + Math.sign(q[0] - c[0]) * d), Y1 = q[1] + Math.sign(q[1] - c[1]) * d; i ? ctx.lineTo(X1, Y1) : ctx.moveTo(X1, Y1); }); ctx.closePath(); };
  ctx.beginPath(); ctx.rect(-900, -700, W + 1800, H + 1400); main(0); side(1, 0); side(-1, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b0f19'); g.addColorStop(0.45, '#141a28'); g.addColorStop(0.8, '#161f33'); g.addColorStop(1, '#121b30'); ctx.fillStyle = g; ctx.fill('evenodd');
  // padded wall panels, the light of the Earth on them from below
  ctx.save(); ctx.beginPath(); ctx.rect(-900, -700, W + 1800, H + 1400); main(30); side(1, 14); side(-1, 14); ctx.clip('evenodd'); [[158, 30, 26, 590], [1096, 30, 26, 590]].forEach(([x, y, w, h]) => { const q = ctx.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, 'rgba(0,0,0,.5)'); q.addColorStop(0.5, 'rgba(150,175,220,.16)'); q.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = q; ctx.fillRect(x, y, w, h); }); const e = ctx.createRadialGradient(640, 760, 60, 640, 700, 760); e.addColorStop(0, 'rgba(96,160,255,.22)'); e.addColorStop(1, 'rgba(60,110,220,0)'); ctx.fillStyle = e; ctx.fillRect(-300, 300, W + 600, 700); ctx.restore();
  // frames: a dark seal, a metal ring lit from below, bolts
  const ring = (fn) => { [[30, 'rgba(0,0,0,.55)', 6], [19, null, 22], [6, '#05080f', 10], [0.5, 'rgba(150,190,255,.38)', 2]].forEach(([d, c, w]) => { ctx.beginPath(); fn(d); if (!c) { const q = ctx.createLinearGradient(0, 20, 0, 620); q.addColorStop(0, '#2a3346'); q.addColorStop(0.5, '#3a465e'); q.addColorStop(0.86, '#7f93b8'); q.addColorStop(1, '#a9c0ea'); c = q; } ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); }); };
  ring(main); ctx.save(); ctx.beginPath(); main(31); ctx.rect(-900, -700, W + 1800, H + 1400); ctx.clip('evenodd'); [1, -1].forEach((s) => [[12, 'rgba(0,0,0,.6)', 5], [6, '#4a5a7a', 10], [0.5, '#05080f', 5]].forEach(([d, c, w]) => { ctx.beginPath(); side(s, d); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); })); ctx.restore();
  const bolt = (x, y) => { dot(x, y, 6.5, '#0a0f1a'); const q = ctx.createLinearGradient(x, y - 5, x, y + 5); q.addColorStop(0, '#33405a'); q.addColorStop(1, '#a8bde4'); dot(x, y, 5, q); line(x - 2.6, y - 1.5, x + 2.6, y + 1.5, 'rgba(8,12,22,.8)', 1.6); }; for (let i = 0; i < 9; i++) { bolt(320 + i * 80, 25); bolt(320 + i * 80, 611); } for (let i = 0; i < 5; i++) { bolt(193, 158 + i * 80); bolt(1087, 158 + i * 80); }
  ctx.beginPath(); main(0); ctx.clip(); const s1 = ctx.createLinearGradient(212, 44, 760, 592); s1.addColorStop(0, 'rgba(190,215,255,.10)'); s1.addColorStop(0.24, 'rgba(190,215,255,.035)'); s1.addColorStop(0.25, 'rgba(190,215,255,0)'); s1.addColorStop(0.36, 'rgba(190,215,255,0)'); s1.addColorStop(0.37, 'rgba(190,215,255,.03)'); s1.addColorStop(0.46, 'rgba(190,215,255,0)'); ctx.fillStyle = s1; ctx.fillRect(212, 44, 856, 548); ctx.restore();
}

/* ------------------------------------------------------------------ five small icons, one for each topic */
const HAZ7 = [{ k: 'air', col: C.a }, { k: 'heat', col: C.b }, { k: 'debris', col: C.d }, { k: 'field', col: C.star }, { k: 'rad', col: C.e }];
/* k: 0 thin air, 1 hot and cold, 2 debris, 3 the Sun and the field, 4 the belts. (x, y) centre, r radius in px; o: {t: time, a: alpha of the plate, on: false for a dim one} */
function haz7(k, x, y, r, o) {
  o = o || {}; const t = o.t || 0, col = HAZ7[k].col, s = r / 50; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.on === false) ctx.globalAlpha *= 0.45;
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 16 * K; let g = ctx.createRadialGradient(-14, -18, 4, 0, 0, 54); g.addColorStop(0, '#1a2747'); g.addColorStop(1, '#080e20'); dot(0, 0, 50, g); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 48, 0, 7); ctx.clip();
  const globe = (gx, gy, gr) => { const q = ctx.createRadialGradient(gx - gr * 0.4, gy - gr * 0.4, gr * 0.1, gx, gy, gr); q.addColorStop(0, '#a8dcff'); q.addColorStop(0.55, '#2f7fd0'); q.addColorStop(1, '#0d2c5e'); dot(gx, gy, gr, q); ctx.save(); ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.clip(); ctx.fillStyle = 'rgba(120,205,150,.85)'; ctx.beginPath(); ctx.ellipse(gx - gr * 0.25, gy - gr * 0.25, gr * 0.42, gr * 0.3, 0.5, 0, 7); ctx.ellipse(gx + gr * 0.3, gy + gr * 0.35, gr * 0.3, gr * 0.42, 0.3, 0, 7); ctx.fill(); ctx.restore(); };
  if (k === 0) { g = ctx.createLinearGradient(0, 46, 0, -44); g.addColorStop(0, rgba(col, 0.85)); g.addColorStop(0.35, rgba(col, 0.30)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.fillRect(-50, -50, 100, 100); dot(0, 128, 100, '#2a68b0'); const rn = prng(4); for (let i = 0; i < 46; i++) { const h = Math.pow(rn(), 2.4) * 74; dot(-46 + 92 * rn(), 26 - h + 1.5 * Math.sin(t * 2 + i), 2.7, '#e2f4ff'); } }
  if (k === 1) { g = ctx.createLinearGradient(-26, 0, 26, 0); g.addColorStop(0, '#ff5a1e'); g.addColorStop(0.46, '#ffa65e'); g.addColorStop(0.54, '#9bd6ff'); g.addColorStop(1, '#3f95f0'); ctx.fillStyle = g; rrect(-20, -20, 40, 40, 5); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.stroke(); for (let i = -1; i <= 1; i++) { ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-45, i * 14 - 6); ctx.lineTo(-28, i * 14); ctx.stroke(); ctx.strokeStyle = '#8fd0ff'; ctx.beginPath(); for (let q = 0; q <= 10; q++) { const u = 27 + q * 1.8; q ? ctx.lineTo(u, i * 14 + 2.5 * Math.sin(q * 1.2 - t * 6)) : ctx.moveTo(u, i * 14); } ctx.stroke(); } }
  if (k === 2) { [[-30, 20, 12, -22, 0.2], [-34, -14, 4, -34, 0.5], [2, 36, 34, 6, 0.8]].forEach(([a, b, c2, d]) => { const q = ctx.createLinearGradient(a, b, c2, d); q.addColorStop(0, rgba(col, 0)); q.addColorStop(1, rgba(col, 0.9)); ctx.strokeStyle = q; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c2, d); ctx.stroke(); }); shard7(17, -24, 17, t * 0.8, { seed: 3, flat: 0.5, col: '#d5dbe8' }); shard7(6, -36, 7, t, { seed: 9, col: '#d5dbe8' }); shard7(36, 4, 9, t, { seed: 6, col: '#d5dbe8' }); }
  if (k === 3) { const q = ctx.createRadialGradient(-46, 0, 6, -46, 0, 46); q.addColorStop(0, '#fff6d8'); q.addColorStop(0.5, '#ffc14d'); q.addColorStop(0.62, 'rgba(255,150,50,.55)'); q.addColorStop(1, 'rgba(255,130,40,0)'); ctx.fillStyle = q; ctx.fillRect(-50, -50, 100, 100); globe(20, 0, 8); ctx.strokeStyle = C.e; ctx.lineWidth = 3; ctx.lineCap = 'round'; [[-10, 19, 30], [-4, 13, 20]].forEach(([nx, h, tx]) => { ctx.beginPath(); ctx.moveTo(17, -7); ctx.bezierCurveTo(12, -h - 4, nx + 2, -h, nx + 2, 0); ctx.bezierCurveTo(nx + 2, h, 12, h + 4, 17, 7); ctx.stroke(); }); [[24, 14], [34, 24]].forEach(([w, h]) => [1, -1].forEach((m) => { ctx.beginPath(); ctx.moveTo(22, m * 7); ctx.bezierCurveTo(24, m * h, 38, m * h, 52, m * h * 0.8); ctx.stroke(); })); }
  if (k === 4) { [[34, 15, '#9a7bff', 0.75], [19, 7.5, '#ff8fd8', 0.95]].forEach(([d, w, c2, a]) => [-1, 1].forEach((m) => { ctx.save(); ctx.translate(m * d, 0); const q = ctx.createRadialGradient(0, 0, 1, 0, 0, w * 1.5); q.addColorStop(0, rgba(mix(c2, '#ffffff', 0.4), a)); q.addColorStop(1, rgba(c2, 0.05)); ctx.fillStyle = q; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.8, w * 1.5, 0, 0, 7); ctx.fill(); ctx.restore(); })); globe(0, 0, 11); }
  ctx.restore(); circle(0, 0, 49, col, 3.5); ctx.restore();
}
