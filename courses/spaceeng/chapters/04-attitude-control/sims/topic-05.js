/* Space engineering, chapter 4, topic 5: getting angular momentum out of the satellite, and other ways to turn it. A magnet against the
   field, a whole orbit of unloading, what thrusters would cost, a tilted wheel, and a boom that gravity holds.
   Needs sims/00-scene.js (window.Sat3), sims/00-tools.js (window.Lab) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, D = L.D, SAT = L.SAT;

  /* =====================================================================================
     1. A rod with current in the field of the Earth: the torque is square to both.
     ===================================================================================== */
  Campus.sim('t5-rod', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), rod = 'y', BF = 30e-6, AX = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
    var a = api.slider({ label: 'כיוון השדה', min: 0, max: 180, step: 1, value: 35, digits: 0, unit: '°' });
    var rc = api.choice({ label: 'המוט שעובד', options: [{ value: 'x', label: 'לאורך הטיסה' }, { value: 'y', label: 'לאורך הכנפיים' }, { value: 'z', label: 'אל הקרקע' }], value: rod, onChange: function (v) { rod = v; } });
    var i = api.slider({ label: 'הזרם במוט', min: -100, max: 100, step: 5, value: 100, digits: 0, unit: '%' });
    var say = L.say(api), view = L.view(api, cv, { yaw: 48, pitch: 26, dist: 7, fov: 34, at: [0, 0, 0] });
    api.note('שלושה מוטות של 30 אמפר-מטר רבוע, ושדה של 30 מיליוניות טסלה, כמו שיש בגובה 700 ק"מ. אורך החצים יחסי לחוזק.');
    api.onState(function (s) { if (s.a != null) a.set(s.a); if (s.rod) { rod = s.rod; rc.set(rod); } if (s.i != null) i.set(s.i); });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), A = L.all(cv), cam = view(A, { shift: [sm ? 0 : 0.03, 0] }), b = [Math.cos(a.value * D), 0, Math.sin(a.value * D)], m = S.scale(AX[rod], i.value / 100), t = S.cross(m, b), T = S.len(t) * SAT.rod * BF, k, u = S.unit(S.cross(b, [0, 1, 0]));
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 });
      for (k = -2; k <= 2; k++) [-1.1, 1.1].forEach(function (y) { var o = S.add(S.scale(u, k * 0.95), [0, y, 0]); S.path(ctx, cam, [S.add(o, S.scale(b, -2.6)), S.add(o, S.scale(b, 2.6))], 'rgba(110,170,235,0.28)', 1.5); });
      var glow = {}; glow['rod' + rod] = i.value ? '#ffd36b' : null;
      S.draw(ctx, { cam: cam, items: S.sat({ wing: 0, open: 1, dim: 1, glow: glow, hide: { tank: 1, tube: 1, battery: 1, computer: 1, tx: 1, gyro: 1 } }), sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.26 });
      S.arrow(ctx, cam, [0, 0, 0], S.scale(b, 2), C.a, 3.5); if (Math.abs(i.value) > 2) S.arrow(ctx, cam, [0, 0, 0], S.scale(m, 1.75), C.you, 3.5);
      /* each name stands past the tip of its arrow, above the number in the corner; the magnet's stands beside its arrow when both point the same way */
      var e = cam.at([0, 0, 0]), tip = function (v, word, c, near) {
        var p = cam.at(v), x = p[0] - e[0], y = p[1] - e[1], d = Math.hypot(x, y) || 1, X = near ? e[0] + x * 0.62 + 42 : p[0] + x / d * (L.wide(ctx, word, K.SMALL) / 2 + 13), Y = near ? e[1] + y * 0.62 : p[1] + y / d * 17;
        L.pill(ctx, word, X, Y, c, { 'in': { x: A.x, y: A.y, w: A.w, h: A.h - (X > cv.w - 200 ? 38 : 0) } }); return [x / d, y / d];
      };
      var f = tip(S.scale(b, 2), 'השדה', C.a); if (Math.abs(i.value) > 2) { var g = cam.at(m), gx = g[0] - e[0], gy = g[1] - e[1]; tip(S.scale(m, 1.75), 'המגנט', C.you, (gx * f[0] + gy * f[1]) / (Math.hypot(gx, gy) || 1) > 0.8); }
      if (S.len(t) > 0.06) { S.arrow(ctx, cam, [0, 0, 0], S.scale(t, 1.9), C.d, 4.5); var n = S.unit(t); L.ring3(ctx, cam, S.scale(n, 1.9 * S.len(t) * 0.72), n, 0.3, 0, 290, C.d, 3, true); tip(S.scale(t, 1.9), 'ציר הסיבוב', C.d); }
      L.pill(ctx, K.fmt(T * 1e6, 0) + ' מיליוניות נ·מ', cv.w - 12, cv.h - 20, S.len(t) > 0.06 ? C.d : C.muted, { align: 'right', font: K.LABEL, h: 26, 'in': A });
      say(S.len(t) < 0.06 ? (Math.abs(i.value) < 3 ? 'בלי זרם אין מגנט, ואין מומנט.' : 'המגנט מקביל לשדה, ולכן <b>אין מומנט</b>.') : 'המומנט הוא <b>' + K.fmt(T * 1e6, 0) + ' מיליוניות ניוטון-מטר</b>, והציר שלו תמיד בזווית ישרה לשדה. סביב השדה עצמו אי אפשר לסובב.');
    });
  });

  /* =====================================================================================
     2. Emptying the wheels along the orbit.
     ===================================================================================== */
  var M0 = S.unit([Math.sin(11 * D) * 0.8, Math.sin(11 * D) * 0.6, Math.cos(11 * D)]), RO = 7071 / 6371;     /* the dipole points south */
  function field(p) { var r = S.len(p), n = S.scale(p, 1 / r), k = 3.0e-5 / (r * r * r); return S.scale(S.add(S.scale(n, 3 * S.dot(M0, n)), S.scale(M0, -1)), k); }
  function spot(min) { var u = 2 * Math.PI * min / 98.6 - 0.6; return [RO * Math.sin(u), 0, -RO * Math.cos(u)]; }
  L.EMPTY = 0.25;
  L.unload = function (rod, span) {     /* the momentum left, every half minute */
    var H = S.scale(S.unit([0.42, 0.75, 0.5]), 2), out = [2], n = (span || 200) * 2, k, j, dt = 5, done = null;
    for (k = 1; k <= n; k++) {
      for (j = 0; j < 6; j++) { var B = field(spot((k - 1) / 2 + j / 12)), b2 = S.dot(B, B), T = S.scale(H, -0.02), m = S.scale(S.cross(B, T), 1 / b2), l = S.len(m); if (l > rod) m = S.scale(m, rod / l); H = S.add(H, S.scale(S.cross(m, B), dt)); if (done == null && S.len(H) < L.EMPTY) done = (k - 1) / 2 + j / 12; }
      out.push(S.len(H));
    } return { h: out, done: done };
  };
  Campus.sim('t5-dump', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), run = false, cache = {}, SPAN = 200;
    var q = api.slider({ label: 'כוח המגנטים', min: 4, max: 40, step: 1, value: 30, digits: 0, unit: 'אמפר·מ²' });
    var t = api.slider({ label: 'דקות', min: 0, max: SPAN, step: 1, value: 25, digits: 0, unit: '', onInput: function () { run = false; } });
    api.button('להריץ', function () { t.set(0); run = !L.STILL; if (!run) t.set(SPAN); });
    var say = L.say(api), view = L.view(api, cv, { yaw: 32, pitch: 14, dist: 6.1, fov: 34, at: [0, 0, 0] });
    api.note('השדה המגנטי של כדור הארץ כמגנט אחד גדול, נטוי ב-11 מעלות. הגלגלים מתחילים עם 2 ניוטון-מטר-שנייה. המחשב מפעיל את המגנטים בכל רגע בכיוון המועיל ביותר.');
    api.onState(function (s) { if (s.q) q.set(s.q); run = false; if (s.t != null) t.set(s.t); });
    function data() { var k = q.value; return cache[k] || (cache[k] = L.unload(k, SPAN)); }
    var lines = []; (function () {
      var n = S.scale(M0, -1), e = S.unit(S.cross(n, [0, 1, 0])), f = S.cross(n, e), i, j; for (i = 0; i < 8; i++) [1.55, 2.3].forEach(function (Lq) { var g = i * Math.PI / 4 + 0.35, h = S.add(S.scale(e, Math.cos(g)), S.scale(f, Math.sin(g))), p = [], m = Math.acos(Math.sqrt(1 / Lq)); for (j = -20; j <= 20; j++) { var la = m * j / 20, r = Lq * Math.cos(la) * Math.cos(la); p.push(S.add(S.scale(h, r * Math.cos(la)), S.scale(n, r * Math.sin(la)))); } lines.push(p); });
    })();
    L.alive(api, function (dt) { if (!run) return false; var v = t.value + dt * 18; if (v >= SPAN) { v = SPAN; run = false; } t.roll(v); });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.48, 0.52), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), d = data(), T = t.value, p = spot(T), h = d.h[Math.min(d.h.length - 1, Math.round(T * 2))], B = S.unit(field(p)), k, ring = [];
      ctx.clearRect(0, 0, cv.w, cv.h); ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); S.stars(ctx, cam, { a: 0.5 });
      function hid(x) { var e = cam.eye, v = S.add(x, S.scale(e, -1)), l = S.len(v), n = S.scale(v, 1 / l), b = S.dot(e, n), c = S.dot(e, e) - 1, z = b * b - c; return z > 0 && -b - Math.sqrt(z) < l - 0.02 && -b - Math.sqrt(z) > 0; }
      function path(pts, col, w, back) { var seg = [], on = null; pts.forEach(function (x) { var o = hid(x); if (on !== null && o !== on) { if (on === back) S.path(ctx, cam, seg, col, w); seg = [seg[seg.length - 1]]; } on = o; seg.push(x); }); if (on === back) S.path(ctx, cam, seg, col, w); }
      for (k = 0; k <= 90; k++) ring.push(spot(98.6 * k / 90)); lines.forEach(function (l) { path(l, 'rgba(110,170,235,0.16)', 1.2, true); });
      S.draw(ctx, { cam: cam, items: [S.earthBall([0, 0, 0], 1, S.mul(S.turn([1, 0, 0], 172), S.turn([0, 0, 1], 60)))], sun: [-0.9, 0.35, -0.2], shine: 0.2, amb: 0.12 });
      lines.forEach(function (l) { path(l, 'rgba(110,170,235,0.42)', 1.4, false); }); path(ring, 'rgba(255,255,255,0.5)', 1.6, false);
      if (!hid(p)) { S.arrow(ctx, cam, p, S.add(p, S.scale(B, 0.62)), C.a, 3); var s = cam.at(p); K.dot(ctx, s[0], s[1], 6, C.you); L.pill(ctx, 'הלוויין', s[0], s[1] + 18, C.you, { 'in': A, h: 20 }); } ctx.restore();
      var P = L.graph(ctx, R, { x: [0, SPAN], y: [0, 2.2], xt: [0, 50, 100, 150, 200], yt: [0, 0.5, 1, 1.5, 2], fy: function (v) { return K.fmt(v, 1); }, xn: sm ? null : 'דקות', xu: 'דקות', yn: 'תנע שנשאר בגלגלים, נ·מ·ש' }, C), all = [], done = []; d.h.forEach(function (v, i) { var q0 = [P.X(i / 2), P.Y(v)]; all.push(q0); if (i / 2 <= T) done.push(q0); });
      for (k = 1; k * 98.6 < SPAN - 12; k++) { K.line(ctx, P.X(k * 98.6), P.y0, P.X(k * 98.6), P.y1, 'rgba(255,255,255,0.25)', 1, [3, 4]); L.pill(ctx, 'הקפה אחת', P.X(k * 98.6), P.y0 + 12, C.muted, { h: 19 }); }
      K.line(ctx, P.x0, P.Y(L.EMPTY), P.x1, P.Y(L.EMPTY), C.c, 1.5, [6, 4]); L.pill(ctx, 'כמעט ריק', P.x1 - 4, P.Y(L.EMPTY) - 12, C.c, { align: 'right', h: 19 });
      L.area(ctx, done, P.y1, C.you + '28'); L.curve(ctx, all, C.muted, 1.5, [4, 4]); L.curve(ctx, done, C.you, 3); K.dot(ctx, P.X(T), P.Y(h), 5.5, C.you);
      say(d.done == null ? 'גם אחרי שתי הקפות נשארו בגלגלים <b>' + K.fmt(d.h[d.h.length - 1], 1) + ' ניוטון-מטר-שנייה</b>. המגנטים חלשים מדי.' : 'הגלגלים כמעט ריקים אחרי <b>' + K.fmt(d.done, 0) + ' דקות</b>, בלי גרם של דלק.');
    });
  });

  /* =====================================================================================
     3. The same work with thrusters: a tank that grows.
     ===================================================================================== */
  Campus.sim('t5-fuel', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), who = 'thr', now = null, G0 = 9.81;
    var n = api.slider({ label: 'סיבובים ביום', min: 0, max: 60, step: 1, value: 40, digits: 0, unit: '' });
    var y = api.slider({ label: 'שנים', min: 1, max: 10, step: 1, value: 7, digits: 0, unit: '' });
    var wc = api.choice({ label: 'מי מסובב', options: [{ value: 'thr', label: 'רק נחירים' }, { value: 'mix', label: 'גלגלים, ופורקים בנחירים' }, { value: 'mag', label: 'גלגלים, ופורקים במגנטים' }], value: who, onChange: function (v) { who = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 55, pitch: 22, dist: 6.4, fov: 34, at: [0, 0, 0] });
    api.note('כל סיבוב: 30 מעלות בחמישים שניות, בזרוע של 40 סנטימטר ועם הידרזין. ההפרעות: יחידת תנע אחת ביממה. הכדור מצויר בגודל האמיתי של מכל כזה.');
    api.onState(function (s) { if (s.n != null) n.set(s.n); if (s.y) y.set(s.y); if (s.who) { who = s.who; wc.set(who); } if (L.STILL) now = null; });
    function kg() { var d = 365 * y.value, turn = 2 * 2.5 / SAT.arm / (SAT.isp * G0), day = 1 / SAT.arm / (SAT.isp * G0); return who === 'thr' ? d * (n.value * turn + day) : who === 'mix' ? d * day : 0; }
    function rad(m) { return Math.pow(3 * Math.max(0.02, m) / 1010 / (4 * Math.PI), 1 / 3); }
    L.alive(api, function (dt) { var k = kg(); if (now == null) { now = k; return; } if (Math.abs(now - k) < 0.05) { if (now === k) return false; now = k; return; } now += (k - now) * Math.min(1, dt * 5); });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.58, 0.62), A = G[0], R = G[1], cam = view(A), k = kg(), v = now == null ? k : now, r = rad(v), big = k > 120, sm = L.small(cv);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 });
      var it = S.sat({ wing: 0, open: 1, dim: 1, hide: { tank: 1, tube: 1, battery: 1, computer: 1, tx: 1, gyro: 1, rodx: 1, rody: 1, rodz: 1, w1: who === 'thr', w2: who === 'thr', w3: who === 'thr', w4: who === 'thr' } });
      if (v > 0.3) it.push({ id: 'fuel', m: 'ball', M: S.mat([0, 0, 0], null, [r, r, r]), c: big ? '#e06a4a' : '#e2c27a', metal: 0.35, r: 0.4 });
      S.draw(ctx, { cam: cam, items: it, sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.28 });
      L.pill(ctx, k < 0.3 ? 'בלי דלק בכלל' : 'מכל בקוטר ' + K.fmt(rad(k) * 200, 0) + ' ס"מ', A.x + A.w / 2, A.y + A.h - 18, big ? C.d : k < 0.3 ? C.c : C.you, { font: K.LABEL, h: 26, 'in': A });
      var x = R.x + 16, W = R.w - 32, y0 = R.y + (G[2] ? 14 : R.h * 0.2), st = G[2] ? 31 : R.h * 0.23, MX = 900;
      L.meter(ctx, x, y0, W, 'הלוויין היבש', '400 ק"ג', 400 / MX, C.a, C); L.meter(ctx, x, y0 + st, W, 'הדלק למסלול', '37 ק"ג', 37 / MX, C.c, C); L.meter(ctx, x, y0 + 2 * st, W, 'הדלק לסיבובים', L.num(k) + ' ק"ג', k / MX, big ? C.d : C.you, C);
      say(k < 0.3 ? 'הגלגלים מסובבים, והמגנטים פורקים אותם. <b>אפס דלק</b>, רק חשמל מהשמש.' : 'ב-' + K.fmt(y.value) + ' שנים הסיבובים ישרפו <b>' + L.num(k) + ' ק"ג</b> של דלק. למסלול עצמו הלוויין צריך 37.');
    });
  });

  /* =====================================================================================
     4. A wheel at full speed, tilted by a small motor.
     ===================================================================================== */
  Campus.sim('t5-cmg', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), g = 0, dir = 1, spin = 0;
    var w = api.slider({ label: 'קצב ההטיה', min: 0, max: 60, step: 1, value: 20, digits: 0, format: function (v) { return K.fmt(v) + '°'; }, unit: 'לשנייה' });
    var say = L.say(api), view = L.view(api, cv, { yaw: 40, pitch: 24, dist: 5.2, fov: 34, at: [0, 0, 0] });
    api.note('הגלגל של הלוויין שלנו, תמיד במהירות המלאה, על מסגרת שמנוע קטן מטה. המומנט הוא התנע הזוויתי של הגלגל כפול קצב ההטיה.');
    api.onState(function (s) { if (s.w != null) w.set(s.w); if (s.g != null) g = s.g; });
    function tq() { return SAT.wheelH * w.value * D; }
    L.alive(api, function (dt) { spin = (spin + dt * 560) % 360; g += dir * w.value * dt; if (g > 65) { g = 65; dir = -1; } if (g < -65) { g = -65; dir = 1; } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.66), A = G[0], R = G[1], cam = view(A), q = S.turn([0, 1, 0], g), ax = S.apply(q, [1, 0, 0]), t = S.scale(S.cross([0, 1, 0], ax), dir), big = tq();
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.4 });
      var wq = S.mul(q, S.mul(S.turn([0, 1, 0], 90), S.turn([0, 0, 1], spin))), rq = S.mul(q, S.turn([1, 0, 0], 90)), it = [
        { id: 'w', m: 'rod', M: S.mat([0, 0, 0], wq, [0.74, 0.74, 0.22]), k: 5, rep: [10, 1], c: '#e6d3a6', metal: 0.6, r: 0.32, sz: [0.74, 0.74, 0.22] }, { id: 'r', m: 'ring', M: S.mat([0, 0, 0], S.mul(q, S.turn([0, 1, 0], 90)), [0.74, 0.74, 1.6]), c: '#ffcf6b', metal: 0.7, r: 0.28 },
        { id: 'a', m: 'rod', M: S.mat([0, 0, 0], S.mul(q, S.turn([0, 1, 0], 90)), [0.04, 0.04, 1.9]), c: '#aab3c0', metal: 0.85, r: 0.3 }, { id: 'g', m: 'ring', M: S.mat([0, 0, 0], rq, [0.98, 0.98, 1.4]), c: '#8f9bab', metal: 0.8, r: 0.3 },
        { id: 'p1', m: 'rod', M: S.mat([0, 1.2, 0], S.turn([1, 0, 0], 90), [0.05, 0.05, 0.5]), c: '#6f7a8a', metal: 0.8, r: 0.3 }, { id: 'p2', m: 'rod', M: S.mat([0, -1.2, 0], S.turn([1, 0, 0], 90), [0.05, 0.05, 0.5]), c: '#6f7a8a', metal: 0.8, r: 0.3 }, { id: 'm', m: 'box', M: S.mat([0, 1.5, 0], null, [0.24, 0.2, 0.24]), c: '#3a4454', sz: [0.24, 0.2, 0.24] }];
      S.draw(ctx, { cam: cam, items: it, sun: [0.35, 0.55, -0.75], shine: 0.4, amb: 0.3 });
      S.arrow(ctx, cam, S.scale(ax, 0.95), S.scale(ax, 1.75), C.you, 4); var e = cam.at(S.scale(ax, 1.75)); L.pill(ctx, 'התנע של הגלגל', e[0], e[1] - 14, C.you, { 'in': A });
      if (w.value > 0) { var l = 0.5 + 1.1 * big / 4.2; S.arrow(ctx, cam, [0, 0, 0], S.scale(t, 0.98 + l), C.d, 5); e = cam.at(S.scale(t, 0.98 + l)); L.pill(ctx, 'המומנט על הלוויין', e[0], e[1] + 16, C.d, { 'in': A }); L.ring3(ctx, cam, [0, 1.28, 0], [0, dir, 0], 0.2, 0, 280, C.a, 3, true); }
      var x = R.x + 16, W = R.w - 32, y0 = R.y + (G[2] ? 16 : R.h * 0.24), st = G[2] ? 34 : R.h * 0.26, gain = big / 0.1;
      L.meter(ctx, x, y0, W, 'גלגל רגיל, בהאצה', '0.10 נ·מ', 0.1 / 4.2, C.a, C); L.meter(ctx, x, y0 + st, W, 'אותו גלגל, בהטיה', K.fmt(big, 2) + ' נ·מ', big / 4.2, C.d, C); if (!G[2]) K.text(ctx, w.value ? (gain < 0.95 ? 'רק ' + K.fmt(gain * 100, 0) + '%' : 'פי ' + K.fmt(gain, gain < 9.5 ? 1 : 0)) : 'בלי הטיה אין מומנט', x + W, y0 + st + 44, C.text, K.LABEL, 'right', true);
      say(w.value ? 'הטיה של ' + K.fmt(w.value) + ' מעלות בשנייה נותנת <b>' + K.fmt(big, 2) + ' ניוטון-מטר</b>, ' + (gain < 0.95 ? 'רק ' + K.fmt(gain * 100, 0) + '% ממה שנותנת האצה של אותו גלגל.' : 'פי ' + K.fmt(gain, gain < 9.5 ? 1 : 0) + ' מאשר האצה של אותו גלגל.') : 'הגלגל מסתובב, אבל בלי הטיה <b>אין מומנט</b>.');
    });
  });

  /* =====================================================================================
     5. A boom, and gravity holds it upright.
     ===================================================================================== */
  Campus.sim('t5-boom', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), damp = false, T = L.STILL ? 480 : 0, N0 = 2 * Math.PI / 98.6, TIP = 5, SUN = [0.25, 0.75, -0.6];
    var l = api.slider({ label: 'אורך המוט', min: 0, max: 20, step: 1, value: 10, digits: 0, unit: 'מטר', onInput: reset });
    var dc = api.toggle({ label: 'משכך', value: false, onChange: function (v) { damp = v; reset(); } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 74, pitch: 19, dist: 30, fov: 34, at: [0, 0, 0], min: 12, max: 45 });
    api.note('בקצה המוט משקולת של 5 ק"ג. ההפרעות הקטנות של נושא 2 מטות אותו לצד. המשכך הוא מוט מגנטי שמבזבז מעט מהתנודה בכל הקפה. ההפרש בין שני החצים הכחולים מוגזם מאוד: במציאות הוא קטן בהרבה.');
    api.onState(function (s) { if (s.l != null) l.set(s.l); if (s.damp != null) { damp = s.damp; dc.set(damp); } reset(); if (s.t) { T = s.t; } });
    api.keeps(function () { return T; }, function (v) { T = v; }, true);
    function reset() { T = L.STILL ? 480 : 0; }
    function dI() { return 40 + TIP * l.value * l.value; } function off() { return 1.1e-5 / (3 * Math.pow(N0 / 60, 2) * dI()) / D; }
    function left(t) { return (40 - off()) * Math.exp(damp ? -t / 130 : 0); }      /* how far it still swings to each side, degrees */
    function ang(t) { return off() + left(t) * Math.cos(N0 * Math.sqrt(3 * dI() / (dI() + 90)) * t); }
    L.alive(api, function (dt) { T += dt * 22; if (T > 600) T = 0; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.small(cv) && !cv.low && cv.w > cv.h * 1.2 ? [{ x: 0, y: 0, w: cv.w / 2, h: cv.h }, { x: cv.w / 2, y: 0, w: cv.w / 2, h: cv.h }, true] : L.split(cv, 0.5, 0.58), A = G[0], R = G[1], len = l.value, a = ang(T), q = S.turn([0, 1, 0], a), k, end = damp ? Math.abs(off()) : 40;
      /* m: points to a metre, so that the whole swing has room; the boom begins in the upper part and the Earth lies at the foot */
      var m = Math.min(A.h * 0.66 / (len + 2.2), (A.w - 20) / 2 / (0.65 * len + 1.9)), cam = view(A, { dist: A.h / m / 2 / Math.tan(17 * D), at: [0, 0, A.h * 0.4 / m - len - 0.9], fit: A.w / A.h }), day = document.documentElement.classList.contains('day');
      ctx.clearRect(0, 0, cv.w, cv.h); if (S.hasGL() && !S.ready) ctx.canvas.waits = true;
      L.keep(ctx, 'earth', A, [view.rot.yaw, view.rot.pitch, S.ready, day, len ? 1 : 0], function (p) {
        p.clearRect(A.x, A.y, A.w, A.h); S.stars(p, cam, { a: 0.6 }); S.draw(p, { cam: S.camera(Object.assign({}, cam.o, { near: 2, far: 160 })), items: S.move([S.earthUnder(20, 24, 188, 700)], cam.eye), sun: SUN, shadow: 0, amb: 0.2, cover: 0.8 }); L.fade(p, A, cv.w < 480 ? 14 : 30, 26);
      });
      function low(x, r) { return [-r * Math.sin(x * D), 0, -r * Math.cos(x * D)]; }      /* a point on the circle that an end of the boom goes along */
      var it = S.sat({ wing: 0, hide: { mag: 1 } }), tip = S.apply(q, [0, 0, -0.6 - len]), arc = [], turn = [];
      if (len > 0) it.push({ id: 'boom', m: 'rod', M: S.mat([0, 0, -0.6 - len / 2], null, [0.07 + len * 0.006, 0.07 + len * 0.006, len]), c: '#cfd5de', metal: 0.7, r: 0.35 }, { id: 'tip', m: 'ball', M: S.mat([0, 0, -0.6 - len], null, 0.3 + len * 0.02), c: '#ffcf6b', metal: 0.7, r: 0.3 });
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      S.path(ctx, cam, [[0, 0, -len - 3], [0, 0, A.h / m]], 'rgba(255,255,255,0.4)', 1.2, [5, 5]);
      for (k = -20; k <= 20; k++) { turn.push(low(off() + left(T) * k / 20, len + 0.6)); arc.push(low(a * (k + 20) / 40, (len + 0.6) * 0.5)); }
      if (len > 0) { S.path(ctx, cam, turn, C.you + '88', 1.5, [2, 5]); S.path(ctx, cam, arc, C.you, 2); }
      S.draw(ctx, { cam: cam, items: S.move(it, [0, 0, 0], q), sun: SUN, shine: 0.6, amb: 0.22 });
      /* the Earth pulls the near end a little more than the far end */
      if (len > 0) {
        var c0 = S.apply(q, [0, 0, 0.7]), big = 40 / m, less = 22 / m; S.arrow(ctx, cam, c0, S.add(c0, [0, 0, big]), C.a, 3.5); S.arrow(ctx, cam, tip, S.add(tip, [0, 0, less]), C.a, 3.5);
        if (A.w > 230) { var e0 = cam.at(S.add(c0, [0, 0, big * 0.6])), e1 = cam.at(tip); L.pill(ctx, 'נמשך יותר', e0[0] + 48, e0[1], C.a, { 'in': A, h: 20 }); var sd = e1[0] > A.x + A.w / 2 ? 1 : -1; L.pill(ctx, 'נמשך פחות', e1[0] + 52 * sd, e1[1] - ((sd > 0 ? A.x + A.w - e1[0] : e1[0] - A.x) < 96 ? 25 : 0), C.a, { 'in': A, h: 20 }); }      /* at the end of a swing there is no room beside the ball: above it */
      }
      ctx.restore();
      L.pill(ctx, 'נטייה ' + K.fmt(Math.abs(a), Math.abs(a) < 10 ? 1 : 0) + '°', A.x + A.w - 10, A.y + A.h - 20, C.you, { align: 'right', font: K.LABEL, h: 26, 'in': A });
      var sm = L.small(cv), P = L.graph(ctx, R, { x: [0, 600], y: [-50, 50], xt: R.w < 230 ? [0, 300, 600] : [0, 200, 400, 600], yt: [-40, -20, 0, 20, 40], xn: sm ? null : 'דקות', xu: 'דקות', yn: 'הנטייה מהאנך, מעלות' }, C), all = [], done = []; for (k = 0; k <= 300; k++) { var x = 2 * k, p = [P.X(x), P.Y(ang(x))]; all.push(p); if (x <= T) done.push(p); }
      L.curve(ctx, all, C.muted, 1.2, [3, 4]); L.curve(ctx, done, C.you, 2.5); K.dot(ctx, P.X(T), P.Y(a), 5, C.you);
      say(damp ? 'המשכך הרגיע את התנודה, והלוויין נשאר מוטה בערך <b>' + K.fmt(end, 1) + ' מעלות</b> מהאנך. בלי מנוע ובלי דלק.' : 'הכבידה מחזירה את הלוויין אל האנך, אבל בלי משכך הוא מתנדנד עד <b>40 מעלות</b> לכל צד, בלי סוף.');
    });
  });
})();
