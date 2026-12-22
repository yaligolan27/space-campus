/* Space engineering, chapter 3 (electrical power): physics and drawing helpers shared by the topic files.
   Everything hangs on window.HN03. Uses the course kit (window.ApolloKit) for fonts, text and the Earth constants;
   nothing here registers a simulation. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit;
  var H = window.HN03 = {};
  var D2R = Math.PI / 180;

  /* ---- constants ---- */
  H.S0 = 1361;                    // W/m^2, sunlight at the Earth's distance from the Sun
  H.HC = 1240;                    // eV nm: photon energy (eV) = 1240 / wavelength (nm)
  H.PATH_E = 0.65;                // share of the array's energy that reaches the loads in the shadow, through the battery
  H.PATH_D = 0.85;                // and straight to the loads in sunlight (direct energy transfer)
  H.PACK = 0.77;                  // what is left of the cells' power in a real panel: gaps, wiring, heat

  /* "Our satellite", the one the course designs from chapter to chapter (design card of chapters 1 to 3). */
  H.SAT = { h: 700, T: 98.6, te: 35, td: 63, avg: 200, plan: 240, eff: 0.30, sun: 0.92, deg: 0.015, years: 7, area: 2, dod: 0.2, wh: 800 };

  /* ---- power system ---- */
  H.flux = function (au) { return H.S0 / (au * au); };                                                 // W/m^2 at a distance in astronomical units
  H.pArray = function (P, te, td) { return (P * te / H.PATH_E + P * td / H.PATH_D) / td; };             // W the array must give in sunlight to feed P all along the orbit
  H.life = function (deg, years) { return Math.pow(1 - deg, years); };                                  // share of the power left after some years
  H.perM2 = function (eff, cosA) { return H.S0 * eff * H.PACK * cosA; };                                // W/m^2 of a new panel
  /* Cycles a lithium-ion battery lasts at a depth of discharge (0 to 1). A smooth curve through round published values:
     about 37,000 cycles at 20%, 1,500 at 80%. For pictures and first sizing, not for a real battery choice. */
  H.cycles = function (dod) { return 1500 * Math.pow(0.8 / dod, 2.313); };
  H.dodFor = function (n) { return K.clamp(0.8 * Math.pow(1500 / n, 1 / 2.313), 0.02, 0.8); };
  /* The current of a solar cell against its voltage: flat, then a steep knee. isc in A, voc in V, t in deg C.
     Shape and temperature numbers fit a published triple-junction cell (2.70 V open, 2.41 V at best power, at 28 deg C). */
  H.cell = function (o) {
    var t = o.t == null ? 28 : o.t, sun = o.sun == null ? 1 : o.sun, a = 0.0833 * (t + 273) / 301;
    var voc = 2.70 - 0.0062 * (t - 28) + a * Math.log(Math.max(sun, 1e-3)), isc = (o.isc || 0.52) * sun * (1 + 0.0006 * (t - 28));
    var r = { voc: voc, isc: isc, I: function (v) { return Math.max(0, isc * (1 - Math.exp((v - voc) / a))); } };
    var best = 0, bv = 0, v;
    for (v = 0; v <= voc; v += 0.005) { var p = v * r.I(v); if (p > best) { best = p; bv = v; } }
    r.vmp = bv; r.pmp = best; r.imp = r.I(bv);
    return r;
  };
  /* Share of an orbit in shadow turned into minutes. */
  H.shadowMin = function (h, beta) { return K.eclipse(h, beta) * K.period(K.rOf(h)) / 60; };

  /* ---- numbers ---- */
  H.tidy2 = function (x) { var m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; };
  H.f = function (v, d) { return K.fmt(v, d == null ? (Math.abs(v) < 10 ? 1 : 0) : d); };
  /* A power in watts or kilowatts, whichever reads best. */
  H.watt = function (w) { return w >= 10000 ? K.fmt(w / 1000, w < 1e5 ? 1 : 0) + ' קילוואט' : w >= 10 ? K.fmt(w, 0) + ' ואט' : K.fmt(w, w < 1 ? 2 : 1) + ' ואט'; };
  /* A time span in words, from minutes to years. */
  H.span = function (hours) {
    if (hours < 2) return K.fmt(hours * 60, 0) + ' דקות';
    if (hours < 48) return K.fmt(hours, 0) + ' שעות';
    var d = hours / 24;
    if (d < 60) return K.fmt(d, 0) + ' ימים';
    if (d < 700) return K.fmt(d / 30.44, 0) + ' חודשים';
    return K.fmt(d / 365.25, d < 3650 ? 1 : 0) + ' שנים';
  };

  /* ---- controls ---- */
  /* Logarithmic slider that keeps a value given through set() exactly; dragging rounds to two significant digits.
     o: { label, min, max, value, unit, digits or format(v), onInput(v) }. Returns { value (getter), set(v) }. */
  H.logSlider = function (api, o) {
    var lo = o.min, hi = o.max, v = o.value, N = 1000;
    function toT(x) { return Math.round(N * Math.log(x / lo) / Math.log(hi / lo)); }
    var exact = v, exactT = toT(v);
    function cur(t) { return Math.abs(t - exactT) < 0.5 ? exact : H.tidy2(lo * Math.pow(hi / lo, t / N)); }
    var s = api.slider({ label: o.label, min: 0, max: N, step: 1, value: exactT, unit: o.unit,
      format: function (t) { var x = cur(t); return o.format ? o.format(x) : K.fmt(x, o.digits != null ? o.digits : x < 10 ? 1 : 0); },
      onInput: function (t) { v = cur(t); if (o.onInput) o.onInput(v); } });
    return { get value() { return v; }, set: function (x) { exact = x; exactT = toT(x); v = x; s.set(exactT); }, el: s.el };
  };

  /* ---- drawing ---- */
  /* Axes box for a graph: X(v), Y(v) and their inverses XI(px), YI(px). o: { x0, y0, x1, y1, xmin, xmax, ymin, ymax, xlog, ylog } */
  H.plot = function (o) {
    function f(v, lo, hi, lg) { return lg ? Math.log(v / lo) / Math.log(hi / lo) : (v - lo) / (hi - lo); }
    function g(u, lo, hi, lg) { u = K.clamp(u, 0, 1); return lg ? lo * Math.pow(hi / lo, u) : lo + (hi - lo) * u; }
    return {
      X: function (v) { return o.x0 + K.clamp(f(v, o.xmin, o.xmax, o.xlog), 0, 1) * (o.x1 - o.x0); },
      Y: function (v) { return o.y1 - K.clamp(f(v, o.ymin, o.ymax, o.ylog), 0, 1) * (o.y1 - o.y0); },
      XI: function (px) { return g((px - o.x0) / (o.x1 - o.x0), o.xmin, o.xmax, o.xlog); },
      YI: function (py) { return g((o.y1 - py) / (o.y1 - o.y0), o.ymin, o.ymax, o.ylog); }
    };
  };
  H.foot = function (w) { return w < 520 ? 40 : 64; };        // room under a graph whose handle has a hint: on a wide screen the hint sits on the canvas, in the corner
  H.frame = function (ctx, o, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(o.x0 + 0.5, o.y0 + 0.5, o.x1 - o.x0, o.y1 - o.y0); ctx.restore(); };
  H.grid = function (ctx, o, C) {               // faint lines inside an axes box at the given values
    var P = H.plot(o);
    (o.xt || []).forEach(function (v) { K.line(ctx, P.X(v), o.y0, P.X(v), o.y1, 'rgba(255,255,255,0.06)', 1); });
    (o.yt || []).forEach(function (v) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), 'rgba(255,255,255,0.06)', 1); });
  };
  H.curve = function (ctx, pts, color, w, dash) {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.stroke(); ctx.restore();
  };
  H.rect = function (ctx, x, y, w, h, fill, stroke) {
    ctx.save();
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); }
    ctx.restore();
  };
  /* One column of a filled graph, from x = xa to xb. The edges fall on whole pixels, so neighbours meet without a seam. */
  H.col = function (ctx, xa, xb, ya, yb, fill) { xa = Math.round(xa); xb = Math.round(xb); if (xb > xa) { ctx.save(); ctx.fillStyle = fill; ctx.fillRect(xa, ya, xb - xa, yb - ya); ctx.restore(); } };
  /* A legend in reading order: rows of [colour, words] run from the right edge x and wrap to a new line at the left edge x0. */
  H.legend = function (ctx, rows, x, y, x0, C) {
    var X = x;
    rows.forEach(function (r) {
      ctx.save(); ctx.font = K.SMALL; var tw = ctx.measureText(r[1]).width; ctx.restore();
      if (X < x && X - 16 - tw < x0) { X = x; y += 19; }
      H.rect(ctx, X - 11, y - 5, 11, 10, r[0]); K.text(ctx, r[1], X - 16, y, C.muted, K.SMALL, 'right', true); X -= tw + 32;
    });
  };
  H.round = function (ctx, x, y, w, h, r, fill, stroke, lw) {
    ctx.save(); ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
    ctx.restore();
  };
  /* Ticks along the bottom (xt) and left (yt) edges of an axes box, with labels from fx / fy. */
  H.ticks = function (ctx, o, C, fx, fy) {
    var P = H.plot(o);
    (o.xt || []).forEach(function (v) { K.line(ctx, P.X(v), o.y1, P.X(v), o.y1 + 4, C.muted, 1); K.text(ctx, fx ? fx(v) : K.fmt(v), P.X(v), o.y1 + 14, C.muted, K.NUMS); });
    (o.yt || []).forEach(function (v) { K.line(ctx, o.x0 - 4, P.Y(v), o.x0, P.Y(v), C.muted, 1); K.text(ctx, fy ? fy(v) : K.fmt(v), o.x0 - 7, P.Y(v), C.muted, K.NUMS, 'right'); });
  };
  /* A horizontal bar that fills from the right (Hebrew reading order): x, y, w, h = the whole track, u = 0..1. */
  H.bar = function (ctx, x, y, w, h, u, color, C) { u = K.clamp(u, 0, 1); H.rect(ctx, x, y, w, h, C.line + '55'); H.rect(ctx, x + w * (1 - u), y, w * u, h, color); };
  /* A battery seen from the side, filled to the share u. */
  H.battery = function (ctx, x, y, w, h, u, color, C) {
    H.round(ctx, x, y, w, h, 6, C.bg2, C.text, 2); H.rect(ctx, x + w * 0.36, y - 6, w * 0.28, 6, C.text);
    var m = 4, hh = (h - 2 * m) * K.clamp(u, 0, 1); H.rect(ctx, x + m, y + h - m - hh, w - 2 * m, hh, color);
  };
  /* A satellite with two wings, seen from the front: size s = half its span. tilt turns the wings (1 = flat to the viewer). */
  H.craft = function (ctx, x, y, s, C, tilt, lit) {
    var b = s * 0.24, wh = s * 0.3 * (tilt == null ? 1 : Math.max(0.12, Math.abs(tilt))), k;
    ctx.save();
    [-1, 1].forEach(function (d) {
      var x0 = d > 0 ? x + b : x - s;
      H.rect(ctx, x0, y - wh, s - b, 2 * wh, lit === false ? C.line : C.a + 'cc', C.text + '88');
      for (k = 1; k < 4; k++) K.line(ctx, x0 + (s - b) * k / 4, y - wh, x0 + (s - b) * k / 4, y + wh, 'rgba(255,255,255,0.35)', 1);
    });
    H.round(ctx, x - b * 0.8, y - b, b * 1.6, b * 2, 4, C.you, C.text, 1);
    ctx.restore();
  };
  /* The Sun as a soft disc. */
  H.sun = function (ctx, x, y, r, C) {
    var g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.2);
    g.addColorStop(0, C.you); g.addColorStop(0.4, C.you + 'aa'); g.addColorStop(1, C.you + '00');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, 7); ctx.fill(); ctx.restore(); K.dot(ctx, x, y, r, C.you);
  };
})();
