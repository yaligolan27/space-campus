/* Space engineering, chapter 3, topic 2: the solar cell. Photon against gap, the spectrum a cell uses, the current-voltage
   curve, and a string of cells. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03;
  var MAT = { ge: ['גרמניום', 0.67], si: ['צורן', 1.12], gaas: ['גליום ארסניד', 1.42], ingap: ['אינדיום גליום פוספיד', 1.88] };
  /* The colour of light of a wavelength in nm, as it looks to the eye; ultraviolet and infrared get a dim stand-in. */
  function hue(nm) {
    if (nm < 400) return '#9a7bff'; if (nm > 720) return '#b5534a';
    return 'hsl(' + Math.round(K.clamp(270 - (nm - 400) / 300 * 270, 0, 270)) + ',90%,62%)';
  }

  /* =====================================================================================
     1. One photon, one electron.
     ===================================================================================== */
  Campus.sim('t2-photon', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.46), m = 'si', t = 0;
    var mc = api.choice({ label: 'חומר התא', options: Object.keys(MAT).map(function (k) { return { value: k, label: MAT[k][0] }; }), value: 'si', onChange: function (v) { m = v; t = 0; } });
    var l = api.slider({ label: 'אורך הגל', min: 300, max: 2000, step: 10, value: 600, digits: 0, unit: 'ננומטר', onInput: function () { t = 0; } });
    var out = api.readout();
    api.note('משמאל מגיע פוטון אחד. הפס התחתון: אלקטרונים קשורים. הפס העליון: אלקטרונים חופשיים, שיכולים לזרום במעגל. הרווח ביניהם הוא הפער.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.l) l.set(s.l); t = 0; });
    api.loop(function (dt) { t = (t + dt) % 4.2; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, gap = MAT[m][1], E = H.HC / l.value, ok = E >= gap, col = hue(l.value), sc = h * 0.17, x0 = w * 0.36, x1 = w - 12;
      ctx.clearRect(0, 0, w, h);
      var yv = h * 0.8, yc = yv - gap * sc;
      H.rect(ctx, x0, yv, x1 - x0, h * 0.13, C.a + '55', C.a); H.rect(ctx, x0, yc - h * 0.12, x1 - x0, h * 0.12, C.c + '33', C.c);
      for (var k = 0; k < 9; k++) K.dot(ctx, x0 + 14 + (x1 - x0 - 28) * k / 8, yv + h * 0.065, 4, C.a);
      K.text(ctx, 'קשורים', x1 - 6, yv + h * 0.165, C.a, K.SMALL, 'right', true); K.text(ctx, 'חופשיים', x1 - 6, yc - h * 0.12 - 11, C.c, K.SMALL, 'right', true);
      K.arrow(ctx, x1 - 30, yv, x1 - 30, yc, C.muted, 1.5); K.text(ctx, 'פער ' + K.fmt(gap, 2), x1 - 38, (yv + yc) / 2, C.muted, K.SMALL, 'right', true);
      /* the photon: a short wave packet flying right */
      var hit = x0 + (x1 - x0) * 0.42, ph = Math.min(1, t / 1.3), px = 10 + (hit - 10) * ph, py = yv + h * 0.065, gone = ok ? t > 1.3 : false, off = ok ? 0 : Math.max(0, t - 1.3) * w * 0.4;
      if (!gone) {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
        var len = w * 0.15, wl = K.clamp(l.value / 2000 * 34, 6, 34);
        for (k = 0; k <= 60; k++) { var xx = px + off - len + len * k / 60, a = Math.sin(Math.PI * k / 60) * 10; if (k) ctx.lineTo(xx, py + a * Math.sin(xx / wl * 6.28)); else ctx.moveTo(xx, py); }
        ctx.stroke(); ctx.restore();
      }
      if (ok && t > 1.3) {
        var yTop = Math.max(12, yv - E * sc), u = K.clamp((t - 1.3) / 0.5, 0, 1), y;
        if (t < 1.8) y = py + (yTop - py) * u; else { var d = K.clamp((t - 2.1) / 0.8, 0, 1); y = yTop + (yc - 8 - yTop) * d; if (d > 0 && d < 1 && E - gap > 0.05) for (k = 0; k < 4; k++) K.dot(ctx, hit - 26 + 17 * k, y - 12 - 8 * Math.sin(t * 9 + k), 3, C.b); }
        K.dot(ctx, hit, py, 5, C.bg2); K.ring(ctx, hit, py, 5, C.a, 1.5); K.dot(ctx, hit, y, 6, C.you);
        if (E - gap > 0.05) { K.line(ctx, hit + 16, yTop, hit + 16, yc - 8, C.b, 2, [3, 3]); K.text(ctx, 'חום ' + K.fmt(E - gap, 2), hit + 24, (yTop + yc - 8) / 2, C.b, K.SMALL, 'left', true); }
      }
      if (!ok && t > 1.3) K.text(ctx, 'הפוטון עבר דרך התא', hit, h * 0.1, C.b, K.LABEL, 'center', true);
      var kind = l.value < 400 ? 'על-סגול' : l.value > 720 ? 'תת-אדום' : 'אור נראה';
      K.text(ctx, kind, 10, h * 0.62, col, K.LABEL, 'left', true); K.text(ctx, K.fmt(E, 2) + ' אלקטרון-וולט', 10, h * 0.62 + 18, C.muted, K.SMALL, 'left', true);
      out.set(ok ? 'הפוטון נושא ' + K.fmt(E, 2) + ' אלקטרון-וולט, יותר מהפער. הוא משחרר <b>אלקטרון אחד</b>. ' + K.fmt(gap / E * 100) + '% מהאנרגיה שלו נשארת בחשמל, והשאר הופך לחום.' : 'הפוטון נושא ' + K.fmt(E, 2) + ' אלקטרון-וולט, פחות מהפער של ' + K.fmt(gap, 2) + '. <b>שום אלקטרון לא משתחרר.</b>');
    });
  });

  /* =====================================================================================
     2. The share of sunlight that a cell can use: the Sun as a black body of 5,772 K.
     ===================================================================================== */
  var SETS = { si: ['צורן, צומת אחד', [1.12], 17], gaas: ['גליום ארסניד, צומת אחד', [1.42], 19], tri: ['שלושה צמתים', [1.88, 1.42, 0.67], 30] };
  function planck(nm) { return 1 / Math.pow(nm / 1000, 5) / (Math.exp(14388 / (nm / 1000) / 5772) - 1); }
  Campus.sim('t2-spectrum', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.46), m = 'si';
    var mc = api.choice({ label: 'התא', options: Object.keys(SETS).map(function (k) { return { value: k, label: SETS[k][0] }; }), value: 'si', onChange: function (v) { m = v; } });
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('הספקטרום של השמש, מפושט לגוף חם ב-5,772 קלווין. "גבול הפער" הוא מה שנשאר אם כל פוטון מתאים נותן אלקטרון אחד. תא אמיתי מפסיד עוד: מתח, החזרה מהפנים והתנגדות.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } });
    /* energy used from light of this wavelength, as a share of the photon's energy */
    function used(nm) { var E = H.HC / nm, gs = SETS[m][1], k; for (k = 0; k < gs.length; k++) if (E >= gs[k]) return [gs[k] / E, k]; return [0, -1]; }
    var tot = {};
    Object.keys(SETS).forEach(function (key) { var old = m, a = 0, b = 0, c = 0, nm; m = key; for (nm = 200; nm < 6000; nm += 5) { var p = planck(nm), u = used(nm); a += p; b += p * u[0]; if (u[1] < 0) c += p; } tot[key] = [b / a, c / a]; m = old; });
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 16, x1: w - 14, y0: 14, y1: h - 62, xmin: 250, xmax: 2200, ymin: 0, ymax: 1.08 }, P = H.plot(o), nm, mx = planck(502), pts = [], J = [C.d, C.c, C.b];
      ctx.clearRect(0, 0, w, h);
      var step = Math.max(6, 1950 / (o.x1 - o.x0));
      for (nm = 250; nm < 2200; nm += step) {
        var y = planck(nm) / mx, u = used(nm), X = P.X(nm), X2 = P.X(nm + step);
        H.col(ctx, X, X2, P.Y(y), o.y1, u[1] < 0 ? C.line : C.b + '40');
        if (u[1] >= 0) H.col(ctx, X, X2, P.Y(y * u[0]), o.y1, (SETS[m][1].length > 1 ? J[u[1]] : C.c) + 'cc');
        pts.push([X, P.Y(y)]);
      }
      H.curve(ctx, pts, C.you, 2.5); K.line(ctx, o.x0, o.y1, o.x1, o.y1, C.line, 1);
      for (nm = 400; nm < 700; nm += 10) H.rect(ctx, P.X(nm), o.y1 + 2, P.X(nm + 10) - P.X(nm) + 0.6, 6, hue(nm + 5));
      [500, 1000, 1500, 2000].forEach(function (v) { K.text(ctx, K.fmt(v), P.X(v), o.y1 + 18, C.muted, K.NUMS); });
      K.text(ctx, 'אורך הגל בננומטר', w / 2, o.y1 + 33, C.muted, K.SMALL, 'center', true);
      var L = [[C.c, 'חשמל'], [C.b, 'חום'], [C.muted, 'עובר דרך התא']], x = w - 14; L.forEach(function (q) { H.rect(ctx, x - 11, h - 16, 11, 10, q[0]); K.text(ctx, q[1], x - 16, h - 11, C.muted, K.SMALL, 'right', true); x -= q[1].length * 7 + 42; });
      /* photons on their way into the cell: a strong enough one ends as electricity, a weak one goes through */
      for (var q0 = 0; q0 < 8; q0++) {
        var z = mt * 0.3 + q0 * 0.618, uu = z % 1, rr = Math.floor(z) + q0 * 5, wl = 330 + 1750 * Math.pow((rr * 0.7549) % 1, 1.5), hit = used(wl), yt = P.Y(planck(wl) / mx * hit[0]), yb = hit[1] < 0 ? o.y1 : yt, px = P.X(wl), py, col = wl < 700 ? hue(Math.max(405, wl)) : '#c98a8a';
        ctx.save();
        if (hit[1] < 0) { py = o.y0 + (o.y1 - o.y0) * uu; ctx.globalAlpha = Math.min(1, 6 * uu, 6 * (1 - uu)) * 0.8; K.line(ctx, px, py - 10, px, py, C.text, 2); K.dot(ctx, px, py, 2.4, C.text); }
        else if (uu < 0.62) { py = o.y0 + (yb - o.y0) * uu / 0.62; ctx.globalAlpha = Math.min(1, 8 * uu); K.line(ctx, px, py - 10, px, py, '#ffffff', 3.4); K.line(ctx, px, py - 10, px, py, col, 2.2); K.dot(ctx, px, py, 3, '#ffffff'); }
        else { var ee = (uu - 0.62) / 0.38; ctx.globalAlpha = 1 - ee; K.ring(ctx, px, yb, 3 + 9 * ee, '#ffffff', 2); K.dot(ctx, px, yb, 3 * (1 - ee), '#ffffff'); }
        ctx.restore();
      }
      var r = tot[m];
      out.set('גבול הפער: <b>' + K.fmt(r[0] * 100) + '%</b> מהאור. ' + K.fmt(r[1] * 100) + '% חלש מדי ועובר דרך התא, ו-' + K.fmt((1 - r[0] - r[1]) * 100) + '% הופך לחום. תא אמיתי בחלל נותן כ-<b>' + SETS[m][2] + '%</b>.');
    });
  });

  /* =====================================================================================
     3. The current-voltage curve and the best working point.
     ===================================================================================== */
  Campus.sim('t2-iv', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5);
    var v = api.slider({ label: 'המתח שהמעגל קובע', min: 0, max: 3.4, step: 0.01, value: 1.2, digits: 2, unit: 'וולט' });
    var t = api.slider({ label: 'טמפרטורת התא', min: -80, max: 100, step: 1, value: 28, digits: 0, unit: '°C' });
    var sun = api.slider({ label: 'עוצמת האור', min: 10, max: 100, step: 5, value: 100, digits: 0, unit: '%' });
    api.button('לנקודת ההספק המרבי', function () { v.set(cell().vmp); });
    var out = api.readout();
    api.note('תא משולש צומת של 30 סנטימטר רבוע. בכחול הזרם ובזהב ההספק. הקו המקווקו הוא אותו תא ב-28 מעלות ובשמש מלאה. גררו את הנקודה.');
    api.onState(function (s) { if (s.t != null) t.set(s.t); if (s.sun) sun.set(s.sun); if (s.mpp) v.set(cell().vmp); else if (s.v != null) v.set(s.v); });
    function cell() { return H.cell({ t: t.value, sun: sun.value / 100 }); }
    function box() { return { x0: 44, x1: cv.w - 44, y0: 16, y1: cv.h - H.foot(cv.w), xmin: 0, xmax: 3.4, ymin: 0, ymax: 0.65 }; }
    var PM = 1.65;     // W at the top of the graph
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()), c = cell(); return [P.X(v.value), P.Y(c.I(v.value))]; }, set: function (x) { v.set(H.plot(box()).XI(x)); }, r: 20 }], { hint: 'גררו לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, o = box(), P = H.plot(o), c = cell(), ref = H.cell({}), k, a = [], b = [], ra = [], rb = [];
      ctx.clearRect(0, 0, cv.w, cv.h); o.xt = [0, 1, 2, 3]; o.yt = [0, 0.2, 0.4, 0.6]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (x) { return K.fmt(x, 1); });
      function yp(p) { return o.y1 - (o.y1 - o.y0) * p / PM; }
      for (k = 0; k <= 170; k++) { var x = 3.4 * k / 170; if (x <= c.voc + 0.01) { a.push([P.X(x), P.Y(c.I(x))]); b.push([P.X(x), yp(x * c.I(x))]); } if (x <= ref.voc + 0.01) { ra.push([P.X(x), P.Y(ref.I(x))]); rb.push([P.X(x), yp(x * ref.I(x))]); } }
      if (t.value !== 28 || sun.value !== 100) { H.curve(ctx, ra, C.a + '88', 1.5, [4, 4]); H.curve(ctx, rb, C.you + '88', 1.5, [4, 4]); }
      var I = c.I(v.value), p = v.value * I;
      H.rect(ctx, o.x0, P.Y(I), P.X(v.value) - o.x0, o.y1 - P.Y(I), C.a + '22');
      H.curve(ctx, a, C.a, 3); H.curve(ctx, b, C.you, 3);
      K.ring(ctx, P.X(c.vmp), yp(c.pmp), 7, C.you, 2); K.line(ctx, P.X(c.vmp), yp(c.pmp), P.X(c.vmp), o.y1, C.you + '88', 1, [3, 4]);
      K.dot(ctx, P.X(v.value), P.Y(I), 7, C.b); K.dot(ctx, P.X(v.value), yp(p), 5, C.b); g.paint(ctx, C.b);
      K.text(ctx, 'אמפר', o.x0 + 6, o.y0 + 10, C.a, K.SMALL, 'left', true); K.text(ctx, 'ואט', o.x1 - 6, o.y0 + 10, C.you, K.SMALL, 'right', true);
      [0, 0.5, 1, 1.5].forEach(function (q) { K.text(ctx, K.fmt(q, 1), o.x1 + 7, yp(q), C.you, K.NUMS, 'left'); });
      K.text(ctx, 'מתח בוולט', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      out.set(K.fmt(v.value, 2) + ' וולט כפול ' + K.fmt(I, 2) + ' אמפר: <b>' + K.fmt(p, 2) + ' ואט</b>. הטוב ביותר בתנאים האלה: ' + K.fmt(c.pmp, 2) + ' ואט, ב-' + K.fmt(c.vmp, 2) + ' וולט.' + (v.value > c.voc ? ' המתח גבוה ממה שהתא יכול לתת, ולכן אין זרם.' : ''));
    });
  });

  /* =====================================================================================
     3b. Out of the shadow with a frozen panel: temperature, voltage and power minute by minute.
     The panel warms from -80 to 75 deg C in about half an hour, as in t6-balance.
     ===================================================================================== */
  Campus.sim('t2-cold', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.5), t = 0, run = true, own = false, LO = -4, HI = 45, ref = H.cell({}), tab = [], k;
    function temp(m) { return m < 0 ? -80 : 75 - 155 * Math.exp(-m / 7); }
    for (k = 0; k <= 200; k++) { var c0 = H.cell({ t: temp(HI * k / 200) }); tab.push([c0.pmp, c0.vmp]); }
    function at(m) { return m < 0 ? [0, 0] : tab[Math.round(K.clamp(m / HI, 0, 1) * 200)]; }
    var m = api.slider({ label: 'דקות מהיציאה מהצל', min: LO, max: HI, step: 0.5, value: 0, digits: 0, unit: 'דקות', onInput: function () { if (!own) run = false; } });
    api.button('להריץ מהצל', function () { run = true; go(LO); });
    var say = H.say(api.readout());
    api.note('תא משולש צומת של 30 סנטימטר רבוע, בנקודת העבודה הטובה ביותר. הקו המקווקו: אותו תא במעבדה, ב-28 מעלות. קצב ההתחממות מפושט.');
    function go(v) { own = true; m.set(v); own = false; }
    api.onState(function (s) { if (s.min != null) { run = false; go(s.min); } });
    function box() { var nar = cv.w < 520; return { x0: nar ? 44 : cv.w * (cv.low ? 0.54 : 0.47), x1: cv.w - 12, y0: nar ? cv.h * 0.5 : 22, y1: cv.h - 38, xmin: LO, xmax: HI, ymin: 0, ymax: 1.8 }; }
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(m.value), P.Y(at(m.value)[0])]; }, set: function (x) { run = false; go(H.plot(box()).XI(x)); }, r: 20 }]);
    H.alive(api, function (dt) { t += dt; if (run) { var v = m.value + dt * 3.2; if (v >= HI) { v = HI; run = false; } go(v); } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, o = box(), P = H.plot(o), v = m.value, T = temp(v), q = at(v), dark = v < 0, i;
      ctx.clearRect(0, 0, w, h);
      /* the panel, coloured by how warm it is */
      var f = (T + 80) / 155, cx = nar ? w * 0.42 : w * 0.18, cy = nar ? h * 0.25 : h * 0.47, pw = nar ? w * 0.46 : w * 0.27, ph = nar ? h * 0.24 : h * 0.44;
      if (!dark) for (i = 0; i < 9; i++) { var u = (t * 0.75 + i * 0.381) % 1, X = cx - pw * 0.55 + pw * 1.05 * i / 8, Y = cy - ph / 2 - 4 - (1 - u) * h * 0.2; ctx.save(); ctx.globalAlpha = Math.min(1, 5 * u); K.line(ctx, X - 7, Y - 14, X, Y, C.you, 2.4); ctx.restore(); }
      H.panel(ctx, cx, cy, pw, ph, C, dark ? 0 : 1, 6, 4);
      ctx.save(); ctx.globalAlpha = dark ? 0.35 : 0.5; H.rect(ctx, cx - pw / 2, cy - ph / 2, pw, ph, 'rgb(' + Math.round(90 + 165 * f) + ',' + Math.round(190 - 90 * f) + ',' + Math.round(255 - 195 * f) + ')'); ctx.restore();
      if (T < 0) for (i = 0; i < 26; i++) { var fx = cx - pw / 2 + pw * ((i * 0.7549) % 1), fy = cy - ph / 2 + ph * ((i * 0.5698 + 0.13) % 1), a = K.clamp(-T / 80, 0, 1) * (0.55 + 0.45 * Math.sin(t * 2 + i)); ctx.save(); ctx.globalAlpha = a; K.dot(ctx, fx, fy, 1.7, '#ffffff'); ctx.restore(); }
      else for (i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = f * 0.75; ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath(); for (k = 0; k <= 14; k++) { var wx = cx - pw * 0.36 + pw * 0.24 * i + Math.sin(k * 0.75 + t * 3) * 4, wy = cy + ph / 2 + 6 + k * h * 0.0075; if (k) ctx.lineTo(wx, wy); else ctx.moveTo(wx, wy); } ctx.stroke(); ctx.restore(); }
      /* the thermometer */
      var tx = cx + pw / 2 + (nar ? 38 : 26), y0 = cy - ph / 2, y1 = cy + ph / 2 - 8, ty = y1 - (y1 - y0) * (T + 100) / 200;
      H.round(ctx, tx - 5, y0 - 6, 10, y1 - y0 + 12, 5, '#152238', C.muted, 1.5); H.rect(ctx, tx - 2, ty, 4, y1 - ty, T < 0 ? C.a : C.b); K.dot(ctx, tx, y1 + 7, 9, T < 0 ? C.a : C.b);
      K.text(ctx, K.fmt(Math.round(T)) + '°', tx + 14, K.clamp(ty, y0 + 4, y1 - 6), C.text, '700 15px "Noto Sans Hebrew", sans-serif', 'left');
      K.text(ctx, dark ? 'עוד בצל' : 'בשמש', nar ? cx - pw / 2 - 10 : cx, nar ? cy : cy + ph / 2 + h * 0.17, dark ? C.muted : C.you, K.LABEL, nar ? 'right' : 'center', true);
      /* power, minute by minute */
      o.xt = [0, 10, 20, 30, 40]; o.yt = [0, 0.5, 1, 1.5]; H.rect(ctx, o.x0, o.y0, P.X(0) - o.x0, o.y1 - o.y0, C.line + '66'); H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (z) { return K.fmt(z, 1); });
      var pts = [[P.X(0), P.Y(0)]]; for (k = 0; k <= 200; k++) pts.push([P.X(HI * k / 200), P.Y(tab[k][0])]);
      ctx.save(); ctx.beginPath(); pts.forEach(function (z, n) { if (n) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.lineTo(o.x1, o.y1); ctx.closePath(); ctx.fillStyle = C.you + '1c'; ctx.fill(); ctx.restore();
      H.curve(ctx, [[o.x0, P.Y(0)]].concat(pts), C.you, 3); K.line(ctx, o.x0, P.Y(ref.pmp), o.x1, P.Y(ref.pmp), C.text, 1.5, [6, 5]); K.tag(ctx, 'במעבדה, 28°', o.x1 - 8, P.Y(ref.pmp) - 13, C.text, K.SMALL, 'right', true);
      K.text(ctx, 'ואט מתא אחד', o.x1 - 8, o.y1 - 12, C.muted, K.SMALL, 'right', true); K.text(ctx, 'דקות מהיציאה מהצל', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      K.dot(ctx, P.X(v), P.Y(q[0]), 7, C.b); g.paint(ctx, C.b);
      var d = Math.round((q[0] / ref.pmp - 1) * 100);
      say(dark ? 'בצל אין אור, והתא לא נותן כלום. הלוח קפוא: <b>מינוס 80 מעלות</b>.' : 'הלוח ב-' + (T < -0.5 ? 'מינוס ' : '') + K.fmt(Math.abs(Math.round(T))) + ' מעלות. התא נותן ' + K.fmt(q[1], 2) + ' וולט ו-' + K.fmt(q[0], 2) + ' ואט, ' + (Math.abs(d) < 1 ? 'כמו במעבדה.' : '<b>' + Math.abs(d) + '% ' + (d > 0 ? 'יותר' : 'פחות') + ' מאשר במעבדה</b>.'));
    });
  });

  /* =====================================================================================
     4. Cells in series, one of them in the shade.
     ===================================================================================== */
  Campus.sim('t2-string', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.8 : 0.31), T = { hot: 75, mid: 28, cold: -80 }, tm = 'hot', NEED = 34;
    var n = api.slider({ label: 'תאים בשרשרת', min: 4, max: 24, step: 1, value: 10, digits: 0, unit: '' });
    var tc = api.choice({ label: 'טמפרטורה', options: [{ value: 'hot', label: 'חם, 75°' }, { value: 'mid', label: 'מעבדה, 28°' }, { value: 'cold', label: 'יוצא מהצל, מינוס 80°' }], value: 'hot', onChange: function (v) { tm = v; } });
    var sh = api.toggle({ label: 'תא אחד בצל', value: false }), by = api.toggle({ label: 'דיודות מעקף', value: false });
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('כל תא נותן כ-1.2 ואט. הקו המקווקו: 34 וולט, המתח הדרוש כדי לטעון את הסוללה של הלוויין. תא בצל מקבל כאן 10% מהאור.');
    api.onState(function (s) { if (s.n) n.set(s.n); if (s.t) { tm = s.t; tc.set(s.t); } if (s.sh != null) sh.set(s.sh); if (s.by != null) by.set(s.by); });
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, N = Math.round(n.value), c = H.cell({ t: T[tm] }), dark = Math.floor(N / 2), i;
      ctx.clearRect(0, 0, w, h);
      var V = N * c.vmp, I = c.imp;
      if (sh.value && by.value) V = (N - 1) * c.vmp - 0.7;
      if (sh.value && !by.value) I = c.imp * 0.1;
      var full = N * c.pmp, p = V * I;
      var per = w < 520 ? 12 : 24, rows = Math.ceil(N / per), gap = 4, cw = Math.min(46, (w - 24) / per - gap), ch = Math.min(46, h * 0.19), wire = [];
      for (i = 0; i < N; i++) {
        var r = Math.floor(i / per), inRow = Math.min(per, N - r * per), x = (w - inRow * (cw + gap)) / 2 + (i % per) * (cw + gap), y = 16 + r * (ch + 24), d = sh.value && i === dark;
        H.rect(ctx, x, y, cw, ch, d ? '#0b0e16' : C.a + '99', d ? C.b : C.text + '66'); K.line(ctx, x + cw / 3, y, x + cw / 3, y + ch, 'rgba(255,255,255,0.25)', 1); K.line(ctx, x + 2 * cw / 3, y, x + 2 * cw / 3, y + ch, 'rgba(255,255,255,0.25)', 1);
        if (i % per) K.line(ctx, x - gap, y + ch / 2, x, y + ch / 2, C.you, 2.5); else wire.push([[x - 8, y + ch / 2]]);
        var W = wire[r]; if (d && by.value) W.push([x - 1, y + ch / 2], [x - 1, y + ch + 9], [x + cw + 1, y + ch + 9], [x + cw + 1, y + ch / 2]); if (i % per === inRow - 1) W.push([x + cw + 8, y + ch / 2]);
        if (by.value) { ctx.save(); ctx.strokeStyle = d ? C.you : C.muted; ctx.lineWidth = d ? 2.5 : 1; ctx.beginPath(); ctx.moveTo(x, y + ch); ctx.lineTo(x, y + ch + 9); ctx.lineTo(x + cw, y + ch + 9); ctx.lineTo(x + cw, y + ch); ctx.stroke(); ctx.restore(); }
      }
      /* the current: the same through every cell, so one dark cell slows all of them */
      var weak = sh.value && !by.value; wire.forEach(function (W, q) { var len = W[W.length - 1][0] - W[0][0]; H.flow(ctx, W, (weak ? mt * 0.25 : mt) * 60 / len + q * 0.37, weak ? 1 : Math.max(2, Math.round(len / 58)), C.you, 3.2); });
      var y1 = 16 + (w < 520 ? 2 : 1) * (ch + 24) + 24, bx = 16, bw = w - 32, VM = 80;
      K.text(ctx, 'מתח השרשרת: ' + K.fmt(V, 1) + ' וולט', w - 16, y1 - 12, V >= NEED ? C.c : C.b, K.SMALL, 'right', true);
      H.bar(ctx, bx, y1, bw, 14, V / VM, V >= NEED ? C.c : C.b, C); var nx = bx + bw * (1 - NEED / VM); K.line(ctx, nx, y1 - 5, nx, y1 + 20, C.text, 2, [4, 3]);
      K.text(ctx, 'ההספק: ' + K.fmt(p, 1) + ' מתוך ' + K.fmt(full, 1) + ' ואט', w - 16, y1 + 36, C.you, K.SMALL, 'right', true);
      H.bar(ctx, bx, y1 + 48, bw, 14, p / (24 * 1.5), C.you, C);
      out.set((V < NEED ? 'השרשרת נותנת ' + K.fmt(V, 1) + ' וולט, <b>פחות מהדרוש</b>. צריך לפחות ' + Math.ceil((NEED + (sh.value && by.value ? 0.7 : 0)) / c.vmp + (sh.value && by.value ? 1 : 0)) + ' תאים בטמפרטורה הזאת.' : 'השרשרת מגיעה למתח הדרוש.')
        + (sh.value ? (by.value ? ' הזרם עוקף את התא המוצל, ו<b>אבד רק החלק שלו</b>.' : ' התא המוצל חוסם את הזרם של כולם: <b>נשאר כ-10% מההספק</b>.') : ''));
    });
  });
})();
