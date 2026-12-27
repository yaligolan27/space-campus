/* The small pictures of the glossary of this chapter. They are made of the same real things as the demonstrations of its topics: our satellite, the farm in Kansas seen from above, the stars of the catalogue and the
   photographed Earth. Each picture says one thing in one line, and it says it already at its first moment: who asked for less motion sees only that one.
   Names are g-*, and every glossary entry names its picture in "viz". Needs sims/00-scene.js, 00-sky.js, 00-tools.js, and the folding wings of topic-02.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, D = L.D, X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], O = [0, 0, 0];
  /* Words on the page: T. Words on a photograph, with a dark rim: word. A story that is told again and again, and its turn on the page: lap, gone (all in 00-tools.js) */
  var pic = L.pic, lap = L.lap, gone = L.gone, word = L.word, T = L.label;
  function foot(ctx, w, h, s, c) { T(ctx, s, w / 2, h - 11, c); }
  /* our satellite, turned by q */
  function sat(q, o) { return S.move(S.sat(o || { wing: -40 }), O, q); }
  /* an arrow in space and its name at the end */
  function arrow3(ctx, cam, a, b, c, w, s) { S.arrow(ctx, cam, a, b, c, w || 3); if (s) { var e = cam.at(b); T(ctx, s, e[0], e[1] + (e[1] < cam.at(a)[1] ? -11 : 13), c); } }
  /* the farm from above fills the picture, mpp metres to a pixel, with the point (e, n) in its middle (metres from the farm house); fn draws on it */
  function farm(ctx, w, h, e, n, mpp, fn) { var r = { x: 0, y: 0, w: w, h: h }; L.inside(ctx, r, function () { L.ground(ctx, r, e, n, mpp); fn(); }); }
  /* The same place in the box r, smeared: the photograph lies on every place it passed while the shutter was open. way(u) gives that place, in pixels, for u from 0 to 1; N: how many places. */
  function smeared(ctx, r, e, n, mpp, way, N) {
    var m = 40, z = Math.min(2, Math.max(1, ctx.getTransform().a)), W = r.w + 2 * m, H = r.h + 2 * m, key = [W, H, z, e, n, mpp, !!S.shot('farm-1km')].join(), p = ctx.canvas.wide || (ctx.canvas.wide = { c: document.createElement('canvas') });
    if (p.key !== key) { p.key = key; p.c.width = Math.ceil(W * z); p.c.height = Math.ceil(H * z); p.c.ground = 'map'; var g = p.c.getContext('2d'); g.scale(z, z); L.ground(g, { x: 0, y: 0, w: W, h: H }, e, n, mpp); }
    L.inside(ctx, r, function () { for (var k = 0; k < N; k++) { var d = way(N > 1 ? k / (N - 1) : 0.5); ctx.globalAlpha = 1 / (k + 1); ctx.drawImage(p.c, r.x + d[0] - m, r.y + d[1] - m, W, H); } });
  }
  /* one place, photographed twice: over the line sharp, under it with what the camera did meanwhile */
  function twice(good, bad, way, N) {
    return pic(0.8, function (ctx, w, h, t, C) {
      var q = (h - 6) / 2; ctx.canvas.ground = null;
      smeared(ctx, { x: 0, y: 0, w: w, h: q }, 24, -6, 0.8, function () { return [0, 0]; }, 1); smeared(ctx, { x: 0, y: q + 6, w: w, h: q }, 24, -6, 0.8, function (u) { return way(u, t); }, N);
      word(ctx, w, good, w / 2, q - 14, C.c, K.LABEL); word(ctx, w, bad, w / 2, h - 14, C.d, K.LABEL);
    });
  }
  /* A mark on a photograph: a ring with a point is a place that was chosen, a ring with a cross is where the camera looks. */
  function mark(ctx, x, y, col, cross) {
    L.rim(ctx, 4, function () { K.ring(ctx, x, y, 9, col, 2.4); if (!cross) { K.dot(ctx, x, y, 2.8, col); return; } [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { K.line(ctx, x + 4 * d[0], y + 4 * d[1], x + 15 * d[0], y + 15 * d[1], col, 2.2); }); });
  }
  /* a line between two marks that ends at their rings */
  function between(ctx, a, b, col) { var l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l; if (l > 28) L.rim(ctx, 4, function () { K.line(ctx, a[0] + 12 * ux, a[1] + 12 * uy, b[0] - 12 * ux, b[1] - 12 * uy, col, 2.4, [5, 4]); }); }
  /* a body from a to b, r thick */
  function bar(a, b, r, c, o) { var d = S.add(b, a, -1); return Object.assign({ m: 'rod', M: S.mat(S.scale(S.add(a, b), 0.5), S.toZ(d), [r, r, S.len(d)]), c: c, metal: 0.4, r: 0.5 }, o); }
  /* one line of words in several colours, read from right to left: [[word, colour], …] */
  function line(ctx, w, y, parts) { var f = K.LABEL, W = parts.map(function (p) { return L.wide(ctx, p[0], f); }), x = w / 2 + W.reduce(function (a, b) { return a + b + 6; }, -6) / 2; parts.forEach(function (p, i) { K.text(ctx, p[0], x, y, p[1], f, 'right', true); x -= W[i] + 6; }); }
  /* a curve over the width x0..x1 whose height is f(share of the way), drawn up to the share u; gives its last point */
  function trace(ctx, x0, x1, f, u, c, k, dash) { var p = [], i, n = Math.max(1, Math.round(110 * u)); for (i = 0; i <= n; i++) p.push([x0 + (x1 - x0) * i / 110, f(i / 110)]); L.curve(ctx, p, c, k || 2.4, dash); return p[n]; }

  /* ---- topic 1: which way the satellite looks, its three axes, and how well it looks there ---- */
  Campus.gloss('g-attitude', pic(0.62, function (ctx, w, h, t, C) {                 // it stays in its place and looks another way
    var q = S.mul(S.turn(Y, 24 * Math.sin(t * 0.9 + 0.5)), S.turn(X, 30 * Math.sin(t * 0.6 + 0.7))), cam = L.scene(ctx, w, h - 20, sat(q), { dist: 7.2, at: [0, 0, 0.45] });
    arrow3(ctx, cam, S.apply(q, [0, 0, 1]), S.apply(q, [0, 0, 2.1]), C.c, 3); foot(ctx, w, h, 'אותו מקום, כיוון אחר', C.text);
  }));
  Campus.gloss('g-center', pic(0.62, function (ctx, w, h, t, C) {                   // inside the glass body: the point about which all the mass is balanced
    var cam = L.scene(ctx, w, h - 20, S.sat({ wing: 0, open: 1, dim: 0.5 }), { dist: 6.2, yaw: 40 + t * 14 }), p = cam.at(O);
    K.ring(ctx, p[0], p[1], 9 + 3 * Math.sin(t * 3), C.you, 2); K.dot(ctx, p[0], p[1], 5, C.you); foot(ctx, w, h, 'כאן המסה מאוזנת לכל כיוון', C.you);
  }));
  /* one of the three axes, and the satellite that turns about it */
  function axis(ax, name) {
    return pic(0.66, function (ctx, w, h, t, C) {
      var a = 34 * Math.sin(t * 1.2 + 0.5), dn = ax === Z, cam = L.scene(ctx, w, h - 20, sat(S.turn(ax, a)), { yaw: 40, pitch: 22, dist: 7.4, at: [0, 0, dn ? 0.6 : 0.2] });
      S.arrow(ctx, cam, S.scale(ax, dn ? -1.4 : -1.9), S.scale(ax, dn ? 2 : 2.3), C.you, 2.5); L.ring3(ctx, cam, S.scale(ax, dn ? 1.55 : 1.9), S.scale(ax, Math.cos(t * 1.2 + 0.5) >= 0 ? 1 : -1), 0.42, 0, 290, C.a, 3, true); foot(ctx, w, h, name, C.text);
    });
  }
  Campus.gloss('g-roll', axis(X, 'סביב כיוון הטיסה'));
  Campus.gloss('g-pitch', axis(Y, 'סביב קו הכנפיים'));
  Campus.gloss('g-yaw', axis(Z, 'סביב הקו אל הקרקע'));
  Campus.gloss('g-frame', pic(0.66, function (ctx, w, h, t, C) {                    // the three directions that travel with the satellite
    var cam = L.scene(ctx, w, h, S.sat({ wing: -40 }), { dist: 8.4, yaw: 50 + 7 * Math.sin(t * 0.5), at: [0, 0, 0.35] });
    arrow3(ctx, cam, O, [2.4, 0, 0], C.a, 3, 'טיסה'); arrow3(ctx, cam, O, [0, 0, 2.2], C.c, 3, 'כדור הארץ'); arrow3(ctx, cam, O, [0, -2.7, 0], C.b, 3, 'הצידה');
  }));
  Campus.gloss('g-pointing', pic(0.64, function (ctx, w, h, t, C) {                 // the middle of the view wanders about the chosen place: how far from it is the accuracy
    var a = (90 + 58 * Math.sin(t * 0.6 + 0.6)) * D, d = h * (0.35 + 0.06 * Math.sin(t * 0.85)), x = w / 2, y = h * 0.6, px = x + 1.2 * d * Math.cos(a), py = y - d * Math.sin(a);
    farm(ctx, w, h, (w / 2 - x) * 1.5, (y - h / 2) * 1.5, 1.5, function () {
      between(ctx, [x, y], [px, py], C.d); mark(ctx, x, y, C.c); mark(ctx, px, py, C.you, true);
      word(ctx, w, 'המטרה', x, y + 21, C.c); word(ctx, w, 'לכאן מביטים', px, py - 24, C.you); word(ctx, w, 'המרחק ביניהם: דיוק הכיוון', w / 2, h - 13, C.d);
    });
  }));
  Campus.gloss('g-knowledge', pic(0.64, function (ctx, w, h, t, C) {                // where the camera really looks, and where the computer thinks that it looks
    var y = h * 0.42, d = w * 0.19 + 5 * Math.sin(t * 1.1), dy = 5 * Math.sin(t * 0.7 + 1), a = [w / 2 + d, y - dy], b = [w / 2 - d, y + dy];
    farm(ctx, w, h, 120, -70, 1.3, function () {
      between(ctx, a, b, C.d); mark(ctx, a[0], a[1], C.you, true); mark(ctx, b[0], b[1], C.a);
      word(ctx, w, 'הכיוון האמיתי', a[0], a[1] - 25, C.you); word(ctx, w, 'הכיוון שחישבנו', b[0], b[1] + 24, C.a); word(ctx, w, 'המרחק ביניהם: דיוק הידיעה', w / 2, h - 13, C.d);
    });
  }));
  Campus.gloss('g-smear', twice('מצלמה יציבה: חד', 'מצלמה שמסתובבת: מרוח', function (u, t) { return [(u - 0.5) * (16 + 22 * L.wave(t + 3, 6)), 0]; }, 27));      // a camera that turns while the shutter is open

  /* ---- topic 2: what turns a body, what resists it, and what is kept ---- */
  Campus.gloss('g-torque', pic(0.76, function (ctx, w, h, t, C) {                   // two thrusters at one edge of the body push past the centre of mass: it turns, faster and faster
    var q = lap(t + 2.4, 7), M = S.turn(Z, -2.6 * q.u * q.u), cam = L.scene(ctx, w, h - 20, sat(M, { wing: 0, fire: { t1: 1, t2: 1 } }), { yaw: 90, pitch: 66, dist: 6.9 });
    function at(x, y) { return S.apply(M, [x, y, -0.66]); }
    S.path(ctx, cam, [at(0, 0), at(0, 0.42)], C.a, 3); var c = cam.at(at(0, 0)); K.dot(ctx, c[0], c[1], 4.5, C.a);
    S.arrow(ctx, cam, at(-1.9, 0.42), at(-0.1, 0.42), C.b, 3.5); L.ring3(ctx, cam, [0, 0, -0.8], Z, 1.15, 205, 335, C.you, 3, true);
    line(ctx, w, h - 12, [['כוח', C.b], ['×', C.text], ['מרחק מהמרכז', C.a], ['=', C.text], ['מומנט', C.you]]); gone(ctx, w, h - 24, q.veil);
  }));
  Campus.gloss('g-inertia', pic(0.66, function (ctx, w, h, t, C) {                  // the same push: with the wings folded it turns fast, with the wings open slowly
    var u = L.wave(t, 6), items = L.wings(S.sat({ wing: 0 }), 1 - 0.8 * u), a = (t * 40 + 77 * (1 - Math.cos(t * Math.PI / 3)) + 20) % 360;
    L.scene(ctx, w, h - 20, S.move(items, O, S.turn(Z, a)), { dist: 7.2, pitch: 40 }); foot(ctx, w, h, u > 0.5 ? 'המסה קרובה לציר: קל לסובב' : 'המסה רחוקה מהציר: קשה לסובב', u > 0.5 ? C.c : C.b);
  }));
  Campus.gloss('g-momentum', pic(0.86, function (ctx, w, h, t, C) {                 // what the wheels take, the body loses: the bar changes its colours, never its length
    var k = 2 * Math.PI / 9, s = t + 1.7, u = 0.5 - 0.5 * Math.cos(k * s), body = 58 * (s / 2 + Math.sin(k * s) / 2 / k), wheel = 620 * (s / 2 - Math.sin(k * s) / 2 / k), x0 = 14, x1 = w - 14, xm = x0 + (x1 - x0) * u, y = h * 0.8, on = '#ffd36b';
    L.scene(ctx, w, h * 0.7, sat(S.turn(Z, 30 - body), { wing: 0, open: 1, dim: 0.55, spin: [wheel, wheel, wheel, wheel], hide: { wingL: 1, wingR: 1 }, glow: { w1: on, w2: on, w3: on, w4: on } }), { dist: 4.1, pitch: 34 });
    if (xm > x0 + 1) L.round(ctx, x0, y, xm - x0, 10, 5, C.you); if (xm < x1 - 1) L.round(ctx, xm, y, x1 - xm, 10, 5, C.a);
    T(ctx, 'בגלגלים', x0, y - 11, C.you, K.SMALL, 'left'); T(ctx, 'בגוף', x1, y - 11, C.a, K.SMALL, 'right'); foot(ctx, w, h, 'התנע עובר, והסכום לא משתנה', C.text);
  }));
  Campus.gloss('g-spin', pic(0.66, function (ctx, w, h, t, C) {                     // it spins, and its axis goes on pointing to the same place
    var cam = L.scene(ctx, w, h - 20, sat(S.turn(Z, (t * 150 + 20) % 360), { hide: { plume: 1 }, wing: 0 }), { dist: 7.4, pitch: 28, at: [0, 0, -0.2] });
    S.arrow(ctx, cam, [0, 0, 1.6], [0, 0, -2.2], C.c, 3); foot(ctx, w, h, 'מסתחרר ושומר על כיוון הציר', C.c);
  }));
  Campus.gloss('g-nutation', pic(0.7, function (ctx, w, h, t, C) {                  // the axis itself goes round a cone
    var a = t * 80 + 40, n = S.turn(S.unit([Math.cos(a * D), Math.sin(a * D), 0]), 17), cam = L.scene(ctx, w, h - 20, sat(S.mul(n, S.turn(Z, (t * 220) % 360)), { wing: 0 }), { dist: 7.8, pitch: 26, at: [0, 0, -0.35] });
    S.path(ctx, cam, [[0, 0, 1.8], [0, 0, -2.5]], C.muted, 1.5, [4, 4]); L.ring3(ctx, cam, [0, 0, -2.1], Z, 0.64, 0, 360, C.b, 2); S.arrow(ctx, cam, O, S.apply(n, [0, 0, -2.2]), C.you, 3); foot(ctx, w, h, 'הציר עצמו מצייר עיגול', C.b);
  }));
  Campus.gloss('g-disturb', pic(0.76, function (ctx, w, h, t, C) {                  // sunlight pushes the satellite with nearly nothing, and it never stops: slowly it turns away
    var q = lap(t + 5, 9), a = 34 * Math.pow(q.u / 9, 2), M = S.turn(X, -a), cam = L.scene(ctx, w, h - 20, sat(M, { wing: 0 }), { dist: 7.8, yaw: 2, pitch: 12, at: [0, 0, -0.1] }), i, e, u, x, y;
    S.path(ctx, cam, [[0, 0, 0.9], [0, 0, 2.1]], C.muted, 1.6, [4, 4]); S.path(ctx, cam, [S.apply(M, [0, 0, 0.9]), S.apply(M, [0, 0, 2.1])], C.c, 2.6);
    for (i = 0; i < 9; i++) { e = cam.at(S.apply(M, [0, -2.1 + 0.52 * i, Math.abs(i - 4) < 1.5 ? -0.66 : -0.05])); u = (t * 0.55 + L.rnd(i, 3)) % 1; x = e[0] - 30 * (1 - u); y = e[1] - 4 - 52 * (1 - u); ctx.globalAlpha = Math.min(1, 5 * u) * Math.min(1, 6 * (1 - u) + 0.2); K.line(ctx, x - 5, y - 9, x, y, C.you, 2.2); }
    ctx.globalAlpha = 1; gone(ctx, w, h - 24, q.veil); L.sun(ctx, 22, 20, 12, C); foot(ctx, w, h, 'דחיפה זעירה, אבל בלי הפסקה', C.you);
  }));

  /* ---- topic 3: how it knows which way it looks ---- */
  Campus.gloss('g-two', pic(0.72, function (ctx, w, h, t, C, api) {                 // one known direction leaves a turn about it; a second one settles it
    var q = (t + 0.4) % 8, two = q < 4, s = S.unit([0.83, -0.29, -0.55]), a = two ? 0 : 360 * L.ease((q - 4) / 4), cam = L.scene(ctx, w, h - 18, sat(S.turn(s, a), { wing: -40 }), { dist: 7.8, at: [0, 0, 0.25] }), p = cam.at(S.scale(s, 2.5)), e = cam.at([0, 0, 1.9]);
    S.arrow(ctx, cam, S.scale(s, 0.95), S.scale(s, 2.05), C.you, 3); L.sun(ctx, p[0], p[1], 10, C, 2); T(ctx, 'השמש', p[0] - 15, p[1] - 6, C.you, null, 'right');
    if (two) { S.arrow(ctx, cam, [0, 0, 1], [0, 0, 1.6], C.c, 3); S.globe(ctx, e[0], e[1] + 6, 11, { api: api }); T(ctx, 'כדור הארץ', e[0] + 17, e[1] + 6, C.c, null, 'left'); } else L.ring3(ctx, cam, S.scale(s, 1.3), s, 0.62, 0, 290, C.d, 3, true);
    foot(ctx, w, h, two ? 'שני כיוונים: המצב ידוע' : 'כיוון אחד: הסיבוב סביבו לא ידוע', two ? C.c : C.d);
  }));
  Campus.gloss('g-slit', pic(0.8, function (ctx, w, h, t, C) {                      // sunlight falls through a narrow slit on a row of cells: the cell that is lit tells the angle
    var a = 31 * Math.sin(t * 0.8 + 0.9) * D, x = w / 2, y0 = h * 0.47, y1 = h * 0.75, d = (y1 - y0) * Math.tan(a), n = 17, cw = (w - 20) / n, k = Math.round(d / cw), R = y0 - 22, sx = x - R * Math.tan(a), i, f = '#f5a623', g = ctx.createLinearGradient(0, 20, 0, y0);
    g.addColorStop(0, f + '08'); g.addColorStop(1, f + '66'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx - 30, 22); ctx.lineTo(sx + 30, 22); ctx.lineTo(x + 30, y0); ctx.lineTo(x - 30, y0); ctx.fill();
    ctx.fillStyle = f + 'd9'; ctx.beginPath(); ctx.moveTo(x - 4, y0); ctx.lineTo(x + 4, y0); ctx.lineTo(x + d + 4, y1); ctx.lineTo(x + d - 4, y1); ctx.fill(); K.line(ctx, x, y0 + 9, x, y1 - 3, C.muted, 1.2, [3, 4]);
    L.round(ctx, 8, y0 - 1, x - 12, 9, 3, '#5b6779'); L.round(ctx, x + 4, y0 - 1, x - 12, 9, 3, '#5b6779'); L.sun(ctx, sx, 20, 11, C, 2.2);
    for (i = -8; i <= 8; i++) L.round(ctx, x + (i - 0.5) * cw + 1, y1, cw - 2, 13, 2, i === k ? f : '#2f5fae');
    foot(ctx, w, h, 'התא שהואר מגלה את הזווית', C.you);
  }));
  Campus.gloss('g-earth', pic(0.94, function (ctx, w, h, t, C) {                    // a line that is scanned for warmth: cold, warm, cold; the centre is half way between the two edges
    var H = h * 0.6, x = w / 2, y = H / 2, R = H * 0.36, q = { x: 0, y: 0, w: w, h: H }, u = L.wave(t + 2.7, 7), px = 12 + (w - 24) * u, hot = Math.abs(px - x) < R, c0 = h * 0.82, c1 = h * 0.69, i;
    L.inside(ctx, q, function () {
      S.onBox(ctx, 0, 0, w, H); L.rect(ctx, 0, 0, w, H, '#04070d'); for (i = 0; i < 46; i++) { ctx.globalAlpha = 0.25 + 0.6 * L.rnd(i, 7); K.dot(ctx, w * L.rnd(i, 5), H * L.rnd(i, 6), 0.8, '#dfe8ff'); } ctx.globalAlpha = 1;
      K.earthDisc(ctx, x, y, R, C, { lat0: 12, lon0: 20 }); ctx.save(); ctx.beginPath(); ctx.arc(x, y, R + 0.5, 0, 7); ctx.clip(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = '#ff6a2b'; ctx.fillRect(x - R - 1, y - R - 1, 2 * R + 2, 2 * R + 2); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(255,122,50,0.32)'; ctx.fillRect(x - R - 1, y - R - 1, 2 * R + 2, 2 * R + 2); ctx.restore();
      K.line(ctx, 8, y, w - 8, y, 'rgba(255,255,255,0.55)', 1.2, [3, 4]); word(ctx, w, 'המרכז', x, y - 13, C.c); K.dot(ctx, x, y, 4, C.c); K.ring(ctx, px, y, 8, hot ? C.b : C.a, 2.6);
    });
    [x - R, x + R].forEach(function (v) { K.line(ctx, v, y + 6, v, c0, C.c, 1.6, [4, 4]); }); K.line(ctx, x, c1 - 6, x, c0, C.c, 1.6, [2, 4]);
    L.curve(ctx, [[10, c0], [x - R, c0], [x - R, c1], [x + R, c1], [x + R, c0], [w - 10, c0]], C.b, 2.4); K.dot(ctx, px, hot ? c1 : c0, 5, C.you);
    T(ctx, 'קר', (x - R) / 2, c0 - 12, C.a); T(ctx, 'קר', w - (x - R) / 2, c0 - 12, C.a); T(ctx, 'חם', x - R / 2, c1 + 13, C.b); foot(ctx, w, h, 'המרכז באמצע, בין שני הקצוות', C.c);
  }));
  Campus.gloss('g-mag', pic(0.84, function (ctx, w, h, t, C, api) {                 // the field of the Earth on the way round it: another direction at every place, and twice as strong over the poles
    var x = w / 2, y = (h - 22) / 2, R = 34, m = [0, 1], a = -t * 0.5 + 0.75, r = R * 1.72, i, u;
    [1.5, 2.05, 2.9].forEach(function (q) { var top = Math.acos(Math.sqrt(1 / q)); [-1, 1].forEach(function (s) { var p = []; for (i = 0; i <= 48; i++) { u = -top + 2 * top * i / 48; p.push([x + s * q * R * Math.pow(Math.cos(u), 3), y - q * R * Math.cos(u) * Math.cos(u) * Math.sin(u)]); } L.curve(ctx, p, C.a.slice(0, 7) + '8c', 1.4); }); });
    S.globe(ctx, x, y, R, { api: api, lat: 8, lon: 25 }); K.ring(ctx, x, y, r, C.muted.slice(0, 7) + '77', 1.2, [3, 4]);
    var n = [Math.cos(a), Math.sin(a)], k = 3 * (m[0] * n[0] + m[1] * n[1]), b = [k * n[0] - m[0], k * n[1] - m[1]], px = x + r * n[0], py = y + r * n[1];
    L.sat(ctx, px, py, 5, { wing: -35, turn: a + Math.PI / 2 }); K.arrow(ctx, px + 7 * b[0] / Math.hypot(b[0], b[1]), py + 7 * b[1] / Math.hypot(b[0], b[1]), px + 24 * b[0], py + 24 * b[1], C.you, 3.2);
    foot(ctx, w, h, 'בכל מקום: כיוון אחר ועוצמה אחרת', C.you);
  }));
  /* the seven stars of the Big Dipper, in the order in which they are joined: right ascension and declination */
  var DIPPER = [[165.93, 61.75], [165.46, 56.38], [178.46, 53.69], [183.86, 57.03], [193.51, 55.96], [200.98, 54.93], [206.89, 49.31]], COL = ['#cfe0ff', '#fff6e6', '#ffcf9e'];
  function onSky(ra, de) { ra *= D; de *= D; return [Math.cos(de) * Math.cos(ra), Math.cos(de) * Math.sin(ra), Math.sin(de)]; }
  Campus.gloss('g-stars', pic(0.72, function (ctx, w, h, t, C) {                    // the real sky: the camera looks for the shape of its stars in the catalogue
    var q = lap(t + 4.4, 9), on = K.clamp((q.u - 2) / 0.9, 0, 1), f = onSky(186.5, 57), r = S.unit(S.cross(f, [0, 0, 1])), u = S.cross(r, f), A = (16 * Math.sin(0.5 * t + 0.6)) * D, k = w / 2 / Math.tan(17 * D);
    function at(v) { var z = S.dot(v, f), a = S.dot(v, r) / z * k, b = -S.dot(v, u) / z * k; return z > 0.8 ? [w / 2 + a * Math.cos(A) - b * Math.sin(A), h * 0.44 + a * Math.sin(A) + b * Math.cos(A)] : null; }
    L.inside(ctx, { x: 0, y: 0, w: w, h: h }, function () {
      S.onBox(ctx, 0, 0, w, h); L.rect(ctx, 0, 0, w, h, '#04070d');
      window.LabSky.stars().forEach(function (s) { var p = at(s); if (!p || p[0] < -6 || p[0] > w + 6 || p[1] < -6 || p[1] > h + 6) return; var z = K.clamp(3.9 - s[3] * 0.62, 0.7, 4.2) * 0.72, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 2.8 * z); g.addColorStop(0, COL[s[4]]); g.addColorStop(0.35, COL[s[4]]); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 2.8 * z, 0, 7); ctx.fill(); });
      if (on > 0) { var P = DIPPER.map(function (d) { return at(onSky(d[0], d[1])); }); ctx.globalAlpha = on; P.forEach(function (p, i) { K.ring(ctx, p[0], p[1], 8 + 10 * (1 - on), C.c, 1.8); if (i) K.line(ctx, P[i - 1][0], P[i - 1][1], p[0], p[1], C.c, 1.3); }); K.line(ctx, P[3][0], P[3][1], P[0][0], P[0][1], C.c, 1.3); ctx.globalAlpha = 1; }
      word(ctx, w, on > 0.5 ? 'הצורה נמצאה בקטלוג' : 'מחפשים את הצורה', w / 2, h - 14, on > 0.5 ? C.c : '#ffffff', K.LABEL); L.dark(ctx, { x: 0, y: 0, w: w, h: h }, q.veil);
    });
  }));
  Campus.gloss('g-gyro', pic(0.84, function (ctx, w, h, t, C) {                     // it looks at nothing outside: it feels how fast the body turns, and that is its number
    var a = t * 0.8 + 0.5, rate = 34 * Math.cos(a), x = w / 2, y = h * 0.76, W = w - 60, u = rate / 34;
    var M = S.turn(Z, -42 * Math.sin(a)), cam = L.scene(ctx, w, h * 0.68, sat(M, { wing: 0, open: 1, dim: 0.45, glow: { gyro: '#ffb52e' } }), { dist: 5.9, pitch: 32, at: [0, 0, 0.05] }), g = cam.at(S.apply(M, S.PLACE.gyro)); K.ring(ctx, g[0], g[1], 11, C.you, 2.4);
    L.round(ctx, x - W / 2, y - 3, W, 6, 3, C.muted.slice(0, 7) + '40'); K.line(ctx, x, y - 8, x, y + 8, C.muted, 1.6); K.line(ctx, x, y, x + W / 2 * u, y, C.you, 6); K.dot(ctx, x + W / 2 * u, y, 6, C.you);
    T(ctx, K.fmt(Math.abs(rate), 0) + '° בשנייה', x, y - 18, C.you, K.LABEL); foot(ctx, w, h, 'מודד כמה מהר, לא לאן', C.text);
  }));
  /* the place on the ground at which the camera looks, u of the way through twenty minutes in which nobody looked at the stars (pixels from the start) */
  function away(u) { return [84 * u + 3.4 * Math.sin(19 * u) + 2 * Math.sin(43 * u), -86 * u + 3 * Math.sin(23 * u + 1) - 3 * Math.sin(1)]; }
  Campus.gloss('g-drift', pic(0.78, function (ctx, w, h, t, C) {                    // a small steady error of the gyroscope: the place at which the camera looks runs away from the target
    var q = lap(t + 6, 8), u = Math.min(1, q.u / 5.4), x = w * 0.3, y = h * 0.7, p = away(u);
    farm(ctx, w, h, (w / 2 - x) * 5.3, (y - h / 2) * 5.3, 5.3, function () {
      L.rim(ctx, 3, function () { L.curve(ctx, Array.apply(null, { length: 61 }).map(function (_, i) { var d = away(u * i / 60); return [x + d[0], y + d[1]]; }), C.d, 2.6); }); mark(ctx, x, y, C.c); mark(ctx, x + p[0], y + p[1], C.you, true);
      word(ctx, w, 'לכאן כיוונו', x, y + 21, C.c); word(ctx, w, 'אחרי ' + K.fmt(20 * u, 0) + ' דקות', x + p[0], y + p[1] - 24, C.you); word(ctx, w, 'הטעות גדלה עם הזמן', w / 2, h - 13, C.d, K.LABEL); L.dark(ctx, { x: 0, y: 0, w: w, h: h }, q.veil);
    });
  }));
  Campus.gloss('g-fusion', pic(0.78, function (ctx, w, h, t, C) {                   // the same twenty minutes twice: with the gyroscope alone, and with a look at the stars now and then
    var q = lap(t + 6, 8), u = Math.min(1, q.u / 5.4), x = w * 0.3, y = h * 0.7, p = away(u), n = 6, k = Math.floor(u * n), v = u * n - k, d = away(v / n);
    farm(ctx, w, h, (w / 2 - x) * 5.3, (y - h / 2) * 5.3, 5.3, function () {
      L.rim(ctx, 3, function () { L.curve(ctx, Array.apply(null, { length: 61 }).map(function (_, i) { var e = away(u * i / 60); return [x + e[0], y + e[1]]; }), C.d, 2, [5, 4]); }); K.dot(ctx, x, y, 3, '#ffffff'); mark(ctx, x + p[0], y + p[1], C.d, true); mark(ctx, x + (u < 1 ? d[0] : 2), y + (u < 1 ? d[1] : -2), C.c, true);
      word(ctx, w, 'ג׳ירוסקופ לבד', x + p[0], y + p[1] - 24, C.d); word(ctx, w, 'יחד עם הכוכבים', x, y + 24, C.c); word(ctx, w, 'כל מבט בכוכבים מאפס את הטעות', w / 2, h - 13, '#ffffff'); L.dark(ctx, { x: 0, y: 0, w: w, h: h }, q.veil);
    });
  }));

  /* ---- topic 4: wheels ---- */
  Campus.gloss('g-wheel', pic(0.72, function (ctx, w, h, t, C) {                    // the wheel speeds up one way, the body turns the other way
    var u = L.wave(t + 1.2, 7), sp = t * 60 + 900 * u, on = '#ffb52e', cam = L.scene(ctx, w, h - 20, sat(S.turn(Z, -58 * u), { wing: 0, open: 1, dim: 0.5, spin: [sp, sp, sp, sp], glow: { w1: on, w2: on, w3: on, w4: on } }), { dist: 6.6, pitch: 38, at: [0, 0, 0.05] });
    L.ring3(ctx, cam, [0, 0, -1.15], [0, 0, 1], 0.5, 0, 280, C.you, 3, true); L.ring3(ctx, cam, [0, 0, 0.7], [0, 0, -1], 1.5, 200, 330, C.a, 3, true);
    line(ctx, w, h - 12, [['הגלגל לכאן,', C.you], ['הלוויין לשם', C.a]]);
  }));
  Campus.gloss('g-sat', pic(0.86, function (ctx, w, h, t, C) {                       // small pushes that add up: the wheel speeds up until it can take no more
    var q = lap(t + 6.6, 8.4), u = Math.min(1, q.u / 6), a = 620 * (q.u < 6 ? q.u * q.u / 12 : q.u - 3), x = w / 2, y = h * 0.38, r = h * 0.31, a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, d = S.unit([0.62, 0.72, -0.3]), c = u >= 1 ? C.d : C.you;
    L.scene(ctx, w, h * 0.76, [{ id: 'w', m: 'rod', M: S.mat(O, S.mul(S.toZ(d), S.turn(Z, a % 360)), [0.92, 0.92, 0.26]), k: 5, rep: [10, 1], c: '#e6d3a6', metal: 0.6, r: 0.32, sz: [0.92, 0.92, 0.26] }], { dist: 6.4, yaw: 40, pitch: 16 });
    ctx.save(); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = C.muted.slice(0, 7) + '40'; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(x, y, r, a0, a0 + (a1 - a0) * u); ctx.stroke(); ctx.restore();
    T(ctx, K.fmt(6000 * u, 0) + ' סיבובים בדקה', x, h * 0.755, c, K.LABEL); foot(ctx, w, h, u >= 1 ? 'מהירות הגבול: הגלגל מלא' : 'כל דחיפה מאיצה אותו עוד קצת', c); gone(ctx, w, h, q.veil);
  }));
  Campus.gloss('g-dump', pic(0.9, function (ctx, w, h, t, C) {                      // the magnets take out what the wheels have gathered: the bar empties
    var q = lap(t + 3, 9), v = K.clamp(1 - (q.u - 0.6) / 6, 0.05, 1), on = v > 0.05, blue = on ? '#7fd0ff' : '#b9683c', wh = S.mixHex('#7d8797', '#ffb52e', v), x0 = 14, W = w - 28, y = h * 0.79, k, sp = 700 * (q.u - q.u * q.u / 15);
    var cam = L.scene(ctx, w, h * 0.68, sat(S.turn(Z, 14), { wing: 0, open: 1, dim: 0.45, hide: { wingL: 1, wingR: 1 }, spin: [sp, sp, sp, sp], glow: { rodx: blue, rody: blue, rodz: blue, w1: wh, w2: wh, w3: wh, w4: wh } }), { dist: 4.3, pitch: 30 });
    if (on) for (k = 0; k < 6; k++) { var g = (k * 60 + 20) * D, e = (t * 0.6 + k / 6) % 1, m = cam.at(O), r0 = 48 + 22 * e; ctx.globalAlpha = 1 - e; K.arrow(ctx, m[0] + r0 * Math.cos(g), m[1] + r0 * 0.8 * Math.sin(g), m[0] + (r0 + 16) * Math.cos(g), m[1] + (r0 + 16) * 0.8 * Math.sin(g), C.a, 2.4); } ctx.globalAlpha = 1;
    L.round(ctx, x0, y, W, 9, 4.5, C.muted.slice(0, 7) + '38'); L.round(ctx, x0, y, W * v, 9, 4.5, C.you); T(ctx, 'התנע בגלגלים', w / 2, y - 11, C.you); foot(ctx, w, h, 'המגנטים מוציאים אותו החוצה', C.a); gone(ctx, w, h, q.veil);
  }));
  /* a swing seen from the side in the box r: a degrees from its rest, and the push that it gets just now (0..1) */
  function swing(ctx, r, a, push, c) {
    var top = -1.35, l = 1.85, x = l * Math.sin(a * D), z = top + l * Math.cos(a * D), iron = '#8f9bab', it = [bar([0, -0.6, top], [0, 0.6, top], 0.05, iron)], cam;
    [-0.6, 0.6].forEach(function (y) { it.push(bar([-0.8, y, 0.95], [0, y, top], 0.045, iron), bar([0.8, y, 0.95], [0, y, top], 0.045, iron)); });
    [-0.3, 0.3].forEach(function (y) { it.push(bar([0, y, top], [x, y, z], 0.02, '#aeb8c6')); }); it.push({ m: 'box', M: S.mat([x, 0, z], S.turn(Y, -a), [0.36, 0.76, 0.08]), c: '#b98a52', r: 0.8 });
    cam = L.scene(ctx, r.w, r.h, it, { x: r.x, y: r.y, dist: 6, yaw: 70, pitch: 10, at: [0, 0, -0.2], stars: 0 });
    if (push > 0.05) { ctx.globalAlpha = push; S.arrow(ctx, cam, [-1.15, 0, z + 0.05], [-0.35, 0, z + 0.05], c, 3.4); ctx.globalAlpha = 1; }
  }
  Campus.gloss('g-resonance', pic(0.84, function (ctx, w, h, t, C) {                // two swings and the same small pushes: only the one that is pushed in its own rhythm swings high
    var q = lap(t + 10.25, 15), u = q.u, H = h - 42, m = w / 2; function beat(k) { return Math.pow(Math.max(0, Math.cos(k * u)), 6); }
    swing(ctx, { x: m, y: 0, w: m, h: H }, 42 * (1 - Math.exp(-u / 4.2)) * Math.sin(2.3 * u), beat(2.3), C.you); swing(ctx, { x: 0, y: 0, w: m, h: H }, 5 * Math.sin(3.9 * u) - 2.5 * Math.sin(2.3 * u), beat(3.9), C.you); gone(ctx, w, H, q.veil);
    T(ctx, 'דוחפים בקצב שלה', m * 1.5, h - 33, C.d); T(ctx, 'דוחפים בקצב אחר', m * 0.5, h - 33, C.a); foot(ctx, w, h, 'אותן דחיפות קטנות, תוצאה אחרת', C.text);
  }));
  Campus.gloss('g-jitter', twice('מצלמה שקטה: חד', 'מצלמה שרועדת: הכול מרוח', function (u, t) { var k = 0.75 + 0.25 * Math.sin(t * 3); return [7 * k * Math.sin(u * 18.85 + t * 9), 5 * k * Math.sin(u * 12.57 + 1 + t * 7)]; }, 27));      // a camera that shakes many times while the shutter is open

  /* ---- topic 5: help from outside ---- */
  Campus.gloss('g-rod', pic(0.68, function (ctx, w, h, t, C) {                      // the rod that carries a current is a needle of a compass: the field of the Earth turns it
    var u = (t + 0.45) % 7, a = 62 * Math.exp(-u * 0.5) * Math.cos(u * 2.2), q = S.turn(Y, a), k, cam = L.scene(ctx, w, h - 20, sat(q, { wing: 0, open: 1, dim: 1, glow: { rodx: '#ffd36b' } }), { yaw: 86, pitch: 8, dist: 6.6 });
    for (k = -2; k <= 2; k++) S.path(ctx, cam, [[-3, 0, k * 0.7], [3, 0, k * 0.7]], C.a.slice(0, 7) + '80', 1.6); arrow3(ctx, cam, S.apply(q, [-1.3, 0, 0]), S.apply(q, [1.5, 0, 0]), C.you, 3.5); foot(ctx, w, h, 'המגנט מסתובב אל השדה', C.a);
  }));
  Campus.gloss('g-moment', pic(0.66, function (ctx, w, h, t, C) {                   // the same iron and the same current: every turn of wire makes the magnet stronger
    var n = 1 + Math.floor((t / 1.1 + 4) % 6), i, turn = S.turn(Y, 90), it = [{ m: 'rod', M: S.mat(O, turn, [0.13, 0.13, 2.7]), c: '#8f9bab', metal: 0.85, r: 0.35 }], cam;
    for (i = 0; i < n; i++) it.push({ m: 'ring', M: S.mat([-1 + 0.36 * i, 0, 0], turn, [0.36, 0.36, 1.5]), c: '#d27a3f', metal: 0.85, r: 0.3 });
    cam = L.scene(ctx, w, h - 36, it, { dist: 5.9, yaw: 62, pitch: 20, at: [0.75, 0, 0], stars: 0 }); S.arrow(ctx, cam, [1.4, 0, 0], [1.6 + 0.24 * n, 0, 0], C.you, 4);
    T(ctx, n === 1 ? 'ליפוף אחד' : K.fmt(n, 0) + ' ליפופים', w / 2, h - 31, C.b, K.LABEL); foot(ctx, w, h, 'עוד ליפופים, מגנט חזק יותר', C.you);
  }));
  Campus.gloss('g-cmg', pic(0.7, function (ctx, w, h, t, C) {                       // a wheel that always spins at the same speed: tilting its axis is what pushes the satellite
    var g = 27 * Math.sin(t * 0.9 + 0.5), q = S.turn(Y, g), ax = S.apply(q, X), sp = S.mul(q, S.mul(S.turn(Y, 90), S.turn(Z, (t * 500) % 360)));
    var cam = L.scene(ctx, w, h - 20, [{ id: 'w', m: 'rod', M: S.mat(O, sp, [0.74, 0.74, 0.22]), k: 5, rep: [10, 1], c: '#e6d3a6', metal: 0.6, r: 0.32, sz: [0.74, 0.74, 0.22] }, { id: 'g', m: 'ring', M: S.mat(O, S.mul(q, S.turn(X, 90)), [0.98, 0.98, 1.4]), c: '#8f9bab', metal: 0.8, r: 0.3 }], { dist: 4.8, yaw: 40, pitch: 24 });
    arrow3(ctx, cam, S.scale(ax, 0.9), S.scale(ax, 1.7), C.you, 3.5); foot(ctx, w, h, 'מטים גלגל מסתובב, ומקבלים דחיפה', C.you);
  }));
  /* our satellite with a weight at the end of a long boom, turned by a degrees from the line to the Earth, in the upper part of the picture (H pixels high) */
  function boom(ctx, w, H, a, C) {
    var it = S.sat({ wing: 0, hide: { mag: 1 } }).concat([{ id: 'b', m: 'rod', M: S.mat([0, 0, -3.6], null, [0.12, 0.12, 6]), c: '#cfd5de', metal: 0.7, r: 0.35 }, { id: 'c', m: 'ball', M: S.mat([0, 0, -6.6], null, [0.5, 0.5, 0.5]), c: '#ffcf6b', metal: 0.7, r: 0.3 }]);
    var cam = L.scene(ctx, w, H, S.move(it, O, S.turn(Y, a)), { yaw: 90, pitch: 6, dist: 19, at: [0, 0, -2.4] }); S.path(ctx, cam, [[0, 0, -7.6], [0, 0, 3]], C.muted, 1.3, [5, 5]);
  }
  Campus.gloss('g-boom', pic(0.8, function (ctx, w, h, t, C) { boom(ctx, w, h - 16, 26 * Math.cos(t * 1.1 + 0.3), C); foot(ctx, w, h, 'הכבידה מיישרת גוף ארוך', C.c); }));      // the near end is pulled a little more than the far end
  Campus.gloss('g-damper', pic(1, function (ctx, w, h, t, C) {                      // every swing is smaller than the one before it, and under it the same swings as a line
    var q = lap(t + 1.5, 10), H = h * 0.62, y = h * 0.77, f = function (s) { return 34 * Math.exp(-0.3 * s) * Math.cos(1.9 * s); }, e;
    boom(ctx, w, H, f(q.u), C); K.line(ctx, 12, y, w - 12, y, C.muted.slice(0, 7) + '80', 1.2, [4, 4]); trace(ctx, 12, w - 12, function (x) { return y - 0.72 * f(10 * x); }, 1, C.you.slice(0, 7) + '4d'); e = trace(ctx, 12, w - 12, function (x) { return y - 0.72 * f(10 * x); }, q.u / 10, C.you); K.dot(ctx, e[0], e[1], 5, C.you);
    foot(ctx, w, h, 'כל תנודה קטנה מהקודמת', C.you); gone(ctx, w, h - 24, q.veil);
  }));

  /* ---- topic 6: the loop that holds it ---- */
  Campus.gloss('g-loop', pic(0.86, function (ctx, w, h, t, C) {                     // measure, compute, push, and measure again: at every round the error is smaller
    var q = lap(t + 0.5, 12), k = q.u / 1.1, now = Math.floor(k) % 3, x = w / 2, y = h * 0.44, r = h * 0.36, a = 46 * Math.exp(-0.16 * k), n = ['מודדים', 'מחשבים', 'דוחפים'], i, b;
    K.line(ctx, x, y - 44, x, y + 44, C.c, 2, [4, 4]); L.sat(ctx, x, y, 12, { wing: 0, yaw: 90, pitch: 89.9, turn: a * D }); b = a * D; K.line(ctx, x + 14 * Math.sin(b), y - 14 * Math.cos(b), x + 40 * Math.sin(b), y - 40 * Math.cos(b), C.you, 2.6);
    for (i = 0; i < 3; i++) { b = -Math.PI / 2 + i * 2.0944; var on = i === now, px = x + 1.12 * r * Math.cos(b), py = y + r * Math.sin(b) + (i ? 6 : -4); T(ctx, n[i], px, py, on ? C.you : C.muted, K.LABEL); }
    [[-62, 8], [62, 118], [172, 242]].forEach(function (s, i) { L.turnArrow(ctx, x, y + 2, r * 1.06, s[0], s[1], i === now ? C.you : C.muted.slice(0, 7) + '99', 2.6); });
    foot(ctx, w, h, 'בכל סיבוב הטעות קטנה יותר', C.text); gone(ctx, w, h - 24, q.veil);
  }));
  /* our satellite from above, turned by a degrees from the line it has to hold, and under it the same turn as a line in time: f(u) for the share u of the story */
  function held(ctx, x, w, h, a, f, u, c, C) {
    var y = h * 0.29, y1 = h * 0.7, e; K.line(ctx, x, y - 42, x, y + 42, C.muted, 1.4, [4, 4]); L.sat(ctx, x, y, 11, { wing: 0, yaw: 90, pitch: 89.9, turn: a * D }); K.line(ctx, x + 13 * Math.sin(a * D), y - 13 * Math.cos(a * D), x + 38 * Math.sin(a * D), y - 38 * Math.cos(a * D), c, 2.6);
    K.line(ctx, x - w / 2, y1, x + w / 2, y1, C.muted.slice(0, 7) + '80', 1.2, [4, 4]); trace(ctx, x - w / 2, x + w / 2, function (s) { return y1 - 0.55 * f(s); }, 1, c.slice(0, 7) + '4d'); e = trace(ctx, x - w / 2, x + w / 2, function (s) { return y1 - 0.55 * f(s); }, u, c); K.dot(ctx, e[0], e[1], 4.5, c);
  }
  Campus.gloss('g-damping', pic(0.9, function (ctx, w, h, t, C) {                   // the same turn to the target: without a push against the speed it passes the target again and again
    var q = lap(t + 3.3, 9), u = q.u / 9, a = function (s) { return 38 * Math.cos(20 * s); }, b = function (s) { return 38 * Math.exp(-9 * s) * (1 + 9 * s); }, W = w * 0.4;
    held(ctx, w * 0.25, W, h, a(u), a, u, C.d, C); held(ctx, w * 0.75, W, h, b(u), b, u, C.c, C); gone(ctx, w, h * 0.83, q.veil);
    T(ctx, 'בלי ריסון', w * 0.25, h * 0.9, C.d, K.LABEL); T(ctx, 'עם ריסון', w * 0.75, h * 0.9, C.c, K.LABEL);
  }));
  Campus.gloss('g-settling', pic(0.98, function (ctx, w, h, t, C) {                 // the place at which the camera looks swings about the target; when it no longer leaves the allowed circle, the photograph may be taken
    var q = lap(t + 5.4, 9), u = Math.min(1, q.u / 7.4), H = h * 0.55, r = { x: 0, y: 0, w: w, h: H }, x = w / 2, y = H * 0.47, A = 17, f = function (s) { return 92 * Math.exp(-4.4 * s) * Math.cos(19 * s); }, us = 0.385, ok = u >= us, x0 = 10, x1 = w - 10, y1 = h * 0.735, g = 0.3, e, xs = x0 + (x1 - x0) * us, c = ok ? C.c : C.you;
    L.inside(ctx, r, function () { L.ground(ctx, r, 30, -10, 1.7); L.rim(ctx, 3, function () { K.ring(ctx, x, y, A, C.c, 2.2, [4, 3]); }); mark(ctx, x + f(u), y - 0.12 * f(u), c, true); word(ctx, w, ok ? 'מכאן מותר לצלם' : 'עוד לא מצלמים', w / 2, H - 13, c, K.LABEL); });
    L.rect(ctx, x0, y1 - A * g, x1 - x0, 2 * A * g, C.c.slice(0, 7) + '38'); trace(ctx, x0, x1, function (s) { return y1 - g * f(s); }, 1, C.you.slice(0, 7) + '40'); e = trace(ctx, x0, x1, function (s) { return y1 - g * f(s); }, u, C.you); K.dot(ctx, e[0], e[1], 4.5, c);
    K.line(ctx, xs, y1 - 22, xs, h * 0.87, C.c, 1.8, [4, 3]); K.arrow(ctx, xs - 4, h * 0.85, x0, h * 0.85, C.text, 1.8); K.arrow(ctx, x0 + 4, h * 0.85, xs, h * 0.85, C.text, 1.8); T(ctx, 'זמן ההתייצבות', (x0 + xs) / 2, h * 0.94, C.text, K.LABEL); gone(ctx, w, h, q.veil);
  }));
  Campus.gloss('g-detumble', pic(0.7, function (ctx, w, h, t, C) {                  // the magnets brake whatever turns, and need not know which way the satellite looks
    var q = lap(t + 2.4, 9), a = 300 * (1 - Math.exp(-0.55 * q.u)), slow = q.u > 5, on = slow ? '#b9683c' : '#ffb52e';
    L.scene(ctx, w, h - 20, sat(S.turn(S.unit([0.7, 0.4, 0.6]), a), { wing: -30, open: 1, dim: 0.45, glow: { rodx: on, rody: on, rodz: on, mag: '#7fd0ff' } }), { dist: 7.6 }); foot(ctx, w, h, slow ? 'נרגע' : 'מתהפך, והמגנטים בולמים', slow ? C.c : C.you); gone(ctx, w, h, q.veil);
  }));
  Campus.gloss('g-modes', pic(0.88, function (ctx, w, h, t, C, api) {               // from the simple to the exact, and when something fails back to the simple
    var k = Math.floor((t / 1.7) % 4), n = ['הרגעה', 'חיפוש שמש', 'שגרה'], R = Math.min(31, w * 0.135), y = R + 5, i;
    function way(x0, y0, x1, y1, on) { K.arrow(ctx, x0, y0, x1, y1, on ? C.d : C.muted, 2.2); }
    for (i = 0; i < 3; i++) (function (x, on) {
      S.onBall(ctx, x, y, R); ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip(); ctx.fillStyle = '#04070d'; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); for (var j = 0; j < 16; j++) K.dot(ctx, x - R + 2 * R * L.rnd(j, 4 + i), y - R + 2 * R * L.rnd(j, 9 + i), 0.8, '#c9d6f5');
      if (i === 1) L.sun(ctx, x - R * 0.34, y - R * 0.52, 7, C, 3); if (i === 2) S.globe(ctx, x, y + R + 53, 72, { api: api, lon: 25, lat: 20 });
      L.sat(ctx, x + (i === 1 ? 5 : 0), y + [0, 8, -5][i], 10, { wing: i === 1 ? 0 : -40, pitch: i === 1 ? 34 : 18, turn: i ? 0 : t * 1.4 + 0.6 }); ctx.restore();
      K.ring(ctx, x, y, R + 1, on ? C.you : C.muted.slice(0, 7) + '80', on ? 3 : 1.4); T(ctx, n[i], x, y + R + 15, on ? C.you : C.muted);
    })(w * (0.835 - 0.335 * i), k === i);
    way(w * 0.6675 + 6, y, w * 0.6675 - 6, y); way(w * 0.3325 + 6, y, w * 0.3325 - 6, y); way(w * 0.2, y + R + 28, w * 0.32, h * 0.71, k === 3); way(w * 0.68, h * 0.71, w * 0.8, y + R + 28, k === 3);
    T(ctx, 'מצב בטוח', w / 2, h * 0.725, k === 3 ? C.d : C.muted, K.LABEL); foot(ctx, w, h, k === 3 ? 'תקלה: חוזרים לפשוט' : 'מהפשוט אל המדויק', k === 3 ? C.d : C.text);
  }));
  Campus.gloss('g-cross', pic(0.74, function (ctx, w, h, t, C) {                    // two sensors that work in different ways: when they stop agreeing, one of them is wrong
    var q = lap(t + 4.6, 8), a = 62 * K.clamp((q.u - 1) / 4, 0, 1) * D, bad = q.u > 3, y = h * 0.47, l = h * 0.265;
    [[w * 0.74, 0, 'ג׳ירוסקופ', C.you], [w * 0.26, a, 'חיישן שמש', C.a]].forEach(function (s) { K.ring(ctx, s[0], y, l, C.muted.slice(0, 7) + '66', 2); for (var i = 0; i < 12; i++) K.line(ctx, s[0] + (l - 7) * Math.sin(i * Math.PI / 6), y - (l - 7) * Math.cos(i * Math.PI / 6), s[0] + (l - 2) * Math.sin(i * Math.PI / 6), y - (l - 2) * Math.cos(i * Math.PI / 6), C.muted, 1.4); K.arrow(ctx, s[0], y, s[0] + Math.sin(s[1]) * l * 0.78, y - Math.cos(s[1]) * l * 0.78, s[3], 3.6); K.dot(ctx, s[0], y, 4, s[3]); T(ctx, s[2], s[0], 10, s[3]); });
    T(ctx, bad ? '≠' : '=', w / 2, y, bad ? C.d : C.c, '700 24px ' + K.LABEL.split('px ')[1]); foot(ctx, w, h, bad ? 'הם לא מסכימים: עוצרים ובודקים' : 'שניהם מסכימים', bad ? C.d : C.c); gone(ctx, w, h, q.veil);
  }));
})();
