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
      var ym = 4.2, P = L.graph(ctx, R, { x: [0, END], y: [0, ym * (shape === 'open' ? 1 : 1.95)], xt: [0, 20, 40, 60], yt: shape === 'open' ? [0, 1, 2, 3, 4] : [0, 2, 4, 6, 8], xn: sm ? null : 'שניות', yn: 'קצב הסיבוב, מעלות בשנייה' }, C), pts = [], done = [];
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
    L.alive(api, function (dt) { body = (body + rate() * dt * 3) % 360; wh = (wh + w.value / 6000 * 420 * dt) % 360; });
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
     5. The small turning forces of space against altitude.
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
    var C = api.colors, cv = L.canvas(api, 0.6), N = [['mag', 'מגנטיות שנשארה בגוף', '#e97a9b'], ['air', 'אוויר דליל', '#6aa9e9'], ['sun', 'אור השמש', '#ffcf6b'], ['grav', 'הפרש הכבידה', '#7ccf9b']];
    var h = L.log(api, { label: 'גובה', min: 200, max: 36000, value: 700, unit: 'ק"מ', format: function (v) { return K.fmt(v); } });
    var say = L.say(api);
    api.note('חישוב ללוויין שלנו: שטח של 3 מטר רבוע, מרכז הלחץ במרחק 20 ס"מ ממרכז המסה, ומגנטיות שארית של אמפר-מטר רבוע אחד. שני הצירים קופצים פי עשרה.');
    api.onState(function (s) { if (s.h) h.set(s.h); });
    function box() { return L.small(cv) ? { x: 0, y: 0, w: cv.w, h: cv.h } : { x: 0, y: 0, w: cv.w * 0.66, h: cv.h }; }
    var O = { x: [200, 36000], y: [1e-8, 1e-1], xlog: true, ylog: true, xt: [200, 700, 2000, 10000, 36000], yt: [1e-8, 1e-6, 1e-4, 1e-2], fy: function (v) { return v < 5e-8 ? 'מאית מיליונית' : v < 5e-6 ? 'מיליונית' : v < 5e-4 ? 'מאה מיליוניות' : 'מאית'; }, xn: 'גובה בק"מ', yn: 'מומנט בניוטון-מטר', pad: [84, 28, 14, 40] };
    var g = api.grab(cv, [{ at: function () { var P = L.graph(null, box(), O); return [P.X(h.value), P.y1]; }, set: function (x) { h.set(L.graph(null, box(), O).XI(x)); }, r: 26, hit: function (x, y) { var P = L.graph(null, box(), O); return Math.abs(x - P.X(h.value)) < 26 && y > P.y0; } }], { hint: 'גררו את הקו' });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), b = box(), P, sum = 0, big = null; ctx.clearRect(0, 0, cv.w, cv.h); P = L.graph(ctx, b, O, C);
      N.forEach(function (n) { var pts = [], k; for (k = 0; k <= 90; k++) { var x = 200 * Math.pow(180, k / 90), y = L.DIST[n[0]](x); if (y < 1e-8) break; pts.push([P.X(x), P.Y(y)]); } L.curve(ctx, pts, n[2], 3); });
      var X = P.X(h.value); K.line(ctx, X, P.y0, X, P.y1, C.text, 1.5, [4, 4]); K.dot(ctx, X, P.y1, 6, C.you); g.paint(ctx, C.you);
      N.forEach(function (n) { var v = L.DIST[n[0]](h.value); sum += v; if (!big || v > big[1]) big = [n[1], v]; if (v > 1e-8) K.dot(ctx, X, P.Y(v), 4.5, n[2]); });
      if (sm) { var y = P.y0 + 12; N.forEach(function (n, i) { K.text(ctx, n[1], P.x1 - 4, y + i * 17, n[2], K.SMALL, 'right', true); }); }
      else { var x0 = b.w + 14, W = cv.w - x0 - 16; K.text(ctx, 'בגובה ' + K.fmt(h.value) + ' ק"מ', x0 + W, 30, C.text, K.LABEL, 'right', true);
        N.forEach(function (n, i) { var v = L.DIST[n[0]](h.value); L.meter(ctx, x0, 66 + i * 54, W, n[1], v < 1e-8 ? 'זניח' : L.num(v * 1e6) + ' מיליוניות', K.clamp(Math.log(v / 1e-8) / Math.log(1e7), 0, 1), n[2], C); });
        K.text(ctx, 'ביממה מצטבר', x0 + W, 66 + 4 * 54 + 6, C.muted, K.SMALL, 'right', true); K.text(ctx, L.num(day()) + ' נ·מ·ש', x0, 66 + 4 * 54 + 6, C.you, K.LABEL, 'left', true); }
      say('בגובה ' + K.fmt(h.value) + ' ק"מ הגורם החזק הוא <b>' + big[0] + '</b>, ' + L.num(big[1] * 1e6) + ' מיליוניות ניוטון-מטר. בכל יממה מצטברים כ-' + L.num(day()) + ' ניוטון-מטר-שנייה.');
    });
    /* most of the magnetic push changes its direction along the orbit; about a fifth of it, and all the rest, pile up */
    function day() { return (L.DIST.air(h.value) + L.DIST.grav(h.value) + L.DIST.sun() + L.DIST.mag(h.value) * 0.08) * 86400; }
  });
})();
