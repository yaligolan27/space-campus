/* Chapter 9, topic 4: the frequency domain. Sums of sines, spectra, filters, and a filter made of a resistor and a capacitor. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH09, TAU = 2 * Math.PI, sig = H.sig, fmt = H.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var F0 = 200;                 // Hz, fundamental of t4-sines
  var NH = 10;                  // harmonics shown
  var FS_SP = 8000, N_SP = 1024, F_TONE = 1000, A_TONE = 0.2;    // t4-spectrum: sampling rate, length, tone (bin 128 exactly), tone amplitude in V
  var FS_F = 16000, N_F = 1024;                                    // t4-filter: 15.625 Hz per bin
  /* t4-filter: the "voice" (five tones inside 300-3,400 Hz, each on a whole bin so it does not smear), a whistle and a mains hum. [f12] */
  var VOICE = [[437.5, 0.35], [796.875, 0.5], [1250, 0.3], [2093.75, 0.22], [2984.375, 0.15]];
  var WHISTLE = [6000, 0.6], HUM = [46.875, 0.5], NOISE_F = 0.25;   // Hz, V; noise in V
  var R_RC = 1600, C_RC = 1e-7;  // ohm, farad: corner frequency 1/(2 pi R C) = 995 Hz

  /* =====================================================================================
     1. Every signal is a sum of sines: harmonics of 200 Hz build a square wave.
     ===================================================================================== */
  var SHAPES = {
    one: function (k) { return k === 1 ? 1 : 0; },
    two: function (k) { return k === 1 ? 1 : k === 2 ? 0.5 : 0; },
    square: function (k) { return k % 2 ? 1 / k : 0; },
    saw: function (k) { return 1 / k; }
  };
  function ideal(shape, t) {                    // the target shape (t in periods), scaled like the sums above
    var u = t - Math.floor(t);
    if (shape === 'square') return u < 0.5 ? Math.PI / 4 : -Math.PI / 4;
    if (shape === 'saw') return u === 0 ? 0 : (Math.PI / 2) * (1 - 2 * u);
    return null;
  }
  Campus.sim('t4-sines', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.1 : 0.6), amps = [], shape = 'square', lastK = 0;
    var nc = api.slider({ label: 'מספר רכיבים', min: 1, max: NH, step: 1, value: 3, digits: 0 });
    var pick = api.choice({ label: 'צורה', options: [{ value: 'one', label: 'צליל אחד' }, { value: 'two', label: 'שני צלילים' }, { value: 'square', label: 'ריבועי' }, { value: 'saw', label: 'שן מסור' }], value: 'square',
      onChange: function (v) { if (SHAPES[v]) { shape = v; lastK = 0; fill(); } } });
    var out = api.readout();
    api.note('הרכיבים הם 200 הרץ ופי 2, 3 ועד 10 ממנו. כולם מתחילים מאפס באותו רגע; גובה כל עמודה הוא האמפליטודה של רכיב אחד. הקו המקווקו: הצורה שאליה מתקרבים.');
    function fill() { for (var k = 1; k <= NH; k++) amps[k] = SHAPES[shape](k); }
    fill();
    api.onState(function (s) { if (s.shape) pick.set(s.shape); if (s.n != null) nc.set(s.n); });
    api.keeps(function () { return [shape, lastK, amps]; }, function (v) { shape = v[0]; lastK = v[1]; amps = v[2]; });
    function lay() {
      var w = cv.w, h = cv.h, split = h * 0.52;
      return { w: w, h: h, T: H.axes({ x0: 14, y0: 12, x1: w - 14, y1: split - 10 }, [0, 2], [-1.7, 1.7]),
        S: H.axes({ x0: 40, y0: split + 18, x1: w - 14, y1: h - 42 }, [0, (NH + 1) * F0], [0, 1.2]) };
    }
    var list = [];
    for (var i = 1; i <= NH; i++) (function (k) {
      list.push({ r: 14, color: C.c, off: function () { return k > nc.value; }, at: function () { var S = lay().S; return [S.X(k * F0), S.Y(amps[k])]; },
        set: function (x, y) { var S = lay().S; amps[k] = H.step(S.vy(y), 0.05, 0, 1.2); lastK = k; if (shape !== 'custom') { shape = 'custom'; pick.set('custom'); } } });
    })(i);
    var hand = api.grab(cv, list, { hint: 'גררו את ראש העמודה' });
    function sum(t) { var s = 0; for (var k = 1; k <= nc.value; k++) s += amps[k] * Math.sin(TAU * k * t); return s; }
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), T = g.T, S = g.S, n = nc.value, k, list2 = [];
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, T, C, { xt: [1] });
      for (k = 1; k <= n; k++) if (amps[k]) (function (k) { H.curve(ctx, T, function (t) { return amps[k] * Math.sin(TAU * k * t); }, 0, 2, 300, C.muted + '77', 1); })(k);
      if (ideal(shape, 0.25) != null) H.curve(ctx, T, function (t) { return ideal(shape, t); }, 0, 2, 800, C.muted, 1.5, [5, 4]);
      H.curve(ctx, T, sum, 0, 2, 800, C.a, 2.6);
      K.text(ctx, 'בזמן: שני מחזורים, 10 אלפיות שנייה', T.b.x0 + 6, T.b.y0 + 12, C.muted, K.SMALL, 'left', true);
      /* the spectrum: one bar per sine */
      H.frame(ctx, S, C, {});
      for (k = 1; k <= NH; k++) {
        var x = S.X(k * F0), on = k <= n;
        K.line(ctx, x, S.Y(0), x, S.Y(amps[k]), on ? C.c : C.muted + '55', on ? 6 : 4);
        if (on && amps[k]) list2.push(fmt(k * F0));
        if (!N || k % 2) K.text(ctx, fmt(k * F0), x, S.b.y1 + 11, C.muted, K.NUMS);
      }
      K.text(ctx, 'הספקטרום: תדר (הרץ)', S.b.x0 + 4, S.b.y0 - 9, C.muted, K.SMALL, 'left', true);     // above the panel, clear of the tallest bar's handle
      hand.paint(ctx);
      out.set('הקו הכחול הוא סכום של <b>' + list2.length + (list2.length === 1 ? ' סינוס' : ' סינוסים') + '</b>' + (list2.length ? ': ' + H.ltr(list2.join(', ')) + ' הרץ.' : '.') +
        (shape === 'square' ? (n < 9 ? ' הוסיפו רכיבים, והפינות יתחדדו.' : ' הפינות החדות דורשות את התדרים הגבוהים.') : '') +
        (lastK && lastK <= n ? ' הרכיב של ' + H.ltr(fmt(lastK * F0)) + ' הרץ: אמפליטודה <b>' + H.ltr(sig(amps[lastK], 2)) + '</b>.' : ''));
    });
  });

  /* =====================================================================================
     2. A spectrum: a tone that is lost in the noise in time stands out as one line over a flat floor.
     ===================================================================================== */
  function specData(sigma, seed, mode) {
    var nz = H.noise(N_SP, seed), x = new Float64Array(N_SP), k;
    for (k = 0; k < N_SP; k++) x[k] = (mode !== 'noise' ? A_TONE * Math.sin(TAU * F_TONE * k / FS_SP + 0.4) : 0) + (mode !== 'tone' ? sigma * nz[k] : 0);
    return { x: x, amp: H.spectrum(x).amp };
  }
  function dbA(a) { return 20 * Math.log(Math.max(a, 1e-6)) / Math.LN10; }       // dB relative to 1 V of amplitude
  Campus.sim('t4-spectrum', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.1 : 0.58), seed = 5, cache = null;
    var sg = api.slider({ label: 'עוצמת הרעש', min: 0, max: 2, step: 0.05, value: 0.5, unit: 'וולט', digits: 2 });
    var mode = api.choice({ label: 'מה באות', options: [{ value: 'both', label: 'צליל ורעש' }, { value: 'noise', label: 'רק רעש' }, { value: 'tone', label: 'רק צליל' }], value: 'both' });
    api.button('דגימה חדשה', function () { seed += 1; });
    var out = api.readout();
    api.note('צליל של 1,000 הרץ באמפליטודה של 0.2 וולט, ורעש לבן. 1,024 דגימות, 8,000 בשנייה. הספקטרום מחושב בהתמרת פורייה מהירה, והגובה בו בדציבלים ביחס לוולט אחד: כל 20 דציבל הם פי 10 באמפליטודה.');
    api.onState(function (s) { if (s.s != null) sg.set(s.s); if (s.mode) mode.set(s.mode); });
    function data() { var key = sg.value + ':' + seed + ':' + mode.value; if (!cache || cache.key !== key) cache = { key: key, d: specData(sg.value, seed, mode.value) }; return cache.d; }
    function lay() {
      var w = cv.w, h = cv.h, split = h * 0.4;
      return { w: w, h: h, T: H.axes({ x0: 40, y0: 12, x1: w - 14, y1: split - 8 }, [0, 10], [-3, 3]),
        S: H.axes({ x0: 40, y0: split + 22, x1: w - 14, y1: h - 42 }, [0, FS_SP / 2], [-60, 0]) };
    }
    function floorDb() { return dbA(2 * sg.value / Math.sqrt(N_SP)); }
    var hand = api.grab(cv, [{ color: C.d, r: 14, off: function () { return mode.value === 'tone' || sg.value === 0; },
      at: function () { var S = lay().S; return [S.X(FS_SP * 0.32), S.Y(K.clamp(floorDb(), -60, 0))]; },
      set: function (x, y) { var S = lay().S, a = Math.pow(10, S.vy(y) / 20); sg.set(H.step(a * Math.sqrt(N_SP) / 2, 0.05, 0.05, 2)); } }], { hint: 'גררו את רצפת הרעש' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), T = g.T, S = g.S, d = data(), k, xs = [], ys = [];
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, T, C, {}); H.ticks(ctx, T, C, null, null, [-2, 0, 2], null);
      for (k = 0; k < 80; k++) { xs.push(k / FS_SP * 1000); ys.push(d.x[k]); }
      H.poly(ctx, T, xs, ys, C.a, 1.5);
      if (mode.value !== 'noise') H.curve(ctx, T, function (t) { return A_TONE * Math.sin(TAU * F_TONE * t / 1000 + 0.4); }, 0, 10, 300, C.you, 1.5, [4, 3]);
      K.text(ctx, 'בזמן: 10 אלפיות שנייה', T.b.x0 + 6, T.b.y0 + 10, C.muted, K.SMALL, 'left', true);
      H.frame(ctx, S, C, { xt: [1000, 2000, 3000], yt: [-40, -20] });
      H.ticks(ctx, S, C, [0, 1000, 2000, 3000, 4000], function (v) { return fmt(v); }, [-60, -40, -20, 0], null);
      var fx = [], fy = [];
      for (k = 1; k <= N_SP / 2; k++) { fx.push(k * FS_SP / N_SP); fy.push(dbA(d.amp[k])); }
      H.poly(ctx, S, fx, fy, C.c, 1.2);
      if (mode.value !== 'tone' && sg.value > 0) { var fl = floorDb(); K.line(ctx, S.b.x0, S.Y(fl), S.b.x1, S.Y(fl), C.d, 1.5, [6, 4]); K.tag(ctx, 'רצפת הרעש', S.X(FS_SP * 0.32) + 18, S.Y(fl) - 14, C.d, K.SMALL, 'left', true); }
      if (mode.value !== 'noise') K.tag(ctx, 'הצליל', S.X(F_TONE) + 8, S.Y(dbA(A_TONE)) + 2, C.you, K.SMALL, 'left', true);
      K.text(ctx, 'תדר (הרץ)', S.b.x0 + 4, S.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'דציבל', S.b.x1 - 4, S.b.y0 + 10, C.muted, K.SMALL, 'right', true);
      hand.paint(ctx);
      var above = dbA(d.amp[F_TONE * N_SP / FS_SP]) - floorDb(), snrT = sg.value ? A_TONE * A_TONE / 2 / (sg.value * sg.value) : Infinity;
      out.set(mode.value === 'noise' ? 'רק רעש: הספקטרום <b>שטוח</b>, בערך באותו גובה בכל התדרים. זה מה שהופך את הרעש ל"לבן". הערכים שלו בזמן, לעומת זאת, מתפלגים בפעמון.' :
        mode.value === 'tone' ? 'רק צליל: בזמן, סינוס נקי; בספקטרום, <b>קו אחד</b> ב-1,000 הרץ, ושום דבר אחר.' :
        'בזמן, הצליל של 0.2 וולט ' + (snrT < 1 ? '<b>קבור</b> ברעש' : 'נראה בתוך הרעש') + ' (יחס הספקים: ' + H.ltr(sig(snrT, 2)) + '). בספקטרום הוא <b>קו</b> שבולט כ-<span class="c-you">' + Math.round(above) + ' דציבל</span> מעל רצפת הרעש: ' +
        'כל ההספק שלו בתדר אחד, והרעש מפוזר על פני 512 תדרים.');
    });
  });

  /* =====================================================================================
     3. A band-pass filter on the course book's recording: voice, a whistle, a hum and noise.
     ===================================================================================== */
  function voiceAt(k) { var s = 0; VOICE.forEach(function (v) { s += v[1] * Math.sin(TAU * v[0] * k / FS_F + v[0] / 300); }); return s; }
  var recCache = null;
  function recording() {
    if (recCache) return recCache;
    var nz = H.noise(N_F, 21), x = new Float64Array(N_F), v = new Float64Array(N_F), k;
    for (k = 0; k < N_F; k++) { v[k] = voiceAt(k); x[k] = v[k] + WHISTLE[1] * Math.sin(TAU * WHISTLE[0] * k / FS_F) + HUM[1] * Math.sin(TAU * HUM[0] * k / FS_F + 1) + NOISE_F * nz[k]; }
    var sp = H.spectrum(x);
    return (recCache = { x: x, v: v, sp: sp });
  }
  function bandpass(lo, hi) {
    var r = recording(), re = Float64Array.from(r.sp.re), im = Float64Array.from(r.sp.im), k, f;
    for (k = 0; k < N_F; k++) { f = Math.min(k, N_F - k) * FS_F / N_F; if (f < lo || f > hi) { re[k] = 0; im[k] = 0; } }
    return H.inverse(re, im);
  }
  function snrOf(y, v) { var ps = 0, pn = 0, k; for (k = 0; k < N_F; k++) { ps += v[k] * v[k]; pn += (y[k] - v[k]) * (y[k] - v[k]); } return ps / pn; }
  Campus.sim('t4-filter', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.15 : 0.62), cache = null;
    var lo = api.slider({ label: 'קצה תחתון', min: 0, max: 3000, step: 50, value: 0, unit: 'הרץ', digits: 0, format: function (v) { return fmt(v); } });
    var hi = api.slider({ label: 'קצה עליון', min: 500, max: 8000, step: 100, value: 8000, unit: 'הרץ', digits: 0, format: function (v) { return fmt(v); } });
    var out = api.readout();
    api.note('הקלטה של 64 אלפיות שנייה, 16,000 דגימות בשנייה. "הדיבור" כאן הוא חמישה צלילים בין 400 ל-3,000 הרץ; מעליו צפצוף של 6,000 הרץ, מתחתיו זמזום נמוך של כ-50 הרץ, ובכל התדרים רעש לבן. המסנן אידאלי: מוחק בדיוק את מה שמחוץ לפס.');
    api.onState(function (s) { if (s.lo != null) lo.set(s.lo); if (s.hi != null) hi.set(s.hi); });
    function out2() { var key = lo.value + ':' + hi.value; if (!cache || cache.key !== key) cache = { key: key, y: bandpass(lo.value, Math.max(hi.value, lo.value + 50)) }; return cache.y; }
    function lay() {
      var w = cv.w, h = cv.h, split = h * 0.42;
      return { w: w, h: h, T: H.axes({ x0: 14, y0: 28, x1: w - 14, y1: split - 8 }, [0, 20], [-3, 3]),
        S: H.axes({ x0: 40, y0: split + 22, x1: w - 14, y1: h - 42 }, [0, FS_F / 2], [-60, 0]) };
    }
    function edge(sl, step, a, b) { return { color: C.you, r: 16, hit: function (x, y) { var S = lay().S; return y > S.b.y0 - 6 && y < S.b.y1 + 6 ? Math.abs(x - S.X(sl.value)) : 99; },
      at: function () { var S = lay().S; return [S.X(sl.value), (S.b.y0 + S.b.y1) / 2]; }, set: function (x) { var S = lay().S; sl.set(H.step(S.vx(x), step, a, b)); } }; }
    var hand = api.grab(cv, [edge(lo, 50, 0, 3000), edge(hi, 100, 500, 8000)], { hint: 'גררו את קצות המסנן' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), T = g.T, S = g.S, r = recording(), y = out2(), k, xs = [], yi = [], yo = [], yv = [];
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, T, C, {});
      var M = Math.round(20 / 1000 * FS_F);
      for (k = 0; k < M; k++) { xs.push(k / FS_F * 1000); yi.push(r.x[k]); yo.push(y[k]); yv.push(r.v[k]); }
      H.poly(ctx, T, xs, yi, C.muted + '88', 1);
      H.poly(ctx, T, xs, yv, C.you, 1.5, [4, 3]);
      H.poly(ctx, T, xs, yo, C.a, 2);
      H.legendRow(ctx, [[C.muted, 'ההקלטה'], [C.a, 'אחרי המסנן'], [C.you, 'הדיבור לבדו']], g.w - 14, 12, C);
      /* the spectrum, the pass band, and what the filter removes */
      H.frame(ctx, S, C, { xt: [2000, 4000, 6000], yt: [-40, -20] });
      H.ticks(ctx, S, C, N ? [0, 4000, 8000] : [0, 2000, 4000, 6000, 8000], function (v) { return fmt(v); }, [-60, -40, -20, 0], null);
      var L = lo.value, Hh = Math.max(hi.value, L + 50);
      ctx.save(); ctx.fillStyle = C.you + '18'; ctx.fillRect(S.X(L), S.b.y0, S.X(Hh) - S.X(L), S.b.y1 - S.b.y0); ctx.restore();
      var fi = [], ai = [], ao = [];
      for (k = 1; k <= N_F / 2; k++) { var f = k * FS_F / N_F; fi.push(f); ai.push(dbA(r.sp.amp[k])); }
      H.poly(ctx, S, fi, ai, C.muted + 'aa', 1.1);
      for (k = 0; k < fi.length; k++) ao.push(fi[k] >= L && fi[k] <= Hh ? ai[k] : -99);
      ctx.save(); ctx.beginPath(); ctx.rect(S.X(L), S.b.y0, S.X(Hh) - S.X(L), S.b.y1 - S.b.y0); ctx.clip(); H.poly(ctx, S, fi, ai, C.c, 1.4); ctx.restore();
      [L, Hh].forEach(function (f) { K.line(ctx, S.X(f), S.b.y0, S.X(f), S.b.y1, C.you, 2); });
      K.tag(ctx, 'צפצוף', S.X(WHISTLE[0]), S.b.y0 + 12, C.d, K.SMALL, 'center', true);
      K.tag(ctx, 'זמזום', S.X(HUM[0]) + 22, S.b.y0 + 30, C.d, K.SMALL, 'left', true);
      K.text(ctx, 'תדר (הרץ)', S.b.x0 + 4, S.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var s0 = H.db(snrOf(r.x, r.v)), s1 = H.db(snrOf(y, r.v)), cut = VOICE.filter(function (v) { return v[0] < L || v[0] > Hh; }).length;
      out.set('המסנן מעביר <b>' + fmt(L) + ' עד ' + fmt(Hh) + ' הרץ</b>, פס ברוחב ' + fmt(Hh - L) + ' הרץ. יחס הדיבור לכל השאר: לפני המסנן <b>' + H.ltr(sig(s0, 2)) + ' דציבל</b>, אחריו <b>' + H.ltr(sig(s1, 2)) + ' דציבל</b>.' +
        (cut ? ' <span class="c-d">המסנן חותך גם ' + (cut === 1 ? 'צליל אחד' : cut + ' צלילים') + ' של הדיבור.</span>' : (L <= HUM[0] || Hh >= WHISTLE[0] ? ' הצפצוף או הזמזום עדיין עוברים.' : ' הצפצוף והזמזום נעלמו; הרעש שבתוך הפס נשאר.')));
    });
  });

  /* =====================================================================================
     4. A resistor and a capacitor: a low-pass filter in a circuit.
     ===================================================================================== */
  function rcScene(api, cv, fGet, o) {
    var C = api.colors, FC = 1 / (TAU * R_RC * C_RC);
    function gain(f) { return 1 / Math.sqrt(1 + (f / FC) * (f / FC)); }
    function lay() {
      var w = cv.w, h = cv.h, N = w < 520, circH = o.small ? 0 : (N ? h * 0.3 : h), gx0 = o.small ? 40 : N ? 46 : w * 0.44;
      return { w: w, h: h, N: N, circ: { x0: 20, y0: 24, x1: N ? w - 20 : w * 0.38, y1: (N ? circH : h * 0.5) },
        G: H.axes({ x0: gx0, y0: o.small ? 10 : N ? circH + 18 : 18, x1: w - 14, y1: o.small ? h - 26 : (N ? h * 0.66 : h * 0.56) }, [20, 20000], [0, 1.1], { logx: true }),
        W: o.small ? null : H.axes({ x0: N ? 14 : w * 0.44, y0: N ? h * 0.72 : h * 0.66, x1: w - 14, y1: h - 30 }, [0, 3], [-1.2, 1.2]) };
    }
    function draw() {
      var ctx = cv.ctx, g = lay(), G = g.G, f = fGet(), a = gain(f), ph = Math.atan(f / FC);
      ctx.clearRect(0, 0, g.w, g.h);
      if (!o.small) {
        var c = g.circ, ym = (c.y0 + c.y1) / 2, yb = c.y1 - 8, xr0 = c.x0 + (c.x1 - c.x0) * 0.25, xr1 = c.x0 + (c.x1 - c.x0) * 0.55, xc = c.x0 + (c.x1 - c.x0) * 0.75;
        K.line(ctx, c.x0, ym, xr0, ym, C.muted, 2); K.line(ctx, xr1, ym, c.x1, ym, C.muted, 2); K.line(ctx, c.x0, yb, c.x1, yb, C.muted, 2);
        ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(xr0, ym);
        for (var k = 1; k < 8; k++) ctx.lineTo(xr0 + (xr1 - xr0) * k / 8, ym + (k % 2 ? -7 : 7)); ctx.lineTo(xr1, ym); ctx.stroke(); ctx.restore();
        K.line(ctx, xc, ym, xc, ym + (yb - ym) * 0.35, C.muted, 2); K.line(ctx, xc - 14, ym + (yb - ym) * 0.35, xc + 14, ym + (yb - ym) * 0.35, C.e, 3);
        K.line(ctx, xc - 14, ym + (yb - ym) * 0.55, xc + 14, ym + (yb - ym) * 0.55, C.e, 3); K.line(ctx, xc, ym + (yb - ym) * 0.55, xc, yb, C.muted, 2);
        K.text(ctx, 'R', (xr0 + xr1) / 2, ym - 18, C.c, K.SYM); K.text(ctx, 'C', xc + 24, ym + (yb - ym) * 0.45, C.e, K.SYM);
        K.text(ctx, 'כניסה', c.x0 + 4, ym - 14, C.b, K.SMALL, 'left', true); K.text(ctx, 'יציאה', c.x1 - 2, ym - 14, C.a, K.SMALL, 'right', true);
        K.dot(ctx, c.x0, ym, 4, C.b); K.dot(ctx, c.x1, ym, 4, C.a);
      }
      H.frame(ctx, G, C, { xt: [100, 1000, 10000], yt: [0.5, 1] });
      H.ticks(ctx, G, C, [100, 1000, 10000], function (v) { return v >= 1000 ? fmt(v / 1000) + 'k' : String(v); }, o.small ? null : [0, 0.5, 1], null);
      H.curve(ctx, { X: function (v) { return G.X(Math.pow(10, v)); }, Y: G.Y, b: G.b }, function (lf) { return gain(Math.pow(10, lf)); }, Math.log(20) / Math.LN10, Math.log(20000) / Math.LN10, 200, C.a, 2.4);
      K.line(ctx, G.X(FC), G.b.y0, G.X(FC), G.b.y1, C.muted, 1, [3, 3]);
      K.dot(ctx, G.X(f), G.Y(a), 6, C.you);
      if (!o.small) K.text(ctx, 'כמה עובר', G.b.x1 - 4, G.b.y0 + 12, C.muted, K.SMALL, 'right', true);
      if (g.W) {
        var W = g.W; H.frame(ctx, W, C, {});
        H.curve(ctx, W, function (u) { return Math.sin(TAU * u); }, 0, 3, 300, C.b + 'aa', 1.6);
        H.curve(ctx, W, function (u) { return a * Math.sin(TAU * u - ph); }, 0, 3, 300, C.a, 2.4);
      }
      return { g: g, a: a, FC: FC };
    }
    return { draw: draw, lay: lay, gain: gain, FC: FC };
  }
  Campus.sim('t4-rc', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.05 : 0.5);
    var fr = api.slider({ label: 'תדר', log: true, min: 20, max: 20000, step: 10, value: 200, unit: 'הרץ', format: function (v) { return fmt(Math.round(v)); } });
    var out = api.readout();
    api.note('נגד של 1,600 אום וקבל של 0.1 מיקרו-פרד. בציר האופקי של הגרף כל שנתה היא פי 10 בתדר. למטה: שלושה מחזורים של הכניסה (כתום) ושל היציאה (כחול), בכל תדר שנבחר.');
    api.onState(function (s) { if (s.f != null) fr.set(s.f); });
    var sc = rcScene(api, cv, function () { return fr.value; }, {});
    var hand = api.grab(cv, [{ color: C.you, at: function () { var G = sc.lay().G; return [G.X(fr.value), G.Y(sc.gain(fr.value))]; },
      set: function (x) { var G = sc.lay().G; fr.set(H.step(K.clamp(G.vx(x), 20, 20000), 10, 20, 20000)); } }], { hint: 'גררו את הנקודה' });
    api.onDraw(function () {
      var r = sc.draw(); hand.paint(cv.ctx);
      out.set('תדר <b>' + fmt(Math.round(fr.value)) + ' הרץ</b>: ביציאה <b>' + Math.round(r.a * 100) + '%</b> מהאמפליטודה של הכניסה. ' +
        (fr.value < r.FC / 3 ? 'תדר נמוך עובר כמעט בשלמותו: הקבל מספיק להיטען ולהתרוקן עם האות.' : fr.value > r.FC * 3 ? 'תדר גבוה נחסם: הקבל לא מספיק להיטען לפני שהאות מתהפך.' : 'קרוב לתדר הקיטעון, כ-1,000 הרץ, היציאה יורדת ל-71%.'));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-spectrum', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    var nc = api.slider({ label: 'רכיבים', min: 1, max: 9, step: 2, value: 5, digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, T = H.axes({ x0: 10, y0: 8, x1: w - 10, y1: h * 0.48 }, [0, 2], [-1.5, 1.5]), S = H.axes({ x0: 10, y0: h * 0.58, x1: w - 10, y1: h - 18 }, [0, 10.5], [0, 1.1]), k;
      ctx.clearRect(0, 0, w, h); H.frame(ctx, T, C, {}); H.frame(ctx, S, C, {});
      H.curve(ctx, T, function (t) { var s = 0; for (var k = 1; k <= nc.value; k += 2) s += Math.sin(TAU * k * t) / k; return s; }, 0, 2, 500, C.a, 2.2);
      for (k = 1; k <= 10; k++) { var a = k % 2 && k <= nc.value ? 1 / k : 0; K.line(ctx, S.X(k), S.Y(0), S.X(k), S.Y(a), C.c, 5); K.text(ctx, String(k), S.X(k), S.b.y1 + 9, C.muted, K.NUMS); }
    });
  });
  Campus.gloss('g-filter', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    var lo = api.slider({ label: 'תחתון', min: 0, max: 3000, step: 100, value: 300, unit: 'הרץ', digits: 0, format: function (v) { return fmt(v); } });
    var hi = api.slider({ label: 'עליון', min: 1000, max: 8000, step: 100, value: 3400, unit: 'הרץ', digits: 0, format: function (v) { return fmt(v); } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, S = H.axes({ x0: 12, y0: 10, x1: w - 12, y1: h - 22 }, [0, FS_F / 2], [-60, 0]), r = recording(), k, fi = [], ai = [];
      var L = lo.value, Hh = Math.max(hi.value, L + 100);
      ctx.clearRect(0, 0, w, h); H.frame(ctx, S, C, {});
      ctx.save(); ctx.fillStyle = C.you + '18'; ctx.fillRect(S.X(L), S.b.y0, S.X(Hh) - S.X(L), S.b.y1 - S.b.y0); ctx.restore();
      for (k = 1; k <= N_F / 2; k++) { fi.push(k * FS_F / N_F); ai.push(dbA(r.sp.amp[k])); }
      H.poly(ctx, S, fi, ai, C.muted + 'aa', 1);
      ctx.save(); ctx.beginPath(); ctx.rect(S.X(L), S.b.y0, S.X(Hh) - S.X(L), S.b.y1 - S.b.y0); ctx.clip(); H.poly(ctx, S, fi, ai, C.c, 1.3); ctx.restore();
      [L, Hh].forEach(function (f) { K.line(ctx, S.X(f), S.b.y0, S.X(f), S.b.y1, C.you, 2); });
      K.text(ctx, 'רוחב הפס: ' + fmt(Hh - L) + ' הרץ', w / 2, h - 8, C.you, K.SMALL, 'center', true);
    });
  });
  Campus.gloss('g-rc', function (host, api) {
    var cv = api.canvas(0.5);
    var fr = api.slider({ label: 'תדר', log: true, min: 20, max: 20000, step: 10, value: 1000, unit: 'הרץ', format: function (v) { return fmt(Math.round(v)); } });
    var sc = rcScene(api, cv, function () { return fr.value; }, { small: true });
    api.onDraw(function () { sc.draw(); });
  });
})();
