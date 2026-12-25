/* Space engineering, chapter 5, summary: the temperature card of "our satellite". Needs sims/00-scene.js, 00-tools.js, 01-heat.js and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat;
  /* with shutters the radiator sends out between 0.14 and 0.74 of a black body, opening from 10 to 25 degrees */
  function shut(Q, A) { var a = -150, b = 250, k, m, e; for (k = 0; k < 50; k++) { m = (a + b) / 2; e = 0.14 + 0.6 * K.clamp((m - 10) / 15, 0, 1); if ((e * A + 0.122) * H.w(m) - 27 - 62 * e * A < Q) a = m; else b = m; } return a; }
  H.card = function (o) {
    var f = o.lv ? shut : function (Q, A) { return H.body(Q, A); }, hot = f(o.q, o.a), cold = f(H.COLD + o.h, o.a);
    return { hot: hot, cold: cold, kg: 3.6 * o.a + (o.lv ? 4.5 * o.a : 0) + 0.02 * o.h, W: H.COLD + o.h };
  };
  Campus.sim('sum-card', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = 0, lv = false;
    var q = api.slider({ label: 'חום ביום החם', min: 150, max: 300, step: 5, value: 200, digits: 0, unit: 'ואט' });
    var a = api.slider({ label: 'שטח המקרן', min: 0.3, max: 1.4, step: 0.05, value: 0.6, digits: 2, unit: 'מ"ר' });
    var h = api.slider({ label: 'מחממים ביום הקר', min: 0, max: 100, step: 5, value: 40, digits: 0, unit: 'ואט' });
    var g = api.toggle({ label: 'תריסים', value: false, onChange: function (v) { lv = v; } });
    var say = L.say(api);
    api.note('היום הקר הוא מצב בטוח: 125 ואט חום ועוד המחממים. המסה היא הערכה: 3.6 קילוגרם לכל מטר רבוע של מקרן, ועוד 4.5 לתריסים.');
    api.onState(function (s) { if (s.q) q.set(s.q); if (s.a) a.set(s.a); if (s.h != null) h.set(s.h); if (s.lv != null) { lv = !!s.lv; g.set(lv); } });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.4, 0.42), A = G[0], R = G[1], sm = L.small(cv), c = H.card({ q: q.value, a: a.value, h: h.value, lv: lv }), y0 = sm ? 0 : 0, two = [[c.hot, 'היום החם'], [c.cold, 'היום הקר']], k;
      ctx.clearRect(0, 0, cv.w, cv.h);
      two.forEach(function (d, i) {
        var B = sm ? { x: A.x + (1 - i) * A.w / 2, y: A.y, w: A.w / 2, h: A.h } : { x: A.x, y: A.y + i * A.h / 2, w: A.w, h: A.h / 2 }, cam = S.orbitCam({ x: B.x, y: B.y, w: B.w, h: B.h, yaw: -50, pitch: 14, dist: sm ? 6.4 : 5.4, fov: 34, at: [0, -0.1, sm ? 0.25 : 0.1] }), T = d[0], hh = Math.min(1.2, a.value / 0.8), ok = T >= 10 && T <= 30;
        S.stars(ctx, cam, { a: 0.4 }); S.draw(ctx, { cam: cam, items: S.sat({ open: 1, wing: 0, glow: i && h.value ? { tank: '#ff8a4a' } : {}, heat: function (id) { return /^(wing|star|gps|suns|mag|sband|earth|motor|fx|fy|fz|frame|dish|thr)/.test(id) ? null : H.col(T); } }).concat([{ id: 'rad', m: 'box', M: S.mat([0, -0.515, 0], null, [0.8, 0.02, hh]), c: H.col(T), e: H.col(T), ek: 0.4, r: 0.6 }]), sun: i ? [0.6, 0.5, -0.5] : [0.3, 0.8, -0.6], shine: 0.3, amb: 0.3 });
        L.pill(ctx, d[1] + ': ' + H.deg(T), B.x + B.w / 2, B.y + B.h - 14, ok ? C.c : '#ff9c66', { font: K.LABEL, 'in': B });
      });
      function st(ok, near) { return ok ? C.c : near ? C.you : C.d; } var x = R.x + 12, W = R.w - 26, rows = [
        ['היום החם', H.deg(c.hot) + ', מותר עד ' + H.deg(30), (c.hot + 20) / 80, st(c.hot <= 25, c.hot <= 30), 45 / 80], ['היום הקר', H.deg(c.cold) + ', מותר מ-' + H.deg(10), (c.cold + 20) / 80, st(c.cold >= 10, c.cold >= 5), 30 / 80],
        ['חשמל ביום הקר', K.fmt(c.W, 0) + ' ואט, מותר 175', c.W / 240, st(c.W <= 175, c.W <= 190), 175 / 240], ['מסה', K.fmt(c.kg, 1) + ' ק"ג, תוכנן 5', c.kg / 14, st(c.kg <= 5, c.kg <= 8), 5 / 14]], step = (R.h - (sm ? 6 : 60)) / rows.length, y = R.y + (sm ? 10 : 60);
      if (!sm) K.text(ctx, 'כרטיס הטמפרטורה', x + W, R.y + 24, C.you, K.LABEL, 'right', true);
      rows.forEach(function (o, i) { L.meter(ctx, x, y + i * step, W, o[0], o[1], K.clamp(o[2], 0, 1), o[3], C, o[4]); });
      var bad = c.hot > 30 ? 'חם מדי ביום החם' : c.cold < 10 ? 'קר מדי ביום הקר' : null;
      say('ביום החם <b>' + H.say(c.hot) + '</b>, ביום הקר <b>' + H.say(c.cold) + '</b>. ' + (bad ? 'עדיין <b>' + bad + '</b>.' : c.W > 175 ? 'שני הימים בתחום, אבל <b>אין מספיק חשמל</b> למחממים.' : 'שני הימים בתחום המותר, עם <b>' + K.fmt(c.kg, 1) + '</b> ק"ג.'));
    });
  });
})();
