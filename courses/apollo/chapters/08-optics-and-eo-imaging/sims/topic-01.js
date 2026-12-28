/* Chapter 8, topic 1: waves, light and the electromagnetic spectrum. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH08, fmt = K.fmt, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var V_ROPE = 1;               // m/s, speed of the wave along the rope in t1-wave (a slow, hand-shaken rope)
  var ROPE_L = 4;               // m, length of rope shown
  var SUN_MIN = 8.3;            // minutes, light from the Sun to the Earth (1 AU / c)

  /* Regions of the spectrum by wavelength in metres (approximate, conventional boundaries) [f4] */
  var REG = [[1e-11, 'קרני גמא', 'you'], [1e-8, 'קרני X', 'b'], [4e-7, 'אולטרה-סגול', 'e'], [7e-7, 'אור נראה', null], [1e-3, 'אינפרה-אדום', 'd'], [1, 'מיקרוגל', 'c'], [1e4, 'רדיו', 'a']];
  function region(l) { for (var k = 0; k < REG.length; k++) if (l < REG[k][0] || k === REG.length - 1) return REG[k]; }
  function colourName(nm) { return nm < 440 ? 'סגול' : nm < 495 ? 'כחול' : nm < 565 ? 'ירוק' : nm < 590 ? 'צהוב' : nm < 625 ? 'כתום' : 'אדום'; }
  function freq(f) {
    if (f < 1e3) return H.n2(f) + ' הרץ';
    if (f < 1e6) return H.n2(f / 1e3) + ' קילו-הרץ';
    if (f < 1e9) return H.n2(f / 1e6) + ' מגה-הרץ';
    if (f < 1e12) return H.n2(f / 1e9) + ' גיגה-הרץ';
    if (f < 1e15) return H.n2(f / 1e12) + ' טרה-הרץ';
    return H.sci(f, 1) + ' הרץ';
  }
  function energy(e) { if (e < 0.01 || e >= 1e5) return H.sci(e, 1); var d = Math.max(0, 2 - Math.floor(Math.log(e) / Math.LN10 + 1e-9)); return K.fmt(+e.toFixed(d), d); }

  /* Draws a wave of the rope: transverse (up and down) or longitudinal (back and forth). Returns the gold particle's position. */
  function rope(ctx, C, o, lam, amp, t, mode, n) {
    var k = TAU / lam, w = TAU * V_ROPE / lam, i, x, d, px, py, pts = [], gold = null, sc = o.sc;
    for (i = 0; i <= n; i++) {
      x = ROPE_L * i / n; d = amp * Math.sin(k * x - w * t);
      if (mode === 'long') {
        px = o.x0 + (x + d * 0.8) * sc;
        K.line(ctx, px, o.y - 22, px, o.y + 22, i === Math.round(n * 0.4) ? C.you : C.a + 'aa', i === Math.round(n * 0.4) ? 3 : 1.6);
        if (i === Math.round(n * 0.4)) gold = [px, o.y];
      } else {
        px = o.x0 + x * sc; py = o.y - d * sc;
        pts.push([px, py]);
        if (i === Math.round(n * 0.4)) gold = [px, py];
      }
    }
    if (mode !== 'long') {
      H.curve(ctx, pts, C.a, 2.5);
      pts.forEach(function (p, j) { if (j % 2 === 0) K.dot(ctx, p[0], p[1], 2.4, C.a); });
      K.dot(ctx, gold[0], gold[1], 7, C.you);
    }
    return gold;
  }

  /* =====================================================================================
     1. A wave on a rope: wavelength and amplitude are two separate handles.
     ===================================================================================== */
  Campus.sim('t1-wave', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.82 : 0.46), t = 0, mode = 'trans', paused = false;
    var lam = api.slider({ label: 'אורך גל', min: 0.4, max: 2, step: 0.1, value: 1, unit: 'מ\'', digits: 1 });
    var amp = api.slider({ label: 'משרעת', min: 5, max: 40, step: 1, value: 20, unit: 'ס"מ', digits: 0 });
    var kind = api.choice({ label: 'סוג הגל', options: [{ value: 'trans', label: 'רוחבי' }, { value: 'long', label: 'אורכי' }], value: 'trans', onChange: function (v) { mode = v; } });
    var out = api.readout();
    api.note('גל בחבל מתוח שנע במהירות של מטר בשנייה. בגל האורכי ההזזה של כל נקודה מצוירת לאורך החבל, כמו בקפיץ או בגל קול.');
    api.onState(function (s) { if (s.lam != null) lam.set(s.lam); if (s.amp != null) amp.set(s.amp); if (s.mode) kind.set(s.mode); });
    function lay() {
      var w = cv.w, h = cv.h, sc = (w - 60) / ROPE_L;
      var y = h * 0.58; return { x0: 30, sc: sc, y: y, rulerY: Math.max(h * 0.17, y - 0.4 * sc - 34) };      /* the ruler is near the highest wave */
    }
    /* Handles: the end of the wavelength ruler (sideways) and the top of the amplitude bar (up and down). */
    var hand = api.grab(cv, [
      { color: C.a, at: function () { var L = lay(); return [L.x0 + lam.value * L.sc + L.sc * 0.5, L.rulerY]; },
        set: function (x) { var L = lay(); lam.set(H.step((x - L.x0 - L.sc * 0.5) / L.sc, 0.1, 0.4, 2)); },
        start: function () { paused = true; }, end: function () { paused = false; } },
      { color: C.b, at: function () { var L = lay(); return [L.x0 + 4, L.y - amp.value / 100 * L.sc]; },
        set: function (x, y) { var L = lay(); amp.set(H.step((L.y - y) / L.sc * 100, 1, 5, 40)); },
        start: function () { paused = true; }, end: function () { paused = false; } }
    ], { hint: 'גררו את קצה הסרגל או את ראש המשרעת' });
    api.loop(function (dt) { if (!paused) { t += dt; api.redraw(); } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), A = amp.value / 100, l = lam.value, f = V_ROPE / l;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, L.x0, L.y, L.x0 + ROPE_L * L.sc, L.y, C.line, 1, [3, 5]);
      rope(ctx, C, L, l, A, t, mode, mode === 'long' ? 60 : 80);
      /* the wavelength ruler */
      var rx0 = L.x0 + L.sc * 0.5, rx1 = rx0 + l * L.sc;
      K.line(ctx, rx0, L.rulerY - 8, rx0, L.rulerY + 8, C.a, 2); K.line(ctx, rx1, L.rulerY - 8, rx1, L.rulerY + 8, C.a, 2);
      K.arrow(ctx, (rx0 + rx1) / 2, L.rulerY, rx1 - 1, L.rulerY, C.a, 2); K.arrow(ctx, (rx0 + rx1) / 2, L.rulerY, rx0 + 1, L.rulerY, C.a, 2);
      K.tag(ctx, 'אורך גל', (rx0 + rx1) / 2, L.rulerY - 16, C.a, K.SMALL, 'center', true);
      /* the amplitude bar */
      K.arrow(ctx, L.x0 + 4, L.y, L.x0 + 4, L.y - A * L.sc, C.b, 2.5);
      K.text(ctx, 'משרעת', L.x0 + 14, L.y - A * L.sc - 12, C.b, K.SMALL, 'left', true);
      K.text(ctx, 'הנקודה הצהובה לא מתקדמת', w - 12, Math.max(14, L.rulerY - 44), C.you, K.SMALL, 'right', true);
      hand.paint(ctx);
      out.set('אורך הגל <b>' + fmt(l, 1) + ' מ\'</b> והגל נע לאורך החבל ב-<b>1 מ\' בשנייה</b>, ולכן עוברות בכל נקודה <b>' + H.n2(f) + ' פסגות בשנייה</b> (התדירות), ' +
        'וזמן המחזור הוא <b>' + H.n2(1 / f) + ' שניות</b>. המשרעת <b>' + fmt(amp.value) + ' ס"מ</b>. ' +
        (mode === 'long' ? 'בגל אורכי הנקודה הצהובה נעה הלוך ושוב לאורך החבל: ההפרעה מתקדמת, החומר נשאר במקומו.' : 'בגל רוחבי הנקודה הצהובה רק עולה ויורדת: ההפרעה מתקדמת, החבל נשאר במקומו.'));
    });
  });

  /* =====================================================================================
     2. The electromagnetic spectrum: one speed for every wavelength.
     ===================================================================================== */
  Campus.sim('t1-spectrum', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.45), t = 0;
    var LO = 1e-12, HI = 1e3;
    var lam = H.logSlider(api, { label: 'אורך גל', min: LO, max: HI, value: 5.5e-7, fmt: H.len });
    var out = api.readout();
    api.note('הציר לוגריתמי: כל שנתה היא פי 10 באורך הגל. הגבולות בין התחומים מוסכמים ואינם חדים. למעלה: שני הבזקים שיצאו יחד מהשמש, אחד באור נראה ואחד באורך הגל שבחרתם.');
    api.onState(function (s) { if (s.lam != null) lam.set(s.lam); });
    function bar() { var w = cv.w, h = cv.h, nar = w < 480; return { x0: 16, x1: w - 16, y0: h * (nar ? 0.42 : 0.44), y1: h * (nar ? 0.42 : 0.44) + (nar ? 40 : 46), nar: nar }; }
    /* long wavelengths on the left, short on the right */
    function X(B, l) { return B.x1 - (Math.log(l / LO) / Math.log(HI / LO)) * (B.x1 - B.x0); }
    function XI(B, x) { return LO * Math.pow(HI / LO, K.clamp((B.x1 - x) / (B.x1 - B.x0), 0, 1)); }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var B = bar(); return [X(B, lam.value), (B.y0 + B.y1) / 2]; },
      hit: function (x, y) { var B = bar(); return y < B.y0 - 20 || y > B.y1 + 20 ? Infinity : Math.abs(x - X(B, lam.value)); },
      set: function (x) { lam.set(H.tidy2(XI(bar(), x))); } }], { hint: 'גררו את הסמן לאורך הספקטרום' });
    api.loop(function (dt) { t += dt; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, B = bar(), l = lam.value, R = region(l), k, xa, xb, prev = LO;
      ctx.clearRect(0, 0, w, h);
      /* the bar, region by region (short wavelengths on the right, as in reading order) */
      for (k = 0; k < REG.length; k++) {
        xa = X(B, prev); xb = X(B, Math.min(HI, REG[k][0]));
        ctx.save(); ctx.fillStyle = REG[k][2] ? C[REG[k][2]] + '44' : H.rainbow(ctx, C, xa, xb);   // xa is 400 nm (right), xb is 700 nm
        ctx.fillRect(xb, B.y0, xa - xb, B.y1 - B.y0); ctx.restore();
        if (REG[k][2]) {
          var cx = (xa + xb) / 2, lab = REG[k][1];
          if (B.nar && lab === 'אולטרה-סגול') lab = 'UV';
          if (B.nar && lab === 'אינפרה-אדום') lab = 'IR';
          K.text(ctx, lab, cx, B.y0 - 12 - (B.nar && k % 2 ? 14 : 0), C[REG[k][2]], K.SMALL, 'center', !/^[A-Z]/.test(lab));
        } else K.text(ctx, 'נראה', (xa + xb) / 2, B.y1 + 14, C.text, K.SMALL, 'center', true);
        prev = REG[k][0];
      }
      H.frame(ctx, { x0: B.x0, y0: B.y0, x1: B.x1, y1: B.y1 }, C);
      /* familiar sizes */
      var sizes = [[1e-10, 'אטום'], [1e-7, 'נגיף'], [7e-5, 'שערה'], [0.22, 'כדורגל'], [1.7, 'אדם'], [100, 'מגרש']];
      sizes.forEach(function (s, j) {
        if (B.nar && j % 2) return;
        var x = X(B, s[0]), by = w < 620 ? { 0.22: 7, 1.7: -6 }[s[0]] || 0 : 0; K.line(ctx, x, B.y1 + 24, x, B.y1 + 30, C.muted, 1);      /* a football and a person are near each other: a little apart when the picture is narrow */
        K.text(ctx, s[1], x + by, B.y1 + 42, C.muted, K.SMALL, 'center', true);
      });
      K.text(ctx, 'גלים ארוכים', B.x0, B.y1 + 64, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'גלים קצרים', B.x1, B.y1 + 64, C.muted, K.SMALL, 'right', true);
      /* the marker */
      var xm = X(B, l), col = R[2] ? C[R[2]] : H.specColor(C, l * 1e9);
      K.line(ctx, xm, B.y0 - 6, xm, B.y1 + 6, C.you, 3);
      /* the race: two flashes left the Sun together */
      var ry = h * 0.12, rx0 = 30, rx1 = w - 30, u = (t % 4) / 4, px = rx1 - u * (rx1 - rx0);
      K.dot(ctx, rx1 + 8, ry + 10, 9, C.you + '88'); K.text(ctx, 'שמש', rx1 + 2, ry + 32, C.muted, K.SMALL, 'right', true);
      K.dot(ctx, rx0 - 4, ry + 10, 7, C.a + 'aa'); K.text(ctx, 'כדור הארץ', rx0 - 10, ry + 32, C.muted, K.SMALL, 'left', true);
      K.line(ctx, rx0, ry, rx1, ry, C.line, 1, [2, 5]); K.line(ctx, rx0, ry + 20, rx1, ry + 20, C.line, 1, [2, 5]);
      K.dot(ctx, px, ry, 6, C.c); K.dot(ctx, px, ry + 20, 6, col);
      K.text(ctx, SUN_MIN + ' דקות לשניהם', (rx0 + rx1) / 2, ry - 14, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      var f = H.C * 1000 / l, e = H.photonEV(l), name = R[1] + (R[1] === 'אור נראה' ? ' (' + colourName(l * 1e9) + ')' : '');
      out.set('אורך גל של <b>' + H.len(l) + '</b>: <b>' + name + '</b>. התדירות <b>' + freq(f) + '</b>, ואנרגיית הפוטון <b>' + energy(e) + ' אלקטרון-וולט</b>. ' +
        'המהירות בריק: <b>299,792 ק"מ בשנייה</b>, בדיוק כמו בכל אורך גל אחר. מה שמשתנה לאורך הספקטרום הוא אורך הגל, ואיתו התדירות והאנרגיה.');
    });
  });

  /* =====================================================================================
     3. Photons: an image builds up from random arrivals.
     ===================================================================================== */
  Campus.sim('t1-photons', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.75 : 0.5), seed = 3, running = false;
    var NX = 100, NY = 60, S = H.scene(), base = new Float32Array(NX * NY), i, j, k;
    for (j = 0; j < S.ny; j++) for (i = 0; i < S.nx; i++) base[Math.floor(j / S.ny * NY) * NX + Math.floor(i / S.nx * NX)] += S.a[j * S.nx + i] / ((S.nx / NX) * (S.ny / NY));
    var exp = H.logSlider(api, { label: 'זמן חשיפה', min: 0.02, max: 3000, value: 0.3, onInput: function () { seed++; }, fmt: function (x) { return H.n2(x); } });
    api.button('חשיפה מתחילה', function () { exp.set(0.02); running = true; });
    var out = api.readout();
    api.note('כל נקודה בהירה היא פוטון שנקלט. מכל מקום מגיעים פוטונים באקראי, בקצב שתלוי בבהירות שלו. זמן החשיפה ביחידות שרירותיות: 1 פירושו פוטון אחד בממוצע לפיקסל של הגג הבהיר. תמונה סינתטית של רחוב מלמעלה.');
    api.onState(function (s) { if (s.e != null) { running = false; exp.set(s.e); } });
    api.keeps(function () { return [seed, running]; }, function (v) { seed = v[0]; running = v[1]; });
    api.loop(function (dt) { if (!running) return; var v = exp.value * Math.pow(10, dt * 0.9); if (v >= 3000) { v = 3000; running = false; } exp.set(H.tidy2(v)); seed++; });
    var cache = null;
    function image() {
      if (cache && cache.e === exp.value && cache.s === seed) return cache;
      var r = H.rng(seed * 7919 + 1), v = new Float32Array(NX * NY), E = exp.value / 0.55, tot = 0, c;
      for (k = 0; k < v.length; k++) { c = H.poisson(base[k] * E, r); tot += c; v[k] = c; }
      cache = { e: exp.value, s: seed, img: { nx: NX, ny: NY, v: v }, tot: tot };
      return cache;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, Q = image(), iw = Math.min(w - 20, (h - 20) * NX / NY), ih = iw * NY / NX, x0 = (w - iw) / 2, y0 = (h - ih) / 2, E = exp.value / 0.55;
      ctx.clearRect(0, 0, w, h);
      /* grey level: the count against what a bright roof gets on average, so the picture keeps its brightness while it sharpens */
      var full = Math.max(1, 0.55 * E);
      H.drawGrey(ctx, Q.img, x0, y0, iw, ih, full);
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(x0 + 0.5, y0 + 0.5, iw, ih); ctx.restore();
      var nb = 0.55 * E, nd = 0.085 * E;
      out.set('בזמן החשיפה הזה נקלטו בכל התמונה <b>' + fmt(Q.tot) + ' פוטונים</b>. לפיקסל של הגג הבהיר הגיעו בממוצע <b>' + H.n2(nb) + '</b>, ולפיקסל של האספלט הכהה <b>' + H.n2(nd) + '</b>. ' +
        (nb < 3 ? 'כשהמספרים קטנים רואים נקודות בודדות במקומות אקראיים, ועוד לא רואים רחוב.' : nb < 100 ? 'התמונה מתגבשת, אבל המספר קופץ מפיקסל לפיקסל: התמונה "גרעינית".' : 'עם מאות ואלפי פוטונים לפיקסל ההבדלים האקראיים קטנים, והתמונה חלקה.'));
    });
  });

  /* =====================================================================================
     4. Light meets matter: reflected, transmitted, absorbed, at every wavelength.
     ===================================================================================== */
  var MAT_TXT = {
    leaf: 'בנראה העלה בולע את רוב הכחול והאדום ומחזיר מעט יותר ירוק, ולכן הוא ירוק. באינפרה-אדום הקרוב הוא מחזיר כמחצית מהאור ומעביר את רובו האחר.',
    water: 'מטר של מים מעביר כמעט את כל הכחול והירוק ובולע חלק מהאדום, ולכן מים עמוקים כחלחלים. אינפרה-אדום נבלע כבר בסנטימטרים הראשונים.',
    glass: 'זכוכית שקופה לנראה ולאינפרה-אדום הקרוב, ובולעת את האולטרה-סגול הקצר ואת האינפרה-אדום התרמי: דרך חלון לא רואים חום.',
    paint: 'הצבע האדום מחזיר אדום ובולע כחול וירוק. הפח לא מעביר כלום: מה שלא מוחזר נבלע והופך לחום.'
  };
  Campus.sim('t1-matter', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5), mat = 'leaf';
    var LO = 0.3, HI = 15;
    var lam = H.logSlider(api, { label: 'אורך גל', min: LO, max: HI, value: 0.55, unit: 'מיקרומטר', fmt: function (x) { return H.n2(x); } });
    var what = api.choice({ label: 'החומר', options: [{ value: 'leaf', label: 'עלה' }, { value: 'water', label: 'מים' }, { value: 'glass', label: 'זכוכית' }, { value: 'paint', label: 'פח אדום' }], value: 'leaf',
      onChange: function (v) { mat = v; } });
    var out = api.readout();
    api.note('ערכים טיפוסיים ומפושטים. הציר האופקי לוגריתמי, מ-0.3 עד 15 מיקרומטר. הפס הצבעוני מסמן את האור הנראה.');
    api.onState(function (s) { if (s.lam != null) lam.set(s.lam); if (s.mat) what.set(s.mat); });
    function box() { var w = cv.w, h = cv.h, nar = w < 480; return { x0: 46, y0: nar ? 70 : 40, x1: w - 14, y1: h - (nar ? 72 : 50), xmin: LO, xmax: HI, xlog: true, ymin: 0, ymax: 1, nar: nar }; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var o = box(), P = H.plot(o); return [P.X(lam.value), (o.y0 + o.y1) / 2]; },
      hit: function (x, y) { var o = box(); return y < o.y0 || y > o.y1 ? Infinity : Math.abs(x - H.plot(o).X(lam.value)); },
      set: function (x) { lam.set(H.tidy2(H.plot(box()).XI(x))); } }], { hint: 'גררו את הקו לאורך הספקטרום' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), n = 160, k, l, f, q;
      ctx.clearRect(0, 0, w, h);
      /* stacked areas: reflected (bottom), transmitted, absorbed (top) */
      var R = [], T = [];
      for (k = 0; k <= n; k++) { l = LO * Math.pow(HI / LO, k / n); f = H.rta(mat, l); R.push([P.X(l), P.Y(f[0])]); T.push([P.X(l), P.Y(f[0] + f[1])]); }
      function area(lower, upper, col) {
        ctx.save(); ctx.fillStyle = col; ctx.beginPath();
        upper.forEach(function (p, j) { ctx[j ? 'lineTo' : 'moveTo'](p[0], p[1]); });
        for (var j = lower.length - 1; j >= 0; j--) ctx.lineTo(lower[j][0], lower[j][1]);
        ctx.closePath(); ctx.fill(); ctx.restore();
      }
      var bottom = R.map(function (p) { return [p[0], o.y1]; }), ceil = R.map(function (p) { return [p[0], o.y0]; });
      area(bottom, R, C.a + '88'); area(R, T, C.c + '77'); area(T, ceil, C.b + '55');
      H.curve(ctx, R, C.a, 2); H.curve(ctx, T, C.c, 2);
      H.frame(ctx, o, C);
      /* visible strip and axis */
      ctx.save(); ctx.fillStyle = H.rainbow(ctx, C, P.X(0.4), P.X(0.7)); ctx.fillRect(P.X(0.4), o.y1 + 2, P.X(0.7) - P.X(0.4), 6); ctx.restore();
      [0.3, 0.5, 1, 2, 5, 10, 15].forEach(function (v) { if (o.nar && (v === 0.3 || v === 15)) return; K.line(ctx, P.X(v), o.y1 + 8, P.X(v), o.y1 + 12, C.muted, 1); K.text(ctx, String(v), P.X(v), o.y1 + 22, C.muted, K.NUMS); });
      K.text(ctx, 'אורך גל, מיקרומטר', (o.x0 + o.x1) / 2, o.y1 + 36, C.muted, K.SMALL, 'center', true);
      [0, 50, 100].forEach(function (v) { K.text(ctx, v + '%', o.x0 - 6, P.Y(v / 100), C.muted, K.NUMS, 'right'); });
      K.legend(ctx, [[C.b + 'aa', 'נבלע'], [C.c, 'עובר'], [C.a, 'מוחזר']], o.nar ? w - 8 : o.x1 - 8, o.nar ? 14 : o.y0 + 14, C);
      l = lam.value; q = H.rta(mat, l);
      K.line(ctx, P.X(l), o.y0, P.X(l), o.y1, C.you, 2.5);
      hand.paint(ctx);
      var where = l < 0.4 ? 'אולטרה-סגול' : l <= 0.7 ? 'אור נראה, ' + colourName(l * 1000) : l < 1.4 ? 'אינפרה-אדום קרוב' : l < 3 ? 'אינפרה-אדום קצר' : 'אינפרה-אדום ארוך (תרמי)';
      out.set(H.MATTER[mat].name + ', <b>' + H.n2(l) + ' מיקרומטר</b> (' + where + '): מוחזר <b>' + Math.round(q[0] * 100) + '%</b>, עובר <b>' + Math.round(q[1] * 100) + '%</b>, נבלע <b>' + Math.round(q[2] * 100) + '%</b>. ' + MAT_TXT[mat]);
    });
  });

  /* ---- glossary pictures ---- */
  Campus.gloss('g-wave', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    var lam = api.slider({ label: 'אורך גל', min: 0.5, max: 2, step: 0.1, value: 1, unit: 'מ\'', digits: 1 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sc = (w - 30) / ROPE_L, y = h * 0.58, A = 0.28, l = lam.value, pts = [], k, x;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 15, y, w - 15, y, C.line, 1, [3, 5]);
      for (k = 0; k <= 120; k++) { x = ROPE_L * k / 120; pts.push([15 + x * sc, y - A * sc * Math.sin(TAU * (x / l) + Math.PI / 2)]); }
      H.curve(ctx, pts, C.a, 2.5);
      var x0 = 15, x1 = 15 + l * sc, yt = y - A * sc - 14;
      K.arrow(ctx, (x0 + x1) / 2, yt, x1, yt, C.a, 2); K.arrow(ctx, (x0 + x1) / 2, yt, x0, yt, C.a, 2);
      K.text(ctx, 'אורך גל', (x0 + x1) / 2, yt - 12, C.a, K.SMALL, 'center', true);
      K.arrow(ctx, x0 + l * sc / 2, y, x0 + l * sc / 2, y + A * sc, C.b, 2);
      K.text(ctx, 'משרעת', Math.max(34, x0 + l * sc / 2), y + A * sc + 13, C.b, K.SMALL, 'center', true);
    });
  });
  Campus.gloss('g-spectrum', function (host, api) {
    var C = api.colors, cv = api.canvas(0.36);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 8, x1 = w - 8, y0 = h * 0.4, y1 = y0 + 26, LO = 1e-12, HI = 1e3, prev = LO, k;
      function X(l) { return x1 - Math.log(l / LO) / Math.log(HI / LO) * (x1 - x0); }
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < REG.length; k++) {
        var xa = X(prev), xb = X(Math.min(HI, REG[k][0]));
        ctx.save(); ctx.fillStyle = REG[k][2] ? C[REG[k][2]] + '55' : H.rainbow(ctx, C, xa, xb); ctx.fillRect(xb, y0, xa - xb, y1 - y0); ctx.restore();
        var lab = { 'אולטרה-סגול': 'UV', 'אינפרה-אדום': 'IR', 'קרני גמא': 'γ', 'קרני X': 'X', 'אור נראה': '' }[REG[k][1]];
        if (lab == null) lab = REG[k][1];
        if (lab) K.text(ctx, lab, (xa + xb) / 2, (k % 2 ? y1 + 14 : y0 - 12), REG[k][2] ? C[REG[k][2]] : C.text, K.SMALL, 'center', /[א-ת]/.test(lab));
        prev = REG[k][0];
      }
      K.text(ctx, 'ארוך', x0, h - 10, C.muted, K.SMALL, 'left', true); K.text(ctx, 'קצר', x1, h - 10, C.muted, K.SMALL, 'right', true);
    });
  });
})();
