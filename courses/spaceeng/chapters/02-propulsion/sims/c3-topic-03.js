/* Topic 3 of this chapter: inside the engine. A chamber full of hot gas, the real molecules of each pair, a nozzle that was cut open, the plume against the air, and a cone to scale.
   The engine and its fire are painted by c0-nozzle.js, the numbers come from 00-kit.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, L = window.Lab, R = window.Real, N = window.Nozzle, D = Math.PI / 180;
  function sheet(api, a) { return L.canvas ? L.canvas(api, a) : api.canvas(a); }
  /* About 30 pictures a second are enough for a fire, and half the work for a phone. */
  function beat(api, fn) { var acc = 0; api.loop(function (dt) { acc += Math.min(dt, 0.05); if (acc < 0.03) return; fn(acc); acc = 0; api.redraw(); }); }

  /* ---- the gas along the nozzle: an engine that was cut open, and under it the four quantities at the same places. A line that can be dragged reads them off ---- */
  Campus.sim('t3-nozzle', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.05 : 0.62), TC = 3600, MOL = 0.022, PC = 70, sh = null, fl = null, t = 0, at = 0.74, bits = [], i;
    var eps = H.logSlider(api, { label: 'יחס התפשטות', min: 2, max: 150, value: 16, unit: '', onInput: function () {} });
    var out = api.readout();
    api.note('הגז זורם משמאל לימין: מתא השריפה, דרך הצוואר, אל היציאה. הדוגמה: נפט וחמצן בלחץ של 70 אטמוספרות, בלי איבודים. בגרף כל גודל מוצג ביחס לערך שלו בתא, המהירות ביחס למהירות המרבית האפשרית, ומספר מאך מחולק ב-5. צבע הגז מראה את הטמפרטורה.');
    api.onState(function (s) { if (s.eps) eps.set(s.eps); if (s.at != null) at = s.at; });
    var VMAX = Math.sqrt(2 * N.G / (N.G - 1) * H.RU * TC / MOL);
    function speed(m) { return m * Math.sqrt(H.tRatio(m, N.G)) / Math.sqrt(2 / (N.G - 1)); }      // part of the highest possible speed
    for (i = 0; i < 30; i++) bits.push({ u: (i + 0.5) / 30, y: L.rnd(i, 3) * 1.7 - 0.85 });
    function shape() { if (!sh || sh.eps !== eps.value) { sh = N.bell(eps.value); fl = N.flow(sh); } return sh; }
    /* the engine lies above the graph, and the graph is exactly as long as the engine */
    function place() {
      var s = shape(), w = cv.w, h = cv.h, side = w / h > 1.45 ? Math.max(118, w * 0.24) : 0, hn = h * (side ? 0.5 : 0.42), wall = K.clamp(h * 0.014, 4, 7), feed = side ? 26 : 16, x0 = 14 + feed, x1 = w - side - (side ? 26 : 22), top = 18;
      var k = Math.min((x1 - x0) / (s.L + s.lc), ((hn - top) / 2 - wall - 3) / Math.max(s.re, s.rc)), len = (s.L + s.lc) * k, xt = x0 + (x1 - x0 - len) / 2 + s.lc * k;
      return { k: k, xt: xt, y: top + (hn - top) / 2, a: xt - s.lc * k, b: xt + s.L * k, wall: wall, feed: feed, side: side, gy0: hn + (side ? 16 : 54), gy1: h - 14, hn: hn, end: x1 + 20 };
    }
    var hand = api.grab(cv, [{ at: function () { var q = place(); return [q.a + (q.b - q.a) * at, q.gy0 + 26]; }, set: go, r: 22 }], { hint: 'גררו את הקו' });
    function go(x) { var q = place(); at = K.clamp((x - q.a) / (q.b - q.a), 0, 1); }
    api.drag(cv, { start: function () { return true; }, move: go });       // a press or a drag anywhere brings the line there
    beat(api, function (dt) {
      t += dt; shape();
      bits.forEach(function (p) { p.u += dt * (0.02 + 0.55 * speed(fl.at(-sh.lc + (sh.L + sh.lc) * p.u, 'm'))); if (p.u > 1) { p.u -= 1; p.y = -p.y * 0.93; } });
    });
    api.onDraw(function () {
      shape(); var ctx = cv.ctx, w = cv.w, h = cv.h, q = place(), X = function (x) { return q.xt + x * q.k; }, xp = -sh.lc + (sh.L + sh.lc) * at, px = X(xp), Y = function (v) { return q.gy1 - v * (q.gy1 - q.gy0); }, mE = fl.at(sh.L, 'm'), mp = fl.at(xp, 'm');
      ctx.clearRect(0, 0, w, h);
      N.cut(ctx, { x: q.xt, y: q.y, k: q.k, sh: sh, fl: fl, pc: PC * 101325, pa: fl.pe * PC * 101325, t: t, end: q.end - q.xt, half: (q.hn - 18) / 2 + 6, feed: q.feed + 14, wall: q.wall, tail: (q.end - q.b) * 0.8, cool: true });
      /* bits of gas: the longer the streak, the faster */
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineCap = 'round'; ctx.lineWidth = 1.3;
      bits.forEach(function (p) { var x = -sh.lc + (sh.L + sh.lc) * p.u, v = speed(fl.at(x, 'm')), l = (2 + 24 * v) / q.k, xa = Math.max(-sh.lc + 0.3, x - l); ctx.globalAlpha = 0.25 + 0.6 * v; ctx.beginPath(); ctx.moveTo(X(xa), q.y + p.y * 0.9 * sh.r(xa) * q.k); ctx.lineTo(X(x), q.y + p.y * 0.9 * sh.r(x) * q.k); ctx.stroke(); }); ctx.restore();
      var up = q.y - Math.max(sh.rc, 1) * q.k - q.wall - 8; K.text(ctx, w < 300 ? 'תא' : 'תא השריפה', (q.a + X(-1.3)) / 2, Math.max(9, up), C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'צוואר', q.xt, q.y + q.k + q.wall + 10, C.text, K.SMALL, 'center', true);
      /* the graph */
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(q.a + 0.5, q.gy0 + 0.5, q.b - q.a, q.gy1 - q.gy0); ctx.restore();
      if (q.y + q.k + q.wall + 22 < q.hn) K.line(ctx, q.xt, q.y + q.k + q.wall + 20, q.xt, q.hn, C.muted, 1, [3, 4]); K.line(ctx, q.xt, q.gy0, q.xt, q.gy1, C.muted, 1, [3, 4]);
      var rows = [['מאך', C.e, function (m) { return Math.min(1, m / 5); }, K.fmt(mp, mp < 10 ? 1 : 0)], ['מהירות', C.c, speed, K.fmt(Math.round(speed(mp) * VMAX / 10) * 10) + ' מ/ש'], ['לחץ', C.a, function (m) { return H.pRatio(m, N.G); }, atm(H.pRatio(mp, N.G) * PC)], ['טמפרטורה', C.b, function (m) { return H.tRatio(m, N.G); }, K.fmt(Math.round((H.tRatio(mp, N.G) * TC - 273) / 10) * 10) + ' מעלות']];
      rows.forEach(function (z) {
        var pts = [], j; for (j = 0; j <= 120; j++) { var x = -sh.lc + (sh.L + sh.lc) * j / 120; pts.push([X(x), Y(z[2](fl.at(x, 'm')))]); } H.curve(ctx, pts, z[1], 2.6);
      });
      if (q.a > 34) { K.text(ctx, '1', q.a - 7, q.gy0 + 5, C.muted, K.NUMS, 'right'); K.text(ctx, '0', q.a - 7, q.gy1 - 4, C.muted, K.NUMS, 'right'); }
      /* the line, and what it reads */
      K.line(ctx, px, q.y - sh.r(xp) * q.k, px, Math.max(q.y + sh.r(xp) * q.k, q.side ? q.gy0 : 0), C.you, 2); K.line(ctx, px, q.gy0, px, q.gy1, C.you, 2); rows.forEach(function (z) { K.dot(ctx, px, Y(z[2](mp)), 4.5, z[1]); });
      rows.forEach(function (z, j) {
        if (q.side) { var y = 26 + j * (h - 40) / 4; K.text(ctx, z[0], w - 12, y, z[1], K.SMALL, 'right', true); K.text(ctx, z[3], w - 12, y + 21, C.text, K.LABEL, 'right', true); }
        else { var cw = w / 4, xc = w - cw * (j + 0.5), fs = w < 300 ? K.NUMS : K.SMALL; K.text(ctx, z[0], xc, q.hn + 12, z[1], fs, 'center', true); K.text(ctx, z[3], xc, q.hn + 29, C.text, fs, 'center', true); }
      });
      hand.paint(ctx);
      out.set('ביציאה: מאך <b>' + K.fmt(mE, 1) + '</b>, הלחץ ירד פי <b>' + K.fmt(1 / H.pRatio(mE, N.G), 0) + '</b>, והגז הגיע ל-<b>' + K.fmt(speed(mE) * 100, 0) + '%</b> מהמהירות המרבית האפשרית. בצוואר המהירות היא בדיוק מהירות הקול המקומית.');
    });
    function atm(p) { return K.fmt(p, p < 1 ? 2 : p < 10 ? 1 : 0) + ' אטמ\''; }
  });

  /* ---- the plume against the air, and the thrust coefficient with the height ---- */
  Campus.sim('t3-expand', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.05 : 0.56), G = N.G, PC = 7e6, t = 1.7, sh = null, fl = null;
    var eps = H.logSlider(api, { label: 'יחס התפשטות', min: 3, max: 200, value: 16, unit: '', onInput: function () {} });
    var hs = api.slider({ label: 'גובה', min: 0, max: 80, step: 1, value: 0, unit: 'ק"מ', digits: 0 });
    var out = api.readout();
    api.note('לחץ בתא של 70 אטמוספרות. מקדם הדחף: הדחף חלקי הלחץ בתא כפול שטח הצוואר. הקו המקווקו הוא הטוב ביותר שאפשר לקבל בכל גובה, עם נחיר שמותאם בדיוק לגובה הזה. צבע הגז ואורך הפלומה הם המחשה.');
    api.onState(function (s) { if (s.eps) eps.set(s.eps); if (s.h != null) hs.set(s.h); });
    function pe(e) { return PC * H.pRatio(H.machOf(e, G, true), G); }
    function cfMom(pr) { return Math.sqrt(2 * G * G / (G - 1) * Math.pow(2 / (G + 1), (G + 1) / (G - 1)) * (1 - Math.pow(pr, (G - 1) / G))); }
    function cf(e, hk) { var p = pe(e); return cfMom(p / PC) + (p - H.pAir(hk)) / PC * e; }
    function parts() { return R.split(cv, 0.42, 0.56); }
    function axes() { var p = parts()[1], o = { x0: p.x + 40, x1: p.x + p.w - 12, y0: p.y + (p.y > 0 ? 24 : 22), y1: p.y + p.h - 34, xmin: -3, xmax: 80, ymin: 0.9, ymax: 2.45 }; return o; }
    function go(x) { hs.set(Math.max(0, Math.round(H.plot(axes()).XI(x)))); }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(axes()); return [P.X(hs.value), P.Y(cf(eps.value, hs.value))]; }, set: go }], { hint: 'גררו את הנקודה' });
    api.drag(cv, { start: function (x, y) { var o = axes(); return x > o.x0 - 12 && y > o.y0 - 12; }, move: go });
    beat(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = eps.value, hk = hs.value, p = pe(e), pa = H.pAir(hk), ratio = p / pa, r = parts()[0], tall = parts()[2];
      if (!sh || sh.eps !== e) { sh = N.bell(e); fl = N.flow(sh); }
      ctx.clearRect(0, 0, w, h);
      r = { x: r.x, y: r.y, w: r.w - (tall ? 0 : 8), h: r.h - (tall ? 6 : 0) };
      /* the engine and its plume, in the sky of that height */
      var feed = 14, u = Math.log(e / 3) / Math.log(200 / 3), k = Math.min(r.h * (0.29 + 0.16 * u) / (sh.L + sh.lc), r.w * 0.29 / sh.re), cx = r.x + r.w / 2, yt = r.y + feed + 8 + sh.lc * k, ye = yt + sh.L * k, re = sh.re * k, st;
      R.inside(ctx, r, function () {
        N.sky(ctx, r, hk, api); N.shade(ctx, r, 58); N.shade(ctx, r, 44, true);
        st = N.cut(ctx, { x: cx, y: yt, down: true, k: k, sh: sh, fl: fl, pc: PC, pa: pa, t: t, end: r.y + r.h - yt, half: r.w / 2, feed: feed + 12 }).state;
        /* who presses harder: the air from outside, the gas from inside */
        var top = Math.max(p, pa), room = Math.min(54, r.w / 2 - re - 12), y = ye + Math.max(9, re * 0.3), a = room * Math.sqrt(pa / top), b = Math.min(re * 0.72, room) * Math.sqrt(p / top), rim = st === 'free' ? re * 0.9 : re * N.wide(Math.max(ratio, 0.36), 0.35, 1) + 2;
        [-1, 1].forEach(function (q) { if (a > 5) R.arrow(ctx, cx + q * (rim + a + 3), y, cx + q * (rim + 3), y, C.a, 4); if (b > 5) R.arrow(ctx, cx + q * (rim - 3 - b), y, cx + q * (rim - 3), y, C.b, 4); });
        var xr = r.x + r.w - 9, xl = r.x + 9, ty = r.y + 16;
        R.word(ctx, 'האוויר', xr, ty, C.a, K.SMALL, true, 'right'); R.word(ctx, pa < 20 ? kpa(pa) : R.lr(kpa(pa)), xr, ty + 16, C.a, K.SMALL, pa < 20, 'right');
        R.word(ctx, r.w < 200 ? 'הגז' : 'הגז ביציאה', xl, ty, C.b, K.SMALL, true, 'left'); R.word(ctx, R.lr(kpa(p)), xl, ty + 16, C.b, K.SMALL, false, 'left');
        R.word(ctx, { free: 'הזרם מתנתק מהדופן', over: 'התרחבות יתר', even: 'התרחבות מותאמת', under: 'התרחבות חסר' }[st], cx, r.y + r.h - 15, '#FFFFFF', K.LABEL, true);
      });
      /* the thrust coefficient against the height */
      var o = axes(), P = H.plot(o), pts = [], bad = [], best = [], j, v;
      for (j = 0; j <= 160; j++) { v = j / 2; (p < N.LET_GO * H.pAir(v) ? bad : pts).push([P.X(v), P.Y(cf(e, v))]); best.push([P.X(v), P.Y(cfMom(H.pAir(v) / PC))]); }
      if (bad.length > 1) { v = bad[bad.length - 1][0]; H.rect(ctx, o.x0, o.y0, v - o.x0, o.y1 - o.y0, C.b + '22'); if (v - o.x0 > 74) K.text(ctx, 'הזרם מתנתק', (o.x0 + v) / 2, o.y1 - 14, C.b, K.NUMS, 'center', true); }
      H.frame(ctx, o, C);
      [1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2].forEach(function (q, i) { if (o.y1 - o.y0 > 110 || i % 2 === 0) K.text(ctx, K.fmt(q, 1), o.x0 - 6, P.Y(q), C.muted, K.NUMS, 'right'); });
      [0, 20, 40, 60, 80].forEach(function (q) { K.text(ctx, String(q), P.X(q), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'גובה (ק"מ)', (o.x0 + o.x1) / 2, o.y1 + 26, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'מקדם הדחף', o.x0 - 30, o.y0 - 12, C.c, K.SMALL, 'left', true);
      H.curve(ctx, best, C.muted, 1.6, [4, 4]); H.curve(ctx, bad, C.c + '66', 2); H.curve(ctx, pts, C.c, 3);
      if (o.x1 - o.x0 > 150) K.text(ctx, 'הטוב ביותר לכל גובה', o.x1 - 6, o.y1 - o.y0 < 110 ? o.y0 - 12 : P.Y(cfMom(H.pAir(80) / PC)) - 13, C.muted, K.NUMS, 'right', true);
      var ok = -H.HS * Math.log(p / H.P0);      // the height at which the nozzle fits the air
      if (ok > 1 && ok < 78) { var yo = P.Y(cf(e, ok)); K.ring(ctx, P.X(ok), yo, 6, C.text, 1.6); if (Math.abs(ok - hk) > 6 || o.x1 - o.x0 > 190) K.text(ctx, 'מותאם', P.X(ok) + 10, yo + 16, C.text, K.NUMS, 'left', true); }
      K.dot(ctx, P.X(hk), P.Y(cf(e, hk)), 7, C.you); hand.paint(ctx);
      var sep = p < N.LET_GO * pa;
      var state = sep ? 'הגז מתרחב יותר מדי: לחץ היציאה נמוך בהרבה מלחץ האוויר, והזרם מתנתק מדפנות הנחיר. מסוכן.' : ratio < 0.9 ? 'מתרחב יותר מדי: לחץ היציאה נמוך מלחץ האוויר. הפלומה נלחצת פנימה, ומפסידים דחף.' : ratio > 1.15 ? 'מתרחב פחות מדי: לחץ היציאה גבוה מלחץ האוויר. הפלומה מתנפחת החוצה, והגז ממשיך להתרחב כבר מחוץ לנחיר, בלי לדחוף.' : 'מותאם: לחץ היציאה שווה ללחץ האוויר. הפלומה ישרה, וזה הדחף הגבוה ביותר האפשרי בגובה הזה.';
      out.set('לחץ היציאה ' + K.fmt(p / 1000, p < 10000 ? 1 : 0) + ' kPa, לחץ האוויר ' + (pa < 50 ? 'כמעט 0' : K.fmt(pa / 1000, pa < 950 ? 2 : pa < 10000 ? 1 : 0) + ' kPa') + '. ' + state);
    });
    function kpa(q) { return q < 20 ? 'כמעט 0' : K.fmt(q / 1000, q < 950 ? 2 : q < 9950 ? 1 : 0) + ' kPa'; }
  });

  /* ---- a cone to scale: how long it is, and which way the gas leaves it ---- */
  Campus.sim('t3-cone', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.95 : 0.5), EPS = 25, RE = 5, t = 0, sh = null, fl = null, last = 0;
    var al = api.slider({ label: 'חצי זווית הפתיחה', min: 5, max: 35, step: 1, value: 15, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('נחיר חרוטי ביחס התפשטות 25, בקנה מידה. הגז יוצא בכיוון הדופן הקרובה אליו, ולכן רק חלק מהתנע שלו פונה לאחור. מקדם הפיזור: (1 + cos α) / 2. צבע הגז הוא המחשה.');
    api.onState(function (s) { if (s.a) al.set(s.a); });
    function len(a) { return (RE - 1) / Math.tan(a * D); }
    function axes() { var w = cv.w, h = cv.h, side = w / h > 1.5, o = side ? { x0: w * 0.62 + 44, x1: w - 14, y0: 30, y1: h - 36 } : { x0: 46, x1: w - 14, y0: h * 0.62, y1: h - 34 }; o.xmin = 0; o.xmax = 40; o.ymin = 0.88; o.ymax = 1.005; return o; }
    function go(x) { al.set(K.clamp(Math.round(H.plot(axes()).XI(x)), 5, 35)); }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(axes()); return [P.X(al.value), P.Y((1 + Math.cos(al.value * D)) / 2)]; }, set: go }], { hint: 'גררו את הנקודה' });
    api.drag(cv, { start: function (x, y) { var o = axes(); return x > o.x0 - 12 && y > o.y0 - 12; }, move: go });
    beat(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, side = w / h > 1.5, a = al.value * D, lam = (1 + Math.cos(a)) / 2, r = side ? { x: 0, w: w * 0.62, h: h } : { x: 0, w: w, h: h * 0.54 };
      if (last !== al.value) { sh = N.cone(EPS, al.value, { lc: 3 }); fl = N.flow(sh); last = al.value; }
      ctx.clearRect(0, 0, w, h);
      var x0 = 34, k = Math.min((r.w - x0 - 58) / (Math.max(sh.L, len(11)) + 3), (r.h / 2 - 34) / RE), xt = x0 + 3 * k, y = r.h / 2 - 12, xe = xt + sh.L * k;
      N.cut(ctx, { x: xt, y: y, k: k, sh: sh, fl: fl, pc: 7e6, pa: fl.pe * 7e6, t: t, end: Math.min(r.w - xt, sh.L * k + 74), half: RE * k + 12, feed: 26, wall: K.clamp(k * 0.5, 3, 6), tail: 70, cool: true });
      [-1, -0.5, 0, 0.5, 1].forEach(function (f) {    // which way the gas leaves: straight on the axis, along the wall at the edge
        var yy = y + f * RE * k * 0.88, d = f * a, l = 48; R.arrow(ctx, xe + 5, yy, xe + 5 + Math.cos(d) * l, yy + Math.sin(d) * l, f === 0 ? C.c : C.b, 3);
        if (f === -1 && al.value > 10) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 3; K.line(ctx, xe + 5 + Math.cos(d) * l, yy + Math.sin(d) * l + 4, xe + 5 + Math.cos(d) * l, yy, C.d, 2, [3, 3]); ctx.restore(); }      // the part that only pushes sideways
      });
      var x15 = xt + len(15) * k, yb = y + RE * k + 25; K.line(ctx, xt, yb, x15, yb, C.muted, 1.4); [xt, x15].forEach(function (x) { K.line(ctx, x, yb - 4, x, yb + 4, C.muted, 1.4); });
      K.text(ctx, 'האורך ב-\u206615°\u2069', (xt + x15) / 2, yb + 13, C.muted, K.NUMS, 'center', true);
      /* the share of the momentum that points backwards */
      var o = axes(), P = H.plot(o), pts = [], q;
      for (q = 0; q <= 40; q++) pts.push([P.X(q), P.Y((1 + Math.cos(q * D)) / 2)]);
      H.frame(ctx, o, C); K.text(ctx, 'כמה מהתנע פונה לאחור', o.x1 - 4, o.y0 - 12, C.c, K.SMALL, 'right', true);
      [0.9, 0.95, 1.0].forEach(function (v) { K.text(ctx, Math.round(v * 100) + '%', o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), C.line, 1); });
      [0, 10, 20, 30, 40].forEach(function (v) { K.text(ctx, '\u2066' + v + '°\u2069', P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'חצי הזווית', (o.x0 + o.x1) / 2, o.y1 + 26, C.muted, K.NUMS, 'center', true);
      H.curve(ctx, pts, C.c, 3); K.dot(ctx, P.X(al.value), P.Y(lam), 7, C.you); hand.paint(ctx);
      out.set('בחצי זווית של ' + al.value + '°: <b>' + K.fmt(lam * 100, 1) + '%</b> מהתנע של הגז פונה לאחור, אובדן של ' + K.fmt((1 - lam) * 100, 1) + '%. אורך הנחיר: <b>' + K.fmt(len(al.value) / len(15) * 100, 0) + '%</b> מאורכו בזווית של 15°.');
    });
  });

  /* ---- step 1: hot gas in a closed chamber pushes nothing, and what an opening changes. The small arrows are the average push of the molecules on each part of a wall ---- */
  Campus.sim('t3-box', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.86 : 0.5), m = 'closed', inn = [], away = [], hit = {}, last = null, k;
    var HOLE = [0.3, 0.7], CONE = 21 * D, LEN = 0.36;       // the opening in the back wall (share of its height), the half angle of the nozzle and its length (share of the chamber)
    var mc = api.choice({ label: 'התא', options: [{ value: 'closed', label: 'סגור' }, { value: 'open', label: 'עם פתח' }, { value: 'nozzle', label: 'עם פתח ונחיר' }], value: 'closed', onChange: function (v) { m = v; away = []; } });
    var out = api.readout();
    api.note('תמונה מפושטת: מעט מולקולות, לאט, ובלי התנגשויות ביניהן. במנוע אמיתי הן מתנגשות כל הזמן, והגז זורם כמו נוזל. כל חץ קטן הוא הממוצע של הרבה פגיעות.');
    api.onState(function (s) { if (s.m) mc.set(s.m); });
    /* a molecule that has just been made by the fire: anywhere in the chamber, in any direction */
    function born(p, x) { var a = Math.random() * 6.283, v = 0.32 + Math.random() * 0.16; p.x = x; p.y = 0.04 + Math.random() * 0.92; p.vx = v * Math.cos(a); p.vy = v * Math.sin(a); p.age = 0; return p; }
    for (k = 0; k < 84; k++) { inn.push(born({}, 0.03 + Math.random() * 0.94)); inn[k].age = 1; }
    function geo() { var w = cv.w, h = cv.h, nar = w < 520, bh = nar ? h * 0.56 : h * 0.64, bw = nar ? w * 0.42 : Math.min(bh * 1.25, w * 0.38); return { x: nar ? w * 0.26 : w * 0.28, y: (h - bh) / 2, w: bw, h: bh }; }
    /* the speeds are in chamber widths a second, so x and y are both measured in chamber widths */
    function step(dt) {
      var g = geo(), Q = g.h / g.w;
      for (var key in hit) hit[key] = Math.max(0, hit[key] - dt * 2.6);
      inn.forEach(function (p) {
        p.x += p.vx * dt; p.y += p.vy * dt / Q; p.age += dt * 2;
        if (p.y < 0 || p.y > 1) { hit[(p.y < 0 ? 't' : 'b') + Math.floor(K.clamp(p.x, 0, 0.999) * 6)] = 1; p.vy = -p.vy; p.y = K.clamp(p.y, 0, 1); }
        if (p.x < 0) { hit['l' + Math.floor(K.clamp(p.y, 0, 0.999) * 5)] = 1; p.vx = -p.vx; p.x = 0; }
        if (p.x > 1) {
          if (m !== 'closed' && p.y > HOLE[0] && p.y < HOLE[1]) { away.push({ x: 1, y: p.y * Q, vx: p.vx, vy: p.vy }); born(p, 0.03 + Math.random() * 0.6); }
          else { hit['r' + Math.floor(K.clamp(p.y, 0, 0.999) * 5)] = 1; p.vx = -p.vx; p.x = 1; }
        }
      });
      away.forEach(function (p) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (m !== 'nozzle' || p.x > 1 + LEN) return;
        var t = Math.tan(CONE) * (p.x - 1), top = HOLE[0] * Q - t, bot = HOLE[1] * Q + t, s = p.y < top ? -1 : p.y > bot ? 1 : 0;
        if (!s) return;
        /* mirror the direction in the wall of the nozzle */
        var a = 2 * s * CONE - Math.atan2(p.vy, p.vx), v = Math.hypot(p.vx, p.vy); p.vx = v * Math.cos(a); p.vy = v * Math.sin(a); p.y = s < 0 ? top : bot;
      });
      away = away.filter(function (p) { return g.x + p.x * g.w < cv.w + 8 && p.y > -1.5 && p.y < 2.5; });
    }
    beat(api, step);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geo(), nar = w < 520, A = nar ? 17 : 24, T = nar ? 7 : 10, e, open = m !== 'closed', x2 = g.x + g.w, y2 = g.y + g.h, yh1 = g.y + HOLE[0] * g.h, yh2 = g.y + HOLE[1] * g.h, i, q, r = nar ? 3 : 4;
      ctx.clearRect(0, 0, w, h);
      /* the fire inside, and what shines out of the opening */
      ctx.save(); ctx.fillStyle = '#2A0F06'; ctx.fillRect(g.x, g.y, g.w, g.h); var f = ctx.createRadialGradient(g.x + g.w / 2, g.y + g.h / 2, 4, g.x + g.w / 2, g.y + g.h / 2, g.w * 0.72); f.addColorStop(0, 'rgba(255,186,92,0.85)'); f.addColorStop(0.55, 'rgba(236,112,34,0.7)'); f.addColorStop(1, 'rgba(150,42,10,0.55)'); ctx.fillStyle = f; ctx.fillRect(g.x, g.y, g.w, g.h);
      if (open) {       // from a bare hole it spreads to every side; a nozzle keeps it together. Several layers make the edge soft
        var cy = g.y + g.h / 2, reach = (m === 'nozzle' ? 0.78 : 0.46) * g.w, z = x2 + LEN * g.w; f = ctx.createRadialGradient(x2, cy, (yh2 - yh1) * 0.3, x2, cy, reach); f.addColorStop(0, 'rgba(240,124,40,0.7)'); f.addColorStop(0.45, 'rgba(240,124,40,0.34)'); f.addColorStop(1, 'rgba(240,124,40,0)');
        ctx.fillStyle = f; ctx.globalAlpha = m === 'nozzle' ? 0.3 : 1;
        if (m === 'nozzle') for (i = 0; i < 5; i++) { q = Math.tan(CONE) * LEN * g.w; e = Math.tan(CONE * (0.5 + 0.3 * i)) * (reach - LEN * g.w); ctx.beginPath(); ctx.moveTo(x2, yh1); ctx.lineTo(z, yh1 - q); ctx.lineTo(x2 + reach, yh1 - q - e); ctx.lineTo(x2 + reach, yh2 + q + e); ctx.lineTo(z, yh2 + q); ctx.lineTo(x2, yh2); ctx.closePath(); ctx.fill(); }
        else ctx.fillRect(x2, cy - reach, reach, 2 * reach);
      }
      ctx.restore();
      /* outside, a short tail shows which way each one flies */
      away.forEach(function (p) { var ax = g.x + p.x * g.w, ay = g.y + p.y * g.w; K.line(ctx, ax, ay, ax - p.vx * g.w * 0.2, ay - p.vy * g.w * 0.2, C.b + 'AA', 2); N.atom(ctx, 'hot', ax, ay, r); });
      inn.forEach(function (p) { ctx.globalAlpha = Math.min(1, p.age); N.atom(ctx, 'hot', g.x + r + p.x * (g.w - 2 * r), g.y + r + p.y * (g.h - 2 * r), r); ctx.globalAlpha = 1; });
      /* the walls */
      N.wall(ctx, [[g.x - T, g.y - T], [x2 + T, g.y - T], [x2 + T, g.y], [g.x - T, g.y]]); N.wall(ctx, [[g.x - T, y2], [x2 + T, y2], [x2 + T, y2 + T], [g.x - T, y2 + T]]); N.wall(ctx, [[g.x - T, g.y], [g.x, g.y], [g.x, y2], [g.x - T, y2]]);
      if (open) { N.wall(ctx, [[x2, g.y], [x2 + T, g.y], [x2 + T, yh1], [x2, yh1]]); N.wall(ctx, [[x2, yh2], [x2 + T, yh2], [x2 + T, y2], [x2, y2]]); } else N.wall(ctx, [[x2, g.y], [x2 + T, g.y], [x2 + T, y2], [x2, y2]]);
      if (m === 'nozzle') { q = Math.tan(CONE) * LEN * g.w; var L2 = LEN * g.w, v = T * 0.75; N.wall(ctx, [[x2, yh1], [x2 + L2, yh1 - q], [x2 + L2 - v * 0.36, yh1 - q - v * 0.93], [x2, yh1 - v * 1.05]]); N.wall(ctx, [[x2, yh2], [x2 + L2, yh2 + q], [x2 + L2 - v * 0.36, yh2 + q + v * 0.93], [x2, yh2 + v * 1.05]]); }
      function skin(x0, y0, x1, y1) { K.line(ctx, x0, y0, x1, y1, '#C98A55', nar ? 1.8 : 2.4); }
      skin(g.x, g.y, x2, g.y); skin(g.x, y2, x2, y2); skin(g.x, g.y, g.x, y2); if (open) { skin(x2, g.y, x2, yh1); skin(x2, yh2, x2, y2); } else skin(x2, g.y, x2, y2);
      if (m === 'nozzle') { skin(x2, yh1, x2 + L2, yh1 - q); skin(x2, yh2, x2 + L2, yh2 + q); }
      /* the push on every part of a wall, all of the same length: only the ones that lost their opposite are gold */
      function push(key, x, y, dx, dy, color, wide) { var z = hit[key] || 0; ctx.save(); ctx.globalAlpha = wide ? 1 : 0.5 + 0.5 * z; K.arrow(ctx, x + dx * (T + 3), y + dy * (T + 3), x + dx * (A + T + 3), y + dy * (A + T + 3), color, wide ? 4 : 2.4); ctx.restore(); }
      for (i = 0; i < 6; i++) { q = g.x + (i + 0.5) / 6 * g.w; push('t' + i, q, g.y, 0, -1, C.a); push('b' + i, q, y2, 0, 1, C.a); }
      for (i = 0; i < 5; i++) { var y = g.y + (i + 0.5) / 5 * g.h; if (open && y > yh1 - 1 && y < yh2 + 1) push('l' + i, g.x, y, -1, 0, C.you, true); else { push('l' + i, g.x, y, -1, 0, C.a); push('r' + i, x2, y, 1, 0, C.a); } }
      if (m === 'nozzle') [0.66, 0.97].forEach(function (u) {      // the wall of the nozzle is pushed outwards, and a little forwards
        [-1, 1].forEach(function (side) { var dy = Math.tan(CONE) * L2 * u, ax = x2 + u * L2, ay = side < 0 ? yh1 - dy : yh2 + dy, nx = -Math.sin(CONE), ny = side * Math.cos(CONE), k1 = T * 0.75 + 4, k2 = k1 + A * 0.9; K.arrow(ctx, ax + nx * k1, ay + ny * k1, ax + nx * k2, ay + ny * k2, C.you, 2.4); });
      });
      if (open) {
        var tx = g.x - A - T - (nar ? 10 : 20), tl = (m === 'nozzle' ? 1.3 : 1) * Math.min(nar ? 34 : 74, (tx - 5) / 1.3);
        K.arrow(ctx, tx, g.y + g.h / 2, tx - tl, g.y + g.h / 2, C.you, 7); K.text(ctx, 'דחף', tx - tl / 2, g.y + g.h / 2 - 20, C.you, K.LABEL, 'center', true);
        K.text(ctx, 'הגז יוצא', Math.min(w - 32, x2 + g.w * (nar ? 0.56 : 0.62)), y2 + (nar ? 2 : 8), C.b, K.SMALL, 'center', true);
      }
      var t = m === 'closed' ? 'כל דחיפה על דופן אחת מתבטלת בדחיפה על הדופן שמולה. <b>הסכום הוא אפס</b>, והתא לא זז.'
        : m === 'open' ? 'מול הפתח אין דופן שתידחף. לדחיפה על הדופן שממול <b>כבר אין נגדית</b>, והיא הדחף.'
        : 'הנחיר מיישר את המולקולות שיצאו באלכסון, והזרם פונה <b>כמעט כולו לאחור</b>. גם הדפנות שלו נדחפות קדימה, והדחף גדל.';
      if (t !== last) { last = t; out.set(t); }
    });
  });

  /* ---- step 2: the gas in the chamber and how fast it can leave. The molecules are the real ones of each pair, and each moves as fast as its own mass lets it ---- */
  var GAS = {   // [label, chamber temperature K, mean molar mass of the exhaust g/mol, ratio of specific heats, real vacuum Isp range, what comes out: [molecule, share of the molecules]]
    h2: ['מימן וחמצן', 3400, 13.5, 1.2, '450 עד 465', [['h2o', 0.72], ['h2', 0.28]]],
    ch4: ['מתאן וחמצן', 3550, 20, 1.21, '360 עד 380', [['h2o', 0.5], ['co', 0.24], ['h2', 0.16], ['co2', 0.1]]],
    rp1: ['נפט וחמצן', 3600, 22, 1.22, '330 עד 350', [['co', 0.36], ['h2o', 0.34], ['h2', 0.16], ['co2', 0.14]]],
    mmh: ['דו-רכיבי אגיר', 3100, 21.5, 1.23, '310 עד 325', [['h2o', 0.38], ['n2', 0.34], ['h2', 0.14], ['co', 0.14]]],
    n2h4: ['הידרזין על זרז', 1200, 13, 1.27, '220 עד 235', [['h2', 0.48], ['n2', 0.3], ['nh3', 0.22]]],
    n2: ['חנקן קר', 300, 28, 1.4, '60 עד 75', [['n2', 1]]]
  };
  var MOL = { h2o: ['אדי מים', 18], h2: ['מימן', 2], co: ['פחמן חד-חמצני', 28], co2: ['פחמן דו-חמצני', 44], n2: ['חנקן', 28], nh3: ['אמוניה', 17] };
  var FALL = 5e-4;     // exit pressure / chamber pressure: a nozzle that lets the pressure fall 2,000-fold, typical of an upper stage
  Campus.sim('t3-gas', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.9 : 0.5), g = 1.2, cur = 'h2', t = 0, inn = [], jet = [], k, busy = false;
    var sh = N.bell(6, { rc: 3, lc: 10 }), fl = N.flow(sh), XC = 1.9 * 2 + 0.2, END = 6.5, share = [];      // XC: where the chamber begins to narrow; END: how far the jet is followed behind the exit
    for (k = 0; k <= 60; k++) share.push(Math.sqrt((1 - fl.at(sh.L * k / 60, 'T')) / (1 - fl.at(sh.L, 'T'))));      // the speed along the nozzle, as a part of the speed at the exit
    var pick = api.choice({ label: 'צמד', options: Object.keys(GAS).map(function (key) { return { value: key, label: GAS[key][0] }; }), value: 'h2', onChange: function (v) { if (busy || !GAS[v]) return; var x = GAS[v]; g = x[3]; busy = true; sT.set(x[1]); sM.set(x[2]); busy = false; cur = v; deal(); } });
    var sT = api.slider({ label: 'טמפרטורה בתא', min: 250, max: 4000, step: 50, value: 3400, unit: 'K', digits: 0, onInput: moved });
    var sM = api.slider({ label: 'מסה מולקולרית של הגז', min: 2, max: 44, step: 0.5, value: 13.5, unit: 'גרם למול', digits: 1, onInput: moved });
    var out = api.readout();
    api.note('מהירות פליטה אידאלית, בנחיר שמוריד את הלחץ פי 2,000. מנועים אמיתיים מאבדים עוד כמה אחוזים. הטמפרטורות, המסות וחלקי הגזים הם ערכים טיפוסיים ביחס התערובת הנפוץ. גודל המולקולות והקצב שלהן מוגדלים מאוד, אבל היחס בין המהירויות נכון.');
    api.onState(function (s) {
      if (s.gas && GAS[s.gas]) pick.set(s.gas);
      if (s.g) g = s.g; busy = true; if (s.T) sT.set(s.T); if (s.M) sM.set(s.M); busy = false;
      if (s.T || s.M) { cur = null; Object.keys(GAS).forEach(function (key) { if (GAS[key][1] === sT.value && GAS[key][2] === sM.value) { cur = key; g = GAS[key][3]; } }); mark(); }
    });
    function mark() { busy = true; pick.set(cur); busy = false; deal(); }       // the button of the pair on the screen, or none
    function moved() { if (!busy && cur) { cur = null; mark(); } }
    /* what the gas is made of: the molecules of a pair, hydrogen alone, or balls of the mass that was chosen */
    function made() { return cur ? GAS[cur][5] : sM.value <= 2 ? [['h2', 1]] : [['x', 1]]; }
    function kinds(n) { var a = [], q = made(); q.forEach(function (z) { for (var j = Math.round(z[1] * n); j > 0; j--) a.push(z[0]); }); while (a.length < n) a.push(q[0][0]); return a; }
    /* spread the kinds evenly over the places */
    function deal() { var a = kinds(inn.length), b = kinds(jet.length); inn.forEach(function (p, j) { p.kind = a[(j * 7) % a.length]; }); jet.forEach(function (p, j) { p.kind = b[(j * 3) % b.length]; }); }
    function mass(kind) { return MOL[kind] ? MOL[kind][1] : sM.value; }
    function wall(x) { return sh.r(x) - 0.42; }
    for (k = 0; k < 35; k++) { var x = -sh.lc + 0.7 + (k % 7 + Math.random() * 0.8) * (sh.lc - 2.6) / 7; inn.push({ x: x, y: (Math.floor(k / 7) + 0.1 + Math.random() * 0.8 - 2.5) / 2.5 * wall(x), a: Math.random() * 6.283, turn: Math.random() * 6.283, age: 1 }); }
    for (k = 0; k < 10; k++) jet.push({ u: k / 10, y: [-0.55, 0.3, -0.1, 0.62, -0.38, 0.1, 0.48, -0.7, 0.2, -0.25][k], turn: k });
    deal();
    beat(api, function (dt) {
      var T = sT.value, ve = H.veIdeal(T, sM.value, g, FALL); t += dt * ve / 3600;
      inn.forEach(function (p) {
        var v = 0.24 * Math.sqrt(T / mass(p.kind)), n = Math.max(1, Math.ceil(v * dt / 0.15)), d = v * dt / n, r; p.turn += v * dt * 0.9; p.age += dt * 3;
        while (n--) {
          p.x += Math.cos(p.a) * d; p.y += Math.sin(p.a) * d;
          if (p.x < -sh.lc + 0.5) { p.x = -sh.lc + 0.5; p.a = Math.PI - p.a; }
          if (p.x > -1) { p.x = -sh.lc + 0.6; p.y = (Math.random() * 2 - 1) * 2; p.a = (Math.random() - 0.5) * 2; p.age = 0; }      // it left through the throat, and another one has just been made
          r = wall(p.x); if (Math.abs(p.y) > r) { var s = p.y > 0 ? 1 : -1; p.y = s * r; p.a = 2 * Math.atan(s * (wall(p.x + 0.05) - r) / 0.05) - p.a; }
        }
      });
      jet.forEach(function (p) { p.u += dt * 0.42 * ve / 3600 * 1.4; if (p.u > 1) p.u -= 1; p.turn += dt * 2; });
    });
    /* the place of a molecule of the jet, u = 0 at the throat and 1 at the end: it speeds up inside the nozzle and flies straight behind it */
    var way = [], sum = 0, xx = 0; while (xx < sh.L + END) { var sp = xx < sh.L ? share[Math.floor(xx / sh.L * 60)] : 1; way.push([sum, xx]); sum += 0.05 / sp; xx += 0.05; }
    function place(p) { var s = p.u * sum, lo = 0, hi = way.length - 1, m, x; while (hi - lo > 1) { m = (lo + hi) >> 1; if (way[m][0] > s) hi = m; else lo = m; } x = way[lo][1]; return { x: x, y: p.y * (x < sh.L ? sh.r(x) : sh.re + (x - sh.L) * 0.16), v: x < sh.L ? share[Math.floor(x / sh.L * 60)] : 1 }; }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, T = sT.value, ve = H.veIdeal(T, sM.value, g, FALL), low = nar ? 104 : 112, vh = h - low - 24, k = Math.min((vh / 2 - 22) / 3.3, (w - 26) / (sh.lc + sh.L + END)), xt = (w - 26 - (sh.lc + sh.L + END) * k) / 2 + 26 + sh.lc * k, y = 20 + (vh - 20) / 2;
      ctx.clearRect(0, 0, w, h);
      var glow = N.smooth((T - 450) / 700), big = K.clamp(k * 0.27, 4.2, 8), rad = big * (cur || sM.value <= 2 ? 1 : 0.5 + 0.25 * Math.pow(sM.value, 1 / 3));
      N.cut(ctx, { x: xt, y: y, k: k, sh: sh, fl: fl, pc: 7e6, pa: fl.pe * 7e6, t: t, end: (sh.L + END) * k, half: sh.rc * k + 14, feed: 26, wall: K.clamp(k * 0.42, 5, 10), tail: END * k * 0.95, hot: 0.62 * T / 3600, glow: 0.8 * glow, cool: true, pipes: T < 1500 && (!cur || cur === 'n2' || cur === 'n2h4') ? 1 : 2 });
      inn.forEach(function (p) { ctx.globalAlpha = Math.min(1, p.age); N.molecule(ctx, p.kind, xt + p.x * k, y + p.y * k, rad, p.turn); }); ctx.globalAlpha = 1;
      jet.forEach(function (p) { var q = place(p), a = Math.min(1, p.u * 8) * Math.min(1, (1 - p.u) * 5), px = xt + q.x * k, py = y + q.y * k; ctx.globalAlpha = a * 0.85; K.line(ctx, px - q.v * ve / 3600 * k * 1.5, py, px, py, C.c, 2); ctx.globalAlpha = a; N.molecule(ctx, p.kind, px, py, rad, p.turn); }); ctx.globalAlpha = 1;
      K.text(ctx, T < 600 ? 'מכל הגז' : cur === 'n2h4' ? 'תא התגובה' : 'תא השריפה', xt - (sh.lc + XC) / 2 * k, 11, C.muted, K.SMALL, 'center', true);
      /* what the gas is made of */
      var names = made().map(function (z) { return z[0] === 'x' ? ['x', 'גז כלשהו, במסה שבחרתם'] : [z[0], MOL[z[0]][0]]; }), mr = nar ? 4 : 5.4, gap = nar ? 10 : 24, tot = names.reduce(function (a, n) { return a + L.wide(ctx, n[1], K.NUMS) + N.molWide[n[0]] * mr + 5 + gap; }, -gap), nx = w / 2 + tot / 2, ny = h - low - 6;
      names.forEach(function (n) { var wd = L.wide(ctx, n[1], K.NUMS), ic = N.molWide[n[0]] * mr; N.molecule(ctx, n[0], nx - ic / 2, ny, mr, n[0] === 'h2o' ? Math.PI / 2 : 0); K.text(ctx, n[1], nx - ic - 5, ny + 0.5, C.text, K.NUMS, 'right', true); nx -= wd + ic + 5 + gap; });
      /* the speed at the exit, beside gases that everybody meets in this chapter */
      var gx0 = nar ? 16 : 40, gx1 = w - gx0, gy = h - 40, P = H.plot({ x0: gx0, x1: gx1, y0: 0, y1: 1, xmin: 0, xmax: 5000, ymin: 0, ymax: 1 });
      K.text(ctx, 'מהירות הפליטה: ' + K.fmt(ve, 0) + ' מ/ש', gx1, h - low + 18, C.c, K.LABEL, 'right', true);
      H.round(ctx, gx0, gy - 6, gx1 - gx0, 12, 6, C.line); H.round(ctx, gx0, gy - 6, Math.max(12, P.X(ve) - gx0), 12, 6, C.c);
      [['n2', 'חנקן קר'], ['n2h4', 'הידרזין'], ['rp1', 'נפט'], ['h2', 'מימן']].forEach(function (z) { var q = GAS[z[0]], X = P.X(H.veIdeal(q[1], q[2], q[3], FALL)), on = cur === z[0]; K.line(ctx, X, gy - 13, X, gy + 6, on ? C.text : C.muted, on ? 2 : 1.2); K.text(ctx, z[1], X, gy - 21, on ? C.text : C.muted, K.NUMS, 'center', true); });
      [0, 1000, 2000, 3000, 4000, 5000].forEach(function (v) { K.text(ctx, K.fmt(v / 1000), K.clamp(P.X(v), gx0 + 4, gx1 - 4), gy + 17, C.muted, K.NUMS); });
      K.text(ctx, 'ק"מ בשנייה', (gx0 + gx1) / 2, gy + 31, C.muted, K.NUMS, 'center', true);
      out.set('מהירות פליטה אידאלית: <b>' + K.fmt(ve, 0) + ' מ/ש</b>, דחף סגולי של כ-<b>' + K.fmt(ve / H.G0, 0) + ' שניות</b>.' + (cur ? ' במנועים אמיתיים עם ' + GAS[cur][0] + ': ' + GAS[cur][4] + ' שניות בריק.' : ' מהירות הפליטה גדלה כמו השורש של הטמפרטורה חלקי המסה המולקולרית.'));
    });
  });
})();
