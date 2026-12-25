/* Chapter 8, topic 3: remote sensing: the source of the light, the atmosphere, spectral signatures, false colour. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH08, fmt = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var RHO = 0.2;                // reflectance of typical ground in sunlight
  var EPS = 0.95;               // emissivity of typical ground in the thermal infrared
  var SUN_Z = 30;               // deg, the Sun's angle from the zenith
  /* Landsat 8/9 bands except the panchromatic one, um [f30]: [from, to, phrase] */
  var LS = [[0.43, 0.45, 'ערוץ החופים והאירוסולים'], [0.45, 0.51, 'הערוץ הכחול'], [0.53, 0.59, 'הערוץ הירוק'], [0.64, 0.67, 'הערוץ האדום'], [0.85, 0.88, 'ערוץ האינפרה-אדום הקרוב'],
    [1.36, 1.38, 'ערוץ ענני הצירוס'], [1.57, 1.65, 'ערוץ האינפרה-אדום הקצר הראשון'], [2.11, 2.29, 'ערוץ האינפרה-אדום הקצר השני'], [10.6, 11.19, 'הערוץ התרמי הראשון'], [11.5, 12.51, 'הערוץ התרמי השני']];
  var SURF = [['veg', 'c'], ['soil', 'b'], ['water', 'a'], ['snow', 'e']];

  function xTicks(ctx, C, P, o, vals, nar) {
    vals.forEach(function (v) { K.line(ctx, P.X(v), o.y1, P.X(v), o.y1 + 4, C.muted, 1); K.text(ctx, String(v), P.X(v), o.y1 + 14, C.muted, K.NUMS); });
  }

  /* =====================================================================================
     1. Two sources: sunlight reflected by the ground, and heat the ground radiates itself.
     ===================================================================================== */
  Campus.sim('t3-sources', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.52), day = true;
    var LO = 0.3, HI = 20;
    var lam = H.logSlider(api, { label: 'אורך גל', min: LO, max: HI, value: 0.55, unit: 'מיקרומטר' });
    var tmp = api.slider({ label: 'טמפרטורת הקרקע', min: 250, max: 330, step: 1, value: 288, unit: 'K', digits: 0 });
    var dn = api.choice({ label: 'שעה', options: [{ value: 'day', label: 'יום' }, { value: 'night', label: 'לילה' }], value: 'day', onChange: function (v) { day = v === 'day'; } });
    var out = api.readout();
    api.note('מודל: השמש היא גוף שחור בטמפרטורה של 5,772 קלווין, בגובה 60 מעלות מעל האופק. הקרקע מחזירה 20% מאור השמש ופולטת חום כמעט כמו גוף שחור. האטמוספרה לא כלולה כאן: היא בהדגמה הבאה. 288 קלווין הם 15 מעלות צלזיוס.');
    api.onState(function (s) { if (s.lam != null) lam.set(s.lam); if (s.T != null) tmp.set(s.T); if (s.day != null) dn.set(s.day ? 'day' : 'night'); });
    function box() { var w = cv.w, h = cv.h, nar = w < 480; return { x0: 50, y0: nar ? 64 : 34, x1: w - 14, y1: h - (nar ? 66 : 50), xmin: LO, xmax: HI, xlog: true, ymin: 1e-3, ymax: 300, ylog: true, nar: nar }; }
    function topY(o, P) { var l = lam.value, v = Math.max(day ? H.reflRad(l, RHO, SUN_Z) : 0, H.emitRad(l, EPS, tmp.value)); return K.clamp(P.Y(Math.max(v, 1e-3)), o.y0 + 8, o.y1 - 8); }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var o = box(), P = H.plot(o); return [P.X(lam.value), topY(o, P)]; },
      hit: function (x, y) { var o = box(); return y < o.y0 || y > o.y1 ? Infinity : Math.abs(x - H.plot(o).X(lam.value)); },
      set: function (x) { lam.set(H.tidy2(H.plot(box()).XI(x))); } }], { hint: 'גררו את הקו לאורך הספקטרום' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), n = 200, k, l, pr = [], pe = [], T = tmp.value;
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      for (k = -3; k <= 2; k++) { K.line(ctx, o.x0, P.Y(Math.pow(10, k)), o.x1, P.Y(Math.pow(10, k)), 'rgba(255,255,255,0.06)', 1); if (!o.nar || k % 2 === 0) K.text(ctx, H.pow10(k), o.x0 - 6, P.Y(Math.pow(10, k)), C.muted, K.NUMS, 'right'); }
      for (k = 0; k <= n; k++) {
        l = LO * Math.pow(HI / LO, k / n);
        if (day) pr.push([P.X(l), P.Y(Math.max(1e-4, H.reflRad(l, RHO, SUN_Z)))]);
        pe.push([P.X(l), P.Y(Math.max(1e-4, H.emitRad(l, EPS, T)))]);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(o.x0, o.y0, o.x1 - o.x0, o.y1 - o.y0); ctx.clip();
      if (day) H.curve(ctx, pr, C.you, 2.6);
      H.curve(ctx, pe, C.b, 2.6);
      ctx.restore();
      ctx.save(); ctx.fillStyle = H.rainbow(ctx, C, P.X(0.4), P.X(0.7)); ctx.fillRect(P.X(0.4), o.y1 + 1, P.X(0.7) - P.X(0.4), 5); ctx.restore();
      xTicks(ctx, C, P, o, o.nar ? [0.5, 1, 3, 10] : [0.3, 0.5, 1, 2, 3, 5, 10, 20]);
      K.text(ctx, 'אורך גל, מיקרומטר', (o.x0 + o.x1) / 2, o.y1 + 30, C.muted, K.SMALL, 'center', true);
      K.legend(ctx, [[C.you, day ? 'אור שמש מוחזר' : 'אור שמש מוחזר: אין בלילה'], [C.b, 'חום שהקרקע פולטת']], o.nar ? w - 8 : o.x1 - 8, o.nar ? 14 : o.y0 + 14, C);
      l = lam.value;
      K.line(ctx, P.X(l), o.y0, P.X(l), o.y1, C.text + 'aa', 2);
      hand.paint(ctx);
      var r = day ? H.reflRad(l, RHO, SUN_Z) : 0, e = H.emitRad(l, EPS, T), wien = 2898 / T, verdict;
      if (!day) verdict = 'בלילה אין אור שמש מוחזר, ובכל אורך גל מגיע רק חום. מצלמה תרמית עובדת גם עכשיו.';
      else if (r > 10 * e) verdict = 'כאן מה שמגיע ללוויין הוא כמעט רק <b>אור שמש מוחזר</b>' + (e < 1e-6 ? ': החום של הקרקע זניח לגמרי.' : ', פי ' + H.n2(r / e) + ' מהחום.');
      else if (e > 10 * r) verdict = 'כאן מה שמגיע ללוויין הוא כמעט רק <b>חום שהקרקע פולטת</b>, פי ' + H.n2(e / r) + ' מאור השמש המוחזר.';
      else verdict = 'כאן <b>שני המקורות מתערבבים</b>: אור שמש מוחזר וחום, בסדר גודל דומה.';
      out.set('ב-<b>' + H.n2(l) + ' מיקרומטר</b>: ' + verdict + ' הקרקע, בטמפרטורה של <b>' + T + ' K</b> (' + fmt(T - 273.15, 0) + '°C), קורנת הכי חזק ב-<b>' + fmt(wien, 1) + ' מיקרומטר</b>.');
    });
  });

  /* =====================================================================================
     2. The atmosphere: what it lets through, what absorbs, and where the windows are.
     ===================================================================================== */
  function windowsDraw(ctx, C, o, P, small) {
    var n = 400, k, l, pts = [];
    for (k = 0; k <= n; k++) { l = o.xmin * Math.pow(o.xmax / o.xmin, k / n); pts.push([P.X(l), P.Y(H.trans(l))]); }
    ctx.save(); ctx.fillStyle = C.a + '40'; ctx.beginPath(); ctx.moveTo(o.x0, o.y1);
    pts.forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.lineTo(o.x1, o.y1); ctx.closePath(); ctx.fill(); ctx.restore();
    H.curve(ctx, pts, C.a, 2);
    if (!small) {
      [[0.25, 'O₃'], [1.38, 'H₂O'], [1.87, 'H₂O'], [2.7, 'H₂O'], [4.27, 'CO₂'], [6.3, 'H₂O'], [9.6, 'O₃'], [15, 'CO₂']].forEach(function (b, j) {
        if (b[0] < o.xmin || b[0] > o.xmax) return;
        var ty = o.y0 - 26 + (j % 2) * 14;
        K.line(ctx, P.X(b[0]), ty + 7, P.X(b[0]), o.y1, C.b + '66', 1, [2, 3]);
        K.text(ctx, b[1], P.X(b[0]), ty, C.b, K.NUMS);
      });
    }
  }
  Campus.sim('t3-windows', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5);
    var LO = 0.2, HI = 20;
    var lam = H.logSlider(api, { label: 'אורך גל', min: LO, max: HI, value: 0.55, unit: 'מיקרומטר' });
    var out = api.readout();
    api.note('מודל פשוט של העברה אנכית דרך אטמוספרה צלולה: לא מדידה. בכתום: הגורם העיקרי לבליעה. בצהוב בתחתית: הערוצים של Landsat 8 ו-9, חוץ מהפנכרומטי. מעבר ל-20 מיקרומטר האטמוספרה סגורה עד המיקרוגל.');
    api.onState(function (s) { if (s.lam != null) lam.set(s.lam); });
    function box() { var w = cv.w, h = cv.h, nar = w < 480; return { x0: 46, y0: 44, x1: w - 14, y1: h - (nar ? 76 : 62), xmin: LO, xmax: HI, xlog: true, ymin: 0, ymax: 1, nar: nar }; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var o = box(), P = H.plot(o); return [P.X(lam.value), P.Y(H.trans(lam.value))]; },
      hit: function (x, y) { var o = box(); return y < o.y0 || y > o.y1 ? Infinity : Math.abs(x - H.plot(o).X(lam.value)); },
      set: function (x) { lam.set(H.tidy2(H.plot(box()).XI(x))); } }], { hint: 'גררו את הנקודה לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), l = lam.value, T = H.trans(l);
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      windowsDraw(ctx, C, o, P);
      [0, 50, 100].forEach(function (v) { K.text(ctx, v + '%', o.x0 - 6, P.Y(v / 100), C.muted, K.NUMS, 'right'); });
      ctx.save(); ctx.fillStyle = H.rainbow(ctx, C, P.X(0.4), P.X(0.7)); ctx.fillRect(P.X(0.4), o.y1 + 1, P.X(0.7) - P.X(0.4), 5); ctx.restore();
      LS.forEach(function (b) { ctx.save(); ctx.fillStyle = C.you; ctx.fillRect(P.X(b[0]), o.y1 + 8, Math.max(2, P.X(b[1]) - P.X(b[0])), 5); ctx.restore(); });
      ctx.save(); ctx.translate(0, 14); xTicks(ctx, C, P, o, o.nar ? [0.5, 1, 2, 5, 10] : [0.2, 0.3, 0.5, 1, 2, 3, 5, 10, 20]); ctx.restore();
      K.text(ctx, 'אורך גל, מיקרומטר', (o.x0 + o.x1) / 2, o.y1 + 44, C.muted, K.SMALL, 'center', true);
      K.line(ctx, P.X(l), o.y0, P.X(l), o.y1, C.text + '88', 1.5, [3, 3]);
      K.dot(ctx, P.X(l), P.Y(T), 6, C.you);
      hand.paint(ctx);
      var parts = H.tauParts(l), best = null, bv = 0, key;
      for (key in parts) if (parts[key] > bv) { bv = parts[key]; best = key; }
      var win = T > 0.5 ? H.windowName(l) : null;
      out.set('ב-<b>' + H.n2(l) + ' מיקרומטר</b> עוברים את האטמוספרה כלפי מטה כ-<b>' + Math.round(T * 100) + '%</b> מהאור. ' +
        (win ? 'זה <b>' + win + '</b>. ' : T < 0.1 ? 'האטמוספרה כאן <b>סגורה</b>. ' : 'האטמוספרה כאן <b>פתוחה חלקית</b>. ') +
        'הגורם העיקרי שמחליש את האור: <b>' + H.ABS_NAME[best] + '</b>.');
    });
  });

  /* =====================================================================================
     3. Spectral signatures: four surfaces, and one band you move along them.
     ===================================================================================== */
  function sigDraw(ctx, C, o, P, which) {
    SURF.forEach(function (s) {
      if (which && which.indexOf(s[0]) < 0) return;
      var pts = [], l; for (l = 0.4; l <= 2.501; l += 0.01) pts.push([P.X(l), P.Y(H.refl(s[0], l))]);
      H.curve(ctx, pts, C[s[1]], 2.4);
    });
  }
  Campus.sim('t3-signature', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.52), BW = 0.06;
    var cen = api.slider({ label: 'מרכז הערוץ', min: 0.45, max: 2.4, step: 0.01, value: 0.66, unit: 'מיקרומטר', digits: 2 });
    var out = api.readout();
    api.note('עקומות טיפוסיות ומפושטות: צמחייה בריאה, אדמה יבשה חשופה, מים צלולים ושלג טרי. הערוץ ברוחב 60 ננומטר. בצהוב מתחת לציר: הערוצים של Landsat 8 ו-9 בתחום הזה, חוץ מהפנכרומטי.');
    api.onState(function (s) { if (s.c != null) cen.set(s.c); });
    function box() { var w = cv.w, h = cv.h, nar = w < 480; return { x0: 46, y0: nar ? 90 : 16, x1: w - 14, y1: h - (nar ? 76 : 62), xmin: 0.4, xmax: 2.5, ymin: 0, ymax: 1, nar: nar }; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var o = box(); return [H.plot(o).X(cen.value), o.y0 + 24]; },
      hit: function (x, y) { var o = box(), P = H.plot(o); return y < o.y0 || y > o.y1 ? Infinity : Math.max(0, Math.abs(x - P.X(cen.value)) - (P.X(cen.value + BW / 2) - P.X(cen.value))); },
      set: function (x) { cen.set(H.step(H.plot(box()).XI(x), 0.01, 0.45, 2.4)); } }], { hint: 'גררו את הערוץ לאורך הציר' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), c = cen.value;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.you + '2e'; ctx.fillRect(P.X(c - BW / 2), o.y0, P.X(c + BW / 2) - P.X(c - BW / 2), o.y1 - o.y0); ctx.restore();
      K.line(ctx, P.X(c - BW / 2), o.y0, P.X(c - BW / 2), o.y1, C.you + '99', 1); K.line(ctx, P.X(c + BW / 2), o.y0, P.X(c + BW / 2), o.y1, C.you + '99', 1);
      H.frame(ctx, o, C);
      sigDraw(ctx, C, o, P);
      [0, 50, 100].forEach(function (v) { K.text(ctx, v + '%', o.x0 - 6, P.Y(v / 100), C.muted, K.NUMS, 'right'); });
      ctx.save(); ctx.fillStyle = H.rainbow(ctx, C, P.X(0.4), P.X(0.7)); ctx.fillRect(P.X(0.4), o.y1 + 1, P.X(0.7) - P.X(0.4), 5); ctx.restore();
      LS.forEach(function (b) { if (b[1] > 2.5) return; ctx.save(); ctx.fillStyle = C.you; ctx.fillRect(P.X(b[0]), o.y1 + 8, Math.max(2, P.X(b[1]) - P.X(b[0])), 5); ctx.restore(); });
      ctx.save(); ctx.translate(0, 14); xTicks(ctx, C, P, o, [0.5, 1, 1.5, 2, 2.5]); ctx.restore();
      K.text(ctx, 'אורך גל, מיקרומטר', (o.x0 + o.x1) / 2, o.y1 + 44, C.muted, K.SMALL, 'center', true);
      K.legend(ctx, SURF.map(function (s) { return [C[s[1]], H.SURF_NAME[s[0]]]; }), o.nar ? w - 8 : o.x1 - 8, o.nar ? 12 : o.y0 + 34, C);
      hand.paint(ctx);
      function band(kind) { var s = 0, k; for (k = 0; k <= 6; k++) s += H.refl(kind, c - BW / 2 + BW * k / 6); return s / 7; }
      var v = band('veg'), so = band('soil'), wa = band('water'), sn = band('snow'), ls = LS.filter(function (b) { return c >= b[0] - 0.02 && c <= b[1] + 0.02; })[0];
      out.set('ערוץ סביב <b>' + fmt(c, 2) + ' מיקרומטר</b>' + (ls ? ', כמו ' + ls[2] + ' ב-Landsat' : '') + '. צמחייה מחזירה בו <b>' + Math.round(v * 100) + '%</b>, אדמה <b>' + Math.round(so * 100) + '%</b>, מים <b>' + Math.round(wa * 100) + '%</b> ושלג <b>' + Math.round(sn * 100) + '%</b>. ' +
        (v > so * 1.3 ? 'בערוץ הזה צמחייה בהירה מאדמה.' : so > v * 1.3 ? 'בערוץ הזה צמחייה כהה מאדמה.' : 'בערוץ הזה קשה להבדיל בין צמחייה לאדמה.'));
    });
  });

  /* =====================================================================================
     4. True colour, false colour and NDVI of one synthetic landscape.
     ===================================================================================== */
  var NX = 96, NY = 60, BANDS = { B: 0.48, G: 0.56, R: 0.655, N: 0.865 };
  var land = null;
  function landscape() {
    if (land) return land;
    var r = H.rng(29), m = [], g = [], i, j, kinds = ['veg', 'veg', 'veg', 'soil', 'soil', 'sick', 'veg', 'sick'], parcel = {};
    for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
      var k = 'veg', ry = 30 + 7 * Math.sin(i / 9) + 2 * Math.sin(i / 3.7);
      var key = Math.floor(i / 12) + ',' + Math.floor((j + (i % 24 < 12 ? 0 : 5)) / 10);
      if (!(key in parcel)) parcel[key] = kinds[Math.floor(r() * kinds.length)];
      k = parcel[key];
      if (i % 12 === 0 || (j + (i % 24 < 12 ? 0 : 5)) % 10 === 0) k = 'soil';           // farm tracks
      if (i > 60 && j < 24) k = ((i % 6 < 4 && j % 6 < 4) ? 'urban' : (i % 6 === 5 || j % 6 === 5) ? 'urban' : 'veg');   // town: roofs, streets, gardens
      if (i > 60 && j < 24 && i % 6 >= 4 && j % 6 >= 4) k = 'urban';
      if (Math.abs(j - ry) < 2.6) k = 'water';
      m.push(k); g.push(0.9 + 0.2 * r());
    }
    land = { m: m, g: g };
    return land;
  }
  function bandVal(k, b, gain) { return H.refl(k, BANDS[b]) * gain; }
  Campus.sim('t3-falsecolor', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.76 : 0.6), mode = 'true', probe = [0.3, 0.35];
    var mc = api.choice({ label: 'תצוגה', options: [{ value: 'true', label: 'צבע אמיתי' }, { value: 'false', label: 'צבע כוזב' }, { value: 'ndvi', label: 'מדד צמחייה' }], value: 'true', onChange: function (v) { mode = v; } });
    var out = api.readout();
    api.note('נוף סינתטי בשלושה ערוצים נראים ואחד אינפרה-אדום קרוב, לפי העקומות של ההדגמה הקודמת. בצבע כוזב: האינפרה-אדום הקרוב מוצג באדום, האדום בירוק והירוק בכחול. כאן, ורק כאן, הצבעים בתמונה הם צבעי נתונים ולא צבעי התפקידים של הקורס.');
    api.onState(function (s) { if (s.mode) mc.set(s.mode); });
    api.keeps(function () { return probe; }, function (v) { probe = v; });
    function lay() { var w = cv.w, h = cv.h, iw = Math.min(w - 16, (h - 42) * NX / NY), ih = iw * NY / NX; return { x: (w - iw) / 2, y: 8, w: iw, h: ih }; }
    var hand = api.grab(cv, [{ color: C.text, at: function () { var L = lay(); return [L.x + probe[0] * L.w, L.y + probe[1] * L.h]; },
      set: function (x, y) { var L = lay(); probe = [K.clamp((x - L.x) / L.w, 0, 0.999), K.clamp((y - L.y) / L.h, 0, 0.999)]; } }], { hint: 'גררו את הכוונת על התמונה' });
    var cR = H.rgb(C.c), cB = H.rgb(C.b), cA = H.rgb(C.a);
    function ndviCol(v) {
      var a, b, u;
      if (v < 0.1) { a = cA; b = cB; u = K.clamp((v + 0.5) / 0.6, 0, 1); } else { a = cB; b = cR; u = K.clamp((v - 0.1) / 0.7, 0, 1); }
      return [(a[0] + (b[0] - a[0]) * u) / 255, (a[1] + (b[1] - a[1]) * u) / 255, (a[2] + (b[2] - a[2]) * u) / 255];
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), S = landscape(), n = NX * NY, R = new Float32Array(n), G = new Float32Array(n), B = new Float32Array(n), k, v, g, ki;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < n; k++) {
        ki = S.m[k]; g = S.g[k];
        var b = bandVal(ki, 'B', g), gr = bandVal(ki, 'G', g), r = bandVal(ki, 'R', g), ni = bandVal(ki, 'N', g);
        if (mode === 'true') { R[k] = Math.pow(r / 0.3, 0.8); G[k] = Math.pow(gr / 0.3, 0.8); B[k] = Math.pow(b / 0.3, 0.8); }
        else if (mode === 'false') { R[k] = Math.pow(ni / 0.5, 0.8); G[k] = Math.pow(r / 0.5, 0.8); B[k] = Math.pow(gr / 0.5, 0.8); }
        else { v = ndviCol((ni - r) / (ni + r)); R[k] = v[0]; G[k] = v[1]; B[k] = v[2]; }
      }
      H.drawRGB(ctx, NX, NY, R, G, B, L.x, L.y, L.w, L.h);
      var px = L.x + probe[0] * L.w, py = L.y + probe[1] * L.h;
      K.ring(ctx, px, py, 7, '#ffffff', 1.5); K.line(ctx, px - 12, py, px - 8, py, '#ffffff', 1.5); K.line(ctx, px + 8, py, px + 12, py, '#ffffff', 1.5);
      K.line(ctx, px, py - 12, px, py - 8, '#ffffff', 1.5); K.line(ctx, px, py + 8, px, py + 12, '#ffffff', 1.5);
      if (mode === 'ndvi') {
        var lx = L.x + 34, ly = L.y + L.h + 8, lw = Math.min(150, L.w * 0.4), j;
        for (j = 0; j < 40; j++) { var cc = ndviCol(-0.5 + 1.4 * j / 39); ctx.fillStyle = 'rgb(' + Math.round(cc[0] * 255) + ',' + Math.round(cc[1] * 255) + ',' + Math.round(cc[2] * 255) + ')'; ctx.fillRect(lx + lw * j / 40, ly, lw / 40 + 1, 8); }
        K.text(ctx, '-0.5', lx - 6, ly + 4, C.muted, K.NUMS, 'right'); K.text(ctx, '0.9', lx + lw + 6, ly + 4, C.muted, K.NUMS, 'left');
      }
      hand.paint(ctx);
      ki = S.m[Math.floor(probe[1] * NY) * NX + Math.floor(probe[0] * NX)];
      var nr = H.refl(ki, BANDS.N), rr = H.refl(ki, BANDS.R), nd = (nr - rr) / (nr + rr);
      var look = { true: { veg: 'ירוק כהה', sick: 'חום-ירקרק', soil: 'חום בהיר', water: 'כהה', urban: 'אפור' }, false: { veg: 'אדום בוהק', sick: 'אדום-חום עמום', soil: 'חום-אפרפר', water: 'כהה מאוד', urban: 'אפור' }, ndvi: { veg: 'ירוק', sick: 'חום-ירקרק', soil: 'כתום', water: 'כחול', urban: 'כתום' } }[mode][ki];
      out.set('תחת הכוונת: <b>' + H.SURF_NAME[ki] + '</b>. החזרה באדום <b>' + Math.round(rr * 100) + '%</b>, באינפרה-אדום הקרוב <b>' + Math.round(nr * 100) + '%</b>, ומדד הצמחייה <b><span dir="ltr">' + fmt(nd, 2) + '</span></b>. ' +
        'בתצוגה הזאת הוא נראה <b>' + look + '</b>.');
    });
  });

  /* ---- glossary pictures ---- */
  Campus.gloss('g-window', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55);
    var lam = H.logSlider(api, { label: 'אורך גל', min: 0.2, max: 20, value: 10 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 8, y0: 8, x1: w - 8, y1: h - 18, xmin: 0.2, xmax: 20, xlog: true, ymin: 0, ymax: 1 }, P = H.plot(o);
      ctx.clearRect(0, 0, w, h); H.frame(ctx, o, C); windowsDraw(ctx, C, o, P, true);
      K.line(ctx, P.X(lam.value), o.y0, P.X(lam.value), o.y1, C.you, 2);
      var lx = P.X(lam.value), right = lx < (o.x0 + o.x1) / 2;
      K.tag(ctx, 'ב-' + H.n2(lam.value) + ' מיקרומטר עוברים ' + Math.round(H.trans(lam.value) * 100) + '%', right ? lx + 8 : lx - 8, o.y0 + 14, C.you, K.SMALL, right ? 'left' : 'right', true);
      [0.5, 1, 2, 5, 10].forEach(function (v) { K.text(ctx, String(v), P.X(v), o.y1 + 10, C.muted, K.NUMS); });
    });
  });
  Campus.gloss('g-signature', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var sel = 'all';
    api.choice({ label: 'משטח', options: [{ value: 'all', label: 'הכול' }, { value: 'veg', label: 'צמחייה' }, { value: 'water', label: 'מים' }], value: 'all', onChange: function (v) { sel = v; } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 8, y0: 8, x1: w - 8, y1: h - 18, xmin: 0.4, xmax: 2.5, ymin: 0, ymax: 1 }, P = H.plot(o);
      ctx.clearRect(0, 0, w, h); H.frame(ctx, o, C); sigDraw(ctx, C, o, P, sel === 'all' ? null : [sel]);
      ctx.save(); ctx.fillStyle = H.rainbow(ctx, C, P.X(0.4), P.X(0.7)); ctx.fillRect(P.X(0.4), o.y1 + 1, P.X(0.7) - P.X(0.4), 4); ctx.restore();
      [0.5, 1, 1.5, 2].forEach(function (v) { K.text(ctx, String(v), P.X(v), o.y1 + 11, C.muted, K.NUMS); });
    });
  });
})();
