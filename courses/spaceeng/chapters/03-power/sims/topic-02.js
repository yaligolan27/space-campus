/* Space engineering, chapter 3, topic 2: the solar cell. Its current-voltage curve, and what the cold does to it. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03;

  /* =====================================================================================
     3. The current-voltage curve and the best working point.
     ===================================================================================== */
  Campus.sim('t2-iv', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5);
    var v = api.slider({ label: 'המתח שהמעגל קובע', min: 0, max: 3.4, step: 0.01, value: 1.2, digits: 2, unit: 'וולט' });
    var t = api.slider({ label: 'טמפרטורת התא', min: -80, max: 100, step: 1, value: 28, digits: 0, unit: '°C' });
    var sun = api.slider({ label: 'עוצמת האור', min: 10, max: 100, step: 5, value: 100, digits: 0, unit: '%' });
    api.button('לנקודת ההספק המרבי', function () { v.set(cell().vmp); });
    var out = api.readout();
    api.note('תא משולש צומת של 30 סנטימטר רבוע. בכחול הזרם ובזהב ההספק. הקו המקווקו הוא אותו תא ב-28 מעלות ובשמש מלאה. גררו את הנקודה.');
    api.onState(function (s) { if (s.t != null) t.set(s.t); if (s.sun) sun.set(s.sun); if (s.mpp) v.set(cell().vmp); else if (s.v != null) v.set(s.v); });
    function cell() { return H.cell({ t: t.value, sun: sun.value / 100 }); }
    function box() { return { x0: 44, x1: cv.w - 44, y0: 16, y1: cv.h - H.foot(cv.w), xmin: 0, xmax: 3.4, ymin: 0, ymax: 0.65 }; }
    var PM = 1.65;     // W at the top of the graph
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()), c = cell(); return [P.X(v.value), P.Y(c.I(v.value))]; }, set: function (x) { v.set(H.plot(box()).XI(x)); }, r: 20 }], { hint: 'גררו לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, o = box(), P = H.plot(o), c = cell(), ref = H.cell({}), k, a = [], b = [], ra = [], rb = [];
      ctx.clearRect(0, 0, cv.w, cv.h); o.xt = [0, 1, 2, 3]; o.yt = [0, 0.2, 0.4, 0.6]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (x) { return K.fmt(x, 1); });
      function yp(p) { return o.y1 - (o.y1 - o.y0) * p / PM; }
      for (k = 0; k <= 170; k++) { var x = 3.4 * k / 170; if (x <= c.voc + 0.01) { a.push([P.X(x), P.Y(c.I(x))]); b.push([P.X(x), yp(x * c.I(x))]); } if (x <= ref.voc + 0.01) { ra.push([P.X(x), P.Y(ref.I(x))]); rb.push([P.X(x), yp(x * ref.I(x))]); } }
      if (t.value !== 28 || sun.value !== 100) { H.curve(ctx, ra, C.a + '88', 1.5, [4, 4]); H.curve(ctx, rb, C.you + '88', 1.5, [4, 4]); }
      var I = c.I(v.value), p = v.value * I;
      H.rect(ctx, o.x0, P.Y(I), P.X(v.value) - o.x0, o.y1 - P.Y(I), C.a + '22');
      H.curve(ctx, a, C.a, 3); H.curve(ctx, b, C.you, 3);
      K.ring(ctx, P.X(c.vmp), yp(c.pmp), 7, C.you, 2); K.line(ctx, P.X(c.vmp), yp(c.pmp), P.X(c.vmp), o.y1, C.you + '88', 1, [3, 4]);
      K.dot(ctx, P.X(v.value), P.Y(I), 7, C.b); K.dot(ctx, P.X(v.value), yp(p), 5, C.b); g.paint(ctx, C.b);
      K.text(ctx, 'אמפר', o.x0 + 6, o.y0 + 10, C.a, K.SMALL, 'left', true); K.text(ctx, 'ואט', o.x1 - 6, o.y0 + 10, C.you, K.SMALL, 'right', true);
      [0, 0.5, 1, 1.5].forEach(function (q) { K.text(ctx, K.fmt(q, 1), o.x1 + 7, yp(q), C.you, K.NUMS, 'left'); });
      K.text(ctx, 'מתח בוולט', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      out.set(K.fmt(v.value, 2) + ' וולט כפול ' + K.fmt(I, 2) + ' אמפר: <b>' + K.fmt(p, 2) + ' ואט</b>. הטוב ביותר בתנאים האלה: ' + K.fmt(c.pmp, 2) + ' ואט, ב-' + K.fmt(c.vmp, 2) + ' וולט.' + (v.value > c.voc ? ' המתח גבוה ממה שהתא יכול לתת, ולכן אין זרם.' : ''));
    });
  });

  /* =====================================================================================
     3b. Out of the shadow with a frozen panel: temperature, voltage and power minute by minute.
     The panel warms from -80 to 75 deg C in about half an hour, as in t6-balance. The scene is true: the Sun comes up from the edge of the
     Earth ahead of the satellite and climbs 3.64 degrees a minute, the wings turn with it, and the Earth passes below (700 km, 98.8 minutes).
     ===================================================================================== */
  Campus.sim('t2-cold', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, D = Math.PI / 180, MID = [0, 0, 100 * 7071 / 6371];
    var C = api.colors, cv = L.canvas(api, K.narrow() ? 1.04 : 0.5), t = 0, run = true, LO = -4, HI = 45, ref = H.cell({}), tab = [], k;
    function temp(m) { return m < 0 ? -80 : 75 - 155 * Math.exp(-m / 7); }
    for (k = 0; k <= 200; k++) { var c0 = H.cell({ t: temp(HI * k / 200) }); tab.push([c0.pmp, c0.vmp]); }
    function at(m) { return m < 0 ? [0, 0] : tab[Math.round(K.clamp(m / HI, 0, 1) * 200)]; }
    var m = api.slider({ label: 'דקות מהיציאה מהצל', min: LO, max: HI, step: 0.5, value: 0, digits: 0, unit: 'דקות', onInput: function () { run = false; } });
    api.button('להריץ מהצל', function () { run = true; go(LO); });
    var say = H.say(api.readout());
    api.note('תא משולש צומת של 30 סנטימטר רבוע, בנקודת העבודה הטובה ביותר. הקו המקווקו: אותו תא במעבדה, ב-28 מעלות. קצב ההתחממות מפושט.');
    function go(v) { m.roll(v); }
    api.onState(function (s) { if (s.min != null) { run = false; go(s.min); } });
    api.keeps(function () { return run; }, function (v) { run = v; });      /* opened on the whole screen it goes on running, or goes on standing */
    function parts() { return L.split(cv, 0.52, 0.54); }
    function plot(ctx) { return L.graph(ctx, parts()[1], { x: [LO, HI], y: [0, 1.8], xt: [0, 10, 20, 30, 40], yt: [0, 0.5, 1, 1.5], fy: function (q) { return K.fmt(q, 1); }, xn: 'דקות מהיציאה מהצל', yn: 'ואט מתא אחד' }, C); }
    var g = api.grab(cv, [{ at: function () { var P = plot(null); return [P.X(m.value), P.Y(at(m.value)[0])]; }, set: function (x) { run = false; go(K.clamp(plot(null).XI(x), LO, HI)); }, r: 20 }]);
    S.onPhotos(function () { api.redraw(); });
    H.alive(api, function (dt) { t += dt; if (run) { var v = m.value + dt * 3.2; if (v >= HI) { v = HI; run = false; } go(v); } });
    /* the camera goes half the way round with the Sun, so that the cells are always seen */
    function cam(A, a) {
      var f = 60 + 0.45 * (a - 56), x = 0.75 * Math.cos(f * D), z = 0.75 * Math.sin(f * D);
      return S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: Math.atan2(-0.66, x) / D, pitch: Math.asin(z) / D, dist: A.w / A.h > 1.45 ? 7.4 : 8.4, at: [0, 0, 0], shift: [-52 / A.w, 0], fov: A.w / A.h > 1.2 ? 34 : 38, near: 0.2, far: 900 });
    }
    api.onDraw(function () {
      var ctx = cv.ctx, A = parts()[0], v = m.value, T = temp(v), q = at(v), dark = v < 0, a = -25.8 + 3.64 * v, s = [Math.cos(a * D), 0, -Math.sin(a * D)], c = cam(A, a), f = (T + 80) / 155, i, j;
      ctx.clearRect(0, 0, cv.w, cv.h);
      var turn = S.turn([0, 1, 0], a - 90), ball = S.move([S.earthUnder(20, 24, 188, 700)], S.add(MID, S.apply(turn, MID), -1), turn)[0], items = S.sat({ wing: a - 90 });
      var tint = [0, 1, 2].map(function (n) { return [[0.10, 0.34, 0.9], [0.95, 0.34, 0.06]][0][n] * (1 - f) + [[0.10, 0.34, 0.9], [0.95, 0.34, 0.06]][1][n] * f; });
      items.forEach(function (p) { if (p.k === 2) { p.rim = tint; if (!dark) { p.e = '#2f7bf0'; p.ek = 0.35 * q[0] / 1.5; } } });
      R.inside(ctx, A, function () {
        L.rect(ctx, A.x, A.y, A.w, A.h, '#04070d'); S.stars(ctx, c, { a: 0.8, q: turn });
        S.draw(ctx, { cam: c, items: [ball], sun: s, shadow: 0, amb: 0.04, night: 0.93 });
        S.draw(ctx, { cam: c, items: items, sun: dark ? c.f : s, shine: dark ? 0.05 : 0.3, amb: dark ? 0.09 : 0.17, shadow: dark ? 0 : 2.4 });
        if (!dark) [-1.75, -1.25, -0.8, 0.8, 1.25, 1.75].forEach(function (y, i) { for (j = 0; j < 2; j++) { var w = (t * 0.55 + i * 0.37 + j * 0.5) % 1, o = 0.06 + (1 - w) * 1.7, p = [0, y, 0]; ctx.save(); ctx.globalAlpha = Math.min(1, 5 * w); S.path(ctx, c, [S.add(p, s, o + 0.34), S.add(p, s, o)], '#ffd98a', 2.4); ctx.restore(); } });
        if (v < 0.4) { ctx.save(); ctx.globalAlpha = dark ? 0.52 : 0.52 * (1 - v / 0.4); L.rect(ctx, A.x, A.y, A.w, A.h, '#04070d'); ctx.restore(); }      /* the shadow of the Earth */
        /* the thermometer */
        var th = Math.min(A.h - 34, 190), x = A.x + A.w - 26, y0 = A.y + (A.h - th) / 2, y1 = y0 + th - 16, ty = y1 - (y1 - y0) * (T + 100) / 200, hot = T < 0 ? '#7cc0ff' : '#ff9a5c';
        L.round(ctx, x - 78, y0 - 9, 96, th + 18, 12, 'rgba(4,8,15,0.62)'); L.round(ctx, x - 5, y0, 10, y1 - y0 + 8, 5, 'rgba(255,255,255,0.10)', 'rgba(255,255,255,0.55)', 1.2);
        L.rect(ctx, x - 2.2, ty, 4.4, y1 - ty + 2, hot); K.dot(ctx, x, y1 + 7, 9, hot); K.dot(ctx, x - 2.6, y1 + 4.4, 2.2, 'rgba(255,255,255,0.7)');
        for (i = -80; i <= 80; i += 40) { var yy = y1 - (y1 - y0) * (i + 100) / 200; K.line(ctx, x - 12, yy, x - 7, yy, 'rgba(255,255,255,0.5)', 1); }
        K.text(ctx, '\u2066' + (T < -0.5 ? '-' : '') + K.fmt(Math.abs(Math.round(T))) + '°\u2069', x - 18, K.clamp(ty, y0 + 6, y1 - 4), '#ffffff', '700 17px "Noto Sans Hebrew", sans-serif', 'right');
        L.pill(ctx, dark ? 'עוד בצל' : 'בשמש', A.x + 12, A.y + A.h - 20, dark ? '#cfe0f5' : '#ffd98a', { align: 'left', 'in': c.o });
      });
      /* power, minute by minute */
      var P = plot(ctx), pts = [[P.X(0), P.Y(0)]]; L.rect(ctx, P.x0, P.y0, P.X(0) - P.x0, P.y1 - P.y0, C.line + '66');
      for (k = 0; k <= 200; k++) pts.push([P.X(HI * k / 200), P.Y(tab[k][0])]);
      L.area(ctx, pts, P.y1, C.you + '1c'); L.curve(ctx, [[P.x0, P.Y(0)]].concat(pts), C.you, 3); K.line(ctx, P.x0, P.Y(ref.pmp), P.x1, P.Y(ref.pmp), C.text, 1.5, [6, 5]); K.tag(ctx, 'במעבדה, 28°', P.x1 - 8, P.Y(ref.pmp) - 13, C.text, K.SMALL, 'right', true);
      K.dot(ctx, P.X(v), P.Y(q[0]), 7, C.b); g.paint(ctx, C.b);
      var d = Math.round((q[0] / ref.pmp - 1) * 100);
      say(dark ? 'בצל אין אור, והתא לא נותן כלום. הלוח קפוא: <b>מינוס 80 מעלות</b>.' : 'הלוח ב-' + (T < -0.5 ? 'מינוס ' : '') + K.fmt(Math.abs(Math.round(T))) + ' מעלות. התא נותן ' + K.fmt(q[1], 2) + ' וולט ו-' + K.fmt(q[0], 2) + ' ואט, ' + (Math.abs(d) < 1 ? 'כמו במעבדה.' : '<b>' + Math.abs(d) + '% ' + (d > 0 ? 'יותר' : 'פחות') + ' מאשר במעבדה</b>.'));
    });
  });
})();
