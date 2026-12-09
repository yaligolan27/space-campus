/* Chapter 9 (signals and RF): helpers shared by the topic files. Everything hangs on window.CH09.
   Uses the course kit (window.ApolloKit) for drawing; nothing here registers a simulation.
   Fact log: plan/01-sources.md (ids in brackets). */
(function () {
  'use strict';
  var K = window.ApolloKit, TAU = 2 * Math.PI;
  var H = window.CH09 = {};

  /* ---- constants ---- */
  H.KC = 8.9875e9;              // N m^2 / C^2, Coulomb's constant [f1]
  H.E = 1.602176634e-19;        // C, elementary charge (exact since 2019) [f2]
  H.C = 299792458;              // m/s, speed of light (exact) [f40]
  H.G0 = 9.80665;               // m/s^2, standard gravity: turns a force into "the weight of so many grams"
  H.KT = 4.0e-21;               // W/Hz, thermal noise density kT at 290 K (-174 dBm/Hz) [f20]

  /* ---- random numbers with a seed, so a picture does not jump on every redraw ---- */
  H.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    return function () {                                     // mulberry32: uniform in [0, 1)
      a = (a + 0x6D2B79F5) >>> 0; var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  /* A standard normal number (mean 0, spread 1) from a uniform source, by the Box-Muller method. */
  H.gauss = function (r) { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); };
  H.noise = function (n, seed) { var r = H.rng(seed), a = new Float64Array(n), k; for (k = 0; k < n; k++) a[k] = H.gauss(r); return a; };

  /* ---- Fourier: a plain DFT is fast enough for the sizes here (up to 1,024 points, once per change) ---- */
  var twc = {};
  function tw(n) {
    if (twc[n]) return twc[n];
    var c = new Float64Array(n), s = new Float64Array(n), k;
    for (k = 0; k < n; k++) { c[k] = Math.cos(TAU * k / n); s[k] = Math.sin(TAU * k / n); }
    return (twc[n] = { c: c, s: s });
  }
  /* Radix-2 FFT in place (n a power of two). sign -1: forward, +1: inverse (not scaled). */
  H.fft = function (re, im, sign) {
    var n = re.length, i, j, k, len, t = tw(n), half, step, a, b, wr, wi, xr, xi;
    for (i = 1, j = 0; i < n; i++) {                         // bit-reversal permutation
      var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit;
      if (i < j) { a = re[i]; re[i] = re[j]; re[j] = a; a = im[i]; im[i] = im[j]; im[j] = a; }
    }
    for (len = 2; len <= n; len <<= 1) {
      half = len >> 1; step = n / len;
      for (i = 0; i < n; i += len) for (k = 0; k < half; k++) {
        wr = t.c[k * step]; wi = sign * t.s[k * step]; a = i + k; b = a + half;
        xr = re[b] * wr - im[b] * wi; xi = re[b] * wi + im[b] * wr;
        re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
      }
    }
  };
  /* One-sided amplitude spectrum of a real signal x (length a power of two): amp[k] for k = 0..n/2, so that a sine of
     amplitude A at bin k gives amp[k] = A. Returns { re, im, amp }. */
  H.spectrum = function (x) {
    var n = x.length, re = Float64Array.from(x), im = new Float64Array(n), amp = new Float64Array(n / 2 + 1), k;
    H.fft(re, im, -1);
    for (k = 0; k <= n / 2; k++) amp[k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]) * (k === 0 || k === n / 2 ? 1 : 2) / n;
    return { re: re, im: im, amp: amp };
  };
  /* Back to time: the real part of the inverse transform of (re, im). */
  H.inverse = function (re, im) {
    var n = re.length, r = Float64Array.from(re), i = Float64Array.from(im), k;
    H.fft(r, i, 1); for (k = 0; k < n; k++) r[k] /= n; return r;
  };

  /* ---- maximal-length codes (m-sequences) from a linear feedback shift register, as +1/-1 chips.
     Feedback taps of primitive polynomials: degree 5 (x^5 + x^3 + 1) gives 31 chips, 7 (x^7 + x^6 + 1) 127, 10 (x^10 + x^7 + 1)
     1,023: the same length as the GPS C/A code [f26], though not the same code. ---- */
  var TAPS = { 5: [5, 3], 7: [7, 6], 10: [10, 7] }, mcache = {};
  H.mseq = function (deg, seed) {
    var key = deg + ':' + (seed || 1); if (mcache[key]) return mcache[key];
    var n = (1 << deg) - 1, reg = (seed || 1) & n, out = new Int8Array(n), t = TAPS[deg], k;
    for (k = 0; k < n; k++) {
      var b = ((reg >> (t[0] - 1)) ^ (reg >> (t[1] - 1))) & 1;
      out[k] = (reg & 1) ? 1 : -1;
      reg = ((reg << 1) | b) & n;
    }
    return (mcache[key] = out);
  };
  /* Circular cross-correlation of x with template p (lengths m <= n): c[s] = sum over k of x[(s + k) mod n] * p[k]. */
  H.xcorr = function (x, p, circular) {
    var n = x.length, m = p.length, L = circular ? n : n - m + 1, c = new Float64Array(Math.max(0, L)), s, k, acc;
    for (s = 0; s < L; s++) { acc = 0; for (k = 0; k < m; k++) acc += x[(s + k) % n] * p[k]; c[s] = acc; }
    return c;
  };

  /* ---- error function and bit error rates ---- */
  /* Complementary error function, Chebyshev fit (fractional error below 1.2e-7 everywhere). */
  H.erfc = function (x) {
    var z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 +
      t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2 - r;
  };
  H.Q = function (x) { return 0.5 * H.erfc(x / Math.SQRT2); };          // chance that a normal number is above x spreads
  H.db = function (r) { return 10 * Math.log(r) / Math.LN10; };
  H.undb = function (d) { return Math.pow(10, d / 10); };
  /* Bit error rates against Eb/N0 in dB, with coherent detection. [f22, f23]
     bpsk: Q(sqrt(2 Eb/N0)). At equal PEAK power per bit Ep: fsk (orthogonal) Q(sqrt(Ep/N0)), ook (on-off) Q(sqrt(Ep/(2 N0))). */
  H.berBpsk = function (d) { return H.Q(Math.sqrt(2 * H.undb(d))); };
  H.berFsk = function (d) { return H.Q(Math.sqrt(H.undb(d))); };
  H.berOok = function (d) { return H.Q(Math.sqrt(H.undb(d) / 2)); };

  /* ---- numbers and units in Hebrew ---- */
  var fmt = H.fmt = K.fmt;
  /* A tidy number of significant digits, with thousands commas. */
  H.sig = function (v, n) {
    if (!isFinite(v)) return '∞'; if (v === 0) return '0';
    var d = Math.min(6, Math.max(0, (n || 3) - 1 - Math.floor(Math.log(Math.abs(v)) / Math.LN10)));
    var s = String(+v.toFixed(d)), dot = s.indexOf('.');          // trailing zeros dropped: 64, not 64.0
    return fmt(+s, dot < 0 || s.indexOf('e') >= 0 ? 0 : s.length - dot - 1);
  };
  var SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  H.pow10 = function (e) { return '10' + String(e).split('').map(function (c) { return SUP[c] || c; }).join(''); };
  /* Scientific notation for very small or very large numbers: 3.9×10⁻⁶. Plain digits in between. */
  H.sci = function (v, n) {
    if (v === 0) return '0';
    var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10);
    if (e >= -2 && e < 6) return H.sig(v, n || 2);
    var m = v / Math.pow(10, e); if (Math.abs(m) >= 9.95) { m /= 10; e += 1; }
    return (Math.abs(m - 1) < 0.05 ? '' : m.toFixed((n || 2) - 1) + '×') + H.pow10(e);
  };
  /* A number or symbol run that must read left to right inside Hebrew text (10⁻⁶, 7.7×10⁻⁴). */
  H.ltr = function (s) { return '<bdi dir="ltr">' + s + '</bdi>'; };
  H.hz = function (f, n) {
    var a = Math.abs(f);
    return a < 1e3 ? H.sig(f, n || 3) + ' הרץ' : a < 1e6 ? H.sig(f / 1e3, n || 3) + ' קילו-הרץ' : a < 1e9 ? H.sig(f / 1e6, n || 3) + ' מגה-הרץ' : H.sig(f / 1e9, n || 3) + ' גיגה-הרץ';
  };
  H.bps = function (r, n) {
    return r < 1e3 ? H.sig(r, n || 3) + ' ביט בשנייה' : r < 1e6 ? H.sig(r / 1e3, n || 3) + ' קילוביט בשנייה' : r < 1e9 ? H.sig(r / 1e6, n || 3) + ' מגה-ביט בשנייה' : H.sig(r / 1e9, n || 3) + ' גיגה-ביט בשנייה';
  };
  H.len = function (m, n) {
    var a = Math.abs(m);
    return a < 0.01 ? H.sig(m * 1000, n || 2) + ' מ"מ' : a < 1 ? H.sig(m * 100, n || 2) + ' ס"מ' : a < 1000 ? H.sig(m, n || 2) + ' מטר' : H.sig(m / 1000, n || 2) + ' ק"מ';
  };

  /* ---- plotting: a box on the canvas with linear (or log) axes ---- */
  /* b = { x0, y0, x1, y1 } in canvas px; xr = [a, b], yr = [a, b]; o.logx / o.logy for logarithmic axes.
     Returns { X(v), Y(v), vx(px), vy(px), b } to map values to pixels and back. */
  H.axes = function (b, xr, yr, o) {
    o = o || {};
    function f(v, r, lg) { return lg ? (Math.log(v / r[0]) / Math.log(r[1] / r[0])) : (v - r[0]) / (r[1] - r[0]); }
    function g(u, r, lg) { return lg ? r[0] * Math.pow(r[1] / r[0], u) : r[0] + u * (r[1] - r[0]); }
    return {
      b: b, xr: xr, yr: yr,
      X: function (v) { return b.x0 + f(v, xr, o.logx) * (b.x1 - b.x0); },
      Y: function (v) { return b.y1 - f(v, yr, o.logy) * (b.y1 - b.y0); },
      vx: function (px) { return g((px - b.x0) / (b.x1 - b.x0), xr, o.logx); },
      vy: function (py) { return g((b.y1 - py) / (b.y1 - b.y0), yr, o.logy); }
    };
  };
  /* The frame of a plot, a zero line if 0 is inside the range, and light grid lines at the given ticks. */
  H.frame = function (ctx, P, C, o) {
    o = o || {};
    var b = P.b;
    ctx.save(); ctx.fillStyle = C.a + '08'; ctx.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(b.x0 + 0.5, b.y0 + 0.5, b.x1 - b.x0, b.y1 - b.y0); ctx.restore();
    (o.xt || []).forEach(function (v) { var x = P.X(v); K.line(ctx, x, b.y0, x, b.y1, C.line + '99', 1); });
    (o.yt || []).forEach(function (v) { var y = P.Y(v); K.line(ctx, b.x0, y, b.x1, y, C.line + '99', 1); });
    if (!o.nozero && P.yr[0] < 0 && P.yr[1] > 0) K.line(ctx, b.x0, P.Y(0), b.x1, P.Y(0), C.muted + 'aa', 1);
  };
  /* Tick labels under the x axis and left of the y axis. lx(v) and ly(v) give the text. */
  H.ticks = function (ctx, P, C, xt, lx, yt, ly) {
    var b = P.b;
    (xt || []).forEach(function (v) { K.text(ctx, lx ? lx(v) : String(v), P.X(v), b.y1 + 11, C.muted, K.NUMS, 'center'); });
    (yt || []).forEach(function (v) { K.text(ctx, ly ? ly(v) : String(v), b.x0 - 5, P.Y(v), C.muted, K.NUMS, 'right'); });
  };
  /* A curve through n+1 points of fn on [a, b] (values outside the y range are clipped by the box). */
  H.curve = function (ctx, P, fn, a, b, n, color, w, dash) {
    var k, x, y, bb = P.b;
    ctx.save(); ctx.beginPath(); ctx.rect(bb.x0, bb.y0 - 1, bb.x1 - bb.x0, bb.y1 - bb.y0 + 2); ctx.clip();
    ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (k = 0; k <= n; k++) { x = a + (b - a) * k / n; y = fn(x); if (k) ctx.lineTo(P.X(x), P.Y(y)); else ctx.moveTo(P.X(x), P.Y(y)); }
    ctx.stroke(); ctx.restore();
  };
  /* A polyline through arrays xs, ys (values), clipped to the box. */
  H.poly = function (ctx, P, xs, ys, color, w, dash) {
    var k, bb = P.b;
    ctx.save(); ctx.beginPath(); ctx.rect(bb.x0, bb.y0 - 1, bb.x1 - bb.x0, bb.y1 - bb.y0 + 2); ctx.clip();
    ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (k = 0; k < xs.length; k++) { if (k) ctx.lineTo(P.X(xs[k]), P.Y(ys[k])); else ctx.moveTo(P.X(xs[k]), P.Y(ys[k])); }
    ctx.stroke(); ctx.restore();
  };
  /* A step to the nearest allowed value of a slider. */
  H.step = function (v, step, lo, hi) { return K.clamp(Math.round(v / step) * step, lo, hi); };
  /* A legend in one row, above a plot: [color, words] items laid out from the right edge xr leftwards. */
  H.legendRow = function (ctx, rows, xr, y, C) {
    var x = xr;
    rows.forEach(function (r) {
      ctx.save(); ctx.fillStyle = r[0]; ctx.fillRect(x - 12, y - 5, 12, 10); ctx.font = K.SMALL; var tw = ctx.measureText(r[1]).width; ctx.restore();
      K.text(ctx, r[1], x - 18, y, C.muted, K.SMALL, 'right', true);
      x -= tw + 36;
    });
  };
  /* A small charged ball: + or - inside a coloured disc. */
  H.charge = function (ctx, x, y, r, sign, C) {
    var col = sign > 0 ? C.b : C.a;
    K.dot(ctx, x, y, r * 1.6, col + '22'); K.dot(ctx, x, y, r, col);
    ctx.save(); ctx.strokeStyle = C.bg || '#060a19'; ctx.lineWidth = Math.max(2, r / 4); ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); if (sign > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
    ctx.stroke(); ctx.restore();
  };
})();
