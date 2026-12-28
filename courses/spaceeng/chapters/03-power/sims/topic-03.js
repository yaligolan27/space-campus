/* Space engineering, chapter 3, topic 3: solar panels that grow old. The other drawings of this topic, with real bodies, are in c3-topic-03.js.
   Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;

  /* =====================================================================================
     2. A panel loses power every year: one wing of our satellite from near, over the Earth. Green: the part of it that the satellite needs today.
     Gold: what is left over. Every hit of a particle leaves a dot, and the green part grows to the tip of the wing.
     ===================================================================================== */
  Campus.sim('t3-life', function (host, api) {
    var V = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, K.narrow() ? 1.05 : 0.56), D = Math.PI / 180, need = H.pArray(S.plan, S.te, S.td), GOAL = S.years;
    var a = api.slider({ label: 'שטח הלוחות', min: 1.4, max: 2.6, step: 0.05, value: 1.9, digits: 2, unit: 'מ"ר' });
    var y = api.slider({ label: 'שנים במסלול', min: 0, max: 15, step: 0.5, value: 7, format: years, unit: '' });
    var deg = api.slider({ label: 'ירידה בכל שנה', min: 0.5, max: 5, step: 0.25, value: 1.5, digits: 2, unit: '%' });
    var say = L.say(api);
    api.note('הלוויין שלנו, עם תאים משולשי צומת. הקו המקווקו הוא 487 ואט, מה שהלוחות צריכים לתת באור כדי שההקפה תיסגר. ירידה של 0.5% עד 1.5% בשנה אופיינית למשולש צומת, וכ-3.75% לצורן ישן. הנקודות על הכנף הן להמחשה: כל אחת היא פגיעה שהשאירה פגם.');
    api.onState(function (s) { if (s.d) deg.set(s.d); if (s.y != null) y.set(s.y); if (s.a) a.set(s.a); });
    function years(v) { return K.fmt(v, v % 1 ? 1 : 0); }
    function watts(t) { return H.perM2(S.eff, S.sun) * a.value * H.life(deg.value / 100, t); }
    function boxes() { return L.split(cv, 0.56, 0.5, 0, 160); }
    function graph(ctx) { return L.graph(ctx, boxes()[1], { x: [0, 15], y: [0, 800], xt: [0, 3, 6, 9, 12, 15], yt: [0, 200, 400, 600, 800], yn: 'כמה ואט הלוחות נותנים באור', xn: 'שנים במסלול' }, C); }
    var hand = api.grab(cv, [{ r: 20, at: function () { var P = graph(null); return [P.X(y.value), P.Y(watts(y.value))]; }, set: function (x) { y.set(Math.round(graph(null).XI(x) * 2) / 2); } }], { hint: 'גררו את הנקודה לאורך השנים' });
    V.onPhotos(function () { api.redraw(); });

    api.onDraw(function () {
      var ctx = cv.ctx, B = boxes(), A = B[0], t = y.value, now = watts(t), f = need / now, g = H.wingSize(a.value), y0 = 0.74, w2 = g.w / 2, tip = y0 + g.l * Math.max(1, f), k, i;
      ctx.clearRect(0, 0, cv.w, cv.h);

      /* the camera stands over the wing and looks down along it: the body at the left, the tip at the right */
      var from = 0.22, to = Math.max(2.15, tip + 0.14), el = 50 * D, fov = 24, mid = (from + to) / 2, dist = (to - from) / 2 * 1.04 / Math.tan(fov * D / 2) / Math.min(A.w / A.h, 2.3);
      var c = V.camera({ x: A.x, y: A.y, w: A.w, h: A.h, at: [0, mid, 0], eye: [-dist * Math.cos(el), 0.34, -dist * Math.sin(el)], fov: fov, near: 0.2, far: 900, fit: A.w / A.h, shift: [0, -0.03] });
      L.keep(ctx, 'earth', A, [V.ready, a.value, to], function (x) { V.draw(x, { cam: c, items: [V.earthUnder(-38, 12, 200, S.h)], sun: [-0.5, -0.3, -0.8], shadow: 0, amb: 0.1, shine: 0.3 }); }, 'map');
      var items = H.sat(a.value, { wing: 0 }), old = Math.min(1, t * deg.value / 30);
      items.forEach(function (o) { if (o.k === 2) { o.c = V.mixHex('#16315f', '#3a352f', old * 0.8); o.c = Array.isArray(o.c) ? o.c : V.hex(o.c); } });
      V.draw(ctx, { cam: c, items: items, sun: V.unit([-0.35, -0.35, -0.87]), shine: 0.35, amb: 0.26, shadow: 1.6 });

      /* the part that is needed, and what is left or missing */
      function part(p, q, color, dash) {
        var e = [[-w2, p], [w2, p], [w2, q], [-w2, q]].map(function (o) { return c.at([o[0], o[1], -0.03]); }); ctx.save(); ctx.beginPath(); e.forEach(function (o, n) { if (n) ctx.lineTo(o[0], o[1]); else ctx.moveTo(o[0], o[1]); }); ctx.closePath();
        ctx.fillStyle = color + (dash ? '22' : '40'); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore(); return e;
      }
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      var hits = Math.round(t * deg.value * 9); ctx.fillStyle = 'rgba(3,6,14,0.85)';
      for (k = 0; k < hits; k++) { var h = c.at([(L.rnd(k, 1) - 0.5) * g.w * 0.95, y0 + g.l * (0.02 + 0.96 * L.rnd(k, 2)), -0.03]); ctx.beginPath(); ctx.arc(h[0], h[1], 1 + 1.3 * L.rnd(k, 3), 0, 7); ctx.fill(); }
      var end = y0 + g.l, cut = y0 + g.l * Math.min(1, f), gap = now - need;
      part(y0, cut, C.c); if (f < 0.999) part(cut + 0.004, end, C.you); else if (f > 1.001) part(end, y0 + g.l * f, C.b, true);
      ctx.restore(); Campus.scene(ctx, A.x, A.y, A.w, A.h);
      var p0 = c.at([-w2, (y0 + cut) / 2, 0]), p1 = c.at([w2, f < 1 ? (cut + end) / 2 : (end + y0 + g.l * f) / 2, 0]);
      L.pill(ctx, 'הלוויין צריך ' + K.fmt(need) + ' ואט', p0[0], p0[1] + 16, C.c, { 'in': A });
      L.pill(ctx, gap >= 0.5 ? 'עודף: ' + K.fmt(gap) + ' ואט' : gap <= -0.5 ? 'חסרים ' + K.fmt(-gap) + ' ואט' : 'בדיוק מספיק', p1[0], p1[1] - 16, gap >= 0.5 ? C.you : gap <= -0.5 ? C.b : C.c, { 'in': A });
      L.pill(ctx, t < 0.25 ? 'ביום השיגור' : 'אחרי ' + (t === 1 ? 'שנה' : t === 2 ? 'שנתיים' : years(t) + ' שנים'), A.x + 8, A.y + 16, C.text, { 'in': A, align: 'left' });

      /* its power along the years */
      var P = graph(ctx), b0 = watts(0), out = b0 <= need ? 0 : Math.log(need / b0) / Math.log(1 - deg.value / 100), pts = L.trace(P, watts, 0, 15, 60), x = P.X(Math.min(15, out));
      ctx.save(); ctx.beginPath(); ctx.rect(P.x0, P.y0, x - P.x0, P.y1 - P.y0); ctx.clip(); L.area(ctx, pts, P.y1, C.c + '40'); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(x, P.y0, P.x1 - x, P.y1 - P.y0); ctx.clip(); L.area(ctx, pts, P.y1, C.b + '38'); ctx.restore();
      K.line(ctx, P.X(GOAL), P.y0, P.X(GOAL), P.y1, C.a, 1.5, [3, 4]); K.text(ctx, 'סוף המשימה', P.X(GOAL) + 6, P.y1 - 12, C.a, K.SMALL, 'left', true);
      K.line(ctx, P.x0, P.Y(need), P.x1, P.Y(need), C.text, 1.6, [7, 5]); L.curve(ctx, pts, C.you, 3);
      if (out > 0.05 && out < 15) { K.dot(ctx, x, P.Y(need), 5, C.b); K.text(ctx, 'מספיק ל-' + (out < 0.95 ? K.fmt(out * 12) + ' חודשים' : K.fmt(out, 1) + ' שנים'), x + (out > 8.5 ? -8 : 8), P.Y(need) + (out > 8.5 ? 17 : -13), C.b, K.SMALL, out > 8.5 ? 'right' : 'left', true); }
      K.dot(ctx, P.X(t), P.Y(now), 6.5, C.you); hand.paint(ctx, C.you);
      say('ביום השיגור: ' + K.fmt(b0) + ' ואט. אחרי ' + K.fmt(GOAL) + ' שנים, בסוף המשימה: <b>' + K.fmt(watts(GOAL)) + ' ואט</b>. ' + (watts(GOAL) >= need ? 'הלוחות מספיקים עד הסוף.' : b0 < need ? '<b>הם לא מספיקים כבר ביום הראשון.</b>' : '<b>הם מפסיקים להספיק אחרי ' + K.fmt(out, 1) + ' שנים.</b>'));
    });
  });
})();
