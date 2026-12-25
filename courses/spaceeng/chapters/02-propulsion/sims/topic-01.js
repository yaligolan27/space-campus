/* Chapter 2, topic 1: how a rocket pushes with nothing to push against.
   The jobs of propulsion, and impulse. The throwing cart (momentum) and thrust from mass flow and exhaust speed: c1-topic-01.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     1. The jobs of propulsion in the life of a satellite: velocity change and thrust, on log scales.
     ===================================================================================== */
  var JOBS = [   // [name, dv min, dv max (m/s), thrust min, thrust max (N), words]
    ['שיגור למסלול נמוך', 9300, 9700, 1e6, 3.5e7, 'מנועי המשגר. מיליוני ניוטונים במשך כ-10 דקות. רוב הדלק של כל המשימה נשרף כאן.'],
    ['ממסלול מעבר ל-GEO', 1500, 1800, 0.2, 500, 'מנוע אפוגיאה של כמה מאות ניוטונים, כמה הדלקות. או מנוע חשמלי זעיר לאורך חודשים.'],
    ['תיקון אחרי ההפרדה', 5, 50, 1, 25, 'המשגר אף פעם לא מדויק לגמרי. כמה דחיפות קטנות מביאות את הלוויין למסלול המתוכנן.'],
    ['תחזוקת עמדה ב-GEO, לשנה', 45, 55, 0.05, 25, 'מלחמה בשמש ובירח שמושכים את המסלול (פרק 1). אחרי ההגעה למסלול, רוב הדלק של לוויין תקשורת הולך לכאן.'],
    ['תחזוקה נגד גרר, לשנה', 1, 100, 0.01, 25, 'תלוי בגובה ובפעילות השמש: כמעט כלום ב-800 ק"מ, הרבה ב-400.'],
    ['התחמקות מהתנגשות', 0.1, 1, 0.01, 25, 'דחיפה קטנה כמה שעות לפני מפגש מסוכן עם פסולת או לוויין אחר.'],
    ['בקרת מצב', 0.01, 0.5, 0.001, 10, 'מנועים קטנים מסובבים את הלוויין ופורקים תנע מגלגלי התגובה. כמעט לא משנים את המסלול.'],
    ['פינוי בסוף החיים', 10, 200, 0.05, 500, 'מ-GEO: כ-11 מ/ש למסלול קברות גבוה יותר. ממסלול נמוך: עד מאות מ/ש כדי להוריד את הלוויין לאטמוספרה.']
  ];
  Campus.sim('t1-jobs', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.6), mode = 'dv', sel = 0;
    var axis = api.choice({ label: 'הציר', options: [{ value: 'dv', label: 'שינוי מהירות' }, { value: 'f', label: 'דחף' }], value: 'dv', onChange: function (v) { mode = v; } });
    var out = api.readout();
    api.note('טווחים טיפוסיים, בסולם לוגריתמי: כל קו בציר גדול פי 10 מהקודם. לחצו על שורה כדי לקרוא עליה.');
    api.onState(function (s) { if (s.mode) axis.set(s.mode); if (s.sel != null) sel = s.sel; });
    api.keeps(function () { return sel; }, function (v) { sel = v; });
    function box() { var nar = cv.w < 520; return { x0: nar ? 14 : 20, x1: cv.w - (nar ? 128 : 190), y0: 18, y1: cv.h - 34 }; }
    function rowY(o, k) { return o.y0 + (k + 0.5) * (o.y1 - o.y0) / JOBS.length; }
    api.drag(cv, { tap: true, start: function (x, y) { var o = box(), k = Math.floor((y - o.y0) / ((o.y1 - o.y0) / JOBS.length)); if (k >= 0 && k < JOBS.length) { sel = k; api.redraw(); } return false; } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), nar = w < 520;
      var lo = mode === 'dv' ? 0.01 : 0.001, hi = mode === 'dv' ? 1e5 : 1e8;
      var P = H.plot({ x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, xmin: lo, xmax: hi, xlog: true, ymin: 0, ymax: 1 });
      ctx.clearRect(0, 0, w, h);
      for (var e = Math.log10(lo); e <= Math.log10(hi) + 1e-9; e++) {
        var v = Math.pow(10, e), x = P.X(v);
        K.line(ctx, x, o.y0, x, o.y1, 'rgba(255,255,255,0.07)', 1);
        if (!nar || e % 2 === 0) K.text(ctx, v >= 1e6 ? K.fmt(v / 1e6) + 'M' : v >= 1000 ? K.fmt(v / 1000) + 'k' : String(v), x, o.y1 + 13, C.muted, K.NUMS);
      }
      K.text(ctx, mode === 'dv' ? 'שינוי מהירות (מ/ש)' : 'דחף (ניוטון)', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      JOBS.forEach(function (j, k) {
        var y = rowY(o, k), a = mode === 'dv' ? j[1] : j[3], b = mode === 'dv' ? j[2] : j[4], on = k === sel;
        if (on) H.rect(ctx, 0, y - (o.y1 - o.y0) / JOBS.length / 2, w, (o.y1 - o.y0) / JOBS.length, 'rgba(255,255,255,0.05)');
        var x1 = P.X(a), x2 = Math.max(P.X(b), x1 + 6);
        H.round(ctx, x1, y - 7, x2 - x1, 14, 6, on ? C.you : (k === 0 ? C.b : C.a) + 'cc');
        K.text(ctx, j[0], w - 6, y, on ? C.text : C.muted, nar ? K.SMALL : K.LABEL, 'right', true);
      });
      var j = JOBS[sel];
      out.set('<b>' + j[0] + ':</b> ' + 'שינוי מהירות ' + rng(j[1], j[2], 'מ/ש') + ', דחף ' + rng(j[3], j[4], 'ניוטון') + '. ' + j[5]);
    });
    function num(v) { return v >= 1e6 ? K.fmt(v / 1e6, v < 1e7 ? 1 : 0) + ' מיליון' : K.fmt(v, v < 1 ? (v < 0.1 ? 2 : 1) : 0); }
    function rng(a, b, u) { return '<bdi dir="ltr">' + num(a) + '</bdi> עד <bdi dir="ltr">' + num(b) + '</bdi> ' + u; }
  });

  /* =====================================================================================
     2. Impulse = thrust x time, and the velocity change it gives a satellite.
     ===================================================================================== */
  Campus.sim('t1-impulse', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.6);
    var f = H.logSlider(api, { label: 'דחף', min: 0.01, max: 1000, value: 400, unit: 'ניוטון', format: H.sig, onInput: function () {} });
    var tt = H.logSlider(api, { label: 'זמן פעולה', min: 1, max: 1e7, value: 100, unit: 'שניות', onInput: function () {} });
    var ms = api.slider({ label: 'מסת הלוויין', min: 100, max: 5000, step: 100, value: 1000, unit: 'ק"ג', digits: 0 });
    var out = api.readout();
    api.note('המתקף הוא הדחף כפול הזמן. הוא לבדו קובע את שינוי המהירות, כל עוד מסת הדלק שנשרף קטנה ממסת הלוויין. הקווים האלכסוניים: אותו מתקף.');
    api.onState(function (s) { if (s.f) f.set(s.f); if (s.t) tt.set(s.t); if (s.m) ms.set(s.m); });
    function box() { return { x0: 52, x1: cv.w - 14, y0: 22, y1: cv.h - 40, xmin: 1, xmax: 1e7, xlog: true, ymin: 0.01, ymax: 1000, ylog: true }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(tt.value), P.Y(f.value)]; },
      set: function (x, y) { var P = H.plot(box()); tt.set(H.tidy2(P.XI(x))); f.set(H.tidy2(P.YI(y))); } }], { hint: 'גררו את הנקודה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), I = f.value * tt.value, m = ms.value, dv = I / m;
      ctx.clearRect(0, 0, w, h);
      [10, 1000, 1e5].forEach(function (J) {
        var pts = [], e;
        for (e = 0; e <= 7.001; e += 0.1) { var tq = Math.pow(10, e), fq = J / tq; if (fq >= 0.01 && fq <= 1000) pts.push([P.X(tq), P.Y(fq)]); }
        H.curve(ctx, pts, 'rgba(255,255,255,0.18)', 1.5, [4, 5]);
        var dvJ = J / m, lab = 'Δv ' + (dvJ < 1 ? K.fmt(dvJ, 2) : K.fmt(dvJ, dvJ < 10 ? 1 : 0)) + ' מ/ש';
        if (pts.length) K.text(ctx, lab, pts[pts.length - 1][0] - 4, pts[pts.length - 1][1] - 9, C.muted, K.NUMS, 'right', true);
      });
      H.frame(ctx, o, C);
      [[1, '1 ש\''], [60, 'דקה'], [3600, 'שעה'], [86400, 'יום'], [2.6e6, 'חודש']].forEach(function (q) { K.line(ctx, P.X(q[0]), o.y1, P.X(q[0]), o.y1 + 4, C.muted, 1); K.text(ctx, q[1], P.X(q[0]), o.y1 + 14, C.muted, K.NUMS, 'center', true); });
      [0.01, 0.1, 1, 10, 100, 1000].forEach(function (q) { K.text(ctx, K.fmt(q, q < 1 ? 2 : 0), o.x0 - 6, P.Y(q), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'זמן פעולה', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'ניוטון', o.x0 - 6, o.y0 - 12, C.muted, K.NUMS, 'right', true);
      /* the rectangle under the point, from the left edge: its "area" in log space is not the impulse, so it is only a guide */
      K.line(ctx, o.x0, P.Y(f.value), P.X(tt.value), P.Y(f.value), C.you + '66', 1.5, [3, 4]);
      K.line(ctx, P.X(tt.value), o.y1, P.X(tt.value), P.Y(f.value), C.you + '66', 1.5, [3, 4]);
      K.dot(ctx, P.X(tt.value), P.Y(f.value), 7, C.you); hand.paint(ctx);
      out.set('מתקף: <b>' + K.fmt(I, I < 10 ? 1 : 0) + ' ניוטון-שנייה</b>. ללוויין של ' + K.fmt(m) + ' ק"ג זה שינוי מהירות של <b>' + K.fmt(dv, dv < 1 ? 3 : dv < 10 ? 2 : 1) + ' מ/ש</b>, אחרי ' + H.span(tt.value) + ' של דחיפה.');
    });
  });
})();
