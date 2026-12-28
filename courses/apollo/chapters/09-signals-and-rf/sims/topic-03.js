/* Chapter 9, topic 3: noise, signal-to-noise ratio, decibels, bit errors, and why digital survives a long road. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH09, sig = H.sig, fmt = H.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var AMP_NOISE = 1.0;          // V rms at the output of the x10 amplifier in t3-noise: its own noise (0.1 V referred to the input)
  var HOP_SIGMA = 0.3;          // V, noise added on each hop of t3-relay, for bits of +-1 V (7.4 dB per hop)
  var GPS_SNR = -19;            // dB, GPS L1 C/A signal against the noise in a 2 MHz receiver band [f28]
  var BER_1E6 = 10.5;           // dB, Eb/N0 that BPSK needs for one error in a million bits [f23]

  /* =====================================================================================
     1. Noise: random values in a bell shape, and the ratio of the powers.
     ===================================================================================== */
  Campus.sim('t3-noise', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.8 : 0.46), seed = 7, M = 400;
    var sg = api.slider({ label: 'עוצמת הרעש', min: 0.05, max: 1, step: 0.05, value: 0.3, unit: 'וולט', digits: 2 });
    var amp = api.toggle({ label: 'מגבר פי 10', value: false });
    api.button('רעש חדש', function () { seed += 1; });
    var out = api.readout();
    api.note('האות: סינוס של 1 וולט. עוצמת הרעש היא סטיית התקן שלו: כשני שלישים מהערכים נמצאים בין מינוס לפלוס הערך הזה. ההספקים מחושבים לנגד של אום אחד, ולכן הם בוואט.');
    api.onState(function (s) { if (s.s != null) sg.set(s.s); if (s.amp != null) amp.set(s.amp); });
    function lay() {
      var w = cv.w, h = cv.h, g = amp.value ? 10 : 1, top = 3.6 * g, xs = N ? 0.7 : 0.74;
      return { w: w, h: h, g: g, P: H.axes({ x0: 40, y0: 14, x1: w * xs, y1: h - 30 }, [0, 1], [-top, top]),
        Q: H.axes({ x0: w * xs + 14, y0: 14, x1: w - 12, y1: h - 30 }, [0, 1], [-top, top]) };
    }
    var hand = api.grab(cv, [{ color: C.d, r: 14, at: function () { var g = lay(); return [(g.Q.b.x0 + g.Q.b.x1) / 2, g.Q.Y(sg.value * g.g)]; },
      set: function (x, y) { var g = lay(); sg.set(H.step(g.Q.vy(y) / g.g, 0.05, 0.05, 1)); } }], { hint: 'גררו את קצה הפעמון' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), P = g.P, Q = g.Q, s = sg.value, G = g.g, nz = H.noise(M, seed), nz2 = H.noise(M, seed + 99), k, xs = [], ys = [];
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, P, C, {}); H.frame(ctx, Q, C, {});
      var yt = G > 1 ? [-30, 0, 30] : [-3, 0, 3];
      H.ticks(ctx, P, C, null, null, yt, null);
      for (k = 0; k < M; k++) {
        var x = k / (M - 1), on = G * Math.sin(2 * Math.PI * 4 * x);
        xs.push(x); ys.push(on + G * s * nz[k] + (G > 1 ? AMP_NOISE * nz2[k] : 0));     // the amplifier's own noise is added after the gain
      }
      H.curve(ctx, P, function (x) { return G * Math.sin(2 * Math.PI * 4 * x); }, 0, 1, 300, C.a + '88', 1.5, [4, 3]);
      H.poly(ctx, P, xs, ys, C.a, 1.4);
      /* histogram of the noise alone, on the same vertical scale */
      var sd = Math.sqrt(G * G * s * s + (G > 1 ? AMP_NOISE * AMP_NOISE : 0)), B = 31, lo = -3.6 * G, bw = 2 * 3.6 * G / B, cnt = new Array(B).fill(0), mx = 0;
      for (k = 0; k < M; k++) { var v = ys[k] - G * Math.sin(2 * Math.PI * 4 * xs[k]), bi = Math.floor((v - lo) / bw); if (bi >= 0 && bi < B) cnt[bi]++; }
      cnt.forEach(function (c) { mx = Math.max(mx, c); });
      var wq = Q.b.x1 - Q.b.x0 - 6, peak = M * bw / (sd * Math.sqrt(2 * Math.PI)), sc = wq / Math.max(mx, peak);
      ctx.save(); ctx.fillStyle = C.d + '55';
      cnt.forEach(function (c, i) { var y0 = Q.Y(lo + (i + 1) * bw), y1 = Q.Y(lo + i * bw); ctx.fillRect(Q.b.x0, y0, c * sc, y1 - y0 - 0.5); });
      ctx.restore();
      H.curve(ctx, { X: function (v) { return Q.b.x0 + M * bw / (sd * Math.sqrt(2 * Math.PI)) * Math.exp(-v * v / (2 * sd * sd)) * sc; }, Y: Q.Y, b: Q.b },
        function (v) { return v; }, -3.6 * G, 3.6 * G, 120, C.d, 1.8);
      [1, -1].forEach(function (sgn) { K.line(ctx, Q.b.x0, Q.Y(sgn * s * G), Q.b.x1, Q.Y(sgn * s * G), C.d, 1.2, [4, 3]); });
      K.tag(ctx, 'הרעש', (Q.b.x0 + Q.b.x1) / 2, Q.b.y0 + 12, C.d, K.SMALL, 'center', true);     // on top: the corner below is the drag hint's
      K.text(ctx, G > 1 ? 'וולט, אחרי המגבר' : 'וולט', P.b.x0 + 4, P.b.y1 + 14, C.muted, K.SMALL, 'left', true);
      hand.paint(ctx);
      var ps = G * G / 2, pn = G * G * s * s + (G > 1 ? AMP_NOISE * AMP_NOISE : 0), r = ps / pn;
      out.set('הספק האות: <b>' + sig(ps, 3) + ' וואט</b>. הספק הרעש: <span class="c-d">' + sig(pn, 2) + ' וואט</span>. ' +
        'יחס אות לרעש: <b>פי ' + sig(r, 2) + '</b>.' + (G > 1 ? ' המגבר הגביר את האות ואת הרעש פי 100 בהספק, והוסיף רעש משלו: היחס לא השתפר, אלא ירד מעט.' : ''));
    });
  });

  /* =====================================================================================
     2. Decibels: count the zeros. +10 dB is x10, +3 dB is x2, and multiplying becomes adding.
     ===================================================================================== */
  var DB_F = [1, 1.26, 1.6, 2, 2.5, 3.2, 4, 5, 6.3, 8];             // the ratio for 0..9 dB, rounded as engineers remember it
  function ratioWords(d) {                                            // d: whole dB -> "פי 2,000" or "חלקי 200"
    var r = Math.pow(10, d / 10);
    return r >= 1 ? 'פי ' + sig(r, 2) : 'חלקי ' + sig(1 / r, 2);
  }
  function dbRuler(api, cv, dbGet, o) {
    var C = api.colors, LO = -30, HI = 60;
    function lay() { var w = cv.w, h = cv.h, x0 = 22, x1 = w - 22; return { w: w, h: h, x0: x0, x1: x1, y: o.y ? o.y(h) : h * 0.5, X: function (d) { return x0 + (d - LO) / (HI - LO) * (x1 - x0); } }; }
    function draw() {
      var ctx = cv.ctx, g = lay(), d = dbGet(), k, y = g.y, step = g.w < 520 ? 20 : 10;
      K.line(ctx, g.x0, y, g.x1, y, C.muted, 2);
      for (k = LO; k <= HI; k += 10) {
        var x = g.X(k); K.line(ctx, x, y - 8, x, y + 8, C.muted, 1.5);
        if (((k - LO) % step === 0 || k === 0) && !(k === -10 && g.w < 300)) {        // on a short ruler 1/10 would touch the 1 beside it
          K.text(ctx, String(k), x, y + 20, C.c, K.NUMS);
          K.text(ctx, k >= 0 ? (k ? H.pow10(k / 10) : '1') : '1/' + H.pow10(-k / 10), x, y - 20, C.a, K.NUMS);
        }
      }
      for (k = LO; k < HI; k += 10) [3, 6].forEach(function (s) { K.line(ctx, g.X(k + s), y - 4, g.X(k + s), y + 4, C.muted + 'aa', 1); });
      /* the decomposition: a jump of whole tens, then the remainder */
      var tens = Math.floor(d / 10) * 10, rem = d - tens, ay = y - (o.arrowUp || 40);
      if (tens !== 0) K.arrow(ctx, g.X(0), ay, g.X(tens), ay, C.e, 2.2);
      if (rem) K.arrow(ctx, g.X(tens), ay, g.X(d), ay, C.b, 2.2);
      K.dot(ctx, g.X(0), y, 3.5, C.muted);
      K.dot(ctx, g.X(d), y, 7, C.you);
      return g;
    }
    return { draw: draw, lay: lay, LO: LO, HI: HI };
  }
  Campus.sim('t3-db', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.62 : 0.34);
    var db = api.slider({ label: 'דציבל', min: -30, max: 60, step: 1, value: 20, digits: 0 });
    var out = api.readout();
    api.note('הסרגל לוגריתמי: כל שנתה גדולה היא פי 10, והמרחקים שווים. מעל הסרגל, בכחול: היחס. מתחת, בירוק: אותו יחס בדציבלים.');
    api.onState(function (s) { if (s.db != null) db.set(s.db); });
    var R = dbRuler(api, cv, function () { return db.value; }, { y: function (h) { return h * 0.62; }, arrowUp: N ? 40 : 44 });
    var hand = api.grab(cv, [{ color: C.you, at: function () { var g = R.lay(); return [g.X(db.value), g.y]; },
      set: function (x) { var g = R.lay(); db.set(K.clamp(Math.round(R.LO + (x - g.x0) / (g.x1 - g.x0) * (R.HI - R.LO)), R.LO, R.HI)); } }], { hint: 'גררו את הסמן' });
    api.onDraw(function () {
      var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h);
      var g = R.draw(), d = db.value;
      [[GPS_SNR, 'GPS מול הרעש'], [BER_1E6, 'שגיאה במיליון']].forEach(function (m, i) {
        var x = g.X(m[0]); K.line(ctx, x, g.y + 30, x, g.y + 40, C.d, 1.5);
        K.text(ctx, m[1], x, g.y + 50 + (N ? 0 : 0), C.d, K.SMALL, 'center', true);
      });
      hand.paint(ctx);
      var tens = Math.floor(d / 10) * 10, rem = d - tens;
      var parts = tens && rem ? H.ltr(tens + ' + ' + rem) + ': <span class="c-e">' + ratioWords(tens) + '</span> כפול <span class="c-b">פי ' + DB_F[rem] + '</span> = ' : '';
      out.set('<b>' + H.ltr(String(d)) + ' דציבל</b> = ' + parts + '<b>' + (d ? ratioWords(d) : 'פי 1, בלי שינוי') + '</b>. ' +
        (rem ? 'חיבור דציבלים הוא כפל של יחסים.' : d ? 'כל 10 דציבל הם עוד אפס: ' + (d > 0 ? 'פי 10' : 'חלקי 10') + ', ' + Math.abs(d / 10) + (Math.abs(d) === 10 ? ' פעם.' : ' פעמים.') : ''));
    });
  });

  /* =====================================================================================
     3. Bit errors: a threshold, noise that crosses it, and a steep curve.
     ===================================================================================== */
  Campus.sim('t3-ber', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.1 : 0.56), seed = 3, NB = N ? 24 : 40, SPB = 8, MC = 100000, mc = null;
    var snr = api.slider({ label: 'יחס אות לרעש', min: 0, max: 14, step: 0.5, value: 7, unit: 'דציבל', digits: 1 });
    api.button('שלחו שוב', function () { seed += 1; mc = null; });
    var out = api.readout();
    api.note('ביטים של פלוס וולט אחד (1) ומינוס וולט אחד (0). המקלט מודד את האות באמצע כל ביט, במקום שבו מופיעה הנקודה, ומחליט לפי הסימן. יחס האות לרעש כאן הוא לכל ביט, Eb/N0, כמו בעקומות של מערכות אמיתיות.');
    api.onState(function (s) { if (s.snr != null) snr.set(s.snr); });
    api.keeps(function () { return seed; }, function (v) { seed = v; mc = null; });
    function sd() { return 1 / Math.sqrt(2 * H.undb(snr.value)); }               // V, noise spread that gives BPSK's error rate
    function lay() {
      var w = cv.w, h = cv.h, split = h * (N ? 0.42 : 0.44);
      return { w: w, h: h, T: H.axes({ x0: 14, y0: 10, x1: w - 14, y1: split }, [0, NB], [-3.2, 3.2]),
        B: H.axes({ x0: N ? 52 : 60, y0: split + 26, x1: w - 14, y1: h - 30 }, [0, 14], [1e-9, 1], { logy: true }) };
    }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var B = lay().B; return [B.X(snr.value), B.Y(Math.max(1e-9, H.berBpsk(snr.value)))]; },
      set: function (x, y) { var B = lay().B; snr.set(H.step(api.nearest(function (d) { return [B.X(d), B.Y(Math.max(1e-9, H.berBpsk(d)))]; }, 0, 14, 140, x, y), 0.5, 0, 14)); } }], { hint: 'גררו את הנקודה על העקומה' });
    function monte() {
      if (mc && mc.snr === snr.value && mc.seed === seed) return mc.err;
      var r = H.rng(seed * 7919 + 1), s = sd(), e = 0, k;
      for (k = 0; k < MC; k++) if (1 + s * H.gauss(r) < 0) e++;                  // one polarity is enough: the noise is symmetric
      mc = { snr: snr.value, seed: seed, err: e }; return e;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), T = g.T, B = g.B, s = sd(), r = H.rng(seed), k, j, errs = 0;
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, T, C, {});
      K.line(ctx, T.b.x0, T.Y(0), T.b.x1, T.Y(0), C.you, 1.5, [6, 4]);
      var bitsArr = [], xs = [], ys = [];
      for (k = 0; k < NB; k++) bitsArr.push(r() < 0.5 ? -1 : 1);
      for (k = 0; k < NB; k++) for (j = 0; j < SPB; j++) { xs.push(k + (j + 0.5) / SPB); ys.push(bitsArr[k] + s * H.gauss(r)); }
      bitsArr.forEach(function (b, k) { K.line(ctx, T.X(k), T.Y(b), T.X(k + 1), T.Y(b), C.muted + '88', 2); });
      H.poly(ctx, T, xs, ys, C.a, 1.3);
      for (k = 0; k < NB; k++) {
        var v = ys[k * SPB + SPB / 2], bad = (v < 0) !== (bitsArr[k] < 0), x = T.X(xs[k * SPB + SPB / 2]), y = T.Y(K.clamp(v, -3.2, 3.2));
        if (bad) { errs++; ctx.save(); ctx.fillStyle = C.d + '33'; ctx.fillRect(T.X(k), T.b.y0, T.X(k + 1) - T.X(k), T.b.y1 - T.b.y0); ctx.restore(); }
        K.dot(ctx, x, y, 3.4, bad ? C.d : C.you);
      }
      K.tag(ctx, 'סף ההחלטה', T.b.x1 - 6, T.Y(0) - 12, C.you, K.SMALL, 'right', true);
      /* the error-rate curve */
      H.frame(ctx, B, C, { xt: [2, 4, 6, 8, 10, 12], yt: [1e-8, 1e-6, 1e-4, 1e-2] });
      H.ticks(ctx, B, C, [0, 2, 4, 6, 8, 10, 12, 14], null, [1, 1e-2, 1e-4, 1e-6, 1e-8], function (v) { return v === 1 ? '1' : H.pow10(Math.round(Math.log(v) / Math.LN10)); });
      H.curve(ctx, B, function (d) { return Math.max(1e-12, H.berBpsk(d)); }, 0, 14, 200, C.d, 2.5);
      K.text(ctx, 'קצב שגיאות', B.b.x1 - 4, B.b.y0 + 12, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'דציבל', B.b.x0 + 4, B.b.y1 + 24, C.muted, K.SMALL, 'left', true);
      var p = H.berBpsk(snr.value), px = B.X(snr.value), py = B.Y(Math.max(1e-9, p));
      K.line(ctx, B.b.x0, py, px, py, C.you + '88', 1, [3, 3]);
      K.dot(ctx, px, py, 6, C.you);
      hand.paint(ctx);
      var e = monte();
      out.set('יחס אות לרעש <b>' + sig(snr.value, 3) + ' דציבל</b>: בערך <span class="c-d">' + (p > 0.01 ? 'שגיאה ב-' + sig(1 / p, 2) + ' ביטים' : 'שגיאה אחת בכל ' + sig(1 / p, 2) + ' ביטים') + '</span> (' + H.ltr(H.sci(p)) + '). ' +
        'על המסך: ' + errs + ' מתוך ' + NB + '. בניסוי של ' + fmt(MC) + ' ביטים: <b>' + fmt(e) + '</b> שגיאות.' + (e === 0 ? ' השגיאות נדירות מכדי להופיע במדגם כזה.' : ''));
    });
  });

  /* =====================================================================================
     4. Relays: an analog chain adds the noise of every hop, a digital chain rebuilds the bits at each one.
     ===================================================================================== */
  Campus.sim('t3-relay', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.95 : 0.52), seed = 11, NB = N ? 16 : 24, SPB = 8, MAXH = 10;
    var hops = api.slider({ label: 'מספר תחנות', min: 1, max: MAXH, step: 1, value: 1, digits: 0 });
    api.button('שלחו שוב', function () { seed += 1; });
    var out = api.readout();
    api.note('בכל קטע בדרך נוסף רעש באותה עוצמה, 0.3 וולט לעומת ביטים של וולט אחד. הממסר האנלוגי מגביר הכול ושולח הלאה; הממסר הדיגיטלי מחליט מה היה כל ביט ושולח אותו מחדש, נקי.');
    api.onState(function (s) { if (s.n != null) hops.set(s.n); });
    function lay() {
      var w = cv.w, h = cv.h, top = N ? 62 : 58, rowH = (h - top - 16) / 2;
      return { w: w, h: h, top: top, rx0: 34, rx1: w - 34,
        A: H.axes({ x0: 14, y0: top + 18, x1: w - 14, y1: top + rowH - 6 }, [0, NB], [-3, 3]),
        D: H.axes({ x0: 14, y0: top + rowH + 20, x1: w - 14, y1: h - 12 }, [0, NB], [-3, 3]) };
    }
    function relayX(g, i) { return g.rx0 + (g.rx1 - g.rx0) * i / MAXH; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var g = lay(); return [relayX(g, hops.value), 28]; },
      set: function (x) { var g = lay(); hops.set(K.clamp(Math.round((x - g.rx0) / (g.rx1 - g.rx0) * MAXH), 1, MAXH)); } }], { hint: 'גררו את התחנה האחרונה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), n = hops.value, r = H.rng(seed), k, j;
      ctx.clearRect(0, 0, g.w, g.h);
      /* the chain: a sender, n relay stations, a receiver */
      K.line(ctx, g.rx0, 28, relayX(g, n), 28, C.muted, 1.5, [4, 4]);
      for (k = 0; k <= n; k++) { var x = relayX(g, k); if (k === 0) K.dot(ctx, x, 28, 7, C.c); else { ctx.save(); ctx.fillStyle = C.you; ctx.fillRect(x - 6, 22, 12, 12); ctx.restore(); } }
      if (relayX(g, n) - g.rx0 < 76) {           // close together (one hop on a phone): the labels lean away from each other
        K.text(ctx, 'משדר', g.rx0 + 8, 48, C.c, K.SMALL, 'right', true);
        K.text(ctx, 'המקלט', relayX(g, n) - 8, 48, C.you, K.SMALL, 'left', true);
      } else {
        K.text(ctx, 'משדר', g.rx0, 48, C.c, K.SMALL, 'center', true);
        K.text(ctx, 'המקלט', relayX(g, n), 48, C.you, K.SMALL, 'center', true);
      }
      var bitsArr = []; for (k = 0; k < NB; k++) bitsArr.push(r() < 0.5 ? -1 : 1);
      var pHop = H.Q(1 / HOP_SIGMA), sA = HOP_SIGMA * Math.sqrt(n);
      [g.A, g.D].forEach(function (P) { H.frame(ctx, P, C, {}); bitsArr.forEach(function (b, k) { K.line(ctx, P.X(k), P.Y(b), P.X(k + 1), P.Y(b), C.muted + '66', 2); }); });
      /* analog: the noise of n hops adds up */
      var xs = [], ya = [], yd = [];
      for (k = 0; k < NB; k++) for (j = 0; j < SPB; j++) { xs.push(k + (j + 0.5) / SPB); ya.push(bitsArr[k] + sA * H.gauss(r)); }
      H.poly(ctx, g.A, xs, ya, C.a, 1.3);
      /* digital: one hop of noise on a rebuilt signal; a bit is wrong only if some hop flipped it */
      var wrong = [];
      for (k = 0; k < NB; k++) { var flips = 0; for (j = 0; j < n; j++) if (r() < pHop) flips++; wrong.push(flips % 2 === 1); }
      for (k = 0; k < NB; k++) for (j = 0; j < SPB; j++) yd.push((wrong[k] ? -bitsArr[k] : bitsArr[k]) + HOP_SIGMA * H.gauss(r));
      H.poly(ctx, g.D, xs, yd, C.c, 1.3);
      wrong.forEach(function (w, k) { if (w) { ctx.save(); ctx.fillStyle = C.d + '44'; ctx.fillRect(g.D.X(k), g.D.b.y0, g.D.X(k + 1) - g.D.X(k), g.D.b.y1 - g.D.b.y0); ctx.restore(); } });
      K.tag(ctx, 'ממסרים אנלוגיים', g.A.b.x1 - 6, g.A.b.y0 + 10, C.a, K.SMALL, 'right', true);
      K.tag(ctx, 'ממסרים דיגיטליים', g.D.b.x1 - 6, g.D.b.y0 + 10, C.c, K.SMALL, 'right', true);
      hand.paint(ctx);
      var berA = H.Q(1 / sA), berD = (1 - Math.pow(1 - 2 * pHop, n)) / 2;
      out.set(n === 1 ? 'אחרי <b>קטע אחד</b> שתי השרשראות זהות: במקלט, שגיאה אחת בכל ' + sig(1 / berA, 2) + ' ביטים. הוסיפו תחנות.' :
        'אחרי <b>' + n + ' קטעים</b>: בשרשרת האנלוגית הרעש גדל פי ' + sig(Math.sqrt(n), 2) + ', ובמקלט <span class="c-a">שגיאה אחת בכל ' + sig(1 / berA, 2) + ' ביטים</span>. ' +
        'בשרשרת הדיגיטלית כל ממסר מתחיל מחדש, והשגיאות רק מצטברות: <span class="c-c">שגיאה אחת בכל ' + sig(1 / berD, 2) + ' ביטים</span>.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-db', function (host, api) {
    var C = api.colors, cv = api.canvas(0.56);          // room under the numbers for the drag hint
    var db = api.slider({ label: 'דציבל', min: -30, max: 60, step: 1, value: 33, digits: 0 });
    var R = dbRuler(api, cv, function () { return db.value; }, { y: function (h) { return h * 0.5; }, arrowUp: 36 });
    var hand = api.grab(cv, [{ color: C.you, at: function () { var g = R.lay(); return [g.X(db.value), g.y]; },
      set: function (x) { var g = R.lay(); db.set(K.clamp(Math.round(R.LO + (x - g.x0) / (g.x1 - g.x0) * (R.HI - R.LO)), R.LO, R.HI)); } }], { hint: 'גררו את הסמן' });
    api.onDraw(function () { cv.ctx.clearRect(0, 0, cv.w, cv.h); R.draw(); K.text(cv.ctx, db.value + ' dB = ' + (db.value >= 0 ? '×' : '÷') + sig(Math.pow(10, Math.abs(db.value) / 10), 2), cv.w / 2, 14, C.text, K.NUMS); hand.paint(cv.ctx); });
  });
  Campus.gloss('g-ber', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var snr = api.slider({ label: 'דציבל', min: 0, max: 13, step: 0.5, value: 7, digits: 1 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, B = H.axes({ x0: 46, y0: 12, x1: w - 12, y1: h - 26 }, [0, 13], [1e-9, 1], { logy: true }), p = H.berBpsk(snr.value);
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, B, C, { yt: [1e-8, 1e-6, 1e-4, 1e-2] });
      H.ticks(ctx, B, C, [0, 4, 8, 12], null, [1, 1e-3, 1e-6, 1e-9], function (v) { return v === 1 ? '1' : H.pow10(Math.round(Math.log(v) / Math.LN10)); });
      H.curve(ctx, B, function (d) { return Math.max(1e-12, H.berBpsk(d)); }, 0, 13, 160, C.d, 2.5);
      var px = B.X(snr.value), py = B.Y(Math.max(1e-9, p)), up = Math.max(0, py + 15 - B.b.y1);
      K.dot(ctx, px, py, 6, C.you);
      /* the number stands over the curve; near the right end there is room only under it */
      if (px + 76 < w) K.text(ctx, H.sci(p), px + 10, py - 12, C.you, K.NUMS, 'left'); else K.text(ctx, H.sci(p), px - 12 - up, py + 6 - up, C.you, K.NUMS, 'right');
    });
  });
})();
