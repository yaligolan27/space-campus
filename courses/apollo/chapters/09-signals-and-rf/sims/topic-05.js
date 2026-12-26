/* Chapter 9, topic 5: cross-correlation. Sliding a template, processing gain, codes that look only like themselves. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH09, TAU = 2 * Math.PI, sig = H.sig, fmt = H.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var LEN = 128, M = 31, SHIFTS = LEN - M + 1;   // samples in the received signal, chips in the template, shifts 0..97
  var D_SLIDE = 57;                               // where the copy hides in t5-slide (not at 0, on purpose: m-peak-at-zero)
  var SIG_SLIDE = 0.8, SIG_CODES = 0.5;           // noise in V when it is switched on
  var SINE_P = 6;                                 // samples per cycle of the sine template in t5-codes

  /* Two 31-chip codes from a preferred pair of shift registers: each looks only like itself (sidelobes up to 4 without
     wrap-around), and the two look little like each other (up to 9 of 31). Checked numerically. */
  function lfsr(deg, taps, seed) {
    var n = (1 << deg) - 1, reg = seed & n, out = new Int8Array(n), k;
    for (k = 0; k < n; k++) {
      out[k] = reg & 1 ? 1 : -1;
      var fb = 0; taps.forEach(function (t) { fb ^= (reg >> (t - 1)) & 1; });
      reg = (reg >> 1) | (fb << (deg - 1));
    }
    return out;
  }
  var CODE_A = lfsr(5, [5, 3, 2, 1], 17), CODE_B = lfsr(5, [5, 4, 3, 1], 25);
  var SINE = new Float64Array(M);
  for (var i0 = 0; i0 < M; i0++) SINE[i0] = Math.SQRT2 * Math.sin(TAU * i0 / SINE_P);   // same energy as a code (31)

  /* sliding correlation without wrap-around: c[s] = sum over k of x[s + k] * p[k] */
  function slide(x, p) { return H.xcorr(x, p, false); }
  function place(len, p, d, a) { var x = new Float64Array(len); for (var k = 0; k < p.length; k++) if (d + k < len) x[d + k] += (a || 1) * p[k]; return x; }
  /* a signal drawn as steps: value v[k] from sample i0 + k to i0 + k + 1 */
  function steps(ctx, P, v, i0, color, w, dash) {
    var xs = [], ys = [], k;
    for (k = 0; k < v.length; k++) { xs.push(i0 + k, i0 + k + 1); ys.push(v[k], v[k]); }
    H.poly(ctx, P, xs, ys, color, w, dash);
  }
  function band(ctx, P, a, b, color) { ctx.save(); ctx.fillStyle = color; ctx.fillRect(P.X(a), P.b.y0, P.X(b) - P.X(a), P.b.y1 - P.b.y0); ctx.restore(); }
  function lane(ctx, P, C, words) { H.frame(ctx, P, C, {}); K.text(ctx, words, P.b.x1 - 4, P.b.y0 + 9, C.muted, K.SMALL, 'right', true); }

  /* =====================================================================================
     1. Slide the template along the received signal: multiply sample by sample and add.
     ===================================================================================== */
  Campus.sim('t5-slide', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.3 : 0.72), seen = new Uint8Array(SHIFTS), cache = null;
    var sh = api.slider({ label: 'הזזה', min: 0, max: SHIFTS - 1, step: 1, value: 0, unit: 'דגימות', digits: 0 });
    var nz = api.toggle({ label: 'עם רעש', value: false });
    api.button('הראו את כל ההזזות', function () { seen.fill(1); });
    var out = api.readout();
    api.note('התבנית היא קוד של 31 ביטים, פלוס ומינוס 1. האות שהתקבל: 128 דגימות, ובמקום כלשהו בתוכו עותק של הקוד. בכל הזזה כופלים כל ביט בתבנית בדגימה שמתחתיו, ומחברים את 31 המכפלות.');
    api.onState(function (s) { if (s.noise != null) nz.set(!!s.noise); if (s.s != null) sh.set(s.s); });
    function data() {
      var key = nz.value ? 1 : 0;
      if (!cache || cache.key !== key) {
        var x = place(LEN, CODE_A, D_SLIDE), n = H.noise(LEN, 31), k;
        if (nz.value) for (k = 0; k < LEN; k++) x[k] += SIG_SLIDE * n[k];
        cache = { key: key, x: x, c: slide(x, CODE_A) };
      }
      return cache;
    }
    function lay() {
      var w = cv.w, h = cv.h, x0 = N ? 34 : 40, x1 = w - 14, f = h / (cv.low ? 380 : 300), cy0 = 196 * f;      /* in a low place the three rows are lower, and the sum keeps its height */
      return { w: w, h: h,
        T: H.axes({ x0: x0, y0: 8 * f, x1: x1, y1: 50 * f }, [0, LEN], [-1.6, 1.6]),
        R: H.axes({ x0: x0, y0: 58 * f, x1: x1, y1: 108 * f }, [0, LEN], [-2.6, 2.6]),
        P: H.axes({ x0: x0, y0: 116 * f, x1: x1, y1: 166 * f }, [0, LEN], [-2.6, 2.6]),
        S: H.axes({ x0: x0, y0: cy0 + 4, x1: x1, y1: h - 44 }, [0, LEN], [-14, 36]) };
    }
    var hand = api.grab(cv, [
      { color: C.you, r: 16, at: function () { var T = lay().T; return [T.X(sh.value + M / 2), (T.b.y0 + T.b.y1) / 2]; },
        set: function (x) { var T = lay().T; sh.set(H.step(T.vx(x) - M / 2, 1, 0, SHIFTS - 1)); } },
      { color: C.a, at: function () { var S = lay().S; return [S.X(sh.value + 0.5), S.Y(data().c[sh.value])]; },
        set: function (x) { var S = lay().S; sh.set(H.step(S.vx(x) - 0.5, 1, 0, SHIFTS - 1)); } }
    ], { hint: 'גררו את התבנית' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), d = data(), s = sh.value, k, pos = 0, neg = 0, prod = [];
      seen[s] = 1;
      ctx.clearRect(0, 0, g.w, g.h);
      /* the template, at its shift */
      lane(ctx, g.T, C, 'התבנית');
      band(ctx, g.T, s, s + M, C.you + '14');
      steps(ctx, g.T, CODE_A, s, C.you, 2);
      /* the received signal, with the window under the template */
      lane(ctx, g.R, C, 'האות שהתקבל');
      band(ctx, g.R, s, s + M, C.you + '14');
      steps(ctx, g.R, d.x, 0, C.a, 1.6);
      /* the products */
      lane(ctx, g.P, C, 'המכפלות');
      for (k = 0; k < M; k++) {
        var v = d.x[s + k] * CODE_A[k], P = g.P, xl = P.X(s + k) + 0.5, xr = P.X(s + k + 1) - 0.5;
        prod.push(v); if (v > 0.05) pos++; else if (v < -0.05) neg++;
        ctx.save(); ctx.fillStyle = v >= 0 ? C.c : C.d; var y0 = P.Y(0), y1 = P.Y(K.clamp(v, -2.6, 2.6)); ctx.fillRect(xl, Math.min(y0, y1), Math.max(1, xr - xl), Math.abs(y1 - y0)); ctx.restore();
      }
      /* the sum at every shift seen so far */
      var S = g.S;
      H.frame(ctx, S, C, { yt: [10, 20, 30] });
      H.ticks(ctx, S, C, N ? [0, 50, 97] : [0, 20, 40, 60, 80, 97], null, S.b.y1 - S.b.y0 < 90 ? [0, 30] : [0, 10, 20, 30], null);
      for (k = 0; k < SHIFTS; k++) if (seen[k]) {
        var c = d.c[k];
        ctx.save(); ctx.fillStyle = k === s ? C.you : C.a + 'cc'; var ya = S.Y(0), yb = S.Y(K.clamp(c, -14, 36));
        ctx.fillRect(S.X(k) + 0.5, Math.min(ya, yb), Math.max(1, S.X(k + 1) - S.X(k) - 1), Math.max(1, Math.abs(yb - ya))); ctx.restore();
      }
      K.line(ctx, S.X(s + 0.5), g.P.b.y1, S.X(s + 0.5), S.b.y0, C.you + '66', 1, [3, 3]);
      K.text(ctx, 'הסכום בכל הזזה', S.b.x1 - 4, S.b.y0 + 9, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'הזזה (דגימות)', S.b.x0 + 2, S.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var sum = d.c[s], txt = 'הזזה <b>' + s + '</b>: ' + pos + ' מכפלות חיוביות ו-' + neg + ' שליליות; הסכום: <b>' + H.ltr(sig(sum, 2)) + '</b>.';
      if (s === D_SLIDE) txt += ' <span class="c-you">השיא: התבנית יושבת בדיוק על העותק שלה, וכל 31 המכפלות חיוביות. העותק מתחיל בדגימה ' + D_SLIDE + ': זה העיכוב שלו.</span>';
      else if (!nz.value && (s + M <= D_SLIDE || s >= D_SLIDE + M)) txt += ' התבנית מול קטע שאין בו אות.';
      else if (Math.abs(s - D_SLIDE) < M) txt += ' התבנית חופפת לעותק בחלקו, אבל לא מיושרת: חיוביות ושליליות מבטלות זו את זו.';
      out.set(txt);
    });
  });

  /* =====================================================================================
     2. A code buried in noise: the longer the code, the higher the peak above the noise.
     ===================================================================================== */
  var DEG = { 31: 5, 127: 7, 1023: 10 };
  Campus.sim('t5-buried', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.15 : 0.62), seed = 3, cache = null;
    var snr = api.slider({ label: 'יחס אות לרעש', min: -25, max: 10, step: 1, value: -10, unit: 'דציבל', digits: 0 });
    var len = api.choice({ label: 'אורך הקוד', options: [{ value: 31, label: '31' }, { value: 127, label: '127' }, { value: 1023, label: '1,023' }], value: 127 });
    api.button('רעש חדש', function () { seed += 1; });
    var out = api.readout();
    api.note('יחס האות לרעש כאן נמדד בכל שבב. הקוד חוזר על עצמו בלי הפסקה, וכל ביט שלו (שבב) נשלח כפלוס או מינוס A. לכל שבב נוסף רעש בעוצמה 1. הקורלציה מחושבת על מחזור אחד של הקוד, וגובהה מוצג ביחידות של עוצמת הרעש שלה.');
    api.onState(function (s) { if (s.n != null) len.set(+s.n); if (s.snr != null) snr.set(s.snr); });
    api.keeps(function () { return seed; }, function (v) { seed = v; });
    function data() {
      var n = +len.value, key = n + ':' + snr.value + ':' + seed;
      if (cache && cache.key === key) return cache;
      var p = H.mseq(DEG[n]), a = Math.pow(10, snr.value / 20), nz = H.noise(n, 100 + seed * 7 + n), d = Math.round(n * 0.37), x = new Float64Array(n), k;
      for (k = 0; k < n; k++) x[k] = a * p[(k - d + n) % n] + nz[k];
      var c = H.xcorr(x, p, true), rt = Math.sqrt(n), cn = new Float64Array(n), best = 0, other = -1e9;
      for (k = 0; k < n; k++) { cn[k] = c[k] / rt; if (cn[k] > cn[best]) best = k; if (k !== d && cn[k] > other) other = cn[k]; }
      return (cache = { key: key, n: n, p: p, a: a, d: d, x: x, c: cn, best: best, other: other });
    }
    function lay() {
      var w = cv.w, h = cv.h, split = h * 0.42, d = data(), top = Math.max(8, d.c[d.d] + 2, d.c[d.best] + 2);
      return { w: w, h: h, T: H.axes({ x0: 34, y0: 12, x1: w - 14, y1: split - 10 }, [0, N ? 60 : 120], [-3.6, 3.6]),
        S: H.axes({ x0: 34, y0: split + 18, x1: w - 14, y1: h - 40 }, [0, d.n], [-5, top]) };
    }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var T = lay().T; return [T.X(T.xr[1] * 0.86), T.Y(data().a)]; },
      set: function (x, y) { var T = lay().T, v = T.vy(y); snr.set(v <= 0.06 ? -25 : H.step(20 * Math.log(v) / Math.LN10, 1, -25, 10)); } }], { hint: 'גררו את רמת האות' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), T = g.T, S = g.S, d = data(), k, m = T.xr[1], xs = [], ys = [], cs = [];
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, T, C, {}); H.ticks(ctx, T, C, null, null, [-3, 0, 3], null);
      for (k = 0; k < m; k++) { xs.push(k, k + 1); ys.push(d.x[k], d.x[k]); cs.push(d.a * d.p[(k - d.d + d.n) % d.n]); }
      H.poly(ctx, T, xs, ys, C.a + 'bb', 1.1);
      steps(ctx, T, cs, 0, C.you, 2, [4, 3]);
      K.line(ctx, T.b.x0, T.Y(d.a), T.b.x1, T.Y(d.a), C.you + '66', 1, [2, 4]);
      K.text(ctx, 'שבבים ' + (m === 60 ? '1 עד 60' : '1 עד 120') + ': האות (מקווקו) והרעש', T.b.x1 - 4, T.b.y0 + 10, C.muted, K.SMALL, 'right', true);
      /* the correlation over one period of the code */
      H.frame(ctx, S, C, {});
      band(ctx, { X: S.X, b: { y0: S.Y(3), y1: S.Y(-3) } }, 0, d.n, C.muted + '14');
      K.line(ctx, S.b.x0, S.Y(3), S.b.x1, S.Y(3), C.muted, 1, [4, 4]);
      var cx = [], cy = [];
      for (k = 0; k < d.n; k++) { cx.push(k); cy.push(d.c[k]); }
      H.poly(ctx, S, cx, cy, C.c, d.n > 500 ? 1 : 1.4);
      H.ticks(ctx, S, C, [0, d.n], function (v) { return fmt(v); }, [0, Math.max(5, Math.round(S.yr[1] / 5) * 5 - 5)], null);
      var found = d.best === d.d;
      if (found) { K.dot(ctx, S.X(d.d), S.Y(d.c[d.d]), 5, C.you); K.tag(ctx, 'האות', S.X(d.d) + 10, Math.max(S.b.y0 + 30, S.Y(d.c[d.d]) + 2), C.you, K.SMALL, 'left', true); }
      else { K.line(ctx, S.X(d.d), S.b.y0, S.X(d.d), S.b.y1, C.you + '88', 1, [3, 3]); K.tag(ctx, 'כאן מסתתר האות', S.X(d.d) + 8, S.b.y0 + 30, C.you, K.SMALL, 'left', true); }
      K.text(ctx, 'הקורלציה בכל הזזה (ביחידות של הרעש)', S.b.x1 - 4, S.b.y0 + 10, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'הזזה (שבבים)', S.b.x0 + 2, S.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var r = Math.pow(10, -snr.value / 10), gain = H.db(d.n);
      out.set((snr.value < 0 ? 'בכל שבב האות חלש מהרעש <b>פי ' + H.ltr(sig(r, 2)) + '</b>' : snr.value > 0 ? 'בכל שבב האות חזק מהרעש <b>פי ' + H.ltr(sig(1 / r, 2)) + '</b>' : 'בכל שבב האות שווה לרעש') +
        '. סכום של ' + fmt(d.n) + ' שבבים מוסיף <b>' + H.ltr(sig(gain, 2)) + ' דציבל</b>: השיא בגובה ' + H.ltr(sig(d.c[d.d], 2)) + ' פעמים עוצמת הרעש. ' +
        (found ? (d.c[d.d] - d.other > 1.5 ? '<span class="c-you">הוא בולט מעל כל השאר, ומקומו הוא העיכוב.</span>' : '<span class="c-you">הוא הגבוה ביותר, אבל בקושי.</span>') : '<span class="c-d">יש שיא של רעש גבוה ממנו: האות לא נמצא.</span>'));
    });
  });

  /* =====================================================================================
     3. Which template? A sine looks like itself every cycle; a code only once; two codes share one channel.
     ===================================================================================== */
  Campus.sim('t5-codes', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.15 : 0.6), seed = 9, d2 = 75, cache = null;
    var mode = api.choice({ label: 'תבנית', options: [{ value: 'sine', label: 'סינוס' }, { value: 'code', label: 'קוד' }, { value: 'two', label: 'שני קודים' }], value: 'sine' });
    var dl = api.slider({ label: 'עיכוב העותק', min: 0, max: SHIFTS - 1, step: 1, value: 40, unit: 'דגימות', digits: 0 });
    api.button('רעש חדש', function () { seed += 1; });
    var out = api.readout();
    api.note('האות שהתקבל: 128 דגימות עם רעש קטן (חצי מעוצמת התבנית), ועותק מוסתר של התבנית. לסינוס ולקוד אותה אנרגיה. במצב "שני קודים" שני משדרים שולחים בו זמנית, כל אחד בקוד שלו.');
    api.onState(function (s) { if (s.mode) mode.set(s.mode); if (s.d != null) dl.set(s.d); if (s.d2 != null) d2 = s.d2; });
    function data() {
      var key = mode.value + ':' + dl.value + ':' + d2 + ':' + seed;
      if (cache && cache.key === key) return cache;
      var tp = mode.value === 'sine' ? SINE : CODE_A, x = place(LEN, tp, dl.value), nz = H.noise(LEN, 40 + seed), k;
      if (mode.value === 'two') { var xb = place(LEN, CODE_B, d2); for (k = 0; k < LEN; k++) x[k] += xb[k]; }
      for (k = 0; k < LEN; k++) x[k] += SIG_CODES * nz[k];
      var ca = slide(x, tp), cb = mode.value === 'two' ? slide(x, CODE_B) : null;
      function arg(c) { var b = 0; for (var j = 1; j < c.length; j++) if (c[j] > c[b]) b = j; return b; }
      return (cache = { key: key, x: x, ca: ca, cb: cb, ba: arg(ca), bb: cb ? arg(cb) : -1 });
    }
    function lay() {
      var w = cv.w, h = cv.h, split = h * 0.36;
      return { w: w, h: h, R: H.axes({ x0: 34, y0: 26, x1: w - 14, y1: split - 6 }, [0, LEN], [-3.2, 3.2]),
        S: H.axes({ x0: 34, y0: split + 22, x1: w - 14, y1: h - 40 }, [0, LEN], mode.value === 'sine' ? [-34, 36] : [-14, 36]) };
    }
    function copyHandle(get, put, color, off) {
      return { color: color, r: 15, off: off, at: function () { var R = lay().R; return [R.X(get() + M / 2), R.b.y0 + 10]; },
        set: function (x) { var R = lay().R; put(H.step(R.vx(x) - M / 2, 1, 0, SHIFTS - 1)); } };
    }
    var hand = api.grab(cv, [copyHandle(function () { return dl.value; }, function (v) { dl.set(v); }, C.you),
      copyHandle(function () { return d2; }, function (v) { d2 = v; }, C.b, function () { return mode.value !== 'two'; })], { hint: 'גררו את העותק המוסתר' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), R = g.R, S = g.S, d = data(), two = mode.value === 'two', k;
      ctx.clearRect(0, 0, g.w, g.h);
      H.legendRow(ctx, two ? [[C.a, 'קורלציה עם הקוד הראשון'], [C.b, 'עם הקוד השני']] : [[C.you, 'מקום העותק'], [C.a, 'הקורלציה']], g.w - 14, 12, C);
      H.frame(ctx, R, C, {});
      band(ctx, R, dl.value, dl.value + M, C.you + '20');
      if (two) band(ctx, R, d2, d2 + M, C.b + '20');
      steps(ctx, R, d.x, 0, C.muted, 1.3);
      K.text(ctx, 'האות שהתקבל', R.b.x0 + 4, R.b.y1 - 8, C.muted, K.SMALL, 'left', true);
      H.frame(ctx, S, C, { yt: [10, 20, 30] });
      H.ticks(ctx, S, C, N ? [0, 50, 97] : [0, 20, 40, 60, 80, 97], null, S.b.y1 - S.b.y0 < 90 ? [0, 30] : [0, 10, 20, 30], null);
      K.line(ctx, S.X(dl.value), S.b.y0, S.X(dl.value), S.b.y1, C.you, 1.2, [4, 3]);
      if (two) K.line(ctx, S.X(d2), S.b.y0, S.X(d2), S.b.y1, C.b, 1.2, [4, 3]);
      var xs = []; for (k = 0; k < SHIFTS; k++) xs.push(k);
      H.poly(ctx, S, xs, Array.from(d.ca), C.a, 2);
      if (two) H.poly(ctx, S, xs, Array.from(d.cb), C.b, 2);
      K.text(ctx, 'הזזה (דגימות)', S.b.x0 + 2, S.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var txt;
      if (mode.value === 'sine') {
        var miss = d.ba - dl.value;
        txt = 'לסינוס יש שיא <b>בכל מחזור</b>, כל ' + SINE_P + ' דגימות, והשכנים של השיא הנכון כמעט בגובהו (24 מול 30, בלי רעש). ' +
          (miss ? '<span class="c-d">הפעם השיא הגבוה ביותר נמצא בהזזה ' + d.ba + ', לא ב-' + dl.value + ': טעות של ' + Math.abs(miss) + ' דגימות.</span>' : 'הפעם השיא הגבוה ביותר במקום הנכון, ' + dl.value + ', אבל רעש קצת אחר יכול להזיז אותו במחזור שלם. נסו "רעש חדש".');
      } else if (mode.value === 'code') {
        txt = 'לקוד יש <b>שיא אחד</b>, בהזזה ' + d.ba + ', והכול סביבו נמוך: בלי רעש, לכל היותר 4 מתוך 31. הקוד דומה רק לעצמו, ורק כשהוא מיושר.';
      } else {
        txt = 'שני משדרים, באותו אות ובאותו זמן. הקורלציה עם הקוד הראשון מוצאת אותו בהזזה <b>' + d.ba + '</b>, ועם השני בהזזה <b>' + d.bb + '</b>. ' +
          'כל קוד כמעט לא דומה לשני (לכל היותר 9 מתוך 31), ולכן הם לא מפריעים זה לזה.';
      }
      out.set(txt);
    });
  });

  /* =====================================================================================
     Glossary visual
     ===================================================================================== */
  Campus.gloss('g-corr', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55), x = place(LEN, CODE_A, 60), c = slide(x, CODE_A);
    var sh = api.slider({ label: 'הזזה', min: 0, max: SHIFTS - 1, step: 1, value: 30, digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, T = H.axes({ x0: 10, y0: 6, x1: w - 10, y1: h * 0.2 }, [0, LEN], [-1.6, 1.6]),
        R = H.axes({ x0: 10, y0: h * 0.24, x1: w - 10, y1: h * 0.44 }, [0, LEN], [-1.6, 1.6]), S = H.axes({ x0: 10, y0: h * 0.52, x1: w - 10, y1: h - 8 }, [0, LEN], [-8, 34]), k, xs = [];
      ctx.clearRect(0, 0, w, h); H.frame(ctx, T, C, {}); H.frame(ctx, R, C, {}); H.frame(ctx, S, C, {});
      steps(ctx, T, CODE_A, sh.value, C.you, 1.6); steps(ctx, R, x, 0, C.a, 1.4);
      for (k = 0; k < SHIFTS; k++) xs.push(k);
      H.poly(ctx, S, xs, Array.from(c), C.c, 1.8);
      K.dot(ctx, S.X(sh.value), S.Y(c[sh.value]), 5, C.you);
    });
  });
})();
