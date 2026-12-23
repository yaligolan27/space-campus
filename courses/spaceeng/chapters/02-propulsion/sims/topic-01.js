/* Chapter 2, topic 1: how a rocket pushes with nothing to push against.
   The jobs of propulsion, the throwing cart (momentum), thrust from mass flow and exhaust speed, and impulse. */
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
    api.choice({ label: 'הציר', options: [{ value: 'dv', label: 'שינוי מהירות' }, { value: 'f', label: 'דחף' }], value: 'dv', onChange: function (v) { mode = v; } });
    var out = api.readout();
    api.note('טווחים טיפוסיים, בסולם לוגריתמי: כל קו בציר גדול פי 10 מהקודם. לחצו על שורה כדי לקרוא עליה.');
    api.onState(function (s) { if (s.mode) mode = s.mode; if (s.sel != null) sel = s.sel; });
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
     2. The throwing cart: an astronaut on a platform throws balls backwards and drifts forwards.
     ===================================================================================== */
  Campus.sim('t1-cart', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5);
    var BODY = 100, N = 10;                       // kg of astronaut and platform, balls in the bag
    var mb = 5, u = 10, thrown = 0, v = 0, x = 0, balls = [], auto = false, wait = 0;
    var sm = api.slider({ label: 'מסת כדור', min: 1, max: 10, step: 1, value: mb, unit: 'ק"ג', digits: 0, onInput: function (q) { mb = q; reset(); } });
    var su = api.slider({ label: 'מהירות הזריקה', min: 2, max: 20, step: 1, value: u, unit: 'מ/ש', digits: 0, onInput: function (q) { u = q; reset(); } });
    api.button('לזרוק כדור אחד', function () { throwOne(); });
    var ba = api.button('לזרוק את כולם', all);
    api.button('מההתחלה', function () { reset(); });
    var out = api.readout();
    api.note('אין כאן חיכוך ואין אוויר: אסטרונאוטית על משטח בחלל, 100 ק"ג יחד עם המשטח, ועשרה כדורים בשק. כל זריקה היא במהירות שנבחרה ביחס אליה.');
    api.onState(function (s) { if (s.mb) sm.set(s.mb); if (s.u) su.set(s.u); reset(); if (s.auto) all(); });
    function all() { if (H.STILL) while (thrown < N) throwOne(); else auto = true; }
    function mass() { return BODY + (N - thrown) * mb; }
    function throwOne() {
      if (thrown >= N) return;
      var M = mass(), dv = mb * u / M;            // momentum: the ball gets mb*u backwards relative to the thrower, the rest gets the same forwards
      balls.push({ x: x - 6, v: v + dv - u, k: thrown });
      v += dv; thrown++;
      api.redraw();
    }
    function reset() { thrown = 0; v = 0; x = 0; balls = []; auto = false; wait = 0; api.redraw(); }
    api.loop(function (dt) {
      dt = Math.min(dt, 0.05);
      if (auto) { wait -= dt; if (wait <= 0) { throwOne(); wait = 0.35; if (thrown >= N) auto = false; } }
      x += v * dt * 4; balls.forEach(function (b) { b.x += b.v * dt * 4; });
      if (v || balls.length) api.redraw();
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, gy = h * 0.42;
      ctx.clearRect(0, 0, w, h);
      /* the scene scrolls with the astronaut: she stays at 40% of the width, the background stars move */
      var cx = w * 0.62, off = x % 60;
      for (var s = -1; s < w / 60 + 2; s++) for (var r = 0; r < 3; r++) K.dot(ctx, ((s * 60 - off + r * 23) % (w + 60) + w + 60) % (w + 60) - 30, 18 + r * 34 + (s % 3) * 7, 1, 'rgba(255,255,255,0.25)');
      /* the platform and the astronaut */
      H.round(ctx, cx - 34, gy + 18, 68, 12, 5, C.a + 'aa', C.a);
      K.dot(ctx, cx, gy - 22, 10, C.text);
      K.line(ctx, cx, gy - 12, cx, gy + 10, C.text, 4); K.line(ctx, cx, gy + 10, cx - 9, gy + 18, C.text, 3); K.line(ctx, cx, gy + 10, cx + 9, gy + 18, C.text, 3);
      K.line(ctx, cx, gy - 4, cx - 16, gy - 10, C.text, 3);
      for (var k = 0; k < N - thrown; k++) K.dot(ctx, cx + 22 + (k % 4) * 6, gy + 10 - Math.floor(k / 4) * 6, 3.2, C.b);
      if (v > 0) K.arrow(ctx, cx + 40, gy - 30, cx + 40 + Math.min(120, v * 40), gy - 30, C.you, 3);
      balls.forEach(function (b) { var bx = cx - 18 + (b.x - x) * 1; if (bx > -20) K.dot(ctx, bx, gy - 10, 5, C.b); });
      /* momentum bars: the balls together to the left, the astronaut to the right. They are always equal. */
      var pb = 0; balls.forEach(function (b) { pb += mb * (-b.v); });
      var pa = mass() * v, pmax = BODY * u, by = h * 0.72, sc = (w * 0.38) / Math.max(1, pmax * 0.7), mid = w / 2;
      K.line(ctx, mid, by - 18, mid, by + 30, C.line, 1);
      H.rect(ctx, mid, by - 8, Math.min(w / 2 - 8, pa * sc), 14, C.you + 'cc');
      H.rect(ctx, mid - Math.min(w / 2 - 8, (pb + 0) * sc), by + 10, Math.min(w / 2 - 8, pb * sc), 14, C.b + 'cc');
      K.text(ctx, 'תנע האסטרונאוטית קדימה: ' + K.fmt(pa, 0), mid + 8, by - 22, C.you, K.SMALL, 'left', true);
      K.text(ctx, 'תנע הכדורים לאחור: ' + K.fmt(pb, 0), mid - 8, by + 38, C.b, K.SMALL, 'right', true);
      K.text(ctx, '(ק"ג כפול מ/ש, ביחס לנקודת ההתחלה)', w / 2, h - 10, C.muted, K.NUMS, 'center', true);
      var last = thrown ? mb * u / (mass() + mb) : 0;
      out.set('נזרקו ' + thrown + ' מתוך ' + N + '. המהירות שלה: <b>' + K.fmt(v, 2) + ' מ/ש</b>' + (thrown ? ' (הזריקה האחרונה הוסיפה ' + K.fmt(last, 2) + ')' : '') + '. ' +
        (thrown === N ? 'בלי השק היא קלה יותר, ולכן כל זריקה מאוחרת הוסיפה קצת יותר מהקודמת.' : 'כל זריקה מוסיפה את מסת הכדור כפול מהירות הזריקה, חלקי המסה שלה לפני הזריקה.'));
      if (nar) { /* nothing else to fit */ }
    });
  });

  /* =====================================================================================
     3. Thrust = mass flow x exhaust speed. A log-log chart with lines of equal thrust; drag the point.
     ===================================================================================== */
  Campus.sim('t1-thrust', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.62), t = 0, parts = [];
    var md = H.logSlider(api, { label: 'זרימת מסה', min: 1e-6, max: 3000, value: 300, unit: 'ק"ג/ש', format: H.sig, onInput: function () {} });
    var ve = H.logSlider(api, { label: 'מהירות הפליטה', min: 300, max: 50000, value: 3000, unit: 'מ/ש', onInput: function () {} });
    var out = api.readout();
    api.note('הדחף הוא זרימת המסה כפול מהירות הפליטה. הקווים האלכסוניים מחברים מנועים עם אותו דחף. שני הצירים לוגריתמיים.');
    api.onState(function (s) { if (s.md) md.set(s.md); if (s.ve) ve.set(s.ve); });
    function box() { var nar = cv.w < 520; return { x0: 50, x1: cv.w - 14, y0: nar ? 96 : 70, y1: cv.h - 36, xmin: 1e-6, xmax: 3000, xlog: true, ymin: 300, ymax: 50000, ylog: true }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(md.value), P.Y(ve.value)]; },
      set: function (x, y) { var P = H.plot(box()); md.set(H.tidy2(P.XI(x))); ve.set(H.tidy2(P.YI(y))); } }], { hint: 'גררו את הנקודה' });
    api.loop(function (dt) { t += dt; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), F = md.value * ve.value, nar = w < 520;
      ctx.clearRect(0, 0, w, h);
      /* the stream: dots leave the nozzle on the right of the strip; how many per second follows the mass flow (log), how fast follows the exhaust speed */
      var sy = nar ? 44 : 34, nx = w - 70;
      H.rocket(ctx, nx + 30, sy, 46, C, Math.PI / 2, 0);
      var rate = 4 + 26 * (Math.log(md.value / 1e-6) / Math.log(3000 / 1e-6)), sp = 40 + 520 * (Math.log(ve.value / 300) / Math.log(50000 / 300));
      while (parts.length < 60 && Math.random() < rate * 0.02) parts.push({ x: nx + 6, y: sy + (Math.random() - 0.5) * 8, b: t });
      parts = parts.filter(function (p) { return p.x > 6; });
      parts.forEach(function (p) { p.x -= sp / 60; K.dot(ctx, p.x, p.y, 2.2, C.b); });
      /* chart */
      [1e-3, 1, 1e3, 1e6].forEach(function (f, k) {           // lines of equal thrust: F = md * ve
        var pts = [], m;
        for (m = -6; m <= Math.log10(3000) + 0.01; m += 0.1) { var q = Math.pow(10, m), vv = f / q; if (vv >= 300 && vv <= 50000) pts.push([P.X(q), P.Y(vv)]); }
        H.curve(ctx, pts, 'rgba(255,255,255,0.18)', 1.5, [4, 5]);
        if (pts.length) K.text(ctx, ['1 מיליניוטון', '1 ניוטון', '1,000 ניוטון', '1 מיליון ניוטון'][k], pts[0][0] + 6, pts[0][1] - 9, C.muted, K.NUMS, 'left', true);
      });
      H.frame(ctx, o, C);
      [1e-6, 1e-3, 1, 1000].forEach(function (q) { K.text(ctx, q < 1 ? (q === 1e-6 ? 'מיליוניות' : 'אלפיות') : K.fmt(q), P.X(q), o.y1 + 13, C.muted, K.NUMS, 'center', true); });
      [300, 1000, 3000, 10000, 30000].forEach(function (q) { K.text(ctx, K.fmt(q / 1000, q < 1000 ? 1 : 0), o.x0 - 6, P.Y(q), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'זרימת מסה (ק"ג בשנייה)', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'ק"מ/ש', o.x0 - 6, o.y0 - 10, C.muted, K.NUMS, 'right', true);
      K.dot(ctx, P.X(md.value), P.Y(ve.value), 7, C.you); hand.paint(ctx);
      out.set('דחף: <b>' + fmtF(F) + '</b>. ' + 'אנרגיית הסילון: ' + fmtP(0.5 * md.value * ve.value * ve.value) + ' בכל שנייה.');
    });
    function fmtF(F) { return F >= 1e6 ? K.fmt(F / 1e6, 1) + ' מיליון ניוטון' : F >= 1 ? K.fmt(F, F < 10 ? 1 : 0) + ' ניוטון' : K.fmt(F * 1000, F < 0.01 ? 1 : 0) + ' מיליניוטון'; }
    function fmtP(P) { return P >= 1e9 ? K.fmt(P / 1e9, 1) + ' ג\'יגה-ואט' : P >= 1e6 ? K.fmt(P / 1e6, 1) + ' מגה-ואט' : P >= 1000 ? K.fmt(P / 1000, 1) + ' קילו-ואט' : K.fmt(P, 0) + ' ואט'; }
  });

  /* =====================================================================================
     4. Impulse = thrust x time, and the velocity change it gives a satellite.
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
