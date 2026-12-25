/* Space engineering, chapter 3, summary: the power card of our imaging satellite (700 km, 35 minutes of shadow). The wings and the battery grow with what is asked of them.
   Needs sims/00-kit.js, c0-power.js and c3-topic-03.js (window.HN03), 00-scene.js, 00-tools.js and the course kit (window.ApolloKit). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, SAT = H.SAT, ONE = 50;      /* watt-hours in one cell of the drawing, as in topic 4 */
  var CELL = { tri: ['משולש צומת', 0.30, 0.015], si: ['צורן', 0.17, 0.0375] };
  Campus.sim('sum-card', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), ck = 'tri', still = H.still(cv, C);
    var p = api.slider({ label: 'צריכה ממוצעת', min: 100, max: 500, step: 5, value: 200, digits: 0, unit: 'ואט' });
    var mg = api.slider({ label: 'מרווח', min: 0, max: 50, step: 5, value: 20, digits: 0, unit: '%' });
    var y = api.slider({ label: 'שנות משימה', min: 1, max: 15, step: 1, value: 7, digits: 0, unit: '' });
    var cc = api.choice({ label: 'התאים', options: [{ value: 'tri', label: 'משולש צומת' }, { value: 'si', label: 'צורן' }], value: 'tri', onChange: function (v) { ck = v; } });
    var out = api.readout();
    api.note('המסלול קבוע: 700 ק"מ, 35 דקות צל ו-63 דקות אור. סוללת ליתיום-יון, 130 ואט-שעה לק"ג, וכל גליל בציור הוא ' + ONE + ' ואט-שעה. עומק הפריקה הוא הגדול ביותר שהסוללה שורדת לאורך כל המשימה. הלוויין והלוחות מצוירים באותו קנה מידה, והסוללה מוגדלת.');
    api.onState(function (s) { if (s.p) p.set(s.p); if (s.mg != null) mg.set(s.mg); if (s.y) y.set(s.y); if (s.c) { ck = s.c; cc.set(s.c); } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.44), A = G[0], R = G[1], sm = L.small(cv), c = CELL[ck], P = p.value * (1 + mg.value / 100), Pa = H.pArray(P, SAT.te, SAT.td), wm = H.perM2(c[1], SAT.sun) * H.life(c[2], y.value), area = Pa / wm;
      var n = y.value * 365.25 * 1440 / SAT.T, dod = Math.round(H.dodFor(n) * 100) / 100, E = P * SAT.te / 60 / 0.9, wh = E / dod, kg = wh / 130, f = K.fmt, up = R.x < A.x + A.w / 2, u = up ? 0.6 : 0.56;
      /* the satellite with its battery under it, or beside it where the whole pair stands above the numbers */
      var B1 = up ? { x: A.x + A.w * (1 - u), y: A.y, w: A.w * u, h: A.h - 26 } : { x: A.x, y: A.y, w: A.w, h: A.h * u - 26 }, B2 = up ? { x: A.x + 5, y: A.y, w: A.w * (1 - u) - 8, h: A.h - 26 } : { x: A.x, y: A.y + A.h * u + 12, w: A.w, h: A.h * (1 - u) - 42 };
      var bat = 'סוללה: ' + f(Math.round(wh / 10) * 10) + ' ואט-שעה' + (sm ? '' : ', ' + f(kg, 1) + ' ק"ג'), N = Math.max(1, Math.round(wh / ONE)), m = Math.max(2, Math.round(Math.sqrt(N / 2.4))), a = Math.ceil(N / m), T = H.STEP / 2, x = Math.max(a, 9) * T, d = Math.max(m, 3) * T, cam = H.near(B1, area);
      ctx.clearRect(0, 0, cv.w, cv.h);
      still([N, dod, Math.round(area * 50)].join(), function (g) {
        S.draw(g, { cam: cam, items: H.winged(area, 0.35), sun: H.LIGHT, shine: 0.35, amb: 0.24, shadow: 2.6 });
        S.draw(g, { cam: H.eye(B2, [0.9, -4.2, 1.9], [0, 0, 0.1], [[-x, -d, 0], [x, -d, 0], [-x, d, 0.32], [x, d, 0.32]], 0.03, true), items: H.cells([0, 0, 0.012], 1, 1 - dod, C.c, { n: a, m: m, count: N, used: dod, usedColor: C.you }), sun: [-0.45, -0.6, 0.85], shine: 0.35, amb: 0.36, shadow: 0 });
      });
      H.had(ctx, cam);
      L.pill(ctx, 'לוחות: ' + f(area, 1) + ' מ"ר', B1.x + B1.w / 2, B1.y + B1.h + 12, C.a, { font: K.LABEL, 'in': cv }); L.pill(ctx, bat, B2.x + B2.w / 2, B2.y + B2.h + 12, C.c, { font: L.wide(ctx, bat, K.LABEL) + 18 > B2.w ? K.SMALL : K.LABEL, 'in': cv });
      /* what each of the two comes from */
      var X = R.x + 12, W = R.w - 26, one = [['צריכה לתכנון', f(P) + ' ואט'], ['הלוחות נותנים באור', f(Pa) + ' ואט'], ['מטר רבוע של לוחות, בסוף החיים', f(wm) + ' ואט']], two = [['צללים במשימה', f(H.tidy2(n))], ['עומק פריקה מותר', f(dod * 100) + '%', C.you]];
      if (sm) L.rows(ctx, X, R.y + 14, W, one.concat(two, [['מסת הסוללה', f(kg, 1) + ' ק"ג']]), C, Math.min(34, (R.h - 8) / 6));
      else {
        K.text(ctx, 'כרטיס החשמל: לוויין צילום, 700 ק"מ', X + W, R.y + 20, C.you, K.LABEL, 'right', true);
        var st = Math.min(36, (B1.h - 30) / 3); L.rows(ctx, X, Math.max(R.y + 52, B1.y + B1.h / 2 - st + 8), W, one, C, st); K.line(ctx, X, B2.y - 9, X + W, B2.y - 9, C.line, 1); L.rows(ctx, X, B2.y + B2.h / 2 - st / 2 + 4, W, two, C, st);
      }
      var dA = area - 1.87, dk = kg - 6;
      out.set('לוחות של <b>' + f(area, 1) + ' מ"ר</b> וסוללה של <b>' + f(Math.round(wh / 10) * 10) + ' ואט-שעה</b>.' + (Math.abs(dA) < 0.06 && Math.abs(dk) < 0.15 ? ' זה הלוויין שתכננו בפרק.' : ' לעומת הלוויין שלנו: ' + (dA >= 0 ? 'עוד ' : 'פחות ') + f(Math.abs(dA), 1) + ' מ"ר, ' + (dk >= 0 ? 'עוד ' : 'פחות ') + f(Math.abs(dk), 1) + ' ק"ג סוללה.'));
    });
  });
})();
