/* Chapter 7 (Earth observation): the small pictures of the glossary, one for each word. Each one shows the idea of its word by itself, in the narrow card of the
   glossary (at most 230 points), by day and by night, and its first moment already says it. What is seen is real wherever it can be: the farm that a satellite measured in
   six bands, aerial photographs, a fire behind its smoke, a flood seen by radar, a storm of dust from the Sahara, and "our satellite" above them.
   Names are g-*, and every glossary entry names its picture in "viz". Needs sims/00-scene.js (Sat3), 00-tools.js (Lab), 01-eye.js (Eye) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye, pic = L.pic, lap = L.lap, gone = L.gone, word = L.word, T = L.label, D = L.D, SUN = '#f5a623', SKY = '#4aa8f0', KEEP = {};
  var BLUE = '#6ea0ff', GREEN = '#5fd584', RED = '#ff6f66', NIR = '#c39bff', TEAL = '#7df0d0', PLATE = 'rgba(6,10,20,0.84)', FARM = [262, 96, 230, 150];
  function foot(ctx, w, h, s, c) { T(ctx, s, w / 2, h - 11, c); }
  /* several words in colours of their own, in one line in the middle */
  function line(ctx, w, y, parts) { var f = K.LABEL, W = parts.map(function (p) { return L.wide(ctx, p[0], f); }), x = w / 2 + W.reduce(function (a, b) { return a + b + 6; }, -6) / 2; parts.forEach(function (p, i) { K.text(ctx, p[0], x, y, p[1], f, 'right', true); x -= W[i] + 6; }); }
  function box(p, s, o) { return Object.assign({ m: 'box', M: S.mat(p, o.q || null, s), sz: s, metal: 0.2, r: 0.5 }, o); }
  function bar(a, b, r, o) { var d = S.add(b, a, -1); return Object.assign({ m: 'rod', M: S.mat(S.scale(S.add(a, b), 0.5), S.toZ(d), [r, r, S.len(d)]), metal: 0.3, r: 0.5 }, o); }
  /* a photograph that lies on the ground, W by H */
  function ground(ctx, name, W, H, o) { if (!S.shot(name)) ctx.canvas.waits = true; return Object.assign({ m: 'plate', M: S.mat([0, 0, 0], null, [W, H, 1]), k: 9, pic: name, c: '#7d8654', r: 1 }, o); }
  /* a dark place with round corners; what fn paints stays inside it */
  function dark(ctx, q, fn, c) { S.onBox(ctx, q.x, q.y, q.w, q.h); L.inside(ctx, q, function () { ctx.fillStyle = c || '#070b16'; ctx.fillRect(q.x, q.y, q.w, q.h); fn(); }); }
  function space(ctx, q, fn) { dark(ctx, q, function () { for (var i = 0; i < 46; i++) K.dot(ctx, q.x + q.w * L.rnd(i, 1), q.y + q.h * L.rnd(i, 2), 0.35 + 0.6 * L.rnd(i, 3), 'rgba(226,234,255,' + (0.25 + 0.6 * L.rnd(i, 4)).toFixed(2) + ')'); fn(); }); }
  /* a round window */
  function round(ctx, x, y, r, fn, c) { S.onBall(ctx, x, y, r); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.fillStyle = '#0b1220'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); fn(); ctx.restore(); if (c) K.ring(ctx, x, y, r, c, 2); }
  /* a picture (its name, or a sheet that is already painted) that fills the place q; part: [x, y, w, h] of the picture; hard: its pixels stay squares */
  function show(ctx, q, im, part, hard) {
    if (typeof im === 'string') im = S.shot(im); if (!im) { ctx.canvas.waits = true; return; } var p = part || [0, 0, im.width, im.height], k = Math.min(p[2] / q.w, p[3] / q.h), W = q.w * k, H = q.h * k;
    ctx.save(); ctx.imageSmoothingEnabled = !hard; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, p[0] + (p[2] - W) / 2, p[1] + (p[3] - H) / 2, W, H, q.x, q.y, q.w, q.h); ctx.restore();
  }
  /* the farm of the chapter, painted from what the satellite measured: 'eye' as the eye sees it, a band in grey, 'false' colours, 'index' the plant index */
  var EARTHY = [[0, [94, 62, 38]], [0.15, [156, 112, 70]], [0.35, [205, 180, 112]], [0.55, [150, 186, 84]], [0.75, [62, 146, 58]], [1, [14, 92, 44]]];
  function earthy(v) { return ramp(EARTHY, v); }
  function ramp(A, v) { var i = 1; v = K.clamp(v, 0, 1); while (i < A.length - 1 && v > A[i][0]) i++; var a = A[i - 1], b = A[i], u = (v - a[0]) / (b[0] - a[0]); return [0, 1, 2].map(function (j) { return (a[1][j] + (b[1][j] - a[1][j]) * u) / 255; }); }
  function farm(kind) {
    if (KEEP[kind]) return KEEP[kind]; var o = E.farm(); if (!o) return null; var s = E.sheet(o.w, o.h);
    return (KEEP[kind] = E.fill(s, kind === 'eye' ? function (i, c) { c[0] = E.tone(o.red[i], 0.28); c[1] = E.tone(o.green[i], 0.28); c[2] = E.tone(o.blue[i], 0.28); }
      : kind === 'false' ? function (i, c) { c[0] = E.tone(o.nir[i], 0.6); c[1] = E.tone(o.red[i], 0.28); c[2] = E.tone(o.green[i], 0.28); }
      : kind === 'index' ? function (i, c) { var v = earthy((o.nir[i] - o.red[i]) / (o.nir[i] + o.red[i] + 1e-6)); c[0] = v[0]; c[1] = v[1]; c[2] = v[2]; }
      : function (i, c) { c[0] = c[1] = c[2] = E.tone(o[kind][i], kind === 'nir' || kind === 'swir' ? 0.6 : 0.28); }).c);
  }
  /* two pictures of one place, and the edge between them goes to and fro. right and left paint the whole place; a and b: the words on them and their colours */
  function curtain(ctx, q, t, right, a, left, b) {
    var x = q.x + q.w * (0.5 + 0.36 * Math.sin(t * 0.7)); dark(ctx, q, function () {
      left(); ctx.save(); ctx.beginPath(); ctx.rect(x, q.y, q.x + q.w - x, q.h); ctx.clip(); right(); ctx.restore(); K.line(ctx, x, q.y, x, q.y + q.h, '#ffffff', 2.4); ctx.save(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, q.y + q.h * 0.56, 5, 0, 7); ctx.fill(); ctx.restore();
      [[a, 1, q.x + q.w - x], [b, -1, x - q.x]].forEach(function (p) { var on = (p[2] - L.wide(ctx, p[0][0], K.SMALL) - 25) / 8; if (on <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, on); L.pill(ctx, p[0][0], x + 9 * p[1], q.y + 18, p[0][1], { align: p[1] < 0 ? 'right' : 'left', bg: PLATE, font: K.SMALL, h: 20 }); ctx.restore(); });
    });
  }
  /* a soft beam of light from (x, y0) down to (x, y1), W wide */
  function beam(ctx, x, y0, y1, W, rgb, a) { for (var i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(' + rgb + ',' + (a / 6).toFixed(3) + ')'; var k = W * (1.25 - 0.15 * i); ctx.fillRect(x - k / 2, y0, k, y1 - y0); } }

  /* ---- topic 1: the colours that come back ---- */
  Campus.gloss('g-remote', pic(0.8, function (ctx, w, h, t, C) {                    // light rises from a place to the satellite, and the picture of the place grows in the window
    var q = { x: 0, y: 0, w: w, h: h - 24 }, X = w * 0.3, Y = q.h * 0.3, gy = q.h * 0.86, R = 420, wx = w - 47, wy = 46, i;
    space(ctx, q, function () {
      S.limb(ctx, q, { lon: -10, lat: 34, cx: X, gy: gy, r: R, km: R / 6371, cover: 0.6 }); ctx.save(); var g = ctx.createLinearGradient(0, Y, 0, gy); g.addColorStop(0, 'rgba(255,214,130,0.5)'); g.addColorStop(1, 'rgba(255,214,130,0.16)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(X - 2, Y + 8); ctx.lineTo(X + 2, Y + 8); ctx.lineTo(X + 17, gy + 1); ctx.lineTo(X - 17, gy + 1); ctx.fill(); ctx.restore();
      for (i = 0; i < 9; i++) { var u = (t * 0.35 + i / 9) % 1, a = (L.rnd(i, 3) - 0.5) * 28; K.dot(ctx, X + a * (1 - u), gy + (Y + 8 - gy) * u, 1.7, '#ffe2a0'); }
      L.sat(ctx, X, Y, 11, { yaw: 40, pitch: 16 });
      K.line(ctx, X + 24, Y - 2, wx - 38, wy, 'rgba(255,226,160,0.5)', 1.4, [3, 4]);
    });
    round(ctx, wx, wy, 38, function () { show(ctx, { x: wx - 38, y: wy - 38, w: 76, h: 76 }, 'fields-12km', [560, 60 + 34 * L.wave(t, 14), 420, 420]); }, '#ffe2a0');
    foot(ctx, w, h, 'לומדים על מקום בלי לגעת בו', C.text);
  }));
  Campus.gloss('g-reflect', pic(0.8, function (ctx, w, h, t, C) {                   // fifty rays of each colour fall on a green field: three of the green ones come back, and thirty-two of the infrared ones
    var q = { x: 0, y: 0, w: w, h: h - 24 }, gy = q.h * 0.79, y0 = 34; dark(ctx, q, function () {
      var sky = ctx.createLinearGradient(0, 0, 0, q.h * 0.6); sky.addColorStop(0, '#081430'); sky.addColorStop(1, '#3f73ad'); ctx.fillStyle = sky; ctx.fillRect(0, 0, q.w, q.h);
      S.draw(ctx, { cam: S.orbitCam({ x: q.x, y: q.y, w: q.w, h: q.h, yaw: -90, pitch: 17, dist: 9, fov: 34, at: [0, 0, 1.7], upz: 1 }), items: [ground(ctx, 'fields-3km', 24, 16, { noShadow: 1, c: '#8c9a86' })], sun: [0.3, -0.5, 0.8], amb: 0.3, shine: 0, shadow: 0 });
      [[0.28, GREEN, '95,213,132', 0.06, 'ירוק: חוזר 6%', 1], [0.75, NIR, '195,155,255', 0.64, 'תת-אדום: 64%', 2]].forEach(function (r) {
        var x = w * r[0] - 14, X = x + 38, n = 50, i; beam(ctx, x, y0, gy, 30, r[2], 0.34); beam(ctx, X, y0, gy, Math.max(2.4, 30 * r[3]), r[2], 0.5);
        for (i = 0; i < n; i++) { var u = (t * 0.22 + i / n) % 1, a = L.rnd(i, r[5]) - 0.5, back = (i * 17) % n < n * r[3]; if (u < 0.5) K.dot(ctx, x + a * 26, y0 + (gy - y0) * 2 * u, 1.5, r[1]); else if (back) K.dot(ctx, X + a * Math.max(1, 26 * r[3]), gy - (gy - y0) * (2 * u - 1), 1.5, '#ffffff'); }
        K.arrow(ctx, X, y0 + 9, X, y0 - 3, r[1], 2); L.pill(ctx, r[4], w * r[0] + 4, 15, r[1], { bg: PLATE, font: K.SMALL });
      });
    });
    foot(ctx, w, h, 'כמה מהאור שפגע בשדה חזר למעלה', C.text);
  }));
  Campus.gloss('g-band', pic(0.88, function (ctx, w, h, t, C) {                     // four pictures of one farm, each through one band only
    var W = (w - 6) / 2, H = (h - 24 - 6) / 2, on = Math.floor(t / 1.6) % 4; [['blue', 'כחול', BLUE], ['green', 'ירוק', GREEN], ['red', 'אדום', RED], ['nir', 'תת-אדום', NIR]].forEach(function (b, i) {
      var q = { x: i % 2 ? 0 : W + 6, y: i < 2 ? 0 : H + 6, w: W, h: H }; dark(ctx, q, function () { show(ctx, q, farm(b[0]), FARM); if (i === on) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = b[2]; ctx.fillRect(q.x, q.y, q.w, q.h); ctx.restore(); } L.pill(ctx, b[1], q.x + q.w - 6, q.y + 14, b[2], { align: 'right', bg: PLATE, font: K.SMALL, h: 19 }); });
    });
    foot(ctx, w, h, 'כל פס הוא תמונה נפרדת', C.text);
  }));
  Campus.gloss('g-nir', pic(0.76, function (ctx, w, h, t, C) {                      // a curtain: the farm as the eye sees it, and in the near infrared, where its fields are the brightest thing
    var q = { x: 0, y: 0, w: w, h: h - 24 }; curtain(ctx, q, t, function () { show(ctx, q, farm('eye'), FARM); }, ['מה שהעין רואה', '#ffffff'], function () { show(ctx, q, farm('nir'), FARM); }, ['תת-אדום קרוב', NIR]);
    foot(ctx, w, h, 'באור הזה שדות ירוקים בוהקים', C.text);
  }));
  Campus.gloss('g-signature', pic(0.86, function (ctx, w, h, t, C) {                // three materials and their curves, and beside them a real piece of each
    var X = [0.03, 0.26, 0.49, 0.74, 0.98].map(function (u) { return 10 + (w - 74) * u; }), y1 = h - 40, y0 = 14, Y = function (v) { return y1 - (y1 - y0) * v / 50; }, on = Math.floor(t / 1.8) % 3, x = w - 22;
    K.line(ctx, 6, y1, w - 58, y1, C.muted, 1.4); [BLUE, GREEN, RED, NIR, '#e8b06a'].forEach(function (c, i) { K.dot(ctx, X[i], y1 + 9, 3.8, c); });
    [['צמח', [5, 11, 5, 48, 30], C.c, 'village-ground', [40, 40, 150, 150]], ['אדמה', [8, 12, 17, 25, 33], C.b, 'echo-soil', [300, 255, 130, 130]], ['מים', [3, 3, 2, 1, 0.4], C.a, 'sar-boats', [20, 330, 120, 120]]].forEach(function (m, i) {
      var me = i === on, y = 19 + 57 * i, p = m[1].map(function (v, k) { return [X[k], Y(v)]; }); L.curve(ctx, p, m[2], me ? 4 : 2); p.forEach(function (d) { K.dot(ctx, d[0], d[1], me ? 4.4 : 2.6, m[2]); });
      round(ctx, x, y, 17, function () { show(ctx, { x: x - 17, y: y - 17, w: 34, h: 34 }, m[3], m[4]); }, m[2]); if (me) K.ring(ctx, x, y, 20, m[2], 2.4); K.text(ctx, m[0], x, y + 28, m[2], K.SMALL, 'center', true);
    });
    K.text(ctx, 'כמה אור חוזר', 6, 9, C.muted, K.SMALL, 'left', true); foot(ctx, w, h, 'לכל חומר עקומה משלו', C.text);
  }));
  Campus.gloss('g-chlorophyll', pic(0.82, function (ctx, w, h, t, C) {              // a real leaf: blue and red sink into it, and part of the green comes back up
    var W = w * 0.9, H = W * 264 / 640, x0 = (w - W) / 2, y0 = h - 30 - H, X = [w * 0.3, w * 0.47, w * 0.65], Y = [y0 + H * 0.62, y0 + H * 0.52, y0 + H * 0.4], im = S.shot('leaf-green'); if (im) ctx.drawImage(im, x0, y0, W, H); else ctx.canvas.waits = true;
    [['כחול', C.a, BLUE], ['אדום', C.d, RED], ['ירוק', C.c, GREEN]].forEach(function (r, i) {
      T(ctx, r[0], X[i], 12, r[1]); L.flow(ctx, X[i], 22, X[i], Y[i], 7, 0.4, t + i * 0.3, r[1], 2.6); if (i === 2) { L.flow(ctx, X[i], Y[i], w * 0.9, 24, 4, 0.4, t, r[1], 2.6); K.arrow(ctx, w * 0.875, 36, w * 0.905, 20, r[1], 2.2); return; }
      var g = ctx.createRadialGradient(X[i], Y[i], 1, X[i], Y[i], 15); g.addColorStop(0, r[2]); g.addColorStop(1, r[2] + '00'); ctx.save(); ctx.globalAlpha = 0.45 + 0.3 * L.wave(t + i, 1.6); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X[i], Y[i], 15, 0, 7); ctx.fill(); ctx.restore();
    });
    foot(ctx, w, h, 'אדום וכחול נבלעים, ירוק חוזר', C.text);
  }));
  Campus.gloss('g-swir', pic(0.76, function (ctx, w, h, t, C) {                     // a curtain: smoke for the eye, and the fire under it in the short infrared
    var q = { x: 0, y: 0, w: w, h: h - 24 }; curtain(ctx, q, t, function () { show(ctx, q, 'see-fire', [200, 30, 360, 238]); }, ['מה שהעין רואה', '#ffffff'], function () { show(ctx, q, 'see-fire', [200, 430, 360, 238]); }, ['תת-אדום קצר', '#ffb27a']);
    foot(ctx, w, h, 'רואים את האש דרך העשן', C.text);
  }));
  Campus.gloss('g-falsecolor', pic(0.98, function (ctx, w, h, t, C) {               // the recipe: three bands, each painted in a colour of the screen, and what they give together
    var W = (w - 12) / 3, H = 46, B = [['תת-אדום', 'nir', '#ff5a5a', C.d], ['אדום', 'red', '#4fd37a', C.c], ['ירוק', 'green', '#5b8dff', C.a]], q = { x: 0, y: H + 28, w: w, h: h - 24 - H - 28 }, on = Math.floor(t / 1.5) % 4;
    B.forEach(function (b, i) { var x = w - (i + 1) * W - i * 6, p = { x: x, y: 0, w: W, h: H }; dark(ctx, p, function () { show(ctx, p, farm(b[1]), FARM); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = b[2]; ctx.fillRect(p.x, p.y, p.w, p.h); ctx.restore(); }); K.text(ctx, b[0], x + W / 2, H + 13, b[3], K.SMALL, 'center', true); if (i === on) { ctx.save(); ctx.strokeStyle = b[3]; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.roundRect(x + 1, 1, W - 2, H - 2, 13); ctx.stroke(); ctx.restore(); } });
    dark(ctx, q, function () { show(ctx, q, farm('false'), FARM); });
    foot(ctx, w, h, 'שלושה פסים הופכים לתמונה אחת', C.text);
  }));
  Campus.gloss('g-ndvi', pic(0.84, function (ctx, w, h, t, C) {                     // the farm in the colours of the plant index; a ring goes over it and reads the number under it
    var q = { x: 0, y: 0, w: w, h: h - 42 }, o = E.farm(), W = [[352, 178], [296, 196], [392, 178], [430, 218]], i = Math.floor(t / 2.6) % W.length, u = L.ease(K.clamp((t / 2.6 % 1 - 0.62) / 0.38, 0, 1)), a = W[i], b = W[(i + 1) % W.length], px = a[0] + (b[0] - a[0]) * u, py = a[1] + (b[1] - a[1]) * u, sc = q.w / FARM[2];
    var oy = FARM[1] + (FARM[3] - q.h / sc) / 2, x = (px - FARM[0]) * sc, y = (py - oy) * sc, v = 0; if (o) { var n = E.at(o, 'nir', Math.round(px), Math.round(py), 2), r = E.at(o, 'red', Math.round(px), Math.round(py), 2); v = (n - r) / (n + r); }
    dark(ctx, q, function () { show(ctx, q, farm('index'), FARM); if (!o) return; K.ring(ctx, x, y, 11, 'rgba(6,10,20,0.8)', 5); K.ring(ctx, x, y, 11, '#ffffff', 2.4); L.pill(ctx, E.n(Math.max(0, v), 2), x, y - 25, '#ffffff', { bg: PLATE, font: K.LABEL }); });
    line(ctx, w, h - 29, [['אדמה: 0.1', C.b], ['צמחייה צפופה: 0.9', C.c]]); foot(ctx, w, h, 'כמה ירוק יש בכל פיקסל', C.text);
  }));

  /* ---- topic 2: the smallest thing that can be seen ---- */
  /* a part [x, y, w, h] of the harbour in squares of p metres (a point of the photograph is 0.458 metres), each the true mean of what it covers; soft: what the opening blurs, in points of the photograph */
  var PIER = [330, 200, 184, 126], ROW = [470, 214, 150, 103], COAST = [250, 130, 240, 160];
  function harbour(part, p, soft) {
    var key = 'pier' + part[0] + '/' + p + '/' + (soft || 0), W = part[2], H = part[3]; if (KEEP[key]) return KEEP[key]; var im = E.read('see-harbor'); if (!im) return null;
    var s = Math.max(1, p / 0.458), out = [0, 1, 2].map(function (c) { var a = new Float32Array(W * H), x, y; for (y = 0; y < H; y++) for (x = 0; x < W; x++) a[y * W + x] = im.d[4 * ((part[1] + y) * im.w + part[0] + x) + c] / 255; if (soft) a = E.soft(a, W, H, soft); return E.coarse(a, W, H, s); });
    var c = E.fill(E.sheet(out[0].w, out[0].h), function (i, o) { o[0] = out[0].a[i]; o[1] = out[1].a[i]; o[2] = out[2].a[i]; }).c; c.cell = s; return (KEEP[key] = c);
  }
  Campus.gloss('g-gsd', pic(0.8, function (ctx, w, h, t, C) {                       // boats at a pier, in pixels of four sizes; one pixel is marked
    var P = [5, 10, 1, 2.5], p = P[Math.floor(t / 1.8) % 4], q = { x: 0, y: 0, w: w, h: h - 24 }, im = harbour(PIER, p), k = Math.max(q.w / PIER[2], q.h / PIER[3]); dark(ctx, q, function () {
      if (!im) { ctx.canvas.waits = true; return; } var a = im.cell * k, X = (q.w - PIER[2] * k) / 2, Y = (q.h - PIER[3] * k) / 2, i = Math.floor(q.w * 0.47 / a), j = Math.floor(q.h * 0.52 / a); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(im, X, Y, im.width * a, im.height * a); ctx.strokeStyle = 'rgba(6,10,20,0.85)'; ctx.lineWidth = 6; ctx.strokeRect(X + i * a, Y + j * a, a, a); ctx.strokeStyle = SUN; ctx.lineWidth = 3; ctx.strokeRect(X + i * a, Y + j * a, a, a); ctx.restore();
    });
    foot(ctx, w, h, 'פיקסל אחד: ' + E.n(p, p % 1 ? 1 : 0) + ' מטר על הקרקע', C.you);
  }));
  /* water seen from above: waves come from the top to a wall with a gap g wide, and go on under it. The two halves of the wave (its part that goes with the cosine of the time and the part that goes with the sine) are counted once */
  function waters(name, W, H, wall, g, len) {
    if (KEEP[name]) return KEEP[name]; var a = new Float32Array(W * H), b = new Float32Array(W * H), k = 2 * Math.PI / len, n = Math.max(3, Math.round(g / len * 8)), x, y, i;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var A = 0, B = 0, j = y * W + x; if (y < wall) { A = Math.cos(k * (y - wall)); B = Math.sin(k * (y - wall)); } else for (i = 0; i < n; i++) { var dx = x + 0.5 - W / 2 - ((i + 0.5) / n - 0.5) * g, dy = y - wall + 0.6, r = Math.sqrt(dx * dx + dy * dy), m = g / n / Math.sqrt(len * Math.max(r, 1.5)) * (1 + dy / r) / 2; A += m * Math.cos(k * r - 0.785); B += m * Math.sin(k * r - 0.785); } a[j] = A; b[j] = B; }
    return (KEEP[name] = { a: a, b: b, s: E.sheet(W, H) });
  }
  Campus.gloss('g-diffraction', pic(0.86, function (ctx, w, h, t, C) {              // the same waves meet a narrow gap and a wide one
    var W = (w - 6) / 2, H = h - 44, gw = 56, gh = Math.round(gw * H / W), wall = Math.round(gh * 0.3), c = Math.cos(t * 4), s = Math.sin(t * 4); [[0, 'פתח רחב', 26, 'wide'], [1, 'פתח צר', 5, 'thin']].forEach(function (r) {
      var q = { x: r[0] * (W + 6), y: 0, w: W, h: H }, f = waters(r[3], gw, gh, wall, r[2], 6.4), z = W / gw; E.fill(f.s, function (i, o) { var v = K.clamp(f.a[i] * c + f.b[i] * s, -1.2, 1.2), u = v > 0 ? v * v * 0.62 : v * 0.16; o[0] = 0.05 + 0.75 * Math.max(0, u) + u * 0.1; o[1] = 0.3 + 0.75 * Math.max(0, u) + u * 0.5; o[2] = 0.4 + 0.62 * Math.max(0, u) + u * 0.6; });
      dark(ctx, q, function () { show(ctx, q, f.s.c); [[q.x, (W - r[2] * z) / 2], [q.x + (W + r[2] * z) / 2, (W - r[2] * z) / 2]].forEach(function (b) { var y = wall * z - 5; ctx.save(); ctx.beginPath(); ctx.roundRect(b[0] - (b[0] === q.x ? 6 : 0), y, b[1] + 6, 10, 4); ctx.clip(); show(ctx, { x: b[0] - 6, y: y, w: b[1] + 12, h: 10 }, 'echo-stones', [200, 214, 700, 90]); ctx.restore(); }); });
      T(ctx, r[1], q.x + W / 2, h - 29, r[0] ? C.b : C.c);
    });
    foot(ctx, w, h, 'בפתח צר הגל מתפזר יותר', C.text);
  }));
  Campus.gloss('g-opening', pic(0.92, function (ctx, w, h, t, C) {                  // a small mirror and a large one, how much light each of them takes, and the picture it gives
    var W = (w - 6) / 2, H = 82, my = h - 44 - 33; [[0, 'פתח של 40 ס"מ', 32, 1.08, C.c], [1, 'פתח של 10 ס"מ', 8, 4.3, C.b]].forEach(function (r) {
      var q = { x: r[0] * (W + 6), y: 0, w: W, h: H }, x = q.x + W / 2; dark(ctx, q, function () { show(ctx, q, harbour(COAST, 0.458, r[3])); });
      var m = S.shot('mirror-round'); if (m) { ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(m, x - r[2], my - r[2], 2 * r[2], 2 * r[2]); ctx.restore(); } else ctx.canvas.waits = true;
      T(ctx, r[1], x, h - 29, r[4]);
    });
    foot(ctx, w, h, 'פתח גדול: תמונה חדה ויותר אור', C.text);
  }));
  Campus.gloss('g-limit', pic(0.8, function (ctx, w, h, t, C) {                     // three cars at night: the lights of the nearest are two, of the farthest one
    var q = { x: 0, y: 0, w: w, h: h - 24 }; dark(ctx, q, function () {
      show(ctx, { x: 0, y: 0, w: w, h: q.h * 0.36 }, 'sky-south', [0, 330, 1260, 300]); ctx.fillStyle = '#0a0c12'; ctx.fillRect(0, q.h * 0.35, w, q.h); ctx.fillStyle = '#1a1e27'; ctx.beginPath(); ctx.moveTo(w * 0.49, q.h * 0.35); ctx.lineTo(w * 0.51, q.h * 0.35); ctx.lineTo(w * 0.76, q.h); ctx.lineTo(w * 0.04, q.h); ctx.fill();
      [[0.49, 0.42, 3, 'נקודה אחת', RED], [0.45, 0.62, 14, 'הגבול', '#ffd66e'], [0.37, 0.88, 48, 'שתי נקודות', GREEN]].forEach(function (c) {
        var x = w * c[0], y = q.h * c[1], r = 13; ctx.save(); ctx.globalCompositeOperation = 'lighter'; [-1, 1].forEach(function (s) { var X = x + s * c[2] / 2, g = ctx.createRadialGradient(X, y, 0.5, X, y, r); g.addColorStop(0, 'rgba(255,246,214,0.95)'); g.addColorStop(0.3, 'rgba(255,226,150,0.6)'); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, y, r, 0, 7); ctx.fill(); }); ctx.restore();
        K.text(ctx, c[3], w - 10, y, c[4], K.LABEL, 'right', true);
      });
    });
    foot(ctx, w, h, 'מתי שני אורות נראים כשניים', C.text);
  }));
  Campus.gloss('g-detector', pic(0.82, function (ctx, w, h, t, C) {                 // light of a real picture falls into eight cells, each fills up by the light over it, and becomes one pixel
    var n = 8, a = w / n, q = { x: 0, y: 0, w: w, h: 38 }, im = E.read('see-harbor'), y0 = 62, H = 62, u = (t * 0.35 + 0.8) % 1, V = [], i, j, x, y, s; if (im) for (i = 0; i < n; i++) { s = 0; for (y = 0; y < 60; y++) for (x = 0; x < 50; x++) { j = 4 * ((120 + y) * im.w + 250 + i * 50 + x); s += im.d[j] + im.d[j + 1] + im.d[j + 2]; } V.push(K.clamp((s / 3000 / 765 - 0.2) * 1.7, 0.08, 1)); } else ctx.canvas.waits = true;
    dark(ctx, q, function () { show(ctx, q, 'see-harbor', [250, 120, 400, 60]); });
    V.forEach(function (v, i) {
      var X = i * a, c = Math.round(255 * v), full = H * v * Math.min(1, u / 0.85); for (j = 0; j < 5; j++) if (L.rnd(j, i) < v + 0.15) { var f = (u * 5 + L.rnd(j, i + 9)) % 1; K.dot(ctx, X + a * (0.25 + 0.5 * L.rnd(j, i + 3)), 40 + (y0 + H - full - 40) * f, 1.6, SUN); }
      L.round(ctx, X + 2, y0, a - 4, H, 5, C.muted.slice(0, 7) + '22', C.muted.slice(0, 7) + '88', 1.2); L.round(ctx, X + 3.5, y0 + H - full + 1, a - 7, Math.max(1, full - 2.5), 3.5, '#4aa8f0'); S.onBox(ctx, X + 1, y0 + H + 8, a - 2, 28); ctx.fillStyle = 'rgb(' + c + ',' + c + ',' + c + ')'; ctx.fillRect(X, y0 + H + 8, a + 0.6, 28);
    });
    foot(ctx, w, h, 'כל תא סופר אור והופך לפיקסל', C.text);
  }));
  Campus.gloss('g-focal', pic(0.98, function (ctx, w, h, t, C) {                    // a short camera and a long one look at the same pier: the long one sees less of it, and larger
    var W = (w - 6) / 2, H = 72, y0 = h - 44 - H, q = { x: 0, y: 0, w: w, h: y0 - 4 }, z = 26; [[0, 'מוקד ארוך', 3, [100, 60, 72, 48], C.c], [1, 'מוקד קצר', 1, [0, 0, 240, 160], C.b]].forEach(function (r) {
      var X = r[0] * (W + 6), p = { x: X, y: y0, w: W, h: H }, f = r[2] * 0.95; dark(ctx, p, function () { show(ctx, p, harbour(COAST, 0.458, 0.3), r[3]); });
      /* the camera, cut open: the lens at its foot, the light that it gathers, and the detector on top */
      var x = X + W / 2 + 8, y1 = y0 - 14, L1 = z * f, y2 = y1 - L1, g = ctx.createLinearGradient(0, y1, 0, y2); g.addColorStop(0, 'rgba(255,226,150,0.35)'); g.addColorStop(1, 'rgba(255,226,150,0.95)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 16, y1); ctx.lineTo(x + 16, y1); ctx.lineTo(x + 5, y2); ctx.lineTo(x - 5, y2); ctx.fill();
      [-1, 1].forEach(function (s) { L.round(ctx, x + s * 20 - 2.5, y2 - 5, 5, L1 + 11, 2.5, C.muted); }); L.round(ctx, x - 22, y2 - 9, 44, 6, 3, C.muted); L.round(ctx, x - 13, y2 - 4, 26, 6, 1.5, C.c); ctx.fillStyle = SKY; ctx.beginPath(); ctx.ellipse(x, y1, 17, 5, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x - 5, y1 - 1.4, 7, 1.5, -0.1, 0, 7); ctx.fill();
      K.arrow(ctx, x - 34, (y1 + y2) / 2, x - 34, y1, r[4], 2); K.arrow(ctx, x - 34, (y1 + y2) / 2, x - 34, y2, r[4], 2);
      T(ctx, r[1], X + W / 2, h - 29, r[4]);
    });
    foot(ctx, w, h, 'מוקד ארוך מגדיל את התמונה', C.text);
  }));

  /* ---- topic 3: how good a measurement is ---- */
  /* the same place twice, side by side: right and left are [painter of the place q, the word under it, its colour] */
  function twice(ctx, w, h, H, right, left) { var W = (w - 6) / 2; [left, right].forEach(function (p, i) { var q = { x: i * (W + 6), y: 0, w: W, h: H }; dark(ctx, q, function () { p[0](q); }); T(ctx, p[1], q.x + W / 2, H + 15, p[2]); }); }
  /* the fields in grey with the noise of a camera: ratio = how many times the light is above its noise; take = the number of the photograph */
  function noisy(name, ratio, take, gain) {
    var o = E.farm(), W = 150, H = 130, x0 = 300, y0 = 105, k = KEEP[name], b = E.bell(); if (!o) return null; if (k && k.take === take) return k.c; if (!k) k = KEEP[name] = { s: E.sheet(W, H) }; k.take = take; var p = Math.floor(L.rnd(take, 5) * 60000);
    k.c = E.fill(k.s, function (i, c) { var v = o.red[(y0 + Math.floor(i / W)) * o.w + x0 + i % W]; v += 0.12 / ratio * b[(p + i * 7) & 65535]; c[0] = c[1] = c[2] = E.tone(v * (gain || 1), 0.26, 0.8); }).c; return k.c;
  }
  Campus.gloss('g-spatial', pic(0.74, function (ctx, w, h, t, C) {                  // one row of boats at a pier: with small pixels they are boats, with large ones a white patch
    twice(ctx, w, h, h - 46, [function (q) { show(ctx, q, harbour(ROW, 0.458)); }, 'רואים כל סירה', C.c], [function (q) { show(ctx, q, harbour(ROW, 7), null, true); }, 'כתם לבן אחד', C.b]);
    foot(ctx, w, h, 'האם אפשר להפריד בין שכנים?', C.text);
  }));
  Campus.gloss('g-snr', pic(0.74, function (ctx, w, h, t, C) {                      // the same fields, three times above the noise and forty times above it
    var n = Math.floor(t * 6); twice(ctx, w, h, h - 46, [function (q) { show(ctx, q, noisy('n40', 40, 0)); if (!E.farm()) ctx.canvas.waits = true; }, 'יחס 40: נקי', C.c], [function (q) { show(ctx, q, noisy('n3', 3, n)); }, 'יחס 3: מגורען', C.b]);
    foot(ctx, w, h, 'פי כמה האור חזק מהרעש', C.text);
  }));
  Campus.gloss('g-spectral', pic(0.8, function (ctx, w, h, t, C) {                  // three cameras: a picture in one band, in four, and in thirteen
    var on = Math.floor(t / 1.8) % 3, B = [['blue', BLUE], ['green', GREEN], ['red', RED], ['edge', '#d0587c'], ['nir', NIR], ['swir', '#e8b06a']]; [[1, 'פס אחד', 0.82], [4, '4 פסים', 0.5], [13, '13 פסים', 0.17]].forEach(function (r, i) {
      var n = r[0], d = n === 13 ? 3.6 : 9, s = 62, X = w * r[2] - s / 2 - (n - 1) * d / 4, y = h - 46 - s - 6, j; for (j = n - 1; j >= 0; j--) {
        var x = X + j * d * 0.55, Y = y - j * d, b = n === 1 ? ['red', '#ffffff'] : n === 4 ? B[[4, 2, 1, 0][3 - j]] : B[Math.min(5, Math.floor((12 - j) / 13 * 6))]; b = n === 1 ? b : n === 4 ? B[[0, 1, 2, 4][j]] : B[Math.min(5, Math.floor(j / 13 * 6))];
        S.onBox(ctx, x, Y, s, s); ctx.save(); ctx.beginPath(); ctx.roundRect(x, Y, s, s, 7); ctx.clip(); ctx.fillStyle = '#0b1220'; ctx.fillRect(x, Y, s, s); show(ctx, { x: x, y: Y, w: s, h: s }, farm(b[0]), [300, 105, 130, 130]); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = b[1]; ctx.fillRect(x, Y, s, s); ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(6,10,20,0.75)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(x, Y, s, s, 7); ctx.stroke(); ctx.restore(); }
      T(ctx, r[1], w * r[2], h - 32, i === on ? C.you : C.text);
    });
    foot(ctx, w, h, 'יותר פסים מפרידים יותר חומרים', C.text);
  }));
  Campus.gloss('g-shot', pic(0.78, function (ctx, w, h, t, C) {                     // rain on four equal stones: each of them gets another number, and another one every time
    var k = Math.floor(t / 2.2), u = t / 2.2 % 1, q = { x: 0, y: 0, w: w, h: h - 24 }, cam = S.orbitCam({ x: q.x, y: q.y, w: q.w, h: q.h, yaw: -90, pitch: 40, dist: 8.2, fov: 34, at: [0, 0, 0.75], upz: 1 }), items = [], i, j; dark(ctx, q, function () {
      for (j = 0; j < 4; j++) items.push(box([(j - 1.5) * 1.62, 0, -0.15], [1.52, 1.9, 0.3], { c: '#8b929c', metal: 0, r: 0.95 })); S.draw(ctx, { cam: cam, items: items, sun: [-0.5, -0.6, 0.6], amb: 0.35, shine: 0.1, shadow: 0 });
      for (j = 0; j < 4; j++) { var N = K.clamp(Math.round(10 + 3.2 * E.bell()[(k * 4 + j + 3) % 4000]), 3, 18), n = 0; for (i = 0; i < N; i++) { var at = 0.05 + 0.72 * L.rnd(i, k * 5 + j), a = [(j - 1.5) * 1.62 + (L.rnd(i, k + j * 9 + 1) - 0.5) * 1.3, (L.rnd(i, k + j * 7 + 2) - 0.5) * 1.6, 0.01], p = cam.at(a), v = t === 0 ? 1 : (u - at) / 0.1; if (v < 0) continue; if (v < 1) { ctx.save(); ctx.globalAlpha = 0.8; K.line(ctx, p[0], p[1] - 78 * (1 - v) - 9, p[0], p[1] - 78 * (1 - v), '#bfe0ff', 1.6); ctx.restore(); } else { n++; ctx.save(); ctx.fillStyle = 'rgba(20,34,60,0.85)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 4.2, 2.8, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(190,224,255,0.75)'; ctx.lineWidth = 0.9; ctx.stroke(); ctx.restore(); } } var c = cam.at([(j - 1.5) * 1.62, 0, 0]); L.pill(ctx, String(n), c[0], 22, '#bfe0ff', { bg: PLATE, font: K.LABEL }); }
    });
    foot(ctx, w, h, 'אותו גשם, ובכל פעם מספר אחר', C.text);
  }));
  Campus.gloss('g-readnoise', pic(0.74, function (ctx, w, h, t, C) {                // nothing lies on the scales, and still the number moves
    var n = Math.floor(t * 3), v = n ? Math.round(3.2 * E.bell()[(n * 13 + 5) % 5000]) : 3, q = { x: 0, y: 0, w: w, h: h - 24 }, cam = S.orbitCam({ x: q.x, y: q.y, w: q.w, h: q.h, yaw: -90, pitch: 20, dist: 9.5, fov: 34, at: [0, 0, 0.95], upz: 1 }); dark(ctx, q, function () {
      var g = ctx.createRadialGradient(w / 2, q.h * 0.55, 10, w / 2, q.h * 0.55, w * 0.6); g.addColorStop(0, '#24344f'); g.addColorStop(1, '#0a1120'); ctx.fillStyle = g; ctx.fillRect(0, 0, q.w, q.h);
      S.draw(ctx, { cam: cam, items: [box([0, 0, -0.02], [40, 40, 0.04], { c: '#1c2942', r: 0.75 }), box([0, 0, 0.36], [4.3, 3, 0.62], { c: '#39445a', metal: 0.35, r: 0.45 }), box([0, 0, 0.82], [4.7, 3.3, 0.16], { c: '#dde2ea', metal: 0.85, r: 0.26 }), box([0, -1.53, 0.36], [2.1, 0.06, 0.44], { c: '#07130d', r: 0.4 })], sun: [-0.45, -0.7, 0.8], amb: 0.4, shine: 0.35 });
      var p = cam.at([0, -1.57, 0.36]); K.text(ctx, '\u2066' + (v < 0 ? '−' + -v : String(v)) + '\u2069', p[0], p[1], '#7dffb0', K.LABEL, 'center', false);
      L.word(ctx, w, 'אין כלום על המשקל', w / 2, 20, '#ffffff', K.LABEL);
    });
    foot(ctx, w, h, 'גם כשאין מה למדוד, המספר זז', C.text);
  }));
  Campus.gloss('g-tdi', pic(0.92, function (ctx, w, h, t, C) {                      // line after line of cells passes over the same strip of ground and adds to its picture
    var n = 8, u = (t / 6 + 0.999) % 1, k = Math.min(n, 1 + Math.floor(u * (n + 0.6))), q = { x: 0, y: 0, w: w * 0.52, h: h - 46 }, r = { x: w * 0.6, y: 0, w: w * 0.4, h: h - 46 }, i, a = (r.h - 6) / n;
    dark(ctx, q, function () { var c = noisy('tdi' + k, 0.9 * k, 40 + k, 0.35 + 0.65 * k / n); if (!c) { ctx.canvas.waits = true; return; } show(ctx, q, c); });
    for (i = 0; i < n; i++) { var on = i < k; for (var j = 0; j < 6; j++) L.round(ctx, r.x + j * r.w / 6 + 1, r.y + 3 + i * a, r.w / 6 - 2, a - 4, 3, on ? 'rgba(245,166,35,' + (0.2 + 0.8 * (i + 1) / n).toFixed(2) + ')' : C.muted.slice(0, 7) + '22', on ? SUN : C.muted.slice(0, 7) + '88', 1.1); }
    var y = r.y + 3 + (k - 0.5) * a - 2.5; K.arrow(ctx, r.x - 3, y, q.w + 3, y, SUN, 2.4);
    line(ctx, w, h - 30, [[k === 1 ? 'שורה אחת' : k + ' שורות', C.you], ['של תאים צילמו אותו פס', C.text]]); foot(ctx, w, h, 'כל שורה מוסיפה אור, והרעש נבלע', C.text);
  }));
  Campus.gloss('g-smear', pic(0.92, function (ctx, w, h, t, C) {                    // the pier from a satellite that stands still, and from one that turns while it takes the picture
    var H = (h - 24 - 6) / 2, s = 6 + 14 * L.wave(t + 1.5, 6), im = harbour(COAST, 0.458); [[0, 'צילום יציב', '#b9f4d2'], [1, 'זזים בזמן הצילום', '#ffc2a8']].forEach(function (r) {
      var q = { x: 0, y: r[0] * (H + 6), w: w, h: H }, i, n = 18; dark(ctx, q, function () { if (!im) { ctx.canvas.waits = true; return; } if (!r[0]) show(ctx, q, im); else for (i = 0; i < n; i++) { ctx.save(); ctx.globalAlpha = 1 / (i + 1); show(ctx, { x: q.x - 14 + (i / (n - 1) - 0.5) * s, y: q.y - 4, w: q.w + 28, h: q.h + 8 }, im); ctx.restore(); } L.pill(ctx, r[1], q.x + q.w - 8, q.y + 16, r[2], { align: 'right', bg: PLATE, font: K.SMALL, h: 20 }); });
    });
    foot(ctx, w, h, 'סיבוב הלוויין מותח כל נקודה לפס', C.text);
  }));
  /* the tower and its shadow in n shades of grey */
  function shades(n) { var k = 'grey' + n; if (KEEP[k]) return KEEP[k]; var im = E.read('see-shadow'); if (!im) return null; return (KEEP[k] = E.fill(E.sheet(360, 240), function (i, c) { var j = 4 * (2 * Math.floor(i / 360) * im.w + 2 * (i % 360)), v = (0.3 * im.d[j] + 0.59 * im.d[j + 1] + 0.11 * im.d[j + 2]) / 255; v = Math.pow(v, 0.8); c[0] = c[1] = c[2] = Math.min(n - 1, Math.floor(v * n)) / (n - 1); }).c); }
  Campus.gloss('g-radiometric', pic(0.78, function (ctx, w, h, t, C) {              // one picture in three parts: two shades, eight, and two hundred and fifty-six
    var q = { x: 0, y: 0, w: w, h: h - 24 }, a = w * (0.333 + 0.12 * Math.sin(t * 0.7)), b = w * (0.667 + 0.12 * Math.sin(t * 0.7)); dark(ctx, q, function () {
      [[0, a, 256, '256'], [a, b, 8, '8'], [b, w, 2, '2']].forEach(function (p) { ctx.save(); ctx.beginPath(); ctx.rect(p[0], 0, p[1] - p[0], q.h); ctx.clip(); show(ctx, q, shades(p[2])); ctx.restore(); if (p[0]) K.line(ctx, p[0], 0, p[0], q.h, '#ffffff', 2); L.pill(ctx, p[3], (p[0] + p[1]) / 2, 17, '#ffd98a', { bg: PLATE, font: K.LABEL, h: 21 }); });
    });
    foot(ctx, w, h, 'יותר גוונים: יותר פרטים', C.text);
  }));
  Campus.gloss('g-temporal', pic(0.86, function (ctx, w, h, t, C) {                 // one place in Kansas on four days; on one of them there were clouds
    var W = (w - 6) / 2, H = (h - 24 - 6) / 2, on = Math.floor(t / 1.4) % 4; [1, 6, 11, 16].forEach(function (d, i) {
      var q = { x: i % 2 ? 0 : W + 6, y: i < 2 ? 0 : H + 6, w: W, h: H }; dark(ctx, q, function () { show(ctx, q, 'see-days', [((d - 1) % 10) * 80 + 1, 181 + Math.floor((d - 1) / 10) * 60, 78, 58]); L.pill(ctx, 'יום ' + d, q.x + q.w - 6, q.y + 14, i === on ? '#ffd66e' : '#ffffff', { align: 'right', bg: PLATE, font: K.SMALL, h: 19 }); });
    });
    foot(ctx, w, h, 'כל כמה ימים מגיעה תמונה חדשה', C.text);
  }));

  /* ---- topic 4: the air on the way, and the Sun ---- */
  Campus.gloss('g-rayleigh', pic(0.8, function (ctx, w, h, t, C) {                  // sunlight comes down through the air: the red goes straight on, the blue is thrown to all sides
    var q = { x: 0, y: 0, w: w, h: h - 24 }, gy = q.h * 0.88, k, i; dark(ctx, q, function () {
      show(ctx, q, 'sky-low', [0, 200, 760, 651]); ctx.fillStyle = 'rgba(4,12,34,0.56)'; ctx.fillRect(0, 0, q.w, q.h);
      for (k = 0; k < 4; k++) { var x = w * (0.59 + 0.112 * k), u = (t * 0.45 + 0.3 + k * 0.29) % 1; K.line(ctx, x, 0, x, gy, 'rgba(255,111,102,0.5)', 2); K.dot(ctx, x, gy * u, 4, '#ff8a80'); }
      [[0.1, 0.4], [0.24, 0.62], [0.38, 0.45]].forEach(function (p, j) {
        var X = w * p[0], Y = gy * p[1], v = (t * 0.45 + 0.8 + j * 0.31) % 1, l = 34; K.line(ctx, X, 0, X, Y, 'rgba(130,184,255,0.55)', 2); if (v < 0.45) K.dot(ctx, X, Y * v / 0.45, 4, '#9cc6ff');
        for (i = 0; i < 7; i++) { var g = (i / 7 * 360 + 20 + j * 17) * D, c = Math.cos(g), n = Math.sin(g), m = K.clamp((v - 0.45) / 0.55, 0, 1); K.line(ctx, X + c * 6, Y + n * 6, X + c * l * 0.8, Y + n * l * 0.8, 'rgba(130,184,255,0.45)', 1.6); if (v >= 0.45) { ctx.save(); ctx.globalAlpha = 1 - m * m; K.dot(ctx, X + c * l * m, Y + n * l * m, 2.8, '#9cc6ff'); ctx.restore(); } } K.dot(ctx, X, Y, 3, '#ffffff');
      });
      L.pill(ctx, 'אדום עובר', w * 0.76, 17, '#ffb0aa', { bg: PLATE, font: K.SMALL, h: 20 }); L.pill(ctx, 'כחול מתפזר', w * 0.24, 17, '#a9ccff', { bg: PLATE, font: K.SMALL, h: 20 });
    });
    foot(ctx, w, h, 'לכן השמיים כחולים', C.text);
  }));
  Campus.gloss('g-aerosol', pic(0.8, function (ctx, w, h, t, C) {                   // a curtain: islands off Africa on a clear day, and two days later under dust from the Sahara
    var q = { x: 0, y: 0, w: w, h: h - 24 }; curtain(ctx, q, t, function () { show(ctx, q, 'see-dust', [0, 0, 720, 510]); }, ['יום נקי', '#ffffff'], function () { show(ctx, q, 'see-dust', [0, 510, 720, 510]); }, ['יום של אבק', '#ffd9a0']);
    foot(ctx, w, h, 'אבק מהסהרה מעל האוקיינוס', C.text);
  }));
  /* what the satellite sees of the farm through hazy air: less of the light of the ground, and light that the air itself adds (as in the simulation of the topic) */
  function hazy() {
    if (KEEP.hazy) return KEEP.hazy; var o = E.farm(); if (!o) return null; var A = [['red', 0.045], ['green', 0.09], ['blue', 0.155]].map(function (b) { var ta = 0.55 * Math.pow(E.band(b[0])[1] / 550, -1.2); return [o[b[0]], 0.381 * b[1] + 0.065 * ta, Math.exp(-(0.5 * b[1] + 0.16 * ta) * 2.22)]; });
    return (KEEP.hazy = E.fill(E.sheet(o.w, o.h), function (i, c) { for (var k = 0; k < 3; k++) c[k] = E.tone(A[k][0][i] * A[k][2] + A[k][1], 0.28); }).c);
  }
  Campus.gloss('g-atmcorr', pic(0.76, function (ctx, w, h, t, C) {                  // a curtain: the farm as it comes through the air, and after the light of the air is taken off
    var q = { x: 0, y: 0, w: w, h: h - 24 }; curtain(ctx, q, t, function () { show(ctx, q, hazy(), FARM); }, ['מה שהגיע', '#ffffff'], function () { show(ctx, q, farm('eye'), FARM); }, ['אחרי התיקון', '#b9f4d2']);
    foot(ctx, w, h, 'מורידים את האור שהאוויר הוסיף', C.text);
  }));
  Campus.gloss('g-window', pic(0.92, function (ctx, w, h, t, C) {                   // the ground through the air, colour after colour: here it is seen, and there the air swallows everything
    var P = function (m) { var v = m < 0.42 ? 0.45 + (m - 0.36) * 5 : 0.9; [[0.76, 0.012, 0.35], [0.94, 0.03, 0.55], [1.13, 0.035, 0.6], [1.38, 0.055, 0.99], [1.88, 0.075, 0.99], [2.62, 0.17, 0.99]].forEach(function (b) { v *= 1 - b[2] * Math.exp(-Math.pow((m - b[0]) / b[1], 2)); }); return K.clamp(v, 0, 1); };
    var S1 = [0.56, 1.38, 1.62, 1.88, 2.2], k = Math.floor(t / 2) % 5, e = L.ease(K.clamp((t / 2 % 1 - 0.55) / 0.45, 0, 1)), m = S1[k] + (S1[(k + 1) % 5] - S1[k]) * e, v = P(m), H = h * 0.47, q = { x: 0, y: 0, w: w, h: H }, y1 = h - 30, y0 = H + 12, X = function (z) { return 6 + (w - 12) * (z - 0.4) / 2.1; }, Y = function (z) { return y1 - (y1 - y0) * z; }, z, p = [];
    dark(ctx, q, function () { show(ctx, q, farm(m < 0.8 ? 'eye' : m < 1.2 ? 'nir' : 'swir'), FARM); ctx.fillStyle = 'rgba(96,112,138,' + (0.98 * (1 - v / 0.9)).toFixed(3) + ')'; ctx.fillRect(0, 0, q.w, q.h); });
    for (z = 0.4; z <= 2.5; z += 0.012) p.push([X(z), Y(P(z))]); L.area(ctx, p, y1, C.a.slice(0, 7) + '33'); L.curve(ctx, p, C.a, 2); K.line(ctx, 6, y1, w - 6, y1, C.muted, 1.2);
    K.line(ctx, X(m), y1, X(m), Y(v), C.you, 2.6); K.dot(ctx, X(m), Y(v), 5, C.you); foot(ctx, w, h, v > 0.55 ? 'כאן האוויר שקוף' : 'כאן האוויר בולע הכול', v > 0.55 ? C.c : C.d);
  }));
  Campus.gloss('g-sunheight', pic(0.82, function (ctx, w, h, t, C) {                // the village with its tower: the Sun goes up, and the shadows get short
    var el = 16 + 56 * L.wave(t, 12), q = { x: 0, y: 0, w: w, h: h - 24 }, az = 70 * D, c = Math.cos(el * D); if (!S.shot('village-ground') || !S.shot('village-skins')) ctx.canvas.waits = true; dark(ctx, q, function () {
      S.draw(ctx, { cam: S.orbitCam({ x: q.x, y: q.y, w: q.w, h: q.h, yaw: -64, pitch: 38, dist: 24, fov: 34, at: [0.2, -1.6, 0.6], upz: 1 }), items: E.town(true), sun: [c * Math.sin(az), c * Math.cos(az), Math.sin(el * D)], shine: 0.15, amb: 0.3, shadow: 13, around: [0, 0, 0] });
      var r = 40, x = w - r - 22, y = q.h - 15, X = x + Math.cos(el * D) * r, Y = y - Math.sin(el * D) * r; ctx.save(); ctx.fillStyle = PLATE; ctx.beginPath(); ctx.roundRect(x - 12, y - r - 11, r + 28, r + 20, 10); ctx.fill(); ctx.restore(); K.line(ctx, x, y, x + r + 8, y, '#ffffff', 1.6); K.line(ctx, x, y, X, Y, '#ffd66e', 1.8); ctx.save(); ctx.strokeStyle = '#ffd66e'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, 15, -el * D, 0); ctx.stroke(); ctx.restore(); L.sun(ctx, X, Y, 5, { you: SUN }, 0.6);
    });
    foot(ctx, w, h, 'שמש בגובה \u2066' + K.fmt(el, 0) + '°\u2069: צל ' + (el < 36 ? 'ארוך' : el < 56 ? 'בינוני' : 'קצר'), C.text);
  }));

  /* ---- topic 5: how one satellite covers the whole Earth ---- */
  function poly(ctx, cam, pts, c) { ctx.save(); ctx.fillStyle = c; ctx.beginPath(); pts.forEach(function (p, i) { var a = cam.at(p); ctx[i ? 'lineTo' : 'moveTo'](a[0], a[1]); }); ctx.closePath(); ctx.fill(); ctx.restore(); }
  Campus.gloss('g-pushbroom', pic(0.96, function (ctx, w, h, t, C) {                // from above: the satellite flies on, and behind it the picture grows line after line
    var q = { x: 0, y: 0, w: w, h: h - 24 }, W = w * 0.62, x = w / 2 - W / 2, y = q.h * (1.2 - 1.3 * ((t / 7 + 0.5) % 1)); dark(ctx, q, function () {
      show(ctx, q, 'fields-60km'); ctx.fillStyle = 'rgba(6,10,20,0.76)'; ctx.fillRect(0, 0, q.w, q.h); ctx.save(); ctx.beginPath(); ctx.rect(x, y, W, q.h - y + 1); ctx.clip(); show(ctx, q, 'fields-60km'); ctx.restore();
      ctx.save(); ctx.fillStyle = 'rgba(245,166,35,0.26)'; ctx.beginPath(); ctx.moveTo(w / 2, y - 40); ctx.lineTo(x, y); ctx.lineTo(x + W, y); ctx.fill(); ctx.restore(); K.line(ctx, x, y, x + W, y, '#ffd66e', 3); L.sat(ctx, w / 2, y - 44, 11, { yaw: 90, pitch: 89.9, turn: -Math.PI / 2, wing: 0 });
    });
    foot(ctx, w, h, 'כל שורה מצולמת בבת אחת', C.text);
  }));
  Campus.gloss('g-swath', pic(0.84, function (ctx, w, h, t, C) {                    // the strip that is photographed in one flight, and how wide it is
    var q = { x: 0, y: 0, w: w, h: h - 24 }, cam = S.orbitCam({ x: 0, y: 0, w: q.w, h: q.h, yaw: -62, pitch: 30, dist: 21, fov: 34, at: [0, -0.3, 1.7], upz: 1 }), X = -7.5 + 15 * ((t / 9 + 0.62) % 1), top = cam.at([X, 0, 6.2]), v = 2.2; space(ctx, q, function () {
      S.draw(ctx, { cam: cam, items: [ground(ctx, 'fields-60km', 15, 10, { c: '#c3ccb4' })], sun: [0.3, -0.4, 0.85], amb: 0.55, shadow: 0 });
      [[[-7.6, -5.1, 0], [7.6, -5.1, 0], [7.6, -v, 0], [-7.6, -v, 0]], [[-7.6, v, 0], [7.6, v, 0], [7.6, 5.1, 0], [-7.6, 5.1, 0]], [[X, -v, 0], [7.6, -v, 0], [7.6, v, 0], [X, v, 0]]].forEach(function (p) { poly(ctx, cam, p, 'rgba(6,10,20,0.72)'); });
      poly(ctx, cam, [[X, 0, 5.7], [X, -v, 0], [X, v, 0]], 'rgba(255,214,110,0.34)'); [-v, v].forEach(function (y) { var a = cam.at([-7.5, y, 0]), b = cam.at([X, y, 0]); K.line(ctx, a[0], a[1], b[0], b[1], '#ffd66e', 1.4); });
      var a = cam.at([X, -v, 0]), b = cam.at([X, v, 0]), m = cam.at([X, 0, 0]); K.arrow(ctx, m[0], m[1], a[0], a[1], '#ffd66e', 2.6); K.arrow(ctx, m[0], m[1], b[0], b[1], '#ffd66e', 2.6); L.sat(ctx, top[0], top[1], 11, { yaw: 62, pitch: 30 });
      L.pill(ctx, '60 ק"מ', K.clamp(b[0] + 34, 40, w - 34), b[1] + 14 > q.h - 14 ? q.h - 14 : b[1] + 14, '#ffd66e', { bg: PLATE, font: K.LABEL, 'in': q });
    });
    foot(ctx, w, h, 'רוחב הפס שמצולם בטיסה אחת', C.text);
  }));
  /* the globe with the strips of the satellite, 60 km wide, 14.6 passes a day, straight down: on which day each point of the picture is photographed for the first time */
  function strips(cam, N, r, x, y) {
    if (KEEP.strips) return KEEP.strips; var c = E.cycle(60), all = Math.floor(46 * c.per), gap = 360 / all, inc = 98.2 * D, cosI = Math.cos(inc), out = new Uint8Array(N * N), at = [], e = cam.eye, ee = S.dot(e, e), i, j, k;
    for (k = 0; k < all; k++) at.push([((40 - k * 360 / c.per) % 360 + 360) % 360, 1 + Math.floor(k / c.per)]); at.sort(function (a, b) { return a[0] - b[0]; });
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var v = cam.ray(x + (2 * (i + 0.5) / N - 1) * r, y + (2 * (j + 0.5) / N - 1) * r), b = S.dot(e, v), z = b * b - ee + 1; if (z < 0) continue; var s = -b - Math.sqrt(z), la = Math.asin(K.clamp(e[2] + v[2] * s, -1, 1)), si = Math.sin(la) / Math.sin(inc); if (Math.abs(si) > 1) continue;
      /* where the pass that goes south over this point crossed the equator on its way north, and how far from there a strip still covers it */
      var u = Math.PI - Math.asin(si), node = (((Math.atan2(e[1] + v[1] * s, e[0] + v[0] * s) - Math.atan2(cosI * Math.sin(u), Math.cos(u)) + 2 * Math.PI * u / 2 / Math.PI / c.per) / D) % 360 + 360) % 360, lim = 30.5 / 6371 / D / Math.sqrt(Math.max(1e-4, Math.cos(la) * Math.cos(la) - cosI * cosI)), n = Math.min(40, Math.ceil(lim / gap) + 1), m = Math.round(node / gap), day = 255;
      for (k = m - n; k <= m + n; k++) { var a = at[((k % all) + all) % all], d = Math.abs(node - a[0]); if (Math.min(d, 360 - d) < lim && a[1] < day) day = a[1]; } out[j * N + i] = day;
    }
    return (KEEP.strips = out);
  }
  Campus.gloss('g-cycle', pic(1, function (ctx, w, h, t, C) {                       // what was not photographed yet is dark: day after day the strips uncover the ball, until after 46 days no gap is left
    var d = 1 + Math.floor((t * 4 + 8) % 54), q = { x: 0, y: 0, w: w, h: h - 24 }, N = 600, cam = S.orbitCam({ x: 0, y: 0, w: w, h: q.h, yaw: 20, pitch: 18, dist: 5.6, fov: 22, at: [0, 0, 0], upz: 1 }), m = cam.at([0, 0, 0]), r = cam.px([0, 0, 0], 1) * 1.03; d = Math.min(46, d); space(ctx, q, function () {
      E.globe(ctx, cam, [20, 0], 0.9); var days = strips(cam, N, r, m[0], m[1]), s = KEEP.strip, i; if (!s) { s = KEEP.strip = E.sheet(N, N); s.day = 0; }
      if (s.day !== d) { s.day = d; for (i = 0; i < N * N; i++) { var on = days[i] && days[i] <= d, z = 4 * i; if (days[i] === d) { s.d[z] = 255; s.d[z + 1] = 214; s.d[z + 2] = 110; s.d[z + 3] = 220; } else { s.d[z] = 6; s.d[z + 1] = 10; s.d[z + 2] = 22; s.d[z + 3] = on ? 0 : 205; } } s.done(); }
      ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(s.c, m[0] - r, m[1] - r, 2 * r, 2 * r); ctx.restore(); L.pill(ctx, 'יום ' + d, w - 10, 17, '#ffd66e', { align: 'right', bg: PLATE, font: K.LABEL });
    });
    foot(ctx, w, h, d < 46 ? 'כהה: עוד לא צולם' : 'כל מקום צולם', d < 46 ? C.text : C.c);
  }));
  Campus.gloss('g-offnadir', pic(0.86, function (ctx, w, h, t, C) {                 // the same tower: from straight above only its roof is seen, and from the side it leans
    if (!S.shot('village-ground') || !S.shot('village-skins')) ctx.canvas.waits = true; function look(q, el) { S.draw(ctx, { cam: S.camera({ x: q.x, y: q.y, w: q.w, h: q.h, eye: [2.2 + 120 * Math.cos(el * D) + 1e-3, -2.4, 120 * Math.sin(el * D)], at: [2.2, -2.4, el > 86 ? 0 : 1.6], up: el > 86 ? [-1, 0, 0] : [0, 0, 1], fov: 4.8, far: 400 }), items: E.town(true), sun: S.unit([0.5, -0.5, 1.3]), shine: 0.15, amb: 0.36, shadow: 12, around: [0, 0, 0] }); }
    var a = 48 - 22 * L.wave(t, 8); twice(ctx, w, h, h - 46, [function (q) { look(q, 89.9); }, 'ישר מלמעלה', C.c], [function (q) { look(q, 90 - a); }, 'מהצד', C.b]); foot(ctx, w, h, 'במבט מהצד בניינים נוטים', C.text);
  }));
  Campus.gloss('g-revisit', pic(0.82, function (ctx, w, h, t, C) {                  // 46 days: how often the same field can be photographed, straight down and with a look to the side
    var W = (w - 14) / 2, a = W / 7, on = Math.floor(t * 4 + 13) % 46; [[1, 3, 'גם במבט הצידה', C.c, GREEN], [0, 46, 'רק ישר למטה', C.b, '#ff9a62']].forEach(function (p) {
      for (var i = 0; i < 46; i++) { var x = p[0] * (W + 14) + W - a * (i % 7 + 0.5), y = 6 + a * (Math.floor(i / 7) + 0.6) * 1.15, hit = i % p[1] === (p[1] === 3 ? 0 : 10), r = a * 0.4; if (hit) { ctx.save(); ctx.globalAlpha = i <= on ? 1 : 0.45; round(ctx, x, y, r + 0.6, function () { show(ctx, { x: x - r - 1, y: y - r - 1, w: 2 * r + 2, h: 2 * r + 2 }, farm('eye'), [330, 125, 60, 60]); }, p[4]); ctx.restore(); } else K.ring(ctx, x, y, r * 0.72, i === on ? C.you : C.muted.slice(0, 7) + '66', i === on ? 2 : 1); }
      T(ctx, p[2], p[0] * (W + 14) + W / 2, h - 46, p[3]); T(ctx, p[1] === 3 ? 'כל 3 ימים' : 'פעם ב-46 ימים', p[0] * (W + 14) + W / 2, h - 30, C.text);
    }); foot(ctx, w, h, 'מתי אפשר לצלם שוב אותו שדה', C.muted);
  }));
  Campus.gloss('g-constellation', pic(1, function (ctx, w, h, t, C) {               // ten satellites on two orbits share the work
    var q = { x: 0, y: 0, w: w, h: h - 24 }, cam = S.orbitCam({ x: 0, y: 0, w: w, h: q.h, yaw: 24, pitch: 18, dist: 7.1, fov: 24, at: [0, 0, 0], upz: 1 }), mid = cam.at([0, 0, 0]), R = 1.2, all = [], k, i; space(ctx, q, function () {
      function P(o, a) { var n = (o ? 66 : -24) * D, c = Math.cos(a), s = Math.sin(a), I = 98.2 * D; return [R * (Math.cos(n) * c - Math.sin(n) * s * Math.cos(I)), R * (Math.sin(n) * c + Math.cos(n) * s * Math.cos(I)), R * s * Math.sin(I)]; }
      for (k = 0; k < 2; k++) for (i = 0; i < 5; i++) { var p = P(k, i / 5 * 2 * Math.PI + k * 0.6 + 0.3 + t * 0.35); all.push([p, S.dot(p, cam.eye) > 0]); }
      function ring(front) { for (k = 0; k < 2; k++) { var path = []; for (i = 0; i <= 90; i++) { var z = P(k, i / 45 * Math.PI), s = cam.at(z), ok = !front || S.dot(z, cam.eye) > 0; if (ok) path.push(s); else { if (path.length > 1) L.curve(ctx, path, 'rgba(245,166,35,0.75)', 1.6); path = []; } } if (path.length > 1) L.curve(ctx, path, 'rgba(245,166,35,0.75)', 1.6); } }
      function fleet(front) { all.forEach(function (o) { if (o[1] !== front) return; var s = cam.at(o[0]); L.sat(ctx, s[0], s[1], front ? 9 : 7, { yaw: 40, pitch: 18, turn: Math.atan2(mid[1] - s[1], mid[0] - s[0]) - Math.PI / 2 }); }); }
      ring(false); fleet(false); E.globe(ctx, cam, [54, 12], 0.35); ring(true); fleet(true);
    });
    foot(ctx, w, h, 'עשרה לוויינים, המתנה קצרה פי 10', C.text);
  }));

  /* ---- topic 6: heat and radar ---- */
  /* the ball as its heat shows it: the watts that left each square metre in March, painted from cold (dark) to hot (bright) */
  var HEAT = [[0, [30, 18, 74]], [0.32, [104, 30, 122]], [0.58, [208, 62, 74]], [0.8, [250, 152, 48]], [1, [255, 238, 158]]];
  function heated(cam, N, r, x, y) {
    if (KEEP.heat) return KEEP.heat; var o = E.read('heat-march'), e = cam.eye, ee = S.dot(e, e); if (!o) return null;
    return (KEEP.heat = E.fill(E.sheet(N, N), function (i, c) {
      var v = cam.ray(x + (2 * (i % N + 0.5) / N - 1) * r, y + (2 * (Math.floor(i / N) + 0.5) / N - 1) * r), b = S.dot(e, v), s = -b - Math.sqrt(Math.max(0, b * b - ee + 1)), P = [e[0] + v[0] * s, e[1] + v[1] * s, e[2] + v[2] * s], l = S.len(P), lo = (Math.atan2(P[1], P[0]) / D + 540) % 360, la = 90 - Math.asin(P[2] / l) / D, m = Math.floor(lo), n = K.clamp(Math.floor(la - 0.5), 0, 178), f = lo - m, g = K.clamp(la - 0.5 - n, 0, 1);
      function at(a, b) { return o.d[4 * (b * 360 + a % 360)]; } var w = ((at(m, n) * (1 - f) + at(m + 1, n) * f) * (1 - g) + (at(m, n + 1) * (1 - f) + at(m + 1, n + 1) * f) * g) / 0.6, z = ramp(HEAT, (w - 135) / 175); c[0] = z[0]; c[1] = z[1]; c[2] = z[2];
    }).c);
  }
  Campus.gloss('g-thermal', pic(1, function (ctx, w, h, t, C) {                     // a curtain over the globe: for the eye half of it is night, and in its own heat all of it shines
    var q = { x: 0, y: 0, w: w, h: h - 24 }, cam = S.orbitCam({ x: 0, y: 0, w: w, h: q.h, yaw: 30, pitch: 10, dist: 5.6, fov: 22.5, at: [0, 0, 0], upz: 1 }), m = cam.at([0, 0, 0]), r = cam.px([0, 0, 0], 1) * 1.0163; function stars() { for (var i = 0; i < 46; i++) K.dot(ctx, w * L.rnd(i, 1), q.h * L.rnd(i, 2), 0.35 + 0.6 * L.rnd(i, 3), 'rgba(226,234,255,0.6)'); }
    curtain(ctx, q, t, function () { ctx.fillStyle = '#070b16'; ctx.fillRect(0, 0, w, q.h); stars(); E.globe(ctx, cam, [-24, 4], 0.02); }, ['לעין', '#ffffff'], function () { stars(); var c = heated(cam, 220, r, m[0], m[1]); if (!c) { ctx.canvas.waits = true; return; } ctx.save(); ctx.beginPath(); ctx.arc(m[0], m[1], r, 0, 7); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, m[0] - r, m[1] - r, 2 * r, 2 * r); ctx.restore(); }, ['בחום', '#ffc48a']);
    foot(ctx, w, h, 'הקרקע פולטת חום גם בלילה', C.text);
  }));
  Campus.gloss('g-active', pic(0.78, function (ctx, w, h, t, C) {                   // one river, by day and at night: the camera waits for the Sun, the radar lights the ground by itself
    var n = K.clamp(1.6 - 2.2 * L.wave(t, 9), 0, 1), i; twice(ctx, w, h, h - 46, [function (q) { show(ctx, q, 'see-flood', [0, 0, 480, 346]); ctx.fillStyle = 'rgba(3,6,16,' + (0.94 * n).toFixed(3) + ')'; ctx.fillRect(q.x, q.y, q.w, q.h); }, 'מצלמה', C.b],
      [function (q) { show(ctx, q, 'see-radar', [0, 0, 480, 346]); for (i = 0; i < 5; i++) { var u = ((t * 0.35 + i / 5) % 1), r = 30 + 190 * u; ctx.save(); ctx.globalAlpha = 0.85 * (1 - u); K.ring(ctx, q.x + q.w / 2, -28, r, TEAL, 2.4); ctx.restore(); } }, 'מכ"ם', C.c]);
    foot(ctx, w, h, n > 0.5 ? 'בלילה רק המכ"ם ממשיך לראות' : 'ביום שניהם רואים', C.text);
  }));
  var UX = Math.sin(35 * D), UY = Math.cos(35 * D);
  /* a ground cut open, k points to a pixel of its picture: the pulse lands on it at (x, y) */
  function land(ctx, name, x, y, k) { var im = S.shot(name), foot = name === 'echo-house' ? 603 : 343; if (!im) { ctx.canvas.waits = true; return; } ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, x - 546 * k, y - foot * k, im.width * k, im.height * k); ctx.restore(); }
  Campus.gloss('g-backscatter', pic(0.96, function (ctx, w, h, t, C) {              // one pulse on water, on soil and on a house: how much comes back, and how bright that makes the pixel
    var W = (w - 12) / 3, H = h - 46, y = H * 0.6, i; [['echo-house', 0.115, 2, '\u2066+2\u2069', 'קיר של בית'], ['echo-soil', 0.17, -8, '\u2066−8\u2069', 'אדמה'], ['echo-lake', 0.17, -23, '\u2066−23\u2069', 'מים שקטים']].forEach(function (p, k) {
      var q = { x: k * (W + 6), y: 0, w: W, h: H }, x = q.x + W * (k ? 0.5 : 0.36), l = y / UY, v = Math.round(255 * Math.pow((p[2] + 26) / 30, 0.8)); dark(ctx, q, function () {
        var g = ctx.createLinearGradient(0, 0, 0, y); g.addColorStop(0, '#0a1530'); g.addColorStop(1, '#2a4468'); ctx.fillStyle = g; ctx.fillRect(q.x, 0, W, H); land(ctx, p[0], x, y, p[1]); ctx.fillStyle = 'rgba(5,9,17,0.3)'; ctx.fillRect(q.x, 0, W, H);
        var a = [x - (k ? 0 : 7), y], b = [x, y - (k ? 0 : 7 * UY / UX)]; K.line(ctx, a[0] - UX * l, a[1] - UY * l, a[0], a[1], 'rgba(255,207,107,0.5)', 1.6); L.flow(ctx, a[0] - UX * l, a[1] - UY * l, a[0], a[1], 5, 0.5, t, '#ffcf6b', 2.8);
        if (k === 0) { K.line(ctx, a[0], a[1], b[0], b[1], 'rgba(255,207,107,0.5)', 1.6); K.line(ctx, b[0], b[1], b[0] - UX * l, b[1] - UY * l, 'rgba(125,240,208,0.75)', 3); L.flow(ctx, b[0], b[1], b[0] - UX * l, b[1] - UY * l, 5, 0.5, t, TEAL, 4.2); }
        else if (k === 1) for (i = 0; i < 6; i++) { var o = (-150 + 24 * i) * D, back = i === 1; if (back) o = Math.atan2(-UY, -UX) + 0.16; L.flow(ctx, x, y, x + Math.cos(o) * (back ? l : 34), y + Math.sin(o) * (back ? l : 34), back ? 5 : 2, 0.5, t, back ? TEAL : 'rgba(255,207,107,0.75)', back ? 2.8 : 1.8); }
        else { K.line(ctx, x, y, x + UX * l, y - UY * l, 'rgba(255,207,107,0.5)', 1.6); L.flow(ctx, x, y, x + UX * l, y - UY * l, 5, 0.5, t, '#ffcf6b', 2.8); }
        ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; ctx.fillRect(q.x, H - 24, W, 24); K.text(ctx, p[3], q.x + W / 2, H - 12, v > 120 ? '#10141c' : '#ffffff', K.LABEL, 'center', false);
      }); K.text(ctx, p[4], q.x + W / 2, H + 15, C.text, K.SMALL, 'center', true);
    });
    foot(ctx, w, h, 'כמה מהפולס חזר, בדציבל', C.text);
  }));
  /* a satellite with a radar, seen small: its middle at (x, y), s points to a metre. It is painted once */
  function radar(ctx, x, y, s, yaw) { var k = 'radar' + s + '/' + yaw, b = Math.ceil(16 * s), c = KEEP[k]; if (!c) { c = KEEP[k] = document.createElement('canvas'); c.width = c.height = 3 * b; S.draw(c.getContext('2d'), { cam: S.orbitCam({ x: 0, y: 0, w: 3 * b, h: 3 * b, yaw: yaw, pitch: 16, dist: 60, fov: 2 * Math.atan(8 / 60) / D, at: [0, 0.2, 0.1] }), items: E.radar(12.3, 35, 40), sun: S.unit([0.5, 0.35, -0.9]), amb: 0.35, shine: 0.5, shadow: 0 }); } ctx.drawImage(c, x - b / 2, y - b / 2, b, b); }
  Campus.gloss('g-corner', pic(0.84, function (ctx, w, h, t, C) {                   // the pulse jumps from the yard to the wall, and the wall sends it back the way it came
    var q = { x: 0, y: 0, w: w, h: h - 24 }, X = w * 0.47, y = q.h * 0.84, s = [30, 24], a = [X - 12, y], d = S.unit([a[0] - s[0], a[1] - s[1], 0]), b = [X, y - 12 * d[1] / d[0]], l = S.len([a[0] - s[0], a[1] - s[1], 0]), e = [b[0] - d[0] * (l - 6), b[1] - d[1] * (l - 6)]; dark(ctx, q, function () {
      var g = ctx.createLinearGradient(0, 0, 0, y); g.addColorStop(0, '#0a1530'); g.addColorStop(1, '#33507a'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, q.h); land(ctx, 'echo-house', X, y, 0.205); ctx.fillStyle = 'rgba(5,9,17,0.22)'; ctx.fillRect(0, 0, w, q.h);
      K.line(ctx, s[0], s[1], a[0], a[1], 'rgba(255,207,107,0.6)', 2); K.line(ctx, a[0], a[1], b[0], b[1], 'rgba(255,207,107,0.6)', 2); K.line(ctx, b[0], b[1], e[0], e[1], 'rgba(125,240,208,0.7)', 2.4); L.flow(ctx, s[0], s[1], a[0], a[1], 5, 0.4, t, '#ffcf6b', 3.4); L.flow(ctx, b[0], b[1], e[0], e[1], 5, 0.4, t, TEAL, 3.8);
      K.dot(ctx, a[0], a[1], 4.4, '#ffcf6b'); K.dot(ctx, b[0], b[1], 4.4, TEAL); radar(ctx, s[0] + 4, s[1], 4, 62);
    });
    foot(ctx, w, h, 'קרקע וקיר מחזירים ישר ללוויין', C.text);
  }));
  Campus.gloss('g-histogram', pic(1, function (ctx, w, h, t, C) {                   // a flood seen by radar: how many pixels there are of each brightness, and the line between the two hills
    var o = E.read('see-radar'), W = 240, H = 173, db = -15 + 5.5 * Math.sin(t * 0.8), lim = Math.round((db + 30) / 35 * 51), ph = h * 0.5, q = { x: 0, y: 0, w: w, h: ph }, y1 = h - 28, y0 = ph + 8, k = KEEP.hist, i, v; if (!o) { ctx.canvas.waits = true; return; }
    if (!k) { k = KEEP.hist = { n: new Float32Array(52), a: new Uint8Array(W * H), s: E.sheet(W, H), lim: -1 }; for (i = 0; i < W * H; i++) { v = o.d[4 * ((346 + 2 * Math.floor(i / W)) * 480 + 2 * (i % W))]; k.a[i] = v; k.n[Math.floor(v / 5)]++; } }
    if (k.lim !== lim) { k.lim = lim; for (i = 0; i < W * H; i++) { v = k.a[i]; var z = 4 * i, wet = v < lim * 5; k.s.d[z] = wet ? 52 : Math.min(255, v * 1.25); k.s.d[z + 1] = wet ? 158 : Math.min(255, v * 1.25); k.s.d[z + 2] = wet ? 246 : Math.min(255, v * 1.25); } k.s.done(); }
    dark(ctx, q, function () { show(ctx, q, k.s.c); }); var a = (w - 12) / 40, top = 0; for (i = 5; i < 45; i++) top = Math.max(top, k.n[i]); for (i = 5; i < 45; i++) L.rect(ctx, 6 + (i - 5) * a, y1 - (y1 - y0) * k.n[i] / top, a - 0.8, (y1 - y0) * k.n[i] / top, i < lim ? SKY : C.muted.slice(0, 7) + 'aa'); K.line(ctx, 6, y1, w - 6, y1, C.muted, 1.2); var x = 6 + (lim - 5) * a; K.line(ctx, x, y0 - 4, x, y1, C.you, 2.6);
    foot(ctx, w, h, Math.abs(db + 15) < 1.6 ? 'הסף בעמק: רק המים נצבעים' : db < -15 ? 'סף נמוך: חלק מהמים חסרים' : 'סף גבוה: גם יבשה נצבעת', Math.abs(db + 15) < 1.6 ? C.c : C.b);
  }));
  Campus.gloss('g-sar', pic(0.98, function (ctx, w, h, t, C) {                      // echo after echo is joined along the flight, and one blot becomes two boats
    var n = 8, k = Math.min(n, 1 + Math.floor((t / 7 + 0.999) % 1 * (n + 1.2))), r = { x: 0, y: h - 24 - 78, w: w, h: 78 }, q = { x: 0, y: 0, w: w, h: h - 24 - 84 }, o = E.read('sar-boats'), W = 160, H = 54, i, X = function (j) { return 26 + (w - 52) * j / (n - 1); }, low = q.h - 6; if (!o) { ctx.canvas.waits = true; }
    space(ctx, q, function () { for (i = 0; i < k; i++) { K.line(ctx, X(i), 30, w / 2, low, 'rgba(255,207,107,0.5)', 1.4); if (i < k - 1) { ctx.save(); ctx.globalAlpha = 0.4; radar(ctx, X(i), 26, 2.6, 78); ctx.restore(); } } K.line(ctx, X(0), 26, X(k - 1), 26, '#ffd66e', 3); radar(ctx, X(k - 1), 26, 3.4, 78); K.dot(ctx, w / 2, low, 4, '#ffffff'); });
    dark(ctx, r, function () {
      if (!o) return; var key = 'sar' + k, c = KEEP[key]; if (!c) { var a = new Float32Array(W * H), m = E.bell(); for (i = 0; i < W * H; i++) { var sx = 3 * (i % W), sy = Math.round(152 + 162 * Math.floor(i / W) / H), z = 4 * (sy * o.w + sx), l = (o.d[z] - 0.25 * o.d[z + 2]) / 200; a[i] = Math.max(0, l - 0.12); } a = E.smear(a, W, H, [160, 110, 60, 36, 20, 10, 4, 0][k - 1]); c = KEEP[key] = E.fill(E.sheet(W, H), function (j, u) { u[0] = u[1] = u[2] = K.clamp(1.3 * a[j] * Math.sqrt(1 + (n - k) * 0.5) + 0.075 + 0.03 * m[j % 60000], 0, 1); }).c; } show(ctx, r, c);
      L.pill(ctx, k < 4 ? 'כתם אחד' : k < 6 ? 'שני כתמים' : 'שתי סירות', w / 2, r.y + r.h - 14, k < 6 ? '#ffc2a8' : '#b9f4d2', { bg: PLATE, font: K.SMALL, h: 20 });
    });
    foot(ctx, w, h, 'הרבה הדים הופכים לאנטנה ענקית', C.text);
  }));
})();
