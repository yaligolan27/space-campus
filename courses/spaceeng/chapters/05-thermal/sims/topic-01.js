/* Space engineering, chapter 5, topic 1: how heat moves where there is no air. One computer in four places, a leg that leaks heat,
   what a side of the satellite sees, and sheets that hand heat from one to the next.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-heat.js (Heat) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat, D = L.D;

  /* =====================================================================================
     1. The same computer, four ways to lose its heat.
     ===================================================================================== */
  Campus.sim('t1-box', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.58), AREA = 0.13, BASE = 0.024, CAP = 3600, mode = 'room', T = 20, clock = 0, tr = [[0, 20]], t = 0;
    var PLACE = { room: 'בחדר, עם אוויר', paint: 'בחלל, צבוע שחור', metal: 'בחלל, מתכת מבריקה', wall: 'בחלל, מוברג לדופן' };
    var w = api.choice({ label: 'איפה המחשב', options: Object.keys(PLACE).map(function (k) { return { value: k, label: PLACE[k] }; }), value: 'room', onChange: function (v) { mode = v; go(); } });
    var q = api.slider({ label: 'הספק המחשב', min: 10, max: 80, step: 5, value: 40, digits: 0, unit: 'ואט', onInput: go });
    var say = L.say(api), view = L.view(api, cv, { yaw: 38, pitch: 24, dist: 1.5, fov: 34, at: [0, 0, 0.02] });
    api.note('מחשב של 40 ואט, 4 קילוגרם ושטח פנים של 0.13 מטר רבוע. סביבו 20 מעלות. הזמן מואץ פי אלף ומעלה.');
    api.onState(function (s) { if (s.at) { mode = s.at; w.set(s.at); } if (s.q) q.set(s.q); go(); });
    /* watts that leave the box at the temperature x, by the way they leave */
    function out(x) {
      var e = mode === 'metal' ? 0.1 : mode === 'room' ? 0.9 : 0.87, rad = AREA * (H.w(x, e) - H.w(20, e)), d = x - 20;
      return { rad: rad, air: mode === 'room' ? AREA * 1.42 * Math.pow(Math.abs(d) / 0.13, 0.25) * d * 1.18 : 0, wall: mode === 'wall' ? 500 * BASE * d : 0 };
    }
    function sum(x) { var o = out(x); return o.rad + o.air + o.wall; }
    function end() { var a = 20, b = 900, k; for (k = 0; k < 60; k++) { var m = (a + b) / 2; if (sum(m) < q.value) a = m; else b = m; } return a; }
    function go() { T = 20; clock = 0; tr = [[0, 20]]; if (L.STILL) while (clock < 6 * 3600) step(20); api.redraw(); }
    function step(s) { T += (q.value - sum(T)) * s / CAP; clock += s; if (clock - tr[tr.length - 1][0] > 60) tr.push([clock, T]); }
    L.alive(api, function (dt) { t += dt; if (clock < 6 * 3600) for (var k = 0; k < 40; k++) step(dt * 2400 / 40); });
    go();
    api.onDraw(function () {
      var ctx = cv.ctx, low = cv.h < 270, G = L.split(cv, 0.52, low ? 0.45 : 0.54), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), col = H.col(T), o = out(T), cx, cy, k, fin = end();
      ctx.clearRect(0, 0, cv.w, cv.h); var g = ctx.createLinearGradient(0, A.y, 0, A.y + A.h); g.addColorStop(0, mode === 'room' ? '#1b2a38' : '#0b1018'); g.addColorStop(1, mode === 'room' ? '#111b26' : '#060a10'); ctx.fillStyle = g; ctx.fillRect(A.x, A.y, A.w, A.h);
      var items = [{ m: 'box', M: S.mat([0, 0, 0], null, [0.3, 0.28, 0.24]), sz: [0.3, 0.28, 0.24], c: mode === 'metal' ? S.mixHex('#c9d0da', col, 0.35) : S.mixHex('#20242c', col, 0.55), metal: mode === 'metal' ? 0.95 : 0.1, r: mode === 'metal' ? 0.18 : 0.75, e: col, ek: 0.18 }];
      for (k = -2; k <= 2; k++) items.push({ m: 'box', M: S.mat([0.153, k * 0.05, 0], null, [0.006, 0.02, 0.16]), sz: [0.006, 0.02, 0.16], c: '#0f1319', r: 0.6 });
      items.push({ m: 'rod', M: S.mat([0.156, 0.115, -0.085], S.turn([0, 1, 0], 90), [0.008, 0.008, 0.01]), c: '#7ccf9b', e: '#7ccf9b', ek: 1 });
      if (mode === 'wall') { items.push({ m: 'box', M: S.mat([0, 0, 0.145], null, [1.1, 1.1, 0.04]), sz: [1.1, 1.1, 0.04], c: '#aeb6c2', metal: 0.7, r: 0.4 }); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (a) { items.push({ m: 'box', M: S.mat([a[0] * 0.17, a[1] * 0.12, 0.118], null, [0.06, 0.05, 0.014]), c: '#8f98a6', metal: 0.8, r: 0.35 }); items.push({ m: 'rod', M: S.mat([a[0] * 0.18, a[1] * 0.12, 0.105], null, [0.011, 0.011, 0.02]), c: '#dfe4ec', metal: 0.9, r: 0.25 }); }); }
      if (mode === 'room') { items.push({ m: 'box', M: S.mat([0, 0, 0.138], null, [0.9, 0.62, 0.03]), sz: [0.9, 0.62, 0.03], c: '#6b4c33', r: 0.75 }); }
      S.draw(ctx, { cam: cam, items: items, sun: [0.5, 0.4, -0.75], shine: 0, amb: 0.34, shadow: 0.9 });
      var m = cam.at([0, 0, 0]); cx = m[0]; cy = m[1]; var px = cam.px([0, 0, 0], 0.17);
      /* air that warms up along the box and rises */
      if (mode === 'room') for (k = 0; k < 46; k++) {
        var u = ((t * (0.16 + 0.1 * L.rnd(k, 1)) + L.rnd(k, 2)) % 1), side = L.rnd(k, 3) * 2 - 1, X = cx + side * px * (1.9 - 1.1 * Math.min(1, u * 1.7)) + Math.sin(u * 9 + k) * 4, Y = cy + px * 1.15 - u * (cy - A.y + px * 1.0), hot = K.clamp((u - 0.16) * 2.2, 0, 1) * (1 - Math.max(0, u - 0.7) * 1.6), c = H.rgb(20 + (T - 20) * hot * (1 - Math.abs(side) * 0.45));
        ctx.save(); ctx.globalAlpha = Math.min(1, u * 6, (1 - u) * 4) * 0.8; K.dot(ctx, X, Y, 2.6, 'rgb(' + c.join(',') + ')'); ctx.restore();
      }
      /* waves of heat in all directions: as many as the watts they carry */
      var n = Math.round(K.clamp(o.rad / 3.2, 0, 14)); for (k = 0; k < n; k++) { var a = (k / n) * 2 * Math.PI + 0.35, r0 = px * 1.55, r1 = px * 1.55 + (sm ? 34 : 58); H.ray(ctx, cx + r0 * Math.cos(a), cy + r0 * 0.86 * Math.sin(a), cx + r1 * Math.cos(a), cy + r1 * 0.86 * Math.sin(a), H.css(T, 0.9), 2, t * 1.6); }
      /* heat that goes down into the wall and spreads */
      if (mode === 'wall') for (k = 0; k < 18; k++) { var u2 = (t * 0.55 + k / 18) % 1, a2 = k * 2.4, rr = u2 * 0.52, P = cam.at([0.1 * Math.cos(a2) + rr * Math.cos(a2), 0.1 * Math.sin(a2) + rr * Math.sin(a2), 0.12]); if (P) { ctx.save(); ctx.globalAlpha = (1 - u2) * Math.min(1, u2 * 8); K.dot(ctx, P[0], P[1], 3.4, '#ff9447'); ctx.restore(); } }
      L.pill(ctx, H.deg(T), cx, cy + (sm ? 0 : 0), '#ffffff', { font: K.LABEL, bg: 'rgba(6,11,20,0.6)' }); L.pill(ctx, PLACE[mode], A.x + A.w / 2, A.y + 18, C.text, { 'in': A });
      /* the climb of the temperature */
      var P2 = L.graph(ctx, { x: R.x + 6, y: R.y + (sm ? 4 : 14), w: R.w - 12, h: sm ? R.h - 48 : R.h * 0.6 }, { x: [0, 6 * 3600], y: [0, 240], xt: [0, 7200, 14400, 21600], yt: sm ? [20, 120, 240] : [20, 60, 120, 180, 240], fx: function (v) { return K.fmt(v / 3600) + (low && v === 21600 ? ' שעות' : ''); }, fy: H.deg, xn: low ? '' : 'שעות מההפעלה', pad: [44, sm ? 8 : 26, low ? 24 : 10, low ? 20 : 34] }, C);
      K.line(ctx, P2.x0, P2.Y(60), P2.x1, P2.Y(60), C.d, 1.5, [5, 4]); K.text(ctx, 'מכאן המחשב ניזוק', P2.x1 - 4, (fin > 60 && P2.Y(60) - P2.Y(fin) < 26 ? P2.Y(fin) - 2 : P2.Y(60)) - 11, C.d, K.SMALL, 'right', true);
      L.curve(ctx, tr.map(function (p) { return P2.at(p[0], p[1]); }), col, 3); K.dot(ctx, P2.X(clock), P2.Y(T), 5, col);
      var rows = [['קרינה', o.rad, '#ff9447'], ['אוויר שעולה', o.air, C.a], ['דרך הברגים', o.wall, C.c]].filter(function (r) { return sm ? r[1] > 0.5 : true; }), y = sm ? R.y + R.h - 30 : R.y + R.h * 0.7, W = (sm ? R.w / Math.max(1, rows.length) : R.w) - 30;
      rows.forEach(function (r, i) { L.meter(ctx, sm ? R.x + 15 + (rows.length - 1 - i) * (R.w / rows.length) : R.x + 15, sm ? y : y + i * R.h * 0.095, W, r[0], K.fmt(r[1], 0) + ' ואט', r[1] / q.value, r[2], C); });
      say(PLACE[mode] + ', המחשב מתייצב על <b>' + H.say(fin) + '</b>. ' + (mode === 'room' ? 'רוב החום יוצא עם האוויר שעולה.' : mode === 'paint' ? 'בלי אוויר נשארה רק הקרינה.' : mode === 'metal' ? 'מתכת מבריקה כמעט לא קורנת, והחום נתקע בפנים.' : 'הברגים מעבירים כמעט את כל החום לדופן.'));
    });
  });

  /* =====================================================================================
     2. A leg that holds the star camera, and the heat that leaks through it.
     ===================================================================================== */
  Campus.sim('t1-rod', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.56), t = 0, DT = 30;
    var MAT = { cu: ['נחושת', 390, '#c9713f'], al: ['אלומיניום', 167, '#b8c0cc'], ss: ['פלדת אל-חלד', 16, '#8d95a3'], ti: ['טיטניום', 6.7, '#9d958c'], gf: ['סיבי זכוכית', 0.3, '#d8cfa0'] }, mat = 'al';
    var mc = api.choice({ label: 'החומר', options: Object.keys(MAT).map(function (k) { return { value: k, label: MAT[k][0] }; }), value: 'al', onChange: function (v) { mat = v; } });
    var len = api.slider({ label: 'אורך הרגל', min: 2, max: 30, step: 1, value: 10, digits: 0, unit: 'ס"מ' });
    var ar = api.slider({ label: 'שטח החתך', min: 0.5, max: 10, step: 0.5, value: 4, digits: 1, unit: 'סמ"ר' });
    var say = L.say(api), view = L.view(api, cv, { yaw: 62, pitch: 14, dist: 1.25, fov: 34, at: [0, 0, -0.02] });
    api.note('הדופן ב-20 מעלות, ומצלמת הכוכבים במינוס 10. ארבע רגליים זהות, והשטח והזרימה הם של כולן יחד. האורך והעובי בציור לפי המידה.');
    api.onState(function (s) { if (s.mat) { mat = s.mat; mc.set(s.mat); } if (s.len) len.set(s.len); if (s.ar) ar.set(s.ar); });
    function flow() { return MAT[mat][1] * ar.value * 1e-4 / 4 * 4 * DT / (len.value / 100); }
    L.alive(api, function (dt) { if (flow() < 0.05) return false; t += dt; });                 // through glass fibre next to nothing runs
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.62), A = G[0], R = G[1], sm = L.small(cv), l = len.value / 100, r = Math.sqrt(ar.value * 1e-4 / 4 / Math.PI), Q = flow(), k, i, N = 14, items = [], top = 0.16, cam = view(A, { at: [0, 0, top - l / 2 - 0.05], dist: 1.0 + l * 1.5 });
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 });
      items.push({ m: 'box', M: S.mat([0, 0, top + 0.02], null, [0.62, 0.62, 0.04]), sz: [0.62, 0.62, 0.04], c: H.col(20), r: 0.6, e: H.col(20), ek: 0.15 });
      var z1 = top - l; items.push({ m: 'box', M: S.mat([0, 0, z1 - 0.02], null, [0.2, 0.2, 0.04]), c: H.col(-10), r: 0.6, e: H.col(-10), ek: 0.15 }); items.push({ m: 'box', M: S.mat([0, 0, z1 - 0.085], null, [0.13, 0.13, 0.09]), c: '#39414d', metal: 0.5, r: 0.4 }); items.push({ m: 'cone', M: S.mat([0, 0, z1 - 0.235], null, [0.09, 0.09, 0.13]), c: '#14171d', r: 0.8 });
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (a) { for (i = 0; i < N; i++) { var u = (i + 0.5) / N; items.push({ m: 'rod', M: S.mat([a[0] * 0.075, a[1] * 0.075, top - u * l], null, [r, r, l / N * 1.02]), c: S.mixHex(MAT[mat][2], H.col(20 - DT * u), 0.6), metal: 0.3, r: 0.45, e: H.col(20 - DT * u), ek: 0.2 }); } });
      S.draw(ctx, { cam: cam, items: items, sun: [0.55, 0.5, -0.5], shine: 0, amb: 0.34, shadow: 0.7 });
      /* the heat that runs along each leg */
      var n = Q < 0.05 ? 0 : Math.round(K.clamp(3 + 5 * Math.log(1 + Q) / Math.LN10 * 2, 2, 14)), v = K.clamp(0.12 + 0.28 * Math.log(1 + Q) / Math.LN10, 0.1, 0.9);
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (a) { for (k = 0; k < n; k++) { var u = (t * v + k / n) % 1, P = cam.at([a[0] * 0.075, a[1] * 0.075, top - u * l]); if (P) K.dot(ctx, P[0], P[1], 2.6, 'rgba(255,240,200,0.95)'); } });
      var pw = cam.at([0.31, 0.31, top]), pc = cam.at([0, 0, z1 - 0.12]); L.pill(ctx, 'הדופן ' + H.deg(20), pw[0], pw[1] + 18, H.col(22), { 'in': A }); L.pill(ctx, 'מצלמת הכוכבים ' + H.deg(-10), pc[0], pc[1] - (sm ? 40 : 62), H.col(-10), { 'in': A });
      /* the same leg in every material, on one ruler */
      var x = R.x + 16, W = R.w - 32, y0 = R.y + (sm ? 12 : R.h * 0.12), st = sm ? (R.h - 18) / 5 : R.h * 0.16;
      if (!sm) K.text(ctx, 'אותן רגליים, בכל חומר', x + W, R.y + 20, C.muted, K.SMALL, 'right', true);
      Object.keys(MAT).forEach(function (m, j) { var q = Q * MAT[m][1] / MAT[mat][1], y = y0 + (j + (sm ? 0 : 0.35)) * st, on = m === mat; if (sm) { K.text(ctx, MAT[m][0], x + W, y + 6, on ? C.text : C.muted, K.SMALL, 'right', true); K.text(ctx, L.num(q) + ' ואט', x, y + 6, on ? C.you : C.muted, K.SMALL, 'left', true); } else L.meter(ctx, x, y, W, MAT[m][0], L.num(q) + ' ואט', Math.log(1 + q * 20) / Math.log(1 + 400 * 20), on ? C.you : '#5c6a80', C); });
      say('ברגלי ' + MAT[mat][0] + ' דולפים מהדופן אל המצלמה <b>' + L.num(Q) + ' ואט</b>.' + (Q > 3 ? ' זה יותר ממה שהמצלמה הקטנה יכולה להיפטר ממנו.' : ' המצלמה יכולה להישאר קרה.'));
    });
  });

  /* =====================================================================================
     3. What a side of the satellite sees, and what it gains or loses there.
     ===================================================================================== */
  Campus.sim('t1-see', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), night = false, t = 0, EPS = 0.85, ABS = 0.2, SUN = S.unit([-0.55, 0.3, -0.78]);
    var a = api.slider({ label: 'לאן הלוח פונה', min: 0, max: 355, step: 5, value: 180, digits: 0, unit: '°' });
    var n = api.toggle({ label: 'בצל כדור הארץ', value: false, onChange: function (v) { night = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 68, pitch: 14, dist: 9.5, fov: 34, at: [0, 0, 0.3] });
    api.note('לוח לבן ב-20 מעלות: קולט חמישית מאור השמש, ופולט 85 אחוז ממה שגוף שחור פולט. התמונה הקטנה היא מה שרואים מהלוח, ברוחב 120 מעלות.');
    api.onState(function (s) { if (s.a != null) a.set(s.a); if (s.night != null) { night = !!s.night; n.set(night); } });
    function dirOf(v) { v = v * D; return [Math.sin(v), 0, Math.cos(v)]; }      /* 0 = down to the Earth, 90 = forward, 180 = up */
    /* share of the view that the Earth fills, for a plate whose normal is g degrees away from the direction to the Earth */
    function share(g) { var h = Math.pow(H.RE / (H.RE + 700), 2), r = Math.asin(Math.sqrt(h)), G = g * D, k, j, s = 0, w = 0, m = 60; for (k = 0; k < m; k++) for (j = 0; j < 24; j++) { var th = (k + 0.5) / m * r, f = (j + 0.5) / 24 * Math.PI, c = Math.cos(G) * Math.cos(th) + Math.sin(G) * Math.sin(th) * Math.cos(f); if (c > 0) s += c * Math.sin(th); w++; } return s * (r / m) * (Math.PI / 24) * 2 / Math.PI; }
    var F = []; for (var i = 0; i <= 36; i++) F.push(share(i * 5));
    function parts() { var v = a.value > 180 ? 360 - a.value : a.value, f = F[Math.round(v / 5)], d = dirOf(a.value); return { out: H.w(20, EPS), earth: f * 238 * EPS, back: night ? 0 : f * 0.3 * H.SUN * 0.8 * ABS, sun: night ? 0 : Math.max(0, S.dot(d, SUN)) * H.SUN * ABS, f: f }; }
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.6), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), d = dirOf(a.value), p = parts(), net = p.earth + p.back + p.sun - p.out, k;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.7 }); if (!night) S.sun(ctx, cam, SUN, sm ? 9 : 14);
      var RR = 100, E = S.earthUnder(20, 28, 188, 700), q = S.toZ(d), o = S.scale(d, 0.95), axisY = [0, 1, 0], items = [Object.assign({}, S.earthBall([0, 0, 0], 1), {})];
      items = S.sat({ wing: 0, dim: 0.45 }); items.push({ m: 'box', M: S.mat(o, q, [0.9, 0.9, 0.03]), sz: [0.9, 0.9, 0.03], c: '#f4f7fb', r: 0.35, metal: 0, e: '#ffffff', ek: 0.10 }); items.push({ m: 'rod', M: S.mat(S.scale(d, 0.78), q, [0.03, 0.03, 0.34]), c: '#9aa3b0', metal: 0.8, r: 0.35 });
      var ball = earthItem(); S.draw(ctx, { cam: cam, items: [ball], sun: night ? [0.2, 0, 1] : SUN, shadow: 0, amb: 0.05, night: 1 });
      S.draw(ctx, { cam: cam, items: items, sun: night ? [0.2, 0.2, 1] : SUN, shine: night ? 0.1 : 0.45, amb: night ? 0.16 : 0.2 });
      /* what leaves, and what arrives */
      var tip = S.scale(d, 0.97); for (k = -1; k <= 1; k++) { var off = [d[2] * k * 0.3, 0, -d[0] * k * 0.3]; H.ray3(ctx, cam, S.add(tip, off), S.add(S.scale(d, 2.35), off, 1.5), '#ff9447', 2.4, t * 1.5); }
      if (p.sun > 12) for (k = -1; k <= 1; k++) { var o2 = [SUN[2] * k * 0.25, 0, -SUN[0] * k * 0.25]; S.arrow(ctx, cam, S.add(S.add(S.scale(d, 1.02), S.scale(SUN, 1.9)), o2), S.add(S.add(S.scale(d, 1.02), S.scale(SUN, 0.35)), o2), C.you, 2.5); }
      if (p.earth > 12) for (k = -1; k <= 1; k++) { var side = [k * 0.32 + d[0] * 0.98, 0.1, 0]; H.ray3(ctx, cam, S.add(side, [0, 0, 2.7]), S.add(side, [0, 0, d[2] * 0.98 + 0.25]), '#e0645a', 2.2, t * 1.5); }
      /* the view from the plate itself, 120 degrees wide */
      var iw = sm ? A.w * 0.36 : A.w * 0.36, ih = iw * 0.8, ix = A.x + 12, iy = A.y + A.h - ih - 12, eye = S.scale(d, 1.02), c2 = S.camera({ x: ix, y: iy, w: iw, h: ih, eye: eye, at: S.scale(d, 2), up: Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, -1], fov: 104, near: 0.02 });
      function pane() { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(ix, iy, iw, ih, 10); else ctx.rect(ix, iy, iw, ih); }
      ctx.save(); pane(); ctx.clip(); ctx.fillStyle = '#04070d'; ctx.fillRect(ix, iy, iw, ih); S.stars(ctx, c2, { a: 0.9 }); S.draw(ctx, { cam: c2, items: [ball], sun: night ? [0.2, 0, 1] : SUN, shadow: 0, amb: 0.05 }); if (!night && S.dot(d, SUN) > 0.35) S.sun(ctx, c2, SUN, sm ? 5 : 8); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.5; pane(); ctx.stroke(); ctx.restore(); L.pill(ctx, 'מה שהלוח רואה', ix + iw / 2, iy + 14, C.text, { h: 19 });
      var x = R.x + 16, W = R.w - 32, y = R.y + (sm ? 12 : R.h * 0.12), st = sm ? (R.h - 14) / 5 : R.h * 0.155, U = 420;
      [['נכנס: אור שמש ישיר', p.sun, C.you], ['נכנס: אור שחוזר מכדור הארץ', p.back, '#cfe3ff'], ['נכנס: החום של כדור הארץ', p.earth, '#e0645a'], ['יוצא: מה שהלוח פולט', p.out, '#ff9447']].forEach(function (q, j) {
        if (sm) { K.text(ctx, q[0], x + W, y + j * st, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(q[1], 0), x, y + j * st, q[2], K.LABEL, 'left', true); } else L.meter(ctx, x, y + j * st, W, q[0], K.fmt(q[1], 0), q[1] / U, q[2], C);
      });
      if (!sm) K.text(ctx, 'ואט לכל מטר רבוע', x + W, R.y + 14, C.muted, K.SMALL, 'right', true);
      K.text(ctx, net < 0 ? 'מתקרר: ' + K.fmt(-net, 0) : 'מתחמם: ' + K.fmt(net, 0), x + W, y + 4 * st + (sm ? 0 : 10), net < 0 ? H.col(-40) : '#ff7a4a', K.LABEL, 'right', true);
      say('הלוח פולט <b>' + K.fmt(p.out, 0) + '</b> ואט לכל מטר רבוע וקולט <b>' + K.fmt(p.earth + p.back + p.sun, 0) + '</b>. ' + (net < 0 ? 'הוא מפסיד <b>' + K.fmt(-net, 0) + ' ואט</b>, וזה כיוון טוב למקרן.' : 'הוא מרוויח <b>' + K.fmt(net, 0) + ' ואט</b>, ומקרן שפונה לכאן רק יחמם.'));
    });
    /* the Earth as this satellite sees it, in its own axes */
    function earthItem() { var k = 6371 / 700 * 7; return S.earthBall([0, 0, k + 7], k, S.mul(S.turn([1, 0, 0], 172), S.turn([0, 0, 1], 60))); }
  });

  /* =====================================================================================
     4. Sheets that do not touch: each one gives back half of what it gets.
     ===================================================================================== */
  Campus.sim('t1-foil', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.58), t = 0, EPS = 0.05, hot = false;
    var n = api.slider({ label: 'מספר היריעות', min: 0, max: 20, step: 1, value: 3, digits: 0, unit: '' });
    var m = api.choice({ label: 'מה בחוץ', options: [{ value: 'cold', label: 'חלל קר' }, { value: 'sun', label: 'שמש ישירה' }], value: 'cold', onChange: function (v) { hot = v === 'sun'; } });
    var say = L.say(api);
    api.note('יריעות מצופות אלומיניום שלא נוגעות זו בזו. החישוב לשמיכה מושלמת. בשמיכה אמיתית, עם תפרים וחורים, דולף פי עשרה ויותר.');
    api.onState(function (s) { if (s.n != null) n.set(s.n); if (s.sun != null) { hot = !!s.sun; m.set(hot ? 'sun' : 'cold'); } });
    /* the wall is held at 20 degrees. Outside: empty sky, or the Sun on the outer sheet (0.14 of it stays there) */
    function solve(N) {
      var B = H.w(20), g = 1 / (2 / EPS - 1), sun = hot ? 0.14 * H.SUN : 0, e0 = 0.85;      /* no sheets: a painted wall */
      if (!N) return { q: e0 * B - (hot ? 0.2 * H.SUN : 0), T: [] };
      /* wall -> N sheets -> sky; x = the watts between the sheets, y = the emission of the outer sheet as a black body */
      var y = (g * B / N + sun) / (EPS + g / N), q = g * (B - y) / N, T = [], k; for (k = 1; k <= N; k++) T.push(H.t(B - (B - y) * k / N)); return { q: q, T: T };
    }
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.66, 0.66), A = G[0], R = G[1], sm = L.small(cv), N = n.value, r = solve(N), k, x0 = A.x + (sm ? 54 : 84), x1 = A.x + A.w - (sm ? 46 : 80), y0 = A.y + 34, h = A.h - 62, gap = (x1 - x0) / (N + 1), wall = H.col(20);
      ctx.clearRect(0, 0, cv.w, cv.h); /* outside the wall is space: dark on a light page too */
      var bg = ctx.createLinearGradient(x0, 0, A.x + A.w, 0), day = document.documentElement.classList.contains('day'); bg.addColorStop(0, day ? '#18212e' : 'rgba(24,33,46,0.9)'); bg.addColorStop(1, day ? '#060a10' : 'rgba(4,8,14,0)'); ctx.fillStyle = bg; ctx.fillRect(x0, A.y, A.x + A.w - x0, A.h);
      for (k = 0; k < 26; k++) K.dot(ctx, x1 + 8 + L.rnd(k, 1) * (A.x + A.w - x1 - 10), A.y + L.rnd(k, 2) * A.h, 0.8 + L.rnd(k, 3), 'rgba(220,232,255,0.6)');
      /* the wall of the satellite */
      L.rect(ctx, A.x + 8, y0 - 10, x0 - A.x - 8, h + 20, wall); L.rect(ctx, x0 - 5, y0 - 10, 5, h + 20, 'rgba(255,255,255,0.35)'); K.text(ctx, H.deg(20), (A.x + 8 + x0) / 2, y0 + h / 2, '#0b1220', K.LABEL); K.text(ctx, 'הדופן', (A.x + 8 + x0) / 2, y0 + h / 2 - 20, '#0b1220', K.SMALL, 'center', true);
      function amount(q) { return K.clamp(Math.pow(Math.abs(q) / 356, 0.4) * 9, 0.8, 9); }
      /* heat in every gap: both ways between the sheets, less and less */
      for (k = 0; k <= N; k++) { var a = x0 + k * gap + 4, b = x0 + (k + 1) * gap - 4, last = k === N, Tk = k ? r.T[k - 1] : 20, rows = N > 11 ? 3 : 5, j; if (last) b = A.x + A.w - 12; if (b - a < 10) continue;
        for (j = 0; j < rows; j++) { var y = y0 + h * (j + 0.5) / rows, w = last ? K.clamp(amount(k ? H.w(Tk, EPS) : 356), 1, 7) * 0.55 : K.clamp(1 + (1 - k / (N + 1)) * 2, 0.8, 3); H.ray(ctx, a, y, b, y, H.css(Tk, last ? 0.95 : 0.85), w, t * 1.3 + j * 0.3, { amp: Math.min(4, gap * 0.12 + 1), len: Math.max(8, Math.min(16, gap * 0.4)) }); if (!last && gap > 26) H.ray(ctx, b, y + h / rows * 0.42, a, y + h / rows * 0.42, H.css(r.T[k], 0.6), w * 0.8, t * 1.3 + j * 0.2, { amp: Math.min(3.5, gap * 0.1 + 1), len: Math.max(8, Math.min(16, gap * 0.4)) }); } }
      for (k = 1; k <= N; k++) { var X = x0 + k * gap, c = H.col(r.T[k - 1]); ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = 8; K.line(ctx, X, y0 - 8, X, y0 + h + 8, c, N > 12 ? 2.5 : 4); ctx.restore(); if (N <= 5 || k === 1 && N < 14 || k === N) K.text(ctx, H.deg(r.T[k - 1]), X, y0 + h + 21, c, K.NUMS); }
      if (hot) for (k = 0; k < 5; k++) { var Y = y0 + h * (k + 0.2) / 5; K.arrow(ctx, A.x + A.w - 6, Y - 16, (N ? x1 - gap * 0 : x0) + 8, Y, C.you, 2.4); }
      L.pill(ctx, hot ? 'אור השמש מגיע מכאן' : 'חלל, מינוס 270 מעלות', A.x + A.w - 10, A.y + 16, hot ? C.you : C.muted, { align: 'right', 'in': A });
      var x = R.x + 16, W = R.w - 32, y2 = R.y + (sm ? 14 : R.h * 0.2), into = r.q < 0, s2 = sm ? 34 : R.h * 0.2, bare = solve0();
      L.meter(ctx, x, y2, W, into ? 'חום שנכנס פנימה' : 'חום שדולף החוצה', L.num(Math.abs(r.q)) + (sm ? '' : ' ואט'), Math.pow(Math.abs(r.q) / 420, 0.5), into ? '#ff7a4a' : H.col(-30), C);
      L.meter(ctx, x, y2 + s2, W, 'בלי יריעות', K.fmt(Math.abs(bare), 0) + (sm ? '' : ' ואט'), Math.pow(Math.abs(bare) / 420, 0.5), C.muted, C);
      if (!sm) { K.text(ctx, 'לכל מטר רבוע של דופן', x + W, R.y + 22, C.muted, K.SMALL, 'right', true); if (N) { K.text(ctx, 'היריעות חוסמות', x + W, y2 + 2 * s2 + 6, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(100 * (1 - Math.abs(r.q) / Math.abs(bare)), 1) + '%', x + W, y2 + 2 * s2 + 34, C.c, '800 26px "Noto Sans Hebrew", sans-serif', 'right'); } }
      say(N ? 'עם <b>' + N + '</b> ' + (N === 1 ? 'יריעה' : 'יריעות') + (into ? ' נכנסים דרך כל מטר רבוע <b>' : ' יוצאים מכל מטר רבוע <b>') + L.num(Math.abs(r.q)) + ' ואט</b>. בלי יריעות: ' + K.fmt(Math.abs(bare), 0) + '.' : 'בלי יריעות ' + (into ? 'נכנסים דרך כל מטר רבוע <b>' : 'יוצאים מכל מטר רבוע <b>') + K.fmt(Math.abs(bare), 0) + ' ואט</b>.');
      function solve0() { return solve(0).q; }
    });
  });
})();
