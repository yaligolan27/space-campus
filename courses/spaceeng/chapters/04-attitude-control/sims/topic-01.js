/* Space engineering, chapter 4, topic 1: where the satellite points, and how exactly. A push through the middle or beside it, the three
   turns over real ground, what a small angle does on the ground, a photograph smeared by a slow turn, and two directions at once.
   Needs sims/00-scene.js (window.Sat3), sims/00-tools.js (window.Lab) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, D = L.D, SAT = L.SAT;

  /* =====================================================================================
     1. The same push through the middle, beside it, and as an opposite pair.
     ===================================================================================== */
  Campus.sim('t1-push', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), at = 'side', t = 60, run = false, END = 60, F = 1, ARM = 0.38;
    var pc = api.choice({ label: 'איפה דוחפים', options: [{ value: 'mid', label: 'דרך המרכז' }, { value: 'side', label: 'מהצד' }, { value: 'pair', label: 'זוג הפוך' }], value: at, onChange: function (v) { at = v; go(); } });
    var b = api.slider({ label: 'כמה זמן דוחפים', min: 1, max: 10, step: 1, value: 10, digits: 0, unit: 'שניות', onInput: function () { go(); } });
    api.button('לדחוף', function () { go(); });
    var say = L.say(api), view = L.view(api, cv, { yaw: 104, pitch: 46, dist: 9.6, fov: 34, at: [0.7, 0, 0.2] });
    api.note('הכוח בכל מצב הוא ניוטון אחד, בערך המשקל של תפוח. הרשת מסמנת מטר, והזמן מואץ. ב"זוג הפוך" הוספנו נחיר בחזית.');
    api.onState(function (s) { if (s.at) { at = s.at; pc.set(at); } if (s.b) b.set(s.b); if (s.go) go(); else { run = false; t = s.t == null ? END : s.t; } });
    api.keeps(function () { return [t, run]; }, function (v) { t = v[0]; run = v[1]; }, true);
    function go() { t = 0; run = !L.STILL; if (!run) t = END; }
    /* place and angle t seconds after the push began */
    function pos(T) {
      var tb = b.value, a = at === 'pair' ? 0 : F / SAT.m, al = at === 'mid' ? 0 : F * ARM / SAT.I / D, u = Math.min(T, tb), w = Math.max(0, T - tb);
      return { x: a * u * u / 2 + a * tb * w, q: al * u * u / 2 + al * tb * w, v: a * u, w: al * u };
    }
    L.alive(api, function (dt) { if (!run) return false; t += dt * (t < b.value ? 4 : 11); if (t >= END) { t = END; run = false; } });
    api.onDraw(function () {
      var ctx = cv.ctx, p = pos(t), on = t < b.value, sm = L.small(cv), cam = view(L.all(cv), sm ? { dist: 9 } : {}), k, e = pos(END);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.7 });
      for (k = -2; k <= 4; k++) S.path(ctx, cam, [[k, -2, 0.75], [k, 2, 0.75]], 'rgba(140,170,215,0.16)', 1);
      for (k = -2; k <= 2; k++) S.path(ctx, cam, [[-2, k, 0.75], [4, k, 0.75]], 'rgba(140,170,215,0.16)', 1);
      /* where it began */
      [[[-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0], [-0.5, -0.5, 0]], [[-0.4, 0.74, 0], [-0.4, 2, 0], [0.4, 2, 0], [0.4, 0.74, 0], [-0.4, 0.74, 0]], [[-0.4, -0.74, 0], [-0.4, -2, 0], [0.4, -2, 0], [0.4, -0.74, 0], [-0.4, -0.74, 0]]].forEach(function (g) { S.path(ctx, cam, g, 'rgba(190,210,240,0.42)', 1.3, [4, 4]); });
      var q = S.turn([0, 0, 1], -p.q), o = [p.x, 0, 0], fire = {}, extra = [];
      if (on) { if (at === 'mid') fire = { t1: 0.7, t2: 0.7, t3: 0.7, t4: 0.7 }; else fire = { t1: 1, t2: 1 }; }
      if (at === 'pair') [1, -1].forEach(function (z) {
        extra.push({ id: 'thr', m: 'bell', M: S.mat([0.53, -0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.045, 0.045, 0.1]), c: '#8d7f74', metal: 0.85, r: 0.35 });
        if (on) extra.push({ id: 'plume', m: 'cone', M: S.mat([0.62, -0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.16, 0.16, 0.9]), k: 7, c: '#7fb6ff', a: 0.55 });
      });
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 28, fire: fire }).concat(extra), o, q), sun: [0.2, 0.62, -0.75], shine: 0.5, amb: 0.2, around: o });
      /* the path of the middle */
      if (p.x > 0.02) S.arrow(ctx, cam, [0, 0, 0], [p.x, 0, 0], C.c, 3);
      var c0 = cam.at(o); K.dot(ctx, c0[0], c0[1], 5, C.c); K.ring(ctx, c0[0], c0[1], 5, '#ffffff', 1.5);
      if (on || t === 0) {
        var W = function (v) { return S.add(S.apply(q, v), o); }, A = function (y, d) { S.arrow(ctx, cam, W([-0.52 * d - 0.95 * d, y, 0]), W([-0.6 * d, y, 0]), C.b, 4); };
        if (at === 'mid') A(0, 1); else A(0.38, 1); if (at === 'pair') A(-0.38, -1);
      }
      if (!sm) S.tag(ctx, 'מרכז המסה', c0[0], c0[1] - 62, C.c, { from: [c0[0], c0[1] - 6], box: [4, 4, cv.w - 4, cv.h - 4] });
      var R = L.all(cv), y = 20, f = sm ? K.SMALL : K.LABEL;
      L.pill(ctx, on ? 'הנחיר פועל: שנייה ' + K.fmt(t, 0) : 'שנייה ' + K.fmt(t, 0) + ', הנחיר כבוי', cv.w - 12, y, on ? C.b : C.muted, { align: 'right', font: f, h: 24, 'in': R });
      L.pill(ctx, 'המרכז זז ' + K.fmt(p.v * 100, 1) + ' ס"מ בשנייה', cv.w - 12, y + 29, C.c, { align: 'right', font: f, h: 24, 'in': R });
      L.pill(ctx, 'מסתובב ' + K.fmt(p.w, 1) + '° בשנייה', cv.w - 12, y + 58, C.you, { align: 'right', font: f, h: 24, 'in': R });
      say(at === 'mid' ? 'דקה אחרי תחילת הדחיפה המרכז זז <b>' + K.fmt(e.x, 1) + ' מטר</b>, והלוויין לא הסתובב בכלל.' : at === 'side' ? 'דקה אחרי תחילת הדחיפה המרכז זז <b>' + K.fmt(e.x, 1) + ' מטר</b>, בדיוק כמו בדחיפה דרך המרכז, והלוויין גם הסתובב <b>' + K.fmt(e.q, 0) + '°</b>.' : 'שני כוחות הפוכים מבטלים זה את זה, ולכן המרכז לא זז. הלוויין הסתובב <b>' + K.fmt(e.q, 0) + '°</b> בדקה.');
    });
  });

  /* =====================================================================================
     2. Roll, pitch and yaw over the Nile delta. The angles are true; the satellite is drawn far too big.
     ===================================================================================== */
  var DELTA = { pic: 'delta', km: [477, 444], under: [257.7, 222.4] }, TGT = [-60.0, -127.9];     /* the Fayoum oasis, km east and north of the point below the satellite */
  Campus.sim('t1-axes', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), H = 4.1, k = H / 700, FOV = 30 / 700;     /* half the width of the picture on the ground: 30 km of 700 */
    var hot = null;
    var r = api.slider({ label: 'גלגול', min: -20, max: 20, step: 0.2, value: 0, digits: 1, unit: '°', onInput: function () { hot = 'x'; } });
    var p = api.slider({ label: 'עלרוד', min: -20, max: 20, step: 0.2, value: 0, digits: 1, unit: '°', onInput: function () { hot = 'y'; } });
    var y = api.slider({ label: 'סבסוב', min: -90, max: 90, step: 1, value: 0, digits: 0, unit: '°', onInput: function () { hot = 'z'; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 150, pitch: 27, dist: 10.6, fov: 34, at: [0, 0, 1.95], min: 4 });
    api.note('הקרקע היא תמונת לוויין אמיתית של דלתת הנילוס, והזוויות אמיתיות. הלוויין עצמו מצויר גדול פי עשרות אלפים. הוא טס דרומה.');
    api.onState(function (s) { r.set(s.r || 0); p.set(s.p || 0); y.set(s.y || 0); hot = s.hot || null; });
    api.keeps(function () { return hot; }, function (v) { hot = v; });
    /* yaw first, then pitch, then roll about the axes of the body. A plus: to the right, forward, clockwise */
    function att() { return S.mul(S.turn([0, 0, 1], y.value), S.mul(S.turn([0, 1, 0], p.value), S.turn([1, 0, 0], -r.value))); }
    /* where a line of sight meets the ground: km forward and right */
    function hit(q, v) { v = S.apply(q, v); return v[2] < 0.05 ? null : [v[0] / v[2] * 700, v[1] / v[2] * 700]; }
    /* flying south: forward = south, right = west */
    function toMap(g) { return [-g[1], -g[0]]; }
    api.onDraw(function () {
      var ctx = cv.ctx, q = att(), sm = L.small(cv), cam = view(L.all(cv), { shift: [sm ? 0.12 : 0.1, 0.02] }), mid = hit(q, [0, 0, 1]), cor = [[1, -1], [1, 1], [-1, 1], [-1, -1]].map(function (a) { return hit(q, [a[0] * FOV, a[1] * FOV, 1]); });
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      function G(g) { return [g[0] * k, g[1] * k, H]; }
      var items = [S.ground({ pic: DELTA.pic, km: DELTA.km, under: DELTA.under, h: H, scale: k, head: 180, size: 216, square: true })];
      items = items.concat(S.move(S.sat({ wing: 20 }), [0, 0, 0], q, 0.72));
      S.draw(ctx, { cam: cam, items: items, sun: [0.1, -0.6, -0.75], shine: 0.7, amb: 0.2, shadow: 1.6 });
      /* the beam and the picture on the ground */
      var e0 = S.scale(S.apply(q, [0, 0, 1]), 0.6), pts = cor.map(function (g) { return cam.at(G(g)); }), s0 = cam.at(e0);
      ctx.save(); ctx.fillStyle = 'rgba(255,210,110,0.13)'; pts.forEach(function (a, i) { var b = pts[(i + 1) % 4]; ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill(); });
      ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach(function (a, i) { if (i) ctx.lineTo(a[0], a[1]); else ctx.moveTo(a[0], a[1]); }); ctx.closePath(); ctx.stroke(); ctx.restore();
      var nad = cam.at(G([0, 0])), tg = cam.at(G([-TGT[1], -TGT[0]])); K.line(ctx, nad[0] - 5, nad[1], nad[0] + 5, nad[1], '#fff', 1.5); K.line(ctx, nad[0], nad[1] - 5, nad[0], nad[1] + 5, '#fff', 1.5);
      K.ring(ctx, tg[0], tg[1], 9, C.c, 2.5);
      /* the three axes, from the middle of the body */
      [['x', [1, 0, 0], C.a, 'גלגול'], ['y', [0, 1, 0], C.c, 'עלרוד'], ['z', [0, 0, 1], C.d, 'סבסוב']].forEach(function (a) {
        var on = hot === a[0], n = S.apply(q, a[1]), far = a[0] === 'y' ? 1.65 : a[0] === 'z' ? 1.25 : 1.35, c = S.scale(n, a[0] === 'z' ? -far : far), w = on ? 3.5 : 2;
        S.path(ctx, cam, [S.scale(n, a[0] === 'z' ? -0.4 : 0.35), c], a[2], w); var e = cam.at(c); L.ring3(ctx, cam, S.scale(c, 0.9), S.scale(n, a[0] === 'x' ? -1 : 1), 0.2, 20, 310, a[2], on ? 3.5 : 2, true);
        if (e && (!sm || on || !hot)) S.tag(ctx, a[3], e[0] + (a[0] === 'y' ? cv.low ? 40 : 16 : !cv.low ? 0 : a[0] === 'z' ? -34 : 30), e[1] - (a[0] === 'y' ? cv.low ? -3 : 24 : cv.low && a[0] === 'z' ? -2 : 18), a[2], { box: [3, 3, cv.w - 3, cv.h - 3], h: 20 });
      });
      /* what the camera sees */
      var pw = sm ? Math.min(118, cv.w * 0.31) : Math.min(230, cv.w * 0.27), px = 12, py = sm ? 12 : 16, im = S.shot(DELTA.pic, function () { api.redraw(); });
      L.rect(ctx, px, py, pw, pw, '#1a2c3f');
      if (im) {
        /* top of the picture = forward; three corners of the ground decide how the photograph is laid */
        var M = cor.map(function (g) { g = toMap(g); return [(DELTA.under[0] + g[0]) / DELTA.km[0] * im.width, (DELTA.under[1] - g[1]) / DELTA.km[1] * im.height]; }), A = M[0], B = M[1], Z = M[3];
        var ux = (B[0] - A[0]) / pw, uy = (B[1] - A[1]) / pw, vx = (Z[0] - A[0]) / pw, vy = (Z[1] - A[1]) / pw, de = ux * vy - uy * vx;
        ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, pw); ctx.clip(); ctx.translate(px, py); ctx.transform(vy / de, -uy / de, -vx / de, ux / de, 0, 0); ctx.translate(-A[0], -A[1]); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, 0, 0); ctx.restore();
      }
      L.rect(ctx, px, py, pw, pw, null, C.you); K.line(ctx, px + pw / 2 - 7, py + pw / 2, px + pw / 2 + 7, py + pw / 2, C.you, 1.5); K.line(ctx, px + pw / 2, py + pw / 2 - 7, px + pw / 2, py + pw / 2 + 7, C.you, 1.5);
      L.pill(ctx, sm ? 'המצלמה רואה' : 'מה שהמצלמה רואה: 60 ק"מ', px + pw / 2, py + pw + 14, C.you, { h: 20 });
      var m = toMap(mid), d = Math.hypot(m[0] - TGT[0], m[1] - TGT[1]);
      S.tag(ctx, 'נווה המדבר', tg[0] + (cv.low ? 66 : sm ? 0 : 74), tg[1] + (cv.low ? 4 : 26), C.c, { from: tg, box: [4, 4, cv.w - 4, cv.h - 4], h: 20 });
      L.pill(ctx, 'המרחק מנווה המדבר: ' + K.fmt(d, 0) + ' ק"מ', cv.w - 10, cv.h - 18, d <= 3 ? C.c : C.text, { align: 'right' });
      say('מרכז התמונה נמצא <b>' + K.fmt(d, 0) + ' ק"מ</b> מנווה המדבר, ' + (Math.hypot(mid[0], mid[1]) < 0.5 ? 'בדיוק מתחת ללוויין' : 'ו-' + K.fmt(Math.hypot(mid[0], mid[1]), 0) + ' ק"מ מהנקודה שמתחת ללוויין') + '. התמונה מסובבת ב-' + K.fmt(Math.abs(y.value), 0) + '°.');
    });
  });

  /* =====================================================================================
     3. A small angle, seen from 700 km. Real pictures of one farm, from 60 km down to 100 metres.
     ===================================================================================== */
  Campus.sim('t1-error', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), alt = 'low', HT = { low: 700, geo: 35786 }, now = null;
    var a = L.log(api, { label: 'הטעות בכיוון', min: 0.0005, max: 4, value: 0.05, unit: '°', format: function (v) { return K.fmt(v, v >= 1 ? 1 : v >= 0.1 ? 2 : v >= 0.01 ? 3 : 4); } });
    var hc = api.choice({ label: 'גובה הלוויין', options: [{ value: 'low', label: '700 ק"מ' }, { value: 'geo', label: '35,786 ק"מ' }], value: alt, onChange: function (v) { alt = v; } });
    var say = L.say(api);
    api.note('שני הקווים שיוצאים מהלוויין הם קו הראייה הרצוי וקו הראייה האמיתי, בזווית אמיתית. התמונות אמיתיות: חווה בקנזס, מהלוויין Sentinel-2 וממטוס צילום. התמונה מתקרבת ומתרחקת לפי גודל הטעות.');
    api.onState(function (s) { if (s.a) a.set(s.a); if (s.h) { alt = s.h; hc.set(alt); } });
    function miss() { return L.onGround(a.value, HT[alt]); }
    /* metres across the picture so that both marks fit, and no more than the pictures have */
    function wide() { return K.clamp(miss() * 2.9, 170, Math.min(56000, 38500 * (cv.w * 0.78) / cv.h)); }
    L.alive(api, function (dt) { var w = wide(); if (now == null) now = w; if (Math.abs(Math.log(now / w)) < 0.004) { if (now === w) return false; now = w; return; } now = now * Math.pow(w / now, 1 - Math.exp(-dt * 5)); });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), sw = sm ? 74 : cv.w * 0.24, m = miss(), g = { x: sw, y: 0, w: cv.w - sw, h: cv.h }; if (now == null || L.STILL) now = wide(); var mpp = now / g.w;
      ctx.clearRect(0, 0, cv.w, cv.h);
      /* the ground: the farm on the left third, the miss to the right of it */
      var ce = Math.min(m, now * 0.36) / 2; ce = Math.min(ce, 29500 - L.FARM.at[0] - now / 2); var X = function (e) { return g.x + g.w / 2 + (e - ce) / mpp; }, cy = g.y + g.h * 0.5;
      L.ground(ctx, g, ce, 0, mpp, function () { api.redraw(); });
      var tx = X(0), mx = X(m), off = mx > cv.w - 8;
      K.ring(ctx, tx, cy, 11, '#ffffff', 2.5); K.dot(ctx, tx, cy, 2.5, '#ffffff'); L.pill(ctx, 'לשם כיוונו', tx, cy - 28, '#ffffff', { 'in': g });
      if (!off) { if (mx - tx > 30) K.arrow(ctx, tx + 13, cy, mx - 13, cy, C.you, 2.5); K.ring(ctx, mx, cy, 11, C.you, 2.5); K.dot(ctx, mx, cy, 2.5, C.you); if (mx - tx > (sm ? 60 : 90)) L.pill(ctx, 'לשם המצלמה פונה', mx, cy + 28, C.you, { 'in': g }); }
      else { K.arrow(ctx, tx + 13, cy, cv.w - 14, cy, C.you, 3); L.pill(ctx, 'מחוץ לתמונה, ' + L.metres(m) + ' מכאן', cv.w - 12, cy + 28, C.you, { align: 'right', 'in': g }); }
      L.bar(ctx, g.x + 16, g.y + g.h - 16, mpp, sm ? 70 : 110, '#ffffff');
      L.pill(ctx, 'הטעות על הקרקע: ' + L.metres(m), cv.w - 12, 20, C.you, { align: 'right', font: sm ? K.LABEL : K.LABEL, h: 26, 'in': g });
      /* the angle as it really is. On a page that is read it stands on the page itself, beside the photograph; elsewhere on a dark column that is one picture with it */
      if (!L.read()) { L.rect(ctx, 0, 0, sw, cv.h, '#070d18'); Campus.scene(ctx, 0, 0, cv.w, cv.h); } var top = sm ? 44 : 62, bot = cv.h - (sm ? 42 : 40), x0 = sw * (sm ? 0.3 : 0.38), dx = Math.tan(a.value * D) * (bot - top);
      S.draw(ctx, { cam: S.orbitCam({ x: 0, y: 0, w: sw, h: top * 1.35, dist: sm ? 5.6 : 6.6, yaw: 40, pitch: 16, fov: 34 }), items: S.sat({ wing: 10 }), sun: [0.5, 0.5, -0.7], shine: 0.5, shadow: 0 });
      K.line(ctx, x0, top, x0 + dx, bot, C.you, 2); K.line(ctx, x0, top, x0, bot, '#ffffff', 1.5); K.line(ctx, 8, bot, sw - 8, bot, C.muted, 2);
      (sm ? [K.fmt(HT[alt]), 'ק"מ'] : [K.fmt(HT[alt]) + ' ק"מ']).forEach(function (w, i) { K.text(ctx, w, sm ? sw - 6 : sw - 10, (top + bot) / 2 + i * 15, C.muted, K.SMALL, 'right', true); }); K.text(ctx, a.value < 0.6 ? 'שני קווים,' : 'הטעות', sw / 2, bot + 12, C.muted, K.SMALL, 'center', true); if (a.value < 0.6) K.text(ctx, 'נראים כאחד', sw / 2, bot + 27, C.muted, K.SMALL, 'center', true);
      say('טעות של ' + K.fmt(a.value, a.value >= 1 ? 1 : a.value >= 0.1 ? 2 : a.value >= 0.01 ? 3 : 4) + '° מגובה ' + K.fmt(HT[alt]) + ' ק"מ היא <b>' + L.metres(m) + '</b> על הקרקע, ' + (m / 5 >= 1 ? K.fmt(m / 5, m < 50 ? 1 : 0) + ' פיקסלים של 5 מטר' : 'פחות מפיקסל אחד') + (m > 60000 ? ', פי ' + K.fmt(m / 60000, m < 6e5 ? 1 : 0) + ' מרוחב התמונה.' : ' ו-' + K.fmt(m / 600, m < 600 ? 2 : m < 6000 ? 1 : 0) + '% מרוחב התמונה.'));
    });
  });

  /* =====================================================================================
     4. Steady while the shutter is open: a real photograph smeared by a turn.
     ===================================================================================== */
  Campus.sim('t1-smear', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), big = document.createElement('canvas'), fine = document.createElement('canvas'), key = '';
    var w = L.log(api, { label: 'קצב הסיבוב', min: 0.001, max: 1, value: 0.01, unit: 'לשנייה', format: function (v) { return K.fmt(v, v >= 0.1 ? 2 : 3) + '°'; } });
    var ms = api.slider({ label: 'זמן החשיפה', min: 2, max: 60, step: 1, value: 24, digits: 0, unit: 'אלפיות שנייה' });
    var say = L.say(api);
    api.note('צילום אוויר אמיתי של חווה, מוקטן לפיקסלים של 5 מטר, כמו שהלוויין שלנו רואה. המריחה מחושבת לפי הסיבוב והחשיפה שבחרתם.');
    api.onState(function (s) { if (s.w) w.set(s.w); if (s.ms) ms.set(s.ms); });
    function smear() { return Math.tan(w.value * D) * 700000 * ms.value / 1000; }
    /* the picture at 5 m to a pixel, then the same picture averaged along the turn */
    function make(im, m) {
      var nk = m.toFixed(2); if (key === nk) return; key = nk; var N = 240, Q = 160, z = 4, k, n;
      if (!fine.width || fine.width !== N) { fine.width = N; fine.height = Q; }
      var f = fine.getContext('2d'); f.imageSmoothingQuality = 'high'; f.drawImage(im, 0, 0, N, Q); big.width = (N - 20) * z; big.height = Q * z;
      var g = big.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; n = K.clamp(Math.ceil(m / 5 * z), 1, 90);
      for (k = 0; k < n; k++) { g.globalAlpha = 1 / (k + 1); g.drawImage(fine, (-10 + (n > 1 ? (k / (n - 1) - 0.5) : 0) * Math.min(m / 5, 60)) * z, 0, N * z, Q * z); }
      g.globalAlpha = 1;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, im = S.shot('farm-1km', function () { api.redraw(); }), m = smear(), px = m / 5, sm = L.small(cv), ok = px <= 1; ctx.clearRect(0, 0, cv.w, cv.h); L.rect(ctx, 0, 0, cv.w, cv.h, '#2c4a2c');
      if (im) { make(im, m); var s = Math.max(cv.w / big.width, cv.h / big.height); ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(big, (cv.w - big.width * s) * 0.72, (cv.h - big.height * s) * 0.4, big.width * s, big.height * s); ctx.restore(); }
      var mpp = 5 / 4 / Math.max(cv.w / 880, cv.h / 640);
      L.bar(ctx, 16, cv.h - 16, mpp, sm ? 80 : 120, '#ffffff');
      L.pill(ctx, 'התמונה נמרחה על ' + (m < 10 ? K.fmt(m, 1) + ' מטר' : L.metres(m)), cv.w - 12, 20, ok ? C.c : C.b, { align: 'right', font: K.LABEL, h: 26 });
      var many = px < 0.1 ? 'פחות מעשירית פיקסל' : Math.abs(px - 1) < 0.05 ? 'פיקסל אחד' : K.fmt(px, px < 10 ? 1 : 0) + ' פיקסלים'; L.pill(ctx, many, cv.w - 12, 50, ok ? C.c : C.b, { align: 'right', font: K.LABEL, h: 26 });
      say('בזמן החשיפה קו הראייה זז <b>' + (m < 10 ? K.fmt(m, 1) + ' מטר' : L.metres(m)) + '</b>, שהם ' + many + '. ' + (ok ? 'התמונה חדה.' : 'כל פרט קטן מזה נמחק.'));
    });
  });

  /* =====================================================================================
     5. Once around the Earth: the body turns with the orbit and the wings turn back.
     ===================================================================================== */
  Campus.sim('t1-orbit', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), mode = 'both', B = 22.5, T = 98.6, held = false, told = false, SUN = S.unit([-Math.cos(B * D), Math.sin(B * D), 0]);
    var mc = api.choice({ label: 'מה מסתובב', options: [{ value: 'none', label: 'שום דבר' }, { value: 'body', label: 'רק הגוף' }, { value: 'both', label: 'הגוף והכנפיים' }], value: mode, onChange: function (v) { mode = v; if (told) return; m.roll(L.STILL ? 25 : 0); held = false; } });      /* a hand that chooses starts the orbit again; where motion is turned off a quarter of it has passed */
    var m = api.slider({ label: 'דקות מתחילת ההקפה', min: 0, max: 98, step: 0.5, value: 86, digits: 0, unit: 'דקות', onInput: function () { held = true; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 112, pitch: 25, dist: 13.9, fov: 35, at: [0, 0, 0] });
    api.note('השמש משמאל. הלוויין והמרחק ממנו מוגזמים מאוד: באמת הוא טס 700 ק"מ מעל כדור שרדיוסו 6,371 ק"מ.');
    api.onState(function (s) { told = true; if (s.m) { mode = s.m; mc.set(mode); } told = false; held = s.t != null; if (held) m.set(s.t); });
    api.keeps(function () { return held; }, function (v) { held = v; });      /* opened on the whole screen it goes on running, or goes on standing */
    L.alive(api, function (dt) { if (held) return false; m.roll((m.value + dt * 7) % 98); });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), u = m.value / T * 360, r = 3.35, R = 2.15, A = { x: 0, y: 0, w: cv.w, h: cv.h - 36 }, tall = A.w < A.h * 1.2, cam = view(A, { dist: tall ? 15.4 : 13.9, shift: [tall ? 0.08 : 0.05, 0.01] }), pos = function (a) { return [r * Math.sin(a * D), 0, -r * Math.cos(a * D)]; }, p = pos(u);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.8 });
      /* the Sun, on the side from which its light comes, in the corner that the satellite does not reach */
      var sx = 36, sy = A.h - 46, gl = ctx.createRadialGradient(sx, sy, 5, sx, sy, 30); gl.addColorStop(0, C.you); gl.addColorStop(0.35, C.you + '77'); gl.addColorStop(1, C.you + '00');
      ctx.save(); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(sx, sy, 30, 0, 7); ctx.fill(); ctx.restore(); K.dot(ctx, sx, sy, 10, C.you); K.text(ctx, 'השמש', sx, A.h - 10, C.you, K.SMALL, 'center', true);
      var body = mode === 'none' ? 0 : -u, wing = mode === 'body' ? 90 - 270 + 0 : 90 - body, q = S.turn([0, 1, 0], body); if (mode === 'body') wing = 90 + 270;       /* the wings stand as they faced the Sun at the noon side of the orbit */
      /* the shadow of the Earth, drawn as a dark tube away from the Sun, and where the orbit is inside it */
      var away = S.scale(SUN, -1), al = S.dot(p, away), dark = al > 0 && S.len(S.add(p, S.scale(away, al), -1)) < R, arc = [], drk = [], a;
      for (a = 0; a <= 360; a += 3) { var c = pos(a), d = S.dot(c, away), inD = d > 0 && S.len(S.add(c, S.scale(away, d), -1)) < R; arc.push(inD ? null : c); drk.push(inD ? c : null); }
      var back = arc.map(function (v) { return v; });
      S.path(ctx, cam, back, 'rgba(255,214,120,0.55)', 2); S.path(ctx, cam, drk, 'rgba(120,140,180,0.6)', 2, [4, 5]);
      /* the Earth stands still, so it is painted once: over the satellite while it is behind it, and under it while it is before it */
      function sat() { S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: wing }), p, q, 0.72), sun: SUN, earth: S.scale(p, -1), shine: dark ? 0.12 : 0.45, amb: dark ? 0.05 : 0.14, shadow: dark ? 0 : 1.7, around: p }); }
      var behind = S.dot(p, cam.eye) < 0; if (behind) sat();
      L.keep(ctx, 'earth', A, [S.ready, view.rot.yaw, view.rot.pitch], function (x) { S.draw(x, { cam: cam, items: [S.earthBall([0, 0, 0], R, S.mul(S.turn([1, 0, 0], 172), S.turn([0, 0, 1], 60)))], sun: SUN, shine: 0.45, amb: 0.14, shadow: 0 }); });
      if (!behind) sat();
      /* the line of sight of the camera */
      var z = S.apply(q, [0, 0, 1]), off = Math.acos(K.clamp(S.dot(z, S.scale(S.unit(p), -1)), -1, 1)) / D, e0 = S.add(p, z, 0.72), gone = off > Math.asin(R / r) / D, tEnd = gone ? 1.5 : r * Math.cos(off * D) - Math.sqrt(Math.max(0, R * R - Math.pow(r * Math.sin(off * D), 2)));
      S.arrow(ctx, cam, e0, S.add(p, z, tEnd), gone ? C.b : C.c, 3);
      var nC = S.apply(S.mul(q, S.turn([0, 1, 0], wing)), [0, 0, -1]), sh = Math.max(0, S.dot(nC, SUN)), pow = dark ? 0 : sh;
      for (a = -1; a <= 1; a++) { var s0 = S.add(S.add(p, SUN, 2.4), [0, 0, a * 0.5]), s1 = S.add(S.add(p, SUN, 1.4), [0, 0, a * 0.5]); if (!dark) S.arrow(ctx, cam, s0, s1, 'rgba(255,214,120,0.9)', 2); }
      /* what the camera and the panels get: a row under the orbit, where the satellite never comes. The two meet in the middle, so that neither moves when the words of the other change */
      var R0 = L.all(cv), f = sm ? K.SMALL : K.LABEL, mid = Math.round(cv.w / 2), yb = cv.h - 18;
      L.pill(ctx, gone ? 'המצלמה לא רואה את הקרקע' : off < 1 ? 'המצלמה: ישר לקרקע' : 'המצלמה: ' + K.fmt(off, 0) + '° מהקרקע', mid + 4, yb, gone ? C.b : C.c, { align: 'left', font: f, h: 24, 'in': R0 });
      L.pill(ctx, dark ? 'הלוויין בצל, אין שמש' : 'השמש על הלוחות: ' + K.fmt(pow * 100, 0) + '%', mid - 4, yb, dark ? C.muted : pow > 0.7 ? C.you : C.b, { align: 'right', font: f, h: 24, 'in': R0 });
      say(mode === 'none' ? 'הלוויין שומר על כיוון קבוע ביחס לכוכבים. אחרי ' + K.fmt(m.value, 0) + ' דקות המצלמה סוטה <b>' + K.fmt(off, 0) + '°</b> מהקרקע.' : mode === 'body' ? 'הגוף מסתובב יחד עם המסלול, 3.65 מעלות בדקה, והמצלמה רואה את הקרקע. הכנפיים מסתובבות איתו, ועל הלוחות מגיע עכשיו <b>' + K.fmt(pow * 100, 0) + '%</b> מהאור.' : 'הגוף מסתובב עם המסלול, והכנפיים מסתובבות בקצב הפוך על הציר שלהן. המצלמה רואה את הקרקע, ועל הלוחות מגיע <b>' + K.fmt(pow * 100, 0) + '%</b> מהאור.');
    });
  });
})();
