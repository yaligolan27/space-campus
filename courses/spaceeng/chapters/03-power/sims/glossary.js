/* The small pictures of the glossary of this chapter. They are made of the same real bodies as the demonstrations of its topics: the tap over the bucket, the glass cells of the battery, the panels and the devices
   of our satellite (c0-power.js), and NASA's photographs of the Sun and of the Earth. Each picture says one thing in one line, and it says it already at its first moment: who asked for less motion sees only that one. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, R = window.Real, SAT = H.SAT, D = Math.PI / 180, TAU = 2 * Math.PI;
  /* Words on the page: T. Words on a picture, with a dark rim: word. A story that is told again and again, and its turn, on a picture and on the page: lap, dark, gone (all in 00-tools.js) */
  var pic = L.pic, lap = L.lap, dark = L.dark, gone = L.gone, word = L.word, T = L.label;
  /* Bodies that stand on the page, p pixels to a metre and their point 0 at (x, y), painted once for each key: fn(cam) gives { items, sun, amb, shadow }. Gives the camera, for what moves over them */
  function stand(ctx, w, h, x, y, p, key, fn) {
    var c = H.stage({ w: w, h: h }, x, y, p);
    L.keep(ctx, 'stand' + x + y, { x: 0, y: 0, w: w, h: h }, [p, key], function (g) { var o = fn(c); S.draw(g, { cam: c, items: o.items, sun: o.sun || [-0.45, -0.7, 0.62], shine: 0.35, amb: o.amb == null ? 0.32 : o.amb, shadow: o.shadow || 0, around: o.around }); });
    return c;
  }

  /* ---- topic 1: power and energy, the budget, current and voltage, light, shadow, the electrical system ---- */
  Campus.gloss('g-power', pic(0.98, function (ctx, w, h, t, C, api) {              // the stream is the power, what gathered in the bucket is the energy
    ['tap-bucket', 'tap-water', 'tap-valve', 'tap-stream'].forEach(function (n) { S.shot(n, api.redraw); });
    var q = lap(t + 5.4, 11), m = Math.min(1, q.u / 7.2), wh = 240 * m, on = m < 1, p = (h - 24) * 0.965 / 0.62, x = w * 0.37, y = (h - 24) * 0.5 + 0.262 * p, yl = y - wh / 400 * 0.3 * H.CO * p, xr = x + 0.165 * p;
    H.tap(ctx, x, y, p, { lev: wh / 400, power: 240, on: on, drip: 0, t: t, w: w });
    T(ctx, 'הספק: 240 ואט', x + 0.05 * p, y - 0.363 * p, C.text, K.LABEL, 'left');
    K.line(ctx, xr - 5, yl, xr + 5, yl, C.a, 2); T(ctx, 'אנרגיה:', xr + 10, yl - 9, C.a, K.SMALL, 'left'); T(ctx, K.fmt(wh) + ' ואט-שעה', xr + 10, yl + 8, C.a, K.SMALL, 'left');
    T(ctx, on ? 'עברו ' + K.fmt(60 * m) + ' דקות' : 'שעה אחת של 240 ואט: 240 ואט-שעה', w / 2, h - 10, C.muted);
    gone(ctx, w, h, q.veil);
  }));
  Campus.gloss('g-budget', pic(0.96, function (ctx, w, h, t, C) {                  // who works, and when, along one orbit: the average, the margin and the peak
    var u = (t / 13 + 0.31) % 1, x0 = 5, x1 = w * 0.6, y1 = h - 86, k = (y1 - 12) / 345, X = function (v) { return x0 + (x1 - x0) * v; }, Y = function (v) { return y1 - v * k; };
    var B = [['תמיד', 125, 0, 1, 0, C.a, 'computer'], ['חימום', 50, 0.4, 1, 125, C.b, 'heater'], ['מצלמה', 200, 0.245, 0.395, 125, C.you, 'camera'], ['משדר', 150, 0.62, 0.72, 175, C.c, 'radio']], on = B.map(function (b) { return u >= b[2] && u < b[3]; });
    B.forEach(function (b) { L.rect(ctx, X(b[2]), Y(b[4] + b[1]), X(b[3]) - X(b[2]), b[1] * k, b[5] + 'cc'); });
    [[325, 'שיא: 325 ואט', C.text], [240, 'עם מרווח: 240', C.muted], [200, 'ממוצע: 200', C.text]].forEach(function (r) { var tx = L.wide(ctx, r[1], K.SMALL); K.line(ctx, r[0] === 325 ? X(0.245) : x0, Y(r[0]), w - tx - 7, Y(r[0]), r[2], 1.4, [4, 4]); K.text(ctx, r[1], w - 2, Y(r[0]), r[2], K.SMALL, 'right', true); });
    K.line(ctx, X(u), y1 - 325 * k - 6, X(u), y1 + 2, C.text, 1.6); K.dot(ctx, X(u), y1 + 2, 3.5, C.text);
    stand(ctx, w, h, w / 2, h / 2, 300, on.join(), function (c) { return { items: B.reduce(function (a, b, i) { var it = H.DEV[b[6]]([c.X(w * (0.875 - 0.25 * i)), 0, c.Z(y1 + 33 - (i === 2 ? 2 : 0))], i === 2 ? 0.88 : 1); return a.concat(on[i] ? it : H.dim(it, 0.34)); }, []) }; });
    B.forEach(function (b, i) { var x = w * (0.875 - 0.25 * i), c = on[i] ? C.text : C.muted; L.rect(ctx, x - w * 0.115, y1 + 8, w * 0.23, 3, on[i] ? b[5] : b[5].slice(0, 7) + '44'); K.text(ctx, b[0], x, h - 23, c, K.SMALL, 'center', true); K.text(ctx, b[1] + ' ואט', x, h - 8, c, K.SMALL, 'center', true); });
  }));
  Campus.gloss('g-wire', pic(0.86, function (ctx, w, h, t, C) {                    // the same cable and the same power: many small charges, or a few that carry more each
    var y = [h * 0.31, h * 0.73], p = w, r = 0.032, side = S.toZ([1, 0, 0]);
    for (var n = 0; n < 9; n++) { ctx.save(); ctx.globalAlpha = 0.07; ctx.strokeStyle = C.b; ctx.lineWidth = 52 - 4 * n; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w * 0.27, y[0]); ctx.lineTo(w * 0.73, y[0]); ctx.stroke(); ctx.restore(); }
    stand(ctx, w, h, w / 2, h / 2, p, 'cables', function (c) {
      var it = []; y.forEach(function (yy, i) {
        var z = c.Z(yy); it.push({ m: 'strands', M: S.mat([0, 0, z], side, [r, r, 1.1]), sz: [r, r, 1.1], c: '#c98a4b', metal: 0.8, r: 0.34, e: i ? null : '#ff3c0a', ek: 0.9 });
        [-1, 1].forEach(function (s) { it.push({ m: 'rod', M: S.mat([s * 0.42, 0, z], side, [r * 1.3, r * 1.3, 0.34]), sz: [r * 1.3, r * 1.3, 0.34], c: '#33435f', r: 0.5, metal: 0.02 }); });
      }); return { items: it, sun: [-0.35, -0.6, 0.72], amb: 0.34 };
    });
    [[14, 2.7], [4, 5.1]].forEach(function (o, i) { for (var k = 0; k < o[0]; k++) { var f = (k / o[0] + t * 0.075) % 1, x = f * (w + 16) - 8; K.dot(ctx, x, y[i], o[1] + 1.6, '#0c2036'); K.dot(ctx, x, y[i], o[1], '#8fd0f2'); } });
    [['28 וולט', '8.6 אמפר'], ['100 וולט', '2.4 אמפר']].forEach(function (s, i) { K.text(ctx, s[0], w - 6, y[i] - 27, C.text, K.LABEL, 'right', true); K.text(ctx, s[1], 6, y[i] - 27, C.a, K.LABEL, 'left', true); });
    T(ctx, 'אותם 240 ואט, ופי 13 פחות חום', w / 2, h - 10, C.muted);
  }));
  Campus.gloss('g-sun', pic(0.86, function (ctx, w, h, t, C, api) {                // the light of one square metre at the distance of the Earth covers four of them twice as far
    var X1 = 1.55, X2 = 3.1, corners = function (x, a) { return [[x, a, a], [x, -a, a], [x, -a, -a], [x, a, -a]]; }, c = H.eye({ x: 2, y: 22, w: w - 8, h: h - 46 }, [-3.4, -6.4, 1.9], [1.7, 0, 0], [[-0.02, 0.2, 0], [0, -0.2, 0]].concat(corners(X2, 1), corners(X1, 0.5)), 0.01), at = function (v) { return c.at(v); }, sun = at([0, 0, 0]), one = corners(X1, 0.5).map(at), two = corners(X2, 1).map(at), k;
    function face(p, col, line) { ctx.beginPath(); p.forEach(function (v, i) { if (i) ctx.lineTo(v[0], v[1]); else ctx.moveTo(v[0], v[1]); }); ctx.closePath(); if (col) { ctx.fillStyle = col; ctx.fill(); } if (line) { ctx.strokeStyle = line; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.stroke(); } }
    for (k = 0; k < 4; k++) face([one[k], one[(k + 1) % 4], two[(k + 1) % 4], two[k]], C.you + '10');
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (b) { var p = [[0, 0], [b[0], 0], [b[0], b[1]], [0, b[1]]].map(function (v) { return at([X2, v[0], v[1]]); }), m = at([X2, b[0] / 2, b[1] / 2]); face(p, C.you + '34', C.you); K.text(ctx, '340', m[0], m[1], C.text, K.SMALL, 'center'); });
    for (k = 0; k < 4; k++) face([sun, one[k], one[(k + 1) % 4]], C.you + '1c');
    face(one, C.you + 'a0', C.you);
    for (k = 0; k < 20; k++) { var a = ((k % 5) + 0.5) / 5 - 0.5, b = (Math.floor(k / 5) + 0.5) / 4 - 0.5, f = (t * 0.33 + L.rnd(k, 1)) % 1, x = 0.4 + (X2 - 0.4) * f, v = at([x, x / X1 * a, x / X1 * b]); ctx.globalAlpha = Math.min(1, 7 * (1 - f)); K.dot(ctx, v[0], v[1], 1.8, x < X1 ? C.you : C.you + 'c0'); ctx.globalAlpha = 1; }
    R.sun(ctx, sun[0], sun[1], 15, api, 2.4);
    T(ctx, '1,361 ואט', (one[0][0] + one[1][0]) / 2, Math.min(one[0][1], one[1][1]) - 24, C.text, K.LABEL); T(ctx, 'למטר רבוע', (one[0][0] + one[1][0]) / 2, Math.min(one[0][1], one[1][1]) - 9, C.muted);
    T(ctx, 'רחוק פי שניים: רבע מהאור', w / 2, h - 10, C.muted);
  }));
  Campus.gloss('g-eclipse', pic(0.88, function (ctx, w, h, t, C) {                 // to scale: our satellite at 700 km. The more the light comes from the side of the orbit, the shorter the shadow
    var q = lap(t, 15), turn = L.ease(K.clamp((q.u - 8.2) / 1.8, 0, 1)), beta = 90 * turn, R0 = h * 0.335, cx = w * 0.53, cy = h * 0.485, ro = R0 * 7071 / 6371, f = K.eclipse(700, beta), half = f * Math.PI, b = Math.max(0.4, beta) * D, a = 0.35 - TAU * q.u / 8.2, day = document.documentElement.classList.contains('day');
    var g = ctx.createLinearGradient(cx, 0, Math.min(w, cx + R0 / Math.sin(b)), 0); g.addColorStop(0, day ? 'rgba(40,52,96,0.42)' : 'rgba(0,0,0,0.75)'); g.addColorStop(1, day ? 'rgba(40,52,96,0.05)' : 'rgba(0,0,0,0.1)');
    ctx.save(); ctx.beginPath(); ctx.rect(cx, 0, w - cx, h); ctx.clip(); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, R0 / Math.sin(b), R0, 0, 0, TAU); ctx.fill(); ctx.restore();
    L.keep(ctx, 'earth', { x: cx - R0 - 6, y: cy - R0 - 6, w: 2 * R0 + 12, h: 2 * R0 + 12 }, [Math.round(beta), S.ready], function (x) { S.draw(x, { cam: S.camera({ x: cx - R0 - 6, y: cy - R0 - 6, w: 2 * R0 + 12, h: 2 * R0 + 12, eye: [0, -40, 0], at: [0, 0, 0], up: [0, 0, 1], fov: 2 * Math.atan((R0 + 6) / R0 / 40) / D, far: 60 }), items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], -125))], sun: [-Math.cos(b), -Math.sin(b), 0], amb: 0.1, shine: 0.3, shadow: 0 }); });
    ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.strokeStyle = C.you; ctx.beginPath(); ctx.arc(cx, cy, ro, half, TAU - half); ctx.stroke(); if (half > 0.02) { ctx.strokeStyle = C.e; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, ro, -half, half); ctx.stroke(); }
    [-0.55, 0, 0.55].forEach(function (y) { var l = 26 * Math.cos(b); if (l > 6) K.arrow(ctx, 5, cy + y * R0, 5 + l, cy + y * R0, C.you, 2); });
    var A = Math.atan2(Math.sin(a), Math.cos(a)), dim = Math.abs(A) < half; L.sat(ctx, cx + ro * Math.cos(a), cy + ro * Math.sin(a), 8, { yaw: 42, pitch: 24, glow: dim ? undefined : { wingL: '#2f7bf0', wingR: '#2f7bf0' }, sun: dim ? [0.2, 0.3, 0.9] : [0.35, 0.55, -0.75], turn: a + Math.PI / 2 });
    T(ctx, 'זווית בטא: ' + K.fmt(beta) + '\u00b0', w / 2, 9, C.muted); T(ctx, half > 0.02 ? 'בצל: ' + K.fmt(f * SAT.T) + ' דקות מתוך ' + K.fmt(SAT.T) : 'מסלול זריחה-שקיעה: אין צל', w / 2, h - 10, half > 0.02 ? C.e : C.you, K.LABEL);
    gone(ctx, w, h, q.veil);
  }));
  Campus.gloss('g-eps', pic(0.98, function (ctx, w, h, t, C, api) {                // the source, the storage, the regulator and the distribution, in light and in shadow
    var q = lap(t, 9), sun = q.u < 5.6, lev = sun ? 0.8 + 0.2 * Math.min(1, q.u / 5) : 1 - 0.2 * (q.u - 5.6) / 3.4, f = Math.min(1, w / 230), m = 262 * f, W = [w * 0.27, 44 * f], G = [w * 0.5, 105 * f], B = [w * 0.77, 82 * f], yb = 143 * f, yd = 177 * f, dev = [w * 0.2, w * 0.5, w * 0.8], fc = sun ? C.you : C.c;
    var W1 = [[W[0], W[1]], [W[0], G[1]], [G[0], G[1]]], W2 = [[G[0], G[1]], [B[0], G[1]], [B[0], B[1]]], W3 = [[G[0], G[1]], [G[0], yb]];
    [W1, W2, W3].forEach(function (l) { l.forEach(function (v, i) { if (i) K.line(ctx, l[i - 1][0], l[i - 1][1], v[0], v[1], C.muted, 3); }); }); dev.forEach(function (x) { K.line(ctx, x, yb, x, yd, C.muted, 3); });
    var c = stand(ctx, w, h, w / 2, h / 2, m, 'bodies' + sun, function (c) {
      function at(x, y) { return [c.X(x), 0, c.Z(y)]; }
      var it = H.flat(at(W[0], W[1] - 6), 0.33, 0.2, S.mul(S.turn([0, 0, 1], 12), S.turn([1, 0, 0], 48)), { cell: 0.041, glow: sun ? 0.45 : 0 }), r0 = at(G[0], G[1]), k;
      it.push(H.item(r0, 'box', [0, 0, 0], [0.19, 0.12, 0.1], { c: '#556175', metal: 0.5, r: 0.38 })); for (k = 0; k < 9; k++) it.push(H.item(r0, 'box', [(k - 4) * 0.0205, 0, 0.063], [0.007, 0.112, 0.026], { c: '#98a2b1', metal: 0.7, r: 0.35 }));
      it.push({ m: 'box', M: S.mat(at(w / 2, yb), null, [0.72, 0.024, 0.024]), sz: [0.72, 0.024, 0.024], c: '#c98a4b', metal: 0.85, r: 0.3 });
      ['radio', 'camera', 'computer'].forEach(function (n, i) { it = it.concat(H.DEV[n](at(dev[i], yd), 1)); }); return { items: it, sun: [0.55, -0.42, 0.72], amb: sun ? 0.28 : 0.22 };
    });
    stand(ctx, w, h, B[0], B[1], m, 'battery' + Math.round(lev * 100), function () { return { items: H.cells([0, 0, 0], 0.8, Math.round(lev * 100) / 100, C.c, { n: 4, m: 2 }), sun: [0.55, -0.42, 0.72], amb: 0.3 }; });
    if (sun) { H.flow(ctx, W1, t * 0.55, 4, C.you, 2.8); if (lev < 0.995) H.flow(ctx, [[G[0] + 26, G[1]], W2[1], [B[0], B[1] + 6]], t * 0.7, 2, C.c, 2.8); } else H.flow(ctx, [[B[0], B[1] + 6], W2[1], [G[0] + 26, G[1]]], t * 0.7, 2, C.c, 2.8);
    H.flow(ctx, [[G[0], G[1] + 16], [G[0], yb]], t * 0.8, 1, fc, 2.8);
    H.display(ctx, G[0], G[1] + 1, 44, 17, 'ויסות', '#ffffff'); T(ctx, 'מקור', W[0] - 30, 84 * f, C.text); T(ctx, 'אגירה', B[0] + 14, 95 * f + 3, C.text, K.SMALL, 'left'); T(ctx, 'חלוקה', w * 0.35, yb - 11, C.text);
    T(ctx, sun ? 'באור: הלוחות מזינים את כולם' : 'בצל: הסוללה מזינה את כולם', w / 2, h - 9, sun ? C.you : C.c);
  }));

  /* ---- topic 2: the photon and the electron, three layers, the curve of a cell, a string of cells ---- */
  /* a photon on its way: a short packet of waves with its front at (x, y), going down. The shorter its wave, the more energy it has. It comes out from under the words that end at the height top */
  function photon(ctx, x, y, top, nm, a, col) {
    var wave = K.clamp(nm / 2000 * 36, 7, 30), n = 46, k; if (!(a > 0.02)) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col || H.hue(nm); ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    for (k = Math.max(0, Math.ceil(top - y + n)); k <= n; k++) ctx.lineTo(x + Math.sin(Math.PI * k / n) * 7 * Math.sin(k / wave * TAU), y - n + k); ctx.stroke(); ctx.restore();
  }
  /* a colour of light as the colour of a word: nearer to the colour of the text, so that it can be read by night and by day */
  function said(col, C) { return 'rgb(' + S.mixHex(col, C.text, 0.42).map(function (v) { return Math.round(v * 255); }).join() + ')'; }
  Campus.gloss('g-photon', pic(1.02, function (ctx, w, h, t, C) {                  // a photon that is too weak goes through; a strong one frees an electron
    var u = (t + 2.35) % 4.6, r = 13.2, d = w / 7.4, x0 = w * 0.26 - 2 * d, y0 = h * 0.41, xb = w * 0.26, xr = w * 0.26 + 3.5 * d, yb = y0 + d, hit = 1.25, f = u - hit, BLUE = '#5468ff', i, j;
    [[xb, 'אור כחול', 'אנרגיה: 2.8', BLUE], [xr, 'תת-אדום', 'אנרגיה: 0.9', '#d9604c']].forEach(function (v) { T(ctx, v[1], v[0], 12, said(v[3], C), K.LABEL); T(ctx, v[2], v[0], 29, C.text); });
    L.keep(ctx, 'crystal', { x: 0, y: y0 - d, w: w, h: 4 * d }, [d], function (g) {
      for (j = 0; j < 3; j++) for (i = 0; i < 9; i++) { var x = x0 + i * d, y = y0 + j * d; if (i < 8) L.rect(g, x, y - 1.8, d, 3.6, '#5d6f88'); if (j < 2) L.rect(g, x - 1.8, y, 3.6, d, '#5d6f88'); }
      for (j = 0; j < 3; j++) for (i = 0; i < 9; i++) R.ball(g, x0 + i * d, y0 + j * d, r, '#8da1ba');
    });
    photon(ctx, xr, 40 + u * 62, 38, 1300, Math.min(1, u * 5) * K.clamp((h - 22 - 40 - u * 62) / 14, 0, 1));
    if (f < 0) photon(ctx, xb, 40 + (yb - 44) * u / hit, 38, 450, Math.min(1, u * 5), BLUE);
    else {
      var g0 = K.clamp(f / 0.35, 0, 1), way = Math.min(1, f / 2.6), pts = [[xb, yb], [xb + d * 0.5, yb - d * 0.5], [xb + d * 1.5, yb - d * 0.5], [xb + d * 1.5, yb - d * 1.55], [xb + d * 1.5, yb - d * 2.4]], at = H.along(pts)(way), out = K.clamp((3.2 - f) / 0.4, 0, 1);
      if (g0 < 1) { ctx.save(); ctx.globalAlpha = 1 - g0; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(xb, yb, r + 14 * g0, 0, TAU); ctx.stroke(); ctx.restore(); }
      K.dot(ctx, xb, yb, 6.4, '#10203a'); ctx.save(); ctx.setLineDash([3, 2.6]); ctx.strokeStyle = '#8fd0f2'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xb, yb, 6.4, 0, TAU); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha = out; K.dot(ctx, at[0], at[1], 6.4, '#0c2036'); R.ball(ctx, at[0], at[1], 5, C.a); ctx.restore();
    }
    T(ctx, 'משחרר אלקטרון', xb, h - 30, C.a); T(ctx, 'עובר הלאה', xr, h - 30, C.muted); T(ctx, 'בצורן צריך לפחות 1.1 אלקטרון-וולט', w / 2, h - 10, C.text);
  }));
  Campus.gloss('g-layers', pic(0.92, function (ctx, w, h, t, C) {                  // three thin cells one on another, and each stops its own colours
    var z = [0.86, 0.43, 0], col = ['#1d6f8f', '#7d3a5f', '#6d7a90'], eye = [-0.9, -5.2, 2.5], q = { x: 2, y: 40, w: w * 0.64, h: h - 74 }, c = H.eye(q, eye, [0, 0, 0.4], [[-0.8, -0.55, 0], [0.8, -0.55, 0], [-0.8, 0.55, 0.9], [0.8, 0.55, 0.9]], 0.02), X = [-0.5, 0, 0.5], nm = [500, 690, 1100], u = (t + 1.15) % 3;
    L.keep(ctx, 'slabs', { x: 0, y: 0, w: w, h: h }, [], function (g) {
      var it = []; z.forEach(function (v, i) { it.push({ m: 'box', M: S.mat([0, 0, v], null, [1.6, 1.1, 0.075]), sz: [1.6, 1.1, 0.075], c: col[i], metal: 0.35, r: 0.42 }); });
      S.draw(g, { cam: c, items: it, sun: [-0.35, -0.5, 0.8], shine: 0.3, amb: 0.42, shadow: 0 });
    });
    X.forEach(function (x, i) {
      var a = c.at([x, 0, z[i] + 0.04]), y = 40 + (a[1] - 40) * Math.min(1, u / (0.7 + 0.42 * i)), hitk = u - (0.7 + 0.42 * i), b, k;
      for (k = 0; k < i; k++) { b = c.at([x, 0, z[k] + 0.04]); ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = H.hue(nm[i]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(b[0], b[1], 7, 2.6, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
      if (hitk < 0) photon(ctx, a[0], y, 19, nm[i], 1); else { ctx.save(); ctx.globalAlpha = K.clamp(1.15 - hitk * 0.55, 0, 1); ctx.fillStyle = H.hue(nm[i]); ctx.beginPath(); ctx.ellipse(a[0], a[1], 15, 5.5, 0, 0, TAU); ctx.fill(); ctx.restore(); }
      T(ctx, ['כחול וירוק', 'אדום', 'תת-אדום'][i], Math.max(c.at([0.8, 0.55, z[i]])[0], c.at([0.8, -0.55, z[i]])[0]) + 6, c.at([0.8, 0, z[i]])[1] + 2, H.hue(nm[i]), K.SMALL, 'left');
    });
    T(ctx, 'אור השמש', c.at([0, 0, 0])[0], 9, C.you); T(ctx, 'כל שכבה לוקחת צבע אחר: יחד כ-30%', w / 2, h - 10, C.muted);
  }));
  Campus.gloss('g-iv', pic(0.8, function (ctx, w, h, t, C, api) {                  // the point runs along the curve of a real cell, the rectangle is the power, and a small lamp shows it
    var c = H.cell({ t: 28, sun: 1 }), cy = (t / 9) % 1, v = cy < 0.5 ? c.vmp - (c.vmp - 0.7) * (0.5 - 0.5 * Math.cos(cy * 2 * TAU)) : c.vmp + (c.voc - 0.02 - c.vmp) * (0.5 - 0.5 * Math.cos((cy - 0.5) * 2 * TAU));
    var I = c.I(v), p = v * I, B = { x: w * 0.62, y: 6, w: w * 0.38, h: h - 36 }, o = { x0: 16, x1: w * 0.58, y0: 20, y1: h - 52, xmin: 0, xmax: 2.95, ymin: 0, ymax: 0.58 }, P = H.plot(o), pts = [], k, z = Math.max(B.w / 0.62, B.h / 0.95);
    var a = S.shot('cell-bench', api.redraw), b = S.shot('cell-lamp', api.redraw); ctx.canvas.waits = !(a && b);
    R.inside(ctx, B, function () {
      if (!a || !b) return; var W = z * 2.1, Hh = z * 1.3, x = B.x + B.w / 2 - 0.752 * W, y = B.y + B.h * 0.44 - 0.45 * Hh; ctx.drawImage(a, x, y, W, Hh); S.onBox(ctx, B.x, B.y, B.w, B.h);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.pow(p / c.pmp, 2.2); ctx.drawImage(b, x, y, W, Hh); ctx.restore(); word(ctx, w, K.fmt(p, 1) + ' ואט', B.x + B.w / 2, B.y + B.h - 13, '#FFFFFF', K.LABEL);
    });
    for (k = 0; k <= 120; k++) pts.push([P.X(c.voc * k / 120), P.Y(c.I(c.voc * k / 120))]);
    L.rect(ctx, o.x0, P.Y(I), P.X(v) - o.x0, o.y1 - P.Y(I), C.you + '48'); K.line(ctx, o.x0, o.y0 - 4, o.x0, o.y1, C.muted, 1.4); K.line(ctx, o.x0, o.y1, o.x1, o.y1, C.muted, 1.4); H.curve(ctx, pts, C.a, 3);
    K.ring(ctx, P.X(c.vmp), P.Y(c.imp), 9, C.you, 2); K.dot(ctx, P.X(v), P.Y(I), 5.5, C.text);
    T(ctx, 'זרם', o.x0 - 12, 8, C.a, K.SMALL, 'left'); T(ctx, 'מתח', o.x1 - 12, o.y1 + 13, C.muted); if (P.X(v) - o.x0 > 62 && o.y1 - P.Y(I) > 26) T(ctx, 'הספק', (o.x0 + P.X(v)) / 2, (o.y1 + P.Y(I)) / 2, C.text);
    T(ctx, K.fmt(v, 1) + ' וולט כפול ' + K.fmt(I, 1) + ' אמפר', w / 2, h - 10, C.muted);
  }));
  Campus.gloss('g-string', pic(0.8, function (ctx, w, h, t, C) {                   // one shaded cell stops the current of all of them, and a diode opens a way round it
    var n = 5, y = [h * 0.29, h * 0.74], p = 200, a = 0.185, dx = 0.206, up = S.turn([1, 0, 0], 90), X = function (i) { return (i - 2) * dx; }, c;
    c = stand(ctx, w, h, w / 2, h / 2, p, 'cells', function (c) {
      var it = [], silver = { c: '#c9d0da', metal: 0.85, r: 0.3 }; y.forEach(function (yy, j) {
        var z = c.Z(yy), i; for (i = 0; i < n; i++) {
          it.push({ m: 'cell-cut', M: S.mat([X(i), 0, z], up, [a, a, 1]), sz: [a, a, 1], k: 2, c: i === 3 ? '#0a1222' : '#1b4186', metal: 0.3, r: 0.5, rep: [1, 1] });
          if (i < n - 1) it.push(H.item([X(i) + dx / 2, -0.008, z], 'box', [0, 0, 0], [0.032, 0.004, 0.05], silver));
          if (j) it.push(H.item([X(i), -0.01, z - 0.118], 'rod', [0, 0, 0], [0.018, 0.018, 0.075], { q: S.turn([0, 1, 0], 90), c: '#39424f', r: 0.4 }), H.item([X(i) + 0.022, -0.01, z - 0.118], 'rod', [0, 0, 0], [0.0195, 0.0195, 0.011], { q: S.turn([0, 1, 0], 90), c: '#e6e9ee', r: 0.35 }));
        }
        [-1, 1].forEach(function (s) { it.push(H.item([s * (2 * dx + 0.115), -0.008, z], 'box', [0, 0, 0], [0.05, 0.004, 0.02], silver)); });
      }); return { items: it, sun: [-0.3, -0.75, 0.6], amb: 0.4 };
    });
    y.forEach(function (yy, j) {
      var x3 = w / 2 + X(3) * p, e = dx * p / 2; S.onBox(ctx, x3 - a * p / 2, yy - a * p / 2, a * p, a * p); K.text(ctx, 'צל', x3, yy, '#c8d2ea', K.SMALL, 'center', true);
      if (j) { var yd = yy + 0.118 * p; K.line(ctx, x3 - e, yy, x3 - e, yd, C.you, 1.6); K.line(ctx, x3 - e, yd, x3 + e, yd, C.you, 1.6); K.line(ctx, x3 + e, yd, x3 + e, yy, C.you, 1.6); H.flow(ctx, [[4, yy], [x3 - e, yy], [x3 - e, yd], [x3 + e, yd], [x3 + e, yy], [w - 4, yy]], t * 0.24, 7, C.you, 3); }
      T(ctx, j ? 'עם דיודת מעקף: הזרם עוקף' : 'בלי דיודה: תא אחד חוסם את כולם', w / 2, yy - 32, j ? C.c : C.b);
    });
  }));

  /* ---- topic 3: the angle to the Sun, the years, the losses of a real panel ---- */
  Campus.gloss('g-angle', pic(0.92, function (ctx, w, h, t, C) {                   // a tilted panel stops fewer rays: what is left is the cosine of the angle
    var a = 40 + 40 * Math.cos(1.047 + t * 0.62), cs = Math.cos(a * D), q = S.turn([0, 1, 0], a), c = S.camera({ x: 0, y: 0, w: w, h: h - 22, eye: [-1.9, -7.4, 2.5], at: [0, 0, 0.12], up: [0, 0, 1], fov: 20, far: 40 }), n = S.apply(q, [0, 0, 1]), k, arc = [];
    S.draw(ctx, { cam: c, items: H.flat([0, 0, 0], 1.7, 1.05, q, { cell: 0.2, glow: 0.7 * cs }).concat([H.item([0, 0, 0], 'rod', [0, -0.74, 0], [0.045, 0.045, 0.5], { q: S.toZ([0, -1, 0]), c: '#9aa3b0', metal: 0.8, r: 0.35 }), H.item([0, 0, 0], 'rod', [0, -1.02, 0], [0.13, 0.13, 0.24], { q: S.toZ([0, -1, 0]), c: '#c99a45', metal: 0.7, r: 0.35 })]), sun: [0.1, -0.25, 1], shine: 0.2, amb: 0.34, shadow: 0 });
    for (k = -4; k <= 4; k++) { var x = k * 0.27, hit = Math.abs(x) < 0.85 * cs - 0.01, z = hit ? -x * Math.tan(a * D) : -1.12, u = (t * 0.5 + L.rnd(k + 9, 3)) % 1, f = 1.32 - (1.32 - z) * u, p = c.at([x, 0, 1.32]), e = c.at([x, 0, z]), v = c.at([x, 0, f]), v2 = c.at([x, 0, Math.min(1.32, f + 0.34)]);
      ctx.save(); ctx.globalAlpha = hit ? 0.5 : 0.28; K.line(ctx, p[0], p[1], e[0], e[1], C.you, 1.3); ctx.globalAlpha = hit ? 1 : 0.55; K.line(ctx, v2[0], v2[1], v[0], v[1], C.you, 2.6); if (hit) K.dot(ctx, e[0], e[1], 2.6, C.you); ctx.restore(); }
    S.path(ctx, c, [[0, 0, 0], S.scale(n, 1.0)], C.b, 2, [5, 4]); S.path(ctx, c, [[0, 0, 0], [0, 0, 0.95]], C.text, 1.4, [3, 4]); for (k = 0; k <= 20; k++) arc.push([0.6 * Math.sin(a * D * k / 20), 0, 0.6 * Math.cos(a * D * k / 20)]); S.path(ctx, c, arc, C.b, 2.6);
    T(ctx, 'זווית של \u2066' + K.fmt(a) + '\u00b0\u2069: נשארים ' + K.fmt(cs * 100) + '% מהאור', w / 2, h - 11, C.text);
  }));
  Campus.gloss('g-aging', L.fixed(0.8, function (ctx, w, h, C) {                    // the same panel, year after year: 1.5% less in each of them
    var n = 8, dx = (w - 4) / n, y1 = h - 24, k = (y1 - 26) / 578, up = S.turn([1, 0, 0], 90), P = function (i) { return 578 * Math.pow(0.985, i); }, X = function (i) { return 2 + (i + 0.5) * dx; };
    stand(ctx, w, h, w / 2, h / 2, 300, 'years', function (c) {
      var it = [], i; for (i = 0; i < n; i++) { var hh = P(i) * k / 300 / H.CO, b = (dx - 5) / 300, z = (c.Z(y1) + c.Z(y1 - P(i) * k)) / 2, x = c.X(X(i)); it.push({ m: 'box', M: S.mat([x, 0.012, z], null, [b, 0.02, hh]), sz: [b, 0.02, hh], c: '#c9ccd2', r: 0.5, metal: 0.2 }, { m: 'plate', M: S.mat([x, 0, z], up, [b * 0.88, hh * 0.98, 1]), sz: [b * 0.88, hh * 0.98, 1], k: 2, c: S.mixHex('#1c4a9c', '#3a3a46', i / 11), metal: 0.3, r: 0.4, rep: [2, 11], e: '#2f6fd0', ek: 0.2 * (1 - i / 9) }); }
      return { items: it, sun: [-0.4, -0.8, 0.5], amb: 0.42 };
    });
    T(ctx, '578 ואט', X(0), y1 - P(0) * k - 11, C.text, K.LABEL); T(ctx, '520 ואט', X(7), y1 - P(7) * k - 11, C.text, K.LABEL); K.line(ctx, 0, y1 - 487 * k, w, y1 - 487 * k, C.b, 2, [6, 4]); L.pill(ctx, 'דרושים 487 ואט', w / 2, y1 - 487 * k, C.b, { h: 19, bg: C.bg, font: K.SMALL });
    T(ctx, 'היום הראשון', X(0), h - 10, C.muted); T(ctx, 'אחרי 7 שנים', X(7), h - 10, C.muted);
  }));
  Campus.gloss('g-packing', pic(0.78, function (ctx, w, h, t, C) {                 // where the power of the cells is lost on the way to a real panel
    var on = Math.floor(t / 2.2) % 3, nx = 4, ny = 3, sx = 1.09, sy = 0.76, c = H.eye({ x: 2, y: 2, w: w - 4, h: h - 58 }, [0, -8.6, 9.4], [0, 0, 0], [[-2.25, -1.2, 0], [2.25, -1.2, 0], [-2.25, 1.2, 0], [2.25, 1.2, 0]], 0.02);
    L.keep(ctx, 'board', { x: 0, y: 0, w: w, h: h }, [on], function (g) {
      var it = [], i, j, s = on === 1 ? { c: '#ffb070', e: C.b, ek: 0.9, r: 0.4 } : { c: '#c9d0da', metal: 0.85, r: 0.3 };
      function put(m, p, sz, look) { it.push(Object.assign({ m: m, M: S.mat(p, look.q, sz), sz: sz }, look)); }
      put('box', [0, 0, -0.04], [4.5, 2.4, 0.07], { c: '#b9c0ca', r: 0.4, metal: 0.6 }); put('box', [0, 0, 0], [4.4, 2.3, 0.06], on === 0 ? { c: '#d9702a', e: C.b, ek: 0.75, r: 0.6 } : { c: '#3a4354', r: 0.6, metal: 0.2 });
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var x = (i - (nx - 1) / 2) * sx, y = (j - (ny - 1) / 2) * sy; put('cell-cut', [x, y, 0.045], [0.94, 0.6, 1], { k: 2, c: on === 2 ? '#a8401c' : '#16315f', metal: 0.3, r: 0.5, rep: [1, 1], e: on === 2 ? '#ff6a2a' : null, ek: 0.35 }); if (i < nx - 1) put('box', [x + sx / 2, y, 0.05], [0.2, 0.2, 0.014], s); }
      for (j = 0; j < ny - 1; j++) put('box', [(j % 2 ? -1 : 1) * 2.12, (j - (ny - 1) / 2) * sy + sy / 2, 0.05], [0.06, sy + 0.2, 0.014], s);
      for (j = 0; j < ny; j++) [-1, 1].forEach(function (d) { put('box', [d * 2.09, (j - (ny - 1) / 2) * sy, 0.05], [0.1, 0.2, 0.014], s); });
      S.draw(g, { cam: c, items: it, sun: [-0.3, -0.45, 0.85], shine: 0.3, amb: 0.34, shadow: 0 });
    });
    ['רווחים', 'חיווט', 'חום'].forEach(function (s, i) { var x = w * (0.82 - 0.32 * i); T(ctx, s, x, h - 40, i === on ? C.b : C.muted, i === on ? K.LABEL : K.SMALL); });
    T(ctx, 'מכל 100 ואט של התאים נשארים 77', w / 2, h - 12, C.text);
  }));

  /* ---- topic 4: inside a cell, how deep it is emptied, how much it carries, the balance of an orbit ---- */
  Campus.gloss('g-battery', pic(0.88, function (ctx, w, h, t, C) {                 // the ions cross inside, the electrons have to go round outside
    var T0 = 17, u = (t + 2.6) % T0, dis = u < T0 / 2, soc = dis ? 0.95 - 0.9 * u / (T0 / 2) : 0.05 + 0.9 * (u / (T0 / 2) - 1), top = 2.55, k, N = 20, G = 4, way = 0.2, c = H.eye({ x: 2, y: 4, w: w - 4, h: h - 46 }, [0, -9, 3.2], [0, 0, 1.25], [[-2.35, -0.65, -0.12], [2.35, -0.65, -0.12], [-2.3, 0, top], [2.3, 0, top], [0, 0, top + 0.42]], 0.01);
    function z(g) { return 0.34 + g * 0.37; }
    L.keep(ctx, 'cell', { x: 0, y: 0, w: w, h: h }, [dis], function (g) {
      var it = [], dev = [0, 0, top], cu = { c: '#c98a4b', metal: 0.85, r: 0.3 };
      function put(m, p, sz, look) { it.push(Object.assign({ m: m, M: S.mat(p, look.q, sz), sz: sz }, look)); }
      put('box', [0, 0, -0.06], [4.66, 1.3, 0.12], { c: '#2a303b', metal: 0.4, r: 0.5 }); put('box', [0, 0.62, 0.86], [4.66, 0.05, 1.8], { c: '#2a303b', metal: 0.3, r: 0.6 });
      [[-1, '#c47a3e'], [1, '#c6ccd6']].forEach(function (s) {
        put('box', [s[0] * 2.2, 0, 0.98], [0.09, 1.06, 1.96], { c: s[1], metal: 0.85, r: 0.32 }); put('rod', [s[0] * 2.2, 0, (1.9 + top) / 2], [0.045, 0.045, top - 1.9], cu); put('ball', [s[0] * 2.2, 0, top], [0.045, 0.045, 0.045], cu); put('rod', [s[0] * 1.3, 0, top], [0.045, 0.045, 1.8], { q: S.turn([0, 1, 0], 90), c: cu.c, metal: 0.85, r: 0.3 });
        for (k = 0; k <= G; k++) put('box', [s[0] * 1.38, 0, z(k) - 0.185], [1.56, 1.0, 0.07], s[0] < 0 ? { c: '#4a515e', metal: 0.55, r: 0.34 } : { c: '#b9689f', metal: 0.15, r: 0.45 });
      });
      put('box', [0, 0, 0.88], [0.1, 1.12, 1.76], { c: '#eef3f8', r: 0.8, metal: 0 }); put('box', [0, 0, 0.84], [1.1, 1.0, 1.66], { c: '#7fc4f2', a: 0.16, r: 0.2, metal: 0, noShadow: true });
      it = it.concat(dis ? H.DEV.computer(dev, 6.2) : H.flat(dev, 1.5, 0.72, S.turn([1, 0, 0], 50), { cell: 0.25, glow: 0.45 }));
      S.draw(g, { cam: c, items: it, sun: [0.35, -0.55, 0.75], shine: 0.25, amb: 0.34, shadow: 0 });
    });
    var along = H.along([[-2.2, 0, 1.8], [-2.2, 0, top], [2.2, 0, top], [2.2, 0, 1.8]].map(c.at)), r = c.px([0, -0.4, 0.9], 0.115), e = [], wide = c.px([0, 0, top], dis ? 0.5 : 0.8);
    for (k = N - 1; k >= 0; k--) { var p = K.clamp(((1 - (1 - way - 0.05) * k / (N - 1)) - soc) / way, 0, 1), col = Math.floor(k / G), f = p * p * (3 - 2 * p), x = -0.8 - col * 0.29 + 2.77 * f, v = c.at([x, -0.4 + 0.12 * (k % 2), z(k % G)]); R.ball(ctx, v[0], v[1], r, '#f2b63c'); if (p > 0 && p < 1) e.push(f); }
    e.forEach(function (f) { var v = along(f); if (Math.abs(v[0] - w / 2) > wide) { K.dot(ctx, v[0], v[1], 5, '#0c2036'); K.dot(ctx, v[0], v[1], 3.6, '#8fd0f2'); } });
    T(ctx, 'אלקטרונים', c.at([1.5, 0, top])[0], c.at([1.5, 0, top])[1] + 15, C.a); T(ctx, 'יונים', w / 2, c.at([0, 0.6, 1.76])[1] - 9, C.you);
    T(ctx, 'צד שלילי', c.at([-1.4, 0, 0])[0], h - 31, C.text); T(ctx, 'אלקטרוליט', w / 2, h - 31, C.a); T(ctx, 'צד חיובי', c.at([1.4, 0, 0])[0], h - 31, C.d);
    T(ctx, dis ? 'פריקה: המכשיר עובד' : 'טעינה: הלוח מחזיר הכול', w / 2, h - 11, C.muted);
  }));
  Campus.gloss('g-dod', pic(1.0, function (ctx, w, h, t, C) {                      // two batteries: in every cycle one gives a fifth of itself, the other almost all
    var x = [w * 0.745, w * 0.255], d = [0.2, 0.8], f = 0.5 + 0.5 * Math.sin(t * 1.5 - 0.2);
    d.forEach(function (v, i) {
      var left = Math.round(v * f * 24) / 24; stand(ctx, w, h, x[i], h - 62, 360 * Math.min(1, w / 230), [v, left].join(), function () { return { items: H.cells([0, 0, 0], 1, 1 - v, C.c, { n: 4, m: 1, used: left, usedColor: C.you }), sun: [-0.4, -0.6, 0.7], amb: 0.38 }; });
      T(ctx, 'פריקה של ' + v * 100 + '%', x[i], 11, C.you, w < 215 ? K.SMALL : K.LABEL); T(ctx, i ? '1,500 מחזורים' : '37,000 מחזורים', x[i], h - 38, C.text); T(ctx, i ? '3 חודשים וחצי' : '7 שנים', x[i], h - 20, i ? C.b : C.c, K.LABEL);
    });
  }));
  Campus.gloss('g-soc', pic(0.78, function (ctx, w, h, t, C) {                     // down in the shadow, up in the light, and back to the same line at the end of every orbit
    var dark = SAT.te / SAT.T, u = t / 6 + 0.8, X0 = w * 0.36, X1 = w - 4, y0 = 34, y1 = h - 34, two = 2, level = function (v) { v = v % 1; return v > 1 - dark ? 1 - 0.2 * (v - 1 + dark) / dark : 0.8 + 0.2 * Math.min(1, v / (1 - dark) * 1.12); }, X = function (v) { return X0 + (X1 - X0) * v / two; }, Y = function (l) { return y1 - (y1 - y0) * (l - 0.72) / 0.28; }, now = u % 2, l = level(now), lit = now % 1 < 1 - dark, k, pts = [];
    for (k = 0; k < two; k++) { L.rect(ctx, X(k + 1 - dark), y0 - 6, X(k + 1) - X(k + 1 - dark), y1 - y0 + 6, C.e + '3a'); T(ctx, 'צל', (X(k + 1 - dark) + X(k + 1)) / 2, y1 + 11, C.e); T(ctx, 'אור', (X(k) + X(k + 1 - dark)) / 2, y1 + 11, C.you); }
    K.line(ctx, X0, Y(1), X1, Y(1), C.muted, 1.4, [4, 4]); K.line(ctx, X0, y1, X1, y1, C.muted, 1.4); for (k = 0; k <= 160; k++) pts.push([X(k / 80), Y(level(k / 80 - 1e-6 * (k === 160)))]); L.curve(ctx, pts, C.c, 3);
    K.dot(ctx, X(now), Y(l), 8, C.text + '33'); K.dot(ctx, X(now), Y(l), 5, C.text);
    stand(ctx, w, h, w * 0.15, h - 34, 330, Math.round(l * 100), function () { return { items: H.cells([0, 0, 0], 1.06, Math.round(l * 100) / 100, C.c, { n: 2, m: 2 }), sun: [-0.4, -0.6, 0.7], amb: 0.38 }; });
    T(ctx, K.fmt(l * 100) + '%', w * 0.15, 12, C.text, K.LABEL); T(ctx, 'בכל הקפה היא חוזרת ל-100%', (X0 + X1) / 2, 14, C.text); T(ctx, lit ? 'מתמלאת' : 'מתרוקנת', w * 0.15, h - 10, lit ? C.you : C.e);
  }));
  Campus.gloss('g-density', L.fixed(0.98, function (ctx, w, h, C) {                 // the same energy in two kinds of battery, drawn as large as they are heavy
    var x = [w * 0.77, w * 0.29], y = h - 75, k = 0.62, i, j;
    stand(ctx, w, h, w / 2, y, Math.min(400, (h - 102) / 0.3), 'two', function (c) {
      var it = H.cells([c.X(x[0]), 0, 0], k, 1, C.c, { n: 4, m: 2 }), at = c.X(x[1]), r = 0.036, steel = { c: '#b7bfca', metal: 0.85, r: 0.28 };
      it.push(H.item([at, 0, -0.012], 'box', [0, 0, 0], [0.33, 0.17, 0.02], { c: '#2a303b', metal: 0.5, r: 0.45 }));
      for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) { var p = [at + (i - 1.5) * 0.08, (j - 0.5) * 0.08, 0]; it.push(H.item(p, 'rod', [0, 0, 0.14], [r, r, 0.2], steel), H.item(p, 'ball', [0, 0, 0.24], [r, r, r], steel), H.item(p, 'ball', [0, 0, 0.04], [r, r, r], steel), H.item(p, 'rod', [0, 0, 0.283], [0.007, 0.007, 0.03], { c: '#c98a4b', metal: 0.85, r: 0.3 }), H.item(p, 'rod', [0, 0, 0.14], [r * 1.05, r * 1.05, 0.022], { c: '#39424f', r: 0.5, metal: 0.3 })); }
      return { items: it, sun: [-0.45, -0.65, 0.62], amb: 0.34 };
    });
    T(ctx, 'אותן 800 ואט-שעה', w / 2, 11, C.c, K.LABEL);
    [['ליתיום-יון', '6 ק"ג', '130 בכל ק"ג'], ['ניקל-מימן', '23 ק"ג', '35 בכל ק"ג']].forEach(function (s, i) { T(ctx, s[0], x[i], y + 24, C.muted); T(ctx, s[1], x[i], y + 44, C.text, '700 17px "Noto Sans Hebrew", sans-serif'); T(ctx, s[2], x[i], y + 64, C.text); });
  }));

  /* ---- topic 5: electricity without the Sun: gases, a piece that warms itself, what turns heat into electricity, a chain of fissions ---- */
  Campus.gloss('g-fuelcell', pic(0.98, function (ctx, w, h, t, C) {                // hydrogen and oxygen come in, water goes out, and on the way the electrons have to pass through the device
    var OX = '#ea5a3c', HY = '#f2b63c', top = 2.5, zt = 1.72, k, c = H.eye({ x: 2, y: 2, w: w - 4, h: h - 26 }, [0, -9, 2.9], [0, 0, 1.2], [[-1.85, -0.6, -0.12], [1.85, -0.6, -0.12], [-1.75, 0, top + 0.05], [1.75, 0, top + 0.05], [1.0, 0, -0.5], [0, 0, top + 0.4]], 0.01), r = c.px([0, -0.5, 0.9], 0.095);
    L.keep(ctx, 'fuel', { x: 0, y: 0, w: w, h: h }, [], function (g) {
      var it = [], cu = { c: '#c98a4b', metal: 0.85, r: 0.3 }; function put(m, at, sz, look) { it.push(Object.assign({ m: m, M: S.mat(at, look.q, sz), sz: sz }, look)); }
      put('box', [0, 0.05, -0.05], [3.6, 1.16, 0.1], { c: '#2a303b', metal: 0.4, r: 0.5 }); put('box', [0, 0.6, zt / 2], [3.6, 0.05, zt], { c: '#2a303b', metal: 0.3, r: 0.6 });
      [-1, 1].forEach(function (s) {
        put('box', [s * 1.62, 0, zt / 2], [0.3, 1.1, zt], { c: '#4a515e', metal: 0.55, r: 0.36 }); put('box', [s * 0.46, 0.05, zt / 2], [0.12, 1.06, zt], { c: '#1d222b', metal: 0.2, r: 0.7 }); put('pipe', [s * 1.02, -0.16, zt + 0.22], [0.2, 0.2, 0.5], { c: s < 0 ? '#c9a24a' : '#c8573f', metal: 0.7, r: 0.35 });
        put('rod', [s * 1.62, 0, (zt + top) / 2], [0.045, 0.045, top - zt], cu); put('ball', [s * 1.62, 0, top], [0.045, 0.045, 0.045], cu); put('rod', [s * 1.0, 0, top], [0.045, 0.045, 1.24], { q: S.turn([0, 1, 0], 90), c: cu.c, metal: 0.85, r: 0.3 });
      });
      put('box', [0, 0.05, zt / 2], [0.8, 1.02, zt], { c: '#e9f0f7', metal: 0, r: 0.75 }); put('pipe', [1.02, -0.16, -0.24], [0.2, 0.2, 0.42], { c: '#7fb6e6', metal: 0.5, r: 0.35 });
      S.draw(g, { cam: c, items: it.concat(H.DEV.computer([0, 0, top], 6)), sun: [0.3, -0.6, 0.75], shine: 0.25, amb: 0.34, shadow: 0 });
    });
    function at(x, z) { return c.at([x, -0.5, z]); }
    function pair(x, z, col, s, a) { var v = at(x, z); if (a <= 0) return; R.ball(ctx, v[0] - s * 0.72, v[1], s, col, a); R.ball(ctx, v[0] + s * 0.72, v[1], s, col, a); }
    function ease(u) { u = K.clamp(u, 0, 1); return u * u * (3 - 2 * u); }
    var ring = H.along([[-1.62, -0.5, 1.2], [-1.62, 0, top], [1.62, 0, top], [1.62, -0.5, 1.2]].map(c.at)), half = c.px([0, 0, top], 0.5);
    [0.4, 1.06].forEach(function (z, i) {
      var u = (t / 6 + 0.55 + i / 2) % 1, inn = ease(u / 0.3), over = K.clamp((u - 0.34) / 0.34, 0, 1), out = K.clamp((u - 0.72) / 0.26, 0, 1), v;
      if (u < 0.34) [-1, 1].forEach(function (s) { pair(-1.02 + 0.36 * ease((u - 0.2) / 0.12), 2.1 + (z + s * 0.14 - 2.1) * inn, HY, r, Math.min(1, u * 12)); });
      if (u < 0.7) pair(1.02 - 0.3 * ease((u - 0.2) / 0.12), 2.1 + (z - 2.1) * inn, OX, r * 1.4, Math.min(1, u * 12));
      if (u >= 0.34 && u < 0.72) for (k = 0; k < 4; k++) { v = at(-0.62 + 1.2 * ease(over * 1.15 - k * 0.05), z + (k - 1.5) * 0.15); R.ball(ctx, v[0], v[1], r, HY, 1); v = ring(K.clamp(over * 1.24 - k * 0.08, 0, 1)); if (over * 1.24 - k * 0.08 > 0 && over * 1.24 - k * 0.08 < 1 && Math.abs(v[0] - w / 2) > half) { K.dot(ctx, v[0], v[1], 5, '#0c2036'); K.dot(ctx, v[0], v[1], 3.6, '#8fd0f2'); } }
      if (u >= 0.7) [-1, 1].forEach(function (s) { var a = Math.min(1, (0.74 - out) * 6), e = ease(out * 2.4), p = at(0.74 + 0.28 * e, z + s * 0.17 * (1 - e) - (z + 0.42) * ease(out * 1.5 - 0.4) + s * 0.13 * e); if (a <= 0) return; R.ball(ctx, p[0], p[1], r * 1.4, OX, a); R.ball(ctx, p[0] - r * 1.1, p[1] + r * 1.1, r, HY, a); R.ball(ctx, p[0] + r * 1.1, p[1] + r * 1.1, r, HY, a); });
    });
    var a = c.at([-1.02, -0.16, 2.16]), b = c.at([1.02, -0.16, 2.16]), m = c.at([1.2, -0.16, -0.3]), e = c.at([0, -0.5, 1.6]);
    T(ctx, 'מימן', a[0] + 25, a[1] - 2, '#f2b63c'); T(ctx, 'חמצן', b[0] - 26, b[1] - 2, C.b); T(ctx, 'מים', m[0] + 20, m[1], C.a); T(ctx, 'קרום', w / 2, e[1], '#10142A'); T(ctx, 'כל עוד הגזים זורמים, יש חשמל', w / 2, h - 11, C.text);
  }));
  Campus.gloss('g-decay', L.fixed(0.66, function (ctx, w, h, C, api) {              // the same piece of plutonium after one, two and three half-lives
    var im = S.shot('fuel-heat', function () { api.redraw(); }), r = { x: 0, y: 0, w: w, h: h - 26 }, n = 4, dx = w / n, s = Math.min(dx * 1.95, 116), y = r.h * 0.5; if (!im) { ctx.canvas.waits = true; return; }
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, w, h); S.onBox(ctx, r.x, r.y, r.w, r.h); var a = im.width / 5;
      [5, 4, 2, 0].forEach(function (i, k) { var x = w - (k + 0.5) * dx; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(im, i % 5 * a, Math.floor(i / 5) * a, a, a, x - s / 2, y - s / 2, s, s); ctx.restore(); });
      ['כל החום', 'חצי', 'רבע', 'שמינית'].forEach(function (v, k) { var x = w - (k + 0.5) * dx; word(ctx, w, v, x, 14, '#FFFFFF', K.LABEL); word(ctx, w, ['היום', '88 שנה', '175 שנה', '263 שנה'][k], x, r.h - 13, '#ffd27a'); });
    });
    T(ctx, 'פלוטוניום-238: כל 88 שנה נשאר חצי', w / 2, h - 11, C.text);
  }));
  Campus.gloss('g-heat', pic(0.96, function (ctx, w, h, t, C) {                    // heat runs from the hot side to the cold side, and only a part of it turns off the way as electricity
    var KIND = [['צמד תרמי', 6], ['מנוע סטירלינג', 30], ['הגבול של קרנו', 40]], T0 = 3, i = Math.floor(t / T0) % 3, f = Math.min(1, t % T0 / 0.5), was = KIND[(i + 2) % 3][1], p = t < T0 ? 6 : was + (KIND[i][1] - was) * f * f * (3 - 2 * f), x0 = 50, x1 = w - 58, xm = w * 0.5, y0 = h * 0.44, wide = h * 0.27, up = wide * p / 100, y1 = y0 + wide, r = 14, k;
    stand(ctx, w, h, w / 2, h / 2, 320, 'heat', function (c) {
      var it = [H.item([c.X(27), 0, c.Z((y0 + y1) / 2)], 'box', [0, 0, 0], [44 / 320, 0.12, (wide + 16) / 320], { c: '#ff7a3a', e: '#ff5a1c', ek: 0.75, r: 0.7 }), H.item([c.X(x1 + 5), 0, c.Z((y0 + y1) / 2)], 'box', [0, 0, 0], [10 / 320, 0.16, (wide + 20) / 320], { c: '#9fb0c4', metal: 0.7, r: 0.35 })], n;
      for (n = 0; n < 6; n++) it.push(H.item([c.X(x1 + 32), 0, c.Z(y0 - 4 + (wide + 8) * n / 5)], 'box', [0, 0, 0], [44 / 320, 0.16, 0.012], { c: '#b9c8da', metal: 0.65, r: 0.35 }));
      return { items: it.concat(H.DEV.computer([c.X(xm), 0, c.Z(h * 0.155)], 1.15)), sun: [-0.3, -0.7, 0.6], amb: 0.36 };
    });
    /* the stream of heat, and the part that leaves it: their widths are the shares */
    var g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, C.b); g.addColorStop(1, C.b + '55'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, y0 + up); ctx.lineTo(x1, y0 + up); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fill();
    var foot = h * 0.155 + 27; ctx.fillStyle = C.a; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xm - up / 2 - r, y0); ctx.quadraticCurveTo(xm - up / 2, y0, xm - up / 2, y0 - r); ctx.lineTo(xm - up / 2, foot); ctx.lineTo(xm + up / 2, foot); ctx.lineTo(xm + up / 2, y0 - r); ctx.quadraticCurveTo(xm + up / 2, y0 + up, xm - up / 2 - r, y0 + up); ctx.lineTo(x0, y0 + up); ctx.closePath(); ctx.fill();
    for (k = 0; k < 9; k++) { var u = (t * 0.22 + L.rnd(k + 3, 5)) % 1; ctx.save(); ctx.globalAlpha = Math.min(1, 6 * u, 6 * (1 - u)) * 0.85; K.dot(ctx, x0 + (x1 - x0) * u, y0 + up + (wide - up) * (0.12 + 0.76 * (k + 0.5) / 9), 2.4, '#fff2dd'); ctx.restore(); }
    T(ctx, '\u2066538\u00b0\u2069', 27, y1 + 20, C.b, K.LABEL); T(ctx, '\u2066210\u00b0\u2069', x1 + 30, y1 + 20, C.a, K.LABEL); T(ctx, K.fmt(p) + '% חשמל', xm + 42 + up / 2, y0 - 24, C.a, K.LABEL); T(ctx, K.fmt(100 - p) + '% נפלטים לחלל', w / 2 - 2, y1 + 20, C.text); T(ctx, KIND[i][0], w / 2, h - 13, C.text, K.LABEL);
  }));
  Campus.gloss('g-fission', pic(0.84, function (ctx, w, h, t, C) {                 // one fission sets off the next, and the control rods swallow the other neutrons
    var T0 = 2.6, v = t / T0 + 0.2, g = Math.floor(v), f = v - g, d = w * 0.52, y = h * 0.45, glide = K.clamp((f - 0.35) / 0.65, 0, 1), sh = glide * glide * (3 - 2 * glide), k, i, X = function (n) { return w * 0.4 + (n - g - sh) * d; };
    stand(ctx, w, h, w / 2, h / 2, 300, 'rods', function (c) { return { items: [0.1, 0.8].map(function (u) { return H.item([0, 0, c.Z(h * u)], 'rod', [0, 0, 0], [0.036, 0.036, w / 300 + 0.1], { q: S.turn([0, 1, 0], 90), c: '#5f6b7d', metal: 0.7, r: 0.35 }); }), sun: [-0.3, -0.7, 0.6] }; });
    function lump(x, yy, n, s, a, seed) { for (i = n - 1; i >= 0; i--) { var q = Math.sqrt((i + 0.4) / n) * s, b = i * 2.39996 + seed; R.ball(ctx, x + q * Math.cos(b), yy + q * Math.sin(b), 5.2, (i + seed) % 2 ? '#ea5a3c' : '#93a7c0', a); } }
    for (k = g - 1; k <= g + 2; k++) {
      var age = (v - k) * T0, x = X(k); if (x < -60 || x > w + 60) continue;
      if (age < 0) { lump(x, y, 22, 21, 1, k & 1); continue; }
      var e = 1 - Math.exp(-age * 2.6), a = Math.min(1, Math.max(0, 1.9 - age * 0.62)), fl = Math.max(0, 1 - age * 1.7);
      if (fl > 0) { var gr = ctx.createRadialGradient(x, y, 2, x, y, 40); gr.addColorStop(0, '#ffc45a'); gr.addColorStop(1, '#ffc45a00'); ctx.save(); ctx.globalAlpha = fl * 0.8; ctx.fillStyle = gr; ctx.fillRect(x - 40, y - 40, 80, 80); ctx.restore(); }
      lump(x - 17 * e, y - 13 * e, 12, 14, a, k & 1); lump(x + 8 * e, y + 19 * e, 10, 13, a, 1 - (k & 1));
      [[-1, 0.1], [1, 0.8]].forEach(function (s) { var u = K.clamp(age / 0.75, 0, 1), yy = y + (h * s[1] - s[0] * 11 - y) * u; if (u < 1) R.ball(ctx, x + 30 * u, yy, 4.6, '#c9d6e6', 1); });
      var nx = x + (X(k + 1) - x) * K.clamp(age / T0, 0, 1); if (age < T0 * 0.97) { K.line(ctx, Math.max(x + 14, nx - 26), y, nx, y, C.text, 1.5, [3, 4]); R.ball(ctx, nx, y, 4.6, '#c9d6e6', 1); }
    }
    L.pill(ctx, 'מוט בקרה', w - 42, h * 0.1, C.text, { h: 18, bg: C.bg, font: K.SMALL }); T(ctx, 'נויטרון אחד ממשיך את השרשרת', w / 2, h - 11, C.text);
  }));

  /* ---- topic 6: what is done with every watt, and what keeps one fault from pulling the others down ---- */
  Campus.gloss('g-shunt', pic(0.96, function (ctx, w, h, t, C) {                   // the regulator fills the battery, and when it is full it sends the rest to a resistor
    var T0 = 9, u = (t + 5.2) % T0, full = u > 4.4, lev = full ? 1 : Math.round((0.8 + 0.2 * u / 4.4) * 50) / 50, p = 330, xs = w * 0.79, xr = w * 0.27, yt = h * 0.17, yb = h * 0.42, x1 = w * 0.74, x2 = w * 0.24, yd = h * 0.64, hot = full && u < T0 - 0.15;
    K.line(ctx, xs, yt, xr, yt, C.muted, 3); K.line(ctx, xr, yt, xr, yb, C.muted, 3); K.line(ctx, x2, yb, x2, yd, C.muted, 3); K.line(ctx, x1, yb, x1, yb + 10, C.muted, 3);
    stand(ctx, w, h, w / 2, h / 2, p, [lev, hot].join(), function (c) {
      var it = H.flat([c.X(xs), 0, c.Z(yt)], 0.24, 0.13, S.mul(S.turn([0, 0, 1], 9), S.turn([1, 0, 0], 52)), { cell: 0.04, glow: 0.4 }), a = [c.X(xr), 0, c.Z(yt + 4)], k, res = H.DEV.heater([c.X(x2), 0, c.Z(yd + 6)], 1.35);
      it.push(H.item(a, 'box', [0, 0, 0], [0.23, 0.12, 0.13], { c: '#556175', metal: 0.5, r: 0.38 })); for (k = 0; k < 9; k++) it.push(H.item(a, 'box', [(k - 4) * 0.025, 0, 0.078], [0.009, 0.115, 0.03], { c: '#98a2b1', metal: 0.7, r: 0.35 }));
      it.push(H.item([c.X((x1 + x2) / 2), 0, c.Z(yb)], 'box', [0, 0, 0], [(x1 - x2) / p + 0.05, 0.026, 0.026], { c: '#c98a4b', metal: 0.85, r: 0.3 }));
      return { items: it.concat(H.cells([c.X(x1), 0, c.Z(yd + 22)], 0.62, lev, C.c, { n: 4, m: 2 }), hot ? res : H.dim(res, 0.5)), sun: [-0.4, -0.6, 0.7], amb: 0.32 };
    });
    H.display(ctx, xr, yt + 4, 62, 24, '500 ואט', '#ffd27a');
    H.flow(ctx, [[xs - 38, yt], [xr + 42, yt]], t * 0.7, 3, C.you, 3); H.flow(ctx, full ? [[xr, yb - 14], [xr, yb], [x2, yb], [x2, yd - 14]] : [[xr, yb], [x1, yb], [x1, yd - 26]], t * 0.6, full ? 2 : 4, full ? C.b : C.you, 3);
    T(ctx, full ? '100%' : K.fmt(lev * 100) + '%', x1, h - 31, full ? C.c : C.text, K.LABEL); T(ctx, 'נגד', x2, h - 31, hot ? C.b : C.muted, K.LABEL);
    T(ctx, full ? 'הסוללה מלאה: העודף הופך לחום' : 'הסוללה נטענת', w / 2, h - 11, C.text);
  }));
  Campus.gloss('g-bus', pic(0.9, function (ctx, w, h, t, C) {                      // all the devices hang on one copper bar: one shorts, its switch lets it go, and the others work on
    var T0 = 10, u = (t + 5.6) % T0, st = u < 3.2 ? 0 : u < 5.2 ? 1 : 2, p = 330, yb = h * 0.2, ys = h * 0.375, yd = h * 0.62, X = [0.87, 0.625, 0.375, 0.125].map(function (v) { return v * w; }), DEV = [H.DEV.computer, H.DEV.receiver, H.DEV.radio, H.DEV.camera], k;
    X.forEach(function (x, i) { var cut = i === 3 && st === 2; K.line(ctx, x, yb, x, cut ? ys - 10 : yd, i === 3 && st === 1 ? C.b : C.muted, i === 3 && st === 1 ? 5 : 3); if (cut) K.line(ctx, x, ys + 10, x, yd, C.muted, 3); });
    stand(ctx, w, h, w / 2, h / 2, p, st, function (c) {
      var it = [H.item([0, 0, c.Z(yb)], 'box', [0, 0, 0], [(w - 10) / p, 0.034, 0.034], { c: '#c98a4b', metal: 0.85, r: 0.3 })];
      X.forEach(function (x, i) {
        var q = [c.X(x), 0, c.Z(yd)], cut = i === 3 && st === 2, b = DEV[i](q, i === 0 ? 1.18 : 1.3), s = [c.X(x), -0.03, c.Z(ys)]; it = it.concat(st === 1 || cut ? H.dim(b, st === 1 && i < 3 ? 0.6 : 0.8) : b);
        it.push(H.item(s, 'box', [0, 0.02, 0], [0.05, 0.02, 0.085], { c: '#39424f', metal: 0.3, r: 0.5 }), H.item(s, 'box', [cut ? 0.018 : 0, -0.012, cut ? 0.006 : 0], [0.013, 0.013, 0.066], { q: S.turn([0, 1, 0], cut ? 38 : 0), c: cut ? '#ff8a4a' : '#e6e9ee', r: 0.4, metal: 0.2 }));
      });
      return { items: it, sun: [-0.4, -0.6, 0.7], amb: 0.32 };
    });
    if (st === 1) { var a = 0.6 + 0.4 * Math.sin(t * 17), gr = ctx.createRadialGradient(X[3], yd, 2, X[3], yd, 34); gr.addColorStop(0, '#fff2dd'); gr.addColorStop(0.25, C.b); gr.addColorStop(1, C.b + '00'); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = gr; ctx.fillRect(X[3] - 34, yd - 34, 68, 68); ctx.restore(); H.flow(ctx, [[X[3], yb], [X[3], yd]], t * 2.4, 5, C.b, 3.6); }
    else for (k = 0; k < (st ? 3 : 4); k++) H.flow(ctx, [[X[k], yb + 8], [X[k], yd - 20]], t * 0.7 + k * 0.3, 2, C.you, 3);
    T(ctx, 'פס החשמל', w - 36, 12, C.text); T(ctx, st === 1 ? '6 וולט' : '28 וולט', 32, 12, st === 1 ? C.b : C.c, K.LABEL);
    ['מחשב', 'מקלט', 'משדר', 'מצלמה'].forEach(function (s, i) { T(ctx, s, X[i], h - 36, i === 3 && st ? C.b : st === 1 ? C.muted : C.text); });
    T(ctx, ['כולם מחוברים לאותו פס', 'קצר במצלמה: המתח צונח לכולם', 'המתג ניתק רק את המצלמה'][st], w / 2, h - 12, C.text);
  }));
  /* ---- five more: a battery that empties once, two of the same thing, what is switched off first, taking care of itself only, a wing that follows the Sun ---- */
  Campus.gloss('g-primary', pic(0.94, function (ctx, w, h, t, C) {                 // Sputnik 1 lived on batteries that cannot be charged: three weeks, and then silence
    var T0 = 11.5, q = lap(t + 5.2, T0), day = Math.min(21, 21 * q.u / 8), on = day < 21, r = { x: 0, y: 0, w: w * 0.7, h: h - 46 }, p = r.w / 3.6, x = r.w * 0.68, y = r.h * 0.4, lev = Math.round(24 * (1 - day / 21)) / 24, k;
    S.onBox(ctx, r.x, r.y, r.w, r.h);
    L.inside(ctx, r, function () {
      var cam = S.orbitCam({ x: 0, y: 0, w: r.w, h: r.h, yaw: 56, pitch: -10, dist: 40, fov: 2 * Math.atan(r.h / 2 / (40 * p)) / D, at: [0, 0, 0], shift: [x / r.w - 0.5, y / r.h - 0.5] }), it = [{ m: 'ball', M: S.mat([0, 0, 0], null, [0.29, 0.29, 0.29]), c: '#dfe4ec', metal: 0.92, r: 0.2 }, { m: 'ring', M: S.mat([0, 0, 0], S.toZ([1, 0, 0]), [0.292, 0.292, 0.1]), c: '#8e98a6', metal: 0.85, r: 0.35 }];
      [[35, 0], [-35, 0], [0, 35], [0, -35]].forEach(function (a) {              // four antennas swept back, 2.4 and 2.9 metres long
        var d = S.unit([-1, Math.tan(a[0] * D), Math.tan(a[1] * D)]), l = a[0] ? 2.4 : 2.9, z = S.toZ(d); it.push({ m: 'rod', M: S.mat(S.scale(d, 0.24 + l / 2), z, [0.013, 0.013, l]), c: '#c9d0da', metal: 0.7, r: 0.3 }, { m: 'rod', M: S.mat(S.scale(d, 0.33), z, [0.034, 0.034, 0.16]), c: '#aab3c0', metal: 0.8, r: 0.3 });
      });
      ctx.fillStyle = '#050a16'; ctx.fillRect(0, 0, r.w, r.h); S.stars(ctx, cam, { a: 0.7 }); S.limb(ctx, r, { lon: 20, lat: 30, cx: r.w * 0.4, gy: r.h - 20, r: 420, km: 420 / 6371, cover: 0.7 });
      if (on) for (k = 0; k < 3; k++) { var v = (t * 0.7 + k / 3) % 1; ctx.save(); ctx.globalAlpha = 0.85 * (1 - v) * Math.min(1, v * 6); ctx.strokeStyle = '#ffc233'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 24 + 54 * v, -0.75, 0.75); ctx.stroke(); ctx.restore(); }
      S.draw(ctx, { cam: cam, items: it, sun: [0.55, 0.45, -0.7], shine: 0.6, amb: 0.36, shadow: 0 });
      word(ctx, r.w, on ? 'ביפ… ביפ…' : 'שקט', r.w - 32, r.h * 0.68, on ? '#ffc233' : '#FFFFFF', K.LABEL); dark(ctx, r, q.veil);
    });
    stand(ctx, w, h, w * 0.86, r.h - 27, (r.h - 60) / 0.31, lev, function () { return { items: H.cells([0, 0, 0], 1, lev, '#f5a623', { n: 2, m: 1 }), sun: [-0.4, -0.6, 0.7], amb: 0.38 }; });
    T(ctx, 'סוללות', w * 0.86, 12, C.text); T(ctx, Math.round(100 * (1 - day / 21)) + '%', w * 0.86, r.h - 5, on ? C.text : C.b, K.LABEL);
    T(ctx, on ? 'ספוטניק 1, יום ' + Math.max(1, Math.ceil(day)) + ' בחלל' : 'ספוטניק 1, אחרי שלושה שבועות', w / 2, h - 28, C.text); T(ctx, 'מתרוקנת פעם אחת, ואי אפשר לטעון', w / 2, h - 9, C.text);
  }));
  Campus.gloss('g-twin', pic(0.96, function (ctx, w, h, t, C) {                    // two batteries, and each of them can do the work alone: one breaks, and the computer does not even notice
    var T0 = 10, u = (t + 6) % T0, st = u < 3.4 ? 0 : u < 4.8 ? 1 : 2, x = [w * 0.77, w * 0.23], yb = h - 48, yc = h * 0.25, p = 300, yt = yb - 0.345 * p, k, full = 0.82;
    x.forEach(function (X, i) {
      var cut = i === 1 && st, c = cut ? C.muted : C.c, mid = w / 2 + (i ? -1 : 1) * 17; ctx.save(); if (cut) ctx.globalAlpha = 0.45; K.line(ctx, X, yt, X, yc, c, 3); if (!cut) K.line(ctx, X, yc, mid, yc, c, 3); else K.line(ctx, X + 24, yc, mid, yc, c, 3); ctx.restore();
      if (!cut) H.flow(ctx, [[X, yt], [X, yc], [mid, yc]], t * (st ? 0.8 : 0.4), st ? 5 : 3, C.c, 3.4);
      if (cut) { ctx.save(); ctx.translate(X, yc); ctx.rotate(-0.6); K.line(ctx, 0, 0, 21, 0, C.b, 3.4); ctx.restore(); K.dot(ctx, X, yc, 3.6, C.b); K.dot(ctx, X + 24, yc, 3.6, C.muted); }
    });
    stand(ctx, w, h, w / 2, h / 2, p, st ? 'one' : 'two', function (c) {
      var bad = H.cells([c.X(x[1]), 0, c.Z(yb)], 1, st ? 0.12 : full, C.c, { n: 3, m: 1 }); return { items: H.cells([c.X(x[0]), 0, c.Z(yb)], 1, full, C.c, { n: 3, m: 1 }).concat(st ? H.dim(bad, 0.36) : bad, H.DEV.computer([0, 0, c.Z(yc)], 1.35)), sun: [-0.4, -0.6, 0.7], amb: 0.36 };
    });
    if (st === 1) { var a = 0.55 + 0.45 * Math.sin(t * 19), g = ctx.createRadialGradient(x[1], yt, 1, x[1], yt, 30); g.addColorStop(0, '#fff2dd'); g.addColorStop(0.3, C.b); g.addColorStop(1, C.b.slice(0, 7) + '00'); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x[1] - 30, yt - 30, 60, 60); ctx.restore(); }
    T(ctx, 'המחשב עובד', w / 2, 11, C.text); T(ctx, 'סוללה א׳', x[0], h - 31, C.text); T(ctx, st ? 'התקלקלה' : 'סוללה ב׳', x[1], h - 31, st ? C.b : C.text);
    T(ctx, st ? 'השנייה ממשיכה לבד' : 'שתיים, וכל אחת מספיקה לבדה', w / 2, h - 10, C.text);
  }));
  Campus.gloss('g-shed', pic(0.98, function (ctx, w, h, t, C) {                    // the electricity gets less, and the switches go down one after the other: the camera first, the receiver never
    var N = [['מקלט', 10, 'receiver'], ['מחשב', 40, 'computer'], ['חימום', 50, 'heater'], ['משדר', 150, 'radio'], ['מצלמה', 200, 'camera']], T0 = 13, u = (t + 6.6) % T0, sum = [0, 10, 50, 100, 250, 450], give = u < 1.6 ? 450 : u < 5.6 ? 450 - 350 * L.ease((u - 1.6) / 4) : u < 10.6 ? 100 : u < 12 ? 100 + 350 * L.ease((u - 10.6) / 1.4) : 450, p = 262, X = N.map(function (n, i) { return w * (0.9 - 0.2 * i); }), y0 = 42, yd = h * 0.44, ys = h * 0.71, shown = Math.round(give / 10) * 10, on = sum.slice(1).map(function (s) { return shown >= s; }), k, e;
    for (k = 0; k < 5 && give > sum[k + 1] - 0.01; k++); e = k >= 5 ? 5 : k + (give - sum[k]) / (sum[k + 1] - sum[k]);
    L.round(ctx, w * 0.0, y0 - 6, w, 12, 6, C.muted.slice(0, 7) + '40'); L.round(ctx, w - w * e / 5, y0 - 6, w * e / 5, 12, 6, '#f5a623');
    X.forEach(function (x, i) { K.line(ctx, x, y0 + 8, x, yd - 22, on[i] ? '#f5a623' : C.muted.slice(0, 7) + '66', 2.4); if (on[i]) H.flow(ctx, [[x, y0 + 8], [x, yd - 20]], t * 0.9 + i * 0.3, 1, '#f5a623', 3); });
    stand(ctx, w, h, w / 2, h / 2, p, on.join(), function (c) {
      return { items: N.reduce(function (a, n, i) {
        var d = H.DEV[n[2]]([c.X(X[i]), 0, c.Z(yd)], 1.18), s = [c.X(X[i]), 0, c.Z(ys)]; a = a.concat(on[i] ? d : H.dim(d, 0.36));
        a.push(H.item(s, 'box', [0, 0.02, 0], [0.092, 0.03, 0.19], { c: '#b4bdcb', metal: 0.05, r: 0.5 }), H.item(s, 'box', [0, 0.002, 0], [0.05, 0.012, 0.1], { c: '#2a3240', r: 0.6 }), H.item(s, 'box', [0, -0.022, on[i] ? 0.022 : -0.022], [0.036, 0.05, 0.036], { q: S.turn([1, 0, 0], on[i] ? 24 : -24), c: on[i] ? '#2fae7c' : '#ff8a4a', r: 0.4, metal: 0.05 }));
        return a;
      }, []), sun: [-0.4, -0.7, 0.6], amb: 0.36 };
    });
    T(ctx, 'החשמל שיש: ' + K.fmt(shown) + ' ואט', w / 2, 14, C.text, K.LABEL);
    N.forEach(function (n, i) { T(ctx, n[0], X[i], h - 34, on[i] ? C.text : C.b); });
    T(ctx, 'המצלמה כבה ראשונה, המקלט אף פעם', w / 2, h - 11, C.text);
  }));
  Campus.gloss('g-safe', pic(1.0, function (ctx, w, h, t, C) {                     // something went wrong: the satellite turns its wings to the Sun, puts the camera and the transmitter out and waits
    var T0 = 14, u = (t + 6.2) % T0, st = u < 2.4 ? 0 : u < 3.8 ? 1 : u < 13 ? 2 : 3, turn = st === 0 ? 0 : st === 1 ? 0 : st === 2 ? L.ease(K.clamp((u - 3.8) / 1.8, 0, 1)) : 1 - L.ease(u - 13), on = st < 2 || st === 3, r = { x: 0, y: 0, w: w, h: h * 0.57 }, sx = w * 0.13, sy = 24, x = w * 0.56, y = r.h * 0.56, s = r.h * 0.175, a = Math.atan2(sx - x, y - sy), k;
    S.onBox(ctx, r.x, r.y, r.w, r.h);
    L.inside(ctx, r, function () {
      var cam = S.orbitCam({ x: 0, y: 0, w: r.w, h: r.h, dist: 40, yaw: 20, pitch: 20, fov: 12 }); ctx.fillStyle = '#050a16'; ctx.fillRect(0, 0, r.w, r.h); S.stars(ctx, cam, { a: 0.7 });
      S.limb(ctx, r, { lon: 20, lat: 30, cx: w * 0.56, gy: r.h - 17, r: 460, km: 460 / 6371, cover: 0.7 }); L.sun(ctx, sx, sy, 13, C, 3);
      for (k = -1; k <= 1; k++) { var n = [Math.cos(a), Math.sin(a)], d = [Math.sin(a), -Math.cos(a)], o = k * 17 * (0.55 + 0.45 * turn), b = [x + d[0] * 13 + n[0] * o, y + d[1] * 13 + n[1] * o], f = [sx - d[0] * 20 + n[0] * o * 0.7, sy - d[1] * 20 + n[1] * o * 0.7]; ctx.save(); ctx.globalAlpha = 0.45 + 0.35 * turn; K.line(ctx, f[0], f[1], b[0], b[1], '#ffc233', 1.6, [6, 5]); ctx.restore(); }
      if (!on) for (k = 0; k < 2; k++) { var v = (t * 0.45 + k / 2) % 1; ctx.save(); ctx.globalAlpha = 0.9 * (1 - v) * Math.min(1, v * 6); ctx.strokeStyle = '#7fd4ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w * 0.86, r.h - 11, 8 + 58 * v, -2.75, -1.75); ctx.stroke(); ctx.restore(); }
      L.sat(ctx, x, y, s, { yaw: 24, pitch: 42, sun: [0.1, 0.1, -1], turn: a * turn });
      K.dot(ctx, w * 0.86, r.h - 11, 3.4, '#7fd4ff');
      word(ctx, w, ['הכול עובד', 'משהו השתבש', 'הכנפיים אל השמש', 'חוזרים לעבוד'][st], w * 0.7, 15, st === 1 ? '#ff9a6a' : '#FFFFFF', K.LABEL);
    });
    var N = [['מקלט', 'receiver', 1], ['מחשב', 'computer', 1], ['חימום', 'heater', 1], ['משדר', 'radio', 0], ['מצלמה', 'camera', 0]], X = N.map(function (n, i) { return w * (0.905 - 0.195 * i); }), f = Math.min(1, w / 230), yd = r.h + 25 * f + 1;
    stand(ctx, w, h, w / 2, h / 2, 262 * f, on ? 'all' : 'three', function (c) { return { items: N.reduce(function (z, n, i) { var it = H.DEV[n[1]]([c.X(X[i]), 0, c.Z(yd)], 1.1); return z.concat(on || n[2] ? it : H.dim(it, 0.34)); }, []), sun: [-0.4, -0.7, 0.6], amb: 0.36 }; });
    N.forEach(function (n, i) { T(ctx, n[0], X[i], h - 30, on || n[2] ? C.text : C.b); });
    T(ctx, on ? 'מצלם ומשדר כרגיל' : 'שומר על עצמו ומחכה לפקודות', w / 2, h - 9, C.text);
  }));
  Campus.gloss('g-sada', pic(0.92, function (ctx, w, h, t, C) {                    // seen from the satellite the Sun goes once round the sky in every orbit, and the wing follows it like a sunflower
    var r = { x: 0, y: 0, w: w, h: h }, f = (((48 - t * 22) % 360) + 360) % 360, s = 27, cx = w / 2, cy = h * 0.43, R = h * 0.335 / s, E = w * 1.05, gy = cy + w * 0.25, sun = [Math.sin(f * D), 0, -Math.cos(f * D)], k, i, ring = [];
    S.onBox(ctx, 0, 0, w, h);
    L.inside(ctx, r, function () {
      var cam = S.orbitCam({ x: 0, y: 0, w: w, h: h, dist: 40, yaw: 50, pitch: 15, fov: 2 * Math.atan(h / 2 / (40 * s)) / D, shift: [cx / w - 0.5, cy / h - 0.5] }), at = cam.at(S.scale(sun, R)), lit = K.clamp((Math.hypot(at[0] - cx, at[1] - gy - E) - E) / 14 + 0.5, 0, 1);
      ctx.fillStyle = '#050a16'; ctx.fillRect(0, 0, w, h); S.stars(ctx, cam, { a: 0.7 });
      for (i = 0; i < 72; i++) { ring = cam.at([R * Math.sin(5 * i * D), 0, -R * Math.cos(5 * i * D)]); K.dot(ctx, ring[0], ring[1], 1, 'rgba(255,194,51,0.6)'); }
      L.sun(ctx, at[0], at[1], 12, C, 3); S.limb(ctx, r, { lon: 20, lat: 30, cx: cx, gy: gy, r: E, km: E / 6371, cover: 0.7 });
      var it = S.sat({ wing: -f }); S.draw(ctx, { cam: cam, items: lit < 0.99 ? H.dim(it, 0.45 + 0.55 * lit) : it, sun: lit > 0.02 ? sun : [0.3, 0.5, 1], shine: 0.5, amb: 0.34, shadow: 0 });
      if (lit > 0.5) for (k = -1; k <= 1; k += 2) { var a = cam.at(S.add(S.scale(sun, R - 0.75), [0, 0.35 * k, 0])), b = cam.at(S.add(S.scale(sun, 0.1), [0, 1.37 * k, 0])); ctx.save(); ctx.globalAlpha = 0.8; K.line(ctx, a[0], a[1], b[0], b[1], '#ffc233', 1.6, [5, 5]); ctx.restore(); }
      word(ctx, w, 'הכנף עוקבת אחרי השמש', w / 2, h - 34, '#ffc233', K.LABEL); word(ctx, w, 'והגוף פונה כל הזמן לכדור הארץ', w / 2, h - 14, '#FFFFFF');
    });
  }));
})();
