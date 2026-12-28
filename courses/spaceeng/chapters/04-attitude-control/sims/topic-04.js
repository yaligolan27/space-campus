/* Space engineering, chapter 4, topic 4: reaction wheels. A turn from rest to rest, wheels that fill up, four of them against three, and
   the vibration they make. Needs sims/00-scene.js (window.Sat3), sims/00-tools.js (window.Lab) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, D = L.D, SAT = L.SAT, W4 = 4 / Math.sqrt(3);     /* what four tilted wheels give along one axis of the body, in wheels */
  var CAP = W4 * SAT.wheelH, TMAX = W4 * SAT.wheelT;                                                       /* 9.24 N m s and 0.23 N m */
  L.CAP = CAP;

  /* =====================================================================================
     1. Thirty degrees, from rest to rest.
     ===================================================================================== */
  Campus.sim('t4-slew', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), TH = 30, u = 1, run = false, H = 4.1, k = H / 700, DELTA = { pic: 'delta', km: [477, 444], under: [238, 214] };
    var q = api.slider({ label: 'מומנט הגלגלים', min: 0.02, max: 0.23, step: 0.005, value: 0.1, digits: 3, unit: 'נ·מ', onInput: go });
    api.button('לבצע שוב', go);
    var say = L.say(api), view = L.view(api, cv, { yaw: 152, pitch: 24, dist: 10.8, fov: 34, at: [0, 0, 1.95], min: 4 });
    api.note('הלוויין שלנו, 30 מעלות מעמידה לעמידה: חצי זמן מאיצים וחצי בולמים. ארבעת הגלגלים עובדים יחד. ההתקדמות של הלוויין מעל הקרקע לא מצוירת.');
    api.onState(function (s) { if (s.q) q.set(s.q); u = s.u != null ? s.u : 1; run = false; if (s.go) go(); });
    function go() { u = 0; run = !L.STILL; if (!run) u = 1; }
    function calc() { var al = q.value / SAT.I, T = 2 * Math.sqrt(TH * D / al), h = q.value * T / 2; return { T: T, h: h, w: al * T / 2 / D, rpm: h / W4 / SAT.wheelI * 60 / (2 * Math.PI) }; }
    function ang(v) { return TH * (v < 0.5 ? 2 * v * v : 1 - 2 * (1 - v) * (1 - v)); }
    L.alive(api, function (dt) { if (!run) return false; u += dt * 9 / calc().T; if (u >= 1) { u = 1; run = false; } });
    api.onDraw(function () {
      S.shot(DELTA.pic, function () { api.redraw(); }); var ctx = cv.ctx, G = L.split(cv, 0.58, 0.55), A = G[0], R = G[1], sm = L.small(cv), c = calc(), a = -TH / 2 + ang(u), Q = S.turn([1, 0, 0], -a), cam = view(A, { shift: [0, 0.02] });
      ctx.clearRect(0, 0, cv.w, cv.h); ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); S.stars(ctx, cam, { a: 0.6 });
      var items = [S.ground({ pic: DELTA.pic, km: DELTA.km, under: DELTA.under, h: H, scale: k, head: 180, size: 216, square: true })].concat(S.move(S.sat({ wing: 20 }), [0, 0, 0], Q, 0.72));
      S.draw(ctx, { cam: cam, items: items, sun: [0.1, -0.6, -0.75], shine: 0.7, amb: 0.2, shadow: 1.6 });
      function spot(deg) { return cam.at([0, Math.tan(deg * D) * H, H]); }
      var t1 = spot(-TH / 2), t2 = spot(TH / 2), n = spot(a), s0 = cam.at(S.scale(S.apply(Q, [0, 0, 1]), 0.6));
      ctx.strokeStyle = C.you; ctx.lineWidth = 5; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(n[0], n[1]); ctx.stroke(); ctx.globalAlpha = 1; ctx.lineWidth = 1.5; ctx.stroke();
      K.dot(ctx, n[0], n[1], 5, C.you); K.ring(ctx, t1[0], t1[1], 9, C.muted, 2.5); K.ring(ctx, t2[0], t2[1], 9, C.c, 2.5); ctx.restore();
      L.pill(ctx, 'שדה ראשון', t1[0] + (sm ? 14 : 0), t1[1] + 22, C.text, { align: sm ? 'right' : 'center', 'in': A, h: 20 }); L.pill(ctx, 'שדה שני', t2[0] - (sm ? 14 : 0), t2[1] + 22, C.c, { align: sm ? 'left' : 'center', 'in': A, h: 20 });
      L.pill(ctx, K.fmt(u * c.T, 0) + ' שניות', A.x + A.w / 2, A.y + 18, C.you, { font: K.LABEL, h: 26, 'in': A });
      var P = L.graph(ctx, R, { x: [0, 120], y: [0, 6000], xt: [0, 30, 60, 90, 120], yt: [0, 2000, 4000, 6000], xn: sm ? null : 'שניות', xu: 'שניות', yn: 'מהירות כל גלגל, סל"ד' }, C), pts = [], k2, done = [];
      function rp(v) { return c.rpm * (v < 0.5 ? 2 * v : 2 * (1 - v)); }
      for (k2 = 0; k2 <= 60; k2++) { var v = k2 / 60; pts.push([P.X(v * c.T), P.Y(rp(v))]); if (v <= u) done.push([P.X(v * c.T), P.Y(rp(v))]); } done.push([P.X(u * c.T), P.Y(rp(u))]);
      L.area(ctx, done, P.y1, C.you + '2e'); L.curve(ctx, pts, C.muted, 1.5, [4, 4]); L.curve(ctx, done, C.you, 3); K.dot(ctx, P.X(u * c.T), P.Y(rp(u)), 5, C.you);
      K.line(ctx, P.x0, P.Y(6000), P.x1, P.Y(6000), C.d, 1.5, [5, 5]); L.pill(ctx, 'גבול הגלגל', P.x1 - 4, P.Y(6000) + 14, C.d, { align: 'right', h: 20 });
      /* two words side by side only where there is room for both; otherwise the word of this moment */
      if (!sm && P.X(c.T * 0.5) - P.X(0) > 66) { L.pill(ctx, 'מאיצים', P.X(c.T * 0.25), P.Y(c.rpm) - 14, C.muted, { h: 20 }); L.pill(ctx, 'בולמים', P.X(c.T * 0.75), P.Y(c.rpm) - 14, C.muted, { h: 20 }); }
      else if (!sm && u > 0 && u < 1) L.pill(ctx, u < 0.5 ? 'מאיצים' : 'בולמים', P.X(c.T * 0.5), P.Y(c.rpm) - 14, C.muted, { h: 20 });
      say('הסיבוב נמשך <b>' + K.fmt(c.T, 0) + ' שניות</b>. בשיא הלוויין מסתובב ' + K.fmt(c.w, 1) + ' מעלות בשנייה, והגלגלים מחזיקים ' + K.fmt(c.h, 1) + ' ניוטון-מטר-שנייה.');
    });
  });

  /* =====================================================================================
     2. The wheels fill up.
     ===================================================================================== */
  Campus.sim('t4-fill', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), dump = false, spin = 0, SLEW = 2.5, tilt = 0;
    var day = api.slider({ label: 'ימים', min: 0, max: 14, step: 0.1, value: 5, digits: 1, unit: '' });
    var add = api.slider({ label: 'הפרעה ביממה', min: 0.2, max: 3, step: 0.1, value: 1, digits: 1, unit: 'נ·מ·ש' });
    var dt0 = api.toggle({ label: 'לפרוק פעם ביממה', value: false, onChange: function (v) { dump = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 60, pitch: 30, dist: 6.3, fov: 34, at: [0, 0, 0] });
    api.note('ארבעה גלגלים של 4 ניוטון-מטר-שנייה נותנים יחד 9.2 סביב ציר אחד. הקו הגלי: הסיבובים בין מטרות, 2.5 כל אחד, שמתחילים ומסתיימים באפס.');
    api.onState(function (s) { if (s.t != null) day.set(s.t); if (s.a) add.set(s.a); if (s.dump != null) { dump = s.dump; dt0.set(dump); } });
    function base(t) { return dump ? (t - Math.floor(t)) * add.value : add.value * t; }
    function full() { return CAP / add.value; } function room() { return (CAP - SLEW) / add.value; }
    L.alive(api, function (dt) { var b = Math.min(1, base(day.value) / CAP); spin = (spin + dt * (40 + 520 * b)) % 360; tilt = base(day.value) > CAP ? tilt + dt * 9 : 0; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.42, 0.42), A = G[0], R = G[1], sm = L.small(cv), t = day.value, b = base(t), lost = b > CAP, tight = !lost && b + SLEW > CAP, cam = view(A), col = lost ? C.d : tight ? C.b : C.c, hx = lost ? '#ff5a5a' : tight ? '#ff9d4d' : null;
      if (L.STILL) tilt = lost ? 38 : 0;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 }); var glow = {}; if (hx) ['w1', 'w2', 'w3', 'w4'].forEach(function (w) { glow[w] = hx; });
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 0, open: 1, spin: [spin, spin * 1.1, spin * 0.94, spin * 1.05], glow: glow, hide: { tank: 1, tube: 1, battery: 1, computer: 1, tx: 1, gyro: 1, rodx: 1, rody: 1, rodz: 1 } }), [0, 0, 0], S.turn([0.3, 0.8, 0.5], tilt)), sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.24 });
      L.pill(ctx, lost ? 'הגלגלים מלאים, הלוויין מתחיל להסתובב' : K.fmt(Math.round(Math.min(1, b / CAP) * 60) * 100) + ' סל"ד בכל גלגל', A.x + A.w / 2, A.y + A.h - 16, col, { 'in': A, h: 24, font: sm ? K.SMALL : K.LABEL });
      var P = L.graph(ctx, R, { x: [0, 14], y: [0, 6000], xt: [0, 2, 4, 6, 8, 10, 12, 14], yt: [0, 2000, 4000, 6000], xn: sm ? null : 'ימים', xu: 'ימים', yn: 'מהירות הגלגלים, סל"ד' }, C), k, m = 6000 / CAP, lo = [], wig = [];
      for (k = 0; k <= 700; k++) { var T = 14 * k / 700, B = base(T); if (T > t) break; lo.push([P.X(T), P.Y(Math.min(6000, B * m))]); wig.push([P.X(T), P.Y(Math.min(6000, (B + SLEW * Math.abs(Math.sin(T * Math.PI * 6))) * m))]); }
      var yr = P.Y(6000 - SLEW * m); L.rect(ctx, P.x0, P.y0, P.x1 - P.x0, yr - P.y0, C.b + '1c'); K.line(ctx, P.x0, yr, P.x1, yr, C.b, 1.2, [4, 4]); K.line(ctx, P.x0, P.Y(6000), P.x1, P.Y(6000), C.d, 2);
      L.pill(ctx, 'אין מקום לסיבוב של 30°', P.x1 - 4, yr + 13, C.b, { align: 'right', h: 20 });
      L.curve(ctx, wig, 'rgba(190,210,240,0.45)', 1.2); L.curve(ctx, lo, col, 3); K.dot(ctx, P.X(t), P.Y(Math.min(6000, b * m)), 5.5, col);
      say(dump ? 'כל יממה מוציאים את התנע שהצטבר, והגלגלים אף פעם לא מגיעים ליותר מ-<b>' + K.fmt(Math.min(1, add.value / CAP) * 100, 0) + '%</b> מהגבול.' : lost ? 'הגלגלים הגיעו לגבול אחרי ' + K.fmt(full(), 1) + ' ימים. מעכשיו כל הפרעה <b>מסובבת את הלוויין עצמו</b>.' : 'הגלגלים יתמלאו אחרי <b>' + K.fmt(full(), 1) + ' ימים</b>, וכבר אחרי ' + K.fmt(room(), 1) + ' לא יהיה בהם מקום לסיבוב של 30 מעלות.');
    });
  });

  /* =====================================================================================
     3. Three wheels, four wheels, and what is left when one breaks: all the momentum the set can hold, as a solid.
     ===================================================================================== */
  function solid(g) {     /* faces of the sum of the segments -g..g */
    var F = [], i, j, k; for (i = 0; i < g.length; i++) for (j = i + 1; j < g.length; j++) {
      var n = S.cross(g[i], g[j]); if (S.len(n) < 1e-6) continue; n = S.unit(n);
      [1, -1].forEach(function (s) { var c = [0, 0, 0], d = 0; for (k = 0; k < g.length; k++) if (k !== i && k !== j) { var q = S.dot(n, g[k]) * s; if (Math.abs(q) < 1e-9) continue; c = S.add(c, S.scale(g[k], q > 0 ? 1 : -1)); d += Math.abs(q); }
        F.push({ n: S.scale(n, s), d: d, p: [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(function (a) { return S.add(c, S.add(S.scale(g[i], a[0]), S.scale(g[j], a[1]))); }) }); });
    } return F;
  }
  Campus.sim('t4-four', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), set = 'four', spin = 0, SC = 0.235;
    var sc = api.choice({ label: 'הסידור', options: [{ value: 'three', label: 'שלושה, אחד לכל ציר' }, { value: 'four', label: 'ארבעה בפירמידה' }], value: set, onChange: function (v) { set = v; } });
    var br = api.slider({ label: 'גלגלים שנשברו', min: 0, max: 2, step: 1, value: 0, digits: 0, unit: '' });
    var say = L.say(api), view = L.view(api, cv, { yaw: 35, pitch: 24, dist: 8.4, fov: 34, at: [0, 0, 0] });
    api.note('הגוף השקוף הוא כל התנע הזוויתי שמערכת הגלגלים יכולה להחזיק, לכל כיוון, מחושב מהצירים של הגלגלים. כל גלגל נותן עד 4 ניוטון-מטר-שנייה.');
    api.onState(function (s) { if (s.k) { set = s.k; sc.set(set); } br.set(s.b || 0); });
    function axes() { return set === 'four' ? S.WHEELS : [[1, 0, 0], [0, 1, 0], [0, 0, 1]]; }
    L.alive(api, function (dt) { spin = (spin + dt * 200) % 360; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.66, 0.74), A = G[0], R = G[1], cam = view(A), ax = axes(), n = ax.length - br.value, g = ax.slice(0, n).map(function (a) { return S.scale(a, SAT.wheelH); }), F = solid(g), weak = n >= 3 ? Math.min.apply(null, F.map(function (f) { return f.d; })) : 0, sm = L.small(cv);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 });
      var eye = cam.eye || null; F.forEach(function (f) { f.q = f.p.map(function (p) { return cam.at(S.scale(p, SC)); }); f.z = f.q.reduce(function (s, q) { return s + q[2]; }, 0) / 4; });
      F.sort(function (a, b) { return b.z - a.z; }); var mid = cam.at([0, 0, 0])[2], col = n >= 3 ? '110,190,255' : '255,120,120';
      function face(f) { ctx.beginPath(); f.q.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = 'rgba(' + col + ',' + (f.z < mid ? 0.13 : 0.2) + ')'; ctx.fill(); ctx.strokeStyle = 'rgba(' + col + ',0.75)'; ctx.lineWidth = 1.4; ctx.stroke(); }
      F.filter(function (f) { return f.z >= mid; }).forEach(face);
      /* the wheels themselves */
      var items = []; ax.forEach(function (a, i) {
        var dead = i >= n, p = S.scale(a, set === 'four' ? 0.62 : 0.55), q = S.toZ(a), w = S.mul(q, S.turn([0, 0, 1], dead ? 0 : spin * (1 + i * 0.03)));
        items.push({ id: 'w', m: 'rod', M: S.mat(p, w, [0.26, 0.26, 0.07]), k: 5, rep: [8, 1], c: dead ? '#6d3535' : '#e6d3a6', metal: 0.6, r: 0.35, sz: [0.26, 0.26, 0.07] }, { id: 'r', m: 'ring', M: S.mat(p, q, [0.26, 0.26, 0.7]), c: dead ? '#a04545' : '#ffcf6b', metal: 0.6, r: 0.3 });
      });
      items.push({ id: 'c', m: 'ball', M: S.mat([0, 0, 0], null, [0.12, 0.12, 0.12]), c: '#9aa3b0', metal: 0.6, r: 0.35 });
      S.draw(ctx, { cam: cam, items: items, sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.35 });
      F.filter(function (f) { return f.z < mid; }).forEach(face);
      if (n < 3) { var w = S.unit(S.cross(ax[0], ax[1])); if (w[2] < 0) w = S.scale(w, -1); S.path(ctx, cam, [S.scale(w, -2), S.scale(w, 2)], C.d, 2.5, [6, 5]); var e = cam.at(S.scale(w, -2)); L.pill(ctx, 'סביב הציר הזה אין שליטה', e[0], e[1] - 12, C.d, { 'in': A }); }
      var x = R.x + 16, W = R.w - 32, y = R.y + (G[2] ? 14 : R.h * 0.26), st = G[2] ? 32 : R.h * 0.24;
      L.meter(ctx, x, y, W, 'גלגלים שעובדים', K.fmt(n) + ' מתוך ' + K.fmt(ax.length), n / 4, C.you, C); L.meter(ctx, x, y + st, W, sm ? 'בכיוון החלש ביותר' : 'תנע בכיוון החלש', K.fmt(weak, 1), weak / 8, n >= 3 ? C.a : C.d, C);
      say(n >= 3 ? 'עם ' + K.fmt(n) + ' גלגלים אפשר לסובב סביב כל ציר. בכיוון החלש ביותר יש מקום ל-<b>' + K.fmt(weak, 1) + ' ניוטון-מטר-שנייה</b>.' : 'נשארו שני גלגלים, וכל התנע שלהם נמצא במישור אחד. <b>סביב הציר השלישי אין שליטה</b>.');
    });
  });

  /* =====================================================================================
     4. A wheel is never perfectly balanced: what its shaking does to a picture.
     ===================================================================================== */
  Campus.sim('t4-jitter', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), soft = false, FN = 62, Z = 0.006, UM = 1.05e-7, ARM = 0.3, PXM = 5, buf = null, small = null, last = '';
    var w = api.slider({ label: 'מהירות הגלגל', min: 0, max: 6000, step: 20, value: 3720, digits: 0, unit: 'סל"ד' });
    var tg = api.toggle({ label: 'קפיצים מתחת לגלגלים', value: false, onChange: function (v) { soft = v; } });
    var say = L.say(api);
    api.note('חוסר איזון של גרם-מילימטר אחד בגלגל, וחלק במצלמה שרוטט בעצמו ב-62 פעמים בשנייה. התמונה בפיקסלים של 5 מטר, והתנודה עליה בגודל האמיתי.');
    api.onState(function (s) { if (s.w != null) w.set(s.w); if (s.soft != null) { soft = s.soft; tg.set(soft); } });
    function shake(rpm) {     /* metres on the ground, to each side */
      var f = rpm / 60, r = f / FN, H = 1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(2 * Z * r, 2)), x = UM * r * r * H, i = f / 9; if (soft) x *= 1 / Math.sqrt(Math.pow(1 - i * i, 2) + Math.pow(0.5 * i, 2)); return x / ARM * SAT.h * 1000;
    }
    function shot(A, mpp, amp) {
      var W = Math.ceil(A.w * mpp / PXM) + 1, H = Math.ceil(A.h * mpp / PXM) + 1, m = 14, k; if (!buf) { buf = document.createElement('canvas'); small = document.createElement('canvas'); }
      buf.width = (W + 2 * m) * 2; buf.height = (H + 2 * m) * 2; var b = buf.getContext('2d'); L.ground(b, { x: 0, y: 0, w: buf.width, h: buf.height }, 0, 0, PXM / 2, function () { last = ''; api.redraw(); });
      small.width = W; small.height = H; var s = small.getContext('2d'), N = amp < 0.4 ? 1 : 17; for (k = 0; k < N; k++) { var d = N === 1 ? 0 : amp * Math.sin(2 * Math.PI * k / N) / PXM; s.globalAlpha = 1 / (k + 1); s.drawImage(buf, (m - d) * 2, (m - d * 0.55) * 2, W * 2, H * 2, 0, 0, W, H); }
    }
    var O = { x: [0, 6000], y: [0.05, 60], ylog: true, xt: [0, 2000, 4000, 6000], yt: [0.1, 1, 10], fy: function (v) { return K.fmt(v, v < 1 ? 1 : 0); }, xn: 'סיבובים בדקה', yn: 'רעד על הקרקע, מטר' };
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.54, 0.54), A = G[0], R = G[1], sm = L.small(cv), a = shake(w.value), mpp = sm ? 1.25 : 1.1, key = [A.w, A.h, a.toFixed(2)].join(); ctx.clearRect(0, 0, cv.w, cv.h);
      if (key !== last) { shot(A, mpp, a); last = key; } ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); ctx.imageSmoothingEnabled = false; ctx.drawImage(small, A.x, A.y, small.width * PXM / mpp, small.height * PXM / mpp); ctx.restore();
      var bad = a > 2.5; L.pill(ctx, bad ? 'מרוח: ' + K.fmt(a / PXM * 2, 1) + ' פיקסלים' : 'חד', A.x + A.w / 2, A.y + A.h - 18, bad ? C.d : C.c, { font: K.LABEL, h: 26, 'in': A }); L.bar(ctx, A.x + 12, A.y + 34, mpp, 70, '#fff');
      var P = L.graph(ctx, R, O, C), pts = [], k; for (k = 1; k <= 400; k++) { var x = 6000 * k / 400; pts.push(P.at(x, shake(x))); }
      var yb = P.Y(2.5); L.rect(ctx, P.x0, P.y0, P.x1 - P.x0, yb - P.y0, C.d + '14'); K.line(ctx, P.x0, yb, P.x1, yb, C.d, 1.2, [4, 4]); L.pill(ctx, 'פיקסל אחד', P.x0 + 6, yb - 12, C.d, { align: 'left', h: 19 });
      L.curve(ctx, pts, C.a, 2.5); K.line(ctx, P.X(w.value), P.y0, P.X(w.value), P.y1, C.you, 1.2, [3, 4]); K.dot(ctx, P.X(w.value), P.Y(a), 6, C.you);
      say(!w.value ? 'הגלגל עומד, ולכן הוא <b>לא מנער</b> את הלוויין.' : 'ב-' + K.fmt(w.value) + ' סיבובים בדקה הגלגל מנער ' + (w.value < 60 ? 'פחות מפעם אחת' : K.fmt(w.value / 60, 0) + ' פעמים') + ' בשנייה, וקו הראייה רועד <b>' + (a < 0.05 ? 'פחות מ-0.1' : L.num(a)) + ' מטר</b> לכל צד על הקרקע.');
    });
  });
})();
