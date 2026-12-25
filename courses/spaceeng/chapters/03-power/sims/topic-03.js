/* Space engineering, chapter 3, topic 3: solar panels that grow old. The other drawings of this topic, with real bodies, are in c3-topic-03.js.
   Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;

  /* =====================================================================================
     2. A panel loses power every year.
     ===================================================================================== */
  Campus.sim('t3-life', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.46);
    var a = api.slider({ label: 'שטח הלוחות', min: 1, max: 4, step: 0.05, value: 1.9, digits: 2, unit: 'מ"ר' });
    var deg = api.slider({ label: 'ירידה בכל שנה', min: 0.5, max: 5, step: 0.25, value: 1.5, digits: 2, unit: '%' });
    var y = api.slider({ label: 'אורך המשימה', min: 1, max: 15, step: 1, value: 7, digits: 0, unit: 'שנים' });
    var out = api.readout();
    api.note('הלוויין שלנו: תאים משולשי צומת. הקו המקווקו הוא 487 ואט, מה שהלוחות צריכים לתת באור כדי שההקפה תיסגר. ירידה של 0.5% עד 1.5% בשנה אופיינית למשולש צומת, וכ-3.75% לצורן ישן.');
    api.onState(function (s) { if (s.d) deg.set(s.d); if (s.y) y.set(s.y); if (s.a) a.set(s.a); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 46, x1: w - 12, y0: 16, y1: h - 36, xmin: 0, xmax: 15, ymin: 0, ymax: 1200 }, P = H.plot(o), need = H.pArray(S.plan, S.te, S.td), k, up = [], b0 = H.perM2(S.eff, S.sun) * a.value;
      ctx.clearRect(0, 0, w, h); o.xt = [0, 3, 6, 9, 12, 15]; o.yt = [0, 300, 600, 900, 1200]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return K.fmt(v); });
      for (k = 0; k < 60; k++) { var t = 15 * k / 60, p = b0 * H.life(deg.value / 100, t), good = p >= need; H.col(ctx, P.X(t), P.X(t + 0.25), P.Y(p), o.y1, (good ? C.c : C.b) + (t < y.value ? '66' : '22')); }
      for (k = 0; k <= 60; k++) up.push([P.X(k / 4), P.Y(b0 * H.life(deg.value / 100, k / 4))]);
      H.curve(ctx, up, C.you, 3); K.line(ctx, o.x0, P.Y(need), o.x1, P.Y(need), C.text, 2, [7, 5]); K.line(ctx, P.X(y.value), o.y0, P.X(y.value), o.y1, C.a, 2);
      K.tag(ctx, 'סוף המשימה', P.X(y.value) + (y.value > 10 ? -6 : 6), o.y0 + 12, C.a, K.SMALL, y.value > 10 ? 'right' : 'left', true);
      K.tag(ctx, 'דרוש: ' + K.fmt(need) + ' ואט', o.x0 + 12, P.Y(need) + 16, C.text, K.SMALL, 'left', true);
      K.text(ctx, 'שנים במסלול', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      var end = b0 * H.life(deg.value / 100, y.value), lasts = b0 >= need ? Math.log(need / b0) / Math.log(1 - deg.value / 100) : 0;
      out.set('ביום הראשון: ' + K.fmt(b0) + ' ואט. בסוף המשימה: <b>' + K.fmt(end) + ' ואט</b>. ' + (end >= need ? 'הלוחות מספיקים עד הסוף.' : b0 < need ? '<b>הם לא מספיקים כבר ביום הראשון.</b>' : '<b>הם מפסיקים להספיק אחרי ' + K.fmt(lasts, 1) + ' שנים.</b>'));
    });
  });
})();
