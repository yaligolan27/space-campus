/* Space engineering, chapter 3, summary: the power card of our imaging satellite (700 km, 35 minutes of shadow).
   Needs sims/00-kit.js (window.HN03) and the course kit (window.ApolloKit). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;
  var CELL = { tri: ['משולש צומת', 0.30, 0.015], si: ['צורן', 0.17, 0.0375] };
  Campus.sim('sum-card', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.8 : 0.54), ck = 'tri';
    var p = api.slider({ label: 'צריכה ממוצעת', min: 100, max: 500, step: 5, value: 200, digits: 0, unit: 'ואט' });
    var mg = api.slider({ label: 'מרווח', min: 0, max: 50, step: 5, value: 20, digits: 0, unit: '%' });
    var y = api.slider({ label: 'שנות משימה', min: 1, max: 15, step: 1, value: 7, digits: 0, unit: '' });
    var cc = api.choice({ label: 'התאים', options: [{ value: 'tri', label: 'משולש צומת' }, { value: 'si', label: 'צורן' }], value: 'tri', onChange: function (v) { ck = v; } });
    var out = api.readout();
    api.note('המסלול קבוע: 700 ק"מ, 35 דקות צל ו-63 דקות אור. סוללת ליתיום-יון, 130 ואט-שעה לק"ג. עומק הפריקה הוא הגדול ביותר שהסוללה שורדת לאורך כל המשימה.');
    api.onState(function (s) { if (s.p) p.set(s.p); if (s.mg != null) mg.set(s.mg); if (s.y) y.set(s.y); if (s.c) { ck = s.c; cc.set(s.c); } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, c = CELL[ck], P = p.value * (1 + mg.value / 100), Pa = H.pArray(P, S.te, S.td), wm = H.perM2(c[1], S.sun) * H.life(c[2], y.value), A = Pa / wm;
      var n = y.value * 365.25 * 1440 / S.T, dod = Math.round(H.dodFor(n) * 100) / 100, E = P * S.te / 60 / 0.9, wh = E / dod, kg = wh / 130;
      ctx.clearRect(0, 0, w, h);
      /* wide: the card on the right and the satellite beside it. Phone: one low card, with a small satellite in the empty corner beside the short numbers. */
      var cw = nar ? w - 12 : w * 0.54, cx0 = nar ? 6 : w - 10 - cw, ch = nar ? h - 8 : Math.min(h - 16, 350), cy0 = (h - ch) / 2, x = cx0 + cw - 14, lh = Math.min(nar ? 46 : 39, (ch - (nar ? 26 : 40)) / (nar ? 7.6 : 7.8)), yy = cy0 + (nar ? 20 : 24), off = nar ? Math.min(150, w * 0.4 + 10) : 130;
      H.round(ctx, cx0, cy0, cw, ch, 12, C.panel || C.bg2, C.line, 1.5);
      K.text(ctx, 'כרטיס חשמל: לוויין צילום, 700 ק"מ', x, yy, C.you, K.LABEL, 'right', true); yy += lh + (nar ? 2 : 4);
      var y0 = yy - lh / 2, y1 = y0 + 6 * lh;
      [['צריכה לתכנון', K.fmt(P) + ' ואט'], ['הלוחות נותנים באור', K.fmt(Pa) + ' ואט'], ['מטר רבוע בסוף החיים', K.fmt(wm) + ' ואט'], ['שטח הלוחות', K.fmt(A, 1) + ' מ"ר'], ['צללים במשימה', K.fmt(H.tidy2(n))], ['עומק פריקה מותר', K.fmt(dod * 100) + '%'], ['סוללה', K.fmt(Math.round(wh / 10) * 10) + ' ואט-שעה, ' + K.fmt(kg, 1) + ' ק"ג']].forEach(function (q) {
        K.text(ctx, q[0], x, yy, C.muted, K.SMALL, 'right', true); K.text(ctx, q[1], x - off, yy, C.text, K.SMALL, 'right', true); yy += lh;
      });
      var ax0 = nar ? cx0 + 10 : 14, aw = nar ? x - off - 70 - ax0 : w - cw - 40, ax = ax0 + aw / 2, ay = nar ? y0 + (y1 - y0) * 0.3 : cy0 + ch * 0.36, sc = Math.min(aw / 5.8, (nar ? (y1 - y0) * 0.5 : ch * 0.5) / 1.9), hg = A > 4.4 ? A / 4.4 : 1, L = A / 2 / hg, k;
      H.round(ctx, ax - 0.4 * sc, ay - 0.5 * sc, 0.8 * sc, sc, nar ? 2 : 4, C.you, C.text, 1);
      [-1, 1].forEach(function (d) { var x0 = d > 0 ? ax + 0.45 * sc : ax - (0.45 + L) * sc; H.rect(ctx, x0, ay - hg * sc / 2, L * sc, hg * sc, C.a + 'cc', C.text); for (k = 1; k < 4; k++) K.line(ctx, x0 + L * sc * k / 4, ay - hg * sc / 2, x0 + L * sc * k / 4, ay + hg * sc / 2, 'rgba(255,255,255,0.35)', 1); });
      if (!nar) K.text(ctx, 'כנפיים: ' + K.fmt(A, 1) + ' מ"ר', ax, ay - Math.max(1, hg) * sc / 2 - 12, C.text, K.SMALL, 'center', true);
      var bh = (nar ? (y1 - y0) * 0.22 : ch * 0.27) * Math.sqrt(Math.min(wh, 3500) / 1500), bw = bh * 1.3, by = nar ? y1 - 6 : cy0 + ch - 4, bx = ax - (nar ? 0 : 14); H.battery(ctx, bx - bw / 2, by - bh, bw, bh, 1, C.c + '55', C); H.rect(ctx, bx - bw / 2 + 4, by - bh + 4, bw - 8, (bh - 8) * dod, C.you + 'cc');
      if (!nar) K.text(ctx, 'סוללה', bx + bw / 2 + 8, by - bh / 2, C.text, K.SMALL, 'left', true);
      var dA = A - 1.87, dk = kg - 6;
      out.set('לוחות של <b>' + K.fmt(A, 1) + ' מ"ר</b> וסוללה של <b>' + K.fmt(Math.round(wh / 10) * 10) + ' ואט-שעה</b>.' + (Math.abs(dA) < 0.06 && Math.abs(dk) < 0.15 ? ' זה הלוויין שתכננו בפרק.' : ' לעומת הלוויין שלנו: ' + (dA >= 0 ? 'עוד ' : 'פחות ') + K.fmt(Math.abs(dA), 1) + ' מ"ר, ' + (dk >= 0 ? 'עוד ' : 'פחות ') + K.fmt(Math.abs(dk), 1) + ' ק"ג סוללה.'));
    });
  });
})();
