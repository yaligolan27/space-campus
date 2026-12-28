/* Chapter 3, topic 6: the whole power system, with real bodies. Where the surplus goes, the cable at four voltages, what happens when one
   thing breaks, the lightest source for every mission, and what decided the size of the panels and of the battery. Needs sims/00-kit.js
   (window.HN03), c0-power.js, 00-scene.js, 00-tools.js and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, SAT = H.SAT, item = H.item, DEV = H.DEV;
  var sheet = L.canvas || function (api, a) { return api.canvas(a); };

  var Q = S.mul(S.turn([0, 0, 1], 9), S.turn([1, 0, 0], 50)), COPPER = { c: '#c98a4b', metal: 0.85, r: 0.3 };

  /* one wing: a boom and two leaves of cells, a wide in all. Broken: the boom is bent and the outer leaf hangs */
  function wing(p, a, broken, glow, n) {
    var b = a * 0.62, ex = S.apply(Q, [1, 0, 0]), o = { cell: a / (n || 10), glow: broken ? 0 : glow, face: broken ? '#1c2230' : null, c: broken ? '#7d8390' : null }, it = [item(p, 'box', [0, 0.02, 0], [a * 0.98, 0.006, 0.006], { c: '#9aa3b0', metal: 0.8, r: 0.35, q: S.turn([0, 0, 1], 9) })];
    if (!broken) return it.concat(H.flat(S.add(p, ex, a * 0.252), a * 0.485, b, Q, o), H.flat(S.add(p, ex, -a * 0.252), a * 0.485, b, Q, o));
    var q2 = S.mul(S.turn([0, 1, 0], -52), Q), e2 = S.apply(q2, [-1, 0, 0]);
    return H.flat(S.add(p, ex, a * 0.252), a * 0.485, b, Q, o).concat(H.flat(S.add(S.add(p, ex, -a * 0.02), e2, a * 0.27), a * 0.485, b, q2, o));
  }
  /* a switch on a line that runs downwards: two copper contacts and a lever between them */
  function lever(p, k, open, color) {
    var low = [0, 0, -0.042 * k], q = S.turn([0, 1, 0], open ? 44 : 0), d = S.apply(q, [0, 0, 1]);
    return [item(p, 'box', [0, 0, 0.045 * k], [0.034 * k, 0.03 * k, 0.016 * k], COPPER), item(p, 'box', [0, 0, -0.045 * k], [0.034 * k, 0.03 * k, 0.016 * k], COPPER), item(p, 'box', S.add(low, d, 0.046 * k), [0.017 * k, 0.034 * k, 0.1 * k], { q: q, c: open ? color : '#e6e9ee', r: 0.45 })];
  }

  /* =====================================================================================
     1. Where the surplus goes, all along one stretch of light: a panel, a regulator, and three places that take from it. Under them, the same
     colours as a graph. Direct connection with a shunt, or peak-power tracking.
     Path shares follow the usual first-sizing values: 0.85 and 0.65 direct, 0.80 and 0.60 through a tracker.
     ===================================================================================== */
  var REG = { sh: [0.85, 0.65], tr: [0.80, 0.60] }, COLD = H.cell({ t: 75 }).pmp;
  Campus.sim('t6-balance', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.08 : 0.6), m = 'sh', t = 0, run = 0, hold = 0, still = H.still(cv, C), G = null;
    var y = api.slider({ label: 'שנים במסלול', min: 0, max: 10, step: 0.5, value: 0, digits: 1, unit: 'שנים' });
    var p = api.slider({ label: 'הלוויין צורך', min: 100, max: 400, step: 5, value: 240, digits: 0, unit: 'ואט' });
    var mc = api.choice({ label: 'שיטת הוויסות', options: [{ value: 'sh', label: 'חיבור ישיר' }, { value: 'tr', label: 'מעקב' }], value: 'sh', onChange: function (v) { m = v; } });
    var say = H.say(api.readout());
    api.note('63 דקות של אור בהקפה אחת, מהיציאה מהצל. הלוחות: 2 מ"ר, 1.5% דעיכה בשנה. ביציאה מהצל הלוח קפוא, ומתחמם תוך כחצי שעה. גררו על הגרף כדי לעצור על דקה אחת.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.y != null) y.set(s.y); if (s.p) p.set(s.p); if (s.at != null) { run = s.at; hold = 1e9; } });
    api.drag(cv, { low: true, start: function (x, yy) { if (!G || yy < G.y0 - 4 || x < G.x0 - 10) return false; run = K.clamp((x - G.x0) / (G.x1 - G.x0), 0, 1); hold = 4; api.redraw(); return true; }, move: function (x) { run = K.clamp((x - G.x0) / (G.x1 - G.x0), 0, 1); hold = 4; api.redraw(); } });
    /* 63 minutes in ten seconds, and a short rest at the end */
    H.alive(api, function (dt) { t += dt; if (hold > 0) { hold -= dt; return; } run += dt / 10; if (run > 1.16) run = 0; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, small = w < 520, N = 252, dt = SAT.td / N, Xd = REG[m][0], Xe = REG[m][1], j, k, i;
      var base = SAT.area * H.perM2(SAT.eff, SAT.sun) * H.life(SAT.deg, y.value), load = p.value / Xd, need = p.value * SAT.te / Xe, got = 0, extra = 0, full = null, A = [], now = null, u = L.STILL && !hold ? 0.86 : Math.min(1, run), jn = Math.min(N - 1, Math.floor(u * N));
      for (j = 0; j < N; j++) {
        var q = (j + 0.5) * dt, T = 75 - 155 * Math.exp(-q / 7), av = base * (m === 'tr' ? H.cell({ t: T }).pmp / COLD : 1), a = Math.min(av, load), b = Math.min(av - a, (need - got) / dt), c0 = Math.max(0, av - a - b);
        got += b * dt; extra += c0 * dt; if (full == null && got >= need - 1e-6) full = q; A.push([a, a + b, av]); if (j === jn) now = { a: a, b: b, c: c0, all: av, lev: 1 - SAT.dod * (p.value / SAT.plan) * (1 - got / need), full: got >= need - 1e-6, T: T };
      }

      /* the bodies stand on a copper bar */
      var yb = Math.round(h * (small ? 0.315 : 0.34)), M = h, cam = H.stage(cv, w / 2, yb, M), it = [], X = { src: w * 0.875, reg: w * 0.665, use: w * 0.465, bat: w * 0.275, res: w * 0.09 }, bh = yb - 30, kd = Math.min(w * 0.17, bh * 0.92) / (0.135 * M), hot = m === 'sh' && now.c > 1, lev = Math.round(now.lev * 100) / 100;
      function at(px, py) { return [cam.X(px), 0, cam.Z(py)]; }
      function put(a) { it = it.concat(a); }
      var ym = yb - bh * 0.5, aw = Math.min(w * 0.225, bh * 1.9) / M, kb = Math.min(w * 0.15 / 0.29, bh * 0.9 / 0.36) / M, still3 = m === 'tr' && now.c > 1;
      put(wing(at(X.src, ym), aw, false, 0.45, small ? 7 : 10)); put(item(at((X.reg + (m === 'sh' ? X.res : X.bat)) / 2, yb), 'box', [0, 0, 0], [(X.reg - (m === 'sh' ? X.res : X.bat)) / M + 0.03, 0.022, 0.022], COPPER));
      var RW = Math.min(w * 0.17, bh * 1.1) / M, RH = RW * 0.62, r0 = at(X.reg, ym); put(item(r0, 'box', [0, 0, 0], [RW, RW * 0.6, RH], { c: '#556175', metal: 0.5, r: 0.38 })); for (k = 0; k < 9; k++) put(item(r0, 'box', [(k - 4) * RW * 0.108, 0, RH / 2 + RW * 0.06], [RW * 0.036, RW * 0.56, RW * 0.13], { c: '#98a2b1', metal: 0.7, r: 0.35 }));
      put(DEV.computer(at(X.use, ym), kd)); put(H.cells([cam.X(X.bat), 0, cam.Z(ym + bh * 0.42)], kb, lev, C.c, { n: 4, m: 2 }));
      if (m === 'sh') { var res = DEV.heater(at(X.res, ym), kd * 1.06); put(hot ? res : H.dim(res, 0.5)); }
      ctx.clearRect(0, 0, w, h);
      still([m, lev, hot].join(), function (g) {
        K.line(g, X.src, ym, X.reg, ym, C.muted, 3); K.line(g, X.reg, ym, X.reg, yb, C.muted, 3); [X.use, X.bat].concat(m === 'sh' ? [X.res] : []).forEach(function (x) { K.line(g, x, ym, x, yb, C.muted, 3); });
        S.draw(g, { cam: cam, items: it, sun: [0.55, -0.42, 0.72], shine: 0.3, amb: 0.26, shadow: Math.max(0.6, w / M * 0.55), around: [0, 0, 0] });
      });
      H.display(ctx, X.reg, ym, RW * M * 0.84, RH * M * 0.6, K.fmt(now.all) + ' ואט', '#ffd27a');
      function dots(pts, W, col) { if (W < 1) return; var n = Math.max(1, Math.round(W / 90)); H.flow(ctx, pts, t * 0.5, n, col, 2.8); }
      dots([[X.src - aw * M * 0.45, ym], [X.reg + RW * M * 0.5, ym]], now.all / 2, C.you); dots([[X.reg, yb], [X.use, yb], [X.use, ym + bh * 0.3]], now.a, C.a); dots([[X.reg, yb], [X.bat, yb], [X.bat, ym + bh * 0.42]], now.b, C.c); if (hot) dots([[X.reg, yb], [X.res, yb], [X.res, ym + bh * 0.33]], now.c, C.b);

      /* names above, and what every one takes now under the bar */
      var W = function (v) { return K.fmt(v) + ' ואט'; }, yn = 12, yw = yb + 20;
      K.text(ctx, 'לוחות', X.src, yn, C.text, K.SMALL, 'center', true); K.text(ctx, m === 'sh' ? 'מווסת' : 'מעקב', X.reg, yn, C.text, K.SMALL, 'center', true); K.text(ctx, 'צרכנים', X.use, yn, C.text, K.SMALL, 'center', true); K.text(ctx, 'סוללה', X.bat, yn, C.text, K.SMALL, 'center', true); if (m === 'sh') K.text(ctx, 'נגדים', X.res, yn, hot ? C.b : C.text, K.SMALL, 'center', true);
      K.text(ctx, W(now.a), X.use, yw, C.a, K.SMALL, 'center', true); K.text(ctx, now.full ? 'מלאה' : W(now.b), X.bat, yw, C.c, K.SMALL, 'center', true); if (m === 'sh') K.text(ctx, W(now.c), X.res, yw, C.b, K.SMALL, 'center', true); else if (still3) K.text(ctx, 'נשאר בלוח: ' + K.fmt(now.c), X.src, yw, C.b, K.SMALL, 'center', true);

      /* the graph */
      var o = G = { x0: 44, x1: w - 12, y0: yw + 18, y1: h - 36, xmin: 0, xmax: SAT.td, ymin: 0, ymax: 800 }, P = H.plot(o), top = A.map(function (a, n) { return [P.X((n + 0.5) * dt), P.Y(a[2])]; });
      function band(lo, hi, col, al, from, to) { if (to <= from) return; ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); for (i = from; i <= to; i++) { var a = A[Math.min(N - 1, i)]; ctx.lineTo(P.X(i * dt), P.Y(hi < 0 ? 0 : a[hi])); } for (i = to; i >= from; i--) { var b = A[Math.min(N - 1, i)]; ctx.lineTo(P.X(i * dt), P.Y(lo < 0 ? 0 : b[lo])); } ctx.closePath(); ctx.fill(); ctx.restore(); }
      [[-1, 0, C.a], [0, 1, C.c], [1, 2, C.b]].forEach(function (b) { band(b[0], b[1], b[2], 0.85, 0, jn + 1); band(b[0], b[1], b[2], 0.26, jn + 1, N); });
      H.curve(ctx, top, C.text, 2); H.frame(ctx, o, C); o.xt = [0, 10, 20, 30, 40, 50, 60]; o.yt = [0, 200, 400, 600]; H.ticks(ctx, o, C);
      K.text(ctx, 'ואט', o.x0 - 8, o.y0 + 2, C.muted, K.SMALL, 'right', true); K.text(ctx, 'דקות מהיציאה מהצל', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      var xn = P.X((jn + 1) * dt); K.line(ctx, xn, o.y0, xn, o.y1, C.text, 1.5); K.dot(ctx, xn, P.Y(now.all), 4.5, C.text);

      say(full == null ? '<b>הסוללה לא מתמלאת:</b> חסרים לה ' + K.fmt((need - got) / 60) + ' ואט-שעה בסוף האור. בהקפה הבאה היא תתחיל מנקודה נמוכה יותר.'
        : 'הסוללה מלאה אחרי <b>' + K.fmt(full) + ' דקות</b>. עד סוף האור נשאר עודף של ' + K.fmt(extra / 60) + ' ואט-שעה, ' + (m === 'sh' ? 'שהופך לחום בנגדים.' : 'שנשאר כחום בלוחות, כי המעגל לא לוקח אותו.'));
    });
  });

  /* =====================================================================================
     2. The same power at four voltages, in four cables side by side: the heat in a given cable, or the copper needed for a given loss.
     ===================================================================================== */
  var RHO = 1.72e-8, CU = 8960, LEN = 20, R0 = 0.05, VOLT = [28, 50, 100, 160], YAW = 14 * Math.PI / 180, PEN = 7;           // ohm m; kg/m^3; m of wire out and back; ohm of the sample cable; and the thickness of a pencil in mm
  /* a bare copper cable of 19 twisted strands: radius 1, from z = -0.5 to 0.5, with its two cut ends */
  S.shape('strands', function () {
    var o = [], TAU = Math.PI * 2, N = 34, G = 7, k, i, j, e;
    function v(x, y, z, a, b, c) { o.push(x, y, z, a, b, c, 0, 0); }
    function mid(k, z) { var a = TAU * (k + 0.5) / 12 + z * 7; return [0.8 * Math.cos(a), 0.8 * Math.sin(a)]; }
    for (k = 0; k < 12; k++) for (i = 0; i < N; i++) for (j = 0; j < G; j++) {
      var z0 = i / N - 0.5, z1 = (i + 1) / N - 0.5, a0 = TAU * j / G, a1 = TAU * (j + 1) / G, p = mid(k, z0), q = mid(k, z1), A = [Math.cos(a0), Math.sin(a0)], B = [Math.cos(a1), Math.sin(a1)], r = 0.207;
      v(p[0] + A[0] * r, p[1] + A[1] * r, z0, A[0], A[1], 0); v(p[0] + B[0] * r, p[1] + B[1] * r, z0, B[0], B[1], 0); v(q[0] + B[0] * r, q[1] + B[1] * r, z1, B[0], B[1], 0);
      v(p[0] + A[0] * r, p[1] + A[1] * r, z0, A[0], A[1], 0); v(q[0] + B[0] * r, q[1] + B[1] * r, z1, B[0], B[1], 0); v(q[0] + A[0] * r, q[1] + A[1] * r, z1, A[0], A[1], 0);
    }
    [-0.5, 0.5].forEach(function (z) {
      var c = [[0, 0]]; for (e = 0; e < 6; e++) c.push([0.4 * Math.cos(e * TAU / 6), 0.4 * Math.sin(e * TAU / 6)]); for (e = 0; e < 12; e++) c.push(mid(e, z));
      c.forEach(function (m) { for (j = 0; j < 10; j++) { var a = TAU * j / 10, b = TAU * (j + 1) / 10, s = z > 0 ? 1 : -1; v(m[0], m[1], z, 0, 0, s); v(m[0] + 0.19 * Math.cos(a), m[1] + 0.19 * Math.sin(a), z, 0, 0, s); v(m[0] + 0.19 * Math.cos(b), m[1] + 0.19 * Math.sin(b), z, 0, 0, s); } });
    });
    return o;
  });
  S.shape('point', function () { return S.lathe([[1, 0], [0.001, 1]], 28); });
  function kilos(k) { return k < 1 ? K.fmt(k * 1000) + ' גרם' : K.fmt(k, k < 10 ? 1 : 0) + ' ק"ג'; }
  function few(v) { return K.fmt(v, v < 20 ? 1 : 0).replace(/\.0$/, ''); }
  Campus.sim('t6-bus', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.96 : 0.52), m = 'loss', V = 28, ohm = R0, t = 0, still = H.still(cv, C), rows = [];
    var p = H.logSlider(api, { label: 'הספק', min: 50, max: 100000, value: 1000, unit: 'ואט', format: function (v) { return K.fmt(v); }, onInput: function () { api.redraw(); } });
    var mc = api.choice({ label: 'מה קבוע', options: [{ value: 'loss', label: 'אותו כבל' }, { value: 'mass', label: 'אותו הפסד' }], value: 'loss', onChange: function (v) { m = v; } });
    var vc = api.choice({ label: 'מתח', options: VOLT.map(function (v) { return { value: v, label: v + ' וולט' }; }), value: 28, onChange: function (v) { V = +v; } });
    var say = H.say(api.readout());
    api.note('"אותו כבל": כבל נתון, שההתנגדות שלו הלוך ושוב היא 0.05 אוהם, אלא אם הדוגמה שבטקסט קובעת אחרת. "אותו הפסד": כבל נחושת לעשרה מטרים, עבה בדיוק כמה שצריך כדי לאבד 2%.');
    api.onState(function (s) { ohm = s.r || R0; if (s.m) { m = s.m; mc.set(s.m); } if (s.v) { V = s.v; vc.set(s.v); } if (s.p) p.set(s.p); });
    api.keeps(function () { return ohm; }, function (v) { ohm = v; });
    api.drag(cv, { low: true, start: function (x, y) { rows.some(function (r) { if (y < r[1] || y > r[2]) return false; V = r[0]; vc.set(V); return true; }); return false; } });
    H.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, P = p.value, mass = m === 'mass', M = h, c = H.stage(cv, w / 2, h / 2, M), it = [], small = w < 520;
      /* every voltage: the current, what the cable loses, and how much copper there is in it */
      var all = VOLT.map(function (v) { var I = P / v, R = mass ? 0.02 * v * v / P : ohm, loss = Math.min(P, I * I * R), A = RHO * LEN / R; return { v: v, I: I, u: loss / P, loss: loss, kg: A * LEN * CU, d: 2 * Math.sqrt(A / Math.PI) * 1000 }; });
      var top = 26, foot = mass ? Math.max(34, h * 0.12) : 4, rh = (h - top - foot) / 4, xr = w - (small ? 80 : 108), xl = w * (small ? 0.31 : 0.30), mm = mass ? Math.min(rh * 0.68 / all[0].d, 27 / PEN) : Math.min(rh * 0.44, 34) / all[0].d;
      var dir = [-Math.cos(YAW), -Math.sin(YAW), 0], len = (xr - xl) / M / Math.cos(YAW), sleeve = 0.27;
      function at(px, py) { return [c.X(px), 0, c.Z(py)]; }
      rows = [];
      all.forEach(function (a, i) {
        var y = top + (i + 0.5) * rh, r = Math.max(1.1, a.d * mm / 2) / M, o = at((xl + xr) / 2, y), heat = mass ? 0 : K.clamp(Math.sqrt(a.u) * 1.5, 0, 1.25), g0 = S.add(o, dir, -len / 2), q = S.toZ(dir), bare = len * (1 - sleeve);
        a.y = y; a.a = S.add(g0, dir, len * sleeve); a.b = S.add(g0, dir, len); a.heat = heat; a.r = r * M; rows.push([a.v, y - rh / 2, y + rh / 2]);
        it.push({ m: 'strands', M: S.mat(S.add(g0, dir, len * sleeve + bare / 2), q, [r, r, bare]), sz: [r, r, bare], c: '#c98a4b', metal: 0.8, r: 0.34, e: heat > 0.05 ? '#ff3c0a' : null, ek: heat * 0.95 });
        it.push({ m: 'rod', M: S.mat(S.add(g0, dir, len * sleeve / 2), q, [r * 1.28, r * 1.28, len * sleeve]), sz: [r * 1.28, r * 1.28, len * sleeve], c: a.v === V ? '#c9822b' : '#33435f', r: 0.5, metal: 0.02 });
      });
      if (mass) {
        /* a pencil to the same scale, its tip on the side of the consumer */
        var yp = h - foot / 2, k = PEN * mm / 2 / M, L0 = Math.min(len * 0.8, k * 30), s = S.add(at((xl + xr) / 2, yp), dir, -L0 / 2), q0 = S.toZ(dir), pt = function (mesh, z, sz, look) { it.push(Object.assign({ m: mesh, M: S.mat(S.add(s, dir, z), look.q || q0, sz), sz: sz }, look)); };
        pt('rod', (L0 - k * 5) * 0.5, [k, k, L0 - k * 5], { c: '#e2a72e', r: 0.4 }); pt('rod', k * 0.7, [k * 1.03, k * 1.03, k * 1.5], { c: '#d98a8a', r: 0.7 }); pt('point', L0 - k * 5, [k, k, k * 5], { c: '#e3c49a', r: 0.7 }); pt('point', L0 - k * 1.6, [k * 0.33, k * 0.33, k * 1.65], { c: '#2b2f36', r: 0.5 });
      }
      ctx.clearRect(0, 0, w, h);
      still([m, V, Math.round(P)].join(), function (g) {
        var i = VOLT.indexOf(V); g.save(); g.globalAlpha = 0.09; H.round(g, 2, top + i * rh + 2, w - 4, rh - 4, 10, C.you, null); g.restore();
        g.save(); g.lineCap = 'round'; all.forEach(function (a) { if (a.heat < 0.12) return; var A = c.at(a.a), B = c.at(a.b), n; g.globalAlpha = 0.075 * Math.min(1, a.heat); for (n = 1; n <= 6; n++) K.line(g, A[0], A[1], B[0], B[1], C.b, 2 * a.r + rh * 0.11 * n * Math.min(1, a.heat)); }); g.restore();
        S.draw(g, { cam: c, items: it, sun: [-0.35, -0.6, 0.72], shine: 0.35, amb: 0.34, shadow: 0 });
      });

      /* the current: as many dots as amperes, to a common scale */
      var N = K.clamp(7 + 9 * Math.log(P / 50) / Math.LN10, 7, 34), i;
      all.forEach(function (a) { var A = c.at(a.a), B = c.at(a.b), n = Math.max(1, Math.round(N * 28 / a.v)), dr = Math.min(3.1, Math.max(1.5, a.r * 0.8)), run = Math.max(0, a.r * 0.62 - dr); for (i = 0; i < n; i++) { var u = (t * 0.16 + i / n) % 1, off = (((i * 0.618) % 1) - 0.5) * 2 * run; ctx.save(); ctx.globalAlpha = Math.min(1, 12 * u, 12 * (1 - u)); K.dot(ctx, A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + off, dr + 1.3, '#0c2036'); K.dot(ctx, A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + off, dr, C.a); ctx.restore(); } });

      /* words and bars */
      var x1 = xl - (small ? 14 : 26), bw = x1 - 10, big = all[0], col = mass ? C.d : C.b;
      K.text(ctx, mass ? 'נחושת ל-10 מטרים' : 'הופך לחום', x1, 12, col, K.SMALL, 'right', true); K.text(ctx, mass ? 'בכל כבל אובדים 2%' : 'אותו כבל, ' + K.fmt(P) + ' ואט', w - 8, 12, C.muted, K.SMALL, 'right', true);
      all.forEach(function (a) {
        var on = a.v === V, z = mass ? a.kg / big.kg : a.loss / big.loss, full = !mass && a.u >= 1;
        K.text(ctx, a.v + ' וולט', w - 8, a.y - 10, on ? C.you : C.text, K.LABEL, 'right', true); K.text(ctx, few(a.I) + ' אמפר', w - 8, a.y + 11, C.a, K.SMALL, 'right', true);
        K.text(ctx, mass ? kilos(a.kg) : full ? 'הכול' : few(a.loss) + ' ואט', x1, a.y - 9, col, K.LABEL, 'right', true); var l = Math.max(1.5, bw * z); H.rect(ctx, x1 - l, a.y + 6, l, 8, col);
      });
      if (mass) K.text(ctx, small ? 'עיפרון' : 'עיפרון, באותו קנה מידה', x1, h - foot / 2, C.muted, K.SMALL, 'right', true);

      var me = all[VOLT.indexOf(V)], I = me.I, loss = me.loss, kg = me.kg;
      say(!mass ? (me.u >= 1 ? '<b>הכבל הזה לא יכול להעביר את ההספק הזה</b> במתח של ' + V + ' וולט.' : few(I) + ' אמפר דרך ' + K.fmt(ohm, 2) + ' אוהם: <b>' + few(loss) + ' ואט הופכים לחום</b> בכבל, מתוך ' + K.fmt(P) + '.')
        : 'כדי לאבד רק 2% ב-' + V + ' וולט צריך <b>' + kilos(kg) + ' של נחושת</b>. ב-' + (V === 28 ? 100 : 28) + ' וולט היו צריכים ' + kilos(kg * Math.pow(V / (V === 28 ? 100 : 28), 2)) + '.');
    });
  });

  /* =====================================================================================
     3. One fault, with and without protection.
     ===================================================================================== */
  var LD = [['מחשב', 40, 1, DEV.computer], ['מקלט', 10, 1, DEV.receiver], ['בקרת מצב', 60, 1, DEV.wheel], ['חימום', 30, 1, DEV.heater], ['מצלמה', 30, 0, DEV.camera], ['משדר', 15, 0, DEV.radio]];       // average watts; 1 = essential
  Campus.sim('t6-fault', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.06 : 0.58), f = 'none', t = 0, tf = 0, was = '', still = H.still(cv, C), box = [];
    var fc = api.choice({ label: 'מה נשבר', options: [{ value: 'none', label: 'הכול תקין' }, { value: 'short', label: 'קצר במצלמה' }, { value: 'cell', label: 'סוללה אחת' }, { value: 'wing', label: 'כנף אחת' }], value: 'none', onChange: function (v) { f = v; } });
    var pr = api.toggle({ label: 'הגנות', value: true }), say = H.say(api.readout());
    api.note('ההגנות: מגביל זרם לכל צרכן, מתג לכל סוללה, וניתוק צרכנים לפי סדר חשיבות. המספרים: ההספק הממוצע של כל מכשיר בלוויין שלנו. לחצו על כנף, על סוללה או על המצלמה כדי לקלקל אותן.');
    api.onState(function (s) { if (s.f) { f = s.f; fc.set(s.f); } if (s.pr != null) pr.set(s.pr); });
    api.drag(cv, { low: true, start: function (x, y) { box.some(function (b) { if (Math.abs(x - b[1]) > b[3] / 2 || Math.abs(y - b[2]) > b[4] / 2) return false; f = f === b[0] ? 'none' : b[0]; fc.set(f); return true; }); return false; } });
    H.alive(api, function (dt) { t += dt; tf += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = pr.value; if (was !== f + g) { was = f + g; tf = 0; }
      /* the hours pass: 7.5 seconds until the battery is empty, and then a while in the dark */
      var hot = f === 'short' && !g, leak = f === 'cell' && !g, dying = f === 'wing' && !g, run = Math.min(1, (L.STILL ? 4.5 : tf % 10.5) / 7.5), out = dying && run >= 1, dead = hot || leak || out;
      var one = SAT.area / 2 * H.perM2(SAT.eff, SAT.sun) * H.life(SAT.deg, SAT.years), safe = one / SAT.sun, can = safe * SAT.td / (SAT.te / H.PATH_E + SAT.td / H.PATH_D);
      var per = (SAT.plan / H.PATH_D - one) * H.PATH_D / 0.9 * SAT.td / 60 + SAT.plan / 0.9 * SAT.te / 60, hrs = SAT.wh / per * SAT.T / 60, dod = 2 * SAT.dod, yr = H.cycles(dod) / (365.25 * 1440 / SAT.T);
      var lev = dying ? 0.8 * (1 - run) : leak ? 0.8 - 0.72 * Math.min(1, (L.STILL ? 4 : tf) / 7) : f === 'cell' ? 0.6 : 0.8; lev = Math.round(lev * 50) / 50;

      var m = h * 0.92, c = H.stage(cv, w / 2, h / 2, m), it = [], big = K.SMALL, i, x;
      function at(px, py) { return [c.X(px), 0, c.Z(py)]; }
      function put(a) { it = it.concat(a); }
      var yb = h * 0.475, ys = h * 0.195, yk = h * 0.4, yl = yb + h * 0.085, yd = h * 0.735, bx0 = w * 0.03, bx1 = w * 0.97, lw = (bx1 - bx0) / 6, kd = Math.min(lw * 0.86, h * 0.2) / (0.135 * m), ks = h * 0.075 / (0.09 * m);
      var SX = [0.865, 0.625, 0.37, 0.125].map(function (u) { return w * u; }), aw = Math.min(w * 0.215, h * 0.34) / m, kb = Math.min(w * 0.17 / 0.29, h * 0.21 / 0.33) / m, zb = c.Z(h * 0.315);

      /* the bodies */
      var bad = [false, f === 'wing', false, f === 'cell'], names = ['כנף 1', 'כנף 2', 'סוללה 1', 'סוללה 2'];
      put(wing(at(SX[0], ys), aw, false, out || hot || leak ? 0.1 : 0.45)); put(wing(at(SX[1], ys), aw, bad[1], out || hot || leak ? 0.1 : 0.45));
      put(H.cells([c.X(SX[2]), 0, zb], kb, lev, dying ? C.b : C.c, { n: 4, m: 2 })); put(H.cells([c.X(SX[3]), 0, zb], kb, bad[3] ? 0.12 : lev, bad[3] || dying ? C.b : C.c, { n: 4, m: 2, strip: bad[3] ? C.b : null }));
      put(item(at(w / 2, yb), 'box', [0, 0, 0], [(bx1 - bx0) / m, 0.026, 0.026], COPPER));
      if (g) [2, 3].forEach(function (k) { put(lever(at(SX[k], yk), ks, bad[k], C.b)); });
      var L6 = LD.map(function (l, k) {
        var cam = k === 4, cut = g && ((f === 'short' && cam) || (f === 'wing' && !l[2])), on = !dead && !cut, px = bx1 - (k + 0.5) * lw, b = l[3](at(px, yd), kd);
        if (g) put(lever(at(px, yl), ks * 0.86, cut, C.b)); put(on ? b : H.dim(b)); return { x: px, on: on, cut: cut, W: f === 'wing' && g && k === 2 ? 30 : l[1] };
      });

      ctx.clearRect(0, 0, w, h);
      still([f, g, lev, out].join(), function (q) {
        var grey = C.muted;
        SX.forEach(function (X, k) { var cutoff = g && bad[k] && k === 3; K.line(q, X, k < 2 ? ys + h * 0.05 : h * 0.3, X, cutoff ? yk - h * 0.035 : yb, grey, 3); if (cutoff) K.line(q, X, yk + h * 0.035, X, yb, grey, 3); });
        L6.forEach(function (l) { if (!l.cut) K.line(q, l.x, yb, l.x, yd, grey, 3); else { K.line(q, l.x, yb, l.x, yl - h * 0.03, grey, 3); K.line(q, l.x, yl + h * 0.03, l.x, yd, grey, 3); } });
        S.draw(q, { cam: c, items: it, sun: [0.55, -0.42, 0.72], shine: 0.3, amb: 0.26, shadow: Math.max(0.6, w / m * 0.55), around: [0, 0, 0] });
      });

      /* what flows */
      var amber = C.you, r = 2.9, cx = L6[4].x, k;
      if (!dead) {
        if (L6[2].on) { var s = kd * 0.062 * m, p = at(L6[2].x, yd), cc = S.camera({ x: Math.round(L6[2].x - s), y: Math.round(yd - s), w: Math.round(2 * s), h: Math.round(2 * s), eye: S.add(p, [0, -16 * H.CO, 16 * H.SI]), at: p, up: [0, 0, 1], fov: 2 * Math.atan(s / m / 16) * 180 / Math.PI, far: 60 }); S.draw(ctx, { cam: cc, items: DEV.disc(p, kd, 20 + t * 150), sun: [0.55, -0.42, 0.72], shine: 0.3, amb: 0.26, shadow: 0 }); }
        SX.forEach(function (X, n) { if (bad[n]) return; H.flow(ctx, [[X, n < 2 ? ys + h * 0.06 : h * 0.33], [X, yb]], t * 0.8 + n * 0.23, 2, n < 2 ? amber : C.c, r); });
        L6.forEach(function (l, n) { if (l.on) H.flow(ctx, [[l.x, yb], [l.x, yd - h * 0.06]], t * 0.8 + n * 0.31, 2, amber, r); });
      } else if (hot || leak) {
        /* everything runs into the fault */
        var to = hot ? [[cx, yb], [cx, yd - h * 0.05]] : [[SX[3], yb], [SX[3], h * 0.32]], end = to[0][0];
        ctx.save(); ctx.lineCap = 'round'; ctx.globalAlpha = 0.28; K.line(ctx, to[0][0], to[0][1], to[1][0], to[1][1], C.b, 13); ctx.globalAlpha = 1; K.line(ctx, to[0][0], to[0][1], to[1][0], to[1][1], C.b, 4.5); ctx.restore();
        if (!(leak && lev < 0.1)) SX.forEach(function (X, n) { if (leak && n === 3) return; H.flow(ctx, [[X, n < 2 ? ys + h * 0.06 : h * 0.33], [X, yb], [end, yb]].concat([to[1]]), t * 0.7 + n * 0.21, 5, C.b, 3.2); });
        for (k = 0; k < 5; k++) { var n0 = Math.floor((L.STILL ? 0.4 : t) * 11) * 7 + k * 13, rf = function (e) { return Math.abs(Math.sin((n0 + 1) * e) * 43758.5) % 1; }, a = rf(12.9) * 6.28, l1 = h * (0.03 + 0.045 * rf(4.7)), X0 = to[1][0], Y0 = to[1][1]; ctx.save(); ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.strokeStyle = k % 2 ? C.you : C.b; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X0 + Math.cos(a) * l1 * 0.5 + (rf(9.1) - 0.5) * 8, Y0 + Math.sin(a) * l1 * 0.5 + (rf(3.3) - 0.5) * 8); ctx.lineTo(X0 + Math.cos(a) * l1, Y0 + Math.sin(a) * l1); ctx.stroke(); ctx.restore(); }
      }

      /* words: the names, how full the batteries are, the watts of every device */
      names.forEach(function (s, n) { K.text(ctx, bad[n] ? (n < 2 ? 'כנף שבורה' : 'סוללה תקולה') : s, SX[n], Math.max(13, h * 0.036), bad[n] ? C.b : C.text, big, 'center', true); });
      [2, 3].forEach(function (n) { if (!bad[n]) K.text(ctx, K.fmt(lev * 100) + '%', SX[n] - (g ? h * 0.028 + 3 : 10), yk, dying || leak ? C.b : C.c, K.SMALL, 'right'); });
      if (dying) K.text(ctx, out ? 'הסוללה ריקה' : 'אחרי ' + K.fmt(run * hrs) + ' שעות', w / 2, yk, C.b, K.SMALL, 'center', true);
      H.display(ctx, Math.round(w / 2), Math.round(yb), 72, 22, dead ? (out ? '0 וולט' : 'כמעט 0') : '28 וולט', dead ? '#ff9d5c' : '#7ef0bd');
      var sum = 0; L6.forEach(function (l, n) { if (l.on) sum += l.W; K.text(ctx, LD[n][0], l.x, h * 0.885, hot && n === 4 ? C.b : l.on ? C.text : C.muted, K.SMALL, 'center', true); K.text(ctx, hot && n === 4 ? 'קצר' : l.on ? l.W + ' ואט' : l.cut ? 'נותק' : 'כבוי', l.x, h * 0.945, l.cut || (hot && n === 4) ? C.b : l.on ? C.you : C.muted, K.SMALL, 'center', true); });
      box = [['wing', SX[1], ys, w * 0.24, h * 0.3], ['wing', SX[0], ys, w * 0.24, h * 0.3], ['cell', SX[3], ys, w * 0.24, h * 0.3], ['cell', SX[2], ys, w * 0.24, h * 0.3], ['short', cx, yd, lw, h * 0.3]];

      say({
        none: 'הכול עובד. שתי כנפיים ושתי סוללות מזינות פס אחד, וכל צרכן מחובר אליו דרך מתג משלו.',
        short: g ? '<b>מגביל הזרם ניתק את המצלמה.</b> המשימה נפגעה, אבל הלוויין חי, ואפשר לחקור את התקלה מהקרקע.' : '<b>הלוויין כבוי.</b> כל הזרם זורם לקצר, המתח של הפס צונח, וגם המחשב והמקלט נופלים.',
        cell: g ? 'הסוללה התקולה נותקה. הסוללה השנייה נפרקת עכשיו ל-<b>' + K.fmt(dod * 100) + '% במקום 20%</b>, ותחזיק כ-' + K.fmt(yr, 1) + ' שנים. מצלמים פחות כדי להאריך את חייה.' : '<b>הלוויין כבוי.</b> הסוללה התקולה מושכת זרם גם מהסוללה הבריאה, ושתיהן מתרוקנות.',
        wing: g ? 'הלוויין עבר ל<b>מצב בטוח</b>: כיבה את המצלמה והמשדר ופנה אל השמש. הוא צורך ' + K.fmt(sum) + ' ואט, והכנף שנשארה מספיקה ל-' + K.fmt(can) + '.' : 'הלוויין ממשיך כרגיל, אבל הכנף שנשארה לא מספיקה. <b>הסוללה תתרוקן תוך כ-' + K.fmt(hrs) + ' שעות.</b>'
      }[f]);
    });
  });

  /* =====================================================================================
     4. The lightest source for every power and every length of a mission. The body of the source that wins at the point is lit.
     Rough masses in kg of a whole system: P in kW, T in hours, d the distance from the Sun (Earth = 1).
     ===================================================================================== */
  var SRC = {
    bat: ['סוללה', 'c', function (P, T) { return P * T * 1000 / 130; }],
    fc: ['תא דלק', 'e', function (P, T) { return 17 * P + 0.37 * P * T; }],
    sol: ['לוחות וסוללה', 'you', function (P, T, d) { return P * (55 * d * d + 25); }],
    rtg: ['גנרטור רדיואיזוטופי', 'b', function (P, T) { return P > 1 ? Infinity : 45 / 0.11 * P * Math.pow(0.975, -Math.min(T / 8766, 50)); }],      // the unit of topic 5: 45 kg give 110 W at launch and lose 2.5% a year
    re: ['כור', 'd', function (P) { return Math.max(400, 400 * Math.pow(P, 0.57), 150 * P); }]
  }, MIS = { our: ['הלוויין שלנו', 0.24, 7 * 8766, 1], crew: ['צוות, 4 ימים', 10, 96, 1], vo: ['Voyager', 0.47, 12 * 8766, 20], lau: ['משגר', 1, 0.2, 1], big: ['גשושית גדולה', 20, 10 * 8766, 20] };
  function best(P, T, d) { var b = null, v = Infinity, b2 = null, v2 = Infinity; Object.keys(SRC).forEach(function (k) { var x = SRC[k][2](P, T, d); if (x < v) { b2 = b; v2 = v; v = x; b = k; } else if (x < v2) { v2 = x; b2 = k; } }); return [b, b2 || b, v2 / v]; }
  /* the five sources as small bodies, 0.3 high at k = 1, each about its middle */
  S.shape('skirt', function () { return S.lathe([[0.15, -0.13], [0.062, 0.09]], 48); });
  var BODY = {
    bat: function (p, k, C) { return H.cells([p[0], p[1], p[2] - 0.155 * k], k, 0.86, C.c, { n: 3, m: 2 }); },
    sol: function (p, k, C) { return wing(S.add(p, [0, 0.12 * k, 0.035 * k]), 0.44 * k, false, 0.5, 6).concat(H.cells([p[0] - 0.12 * k, p[1] - 0.1 * k, p[2] - 0.17 * k], k * 0.5, 0.86, C.c, { n: 3, m: 1 })); },
    fc: function (p, k) {
      var it = [], i, end = { c: '#b9c1cd', metal: 0.7, r: 0.35 };
      for (i = 0; i < 9; i++) it.push(item(p, 'box', [(i - 4) * 0.017 * k, -0.05 * k, -0.075 * k], [0.0125 * k, 0.09 * k, 0.12 * k], { c: i % 2 ? '#3f4856' : '#7c8798', metal: 0.5, r: 0.4 }));
      [-1, 1].forEach(function (s) { it.push(item(p, 'box', [s * 0.085 * k, -0.05 * k, -0.075 * k], [0.014 * k, 0.105 * k, 0.142 * k], end)); it.push(item(p, 'rod', [s * 0.085 * k, 0.03 * k, 0.01 * k], [0.007 * k, 0.007 * k, 0.09 * k], end)); });
      return it.concat(item(p, 'ball', [-0.09 * k, 0.03 * k, 0.075 * k], [0.082 * k, 0.082 * k, 0.082 * k], { c: '#f2c14e', r: 0.32, metal: 0.2 }), item(p, 'ball', [0.095 * k, 0.03 * k, 0.057 * k], [0.064 * k, 0.064 * k, 0.064 * k], { c: '#7db4ef', r: 0.32, metal: 0.2 }));
    },
    rtg: function (p, k) {
      var it = [item(p, 'rod', [0, 0, 0], [0.06 * k, 0.06 * k, 0.24 * k], { c: '#5a5f69', metal: 0.5, r: 0.45, e: '#ff7a3c', ek: 0.3 })], i, a;
      for (i = 0; i < 8; i++) { a = (i + 0.5) * Math.PI / 4; it.push(item(p, 'box', [Math.cos(a) * 0.105 * k, Math.sin(a) * 0.105 * k, 0], [0.09 * k, 0.007 * k, 0.225 * k], { q: S.turn([0, 0, 1], (i + 0.5) * 45), c: '#8d95a3', metal: 0.5, r: 0.4 })); }
      [-1, 1].forEach(function (s) { it.push(item(p, 'rod', [0, 0, s * 0.13 * k], [0.068 * k, 0.068 * k, 0.02 * k], { c: '#c5ccd6', metal: 0.7, r: 0.35 })); });
      return it;
    },
    re: function (p, k) {
      var it = [item(p, 'skirt', [0, 0, 0], [k, k, k], { c: '#b4bcc8', metal: 0.6, r: 0.42 }), item(p, 'rod', [0, 0, 0.125 * k], [0.046 * k, 0.046 * k, 0.07 * k], { c: '#d8b06a', metal: 0.7, r: 0.35, e: '#ff9a5c', ek: 0.25 })], i, a;
      for (i = 0; i < 24; i++) { a = i * Math.PI / 12; it.push(item(p, 'rod', [Math.cos(a) * 0.108 * k, Math.sin(a) * 0.108 * k, -0.02 * k], [0.0035 * k, 0.0035 * k, 0.232 * k], { q: S.mul(S.turn([0, 0, 1], i * 15), S.turn([0, 1, 0], -21.8)), c: '#6d7685', metal: 0.6, r: 0.4 })); }
      for (i = 0; i < 4; i++) { a = (i + 0.5) * Math.PI / 2; it.push(item(p, 'rod', [Math.cos(a) * 0.055 * k, Math.sin(a) * 0.055 * k, 0.12 * k], [0.02 * k, 0.02 * k, 0.05 * k], { c: '#7d8796', metal: 0.7, r: 0.35 })); }
      return it;
    }
  };
  function rgb(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  Campus.sim('t6-map', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.05 : 0.56), pt = { P: 0.24, T: 7 * 8766 }, who = 'our', map = null, key = '', away = null, still = H.still(cv, C);
    var d = H.logSlider(api, { label: 'מרחק מהשמש', min: 0.4, max: 30, value: 1, unit: '', format: function (v) { return Math.abs(v - 1) < 0.05 ? 'כמו שלנו' : v < 1 ? K.fmt(v * 100, 0) + '% משלנו' : 'פי ' + K.fmt(v, v < 9.95 ? 1 : 0) + ' משלנו'; }, onInput: function () { api.redraw(); } });
    var mc = api.choice({ label: 'משימה לדוגמה', options: Object.keys(MIS).map(function (k) { return { value: k, label: MIS[k][0] }; }), value: 'our', onChange: function (v) { if (v) go(v); } });
    var say = H.say(api.readout());
    function go(k) { var q = MIS[k]; who = k; pt.P = q[1]; pt.T = q[2]; d.set(q[3]); api.redraw(); }
    api.note('הצבע הוא המקור הקל ביותר, לפי מסות גסות של מערכת שלמה. המרחק מהשמש נמדד לעומת המרחק של הארץ. שני הצירים בסולם לוגריתמי. המפה לא יודעת מחיר, זמינות ובטיחות: פלוטוניום נדיר, ולכן גם חלליות ליד צדק טסות עם לוחות.');
    api.onState(function (s) { if (s.k) { mc.set(s.k); go(s.k); } if (s.d) d.set(s.d); });
    if (api.keeps) api.keeps(function () { return [pt.P, pt.T, who]; }, function (v) { pt.P = v[0]; pt.T = v[1]; who = v[2]; });
    function box() { return { x0: 44, x1: cv.w - 8, y0: 24, y1: cv.h - H.foot(cv.w), xmin: 0.1, xmax: 438300, ymin: 0.01, ymax: 100, xlog: true, ylog: true }; }
    var paint = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(pt.T), P.Y(pt.P)]; }, set: function (x, y) { var P = H.plot(box()); pt.T = P.XI(x); pt.P = P.YI(y); if (who) { who = null; mc.set(null); } }, r: 24 }], { hint: 'גררו את המשימה' });
    /* the regions as one picture (a border is soft where two sources weigh nearly the same), and for each the place that is farthest from its borders */
    function regions(o, P) {
      var nx = Math.round((o.x1 - o.x0) / 2), ny = Math.round((o.y1 - o.y0) / 2), own = document.createElement('canvas'), g, D, who = [], sure = new Float32Array(nx * ny), far = new Float32Array(nx * ny), col = {}, spot = {}, i, j, n;
      own.width = nx; own.height = ny; g = own.getContext('2d'); D = g.createImageData(nx, ny); for (i in SRC) { col[i] = rgb(C[SRC[i][1]]); spot[i] = [0, 0, 0, 0, 0, 0]; }
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        n = j * nx + i; var b = best(P.YI(o.y0 + (j + 0.5) * 2), P.XI(o.x0 + (i + 0.5) * 2), d.value), u = 0.5 + 0.5 * K.clamp(Math.log(b[2]) / 0.12, 0, 1), a1 = col[b[0]], a2 = col[b[1]]; who[n] = b[0]; sure[n] = Math.log(b[2]);
        for (var c = 0; c < 3; c++) D.data[n * 4 + c] = a1[c] * u + a2[c] * (1 - u); D.data[n * 4 + 3] = 255;
      }
      g.putImageData(D, 0, 0);
      function near(n, m, w, ok) { far[n] = Math.min(far[n], ok && who[m] === who[n] ? far[m] + w : 0.5); }
      for (n = 0; n < nx * ny; n++) far[n] = 1e6;
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { n = j * nx + i; near(n, n - 1, 1, i > 0); near(n, n - nx, 1, j > 0); near(n, n - nx - 1, 1.41, i > 0 && j > 0); near(n, n - nx + 1, 1.41, i < nx - 1 && j > 0); }
      for (j = ny - 1; j >= 0; j--) for (i = nx - 1; i >= 0; i--) { n = j * nx + i; near(n, n + 1, 1, i < nx - 1); near(n, n + nx, 1, j < ny - 1); near(n, n + nx + 1, 1.41, i < nx - 1 && j < ny - 1); near(n, n + nx - 1, 1.41, i > 0 && j < ny - 1);     var top = spot[who[n]]; top[2] = Math.max(top[2], far[n] * 2); }
      for (n = 0; n < nx * ny; n++) { var s = spot[who[n]]; if (far[n] * 2 > s[2] * 0.9) { s[3] += n % nx; s[4] += Math.floor(n / nx); s[5]++; } }
      for (i in spot) if (spot[i][5]) { spot[i][0] = o.x0 + (spot[i][3] / spot[i][5] + 0.5) * 2; spot[i][1] = o.y0 + (spot[i][4] / spot[i][5] + 0.5) * 2; }
      function only(b) { var one = document.createElement('canvas'), x, Z; one.width = nx; one.height = ny; x = one.getContext('2d'); Z = x.createImageData(nx, ny); for (n = 0; n < nx * ny; n++) if (who[n] === b) { for (c = 0; c < 3; c++) Z.data[n * 4 + c] = col[b][c]; Z.data[n * 4 + 3] = 255 * K.clamp(sure[n] / 0.06, 0, 1); } x.putImageData(Z, 0, 0); return one; }
      /* how far up and down the region goes from a point in it */
      function tall(x, y) { var i = K.clamp(Math.floor((x - o.x0) / 2), 0, nx - 1), j = K.clamp(Math.floor((y - o.y0) / 2), 0, ny - 1), b = who[j * nx + i], u = j, v = j; while (u > 0 && who[(u - 1) * nx + i] === b) u--; while (v < ny - 1 && who[(v + 1) * nx + i] === b) v++; return [o.y0 + u * 2, o.y0 + (v + 1) * 2]; }
      function wide(x, y) { var i = K.clamp(Math.floor((x - o.x0) / 2), 0, nx - 1), j = K.clamp(Math.floor((y - o.y0) / 2), 0, ny - 1), b = who[j * nx + i], u = i, v = i; while (u > 0 && who[j * nx + u - 1] === b) u--; while (v < nx - 1 && who[j * nx + v + 1] === b) v++; return [o.x0 + u * 2, o.x0 + (v + 1) * 2]; }
      return { pic: own, spot: spot, only: only, tall: tall, wide: wide, lit: {} };
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, small = w < 520, o = box(), P = H.plot(o), k = [w, h, d.value, C.text].join(), win = best(pt.P, pt.T, d.value)[0], c = H.stage(cv, w / 2, h / 2, h);
      if (k !== key) { key = k; map = regions(o, P); }
      ctx.clearRect(0, 0, w, h); if (!map.lit[win]) map.lit[win] = map.only(win);
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.globalAlpha = 0.34; ctx.drawImage(map.pic, o.x0, o.y0, o.x1 - o.x0, o.y1 - o.y0); ctx.globalAlpha = 0.34; ctx.drawImage(map.lit[win], o.x0, o.y0, o.x1 - o.x0, o.y1 - o.y0); ctx.restore();
      H.frame(ctx, o, C); o.yt = [0.01, 0.1, 1, 10, 100]; H.ticks(ctx, o, C, null, function (v) { return K.fmt(v, v < 0.1 ? 2 : v < 1 ? 1 : 0); });
      [[1, 'שעה'], [24, 'יום'], [730, 'חודש'], [8766, 'שנה'], [87660, '10 שנים']].forEach(function (q) { K.line(ctx, P.X(q[0]), o.y1, P.X(q[0]), o.y1 + 4, C.muted, 1); K.text(ctx, q[1], P.X(q[0]), o.y1 + 15, C.muted, K.SMALL, 'center', true); });
      K.text(ctx, 'קילוואט', 4, 10, C.muted, K.SMALL, 'left', true); K.text(ctx, 'משך המשימה', (o.x0 + o.x1) / 2, o.y1 + 32, C.muted, K.SMALL, 'center', true);

      /* a body in every region that has room for it, and its name under it */
      var X = P.X(pt.T), Y = P.Y(pt.P), put = [];
      Object.keys(map.spot).forEach(function (b) { var q = map.spot[b], z = Math.min(small ? 50 : 66, q[2] * 1.12); if (q[2] < 13) return; 
        /* its name: on one line, on two, or none */
        var f = b === win ? '700 14px "Noto Sans Hebrew", sans-serif' : K.SMALL, row = map.wide(q[0], q[1]), room = row[1] - row[0] + 6, one = SRC[b][0], two = one.split(' '), fits = function (z) { return ctx.measureText(z).width <= room; }; ctx.font = f;
        var rows = fits(one) ? [one] : two.length > 1 && two.every(fits) ? two : []; put.push([b, q[0], q[1] - (rows.length > 1 ? 8 : 0), z < 24 ? 0 : z, rows, f]);
      });
      /* a mission from the list does not stand on the body of its source or on its name: the body makes room, up or down, and to the side where its region is too low for that. It stays there while the point is dragged */
      function half(s, font) { ctx.font = font; return ctx.measureText(s).width / 2; }
      if (who) { away = null; put.forEach(function (q) { var need = q[3] / 2 + 26, e = map.tall(q[1], q[2]), side = q[4].reduce(function (a, s) { return Math.max(a, half(s, q[5]) + half(MIS[who][0], K.SMALL) + 8); }, q[3] / 2 + 38); if (q[0] !== win || !q[3] || Math.abs(X - q[1]) > side || Math.abs(Y - q[2]) > need) return; var y = Y > q[2] ? Math.max(e[0] + q[3] / 2 + 12, Y - need) : Math.min(e[1] - q[3] / 2 - 2 - 14 * q[4].length, Y + need), x = q[1];
        if (Math.abs(Y - y) < need - 2) { var row = map.wide(x, y), own = Math.max(q[3] / 2, side - half(MIS[who][0], K.SMALL)); x = K.clamp(X + (X > x ? -side : side), row[0] + own, Math.max(row[0] + own, row[1] - own)); }
        away = [key, win, y, x]; }); }
      if (away && away[0] === key) put.forEach(function (q) { if (q[0] === away[1]) { q[1] = away[3]; q[2] = away[2]; } });
      still([key, win, put.length, away ? away.slice(2) : 0].join(), function (g) {
        [false, true].forEach(function (lit) {
          var it = []; put.forEach(function (q) { if ((q[0] === win) === lit && q[3]) it = it.concat(BODY[q[0]]([c.X(q[1]), 0, c.Z(q[2] - 9)], q[3] / 0.31 / h, C)); }); if (!it.length) return;
          g.save(); g.globalAlpha = lit ? 1 : 0.5; S.draw(g, { cam: c, items: it, sun: [0.5, -0.6, 0.62], shine: 0.35, amb: 0.34, shadow: 0, around: [0, 0, 0] }); g.restore();
        });
      });
      function word(s, x, y, font) { ctx.font = font; var lw = ctx.measureText(s).width / 2 + 5; K.text(ctx, s, K.clamp(x, o.x0 + lw, o.x1 - lw), y, C.text, font, 'center', true); }
      put.forEach(function (q) { q[4].forEach(function (z, i) { word(z, q[1], q[2] + q[3] / 2 + (q[3] ? 1 : 0) + i * 14, q[5]); }); });

      paint.paint(ctx, C.text); K.dot(ctx, X, Y, 9, C.bg2); K.dot(ctx, X, Y, 6.5, C.text);
      if (who) word(MIS[who][0], X, Y < o.y0 + 34 || (Y < o.y1 - 30 && Y > (away && away[0] === key ? away[2] : map.spot[win][1])) ? Y + 21 : Y - 20, K.SMALL);
      var list = Object.keys(SRC).map(function (b) { return [b, SRC[b][2](pt.P, pt.T, d.value)]; }).filter(function (q) { return isFinite(q[1]); }).sort(function (a, b) { return a[1] - b[1]; });
      function kg(v) { return v < 1 ? 'פחות מק"ג' : v >= 1e4 ? K.fmt(v / 1000) + ' טון' : K.fmt(H.tidy2(v)) + ' ק"ג'; }
      say(H.watt(pt.P * 1000) + ' במשך ' + H.span(pt.T) + ': הקל ביותר הוא <b>' + SRC[win][0] + ', כ-' + kg(list[0][1]) + '</b>. אחריו ' + SRC[list[1][0]][0] + ', ' + kg(list[1][1]) + '.');
    });
  });

  /* =====================================================================================
     5. What decided the size of the panels and of the battery: two short chains of reasons, each ending in the body it decided.
     ===================================================================================== */
  var CASE = { base: ['הלוויין שלנו', {}], long: ['משימה של 12 שנים', { years: 12 }], cam: ['מצלמים פי שניים', { avg: 230 }], hall: ['מנוע הול באור', { hall: 400 }] }, CELL = 10.83;      // watt hours in one cell
  function design(o) {
    var P = (o.avg || SAT.avg) * 1.2, y = o.years || SAT.years, need = H.pArray(P, SAT.te, SAT.td) + (o.hall || 0) / H.PATH_D, n = y * 365.25 * 1440 / SAT.T, dod = Math.round(H.dodFor(n) * 100) / 100, wh = P * SAT.te / 60 / 0.9 / dod;
    return { use: P, dark: SAT.te, yrs: y, arr: need, cyc: n, dod: dod, esh: P * SAT.te / 60, area: need / (H.perM2(SAT.eff, SAT.sun) * H.life(SAT.deg, y)), bat: wh, hall: o.hall || 0 };
  }
  var NAME = { use: 'הצריכה', dark: 'הצל בהקפה', yrs: 'המשימה', arr: 'הלוחות נותנים', cyc: 'הקפות', dod: 'פריקה מותרת', esh: 'צריכה בצל', area: 'שטח הלוחות', bat: 'הסוללה' };
  var SETS = { arr: 'את ההספק שהלוחות צריכים לתת', cyc: 'את מספר ההקפות', dod: 'את הפריקה המותרת', esh: 'את הצריכה בצל', area: 'את שטח הלוחות', bat: 'את הסוללה' };
  var LIST = [['use', 'dark', 'arr', 'yrs', 'area'], ['yrs', 'cyc', 'dod', 'esh', 'bat']], TO = { use: ['arr', 'esh'], dark: ['arr', 'esh'], yrs: ['cyc', 'area'], cyc: ['dod'], dod: ['bat'], arr: ['area'], esh: ['bat'] };
  Campus.sim('t6-chain', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.12 : 0.6), t = 0, cs = 'base', hi = null, spots = [], B = design({}), now = design({}), one = H.still(cv, C), two = H.still(cv, C), BIG = Object.keys(CASE).map(function (k) { return design(CASE[k][1]); });
    var cc = api.choice({ label: 'מה משנים', options: Object.keys(CASE).map(function (k) { return { value: k, label: CASE[k][0] }; }), value: 'base', onChange: function (v) { cs = v; hi = null; } });
    var say = H.say(api.readout());
    api.note('לחצו על שורה כדי לראות מה היא קבעה. בפרק עיגלנו את הלוחות ל-2 מ"ר ואת הסוללה ל-800 ואט-שעה. הסוללה מוגדלת לעומת הלוויין, וכל תא בה הוא כ-11 ואט-שעה.');
    api.onState(function (s) { if (s.c) cc.set(s.c); hi = s.hi || null; });
    if (api.keeps) api.keeps(function () { return hi; }, function (v) { hi = v; });
    api.drag(cv, { low: true, start: function (x, y) { spots.some(function (b) { if (x < b[1] || x > b[2] || y < b[3] || y > b[4]) return false; hi = hi === b[0] ? null : b[0]; return true; }); return false; } });
    H.alive(api, function (dt) { t += dt; var q = design(CASE[cs][1]), k; for (k in q) now[k] += Math.abs(q[k] - now[k]) < 0.002 * q[k] ? q[k] - now[k] : (q[k] - now[k]) * Math.min(1, dt * 4); });
    var TXT = {
      use: function (v) { return K.fmt(v) + ' ואט'; }, dark: function (v) { return K.fmt(v) + ' דקות'; }, yrs: function (v) { return K.fmt(v) + ' שנים'; }, arr: function (v) { return K.fmt(v) + ' ואט'; }, esh: function (v) { return K.fmt(v) + ' ואט-שעה'; },
      cyc: function (v) { return K.fmt(Math.round(v / 1000) * 1000); }, dod: function (v) { return K.fmt(v * 100) + '%'; }, area: function (v) { return K.fmt(v, 1) + ' מ"ר'; }, bat: function (v) { return K.fmt(Math.round(v / 10) * 10) + ' ואט-שעה'; }
    };
    function down(k) { var set = {}, go = [k]; while (go.length) { var a = go.pop(); set[a] = 1; (TO[a] || []).forEach(function (b) { if (!set[b]) go.push(b); }); } return set; }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, small = w < 520, q = design(CASE[cs][1]), lit = {}, k, any = hi || cs !== 'base', dot = { use: C.a, dark: C.e, yrs: C.you }, F = '700 ' + (w < 380 ? 13 : small ? 14 : 16) + 'px "Noto Sans Hebrew", sans-serif', FN = '600 ' + (w < 380 ? 11 : small ? 12 : 14) + 'px "Noto Sans Hebrew", sans-serif';
      if (hi) lit = down(hi); else for (k in NAME) lit[k] = TXT[k](q[k]) !== TXT[k](B[k]) || (k === 'use' && q.hall > 0);
      if (L.STILL) for (k in q) now[k] = q[k];
      ctx.clearRect(0, 0, w, h); spots = [];
      var cut = Math.round(w * (small ? 0.5 : 0.42)), rh = Math.min(small ? 26 : 30, h * 0.085), y0 = rh * 0.6, yb = Math.round(y0 + rh * 4.5);
      /* the longest row of the second list: the battery, with what it was before. In a narrow wide place the list goes over to the right for it, and the battery with it */
      function wide(s, font) { ctx.font = font; return ctx.measureText(s).width; }
      var edge = small ? cut - 8 : Math.max(cut - 24, 41 + wide(NAME.bat, FN) + wide(TXT.bat(BIG.reduce(function (a, b) { return Math.max(a, b.bat); }, 0)), F) + wide('במקום ' + K.fmt(Math.round(B.bat / 10) * 10), FN)), col = [[cut + 6, w - 6], [6, edge]];

      /* the two bodies: the satellite with its wings, and its battery, cell by cell. What was added stands in orange */
      var W = Math.floor(w), left = Math.floor(h) - yb, up = h > w, mid = Math.round(left * 0.42);                      // in a tall place the battery stands under its own chain, and the satellite has the whole width under both
      var qa = up ? { x: 0, y: yb + mid, w: W, h: left - mid - 2 } : { x: cut, y: yb + 6, w: W - cut, h: left - 8 }, qb = up ? { x: 0, y: yb + 2, w: cut - 4, h: mid } : { x: 0, y: yb + 10, w: small ? cut - 4 : edge + 8, h: left - 14 }, far = H.wingSize(Math.max.apply(null, BIG.map(function (b) { return b.area; }))).r + 0.05;
      function ink(on) { ctx.globalAlpha = any && !on ? 0.42 : 1; }
      var ca = H.eye(qa, [-3.4, -9, 3.6], [0, 0, 0], [[-far, 0, -0.45], [far, 0, -0.45], [-far, 0, 0.45], [far, 0, 0.45], [0, -0.5, -0.75], [0, 0.4, 0.75]], 0.02), tip = ca.at([H.wingSize(now.area).r - 0.02, 0, 0]);
      ink(lit.area); one([now.area.toFixed(2), lit.area].join(), function (g) {
        var Z = S.mul(S.turn([0, 0, 1], 90), S.turn([1, 0, 0], 180));
        S.draw(g, { cam: ca, items: S.move(H.sat(now.area, { wing: 62 }), [0, 0, 0], Z), sun: [-0.45, -0.75, 0.5], shine: 0.3, amb: 0.2, shadow: 2.4 });
      });
      ink(lit.bat); two([Math.round(now.bat / CELL), now.dod.toFixed(2), lit.bat].join(), function (g) {
        var n0 = Math.round(B.bat / CELL), n1 = Math.max(n0, Math.round(now.bat / CELL)), M = 6, X = H.STEP, full = Math.ceil(Math.max.apply(null, BIG.map(function (b) { return b.bat; })) / CELL / M), wide = full * X / 2, a = Math.ceil(n0 / M), b = Math.ceil((n1 - n0) / M);
        var c = H.eye(qb, [0.7, -2.2, 1.9], [0, 0, 0.14], [[-wide, -M * X / 2, 0], [wide, -M * X / 2, 0], [-wide, M * X / 2, 0.34], [wide, M * X / 2, 0.34], [wide, -M * X / 2, 0.34], [-wide, -M * X / 2, 0.34]], 0.02), it = H.cells([-wide + a * X / 2, 0, 0], 1, 1 - now.dod, C.c, { n: a, m: M, count: n0 });
        if (b > 0) it = it.concat(H.cells([-wide + (a + b / 2) * X + 0.012, 0, 0], 1, 1 - now.dod, C.b, { n: b, m: M, count: n1 - n0, strip: C.b }));
        S.draw(g, { cam: c, items: it, sun: [-0.4, -0.5, 0.8], shine: 0.35, amb: 0.36, shadow: wide * 1.4, around: [0, 0, 0] });
      });
      ctx.globalAlpha = 1;

      /* the reasons, one under another on a thread that ends in the body */
      LIST.forEach(function (L0, i) {
        var xr = col[i][1], xd = xr - 5, xt = xr - 17, way = [[xd, y0], [xd, yb - 6]];
        if (up && !i) way = tip[0] < xd - 10 ? [[xd, y0], [xd, tip[1] - 8], [xd - 2, tip[1] - 2], [xd - 8, tip[1]], [tip[0], tip[1]]] : [[xd, y0], [xd, tip[1] - ca.px([0, 0, 0], 0.36)]];      // on to the wing itself
        H.curve(ctx, way, C.line, 2); if (!L.STILL) H.flow(ctx, way, t * 0.16 + i * 0.4, 2, any ? C.b : C.muted, 2);
        L0.forEach(function (key, n) {
          var y = y0 + rh * n, on = any && lit[key], v = TXT[key](now[key]) + (key === 'use' && q.hall ? small ? ', באור ' + K.fmt(q.use + q.hall) : ', ובאור עוד ' + K.fmt(q.hall) : ''), end = n === 4, was = end && cs !== 'base' && TXT[key](q[key]) !== TXT[key](B[key]);
          ink(on); K.dot(ctx, xd, y, end ? 5.5 : 5, C.bg2); if (dot[key]) K.dot(ctx, xd, y, 4.5, dot[key]); else { ctx.save(); ctx.beginPath(); ctx.arc(xd, y, 4, 0, 6.3); ctx.fillStyle = C.bg2; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = end ? C.text : C.muted; ctx.stroke(); ctx.restore(); }
          K.text(ctx, NAME[key], xt, y, C.muted, FN, 'right', true); ctx.font = FN; var nw = ctx.measureText(NAME[key]).width; K.text(ctx, v, xt - nw - 8, y, on ? C.b : C.text, F, 'right', true);
          if (was) { ctx.font = F; var vw = ctx.measureText(v).width; if (!small) K.text(ctx, 'במקום ' + K.fmt(key === 'area' ? B.area : Math.round(B.bat / 10) * 10, key === 'area' ? 1 : 0), xt - nw - vw - 18, y, C.muted, FN, 'right', true); }
          ctx.globalAlpha = 1; spots.push([key, col[i][0], xr + 4, y - rh / 2, y + rh / 2]);
        });
      });
      var kids = hi ? Object.keys(NAME).filter(function (z) { return z !== hi && lit[z]; }).map(function (z) { return SETS[z]; }) : [];
      say(hi ? '<b>' + NAME[hi] + ': ' + TXT[hi](q[hi]) + '.</b> ' + (kids.length ? 'זה קובע ' + kids.join(', ').replace(/, ([^,]+)$/, ' ו$1') + '.' : 'זו התוצאה של כל השורות שמעל.')
        : cs === 'base' ? 'לוחות של <b>' + K.fmt(q.area, 1) + ' מ"ר</b> וסוללה של <b>' + TXT.bat(q.bat) + '</b>. כל אחד מהם הוא תוצאה של כמה החלטות.'
        : 'הלוחות: <b>' + K.fmt(q.area, 1) + ' מ"ר</b> במקום ' + K.fmt(B.area, 1) + '. הסוללה: ' + (lit.bat ? '<b>' + TXT.bat(q.bat) + '</b> במקום ' + K.fmt(Math.round(B.bat / 10) * 10) + '.' : 'בלי שינוי.'));
    });
  });
})();
