/* Chapter 2, topic 3: inside the engine. Hot light gas, the converging-diverging nozzle, expansion and the plume, and the cone angle. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, D2R = Math.PI / 180;

  /* =====================================================================================
     1. Exhaust speed from chamber temperature and molecular mass.
     ===================================================================================== */
  var GAS = {   // [label, chamber temperature K, mean molar mass of the exhaust g/mol, ratio of specific heats, real vacuum Isp range]
    h2: ['מימן וחמצן', 3400, 13.5, 1.2, '450 עד 465'],
    ch4: ['מתאן וחמצן', 3550, 20, 1.21, '360 עד 380'],
    rp1: ['נפט וחמצן', 3600, 22, 1.22, '330 עד 350'],
    mmh: ['דו-רכיבי אגיר', 3100, 21.5, 1.23, '310 עד 325'],
    n2h4: ['הידרזין על זרז', 1200, 13, 1.27, '220 עד 235'],
    n2: ['חנקן קר', 300, 28, 1.4, '60 עד 75']
  };
  var PR = 5e-4;    // exit pressure / chamber pressure: a nozzle that lets the pressure fall 2,000-fold, typical of an upper stage
  Campus.sim('t3-gas', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5), g = 1.2, mol = [], k;
    var pick = api.choice({ label: 'צמד', options: Object.keys(GAS).map(function (key) { return { value: key, label: GAS[key][0] }; }), value: 'h2',
      onChange: function (v) { var x = GAS[v]; g = x[3]; sT.set(x[1]); sM.set(x[2]); cur = v; } });
    var sT = api.slider({ label: 'טמפרטורה בתא', min: 250, max: 4000, step: 50, value: 3400, unit: 'K', digits: 0, onInput: function () { cur = null; } });
    var sM = api.slider({ label: 'מסה מולקולרית של הגז', min: 2, max: 44, step: 0.5, value: 13.5, unit: 'גרם למול', digits: 1, onInput: function () { cur = null; } });
    var cur = 'h2';
    var out = api.readout();
    api.note('מהירות פליטה אידאלית, בנחיר שמוריד את הלחץ פי 2,000. מנועים אמיתיים מאבדים עוד כמה אחוזים. הטמפרטורות והמסות הן ערכים טיפוסיים ביחס התערובת הנפוץ.');
    api.onState(function (s) { if (s.gas && GAS[s.gas]) pick.set(s.gas); if (s.g) g = s.g; if (s.T) { sT.set(s.T); cur = null; } if (s.M) { sM.set(s.M); cur = null; } });
    for (k = 0; k < 46; k++) mol.push({ x: Math.random(), y: Math.random(), a: Math.random() * 6.283 });
    api.loop(function (dt) {
      var sp = 0.05 * Math.sqrt(sT.value / sM.value) * Math.min(dt, 0.05);
      mol.forEach(function (m) { m.x += Math.cos(m.a) * sp; m.y += Math.sin(m.a) * sp; if (m.x < 0 || m.x > 1) { m.a = Math.PI - m.a; m.x = K.clamp(m.x, 0, 1); } if (m.y < 0 || m.y > 1) { m.a = -m.a; m.y = K.clamp(m.y, 0, 1); } });
      api.redraw();
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, ve = H.veIdeal(sT.value, sM.value, g, PR);
      ctx.clearRect(0, 0, w, h);
      /* the chamber: molecules, faster when hotter or lighter; bigger when heavier */
      var bx = nar ? 14 : 20, by = 16, bw = nar ? w - 28 : w * 0.5, bh = nar ? h * 0.48 : h - 32, r = 1.6 + Math.pow(sM.value, 1 / 3) * 1.4;
      H.round(ctx, bx, by, bw, bh, 12, 'rgba(255,255,255,0.03)', C.line, 1.5);
      var heat = K.clamp((sT.value - 250) / 3750, 0, 1);
      mol.forEach(function (m) { K.dot(ctx, bx + 8 + m.x * (bw - 16), by + 8 + m.y * (bh - 16), r, heat > 0.6 ? C.b : heat > 0.25 ? C.you : C.a); });
      K.text(ctx, 'תא השריפה', bx + bw - 10, by + 14, C.muted, K.SMALL, 'right', true);
      /* the gauge: exhaust speed against the scale of real engines */
      var gx0 = nar ? 20 : w * 0.58, gx1 = w - 20, gy = nar ? h * 0.7 : h * 0.45, P = H.plot({ x0: gx0, x1: gx1, y0: 0, y1: 1, xmin: 0, xmax: 5000, ymin: 0, ymax: 1 });
      H.round(ctx, gx0, gy - 8, gx1 - gx0, 16, 8, 'rgba(255,255,255,0.06)');
      H.round(ctx, gx0, gy - 8, Math.max(8, P.X(ve) - gx0), 16, 8, C.c + 'cc');
      [0, 1000, 2000, 3000, 4000, 5000].forEach(function (v) { K.text(ctx, K.fmt(v / 1000), P.X(v), gy + 22, C.muted, K.NUMS); });
      K.text(ctx, 'מהירות פליטה (ק"מ/ש)', (gx0 + gx1) / 2, gy + 40, C.muted, K.SMALL, 'center', true);
      K.text(ctx, K.fmt(ve, 0) + ' מ/ש', P.X(ve), gy - 22, C.c, K.LABEL, 'center', true);
      var isp = ve / H.G0;
      out.set('מהירות פליטה אידאלית: <b>' + K.fmt(ve, 0) + ' מ/ש</b>, דחף סגולי של כ-<b>' + K.fmt(isp, 0) + ' שניות</b>.' + (cur ? ' במנועים אמיתיים עם ' + GAS[cur][0] + ': ' + GAS[cur][4] + ' שניות בריק.' : ' מהירות הפליטה גדלה כמו השורש של הטמפרטורה חלקי המסה המולקולרית.'));
    });
  });

  /* =====================================================================================
     2. The converging-diverging nozzle: Mach number, speed, pressure and temperature along the axis.
     ===================================================================================== */
  Campus.sim('t3-nozzle', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.62), G = 1.2, parts = [], k;
    var eps = H.logSlider(api, { label: 'יחס התפשטות', min: 2, max: 150, value: 16, unit: '', onInput: function () {} });
    var out = api.readout();
    api.note('הזרימה משמאל לימין: מתא השריפה, דרך הצוואר, אל היציאה. הגרפים מראים כל גודל ביחס לערך שלו בתא (המהירות: ביחס למהירות המרבית האפשרית).');
    api.onState(function (s) { if (s.eps) eps.set(s.eps); });
    var XT = 0.3, RC = 2;       // throat position along the drawing (0..1) and chamber radius in throat radii
    function radius(u) {        // in throat radii, u from 0 (chamber) to 1 (exit)
      var re = Math.sqrt(eps.value);
      u = Math.min(u, 1);
      if (u < 0.12) return RC;
      if (u < XT) { var q = (u - 0.12) / (XT - 0.12); return 1 + (RC - 1) * (0.5 + 0.5 * Math.cos(Math.PI * q)); }
      var p = (u - XT) / (1 - XT); return 1 + (re - 1) * (1 - Math.pow(1 - p, 1.8));
    }
    function mach(u) { var ar = radius(u) * radius(u); return u < XT ? H.machOf(ar, G, false) : H.machOf(ar, G, true); }
    function speed(m) { return m * Math.sqrt(H.tRatio(m, G)) / Math.sqrt(2 / (G - 1)); }    // v / v_max
    for (k = 0; k < 40; k++) parts.push({ u: Math.random(), y: Math.random() * 2 - 1 });
    api.loop(function (dt) {
      dt = Math.min(dt, 0.05);
      parts.forEach(function (p) { p.u += dt * (0.02 + 0.5 * speed(mach(p.u))); if (p.u > 1) { p.u = 0; p.y = Math.random() * 2 - 1; } });
      api.redraw();
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, x0 = nar ? 16 : 30, x1 = w - (nar ? 16 : 30), cy = h * 0.25, sc = Math.min(h * 0.2 / Math.max(RC, Math.sqrt(eps.value)), 40);
      ctx.clearRect(0, 0, w, h);
      function X(u) { return x0 + (x1 - x0) * u; }
      /* walls */
      var top = [], bot = [], u;
      for (u = 0; u <= 1.0001; u += 0.01) { top.push([X(u), cy - radius(u) * sc]); bot.push([X(u), cy + radius(u) * sc]); }
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.beginPath(); top.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      for (var i = bot.length - 1; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]); ctx.closePath(); ctx.fill(); ctx.restore();
      H.curve(ctx, top, C.text, 2.5); H.curve(ctx, bot, C.text, 2.5);
      K.line(ctx, X(XT), cy - sc * 1.6, X(XT), cy + sc * 1.6, C.you, 1, [3, 3]);
      K.text(ctx, 'צוואר', X(XT), cy - sc * 1.6 - 9, C.you, K.SMALL, 'center', true);
      K.text(ctx, 'תא', X(0.05), cy - RC * sc - 10, C.muted, K.SMALL, 'center', true);
      parts.forEach(function (p) { var r = radius(p.u) * sc * 0.85, m = mach(p.u); K.dot(ctx, X(p.u), cy + p.y * r, 2.2, m < 1 ? C.a : C.b); });
      /* graphs */
      var o = { x0: x0, x1: x1, y0: h * 0.5, y1: h - 30, xmin: 0, xmax: 1, ymin: 0, ymax: 1 }, P = H.plot(o), mE = mach(1);
      H.frame(ctx, o, C);
      K.line(ctx, X(XT), o.y0, X(XT), o.y1, C.you, 1, [3, 3]);
      var lines = [[function (m) { return Math.min(1, m / 5); }, C.you, 'מאך (עד 5)'], [function (m) { return speed(m); }, C.c, 'מהירות'], [function (m) { return H.pRatio(m, G); }, C.a, 'לחץ'], [function (m) { return H.tRatio(m, G); }, C.b, 'טמפרטורה']];
      lines.forEach(function (L, j) {
        var pts = [];
        for (u = 0; u <= 1.0001; u += 0.01) pts.push([P.X(u), P.Y(L[0](mach(u)))]);
        H.curve(ctx, pts, L[1], 2.2);
        K.text(ctx, L[2], x0 + 6, P.Y(0.74) + j * 14, L[1], K.NUMS, 'left', true);   // the legend sits on the left, between the curves
      });
      K.text(ctx, '1 = הערך בתא', x0 + 4, o.y0 + 10, C.muted, K.NUMS, 'left', true);
      out.set('ביציאה: מאך <b>' + K.fmt(mE, 1) + '</b>, הלחץ ירד פי <b>' + K.fmt(1 / H.pRatio(mE, G), 0) + '</b>, והגז הגיע ל-<b>' + K.fmt(speed(mE) * 100, 0) + '%</b> מהמהירות המרבית האפשרית. בצוואר המהירות היא בדיוק מהירות הקול המקומית.');
    });
  });

  /* =====================================================================================
     3. The plume against the air: over-expanded, ideal and under-expanded, and the thrust coefficient with altitude.
     ===================================================================================== */
  Campus.sim('t3-expand', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.56), G = 1.2, PC = 7e6, t = 0;
    var eps = H.logSlider(api, { label: 'יחס התפשטות', min: 3, max: 200, value: 16, unit: '', onInput: function () {} });
    var hs = api.slider({ label: 'גובה', min: 0, max: 80, step: 1, value: 0, unit: 'ק"מ', digits: 0 });
    var out = api.readout();
    api.note('לחץ בתא של 70 אטמוספרות. מקדם הדחף: הדחף חלקי הלחץ בתא כפול שטח הצוואר. הקו המקווקו הוא הטוב ביותר שאפשר לקבל בכל גובה, עם נחיר שמותאם בדיוק לגובה הזה.');
    api.onState(function (s) { if (s.eps) eps.set(s.eps); if (s.h != null) hs.set(s.h); });
    function pe(e) { return PC * H.pRatio(H.machOf(e, G, true), G); }
    function cfMom(pr) { return Math.sqrt(2 * G * G / (G - 1) * Math.pow(2 / (G + 1), (G + 1) / (G - 1)) * (1 - Math.pow(pr, (G - 1) / G))); }
    function cf(e, hk) { var p = pe(e); return cfMom(p / PC) + (p - H.pAir(hk)) / PC * e; }
    api.loop(function (dt) { t += dt; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, e = eps.value, hk = hs.value, p = pe(e), pa = H.pAir(hk), ratio = p / pa;
      ctx.clearRect(0, 0, w, h);
      /* the nozzle and its plume, pointing down */
      var nx = nar ? w / 2 : w * 0.2, ny = 18, ew = 10 + Math.sqrt(e) * 5, nl = 24 + Math.sqrt(e) * 5;
      ctx.save(); ctx.fillStyle = C.text; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.moveTo(nx - 9, ny); ctx.lineTo(nx + 9, ny); ctx.lineTo(nx + 4, ny + 10); ctx.lineTo(nx + ew / 2, ny + 10 + nl); ctx.lineTo(nx - ew / 2, ny + 10 + nl); ctx.lineTo(nx - 4, ny + 10); ctx.closePath(); ctx.fill(); ctx.restore();
      var y0 = ny + 10 + nl, L = (nar ? h * 0.42 : h - 30) - y0, spread = K.clamp(Math.log(ratio) / Math.log(30), -0.6, 1.6), sep = p < 0.35 * pa;
      ctx.save(); ctx.globalAlpha = 0.55;
      var g = ctx.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, C.you); g.addColorStop(0.4, C.b); g.addColorStop(1, C.b + '00'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(nx - ew / 2, y0);
      var steps = 30, s, yy, half;
      for (s = 0; s <= steps; s++) { yy = y0 + L * s / steps; half = ew / 2 * (1 + spread * Math.sqrt(s / steps) * 1.4) * (sep ? 0.75 : 1); ctx.lineTo(nx - Math.max(2, half), yy); }
      for (s = steps; s >= 0; s--) { yy = y0 + L * s / steps; half = ew / 2 * (1 + spread * Math.sqrt(s / steps) * 1.4) * (sep ? 0.75 : 1); ctx.lineTo(nx + Math.max(2, half), yy); }
      ctx.closePath(); ctx.fill(); ctx.restore();
      if (ratio < 0.9 || (ratio > 1.15 && hk < 30)) {    // shock diamonds: the plume pinches and swells
        for (s = 1; s <= 4; s++) { var dy = y0 + L * (s - 0.5) / 4.6, dw = ew * 0.35 * (1 - s * 0.15); ctx.save(); ctx.strokeStyle = C.you; ctx.globalAlpha = 0.75 - s * 0.12; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(nx, dy - 10); ctx.lineTo(nx + dw, dy); ctx.lineTo(nx, dy + 10); ctx.lineTo(nx - dw, dy); ctx.closePath(); ctx.stroke(); ctx.restore(); }
      }
      /* thrust coefficient against altitude */
      var o = { x0: nar ? 44 : w * 0.42, x1: w - 14, y0: nar ? h * 0.5 : 22, y1: h - 34, xmin: 0, xmax: 80, ymin: 0.9, ymax: 2.1 }, P = H.plot(o), pts = [], best = [], k;
      for (k = 0; k <= 80; k++) { pts.push([P.X(k), P.Y(cf(e, k))]); best.push([P.X(k), P.Y(cfMom(H.pAir(k) / PC))]); }
      H.frame(ctx, o, C);
      [1.0, 1.2, 1.4, 1.6, 1.8, 2.0].forEach(function (v) { K.text(ctx, K.fmt(v, 1), o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      [0, 20, 40, 60, 80].forEach(function (v) { K.text(ctx, String(v), P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'גובה (ק"מ)', (o.x0 + o.x1) / 2, o.y1 + 26, C.muted, K.SMALL, 'center', true);
      H.curve(ctx, best, 'rgba(255,255,255,0.4)', 1.5, [4, 4]); H.curve(ctx, pts, C.c, 3);
      K.dot(ctx, P.X(hk), P.Y(cf(e, hk)), 6, C.you);
      K.text(ctx, 'מקדם הדחף', o.x1 - 4, o.y0 + 12, C.c, K.SMALL, 'right', true);
      var state = sep ? 'הגז מתרחב יותר מדי: לחץ היציאה נמוך בהרבה מלחץ האוויר, והזרם מתנתק מדפנות הנחיר. מסוכן.' : ratio < 0.9 ? 'מתרחב יותר מדי: לחץ היציאה נמוך מלחץ האוויר. הפלומה נלחצת פנימה, ומפסידים דחף.' : ratio > 1.15 ? 'מתרחב פחות מדי: לחץ היציאה גבוה מלחץ האוויר. הפלומה מתנפחת החוצה, והגז ממשיך להתרחב כבר מחוץ לנחיר, בלי לדחוף.' : 'מותאם: לחץ היציאה שווה ללחץ האוויר. הפלומה ישרה, וזה הדחף הגבוה ביותר האפשרי בגובה הזה.';
      out.set('לחץ היציאה ' + K.fmt(p / 1000, p < 10000 ? 1 : 0) + ' kPa, לחץ האוויר ' + K.fmt(pa / 1000, pa < 10000 ? 1 : 0) + ' kPa. ' + state);
    });
  });

  /* =====================================================================================
     4. The cone angle: the divergence loss against the length of the nozzle.
     ===================================================================================== */
  Campus.sim('t3-cone', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5);
    var al = api.slider({ label: 'חצי זווית הפתיחה', min: 5, max: 35, step: 1, value: 15, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('נחיר חרוטי ביחס התפשטות 25. הגז יוצא בכיוון הדופן הקרובה אליו, ולכן רק חלק מהתנע שלו פונה לאחור. מקדם הפיזור: (1 + cos α) / 2.');
    api.onState(function (s) { if (s.a) al.set(s.a); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, a = al.value * D2R, lam = (1 + Math.cos(a)) / 2, EPS = 25, rt = 1, re = Math.sqrt(EPS);
      var len = (re - rt) / Math.tan(a), len15 = (re - rt) / Math.tan(15 * D2R);
      ctx.clearRect(0, 0, w, h);
      /* the cone, drawn to scale: the throat on the left, the exit on the right */
      var x0 = nar ? 20 : 40, maxL = (re - rt) / Math.tan(5 * D2R), sc = ((nar ? w : w * 0.6) - x0 - 20) / maxL, cy = nar ? h * 0.3 : h / 2, ys = Math.min(sc, (nar ? h * 0.24 : h * 0.4) / re);
      var xe = x0 + len * sc;
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.strokeStyle = C.text; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x0, cy - rt * ys); ctx.lineTo(xe, cy - re * ys); ctx.lineTo(xe, cy + re * ys); ctx.lineTo(x0, cy + rt * ys); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x0, cy - rt * ys); ctx.lineTo(xe, cy - re * ys); ctx.moveTo(x0, cy + rt * ys); ctx.lineTo(xe, cy + re * ys); ctx.stroke(); ctx.restore();
      [-1, -0.5, 0, 0.5, 1].forEach(function (f) {    // exhaust directions at the exit: from straight on the axis to the wall angle at the edge
        var y = cy + f * re * ys, d = f * a, l = 46;
        K.arrow(ctx, xe, y, xe + Math.cos(d) * l, y + Math.sin(d) * l, f === 0 ? C.c : C.b, 2.5);
      });
      K.line(ctx, x0 + len15 * sc, cy - re * ys - 8, x0 + len15 * sc, cy + re * ys + 8, C.muted, 1, [3, 4]);
      K.text(ctx, 'אורך ב-15°', x0 + len15 * sc, cy + re * ys + 20, C.muted, K.NUMS, 'center', true);
      /* efficiency against angle */
      var o = { x0: nar ? 46 : w * 0.66, x1: w - 14, y0: nar ? h * 0.58 : 24, y1: h - 34, xmin: 0, xmax: 40, ymin: 0.9, ymax: 1.0 }, P = H.plot(o), pts = [], k;
      for (k = 0; k <= 40; k++) pts.push([P.X(k), P.Y((1 + Math.cos(k * D2R)) / 2)]);
      H.frame(ctx, o, C); H.curve(ctx, pts, C.c, 3);
      [0.92, 0.96, 1.0].forEach(function (v) { K.text(ctx, Math.round(v * 100) + '%', o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      [0, 10, 20, 30, 40].forEach(function (v) { K.text(ctx, v + '°', P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.dot(ctx, P.X(al.value), P.Y(lam), 6, C.you);
      out.set('בחצי זווית של ' + al.value + '°: <b>' + K.fmt(lam * 100, 1) + '%</b> מהתנע של הגז פונה לאחור, אובדן של ' + K.fmt((1 - lam) * 100, 1) + '%. אורך הנחיר: <b>' + K.fmt(len / len15 * 100, 0) + '%</b> מאורכו בזווית של 15°.');
    });
  });

  /* =====================================================================================
     5. Step 1: why hot gas in a closed box pushes nothing, and what an opening changes. Molecules in a box; the small arrows are their average push on the walls.
     ===================================================================================== */
  Campus.sim('t3-box', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.5), m = 'closed', inn = [], away = [], hit = {}, acc = 0, last = null, k;
    var HOLE = [0.3, 0.7], CONE = 21 * D2R, LEN = 0.36;       // the opening in the back wall (share of its height), the half angle of the nozzle and its length (share of the box)
    var mc = api.choice({ label: 'התא', options: [{ value: 'closed', label: 'סגור' }, { value: 'open', label: 'עם פתח' }, { value: 'nozzle', label: 'עם פתח ונחיר' }], value: 'closed', onChange: function (v) { m = v; away = []; } });
    var out = api.readout();
    api.note('תמונה מפושטת: מעט מולקולות, לאט, ובלי התנגשויות ביניהן. במנוע אמיתי הן מתנגשות כל הזמן, והגז זורם כמו נוזל. כל חץ קטן הוא הממוצע של הרבה פגיעות.');
    api.onState(function (s) { if (s.m) mc.set(s.m); });
    /* a molecule that has just been made by the fire: anywhere in the box, in any direction */
    function born(p, x) { var a = Math.random() * 6.283, v = 0.32 + Math.random() * 0.16; p.x = x; p.y = 0.04 + Math.random() * 0.92; p.vx = v * Math.cos(a); p.vy = v * Math.sin(a); p.age = 0; return p; }
    for (k = 0; k < 96; k++) { inn.push(born({}, 0.03 + Math.random() * 0.94)); inn[k].age = 1; }
    function geo() { var w = cv.w, h = cv.h, nar = w < 520, bh = nar ? h * 0.5 : h * 0.62, bw = nar ? w * 0.38 : Math.min(bh * 1.25, w * 0.38); return { x: nar ? w * 0.22 : w * 0.27, y: (h - bh) / 2 - (nar ? 4 : 0), w: bw, h: bh, u: bw }; }
    /* the speeds are in box widths a second, so x and y are both measured in box widths */
    function step(dt) {
      var g = geo(), R = g.h / g.w;
      for (var key in hit) hit[key] = Math.max(0, hit[key] - dt * 2.6);
      inn.forEach(function (p) {
        p.x += p.vx * dt; p.y += p.vy * dt / R; p.age += dt * 2;
        if (p.y < 0 || p.y > 1) { hit[(p.y < 0 ? 't' : 'b') + Math.floor(K.clamp(p.x, 0, 0.999) * 6)] = 1; p.vy = -p.vy; p.y = K.clamp(p.y, 0, 1); }
        if (p.x < 0) { hit['l' + Math.floor(K.clamp(p.y, 0, 0.999) * 5)] = 1; p.vx = -p.vx; p.x = 0; }
        if (p.x > 1) {
          if (m !== 'closed' && p.y > HOLE[0] && p.y < HOLE[1]) { away.push({ x: 1, y: p.y * R, vx: p.vx, vy: p.vy }); born(p, 0.03 + Math.random() * 0.6); }
          else { hit['r' + Math.floor(K.clamp(p.y, 0, 0.999) * 5)] = 1; p.vx = -p.vx; p.x = 1; }
        }
      });
      away.forEach(function (p) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (m !== 'nozzle' || p.x > 1 + LEN) return;
        var t = Math.tan(CONE) * (p.x - 1), top = HOLE[0] * R - t, bot = HOLE[1] * R + t, s = p.y < top ? -1 : p.y > bot ? 1 : 0;
        if (!s) return;
        /* mirror the direction in the wall of the nozzle */
        var a = 2 * s * CONE - Math.atan2(p.vy, p.vx), v = Math.hypot(p.vx, p.vy); p.vx = v * Math.cos(a); p.vy = v * Math.sin(a); p.y = s < 0 ? top : bot;
      });
      away = away.filter(function (p) { return g.x + p.x * g.w < cv.w + 8 && p.y > -1.5 && p.y < 2.5; });
    }
    api.loop(function (dt) { acc += Math.min(dt, 0.05); if (acc < 0.03) return; step(acc); acc = 0; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geo(), nar = w < 520, L = nar ? 17 : 24, open = m !== 'closed', x2 = g.x + g.w, y2 = g.y + g.h, yh1 = g.y + HOLE[0] * g.h, yh2 = g.y + HOLE[1] * g.h, i, q;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(g.x, g.y, g.w, g.h); ctx.restore();
      /* outside, a short tail shows which way each one flies */
      away.forEach(function (p) { var ax = g.x + p.x * g.w, ay = g.y + p.y * g.w; K.line(ctx, ax, ay, ax - p.vx * g.w * 0.16, ay - p.vy * g.w * 0.16, C.you + '88', 1.6); K.dot(ctx, ax, ay, 2.8, C.you); });
      inn.forEach(function (p) { ctx.globalAlpha = Math.min(1, p.age); K.dot(ctx, g.x + 4 + p.x * (g.w - 8), g.y + 4 + p.y * (g.h - 8), 2.8, C.b); ctx.globalAlpha = 1; });
      /* the walls */
      K.line(ctx, g.x, g.y, x2, g.y, C.text, 3); K.line(ctx, g.x, y2, x2, y2, C.text, 3); K.line(ctx, g.x, g.y, g.x, y2, C.text, 3);
      if (open) { K.line(ctx, x2, g.y, x2, yh1, C.text, 3); K.line(ctx, x2, yh2, x2, y2, C.text, 3); } else K.line(ctx, x2, g.y, x2, y2, C.text, 3);
      if (m === 'nozzle') { q = Math.tan(CONE) * LEN * g.w; K.line(ctx, x2, yh1, x2 + LEN * g.w, yh1 - q, C.text, 3); K.line(ctx, x2, yh2, x2 + LEN * g.w, yh2 + q, C.text, 3); }
      /* the push on every part of a wall, all of the same length: only the ones that lost their opposite are gold */
      function push(key, x, y, dx, dy, color, wide) { var f = hit[key] || 0; ctx.save(); ctx.globalAlpha = wide ? 1 : 0.5 + 0.5 * f; K.arrow(ctx, x + dx * 4, y + dy * 4, x + dx * (L + 4), y + dy * (L + 4), color, wide ? 4 : 2.4); ctx.restore(); }
      for (i = 0; i < 6; i++) { q = g.x + (i + 0.5) / 6 * g.w; push('t' + i, q, g.y, 0, -1, C.a); push('b' + i, q, y2, 0, 1, C.a); }
      for (i = 0; i < 5; i++) { var mid = i === 2 || (i === 1 || i === 3), y = g.y + (i + 0.5) / 5 * g.h; if (open && y > yh1 - 1 && y < yh2 + 1) push('l' + i, g.x, y, -1, 0, C.you, true); else { push('l' + i, g.x, y, -1, 0, C.a); push('r' + i, x2, y, 1, 0, C.a); } }
      if (open) {
        var tl = (m === 'nozzle' ? 1.3 : 1) * (nar ? 36 : 74), tx = g.x - L - (nar ? 14 : 20);
        K.arrow(ctx, tx, g.y + g.h / 2, tx - tl, g.y + g.h / 2, C.you, 7); K.text(ctx, 'דחף', tx - tl / 2, g.y + g.h / 2 - 20, C.you, K.LABEL, 'center', true);
        K.text(ctx, 'הגז יוצא', Math.min(w - 40, x2 + g.w * (nar ? 0.62 : 0.75)), h - 14, C.you, K.SMALL, 'center', true);
      }
      var t = m === 'closed' ? 'כל דחיפה על דופן אחת מתבטלת בדחיפה על הדופן שמולה. <b>הסכום הוא אפס</b>, והתא לא זז.'
        : m === 'open' ? 'מול הפתח אין דופן שתידחף. לדחיפה על הדופן שממול <b>כבר אין נגדית</b>, והיא הדחף.'
        : 'הנחיר מיישר את המולקולות שיצאו באלכסון, והזרם פונה <b>כמעט כולו לאחור</b>. גם הדפנות שלו נדחפות קדימה, והדחף גדל.';
      if (t !== last) { last = t; out.set(t); }
    });
  });
})();
