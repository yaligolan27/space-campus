/* Chapter 10 (radar and SAR): physics and drawing shared by the topic files. Everything hangs on window.CH10.
   Uses the course kit (window.ApolloKit) for the shared constants; nothing here registers a simulation.
   Fact log: plan/01-sources.md (ids in brackets). */
(function () {
  'use strict';
  var K = window.ApolloKit, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  var H = window.CH10 = {};

  /* ---- constants (units in the comments; fact log ids in brackets) ---- */
  H.C = K.C_LIGHT * 1000;          // m/s, speed of light [f2]
  H.US_M = H.C * 1e-6 / 2;         // m of range per microsecond of echo delay: 149.9 [f1]
  /* Radar bands: a representative wavelength (m) and frequency (Hz) for each, as the chapter uses them [f9, f28, f37, f38, f43] */
  H.BANDS = {
    X: { lam: 0.0311, f: 9.65e9, he: 'X (3.1 ס"מ)' },     // TerraSAR-X, ICEYE
    C: { lam: 0.05547, f: 5.405e9, he: 'C (5.5 ס"מ)' },   // Sentinel-1
    S: { lam: 0.094, f: 3.2e9, he: 'S (9.4 ס"מ)' },       // NISAR S-band
    L: { lam: 0.24, f: 1.25e9, he: 'L (24 ס"מ)' },        // NISAR L-band
    P: { lam: 0.69, f: 435e6, he: 'P (69 ס"מ)' }          // Biomass
  };
  /* Sentinel-1 (C band, right-looking, sun-synchronous dawn-dusk orbit) [f27, f28, f29] */
  H.S1 = { h: 693, inc: 98.18, lam: 0.05547, L: 12.3, W: 0.821, incNear: 29.1, incFar: 46.0, bw: 100e6 };
  /* NEXRAD WSR-88D weather radar [f11, f12, f18] */
  H.NEX = { pt: 700e3, gain: 35480, lam: 0.105, dish: 8.5, beam: 0.925, tau: 1.57e-6 };

  /* ---- radar arithmetic ---- */
  H.rangeOf = function (t) { return H.C * t / 2; };                  // m, from the round-trip time t (s)
  H.timeOf = function (R) { return 2 * R / H.C; };                    // s, round trip to range R (m)
  H.runamb = function (prf) { return H.C / (2 * prf); };              // m, maximum unambiguous range
  H.sinc = function (x) { return Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x; };
  /* Power pattern of a uniformly lit line aperture of length D at angle th (rad) from broadside, wavelength lam (same units as D). */
  H.pattern = function (th, D, lam) { var u = Math.PI * D / lam * Math.sin(th), s = H.sinc(u); return s * s; };
  H.db = function (p) { return 10 * Math.log(Math.max(p, 1e-30)) / Math.LN10; };
  /* Radar equation (monostatic, no losses): received power (W). pt (W), gain G (ratio), effective area Ae (m^2), rcs (m^2), R (m). [f17] */
  H.radarEq = function (pt, G, Ae, rcs, R) { return pt * G * Ae * rcs / Math.pow(4 * Math.PI, 2) / Math.pow(R, 4); };
  /* Side-looking geometry over a spherical Earth: satellite altitude h (km), incidence angle at the ground inc (deg).
     Returns { look (deg, from the satellite's vertical), ground (km of arc from the ground track), slant (km) }. [f32] */
  H.sideGeom = function (h, inc) {
    var Rs = K.RE + h, look = Math.asin(K.RE / Rs * Math.sin(inc * D2R)), g = inc * D2R - look;
    return { look: look * R2D, ground: K.RE * g, slant: Math.sqrt(K.RE * K.RE + Rs * Rs - 2 * K.RE * Rs * Math.cos(g)) };
  };
  /* The same from the look angle (deg). */
  H.sideFromLook = function (h, look) {
    var Rs = K.RE + h, s = Rs / K.RE * Math.sin(look * D2R);
    if (s >= 1) return null;                                          // the beam misses the Earth
    var inc = Math.asin(s) * R2D, g = H.sideGeom(h, inc);
    g.inc = inc; g.look = look; return g;
  };
  /* Orbital speed (km/s) of a circular orbit at altitude h, and the speed of its ground point. */
  H.vOrb = function (h) { return K.vcirc(K.RE + h); };
  H.vGround = function (h) { return K.vcirc(K.RE + h) * K.RE / (K.RE + h); };

  /* ---- numbers in words ---- */
  /* A length in metres: millimetres, centimetres, metres or kilometres, whichever reads best. */
  H.len = function (m, d) {
    var a = Math.abs(m);
    if (a < 0.01) return K.fmt(m * 1000, d == null ? (a < 0.001 ? 2 : 1) : d) + ' מ"מ';
    if (a < 1) return K.fmt(m * 100, d == null ? (a < 0.1 ? 1 : 0) : d) + ' ס"מ';
    if (a < 1000) return K.fmt(m, d == null ? (a < 10 ? 1 : 0) : d) + ' מ\'';
    return K.fmt(m / 1000, d == null ? (a < 10000 ? 1 : 0) : d) + ' ק"מ';
  };
  /* A time in seconds: nanoseconds, microseconds, milliseconds or seconds. */
  H.time = function (s, d) {
    var a = Math.abs(s);
    if (a < 1e-6) return K.fmt(s * 1e9, d == null ? (a < 1e-8 ? 1 : 0) : d) + ' ננו-שנייה';
    if (a < 1e-3) return K.fmt(s * 1e6, d == null ? (a < 1e-5 ? 2 : a < 1e-4 ? 1 : 0) : d) + ' מיקרו-שנייה';
    if (a < 1) return K.fmt(s * 1e3, d == null ? (a < 1e-2 ? 2 : 1) : d) + ' מילי-שנייה';
    return K.fmt(s, d == null ? 1 : d) + ' שניות';
  };
  /* A number with a fixed count of significant digits, for very small or very large values ("3.0·10⁻¹²"). */
  H.sci = function (v, d) {
    if (!isFinite(v) || v === 0) return '0';
    var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10), m = v / Math.pow(10, e), sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', s = '', t, k;
    if (+m.toFixed(d == null ? 1 : d) >= 10) { m /= 10; e += 1; }
    t = String(Math.abs(e));
    for (k = 0; k < t.length; k++) s += sup[+t[k]];
    return m.toFixed(d == null ? 1 : d) + '·10' + (e < 0 ? '⁻' : '') + s;
  };
  /* A ratio in words: "פי 16", "פי 3.2", "פי 2.5 מיליון" (HTML: a power of ten comes wrapped left to right). */
  H.times = function (x) {
    if (x < 10) return 'פי ' + K.fmt(x, 1);
    if (x < 1e4) return 'פי ' + K.fmt(x, 0);
    if (x < 1e6) return 'פי ' + K.fmt(x / 1000, x < 1e5 ? 1 : 0) + ' אלף';
    if (x < 1e9) return 'פי ' + K.fmt(x / 1e6, x < 1e7 ? 1 : 0) + ' מיליון';
    return 'פי <span dir="ltr">' + H.sci(x, 1) + '</span>';
  };

  /* ---- sliders and rounding ---- */
  /* Logarithmic slider that keeps a value given through set() (or as the start value) exactly; dragging rounds to two significant digits.
     o: { label, min, max, value, unit, digits(v), onInput(v) }. Returns { value (getter), set(v), el }. */
  H.logSlider = function (api, o) {
    var lo = o.min, hi = o.max, v = o.value, N = 1000;
    function toT(x) { return Math.round(N * Math.log(x / lo) / Math.log(hi / lo)); }
    var exact = v, exactT = toT(v);
    function cur(t) { return Math.abs(t - exactT) < 0.5 ? exact : H.tidy2(lo * Math.pow(hi / lo, t / N)); }
    var s = api.slider({ label: o.label, min: 0, max: N, step: 1, value: exactT, unit: o.unit,
      format: function (t) { var x = cur(t); return o.format ? o.format(x) : K.fmt(x, x < 1 ? 2 : x < 10 ? 1 : 0); },
      onInput: function (t) { v = cur(t); if (o.onInput) o.onInput(v); } });
    var me = { get value() { return v; }, set: function (x) { x = K.clamp(x, lo, hi); exact = x; exactT = toT(x); v = x; s.set(exactT); }, el: s.el };
    api.keeps(function () { return v; }, me.set); return me;
  };
  H.tidy2 = function (x) { var m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; };
  /* Rounds v to the slider's step and keeps it inside [lo, hi]; the result has no floating-point tail. */
  H.step = function (v, st, lo, hi) { var d = Math.max(0, -Math.floor(Math.log(st) / Math.LN10 + 1e-9)); return +K.clamp(Math.round(v / st) * st, lo, hi).toFixed(d + 2); };

  /* ---- drawing helpers ---- */
  /* Axes box for a graph: X(v), Y(v) mappers and their inverses XI(px), YI(px) (clamped to the axes) for handles on the graph.
     o: { x0, y0, x1, y1, xmin, xmax, ymin, ymax, xlog, ylog } */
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
  H.frame = function (ctx, o, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(o.x0 + 0.5, o.y0 + 0.5, o.x1 - o.x0, o.y1 - o.y0); ctx.restore(); };
  H.curve = function (ctx, pts, color, w, dash) {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    K.path(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.fill = function (ctx, pts, color) {
    if (pts.length < 3) return;
    ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.closePath(); ctx.fill(); ctx.restore();
  };
  /* A wave packet drawn along the segment (x1,y1)-(x2,y2): n crests, amplitude amp px, faded at both ends. */
  H.packet = function (ctx, x1, y1, x2, y2, n, amp, color, w) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, k, u, a, N = Math.max(12, Math.round(L / 2)), pts = [];
    for (k = 0; k <= N; k++) { u = k / N; a = amp * Math.sin(Math.PI * u) * Math.sin(TAU * n * u); pts.push([x1 + dx * u + nx * a, y1 + dy * u + ny * a]); }
    H.curve(ctx, pts, color, w || 2);
  };
  /* A radar dish at (x, y) facing the angle dir (rad, canvas convention: 0 = right, positive = down). */
  H.dish = function (ctx, x, y, dir, C, s) {
    s = s || 1;
    ctx.save(); ctx.translate(x, y); ctx.rotate(dir);
    ctx.fillStyle = C.text; ctx.beginPath();                                   // the dish: a filled crescent opening forward
    ctx.moveTo(-2 * s, -15 * s); ctx.quadraticCurveTo(-14 * s, 0, -2 * s, 15 * s); ctx.lineTo(-6 * s, 15 * s);
    ctx.quadraticCurveTo(-20 * s, 0, -6 * s, -15 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5 * s; ctx.beginPath(); ctx.moveTo(-8 * s, -12 * s); ctx.lineTo(6 * s, 0); ctx.lineTo(-8 * s, 12 * s); ctx.stroke();
    ctx.fillStyle = C.a; ctx.beginPath(); ctx.arc(6 * s, 0, 2.6 * s, 0, 7); ctx.fill();
    ctx.restore();
  };
  /* A target marker: a small aircraft seen from the side, centred at (x, y). */
  H.plane = function (ctx, x, y, color, s) {
    s = s || 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = color; ctx.beginPath();
    ctx.moveTo(-14, -1); ctx.lineTo(10, -2); ctx.quadraticCurveTo(15, 0, 10, 2); ctx.lineTo(-14, 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-8, 9); ctx.lineTo(-4, 9); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, -1); ctx.lineTo(-15, -7); ctx.lineTo(-11, -7); ctx.lineTo(-8, -1); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  /* A simple seeded random generator, so that "random" pictures (speckle, scatterers) repeat from one draw to the next. */
  H.rng = function (seed) {
    var s = (seed >>> 0) || 1;
    return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  };
  /* Colour ramp for phase (fringes): one full turn of the colour wheel per 2π. */
  H.hue = function (ph, sat, light) {
    var h = ((ph / TAU) % 1 + 1) % 1 * 360;
    return 'hsl(' + h.toFixed(0) + ',' + (sat == null ? 80 : sat) + '%,' + (light == null ? 55 : light) + '%)';
  };
  H.TAU = TAU;
})();
