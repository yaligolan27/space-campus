/* Chapter 2, topic 4: the rocket equation. The share of the propellant in the mass against the velocity change.
   The launcher that burns portion by portion, the tank of a satellite and the single stage are in c4-topic-04.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     The share of propellant against the velocity change, for four engines (linear axes).
     ===================================================================================== */
  var ENG = [['הידרזין, 220 ש\'', 220, 'b'], ['דו-רכיבי, 320 ש\'', 320, 'd'], ['נפט וחמצן, 340 ש\'', 340, 'a'], ['מימן וחמצן, 450 ש\'', 450, 'c'], ['חשמלי, 1,600 ש\'', 1600, 'you']];
  Campus.sim('t4-ratio', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.6), sel = 2, dv = 3000;
    var pick = api.choice({ label: 'מנוע', options: ENG.map(function (e, k) { return { value: k, label: e[0] }; }), value: 2, onChange: function (v) { sel = v; } });
    var sd = api.slider({ label: 'שינוי מהירות', min: 0, max: 12000, step: 100, value: dv, unit: 'מ/ש', digits: 0, onInput: function (v) { dv = v; } });
    var out = api.readout();
    api.note('כמה מהמסה בתחילת התמרון היא דלק, לפי משוואת הרקטה. הקווים האנכיים: מסלול נמוך מהקרקע (כולל ההפסדים), ומעבר מ-GTO ל-GEO.');
    api.onState(function (s) { if (s.e != null) pick.set(s.e); if (s.dv != null) sd.set(s.dv); });
    function box() { return { x0: 50, x1: cv.w - 14, y0: 18, y1: cv.h - 40, xmin: 0, xmax: 12000, ymin: 0, ymax: 1 }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(dv), P.Y(H.propFrac(dv, H.cOf(ENG[sel][1])))]; },
      set: function (x) { sd.set(Math.round(H.plot(box()).XI(x) / 100) * 100); } }], { hint: 'גררו את הנקודה לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), k;
      ctx.clearRect(0, 0, w, h);
      [0.25, 0.5, 0.75, 1].forEach(function (v) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), 'rgba(255,255,255,0.07)', 1); K.text(ctx, Math.round(v * 100) + '%', o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      [0, 2000, 4000, 6000, 8000, 10000, 12000].forEach(function (v) { K.text(ctx, K.fmt(v / 1000), P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'שינוי מהירות (ק"מ/ש)', (o.x0 + o.x1) / 2, o.y1 + 27, C.muted, K.SMALL, 'center', true);
      [[9400, 'למסלול נמוך', -5, 'right'], [1500, 'GTO ל-GEO', 5, 'left']].forEach(function (m) { K.line(ctx, P.X(m[0]), o.y0, P.X(m[0]), o.y1, C.muted, 1, [3, 4]); K.text(ctx, m[1], P.X(m[0]) + m[2], o.y1 - 10, C.muted, K.NUMS, m[3], true); });
      H.frame(ctx, o, C);
      ENG.forEach(function (e, j) {
        var pts = [];
        for (k = 0; k <= 120; k++) { var v = k * 100; pts.push([P.X(v), P.Y(H.propFrac(v, H.cOf(e[1])))]); }
        H.curve(ctx, pts, j === sel ? C[e[2]] : C[e[2]] + '55', j === sel ? 3 : 1.5);
      });
      var f = H.propFrac(dv, H.cOf(ENG[sel][1])), R = H.massRatio(dv, H.cOf(ENG[sel][1]));
      K.dot(ctx, P.X(dv), P.Y(f), 7, C.you); hand.paint(ctx);
      out.set(ENG[sel][0] + ', ' + K.fmt(dv) + ' מ/ש: יחס מסות <b>' + K.fmt(R, R < 10 ? 2 : 0) + '</b>. <b>' + K.fmt(f * 100, f > 0.99 ? 1 : 0) + '%</b> מהמסה בהתחלה הם דלק, ונשארים ' + K.fmt((1 - f) * 100, f > 0.9 ? 1 : 0) + '% לכל השאר.');
    });
  });
})();
