/* Space engineering, chapter 6, the summary: the design card of the link, and the task that closes the chapter (the dish is stuck).
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-link.js (Link) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link;
  Campus.sim('sum-card', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), p = 10, b = 400, how = 'dish', z = 3, st = 2, t = 0, DAY = [null, 0, 0];
    var s = L.log(api, { label: 'הספק הרדיו', min: 1, max: 60, value: 10, format: function (v) { return N.n(v) + ' ואט'; }, onInput: function (v) { p = v; } });
    var q = L.log(api, { label: 'קצב', min: 25, max: 1000, value: 400, format: function (v) { return K.fmt(v, 0) + ' מגה-ביט בשנייה'; }, onInput: function (v) { b = v; } });
    var d = api.choice({ label: 'דחיסה', options: [{ value: '3', label: 'פי 3' }, { value: '6', label: 'פי 6' }, { value: '12', label: 'פי 12' }], value: '3', onChange: function (v) { z = +v; } });
    var g = api.choice({ label: 'תחנות', options: [{ value: '1', label: 'אחת' }, { value: '2', label: 'שתיים' }], value: '2', onChange: function (v) { st = +v; } });
    var c = api.choice({ label: 'האנטנה', options: [{ value: 'dish', label: 'צלחת' }, { value: 'wide', label: 'רחבה' }], value: 'dish', onChange: function (v) { how = v; } });
    var say = L.say(api); api.note('המרווח נמדד במקום הרחוק ביותר, 10 מעלות מעל האופק, בלי גשם. הצורך: 3,360 ג\'יגה-ביט ביום בדחיסה פי 3. פי 6 כבר מוחק פרטים קטנים, ופי 12 מטשטש שדות שלמים.');
    api.onState(function (o) { if (o.p) { p = o.p; s.set(p); } if (o.b) { b = o.b; q.set(b); } if (o.z) { z = o.z; d.set(String(z)); } if (o.st) { st = o.st; g.set(String(st)); } if (o.how) { how = o.how; c.set(how); } });
    L.alive(api, function (dt) { t += dt; });
    function mins(n) { return DAY[n] || (DAY[n] = N.day(n === 2 ? [[15.4, 78.2], [2.5, -72]] : [[15.4, 78.2]], 10, 0).any / 60); }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.42, 0.34), A = G[0], R = G[1], sm = L.small(cv), k = N.link({ p: p, g: how === 'wide' ? N.WIDE : null, m: 0.3, el: 10, b: b * 1e6 }), m = k.over, W = N.watts(p), need = 3360 * 3 / z, down = mins(st) * 60 * b / 1000, pc = m >= 0 ? down / need * 100 : 0;
      ctx.clearRect(0, 0, cv.w, cv.h); var cam = S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: 112, pitch: 27, dist: sm ? 50 : 58, fov: 40, at: [2, 0, 8] }), o = N.over(62, -120 + 30 * Math.sin(t * 0.25), 15.4, 74, 192);
      N.clip(ctx, A, function () { S.stars(ctx, cam, { a: 0.5 }); S.draw(ctx, { cam: cam, items: [o.earth], sun: [0.3, 0.6, -0.74], shadow: 0, amb: 0.14 }); var ring = N.spot(how === 'wide' ? [0, 0, 1] : o.to, how === 'wide' ? 58 : N.beam(0.3) / 2).map(function (v) { return cam.at(v); }), a = cam.at(S.scale([0.33, -0.3, 0.8], 5)); if (a) N.cone(ctx, a, ring, how === 'wide' ? '255,196,110' : '120,200,255', how === 'wide' ? 0.5 : 1.3); S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 25, dish: how === 'wide' ? [205, 62] : o.dish }), [0, 0, 0], null, 5), sun: [0.3, 0.6, -0.74], shine: 0.5, amb: 0.3 }); var e = cam.at(o.at); if (e) { K.ring(ctx, e[0], e[1], 8, m >= 0 ? C.c : C.d, 2.4); K.dot(ctx, e[0], e[1], 3.6, m >= 0 ? C.c : C.d); } }); N.fade(ctx, A, sm ? 12 : 30);
      function col(ok, near) { return ok ? C.c : near ? C.b : C.d; } var x = R.x + 14, w = R.w - 30, rows = [
        ['מרווח', (m >= 0 ? N.n(m, 1) : 'אין קשר') + (m >= 0 ? ' דציבלים, צריך 3' : ''), m / 25, col(m >= 3, m >= 0), 3 / 25], ['תמונות שיורדות ביום', N.n(Math.min(999, pc), 0) + '%, צריך 100', pc / 200, col(pc >= 100, pc >= 80), 0.5],
        ['חשמל בזמן שידור', K.fmt(W, 0) + ' ואט, מותר 70', W / 280, col(W <= 70, W <= 150), 0.25], ['הפרטים בתמונה', { 3: 'כל הפרטים', 6: 'פרטים קטנים אבדו', 12: 'שדות מיטשטשים' }[z], 3 / z, col(z === 3, z === 6)]], step = (R.h - (sm ? 8 : 62)) / rows.length, y = R.y + (sm ? 16 : 62);
      if (!sm) K.text(ctx, 'כרטיס הקשר', x + w, R.y + 26, C.you, K.LABEL, 'right', true); rows.forEach(function (r, i) { L.meter(ctx, x, y + i * step, w, r[0], r[1], K.clamp(r[2], 0, 1), r[3], C, r[4]); });
      say((how === 'wide' ? 'אנטנה רחבה' : 'צלחת') + ': ' + (m >= 0 ? 'מרווח של <b>' + N.n(m, 1) + ' דציבלים</b>' : 'חסרים <b>' + N.n(-m, 1) + ' דציבלים</b>') + ', <b>' + K.fmt(W, 0) + ' ואט</b> של חשמל, והקשר מספיק ל-<b>' + N.n(pc, 0) + '%</b> מהתמונות של היום.');
    });
  });
})();
