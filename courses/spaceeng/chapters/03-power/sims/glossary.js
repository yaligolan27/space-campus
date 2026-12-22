/* Chapter 3 (electrical power): the small moving pictures of the glossary. Each one shows the idea of a word in a few
   seconds and loops; none takes input. Names are g-*, and every glossary entry names its picture in "viz". */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;
  /* A label that always stays inside the picture: shrinks a little when the panel is narrow, and slides in from an edge. */
  function label(ctx, s, x, y, c, font, align) {
    font = font || K.SMALL; align = align || 'center';
    var W = ctx.canvas.clientWidth || ctx.canvas.width, m = 6, tw;
    ctx.save(); ctx.font = font; tw = ctx.measureText(s).width; ctx.restore();
    if (tw > W - 2 * m) { var px = parseFloat((/([\d.]+)px/.exec(font) || [0, 12])[1]), f = Math.max(9, px * (W - 2 * m) / tw); font = font.replace(/[\d.]+px/, f.toFixed(1) + 'px'); tw = tw * f / px; }
    var left = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
    if (left < m) x += m - left; else if (left + tw > W - m) x -= left + tw - (W - m);
    K.text(ctx, s, x, y, c, font, align, true);
  }
  function rnd(i, k) { var x = Math.sin(i * 127.1 + (k || 0) * 311.7) * 43758.5453; return x - Math.floor(x); }   // a fixed pseudo-random number per particle
  /* A looping picture: draw(ctx, w, h, t, C) with t in seconds. */
  function pic(aspect, draw) {
    return function (host, api) {
      var C = api.colors, cv = api.canvas(aspect), t = 0;
      function go() { cv.ctx.clearRect(0, 0, cv.w, cv.h); draw(cv.ctx, cv.w, cv.h, t, C); }
      api.onDraw(go); api.loop(function (dt) { t += dt; go(); });
    };
  }
  /* Dots that run along a line from (x0, y0) to (x1, y1). */
  function flow(ctx, x0, y0, x1, y1, n, v, t, c, r) { for (var i = 0; i < n; i++) { var u = (t * v + i / n) % 1; K.dot(ctx, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, r || 3, c); } }

  /* ---- topic 1 ---- */
  Campus.gloss('g-power', pic(0.5, function (ctx, w, h, t, C) {          // a tap (power) fills a bucket (energy)
    var u = (t % 5) / 5, bx = w * 0.07, bw = w * 0.26, by = h * 0.4, bh = h * 0.42;
    H.rect(ctx, bx, by + bh * (1 - u), bw, bh * u, C.a + 'aa'); K.line(ctx, bx, by, bx, by + bh, C.text, 2.5); K.line(ctx, bx, by + bh, bx + bw, by + bh, C.text, 2.5); K.line(ctx, bx + bw, by, bx + bw, by + bh, C.text, 2.5);
    H.rect(ctx, bx + bw * 0.45, h * 0.14, bw * 0.1, by + bh * (1 - u) - h * 0.14, C.you + 'cc'); H.rect(ctx, bx + bw * 0.3, h * 0.08, bw * 0.4, h * 0.07, C.muted);
    label(ctx, 'הספק: 240 ואט', bx + bw * 0.8, h * 0.12, C.you, K.LABEL, 'left'); label(ctx, 'אנרגיה: ' + K.fmt(240 * u) + ' ואט-שעה', bx + bw + 14, by + bh * 0.6, C.a, K.LABEL, 'left'); label(ctx, K.fmt(60 * u) + ' דקות', bx + bw / 2, h * 0.93, C.muted);
  }));
  Campus.gloss('g-budget', pic(0.5, function (ctx, w, h, t, C) {         // devices switch on and off, the dashed line is their average
    var L = [[125, 0, 1, 'a'], [50, 0.4, 1, 'b'], [200, 0.22, 0.37, 'you'], [150, 0.62, 0.72, 'c']], x0 = 20, x1 = w - 20, yb = h * 0.82, k = h * 0.62 / 350, cur = (t / 6) % 1, base = [], j, n = 120;
    for (j = 0; j < n; j++) base.push(0);
    L.forEach(function (q) { for (j = 0; j < n; j++) { var u = j / n; if (u >= q[1] && u < q[2]) { H.col(ctx, x0 + (x1 - x0) * u, x0 + (x1 - x0) * (j + 1) / n, yb - (base[j] + q[0]) * k, yb - base[j] * k, C[q[3]] + (u <= cur ? 'cc' : '33')); base[j] += q[0]; } } });
    K.line(ctx, x0, yb - 200 * k, x1, yb - 200 * k, C.text, 2, [6, 5]); label(ctx, 'ממוצע: 200 ואט', x1, yb - 200 * k - 11, C.text, K.SMALL, 'right'); K.line(ctx, x0 + (x1 - x0) * cur, h * 0.1, x0 + (x1 - x0) * cur, yb, C.muted, 1.5);
    label(ctx, 'הקפה אחת', w / 2, h * 0.92, C.muted);
  }));
  Campus.gloss('g-wire', pic(0.5, function (ctx, w, h, t, C) {          // the same power as a big slow crowd or as a few strong charges
    [[0.32, 18, 3, '28 וולט: זרם גדול, הכבל מתחמם', 'b'], [0.76, 5, 5.5, '100 וולט: זרם קטן, הכבל קר', 'c']].forEach(function (q) {
      var y = h * q[0], i; H.rect(ctx, 16, y - 13, w - 32, 26, C.d + '33', C.d); if (q[1] > 9) H.rect(ctx, 16, y - 13, w - 32, 26, C.b + (Math.sin(t * 3) > 0 ? '44' : '33'));
      for (i = 0; i < q[1]; i++) { var u = (t * 0.18 + i / q[1]) % 1; K.dot(ctx, 22 + (w - 44) * u, y + (rnd(i) - 0.5) * 14, q[2], C.you); } label(ctx, q[3], w / 2, y - 25, C[q[4]]);
    });
  }));
  Campus.gloss('g-sun', pic(0.45, function (ctx, w, h, t, C) {           // light spreads over a growing sphere
    var x = w * 0.1, y = h * 0.55, i, r = w * 0.24; H.sun(ctx, x, y, h * 0.07, C);
    for (i = -4; i <= 4; i++) { var a = i * 0.09; K.line(ctx, x, y, x + w * 0.85 * Math.cos(a), y + w * 0.85 * Math.sin(a), C.you + '55', 1.5); flow(ctx, x, y, x + w * 0.85 * Math.cos(a), y + w * 0.85 * Math.sin(a), 3, 0.25, t + i * 0.37, C.you, 2); }
    [[1, 'מרחק 1: 1,361 ואט', 0.04], [2, 'מרחק 2: 340 ואט', 0.92]].forEach(function (q) { var X = x + r * q[0] * 1.35; K.line(ctx, X, y - 24, X, y + 24, C.a, 5); label(ctx, q[1], X, q[2] < 0.5 ? 10 : h * q[2], C.text); });
  }));
  Campus.gloss('g-eclipse', pic(0.55, function (ctx, w, h, t, C) {       // a low orbit crosses the shadow of the Earth
    var x = w * 0.4, y = h * 0.52, R = h * 0.24, r = R * 1.35, a = t * 0.9, sx = Math.cos(a) * r, sy = Math.sin(a) * r, dark = sx > 0 && Math.abs(sy) < R;
    H.rect(ctx, x, y - R, w - x - 8, 2 * R, C.line + '66'); K.dot(ctx, x, y, R, C.a + '88'); K.ring(ctx, x, y, r, C.muted, 1.5);
    for (var i = -2; i <= 2; i++) K.arrow(ctx, 10, y + i * R * 0.55, w * 0.13, y + i * R * 0.55, C.you, 2);
    K.dot(ctx, x + sx, y + sy, 7, dark ? C.b : C.you); label(ctx, dark ? 'בצל: הסוללה עובדת' : 'באור: הלוחות עובדים', w / 2, h * 0.08, dark ? C.b : C.you, K.LABEL); label(ctx, 'הצל', w - 40, y, C.muted);
  }));
  Campus.gloss('g-eps', pic(0.42, function (ctx, w, h, t, C) {           // source, regulation, storage, distribution
    var y = h * 0.42, bw = w * 0.2, bh = h * 0.3, B = [[0.86, 'מקור', 'a'], [0.5, 'ויסות', 'you'], [0.14, 'חלוקה', 'c']];
    flow(ctx, w * 0.76, y, w * 0.6, y, 4, 0.6, t, C.you); flow(ctx, w * 0.4, y, w * 0.24, y, 4, 0.6, t, C.you); var up = Math.sin(t * 1.2) > 0; flow(ctx, w * 0.5, up ? y + bh / 2 : h * 0.74, w * 0.5, up ? h * 0.74 : y + bh / 2, 3, 0.8, t, C.you);
    B.forEach(function (b) { H.round(ctx, w * b[0] - bw / 2, y - bh / 2, bw, bh, 8, C[b[2]] + '44', C[b[2]], 2); label(ctx, b[1], w * b[0], y, C.text, K.LABEL); });
    H.round(ctx, w * 0.5 - bw / 2, h * 0.74, bw, bh * 0.75, 8, C.d + '44', C.d, 2); label(ctx, 'אגירה', w * 0.5, h * 0.74 + bh * 0.375, C.text, K.LABEL);
  }));

  /* ---- topic 2 ---- */
  Campus.gloss('g-photon', pic(0.5, function (ctx, w, h, t, C) {         // weak photon passes, strong photon frees one electron
    var y0 = h * 0.4, y1 = h * 0.72, ph = (t % 3) / 3; H.rect(ctx, 12, y0, w - 24, y1 - y0, C.a + '33', C.a);
    [[0.25, 'b', 'חלש מהפער: עובר', 0], [0.7, 'd', 'חזק מהפער: משחרר אלקטרון', 1]].forEach(function (q) {
      var x = w * q[0], y = h * 0.02 + ph * h * 0.95; if (!q[3] || y < (y0 + y1) / 2) { for (var i = 0; i < 10; i++) K.dot(ctx, x + Math.sin(i * 1.3 + t * 12) * 5, y - i * 3, 2, C[q[1]]); }
      if (q[3]) { var u = Math.max(0, (y - (y0 + y1) / 2) / (h * 0.5)); K.dot(ctx, x + u * w * 0.2, (y0 + y1) / 2 - u * 10, 6, y < (y0 + y1) / 2 ? C.muted : C.you); } label(ctx, q[2], x, h * (q[3] ? 0.94 : 0.81), C[q[1]]);
    });
  }));
  Campus.gloss('g-layers', pic(0.5, function (ctx, w, h, t, C) {         // three layers, each catches its own colour
    var L = [['d', 'שכבה עליונה: פוטונים חזקים'], ['c', 'אמצעית'], ['b', 'תחתונה: פוטונים חלשים']], x = w * 0.12, W = w * 0.76, k;
    for (k = 0; k < 3; k++) { var y = h * (0.34 + 0.2 * k), px = x + W * (0.25 + 0.25 * k), p = (t * 0.5 + k * 0.3) % 1, yy = Math.min(y + 8, h * 0.05 + p * h * 0.9), hit = h * 0.05 + p * h * 0.9 > y + 8; H.rect(ctx, x, y, W, h * 0.17, C[L[k][0]] + (hit ? '77' : '33'), C[L[k][0]]); label(ctx, L[k][1], w / 2, y + h * 0.085, C.text); if (!hit) K.dot(ctx, px, yy, 5, C[L[k][0]]); }
  }));
  Campus.gloss('g-iv', pic(0.55, function (ctx, w, h, t, C) {            // the point runs along the curve, the rectangle is the power
    var c = H.cell({}), o = { x0: 34, x1: w - 14, y0: h * 0.12, y1: h * 0.82, xmin: 0, xmax: 2.9, ymin: 0, ymax: 0.62 }, P = H.plot(o), pts = [], v, k; for (v = 0; v <= 2.71; v += 0.02) pts.push([P.X(v), P.Y(c.I(v))]);
    v = 1.35 + 1.3 * Math.sin(t * 0.7); k = c.I(v); H.rect(ctx, P.X(0), P.Y(k), P.X(v) - P.X(0), o.y1 - P.Y(k), C.you + '44'); H.frame(ctx, o, C); H.curve(ctx, pts, C.a, 3); K.dot(ctx, P.X(c.vmp), P.Y(c.imp), 5, C.c); K.dot(ctx, P.X(v), P.Y(k), 7, C.you);
    label(ctx, 'הספק: ' + K.fmt(v * k, 2) + ' ואט', w * 0.42, h * 0.55, C.you, K.LABEL); label(ctx, 'מתח', w / 2, h * 0.92, C.muted); label(ctx, 'זרם', 20, h * 0.06, C.muted);
  }));
  Campus.gloss('g-string', pic(0.42, function (ctx, w, h, t, C) {        // one shaded cell stops the current until the diode opens a way round
    var n = 6, cw = (w - 40) / n, y = h * 0.42, by = Math.floor(t / 2.5) % 2, k; K.line(ctx, 10, y, w - 10, y, C.line, 2.5);
    for (k = 0; k < n; k++) { var x = 20 + k * cw; H.rect(ctx, x + 4, y - 20, cw - 8, 40, k === 3 ? '#0b0e16' : C.a, k === 3 ? C.b : C.text); }
    var x3 = 20 + 3 * cw; ctx.save(); ctx.strokeStyle = by ? C.you : C.line; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x3 + 1, y); ctx.lineTo(x3 + 1, y + 34); ctx.lineTo(x3 + cw - 1, y + 34); ctx.lineTo(x3 + cw - 1, y); ctx.stroke(); ctx.restore();
    if (by) { flow(ctx, 10, y, x3, y, 5, 0.5, t, C.you); flow(ctx, x3 + 1, y + 34, x3 + cw - 1, y + 34, 2, 0.9, t, C.you); flow(ctx, x3 + cw, y, w - 10, y, 4, 0.5, t, C.you); }
    label(ctx, by ? 'עם דיודת מעקף: הזרם עוקף' : 'בלי דיודה: תא מוצל חוסם את כולם', w / 2, h * 0.9, by ? C.you : C.b);
  }));

  /* ---- topic 3 ---- */
  Campus.gloss('g-angle', pic(0.5, function (ctx, w, h, t, C) {          // a panel turns, the light it catches follows the cosine
    var a = Math.sin(t * 0.8) * 1.2, x = w * 0.36, y = h * 0.6, L = h * 0.32, i; for (i = -4; i <= 4; i++) K.arrow(ctx, x + i * L * 0.24, h * 0.04, x + i * L * 0.24, h * 0.24, C.you + 'aa', 2);
    K.line(ctx, x - L * Math.cos(a), y - L * Math.sin(a), x + L * Math.cos(a), y + L * Math.sin(a), C.a, 7); K.line(ctx, x, y, x + L * 0.8 * Math.sin(a), y - L * 0.8 * Math.cos(a), C.text, 2, [4, 4]); K.line(ctx, x, y, x, y - L * 0.8, C.muted, 1.5, [3, 4]);
    var u = Math.cos(a); H.rect(ctx, w * 0.78, h * 0.15, 26, h * 0.7, C.line + '55'); H.rect(ctx, w * 0.78, h * (0.85 - 0.7 * u), 26, h * 0.7 * u, C.you); label(ctx, K.fmt(u * 100) + '%', w * 0.78 + 13, h * 0.93, C.you, K.LABEL); label(ctx, K.fmt(Math.abs(a) * 57.3) + '°', x, h * 0.93, C.text);
  }));
  Campus.gloss('g-aging', pic(0.5, function (ctx, w, h, t, C) {          // the power of the panel falls year by year to what the mission needs
    var y = (t * 1.6) % 9, o = { x0: 30, x1: w - 14, y0: h * 0.14, y1: h * 0.8, xmin: 0, xmax: 8, ymin: 0, ymax: 650 }, P = H.plot(o), k; for (k = 0; k <= 7; k++) { var v = 578 * H.life(0.015, k); H.rect(ctx, P.X(k) + 3, P.Y(v), (o.x1 - o.x0) / 8 - 6, o.y1 - P.Y(v), C.a + (k <= y ? 'cc' : '33')); }
    K.line(ctx, o.x0, P.Y(487), o.x1, P.Y(487), C.b, 2, [6, 4]); label(ctx, 'דרוש: 487 ואט', o.x1, 10, C.b, K.SMALL, 'right'); label(ctx, 'שנה ' + Math.min(7, Math.floor(y)) + ': ' + K.fmt(578 * H.life(0.015, Math.min(7, Math.floor(y)))) + ' ואט', w / 2, h * 0.91, C.text);
  }));
  Campus.gloss('g-packing', pic(0.5, function (ctx, w, h, t, C) {        // cells with gaps: not all of the panel makes power
    var n = 7, m = 3, x0 = w * 0.12, W = w * 0.76, y0 = h * 0.12, Hh = h * 0.62, cw = W / n, ch = Hh / m, i, j; H.rect(ctx, x0, y0, W, Hh, C.line, C.text);
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) H.rect(ctx, x0 + i * cw + 4, y0 + j * ch + 4, cw - 8, ch - 8, C.a + (Math.sin(t * 2 + i + j) > 0.7 ? 'ff' : 'bb')); label(ctx, 'רווחים, חיווט וחום: נשארים 77% מההספק של התאים', w / 2, h * 0.88, C.text);
  }));

  /* ---- topic 4 ---- */
  Campus.gloss('g-battery', pic(0.5, function (ctx, w, h, t, C) {        // ions cross inside, electrons go round outside
    var x0 = w * 0.22, x1 = w * 0.78, y0 = h * 0.36, y1 = h * 0.86, chg = Math.floor(t / 4) % 2, dir = chg ? -1 : 1; H.round(ctx, x0, y0, x1 - x0, y1 - y0, 8, C.bg2, C.text, 2); H.rect(ctx, x0 + 6, y0 + 6, 26, y1 - y0 - 12, C.muted); H.rect(ctx, x1 - 32, y0 + 6, 26, y1 - y0 - 12, C.d);
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0 + 19, y0); ctx.lineTo(x0 + 19, h * 0.16); ctx.lineTo(x1 - 19, h * 0.16); ctx.lineTo(x1 - 19, y0); ctx.stroke(); ctx.restore();
    if (dir > 0) flow(ctx, x0 + 19, h * 0.16, x1 - 19, h * 0.16, 5, 0.35, t, C.a, 4); else flow(ctx, x1 - 19, h * 0.16, x0 + 19, h * 0.16, 5, 0.35, t, C.a, 4);
    for (var i = 0; i < 6; i++) { var u = (t * 0.3 + i / 6) % 1; if (dir < 0) u = 1 - u; K.dot(ctx, x0 + 36 + (x1 - x0 - 72) * u, y0 + (y1 - y0) * (0.2 + 0.6 * rnd(i)), 4, C.you); } label(ctx, chg ? 'טעינה' : 'פריקה', w / 2, h * 0.27, C.text, K.LABEL); label(ctx, 'אלקטרונים בחוץ, יונים בפנים', w / 2, h * 0.95, C.muted);
  }));
  Campus.gloss('g-dod', pic(0.5, function (ctx, w, h, t, C) {            // shallow against deep discharge
    [[0.27, 0.2, '20%', 'כ-37,000 מחזורים', 'c'], [0.73, 0.8, '80%', 'כ-1,500 מחזורים', 'b']].forEach(function (q) { var u = 1 - q[1] * (0.5 - 0.5 * Math.cos(t * 1.6)), bw = Math.min(70, w * 0.2), bh = h * 0.54; H.battery(ctx, w * q[0] - bw / 2, h * 0.1, bw, bh, u, C[q[4]], C); label(ctx, q[2], w * q[0], h * 0.76, C[q[4]], K.LABEL); label(ctx, q[3], w * q[0], h * 0.91, C[q[4]]); });
  }));
  Campus.gloss('g-soc', pic(0.5, function (ctx, w, h, t, C) {            // up in sunlight, down in shadow, back to the same place every orbit
    var o = { x0: 40, x1: w - 12, y0: h * 0.12, y1: h * 0.8, xmin: 0, xmax: 3, ymin: 0.6, ymax: 1 }, P = H.plot(o), pts = [], x, e = (t * 0.5) % 3.4; for (x = 0; x < 3; x++) H.rect(ctx, P.X(x + 0.64), o.y0, P.X(x + 1) - P.X(x + 0.64), o.y1 - o.y0, C.line + '55');
    for (x = 0; x <= Math.min(3, e); x += 0.01) { var u = x % 1; pts.push([P.X(x), P.Y(u < 0.5 ? (x < 1 ? 1 : 0.8 + 0.4 * u) : u < 0.64 ? 1 : 1 - 0.2 * (u - 0.64) / 0.36)]); } H.frame(ctx, o, C); H.curve(ctx, pts, C.c, 3); label(ctx, '100%', 30, P.Y(1) + 2, C.muted, K.SMALL, 'right'); label(ctx, '80%', 30, P.Y(0.8), C.muted, K.SMALL, 'right'); label(ctx, 'שלוש הקפות. האזור הכהה: צל', w / 2, h * 0.91, C.muted);
  }));
  Campus.gloss('g-density', pic(0.48, function (ctx, w, h, t, C) {       // one kilogram in three chemistries
    var L = [['ליתיום-יון', 130, 'c'], ['ניקל-מימן', 35, 'a'], ['ניקל-קדמיום', 30, 'b']], g = Math.min(1, (t % 5) / 1.4); label(ctx, 'ואט-שעה בכל ק"ג של סוללה', w / 2, h * 0.09, C.text, K.LABEL);
    L.forEach(function (q, i) { var y = h * (0.24 + 0.25 * i); label(ctx, q[0] + ': ' + q[1], w - 14, y, C.text, K.SMALL, 'right'); H.bar(ctx, 14, y + 10, w - 28, 12, q[1] / 140 * g, C[q[2]], C); });
  }));

  /* ---- topic 5 ---- */
  Campus.gloss('g-fuelcell', pic(0.48, function (ctx, w, h, t, C) {      // hydrogen and oxygen in, water and current out
    var x0 = w * 0.34, x1 = w * 0.66, y0 = h * 0.28, y1 = h * 0.86; H.round(ctx, x0, y0, x1 - x0, y1 - y0, 8, C.bg2, C.text, 2); H.rect(ctx, w * 0.5 - 7, y0 + 4, 14, y1 - y0 - 8, C.d + '55');
    flow(ctx, w * 0.04, h * 0.45, x0 + 14, h * 0.45, 4, 0.5, t, C.a, 4); flow(ctx, w * 0.96, h * 0.4, x1 - 14, h * 0.4, 3, 0.5, t, C.b, 5); flow(ctx, x1 - 10, h * 0.75, w * 0.96, h * 0.75, 3, 0.4, t, C.c, 5); flow(ctx, x0 + 24, h * 0.58, x1 - 24, h * 0.58, 4, 0.4, t, C.you, 3);
    K.line(ctx, x0 + 14, y0, x0 + 14, h * 0.14, C.text, 2); K.line(ctx, x0 + 14, h * 0.14, x1 - 14, h * 0.14, C.text, 2); K.line(ctx, x1 - 14, h * 0.14, x1 - 14, y0, C.text, 2); K.dot(ctx, w * 0.5, h * 0.14, 9, C.you);
    label(ctx, 'מימן', w * 0.14, h * 0.33, C.a); label(ctx, 'חמצן', w * 0.86, h * 0.28, C.b); label(ctx, 'מים', w * 0.86, h * 0.87, C.c);
  }));
  Campus.gloss('g-decay', pic(0.5, function (ctx, w, h, t, C) {          // a block of atoms: half of them are gone after each half-life
    var y = (t * 0.45) % 3.3, n = 12, m = 5, s = Math.min(w * 0.62 / n, h * 0.7 / m), x0 = w * 0.06, y0 = h * 0.1, i, j, left = 0; for (i = 0; i < n; i++) for (j = 0; j < m; j++) { var life = -Math.log(1 - (((i * m + j) * 37) % 60 + 0.5) / 60) / Math.LN2, on = life > y; if (on) left++; K.dot(ctx, x0 + (i + 0.5) * s, y0 + (j + 0.5) * s, s * 0.34, on ? C.you : C.line); if (Math.abs(life - y) < 0.06) K.ring(ctx, x0 + (i + 0.5) * s, y0 + (j + 0.5) * s, s * 0.5, C.b, 2); }
    label(ctx, K.fmt(left / 60 * 100) + '%', w * 0.85, h * 0.3, C.you, K.LABEL); label(ctx, 'נשארו', w * 0.85, h * 0.45, C.muted); label(ctx, 'עברו ' + K.fmt(y, 1) + ' מחציות חיים', w / 2, h * 0.92, C.text);
  }));
  Campus.gloss('g-heat', pic(0.48, function (ctx, w, h, t, C) {          // heat flows from hot to cold, a small part leaves as electricity
    var y = h * 0.45, i; H.rect(ctx, 10, h * 0.2, w * 0.2, h * 0.5, C.b + 'aa', C.b); H.rect(ctx, w * 0.8 - 10, h * 0.2, w * 0.2, h * 0.5, C.a + '88', C.a); H.round(ctx, w * 0.42, h * 0.24, w * 0.16, h * 0.42, 8, C.bg2, C.text, 2);
    for (i = 0; i < 8; i++) { var u = (t * 0.25 + i / 8) % 1, yy = y + (rnd(i) - 0.5) * h * 0.28; K.dot(ctx, w * 0.2 + 10 + (w * 0.6 - 20) * u, yy, 3.5, u < 0.5 ? C.b : C.b + '88'); } flow(ctx, w * 0.5, h * 0.24, w * 0.5, h * 0.05, 2, 0.6, t, C.you, 4);
    label(ctx, 'צד חם', w * 0.1 + 10, h * 0.8, C.b); label(ctx, 'צד קר', w * 0.9 - 10, h * 0.8, C.a); label(ctx, 'חשמל', w * 0.5 + 12, h * 0.08, C.you, K.SMALL, 'left'); label(ctx, 'רק חלק מהחום הופך לחשמל', w / 2, h * 0.93, C.muted);
  }));
  Campus.gloss('g-fission', pic(0.5, function (ctx, w, h, t, C) {        // one split starts the next
    var g = (t % 4) / 4 * 4, i, X = [w * 0.86, w * 0.6, w * 0.34, w * 0.08], N = [1, 2, 3, 4]; for (i = 0; i < 4; i++) for (var j = 0; j < N[i]; j++) { var y = h * 0.44 + (j - (N[i] - 1) / 2) * h * 0.2, hit = g > i + 0.5; K.dot(ctx, X[i] + (hit ? -5 : 0), y, hit ? 6 : 10, hit ? C.b : C.c); if (hit) K.dot(ctx, X[i] + 7, y + 3, 6, C.b); if (g > i && g <= i + 0.5) K.dot(ctx, X[i] + (0.5 - (g - i)) * 2 * w * 0.24, y + (0.5 - (g - i)) * 20, 3, C.you); }
    label(ctx, 'כל ביקוע מפעיל את הבא. בכור שולטים בקצב', w / 2, h * 0.93, C.text);
  }));

  /* ---- topic 6 ---- */
  Campus.gloss('g-shunt', pic(0.5, function (ctx, w, h, t, C) {          // while the battery is full the surplus goes to the resistor
    var full = Math.floor(t / 3) % 2, y = h * 0.37; H.rect(ctx, w * 0.8, y - 24, w * 0.16, 48, C.a, C.text); label(ctx, 'לוחות', w * 0.88, y - 36, C.text); K.line(ctx, w * 0.8, y, w * 0.12, y, C.line, 3); flow(ctx, w * 0.8, y, w * 0.5, y, 6, 0.6, t, C.you); flow(ctx, w * 0.5, y, w * 0.12, y, 4, 0.5, t, C.you);
    K.line(ctx, w * 0.5, y, w * 0.5, h * 0.55, C.line, 3); K.line(ctx, w * 0.3, y, w * 0.3, h * 0.55, C.line, 3); H.battery(ctx, w * 0.3 - 20, h * 0.56, 40, h * 0.26, full ? 1 : 0.55 + 0.45 * (t % 3) / 3, C.c, C); H.rect(ctx, w * 0.5 - 24, h * 0.56, 48, h * 0.26, full ? C.b : C.line + '88', C.b);
    if (full) flow(ctx, w * 0.5, y, w * 0.5, h * 0.55, 4, 1, t, C.b); else flow(ctx, w * 0.3, y, w * 0.3, h * 0.55, 3, 1, t, C.you); H.round(ctx, w * 0.04, y - 18, w * 0.09, 36, 6, C.d + '55', C.d, 2); label(ctx, 'צרכנים', w * 0.085, y - 32, C.text); label(ctx, full ? 'הסוללה מלאה: העודף הופך לחום בנגד' : 'הסוללה נטענת', w / 2, h * 0.93, full ? C.b : C.c);
  }));
  Campus.gloss('g-bus', pic(0.5, function (ctx, w, h, t, C) {            // one consumer shorts and is cut off, the others keep working
    var ph = t % 5, bad = ph > 1.6, cut = ph > 2.4, y = h * 0.28, i; H.rect(ctx, 16, y - 4, w - 32, 8, bad && !cut ? C.b : C.you); label(ctx, 'פס החשמל', w / 2, h * 0.11, C.text, K.LABEL);
    for (i = 0; i < 4; i++) { var x = w * (0.14 + 0.24 * i), me = i === 2, on = !(me && cut); K.line(ctx, x, y + 4, x, h * 0.58, me && bad && !cut ? C.b : on ? C.you : C.line, me && bad && !cut ? 6 : 2.5); if (me && cut) H.rect(ctx, x - 7, h * 0.4, 14, 14, C.bg2, C.b); if (on) flow(ctx, x, y + 4, x, h * 0.58, me && bad ? 7 : 2, me && bad ? 2 : 0.8, t, me && bad ? C.b : C.you); H.round(ctx, x - w * 0.09, h * 0.58, w * 0.18, h * 0.2, 6, on ? C.c + '44' : C.line + '55', me && bad ? C.b : C.c, 2); }
    label(ctx, cut ? 'הצרכן התקול נותק, השאר ממשיכים' : bad ? 'קצר: זרם עצום' : 'ארבעה צרכנים על פס אחד', w / 2, h * 0.9, bad ? C.b : C.muted);
  }));
})();
