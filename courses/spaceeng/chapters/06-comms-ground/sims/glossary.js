/* The small pictures of the glossary of this chapter (communications and ground stations). They show the same real things as the topics: our satellite, the ground station in its photographed desert, the Earth, and what
   everybody knows from home: a buoy on the waves, a ping-pong ball, a lamp in a torch, the receipt from the shop. Each picture says one thing, and says it already at its first moment: who asked for less motion sees only
   that one. Blue is a wave that carries something, amber is what is chosen or sent, pink is what is lost or wrong, green is what arrived.
   Names are g-*, and every glossary entry names its picture in "viz". Needs sims/00-scene.js, 00-tools.js, 01-link.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link, D = L.D, TAU = 2 * Math.PI, SUN = '#f5a623', SKY = '#4aa8f0';
  /* Words on the page: T. Words on a photograph, with a dark rim: word. A story that is told again and again, and its turn on the page: lap, gone (all in 00-tools.js) */
  var pic = L.pic, lap = L.lap, gone = L.gone, word = L.word, T = L.label;
  function foot(ctx, w, h, s, c) { T(ctx, s, w / 2, h - 11, c); }
  /* one line of words in several colours, read from right to left: [[word, colour], …] */
  function line(ctx, w, y, parts) { var f = K.LABEL, W = parts.map(function (p) { return L.wide(ctx, p[0], f); }), x = w / 2 + W.reduce(function (a, b) { return a + b + 6; }, -6) / 2; parts.forEach(function (p, i) { K.text(ctx, p[0], x, y, p[1], f, 'right', true); x -= W[i] + 6; }); }
  function box(p, s, o) { return Object.assign({ m: 'box', M: S.mat(p, o.q || null, s), sz: s, metal: 0.2, r: 0.5 }, o); }
  function bar(a, b, r, o) { var d = S.add(b, a, -1); return Object.assign({ m: 'rod', M: S.mat(S.scale(S.add(a, b), 0.5), S.toZ(d), [r, r, S.len(d)]), metal: 0.3, r: 0.5 }, o); }
  /* a dark field in the box q; fn draws what is in it. Words that stand on it keep the colours of the night. space: the same with stars */
  function dark(ctx, q, fn, c) { S.onBox(ctx, q.x, q.y, q.w, q.h); L.inside(ctx, q, function () { ctx.fillStyle = c || '#070b16'; ctx.fillRect(q.x, q.y, q.w, q.h); fn(); }); }
  function space(ctx, q, fn) { dark(ctx, q, function () { for (var i = 0; i < 46; i++) K.dot(ctx, q.x + q.w * L.rnd(i, 1), q.y + q.h * L.rnd(i, 2), 0.35 + 0.6 * L.rnd(i, 3), 'rgba(226,234,255,' + (0.25 + 0.6 * L.rnd(i, 4)).toFixed(2) + ')'); fn(); }); }
  /* The station in its photographed desert, in the box q of the picture. az, el: where the dish looks (az 0 = to the right). o: k its size, and the camera; day, rain: what the sky is like. fn(cam) draws over it: cam.at(p) is
     the place of a point on the picture, cam.st the station with its focus, cam.up(az, el, far) the place of something in the sky */
  function yard(ctx, q, api, az, el, o, fn) {
    o = Object.assign({ yaw: -76, pitch: -5, dist: 11, fov: 42, at: [0, 0, 3], k: 1.2, pad: 1.7 }, o); var st = N.station(az, el, o.k), cam = S.orbitCam({ x: q.x, y: q.y, w: q.w, h: q.h, yaw: o.yaw, pitch: o.pitch, dist: o.dist, fov: o.fov, at: o.at, upz: 1 });
    cam.from = cam.eye; cam.turn = o.yaw + 180 - (o.look || 0); cam.st = st; cam.up = function (a, e, far) { return cam.at([far * Math.cos(e * D) * Math.cos(a * D), far * Math.cos(e * D) * Math.sin(a * D), 1.05 * o.k + far * Math.sin(e * D)]); };
    L.inside(ctx, q, function () { cam.hy = N.stand(ctx, q, cam, st, api, o); if (fn) fn(cam); }); return cam;
  }
  /* a wave from left to right: y0 + f(x), with one colour */
  function wave(ctx, x0, x1, y, f, c, k, dash) { var p = [], x; for (x = x0; x <= x1 + 0.01; x += 1) p.push([x, y + f(x)]); L.curve(ctx, p, c, k || 2.4, dash); }
  /* A body that is painted once, and then laid down as a picture, turned too: fn(pen) paints it in a box of w by h points around (0, 0) */
  var SHEETS = {};
  function stamp(ctx, name, w, h, x, y, turn, fn) { var c = SHEETS[name], z = 3, g; if (!c) { c = SHEETS[name] = document.createElement('canvas'); c.width = w * z; c.height = h * z; g = c.getContext('2d'); g.setTransform(z, 0, 0, z, w * z / 2, h * z / 2); fn(g); } ctx.save(); ctx.translate(x, y); if (turn) ctx.rotate(turn); ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore(); }

  /* ---- topic 1: the wave ---- */
  /* a red and white buoy whose waterline is at (x, y) */
  function buoy(ctx, x, y, a) {
    stamp(ctx, 'buoy', 72, 108, x, y, a, function (g) { S.draw(g, { cam: S.orbitCam({ x: -36, y: -54, w: 72, h: 108, yaw: 30, pitch: 8, dist: 9, fov: 34, at: [0, 0, 0], upz: 1 }), items: [{ m: 'ball', M: S.mat([0, 0, -0.05], null, [0.95, 0.95, 0.5]), c: '#d8382c', r: 0.45 }, bar([0, 0, 0.2], [0, 0, 1.5], 0.26, { c: '#f2f4f7' }), bar([0, 0, 0.7], [0, 0, 1.05], 0.275, { c: '#d8382c' }), { m: 'ball', M: S.mat([0, 0, 1.7], null, [0.26, 0.26, 0.26]), c: '#ffd45a', e: '#ffd45a', ek: 0.7 }], sun: [-0.5, -0.6, 0.7], shine: 0.3, amb: 0.45, shadow: 0 }); });
  }
  Campus.gloss('g-frequency', pic(0.7, function (ctx, w, h, t, C) {                 // the same buoy on two seas: the waves run equally fast, and on one of them more of them pass in a second
    var hh = (h - 24 - 6) / 2; [[1, 'גל אחד בשנייה', '#ffffff'], [3, '3 גלים בשנייה', '#ffd98a']].forEach(function (r, i) {
      var q = { x: 0, y: i * (hh + 6), w: w, h: hh }, y0 = q.y + hh * 0.66, len = 90 / r[0], A = r[0] === 1 ? 8 : 5, X = w * 0.2, f = function (x) { return A * Math.cos((x - X) / len * TAU - t * r[0] * TAU * 0.5); }, g, x;
      S.onBox(ctx, q.x, q.y, q.w, q.h); L.inside(ctx, q, function () {
        g = ctx.createLinearGradient(0, q.y, 0, y0); g.addColorStop(0, '#5f93b8'); g.addColorStop(1, '#c3dbe8'); ctx.fillStyle = g; ctx.fillRect(q.x, q.y, q.w, q.h); buoy(ctx, X, y0 + f(X), Math.atan((f(X + 3) - f(X - 3)) / 6) * 0.7);
        ctx.beginPath(); ctx.moveTo(q.x, q.y + q.h); for (x = q.x; x <= q.x + q.w + 0.5; x += 1) ctx.lineTo(x, y0 + f(x)); ctx.lineTo(q.x + q.w, q.y + q.h); ctx.closePath(); g = ctx.createLinearGradient(0, y0 - 8, 0, q.y + q.h); g.addColorStop(0, 'rgba(38,120,164,0.86)'); g.addColorStop(0.5, 'rgba(14,78,118,0.97)'); g.addColorStop(1, '#062a45'); ctx.fillStyle = g; ctx.fill();
        wave(ctx, q.x, q.x + q.w, y0, f, 'rgba(232,246,252,0.9)', 1.6);
      });
      word(ctx, w, r[1], w - 12, q.y + 15, r[2], K.LABEL, 'right');
    });
    foot(ctx, w, h, 'כמה גלים חולפים בכל שנייה', C.text);
  }));
  Campus.gloss('g-wavelength', pic(0.74, function (ctx, w, h, t, C) {               // from one crest to the next, at the frequency of our satellite: a little less than a ping-pong ball. The ball rolls along with the wave
    var len = 62, P = 3 * len, v = 14, y = 30, A = 17, Y = 64, R = len * 4 / 3.7 / 2, x0 = w / 2 - len / 2 + t * v, i;
    wave(ctx, 6, w - 6, y, function (x) { return -A * Math.cos((x - x0) / len * TAU); }, C.a, 3);
    for (i = -3; i <= 3; i++) {
      var a = ((x0 + i * P) % (P * 7) + P * 7) % (P * 7) - P, b = a + len, k = K.clamp((a - 2) / 26, 0, 1) * K.clamp((w - 2 - b) / 26, 0, 1), m = (a + b) / 2; if (k <= 0.02) continue;
      ctx.save(); ctx.globalAlpha = k; [a, b].forEach(function (x) { K.line(ctx, x, y - A, x, Y + 8, C.you, 1.4, [3, 3]); }); K.arrow(ctx, m, Y, a + 1, Y, C.you, 2); K.arrow(ctx, m, Y, b - 1, Y, C.you, 2);
      stamp(ctx, 'ping-pong', 80, 80, m, Y + 12 + R, 0, function (g) { var p = g.createRadialGradient(-R * 0.35, -R * 0.4, R * 0.08, 0, 0, R); p.addColorStop(0, '#ffc27a'); p.addColorStop(0.45, '#ff962e'); p.addColorStop(1, '#c25c0a'); g.fillStyle = p; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); });
      stamp(ctx, 'ping-pong-seam', 80, 80, m, Y + 12 + R, m / R, function (g) { g.strokeStyle = 'rgba(150,64,0,0.5)'; g.lineWidth = 1.3; g.beginPath(); g.ellipse(0, 0, R * 0.99, R * 0.26, 0, 0, Math.PI); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(R * 0.12, -R * 0.42, R * 0.15, 0, 7); g.stroke(); });
      ctx.restore();
    }
    foot(ctx, w, h, '3.7 ס"מ: קצת פחות מכדור פינג-פונג', C.you);
  }));
  Campus.gloss('g-carrier', pic(0.66, function (ctx, w, h, t, C, api) {             // the satellite is on the air, and the dish hears an even wave: somebody is there, and says nothing yet
    yard(ctx, { x: 0, y: 0, w: w, h: h - 24 }, api, 178, 32, {}, function (cam) {
      var f = cam.at(cam.st.focus), x = w * 0.17, y = 24; N.ripple(ctx, x + 10, y + 6, f[0], f[1], SKY, { len: 15, amp: 5, w: 2.2, ph: t * 1.3 }); L.sat(ctx, x, y, 9, { yaw: 40, pitch: 20, wing: 20 });
    });
    foot(ctx, w, h, 'גל אחיד: המשדר שם, ועוד אין הודעה', C.a);
  }));
  Campus.gloss('g-modulation', pic(0.64, function (ctx, w, h, t, C) {                // the wave that is sent, over the even wave that everybody knows: where they agree it is a 1, where it is turned over it is a 0
    var B = [1, 0, 0, 1, 1, 0, 1], n = B.length, W = 46, P = W / 2, off = t * 16, y = h * 0.34, A = h * 0.2, f = function (x) { return -A * Math.sin((x + off) / P * TAU); }, i0 = Math.floor(off / W), i;
    wave(ctx, 0, w, y, f, C.muted, 1.4, [3, 3]);
    for (i = i0; i <= i0 + Math.ceil(w / W) + 1; i++) {
      var b = B[i % n], a = i * W - off, l = Math.max(0, a), r = Math.min(w, a + W), c = b ? C.you : C.a; if (r - l < 1) continue; (function (s, c) { wave(ctx, l, r, y, function (x) { return s * f(x); }, c, 3.4); })(b ? 1 : -1, c);
      ctx.save(); ctx.globalAlpha = K.clamp((a + W / 2 - 4) / 16, 0, 1) * K.clamp((w - 4 - a - W / 2) / 16, 0, 1); K.text(ctx, String(b), a + W / 2, h * 0.69, c, '700 17px ' + K.NUMS.replace(/^.*px /, ''), 'center'); ctx.restore();
    }
    line(ctx, w, h - 11, [['כמו הגל האחיד: 1', C.you], ['הפוך: 0', C.a]]);
  }));
  Campus.gloss('g-symbol', pic(0.74, function (ctx, w, h, t, C) {                   // the same piece of a wave that begins at four moments: four states, and so two bits in each
    var k = Math.floor(t * 0.9) % 4, W = ['00', '01', '11', '10'], cw = w / 2, ch = (h - 26) / 2; W.forEach(function (s, i) {
      var x = cw * (i % 2) + cw / 2, y = ch * (i >> 1) + ch * 0.36, on = i === k, c = on ? C.you : C.a, l = cw * 0.36, p = (i + 0.5) * TAU / 4, A = ch * 0.24;
      ctx.save(); ctx.globalAlpha = on ? 1 : 0.62; wave(ctx, x - l, x + l, y, function (X) { return -A * Math.sin((X - x + l) / l * TAU * 0.75 + p); }, c, on ? 3.8 : 2.6); K.dot(ctx, x - l, y - A * Math.sin(p), on ? 5 : 3.6, c); K.text(ctx, s, x, y + ch * 0.45, c, K.LABEL, 'center'); ctx.restore();
    });
    foot(ctx, w, h, 'ארבעה מצבים: שני ביטים בכל אחד', C.text);
  }));
  /* the dark screen of an instrument, with its thin lines, in the box q */
  function screen(ctx, q, fn) { dark(ctx, q, function () { var i; for (i = 1; i < 8; i++) K.line(ctx, q.x + q.w * i / 8, q.y, q.x + q.w * i / 8, q.y + q.h, 'rgba(140,170,220,0.13)', 1); for (i = 1; i < 5; i++) K.line(ctx, q.x, q.y + q.h * i / 5, q.x + q.w, q.y + q.h * i / 5, 'rgba(140,170,220,0.13)', 1); fn(); }, '#0a1222'); }
  Campus.gloss('g-bandwidth', pic(0.72, function (ctx, w, h, t, C) {                // our signal between its two walls: the more symbols in a second, the wider it is
    var q = { x: 0, y: 0, w: w, h: h - 24 }, u = 286 - 150 * L.wave(t, 7), k = w * 0.62 / 375, m = w / 2, y1 = q.h - 24, hump = function (c, half, top, col, fill) { var p = [], x; for (x = Math.max(0, c - half * 1.35); x <= Math.min(w, c + half * 1.35); x += 1) { var z = Math.abs(x - c) / half; p.push([x, y1 - top * (z < 0.86 ? 1 : z > 1.14 ? 0 : 0.5 + 0.5 * Math.cos((z - 0.86) / 0.28 * Math.PI)) - 2.4 * L.rnd(Math.round(x * 2), Math.floor(t * 12))]); } if (!p.length) return; ctx.beginPath(); ctx.moveTo(p[0][0], y1); p.forEach(function (o) { ctx.lineTo(o[0], o[1]); }); ctx.lineTo(p[p.length - 1][0], y1); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); L.curve(ctx, p, col, 2.2); };
    screen(ctx, q, function () {
      hump(m - 375 * k / 2 - 40, 32, y1 * 0.42, 'rgba(165,178,205,0.7)', 'rgba(165,178,205,0.16)'); hump(m + 375 * k / 2 + 40, 32, y1 * 0.34, 'rgba(165,178,205,0.7)', 'rgba(165,178,205,0.16)'); hump(m, u * k / 2, y1 * 0.62, SKY, 'rgba(74,168,240,0.3)');
      [-1, 1].forEach(function (s) { K.line(ctx, m + s * 375 * k / 2, 6, m + s * 375 * k / 2, y1, SUN, 1.8, [5, 4]); }); K.line(ctx, 0, y1, w, y1, 'rgba(200,214,240,0.6)', 1);
      K.arrow(ctx, m, y1 * 0.66, m - u * k / 2 + 3, y1 * 0.66, '#ffffff', 2); K.arrow(ctx, m, y1 * 0.66, m + u * k / 2 - 3, y1 * 0.66, '#ffffff', 2);
      word(ctx, w, 'האות שלנו', m, y1 * 0.5, '#ffffff', K.LABEL); word(ctx, w, 'המקום שמותר: 375 מגה-הרץ', m, q.h - 11, '#ffc96a');
    });
    foot(ctx, w, h, 'משדרים מהר יותר: תופסים יותר תדרים', C.text);
  }));

  /* ---- topic 2: antennas ---- */
  /* a dish with the radius r whose back stands at (x, y) and that looks to the right, as seen from the side; its lamp is in the focus, 0.78 r in front of it */
  function plate(ctx, x, y, r) { stamp(ctx, 'dish' + r, 3 * r, 3 * r, x + 0.4 * r, y, 0, function (g) { S.draw(g, { cam: S.orbitCam({ x: -1.5 * r, y: -1.5 * r, w: 3 * r, h: 3 * r, yaw: 76, pitch: 5, dist: 40, fov: 2 * Math.atan(1.5 / 40) / D, at: [0.4, 0, 0] }), items: [{ m: 'dish', M: S.mat([0, 0, 0], S.toZ([1, 0, 0]), [1, 1, 1]), sz: [1, 1, 1], c: '#eef1f5', r: 0.45, metal: 0.1 }, bar([-0.14, 0, 0], [0, 0, 0], 0.16, { c: '#7f8a99' }), bar([0, 0, 0], [0.72, 0, 0], 0.018, { c: '#aeb8c6', metal: 0.7 }), { m: 'ball', M: S.mat([0.78, 0, 0], null, [0.09, 0.09, 0.09]), c: '#ffd45a', e: '#ffd45a', ek: 0.9 }], sun: [0.5, 0.7, -0.6], shine: 0.3, amb: 0.4, shadow: 0 }); }); }
  /* a ray of light as a line with short bright pieces that run along it */
  function ray(ctx, x0, y0, x1, y1, col, ph, k) { var l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l, s; K.line(ctx, x0, y0, x1, y1, col + '4d', Math.min(1.4, k || 1.4)); for (s = (ph % 1) * 18 - 9; s < l; s += 18) { var a = Math.max(0, s), b = Math.min(l, s + 8); if (b > a) K.line(ctx, x0 + ux * a, y0 + uy * a, x0 + ux * b, y0 + uy * b, col, k || 2.2); } }
  Campus.gloss('g-pathloss', pic(0.7, function (ctx, w, h, t, C) {                  // the same rays go through one window, and twice as far away through four of them
    var q = { x: 0, y: 0, w: w, h: h - 24 }; space(ctx, q, function () {
      var a = [-1.75, 0, 0], it = [{ m: 'ball', M: S.mat(a, null, [0.13, 0.13, 0.13]), c: '#ffd45a', e: '#ffd45a', ek: 0.95 }], s = 0.36, d = 1.45, frame = function (x, y, z, c) { [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (e) { it.push(box([x, y + e[0] * s, z + e[1] * s], e[0] ? [0.03, 0.03, 2 * s + 0.03] : [0.03, 2 * s, 0.03], { c: c, e: c, ek: 0.45 })); }); };
      frame(a[0] + d, 0, 0, '#cfe4fa'); [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) { frame(a[0] + 2 * d, y * s, z * s, '#cfe4fa'); }); });
      var cam = L.scene(ctx, q.w, q.h, it, { yaw: 122, pitch: 13, dist: 4.7, fov: 32, at: [-0.2, 0, -0.1], stars: 0 }), pane = function (x, y, z, k) { ctx.fillStyle = 'rgba(74,168,240,' + k + ')'; ctx.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (e, i) { var p = cam.at([x, y + e[0] * s, z + e[1] * s]); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); }, i, j;
      [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) { pane(a[0] + 2 * d, y * s, z * s, 0.13); }); });
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { var e = [a[0] + 2 * d, (i - 1.5) * s, (j - 1.5) * s], A = cam.at(a), B = cam.at(e); ray(ctx, A[0], A[1], B[0], B[1], '#ffc23d', t * 1.4 + L.rnd(i, j + 3), 0.9); K.dot(ctx, B[0], B[1], 2, '#ffe2a0'); }
      pane(a[0] + d, 0, 0, 0.45); var m = cam.at([a[0] + d, 0, -s]), n = cam.at([a[0] + 2 * d, 0, -2 * s]); word(ctx, w, '16 קרניים', m[0] - 14, m[1] - 11, '#ffffff', K.LABEL); word(ctx, w, '4 בכל חלון', n[0], n[1] - 9, '#ffffff', K.LABEL);
    });
    foot(ctx, w, h, 'רחוק פי שניים: חלש פי ארבעה', C.text);
  }));
  Campus.gloss('g-gain', pic(0.68, function (ctx, w, h, t, C) {                     // the same lamp with its twelve rays: alone, and in front of a dish that sends all of them one way
    var q = { x: 0, y: 0, w: w, h: h - 24 }, y = q.h * 0.57, x = w * 0.21, i, R = 25, X = w * 0.51, f = X + 0.78 * R; space(ctx, q, function () {
      for (i = 0; i < 12; i++) { var a = (i + 0.5) * TAU / 12; ray(ctx, x + 7 * Math.cos(a), y + 7 * Math.sin(a), x + 41 * Math.cos(a), y + 41 * Math.sin(a), '#ffc23d', t * 1.2); }
      stamp(ctx, 'lamp', 40, 40, x, y, 0, function (g) { var p = g.createRadialGradient(0, 0, 2, 0, 0, 18); p.addColorStop(0, '#fff3cf'); p.addColorStop(0.28, '#ffd45a'); p.addColorStop(0.34, 'rgba(255,200,70,0.5)'); p.addColorStop(1, 'rgba(255,190,60,0)'); g.fillStyle = p; g.fillRect(-20, -20, 40, 40); });
      for (i = 0; i < 12; i++) { var r = (i - 5.5) / 5.5 * 0.92, px = X + 0.32 * r * r * R, py = y + r * R; ray(ctx, px, py, w + 8, py, '#ffc23d', t * 1.2 - i % 2 * 0.3); K.line(ctx, f, y, px, py, 'rgba(255,194,61,0.35)', 1); }
      plate(ctx, X, y, R); word(ctx, w, 'בלי צלחת', x, 14, '#ffffff'); word(ctx, w, 'עם צלחת', w * 0.74, 14, '#ffffff');
    });
    foot(ctx, w, h, 'אותו הספק בכיוון אחד: חזק פי 366', C.text);
  }));
  /* a beam from (x, y) to the right, len points long: soft at its sides, and half as strong at the angle half (in degrees) as in its middle */
  function beam(ctx, x, y, half, len, rgb, k) { var n = 14, i, prev = 0; for (i = n; i > 0; i--) { var a = half * 2.4 * i / n, v = Math.pow(2, -Math.pow(2.4 * (i - 0.5) / n, 2)), g = ctx.createLinearGradient(x, 0, x + len, 0); g.addColorStop(0, 'rgba(' + rgb + ',' + ((v - prev) * k).toFixed(3) + ')'); g.addColorStop(0.75, 'rgba(' + rgb + ',' + ((v - prev) * k * 0.62).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); prev = v; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, len, -a * D, a * D); ctx.closePath(); ctx.fill(); } }
  Campus.gloss('g-beamwidth', pic(0.72, function (ctx, w, h, t, C) {                // two dishes, one twice as wide as the other, with the true angles of their beams
    var q = { x: 0, y: 0, w: w, h: h - 24 }; space(ctx, q, function () {
      [[8, 8.5, 'צלחת של 30 ס"מ'], [16, 4.25, 'צלחת של 60 ס"מ']].forEach(function (r, i) {
        var y = q.h * (i ? 0.79 : 0.32), x = 24, x0 = x + 0.5 * r[0], l = w - x0 - 50, a = r[1] / 2, p = [x0 + l * Math.cos(a * D), l * Math.sin(a * D)], u = (t * 0.45 + i * 0.5) % 1, k;
        beam(ctx, x0, y, a, w - x0 + 10, '120,200,255', 1); for (k = 0; k < 3; k++) { var s = ((u + k / 3) % 1), R = 10 + (w - x0) * s; ctx.save(); ctx.globalAlpha = 0.5 * Math.sin(s * Math.PI); ctx.strokeStyle = '#d6ecff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x0, y, R, -a * D, a * D); ctx.stroke(); ctx.restore(); }
        [-1, 1].forEach(function (s) { K.line(ctx, x0, y, x0 + (w - x0 - 34) * Math.cos(a * D), y + s * (w - x0 - 34) * Math.sin(a * D), '#ffc23d', 1.6, [5, 3]); });
        plate(ctx, x, y, r[0]); word(ctx, w, r[2], w - 10, y - (i ? 20 : 26), '#ffffff', K.SMALL, 'right'); word(ctx, w, '\u2066' + (i ? 4 : 8.5) + '\u00b0\u2069', w - 8, y, '#ffc96a', K.LABEL, 'right');
      });
    });
    foot(ctx, w, h, 'צלחת כפולה: אלומה צרה פי שניים', C.text);
  }));
  /* a lobe of an antenna: a petal from (x, y) at the angle a (degrees, up is plus), len long and wd wide */
  function petal(ctx, x, y, a, len, wd, rgb, k) { ctx.save(); ctx.translate(x, y); ctx.rotate(-a * D); var g = ctx.createLinearGradient(0, 0, len, 0); g.addColorStop(0, 'rgba(' + rgb + ',' + 0.85 * k + ')'); g.addColorStop(1, 'rgba(' + rgb + ',' + 0.35 * k + ')'); ctx.fillStyle = g; ctx.strokeStyle = 'rgba(' + rgb + ',0.95)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(len * 0.45, -wd * 0.75, len, -wd * 0.7, len, 0); ctx.bezierCurveTo(len, wd * 0.7, len * 0.45, wd * 0.75, 0, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  Campus.gloss('g-sidelobe', pic(0.7, function (ctx, w, h, t, C, api) {             // the strong beam goes to the sky, the weak ones go aside. Through one of them the dish hears the warm ground
    yard(ctx, { x: 0, y: 0, w: w, h: h - 24 }, api, 0, 24, { at: [2.3, 0.5, 2.9], dist: 10 }, function (cam) {
      var c = cam.at([0, 0, 1.26]), f = cam.at(cam.st.focus), x = c[0] + (f[0] - c[0]) * 0.55, y = c[1] + (f[1] - c[1]) * 0.55, b = 0.75 + 0.25 * Math.sin(t * 3); [[62, 30, 15], [-38, 26, 14], [46, 44, 18], [-9, 60, 21]].forEach(function (p) { petal(ctx, x, y, p[0], p[1], p[2], '255,120,150', p[0] === -9 ? b : 0.6); });
      petal(ctx, x, y, 21, w * 0.6, 26, '96,184,255', 0.8); [0, 1].forEach(function (i) { var X = x + 78 + 26 * i, Y = y + 34 + 5 * i; N.ripple(ctx, X, Y, x + 44 + 8 * i, y + 8 + 3 * i, '#ff9a5c', { len: 9, amp: 3, w: 1.8, ph: t * 1.3 + i * 0.4 }); });
      word(ctx, w, 'האלומה', w - 14, 13, '#bfe0ff', K.LABEL, 'right'); word(ctx, w, 'רעש מהקרקע', w - 10, h - 24 - 14, '#ffc09a', K.SMALL, 'right');
    });
    foot(ctx, w, h, 'מעט מההספק בורח הצידה', C.d);
  }));
  Campus.gloss('g-wideant', pic(0.74, function (ctx, w, h, t, C) {                  // the satellite tumbles: its dish misses the Earth, and what the wide antenna sends reaches the station all the same
    var q = { x: 0, y: 0, w: w, h: h - 24 }, x = w * 0.5, y = q.h * 0.36, gy = q.h - 20, a = 0.9 + t * 0.55, i; space(ctx, q, function () {
      S.limb(ctx, q, { lon: -10, lat: 34, cx: w / 2, gy: gy, r: 520, km: 520 / 6371, cover: 0.7 });
      ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2); beam(ctx, 0, 0, 5, w * 0.8, '255,120,150', 0.8); ctx.restore();
      for (i = 0; i < 6; i++) { var u = ((t * 0.28 + i / 6) % 1); ctx.save(); ctx.globalAlpha = 0.95 * (1 - u) * Math.min(1, u * 8); K.ring(ctx, x, y, 12 + u * 92, '#6fe0a4', 2.2); ctx.restore(); }
      L.sat(ctx, x, y, 11, { yaw: 40, pitch: 18, wing: 20, turn: a }); K.dot(ctx, x - 34, gy + 1.5, 4, '#6fe0a4'); word(ctx, w, 'תחנה', x - 34, gy + 11, '#ffffff');
    });
    line(ctx, w, h - 11, [['הצלחת מפספסת,', C.d], ['הרחבה מגיעה', C.c]]);
  }));
  Campus.gloss('g-array', pic(0.76, function (ctx, w, h, t, C) {                    // a flat plate of small antennas, each a moment after its neighbour: the beam turns, and nothing else does
    var q = { x: 0, y: 0, w: w, h: h - 24 }, a = 34 * Math.sin(t * 0.7 + 0.8), sn = Math.sin(a * D), it = [box([0, 0, 0.05], [2.1, 1.35, 0.1], { c: '#28303d', r: 0.6 })], i, j; space(ctx, q, function () {
      for (i = 0; i < 9; i++) for (j = 0; j < 5; j++) { var X = (i - 4) * 0.215, on = Math.pow(0.5 + 0.5 * Math.sin(t * 5 - X * sn * 11), 3); it.push(box([X, (j - 2) * 0.235, -0.015], [0.15, 0.17, 0.03], { c: S.mixHex('#a8803a', '#ffe19a', on), e: '#ffcf66', ek: 0.75 * on, metal: 0.4, r: 0.4 })); }
      var cam = L.scene(ctx, q.w, q.h, it, { yaw: 78, pitch: 27, dist: 4.5, fov: 34, at: [0, 0, -0.56], stars: 0, amb: 0.36 }), o = cam.at([0, 0, -0.03]), p = cam.at([1.6 * sn, 0, -1.6 * Math.cos(a * D)]), g = Math.atan2(p[1] - o[1], p[0] - o[0]), k;
      ctx.save(); ctx.translate(o[0], o[1]); ctx.rotate(g); beam(ctx, 0, 0, 8, q.h * 1.05, '110,192,255', 1); for (k = 0; k < 4; k++) { var u = (t * 0.45 + k / 4) % 1, R = 14 + u * q.h * 0.8, H = R * Math.tan(11 * D) + 5 * (1 - u); K.line(ctx, R, -H, R, H, 'rgba(226,242,255,' + (0.9 * Math.sin(u * Math.PI)).toFixed(2) + ')', 2); } ctx.restore();
    });
    foot(ctx, w, h, 'האלומה פונה, והלוח לא זז', C.text);
  }));
  Campus.gloss('g-decibel', pic(0.68, function (ctx, w, h, t, C) {                  // over a ruler of decibels stand the lamps: one, two, ten and a hundred. The same step on the ruler is ten times as many
    var x0 = 20, k = (w - 2 * x0 - 32) / 20, y1 = h * 0.65, on = 3 - Math.floor(t * 0.7) % 4; [[0, 1, 1], [3, 2, 1], [10, 10, 2], [20, 100, 10]].forEach(function (r, i) {
      var x = x0 + r[0] * k, n = r[1], cols = r[2], rows = n / cols, s = 5.8, j, c = i === on ? C.you : C.text; ctx.save(); ctx.globalAlpha = i === on ? 1 : 0.7; for (j = 0; j < n; j++) K.dot(ctx, x + (j % cols - (cols - 1) / 2) * s, y1 - 12 - Math.floor(j / cols) * s, 2.3, SUN); ctx.restore();
      T(ctx, 'פי ' + n, x + (i === 1 ? 3 : i ? 0 : -3), y1 - 24 - (rows - 1) * s, c, i === on ? K.LABEL : null); K.line(ctx, x, y1 - 4, x, y1 + 5, c, 2); T(ctx, String(r[0]), x, y1 + 16, c, K.LABEL);
    });
    K.line(ctx, x0 - 8, y1, x0 + 20 * k + 30, y1, C.muted, 1.6); T(ctx, 'דציבלים', x0 + 15 * k, y1 + 16, C.muted); foot(ctx, w, h, 'כל 10 דציבלים: פי 10', C.text);
  }));

  /* ---- topic 3: noise ---- */
  /* a crackle of noise from (x0, y0) to (x1, y1): a line that is another one in every moment */
  function hiss(ctx, x0, y0, x1, y1, A, col, t, k) { var l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l, n = Math.round(l / 2.6), j = Math.floor(t * 12), p = [], i; for (i = 0; i <= n; i++) { var s = l * i / n, a = A * Math.min(1, s / 10, (l - s) / 10) * (2 * L.rnd(i, j) - 1); p.push([x0 + ux * s - uy * a, y0 + uy * s + ux * a]); } L.curve(ctx, p, col, k || 1.6); }
  Campus.gloss('g-thermalnoise', pic(0.7, function (ctx, w, h, t, C, api) {         // everything that is not frozen to zero whispers on the radio: the ground, the air and the receiver itself
    yard(ctx, { x: 0, y: 0, w: w, h: h - 24 }, api, 0, 34, { at: [0.5, 0, 2.8], dist: 9.6 }, function (cam) {
      var c = cam.at([0.35, 0, 1.5]), f = cam.at(cam.st.focus), H = h - 24, i;
      [[0.62, 0.1], [0.84, 0.22], [0.95, 0.42]].forEach(function (p) { hiss(ctx, w * p[0], H * p[1], c[0] + (w * p[0] - c[0]) * 0.3, c[1] + (H * p[1] - c[1]) * 0.3, 4, '#8fd0ff', t + p[0]); });
      [[0.9, 0.93], [0.7, 0.95], [0.12, 0.9]].forEach(function (p) { hiss(ctx, w * p[0], H * p[1], c[0] + (w * p[0] - c[0]) * 0.34, c[1] + 8 + (H * p[1] - c[1]) * 0.3, 4, '#ffa46a', t + p[0]); });
      for (i = 0; i < 2; i++) { var u = (t * 0.7 + i / 2) % 1; ctx.save(); ctx.globalAlpha = 1 - u; K.ring(ctx, f[0], f[1], 3 + 10 * u, '#ffd45a', 1.6); ctx.restore(); }
      word(ctx, w, 'אוויר', w - 12, 14, '#bfe4ff', K.LABEL, 'right'); word(ctx, w, 'קרקע', w - 12, H - 14, '#ffc9a3', K.LABEL, 'right'); word(ctx, w, 'מקלט', f[0] - 12, f[1] - 22, '#ffe39a', K.LABEL, 'right');
    });
    foot(ctx, w, h, 'כל דבר חם לוחש ברדיו', C.text);
  }));
  Campus.gloss('g-noisetemp', pic(0.8, function (ctx, w, h, t, C, api) {            // the whole noise as one temperature: a column of 131 kelvin, and who gives how much of it
    var q = { x: 0, y: 0, w: w * 0.5, h: h - 26 }, P = [[100, 'מקלט', C.you], [18, 'אוויר', C.a], [10, 'קרקע', C.b], [3, 'חלל', C.e]], x = w * 0.58, bw = 24, y1 = q.h - 6, k = (y1 - 22) / 131, y = y1, prev = 1e9;
    yard(ctx, q, api, 0, 22, { at: [0.35, 0, 1.7], dist: 6.4, fov: 40, look: 8 }, function (cam) { var f = cam.at(cam.st.focus), i; for (i = 0; i < 3; i++) { var u = (t * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 0.9 * (1 - u); ctx.strokeStyle = '#ffd45a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(f[0], f[1], 6 + 24 * (1 - u), -0.75, 0.2); ctx.stroke(); ctx.restore(); } });
    P.forEach(function (p, i) { var H = p[0] * k; L.round(ctx, x, y - H + 1, bw, Math.max(2, H - 1.5), Math.min(4, H / 2), p[2]); var Y = Math.min(y - H / 2, prev - 15); if (i === 0) Y = y - H / 2; prev = Y; K.text(ctx, p[1], w - 5, Y, p[2], K.SMALL, 'right', true); K.text(ctx, String(p[0]), x + bw + 7, Y, p[2], K.LABEL, 'left'); y -= H; });
    foot(ctx, w, h, 'רעש כמו של גוף ב-131 קלווין', C.text);
  }));
  Campus.gloss('g-constel', pic(0.86, function (ctx, w, h, t, C) {                  // each symbol that arrives is a dot. A little noise: four places. Much noise: clouds that touch, and symbols that are taken for others
    var m = w / 2, y = (h - 26) / 2, r = h * 0.215, u = L.wave(t + 1.2, 9), s = 0.13 + 0.4 * u, bad = 0, i, P = N.dots(4); K.line(ctx, m, 4, m, 2 * y - 4, C.muted, 1.2, [4, 4]); K.line(ctx, m - 2.35 * r, y, m + 2.35 * r, y, C.muted, 1.2, [4, 4]);
    for (i = 0; i < 180; i++) { var k = i % 4, a = L.rnd(i, 2) * TAU, d = Math.sqrt(-2 * Math.log(L.rnd(i, 3) + 1e-4)) * s, X = P[k][0] + d * Math.cos(a), Y = P[k][1] + d * Math.sin(a), no = X * P[k][0] < 0 || Y * P[k][1] < 0; if (no) bad++; X = K.clamp(X, -2.3, 2.3); Y = K.clamp(Y, -y / r + 0.1, y / r - 0.1); K.dot(ctx, m + X * r, y - Y * r, no ? 3 : 2, no ? C.d : C.a); }
    P.forEach(function (p) { K.ring(ctx, m + p[0] * r, y - p[1] * r, 7, C.you, 2.4); }); foot(ctx, w, h, bad ? 'הרבה רעש: סמלים מתחלפים' : 'מעט רעש: כל סמל במקום שלו', bad ? C.d : C.c);
  }));
  Campus.gloss('g-ebn0', pic(0.84, function (ctx, w, h, t, C) {                    // the same power flows into two glasses, as long as a bit lasts: a short bit hardly covers the noise, a long one rises far above it
    var T4 = 4.4, u = (t / T4 + 0.94) % 1, y1 = h - 30, H = h * 0.5, y0 = y1 - H, W = w * 0.24, no = y1 - H * 0.24, f = function (v) { return Math.min(1, v * 1.06) * (v > 0.97 ? (1 - v) / 0.03 : 1); };
    [[w * 0.27, 'ביט קצר', f((u * 4) % 1) * 0.25], [w * 0.73, 'ביט ארוך', f(u)]].forEach(function (r) {
      var x = r[0], y = y1 - 3 - (H - 10) * r[2], g = ctx.createLinearGradient(x - 5, 0, x + 5, 0), i; g.addColorStop(0, SUN + '00'); g.addColorStop(0.5, SUN); g.addColorStop(1, SUN + '00'); ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = g; ctx.fillRect(x - 5, 22, 10, Math.max(0, y - 22)); ctx.restore(); for (i = 0; i < 6; i++) { var s = (t * 1.1 + i / 6) % 1; if (24 + s * (y1 - 30) < y) K.dot(ctx, x, 24 + s * (y1 - 30), 2.4, SUN); }
      if (r[2] > 0.02) L.round(ctx, x - W / 2 + 3, y, W - 6, y1 - 3 - y, 6, SUN); ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - W / 2, y0); ctx.lineTo(x - W / 2, y1 - 9); ctx.arcTo(x - W / 2, y1, x - W / 2 + 9, y1, 9); ctx.lineTo(x + W / 2 - 9, y1); ctx.arcTo(x + W / 2, y1, x + W / 2, y1 - 9, 9); ctx.lineTo(x + W / 2, y0); ctx.stroke(); ctx.restore(); T(ctx, r[1], x, 10, C.text, K.LABEL);
    });
    [[4, w * 0.27 - W / 2 - 4], [w * 0.27 + W / 2 + 4, w / 2 - 19], [w / 2 + 19, w * 0.73 - W / 2 - 4], [w * 0.73 + W / 2 + 4, w - 4]].forEach(function (p) { hiss(ctx, p[0], no, p[1], no, 4, C.d, t, 1.8); }); [w * 0.27, w * 0.73].forEach(function (x) { hiss(ctx, x - W / 2 + 4, no, x + W / 2 - 4, no, 4, C.d, t + 0.5, 1.8); }); T(ctx, 'רעש', w / 2, no, C.d, K.LABEL);
    foot(ctx, w, h, 'לאט יותר: יותר אנרגיה בכל ביט', C.text);
  }));
  /* A photograph as it comes over the radio: the part r of the page shows it, and of each 100 squares bad ones are wrong. The wrong squares are others in every tenth of a second when run is set */
  function got(ctx, r, name, bad, j, cell) { var im = S.shot(name), i, n; if (!im) { ctx.canvas.waits = true; return; } var a = Math.min(im.width / r.w, im.height / r.h), W = a * r.w, H = a * r.h; ctx.drawImage(im, (im.width - W) / 2, (im.height - H) / 2, W, H, r.x, r.y, r.w, r.h); cell = cell || 5; n = Math.round(r.w * r.h / cell / cell * bad / 100); for (i = 0; i < n; i++) { ctx.fillStyle = ['#ff2f6d', '#18e0c0', '#ffd23a', '#101018', '#f6f6ff', '#5a49ff'][Math.floor(6 * L.rnd(i, j + 5))]; ctx.fillRect(r.x + cell * Math.floor(r.w / cell * L.rnd(i, j)), r.y + cell * Math.floor(r.h / cell * L.rnd(i, j + 31)), cell, cell); } }
  Campus.gloss('g-fec', pic(0.72, function (ctx, w, h, t, C) {                      // the same picture as it arrived, and after the receiver has repaired it by itself
    var q = { x: 0, y: 0, w: w, h: h - 24 }, x = w * (0.5 - 0.36 * Math.sin(t * 0.7)); S.onBox(ctx, q.x, q.y, q.w, q.h); L.inside(ctx, q, function () {
      got(ctx, q, 'see-harbor', 7, 3); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, w - x, q.h); ctx.clip(); got(ctx, q, 'see-harbor', 0, 0); ctx.restore(); K.line(ctx, x, 0, x, q.h, '#ffffff', 2.4); ctx.save(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, q.h * 0.55, 5, 0, 7); ctx.fill(); ctx.restore();
      [['כך הגיעה', -1, (x - 80) / 8, '#ffc2d0'], ['אחרי התיקון', 1, (w - x - 96) / 8, '#b9f4d2']].forEach(function (p) { if (p[2] <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, p[2]); L.pill(ctx, p[0], x + 9 * p[1], 18, p[3], { align: p[1] < 0 ? 'right' : 'left', bg: 'rgba(6,10,20,0.84)', font: K.LABEL }); ctx.restore(); });
    });
    foot(ctx, w, h, 'ביט נוסף לכל שבעה, והמקלט מתקן', C.text);
  }));
  /* a light bulb on its socket, on or off, with its middle at (x, y) */
  function bulb(ctx, x, y, on, c) { stamp(ctx, 'bulb' + on + c, 60, 76, x, y, 0, function (g) { if (on) { var p = g.createRadialGradient(0, -4, 6, 0, -4, 28); p.addColorStop(0, c + 'cc'); p.addColorStop(1, c + '00'); g.fillStyle = p; g.fillRect(-30, -38, 60, 70); } S.draw(g, { cam: S.orbitCam({ x: -30, y: -38, w: 60, h: 76, yaw: 40, pitch: 6, dist: 12, fov: 34, at: [0, 0, 0] }), items: [{ m: 'ball', M: S.mat([0, 0, -0.35], null, [1.32, 1.32, 1.4]), c: on ? c : '#5d6880', e: on ? c : '#000000', ek: on ? 0.8 : 0, r: 0.12 }, bar([0, 0, 0.8], [0, 0, 1.75], 0.62, { c: '#aab3c0', metal: 0.8, r: 0.35 }), bar([0, 0, 1.05], [0, 0, 1.13], 0.68, { c: '#7d8796', metal: 0.8 }), bar([0, 0, 1.38], [0, 0, 1.46], 0.68, { c: '#7d8796', metal: 0.8 })], sun: [0.4, 0.6, -0.7], shine: 0.5, amb: 0.4, shadow: 0 }); }); }
  Campus.gloss('g-parity', pic(0.62, function (ctx, w, h, t, C) {                   // three bits, and a fourth lamp that is switched on when needed: so the number of burning lamps is always even
    var k = Math.floor(t / 2.4) % 4, B = [[1, 1, 1], [1, 0, 1], [0, 0, 1], [1, 1, 0]][k], n = B[0] + B[1] + B[2], p = n % 2, y = h * 0.36; B.forEach(function (v, i) { bulb(ctx, w * (0.15 + 0.2 * i), y, v, '#ffc23d'); T(ctx, String(v), w * (0.15 + 0.2 * i), h * 0.7, v ? C.you : C.muted, K.LABEL); });
    K.line(ctx, w * 0.67, h * 0.12, w * 0.67, h * 0.7, C.muted, 1.4, [3, 4]); bulb(ctx, w * 0.83, y, p, '#54d493'); T(ctx, p ? 'בדיקה: 1' : 'בדיקה: 0', w * 0.83, h * 0.7, C.c, K.LABEL);
    foot(ctx, w, h, 'יחד דולקות ' + (n + p) + ': תמיד מספר זוגי', C.text);
  }));
  Campus.gloss('g-shannon', pic(0.8, function (ctx, w, h, t, C) {                   // the faster we send, the better, up to one number. Above it no code can save the picture
    var r = 1.9 + 1.5 * Math.sin(t * 0.55), q = { x: 0, y: 0, w: w, h: h - 60 }, lim = 2.7, over = r > lim, x0 = 14, k = (w - 28) / 4, y = h - 42, X = x0 + r * k, m = x0 + lim * k; S.onBox(ctx, q.x, q.y, q.w, q.h);
    L.inside(ctx, q, function () { got(ctx, q, 'see-bay', over ? 26 + 30 * (r - lim) : 0, Math.floor(t * 8), 6); var c = over ? '#ffc2d0' : '#b9f4d2'; L.pill(ctx, over ? 'מעל הגבול: שום קוד לא עוזר' : 'מתחת לגבול: בלי שגיאות', w / 2, q.h - 18, c, { bg: 'rgba(6,10,20,0.82)', line: 'rgba(6,10,20,0)', font: K.LABEL }); });
    L.round(ctx, x0, y - 3.5, m - x0, 7, 3.5, C.c.slice(0, 7) + '88'); L.round(ctx, m, y - 3.5, w - x0 - m, 7, 3.5, C.d.slice(0, 7) + '88'); K.line(ctx, m, y - 10, m, y + 10, C.text, 2.4); K.dot(ctx, X, y, 7.5, SUN); T(ctx, 'הגבול: 2.7 מיליארד ביטים בשנייה', w / 2, h - 13, C.text);
  }));

  /* ---- topic 4: the budget of the link ---- */
  /* the station alone, standing on the page: k points to a metre, its foot at (x, y) */
  function station(ctx, x, y, k, az, el) { stamp(ctx, 'st' + [k, az, el], 4 * k, 4 * k, x, y - 1.2 * k, 0, function (g) { S.draw(g, { cam: S.orbitCam({ x: -2 * k, y: -2 * k, w: 4 * k, h: 4 * k, yaw: -76, pitch: 4, dist: 40, fov: 2 * Math.atan(2 / 40) / D, at: [0, 0, 1.2], upz: 1 }), items: N.station(az, el, 1.1), sun: [-0.4, -0.7, 0.6], shine: 0.2, amb: 0.5, shadow: 0 }); }); }
  Campus.gloss('g-budget', pic(1, function (ctx, w, h, t, C) {                      // from the transmitter to the receiver on one ladder of decibels: up with every antenna, far down with the distance. What is left over the line is the margin
    var y0 = 34, k = (h - 58 - y0) / 180, Y = function (v) { return y0 + (35.6 - v) * k; }, cw = w / 5, q = [[0, 10, C.c, 'משדר', '+10'], [10, 35.6, C.c, 'צלחת', '+26'], [35.6, -144.4, C.d, 'מרחק', '\u2212180'], [-144.4, -94.4, C.c, 'תחנה', '+50'], [-116.9, -94.4, SUN, 'נשאר', '22']];
    L.sat(ctx, cw * 0.98, Y(-42), 19, { yaw: 40, pitch: 18, wing: 20 }); station(ctx, cw * 4.05, Y(-52), 19, 178, 38);
    q.forEach(function (r, i) { var a = Y(Math.max(r[0], r[1])), b = Y(Math.min(r[0], r[1])), x = cw * (i + 0.5), low = i === 2 || i === 3, c = r[2] === SUN ? C.you : r[2]; L.round(ctx, x - cw * 0.36, a, cw * 0.72, Math.max(4, b - a), 4, r[2]); if (i < 3) K.line(ctx, x + cw * 0.36, Y(r[1]), x + cw * 0.64, Y(r[1]), C.muted, 1.2, [3, 3]);
      K.text(ctx, r[3], x, low ? b + 11 : a - 24, c, K.SMALL, 'center', true); K.text(ctx, '\u2066' + r[4] + '\u2069', x, low ? b + 25 : a - 10, c, K.LABEL, 'center'); });
    K.line(ctx, cw * 3.92, Y(-116.9), w - 2, Y(-116.9), C.text, 1.8); K.text(ctx, 'הנדרש', cw * 4.5, Y(-116.9) + 11, C.text, K.SMALL, 'center', true);      // the four numbers add up to -94, and 22 is what stands over this line
    var u = (t * 0.2) % 1, P = [[0.5, 0], [0.5, 10], [1.5, 10], [1.5, 35.6], [2.5, 35.6], [2.5, -144.4], [3.5, -144.4], [3.5, -94.4], [4.5, -94.4]], n = u * 8, j = Math.min(7, Math.floor(n)), v = n - j; if (t > 0.02) K.dot(ctx, cw * (P[j][0] + (P[j + 1][0] - P[j][0]) * v), Y(P[j][1] + (P[j + 1][1] - P[j][1]) * v), 4.5, C.text);
    foot(ctx, w, h, 'מחברים, מחסרים, ורואים מה נשאר', C.text);
  }));
  Campus.gloss('g-eirp', pic(0.74, function (ctx, w, h, t, C) {                     // ten watts through a dish, and a lamp of 3,600 watts that shines all around: at the station they are equally loud
    var q = { x: 0, y: 0, w: w, h: h - 24 }, gy = q.h - 16, m = w / 2, a = [w * 0.2, 50], b = [w * 0.8, 50], i; space(ctx, q, function () {
      S.limb(ctx, q, { lon: -10, lat: 34, cx: m, gy: gy, r: 520, km: 520 / 6371, cover: 0.7 }); var g = Math.atan2(gy - a[1], m - a[0]);
      ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(g); beam(ctx, 0, 0, 3.4, 128, '255,206,96', 1); ctx.restore(); for (i = 0; i < 14; i++) { var e = (i + 0.5) * TAU / 14 - 0.16; ray(ctx, b[0] + 15 * Math.cos(e), b[1] + 15 * Math.sin(e), b[0] + 40 * Math.cos(e), b[1] + 40 * Math.sin(e), '#ffc23d', t * 1.1, 1.8); }
      var p = Math.atan2(gy - b[1], m - b[0]); ray(ctx, b[0] + 15 * Math.cos(p), b[1] + 15 * Math.sin(p), m, gy, '#ffc23d', t * 1.1, 2.6); L.sat(ctx, a[0], a[1], 9, { yaw: 40, pitch: 18, wing: 20, turn: -0.5 }); bulb(ctx, b[0], b[1] + 4, 1, '#ffc23d');
      K.dot(ctx, m, gy + 1, 4.5, '#6fe0a4'); word(ctx, w, '10 ואט', a[0], 13, '#ffffff', K.LABEL); word(ctx, w, '3,600 ואט', b[0], 13, '#ffffff', K.LABEL); word(ctx, w, '=', m, 46, '#ffffff', '700 24px ' + K.LABEL.replace(/^.*px /, '')); 
    });
    foot(ctx, w, h, 'בכיוון שלנו שניהם חזקים אותו דבר', C.text);
  }));
  Campus.gloss('g-margin', pic(0.76, function (ctx, w, h, t, C, api) {              // how high the signal stands over what the code needs: on a clear day, and in heavy rain. Even then something is left
    var q = { x: 0, y: 0, w: w, h: h - 24 }, u = t % 9, r = u < 4 ? 0 : u < 5 ? u - 4 : u < 8.2 ? 1 : (9 - u) / 0.8, v = 22.2 - 8.2 * L.ease(K.clamp(r, 0, 1)), x = w - 40, y1 = q.h - 34, k = 72 / 25, o = { at: [1.7, 0.4, 2.9], dist: 10.5 }, up = Math.PI, i;
    yard(ctx, q, api, 0, 38, Object.assign({ day: true }, o)); if (r > 0.01) { ctx.save(); ctx.globalAlpha = Math.min(1, r); yard(ctx, q, api, 0, 38, Object.assign({ rain: true }, o)); ctx.restore(); }
    L.inside(ctx, q, function () {
      if (r > 0.01) { ctx.save(); ctx.globalAlpha = Math.min(1, r) * 0.7; ctx.strokeStyle = '#dcebff'; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i < 60; i++) { var X = L.rnd(i, 1) * w, Y = ((L.rnd(i, 2) + t * 1.7) % 1) * q.h; ctx.moveTo(X, Y); ctx.lineTo(X - 2, Y + 9); } ctx.stroke(); ctx.restore(); }
      L.round(ctx, x - 34, 6, 68, q.h - 12, 10, 'rgba(6,10,20,0.78)'); L.round(ctx, x - 8, y1 - 25 * k, 16, 25 * k + 12, 5, 'rgba(255,255,255,0.12)'); L.round(ctx, x - 8, y1 - v * k, 16, v * k, 4, '#54d493'); L.rect(ctx, x - 8, y1, 16, 12, '#ff7a96'); K.line(ctx, x - 26, y1, x + 26, y1, '#ffffff', 2);
      K.text(ctx, String(Math.round(v)), x, y1 - v * k - 10, '#b9f4d2', K.LABEL, 'center'); K.text(ctx, 'מה שצריך', x, y1 + 20, '#ffc2d0', '600 11px ' + K.SMALL.replace(/^.*px /, ''), 'center', true); word(ctx, w, r > 0.5 ? 'גשם כבד' : 'יום רגיל', 12, 15, '#ffffff', K.LABEL, 'left');
    });
    foot(ctx, w, h, r > 0.5 ? 'גם בגשם נשארים 14 דציבלים' : 'מרווח: 22 דציבלים מעל הצורך', C.c);
  }));
  /* The satellite in the sky over the station, at the angle el on the side az, with dots that run down to the dish: n on the way at once */
  function stream(ctx, cam, x, y, n, t, col, size) { var f = cam.at(cam.st.focus), i; for (i = 0; i < n; i++) { var u = (t * 0.35 + i / n) % 1; ctx.save(); ctx.globalAlpha = Math.min(1, u * 8); K.dot(ctx, x + (f[0] - x) * u, y + (f[1] - y) * u, size || 2.6, col); ctx.restore(); } }
  Campus.gloss('g-varirate', pic(0.74, function (ctx, w, h, t, C, api) {            // one pass over the station: low and far away it speaks slowly, high and near it speaks fast
    var T0 = 12, u = ((t + 5.2) % T0) / T0, s = N.half(62, 8) * (2 * u - 1), p = N.pass(62, s), near = p.el > 30, q = { x: 0, y: 0, w: w, h: h - 24 };
    yard(ctx, q, api, p.az, p.el, { at: [0, 0, 3.2] }, function (cam) {
      var a = cam.up(p.az, p.el, 5.3), n = Math.round(4 + 18 * Math.pow(K.clamp((p.el - 8) / 52, 0, 1), 0.8)); stream(ctx, cam, a[0], a[1], n, t, near ? '#8ff0ba' : '#ffd98a', 2.5); L.sat(ctx, a[0], a[1], 9, { yaw: 40, pitch: 18, wing: 20 });
    });
    line(ctx, w, h - 11, [['קרוב: מהר', near ? C.c : C.muted], ['רחוק: לאט', near ? C.muted : C.you]]);
  }));
  Campus.gloss('g-rainfade', pic(0.84, function (ctx, w, h, t, C, api) {            // three waves go through the same heavy rain: the higher the frequency, the less of it comes out below
    var q = { x: 0, y: 0, w: w, h: h - 24 }, y0 = 26, y1 = q.h - 30, i; yard(ctx, q, api, 0, 38, { rain: true, at: [40, 0, 4.2], pad: 0 }, function () {
      [[0.18, 1, '2.2', 'כמעט הכול', '#b9f4d2'], [0.5, 0.33, '8.2', 'שליש', '#ffd98a'], [0.82, 0.02, '26', 'כמעט כלום', '#ffb3c4']].forEach(function (b) {
        var x = w * b[0], g = ctx.createLinearGradient(0, y0, 0, y1), j, v; for (j = 0; j <= 8; j++) { v = Math.pow(Math.max(0.004, b[1]), j / 8); g.addColorStop(j / 8, 'rgba(255,214,120,' + (0.21 * v).toFixed(3) + ')'); } ctx.fillStyle = g; for (j = 0; j < 7; j++) ctx.fillRect(x - 24 + 2.4 * j, y0, 48 - 4.8 * j, y1 - y0);
        for (j = 0; j < 6; j++) { v = (t * 0.32 + j / 6) % 1; K.line(ctx, x - 15, y0 + (y1 - y0) * v, x + 15, y0 + (y1 - y0) * v, 'rgba(255,248,222,' + (0.95 * Math.pow(Math.max(0.004, b[1]), v)).toFixed(3) + ')', 2); }
        if (b[1] > 0.1) { ctx.fillStyle = 'rgba(255,224,140,' + (0.75 * b[1]).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(x, y1 + 1, 25, 5, 0, 0, 7); ctx.fill(); } word(ctx, w, b[2], x, 13, '#ffffff', K.LABEL); word(ctx, w, b[3], x, q.h - 13, b[4], K.SMALL);
      });
      ctx.save(); ctx.strokeStyle = 'rgba(206,226,252,0.7)'; ctx.lineWidth = 1.1; ctx.beginPath(); for (i = 0; i < 90; i++) { var X = L.rnd(i, 1) * w, Z = y0 + ((L.rnd(i, 2) + t * 1.6) % 1) * (y1 - y0 - 8); ctx.moveTo(X, Z); ctx.lineTo(X - 2, Z + 9); } ctx.stroke(); ctx.restore();
    });
    foot(ctx, w, h, 'בג\'יגה-הרץ: תדר גבוה נבלע בגשם', C.text);
  }));

  /* ---- topic 5: the pass over the station ---- */
  Campus.gloss('g-mask', pic(0.72, function (ctx, w, h, t, C, api) {                // near the horizon there are hills, much air and noise: the talk begins only when the satellite is ten degrees high
    var q = { x: 0, y: 0, w: w, h: h - 24 }, u = ((t + 5.6) % 9) / 9, el = 1.5 + 27 * u, ok = el >= 10; yard(ctx, q, api, 0, Math.max(10, el), { day: true, at: [3.4, 0.8, 2.9], dist: 11.5 }, function (cam) {
      var c = cam.at([0, 0, 1.26]), far = 9, lo = cam.up(0, 0, far * 1.4), hi = cam.up(0, 10, far * 1.4), a = cam.up(0, el, far * 0.86), f = cam.at(cam.st.focus); ctx.fillStyle = 'rgba(255,92,130,0.42)'; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(lo[0], lo[1]); ctx.lineTo(hi[0], hi[1]); ctx.closePath(); ctx.fill(); K.line(ctx, c[0], c[1], hi[0], hi[1], '#ffffff', 1.8, [6, 4]); K.line(ctx, c[0], c[1], lo[0], lo[1], 'rgba(255,255,255,0.7)', 1.4);
      if (ok) { ctx.save(); ctx.strokeStyle = '#46d68c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f[0], f[1]); ctx.lineTo(a[0], a[1]); ctx.stroke(); ctx.restore(); } L.sat(ctx, a[0], a[1], 9, { yaw: 40, pitch: 18, wing: 20 }); word(ctx, w, '\u206610\u00b0\u2069', c[0] + 86, (c[1] + cam.up(0, 5, far * 0.75)[1]) / 2 - 1, '#ffffff', K.LABEL);
    });
    foot(ctx, w, h, ok ? 'מעל 10 מעלות: מתחילים לשדר' : 'נמוך מדי: עוד מחכים', ok ? C.c : C.d);
  }));
  Campus.gloss('g-tracking', pic(0.76, function (ctx, w, h, t, C, api) {            // the station knows the orbit, and its dish goes along with the satellite from one horizon to the other
    var u = ((t + 3.4) % 11) / 11, s = N.half(58, 8) * (2 * u - 1), p = N.pass(58, s); yard(ctx, { x: 0, y: 0, w: w, h: h - 24 }, api, p.az, p.el, { at: [0, 0, 3.1], k: 1.35 }, function (cam) {
      var i, pts = [], a = cam.up(p.az, p.el, 5.3), f = cam.at(cam.st.focus); for (i = 0; i <= 40; i++) { var o = N.pass(58, N.half(58, 8) * (i / 20 - 1)); pts.push(cam.up(o.az, o.el, 5.3)); } L.curve(ctx, pts, 'rgba(255,255,255,0.55)', 1.4, [4, 4]);
      ctx.save(); ctx.strokeStyle = 'rgba(84,226,152,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f[0], f[1]); ctx.lineTo(a[0], a[1]); ctx.stroke(); ctx.restore(); L.sat(ctx, a[0], a[1], 9, { yaw: 40, pitch: 18, wing: 20 });
    });
    foot(ctx, w, h, 'הצלחת הולכת אחרי הלוויין', C.c);
  }));
  Campus.gloss('g-keyhole', pic(0.8, function (ctx, w, h, t, C, api) {              // straight over the dish: it would have to turn half around in a moment, and until it has done so nothing is heard
    var u = ((t + 4.6) % 9) / 9, z = (u - 0.5) * 156, el = 90 - Math.abs(z), side = z < 0 ? 0 : 180, turn = K.clamp((u - 0.47) / 0.17, 0, 1), az = 180 * L.ease(turn), lost = u > 0.47 && u < 0.63; yard(ctx, { x: 0, y: 0, w: w, h: h - 24 }, api, az, Math.min(el, 82), { at: [0, 0, 3.4], k: 1.35 }, function (cam) {
      var c = cam.at([0, 0, 1.42]), ring = [], i, far = 6; for (i = 0; i < 24; i++) ring.push(cam.at([far * Math.sin(9 * D) * Math.cos(i * 15 * D), far * Math.sin(9 * D) * Math.sin(i * 15 * D), 1.42 + far * Math.cos(9 * D)])); N.cone(ctx, c, ring, '255,110,145', 0.9);
      var a = cam.up(side, el, far * 0.93), f = cam.at(cam.st.focus); ctx.save(); ctx.strokeStyle = lost ? '#ff7a96' : 'rgba(84,226,152,0.9)'; ctx.lineWidth = lost ? 2 : 3; if (lost) ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(f[0], f[1]); ctx.lineTo(a[0], a[1]); ctx.stroke(); ctx.restore(); if (lost) L.turnArrow(ctx, c[0], c[1] + 4, 27, 200, 340, '#ffffff', 2.6); L.sat(ctx, a[0], a[1], 9, { yaw: 40, pitch: 18, wing: 20 });
    });
    foot(ctx, w, h, lost ? 'מעל הראש: צריך חצי סיבוב מיד' : 'בצד השמיים: מספיקה לעקוב', lost ? C.d : C.c);
  }));
  Campus.gloss('g-doppler', pic(0.66, function (ctx, w, h, t, C) {                  // the satellite flies after its own waves: in front of it they are pressed together, behind it they are drawn out
    var q = { x: 0, y: 0, w: w, h: h - 24 }, X = w * 0.56, y = q.h * 0.44, l = 14, ph = (t * 1.3) % 1, k; space(ctx, q, function () {
      for (k = 14; k >= 0; k--) { var a = k + ph, r = a * l, x = X - a * l * 0.5; if (r < 3) continue; var g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#ff9a5c'); g.addColorStop(0.5, '#c9cfe0'); g.addColorStop(1, '#5cb4ff'); ctx.save(); ctx.globalAlpha = Math.max(0, 0.95 - a / 13); ctx.strokeStyle = g; ctx.lineWidth = 1.9; var f = y + r > q.h - 2 ? Math.asin((q.h - 2 - y) / r) : Math.PI / 2; ctx.beginPath(); ctx.arc(x, y, r, Math.PI - f, TAU + f); ctx.stroke(); ctx.restore(); }
      L.sat(ctx, X, y, 9, { yaw: 72, pitch: 14, wing: 20 }); K.arrow(ctx, X + 15, y, X + 38, y, '#ffffff', 2.4); L.pill(ctx, 'צפוף', w - 8, q.h - 15, '#a9d8ff', { align: 'right', bg: 'rgba(6,10,20,0.86)', font: K.LABEL }); L.pill(ctx, 'מרווח', 8, q.h - 15, '#ffc09a', { align: 'left', bg: 'rgba(6,10,20,0.86)', font: K.LABEL });
    });
    line(ctx, w, h - 11, [['מתקרב: תדר גבוה', C.a], ['מתרחק: נמוך', C.b]]);
  }));
  Campus.gloss('g-relay', pic(0.72, function (ctx, w, h, t, C, api) {               // everything here is to scale: our satellite flies close to the ground, the relay stands far away and sees it nearly all the time
    var q = { x: 0, y: 0, w: w, h: h - 24 }, R = 24, x = 42, y = q.h - 44, a = -t * 0.8 - 2.2, r = R * 7071 / 6371, sx = x + r * Math.cos(a), sy = y + r * Math.sin(a), gx = x + R * 6.62 * Math.cos(-22 * D), gy = y + R * 6.62 * Math.sin(-22 * D), ux = (gx - sx), uy = (gy - sy), l = Math.hypot(ux, uy), s = ((x - sx) * ux + (y - sy) * uy) / l, off = Math.abs((x - sx) * uy - (y - sy) * ux) / l, hid = s > 0 && off < R, st = [x + R * Math.cos(-0.95), y + R * Math.sin(-0.95)], i; space(ctx, q, function () {
      S.globe(ctx, x, y, R, { api: api, lon: 30, lat: 20, sun: [0.55, 0.3, 0.75] }); K.ring(ctx, x, y, r, 'rgba(255,214,120,0.55)', 1.2);
      K.line(ctx, st[0], st[1], gx, gy, 'rgba(92,180,255,0.4)', 1.4); if (!hid) K.line(ctx, sx, sy, gx, gy, 'rgba(255,205,96,0.4)', 1.4); for (i = 0; i < 6; i++) { var u = (t * 0.22 + i / 6) % 1; K.dot(ctx, gx + (st[0] - gx) * u, gy + (st[1] - gy) * u, 2.3, '#6ec2ff'); if (!hid) K.dot(ctx, sx + ux * u, sy + uy * u, 2.3, '#ffd45a'); }
      K.dot(ctx, sx, sy, 3.8, '#ffd45a'); K.dot(ctx, st[0], st[1], 3, '#6fe0a4'); L.sat(ctx, gx, gy, 9, { yaw: 40, pitch: 18, wing: 20 }); word(ctx, w, 'ממסר', gx, gy - 21, '#ffffff', K.LABEL); word(ctx, w, '40 אלף ק"מ', w - 12, q.h - 15, '#bfe0ff', K.SMALL, 'right');
    });
    foot(ctx, w, h, hid ? 'כדור הארץ מסתיר, רק לרגע' : 'יש קשר גם רחוק מכל תחנה', hid ? C.d : C.c);
  }));

  /* ---- topic 6: commands, measurements, and a satellite that is alone ---- */
  /* a photograph that fills the box, cut where it does not fit */
  function shot(ctx, name, x, y, w, h) { var im = S.shot(name), k; if (!im) { ctx.canvas.waits = true; return; } k = Math.min(im.width / w, im.height / h); ctx.drawImage(im, (im.width - w * k) / 2, (im.height - h * k) / 2, w * k, h * k, x, y, w, h); }
  Campus.gloss('g-telemetry', pic(0.8, function (ctx, w, h, t, C) {                 // every part of the satellite says a number about itself, and these numbers are all that the people on the ground see
    var q = { x: 0, y: 0, w: w, h: h - 24 }, sp = t * 260, n = Math.floor(t / 1.6), B = 82 - n % 4, H = 21 + (n * 7 % 3) / 10, R = 3100 + 10 * (n * 5 % 4); space(ctx, q, function () {
      var cam = L.scene(ctx, q.w, q.h, S.sat({ open: 1, dim: 0.75, wing: 0, spin: [sp, sp, sp, sp], hide: { wingL: 1, wingR: 1, plume: 1, rodx: 1, rody: 1, rodz: 1 }, heat: function (id) { return id === 'battery' ? '#46d68c' : id === 'computer' ? '#ff9a4a' : /^w\d$/.test(id) ? '#5cb4ff' : null; } }), { yaw: 24, pitch: 30, dist: 4.6, stars: 0, amb: 0.34, at: [0, 0, 0.1] });
      [['battery', 'סוללה', B + '%', 42, 0.72, '#8ff0ba'], ['computer', 'מחשב', '\u2066' + H.toFixed(1) + '\u00b0\u2069', w - 42, 0.72, '#ffc79a'], ['wheels', 'גלגלי תגובה', R.toLocaleString('en-US'), 42, 0.2, '#a9d8ff']].forEach(function (r) {
        var p = cam.at(S.PLACE[r[0]]), x = r[3], y = q.h * r[4], s = x < w / 2 ? 1 : -1; K.line(ctx, x + s * 26, y, p[0], p[1], r[5], 1.4); K.dot(ctx, p[0], p[1], 2.6, r[5]); word(ctx, w, r[1], x, y - 8, r[5], K.SMALL); word(ctx, w, r[2], x, y + 8, '#ffffff', K.LABEL);
      });
    });
    foot(ctx, w, h, 'הלוויין מספר מה שלומו', C.text);
  }));
  /* a receipt from the shop, x its middle, y its top: three numbers and their sum; bad: the last number came wrong */
  function receipt(ctx, name, x, y, title, A, sum, bad, turn) {
    stamp(ctx, 'rc' + name, 104, 132, x, y + 58, turn, function (g) {
      var i; g.shadowColor = 'rgba(0,0,0,0.38)'; g.shadowBlur = 14; g.shadowOffsetY = 5; g.fillStyle = '#fbf9f2'; g.beginPath(); g.moveTo(-42, -56); g.lineTo(42, -56); g.lineTo(42, 50); for (i = 0; i < 14; i++) g.lineTo(42 - 6 * (i + 1), i % 2 ? 50 : 56); g.closePath(); g.fill(); g.shadowColor = 'transparent';
      K.text(g, title, 0, -43, '#7a7566', K.SMALL, 'center', true); if (bad) { g.fillStyle = 'rgba(255,92,130,0.42)'; g.fillRect(4, 1, 34, 18); } A.forEach(function (v, k) { K.text(g, String(v), 32, -24 + 17 * k, '#26231c', '600 15px ui-monospace, Menlo, Consolas, monospace', 'right'); }); K.line(g, -32, 21, 34, 21, '#26231c', 1.2); K.text(g, 'סכום', -32, 34, '#7a7566', K.SMALL, 'left', true); K.text(g, String(sum), 32, 34, '#26231c', '700 17px ui-monospace, Menlo, Consolas, monospace', 'right');
    });
  }
  Campus.gloss('g-checksum', pic(0.57, function (ctx, w, h, t, C) {                 // like the receipt from the shop: whoever adds up the lines again finds out that one of them has changed on the way
    var q = lap(t, 8), u = q.u * 8, ok = u > 4.2, d = ok ? L.ease(Math.min(1, (u - 4.2) / 0.7)) : 0; receipt(ctx, 'a', w * 0.25, 8, 'נשלח', [7, 2, 5], 14, 0, -0.04);
    if (d < 1) receipt(ctx, 'b', w * 0.75, 8, 'הגיע', [7, 2, 9], 14, 1, 0.04); if (ok) receipt(ctx, 'c', w * 0.75 + (d - 1) * w * 0.5, 8, 'הגיע שוב', [7, 2, 5], 14, 0, 0.02);
    foot(ctx, w, h, ok ? 'יוצא 14: הכול הגיע' : 'יצא 18 ולא 14: מבקשים שוב', ok ? C.c : C.d); gone(ctx, w, h, q.veil);
  }));
  Campus.gloss('g-sequence', pic(0.76, function (ctx, w, h, t, C) {                 // a list with hours that was sent up in advance: the satellite does it line after line, and nobody has to be in touch with it
    var q = { x: 0, y: 0, w: w, h: h - 24 }, A = [['10:42', 'להסתובב'], ['10:44', 'לצלם'], ['10:51', 'לכוון צלחת'], ['10:53', 'לשדר']], u = (t + 3.2) % 11, k = Math.min(3, Math.floor(u / 2.6)), v = K.clamp((u - 2.6 * k) / 2.6, 0, 1), X = 48, y = 50, gy = q.h - 24, i; space(ctx, q, function () {
      S.limb(ctx, q, { lon: -10, lat: 34, cx: X, gy: gy, r: 460, km: 460 / 6371, cover: 0.6 }); var turn = k ? 0 : 1.1 * (1 - L.ease(K.clamp(v * 1.3, 0, 1)));
      if (k === 1) { ctx.fillStyle = 'rgba(255,205,96,' + (0.3 + 0.3 * Math.sin(v * Math.PI)).toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(X, y + 12); ctx.lineTo(X - 13, gy + 5); ctx.lineTo(X + 13, gy + 5); ctx.closePath(); ctx.fill(); }
      if (k === 3) for (i = 0; i < 6; i++) { var s = (t * 0.7 + i / 6) % 1; K.dot(ctx, X + 6 + 32 * s, y + 10 + (gy - y - 8) * s, 2.5, '#7ff0b0'); } K.dot(ctx, X + 38, gy + 3, 3.6, '#6fe0a4');
      L.sat(ctx, X, y, 17, { yaw: 40, pitch: 18, wing: 20, turn: turn, dish: k < 2 ? [0, 0] : [k === 2 ? 12 * Math.round(5 * v) : 60, k === 2 ? 6 * Math.round(5 * v) : 30] }); if (k === 0) L.turnArrow(ctx, X, y, 31, 200, 330, '#ffd45a', 2.4); if (k === 2) L.turnArrow(ctx, X + 4, y + 8, 19, 150, 40, '#ffd45a', 2.2);
      A.forEach(function (r, j) { var Y = 20 + 25 * j, on = j === k, c = on ? '#ffd45a' : j < k ? '#8ff0ba' : 'rgba(226,234,255,0.62)'; if (on) L.round(ctx, w - 128, Y - 11, 122, 22, 11, 'rgba(255,205,96,0.18)', 'rgba(255,205,96,0.7)', 1); K.text(ctx, r[0], w - 14, Y, c, K.LABEL, 'right'); K.text(ctx, r[1], w - 56, Y, c, K.LABEL, 'right', true); });
    });
    foot(ctx, w, h, 'רשימה עם שעות, והוא מבצע לבד', C.text);
  }));
  Campus.gloss('g-store', pic(0.82, function (ctx, w, h, t, C) {                    // far from every station the pictures wait in the memory, and over a station they go down one after the other
    var q = { x: 0, y: 0, w: w, h: h - 24 }, u = ((t + 4.6) % 11) / 11, N1 = ['see-bay', 'fields-3km', 'delta', 'see-harbor', 'village-ground'], R = 300, gy = q.h - 31, cx = w / 2, far = 48, on = function (a, up) { return [cx + (R + up) * Math.sin(a * D), gy + R - (R + up) * Math.cos(a * D)]; }, a = -21 + 42 * u, p = on(a, far), st = on(12, 1), over = u > 0.6 && u < 0.95; space(ctx, q, function () {
      S.limb(ctx, q, { lon: -10, lat: 34, cx: cx, gy: gy, r: R, km: R / 6371, cover: 0.6 }); K.text(ctx, 'זיכרון', w - 10, 18, '#dfe8ff', K.LABEL, 'right', true);
      N1.forEach(function (n, i) {
        var x = 10 + 32 * i, y = 6, t0 = 0.07 + 0.075 * i, t1 = 0.64 + 0.055 * i, W = 28, H = 24, f = (u - t0) / 0.04, g = (u - t1) / 0.05, from = on(-21 + 42 * t0, 0), X, Y, k; ctx.save(); ctx.strokeStyle = 'rgba(200,214,255,0.4)'; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, W - 1, H - 1); ctx.restore();
        if (f > 0 && f < 1.6 && u < 0.5) { ctx.fillStyle = 'rgba(255,214,110,0.5)'; ctx.beginPath(); ctx.moveTo(p[0], p[1] + 6); ctx.lineTo(from[0] - 9, from[1] + 2); ctx.lineTo(from[0] + 9, from[1] + 2); ctx.closePath(); ctx.fill(); }
        if (f <= 0 || g >= 1) return; k = f < 1 ? L.ease(f) : 1; X = p[0] + (x + W / 2 - p[0]) * k; Y = p[1] + (y + H / 2 - p[1]) * k; if (g > 0) { k = 1 - 0.7 * g; X = x + W / 2 + (st[0] - x - W / 2) * g; Y = y + H / 2 + (st[1] - y - H / 2) * g; } shot(ctx, n, X - W * k / 2, Y - H * k / 2, W * k, H * k);
      });
      if (over) K.line(ctx, p[0], p[1], st[0], st[1], 'rgba(110,235,160,0.8)', 2.4); K.dot(ctx, st[0], st[1], 4.2, '#6fe0a4'); word(ctx, w, 'תחנה', st[0], st[1] + 14, '#8ff0ba', K.SMALL); L.sat(ctx, p[0], p[1], 9, { yaw: 40, pitch: 18, wing: 20, turn: a * D });
    });
    foot(ctx, w, h, over ? 'מעל התחנה: משדרים' : 'רחוק מתחנה: שומרים', over ? C.c : C.you);
  }));
  Campus.gloss('g-beacon', pic(0.76, function (ctx, w, h, t, C) {                   // in trouble the satellite says one short sentence again and again, to all sides, so that every station that passes can find it
    var q = { x: 0, y: 0, w: w, h: h - 24 }, x = w / 2, y = 30, gy = q.h - 18, i; space(ctx, q, function () {
      S.limb(ctx, q, { lon: -10, lat: 34, cx: x, gy: gy, r: 460, km: 460 / 6371, cover: 0.7 }); for (i = 0; i < 3; i++) { var u = (t * 0.3 + i / 3 + 0.12) % 1, r = 14 + u * (gy - y - 12), a = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4); ctx.save(); ctx.globalAlpha = 0.75 * a; K.ring(ctx, x, y, r, '#6fe0a4', 1.8); ctx.globalAlpha = a; if (u > 0.2) word(ctx, w, 'אני כאן', x, y + r, '#d8ffe8', K.LABEL); ctx.restore(); }
      L.sat(ctx, x, y, 13, { yaw: 40, pitch: 18, wing: 20, turn: 0.5 + t * 0.5 });
    });
    foot(ctx, w, h, 'שוב ושוב, עד שמישהו שומע', C.c);
  }));
  Campus.gloss('g-autonomy', pic(0.78, function (ctx, w, h, t, C) {                 // nobody hears it, so it decides by itself: it turns its wings to the Sun, and the battery fills
    var q = { x: 0, y: 0, w: w, h: h - 24 }, u = (t + 5.4) % 10, k = L.ease(K.clamp((u - 2) / 2.4, 0, 1)), on = k > 0.98, b = on ? 0.22 + 0.7 * K.clamp((u - 4.4) / 4.8, 0, 1) : 0.22, i; space(ctx, q, function () {
      L.sun(ctx, 30, 30, 15, { you: SUN }, 3); if (on) for (i = 0; i < 5; i++) { var s = (t * 0.5 + i / 5) % 1; K.dot(ctx, 48 + 44 * s, 42 + 22 * s, 2.4, '#ffd45a'); }
      L.scene(ctx, q.w, q.h, S.move(S.sat({ wing: -52 }), [0, 0, 0], S.turn([0, 1, 0], 128 * (1 - k))), { yaw: 8, pitch: 12, dist: 7.4, stars: 0, sun: [0.55, 0.62, -0.6], shift: [0.1, 0.06] });
      var X = w - 50, Y = q.h - 22; L.round(ctx, X, Y, 38, 15, 4, 'rgba(6,10,20,0.7)', '#ffffff', 1.4); L.rect(ctx, X - 4, Y + 4, 3, 7, '#ffffff'); L.round(ctx, X + 2.5 + 33 * (1 - b), Y + 2.5, 33 * b, 10, 2, on ? '#46d68c' : '#ff6f8f');
    });
    foot(ctx, w, h, u < 2 ? 'תקלה, ואף תחנה לא שומעת' : on ? 'פנה לבד אל השמש, ונטען' : 'מחליט לבד: אל השמש', u < 2 ? C.d : C.c);
  }));
  Campus.gloss('g-packet', pic(0.8, function (ctx, w, h, t, C) {                    // a picture goes down in numbered parcels: when one number is missing, the station knows exactly what to ask for again
    var q = lap(t, 9), u = q.u * 9, y = 26, H = h - 24 - y - 4, W = (w - 8) / 4, d = L.ease(K.clamp((u - 3.4) / 0.9, 0, 1)), im = S.shot('see-bay'), i; if (!im) ctx.canvas.waits = true;
    for (i = 0; i < 4; i++) {
      var x = w - 4 - W * (i + 1), miss = i === 2, dx = miss ? (1 - d) * -(x + W) : 0, no = 511 + i; if (miss && d < 1) { ctx.save(); ctx.strokeStyle = C.d; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.8; ctx.strokeRect(x + 3, y + 1, W - 6, H - 2); ctx.restore(); if (d < 0.02) T(ctx, '?', x + W / 2, y + H / 2, C.d, '700 26px ' + K.LABEL.replace(/^.*px /, '')); }
      if (!miss || d > 0.01) { if (im) ctx.drawImage(im, im.width * (3 - i) / 4, im.height * 0.1, im.width / 4, im.height * 0.8, x + dx + (d < 1 ? 1.5 : 0), y, W - (d < 1 ? 3 : -0.5), H); }
      T(ctx, String(no), x + W / 2, 12, miss && d < 1 ? C.d : C.text);
    }
    foot(ctx, w, h, d < 0.02 ? 'חסרה 513: מבקשים אותה שוב' : d < 1 ? 'והיא בדרך' : 'כל החבילות כאן', d < 0.02 ? C.d : C.c); gone(ctx, w, h, q.veil);
  }));
})();
