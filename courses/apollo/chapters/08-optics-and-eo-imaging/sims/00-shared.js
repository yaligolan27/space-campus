/* Chapter 8 (optics and electro-optical imaging): physics and drawing shared by the topic files. Everything hangs on window.CH08.
   Uses the course kit (window.ApolloKit) for the shared constants; nothing here registers a simulation.
   Fact log: plan/01-sources.md (ids in brackets). */
(function () {
  'use strict';
  var K = window.ApolloKit;
  var H = window.CH08 = {};

  /* ---- constants (units in the comments) ---- */
  H.C = K.C_LIGHT;                 // km/s, speed of light [f1]
  H.HPL = 6.62607015e-34;          // J s, Planck's constant [f5]
  H.KB = 1.380649e-23;             // J/K, Boltzmann's constant
  H.SIGMA = 5.670374419e-8;        // W/(m^2 K^4), Stefan-Boltzmann constant
  H.EV = 1.602176634e-19;          // J in one electron-volt
  H.T_SUN = 5772;                  // K, effective temperature of the Sun's surface [f7]
  H.S0 = 1361;                     // W/m^2, solar constant [f9]
  H.LAM_V = 0.55;                  // um, the "green" wavelength used for diffraction in the main text [f23]
  H.CAR_L = 4.5; H.CAR_W = 1.8;    // m, a private car [f49]

  /* ---- small helpers (same behaviour as chapter 5's) ---- */
  H.plot = function (o) {
    function f(v, lo, hi, lg) { return lg ? Math.log(v / lo) / Math.log(hi / lo) : (v - lo) / (hi - lo); }
    function g(u, lo, hi, lg) { u = K.clamp(u, 0, 1); return lg ? lo * Math.pow(hi / lo, u) : lo + (hi - lo) * u; }
    return {
      X: function (v) { return o.x0 + K.clamp(f(v, o.xmin, o.xmax, o.xlog), 0, 1) * (o.x1 - o.x0); },
      Y: function (v) { return o.y1 - K.clamp(f(v, o.ymin, o.ymax, o.ylog), 0, 1) * (o.y1 - o.y0); },
      XI: function (px) { return g((px - o.x0) / (o.x1 - o.x0), o.xmin, o.xmax, o.xlog); },
      YI: function (py) { return g((o.y1 - py) / (o.y1 - o.y0), o.ymin, o.ymax, o.ylog); },
      at: function (x, y) { return K.point(this.X(x), o.y1 - f(y, o.ymin, o.ymax, o.ylog) * (o.y1 - o.y0), o.y0, o.y1); }     // a point of a curve that may leave the axes (K.path)
    };
  };
  H.tidy2 = function (x) { var m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; };
  H.step = function (v, st, lo, hi) { var d = Math.max(0, -Math.floor(Math.log(st) / Math.LN10 + 1e-9)); return +K.clamp(Math.round(v / st) * st, lo, hi).toFixed(d + 2); };
  H.frame = function (ctx, o, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(o.x0 + 0.5, o.y0 + 0.5, o.x1 - o.x0, o.y1 - o.y0); ctx.restore(); };
  H.curve = function (ctx, pts, color, w, dash) {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    K.path(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.sci = function (v, d) {
    if (!isFinite(v) || v === 0) return '0';
    var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10), m = v / Math.pow(10, e), sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', s = '', t, k;
    if (+m.toFixed(d == null ? 1 : d) >= 10) { m /= 10; e += 1; }
    t = String(Math.abs(e));
    for (k = 0; k < t.length; k++) s += sup[+t[k]];
    return '\u2066' + m.toFixed(d == null ? 1 : d) + '·10' + (e < 0 ? '⁻' : '') + s + '\u2069';      /* one piece, read from left to right inside the Hebrew too */
  };
  H.pow10 = function (e) { var sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', t = String(Math.abs(e)), s = '', k; for (k = 0; k < t.length; k++) s += sup[+t[k]]; return '10' + (e < 0 ? '⁻' : '') + s; };
  /* A number with two significant digits and thousands separators (0.034, 3.4, 340, 3,400). */
  H.n2 = function (x) {
    if (!isFinite(x)) return '∞';
    var a = Math.abs(x); if (a === 0) return '0';
    var e = Math.floor(Math.log(a) / Math.LN10 + 1e-9), d = Math.max(0, 1 - e);
    return K.fmt(+x.toFixed(d), d);
  };
  /* A length in metres in the friendliest unit: nm, um, mm, cm, m, km. */
  H.len = function (m) {
    var a = Math.abs(m);
    if (a >= 1000) return H.n2(m / 1000) + ' ק"מ';
    if (a >= 1) return H.n2(m) + ' מ\'';
    if (a >= 0.01) return H.n2(m * 100) + ' ס"מ';
    if (a >= 1e-3) return H.n2(m * 1000) + ' מ"מ';
    if (a >= 1e-6) return H.n2(m * 1e6) + ' מיקרומטר';
    if (a >= 1e-9) return H.n2(m * 1e9) + ' ננומטר';
    return H.sci(m, 1) + ' מ\'';
  };
  /* A slider that runs on a logarithmic track and shows two significant digits; set() keeps the exact value.
     o: { label, min, max, value, unit, onInput(v), fmt(v) }. Returns { value (getter), set(v), el }. */
  H.logSlider = function (api, o) {
    var lo = o.min, hi = o.max, v = o.value, N = 1000;
    function toT(x) { return Math.round(N * Math.log(x / lo) / Math.log(hi / lo)); }
    var exact = v, exactT = toT(v);
    function cur(t) { return Math.abs(t - exactT) < 0.5 ? exact : H.tidy2(lo * Math.pow(hi / lo, t / N)); }
    var s = api.slider({ label: o.label, min: 0, max: N, step: 1, value: exactT, unit: o.unit,
      format: function (t) { var x = cur(t); return o.fmt ? o.fmt(x) : H.n2(x); },
      onInput: function (t) { v = cur(t); if (o.onInput) o.onInput(v); } });
    var me = { get value() { return v; }, set: function (x) { x = K.clamp(x, lo, hi); exact = x; exactT = toT(x); v = x; s.set(exactT); }, el: s.el };
    api.keeps(function () { return v; }, me.set); return me;
  };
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

  /* ---- light and the spectrum ---- */
  /* The palette colour that stands for a visible wavelength (nm): violet, blue, green, yellow, orange, red. */
  H.specColor = function (C, nm) {
    return nm < 440 ? C.e : nm < 495 ? C.a : nm < 565 ? C.c : nm < 590 ? C.you : nm < 625 ? C.b : C.bad;
  };
  /* The visible strip as a gradient from x0 (400 nm) to x1 (700 nm). */
  H.rainbow = function (ctx, C, x0, x1) {
    var g = ctx.createLinearGradient(x0, 0, x1, 0);
    [[0, C.e], [0.17, C.a], [0.37, C.c], [0.6, C.you], [0.75, C.b], [1, C.bad]].forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  };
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
  H.reflRad = function (lam, rho, zDeg) { return rho / Math.PI * H.sunIrr(lam) * Math.cos(zDeg * K.D2R); };
  /* Heat radiated by the ground itself: emissivity eps, temperature T. */
  H.emitRad = function (lam, eps, T) { return eps * H.planck(lam, T); };

  /* ---- the atmosphere: a simple model of the vertical transmission of a clear sky (a model, not a measurement) [f10, f33] ---- */
  var BANDS = [   // centre (um), width (um), peak optical depth, absorber
    [0.762, 0.004, 1.5, 'o2'], [0.72, 0.008, 0.3, 'h2o'], [0.82, 0.01, 0.3, 'h2o'], [0.94, 0.025, 1.2, 'h2o'], [1.13, 0.03, 1.5, 'h2o'],
    [1.38, 0.05, 8, 'h2o'], [1.87, 0.07, 8, 'h2o'], [2.0, 0.02, 0.4, 'co2'], [2.7, 0.15, 15, 'h2o'], [4.27, 0.08, 20, 'co2'],
    [6.3, 0.55, 30, 'h2o'], [9.6, 0.15, 1.0, 'o3'], [15, 0.6, 30, 'co2']];
  H.ABS_NAME = { ray: 'פיזור במולקולות האוויר', aer: 'פיזור בחלקיקים (אובך)', o3: 'אוזון', h2o: 'אדי מים', co2: 'פחמן דו-חמצני', o2: 'חמצן' };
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
    var W = [[0.4, 0.7, 'חלון האור הנראה'], [0.7, 1.35, 'חלון האינפרה-אדום הקרוב'], [1.45, 1.8, 'החלון של 1.6 מיקרומטר'], [1.95, 2.5, 'החלון של 2.2 מיקרומטר'],
      [3.2, 5.2, 'החלון של 3 עד 5 מיקרומטר'], [7.8, 14.5, 'החלון התרמי, 8 עד 14 מיקרומטר'], [0.3, 0.4, 'קצה האולטרה-סגול']];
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
  H.SURF_NAME = { veg: 'צמחייה בריאה', sick: 'צמחייה יבשה או חולה', soil: 'אדמה חשופה', water: 'מים', snow: 'שלג', urban: 'בטון ואספלט' };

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
    leaf: { name: 'עלה ירוק', f: function (l) {
      var r = l <= 2.5 ? VEG(Math.max(0.4, l)) / 100 : K.clamp(0.08 - 0.004 * (l - 2.5), 0.03, 0.08), t;
      if (l < 0.4) r = 0.04;
      t = l < 0.4 ? 0.01 : l <= 2.5 ? r * (l > 0.72 && l < 1.35 ? 0.95 : 0.7) : 0;
      return [r, t]; } },
    water: { name: 'שכבת מים בעובי מטר', f: function (l) { var r = 0.02; return [r, (1 - r) * Math.exp(-W_ALPHA(l) * 1)]; } },
    glass: { name: 'זכוכית של חלון', f: function (l) { var r = GLASS_R(l); return [r, Math.min(1 - r, GLASS_T(l))]; } },
    paint: { name: 'פח של מכונית אדומה', f: function (l) { return [PAINT_R(l), 0]; } }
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
    var L = rho * H.NP_PAN * Math.cos(H.SUN_Z * K.D2R) * H.TAU_ATM / Math.PI * H.TAU_ATM;    // photons /(s m^2 sr) at the satellite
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
  /* Draws an image of reflectances as grey pixels (white = reflectance "full") into the box x, y, w, h. */
  var off = null;
  H.drawGrey = function (ctx, img, x, y, w, h, full) {
    if (!off) off = document.createElement('canvas');
    off.width = img.nx; off.height = img.ny;
    var o = off.getContext('2d'), d = o.createImageData(img.nx, img.ny), k, g;
    for (k = 0; k < img.v.length; k++) {
      g = Math.round(255 * Math.pow(K.clamp(img.v[k] / (full || 0.6), 0, 1), 0.8));
      d.data[4 * k] = g; d.data[4 * k + 1] = g; d.data[4 * k + 2] = g; d.data[4 * k + 3] = 255;
    }
    o.putImageData(d, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, x, y, w, h); ctx.restore();
  };
  /* Draws an RGB image (arrays of 0..1 per channel) the same way. */
  H.drawRGB = function (ctx, nx, ny, R, G, B, x, y, w, h) {
    if (!off) off = document.createElement('canvas');
    off.width = nx; off.height = ny;
    var o = off.getContext('2d'), d = o.createImageData(nx, ny), k;
    for (k = 0; k < nx * ny; k++) {
      d.data[4 * k] = Math.round(255 * K.clamp(R[k], 0, 1)); d.data[4 * k + 1] = Math.round(255 * K.clamp(G[k], 0, 1));
      d.data[4 * k + 2] = Math.round(255 * K.clamp(B[k], 0, 1)); d.data[4 * k + 3] = 255;
    }
    o.putImageData(d, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, x, y, w, h); ctx.restore();
  };
  /* Optical blur on the ground: the Airy core approximated by a Gaussian of standard deviation 0.42 lam/D, times the distance (m). */
  H.blurSigma = function (D, lam, Hkm) { return 0.42 * lam / D * Hkm * 1000; };

  /* ---- drawing bits ---- */
  /* A tiny satellite with two panels, centred at x, y. */
  H.satIcon = function (ctx, x, y, C, s) {
    s = s || 1;
    ctx.save(); ctx.fillStyle = C.a + 'aa'; ctx.fillRect(x - 17 * s, y - 4 * s, 10 * s, 8 * s); ctx.fillRect(x + 7 * s, y - 4 * s, 10 * s, 8 * s); ctx.restore();
    K.dot(ctx, x, y, 6 * s, C.you);
  };
})();
