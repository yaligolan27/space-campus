/* Topic 2: how small a thing can be seen from 700 km. A real picture of a harbour (USDA NAIP, 2022), the spreading of light in an
   opening, the focal length, and the mirror that a detail asks for. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye, D = L.D, M0 = 330 / 720;      /* metres to a pixel of the harbour picture */

  /* =====================================================================================
     1. The size of a pixel on the ground.
     ===================================================================================== */
  var THINGS = [['רכב', 421, 281, 4.6, '#ff8d7a'], ['יאכטה', 618, 265, 21, '#8fd0ff'], ['בית', 145, 217, 14, '#f4c767']];
  function seen(n) { return n < 1 ? ['קטן מפיקסל אחד', 0] : n < 3.5 ? ['רק כתם', 1] : n < 9 ? ['אפשר לנחש מה זה', 2] : ['מזהים, ורואים פרטים', 3]; }
  var LIKE = [[0.62, 'צילום ממטוס'], [3.4, 'לוויין של Planet'], [5, 'הלוויין שלנו'], [10, 'Sentinel-2'], [30, 'Landsat 8']];
  Campus.sim('t2-pixel', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), p = 5, src = null, sheet = null, was = 0, W = 720, H = 480, big = null;
    var s = L.log(api, { label: 'פיקסל על הקרקע', min: 0.5, max: 30, value: 5, unit: 'מטר', format: function (v) { return E.n(v, v < 9.95 ? 1 : 0); }, onInput: function (v) { p = v; } });
    var say = L.say(api); api.note('נמל קטן בקליפורניה בצילום אוויר אמיתי (USDA NAIP, 2022). כאן מחשבים מה לוויין עם פיקסל גדול יותר היה מקבל. הגבול בין "כתם" ל"מזהים" הוא כלל אצבע.');
    api.onState(function (q) { if (q.p) { p = q.p; s.set(q.p); } });
    function make() {
      if (!src) { var r = E.read('see-harbor', function () { api.redraw(); }); if (!r) return false; src = [0, 1, 2].map(function (k) { var a = new Float32Array(W * H), i, v; for (i = 0; i < W * H; i++) { v = r.d[4 * i + k] / 255; a[i] = v * v; } return a; }); }
      if (was === p) return true; was = p; var k = Math.max(1, p / M0), c = src.map(function (a) { return k <= 1.05 ? { a: a, w: W, h: H } : E.coarse(a, W, H, k); }), n = c[0].w * c[0].h, i; sheet = E.sheet(c[0].w, c[0].h); for (i = 0; i < n; i++) { sheet.d[4 * i] = 255 * Math.sqrt(c[0].a[i]); sheet.d[4 * i + 1] = 255 * Math.sqrt(c[1].a[i]); sheet.d[4 * i + 2] = 255 * Math.sqrt(c[2].a[i]); } sheet.done(); big = k <= 1.05 ? 1 : k; return true;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.6), sm = G[2], A = G[0], R = G[1]; ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 8, h: cv.h }, W, H, 'fill', 0.86, 0.5); if (!make()) { E.wait(ctx, A, C); return; }
      var pw = sheet.w * big, ph = sheet.h * big; E.show(ctx, sheet.c, { x: P.x, y: P.y, w: pw * P.k, h: ph * P.k, box: P.box }, p < 1.2);
      var near = null; LIKE.forEach(function (q) { if (Math.abs(Math.log(q[0] / p)) < 0.13) near = q[1]; }); L.pill(ctx, 'פיקסל של ' + E.n(p, p < 9.95 ? 1 : 0) + ' מטר' + (near ? ', כמו ' + near : ''), P.box.x + P.box.w - 8, 18, C.you, { align: 'right', h: 22 }); L.bar(ctx, P.box.x + 14, P.box.y + P.box.h - 14, M0 / P.k, 70, '#FFFFFF');
      THINGS.forEach(function (t, i) {
        var q = Math.min(sm ? R.w / 3 - 14 : 112, sm ? R.h - 44 : (cv.h - 40) / 3 - 14), x = sm ? R.x + R.w - (i + 0.5) * R.w / 3 - q / 2 : R.x + R.w - q - 8, y = sm ? R.y + 6 : 10 + i * (cv.h - 12) / 3, r = t[3] / M0 * 0.95, n = t[3] / p, v = seen(n), col = [C.b, C.muted, C.you, C.c][v[1]];
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, q, q); ctx.clip(); ctx.imageSmoothingEnabled = p < 1.2; ctx.drawImage(sheet.c, x + q / 2 - t[1] * q / 2 / r, y + q / 2 - t[2] * q / 2 / r, pw * q / 2 / r, ph * q / 2 / r); ctx.restore(); L.rect(ctx, x, y, q, q, null, 'rgba(255,255,255,0.3)');
        var X = P.X(t[1]), Y = P.Y(t[2]); if (E.inside(P, X, Y)) { ctx.save(); ctx.strokeStyle = t[4]; ctx.lineWidth = 2; ctx.strokeRect(X - r * P.k * 0.7, Y - r * P.k * 0.7, r * P.k * 1.4, r * P.k * 1.4); ctx.restore(); L.pill(ctx, t[0], X, Y - r * P.k * 0.7 - 13, t[4], { h: 19, 'in': P.box }); }
        if (sm) { K.text(ctx, t[0] + ': ' + E.n(n, n < 9.95 ? 1 : 0), x + q / 2, y + q + 13, C.text, K.SMALL, 'center', true); K.text(ctx, ['נעלם', 'כתם', 'אולי', 'מזהים'][v[1]], x + q / 2, y + q + 28, col, K.SMALL, 'center', true); }
        else { K.text(ctx, t[0] + ', ' + E.n(t[3]) + ' מטר', x - 12, y + 18, C.text, K.LABEL, 'right', true); K.text(ctx, Campus.one(E.n(n, n < 9.95 ? 1 : 0) + ' פיקסלים לאורך'), x - 12, y + 42, C.muted, K.SMALL, 'right', true); K.text(ctx, v[0], x - 12, y + 64, col, K.SMALL, 'right', true); }
      });
      say('רכב באורך 4.6 מטר תופס <b>' + E.n(4.6 / p, 4.6 / p < 9.95 ? 1 : 0) + '</b> פיקסלים, ובית של 14 מטר תופס ' + E.n(14 / p, 14 / p < 9.95 ? 1 : 0) + '.');
    });
  });

  /* =====================================================================================
     2. Light spreads when it goes through an opening: two lamps on the ground.
     ===================================================================================== */
  function J1(x) { var a = Math.abs(x), y, z, r; if (a < 8) { y = x * x; r = x * (72362614232 + y * (-7895059235 + y * (242396853.1 + y * (-2972611.439 + y * (15704.4826 + y * -30.16036606))))) / (144725228442 + y * (2300535178 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))))); return r; } z = 8 / a; y = z * z; var q = a - 2.356194491; r = Math.sqrt(0.636619772 / a) * (Math.cos(q) * (1 + y * (0.00183105 + y * (-0.00003516396496 + y * 0.000002457520174))) - z * Math.sin(q) * (0.04687499995 + y * (-0.0002002690873 + y * 0.000008449199096))); return x < 0 ? -r : r; }
  var AI = null; function airy(x) { if (!AI) { AI = new Float32Array(4001); AI[0] = 1; for (var i = 1; i <= 4000; i++) { var t = i * 0.02, v = 2 * J1(t) / t; AI[i] = v * v; } } x = Math.abs(x) * 50; var j = Math.floor(x); return j >= 4000 ? 0 : AI[j] + (AI[j + 1] - AI[j]) * (x - j); }
  var LIGHT = { blue: [490, 'כחול', [0.42, 0.62, 1]], red: [655, 'אדום', [1, 0.45, 0.38]], nir: [842, 'תת-אדום קרוב', [0.78, 0.6, 1]] };
  Campus.sim('t2-airy', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), o = 0.2, c = 'red', d = 5, sheet = E.sheet(280, 90), was = '', RAN = 20, box = null, gr = null;
    var so = L.log(api, { label: 'פתח הטלסקופ', min: 0.05, max: 1, value: 0.2, unit: 'ס"מ', format: function (v) { return E.n(v * 100, 0); }, onInput: function (v) { o = v; } });
    var sd = api.slider({ label: 'מרחק בין המנורות', min: 1, max: 15, step: 0.5, value: 5, digits: 1, unit: 'מטר', onInput: function (v) { d = v; } }), cc = api.choice({ label: 'צבע', options: Object.keys(LIGHT).map(function (k) { return { value: k, label: LIGHT[k][1] }; }), value: 'red', onChange: function (v) { c = v; } });
    var say = L.say(api); api.note('שתי מנורות זהות על הקרקע, 700 ק"מ מהטלסקופ, בלי אוויר ובלי רעש. התמונה מחושבת מנוסחת העקיפה, והובהרה כדי שייראו גם הטבעות.');
    api.onState(function (q) { if (q.o) { o = q.o; so.set(q.o); } if (q.d) { d = q.d; sd.set(q.d); } if (q.c) { c = q.c; cc.set(q.c); } });
    api.grab(cv, [{ at: function () { return box ? [box.x + box.w * (0.5 + d / 2 / (2 * RAN)), box.y + box.h / 2] : null; }, set: function (x) { if (box) sd.set(K.clamp(Math.round(4 * RAN * ((x - box.x) / box.w - 0.5) * 2) / 2, 1, 15)); }, r: 26 }], { hint: 'גררו מנורה' });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), nm = LIGHT[c][0], rgb = LIGHT[c][2], k = Math.PI * o / (nm * 1e-9 * 700000), sp = E.spread(o, nm), i, j; ctx.clearRect(0, 0, cv.w, cv.h);
      box = sm ? { x: 0, y: 0, w: cv.w, h: cv.w * 90 / 280 } : { x: cv.w * 0.27, y: 0, w: cv.w * 0.73, h: cv.w * 0.73 * 90 / 280 }; var key = o + c + d; if (was !== key) { was = key; for (j = 0; j < 90; j++) for (i = 0; i < 280; i++) { var X = (i - 139.5) / 280 * 2 * RAN, Y = (j - 44.5) / 280 * 2 * RAN, v = airy(k * Math.hypot(X - d / 2, Y)) + airy(k * Math.hypot(X + d / 2, Y)); v = Math.pow(Math.min(1, v), 0.55); var q = 4 * (j * 280 + i), w = Math.max(0, v - 0.75) * 1.6; sheet.d[q] = 255 * Math.min(1, v * rgb[0] + w); sheet.d[q + 1] = 255 * Math.min(1, v * rgb[1] + w); sheet.d[q + 2] = 255 * Math.min(1, v * rgb[2] + w); } sheet.done(); }
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(sheet.c, box.x, box.y, box.w, box.h); ctx.restore(); var X0 = function (m) { return box.x + box.w * (0.5 + m / (2 * RAN)); }; K.line(ctx, X0(-d / 2), box.y + 10, X0(-d / 2), box.y + 22, '#FFFFFF', 2); K.line(ctx, X0(d / 2), box.y + 10, X0(d / 2), box.y + 22, '#FFFFFF', 2); L.bar(ctx, box.x + 14, box.y + box.h - 12, 2 * RAN / box.w, 60, '#FFFFFF');
      var top = box.h + (sm ? 4 : 10), P = gr = L.graph(ctx, { x: box.x, y: top, w: box.w, h: cv.h - top }, { x: [-RAN, RAN], y: [0, 1.45], xt: sm ? [-20, -10, 0, 10, 20] : [-20, -15, -10, -5, 0, 5, 10, 15, 20], fx: function (v) { return E.n(Math.abs(v)); }, xn: sm ? '' : 'מטרים על הקרקע', xu: 'מטר', yn: '', pad: sm ? [10, 8, 12, 20] : [0, 10, 12, 40] }, C), col = 'rgb(' + rgb.map(function (v) { return Math.round(v * 255); }).join(',') + ')';
      [-1, 1].forEach(function (s) { L.curve(ctx, L.trace(P, function (m) { return airy(k * (m - s * d / 2)); }, -RAN, RAN, 240), 'rgba(255,255,255,0.35)', 1.5, [4, 4]); }); var sum = L.trace(P, function (m) { return airy(k * (m - d / 2)) + airy(k * (m + d / 2)); }, -RAN, RAN, 300); L.area(ctx, sum, P.y1, 'rgba(255,255,255,0.05)'); L.curve(ctx, sum, col, 3);
      var mid = 2 * airy(k * d / 2), pk = airy(0) + airy(k * d), two = mid < 0.8 * pk, y = P.Y(Math.max(mid, pk)) - 12, yS = P.y1 - 12, x1 = P.X(d / 2), x2 = P.X(Math.min(RAN - 0.5, d / 2 + sp)); K.line(ctx, x1, yS, x2, yS, C.you, 2.5); K.line(ctx, x2, yS - 5, x2, yS + 5, C.you, 2); L.pill(ctx, 'מריחה: ' + E.n(sp, 1) + ' מטר', (x1 + x2) / 2, yS - 15, C.you, { h: 19, 'in': { x: box.x, y: 0, w: box.w, h: cv.h } });
      L.pill(ctx, two ? 'רואים שתי מנורות' : 'רואים מנורה אחת', box.x + box.w - 8, box.y + 18, two ? C.c : C.b, { align: 'right', h: 22 });
      if (!sm) { var cx = cv.w * 0.13, cy = cv.h * 0.42, mx = Math.min(cv.w * 0.115, cv.h * 0.3), r = mx * Math.sqrt(o); ctx.save(); var g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.4, r * 0.1, cx, cy, r); g.addColorStop(0, '#dfeaf7'); g.addColorStop(1, '#55708f'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.restore(); K.ring(ctx, cx, cy, r, 'rgba(255,255,255,0.7)', 1.5); K.text(ctx, 'המראה של הטלסקופ', cx, cy - mx - 16, C.muted, K.SMALL, 'center', true); K.text(ctx, E.n(o * 100, 0) + ' ס"מ', cx, cy + mx + 18, C.text, K.LABEL, 'center', true); K.text(ctx, 'אור ' + LIGHT[c][1], cx, cy + mx + 42, col, K.SMALL, 'center', true); }
      say('האור של כל מנורה נמרח על <b>' + E.n(sp, 1) + '</b> מטר לכל צד. המנורות במרחק ' + E.n(d, 1) + ' מטר, ורואים ' + (two ? 'שתיים.' : 'אחת בלבד.'));
    });
  });

  /* =====================================================================================
     3. The focal length: a telescope that folds the way of the light, what one pixel gets of a pier, and the strip that the whole row
        sees. The telescope is cut open and lies on its side, x of the scene is its axis and the Earth is at +x; its own parts are built
        about z. The strip lies on a picture of the bay around the harbour of step 1, from the same day (tools/figures3d/photos.py bay).
     ===================================================================================== */
  /* a profile of [radius, height] points turned about z from the angle a0 to a1 */
  function arc(pts, a0, a1, n) {
    var o = [], k, j; function put(p, q, t, u, v) { var l = Math.hypot(q[0], q[1]), c = Math.cos(t), s = Math.sin(t); o.push(p[0] * c, p[0] * s, p[1], q[1] / l * c, q[1] / l * s, -q[0] / l, u, v); }
    for (k = 0; k < pts.length - 1; k++) for (j = 0; j < n; j++) { var a = pts[k], b = pts[k + 1], q = [b[0] - a[0], b[1] - a[1]], t = a0 + (a1 - a0) * j / n, w = a0 + (a1 - a0) * (j + 1) / n; put(a, q, t, j / n, 0); put(a, q, w, (j + 1) / n, 0); put(b, q, w, (j + 1) / n, 1); put(a, q, t, j / n, 0); put(b, q, w, (j + 1) / n, 1); put(b, q, t, j / n, 1); }
    return o;
  }
  /* the face of a mirror: height = radius squared, with a hole of the radius r0 */
  function bowl(r0, n, m) {
    var o = [], i, j; function put(i, j) { var r = r0 + (1 - r0) * i / m, t = 2 * Math.PI * j / n, x = r * Math.cos(t), y = r * Math.sin(t), l = Math.sqrt(1 + 4 * r * r); o.push(x, y, r * r, -2 * x / l, -2 * y / l, 1 / l, i / m, j / n); }
    for (i = 0; i < m; i++) for (j = 0; j < n; j++) [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]].forEach(function (q) { put(i + q[0], j + q[1]); }); return o;
  }
  var OPEN = [-31 * D, 183 * D], WALL = 0.955;      /* the part of the tube that was left standing, on the far side */
  S.shape('tel-out', function () { return arc([[1, 0], [1, 1]], OPEN[0], OPEN[1], 56); }); S.shape('tel-in', function () { return arc([[WALL, 0], [WALL, 1]], OPEN[0], OPEN[1], 56); });
  S.shape('tel-cut', function () { var o = arc([[WALL, 1], [1, 1]], OPEN[0], OPEN[1], 56).concat(arc([[WALL, 0], [1, 0]], OPEN[0], OPEN[1], 56)); OPEN.forEach(function (a) { var c = Math.cos(a), s = Math.sin(a); [[WALL, 0], [1, 0], [1, 1], [WALL, 0], [1, 1], [WALL, 1]].forEach(function (p) { o.push(p[0] * c, p[0] * s, p[1], -s, c, 0, 0, 0); }); }); return o; });
  S.shape('tel-rib', function () { return arc([[0.9, 0], [WALL, 0], [WALL, 1], [0.9, 1], [0.9, 0]], OPEN[0], OPEN[1], 56); });
  S.shape('tel-disc', function () { return arc([[0.001, 0], [1, 0], [1, 1], [0.001, 1]], 0, 2 * Math.PI, 72); }); S.shape('tel-hoop', function () { return arc([[0.93, 0], [1, 0], [1, 1], [0.93, 1], [0.93, 0]], 0, 2 * Math.PI, 72); });
  S.shape('tel-glass', function () { return arc([[0.34, 1], [0.34, 0], [1, 0], [1, 1]], 0, 2 * Math.PI, 72); }); S.shape('tel-bowl', function () { return bowl(0.35, 72, 10); }); S.shape('tel-cap', function () { return bowl(0, 48, 8); });
  Campus.sim('t2-focus', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), f = 0.91, w = 6.5, t = 0, F1 = 0.3, R1 = 0.1, B = 0.09, PIER = { x: 440, y: 190, w: 240, h: 150, cx: 112, cy: 76 }, soft = null, sheet = null, was = 0, real = null;
    var sf = L.log(api, { label: 'אורך מוקד', min: 0.3, max: 6, value: 0.91, unit: 'מטר', format: function (v) { return K.fmt(v, 2); }, onInput: function (v) { f = v; } }), sw = api.slider({ label: 'פיקסל בגלאי', min: 3, max: 15, step: 0.5, value: 6.5, digits: 1, unit: 'מיקרון', onInput: function (v) { w = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: -69, pitch: 13, dist: 1.6, at: [0.133, 0, 0], upz: 1, min: -30, max: 50 }); api.note('טלסקופ עם מראה של 20 ס"מ, כמו בלוויין שלנו, פתוח מצידו כדי שיראו את דרך האור. המפרץ צולם מלוויינים של NASA והנמל ממטוס, שניהם ב-19 במאי 2022. מה שהפיקסלים מקבלים מהנמל מחושב כאן.');
    api.onState(function (q) { if (q.f) { f = q.f; sf.set(q.f); } if (q.w) { w = q.w; sw.set(q.w); } });
    L.alive(api, function (dt) { t += dt; });
    /* the pier as the telescope records it: the mirror smears it, and every pixel takes the average of its own square */
    function record(p) {
      if (!soft) { var r = E.read('see-harbor', function () { api.redraw(); }); if (!r) return false; real = r.im; soft = [0, 1, 2].map(function (k) { var a = new Float32Array(PIER.w * PIER.h), i, j, v; for (j = 0; j < PIER.h; j++) for (i = 0; i < PIER.w; i++) { v = r.d[4 * ((j + PIER.y) * r.w + i + PIER.x) + k] / 255; a[j * PIER.w + i] = v * v; } return E.soft(a, PIER.w, PIER.h, 1.02 / M0); }); }
      if (was === p) return true; was = p; var c = soft.map(function (a) { return p <= 1 ? { a: a, w: PIER.w, h: PIER.h } : E.coarse(a, PIER.w, PIER.h, p); }); sheet = E.fill(E.sheet(c[0].w, c[0].h), function (i, o) { o[0] = Math.sqrt(c[0].a[i]); o[1] = Math.sqrt(c[1].a[i]); o[2] = Math.sqrt(c[2].a[i]); }); return true;
    }
    function telescope(ctx, A, d, r2, cam, sm) {
      var flat = S.turn([0, 1, 0], 90), sky = S.shot('sky-orbit', function () { api.redraw(); }), end = d + 0.04, row = Math.min(0.19, 12000 * w * 1e-6), key = [d.toFixed(4), row.toFixed(3), cam.eye.map(function (v) { return v.toFixed(3); }).join(), !!sky], k; if (!sky) ctx.canvas.waits = true;
      function layer(name, list) { L.keep(ctx, name, A, key, function (x) { S.draw(x, { cam: cam, items: S.move(list.map(function (q) { return Object.assign({ m: q[0], M: S.mat(q[1], q[3] && q[3].q, q[2]), sz: q[2] }, q[3]); }), null, flat), sun: [0.5, -0.62, 0.62], earth: [1, 0, 0], shine: 0.5, amb: 0.3, shadow: 0.3, around: [0.1, 0, 0] }); }); }
      var MIRROR = { k: 12, pic: 'sky-orbit', pu: [0, -1, 0], pv: [0, 0, -1], c: '#dbe6f2', metal: 0.9, r: 0.1 }, back = [
        ['tel-out', [0, 0, -B - 0.01], [0.112, 0.112, end + B + 0.01], { c: '#3a414c', metal: 0.4, r: 0.4 }], ['tel-in', [0, 0, -B - 0.01], [0.112, 0.112, end + B + 0.01], { c: '#0b0d11', r: 0.75 }], ['tel-cut', [0, 0, -B - 0.01], [0.112, 0.112, end + B + 0.01], { c: '#cdd6e0', metal: 0.35, r: 0.45 }],
        ['tel-disc', [0, 0, -B - 0.012], [0.112, 0.112, 0.004], { c: '#12151b', r: 0.7 }], ['box', [0, 0, -B - 0.005], [row * 1.12, 0.034, 0.006], { c: '#a9b3bf', metal: 0.7, r: 0.35 }], ['box', [0, 0, -B - 0.001], [row * 1.05, 0.02, 0.003], { c: '#2c2438', r: 0.4 }], ['box', [0, 0, -B + 0.001], [row, 0.008, 0.002], { c: '#5fb0ff', e: '#3f9bff', ek: 0.7, r: 0.2 }]];
      for (k = 0; k < 3; k++) back.push(['tel-rib', [0, 0, 0.03 + (d - 0.03) * (k + 0.5) / 3], [0.112, 0.112, 0.0022], { c: '#1d222b', r: 0.7 }]);
      layer('tel-back', back); return function () {
        layer('tel-mirror', [['tel-disc', [0, 0, -0.027], [0.107, 0.107, 0.005], { c: '#454d59', metal: 0.5, r: 0.4 }], ['tel-glass', [0, 0, -0.021], [0.102, 0.102, 0.0293], { c: '#a8c0cf', r: 0.25, metal: 0.1 }], ['tel-bowl', [0, 0, 0], [0.1, 0.1, 0.00833], MIRROR]]);
        return function () {
          var front = [['tel-hoop', [0, 0, d + 0.003], [0.112, 0.112, 0.013], { c: '#b9c2cd', metal: 0.8, r: 0.3 }], ['tel-disc', [0, 0, d + 0.001], [r2 + 0.004, r2 + 0.004, 0.017], { c: '#4d5663', metal: 0.5, r: 0.35 }], ['tel-cap', [0, 0, d], [r2, r2, -r2 * r2 / 0.577], MIRROR]];
          for (k = 0; k < 4; k++) { var a = (45 + 90 * k) * D, m = (r2 + 0.106) / 2; front.push(['box', [m * Math.cos(a), m * Math.sin(a), d + 0.0095], [0.106 - r2, 0.0018, 0.011], { q: S.turn([0, 0, 1], 45 + 90 * k), c: '#8f99a6', metal: 0.7, r: 0.35 }]); }
          layer('tel-front', front);
        };
      };
    }
    api.onDraw(function () {
      var ctx = cv.ctx, W = cv.w, H = cv.h, sm = !cv.low && (L.small(cv) || W / H < 1.1), A = sm ? { x: 0, y: 0, w: W, h: Math.round(H * 0.45) } : { x: 0, y: 0, w: Math.round(W * 0.47), h: H }, R = sm ? { x: 0, y: A.h, w: W, h: H - A.h } : { x: A.w + 10, y: 0, w: W - A.w - 10, h: H }, gap = 10, top = 22, up = !sm && R.h / R.w > 0.95, pw = up ? R.w : (R.w - gap) / 2, ph = up ? (R.h - 2 * top) / 2 : Math.min(R.h - top, pw * 1.5), y0 = up || sm ? R.y : R.y + (R.h - top - ph) / 2;
      var P = { x: up ? R.x : R.x + pw + gap, y: y0 + top, w: pw, h: ph }, Q = { x: R.x, y: up ? P.y + ph + top : P.y, w: pw, h: ph }, d = K.clamp((f - B) / (1 + f / F1), 0.06, 0.285), r2 = Math.max(0.012, R1 * (F1 - d) / F1), gp = 700000 * w * 1e-6 / f, wide = gp * 12000 / 1000, sp = E.spread(0.2, 665), few = gp < sp * 0.7; ctx.clearRect(0, 0, W, H);
      /* the telescope and the light in it */
      var hh = Math.max(0.164, 0.27 * A.h / A.w), cam = view(A, { fit: A.w / A.h, fov: 2 * Math.atan(hh / 1.6) / D, at: [0.133, 0, 0.008] }), flat = A.w * hh / A.h > 0.33, long = d + B + 0.05, r0 = Math.max(r2 + 0.006, 0.036), r1 = 0.094, one = r2 / R1, X1 = 0.133 + A.w * hh / A.h / 0.93 * 0.98, gold = C.you.slice(0, 7);
      function at(x, z) { return cam.at([x, 0, z]); }
      function dish(r) { return r * r / 4 / F1; }
      function fade(a) { var g = ctx.createLinearGradient(at(X1, 0)[0], 0, at(X1 - 0.12, 0)[0], 0); g.addColorStop(0, gold + '00'); g.addColorStop(1, gold + a); return g; }
      function way(pts) { ctx.beginPath(); pts.forEach(function (q, i) { var p = at(q[0], q[1]); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); }
      /* the way of one ray that comes in at the height r: from the Earth to the mirror, to the second mirror, to the cells. part 1 = up to the hole of the mirror, part 0 = behind it */
      function ray(r, part) { var u = r * one / (1 + d / B) / 1, m = [0, u]; return part ? [[X1, r], [dish(r), r], [d, r * one], m] : [m, [-B, 0]]; }
      function light(part) {
        [1, -1].forEach(function (v) {
          var a = ray(v * r0, part), b = ray(v * r1, part), i; for (i = 0; i < a.length - 1; i++) { ctx.fillStyle = part && !i ? fade('2e') : gold + '3a'; way([a[i], b[i], b[i + 1], a[i + 1]]); ctx.fill(); }
          [a, b].forEach(function (p, e) { ctx.lineWidth = 1.2; for (i = 0; i < p.length - 1; i++) { ctx.strokeStyle = part && !i ? fade('b8') : gold + 'b8'; way([p[i], p[i + 1]]); ctx.stroke(); } });
          [r0, r1].forEach(function (r, e) {
            var all = ray(v * r, 1).concat([[-B, 0]]), len = [], sum = 0, n; for (i = 0; i < 4; i++) { len.push(Math.hypot(all[i + 1][0] - all[i][0], all[i + 1][1] - all[i][1])); sum += len[i]; }
            if (L.STILL) { if (part && e) { var p = at(d + 0.16, v * r), q = at(d + 0.12, v * r); K.arrow(ctx, p[0], p[1], q[0], q[1], C.you, 1.5); } return; }
            for (n = 0; n < 5; n++) { var g = ((t * 0.16 / sum + n / 5 + e * 0.1) % 1) * sum; for (i = 0; i < 3 && g > len[i]; i++) g -= len[i]; if ((i === 3) === !!part) continue; g /= len[i]; var o = at(all[i][0] + (all[i + 1][0] - all[i][0]) * g, all[i][1] + (all[i + 1][1] - all[i][1]) * g); if (i || g > 0.12) K.dot(ctx, o[0], o[1], 2.2, C.you); }
          });
        });
      }
      var next = telescope(ctx, A, d, r2, cam, sm); light(0); next = next(); light(1); next();
      function name(s, p, x, y, al, c) { K.line(ctx, p[0], p[1], x + (al === 'right' ? 4 : al === 'left' ? -4 : 0), y + (al === 'center' ? y > p[1] ? -9 : 9 : 0), C.muted, 1); K.text(ctx, s, x, y, c || C.text, K.SMALL, al, true); }
      var m0 = at(0, 0.112), low = at(0.05, -0.135)[1], x0 = at(-B - 0.01, 0)[0], x1 = at(d + 0.04, 0)[0], ce = at(-B, 0), yl = low + (flat ? 8 : 34);
      K.text(ctx, 'מראה', at(0.004, 0)[0], m0[1] - 13, C.text, K.SMALL, 'center', true); K.text(ctx, 'אור מכדור הארץ', A.x + A.w - 4, (flat ? at(X1 - 0.04, r1)[1] : at(d + 0.04, 0.112)[1]) - 13, C.you, K.SMALL, 'right', true);
      if (flat) { name('גלאים', [ce[0] - 3, ce[1]], cam.at([-B - 0.012, -0.112, 0])[0] - 10, ce[1], 'right', C.a); K.text(ctx, 'מראה שנייה', x1 + 14, at(d, 0)[1], C.text, K.SMALL, 'left', true); } else { name('גלאים', at(-B, -Math.min(0.095, 6000 * w * 1e-6)), ce[0], low + 10, 'center', C.a); name('מראה שנייה', at(d + 0.01, -r2), at(d + 0.01, 0)[0], low + 10, 'center'); }
      K.line(ctx, x0, yl, x1, yl, C.muted, 1.5); K.line(ctx, x0, yl - 4, x0, yl + 4, C.muted, 1.5); K.line(ctx, x1, yl - 4, x1, yl + 4, C.muted, 1.5); L.pill(ctx, E.n(long * 100, 0) + ' ס"מ', (x0 + x1) / 2, yl, C.text, { h: 18, bg: C.bg });
      /* the pier, as it is recorded */
      var k = Math.sqrt(P.w * P.h) / 45 * M0, n = gp / M0; if (!record(n)) E.wait(ctx, P, C); else L.keep(ctx, 'pier', P, [n.toFixed(4)], function (x) {
        var X = P.x + P.w / 2 - PIER.cx * k, Y = P.y + P.h / 2 - PIER.cy * k, s = n <= 1 ? 1 : n; x.save(); x.beginPath(); x.rect(P.x, P.y, P.w, P.h); x.clip(); x.imageSmoothingQuality = 'high'; x.drawImage(real, PIER.x, PIER.y, PIER.w, PIER.h, X, Y, PIER.w * k, PIER.h * k); x.beginPath(); x.rect(P.x, P.y, P.w / 2, P.h); x.clip(); x.imageSmoothingEnabled = n <= 1; x.drawImage(sheet.c, X, Y, sheet.w * s * k, sheet.h * s * k); x.restore(); K.line(x, P.x + P.w / 2, P.y, P.x + P.w / 2, P.y + P.h, '#FFFFFF', 1.5);
      }, 'map');
      var u = PIER.cx - P.w / 4 / k, cx = P.x + P.w / 2 + ((Math.floor(u / n) + 0.5) * n - PIER.cx) * k, cy = P.y + P.h / 2 + ((Math.floor(PIER.cy / n) + 0.5) * n - PIER.cy) * k, h = n * k / 2; ctx.save(); ctx.beginPath(); ctx.rect(P.x, P.y, P.w / 2 - 1, P.h); ctx.clip(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(6,11,20,0.6)'; ctx.strokeRect(cx - h, cy - h, 2 * h, 2 * h); ctx.lineWidth = 2; ctx.strokeStyle = C.c; ctx.strokeRect(cx - h, cy - h, 2 * h, 2 * h); K.ring(ctx, cx, cy, sp / 2 / M0 * k, 'rgba(6,11,20,0.6)', 4); K.ring(ctx, cx, cy, sp / 2 / M0 * k, C.b, 2); ctx.restore();
      /* the strip */
      var bay = S.shot('see-bay', function () { api.redraw(); }), q = Math.max(Q.w / 130, Q.h / 158), half = Math.min(wide * q / 2, Q.w / 2), mx = Q.x + Q.w / 2, my = Q.y + Q.h / 2; if (!bay) E.wait(ctx, Q, C); else {
        L.keep(ctx, 'strip', Q, [half.toFixed(1)], function (x) { var e = 160 * q; x.save(); x.beginPath(); x.rect(Q.x, Q.y, Q.w, Q.h); x.clip(); x.imageSmoothingQuality = 'high'; x.drawImage(bay, mx - e / 2, my - e / 2, e, e); x.fillStyle = 'rgba(5,9,17,0.62)'; x.fillRect(Q.x, Q.y, mx - half - Q.x, Q.h); x.fillRect(mx + half, Q.y, Q.w, Q.h); x.restore(); }, 'map');
        var go = L.STILL ? 0.4 : (t * E.V * q / Q.h) % 1, ly = Q.y + 3 + (Q.h - 6) * go; K.line(ctx, mx - half, ly, mx + half, ly, C.c, 3); K.ring(ctx, mx, my, 5, '#FFFFFF', 2); K.text(ctx, 'הנמל', mx - 11, my + 9, '#FFFFFF', K.SMALL, 'right', true);
      }
      K.text(ctx, 'פיקסל: ' + E.n(gp, 1) + ' מטר', P.x + P.w / 2, P.y - top / 2, C.c, K.LABEL, 'center', true); K.text(ctx, 'רוחב השורה: ' + E.n(wide, 0) + ' ק"מ', Q.x + Q.w / 2, Q.y - top / 2, C.c, K.LABEL, 'center', true); L.pill(ctx, 'מריחה: ' + E.n(sp, 1) + ' מטר', P.x + P.w / 2, P.y + P.h - 14, C.b, { h: 20, 'in': P });
      say('פיקסל אחד מכסה <b>' + E.n(gp, 1) + '</b> מטר על הקרקע, והשורה כולה רוחבה <b>' + E.n(wide, 0) + '</b> ק"מ.' + (few ? ' המריחה של המראה גדולה יותר, ולכן כמעט לא נוספים פרטים.' : ''));
    });
  });

  /* =====================================================================================
     4. The mirror that a detail asks for.
     ===================================================================================== */
  var KNOWN = [[0.2, 'הלוויין שלנו'], [1.1, 'WorldView-3'], [2.4, 'האבל'], [6.5, 'ג\'יימס ווב']];
  var WHAT = [[4.6, 'רכב שלם'], [1.6, 'קו חניה, שולחן'], [0.5, 'כתפיים של אדם'], [0.12, 'כדור, כף יד'], [0.03, 'אות בלוחית רישוי']];
  Campus.sim('t2-limit', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), d = 1, zoom = 2.6;
    var s = L.log(api, { label: 'הפרט הקטן ביותר', min: 0.02, max: 5, value: 1, format: function (v) { return v >= 0.995 ? E.n(v, 1) + ' מטר' : E.n(v * 100, v < 0.0995 ? 1 : 0) + ' ס"מ'; }, onInput: function (v) { d = v; } });
    var say = L.say(api); api.note('המראה מחושבת לאור ירוק (550 ננומטר), מגובה 700 ק"מ, בלי אוויר. קוטרי המראות של הלוויינים האמיתיים לפי הפרסומים של NASA ו-Maxar. המראות מצוירות פשוט: עגולות עם חור באמצע, ומראת ג\'יימס ווב מ-18 משושים.');
    api.onState(function (q) { if (q.d) { d = q.d; s.set(q.d); } });
    S.onPhotos(function () { api.redraw(); }); function shot(n) { return S.shot(n, function () { api.redraw(); }); }
    function need() { return 1.22 * 550e-9 * 700000 / d; }
    function size(v) { return v < 0.995 ? E.n(v * 100, 0) + ' ס"מ' : E.n(v, 1) + ' מטר'; }
    /* one line on the floor, from the left: the mirror that is asked for, an astronaut, and mirrors that are in space. half = half of the room that each takes */
    function row(k) {
      var sm = L.small(cv), m = need(), x = sm ? 8 : 16, out = [{ w: m, n: 'המראה הדרושה', on: true }, { w: 1.08, n: 'אסטרונאוט', suit: true }].concat(KNOWN.map(function (q) { return { w: q[0], n: sm && q[0] === 1.1 ? 'WV-3' : q[1], webb: q[0] > 6 }; }));
      out.forEach(function (q) { q.r = q.w * k / 2; if (q.on && L.wide(cv.ctx, q.n, K.SMALL) > 2 * q.r + (sm ? 8 : 60)) q.n = 'דרושה'; q.see = q.on || q.suit ? 1 : K.clamp((2 * q.r - 4) / 4, 0, 1); q.t = size(q.w); q.half = Math.max(q.r, L.wide(cv.ctx, q.n, K.SMALL) / 2 + 2, q.suit ? 0 : L.wide(cv.ctx, q.t, K.SMALL) / 2 + 1) * q.see; q.x = x + q.half; x += 2 * q.half + (sm ? 6 : 14) * q.see; q.end = x; });
      var free = Math.min(60, (cv.w - x) / 5), i = 0; if (free > 0) out.forEach(function (q) { q.x += free * i; i += q.see; }); return out;
    }
    function room() { var sm = L.small(cv); return cv.h - (sm ? 30 : 38) - (sm ? 40 : 48); }
    /* how many metres stand from the floor to the top. A mirror that is close to Webb's, or larger, is seen beside all of Webb's */
    function high() {
      var h = room(), m = need(), a = Math.max(L.small(cv) ? 3.4 : 2.6, m * 1.32), t = K.clamp(Math.log(m / 1.1) / Math.log(1.7), 0, 1), b = a, i; if (t > 0) for (i = 0; i < 60 && row(h / b)[5].end > cv.w; i++) b *= 1.03; return a * Math.pow(b / a, t);
    }
    L.alive(api, function (dt) { var z = high(); if (Math.abs(z / zoom - 1) < 0.004) { if (zoom === z) return false; zoom = z; return; } zoom *= Math.pow(z / zoom, Math.min(1, dt * 5)); });
    api.onDraw(function () {
      if (L.STILL) zoom = high(); var ctx = cv.ctx, W = cv.w, sm = L.small(cv), low = cv.low, m = need(), base = cv.h - (sm ? 30 : 38), k = room() / zoom, col = m <= 1.2 ? C.c : m <= 6.6 ? C.you : C.b, round = shot('mirror-round'), webb = shot('mirror-webb'), suit = shot('suit-standing'); ctx.clearRect(0, 0, W, cv.h); if (!round || !webb || !suit) ctx.canvas.waits = true;
      var fl = ctx.createLinearGradient(0, base, 0, cv.h); fl.addColorStop(0, 'rgba(140,170,215,0.20)'); fl.addColorStop(1, 'rgba(140,170,215,0)'); ctx.fillStyle = fl; ctx.fillRect(0, base, W, cv.h - base); K.line(ctx, 0, base, W, base, C.line, 1.5); ctx.imageSmoothingQuality = 'high';
      function word(t, x, y, c, a) { var h = L.wide(ctx, t, K.SMALL) / 2; if (a <= 0 || x + h * 0.6 > W) return; ctx.globalAlpha = a; K.text(ctx, t, Math.min(x, W - h - 3), y, c, K.SMALL, 'center', true); ctx.globalAlpha = 1; }
      row(k).forEach(function (q) {
        var X = q.x, r = q.r, see = q.see * K.clamp(((W - X + r) / (2 * r) - 0.08) / 0.14, 0, 1), say_ = K.clamp((see - 0.7) / 0.3, 0, 1), top = base - 2 * r - 10, e; if (see <= 0 || X - Math.max(r, q.half) > W) return;
        ctx.globalAlpha = see; ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.beginPath(); ctx.ellipse(X, base + 1, r * (q.suit ? 0.8 : 0.55), Math.max(1.5, Math.min(7, r * 0.06)), 0, 0, 7); ctx.fill();
        if (q.suit) { if (suit) { e = 2.1 * k; ctx.drawImage(suit, X - e * suit.width / suit.height / 2, base + 0.042 * k - e, e * suit.width / suit.height, e); } }
        else if (q.webb) { if (webb) { e = 6.72 * k; ctx.drawImage(webb, X - e / 2, base - 3.33 * k - e / 2, e, e); } }
        else if (round) { e = Math.max(3, 2.02 * r); ctx.drawImage(round, X - e / 2, base - r - e / 2, e, e); }
        ctx.globalAlpha = 1; word(q.n, X, base + 15, q.on ? col : C.muted, say_); if (q.suit) return;
        if (q.on) { K.ring(ctx, X, base - r, r + 1, col, 3); L.pill(ctx, q.t, X, Math.max(low ? 14 : 44, base - 2 * r - 16), col, { h: 22, 'in': { x: 0, y: 0, w: W, h: cv.h } }); }
        else if (top > 12) word(q.t, X, top, C.text, say_); else if (X + 24 < W) L.pill(ctx, q.t, X, 14, C.text, { h: 20 });
      });
      var w = WHAT[0][1], b = 1e9; WHAT.forEach(function (q) { var z = Math.abs(Math.log(q[0] / d)); if (z < b) { b = z; w = q[1]; } }); L.pill(ctx, 'בגודל כזה: ' + w, 8, 15, C.text, { align: 'left', h: 22 });
      say('כדי להפריד פרט של ' + (d >= 0.995 ? E.n(d, 1) + ' מטר' : E.n(d * 100, d < 0.0995 ? 1 : 0) + ' ס"מ') + ' מגובה 700 ק"מ צריך מראה בקוטר <b>' + E.n(m, m < 0.995 ? 2 : 1) + '</b> מטר.');
    });
  });
})();
