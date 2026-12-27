/* Space engineering, chapter 4, summary: the attitude control card of our satellite. Needs sims/00-scene.js, sims/00-tools.js and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, D = L.D, SAT = L.SAT, W4 = 2.31;     /* four tilted wheels, along one axis */
  L.card = function (o) {
    var th = o.th * D, T = 4 * th * SAT.I / (o.t * o.t), H = 2 * th * SAT.I / o.t, left = o.days * 1.0, cap = W4 * o.h, tq = W4 * o.q;
    return { T: T, H: H, tq: tq, cap: cap, mT: tq / T, mH: cap / (H + left), dump: left / (o.rod * 30e-6 * 0.75) / 60, kg: 4 * (1.2 + 0.7 * o.h) + 3 * 0.045 * o.rod, W: 4 * (T / W4) * 250 / 0.7, left: left };
  };
  Campus.sim('sum-card', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), u = 0, dir = 1, wait = 0;
    var th = api.slider({ label: 'סיבוב', min: 10, max: 60, step: 5, value: 30, format: function (v) { return K.fmt(v) + '°'; }, unit: '' });
    var t = api.slider({ label: 'זמן הסיבוב', min: 15, max: 90, step: 1, value: 50, digits: 0, unit: 'שניות' });
    var q = api.slider({ label: 'מומנט של גלגל', min: 0.02, max: 0.3, step: 0.01, value: 0.1, digits: 2, unit: 'נ·מ' });
    var h = api.slider({ label: 'תנע של גלגל', min: 1, max: 12, step: 0.5, value: 4, digits: 1, unit: 'נ·מ·ש' });
    var d = api.slider({ label: 'ימים בין פריקות', min: 1, max: 8, step: 1, value: 1, digits: 0, unit: '' });
    var r = api.slider({ label: 'מוטות מגנטיים', min: 5, max: 60, step: 5, value: 30, digits: 0, unit: 'אמפר·מ²' });
    var say = L.say(api), view = L.view(api, cv, { yaw: 48, pitch: 20, dist: 7.6, fov: 34, at: [0, 0, 0] });
    api.note('ארבעה גלגלים בפירמידה, והתמד של 120 ק"ג·מ². ההפרעות מוסיפות ניוטון-מטר-שנייה אחד ביממה. המסה של הגלגלים והמוטות והחשמל הם הערכות לפי מתקנים שנמכרים היום.');
    api.onState(function (s) { if (s.th) th.set(s.th); if (s.t) t.set(s.t); if (s.q) q.set(s.q); if (s.h) h.set(s.h); if (s.d) d.set(s.d); if (s.r) r.set(s.r); });
    L.alive(api, function (dt) { if (!dt) return; if (wait > 0) { wait -= dt; return false; } u += dir * dt * 6 / t.value; if (u >= 1) { u = 1; dir = -1; wait = 1.2; } if (u <= 0) { u = 0; dir = 1; wait = 1.2; } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.42, 0.4), A = G[0], R = G[1], sm = L.small(cv), c = L.card({ th: th.value, t: t.value, q: q.value, h: h.value, days: d.value, rod: r.value }), v = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u), cam = view(A);
      function st(x) { return x >= 1.25 ? C.c : x >= 1 ? C.you : C.d; } var gw = st(Math.min(c.mT, c.mH)), gr = st(98 / c.dump * 1.25);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 }); var sp = u * 4000;
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 20, open: 0.9, dim: 0.4, spin: [sp, sp, sp, sp], glow: { w1: gw, w2: gw, w3: gw, w4: gw, rodx: gr, rody: gr, rodz: gr } }), [0, 0, 0], S.turn([1, 0, 0], -th.value * (v - 0.5))), sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.24 });
      var x = R.x + 12, W = R.w - 26, rows = [['מומנט', 'צריך ' + K.fmt(c.T, 2) + ', יש ' + K.fmt(c.tq, 2) + ' נ·מ', c.mT / 2.5, st(c.mT)], ['תנע', 'צריך ' + K.fmt(c.H + c.left, 1) + ', יש ' + K.fmt(c.cap, 1) + ' נ·מ·ש', c.mH / 5, st(c.mH)], ['פריקה', K.fmt(c.dump, 0) + ' דקות, מותר 98', c.dump / 196, gr], ['חשמל בסיבוב', K.fmt(c.W, 0) + ' ואט, בתקציב 60', c.W / 240, c.W <= 66 ? C.c : c.W <= 130 ? C.you : C.d], ['מסה', K.fmt(c.kg, 0) + ' ק"ג, תוכנן 20', c.kg / 60, c.kg <= 21 ? C.c : c.kg <= 32 ? C.you : C.d]], step = (R.h - (sm ? 6 : 44)) / rows.length, y = R.y + (sm ? 10 : 44);
      if (!sm) K.text(ctx, 'כרטיס בקרת המצב', x + W, R.y + 20, C.you, K.LABEL, 'right', true);
      rows.forEach(function (o, i) { L.meter(ctx, x, y + i * step, W, o[0], o[1], o[2], o[3], C, i === 0 ? 1.25 / 2.5 : i === 1 ? 1.25 / 5 : i === 2 ? 0.5 : i === 3 ? 0.25 : 20 / 60); });
      var worst = Math.min(c.mT, c.mH), bad = c.mT < c.mH ? 'מומנט' : 'תנע'; say(worst < 1 ? 'הגלגלים לא מספיקים: חסר <b>' + bad + '</b>.' : worst < 1.25 ? 'זה עובד, אבל <b>בלי מרווח</b>: ה' + bad + ' גבולי.' : c.dump > 98 ? 'הסיבוב בסדר, אבל <b>הפריקה לא נגמרת</b> בתוך הקפה.' : 'הכול מסתדר, עם מרווח של <b>' + K.fmt((worst - 1) * 100, 0) + '%</b> לפחות.');
    });
  });
})();
