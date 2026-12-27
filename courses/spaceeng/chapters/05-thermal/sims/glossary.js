/* The small pictures of the glossary of this chapter (temperature control). They show the same real things as the topics: the computer that has no air around it, the battery with its heater, our satellite as a camera
   for heat sees it, the shield of the Webb telescope, and what everybody knows from home: a spoon in a glass of tea, sugar in coffee, the water heater on the roof. Each picture says one thing, and says it already at its
   first moment: who asked for less motion sees only that one. The colour of a body is its temperature (H.col), a wavy arrow is heat that leaves as radiation, a straight one is light.
   Names are g-*, and every glossary entry names its picture in "viz". Needs sims/00-scene.js, 00-tools.js, 01-heat.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat, D = L.D, TAU = 2 * Math.PI, X = [1, 0, 0], Y = [0, 1, 0], O = [0, 0, 0], SUN = '#f5a623', STEEL = '#c9d0da';
  /* Words on the page: T. Words on a photograph, with a dark rim: word. A story that is told again and again, and its turn on the page: lap, gone (all in 00-tools.js) */
  var pic = L.pic, lap = L.lap, gone = L.gone, word = L.word, T = L.label;
  function foot(ctx, w, h, s, c) { T(ctx, s, w / 2, h - 11, c); }
  /* one line of words in several colours, read from right to left: [[word, colour], …] */
  function line(ctx, w, y, parts) { var f = K.LABEL, W = parts.map(function (p) { return L.wide(ctx, p[0], f); }), x = w / 2 + W.reduce(function (a, b) { return a + b + 6; }, -6) / 2; parts.forEach(function (p, i) { K.text(ctx, p[0], x, y, p[1], f, 'right', true); x -= W[i] + 6; }); }
  /* A body: a box in the middle p with the sides s, a round one from a to b. hot(t, k): its colour is its temperature, and it glows a little */
  function box(p, s, o) { return Object.assign({ m: 'box', M: S.mat(p, o.q || null, s), sz: s, metal: 0.2, r: 0.5 }, o); }
  function bar(a, b, r, o) { var d = S.add(b, a, -1); return Object.assign({ m: 'rod', M: S.mat(S.scale(S.add(a, b), 0.5), S.toZ(d), [r, r, S.len(d)]), metal: 0.3, r: 0.5 }, o); }
  function hot(t, k, o) { var c = H.col(t); return Object.assign({ c: c, e: c, ek: k == null ? 0.2 : k }, o); }
  function mix(a, b, u) { return '#' + S.mixHex(a, b, u).map(function (v) { v = Math.round(255 * v); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  /* the dark of space in the box q, with its stars; fn draws what is in it. Words that stand on it keep the colours of the night */
  function space(ctx, q, fn) { S.onBox(ctx, q.x, q.y, q.w, q.h); L.inside(ctx, q, function () { ctx.fillStyle = '#070b16'; ctx.fillRect(q.x, q.y, q.w, q.h); for (var i = 0; i < 46; i++) K.dot(ctx, q.x + q.w * L.rnd(i, 1), q.y + q.h * L.rnd(i, 2), 0.35 + 0.6 * L.rnd(i, 3), 'rgba(226,234,255,' + (0.25 + 0.6 * L.rnd(i, 4)).toFixed(2) + ')'); fn(); }); }
  /* heat that leaves a round thing on all sides: n waves from the distance r0 to r1 around (x, y), beginning at the angle a (radians) */
  function rays(ctx, x, y, r0, r1, n, col, k, t, a, o) { for (var i = 0; i < n; i++) { var b = (a || 0) + TAU * i / n; H.ray(ctx, x + r0 * Math.cos(b), y + r0 * Math.sin(b), x + r1 * Math.cos(b), y + r1 * Math.sin(b), col, k, t * 1.3 + i * 0.37, o || { amp: 3, len: 11 }); } }
  /* the computer of our satellite: a box with its plugs and one green light. o.c: how it is painted */
  function computer(o) {
    var it = [box(O, [0.3, 0.28, 0.24], Object.assign({ r: 0.7, metal: 0.1 }, o))], k; for (k = -2; k <= 2; k++) it.push(box([0.153, k * 0.05, 0], [0.006, 0.02, 0.16], { c: '#0f1319', r: 0.6 }));
    it.push({ m: 'rod', M: S.mat([0.156, 0.115, -0.085], S.turn(Y, 90), [0.008, 0.008, 0.01]), c: '#7ccf9b', e: '#7ccf9b', ek: 1 }); return it;
  }
  /* Its battery: cells side by side at t degrees, and the heater between them, on or off */
  function battery(t, on, p) {
    var it = [], k, c = H.col(t); p = p || O; for (k = 0; k < 8; k++) it.push(box(S.add(p, [-0.1225 + k * 0.035, 0, 0]), [0.031, 0.24, 0.2], { c: S.mixHex('#3d6ea6', c, 0.7), r: 0.45, metal: 0.25, e: c, ek: 0.18 }));
    if (on != null) for (k = -2; k <= 2; k++) it.push(box(S.add(p, [0, 0, k * 0.034]), [0.292, 0.252, 0.011], { c: on ? '#ff7a3a' : '#5b4a40', e: on ? '#ff6a2a' : '#000000', ek: on ? 1 : 0, r: 0.6 })); return it;
  }

  /* ---- topic 1: three ways of heat ---- */
  Campus.gloss('g-conduct', pic(0.52, function (ctx, w, h, t, C) {                  // the particles of a bar: the hotter, the harder each one shakes, and so it shakes its neighbour
    var N = 8, P = [], it = [], i, j, warm = function (i) { return -14 + 110 * i / (N - 1); }, link = { c: '#8f98a6', metal: 0.7, r: 0.35 };
    for (j = 0; j < 2; j++) for (i = 0; i < N; i++) { var A = 0.012 + 0.085 * i / (N - 1), f = 8 + 4 * L.rnd(i, j), g = 6 * L.rnd(i, j + 4); P.push([(i - 3.5) * 0.42 + A * Math.sin(t * f + g), A * Math.cos(t * f * 0.8 + g), (j - 0.5) * 0.46 + A * Math.cos(t * f * 1.1 + g)]); }
    P.forEach(function (p, k) { it.push({ m: 'ball', M: S.mat(p, null, [0.155, 0.155, 0.155]), c: H.col(warm(k % N)), e: H.col(warm(k % N)), ek: 0.25, metal: 0.1, r: 0.45 }); if ((k + 1) % N) it.push(bar(p, P[k + 1], 0.03, link)); if (k < N) it.push(bar(p, P[k + N], 0.03, link)); });
    it.push(box([1.95, 0, 0], [0.42, 0.8, 1.15], hot(96, 0.35)), box([-1.95, 0, 0], [0.42, 0.8, 1.15], hot(-14, 0.2)));
    var cam = L.scene(ctx, w, h - 16, it, { yaw: 78, pitch: 15, dist: 5.2, at: [0, 0, 0.1], stars: 0 }), a = cam.at([1.95, 0, -0.75]), b = cam.at([-1.95, 0, -0.75]);
    T(ctx, 'חם', a[0], a[1] - 7, C.b); T(ctx, 'קר', b[0], b[1] - 7, C.a); foot(ctx, w, h, 'כל חלקיק מרעיד את השכן שלו', C.text);
  }));
  Campus.gloss('g-convect', pic(0.64, function (ctx, w, h, t, C) {                  // cool air comes from the sides, warms up on the computer, and rises with its heat
    var it = computer({ c: mix('#20242c', H.col(48), 0.55), e: H.col(48), ek: 0.18 }); it.push(box([0, 0, 0.138], [0.9, 0.62, 0.03], { c: '#6b4c33', r: 0.75 }));
    var cam = L.scene(ctx, w, h, it, { yaw: 38, pitch: 20, dist: 2.2, at: [0, 0, -0.12], stars: 0, amb: 0.34 }), o = cam.at(O), g = ctx.createLinearGradient(0, o[1] - 8, 0, o[1] - 52); g.addColorStop(0, C.a); g.addColorStop(1, C.b);
    [-1, 1].forEach(function (s) { [0, 1].forEach(function (j) {
      var a = [o[0] + s * 104, o[1] + 8 - 16 * j], b = [o[0] + s * 34, a[1]], c = [o[0] + s * (30 + 14 * j), a[1] - 40], d = [o[0] + s * (10 + 22 * j), 26 + 6 * j], at = function (u) { var v = 1 - u; return [0, 1].map(function (i) { return v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]; }); }, i, p, q = at(0.94);
      ctx.save(); ctx.globalAlpha = 0.45; ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.bezierCurveTo(b[0], b[1], c[0], c[1], d[0], d[1]); ctx.stroke(); ctx.restore(); K.arrow(ctx, q[0], q[1], d[0], d[1] - 8, C.b, 4);
      for (i = 0; i < 4; i++) { var u = ((t * 0.22 + i / 4 + 0.12 * j) % 1); p = at(u * 0.93); K.dot(ctx, p[0], p[1], 3.2, u < 0.45 ? C.a : C.b); }
    }); });
    T(ctx, 'אוויר קר', w - 6, o[1] - 24, C.a, null, 'right'); T(ctx, 'אוויר חם', w / 2, 9, C.b); foot(ctx, w, h, 'האוויר לוקח את החום ועולה', C.text);
  }));
  Campus.gloss('g-radiate', pic(0.62, function (ctx, w, h, t, C) {                  // no air and no wall: the heat still leaves, on all sides, as light that the eye does not see
    var q = { x: 0, y: 0, w: w, h: h - 25 }, c = H.col(68); space(ctx, q, function () {
      var cam = L.scene(ctx, q.w, q.h, computer({ c: mix('#20242c', c, 0.6), e: c, ek: 0.3 }), { yaw: 38, pitch: 22, dist: 1.75, stars: 0, amb: 0.34 }), o = cam.at(O); rays(ctx, o[0], o[1], 47, 78, 11, H.css(75, 0.95), 2.2, t, 0.3);
    });
    foot(ctx, w, h, 'חום יוצא גם כשאין אוויר', C.b);
  }));
  Campus.gloss('g-conductivity', pic(0.64, function (ctx, w, h, t, C) {             // two spoons in hot tea: the metal one is hot up to its end, the wooden one is not
    var q = lap(t + 5, 10), u = L.ease(q.u / 4.5), it = [], tea = 88, k, n = 11, spoon = function (a, b, base, flat, o, warm) {
      for (k = 0; k < n; k++) { var T0 = warm((k + 0.5) / n), z = K.clamp((T0 - 20) / 50, 0, 1), c = mix(base, H.col(Math.max(70, T0)), z), l = S.add(b, a, -1), m = S.add(a, S.scale(l, (k + 0.5) / n)), q0 = S.toZ(l), len = S.len(l) / n * 1.03;
        it.push(Object.assign(flat ? { m: 'box', M: S.mat(m, q0, [0.085, 0.036, len]) } : { m: 'rod', M: S.mat(m, q0, [0.05, 0.05, len]) }, { c: c, e: c, ek: 0.25 * z }, o)); if (flat && k === n - 1) it.push(Object.assign({ m: 'ball', M: S.mat(b, q0, [0.1, 0.026, 0.17]), c: c, e: c, ek: 0.25 * z }, o)); }
    };
    spoon([-0.1, 0, 0.5], [0.98, 0.1, -0.86], '#b4bdc9', true, { metal: 0.6, r: 0.25 }, function (x) { return 20 + (tea - 12 * x - 20) * K.clamp((u * 1.5 - x) * 3, 0, 1); });
    spoon([0.1, 0, 0.5], [-0.98, 0.1, -0.86], '#8a6238', false, { metal: 0, r: 0.85 }, function (x) { return 20 + (tea - 20) * K.clamp(1.55 - 2.7 * x, 0, 1); });
    it.push({ m: 'rod', M: S.mat([0, 0, 0.27], null, [0.47, 0.47, 0.66]), c: '#a53e0c', e: '#b4480f', ek: 0.55, a: 0.86, r: 0.15 }, { m: 'pipe', M: S.mat([0, 0, 0.14], null, [0.5, 0.5, 1]), c: '#dfeaf4', a: 0.16, r: 0.06 }, { m: 'rod', M: S.mat([0, 0, 0.66], null, [0.86, 0.86, 0.05]), c: '#e6e9ee', r: 0.3 });
    var cam = L.scene(ctx, w, h - 14, it, { yaw: 90, pitch: 13, dist: 4.6, at: [0, 0, -0.08], stars: 0, amb: 0.4 }), a = cam.at([0.98, 0.1, -0.86]), b = cam.at([-0.98, 0.1, -0.86]);
    T(ctx, 'מתכת: חם', a[0] + 8, a[1] - 18, C.b); T(ctx, 'עץ: קר', b[0], b[1] - 18, C.text); foot(ctx, w, h, 'במתכת החום מגיע עד הקצה', C.text);
  }));
  /* What a plate at a height of 700 km sees, as through a round window with the radius r: the half of the world in front of it, drawn so that equal parts of the window take part equally in its heat. g: how far the plate
     is turned away from the ground, in degrees; the ground is on the lower side. Gives the share of the window that the Earth fills. */
  function eye(ctx, x, y, r, g, C) {
    var z = 64.3 * D, c = Math.cos(z), s = Math.sin(z), G = g * D, top = [], low = [], area = 0, k, n = 60, R = r * (s + 0.2 * Math.sin(G));
    for (k = 0; k <= n; k++) { var X = -s + 2 * s * k / n, p = Math.sqrt(1 - X * X), A = Math.acos(Math.min(1, c / p)), a = p * Math.sin(Math.max(-Math.PI / 2, G - A)), b = p * Math.sin(Math.min(Math.PI / 2, Math.max(-Math.PI / 2, G + A))); top.push([x + r * X, y + r * a]); low.unshift([x + r * X, y + r * b]); area += (b - a) * 2 * s / n; }
    S.onBox(ctx, x - r, y - r, 2 * r, 2 * r); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.fillStyle = '#070b16'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); for (k = 0; k < 30; k++) K.dot(ctx, x + r * (2 * L.rnd(k, 5) - 1), y + r * (2 * L.rnd(k, 6) - 1), 0.4 + 0.6 * L.rnd(k, 7), 'rgba(226,234,255,0.7)');
    ctx.beginPath(); top.concat(low).forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.clip(); K.earthDisc(ctx, x, y + r * 0.97 * Math.sin(G), R, C, { lat0: 18, lon0: 20 }); ctx.restore(); K.ring(ctx, x, y, r, C.muted, 1.4); return area / Math.PI;
  }
  Campus.gloss('g-view', pic(0.68, function (ctx, w, h, t, C) {                     // the plate looks down: the Earth fills most of what it sees; it looks sideways: much less
    var u = (t + 1.2) % 9, g = 90 * (u < 2.6 ? 0 : u < 4.4 ? L.ease((u - 2.6) / 1.8) : u < 7.2 ? 1 : 1 - L.ease((u - 7.2) / 1.8)), r = 60, x = 8 + r, y = 6 + r, a = eye(ctx, x, y, r, g, C), px = w - 46, gy = 100, R = 280, py = gy - 31, q = { x: x + r + 10, y: 0, w: w - x - r - 10, h: 2 * r + 12 };
    S.limb(ctx, q, { lon: -10, lat: 34, cx: px, gy: gy, r: R, km: R / 6371, cover: 0.7 });
    ctx.save(); ctx.translate(px, py); ctx.rotate(g * D); L.round(ctx, -17, -4, 34, 8, 2.5, '#dfe5ee', '#7c8798', 1); ctx.restore(); K.arrow(ctx, px - 7 * Math.sin(g * D), py + 7 * Math.cos(g * D), px - 26 * Math.sin(g * D), py + 26 * Math.cos(g * D), C.you, 2.6);
    T(ctx, 'הלוח', px, py - 34, C.text); line(ctx, w, h - 31, [['הלוח פונה', C.text], [g < 45 ? 'למטה' : 'הצידה', C.you]]); line(ctx, w, h - 11, [['הארץ תופסת', C.text], [K.fmt(100 * a) + '%', C.a], ['ממה שהוא רואה', C.text]]);
  }));
  Campus.gloss('g-mli', pic(0.6, function (ctx, w, h, t, C) {                       // sheets of foil with nothing between them: at each one almost all the heat turns back
    var it = [box([1.45, 0, 0], [0.2, 1.3, 1.6], hot(72, 0.3))], X = [0.85, 0.35, -0.15, -0.65, -1.15, -1.65], k; X.forEach(function (x) { it.push(box([x, 0, 0], [0.025, 1.24, 1.5], { k: 1, c: '#f4f7fb', e: '#dfe6f0', ek: 0.16, metal: 0.85, r: 0.22, rep: [3, 3] })); });
    var cam = L.scene(ctx, w, h - 16, it, { yaw: 66, pitch: 13, dist: 5.1, at: [-0.1, 0, 0.05], stars: 0, amb: 0.42 }), W = [6, 2.6, 1.9, 1.4, 1, 0.8], E = [1.35].concat(X), p = cam.at([1.45, 0.65, -0.8]);
    for (k = 0; k < 6; k++) H.ray3(ctx, cam, [E[k] - 0.05, 0.66, 0.05], [E[k + 1] + 0.05, 0.66, 0.05], C.b, W[k], t * 1.4, { amp: k ? 2 : 4, len: 10 });
    T(ctx, 'קיר חם', p[0], p[1] - 16, C.b); foot(ctx, w, h, 'כל יריעה מחזירה כמעט את כל החום', C.text);
  }));

  /* ---- topic 2: what comes in ---- */
  Campus.gloss('g-flux', pic(0.7, function (ctx, w, h, t, C) {                      // the same nine arrows, 100 watts, on a whole square metre and on a quarter of one: four times as many watts for each square metre
    var u = (t + 0.6) % 8, k = u < 2.6 ? 0 : u < 3.8 ? L.ease((u - 2.6) / 1.2) : u < 6.8 ? 1 : 1 - L.ease((u - 6.8) / 1.2), s = 1 - 0.5 * k, it = [box([0, 0, 0.05], [2, 2, 0.06], { c: '#c3cbd8', r: 0.6, metal: 0.3 })], i, j, T0 = 24 + 70 * k, big = k < 0.5;
    it.push(box([0, 0, 0], [2 * s, 2 * s, 0.05], { c: mix('#ffd9a0', '#ff7a2c', k), e: H.col(T0), ek: 0.25, r: 0.6 }));
    var cam = L.scene(ctx, w, h - 34, it, { yaw: 30, pitch: 28, dist: 6, at: [0, 0, -0.55], stars: 0, amb: 0.4 }), y = (t * 0.55) % 1;
    for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) S.arrow(ctx, cam, [i * 0.62 * s, j * 0.62 * s, -1.75 + 0.25 * y], [i * 0.62 * s, j * 0.62 * s, -0.12], SUN, 3);
    line(ctx, w, h - 31, [[big ? '100 ואט על מטר רבוע' : 'אותם 100 ואט על רבע מהשטח', C.text]]); line(ctx, w, h - 11, [['השטף:', C.text], [(big ? '100' : '400') + ' ואט לכל מטר רבוע', C.you]]);
  }));
  Campus.gloss('g-albedo', pic(0.64, function (ctx, w, h, t, C) {                   // of ten rays of sunlight that reach the Earth, three come back to space
    var q = { x: 0, y: 0, w: w, h: h - 26 }, gy = q.h - 44, R = 210, back = { 1: 1, 5: 1, 8: 1 }, i;
    space(ctx, q, function () {
      S.limb(ctx, q, { lon: -10, lat: 34, cx: w / 2, gy: gy, r: R, km: R / 6371, cover: 0.85 });
      for (i = 0; i < 10; i++) { var x = 16 + (w - 32) * i / 9, y = gy + R - Math.sqrt(R * R - (x - w / 2) * (x - w / 2)) + 3, u = (t * 0.5 + 0.35) % 1; K.line(ctx, x, 0, x, y - 6, SUN + '55', 1.4); K.arrow(ctx, x, y - 32 + 6 * u, x, y, SUN, 2.4); if (back[i]) K.arrow(ctx, x, y - 2, x + (x - w / 2) * 0.16 + 9, 27, '#f4f8ff', 2.8); }
      word(ctx, w, 'אור השמש', w / 2, 12, '#ffd36b');
    });
    foot(ctx, w, h, 'מכל 10 קרניים, 3 חוזרות לחלל', C.text);
  }));
  Campus.gloss('g-earth-ir', pic(0.72, function (ctx, w, h, t, C) {                 // the Earth is warm, so it sends heat out by itself: from its day side, and from its night side too
    var q = { x: 0, y: 0, w: w, h: h - 25 }, x = w / 2, y = q.h / 2 + 2, R = 44, f = ctx.createRadialGradient(x, y, R - 4, x, y, R + 34); f.addColorStop(0, 'rgba(255,122,60,0.6)'); f.addColorStop(0.35, 'rgba(255,110,50,0.22)'); f.addColorStop(1, 'rgba(255,100,40,0)');
    space(ctx, q, function () {
      ctx.fillStyle = f; ctx.fillRect(0, 0, w, q.h);
      K.earthDisc(ctx, x, y, R, C, { lat0: 12, lon0: 20 }); ctx.save(); ctx.beginPath(); ctx.arc(x, y, R + 0.5, 0, 7); ctx.clip();
      var g = ctx.createLinearGradient(x - 8, 0, x + 12, 0); g.addColorStop(0, 'rgba(3,6,14,0.86)'); g.addColorStop(1, 'rgba(3,6,14,0)'); ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); ctx.restore();
      rays(ctx, x, y, R + 7, R + 30, 12, '#ff9a5c', 2.2, t, 0.26); word(ctx, w, 'יום', w - 26, 16, '#ffd36b'); word(ctx, w, 'לילה', 28, 16, '#a9b8e6');
    });
    foot(ctx, w, h, 'פולט חום ביום וגם בלילה', C.b);
  }));
  Campus.gloss('g-dissipate', pic(0.62, function (ctx, w, h, t, C) {                // all the electricity that goes into the computer comes out of it as heat
    var c = H.col(58), it = computer({ c: mix('#20242c', c, 0.55), e: c, ek: 0.24 }), k, p = [], cam, o, q; for (k = 0; k <= 14; k++) p.push([0.156 + 0.052 * k, 0.02, 0.05 + 0.05 * Math.sin(k / 14 * 5)]);
    for (k = 0; k < 14; k++) it.push(bar(p[k], p[k + 1], 0.017, { c: '#2b6fb8', r: 0.55, metal: 0 })); it.push(bar([0.15, 0.02, 0.05], [0.2, 0.02, 0.05], 0.032, { c: '#dfe4ec', metal: 0.8, r: 0.3 }));
    cam = L.scene(ctx, w, h - 6, it, { yaw: 62, pitch: 20, dist: 2.05, at: [0.16, 0, 0], stars: 0, amb: 0.36 }); o = cam.at(O);
    for (k = 0; k < 4; k++) { var u = ((t * 0.45 + k / 4) % 1), i = Math.min(13, Math.floor((1 - u) * 14)), f = (1 - u) * 14 - i; q = cam.at(S.add(p[i], S.scale(S.add(p[i + 1], p[i], -1), f))); K.dot(ctx, q[0], q[1], 4.2, C.a); }
    for (k = 0; k < 7; k++) { var a = (62 + 40 * k) * D; H.ray(ctx, o[0] + 42 * Math.cos(a), o[1] + 40 * Math.sin(a), o[0] + 66 * Math.cos(a), o[1] + 62 * Math.sin(a), C.b, 2.2, t * 1.3 + k * 0.3, { amp: 3, len: 11 }); }
    q = cam.at([0.75, 0.02, 0.05]); T(ctx, '40 ואט חשמל', w - 8, q[1] - 22, C.a, null, 'right'); foot(ctx, w, h, '40 ואט חשמל נכנסים, 40 ואט חום יוצאים', C.text);
  }));

  /* ---- topic 3: every body sends out light ---- */
  /* the colour of a body that glows at T kelvin */
  function glows(T) { var q = [[900, '#7a1a08'], [1300, '#e0481a'], [2000, '#ff8a2a'], [3300, '#ffc07a'], [4400, '#ffdcb4'], [5800, '#fff4e6']], i = 1; while (i < q.length - 1 && T > q[i][0]) i++; return mix(q[i - 1][1], q[i][1], K.clamp((T - q[i - 1][0]) / (q[i][0] - q[i - 1][0]), 0, 1)); }
  Campus.gloss('g-infrared', pic(0.62, function (ctx, w, h, t, C) {                 // the same satellite in the shadow of the Earth: the eye sees almost nothing, a camera for heat sees every part by its temperature
    var q = { x: 0, y: 0, w: w, h: h - 25 }, x = w * (0.5 + 0.17 * Math.sin(t * 0.8)), o = { yaw: 40, pitch: 18, dist: 5.9, stars: 0 };
    space(ctx, q, function () {
      L.scene(ctx, q.w, q.h, S.sat({ wing: -40 }), Object.assign({ sun: [-0.75, -0.6, 0.3], amb: 0.07 }, o));
      ctx.save(); ctx.beginPath(); ctx.rect(x, 0, w - x, q.h); ctx.clip(); ctx.fillStyle = '#160a2c'; ctx.fillRect(x, 0, w - x, q.h); L.scene(ctx, q.w, q.h, H.sat({ body: 40, foil: 56, rad: 84, wing: -46, camera: 10, dish: 4 }, { wing: -40 }), Object.assign({ amb: 0.5, sun: [0.2, 0.7, -0.7] }, o)); ctx.restore();
      K.line(ctx, x, 0, x, q.h, '#f4f8ff', 2); word(ctx, w, 'העין', x - 8, 13, '#dfe6ff', null, 'right'); word(ctx, w, 'מצלמת חום', x + 8, 13, '#ffb070', null, 'left');
    });
    foot(ctx, w, h, 'בתת-אדום רואים חום גם בחושך', C.text);
  }));
  Campus.gloss('g-black', pic(0.68, function (ctx, w, h, t, C) {                    // the same light falls on both balls: the black one takes it all in and sends out the most, the mirror returns it and sends out almost nothing
    var R = 0.62, it = [{ m: 'ball', M: S.mat([1.12, 0, 0], null, [R, R, R]), c: '#0c0d11', r: 0.8 }, { m: 'ball', M: S.mat([-1.12, 0, 0], null, [R, R, R]), c: '#eef2f7', metal: 1, r: 0.05 }], cam = L.scene(ctx, w, h - 12, it, { yaw: 90, pitch: 6, dist: 6.1, at: [0, 0, -0.12], stars: 0, amb: 0.4 });
    [1, -1].forEach(function (s) {
      var c = cam.at([1.12 * s, 0, 0]), r = cam.px([1.12 * s, 0, 0], R), k; [-0.42, 0.42].forEach(function (d) {
        var x = c[0] + d * r, y = c[1] - Math.sqrt(1 - d * d) * r, a = 2 * Math.asin(d), u = (t * 0.6) % 1; K.arrow(ctx, x, y - 44 + 5 * u, x, y - 1, SUN, 2.8); if (s < 0) K.arrow(ctx, x, y - 1, x + 34 * Math.sin(a), y - 34 * Math.cos(a), SUN, 2.8);
      });
      for (k = 0; k < 7; k++) { if (s < 0 && k !== 3) continue; var b = (4 + 28.7 * k) * D; H.ray(ctx, c[0] + (r + 5) * Math.cos(b), c[1] + (r + 5) * Math.sin(b), c[0] + (r + 25) * Math.cos(b), c[1] + (r + 25) * Math.sin(b), C.b, s < 0 ? 1 : 2.4, t * 1.3 + k * 0.3, { amp: 3, len: 10 }); }
      T(ctx, s > 0 ? 'שחור' : 'מראה', c[0], 9, C.text);
    });
    foot(ctx, w, h, 'השחור קולט הכול, ופולט הכי הרבה', C.text);
  }));
  Campus.gloss('g-kelvin', pic(0.72, function (ctx, w, h, t, C) {                   // two scales on one thermometer: kelvin begins where nothing can be colder, and there the particles hardly move
    var u = (t + 0.3) % 10, seg = [[0, -273], [1.6, -273], [3, 0], [4.4, 0], [5.8, 100], [7.4, 100], [10, -273]], i = 1, T0, x = w * 0.58, y0 = 34, y1 = h - 48, Y = function (v) { return y1 - (y1 - y0) * (v + 273) / 373; }, it = [], P = [], k;
    while (u > seg[i][0]) i++; T0 = seg[i - 1][1] + (seg[i][1] - seg[i - 1][1]) * L.ease((u - seg[i - 1][0]) / (seg[i][0] - seg[i - 1][0]));
    var A = 0.012 + 0.12 * Math.sqrt((T0 + 273) / 373), col = H.col(T0); for (k = 0; k < 9; k++) { var f = 8 + 4 * L.rnd(k, 1), g = 6 * L.rnd(k, 2); P.push([(k % 3 - 1) * 0.62 + A * Math.sin(t * f + g), A * Math.cos(t * f + g), (Math.floor(k / 3) - 1) * 0.62 + A * Math.cos(t * f * 1.2 + g)]); }
    P.forEach(function (p, k) { it.push({ m: 'ball', M: S.mat(p, null, [0.21, 0.21, 0.21]), c: col, e: col, ek: 0.22, r: 0.45 }); if (k % 3 < 2) it.push(bar(p, P[k + 1], 0.04, { c: '#8f98a6', metal: 0.7, r: 0.35 })); if (k < 6) it.push(bar(p, P[k + 3], 0.04, { c: '#8f98a6', metal: 0.7, r: 0.35 })); });
    L.scene(ctx, 78, h - 40, it, { x: 0, y: 14, yaw: 66, pitch: 14, dist: 5.6, stars: 0 });
    L.round(ctx, x - 8, y0 - 12, 16, y1 - y0 + 20, 8, C.muted.slice(0, 7) + '2e', C.muted, 1.2); L.round(ctx, x - 4.5, Y(T0) - 3, 9, y1 - Y(T0) + 8, 4, col); K.dot(ctx, x, y1 + 9, 11, col); K.ring(ctx, x, y1 + 9, 11, C.muted, 1.2);
    [[100, '373'], [0, '273'], [-273, '0']].forEach(function (m) { var y = Y(m[0]), on = Math.abs(T0 - m[0]) < 4; K.line(ctx, x - 16, y, x - 10, y, C.muted, 1.5); K.line(ctx, x + 10, y, x + 16, y, C.muted, 1.5); K.text(ctx, H.deg(m[0]), x - 20, y, on ? C.text : C.muted, K.NUMS, 'right'); K.text(ctx, m[1], x + 20, y, on ? C.you : C.muted, on ? K.LABEL : K.NUMS, 'left'); });
    T(ctx, 'מעלות', x - 34, 11, C.muted); T(ctx, 'קלווין', x + 36, 11, C.you); foot(ctx, w, h, 'אפס קלווין: אין קר מזה', C.text);
  }));
  Campus.gloss('g-wien', pic(0.66, function (ctx, w, h, t, C) {                     // three bodies that glow: the hotter one, the shorter its wave
    var q = { x: 0, y: 0, w: w, h: h - 25 }; space(ctx, q, function () {
      [[1000, '1,000°'], [3000, '3,000°'], [5500, '5,500°']].forEach(function (b, i) {
        var y = q.h * (i + 0.5) / 3, x = w - 28, c = glows(b[0] + 273), r = 14, len = 10 * 5773 / (b[0] + 273), g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 2.1), p = [], s; g.addColorStop(0, c + 'cc'); g.addColorStop(0.45, c + '44'); g.addColorStop(1, c + '00'); ctx.fillStyle = g; ctx.fillRect(x - 32, y - 32, 64, 64); g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, mix(c, '#ffffff', 0.3 + 0.2 * i)); g.addColorStop(1, c); K.dot(ctx, x, y, r, g);
        for (s = 0; s <= 108; s += 1.5) p.push([w - 104 - s, y + 9 * Math.min(1, s / 8, (108 - s) / 8) * Math.sin(2 * Math.PI * (s / len - t * 0.9))]); L.curve(ctx, p, c, 2.4); word(ctx, w, '\u2066' + b[1] + '\u2069', w - 74, y, '#f2f5ff', K.NUMS);
      });
    });
    foot(ctx, w, h, 'חם יותר: הגל קצר יותר', C.text);
  }));
  Campus.gloss('g-stefan', pic(0.7, function (ctx, w, h, t, C) {                    // twice as hot in kelvin: sixteen times as much radiation
    var a = [w - 48, h * 0.42], b = [72, h * 0.42], r = 21, it = [[a, 27, 1, '300 קלווין'], [b, 327, 16, '600 קלווין']]; it.forEach(function (q) {
      var c = q[2] > 1 ? '#ec4a3a' : H.col(q[1]), x = q[0][0], y = q[0][1]; L.scene(ctx, 2 * r + 4, 2 * r + 4, [{ m: 'ball', M: S.mat(O, null, [1, 1, 1]), c: c, e: c, ek: q[2] > 1 ? 0.4 : 0.2, r: 0.5 }], { x: x - r - 2, y: y - r - 2, dist: 12, fov: 2 * Math.atan(1.09 / 12) / D, stars: 0 });
      rays(ctx, x, y, r + 5, r + 29, q[2], q[2] > 1 ? C.b : C.c, 2.2, t, q[2] > 1 ? 0.2 : -Math.PI / 2, { amp: 2.6, len: 9 }); T(ctx, q[3], x, h - 36, q[2] > 1 ? C.b : C.c);
    });
    foot(ctx, w, h, 'פי 2 בטמפרטורה, פי 16 בחום', C.text);
  }));
  Campus.gloss('g-settle', pic(0.68, function (ctx, w, h, t, C, api) {              // a black ball in sunlight warms up until as much leaves it as comes in
    var q = { x: 0, y: 0, w: w, h: h - 25 }, s = lap(t + 5.4, 8), T0 = 5.4 - 128 * Math.exp(-s.u / 1.15), out = Math.pow((T0 + 273.15) / 278.5, 4), c = H.col(T0), x = w * 0.62, y = q.h * 0.52, r = 21, k; space(ctx, q, function () {
      L.sun(ctx, 2, y, 30, C, 2.2); for (k = -1; k <= 1; k++) { K.line(ctx, 40, y + 11 * k, x - r - 10, y + 11 * k, SUN + '66', 1.5); K.arrow(ctx, x - r - 34 + 6 * ((t * 0.7) % 1), y + 11 * k, x - r - 4 - (k ? -3 : 0), y + 11 * k, SUN, 2.8); }
      L.scene(ctx, 2 * r + 4, 2 * r + 4, [{ m: 'ball', M: S.mat(O, null, [1, 1, 1]), c: mix('#14161c', c, 0.55), e: c, ek: 0.25, r: 0.7 }], { x: x - r - 2, y: y - r - 2, yaw: 90, pitch: 0, dist: 12, fov: 2 * Math.atan(1.09 / 12) / D, stars: 0, sun: [-0.9, 0.42, -0.1], amb: 0.3 });
      for (k = 0; k < 8; k++) { var a = (-126 + 36 * k) * D; H.ray(ctx, x + (r + 4) * Math.cos(a), y + (r + 4) * Math.sin(a), x + (r + 10 + 18 * out) * Math.cos(a), y + (r + 10 + 18 * out) * Math.sin(a), '#ff9a5c', 0.6 + 2 * out, t * 1.3 + k * 0.3, { amp: 3 * out, len: 10 }); }
      word(ctx, w, H.deg(T0), x, y, '#ffffff', K.LABEL); L.dark(ctx, q, s.veil);
    });
    line(ctx, w, h - 11, out < 0.985 ? [['יוצא פחות ממה שנכנס:', C.text], ['מתחמם', C.b]] : [['יוצא כמו שנכנס:', C.text], ['נעצר', C.c]]);
  }));
  /* the temperature of a black plate of aluminium along the orbit of our satellite, mm thick, after it repeats itself: one number for each degree of the way */
  var ORB = {}; function along(mm) {
    if (ORB[mm]) return ORB[mm]; var cap = mm / 1000 * 2700 * 900, A = 0.92 * H.SUN, T0 = Math.pow((A * 0.655 + 120) / (2 * 0.88 * H.SB), 0.25), out, n, k, j, dt = 98.6 * 60 / 360, sub = Math.ceil(dt / Math.max(0.5, cap / 30));
    for (n = 0; n < (mm > 20 ? 14 : 5); n++) { out = []; for (k = 0; k < 360; k++) { out.push(T0 - 273.15); for (j = 0; j < sub; j++) T0 += ((H.sunAt(k).lit ? A : 0) + 120 - 2 * 0.88 * H.SB * T0 * T0 * T0 * T0) * dt / sub / cap; } } return (ORB[mm] = out);
  }
  Campus.gloss('g-capacity', pic(0.76, function (ctx, w, h, t, C) {                 // the same sunlight and the same shadow: a thin plate swings from frost to heat, a thick one hardly changes
    var x0 = 8, x1 = w - 66, now = 96 + t * 42, H0 = (h - 34) / 2, k, X = function (p) { return x1 - (now - p) * (x1 - x0) / 560; }, p, lit = H.sunAt(now % 360).lit;
    for (p = Math.floor((now - 560) / 360) - 1; p <= Math.floor(now / 360) + 1; p++) { var a = Math.max(x0, X(p * 360 + 118)), b = Math.min(x1, X(p * 360 + 242)); if (b > a) { ctx.fillStyle = C.e.slice(0, 7) + '33'; ctx.fillRect(a, 4, b - a, h - 34); if (b - a > 30) T(ctx, 'צל', (a + b) / 2, 11, C.e); } }
    [[1, 0.06, 'דק'], [50, 0.62, 'עבה']].forEach(function (g, i) {
      var tab = along(g[0]), y = 4 + H0 * i, Y = function (v) { return y + H0 - 6 - (H0 - 18) * (v + 90) / 170; }, l, v, c = H.col(tab[Math.floor(now % 360)]); for (k = 0; k <= 140; k++) { p = now - 560 * (1 - k / 140); v = tab[Math.floor(((p % 360) + 360) % 360)]; if (k) K.line(ctx, X(p - 4) - 0.4, Y(l), X(p) + 0.4, Y(v), H.col(v), 3); l = v; }
      L.scene(ctx, 60, H0 - 18, [box([0, 0, 0], [1.7, 1.7, g[1]], { c: c, e: c, ek: 0.2, metal: 0.4, r: 0.45 })], { x: w - 62, y: y + 2, yaw: 32, pitch: 24, dist: 4.4, stars: 0, sun: lit ? [0.35, 0.55, -0.75] : [0, 0.1, 1], amb: lit ? 0.3 : 0.42 }); T(ctx, g[2] + ' ' + H.deg(l), w - 32, y + H0 - 9, C.text);
    });
    foot(ctx, w, h, 'הרבה חומר: הטמפרטורה כמעט לא זזה', C.text);
  }));

  /* ---- topic 4: the coat ---- */
  Campus.gloss('g-alpha', pic(0.62, function (ctx, w, h, t, C) {                    // of five rays that fall on white paint four go back, and one stays and warms it
    var it = [box([0, 0, 0.06], [3.5, 1.5, 0.12], { c: '#eef0f2', r: 0.7, metal: 0 })], cam = L.scene(ctx, w, h - 8, it, { yaw: 90, pitch: 16, dist: 5.4, at: [0, 0, -0.62], stars: 0, amb: 0.5 }), k, u = (t * 0.6) % 1;
    for (k = 0; k < 5; k++) { var x = (k - 2) * 0.62, a = cam.at([x - 0.42, 0, -1.7]), b = cam.at([x, 0, -0.02]), c = cam.at([x + 0.42, 0, -1.7]), v = 0.1 * u; if (k === 3) { var g = ctx.createRadialGradient(b[0], b[1], 1, b[0], b[1], 17); g.addColorStop(0, '#ff6a2acc'); g.addColorStop(1, '#ff6a2a00'); ctx.save(); ctx.translate(0, b[1] * 0.68); ctx.scale(1, 0.32); ctx.fillStyle = g; ctx.fillRect(b[0] - 18, b[1] - 18, 36, 36); ctx.restore(); }
      K.arrow(ctx, a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, b[0], b[1], k === 3 ? '#ff6a2a' : SUN, 2.8); if (k !== 3) K.arrow(ctx, b[0], b[1], b[0] + (c[0] - b[0]) * (0.86 + v), b[1] + (c[1] - b[1]) * (0.86 + v), SUN, 2); }
    foot(ctx, w, h, 'מכל 5 קרניים, הלבן קולט אחת', C.text);
  }));
  Campus.gloss('g-epsilon', pic(0.7, function (ctx, w, h, t, C) {                   // the paint and the bare metal have the same temperature, and the paint sends out eighteen times as much heat
    var c = H.col(40), it = [box([0.98, 0, 0], [1.55, 1.3, 0.12], { c: mix('#f2f3f5', c, 0.3), r: 0.75, metal: 0, e: c, ek: 0.1 }), box([-0.98, 0, 0], [1.55, 1.3, 0.12], { c: mix('#e4e9f0', c, 0.12), metal: 0.75, r: 0.2 })], cam = L.scene(ctx, w, h - 26, it, { yaw: 90, pitch: 20, dist: 5.6, at: [0, 0, -0.5], stars: 0, amb: 0.42 }), k;
    for (k = 0; k < 6; k++) { var x = 0.33 + 0.26 * k; H.ray3(ctx, cam, [x, 0, -0.1], [x, 0, -1.3], C.b, 2.4, t * 1.3 + k * 0.37, { amp: 3, len: 11 }); } H.ray3(ctx, cam, [-0.98, 0, -0.1], [-0.98, 0, -0.95], C.b, 1, t * 1.3, { amp: 2, len: 10 });
    [[0.98, 'צבע לבן, 40°'], [-0.98, 'מתכת, 40°']].forEach(function (q) { var p = cam.at([q[0], 0.65, 0.06]); T(ctx, q[1], p[0], p[1] + 14, C.muted); });
    foot(ctx, w, h, 'אותה טמפרטורה, והצבע פולט פי 18', C.text);
  }));
  Campus.gloss('g-osr', pic(0.68, function (ctx, w, h, t, C) {                      // glass over silver: the sunlight goes through the glass and comes back from the silver, and the glass sends out the heat
    var it = [box([0, 0, 0.44], [3.3, 1.5, 0.34], { c: '#8f9aab', r: 0.6, metal: 0.4 }), box([0, 0, 0.235], [3.1, 1.36, 0.07], { c: '#f3f6fa', metal: 1, r: 0.08 }), box([0, 0, -0.02], [3.1, 1.36, 0.44], { c: '#9fd2ee', a: 0.32, r: 0.05 })], cam = L.scene(ctx, w, h - 20, it, { yaw: 90, pitch: 11, dist: 5.7, at: [0.42, 0, -0.42], stars: 0, amb: 0.46 }), k, y = 0.7;
    var a = cam.at([-1.75, y, -1.75]), b = cam.at([-0.92, y, 0.2]), c = cam.at([-0.1, y, -1.75]); K.arrow(ctx, a[0], a[1], b[0], b[1], SUN, 3.4); K.arrow(ctx, b[0], b[1], c[0], c[1], SUN, 3.4);
    for (k = 0; k < 4; k++) { var x = 0.35 + 0.36 * k; H.ray3(ctx, cam, [x, y, -0.26], [x, y, -1.35], C.b, 2.4, t * 1.3 + k * 0.4, { amp: 3, len: 11 }); }
    a = cam.at([1.68, y, 0.22]); [['זכוכית', -15], ['כסף', 0], ['הדופן', 15]].forEach(function (n) { T(ctx, n[0], a[0] + 9, a[1] + n[1], n[1] === 15 ? C.muted : C.text, null, 'left'); }); foot(ctx, w, h, 'מחזירים את השמש ופולטים חום', C.text);
  }));
  Campus.gloss('g-selective', pic(0.76, function (ctx, w, h, t, C) {                // the water heater on the roof: its dark collector takes in almost all the sunlight and sends out little heat
    var q = S.turn(Y, 38), n = S.apply(q, [0, 0, -1]), u = S.apply(q, X), at = function (a, b, c) { return S.add(S.add([0, b, 0.05], S.scale(u, a)), S.scale(n, c)); }, put = function (a, b, c, s, o) { return box(at(a, b, c), s, Object.assign({ q: q }, o)); }, it = [], k, steel = { c: '#aab3bf', metal: 0.7, r: 0.4 };
    it.push(box([0, 0, 1.02], [3.3, 2.8, 0.16], { c: '#d9d5cb', r: 0.9, metal: 0 }), put(0, 0, 0, [2, 1.7, 0.12], { c: '#c3cbd5', metal: 0.8, r: 0.35 }), put(0, 0, 0.065, [1.86, 1.56, 0.02], { c: '#0d1524', r: 0.28, metal: 0.35 })); for (k = -3; k <= 3; k++) it.push(put(0, k * 0.21, 0.08, [1.84, 0.02, 0.012], { c: '#25324a', metal: 0.6, r: 0.35 }));
    var z = at(1.2, 0, 0.12); it.push({ m: 'rod', M: S.mat(z, S.turn(X, 90), [0.33, 0.33, 1.75]), c: '#f4f5f7', r: 0.4 }); [-1, 1].forEach(function (s) { it.push({ m: 'ball', M: S.mat(S.add(z, [0, s * 0.87, 0]), null, [0.32, 0.1, 0.32]), c: '#e3e6ea', r: 0.4 }); var p = S.add(z, [0, s * 0.62, 0.1]); it.push(bar(p, [p[0] + 0.12, p[1], 0.94], 0.035, steel), bar(at(-0.9, s * 0.62, -0.05), [at(-0.9, 0, 0)[0], s * 0.62, 0.94], 0.035, steel)); });
    var cam = L.scene(ctx, w, h - 24, it, { yaw: 142, pitch: 16, dist: 6.8, at: [0, 0, 0.15], stars: 0, sun: [-0.6, 0.3, -0.75], amb: 0.42 }), s = (t * 0.6) % 1;
    for (k = 0; k < 5; k++) { var a = at(-0.6 + 0.3 * k, -0.62 + 0.31 * k, 1.75 - 0.2 * s), b = at(-0.6 + 0.3 * k, -0.62 + 0.31 * k, 0.14); S.arrow(ctx, cam, a, b, SUN, 3); } H.ray3(ctx, cam, at(-0.62, 0.62, 0.14), at(-0.62, 0.62, 1), C.b, 1.2, t * 1.3, { amp: 2.4, len: 10 });
    foot(ctx, w, h, 'קולט הרבה שמש, פולט מעט חום', C.text);
  }));
  /* a stream of light from a to b, k wide: what comes in and what goes back are compared by their width */
  function beam(ctx, a, b, k, col) { var l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / l, y = (b[1] - a[1]) / l, n = Math.min(13, 5 + k * 0.4), m = [b[0] - x * n, b[1] - y * n]; ctx.fillStyle = col; ctx.beginPath(); [[a, k / 2], [m, k / 2], [m, k / 2 + 4], [b, 0], [m, -k / 2 - 4], [m, -k / 2], [a, -k / 2]].forEach(function (q, i) { var X = q[0][0] - y * q[1], Y0 = q[0][1] + x * q[1]; if (i) ctx.lineTo(X, Y0); else ctx.moveTo(X, Y0); }); ctx.closePath(); ctx.fill(); }
  Campus.gloss('g-aging', pic(0.68, function (ctx, w, h, t, C) {                    // the same white paint new and after seven years in space: it has turned brown, and less of the sunlight goes back
    var it = [box([0.98, 0, 0], [1.6, 1.3, 0.12], { c: '#f4f5f6', r: 0.7, metal: 0 }), box([-0.98, 0, 0], [1.6, 1.3, 0.12], { c: '#a87f4e', r: 0.75, metal: 0 })], cam = L.scene(ctx, w, h - 40, it, { yaw: 90, pitch: 24, dist: 5.2, at: [0, 0, -0.44], stars: 0, amb: 0.5 }), u = L.wave(t, 2.4) * 3;
    [[0.98, 0.8, 'חדש', 'קולט חמישית', C.c], [-0.98, 0.53, 'אחרי 7 שנים', 'קולט כמעט חצי', C.b]].forEach(function (g) {
      var a = cam.at([g[0] - 0.56, 0, -1.4]), b = cam.at([g[0] - 0.05, 0, -0.07]), c = cam.at([g[0] + 0.56, 0, -1.4]), e = cam.at([g[0] + 0.08, 0, -0.07]), p = cam.at([g[0], 0.65, 0.06]); beam(ctx, [a[0], a[1] + u], [b[0] - 3, b[1]], 17, '#f5a623d0'); beam(ctx, [e[0] + 3, e[1]], [c[0], c[1] + 3 - u], 17 * g[1], '#f5a623d0');
      T(ctx, g[2], p[0], h - 33, C.text); T(ctx, g[3], p[0], h - 13, g[4]);
    });
  }));
  Campus.gloss('g-bbq', pic(0.7, function (ctx, w, h, t, C) {                       // a craft that rolls slowly keeps one temperature all around; when it stops, one side roasts and the other one freezes
    var s = (t + 0.6) % 11, still = s < 4.6 ? 0 : s < 6.4 ? L.ease((s - 4.6) / 1.8) : s < 9.6 ? 1 : 1 - L.ease((s - 9.6) / 1.4), way = s < 4.6 ? s : s < 5.6 ? 4.6 + (s - 4.6) - 0.5 * (s - 4.6) * (s - 4.6) : 5.1 + (s < 9.6 ? 0 : 0.36 * (s - 9.6) * (s - 9.6)), ang = way * 34, N = 24, it = [], i;
    for (i = 0; i < N; i++) { var a = (i + 0.5) * 360 / N + ang, n = [0, Math.cos(a * D), Math.sin(a * D)], T0 = 16 + 10 * Math.cos((a - 40) * D) * (1 - still) + still * (n[1] > 0 ? 78 * Math.pow(n[1], 0.6) - 14 : -14 - 88 * Math.pow(-n[1], 0.5)), c = H.col(T0); it.push(box(S.scale(n, 0.98), [2.6, 0.04, 0.262], { q: S.mul(S.turn(X, a), X.concat(0)), c: c, e: c, ek: 0.3, r: 0.7, metal: 0.1 })); if (i % 6 === 0) it.push(box(S.scale(n, 1.01), [1.5, 0.02, 0.07], { q: S.mul(S.turn(X, a), X.concat(0)), c: '#2a3140', r: 0.6 })); }
    it.push({ m: 'cone', M: S.mat([1.95, 0, 0], S.turn(Y, -90), [0.98, 0.98, 1.2]), c: '#aeb6c2', metal: 0.6, r: 0.35 }, { m: 'bell', M: S.mat([-1.75, 0, 0], S.turn(Y, -90), [0.62, 0.62, 0.9]), c: '#8d7f74', metal: 0.8, r: 0.35 }, { m: 'rod', M: S.mat([-1.32, 0, 0], S.turn(Y, 90), [0.96, 0.96, 0.05]), c: '#39414d', r: 0.6 });
    var cam = L.scene(ctx, w, h - 16, it, { yaw: 22, pitch: 36, dist: 8.8, at: [0, 0.7, 0], stars: 0, sun: Y, amb: 0.6 }), p = cam.at([0, 3.3, 0]); for (i = -1; i <= 1; i++) S.arrow(ctx, cam, [i * 0.8, 2.75, 0], [i * 0.8, 1.25, 0], SUN, 3); L.sun(ctx, p[0], p[1], 13, C, 2);
    if (still < 0.5) L.ring3(ctx, cam, [1.4, 0, 0], X, 1.32, 200, 330, C.c, 3, 1); foot(ctx, w, h, still < 0.5 ? 'כל צד מקבל את תורו בשמש' : 'עומדת: צד אחד חם, השני קופא', still < 0.5 ? C.c : C.d);
  }));

  /* ---- topic 5: the heat balance ---- */
  Campus.gloss('g-balance', pic(0.7, function (ctx, w, h, t, C) {                   // as many watts leave the satellite as come into it, so its temperature stands
    var cam = L.scene(ctx, w, h - 34, S.sat({ hide: { wingL: 1, wingR: 1, plume: 1 }, rad: 0.8 }), { yaw: -52, pitch: 16, dist: 4.9, at: [0, 0, 0.08], stars: 0, amb: 0.36, sun: [0.55, -0.5, -0.7] }), o = cam.at(O), r = cam.at([0.05, -0.52, 0]), u = 6 * ((t * 0.6) % 1), k;
    for (k = -1; k <= 1; k++) K.arrow(ctx, 14 + u, o[1] + 17 * k, 58 + (k ? 0 : 4), o[1] + 17 * k, C.you, 3); for (k = -1; k <= 1; k++) H.ray(ctx, r[0] + 22, r[1] + 17 * k - 2, w - 12, r[1] + 17 * k - 2, C.b, 2.8, t * 1.3 + k * 0.3, { amp: 3.4, len: 12 });
    T(ctx, 'נכנס', 34, o[1] - 36, C.you); T(ctx, 'יוצא', w - 34, o[1] - 36, C.b); T(ctx, '230 ואט', 34, o[1] + 37, C.you); T(ctx, '230 ואט', w - 34, o[1] + 37, C.b);
    foot(ctx, w, h, 'כל עוד הם שווים, הטמפרטורה לא זזה', C.text);
  }));
  /* the satellite made of glass on the hottest and on the coldest day; on: what works in it */
  function day(ctx, w, h, on, sun) {
    var q = { x: 0, y: 0, w: w, h: h - 25 }, all = ['camera', 'tx', 'computer', 'gyro', 'battery', 'w1', 'w2', 'w3', 'w4', 'tube']; space(ctx, q, function () {
      if (sun) { var a = ctx.createLinearGradient(0, 0, w * 0.8, q.h * 0.8); a.addColorStop(0, 'rgba(255,170,60,0.42)'); a.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = a; ctx.fillRect(0, 0, w, q.h); } else { var b = ctx.createLinearGradient(0, q.h, 0, 0); b.addColorStop(0, 'rgba(70,120,230,0.34)'); b.addColorStop(1, 'rgba(60,100,220,0.05)'); ctx.fillStyle = b; ctx.fillRect(0, 0, w, q.h); }
      L.scene(ctx, q.w, q.h, S.sat({ wing: sun ? -30 : 0, open: 1, dim: sun ? 0.5 : 0.25, hide: { plume: 1 }, heat: function (id) { return all.indexOf(id) < 0 ? null : on.indexOf(id) < 0 ? '#33456b' : '#ff7a1e'; } }), { yaw: 40, pitch: 22, dist: 6, at: [0, 0, 0.05], stars: 0, sun: sun ? [0.2, -0.75, -0.62] : [0, 0.3, -1], amb: sun ? 0.42 : 0.16 }); if (sun) sun(q);
    });
  }
  Campus.gloss('g-hot', pic(0.68, function (ctx, w, h, t, C) {                      // everything that can warm the satellite happens together
    day(ctx, w, h, ['camera', 'tx', 'computer', 'gyro', 'battery', 'w1', 'w2', 'w3', 'w4', 'tube'], function () { L.sun(ctx, 26, 24, 24, C, 2.4 + 0.25 * Math.sin(t * 1.4)); for (var k = 0; k < 3; k++) { var a = (12 + 22 * k) * D, r = 34 + 7 * ((t * 0.5) % 1); K.arrow(ctx, 26 + r * Math.cos(a), 24 + r * Math.sin(a), 26 + (r + 23) * Math.cos(a), 24 + (r + 23) * Math.sin(a), SUN, 2.6); } }); foot(ctx, w, h, 'הכול דולק, והשמש קופחת', C.b);
  }));
  Campus.gloss('g-cold', pic(0.68, function (ctx, w, h, t, C) {                     // everything that can cool it happens together
    day(ctx, w, h, ['computer'], null); foot(ctx, w, h, 'כמעט הכול כבוי, והלוויין בצל', C.a);
  }));
  Campus.gloss('g-range', pic(0.7, function (ctx, w, h, t, C) {                     // a battery that is too cold can hardly be charged, and one that is too hot ages fast
    var T0 = 20 + 27 * Math.sin(t * 0.75), c = T0 < 10 ? C.a : T0 > 30 ? C.b : C.c, x0 = 18, W = w - 36, y = h - 58, X = function (v) { return x0 + W * (v + 15) / 70; };
    L.scene(ctx, w, h - 66, battery(T0), { yaw: 38, pitch: 22, dist: 0.92, stars: 0, amb: 0.4 });
    H.ruler(ctx, x0, y, W, -15, 55, [10, 30], C); L.round(ctx, X(10), y - 4, X(30) - X(10), 16, 4, null, C.c, 2.2); ctx.fillStyle = C.text; ctx.beginPath(); ctx.moveTo(X(T0), y - 3); ctx.lineTo(X(T0) - 6, y - 13); ctx.lineTo(X(T0) + 6, y - 13); ctx.closePath(); ctx.fill();
    foot(ctx, w, h, T0 < 10 ? 'קר מדי: קשה לטעון אותה' : T0 > 30 ? 'חם מדי: היא מזדקנת מהר' : 'בתחום המותר: עובדת היטב', c);
  }));
  Campus.gloss('g-heater', pic(0.66, function (ctx, w, h, t, C) {                   // a thin wire on the side of the battery: there is current in it, and it warms the battery
    var u = (t + 2) % 8, on = u < 5, T0 = on ? 2 + 14 * (1 - Math.exp(-u / 1.8)) / 0.938 : 16 - 14 * (1 - Math.exp(-(u - 5) / 1.1)) / 0.935, it = battery(T0), k, p = [], z; for (k = 0; k < 6; k++) { z = -0.075 + 0.03 * k; p.push([0.144, k % 2 ? 0.095 : -0.095, z], [0.144, k % 2 ? -0.095 : 0.095, z]); }
    it.push(box([0.1405, 0, 0], [0.005, 0.22, 0.18], { c: '#c98a3c', r: 0.5, metal: 0.1 })); for (k = 0; k < p.length - 1; k++) it.push(bar(p[k], p[k + 1], 0.0052, on ? { c: '#ffd9a0', e: '#ff6a1a', ek: 1 } : { c: '#6d4a26', r: 0.6 }));
    var cam = L.scene(ctx, w, h - 16, it, { yaw: 24, pitch: 18, dist: 0.88, at: [0, 0, 0.006], stars: 0, amb: 0.4 }), a = cam.at([0.144, 0.095, 0.075]), b = [w - 26, h - 46];
    if (on) for (k = 0; k < 3; k++) { var s = cam.at([0.15, 0, 0]); H.ray(ctx, s[0] - 50, s[1] - 14 + 14 * k, s[0] - 82, s[1] - 14 + 14 * k, C.b, 2.2, t * 1.4 + k * 0.3, { amp: 3, len: 10 }); }
    L.pill(ctx, H.deg(T0), w - 26, 16, C.text, { font: K.LABEL }); foot(ctx, w, h, on ? 'החוט דולק ומחמם את הסוללה' : 'החוט כבוי, והסוללה מתקררת', on ? C.b : C.a);
  }));
  /* the temperature that a thermostat keeps: it rises from 10 to 14 degrees in 3 seconds of the picture and falls back in 3.6 -> [degrees, on] */
  function kept(t) { var u = ((t % 6.6) + 6.6) % 6.6; return u < 3 ? [10 + 4 * (1 - Math.exp(-u / 2.4)) / 0.7135, true] : [14 - 4 * (1 - Math.exp(-(u - 3) / 3)) / 0.6988, false]; }
  Campus.gloss('g-thermostat', pic(0.68, function (ctx, w, h, t, C) {               // the heater goes on at 10 degrees and off at 14, by itself
    var x0 = 8, x1 = w - 74, now = t + 8.6, y0 = 22, y1 = h - 50, Y = function (v) { return y1 - (y1 - y0) * (v - 10) / 4; }, k, a, b, X = function (s) { return x1 - (now - s) * (x1 - x0) / 11; }, k0 = kept(now);
    [[14, 'ב-14° נכבה', C.a, -11], [10, 'ב-10° נדלק', C.b, 13]].forEach(function (m) { K.line(ctx, x0, Y(m[0]), x1, Y(m[0]), m[2], 1.6, [5, 4]); T(ctx, m[1], (x0 + x1) / 2, Y(m[0]) + m[3], m[2]); });
    for (k = 1; k <= 150; k++) { a = now - 11 * (1 - (k - 1) / 150); b = now - 11 * (1 - k / 150); var q = kept(b); K.line(ctx, X(a) - 0.3, Y(kept(a)[0]), X(b) + 0.3, Y(q[0]), q[1] ? C.b : C.a, 3); } K.dot(ctx, x1, Y(k0[0]), 5, k0[1] ? C.b : C.a);
    L.scene(ctx, 72, 76, battery(k0[0] + 2, k0[1]), { x: w - 72, y: h * 0.36 - 38, yaw: 40, pitch: 22, dist: 0.86, stars: 0, amb: 0.4 }); T(ctx, k0[1] ? 'דולק' : 'כבוי', w - 36, h * 0.36 + 44, k0[1] ? C.b : C.a);
    foot(ctx, w, h, 'המתג עובד לבד, לפי הטמפרטורה', C.text);
  }));
  Campus.gloss('g-duty', pic(0.66, function (ctx, w, h, t, C) {                     // of every ten minutes the heater is on for four
    var x = 66, y = h * 0.42, R = 47, m = (t * 1.1 + 1.6) % 10, on = m < 4, k, A = function (v) { return (v / 10) * TAU - Math.PI / 2; };
    for (k = 0; k < 10; k++) { ctx.beginPath(); ctx.arc(x, y, R, A(k) + 0.03, A(k + 1) - 0.03); ctx.arc(x, y, R - 15, A(k + 1) - 0.045, A(k) + 0.045, true); ctx.closePath(); ctx.fillStyle = k < 4 ? '#ff7a2c' : C.muted.slice(0, 7) + '44'; ctx.fill(); }
    K.line(ctx, x, y, x + (R - 6) * Math.cos(A(m)), y + (R - 6) * Math.sin(A(m)), C.text, 3); K.dot(ctx, x, y, 4.5, C.text);
    L.scene(ctx, 104, 84, battery(on ? 14 : 10, on), { x: w - 110, y: y - 52, yaw: 40, pitch: 22, dist: 0.8, stars: 0, amb: 0.4 }); T(ctx, on ? 'המחמם דולק' : 'המחמם כבוי', w - 58, y + 42, on ? C.b : C.a); foot(ctx, w, h, '4 דקות מתוך 10: 40%', C.text);
  }));

  /* ---- topic 6: the tool box ---- */
  /* The lesson's pipe (tools/figures3d/pipe.py): four pictures one under the other, each 455 rows high, 70 pixels to a centimetre. piece lays down number n from a to b centimetres along the pipe and from top to low
     centimetres over its middle; (x, y) is where its upper left corner comes, m the points of the drawing to a centimetre */
  function piece(ctx, im, n, x, y, m, a, b, top, low) { ctx.drawImage(im, a * 70, n * 455 + (3.75 - top) * 70, (b - a) * 70, (top - low) * 70, x, y, (b - a) * m, (top - low) * m); }
  Campus.gloss('g-pipe', pic(0.68, function (ctx, w, h, t, C, api) {                // the liquid boils at the warm end, its vapour takes the heat to the cold end, and there it becomes liquid again
    var im = S.shot('pipe-parts', api.redraw), m = (w - 4) / 14, X = function (u) { return 2 + u * m; }, Y = function (v) { return 5 + (3.72 - v) * m; }, k; ctx.canvas.waits = !im; if (!im) return;
    piece(ctx, im, 1, 2, 5, m, 0, 14, 3.72, -2.02); S.onBox(ctx, X(2.6), Y(0.62), X(11.42) - X(2.6), Y(-0.78) - Y(0.62));
    for (k = 0; k < 26; k++) { var u = ((t * 0.16 + L.rnd(k, 1)) % 1), y = Y(0.45 - 1.05 * L.rnd(k, 2)) + 1.5 * Math.sin(t * 2 + k); K.dot(ctx, X(11.2 - 8.4 * u), y, 1.3 + 1.2 * L.rnd(k, 3), 'rgba(255,255,255,' + (0.95 * Math.min(1, 9 * u, 9 * (1 - u))).toFixed(2) + ')'); }
    T(ctx, 'אדים', X(7.45), Y(2.75), C.b); K.arrow(ctx, X(9.5), Y(1.82), X(5.3), Y(1.82), C.b, 3); K.arrow(ctx, X(5.3), Y(-1.5), X(9.5), Y(-1.5), C.a, 3); T(ctx, 'נוזל', X(7.45), Y(-2.42), C.a);
    T(ctx, 'קר', X(2.65), Y(-2.85), C.a); T(ctx, 'חם', X(11.85), Y(-2.85), C.b); foot(ctx, w, h, 'רותח בצד החם, מתעבה בצד הקר', C.text);
  }));
  Campus.gloss('g-wick', pic(0.62, function (ctx, w, h, t, C, api) {                // coffee climbs into a cube of sugar by itself; so the liquid runs along the grooves of the pipe, to where it is dry
    var im = S.shot('pipe-parts', api.redraw), q = lap(t + 3.4, 9), u = K.clamp(q.u / 6.2, 0, 1), it = [], k, n = 14, b = { x: 4, y: 30, w: 104, h: 41 }, f = b.x + b.w * (0.06 + 0.8 * u); ctx.canvas.waits = !im;
    for (k = 0; k < n; k++) { var wet = K.clamp(0.82 * u * (n + 1) - k, 0, 1); it.push(box([0, 0, 0.5 - (k + 0.5) / n], [1, 1, 1 / n + 0.002], { c: mix('#fbf9f4', '#6b3d18', wet * 0.92), r: 0.9 - 0.3 * wet, metal: 0 })); }
    it.push({ m: 'rod', M: S.mat([0, 0, 0.56], null, [1.16, 1.16, 0.08]), c: '#eef1f5', r: 0.35 }, { m: 'rod', M: S.mat([0, 0, 0.5], null, [0.98, 0.98, 0.06]), c: '#2e1505', r: 0.12, metal: 0 }); L.scene(ctx, 118, h - 34, it, { x: w - 118, y: 4, yaw: 38, pitch: 24, dist: 4.3, at: [0, 0, 0.12], stars: 0, amb: 0.42 });
    if (im) L.inside(ctx, b, function () { var m = b.w / 3.6, r = [b.x, b.y, m, 6, 9.6, 0.62, 0.62 - b.h / m]; piece.apply(null, [ctx, im, 2].concat(r)); for (var i = 0; i < 7; i++) { ctx.save(); ctx.globalAlpha = i === 6 ? 1 : 0.18; ctx.beginPath(); ctx.rect(b.x, b.y, f - b.x + 8 - 2 * i, b.h); ctx.clip(); piece.apply(null, [ctx, im, 1].concat(r)); ctx.restore(); } });
    T(ctx, 'חריצים בצינור', b.x + b.w / 2, b.y + b.h + 14, C.muted); gone(ctx, w, h, q.veil); foot(ctx, w, h, 'הנוזל נמשך לבד אל המקום היבש', C.text);
  }));
  Campus.gloss('g-louver', pic(0.72, function (ctx, w, h, t, C) {                   // blades of metal over the radiator: open when it is warm, shut when it is cold
    var u = L.ease(K.clamp(0.5 + 0.95 * Math.cos(t * 0.6), 0, 1)), T0 = 8 + 20 * u, it = [{ m: 'box', M: S.mat([0, 0.06, 0], null, [1.1, 0.1, 1.1]), sz: [1.1, 0.1, 1.1], c: '#f0ae38', k: 1, metal: 0.9, r: 0.27, rep: [2, 2] }, box(O, [0.92, 0.02, 0.92], hot(T0, 0.45))], k;
    for (k = 0; k < 9; k++) it.push({ m: 'box', M: S.mat([0, -0.055, (k - 4) * 0.1], S.turn(X, u * 88), [0.9, 0.006, 0.098]), c: '#d5dbe5', metal: 0.8, r: 0.25 }); [-0.47, 0.47].forEach(function (x) { it.push(box([x, -0.05, 0], [0.03, 0.09, 0.98], { c: '#8f98a6', metal: 0.7, r: 0.4 })); });
    var cam = L.scene(ctx, w, h - 24, it, { yaw: -58, pitch: 12, dist: 2.75, at: [0, -0.16, 0], stars: 0, sun: [0.5, -0.5, -0.7], amb: 0.45 });
    if (u > 0.3) for (k = 0; k < 7; k++) { var z = (k - 3) * 0.13, x = 0.3 * Math.sin(k * 2.4); H.ray3(ctx, cam, [x, -0.12, z], [x, -0.12 - 0.72 * (u - 0.3) / 0.7, z * 1.15], C.b, 2.2, t * 1.4 + k * 0.4, { amp: 3, len: 11 }); }
    foot(ctx, w, h, u > 0.5 ? 'חם: נפתחים, והחום יוצא' : 'קר: נסגרים, והחום נשאר', u > 0.5 ? C.b : C.a);
  }));
  /* what the gold of the Webb telescope mirrors: a dark room with a soft light */
  S.skin('webb-lamp', 128, 128, function (x, w, h) { var b = x.createLinearGradient(0, 0, w * 0.3, h); b.addColorStop(0, '#fffaf0'); b.addColorStop(0.45, '#cfc4ae'); b.addColorStop(1, '#554d43'); x.fillStyle = b; x.fillRect(0, 0, w, h); });
  Campus.gloss('g-shield', pic(0.86, function (ctx, w, h, t, C, api) {              // five thin sheets between the Sun and the telescope, each one colder than the one before it
    var o = S.mat(O), ok = S.model('webb', api.redraw), q = { x: 0, y: 6, w: w, h: h - 42 }, it = [], cam = S.orbitCam({ x: q.x, y: q.y, w: q.w, h: q.h, yaw: 48, pitch: 9, dist: 74, fov: 12, at: [0, 0, 2.3], upz: 1 }); ctx.canvas.waits = !ok; if (!ok) return;
    [[7.4, 2.2, 1.45], [3.7, 4.6, 1.6], [0, 6.5, 1.8], [-3.9, 4.6, 2.9]].forEach(function (p, i) { [1, -1].forEach(function (y) { if (0.85 * y * cam.eye[1] > -30) { var s = 0.7 * ((t * 0.5 + i * 0.2) % 1); S.arrow(ctx, cam, [p[0], p[1] * y, p[2] - 4.4 + s], [p[0], p[1] * y, p[2] - 1.4 + s], SUN, 3); } }); });
    [83, -46, -129, -181, -214].forEach(function (T0, k) { it.push({ m: 'webb-sheet' + (k + 1), M: o, c: mix(H.col(T0), '#dfe6ee', 0.18), e: H.col(T0), ek: 0.24, metal: 0.6, r: 0.3 }); });
    it.push({ m: 'webb-gold', M: o, k: 12, pic: 'webb-lamp', pu: Y, pv: [0, 0, -1], c: '#ffc84a', tint: '#ffc34a', metal: 1, r: 0.12 }); [['frame', '#3b414d'], ['silver', '#c3c9d1'], ['bus', '#b7a9b2'], ['boom', '#97919c'], ['cells', '#26365e']].forEach(function (p) { it.push({ m: 'webb-' + p[0], M: o, c: p[1], metal: 0.5, r: 0.45 }); });
    S.draw(ctx, { cam: cam, items: it, sun: [0.6, 0.6, 0.3], amb: 0.45, earth: X, shine: 0, shadow: 0 });
    T(ctx, 'בצל: \u2066' + H.deg(-237) + '\u2069', w - 6, 16, C.a, null, 'right'); T(ctx, 'מול השמש: \u2066110°\u2069', w / 2, h - 31, C.b); foot(ctx, w, h, 'כל יריעה קרה מזו שלפניה', C.text);
  }));
  Campus.gloss('g-cryo', pic(0.72, function (ctx, w, h, t, C) {                     // a pump presses a gas and lets it spread, again and again: where it spreads it takes heat from the camera's detector
    var s = 0.5 + 0.5 * Math.cos(t * 3), p = -0.62 + 0.5 * s, it = [], k, steel = { c: '#b9c1cc', metal: 0.8, r: 0.3 }, tube = { c: '#c9793f', metal: 0.8, r: 0.3 }, P = [[0, 0.12, 0.1], [0, 0.34, 0.1], [0, 0.42, -0.02], [0, 0.42, -0.4], [0, 0.5, -0.5], [0, 0.92, -0.5], [0, 1, -0.4], [0, 1, -0.16]];
    it.push(bar([0, p - 0.14, 0.1], [0, p, 0.1], 0.265, steel), bar([0, -1.5, 0.1], [0, p - 0.14, 0.1], 0.06, steel), bar([0, 0.02, 0.1], [0, 0.12, 0.1], 0.32, steel), bar([0, -1.02, 0.1], [0, -0.94, 0.1], 0.32, steel), box([0, -0.46, 0.5], [0.66, 1.26, 0.09], { c: '#59616e', metal: 0.6, r: 0.5 }));
    it.push(bar([0, p, 0.1], [0, 0.02, 0.1], 0.262, { c: mix('#ffd0a0', '#ff5a1e', s), e: mix('#ffb070', '#ff4a10', s), ek: 0.3 + 0.5 * s, a: 0.35 + 0.4 * s })); for (k = 0; k < P.length - 1; k++) { it.push(bar(P[k], P[k + 1], 0.035, tube)); it.push({ m: 'ball', M: S.mat(P[k + 1], null, [0.035, 0.035, 0.035]), c: tube.c, metal: 0.8, r: 0.3 }); }
    it.push(bar([0, 1, -0.2], [0, 1, 0.14], 0.15, { c: '#9fd0ff', e: '#3f8cff', ek: 0.35, metal: 0.3, r: 0.35 }), box([0, 1, 0.2], [0.6, 0.6, 0.1], { c: '#7fb4ea', e: '#2f7bf0', ek: 0.25, metal: 0.4, r: 0.3 }), box([0.02, 1, 0.265], [0.46, 0.46, 0.05], { c: '#10204a', e: '#1b3f9a', ek: 0.3, metal: 0.3, r: 0.12 }), { m: 'pipe', M: S.mat([0, -0.46, 0.1], S.turn(X, 90), [0.3, 0.3, 1.02]), c: '#dfeaf4', a: 0.2, r: 0.06 });
    var cam = L.scene(ctx, w, h - 26, it, { yaw: 20, pitch: 14, dist: 4.1, at: [0, -0.18, 0.12], stars: 0, amb: 0.42 }), a = cam.at([0, -0.46, -0.22]), b = cam.at([0, 1, 0.34]), c = cam.at([0, -0.46, 0.6]);
    for (k = -1; k <= 1; k++) H.ray(ctx, a[0] + 20 * k, a[1] - 4, a[0] + 27 * k, a[1] - 30, C.b, 2.4, t * 1.4 + k * 0.3, { amp: 3, len: 11 });
    T(ctx, 'כאן דוחסים', c[0] + 4, c[1] + 23, C.b); T(ctx, 'כאן \u2066' + H.deg(-266) + '\u2069', b[0], c[1] + 23, C.a); foot(ctx, w, h, 'הגז מתפשט ולוקח חום מהגלאי', C.text);
  }));
  /* the screen of a computer in the box q: dark, with thin lines on it */
  function screen(ctx, q, fn) { S.onBox(ctx, q.x, q.y, q.w, q.h); L.inside(ctx, q, function () { ctx.fillStyle = '#0a1226'; ctx.fillRect(q.x, q.y, q.w, q.h); ctx.fillStyle = 'rgba(120,160,255,0.13)'; for (var i = 1; i < 16; i++) { ctx.fillRect(q.x + i * 17, q.y, 1, q.h); ctx.fillRect(q.x, q.y + i * 17, q.w, 1); } fn(); }); }
  Campus.gloss('g-model', pic(0.74, function (ctx, w, h, t, C) {                    // the satellite in the computer: a point for each part, a line for the heat that passes between two of them
    var q = { x: 0, y: 0, w: w, h: h - 25 }, N = { battery: [[0.3, 0.3, 0.12], 25], computer: [[0.3, -0.3, 0.12], 27], rad: [[0, -0.52, 0], 20], tank: [[-0.22, 0, 0.22], 20], gyro: [[-0.3, 0.3, -0.02], 22] }, W = [['battery', 'tank'], ['computer', 'rad'], ['computer', 'tank'], ['battery', 'gyro'], ['gyro', 'tank'], ['tank', 'rad'], ['computer', 'battery']];
    screen(ctx, q, function () {
      var cam = L.scene(ctx, q.w, q.h, S.sat({ open: 1, dim: 0.75, hide: { wingL: 1, wingR: 1, plume: 1, w1: 1, w2: 1, w3: 1, w4: 1, rodx: 1, rody: 1, rodz: 1 } }), { yaw: 24, pitch: 30, dist: 4.1, stars: 0, amb: 0.3 }), k, P = {}; for (k in N) P[k] = cam.at(N[k][0]);
      [['rad', 1, 'המקרן'], ['computer', 1, 'המחשב'], ['gyro', 0, 'הגירו'], ['battery', 0, 'הסוללה']].forEach(function (n) { var p = P[n[0]], x = n[1] ? w - 30 : 30, y = p[1] + (n[0] === 'gyro' || n[0] === 'rad' ? -6 : 8), T0 = '\u2066' + H.deg(N[n[0]][1]) + '\u2069'; K.line(ctx, x + (n[1] ? -27 : 27), y, p[0], p[1], 'rgba(255,255,255,0.4)', 1.2); T(ctx, n[2], x, y - 7, '#c9d6ff'); T(ctx, T0, x, y + 8, '#ffffff'); });
      W.forEach(function (e, i) { var a = P[e[0]], b = P[e[1]], u = (t * 0.45 + i * 0.31) % 1; K.line(ctx, a[0], a[1], b[0], b[1], 'rgba(255,255,255,0.8)', 1.6); K.dot(ctx, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 2.4, '#ffb347'); });
      for (k in P) { K.dot(ctx, P[k][0], P[k][1], 6, H.col(10 + 10 * (N[k][1] - 20))); K.ring(ctx, P[k][0], P[k][1], 6, '#ffffff', 1.6); }
    });
    foot(ctx, w, h, 'לכל חלק: מה נכנס ומה יוצא', C.text);
  }));
  Campus.gloss('g-tvac', pic(0.76, function (ctx, w, h, t, C, api) {                // the satellite works for days in a room without air, with walls as cold as space and lamps instead of the Sun
    var q = { x: 0, y: 0, w: w, h: h - 25 }, im = S.shot('chamber', api.redraw), u = L.ease(K.clamp(0.5 + 1.1 * Math.cos(t * 0.55), 0, 1)), k = 778 / w; ctx.canvas.waits = !im; S.onBox(ctx, q.x, q.y, q.w, q.h);
    L.inside(ctx, q, function () {
      if (im) ctx.drawImage(im, 0, 0, 778, q.h * k, 0, 0, w, q.h); else { ctx.fillStyle = '#10141d'; ctx.fillRect(0, 0, w, q.h); }
      var x = 305 / k, y = 58 / k, g = ctx.createLinearGradient(0, 0, 0, q.h); g.addColorStop(0, 'rgba(60,110,220,0.10)'); g.addColorStop(1, 'rgba(60,110,220,0.30)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, q.h); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.15 + 0.85 * u;
      [[60, 'rgba(255,214,150,0.75)'], [170, 'rgba(255,190,110,0.36)']].forEach(function (c) { var r = ctx.createRadialGradient(x, y, 0, x, y, c[0]); r.addColorStop(0, c[1]); r.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, w, q.h); }); ctx.restore();
      L.scene(ctx, q.w, q.h, S.sat({ hide: { wingL: 1, wingR: 1, plume: 1 } }).concat([box([0, 0, 0.78], [0.9, 0.9, 0.12], { c: '#4a515e', metal: 0.7, r: 0.45 }), box([0, 0, 1.35], [0.26, 0.26, 1], { c: '#3a404c', metal: 0.7, r: 0.5 })]), { yaw: -38, pitch: 10, dist: 4.5, at: [0, 0, 0.16], stars: 0, sun: [0.35, -0.85, -0.55], amb: 0.22 + 0.2 * u });
      word(ctx, w, u > 0.5 ? 'היום החם' : 'היום הקר', w - 10, q.h - 14, u > 0.5 ? '#ffc46a' : '#8fc4ff', null, 'right');
    });
    foot(ctx, w, h, 'בלי אוויר, עם קירות קרים', C.text);
  }));
  Campus.gloss('g-margin', pic(0.84, function (ctx, w, h, t, C) {                   // between the temperature that was computed and the limit there must be room for a mistake
    var x0 = 16, W = w - 32, X1 = function (v) { return x0 + W * (v - 5) / 30; }, y = h - 90, v = 21 + 4.6 * Math.sin(t * 0.9 + 0.75), a = X1(21), b = X1(30);
    L.scene(ctx, w, y - 22, battery(v), { yaw: 38, pitch: 22, dist: 0.86, stars: 0, amb: 0.4 }); H.ruler(ctx, x0, y, W, 5, 35, [10, 30], C); L.round(ctx, X1(10), y - 4, b - X1(10), 16, 4, null, C.c, 2.2);
    ctx.fillStyle = C.text; ctx.beginPath(); ctx.moveTo(X1(v), y - 4); ctx.lineTo(X1(v) - 6, y - 14); ctx.lineTo(X1(v) + 6, y - 14); ctx.closePath(); ctx.fill();
    K.line(ctx, a, y - 5, a, y + 40, C.text, 1.6, [3, 3]); K.line(ctx, b, y + 27, b, y + 40, C.c, 1.6); K.arrow(ctx, (a + b) / 2, y + 34, b - 1, y + 34, C.you, 2.8); K.arrow(ctx, (a + b) / 2, y + 34, a + 1, y + 34, C.you, 2.8);
    T(ctx, 'מרווח: \u20669°\u2069', (a + b) / 2, y + 51, C.you); T(ctx, 'חישבנו \u206621°\u2069', a - 7, y + 34, C.text, null, 'right'); foot(ctx, w, h, 'גם אם טעינו קצת, נשארים בתחום', C.text);
  }));

})();
