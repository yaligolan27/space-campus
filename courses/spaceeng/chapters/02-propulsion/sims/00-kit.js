/* Space engineering, chapter 2 (rocket propulsion): physics and drawing helpers shared by the topic files.
   Everything hangs on window.HN02. Uses the course kit (window.ApolloKit) for fonts, text and the Earth constants;
   nothing here registers a simulation. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit;
  var H = window.HN02 = {};

  /* ---- constants ---- */
  H.G0 = 9.80665;                 // m/s^2, standard gravity: defines specific impulse in seconds
  H.RU = 8.314;                   // J/(mol K), universal gas constant
  H.P0 = 101325;                  // Pa, sea-level pressure
  H.HS = 7.2;                     // km, a round scale height for the pressure of the air (enough for pictures, not for design)
  H.V_EQ = 2 * Math.PI * K.RE_EQ / K.T_SID * 1000;   // m/s, speed of the ground at the equator (about 465)

  /* ---- rocket physics ---- */
  H.propFrac = function (dv, c) { return 1 - Math.exp(-dv / c); };          // share of the starting mass that is propellant (dv, c in the same units)
  H.massRatio = function (dv, c) { return Math.exp(dv / c); };              // m0 / mf
  H.dv = function (c, m0, mf) { return c * Math.log(m0 / mf); };            // Tsiolkovsky
  H.cOf = function (isp) { return isp * H.G0; };                             // m/s
  H.pAir = function (hKm) { return H.P0 * Math.exp(-Math.max(0, hKm) / H.HS); };   // Pa, isothermal model
  /* Ideal exhaust speed of a gas expanding from chamber pressure pc to exit pressure pe (m/s).
     T in kelvin, M in g/mol, g = ratio of specific heats. */
  H.veIdeal = function (T, M, g, pr) {
    var R = H.RU / (M / 1000);
    return Math.sqrt(2 * g / (g - 1) * R * T * (1 - Math.pow(pr, (g - 1) / g)));
  };
  /* Area ratio A/A* of a nozzle at Mach number m (isentropic flow, ratio of specific heats g). */
  H.areaRatio = function (m, g) {
    var k = (g + 1) / (2 * (g - 1));
    return 1 / m * Math.pow(2 / (g + 1) * (1 + (g - 1) / 2 * m * m), k);
  };
  /* Mach number for an area ratio, on the subsonic (sup = false) or supersonic branch. */
  H.machOf = function (ar, g, sup) {
    var lo = sup ? 1 : 1e-4, hi = sup ? 30 : 1, k, m;
    if (ar <= 1) return 1;
    for (k = 0; k < 60; k++) {
      m = (lo + hi) / 2;
      var f = H.areaRatio(m, g);
      if (sup ? f < ar : f > ar) lo = m; else hi = m;
    }
    return (lo + hi) / 2;
  };
  H.pRatio = function (m, g) { return Math.pow(1 + (g - 1) / 2 * m * m, -g / (g - 1)); };   // p / p_chamber
  H.tRatio = function (m, g) { return 1 / (1 + (g - 1) / 2 * m * m); };                    // T / T_chamber

  /* ---- numbers ---- */
  H.tidy2 = function (x) { var m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; };
  H.f = function (v, d) { return K.fmt(v, d == null ? (Math.abs(v) < 10 ? 1 : 0) : d); };
  /* A small or large number with two significant digits, for slider labels that span many powers of ten. */
  H.sig = function (v) { if (v >= 100) return K.fmt(v, 0); var d = Math.max(0, 1 - Math.floor(Math.log(v) / Math.LN10 + 1e-9)); return K.fmt(v, Math.min(d, 7)); };
  /* A mass in grams, kilograms or tonnes, whichever reads best. */
  H.mass = function (kg) {
    if (kg < 1) return K.fmt(kg * 1000, 0) + ' גרם';
    if (kg < 10000) return K.fmt(kg, kg < 10 ? 1 : 0) + ' ק"ג';
    return K.fmt(kg / 1000, kg < 1e5 ? 1 : 0) + ' טון';
  };
  /* A time span in words: seconds, minutes, hours, days or months. */
  H.span = function (sec) {
    if (sec < 120) return K.fmt(sec, sec < 10 ? 1 : 0).replace('.0', '') + ' שניות';
    if (sec < 7200) return K.fmt(sec / 60, 0) + ' דקות';
    if (sec < 172800) return K.fmt(sec / 3600, sec < 36000 ? 1 : 0).replace('.0', '') + ' שעות';
    var d = sec / 86400;
    if (d < 60) return K.fmt(d, 0) + ' ימים';
    return K.fmt(d / 30.44, d < 300 ? 1 : 0).replace('.0', '') + ' חודשים';
  };

  /* The learner asked for less motion: no loop runs, so a scene that a button starts goes straight to its end. */
  Object.defineProperty(H, 'STILL', { get: Campus.still });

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
    var me = { get value() { return v; }, set: function (x) { exact = x; exactT = toT(x); v = x; s.set(exactT); }, el: s.el };
    api.keeps(function () { return v; }, me.set); return me;
  };

  /* ---- a photograph that turns into the next one ----
     draw(ctx, P, p, o) paints p = { pic, at } into the box P (pic: the end of its name after `name`-; at: the point of it that stays in the middle when it is cut) and answers which one stands there now: while
     the next one comes, the old one stays whole beneath it. o.round = its corners are round; o.side = pixels that melt at its two sides; o.dark = pixels at its foot that get dark, for words that stand there.
     step(dt) belongs in the loop of the drawing and says whether something still moves. */
  H.album = function (api, cv, name) {
    var S = window.Sat3, L = window.Lab, R = window.Real, top = null, old = null, slot = 0, mix = 1;
    function one(ctx, P, p, s, al, o) {
      ctx.save(); ctx.globalAlpha *= al;
      L.keep(ctx, name + s, P, [p.pic, o.round, o.side, o.dark], function (c) {
        var im = S.shot(name + '-' + p.pic), q = R.cover(P, im.width / im.height, p.at[0], p.at[1]), free = Campus.free(), y = P.y + P.h, d;
        R.inside(c, P, function () {
          c.drawImage(im, q.x, q.y, q.w, q.h); if (!o.dark) return;
          d = c.createLinearGradient(0, y - o.dark, 0, y - o.dark * 0.18); d.addColorStop(0, 'rgba(5,7,13,0)'); d.addColorStop(1, 'rgba(5,7,13,0.78)'); c.fillStyle = d; c.fillRect(P.x, y - o.dark, P.w, o.dark);
        }, o.round && !free ? 12 : 0);
        if (!o.round || free) L.fade(c, P, o.side || 0, 14);
      }, 'map'); ctx.restore();
    }
    return {
      step: function (dt) { if (mix >= 1) return false; mix = Math.min(1, mix + dt / 0.35); return true; },
      draw: function (ctx, P, p, o) {
        var im = S.shot(name + '-' + p.pic, function () { api.redraw(); }); cv.el.waits = !im; if (L.STILL) mix = 1;
        if (im && top !== p && mix >= 1) { if (top && !L.STILL) { old = top; slot = 1 - slot; mix = 0; } top = p; }
        if (mix < 1) one(ctx, P, old, 1 - slot, 1, o); if (top) one(ctx, P, top, slot, mix, o); return top;
      }
    };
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
      YI: function (py) { return g((o.y1 - py) / (o.y1 - o.y0), o.ymin, o.ymax, o.ylog); },
      at: function (x, y) { return K.point(this.X(x), o.y1 - f(y, o.ymin, o.ymax, o.ylog) * (o.y1 - o.y0), o.y0, o.y1); }     // a point of a curve that may leave the axes (K.path)
    };
  };
  H.frame = function (ctx, o, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(o.x0 + 0.5, o.y0 + 0.5, o.x1 - o.x0, o.y1 - o.y0); ctx.restore(); };
  H.grid = function (ctx, o, C) {               // faint lines inside an axes box at the given values
    var P = H.plot(o);
    (o.xt || []).forEach(function (v) { K.line(ctx, P.X(v), o.y0, P.X(v), o.y1, 'rgba(255,255,255,0.06)', 1); });
    (o.yt || []).forEach(function (v) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), 'rgba(255,255,255,0.06)', 1); });
  };
  H.curve = function (ctx, pts, color, w, dash) {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    K.path(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.rect = function (ctx, x, y, w, h, fill, stroke) {
    ctx.save();
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); }
    ctx.restore();
  };
  H.round = function (ctx, x, y, w, h, r, fill, stroke, lw) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2); ctx.save(); ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
    ctx.restore();
  };
  /* A rocket body pointing up (dir = 0) or rotated by dir radians, nose at the top. len = body length in px. */
  H.rocket = function (ctx, x, y, len, C, dir, flame) {
    var w = len * 0.22;
    ctx.save(); ctx.translate(x, y); ctx.rotate(dir || 0);
    if (flame) {
      var fl = len * 0.55 * flame, g = ctx.createLinearGradient(0, len / 2, 0, len / 2 + fl);
      g.addColorStop(0, C.you); g.addColorStop(0.5, C.b + 'cc'); g.addColorStop(1, C.b + '00');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w * 0.42, len / 2); ctx.lineTo(w * 0.42, len / 2); ctx.lineTo(0, len / 2 + fl); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = C.text; ctx.strokeStyle = C.line; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, -len / 2); ctx.quadraticCurveTo(w / 2, -len / 2 + w * 0.6, w / 2, -len / 2 + w * 1.4);
    ctx.lineTo(w / 2, len / 2); ctx.lineTo(-w / 2, len / 2); ctx.lineTo(-w / 2, -len / 2 + w * 1.4);
    ctx.quadraticCurveTo(-w / 2, -len / 2 + w * 0.6, 0, -len / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.a; ctx.beginPath(); ctx.moveTo(w / 2, len / 2); ctx.lineTo(w * 0.95, len / 2 + w * 0.5); ctx.lineTo(w / 2, len / 2 - w); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-w / 2, len / 2); ctx.lineTo(-w * 0.95, len / 2 + w * 0.5); ctx.lineTo(-w / 2, len / 2 - w); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  /* Ticks along the bottom (xt) and left (yt) edges of an axes box, with labels from fx / fy. */
  H.ticks = function (ctx, o, C, fx, fy) {
    var P = H.plot(o);
    (o.xt || []).forEach(function (v) { K.line(ctx, P.X(v), o.y1, P.X(v), o.y1 + 4, C.muted, 1); K.text(ctx, fx ? fx(v) : K.fmt(v), P.X(v), o.y1 + 14, C.muted, K.NUMS); });
    (o.yt || []).forEach(function (v) { K.line(ctx, o.x0 - 4, P.Y(v), o.x0, P.Y(v), C.muted, 1); K.text(ctx, fy ? fy(v) : K.fmt(v), o.x0 - 7, P.Y(v), C.muted, K.NUMS, 'right'); });
  };
})();
