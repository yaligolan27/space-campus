/* Chapter 13, topic 4: the link budget. Inverse square, the budget in dB, data per pass and per day. Uses 00-shared.js (window.CH13). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH13, fmt = K.fmt;
  var U = H.UNO;                                     // the worked example of the UNOOSA lecture [f37]
  var D0 = 500;                                      // km, reference distance of t4-spread (the satellite overhead at 500 km)
  var KT_DBM = H.BOLTZ + 30;                         // Boltzmann's constant in dBm per kelvin per hertz: -198.6
  var EXTRA = 3;                                     // dB, "other losses" toggle of t4-budget (pointing, polarisation, atmosphere): an illustration
  var PROD = 6.4e12;                                 // bit per day one Sentinel-2 records, about 1.6 TB/day for both satellites [f8]
  var MK = [0, 5, 10, 15, 20, 25, 30];               // minimum elevation, deg (rows of the tables)
  /* Contact with a sun-synchronous satellite at 786 km by station latitude 0, 5, ..., 90 deg (columns) and minimum elevation (rows):
     passes per day and minutes per day, averaged over 20 days and six station longitudes [f12, calc.py, masktab.py]. */
  var TAB_P = [[4.43, 4.45, 4.51, 4.6, 4.74, 4.93, 5.22, 5.6, 6.04, 6.73, 7.77, 10.22, 10.62, 11.26, 12.72, 14.35, 14.35, 14.35, 14.35],
    [3.68, 3.68, 3.75, 3.82, 3.92, 4.1, 4.31, 4.6, 4.95, 5.46, 6.17, 7.32, 9.81, 10.21, 10.92, 12.74, 14.35, 14.35, 14.35],
    [3.06, 3.08, 3.1, 3.18, 3.26, 3.4, 3.57, 3.79, 4.1, 4.49, 5.02, 5.81, 7.16, 9.42, 9.88, 10.75, 14.35, 14.35, 14.35],
    [2.56, 2.57, 2.58, 2.64, 2.73, 2.85, 2.98, 3.19, 3.39, 3.73, 4.18, 4.75, 5.69, 7.67, 9.09, 9.63, 10.91, 14.35, 14.35],
    [2.17, 2.18, 2.18, 2.24, 2.31, 2.4, 2.52, 2.68, 2.89, 3.12, 3.48, 3.98, 4.68, 5.92, 8.52, 8.8, 9.52, 12.74, 14.35],
    [1.82, 1.85, 1.88, 1.91, 1.94, 2.02, 2.12, 2.26, 2.43, 2.63, 2.93, 3.33, 3.92, 4.85, 7.31, 8.18, 8.53, 9.81, 14.35],
    [1.56, 1.58, 1.58, 1.63, 1.67, 1.73, 1.82, 1.92, 2.07, 2.26, 2.49, 2.82, 3.32, 4.07, 5.58, 7.67, 7.78, 8.18, 14.35]];
  var TAB_M = [[52.4, 52.7, 53.3, 54.4, 56.1, 58.4, 61.6, 65.6, 71.0, 78.3, 89.1, 110.0, 127.8, 142.0, 159.4, 185.8, 198.2, 204.7, 206.7],
    [36.1, 36.2, 36.7, 37.5, 38.6, 40.2, 42.2, 44.9, 48.4, 53.1, 59.6, 69.3, 89.1, 104.1, 116.1, 131.9, 155.6, 164.8, 167.5],
    [25.0, 25.1, 25.4, 26.0, 26.7, 27.7, 29.1, 30.9, 33.3, 36.4, 40.6, 46.6, 56.1, 75.1, 86.5, 96.0, 114.5, 130.4, 134.2],
    [17.5, 17.5, 17.8, 18.2, 18.7, 19.4, 20.4, 21.6, 23.2, 25.3, 28.2, 32.1, 38.0, 49.1, 64.8, 72.5, 79.9, 100.0, 105.8],
    [12.4, 12.5, 12.6, 12.9, 13.2, 13.8, 14.5, 15.3, 16.4, 17.9, 19.9, 22.6, 26.6, 33.1, 48.1, 55.8, 59.7, 67.9, 81.1],
    [8.9, 9.0, 9.1, 9.3, 9.5, 9.9, 10.4, 11.0, 11.8, 12.8, 14.2, 16.1, 18.9, 23.2, 32.7, 43.4, 45.9, 46.1, 58.4],
    [6.5, 6.5, 6.6, 6.7, 6.9, 7.2, 7.5, 8.0, 8.6, 9.3, 10.3, 11.7, 13.6, 16.6, 22.4, 33.9, 35.9, 32.4, 34.5]];
  function look(tab, lat, mask) {
    var a = K.clamp(Math.abs(lat), 0, 90) / 5, i = Math.min(17, Math.floor(a)), f = a - i;
    var b = K.clamp(mask, 0, 30) / 5, j = Math.min(5, Math.floor(b)), g = b - j;
    function row(r) { return tab[r][i] * (1 - f) + tab[r][i + 1] * f; }
    return row(j) * (1 - g) + row(j + 1) * g;
  }
  function ltr(s) { return '<bdi dir="ltr">' + s + '</bdi>'; }
  /* a rate from a log slider, kept to two significant digits so that 560 Mbit/s reads 560 */
  function nice(v) { var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10) - 1); return Math.round(v / p) * p; }

  /* The example link: satellite at 500 km, transmitter 20 dBm, cable -1 dB, satellite antenna 4 dBi, dish at 50%, 135 K, BPSK needs 9.6 dB [f37].
     o = { el (deg), D (m), rate (bit/s), f (Hz), extra (dB) }. Levels in dBm. */
  function budget(o) {
    var range = K.range(U.h, K.lam(U.h, o.el)), L = H.fspl(range, o.f), G = H.gainDb(o.D, o.f, U.etaRx);
    var eirp = U.ptDbm + U.cable + U.gt, C = eirp - L - o.extra + G, n0 = KT_DBM + H.db(U.tsys), N = n0 + H.db(o.rate), req = N + U.ebn0Req;
    return { range: range, L: L, G: G, eirp: eirp, C: C, n0: n0, N: N, req: req, ebn0: C - N, cn0: C - n0, margin: C - req };
  }

  /* =====================================================================================
     1. The same energy over a growing sphere: inverse square and 6 dB per doubling
     ===================================================================================== */
  Campus.sim('t4-spread', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.52);
    var ds = api.slider({ label: 'מרחק', min: 300, max: 3000, step: 10, value: 1000, unit: 'ק"מ', digits: 0, format: function (v) { return fmt(v, 0); } });
    var out = api.readout();
    api.note('כל משבצת היא השטח שהאלומה מכסה ב-500 ק"מ. הגרף הוא הפסד המרחב החופשי בתדר 2.25 ג\'יגה-הרץ, תחום S, כמו בדוגמה של תקציב הקישור בהמשך.');
    api.onState(function (s) { if (s.d != null) ds.set(s.d); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520, sh = nar ? h * 0.52 : h * 0.6;
      if (cv.low) return { x0: 14, x1: w * 0.5, ym: h * 0.52, sh: h * 0.94, cx: w * 0.6, cy: 34, cw: w * 0.4 - 18, ch: h - 80, nar: true };
      return { x0: 34, x1: w - (nar ? 46 : 70), ym: 12 + sh / 2, sh: sh, cx: nar ? 48 : 70, cy: sh + (nar ? 46 : 40), cw: w - (nar ? 62 : 96), ch: h - sh - (nar ? 86 : 76), nar: nar };
    }
    function X(L, d) { return L.x0 + 20 + (d / 3000) * (L.x1 - L.x0 - 20); }
    function half(L, d) { return d / 3000 * L.sh * 0.36; }
    function chartOf(L) { return { x0: 300, x1: 3000, y0: 145, y1: 172 }; }
    function cX(L, d) { var o = chartOf(L); return L.cx + (d - o.x0) / (o.x1 - o.x0) * L.cw; }
    function cY(L, v) { var o = chartOf(L); return L.cy + L.ch - (v - o.y0) / (o.y1 - o.y0) * L.ch; }
    var F = 2.25e9;
    var hand = api.grab(cv, [
      { r: 24, at: function () { var L = lay(); return [X(L, ds.value), L.ym]; },
        set: function (x) { var L = lay(); ds.set(Math.round(K.clamp((x - L.x0 - 20) / (L.x1 - L.x0 - 20) * 3000, 300, 3000) / 10) * 10); } },
      { r: 20, color: C.b, at: function () { var L = lay(); return [cX(L, ds.value), cY(L, H.fspl(ds.value, F))]; },
        set: function (x) { var L = lay(), o = chartOf(L); ds.set(Math.round(K.clamp(o.x0 + (x - L.cx) / L.cw * (o.x1 - o.x0), 300, 3000) / 10) * 10); } }
    ], { hint: 'גררו את המסך או את הנקודה בגרף' });
    /* a square screen across the beam, drawn in an oblique view: y up, z (depth) drawn up and to the right */
    function screen(ctx, L, d, n, fill, line, dash) {
      var a = half(L, d), x = X(L, d), q = 0.42, P = function (y, z) { return [x + z * q, L.ym - y - z * q]; };
      var c = [P(-a, -a), P(-a, a), P(a, a), P(a, -a)];
      if (fill) H.fill(ctx, c, fill);
      ctx.save(); ctx.strokeStyle = line; ctx.lineWidth = 1; if (dash) ctx.setLineDash(dash);
      if (n > 0) {
        var cell = 2 * a / n, k;
        for (k = 1; k < n; k++) {
          var t = -a + k * cell;
          ctx.beginPath(); ctx.moveTo.apply(ctx, P(t, -a)); ctx.lineTo.apply(ctx, P(t, a)); ctx.stroke();
          ctx.beginPath(); ctx.moveTo.apply(ctx, P(-a, t)); ctx.lineTo.apply(ctx, P(a, t)); ctx.stroke();
        }
      }
      ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(c[0][0], c[0][1]); for (var j = 1; j < 4; j++) ctx.lineTo(c[j][0], c[j][1]); ctx.closePath(); ctx.stroke();
      ctx.restore();
      return c;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), d = ds.value, n = d / D0, k;
      ctx.clearRect(0, 0, w, h);
      /* the beam to 3,000 km, faint */
      var far = screen(ctx, L, 3000, 0, null, C.line, [2, 5]);
      far.forEach(function (p) { K.line(ctx, L.x0, L.ym, p[0], p[1], 'rgba(255,255,255,0.08)', 1); });
      /* the reference screen at 500 km and the screen at d */
      if (Math.abs(d - D0) > 20) screen(ctx, L, D0, 1, C.you + '55', C.you + 'aa', [3, 3]);
      var c = screen(ctx, L, d, n, C.you + (function (al) { var v = Math.round(K.clamp(al, 0.02, 0.85) * 255).toString(16); return v.length < 2 ? '0' + v : v; })(0.55 / (n * n)), C.you);
      c.forEach(function (p) { K.line(ctx, L.x0, L.ym, p[0], p[1], C.you + '88', 1); });
      K.dot(ctx, L.x0, L.ym, 6, C.a);
      K.text(ctx, 'משדר', L.x0 - 4, L.ym + 18, C.a, K.SMALL, 'left', true);
      var a = half(L, d);
      var n2 = n * n, lab = fmt(n2, Math.abs(n2 - Math.round(n2)) < 0.05 || n2 >= 10 ? 0 : 1) + ' משבצות';
      if (X(L, d) > (cv.low ? L.x1 : w) * 0.45) K.tag(ctx, lab, X(L, d) - a * 0.42 - 12, L.ym, C.you, K.LABEL, 'right', true);
      else K.tag(ctx, lab, X(L, d) + a * 0.42 + 12, L.ym, C.you, K.LABEL, 'left', true);
      if (Math.abs(d - D0) > 120) K.text(ctx, 'משבצת אחת', X(L, D0) - 6, L.ym - half(L, D0) * 1.42 - 12, C.muted, K.SMALL, 'center', true);
      /* the loss against distance */
      var A = H.chart(ctx, L.cx, L.cy, L.cw, L.ch, C, { x0: 300, x1: 3000, y0: 145, y1: 172, xt: [500, 1000, 2000, 3000], yt: [150, 160, 170], fx: function (v) { return fmt(v, 0); } });
      var pts = [];
      for (k = 0; k <= 120; k++) { var dd = 300 + 2700 * k / 120; pts.push([A.X(dd), A.Y(H.fspl(dd, F))]); }
      H.curve(ctx, pts, C.b, 2.2);
      /* +6 dB per doubling: 500 -> 1,000 -> 2,000 */
      [[500, 1000], [1000, 2000]].forEach(function (p) {
        var y0 = H.fspl(p[0], F), y1 = H.fspl(p[1], F);
        K.line(ctx, A.X(p[0]), A.Y(y0), A.X(p[1]), A.Y(y0), C.muted, 1, [3, 3]);
        K.line(ctx, A.X(p[1]), A.Y(y0), A.X(p[1]), A.Y(y1), C.muted, 1, [3, 3]);
        K.text(ctx, '+6', A.X(p[1]) + 5, (A.Y(y0) + A.Y(y1)) / 2, C.muted, K.NUMS, 'left');
      });
      K.text(ctx, 'הפסד המרחב החופשי, דציבל', L.cx + L.cw, L.cy - 11, C.b, K.SMALL, 'right', true);
      K.text(ctx, 'מרחק, ק"מ', L.cx + L.cw / 2, L.cy + L.ch + 25, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      var rel = -20 * Math.log(n) / Math.LN10;
      out.set('מרחק <b>' + fmt(d, 0) + ' ק"מ</b>, פי <b>' + fmt(n, 1) + '</b> מ-500 ק"מ · אותה אנרגיה על שטח גדול פי <b>' + fmt(n * n, 1) + '</b>, ולכל מטר רבוע מגיע פי ' + fmt(n * n, 1) + ' פחות (<b>' + ltr(H.sgn(rel, 1)) + ' דציבל</b>) · הפסד המרחב החופשי בתחום S: <b>' + fmt(H.fspl(d, F), 1) + ' דציבל</b>');
    });
  });

  /* =====================================================================================
     2. The link budget in dB: a waterfall from the transmitter to the dish, and a close-up of signal against noise
     ===================================================================================== */
  Campus.sim('t4-budget', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.35 : 0.6), band = 'S', extra = false;
    var el = api.slider({ label: 'זווית הגבהה', min: 5, max: 90, step: 1, value: 15, unit: '°', digits: 0 });
    var dd = api.slider({ label: 'קוטר הצלחת', min: 0.5, max: 13, step: 0.1, log: true, value: 2.4, unit: 'מטר', digits: 1 });
    var rt = api.slider({ label: 'קצב נתונים', min: 1e4, max: 1e7, log: true, value: 1e5, format: function (v) { return H.rate(nice(v)); } });
    var cb = api.choice({ label: 'תדר', value: 'S', options: [{ value: 'S', label: 'S, 2.25 ג\'יגה-הרץ' }, { value: 'X', label: 'X, 8.1 ג\'יגה-הרץ' }], onChange: function (v) { band = v; } });
    var tx = api.toggle({ label: 'הפסדים נוספים, 3 דציבל', value: false, onChange: function (v) { extra = v; } });
    var out = api.readout();
    api.note('הדוגמה הפתורה של UNOOSA: לוויין זעיר בגובה 500 ק"מ, משדר של 0.1 וואט (20 dBm), כבל שמפסיד 1 דציבל, אנטנה של 4 dBi בלוויין, צלחת בנצילות 50% וטמפרטורת רעש של 135 קלווין, אפנון BPSK שצריך Eb/N0 של 9.6 דציבל לשגיאה אחת ב-100,000 ביטים. אנטנת הלוויין לא צלחת, ולכן השבח שלה לא משתנה עם התדר. "הפסדים נוספים" הם להמחשה.');
    api.onState(function (s) { if (s.el != null) el.set(s.el); if (s.D != null) dd.set(s.D); if (s.rate != null) rt.set(s.rate); if (s.band != null) cb.set(s.band); if (s.extra != null) tx.set(s.extra); });
    function B() { return budget({ el: el.value, D: dd.value, rate: nice(rt.value), f: H.BANDS[band].f, extra: extra ? EXTRA : 0 }); }
    var W0 = 30, W1 = -160, Z0 = -80, Z1 = -150;   // dBm ranges of the waterfall and of the close-up
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520 && h > w * 0.8, u = w < 640 ? 0.36 : 0.42;   // seven names stand under the waterfall: it gets more of a small place
      if (nar) return { wx: 14, wy: 40, ww: w - 58, wh: h * 0.5 - 70, zx: 46, zy: h * 0.5 + 34, zw: w - 64, zh: h * 0.5 - 62, nar: true };
      return { wx: w * u, wy: 30, ww: w * (1 - u) - 48, wh: h - 84, zx: 42, zy: 30, zw: w * (u - 0.115), zh: h - 84, nar: false };
    }
    function WY(L, v) { return L.wy + (W0 - v) / (W0 - W1) * L.wh; }
    function ZY(L, v) { return L.zy + (Z0 - v) / (Z0 - Z1) * L.zh; }
    function steps(b) {
      return [{ he: 'משדר', v: U.ptDbm, tot: true, c: C.a }, { he: 'כבל', v: U.cable }, { he: 'אנטנה', v: U.gt }, { he: 'מרחק', v: -b.L },
        { he: 'שונות', v: extra ? -EXTRA : 0 }, { he: 'צלחת', v: b.G }, { he: 'התקבל', v: b.C, tot: true, c: C.a }];
    }
    /* bars run from the right (the transmitter) to the left (what arrives), as Hebrew reads */
    function slot(L, i) { var s = L.ww / 7; return { x: L.wx + L.ww - (i + 1) * s + s * 0.18, w: s * 0.64 }; }
    var hand = api.grab(cv, [
      { r: 20, color: C.c, at: function () { var L = lay(), b = B(), s = slot(L, 5); return [s.x + s.w / 2, WY(L, b.C)]; },
        set: function (x, y) {
          var L = lay(), b = B(), top = W0 - (y - L.wy) / L.wh * (W0 - W1), G = K.clamp(top - (b.C - b.G), 5, 60);
          var lam = K.C_LIGHT / H.BANDS[band].f, D = lam / Math.PI * Math.sqrt(Math.pow(10, G / 10) / U.etaRx);
          dd.set(Math.round(K.clamp(D, 0.5, 13) * 10) / 10);
        } },
      { r: 20, color: C.d, at: function () { var L = lay(), b = B(); return [L.zx + L.zw * 0.74, ZY(L, b.req)]; },
        set: function (x, y) {
          var L = lay(), req = Z0 - (y - L.zy) / L.zh * (Z0 - Z1), r = Math.pow(10, (req - U.ebn0Req - KT_DBM - H.db(U.tsys)) / 10);
          rt.set(K.clamp(r, 1e4, 1e7));
        } }
    ], { hint: 'גררו את ראש עמודת הצלחת, או את קו הנדרש' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), b = B(), S = steps(b), k, lvl = 0;
      ctx.clearRect(0, 0, w, h);
      /* --- waterfall: frame and dBm axis on the right --- */
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      for (k = 30; k >= -150; k -= 30) { ctx.beginPath(); ctx.moveTo(L.wx, WY(L, k) + 0.5); ctx.lineTo(L.wx + L.ww, WY(L, k) + 0.5); ctx.stroke(); K.text(ctx, String(k), L.wx + L.ww + 6, WY(L, k), C.muted, K.NUMS, 'left'); }
      ctx.restore();
      K.line(ctx, L.wx, WY(L, 0), L.wx + L.ww, WY(L, 0), C.muted, 1.2);
      K.text(ctx, 'dBm', L.wx + L.ww + 6, L.wy - 14, C.muted, K.NUMS, 'left');
      K.text(ctx, 'הספק לאורך הדרך', L.wx + L.ww, L.wy - 14, C.text, K.SMALL, 'right', true);
      /* the close-up window, on the waterfall */
      ctx.save(); ctx.strokeStyle = C.muted; ctx.setLineDash([4, 4]); ctx.strokeRect(L.wx + 0.5, WY(L, Z0), L.ww, WY(L, Z1) - WY(L, Z0)); ctx.restore();
      if (!L.nar) { K.line(ctx, L.wx, WY(L, Z0), L.zx + L.zw, L.zy, C.line, 1, [4, 4]); K.line(ctx, L.wx, WY(L, Z1), L.zx + L.zw, L.zy + L.zh, C.line, 1, [4, 4]); }
      for (k = 0; k < S.length; k++) {
        var st = S[k], s = slot(L, k), a, z, col;
        if (st.tot) { a = 0; z = st.v; col = st.c; lvl = st.v; }
        else { a = lvl; z = lvl + st.v; col = st.v >= 0 ? C.c : C.d; lvl = z; }
        var y0 = WY(L, Math.max(a, z)), y1 = WY(L, Math.min(a, z));
        H.box(ctx, s.x, y0, s.w, Math.max(2, y1 - y0), col + (st.tot ? 'cc' : 'aa'), null);
        if (k < S.length - 1) { var nx = slot(L, k + 1); K.line(ctx, nx.x + nx.w, WY(L, lvl), s.x, WY(L, lvl), C.muted, 1, [2, 3]); }
        var vtxt = st.tot ? fmt(st.v, 1) : H.sgn(st.v, 1), ty = st.tot && st.v > 0 && y0 - 9 > L.wy + 4 ? y0 - 9 : y1 + 10;
        K.text(ctx, vtxt.replace('−', '-'), s.x + s.w / 2, ty, col, K.NUMS, 'center');
        K.text(ctx, st.he, s.x + s.w / 2, L.wy + L.wh + 14, C.muted, K.SMALL, 'center', true);
      }
      /* --- close-up: signal against noise --- */
      var A = { x: L.zx, y: L.zy, w: L.zw, h: L.zh };
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(A.x + 0.5, A.y + 0.5, A.w, A.h); ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      for (k = -90; k >= -140; k -= 10) { ctx.beginPath(); ctx.moveTo(A.x, ZY(L, k) + 0.5); ctx.lineTo(A.x + A.w, ZY(L, k) + 0.5); ctx.stroke(); K.text(ctx, String(k), A.x - 5, ZY(L, k), C.muted, K.NUMS, 'right'); }
      ctx.restore();
      K.text(ctx, 'מקרוב: אות מול רעש', A.x + A.w, A.y - 14, C.text, K.SMALL, 'right', true);
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      var yN = ZY(L, b.N), yR = ZY(L, b.req), yC = ZY(L, b.C);
      H.box(ctx, A.x, yN, A.w, A.y + A.h - yN, 'rgba(255,255,255,0.10)', null);
      K.line(ctx, A.x, yN, A.x + A.w, yN, C.muted, 1.4);
      var bu = A.w < 150 ? 0.08 : 0.14, bv = A.w < 150 ? 0.26 : 0.3;            // the bar of the signal: narrower where the words beside it need the place
      H.box(ctx, A.x + A.w * bu, yC, A.w * bv, A.y + A.h - yC, C.a + 'cc', null);
      K.line(ctx, A.x, yR, A.x + A.w, yR, C.d, 2, [6, 4]);
      ctx.restore();
      var mc = b.margin >= 3 ? C.c : b.margin >= 0 ? C.b : C.d, bx = A.x + A.w * 0.58;
      if (yC > A.y && yC < A.y + A.h) K.text(ctx, 'האות', A.x + A.w * (bu + bv / 2), yC - 10, C.a, K.SMALL, 'center', true);
      if (yN > A.y + 8 && yN < A.y + A.h - 8) K.text(ctx, 'רעש בקצב הזה', A.x + A.w - 6, Math.min(A.y + A.h - 10, yN + 12), C.muted, K.SMALL, 'right', true);
      if (yR > A.y + 8 && yR < A.y + A.h) K.text(ctx, 'נדרש', A.x + A.w - 6, yR + (b.margin >= 0 ? 11 : -10), C.d, K.SMALL, 'right', true);   // on the side of the line that has no margin on it
      /* the margin bracket */
      var m0 = K.clamp(yR, A.y, A.y + A.h), m1 = K.clamp(yC, A.y, A.y + A.h);
      K.line(ctx, bx, m0, bx, m1, mc, 2.4); K.line(ctx, bx - 5, m0, bx + 5, m0, mc, 2); K.line(ctx, bx - 5, m1, bx + 5, m1, mc, 2);
      K.tag(ctx, (b.margin >= 0 ? 'מרווח ' : 'חסרים ') + fmt(Math.abs(b.margin), 1), bx, (m0 + m1) / 2, mc, K.SMALL, 'center', true);
      hand.paint(ctx);
      out.set('טווח <b>' + fmt(b.range, 0) + ' ק"מ</b> · הפסד המרחב החופשי <b>' + fmt(b.L, 1) + ' דציבל</b> · שבח הצלחת <b>' + fmt(b.G, 1) + ' dBi</b> · האות שמגיע <b>' + ltr(fmt(b.C, 1).replace('-', '−')) + ' dBm</b> · ' +
        'Eb/N0 <b>' + fmt(b.ebn0, 1) + ' דציבל</b>, נדרש 9.6 · <b class="' + (b.margin >= 3 ? 'c-c' : b.margin >= 0 ? 'c-b' : 'c-d') + '">מרווח ' + ltr(H.sgn(b.margin, 1)) + ' דציבל</b>' + (b.margin < 0 ? ' · הקישור לא נסגר' : ''));
    });
  });

  /* =====================================================================================
     3. Data per pass and per day: rate, minimum elevation and the station's latitude
     ===================================================================================== */
  Campus.sim('t4-volume', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.2 : 0.52);
    var rt = api.slider({ label: 'קצב הורדה', min: 1e6, max: 2e9, log: true, value: H.S2.xRate, format: function (v) { return H.rate(nice(v)); } });
    var mk = api.slider({ label: 'הגבהה מינימלית', min: 0, max: 30, step: 1, value: 5, unit: '°', digits: 0 });
    var la = api.slider({ label: 'קו רוחב של התחנה', min: 0, max: 90, step: 1, value: 41, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('לוויין בגובה 786 ק"מ במסלול מסונכרן שמש, כמו Sentinel-2. מספר החליפות ודקות הקשר הם ממוצע של 20 יממות ושש תחנות על אותו קו רוחב. "מה שהלוויין מצלם ביממה" הוא סדר גודל: כ-1.6 טרה-בייט דחוס ביום לשני הלוויינים, לפי ESA. בפועל לא כל שנייה של החליפה מנוצלת להורדה.');
    api.onState(function (s) { if (s.rate != null) rt.set(s.rate); if (s.mask != null) mk.set(s.mask); if (s.lat != null) la.set(s.lat); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520;
      if (nar) return { bx: 16, bw: w - 32, y1: 34, y2: 116, cx: 46, cy: 232, cw: w - 62, ch: h - 272, nar: true };
      return { bx: w * 0.5, bw: w * 0.5 - 24, y1: 52, y2: 150, cx: 46, cy: 30, cw: w * 0.3, ch: h - 72, nar: false };
    }
    var PMAX = 50e9 * 8;   // bit, scale of the pass bar (50 GB)
    var DMAX = 8e12;       // bit, scale of the day bar
    function st() {
      var p = look(TAB_P, la.value, mk.value), m = look(TAB_M, la.value, mk.value), per = m / p;
      var r = nice(rt.value); return { p: p, m: m, per: per, r: r, vPass: r * per * 60, vDay: r * m * 60 };
    }
    var hand = api.grab(cv, [
      { r: 20, at: function () { var L = lay(), s = st(); return [L.bx + L.bw - Math.min(1, s.vPass / PMAX) * L.bw, L.y1 + 11]; },
        set: function (x) { var L = lay(), s = st(), v = K.clamp((L.bx + L.bw - x) / L.bw, 0.002, 1) * PMAX; rt.set(K.clamp(v / (s.per * 60), 1e6, 2e9)); } },
      { r: 20, color: C.c, at: function () { var L = lay(), s = st(); return [L.cx + la.value / 90 * L.cw, L.cy + L.ch - s.m / 210 * L.ch]; },
        set: function (x) { var L = lay(); la.set(Math.round(K.clamp((x - L.cx) / L.cw * 90, 0, 90))); } }
    ], { hint: 'גררו את קצה עמודת החליפה, או את התחנה בגרף' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), s = st(), k;
      ctx.clearRect(0, 0, w, h);
      /* the average pass: a bar that grows from the right */
      K.text(ctx, 'חליפה ממוצעת: ' + fmt(s.per, 1) + ' דקות', L.bx + L.bw, L.y1 - 14, C.text, K.SMALL, 'right', true);
      H.box(ctx, L.bx, L.y1, L.bw, 22, 'rgba(255,255,255,0.04)', C.line);
      var fp = Math.min(1, s.vPass / PMAX);
      H.box(ctx, L.bx + L.bw * (1 - fp), L.y1, L.bw * fp, 22, C.a + 'cc', null);
      if (fp > 0.55) K.text(ctx, H.bytes(s.vPass), L.bx + L.bw * (1 - fp) + 8, L.y1 + 11, 'rgba(0,0,0,0.85)', K.LABEL, 'left', true);
      else K.text(ctx, H.bytes(s.vPass), L.bx + L.bw * (1 - fp) - 8, L.y1 + 11, C.a, K.LABEL, 'right', true);
      if (s.vPass > PMAX) K.text(ctx, '←', L.bx - 4, L.y1 + 11, C.a, K.LABEL, 'right');
      for (k = 0; k < 4; k++) K.text(ctx, String(k * 10), L.bx + L.bw - k / 5 * L.bw, L.y1 + 34, C.muted, K.NUMS, 'center');
      K.text(ctx, '50 ג\'יגה-בייט', L.bx - 6, L.y1 + 34, C.muted, K.SMALL, 'left', true);
      /* the day: one block per pass, against what the satellite records and what it can hold */
      K.text(ctx, 'יממה: ' + fmt(s.p, 1) + ' חליפות, ' + fmt(s.m, 0) + ' דקות', L.bx + L.bw, L.y2 - 14, C.text, K.SMALL, 'right', true);
      H.box(ctx, L.bx, L.y2, L.bw, 26, 'rgba(255,255,255,0.04)', C.line);
      var x = L.bx + L.bw, whole = Math.floor(s.p), frac = s.p - whole;
      for (k = 0; k <= whole; k++) {
        var part = k < whole ? 1 : frac, bw = Math.min(x - L.bx, s.vPass * part / DMAX * L.bw);
        if (bw <= 0) break;
        H.box(ctx, x - bw, L.y2, bw, 26, (k % 2 ? C.a + '99' : C.a + 'dd'), null);
        x -= bw;
      }
      var xm = L.bx + L.bw - H.S2.memory / DMAX * L.bw, xp = L.bx + L.bw - PROD / DMAX * L.bw;
      K.line(ctx, xm, L.y2 - 6, xm, L.y2 + 58, C.b, 1.6, [4, 3]);
      K.line(ctx, xp, L.y2 - 6, xp, L.y2 + 76, C.d, 1.6, [4, 3]);
      K.text(ctx, 'הזיכרון בלוויין', xm - 5, L.y2 + 54, C.b, K.SMALL, 'right', true);
      K.text(ctx, 'מה שהלוויין מצלם ביממה', xp + 5, L.y2 + 72, C.d, K.SMALL, 'left', true);
      for (k = 0; k < 8; k += 2) K.text(ctx, String(k), L.bx + L.bw - k / 8 * L.bw, L.y2 + 36, C.muted, K.NUMS, 'center');
      K.text(ctx, '8 טרה-ביט', L.bx - 6, L.y2 + 36, C.muted, K.SMALL, 'left', true);
      if (s.vDay > DMAX) K.text(ctx, '←', L.bx - 4, L.y2 + 13, C.a, K.LABEL, 'right');
      /* minutes of contact per day against latitude, for this minimum elevation */
      var A = H.chart(ctx, L.cx, L.cy, L.cw, L.ch, C, { x0: 0, x1: 90, y0: 0, y1: 210, xt: [0, 30, 60, 90], yt: L.ch < 90 ? [0, 180] : [0, 60, 120, 180], fx: function (v) { return v + '°'; } });
      var pts = [];
      for (k = 0; k <= 90; k++) pts.push([A.X(k), A.Y(look(TAB_M, k, mk.value))]);
      H.curve(ctx, pts, C.c, 2.2);
      K.text(ctx, 'דקות קשר ביממה', L.cx + L.cw, L.cy - 12, C.c, K.SMALL, 'right', true);
      K.text(ctx, 'קו הרוחב של התחנה', L.cx + L.cw / 2, L.cy + L.ch + 26, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      var share = s.vDay / PROD;
      out.set('תחנה בקו רוחב <b>' + fmt(la.value, 0) + '°</b>, הגבהה מינימלית <b>' + fmt(mk.value, 0) + '°</b>: <b>' + fmt(s.p, 1) + '</b> חליפות ו-<b>' + fmt(s.m, 0) + '</b> דקות ביממה · בקצב של <b>' + H.rate(s.r) + '</b>: ' +
        '<b>' + H.bytes(s.vPass) + '</b> בחליפה, <b>' + H.bits(s.vDay) + '</b> ביממה, ' + (share >= 1 ? '<b class="c-c">יותר ממה שהלוויין מצלם</b>' : 'כ-<b>' + fmt(share * 100, 0) + '%</b> ממה שהלוויין מצלם'));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Free-space loss: twice the distance, the same energy on four times the area. */
  Campus.gloss('g-fspl', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 18, ym = h * 0.48, s1 = (w - 40) * 0.4, s2 = (w - 40) * 0.85, a1 = h * 0.12, a2 = a1 * s2 / s1;
      ctx.clearRect(0, 0, w, h);
      [[s1, a1, 1, 'cc'], [s2, a2, 2, '44']].forEach(function (q) {
        var x = x0 + q[0], a = q[1];
        H.box(ctx, x - 3, ym - a, 6, 2 * a, C.you + q[3], null);
        K.line(ctx, x0, ym, x, ym - a, C.you + '88', 1); K.line(ctx, x0, ym, x, ym + a, C.you + '88', 1);
      });
      K.dot(ctx, x0, ym, 4, C.a);
      K.text(ctx, 'd', x0 + s1, ym + a1 + 12, C.muted, K.NUMS, 'center');
      K.text(ctx, '2d', x0 + s2, ym + a2 + 12, C.muted, K.NUMS, 'center');
      K.text(ctx, 'כל האנרגיה', x0 + s1 - 14, ym - a1 - 16, C.you, K.SMALL, 'center', true);        // clear of the edge of the beam
      K.text(ctx, 'במרחק כפול: רבע לכל מטר', w - 6, h - 8, C.you, K.SMALL, 'right', true);
    });
  });
  /* Link budget and margin: a level diagram, drawn as a sketch (not to scale) so the margin can be seen. */
  Campus.gloss('g-budget', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, top = 14, bot = h - 26, Y = function (f) { return top + f * (bot - top); }, sw = (w - 24) / 4;
      ctx.clearRect(0, 0, w, h);
      var S = [['משדר', 0.42, 0.12, C.a], ['מרחק', 0.12, 0.95, C.d], ['צלחת', 0.95, 0.5, C.c]];
      S.forEach(function (q, i) {
        var x = w - 12 - (i + 1) * sw + sw * 0.2, bw = sw * 0.6;
        H.box(ctx, x, Y(Math.min(q[1], q[2])), bw, Math.abs(Y(q[2]) - Y(q[1])), q[3] + 'bb', null);
        if (i < 2) K.line(ctx, x - sw * 0.4, Y(q[2]), x, Y(q[2]), C.muted, 1, [2, 3]);
        K.text(ctx, q[0], x + bw / 2, h - 8, C.muted, K.SMALL, 'center', true);
      });
      var xm = w - 12 - 4 * sw + sw * 0.2, yr = Y(0.72);
      K.line(ctx, xm - 4, Y(0.5), xm + sw * 0.75, Y(0.5), C.a, 2);
      K.line(ctx, 8, yr, w - 12, yr, C.d, 1.5, [5, 4]);
      K.text(ctx, 'נדרש', w - 14, yr + 11, C.d, K.SMALL, 'right', true);
      var bx = xm + sw * 0.35;
      K.line(ctx, bx, Y(0.5), bx, yr, C.c, 2.4); K.line(ctx, bx - 5, Y(0.5), bx + 5, Y(0.5), C.c, 2); K.line(ctx, bx - 5, yr, bx + 5, yr, C.c, 2);
      K.text(ctx, 'מרווח', bx, h - 8, C.c, K.SMALL, 'center', true);
    });
  });
  /* Relay: a satellite at geostationary height sees the low satellite for most of its orbit (not to scale). */
  Campus.gloss('g-relay', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = h * 0.2, cx = w * 0.36, cy = h * 0.55, rl = R * 1.22, gx = cx + R * 3.2, gy = cy - R * 1.2;
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, rl, C.line, 1, [3, 4]);
      K.earthDisc(ctx, cx, cy, R, C);
      var a = t * 0.6, lx = cx + rl * Math.cos(a), ly = cy - rl * Math.sin(a);
      /* is the line from the relay to the low satellite clear of the Earth? */
      var dx = lx - gx, dy = ly - gy, L2 = dx * dx + dy * dy, u = K.clamp(((cx - gx) * dx + (cy - gy) * dy) / L2, 0, 1), px = gx + u * dx - cx, py = gy + u * dy - cy, seen = px * px + py * py > R * R;
      if (seen) K.line(ctx, gx, gy, lx, ly, C.d, 2);
      var sx = cx + R * Math.cos(-0.55), sy = cy - R * Math.sin(-0.55);
      K.line(ctx, gx, gy, sx, sy, C.a + '99', 1.5, [4, 3]);
      K.dot(ctx, sx, sy, 4, C.c);
      K.sat(ctx, lx, ly, C, C.you, 5);
      K.sat(ctx, gx, gy, C, C.e, 7);
      K.text(ctx, 'ממסר', gx, gy - 16, C.e, K.SMALL, 'center', true);
      K.text(ctx, seen ? 'בקשר דרך הממסר' : 'מאחורי כדור הארץ', w - 8, h - 10, seen ? C.d : C.muted, K.SMALL, 'right', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
