/* Space engineering, chapter 3, topic 2: the solar cell. Its current-voltage curve, and what the cold does to it. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03;

  /* =====================================================================================
     3. The current-voltage curve of a cell, on a bench: the cell stands in bright light, the box sets the voltage at which it works, and all the
     power it gives goes to a small lamp. No voltage or no current: the lamp is dark.
     ===================================================================================== */
  Campus.sim('t2-iv', function (host, api) {
    var S = window.Sat3, L = window.Lab, C = api.colors, cv = L.canvas(api, K.narrow() ? 1.08 : 0.54), PM = 1.65, REF = H.cell({}), found = false, flow = 0, warm = null, hot = document.createElement('canvas').getContext('2d'); hot.canvas.width = hot.canvas.height = 120; hot.canvas.ground = 'map';
    var HEAT = [[0, 40, 0, 0], [0.05, 190, 44, 4], [0.14, 255, 96, 16], [0.32, 255, 152, 52], [0.6, 255, 208, 124], [1, 255, 244, 205]];      /* the share of the full power, and the colour of the wire */
    /* places on the picture of the bench, printed by tools/figures3d/bench.py: shares of its width and height */
    var AT = {
      display: [[0.3857, 0.356], [0.5333, 0.356], [0.5331, 0.4909], [0.3861, 0.4909]], knob: [0.5832, 0.4264], knobX: [0.6019, 0.4264], knobY: [0.5833, 0.3963], lamp: [0.7502, 0.4371],
      'in-red': [[0.2475, 0.5478], [0.2571, 0.5371], [0.2656, 0.5293], [0.2754, 0.5214], [0.2868, 0.5132], [0.3, 0.5046], [0.3152, 0.4953], [0.3329, 0.4851], [0.3533, 0.4738], [0.365, 0.4675]],
      'out-red': [[0.6295, 0.4752], [0.641, 0.4846], [0.6527, 0.4943], [0.6626, 0.5028], [0.6712, 0.5104], [0.6785, 0.5172], [0.6849, 0.5236], [0.6904, 0.5296], [0.6952, 0.5355], [0.6995, 0.5413], [0.7032, 0.547], [0.7058, 0.5516]]
    }, WIDE = 2.1, HIGH = 1.3, BOX = [0.165, 0.185, 0.845, 0.85];
    var v = api.slider({ label: 'מתח', min: 0, max: 3.4, step: 0.01, value: 1.2, digits: 2, unit: 'וולט' });
    var t = api.slider({ label: 'טמפרטורת התא', min: -80, max: 100, step: 1, value: 28, digits: 0, unit: '°C' });
    var sun = api.slider({ label: 'עוצמת האור', min: 10, max: 100, step: 5, value: 100, digits: 0, unit: '%' });
    api.button('לנקודת ההספק המרבי', function () { v.set(cell().vmp); });
    var say = L.say(api);
    api.note('תא משולש צומת של 30 סנטימטר רבוע, ונורה קטנה של 1.2 ואט שמקבלת את כל ההספק שלו. הקו המקווקו: אותו תא ב-28 מעלות ובאור מלא.');
    api.onState(function (s) { if (s.t != null) t.set(s.t); if (s.sun) sun.set(s.sun); if (s.mpp) v.set(cell().vmp); else if (s.v != null) v.set(s.v); });
    api.keeps(function () { return found; }, function (x) { found = x; });
    function cell() { return H.cell({ t: t.value, sun: sun.value / 100 }); }
    function boxes() { return L.split(cv, 0.5, 0.46); }
    function axes() { var G = boxes()[1]; return { x0: G.x + 38, x1: G.x + G.w - 40, y0: G.y + 26, y1: G.y + G.h - 38, xmin: 0, xmax: 3.4, ymin: 0, ymax: 0.65 }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(axes()), c = cell(); return [P.X(v.value), P.Y(c.I(v.value))]; }, set: function (x) { v.set(H.plot(axes()).XI(x)); }, r: 20 }], { hint: 'גררו לאורך העקומה' });
    function redraw() { api.redraw(); }
    L.alive(api, function (dt) { var I = cell().I(v.value); if (L.STILL || I < 0.004) return false; flow += dt * I * 62; });

    /* the same light from a wire that is less hot */
    function red(b) { if (!warm) { warm = document.createElement('canvas'); warm.width = 630; warm.height = 390; warm.ground = 'map'; var g = warm.getContext('2d'); g.drawImage(b, 0, 0, 630, 390); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#ff7426'; g.fillRect(0, 0, 630, 390); } return warm; }

    /* the bench: the picture is laid so that the cell, the box and the lamp fill the place */
    function bench(ctx, A, c, I, p) {
      var a = S.shot('cell-bench', redraw), b = S.shot('cell-lamp', redraw), f = S.shot('cell-wire', redraw); if (!a || !b || !f) { cv.el.waits = true; return; } cv.el.waits = false;
      var side = Math.max(0, A.h - 0.8 * A.w); A = { x: A.x, y: A.y + side / 2, w: A.w, h: A.h - side };
      var z = Math.min(A.w / (BOX[2] - BOX[0]) / WIDE, A.h / (BOX[3] - BOX[1]) / HIGH), w = z * WIDE, h = z * HIGH, x = A.x + A.w / 2 - (BOX[0] + BOX[2]) / 2 * w, y = A.y + A.h / 2 - (BOX[1] + BOX[3]) / 2 * h, k, q;
      function at(s) { return [x + s[0] * w, y + s[1] * h]; }
      L.keep(ctx, 'bench', A, sun.value, function (g) { L.rect(g, A.x, A.y, A.w, A.h, '#000000'); g.drawImage(a, x, y, w, h); L.rect(g, A.x, A.y, A.w, A.h, 'rgba(0,0,0,' + (1 - Math.pow(0.2 + 0.8 * sun.value / 100, 0.45)).toFixed(3) + ')'); }, 'map');
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      /* the lamp: what its light adds to the picture. With half of the power it gives a quarter of the light, and the light is red. Then the wire itself */
      var glow = p / REF.pmp, white = Math.pow(glow, 2.2); ctx.globalCompositeOperation = 'lighter';
      [[red(b), glow - white], [b, white], [b, white - 1]].forEach(function (i) { if (i[1] < 0.004) return; ctx.globalAlpha = Math.min(1, i[1]); ctx.drawImage(i[0], x, y, w, h); }); ctx.globalAlpha = 1;
      if (glow > 0.004) { for (k = 1; k < HEAT.length - 1 && glow > HEAT[k][0]; ) k++; q = K.clamp((glow - HEAT[k - 1][0]) / (HEAT[k][0] - HEAT[k - 1][0]), 0, 1); hot.globalCompositeOperation = 'copy'; hot.drawImage(f, 0, 0, 120, 120); hot.globalCompositeOperation = 'multiply'; hot.fillStyle = 'rgb(' + [1, 2, 3].map(function (j) { return Math.round(HEAT[k - 1][j] + (HEAT[k][j] - HEAT[k - 1][j]) * q); }) + ')'; hot.fillRect(0, 0, 120, 120); ctx.drawImage(hot.canvas, x + (AT.lamp[0] - 0.0476) * w, y + (AT.lamp[1] - 0.0769) * h, 0.0952 * w, 0.1538 * h); }
      ctx.globalCompositeOperation = 'source-over';
      /* charges on their way: as fast as the current */
      ['in-red', 'out-red'].forEach(function (n) {
        var P = AT[n].map(at), len = [0], m, step = 0.062 * z, d; for (m = 1; m < P.length; m++) len.push(len[m - 1] + Math.hypot(P[m][0] - P[m - 1][0], P[m][1] - P[m - 1][1]));
        for (d = (flow * z / 225) % step; d < len[len.length - 1]; d += step) { m = 1; while (len[m] < d) m++; var f = (d - len[m - 1]) / (len[m] - len[m - 1]), X = P[m - 1][0] + (P[m][0] - P[m - 1][0]) * f, Y = P[m - 1][1] + (P[m][1] - P[m - 1][1]) * f; K.dot(ctx, X, Y, Math.max(1.6, 0.0125 * z), I > 0.004 ? C.a : C.a + '66'); }
      });
      /* the display, in the plane of the front of the box, and the mark of the knob */
      var d = AT.display.map(at), U = [(d[1][0] - d[0][0]) / 100, (d[1][1] - d[0][1]) / 100], V = [(d[3][0] - d[0][0]) / 57, (d[3][1] - d[0][1]) / 57];
      ctx.save(); ctx.transform(U[0], U[1], V[0], V[1], d[0][0], d[0][1]); K.text(ctx, K.fmt(v.value, 2) + ' V', 92, 17, C.text, '700 22px Rubik, sans-serif', 'right'); K.text(ctx, K.fmt(I, 2) + ' A', 92, 42, C.a, '700 22px Rubik, sans-serif', 'right'); ctx.restore();
      var o = at(AT.knob), ox = at(AT.knobX), oy = at(AT.knobY), g = (-140 + 280 * v.value / 3.4) * Math.PI / 180, s = Math.sin(g), e = Math.cos(g); function on(r) { return [o[0] + r * (s * (ox[0] - o[0]) + e * (oy[0] - o[0])), o[1] + r * (s * (ox[1] - o[1]) + e * (oy[1] - o[1]))]; }
      var i0 = on(0.25), i1 = on(0.92); K.line(ctx, i0[0], i0[1], i1[0], i1[1], '#10131a', Math.max(2, 0.018 * z));
      var l = at(AT.lamp), word = v.value > c.voc - 0.004 ? 'אין זרם' : v.value < 0.005 ? 'אין מתח' : K.fmt(p, 2) + ' ואט'; L.pill(ctx, word, l[0], l[1] - 0.235 * z, C.you, { 'in': A }); ctx.restore();
    }

    api.onDraw(function () {
      var ctx = cv.ctx, B = boxes(), c = cell(), I = c.I(v.value), p = v.value * I, o = axes(), P = H.plot(o), k, a = [], b = [], ra = [], rb = []; if (p > 0.985 * c.pmp) found = true;
      ctx.clearRect(0, 0, cv.w, cv.h); bench(ctx, B[0], c, I, p);
      o.xt = [0, 1, 2, 3]; o.yt = [0, 0.2, 0.4, 0.6]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (x) { return K.fmt(x, 1); });
      function yp(q) { return o.y1 - (o.y1 - o.y0) * q / PM; }
      for (k = 0; k <= 170; k++) { var x = Math.min(3.4, c.voc) * k / 170, y = REF.voc * k / 170; a.push([P.X(x), P.Y(c.I(x))]); b.push([P.X(x), yp(x * c.I(x))]); ra.push([P.X(y), P.Y(REF.I(y))]); rb.push([P.X(y), yp(y * REF.I(y))]); }
      if (t.value !== 28 || sun.value !== 100) { H.curve(ctx, ra, C.a + '88', 1.5, [4, 4]); H.curve(ctx, rb, C.you + '88', 1.5, [4, 4]); }
      H.rect(ctx, o.x0, P.Y(I), P.X(v.value) - o.x0, o.y1 - P.Y(I), C.you + '26'); H.curve(ctx, a, C.a, 3); H.curve(ctx, b, C.you, 3);
      if (found) { K.line(ctx, P.X(c.vmp), yp(c.pmp), P.X(c.vmp), o.y1, C.you + '88', 1, [3, 4]); K.ring(ctx, P.X(c.vmp), yp(c.pmp), 8, C.you, 2); }
      K.dot(ctx, P.X(v.value), yp(p), 5.5, C.you); K.dot(ctx, P.X(v.value), P.Y(I), 6.5, C.a); hand.paint(ctx, C.a);
      K.text(ctx, 'זרם באמפר', o.x0 - 30, o.y0 - 14, C.a, K.SMALL, 'left', true); K.text(ctx, 'הספק בוואט', o.x1 + 32, o.y0 - 14, C.you, K.SMALL, 'right', true);
      [0, 0.5, 1, 1.5].forEach(function (q) { K.text(ctx, K.fmt(q, 1), o.x1 + 7, yp(q), C.you, K.NUMS, 'left'); });
      K.text(ctx, 'מתח בוולט', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      say(K.fmt(v.value, 2) + ' וולט כפול ' + K.fmt(I, 2) + ' אמפר: <b>' + K.fmt(p, 2) + ' ואט</b>. הטוב ביותר בתנאים האלה: ' + K.fmt(c.pmp, 2) + ' ואט, ב-' + K.fmt(c.vmp, 2) + ' וולט.' + (v.value > c.voc ? ' המתח גבוה ממה שהתא יכול לתת, ולכן אין זרם.' : ''));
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
    api.button('להריץ מהצל', function () { run = true; go(L.STILL ? HI : LO); });      /* less motion: the end of the way */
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
      say(dark ? 'בצל אין אור, והתא לא נותן כלום. הלוח קפוא: <b>מינוס 80 מעלות</b>.' : 'הלוח ' + (T < -0.5 ? 'במינוס ' : 'ב-') + K.fmt(Math.abs(Math.round(T))) + ' מעלות. התא נותן ' + K.fmt(q[1], 2) + ' וולט ו-' + K.fmt(q[0], 2) + ' ואט, ' + (Math.abs(d) < 1 ? 'כמו במעבדה.' : '<b>' + Math.abs(d) + '% ' + (d > 0 ? 'יותר' : 'פחות') + ' מאשר במעבדה</b>.'));
    });
  });
})();
