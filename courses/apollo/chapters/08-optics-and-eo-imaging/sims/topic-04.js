/* Chapter 8, topic 4: spatial resolution: angle and distance, the diffraction limit, GSD, and GSD against GRD. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH08, fmt = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var EYE = 300;                  // urad, what the eye separates, about one arc minute [f21]
  var PDET = 8e-6;                // m, one detector of the example camera [f38]
  var FOC = 13.3;                 // m, focal length of the example camera: 8 um x 500 km / 13.3 m = 30 cm [f38]
  var HREF = 500;                 // km, the altitude of the guiding question
  var LAMS = { b: [0.45, 'כחול'], g: [0.55, 'ירוק'], r: [0.65, 'אדום'], n: [0.86, 'אינפרה-אדום קרוב'], t: [10, 'אינפרה-אדום תרמי'] };
  /* familiar sizes on the ground, m [f49] */
  var OBJ = [[1.8, 'רוחב מכונית', 'מכונית'], [12, 'אוטובוס', 'אוטובוס'], [105, 'מגרש כדורגל', 'מגרש'], [1000, 'שכונה', 'שכונה']];

  /* A log slider seen by api.scrub as a linear one (scrub adds pixels times "per" to the value). */
  function logView(sl) { return { get value() { return Math.log(sl.value); }, set: function (v) { sl.set(H.tidy2(Math.exp(v))); } }; }

  /* =====================================================================================
     1. Angle times distance: what a small angle covers on the ground.
     ===================================================================================== */
  Campus.sim('t4-angle', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.6);
    var hk = api.slider({ label: 'גובה', min: 100, max: 1000, step: 10, value: HREF, unit: 'ק"מ', digits: 0 });
    var th = H.logSlider(api, { label: 'זווית', min: 0.1, max: 1000, value: EYE, unit: 'מיקרו-רדיאן' });
    var out = api.readout();
    api.note('הציור לא בקנה מידה: הזוויות קטנות מדי לציור, ולכן החרוט מוגדל מאוד. הסרגל בתחתית לוגריתמי: כל שנתה גדולה פי 10 מהקודמת. 300 מיקרו-רדיאן הם בערך מה שהעין מבחינה.');
    api.onState(function (s) { if (s.H != null) hk.set(s.H); if (s.th != null) th.set(s.th); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      return { nar: nar, w: w, h: h, rx0: 24, rx1: w - 24, ry: h - 50, gy: h - 122, top: 26, cx: nar ? w * 0.52 : w * 0.34, maxhw: nar ? w * 0.3 : w * 0.22 };
    }
    function RX(L, m) { return L.rx0 + K.clamp((Math.log(m) / Math.LN10 + 1) / 5, 0, 1) * (L.rx1 - L.rx0); }
    function satY(L) { return L.gy - (hk.value / 1000) * (L.gy - L.top); }
    var hand = api.grab(cv, [
      { color: C.you, at: function () { var L = lay(); return [L.cx, satY(L)]; },
        set: function (x, y) { var L = lay(); hk.set(H.step(1000 * (L.gy - y) / (L.gy - L.top), 10, 100, 1000)); } },
      { color: C.you, r: 16, at: function () { var L = lay(); return [RX(L, hk.value * 1000 * th.value * 1e-6), L.ry]; },
        hit: function (x, y) { var L = lay(); return Math.abs(y - L.ry) > 22 ? Infinity : Math.abs(x - RX(L, hk.value * 1000 * th.value * 1e-6)); },
        set: function (x) { var L = lay(), m = Math.pow(10, (x - L.rx0) / (L.rx1 - L.rx0) * 5 - 1); th.set(K.clamp(H.tidy2(m / (hk.value * 1000) * 1e6), 0.1, 1000)); } }
    ], { hint: 'גררו את הלוויין ואת הסמן שעל הסרגל' });
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, Hm = hk.value * 1000, size = Hm * th.value * 1e-6, sy = satY(L);
      var hw = 2 + K.clamp((Math.log(size) / Math.LN10 + 1) / 5, 0, 1) * L.maxhw;
      ctx.clearRect(0, 0, w, h);
      /* the side view */
      K.line(ctx, 10, L.gy, L.nar ? w - 10 : w * 0.62, L.gy, C.c + 'aa', 2);
      ctx.save(); ctx.fillStyle = C.you + '26'; ctx.beginPath(); ctx.moveTo(L.cx, sy); ctx.lineTo(L.cx - hw, L.gy); ctx.lineTo(L.cx + hw, L.gy); ctx.closePath(); ctx.fill(); ctx.restore();
      K.line(ctx, L.cx, sy, L.cx - hw, L.gy, C.you, 1.5); K.line(ctx, L.cx, sy, L.cx + hw, L.gy, C.you, 1.5);
      K.line(ctx, L.cx - hw, L.gy, L.cx + hw, L.gy, C.you, 4);
      var low = L.gy - sy < 40; K.text(ctx, 'θ', L.cx + (low ? 28 : 0), sy + (low ? -2 : 26), C.you, K.SYM);      // beside the satellite when the cone has no room for it
      var ax = L.cx - L.maxhw - 18;
      K.arrow(ctx, ax, (sy + L.gy) / 2, ax, sy + 2, C.muted, 1.2); K.arrow(ctx, ax, (sy + L.gy) / 2, ax, L.gy - 2, C.muted, 1.2);
      K.tag(ctx, fmt(hk.value, 0) + ' ק"מ', ax, (sy + L.gy) / 2, C.text, K.SMALL, 'center', true);
      K.text(ctx, H.len(size), L.cx, L.gy + 16, C.you, K.LABEL, 'center', true);
      H.satIcon(ctx, L.cx, sy, C);
      K.text(ctx, 'לא בקנה מידה', L.nar ? w - 10 : w * 0.62, L.top - 12, C.muted, K.SMALL, 'right', true);
      if (!L.nar) {
        K.text(ctx, 'גודל על הקרקע = מרחק × זווית', w - 14, 40, C.text, K.LABEL, 'right', true);
        K.text(ctx, fmt(hk.value, 0) + ' ק"מ × ' + H.n2(th.value) + ' מיקרו-רדיאן', w - 14, 66, C.muted, K.SMALL, 'right', true);
        K.text(ctx, '= ' + H.len(size), w - 14, 90, C.you, K.LABEL, 'right', true);
        K.text(ctx, 'רוחב מכונית מכאן: ' + H.n2(1.8 / Hm * 1e6) + ' מיקרו-רדיאן', w - 14, 124, C.b, K.SMALL, 'right', true);
      }
      /* the ruler */
      K.line(ctx, L.rx0, L.ry, L.rx1, L.ry, C.line, 2);
      [[0.1, '10 ס"מ'], [1, '1 מ\''], [10, '10 מ\''], [100, '100 מ\''], [1000, '1 ק"מ'], [10000, '10 ק"מ']].forEach(function (m) {
        var x = RX(L, m[0]); K.line(ctx, x, L.ry - 4, x, L.ry + 4, C.muted, 1);
        K.text(ctx, m[1], x, L.ry + 15, C.muted, K.NUMS, 'center', true);
      });
      OBJ.forEach(function (o, j) {
        var x = RX(L, o[0]); K.dot(ctx, x, L.ry, 3.5, C.b);
        K.text(ctx, L.nar ? o[2] : o[1], x, L.ry - 14 - (j % 2) * 15, C.b, K.SMALL, 'center', true);
      });
      var fx = RX(L, size);
      K.line(ctx, fx, L.ry - 10, fx, L.ry + 8, C.you, 3);
      hand.paint(ctx);
      var near = OBJ.reduce(function (a, o) { return Math.abs(Math.log(o[0] / size)) < Math.abs(Math.log(a[0] / size)) ? o : a; });
      out.set('מגובה <b>' + fmt(hk.value, 0) + ' ק"מ</b>, זווית של <b>' + H.n2(th.value) + ' מיקרו-רדיאן</b> מכסה על הקרקע <b>' + H.len(size) + '</b>' +
        (Math.abs(Math.log(near[0] / size)) < 0.5 ? ', בערך ' + near[1] : '') + '. כדי להבחין ברוחב של מכונית, 1.8 מ\', מהגובה הזה צריך להבחין בזווית של <b>' + H.n2(1.8 / Hm * 1e6) + ' מיקרו-רדיאן</b>.');
    });
  });

  /* =====================================================================================
     2. Diffraction: two points of light through a round mirror, seen from 500 km.
     ===================================================================================== */
  Campus.sim('t4-airy', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.12 : 0.62), lamK = 'g';
    var dia = H.logSlider(api, { label: 'קוטר המראה', min: 0.005, max: 2.5, value: 0.5, fmt: H.len });
    var sep = H.logSlider(api, { label: 'מרחק בין הנקודות', min: 0.1, max: 10, value: 0.5, fmt: H.len });
    var lc = api.choice({ label: 'אורך גל', options: [{ value: 'b', label: 'כחול' }, { value: 'g', label: 'ירוק' }, { value: 'r', label: 'אדום' }, { value: 'n', label: 'אינפרה-אדום קרוב' }, { value: 't', label: 'תרמי' }], value: 'g', onChange: function (v) { lamK = v; } });
    var out = api.readout();
    api.note('שתי נקודות אור על הקרקע, למשל שני פנסים, נראות מגובה 500 ק"מ דרך מראה עגולה מושלמת. למעלה: הדמות. למטה: הבהירות לאורך הקו שעובר דרך שתיהן. הבהירות בתמונה העליונה מוגברת כדי שהטבעות החלשות ייראו.');
    api.onState(function (s) { if (s.D != null) dia.set(s.D); if (s.s != null) sep.set(s.s); if (s.lam) lc.set(s.lam); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, L = { nar: nar, w: w, h: h };
      if (nar) { L.mx = 52; L.my = 50; L.mR = 38; L.ix = 12; L.iy = 104; L.iw = w - 24; L.ih = 80; L.px0 = 12; L.px1 = w - 12; L.py0 = 200; L.py1 = h - 56; }
      else { L.mx = 64; L.my = h / 2 - 20; L.mR = 50; L.ix = 140; L.iy = 10; L.iw = w - 152; L.ih = 96; L.px0 = 140; L.px1 = w - 12; L.py0 = 122; L.py1 = h - 44; }
      return L;
    }
    function mirR(L) { return 5 + Math.log(dia.value / 0.005) / Math.log(500) * (L.mR - 5); }
    var hand = api.grab(cv, [{ color: C.a, at: function () { var L = lay(); return [L.mx + mirR(L), L.my]; },
      set: function (x, y) { var L = lay(), r = Math.hypot(x - L.mx, y - L.my); dia.set(K.clamp(H.tidy2(0.005 * Math.pow(500, (r - 5) / (L.mR - 5))), 0.005, 2.5)); } }], { hint: 'גררו את שולי המראה' });
    var off = null;
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, lam = LAMS[lamK][0] * 1e-6, D = dia.value, s = sep.value, Hm = HREF * 1000;
      var R = H.diffGround(D, lam, HREF), span = 4 * s, k, i, j;
      ctx.clearRect(0, 0, w, h);
      /* the mirror */
      var mr = mirR(L);
      ctx.save(); ctx.fillStyle = C.a + '33'; ctx.beginPath(); ctx.arc(L.mx, L.my, mr, 0, 7); ctx.fill(); ctx.restore();
      K.ring(ctx, L.mx, L.my, mr, C.a, 2);
      if (L.nar) { K.text(ctx, 'המראה', L.mx + L.mR + 18, L.my - 10, C.muted, K.SMALL, 'left', true); K.text(ctx, H.len(D), L.mx + L.mR + 18, L.my + 10, C.a, K.LABEL, 'left', true); }
      else { K.text(ctx, 'המראה', L.mx, L.my - L.mR - 12, C.muted, K.SMALL, 'center', true); K.text(ctx, H.len(D), L.mx, L.my + L.mR + 14, C.a, K.LABEL, 'center', true); }
      /* the image of the two points */
      var col = lamK === 'n' ? C.d : lamK === 't' ? C.b : H.specColor(C, LAMS[lamK][0] * 1000), rgb = H.rgb(col);
      var nx = 160, ny = Math.max(8, Math.round(160 * L.ih / L.iw));
      if (!off) off = document.createElement('canvas');
      off.width = nx; off.height = ny;
      var o = off.getContext('2d'), d = o.createImageData(nx, ny), x, y, v, a1, a2;
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        x = (i + 0.5 - nx / 2) / nx * span; y = (j + 0.5 - ny / 2) / nx * span;
        a1 = H.airy(Math.hypot(x + s / 2, y) / Hm, D, lam); a2 = H.airy(Math.hypot(x - s / 2, y) / Hm, D, lam);
        v = Math.pow(Math.min(1, (a1 + a2) / 1.2), 0.42);
        k = 4 * (j * nx + i); d.data[k] = rgb[0] * v; d.data[k + 1] = rgb[1] * v; d.data[k + 2] = rgb[2] * v; d.data[k + 3] = 255;
      }
      o.putImageData(d, 0, 0);
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, L.ix, L.iy, L.iw, L.ih); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(L.ix + 0.5, L.iy + 0.5, L.iw, L.ih); ctx.restore();
      /* scale bar under the picture: the distance between the two points */
      var X = function (m) { return L.px0 + (m / span + 0.5) * (L.px1 - L.px0); };
      /* the profile */
      var o2 = { x0: L.px0, x1: L.px1, y0: L.py0, y1: L.py1 }, n = 300, pa = [], pb = [], ps = [], top = 0, vals = [];
      for (k = 0; k <= n; k++) { x = -span / 2 + span * k / n; a1 = H.airy((x + s / 2) / Hm, D, lam); a2 = H.airy((x - s / 2) / Hm, D, lam); vals.push([x, a1, a2]); top = Math.max(top, a1 + a2); }
      var Y = function (v) { return o2.y1 - v / top * (o2.y1 - o2.y0 - 6); };
      vals.forEach(function (q) { pa.push([X(q[0]), Y(q[1])]); pb.push([X(q[0]), Y(q[2])]); ps.push([X(q[0]), Y(q[1] + q[2])]); });
      H.frame(ctx, o2, C);
      H.curve(ctx, pa, C.a, 1.4, [4, 3]); H.curve(ctx, pb, C.c, 1.4, [4, 3]); H.curve(ctx, ps, C.you, 2.6);
      K.dot(ctx, X(-s / 2), o2.y1, 4, C.a); K.dot(ctx, X(s / 2), o2.y1, 4, C.c);
      if (R < span * 0.9) {
        var ry = o2.y1 + 14;
        K.line(ctx, X(-s / 2), ry, X(-s / 2 + R), ry, C.a, 1.5); K.line(ctx, X(-s / 2), ry - 4, X(-s / 2), ry + 4, C.a, 1.5); K.line(ctx, X(-s / 2 + R), ry - 4, X(-s / 2 + R), ry + 4, C.a, 1.5);
        K.text(ctx, 'R', X(-s / 2) - 10, ry, C.a, K.SYM);
      }
      K.text(ctx, 'רוחב התמונה: ' + H.len(span), L.px0, o2.y1 + 34, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var q = s / R, verdict = q >= 1.15 ? 'הן <b>נפרדות</b>: בין שתי הפסגות יש שקע ברור.' : q >= 0.85 ? 'הן <b>בקושי נפרדות</b>: זה קריטריון ריילי, מרכז האחת נופל על הטבעת הכהה של השנייה.' : 'הן <b>מתמזגות לכתם אחד</b>, ואי אפשר לדעת שיש שתיים.';
      out.set('באור ' + LAMS[lamK][1] + ' (<b>' + H.n2(LAMS[lamK][0]) + ' מיקרומטר</b>) מראה בקוטר <b>' + H.len(D) + '</b> מורחת מגובה 500 ק"מ כל נקודה לכתם, שהרדיוס שלו עד הטבעת הכהה הראשונה הוא <b>' + H.len(R) + '</b>. הנקודות במרחק <b>' + H.len(s) + '</b>: ' + verdict);
    });
  });

  /* =====================================================================================
     3. GSD: one detector projected through the lens onto the ground; and looking sideways.
     ===================================================================================== */
  /* Overlap of [a0,a1] with [b0,b1]. */
  function ov(a0, a1, b0, b1) { return Math.max(0, Math.min(a1, b1) - Math.max(a0, b0)); }
  Campus.sim('t4-gsd', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.22 : 0.62), HALF = 7 * K.D2R;
    var hk = api.slider({ label: 'גובה', min: 300, max: 1000, step: 10, value: HREF, unit: 'ק"מ', digits: 0 });
    var ang = api.slider({ label: 'זווית הצילום מהנדיר', min: 0, max: 45, step: 1, value: 0, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('גלאי של 8 מיקרומטר ואורך מוקד של 13.3 מ\'. הציור של הלוויין לא בקנה מידה: הפיקסל מוגדל מאוד. במבט מלמעלה: מכונית של 4.5 על 1.8 מ\' עם שמשות כהות, כפי שהפיקסלים דוגמים אותה (הקו המקווקו הוא המכונית האמיתית). הקרקע מתחת לפיקסל נחשבת שטוחה.');
    api.onState(function (s) { if (s.H != null) hk.set(s.H); if (s.a != null) ang.set(s.a); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, L = { nar: nar, w: w, h: h };
      if (nar) { L.sx = 74; L.top = 70; L.gy = h * 0.52; L.gx1 = w - 12; L.bx = 12; L.by = h * 0.52 + 46; L.bw = w - 24; L.bh = h - L.by - 36; }
      else { L.sx = 84; L.top = 64; L.gy = h - 44; L.gx1 = w * 0.55; L.bx = w * 0.6; L.by = 40; L.bw = w * 0.4 - 12; L.bh = h - 40 - 44; }
      return L;
    }
    function satY(L) { return L.gy - 70 - (hk.value - 300) / 700 * (L.gy - 70 - L.top); }
    var hand = api.grab(cv, [
      { color: C.you, at: function () { var L = lay(); return [L.sx, satY(L)]; },
        set: function (x, y) { var L = lay(); hk.set(H.step(300 + 700 * (L.gy - 70 - y) / (L.gy - 70 - L.top), 10, 300, 1000)); } },
      { color: C.you, at: function () { var L = lay(), sy = satY(L); return [L.sx + (L.gy - sy) * Math.tan(ang.value * K.D2R), L.gy]; },
        set: function (x) { var L = lay(), sy = satY(L); ang.set(H.step(Math.atan2(Math.max(0, x - L.sx), L.gy - sy) * K.R2D, 1, 0, 45)); } }
    ], { hint: 'גררו את הלוויין ואת הנקודה על הקרקע' });
    /* Value of the car scene (reflectances) averaged over the box [x0,x1] x [y0,y1], car centred in a view of Wm by Hm metres. */
    function carVal(x0, x1, y0, y1, cx, cy) {
      var A = (x1 - x0) * (y1 - y0), L2 = H.CAR_L / 2, W2 = H.CAR_W / 2;
      var body = ov(x0, x1, cx - L2, cx + L2) * ov(y0, y1, cy - W2, cy + W2);
      var glass = ov(x0, x1, cx + 0.35, cx + 1.25) * ov(y0, y1, cy - W2 + 0.12, cy + W2 - 0.12) + ov(x0, x1, cx - 1.75, cx - 1.2) * ov(y0, y1, cy - W2 + 0.15, cy + W2 - 0.15);
      return (0.085 * (A - body) + 0.55 * (body - glass) + 0.06 * glass) / A;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, L = lay(), w = L.w, h = L.h, sy = satY(L), a = ang.value * K.D2R;
      var g0 = PDET * hk.value * 1000 / FOC, gT = g0 / (Math.cos(a) * Math.cos(a)), gP = g0 / Math.cos(a), dist = hk.value / Math.cos(a);
      ctx.clearRect(0, 0, w, h);
      /* the side view: the big triangle (lens to ground) and the small one (lens to detector) */
      K.line(ctx, 8, L.gy, L.gx1, L.gy, C.c + 'aa', 2);
      K.line(ctx, L.sx, sy, L.sx, L.gy, C.muted, 1, [3, 4]);
      K.text(ctx, 'נדיר', L.sx - 10, L.gy + 14, C.muted, K.SMALL, 'right', true);
      var gx = L.sx + (L.gy - sy) * Math.tan(a), e1 = L.sx + (L.gy - sy) * Math.tan(a - HALF), e2 = L.sx + (L.gy - sy) * Math.tan(a + HALF);
      ctx.save(); ctx.fillStyle = C.you + '30'; ctx.beginPath(); ctx.moveTo(L.sx, sy); ctx.lineTo(e1, L.gy); ctx.lineTo(e2, L.gy); ctx.closePath(); ctx.fill(); ctx.restore();
      K.line(ctx, L.sx, sy, e1, L.gy, C.you, 1.2); K.line(ctx, L.sx, sy, e2, L.gy, C.you, 1.2);
      K.line(ctx, e1, L.gy, e2, L.gy, C.you, 4);
      K.text(ctx, 'GSD', e2 + 8, L.gy + 15, C.you, K.SYM, 'left');
      var fpx = 44, pw = 2 * fpx * Math.tan(HALF), dx = -fpx * Math.sin(a), dy = -fpx * Math.cos(a), ux = Math.cos(a), uy = -Math.sin(a);
      var px = L.sx + dx, py = sy + dy;
      ctx.save(); ctx.fillStyle = C.a + '40'; ctx.beginPath(); ctx.moveTo(L.sx, sy); ctx.lineTo(px + ux * pw / 2, py + uy * pw / 2); ctx.lineTo(px - ux * pw / 2, py - uy * pw / 2); ctx.closePath(); ctx.fill(); ctx.restore();
      K.line(ctx, px + ux * pw / 2, py + uy * pw / 2, px - ux * pw / 2, py - uy * pw / 2, C.a, 4);
      K.text(ctx, 'p', px + ux * (pw / 2 + 12), py + uy * (pw / 2 + 12), C.a, K.SYM);
      K.text(ctx, 'f', L.sx + dx / 2 - 16, sy + dy / 2, C.a, K.SYM);
      H.satIcon(ctx, L.sx, sy, C);
      var far = L.gy - sy, u = 0.55 + 0.17 * K.clamp((168 - far) / 98, 0, 1);      /* a satellite that is drawn low: the letter goes down along the line, and the angle comes up to the satellite */
      K.text(ctx, 'H', L.sx + (gx - L.sx) * u + 12, sy + far * u, C.text, K.SYM);
      K.tag(ctx, fmt(hk.value, 0) + ' ק"מ', L.sx - 12, (sy + L.gy) / 2 + 14, C.text, K.SMALL, 'right', true);
      if (ang.value > 0) K.text(ctx, fmt(ang.value, 0) + '°', L.sx + 10, sy + Math.min(64, far * 0.38), C.you, K.NUMS, 'left');
      K.text(ctx, 'לא בקנה מידה', L.gx1, 14, C.muted, K.SMALL, 'right', true);
      /* the top view: the car as the pixels sample it */
      var bx = L.bx, by = L.by, bw = L.bw, bh = L.bh, Wm = 6.4, sc = bw / Wm, Hmv = bh / sc, cx = Wm / 2, cy = Hmv / 2, i, j;
      var ox = cx - Math.ceil(cx / gT) * gT, oy = cy - Math.ceil(cy / gP) * gP;
      ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
      for (i = 0; ox + i * gT < Wm; i++) for (j = 0; oy + j * gP < Hmv; j++) {
        var x0 = ox + i * gT, y0 = oy + j * gP, v = carVal(x0, x0 + gT, y0, y0 + gP, cx, cy), gg = Math.round(255 * Math.pow(K.clamp(v / 0.6, 0, 1), 0.8));
        ctx.fillStyle = 'rgb(' + gg + ',' + gg + ',' + gg + ')'; ctx.fillRect(bx + x0 * sc, by + y0 * sc, gT * sc + 0.6, gP * sc + 0.6);
      }
      if (gT * sc > 4) {
        ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 1;
        for (i = 0; ox + i * gT < Wm; i++) { var xx = bx + (ox + i * gT) * sc; ctx.beginPath(); ctx.moveTo(xx, by); ctx.lineTo(xx, by + bh); ctx.stroke(); }
        for (j = 0; oy + j * gP < Hmv; j++) { var yy = by + (oy + j * gP) * sc; ctx.beginPath(); ctx.moveTo(bx, yy); ctx.lineTo(bx + bw, yy); ctx.stroke(); }
      }
      ctx.restore(); Campus.scene(ctx, bx, by, bw, bh);
      ctx.save(); ctx.strokeStyle = C.b; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5; ctx.strokeRect(bx + (cx - H.CAR_L / 2) * sc, by + (cy - H.CAR_W / 2) * sc, H.CAR_L * sc, H.CAR_W * sc); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(bx + 0.5, by + 0.5, bw, bh); ctx.restore();
      K.text(ctx, 'מבט מלמעלה', bx + bw, by - 14, C.muted, K.SMALL, 'right', true);
      K.arrow(ctx, bx + 22, by - 14, bx + 2, by - 14, C.you, 1.5); K.arrow(ctx, bx + 22, by - 14, bx + 42, by - 14, C.you, 1.5);
      K.text(ctx, 'כיוון ההטיה', bx + 48, by - 14, C.you, K.SMALL, 'left', true);
      hand.paint(ctx);
      var s = 'מגובה <b>' + fmt(hk.value, 0) + ' ק"מ</b> הגלאי מוטל על הקרקע כפיקסל של <b>' + H.len(g0) + '</b> בנדיר.';
      if (ang.value > 0) s += ' בזווית של <b>' + fmt(ang.value, 0) + '°</b> המרחק לקרקע גדל ל-' + fmt(dist, 0) + ' ק"מ, והפיקסל נמתח ל-<b>' + H.len(gT) + '</b> בכיוון ההטיה (פי ' + fmt(gT / g0, 2) + ') ול-<b>' + H.len(gP) + '</b> בניצב לו (פי ' + fmt(gP / g0, 2) + ').';
      s += ' המכונית תופסת כ-<b>' + fmt(H.CAR_L / gT, 0) + '</b> פיקסלים לאורכה וכ-<b>' + fmt(H.CAR_W / gP, 0) + '</b> לרוחבה.';
      out.set(s);
    });
  });

  /* =====================================================================================
     4. GSD against GRD: the same street with a pixel size and a mirror size.
     ===================================================================================== */
  Campus.sim('t4-car', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.68);
    var gsd = H.logSlider(api, { label: 'גודל הפיקסל על הקרקע', min: 0.1, max: 4, value: 0.3, fmt: H.len });
    var dia = H.logSlider(api, { label: 'קוטר המראה', min: 0.1, max: 2.4, value: 1.1, fmt: H.len });
    var out = api.readout();
    api.note('רחוב סינתטי של 20 על 12 מ\' מגובה 500 ק"מ, באור נראה, בלי רעש ובלי אטמוספרה. כתם העקיפה מקורב כאן לכתם גאוסיאני. בסרגלים, באותו קנה מידה כמו התמונה: גודל הפיקסל וגבול העקיפה, 1.22 λ/D כפול הגובה. בתמונה: מכונית בהירה, מכונית כהה, קו הפרדה ברוחב 15 ס"מ, מדרכה ועץ.');
    api.onState(function (s) { if (s.g != null) gsd.set(s.g); if (s.D != null) dia.set(s.D); });
    api.scrub(cv, logView(gsd), { per: 0.01, min: Math.log(0.1), max: Math.log(4), hint: 'גררו על התמונה לשינוי הפיקסל' });
    var cache = { k: '' , img: null };
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = gsd.value, D = dia.value;
      var spot = H.diffGround(D, H.LAM_V * 1e-6, HREF), sig = H.blurSigma(D, H.LAM_V * 1e-6, HREF);
      var key = g + '|' + D;
      if (cache.k !== key) { cache.img = H.image({ gsd: g, blur: sig, e20: 0 }); cache.k = key; }
      var img = cache.img, low = cv.low, iw = low ? Math.min(w - 138, (h - 12) * H.SCENE_W / H.SCENE_H) : Math.min(w - 16, (h - 84) * H.SCENE_W / H.SCENE_H), ih = iw * H.SCENE_H / H.SCENE_W, ix = low ? w - iw - 6 : (w - iw) / 2, iy = low ? (h - ih) / 2 : 6;
      ctx.clearRect(0, 0, w, h);
      H.drawGrey(ctx, img, ix, iy, iw, ih, 0.6);
      /* bars: pixel length and spot diameter on the same scale. Under the picture, or beside it in a low place, each with its words under it */
      var y0 = low ? h * 0.3 : iy + ih + 16, sc = iw / H.SCENE_W, lx = low ? 8 : ix;
      function bar(y, m, col, label) {
        ctx.save(); ctx.fillStyle = col; ctx.fillRect(lx, y - 4, Math.max(2, m * sc), 8); ctx.restore();
        if (low) { K.text(ctx, label, lx, y + 17, col, K.SMALL, 'left', true); K.text(ctx, H.len(m), lx, y + 34, col, K.SMALL, 'left', true); }
        else K.text(ctx, label + ': ' + H.len(m), lx + Math.max(2, m * sc) + 8, y, col, K.SMALL, 'left', true);
      }
      bar(y0, g, C.you, 'פיקסל');
      bar(y0 + (low ? 78 : 20), spot, C.a, 'גבול העקיפה');
      var r = spot / g, coarse = r > 1.6 ? 'spot' : r < 0.6 ? 'pix' : 'both';
      var verdict = coarse === 'spot' ? 'העקיפה גסה מהפיקסל, והיא שקובעת את החדות: פיקסל קטן יותר לא יוסיף פרט. רק מראה גדולה יותר תעזור.' :
        coarse === 'pix' ? 'הפיקסל גס מגבול העקיפה, והוא שקובע את החדות: חלק מהיכולת של המראה מתבזבז.' : 'הפיקסל וגבול העקיפה בערך באותו גודל: זה התכנון המקובל.';
      out.set('פיקסל של <b>' + H.len(g) + '</b>, וגבול העקיפה של מראה בקוטר ' + H.len(D) + ' הוא <b>' + H.len(spot) + '</b>. ' + verdict +
        ' המכונית: כ-<b>' + fmt(H.CAR_L / g, H.CAR_L / g < 3 ? 1 : 0) + '</b> פיקסלים לאורכה וכ-<b>' + fmt(H.CAR_W / g, H.CAR_W / g < 3 ? 1 : 0) + '</b> לרוחבה.');
    });
  });

  /* ---- glossary pictures ---- */
  Campus.gloss('g-airy', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), D = 1;
    api.choice({ label: 'קוטר', options: [{ value: 0.5, label: '0.5 מ\'' }, { value: 1, label: '1 מ\'' }, { value: 2, label: '2 מ\'' }], value: 1, onChange: function (v) { D = v; } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, span = 3, lam = 0.55e-6, Hm = HREF * 1000, n = 200, pts = [], k, x;
      var o = { x0: 8, x1: w - 8, y0: 10, y1: h - 36 };
      ctx.clearRect(0, 0, w, h); H.frame(ctx, o, C);
      for (k = 0; k <= n; k++) { x = -span / 2 + span * k / n; pts.push([o.x0 + k / n * (o.x1 - o.x0), o.y1 - H.airy(x / Hm, D, lam) * (o.y1 - o.y0 - 6)]); }
      H.curve(ctx, pts, C.you, 2.2);
      var R = H.diffGround(D, lam, HREF), X = function (m) { return o.x0 + (m / span + 0.5) * (o.x1 - o.x0); };
      K.line(ctx, X(0), o.y1 + 10, X(R), o.y1 + 10, C.a, 1.5); K.line(ctx, X(R), o.y1 + 5, X(R), o.y1 + 15, C.a, 1.5);
      K.text(ctx, 'R', X(R / 2), o.y1 + 22, C.a, K.SYM); K.text(ctx, H.len(R), X(R) + 6, o.y1 + 10, C.a, K.SMALL, 'left', true);
      K.text(ctx, 'מ-500 ק"מ,', o.x1 - 6, o.y0 + 14, C.muted, K.SMALL, 'right', true); K.text(ctx, 'אור ירוק', o.x1 - 6, o.y0 + 30, C.muted, K.SMALL, 'right', true);
    });
  });
  Campus.gloss('g-gsd', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66);
    var hk = api.slider({ label: 'גובה', min: 300, max: 900, step: 10, value: HREF, unit: 'ק"מ', digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w * 0.3, ly = 56, gy = h - 24, half = 0.32;
      var g = PDET * hk.value * 1000 / FOC, gy2 = ly + (gy - ly) * hk.value / 900, dy = 40, dw = dy * half, gw = (gy2 - ly) * half;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a + '40'; ctx.beginPath(); ctx.moveTo(cx, ly); ctx.lineTo(cx - dw, ly - dy); ctx.lineTo(cx + dw, ly - dy); ctx.closePath(); ctx.fill(); ctx.restore();
      K.line(ctx, cx - dw, ly - dy, cx + dw, ly - dy, C.a, 3);
      ctx.save(); ctx.fillStyle = C.you + '30'; ctx.beginPath(); ctx.moveTo(cx, ly); ctx.lineTo(cx - gw, gy2); ctx.lineTo(cx + gw, gy2); ctx.closePath(); ctx.fill(); ctx.restore();
      K.line(ctx, cx - gw, gy2, cx + gw, gy2, C.you, 3);
      K.line(ctx, 8, gy2, w - 8, gy2, C.c + '88', 1);
      K.dot(ctx, cx, ly, 4, C.text);
      var tx = w - 10;
      K.text(ctx, 'גלאי: 8 מיקרומטר', tx, ly - dy, C.a, K.SMALL, 'right', true);
      K.text(ctx, 'אורך מוקד: 13.3 מ\'', tx, ly - dy / 2 + 4, C.a, K.SMALL, 'right', true);
      K.text(ctx, 'גובה: ' + fmt(hk.value, 0) + ' ק"מ', tx, (ly + gy2) / 2, C.text, K.SMALL, 'right', true);
      K.text(ctx, 'היטל הגלאי: ' + H.len(g), tx, gy2 + 11, C.you, K.SMALL, 'right', true);
    });
  });
})();
