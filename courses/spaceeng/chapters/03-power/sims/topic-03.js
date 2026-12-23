/* Space engineering, chapter 3, topic 3: solar panels. Mounting along an orbit, ageing, sizing the area, and distance from
   the Sun. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT, D2R = Math.PI / 180, TAU = Math.PI * 2;

  /* =====================================================================================
     1. The same area of cells, mounted in three ways, along one orbit.
     ===================================================================================== */
  /* Angle u along the orbit from the point under the Sun. For each mounting: the cosine of the Sun on the cells,
     per square metre of cells. The satellite keeps its camera to the Earth. */
  var MOUNT = {
    body: ['על הגוף, חמש פאות', function (u, b) { return (Math.max(0, Math.cos(b) * Math.cos(u)) + Math.abs(Math.cos(b) * Math.sin(u)) + Math.sin(b)) / 5; }],
    fixed: ['כנף קבועה, פונה למעלה', function (u, b) { return Math.max(0, Math.cos(b) * Math.cos(u)); }],
    track: ['כנף שמסתובבת', function (u, b) { return Math.cos(b); }]
  };
  Campus.sim('t3-mount', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.5), m = 'fixed', u = 0;
    var mc = api.choice({ label: 'איך התאים מורכבים', options: Object.keys(MOUNT).map(function (k) { return { value: k, label: MOUNT[k][0] }; }), value: 'fixed', onChange: function (v) { m = v; } });
    var be = api.slider({ label: 'זווית השמש מעל מישור המסלול', min: 0, max: 60, step: 0.5, value: 22.5, digits: 0, unit: '°' });
    var out = api.readout();
    api.note('בכל המקרים אותו שטח של תאים, מטר רבוע אחד, והמצלמה תמיד פונה לכדור הארץ. על הגוף השטח מתחלק בין חמש הפאות שאינן פונות לקרקע. גובה 700 ק"מ.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.b != null) be.set(s.b); });
    api.loop(function (dt) { u = (u + dt / 10 * TAU) % TAU; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, b = be.value * D2R, ec = K.eclipse(S.h, be.value) * Math.PI, f = MOUNT[m][1], k;
      ctx.clearRect(0, 0, w, h);
      function g(a) { a = ((a + Math.PI) % TAU + TAU) % TAU - Math.PI; return Math.abs(a) > Math.PI - ec ? 0 : f(a, b); }
      /* the orbit, the Sun above */
      var cx = nar ? w / 2 : w * 0.2, cy = nar ? h * 0.27 : h * 0.55, R = nar ? Math.min(w * 0.17, h * 0.13) : Math.min(w * 0.095, h * 0.22), r = R * 1.62;
      for (k = -2; k <= 2; k++) K.arrow(ctx, cx + k * R * 0.7, 6, cx + k * R * 0.7, 6 + h * 0.07, C.you + '99', 2);
      H.rect(ctx, cx - R, cy, 2 * R, r + 10, 'rgba(0,0,0,0.5)'); K.ring(ctx, cx, cy, r, C.line, 1.5); K.earthDisc(ctx, cx, cy, R, C);
      var x = cx + r * Math.sin(u), y = cy - r * Math.cos(u), up = u, s = nar ? 24 : 28, lit = g(u) > 0;
      ctx.save(); ctx.translate(x, y); ctx.rotate(up);
      H.round(ctx, -7, -7, 14, 14, 3, m === 'body' ? (lit ? C.a : C.line) : C.muted, C.text, 1); K.line(ctx, 0, 7, 0, 11, C.text, 2);
      if (m === 'track') ctx.rotate(-up);
      if (m !== 'body') { H.rect(ctx, -s, -2.5, s - 8, 5, lit ? C.a : C.line, C.text + '88'); H.rect(ctx, 8, -2.5, s - 8, 5, lit ? C.a : C.line, C.text + '88'); }
      ctx.restore();
      /* power along the orbit */
      var o = { x0: nar ? 44 : w * 0.45, x1: w - 12, y0: nar ? h * 0.56 : 26, y1: h - 40, xmin: 0, xmax: 1, ymin: 0, ymax: 1.05 }, P = H.plot(o), pts = [], sum = 0, n = 240;
      H.frame(ctx, o, C); H.rect(ctx, P.X(0.5 - ec / TAU), o.y0, P.X(0.5 + ec / TAU) - P.X(0.5 - ec / TAU), o.y1 - o.y0, C.line + '66');
      K.text(ctx, 'צל', P.X(0.5), o.y0 + 12, C.muted, K.SMALL, 'center', true);
      for (k = 0; k <= n; k++) { var v = g(k / n * TAU); pts.push([P.X(k / n), P.Y(v)]); if (k < n) sum += v / n; }
      H.curve(ctx, pts, C.you, 3); K.dot(ctx, P.X(u / TAU), P.Y(g(u)), 6, C.b);
      K.line(ctx, o.x0, P.Y(sum), o.x1, P.Y(sum), C.text, 1.5, [6, 5]);
      [0, 0.5, 1].forEach(function (q) { K.text(ctx, K.fmt(q * 100) + '%', o.x0 - 6, P.Y(q), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'הקפה אחת, מתחילה מול השמש', (o.x0 + o.x1) / 2, o.y1 + 16, C.muted, K.SMALL, 'center', true);
      out.set('בממוצע על כל ההקפה, כולל הצל: <b>' + K.fmt(sum * 100) + '%</b> ממה שאותו שטח היה נותן אילו פנה תמיד ישר לשמש. כרגע: ' + K.fmt(g(u) * 100) + '%.');
    });
  });

  /* =====================================================================================
     2. A panel loses power every year.
     ===================================================================================== */
  Campus.sim('t3-life', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.46);
    var deg = api.slider({ label: 'ירידה בכל שנה', min: 0.5, max: 5, step: 0.25, value: 1.5, digits: 2, unit: '%' });
    var y = api.slider({ label: 'אורך המשימה', min: 1, max: 15, step: 1, value: 7, digits: 0, unit: 'שנים' });
    var a = api.slider({ label: 'שטח הלוחות', min: 1, max: 4, step: 0.05, value: 1.9, digits: 2, unit: 'מ"ר' });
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

  /* =====================================================================================
     3. From the average load to the area of the panels.
     ===================================================================================== */
  Campus.sim('t3-size', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.5), eff = 0.3, dg = 0.015;
    var p = api.slider({ label: 'צריכה ממוצעת, כולל מרווח', min: 50, max: 800, step: 5, value: 240, digits: 0, unit: 'ואט' });
    var te = api.slider({ label: 'זמן בצל בכל הקפה', min: 0, max: 36, step: 1, value: 35, digits: 0, unit: 'דקות' });
    var y = api.slider({ label: 'שנות משימה', min: 1, max: 15, step: 1, value: 7, digits: 0, unit: '' });
    var ce = api.choice({ label: 'התאים', options: [{ value: 'tri', label: 'משולש צומת, 30%' }, { value: 'si', label: 'צורן, 17%' }], value: 'tri', onChange: set });
    function set(v) { eff = v === 'si' ? 0.17 : 0.3; dg = v === 'si' ? 0.0375 : 0.015; }
    var out = api.readout();
    api.note('כל פס הוא מה שנשאר ממטר רבוע של אור אחרי עוד הפסד. הקפה של 98 דקות, זווית שמש של 22.5 מעלות. הירידה השנתית: 1.5% למשולש צומת, 3.75% לצורן.');
    api.onState(function (s) { if (s.p) p.set(s.p); if (s.te != null) te.set(s.te); if (s.y) y.set(s.y); if (s.c) { set(s.c); ce.set(s.c); } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, td = 98 - te.value, need = H.pArray(p.value, te.value, td), v = H.S0, rows = [['אור השמש', v, C.you]];
      v *= eff; rows.push(['אחרי היעילות של התאים', v, C.a]); v *= H.PACK; rows.push(['אחרי ההרכבה בלוח', v, C.d]); v *= S.sun; rows.push(['אחרי הזווית אל השמש', v, C.e]); v *= H.life(dg, y.value); rows.push(['אחרי ' + K.fmt(y.value) + ' שנים', v, C.c]);
      ctx.clearRect(0, 0, w, h);
      var bw = nar ? w - 28 : w * 0.56, bx = w - 14 - bw, rh = nar ? h * 0.115 : (h - 20) / 5;
      rows.forEach(function (r, i) {
        var yy = 12 + i * rh, u = r[1] / H.S0, x = bx + bw * (1 - u);
        H.bar(ctx, bx, yy + 14, bw, Math.min(18, rh - 20), u, r[2], C); K.text(ctx, r[0], bx + bw, yy + 5, C.muted, K.SMALL, 'right', true);
        K.text(ctx, K.fmt(r[1]) + ' ואט למ"ר', u > 0.6 ? x + 6 : x - 6, yy + 14 + Math.min(18, rh - 20) / 2, u > 0.6 ? '#10131c' : C.text, K.SMALL, u > 0.6 ? 'left' : 'right', true);
      });
      /* the wing to scale next to the body of the satellite (0.8 m wide) */
      var A = need / v, cx = nar ? w / 2 : w * 0.19, cy = nar ? h * 0.81 : h * 0.5, W = nar ? w * 0.92 : w * 0.34, hg = 1, sc = Math.min(W / 5.4, (nar ? h * 0.3 : h * 0.6) / 1.6), hgt = A > 4.4 ? A / 4.4 : hg, L = A / 2 / hgt;
      H.round(ctx, cx - 0.4 * sc, cy - 0.5 * sc, 0.8 * sc, sc, 4, C.you, C.text, 1);
      [-1, 1].forEach(function (d) { var x0 = d > 0 ? cx + 0.45 * sc : cx - 0.45 * sc - L * sc; H.rect(ctx, x0, cy - hgt * sc / 2, L * sc, hgt * sc, C.a + 'cc', C.text); for (var k = 1; k < 4; k++) K.line(ctx, x0 + L * sc * k / 4, cy - hgt * sc / 2, x0 + L * sc * k / 4, cy + hgt * sc / 2, 'rgba(255,255,255,0.35)', 1); });
      K.text(ctx, K.fmt(A, 1) + ' מ"ר', cx, cy + Math.max(hgt, 1) * sc / 2 + 16, C.text, K.LABEL, 'center', true);
      out.set('כדי לתת ' + K.fmt(p.value) + ' ואט לאורך כל ההקפה, הלוחות צריכים לתת באור <b>' + K.fmt(need) + ' ואט</b>. בסוף המשימה מטר רבוע נותן ' + K.fmt(v) + ' ואט, ולכן צריך <b>' + K.fmt(A, 1) + ' מ"ר</b>.');
    });
  });

  /* =====================================================================================
     4. The wings of our satellite, near other planets.
     ===================================================================================== */
  var PL = [['כדור הארץ', 1], ['מאדים', 1.524], ['חגורת האסטרואידים', 2.7], ['צדק', 5.203], ['שבתאי', 9.58]];
  Campus.sim('t3-distance', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.42), sel = 0;
    var ch = api.choice({ label: 'איפה הלוויין', options: PL.map(function (p, i) { return { value: i, label: p[0] }; }), value: 0, onChange: function (v) { sel = v; } });
    var out = api.readout();
    api.note('הלוחות של הלוויין שלנו, 2 מ"ר חדשים שפונים ישר לשמש. הריבוע הכחול הוא השטח שצריך שם כדי לקבל את אותו הספק, באותו קנה מידה כמו הריבוע הזהוב. בקור עמוק ובאור חלש תאים מתנהגים אחרת, והחישוב מתעלם מזה.');
    api.onState(function (s) { if (s.i != null) { sel = s.i; ch.set(s.i); } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = PL[sel][1], P0 = H.S0 * S.eff * H.PACK * S.area, A = S.area * d * d, sc = (h - 60) / Math.sqrt(S.area * 92), sA = Math.sqrt(A) * sc, s0 = Math.sqrt(S.area) * sc;
      ctx.clearRect(0, 0, w, h);
      var bx = w * 0.62, by = h - 34; H.rect(ctx, bx - sA / 2, by - sA, sA, sA, C.a + '66', C.a); H.rect(ctx, bx - sA / 2, by - s0, s0, s0, C.you, C.text);
      K.text(ctx, K.fmt(A, A < 10 ? 1 : 0) + ' מ"ר', bx, by + 15, C.a, K.LABEL, 'center', true);
      var sr = Math.max(3, h * 0.13 / d), sx = Math.max(72, w * 0.13); H.sun(ctx, sx, h * 0.42, sr, C); K.text(ctx, 'כך נראית השמש משם', sx, h * 0.42 + 2.2 * sr + 14, C.muted, K.SMALL, 'center', true);
      out.set(d === 1 ? 'ליד כדור הארץ הלוחות של הלוויין שלנו נותנים <b>' + K.fmt(P0) + ' ואט</b>, כשהם חדשים ופונים ישר לשמש.' : 'הלוחות של הלוויין שלנו היו נותנים שם <b>' + K.fmt(P0 / d / d, P0 / d / d < 20 ? 1 : 0) + ' ואט</b> במקום ' + K.fmt(P0) + '. כדי לקבל אותו הספק צריך שטח גדול פי ' + K.fmt(d * d, d < 3 ? 1 : 0) + '.');
    });
  });
})();
