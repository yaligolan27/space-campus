/* Chapter 12 (image processing and compression): helpers shared by the topic files. Everything hangs on window.CH12.
   Uses the course kit (window.ApolloKit) for drawing; nothing here registers a simulation.
   The one test image of the chapter is a synthetic landscape built here in code (fields, a river, a road, a village, a wood),
   160 x 120 pixels in four bands, made once and kept. Fact log: plan/01-sources.md (ids in brackets). */
(function () {
  'use strict';
  var K = window.ApolloKit, PI = Math.PI;
  var H = window.CH12 = {};

  /* ---- constants ---- */
  H.W = 160; H.H = 120;            // pixels of the test image (small, so every filter runs in a few milliseconds on a phone)
  H.N = H.W * H.H;
  H.S2_RAW = 1.3e9;                // bit/s, Sentinel-2 MSI before on-board compression [f6]
  H.S2_COMP = 450e6;               // bit/s, after compression [f6]
  H.S2_DOWN = 560e6;               // bit/s, X-band downlink [f8]
  H.S2_MEM = 2.4e12;               // bit, mass memory [f9]
  H.S2_IMG = 17;                   // min, average imaging time per orbit (maximum about 32) [f10]
  H.S2_ORBIT = 101;                // min, orbital period [f12]

  /* ---- random numbers with a seed, so a picture does not jump on every redraw ---- */
  H.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    return function () {                                     // mulberry32: uniform in [0, 1)
      a = (a + 0x6D2B79F5) >>> 0; var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  H.gauss = function (r) { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * PI * v); };

  /* ---- the landscape ----
     Surface classes and a typical reflectance in four bands (blue, green, red, near infrared), as fractions.
     Rough textbook values, in the same spirit as chapter 8 (healthy leaves: red about 5%, near infrared about 45%). */
  var CLS = H.CLS = {
    water:  { he: 'מים',            r: [0.06, 0.05, 0.03, 0.01] },
    crop:   { he: 'שדה ירוק',       r: [0.04, 0.08, 0.05, 0.45] },
    dry:    { he: 'שדה יבש',        r: [0.07, 0.10, 0.13, 0.28] },
    soil:   { he: 'אדמה חרושה',     r: [0.10, 0.14, 0.19, 0.25] },
    forest: { he: 'חורש',           r: [0.03, 0.05, 0.03, 0.30] },
    road:   { he: 'כביש',           r: [0.08, 0.09, 0.10, 0.12] },
    roof:   { he: 'גג בטון',        r: [0.25, 0.27, 0.28, 0.30] },
    tile:   { he: 'גג רעפים',       r: [0.10, 0.12, 0.25, 0.30] },
    shadow: { he: 'צל',             r: [0.02, 0.02, 0.02, 0.04] },
    sand:   { he: 'גדת חול',        r: [0.12, 0.14, 0.16, 0.22] },
    garden: { he: 'גינה',           r: [0.05, 0.09, 0.06, 0.38] }
  };
  var KEYS = Object.keys(CLS);
  H.BANDS = [{ id: 'B', he: 'כחול' }, { id: 'G', he: 'ירוק' }, { id: 'R', he: 'אדום' }, { id: 'N', he: 'אינפרה-אדום קרוב' }];

  /* Smooth value noise on a coarse grid, bilinear, for textures inside fields and the wood. */
  function valueNoise(seed, cell) {
    var r = H.rng(seed), gw = Math.ceil(H.W / cell) + 2, gh = Math.ceil(H.H / cell) + 2, g = new Float32Array(gw * gh), k;
    for (k = 0; k < g.length; k++) g[k] = r() * 2 - 1;
    return function (x, y) {
      var fx = x / cell, fy = y / cell, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j;
      u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      var a = g[j * gw + i], b = g[j * gw + i + 1], c = g[(j + 1) * gw + i], d = g[(j + 1) * gw + i + 1];
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  }

  var scene = null;
  H.scene = function () {
    if (scene) return scene;
    var W = H.W, Hh = H.H, n = H.N, cls = new Uint8Array(n), tex = new Float32Array(n), r = H.rng(12), x, y, k;
    var n1 = valueNoise(5, 9), n2 = valueNoise(9, 4), n3 = valueNoise(21, 14);
    /* fields: a grid of parcels, turned by 8 degrees, each with its own crop; some have plough lines */
    var ang = 8 * PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), PW = 27, PH = 22, crops = {}, rows = {}, gains = {};
    var pick = ['crop', 'dry', 'soil', 'crop', 'dry', 'crop', 'soil', 'crop'];
    function parcel(x, y) {
      var u = x * ca + y * sa + 7, v = -x * sa + y * ca + 31, i = Math.floor(u / PW), j = Math.floor(v / PH), key = i + ',' + j;
      if (!(key in crops)) { crops[key] = pick[Math.floor(r() * pick.length)]; rows[key] = r() < 0.5; gains[key] = 0.16 * (r() - 0.5); }
      var du = u - i * PW, dv = v - j * PH, edge = du < 1 || dv < 1;
      return { c: crops[key], rows: rows[key], u: u, edge: edge, gain: gains[key] };   // gain: each parcel a little brighter or darker (soil, moisture, growth)
    }
    for (y = 0; y < Hh; y++) for (x = 0; x < W; x++) {
      k = y * W + x;
      var p = parcel(x, y), c = p.edge ? 'dry' : p.c, t = 0.05 * n1(x, y) + 0.03 * n2(x, y) + (p.edge ? 0 : p.gain);
      if (p.rows && !p.edge && (c === 'crop' || c === 'soil')) t += (Math.floor(p.u) % 3 === 0 ? -0.09 : 0.02);
      /* the wood, lower right: a blob with a ragged edge */
      var fb = Math.hypot((x - 138) / 30, (y - 104) / 22) + 0.25 * n3(x, y);
      if (fb < 1) { c = 'forest'; t = 0.18 * n2(x, y) + 0.08 * n1(x, y); }
      cls[k] = KEYS.indexOf(c); tex[k] = t;
    }
    /* the river: from the top edge to the bottom, meandering, with sand banks */
    for (y = 0; y < Hh; y++) {
      var xc = 34 + 11 * Math.sin(y / 15) + 0.22 * y, hw = 2.6 + 0.8 * Math.sin(y / 9 + 1);
      for (x = Math.floor(xc - hw - 2); x <= Math.ceil(xc + hw + 2); x++) {
        if (x < 0 || x >= W) continue; k = y * W + x;
        var d = Math.abs(x - xc);
        if (d <= hw) { cls[k] = KEYS.indexOf('water'); tex[k] = 0.04 * n2(x, y); }
        else if (d <= hw + 1.3) { cls[k] = KEYS.indexOf('sand'); tex[k] = 0.04 * n2(x, y); }
      }
    }
    /* the main road: a straight line across, two pixels wide; it crosses the river on a bridge */
    for (x = 0; x < W; x++) {
      var yc = 92 - 0.17 * x;
      for (y = Math.floor(yc - 1); y <= Math.ceil(yc + 1); y++) {
        if (y < 0 || y >= Hh) continue; k = y * W + x;
        if (Math.abs(y - yc) <= 1.05) { cls[k] = KEYS.indexOf('road'); tex[k] = 0.02 * n2(x, y); }
      }
    }
    /* the village, upper right: streets, houses with concrete or tiled roofs, shadows to the lower right, gardens */
    var vx0 = 98, vx1 = 154, vy0 = 12, vy1 = 58;
    for (y = vy0; y < vy1; y++) for (x = vx0; x < vx1; x++) { k = y * W + x; cls[k] = KEYS.indexOf('garden'); tex[k] = 0.06 * n2(x, y); }
    for (y = vy0; y < vy1; y++) for (x = vx0; x < vx1; x++) {
      k = y * W + x;
      if ((x - vx0) % 14 < 2 || (y - vy0) % 12 < 2) { cls[k] = KEYS.indexOf('road'); tex[k] = 0.02 * n2(x, y); }
    }
    for (var by = vy0 + 3; by < vy1 - 4; by += 12) for (var bx = vx0 + 3; bx < vx1 - 4; bx += 14) {
      for (var h = 0; h < 2; h++) {
        var hx = bx + h * 6 + Math.floor(r() * 2), hy = by + Math.floor(r() * 3), hw2 = 4 + Math.floor(r() * 2), hh = 3 + Math.floor(r() * 3);
        var roof = r() < 0.55 ? 'roof' : 'tile';
        for (y = hy; y < hy + hh + 1; y++) for (x = hx; x < hx + hw2 + 1; x++) {
          if (x >= vx1 || y >= vy1) continue; k = y * W + x;
          var inside = x < hx + hw2 && y < hy + hh;
          if (inside) { cls[k] = KEYS.indexOf(roof); tex[k] = 0.02 * n2(x, y); }
          else if (cls[k] !== KEYS.indexOf('road')) { cls[k] = KEYS.indexOf('shadow'); tex[k] = 0; }
        }
      }
    }
    /* a farm track from the village down to the road, one pixel wide */
    for (y = vy1; y < 80; y++) { x = 126 + Math.round(2 * Math.sin(y / 6)); k = y * W + x; if (cls[k] !== KEYS.indexOf('forest')) { cls[k] = KEYS.indexOf('soil'); tex[k] = 0.1; } }
    /* reflectance in four bands, with a little sensor noise */
    var bands = [0, 1, 2, 3].map(function () { return new Float32Array(n); });
    for (k = 0; k < n; k++) {
      var rr = CLS[KEYS[cls[k]]].r, g = 1 + tex[k];
      for (var b = 0; b < 4; b++) bands[b][k] = Math.max(0.003, rr[b] * g * (1 + 0.025 * H.gauss(r)));
    }
    /* the grey image: a visible-light panchromatic band (mean of green and red), on a gentle curve to 0..255 */
    var grey = new Uint8Array(n);
    for (k = 0; k < n; k++) grey[k] = H.toByte(0.5 * (bands[1][k] + bands[2][k]));
    scene = { cls: cls, bands: bands, grey: grey };
    return scene;
  };
  /* Reflectance to a display byte: 30% reflectance is full white, with a mild curve that lifts the dark end. */
  H.toByte = function (refl) { return Math.round(255 * Math.pow(K.clamp(refl / 0.30, 0, 1), 0.8)); };
  /* Reflectance to an 8-bit measured value, linear, saturating at 50% (what the readouts call "the value in the band"). */
  H.dn8 = function (refl) { return Math.round(255 * K.clamp(refl / 0.5, 0, 1)); };
  H.className = function (k) { return CLS[KEYS[H.scene().cls[k]]].he; };
  H.classKey = function (k) { return KEYS[H.scene().cls[k]]; };

  /* Versions of the grey image, for the histogram topic. */
  var variants = {};
  H.variant = function (name) {
    if (variants[name]) return variants[name];
    var g = H.scene().grey, out = new Uint8Array(H.N), k, v;
    for (k = 0; k < H.N; k++) {
      v = g[k];
      if (name === 'dark') v = 6 + v * 0.30;                       // under-exposed: everything squeezed to the left
      else if (name === 'bright') v = 255 - (255 - v) * 0.32;      // over-exposed
      else if (name === 'hazy') v = 98 + v * 0.27;                 // haze: an offset from scattered light and a loss of contrast
      else if (name === 'gloom') v = 255 * Math.pow(v / 255, 2.2) + 2;   // a dark scene with a bright village: a long tail to the right
      out[k] = K.clamp(Math.round(v), 0, 255);
    }
    return (variants[name] = out);
  };

  /* ---- drawing images ---- */
  var off = null;
  function offscreen(w, h) { if (!off) off = document.createElement('canvas'); off.width = w; off.height = h; return off; }
  /* A grey image (values 0..255) of w x h pixels, drawn as big square pixels into the box x, y, dw, dh. map(v) -> 0..255 optional. */
  H.drawGrey = function (ctx, a, w, h, x, y, dw, dh, map) {
    var o = offscreen(w, h), c = o.getContext('2d'), d = c.createImageData(w, h), k, v;
    for (k = 0; k < w * h; k++) { v = map ? map(a[k]) : a[k]; d.data[4 * k] = d.data[4 * k + 1] = d.data[4 * k + 2] = v; d.data[4 * k + 3] = 255; }
    c.putImageData(d, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(o, x, y, dw, dh); ctx.restore();
  };
  /* A colour image from three arrays of bytes. */
  H.drawRGB = function (ctx, R, G, B, w, h, x, y, dw, dh) {
    var o = offscreen(w, h), c = o.getContext('2d'), d = c.createImageData(w, h), k;
    for (k = 0; k < w * h; k++) { d.data[4 * k] = R[k]; d.data[4 * k + 1] = G[k]; d.data[4 * k + 2] = B[k]; d.data[4 * k + 3] = 255; }
    c.putImageData(d, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(o, x, y, dw, dh); ctx.restore();
  };
  /* True colour of the landscape as three byte arrays (cached). */
  var tc = null;
  H.trueColor = function () {
    if (tc) return tc;
    var S = H.scene(), R = new Uint8Array(H.N), G = new Uint8Array(H.N), B = new Uint8Array(H.N), k;
    for (k = 0; k < H.N; k++) { R[k] = H.toByte(S.bands[2][k]); G[k] = H.toByte(S.bands[1][k]); B[k] = H.toByte(S.bands[0][k]); }
    return (tc = { R: R, G: G, B: B });
  };
  /* The largest box of the image's shape that fits in w x h, centred; returns { x, y, w, h, s } (s = screen px per pixel). */
  H.fit = function (bx, by, bw, bh, iw, ih) {
    var s = Math.min(bw / (iw || H.W), bh / (ih || H.H)), w = s * (iw || H.W), h = s * (ih || H.H);
    return { x: bx + (bw - w) / 2, y: by + (bh - h) / 2, w: w, h: h, s: s };
  };
  /* A thin frame around an image box. */
  H.frameImg = function (ctx, L, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(L.x - 0.5, L.y - 0.5, L.w + 1, L.h + 1); ctx.restore(); };

  /* ---- statistics ---- */
  H.hist = function (a) { var h = new Uint32Array(256), k; for (k = 0; k < a.length; k++) h[a[k]]++; return h; };
  H.distinct = function (a) { var h = H.hist(a), n = 0, k; for (k = 0; k < 256; k++) if (h[k]) n++; return n; };
  H.rmse = function (a, b) { var s = 0, k, d; for (k = 0; k < a.length; k++) { d = a[k] - b[k]; s += d * d; } return Math.sqrt(s / a.length); };
  /* First-order entropy in bits per symbol of an array of integers in [lo, hi]. [f34] */
  H.entropy = function (a, lo, hi) {
    var n = hi - lo + 1, c = new Uint32Array(n), k, e = 0, p;
    for (k = 0; k < a.length; k++) c[a[k] - lo]++;
    for (k = 0; k < n; k++) if (c[k]) { p = c[k] / a.length; e -= p * Math.log(p) / Math.LN2; }
    return e;
  };

  /* ---- noise and filters ---- */
  /* Gaussian noise of spread sigma (grey levels), or salt and pepper on a fraction p of the pixels. Seeded. */
  H.addNoise = function (a, type, amount, seed) {
    var r = H.rng(seed || 77), out = new Uint8Array(a.length), k, v;
    for (k = 0; k < a.length; k++) {
      v = a[k];
      if (type === 'gauss') v = v + amount * H.gauss(r);
      else { var u = r(); if (u < amount / 2) v = 0; else if (u < amount) v = 255; }
      out[k] = K.clamp(Math.round(v), 0, 255);
    }
    return out;
  };
  /* Value at (x, y), with the nearest pixel inside the image used beyond the edge. */
  function at(a, w, h, x, y) { return a[K.clamp(y, 0, h - 1) * w + K.clamp(x, 0, w - 1)]; }
  H.at = at;
  /* Mean (box) filter of size s x s (s odd). [f31] */
  H.meanFilter = function (a, w, h, s) {
    var out = new Uint8Array(w * h), r = (s - 1) / 2, x, y, i, j, sum;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      sum = 0; for (j = -r; j <= r; j++) for (i = -r; i <= r; i++) sum += at(a, w, h, x + i, y + j);
      out[y * w + x] = Math.round(sum / (s * s));
    }
    return out;
  };
  /* Median filter of size s x s: sort the window, take the middle. [f30] */
  H.medianFilter = function (a, w, h, s) {
    var out = new Uint8Array(w * h), r = (s - 1) / 2, buf = new Uint8Array(s * s), x, y, i, j, m;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      m = 0; for (j = -r; j <= r; j++) for (i = -r; i <= r; i++) buf[m++] = at(a, w, h, x + i, y + j);
      buf.sort(); out[y * w + x] = buf[(s * s - 1) / 2];
    }
    return out;
  };
  /* Unsharp masking: g = f + k (f - blur(f)), blur = 3 x 3 mean. [f32] Returns floats (not clipped) and bytes. */
  H.sharpen = function (a, w, h, k) {
    var b = H.meanFilter(a, w, h, 3), f = new Float32Array(w * h), out = new Uint8Array(w * h), i;
    for (i = 0; i < w * h; i++) { f[i] = a[i] + k * (a[i] - b[i]); out[i] = K.clamp(Math.round(f[i]), 0, 255); }
    return { f: f, b: out };
  };
  /* A softened copy (3 x 3 mean), standing in for a slightly blurred camera. */
  var soft = null;
  H.soft = function () { return soft || (soft = H.meanFilter(H.scene().grey, H.W, H.H, 3)); };

  /* ---- the 8 x 8 DCT used by JPEG [f19, f21] ---- */
  var CT = new Float64Array(64), u, x;
  for (u = 0; u < 8; u++) for (x = 0; x < 8; x++) CT[u * 8 + x] = (u === 0 ? Math.SQRT1_2 : 1) * 0.5 * Math.cos((2 * x + 1) * u * PI / 16);
  H.CT = CT;
  /* Forward 2-D DCT of 64 values (row-major, level-shifted by the caller). */
  H.dct8 = function (f) {
    var t = new Float64Array(64), F = new Float64Array(64), i, j, k, s;
    for (i = 0; i < 8; i++) for (u = 0; u < 8; u++) { s = 0; for (k = 0; k < 8; k++) s += CT[u * 8 + k] * f[i * 8 + k]; t[i * 8 + u] = s; }
    for (j = 0; j < 8; j++) for (u = 0; u < 8; u++) { s = 0; for (k = 0; k < 8; k++) s += CT[u * 8 + k] * t[k * 8 + j]; F[u * 8 + j] = s; }
    return F;
  };
  H.idct8 = function (F) {
    var t = new Float64Array(64), f = new Float64Array(64), i, j, k, s;
    for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) { s = 0; for (k = 0; k < 8; k++) s += CT[k * 8 + i] * F[k * 8 + j]; t[i * 8 + j] = s; }
    for (i = 0; i < 8; i++) for (j = 0; j < 8; j++) { s = 0; for (k = 0; k < 8; k++) s += CT[k * 8 + j] * t[i * 8 + k]; f[i * 8 + j] = s; }
    return f;
  };
  /* Zigzag order: ZZ[n] = index (row * 8 + col) of the n-th coefficient. */
  H.ZZ = (function () {
    var z = [], s, i;
    for (s = 0; s < 15; s++) {
      var cells = [];
      for (i = 0; i <= s; i++) { var r = i, c = s - i; if (r < 8 && c < 8) cells.push(r * 8 + c); }
      if (s % 2 === 0) cells.reverse();
      z = z.concat(cells);
    }
    return z;
  })();
  /* Luminance quantisation table of the JPEG standard (T.81, Annex K) and the usual quality scaling. [f35] */
  H.QT = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62,
    18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
  H.qtable = function (q) {
    var s = q < 50 ? 5000 / q : 200 - 2 * q, t = new Float64Array(64), k;
    for (k = 0; k < 64; k++) t[k] = K.clamp(Math.floor((H.QT[k] * s + 50) / 100), 1, 255);
    return t;
  };
  /* The 8 x 8 block of image a (w wide) whose top-left pixel is (bx, by), level-shifted to -128..127. */
  H.block = function (a, w, bx, by) { var f = new Float64Array(64), i, j; for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) f[j * 8 + i] = a[(by + j) * w + bx + i] - 128; return f; };
  /* Bits a JPEG-like coder would spend on one quantised block (an estimate: size category plus a run/size code per non-zero
     coefficient, a DC difference, and an end-of-block code). Good enough to compare quality settings, not a real coder. */
  H.blockBits = function (qz, prevDC) {
    function cat(v) { v = Math.abs(v); var c = 0; while (v) { c++; v >>= 1; } return c; }
    var bits = 0, k, run = 0, z = H.ZZ;
    var dd = qz[0] - (prevDC || 0); bits += 2 + cat(dd) + cat(dd);
    for (k = 1; k < 64; k++) {
      var v = qz[z[k]];
      if (!v) { run++; continue; }
      while (run > 15) { bits += 11; run -= 16; }
      bits += 4 + cat(v) + (run > 3 ? 4 : 2); run = 0;
    }
    if (run) bits += 4;
    return bits;
  };

  /* ---- numbers in Hebrew ---- */
  var fmt = H.fmt = K.fmt;
  H.sig = function (v, n) {
    if (!isFinite(v)) return '∞'; if (v === 0) return '0';
    var d = Math.min(6, Math.max(0, (n || 3) - 1 - Math.floor(Math.log(Math.abs(v)) / Math.LN10)));
    var s = String(+v.toFixed(d)), dot = s.indexOf('.');
    return fmt(+s, dot < 0 || s.indexOf('e') >= 0 ? 0 : s.length - dot - 1);
  };
  H.ltr = function (s) { return '<bdi dir="ltr">' + s + '</bdi>'; };
  H.pct = function (v, d) { return fmt(100 * v, d == null ? 0 : d) + '%'; };
  /* Bits as a tidy size: bits, bytes, kilobytes... (1 kilobyte = 1,000 bytes here). */
  H.size = function (bits, n) {
    var B = bits / 8;
    return bits < 1000 ? fmt(Math.round(bits)) + ' ביט' : B < 1e3 ? H.sig(B, n || 3) + ' בייט' : B < 1e6 ? H.sig(B / 1e3, n || 3) + ' קילובייט' :
      B < 1e9 ? H.sig(B / 1e6, n || 3) + ' מגה-בייט' : B < 1e12 ? H.sig(B / 1e9, n || 3) + ' גיגה-בייט' : H.sig(B / 1e12, n || 3) + ' טרה-בייט';
  };
  H.gbit = function (bits, n) { return bits >= 1e12 ? H.sig(bits / 1e12, n || 3) + ' טרה-ביט' : bits >= 1e9 ? H.sig(bits / 1e9, n || 3) + ' גיגה-ביט' : H.sig(bits / 1e6, n || 3) + ' מגה-ביט'; };

  /* ---- plotting: a box with linear axes (same shape as chapter 9) ---- */
  H.axes = function (b, xr, yr) {
    function f(v, r) { return (v - r[0]) / (r[1] - r[0]); }
    return {
      b: b, xr: xr, yr: yr,
      X: function (v) { return b.x0 + f(v, xr) * (b.x1 - b.x0); },
      Y: function (v) { return b.y1 - f(v, yr) * (b.y1 - b.y0); },
      vx: function (px) { return xr[0] + (px - b.x0) / (b.x1 - b.x0) * (xr[1] - xr[0]); },
      vy: function (py) { return yr[0] + (b.y1 - py) / (b.y1 - b.y0) * (yr[1] - yr[0]); }
    };
  };
  H.frame = function (ctx, P, C) {
    var b = P.b;
    ctx.save(); ctx.fillStyle = C.a + '08'; ctx.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(b.x0 + 0.5, b.y0 + 0.5, b.x1 - b.x0, b.y1 - b.y0); ctx.restore();
  };
  /* A histogram (256 counts) as bars in plot P; color, and an optional highlight range [lo, hi] in another color. Log-free:
     the y scale is set by ymax (the tallest bar by default, but a single spike may be capped). */
  H.bars = function (ctx, P, h, color, o) {
    o = o || {};
    var b = P.b, bw = (b.x1 - b.x0) / 256, k, ymax = P.yr[1];
    ctx.save();
    for (k = 0; k < 256; k++) {
      if (!h[k]) continue;
      var hh = Math.min(1, h[k] / ymax) * (b.y1 - b.y0), x = b.x0 + k * bw;
      ctx.fillStyle = (o.hl && k >= o.hl[0] && k <= o.hl[1]) ? o.hlColor : color;
      ctx.fillRect(x, b.y1 - hh, Math.max(1, bw - (bw > 2 ? 0.4 : 0)), hh);
    }
    ctx.restore();
  };
  /* The tallest bar ignoring the two ends (0 and 255 can hold a spike after clipping), with headroom. */
  H.hmax = function (h) { var m = 1, k; for (k = 1; k < 255; k++) if (h[k] > m) m = h[k]; return m * 1.08; };
  /* A grey ramp under a value axis, from 0 (black) to 255 (white): the axis of every histogram in the chapter. */
  H.ramp = function (ctx, P, y, hgt) {
    var b = P.b, g = ctx.createLinearGradient(b.x0, 0, b.x1, 0);
    g.addColorStop(0, '#000000'); g.addColorStop(1, '#ffffff');
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(b.x0, y, b.x1 - b.x0, hgt || 6); ctx.restore();
  };
  H.step = function (v, step, lo, hi) { return K.clamp(Math.round(v / step) * step, lo, hi); };
  /* Text that fits: shrinks the font until the string is at most maxw wide. */
  H.fitText = function (ctx, s, x, y, color, px, maxw, align, rtl, weight) {
    var f = px; ctx.save(); do { ctx.font = (weight || '600') + ' ' + f + 'px "Noto Sans Hebrew", sans-serif'; f -= 1; } while (ctx.measureText(s).width > maxw && f > 8); ctx.restore();
    K.text(ctx, s, x, y, color, (weight || '600') + ' ' + (f + 1) + 'px "Noto Sans Hebrew", sans-serif', align, rtl);
  };
})();
