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
     The panel warms from -80 to 75 deg C in about half an hour, as in t6-balance.
     ===================================================================================== */
  Campus.sim('t2-cold', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.5), t = 0, run = true, LO = -4, HI = 45, ref = H.cell({}), tab = [], k;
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
    function box() { var nar = cv.w < 520; return { x0: nar ? 44 : cv.w * (cv.low ? 0.54 : 0.47), x1: cv.w - 12, y0: nar ? cv.h * 0.5 : 22, y1: cv.h - 38, xmin: LO, xmax: HI, ymin: 0, ymax: 1.8 }; }
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(m.value), P.Y(at(m.value)[0])]; }, set: function (x) { run = false; go(H.plot(box()).XI(x)); }, r: 20 }]);
    H.alive(api, function (dt) { t += dt; if (run) { var v = m.value + dt * 3.2; if (v >= HI) { v = HI; run = false; } go(v); } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, o = box(), P = H.plot(o), v = m.value, T = temp(v), q = at(v), dark = v < 0, i;
      ctx.clearRect(0, 0, w, h);
      /* the panel, coloured by how warm it is */
      var f = (T + 80) / 155, cx = nar ? w * 0.42 : w * 0.18, cy = nar ? h * 0.25 : h * 0.47, pw = nar ? w * 0.46 : w * 0.27, ph = nar ? h * 0.24 : h * 0.44;
      if (!dark) for (i = 0; i < 9; i++) { var u = (t * 0.75 + i * 0.381) % 1, X = cx - pw * 0.55 + pw * 1.05 * i / 8, Y = cy - ph / 2 - 4 - (1 - u) * h * 0.2; ctx.save(); ctx.globalAlpha = Math.min(1, 5 * u); K.line(ctx, X - 7, Y - 14, X, Y, C.you, 2.4); ctx.restore(); }
      H.panel(ctx, cx, cy, pw, ph, C, dark ? 0 : 1, 6, 4);
      ctx.save(); ctx.globalAlpha = dark ? 0.35 : 0.5; H.rect(ctx, cx - pw / 2, cy - ph / 2, pw, ph, 'rgb(' + Math.round(90 + 165 * f) + ',' + Math.round(190 - 90 * f) + ',' + Math.round(255 - 195 * f) + ')'); ctx.restore();
      if (T < 0) for (i = 0; i < 26; i++) { var fx = cx - pw / 2 + pw * ((i * 0.7549) % 1), fy = cy - ph / 2 + ph * ((i * 0.5698 + 0.13) % 1), a = K.clamp(-T / 80, 0, 1) * (0.55 + 0.45 * Math.sin(t * 2 + i)); ctx.save(); ctx.globalAlpha = a; K.dot(ctx, fx, fy, 1.7, '#ffffff'); ctx.restore(); }
      else for (i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = f * 0.75; ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath(); for (k = 0; k <= 14; k++) { var wx = cx - pw * 0.36 + pw * 0.24 * i + Math.sin(k * 0.75 + t * 3) * 4, wy = cy + ph / 2 + 6 + k * h * 0.0075; if (k) ctx.lineTo(wx, wy); else ctx.moveTo(wx, wy); } ctx.stroke(); ctx.restore(); }
      /* the thermometer */
      var tx = cx + pw / 2 + (nar ? 38 : 26), y0 = cy - ph / 2, y1 = cy + ph / 2 - 8, ty = y1 - (y1 - y0) * (T + 100) / 200;
      H.round(ctx, tx - 5, y0 - 6, 10, y1 - y0 + 12, 5, '#152238', C.muted, 1.5); H.rect(ctx, tx - 2, ty, 4, y1 - ty, T < 0 ? C.a : C.b); K.dot(ctx, tx, y1 + 7, 9, T < 0 ? C.a : C.b);
      K.text(ctx, K.fmt(Math.round(T)) + '°', tx + 14, K.clamp(ty, y0 + 4, y1 - 6), C.text, '700 15px "Noto Sans Hebrew", sans-serif', 'left');
      K.text(ctx, dark ? 'עוד בצל' : 'בשמש', nar ? cx - pw / 2 - 10 : cx, nar ? cy : cy + ph / 2 + h * 0.17, dark ? C.muted : C.you, K.LABEL, nar ? 'right' : 'center', true);
      /* power, minute by minute */
      o.xt = [0, 10, 20, 30, 40]; o.yt = [0, 0.5, 1, 1.5]; H.rect(ctx, o.x0, o.y0, P.X(0) - o.x0, o.y1 - o.y0, C.line + '66'); H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (z) { return K.fmt(z, 1); });
      var pts = [[P.X(0), P.Y(0)]]; for (k = 0; k <= 200; k++) pts.push([P.X(HI * k / 200), P.Y(tab[k][0])]);
      ctx.save(); ctx.beginPath(); pts.forEach(function (z, n) { if (n) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.lineTo(o.x1, o.y1); ctx.closePath(); ctx.fillStyle = C.you + '1c'; ctx.fill(); ctx.restore();
      H.curve(ctx, [[o.x0, P.Y(0)]].concat(pts), C.you, 3); K.line(ctx, o.x0, P.Y(ref.pmp), o.x1, P.Y(ref.pmp), C.text, 1.5, [6, 5]); K.tag(ctx, 'במעבדה, 28°', o.x1 - 8, P.Y(ref.pmp) - 13, C.text, K.SMALL, 'right', true);
      K.text(ctx, 'ואט מתא אחד', o.x1 - 8, o.y1 - 12, C.muted, K.SMALL, 'right', true); K.text(ctx, 'דקות מהיציאה מהצל', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      K.dot(ctx, P.X(v), P.Y(q[0]), 7, C.b); g.paint(ctx, C.b);
      var d = Math.round((q[0] / ref.pmp - 1) * 100);
      say(dark ? 'בצל אין אור, והתא לא נותן כלום. הלוח קפוא: <b>מינוס 80 מעלות</b>.' : 'הלוח ב-' + (T < -0.5 ? 'מינוס ' : '') + K.fmt(Math.abs(Math.round(T))) + ' מעלות. התא נותן ' + K.fmt(q[1], 2) + ' וולט ו-' + K.fmt(q[0], 2) + ' ואט, ' + (Math.abs(d) < 1 ? 'כמו במעבדה.' : '<b>' + Math.abs(d) + '% ' + (d > 0 ? 'יותר' : 'פחות') + ' מאשר במעבדה</b>.'));
    });
  });
})();
