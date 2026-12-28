/* Space engineering, chapter 4, topic 2: the physics of turning. Two pulses and what is between them, momentum that is kept when the
   shape changes, a wheel that turns the body the other way, a spin that will not stay, and the small turning forces of space.
   Needs sims/00-scene.js (window.Sat3), sims/00-tools.js (window.Lab) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, D = L.D, SAT = L.SAT, FOLD = 58;     /* moment of inertia with the wings folded, kg m2 */

  /* the wings pushed in to a share u of their length */
  function wings(items, u) {
    return items.map(function (i) {
      if (i.id !== 'wingL' && i.id !== 'wingR') return i; var s = i.id === 'wingL' ? 1 : -1;
      return Object.assign({}, i, { M: S.mm(S.mat([0, s * 0.56 * (1 - u), 0], null, [1, u, 1]), i.M), sz: [i.sz[0], i.sz[1] * u, i.sz[2]], a: u < 0.02 ? 0 : i.a });
    });
  }
  L.wings = wings;

  /* =====================================================================================
     1. A pulse, a wait, and an opposite pulse.
     ===================================================================================== */
  Campus.sim('t2-turn', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.56), F = 1, ARM = 0.38, END = 60, t = END, run = false, shape = 'open';
    var p = api.slider({ label: 'אורך הפעימה', min: 1, max: 10, step: 0.5, value: 5, digits: 1, unit: 'שניות', onInput: go });
    var b = api.slider({ label: 'מתי בולמים', min: 0, max: 55, step: 1, value: 0, format: function (v) { return v < 1 ? 'לא בולמים' : 'שנייה ' + K.fmt(v); }, onInput: go });
    var wc = api.choice({ label: 'הכנפיים', options: [{ value: 'open', label: 'פרושות' }, { value: 'fold', label: 'מקופלות' }], value: shape, onChange: function (v) { shape = v; go(); } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 100, pitch: 62, dist: 7.6, fov: 34, at: [0, 0, 0] });
    api.note('שני נחירים של ניוטון אחד, כל אחד 38 סנטימטר מהמרכז, יורים לכיוונים הפוכים. פעימת הבלימה באותו אורך ובכיוון ההפוך. הזמן מואץ פי שבעה.');
    api.onState(function (s) { if (s.p) p.set(s.p); if (s.b != null) b.set(s.b); if (s.w) { shape = s.w; wc.set(shape); } run = false; t = END; if (s.go) go(); });
    function go() { t = 0; run = !L.STILL; if (!run) t = END; }
    function al() { return 2 * F * ARM / (shape === 'open' ? SAT.I : FOLD) / D; }
    function tb() { return b.value < 1 ? 1e9 : Math.max(b.value, p.value); }
    function at(T) {     /* [angle, rate] */
      var a = al(), P = p.value, B = tb(), w = a * Math.min(T, P), q = a * Math.min(T, P) * Math.min(T, P) / 2 + a * P * Math.max(0, Math.min(T, B) - P);
      if (T > B) { var d = Math.min(T - B, P); q += a * P * d - a * d * d / 2; w = a * (P - d); } return [q, w];
    }
    L.alive(api, function (dt) { if (!run) return false; t += dt * 7; if (t >= END) { t = END; run = false; } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.52, 0.55), A = G[0], R = G[1], sm = L.small(cv), n = at(t), e = at(END), cam = view(A), f1 = t < p.value, f2 = t >= tb() && t < tb() + p.value, u = shape === 'open' ? 1 : 0.06;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      var q = S.turn([0, 0, 1], -n[0]), items = wings(S.sat({ wing: 0, fire: f1 ? { t1: 1, t2: 1 } : f2 ? { t3: 1, t4: 1 } : {} }), u), ex = [];
      [1, -1].forEach(function (z) { [1, -1].forEach(function (y) {
        ex.push({ id: 'thr', m: 'bell', M: S.mat([0.53, y * 0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.045, 0.045, 0.1]), c: '#8d7f74', metal: 0.85, r: 0.35 });
        if (f1 && y < 0 || f2 && y > 0) ex.push({ id: 'plume', m: 'cone', M: S.mat([0.62, y * 0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.16, 0.16, 0.9]), k: 7, c: '#7fb6ff', a: 0.55 });
      }); });
      /* the start, and the angle gone through */
      S.path(ctx, cam, [[0, 0, -0.62], [1.75, 0, -0.62]], 'rgba(190,210,240,0.5)', 1.5, [4, 4]);
      S.draw(ctx, { cam: cam, items: S.move(items.concat(ex), [0, 0, 0], q), sun: [0.25, 0.5, -0.85], shine: 0.5, amb: 0.2 });
      var arc = [], k, full = n[0] % 360; for (k = 0; k <= 40; k++) { var x = -full * k / 40 * D; arc.push([1.5 * Math.cos(x), 1.5 * Math.sin(x), -0.62]); } S.path(ctx, cam, arc, C.you, 3);
      S.path(ctx, cam, [[0, 0, -0.62], S.apply(q, [1.75, 0, -0.62])], C.you, 2.5);
      L.pill(ctx, 'הסתובב ' + K.fmt(n[0], n[0] < 10 ? 1 : 0) + '°', A.x + A.w / 2, A.y + A.h - 18, C.you, { font: K.LABEL, h: 26, 'in': A });
      if (f1 || f2) L.pill(ctx, f1 ? 'פעימה' : 'פעימת בלימה', A.x + A.w - 10, A.y + 18, C.b, { align: 'right', 'in': A });
      /* the rate over time */
      var ym = 4.2, P = L.graph(ctx, R, { x: [0, END], y: [0, ym * (shape === 'open' ? 1 : 1.95)], xt: [0, 20, 40, 60], yt: shape === 'open' ? [0, 1, 2, 3, 4] : [0, 2, 4, 6, 8], xn: sm ? null : 'שניות', xu: 'שניות', yn: 'קצב הסיבוב, מעלות בשנייה' }, C), pts = [], done = [];
      for (k = 0; k <= 240; k++) { var T = END * k / 240, y = at(T)[1]; pts.push([P.X(T), P.Y(y)]); if (T <= t) done.push([P.X(T), P.Y(y)]); }
      ctx.save(); ctx.fillStyle = C.b + '26'; [[0, p.value], [tb(), tb() + p.value]].forEach(function (g) { if (g[0] < END) ctx.fillRect(P.X(g[0]), P.y0, P.X(Math.min(END, g[1])) - P.X(g[0]), P.y1 - P.y0); }); ctx.restore();
      L.area(ctx, done, P.y1, C.you + '33'); L.curve(ctx, pts, C.muted, 1.5, [4, 4]); L.curve(ctx, done, C.you, 3); K.dot(ctx, P.X(t), P.Y(n[1]), 5, C.you);
      if (!sm) K.text(ctx, 'השטח הצבוע הוא הזווית', P.x1 - 8, P.y0 + 18, C.muted, K.SMALL, 'right', true);
      say(b.value < 1 ? 'הפעימה נתנה ' + K.fmt(at(p.value)[1], 1) + ' מעלות בשנייה, ואף אחד לא בולם. אחרי דקה הלוויין הסתובב <b>' + K.fmt(e[0], 0) + '°</b>, והוא ממשיך.' : e[1] > 0.005 ? 'הבלימה לא הספיקה להסתיים בתוך הדקה.' : 'הלוויין הסתובב <b>' + K.fmt(e[0], 1) + '°</b> ועצר אחרי ' + K.fmt(tb() + p.value, 0) + ' שניות.');
    });
  });

  /* =====================================================================================
     2. The same angular momentum, another shape.
     ===================================================================================== */
  Campus.sim('t2-skater', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.56), a = 0, W0 = 3 * 6;      /* 3 turns a minute, in degrees a second, with the wings folded */
    var u = api.slider({ label: 'הכנפיים פרושות', min: 0, max: 100, step: 1, value: 0, digits: 0, unit: '%' });
    var say = L.say(api), view = L.view(api, cv, { yaw: 60, pitch: 38, dist: 7.4, fov: 34, at: [0, 0, 0] });
    api.note('הלוויין אחרי ההפרדה מהמשגר, מסתובב שלושה סיבובים בדקה. אין עליו שום כוח מבחוץ. פתיחת הכנפיים מרחיקה מסה מהציר.');
    api.onState(function (s) { if (s.u != null) u.set(s.u); });
    function I() { var v = 0.62 + (1.72 - 0.62) * u.value / 100, m = (SAT.I - FOLD) / (1.72 * 1.72 - 0.62 * 0.62); return FOLD + m * (v * v - 0.62 * 0.62); }
    function rate() { return W0 * FOLD / I(); }
    L.alive(api, function (dt) { a = (a + rate() * dt * 3) % 360; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.66), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), q = S.turn([0, 0, 1], a), i = I(), w = rate();
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      S.draw(ctx, { cam: cam, items: S.move(wings(S.sat({ wing: 0 }), Math.max(0.04, u.value / 100)), [0, 0, 0], q), sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.2 });
      L.ring3(ctx, cam, [0, 0, -0.95], [0, 0, 1], 0.55, 0, 40 + w * 14, C.you, 3.5, true);
      var x = R.x + 18, W = R.w - 36, y = R.y + (G[2] ? 16 : R.h * 0.2), st = G[2] ? 31 : R.h * 0.24;
      L.meter(ctx, x, y, W, 'התמד הסיבובי', K.fmt(i, 0) + ' ק"ג·מ²', i / 130, C.a, C);
      L.meter(ctx, x, y + st, W, 'קצב הסיבוב', K.fmt(w / 6, 2) + ' סיבובים בדקה', w / 19, C.you, C);
      L.meter(ctx, x, y + 2 * st, W, 'המכפלה: התנע הזוויתי', K.fmt(i * w * D, 1), 0.72, C.c, C);
      say('ההתמד הסיבובי הוא ' + K.fmt(i, 0) + ', והלוויין מסתובב <b>' + K.fmt(w / 6, 2) + ' סיבובים בדקה</b>. המכפלה שלהם לא השתנתה.');
    });
  });

  /* =====================================================================================
     3. A wheel turns one way, the body turns the other way.
     ===================================================================================== */
  Campus.sim('t2-wheel', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.56), body = 0, wh = 0;
    var w = api.slider({ label: 'מהירות הגלגל', min: -6000, max: 6000, step: 100, value: 3000, digits: 0, unit: 'סל"ד' });
    api.button('לעצור את הגלגל', function () { w.set(0); }); var bz = api.button('לאפס את הזווית', function () { body = 0; });
    var say = L.say(api), view = L.view(api, cv, { yaw: 58, pitch: 40, dist: 5.9, fov: 34, at: [0, 0, 0] });
    api.note('גלגל אחד של ארבעה ק"ג, על הציר שיורד אל הקרקע. בתמונה הוא מסתובב לאט פי מאות מבמציאות, כדי שאפשר יהיה לראות. הגוף מסתובב בקצב אמיתי.');
    api.onState(function (s) { if (s.w != null) w.set(s.w); if (s.z) body = 0; if (s.a != null) body = s.a; });
    function rate() { return -SAT.wheelI * w.value * 6 / SAT.I; }     /* degrees a second */
    L.alive(api, function (dt) { if (!w.value) return false; body = (body + rate() * dt * 3) % 360; wh = (wh + w.value / 6000 * 420 * dt) % 360; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.66), A = G[0], R = G[1], cam = view(A), r = rate(), hW = SAT.wheelI * w.value * 2 * Math.PI / 60, q = S.turn([0, 0, 1], body);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      var it = S.sat({ wing: 0, open: 1, hide: { w1: 1, w2: 1, w3: 1, w4: 1, tank: 1, battery: 1, computer: 1, gyro: 1, tx: 1, rodx: 1, rody: 1, rodz: 1, tube: 1 } });
      it.push({ id: 'big', m: 'rod', M: S.mat([0, 0, 0], S.turn([0, 0, 1], wh - body), [0.34, 0.34, 0.1]), k: 5, rep: [8, 1], c: '#e6d3a6', metal: 0.6, r: 0.35, sz: [0.34, 0.34, 0.1] }, { id: 'big', m: 'ring', M: S.mat([0, 0, 0], null, [0.34, 0.34, 0.9]), c: '#ffcf6b', metal: 0.7, r: 0.3 }, { id: 'ax', m: 'rod', M: S.mat([0, 0, 0], null, [0.03, 0.03, 1.1]), c: '#9aa3b0', metal: 0.8, r: 0.3 });
      S.draw(ctx, { cam: cam, items: S.move(it, [0, 0, 0], q), sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.24 });
      var sg = w.value > 0 ? 1 : -1, big = Math.abs(w.value) / 6000;
      if (w.value) { L.ring3(ctx, cam, [0, 0, -0.12], [0, 0, sg], 0.46, 20, 40 + 250 * big, C.you, 3.5, true); L.ring3(ctx, cam, [0, 0, -0.95], [0, 0, -sg], 0.95, 200, 215 + 110 * big, C.a, 3.5, true); }
      var x = R.x + 18, W = R.w - 36, y = R.y + (G[2] ? 14 : R.h * 0.2), st = G[2] ? 31 : R.h * 0.24;
      bar(ctx, x, y, W, 'תנע זוויתי בגלגל', hW, C.you, C); bar(ctx, x, y + st, W, 'תנע זוויתי בגוף', -hW, C.a, C); bar(ctx, x, y + 2 * st, W, 'הסכום', 0, C.c, C);
      L.pill(ctx, 'הגוף: ' + K.fmt(Math.abs(r), 2) + '° בשנייה', A.x + A.w / 2, A.y + A.h - 18, C.a, { font: K.LABEL, h: 26, 'in': A });
      say(w.value ? 'הגלגל מסתובב ' + K.fmt(Math.abs(w.value)) + ' סיבובים בדקה, והגוף מסתובב לכיוון ההפוך <b>' + K.fmt(Math.abs(r), 2) + ' מעלות בשנייה</b>.' : 'הגלגל עומד, ולכן גם הגוף עומד. הוא נשאר בזווית החדשה.');
    });
    /* a gauge with its zero in the middle */
    function bar(ctx, x, y, W, name, v, color, C) {
      K.text(ctx, name, x + W, y, C.muted, K.SMALL, 'right', true); K.text(ctx, (v > 0.005 ? '+' : v < -0.005 ? '-' : '') + K.fmt(Math.abs(v), 1), x, y, color, K.LABEL, 'left');
      var by = y + 13, m = x + W / 2, l = v / 4 * W / 2; L.round(ctx, x, by, W, 7, 3.5, 'rgba(255,255,255,0.1)'); if (Math.abs(l) > 1) L.rect(ctx, l > 0 ? m : m + l, by, Math.abs(l), 7, color); K.line(ctx, m, by - 4, m, by + 11, C.text, 2);
    }
  });

  /* =====================================================================================
     4. A spin that will not stay: a long body and a flat one, both losing a little energy inside.
     ===================================================================================== */
  var SHAPE = { rod: { ia: 1, it: 9.5, name: 'מוט ארוך' }, disc: { ia: 1.8, it: 1, name: 'דיסק שטוח' } };
  Campus.sim('t2-spin', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), kind = 'rod', ph = 0, ps = 0, trail = [], held = false;
    var kc = api.choice({ label: 'הצורה', options: [{ value: 'rod', label: 'מוט ארוך' }, { value: 'disc', label: 'דיסק שטוח' }], value: kind, onChange: function (v) { kind = v; m.set(L.STILL ? 100 : 0); held = false; } });      /* without motion: where it ends */
    var m = api.slider({ label: 'זמן מתחילת הסחרור', min: 0, max: 100, step: 1, value: 0, digits: 0, unit: 'דקות', onInput: function () { held = true; trail = []; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 25, pitch: 16, dist: 7.4, fov: 34, at: [0, 0, 0] });
    api.note('התנועה חושבה לפי חוקי הסיבוב של גוף קשיח שמאבד מעט אנרגיה ברכיבים גמישים. קצב הסחרור מואט כדי שאפשר יהיה לעקוב. הקו הוא הדרך של קצה הציר.');
    api.onState(function (s) { if (s.k) { kind = s.k; kc.set(kind); } m.set(s.t || 0); held = s.t != null; });
    api.keeps(function () { return held; }, function (v) { held = v; });      /* opened on the whole screen it goes on running, or goes on standing */
    /* the angle between the long axis and the angular momentum: it grows for a rod, and dies out for a disc */
    function tilt(T) { return kind === 'rod' ? Math.atan(Math.tan(2.2 * D) * Math.exp(T * 0.085)) / D : Math.atan(Math.tan(38 * D) * Math.exp(-T * 0.05)) / D; }
    L.alive(api, function (dt) {
      if (!held && m.value < 100) m.roll(Math.min(100, m.value + dt * 4));
      var s = SHAPE[kind], th = tilt(m.value) * D, H = 1.35 * (kind === 'rod' ? s.it / 4 : s.it * 1.25); ph += H / s.it * dt; ps += H * Math.cos(th) * (1 / s.ia - 1 / s.it) * dt * (kind === 'rod' ? 0.9 : 1);
    });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), cam = view(L.all(cv), { shift: [sm ? 0 : -0.06, 0.02] }), th = tilt(m.value), k;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      /* z of the body = its axis; angular momentum points up (minus z of the scene) */
      var q = S.mul(S.turn([0, 0, -1], ph / D), S.mul(S.turn([0, 1, 0], 180 - th), S.turn([0, 0, 1], ps / D))), it = [];
      function part(M, o) { it.push(Object.assign({ M: M, sz: o.sz || [1, 1, 1] }, o)); }
      if (kind === 'rod') {
        part(S.mat([0, 0, 0], null, [0.17, 0.17, 1.9]), { m: 'rod', c: '#e9edf2', r: 0.45, metal: 0.25 }); part(S.mat([0, 0, 0.96], null, [0.17, 0.17, 0.01]), { m: 'rod', c: '#9aa3b0' });
        part(S.mat([0, 0, 1.45], S.turn([1, 0, 0], 180), [0.17, 0.17, 0.5]), { m: 'cone', c: '#c94f3f', r: 0.5 });
        [-0.55, 0.1, 0.62].forEach(function (z) { part(S.mat([0, 0, z], null, [0.173, 0.173, 0.12]), { m: 'rod', k: 5, rep: [4, 1], c: '#2d3440' }); });
        for (k = 0; k < 4; k++) { var a = S.turn([0, 0, 1], k * 90); part(S.mat(S.apply(a, [0.62, 0, 0.2]), S.mul(a, S.turn([0, 1, 0], 90)), [0.012, 0.012, 0.92]), { m: 'rod', c: '#cfd5de', metal: 0.8, r: 0.3 }); }
      } else {
        part(S.mat([0, 0, 0], null, [1.05, 1.05, 0.42]), { m: 'rod', c: '#dfe4ea', r: 0.4, metal: 0.4 }); part(S.mat([0, 0, 0], null, [1.056, 1.056, 0.3]), { m: 'rod', k: 5, rep: [12, 1], c: '#2c4a80', metal: 0.4, r: 0.25 });
        part(S.mat([0, 0, -0.32], null, [0.16, 0.16, 0.3]), { m: 'rod', c: '#23262d' }); part(S.mat([0, 0, 0.5], null, [0.02, 0.02, 0.6]), { m: 'rod', c: '#cfd5de', metal: 0.8, r: 0.3 });
      }
      S.draw(ctx, { cam: cam, items: S.move(it, [0, 0, 0], q), sun: [0.55, 0.45, -0.7], shine: 0.5, amb: 0.2, shadow: 2 });
      var tipL = kind === 'rod' ? 1.75 : 1.35, tip = S.apply(q, [0, 0, tipL]); if (!L.STILL) { trail.push(tip); if (trail.length > 170) trail.shift(); }
      S.path(ctx, cam, trail, C.you + 'aa', 1.8); S.arrow(ctx, cam, [0, 0, -0.25], [0, 0, sm ? -1.75 : -1.95], C.c, 3); S.path(ctx, cam, [[0, 0, 0], [0, 0, 1.9]], C.c + '66', 1.5, [4, 4]);
      S.path(ctx, cam, [[0, 0, 0], tip], C.you, 2); var ce = cam.at(tip); K.dot(ctx, ce[0], ce[1], 4, C.you);
      var top = cam.at([0, 0, sm ? -1.75 : -1.95]); L.pill(ctx, sm ? 'התנע הזוויתי' : 'התנע הזוויתי, קבוע במרחב', top[0], top[1] - 18, C.c, { 'in': L.all(cv) });
      L.pill(ctx, 'הציר נטה ב-' + K.fmt(th, 0) + '°', cv.w - 12, cv.h - 20, C.you, { align: 'right', font: K.LABEL, h: 26, 'in': L.all(cv) });
      say(kind === 'rod' ? (th < 10 ? 'המוט מסתובב סביב הציר הארוך שלו, כמו שתכננו.' : th < 75 ? 'הציר הארוך בורח מהכיוון המקורי, והתנודה גדלה.' : 'המוט מסתובב עכשיו כמו מדחף, <b>סביב הציר הקצר</b>. משם הוא כבר לא זז.') : (th > 10 ? 'הדיסק התחיל בנטייה, והתנודה שלו דועכת.' : 'הדיסק התייצב סביב הציר שלו, <b>ונשאר שם</b>.'));
    });
  });

  /* =====================================================================================
     5. The small pushes of space against altitude: what each of the four, alone, does to the satellite in ten minutes.
     The satellite rises from the thin air to where the Earth is a small ball; the strongest of the four is seen at work on it.
     ===================================================================================== */
  var RHO = [[200, 2.789e-10], [250, 7.248e-11], [300, 2.418e-11], [350, 9.518e-12], [400, 3.725e-12], [450, 1.585e-12], [500, 6.967e-13], [600, 1.454e-13], [700, 3.614e-14], [800, 1.17e-14], [900, 5.245e-15], [1000, 3.019e-15]];
  function rho(h) { var k; if (h >= 1000) return 3.019e-15 * Math.exp(-(h - 1000) / 268); for (k = 1; k < RHO.length; k++) if (h <= RHO[k][0]) { var u = (h - RHO[k - 1][0]) / (RHO[k][0] - RHO[k - 1][0]); return Math.exp(Math.log(RHO[k - 1][1]) * (1 - u) + Math.log(RHO[k][1]) * u); } return 1e-20; }
  /* the four, in N m, for our satellite */
  L.DIST = {
    air: function (h) { var r = 6371 + h, v2 = 398600 / r * 1e6; return 0.5 * rho(h) * v2 * 2.2 * 3 * 0.2; },
    grav: function (h) { var r = (6371 + h) * 1000; return 1.5 * 3.986e14 / (r * r * r) * 40 * Math.sin(2 * D); },
    sun: function () { return 4.56e-6 * 3.2 * 1.6 * 0.2; },
    mag: function (h) { return 1 * 46e-6 * Math.pow((6371 + 700) / (6371 + h), 3); }
  };
  Campus.sim('t2-dist', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), Y = [0, 1, 0], SUN = S.unit([0.5, 0.22, -0.84]), LOW = 200, HIGH = 36000, CELLS = 44, WAIT = 600, ALLOWED = 0.05;
    var N = { mag: ['מגנטיות שנשארה בגוף', 'מגנטיות', 'd', 'היא החזקה מכולם', 'היא לבדה'], air: ['אוויר דליל', 'אוויר', 'a', 'הוא החזק מכולם', 'הוא לבדו'], sun: ['אור השמש', 'אור השמש', 'you', 'הוא החזק מכולם', 'הוא לבדו'], grav: ['הפרש הכבידה', 'כבידה', 'e', 'הוא החזק מכולם', 'הוא לבדו'] };
    var t = 0, who = 'auto', now = 700, last = cell(700), seen = [], rows = null, row = {}, lit = { mag: 1 };
    var h = L.log(api, { label: 'גובה', min: LOW, max: HIGH, value: 700, unit: 'ק"מ', format: function (v) { return K.fmt(v); }, onInput: paint });
    var wc = api.choice({ label: 'מי דוחף', options: [{ value: 'auto', label: 'החזק ביותר' }].concat(['air', 'mag', 'sun', 'grav'].map(function (n) { return { value: n, label: N[n][1] }; })), value: who, onChange: function (v) { who = v || 'auto'; } });
    var say = L.say(api); seen[last] = 1;
    api.note('חישוב ללוויין שלנו: שטח של 3 מטר רבוע, מרכז הלחץ במרחק 20 ס"מ ממרכז המסה, ומגנטיות שארית של אמפר-מטר רבוע אחד. כל גורם מחושב לבדו, כאילו הוא דוחף עשר דקות ברצף לאותו צד. ההפרש בין שני חיצי הכבידה מוגזם מאוד.');
    api.onState(function (s) { if (s.h) { h.set(s.h); paint(); } if (s.h || s.who) wc.set(s.who || 'auto'); });
    api.keeps(function () { return seen.map(function (v, k) { return v ? k : -1; }).filter(function (k) { return k >= 0; }); }, function (v) { seen = []; v.forEach(function (k) { seen[k] = 1; }); last = cell(h.value); });

    function up(x) { return Math.log(x / LOW) / Math.log(HIGH / LOW); }                  /* 0 at the foot of the ruler of heights, 1 at its top */
    function cell(x) { return K.clamp(Math.floor(up(x) * CELLS), 0, CELLS - 1); }
    function paint() { var c = cell(h.value), k; for (k = Math.min(c, last); k <= Math.max(c, last); k++) seen[k] = 1; last = c; }
    function turned(n, x) { return L.DIST[n](x) / L.SAT.I / 2 * WAIT * WAIT / D; }       /* degrees in ten minutes, from rest */
    function first(x) { return Object.keys(N).reduce(function (a, b) { return L.DIST[b](x) > L.DIST[a](x) ? b : a; }); }
    function col(n) { return C[N[n][2]]; }
    function deg(v) { return v >= 720 ? K.fmt(v / 360, 0) + ' סיבובים' : v >= 9.95 ? K.fmt(v, 0) + '°' : v >= 0.095 ? K.fmt(Math.round(v * 10) / 10, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1) + '°' : v >= 0.005 ? K.fmt(v, 2) + '°' : 'כמעט אפס'; }
    function box() { return L.split(cv, 0.6, 0.6, 0, 132); }
    function ruler(A) { return { x: A.x + 24, y0: A.y + A.h - 22, y1: A.y + 24 }; }
    function yOf(A, x) { var r = ruler(A); return r.y0 + (r.y1 - r.y0) * up(x); }

    /* the edge of the Earth stays at one place under the satellite: the higher it is, the more we look down on both, until the whole ball is seen */
    function cam(A, x) { return S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: 48, pitch: Math.acos(6371 / (6371 + x)) / D - 9, dist: 6.6, at: [0, 0, 0.1], fov: 38, near: 0.2, far: 900, shift: [0.05, -0.12] }); }

    /* where a line from the point o along d meets the satellite that is turned by q: its distance, or null */
    function hit(o, d, q) {
      var b = S.back(q), p = S.apply(b, o), v = S.apply(b, d), lo = 0, hi = 99, best = null, w = S.turn(Y, 31), a = S.apply(w, p), e = S.apply(w, v), k;
      [0.5, 0.5, 0.6].forEach(function (s, i) { var u = (-s - p[i]) / (v[i] || 1e-9), z = (s - p[i]) / (v[i] || 1e-9); lo = Math.max(lo, Math.min(u, z)); hi = Math.min(hi, Math.max(u, z)); });
      if (lo < hi) best = lo; k = -a[2] / (e[2] || 1e-9);
      if (k > 0 && Math.abs(a[0] + e[0] * k) < 0.4 && Math.abs(Math.abs(a[1] + e[1] * k) - 1.37) < 0.62 && (best == null || k < best)) best = k; return best;
    }
    /* a stream of n short strokes that come along d and end on what they meet */
    function stream(ctx, c, q, d, n, color, long, speed, power) {
      var a = S.unit(S.cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), b = S.cross(d, a), i;
      for (i = 0; i < n; i++) {
        var o = S.add(S.add(S.scale(d, -5), a, (L.rnd(i, 1) - 0.5) * 4.6), b, (L.rnd(i, 2) - 0.5) * 2.7), end = hit(o, d, q), s = ((t * speed + L.rnd(i, 3)) % 1) * 9.5, e = end == null ? 9.5 : end, x = Math.min(s, e), y = Math.max(0, s - long);
        if (y < e) { ctx.globalAlpha = Math.min(1, 1.2 * x, end == null ? (9.5 - x) * 0.8 : 1) * 0.85 * power; S.path(ctx, c, [S.add(o, d, y), S.add(o, d, x)], color, 1.8); }
        if (end != null && s > e && s < e + 1.6) { ctx.globalAlpha = (1 - (s - e) / 1.6) * power; var p = c.at(S.add(o, d, e)); K.dot(ctx, p[0], p[1], 2.6, color); }
      }
      ctx.globalAlpha = 1;
    }
    var B = S.unit([0.5, 0, 0.87]), B1 = [0.87, 0, -0.5];                                /* the magnetic field of the Earth where we are, and a direction across it */
    function field(ctx, c, front, power) {
      [[-2.1, -1.1], [-1, 0.9], [0, -1.2], [1, 0.9], [2.1, -1.1]].forEach(function (l) {
        if (front !== l[1] > 0) return; var pts = [], k; for (k = -14; k <= 14; k++) pts.push(S.add(S.add([0, l[1], 0], B1, l[0] + 0.012 * k * k), B, k * 0.4));
        ctx.globalAlpha = (front ? 0.6 : 0.9) * power; S.path(ctx, c, pts, C.d, 1.8); ctx.globalAlpha = 1;
      });
    }
    function needle(ctx, c, q, power) {
      var m = S.apply(q, [-0.87, 0, 0.5]), a = c.at(S.scale(m, 0.82)), b = c.at(S.scale(m, -0.82)), o = c.at([0, 0, 0]), f = Math.atan2(a[1] - b[1], a[0] - b[0]) + Math.PI / 2, w = Math.max(3.5, c.px([0, 0, 0], 0.09));
      ctx.save(); ctx.globalAlpha = power; L.ring3(ctx, c, [0, 0, 0], Y, 0.9, 0, 360, 'rgba(238,242,248,0.85)', 1.6); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(5,9,18,0.85)'; [[a, C.d], [b, '#eef2f8']].forEach(function (e) { ctx.fillStyle = e[1]; ctx.beginPath(); ctx.moveTo(e[0][0], e[0][1]); ctx.lineTo(o[0] + w * Math.cos(f), o[1] + w * Math.sin(f)); ctx.lineTo(o[0] - w * Math.cos(f), o[1] - w * Math.sin(f)); ctx.closePath(); ctx.fill(); ctx.stroke(); }); ctx.restore();
    }

    function high(x) { return K.fmt(x < 1000 ? Math.round(x / 10) * 10 : Math.round(x / 100) * 100) + ' ק"מ'; }
    /* the near end is pulled a little more than the far one: two arrows beside the body. Their words keep away from the height that is written beside the ruler */
    function pull(ctx, c, A, power) {
      var y = yOf(A, now), taken = [[A.x, y - 14, A.x + 60 + L.wide(ctx, high(now), K.SMALL), y + 14]]; ctx.globalAlpha = power; [[-0.62, 0.42, 'נמשך פחות'], [0.42, 1.15, 'נמשך יותר']].forEach(function (a) {
        var p = S.add([0, 0, a[0]], c.r, -0.86), e = S.arrow(ctx, c, p, S.add(p, [0, 0, a[1]]), C.e, 3.5), o = c.at(p); if (!o || o[0] - 26 - L.wide(ctx, a[2], K.SMALL) <= A.x + 58) return;
        var m = (o[1] + e[1]) / 2 + (a[0] < 0 ? -10 : 6), at = K.spot(ctx, a[2], K.SMALL, taken, [0, -14, 14, -26, 26].map(function (d) { return [o[0] - 18, m + d, 'right']; })); L.pill(ctx, a[2], at[0] + 8, at[1], C.e, { align: 'right', h: 20, 'in': A });
      }); ctx.globalAlpha = 1;
    }

    S.onPhotos(function () { api.redraw(); });
    var grab = api.grab(cv, [{ r: 24, at: function () { var A = box()[0]; return [ruler(A).x, yOf(A, h.value)]; }, set: function (x, y) { var r = ruler(box()[0]); h.set(LOW * Math.pow(HIGH / LOW, K.clamp((y - r.y0) / (r.y1 - r.y0), 0, 1))); paint(); } }], { hint: 'גררו את הגובה' });
    api.drag(cv, { tap: true, start: function (x, y) { var G = box()[1]; if (!rows || x < G.x || y < rows.y - rows.s / 2) return false; var i = Math.floor((y - rows.y) / rows.s + 0.5), n = rows.list[i]; if (n) { wc.set(who === n ? 'auto' : n); api.redraw(); } return false; } });
    L.alive(api, function (dt) {
      var far = Math.log(h.value / now), go = false; if (L.STILL) return false;
      if (Math.abs(far) > 0.002) { now *= Math.exp(far * (1 - Math.exp(-dt / 0.28))); go = true; } else if (now !== h.value) { now = h.value; go = true; }
      if (rows) rows.list.forEach(function (n, i) { var d = i - row[n]; if (Math.abs(d) > 0.004) { row[n] += d * (1 - Math.exp(-dt / 0.16)); go = true; } else row[n] = i; });
      var n = who === 'auto' ? first(now) : who; Object.keys(N).forEach(function (k) { var v = lit[k] || 0, to = k === n ? 1 : 0; if (v !== to) { lit[k] = v < to ? Math.min(1, v + dt / 0.3) : Math.max(0, v - dt / 0.3); go = true; } });
      if (lit.air || lit.sun) { t += dt; go = true; } return go;
    });
    api.onDraw(function () {
      var ctx = cv.ctx, G = box(), A = G[0], R = G[1], x = L.STILL ? now = h.value : now, c = cam(A, x), n = who === 'auto' ? first(x) : who, th = 0, all = 0, q, k, thick = K.clamp(Math.log(L.DIST.air(x) / 1.2e-9) / Math.log(1.1e-2 / 1.2e-9), 0, 1);
      if (L.STILL) { lit = {}; lit[n] = 1; } Object.keys(N).forEach(function (k) { var v = L.ease(lit[k] || 0); th += v * turned(k, x); all += v; }); th /= all || 1; q = S.turn(Y, th);
      ctx.clearRect(0, 0, cv.w, cv.h); if (S.hasGL() && !S.ready) ctx.canvas.waits = true;
      L.keep(ctx, 'earth', A, [Math.round(up(x) * 2000), S.ready], function (p) {
        L.rect(p, A.x, A.y, A.w, A.h, '#04070d'); S.stars(p, c, { a: 0.75 }); S.draw(p, { cam: Object.assign({}, c, { o: Object.assign({}, c.o, { near: 1 }) }), items: S.move([S.earthUnder(2, 4, 20, x)], c.eye), sun: SUN, shadow: 0, amb: 0.06, cover: 0.7 });
      }, 'map');
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      if (lit.mag) field(ctx, c, false, lit.mag);
      /* where the camera was aimed, and where it looks after ten minutes */
      function sight(d, color, w, dash) { S.path(ctx, c, [1.02, 1.5, 2.2, 3.2, 5, 9, 20, 60, 400].map(function (l) { return S.scale(d, l); }), color, w, dash); }
      var to = S.apply(q, [0, 0, 1]); sight([0, 0, 1], 'rgba(255,255,255,0.55)', 1.4, [5, 5]);
      L.keep(ctx, 'sat', A, [Math.round(up(x) * 2000), th.toFixed(2), S.ready], function (p) { S.draw(p, { cam: c, items: S.move(S.sat({ wing: -31 }), [0, 0, 0], q), sun: SUN, shine: 0.5, amb: 0.2, shadow: 2.4 }); });
      if (!lit.grav) sight(to, col(n), 2.4);
      if (lit.mag) { field(ctx, c, true, lit.mag); needle(ctx, c, q, lit.mag); }
      if (lit.air) stream(ctx, c, q, [-1, 0, 0], Math.round(70 * Math.pow(thick, 1.2)), C.a, 0.9, 0.5, lit.air);
      if (lit.sun) stream(ctx, c, q, S.scale(SUN, -1), 60, C.you, 0.9, 0.28, lit.sun);
      if (lit.grav) pull(ctx, c, A, lit.grav);
      /* the turn itself */
      var arc = [], full = Math.min(th, 1080); if (th > 1.5) { for (k = 0; k <= 90; k++) { var f = full * k / 90 * D, r = 1.62 + 0.13 * full * k / 90 / 360; arc.push([r * Math.sin(f), 0, r * Math.cos(f)]); } S.path(ctx, c, arc, col(n), 2.4); }
      ctx.restore();
      var mid = Math.min(th, 300) / 2 * D, p0 = c.at([0, 0, 1]), tip = p0, l; if (th > 15) tip = c.at([2.15 * Math.sin(mid), 0, 2.15 * Math.cos(mid)]); else for (l = 1.2; l < 40 && Math.hypot(tip[0] - p0[0], tip[1] - p0[1]) < Math.min(48, A.h * 0.24); l *= 1.12) tip = c.at(S.scale(to, l));
      L.pill(ctx, deg(th) + ' בעשר דקות', tip[0] + 10, tip[1], col(n), { align: 'left', 'in': { x: A.x + 54, y: A.y, w: A.w - 54, h: A.h }, font: K.LABEL, h: 26 });
      /* the ruler of heights: a stretch where the satellite has been takes the colour of what is strongest there */
      var u = ruler(A), dy = (u.y1 - u.y0) / CELLS, yh = yOf(A, x); L.round(ctx, u.x - 3, u.y1, 6, u.y0 - u.y1, 3, 'rgba(255,255,255,0.2)');
      for (k = 0; k < CELLS; k++) if (seen[k]) L.rect(ctx, u.x - 3, u.y0 + dy * (k + 1), 6, -dy + 0.5, col(first(LOW * Math.pow(HIGH / LOW, (k + 0.5) / CELLS))));
      [200, 700, 2000, 10000, 36000].forEach(function (v) { var y = yOf(A, v); if (Math.abs(y - yh) < 19) return; K.text(ctx, K.fmt(v), u.x + 9, y, 'rgba(232,238,248,0.72)', K.NUMS, 'left'); });
      L.pill(ctx, high(x), u.x + 16, yh, C.text, { align: 'left', 'in': A }); K.dot(ctx, u.x, yh, 6.5, C.text); grab.paint(ctx, C.text);

      /* the four, the strongest on top */
      var list = Object.keys(N).sort(function (a, b) { return L.DIST[b](x) - L.DIST[a](x); }), top = turned(list[0], x), low = R.h < 190, s = Math.min(R.h > 380 ? 58 : 44, (R.h - (low ? 30 : 44)) / 4), m = R.w > 260 ? 16 : 10, x0 = R.x + m, w = R.w - 2 * m, y0 = R.y + (R.h - 4 * s - 14) / 2 + 30;
      rows = { list: list, y: y0, s: s }; list.forEach(function (v, i) { if (row[v] == null || L.STILL) row[v] = i; });
      K.text(ctx, 'כמה כל אחד מסובב בעשר דקות', x0 + w, y0 - 24, C.muted, K.SMALL, 'right', true); if (w > 290) K.text(ctx, 'בצילום מותר ' + ALLOWED + '°', x0, y0 - 24, C.ok, K.SMALL, 'left', true);
      list.slice().reverse().forEach(function (v) {
        var y = y0 + row[v] * s, on = v === n, d = turned(v, x), W = w * K.clamp(d / top, 0, 1), free = 1; list.some(function (o) { if (o === v) return true; free = Math.min(free, Math.abs(row[o] - row[v]) / 0.8); return false; }); ctx.globalAlpha = Math.max(0.1, free);      /* two rows that change places: the one that goes down is pale while they cross */
        K.text(ctx, N[v][w < 190 ? 1 : 0], x0 + w, y, on ? C.text : C.muted, on ? K.LABEL : K.SMALL, 'right', true); K.text(ctx, deg(d), x0, y, on ? col(v) : C.muted, on ? K.LABEL : K.SMALL, 'left', true);
        L.round(ctx, x0, y + 11, w, 6, 3, 'rgba(255,255,255,0.1)'); if (W > 0.7) { W = Math.max(6, W); L.round(ctx, x0 + w - W, y + 11, W, 6, 3, col(v)); }
      }); ctx.globalAlpha = 1;
      var H = h.value, e = who === 'auto' ? first(H) : who, T = L.DIST[e](H) * 1e6;
      say('בגובה ' + K.fmt(H) + ' ק"מ ' + (e === first(H) ? '<b>' + N[e][0] + '</b> ' + N[e][3] : '<b>' + N[e][0] + '</b>') + ': ' + (T < 0.005 ? 'כמעט אפס.' : L.num(T) + ' מיליוניות ניוטון-מטר. בעשר דקות ' + N[e][4] + (turned(e, H) < 0.005 ? ' כמעט לא' : '') + ' מסובב' + (e === 'mag' ? 'ת' : '') + ' את הלוויין' + (turned(e, H) < 0.005 ? '' : ' <b>' + deg(turned(e, H)) + '</b>') + '. בצילום מותר ' + ALLOWED + '°.'));
    });
  });
})();
