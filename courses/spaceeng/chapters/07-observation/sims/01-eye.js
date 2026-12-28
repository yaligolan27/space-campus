/* The camera of "our satellite" and real satellite pictures as numbers, for the simulations of chapter 7 (Earth observation).
   Everything hangs on window.Eye. The pictures (campus/assets/ground/see-*.webp) hold measured values, one band under the other, so
   every simulation computes on what a satellite really measured. Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab) and the course
   kit. Registers no simulation. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye = {}, D = L.D, RE = 6371, H = 700;
  E.RE = RE; E.H = H; E.V = 6.76;      /* km; km; km in a second along the ground */
  E.CAM = { open: 0.2, f: 0.91, det: 6.5e-6, n: 12000, p: 5, line: 5 / 6760, sum: 32 };      /* metres, metres, metres, pixels in a line, metres on the ground, seconds, lines added */

  /* ---- pictures as numbers ---- */
  var raw = {}, cut = {};
  /* the numbers of a picture { w, h, d }, or null until it arrives (redraw is called then) */
  E.read = function (name, redraw) {
    if (raw[name]) return raw[name]; var im = S.shot(name, redraw); if (!im) return null;
    var c = document.createElement('canvas'), x; c.width = im.width; c.height = im.height; x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    try { return (raw[name] = { w: im.width, h: im.height, d: x.getImageData(0, 0, im.width, im.height).data, im: im }); } catch (e) { return null; }
  };
  /* a grey picture whose bands stand one under the other: a share of the sunlight that comes back, for each band and pixel */
  E.bands = function (name, keys, top, redraw) {
    if (cut[name]) return cut[name]; var p = E.read(name, redraw); if (!p) return null;
    var h = Math.round(p.h / keys.length), n = p.w * h, o = { w: p.w, h: h }, look = new Float32Array(256), i; for (i = 0; i < 256; i++) look[i] = top * i * i / 65025;
    keys.forEach(function (k, j) { var a = o[k] = new Float32Array(n), s = 4 * j * n; for (i = 0; i < n; i++) a[i] = look[p.d[s + 4 * i]]; }); return (cut[name] = o);
  };
  E.farm = function (r) { return E.bands('see-farm', ['blue', 'green', 'red', 'edge', 'nir', 'swir'], 0.8, r); };      /* 10 metres to a pixel */
  E.island = function (r) { return E.bands('see-island', ['blue', 'red', 'nir'], 0.3, r); };      /* 10 metres to a pixel */
  E.at = function (o, k, x, y, r) { var s = 0, n = 0, i, j; r = r || 0; for (j = Math.max(0, y - r); j <= Math.min(o.h - 1, y + r); j++) for (i = Math.max(0, x - r); i <= Math.min(o.w - 1, x + r); i++) { s += o[k][j * o.w + i]; n++; } return s / n; };
  E.BANDS = [['blue', 490, 'כחול', '#6ea0ff'], ['green', 560, 'ירוק', '#5fd584'], ['red', 665, 'אדום', '#ff6f66'], ['edge', 705, 'סף האדום', '#d0587c'], ['nir', 842, 'תת-אדום קרוב', '#c39bff'], ['swir', 1610, 'תת-אדום קצר', '#e8b06a']];
  E.band = function (k) { for (var i = 0; i < E.BANDS.length; i++) if (E.BANDS[i][0] === k) return E.BANDS[i]; return null; };

  /* ---- a sheet to paint pixels on ---- */
  E.sheet = function (w, h) {
    var c = document.createElement('canvas'), x, im, i; c.width = w; c.height = h; x = c.getContext('2d'); im = x.createImageData(w, h); for (i = 3; i < im.data.length; i += 4) im.data[i] = 255;
    return { c: c, w: w, h: h, d: im.data, done: function () { x.putImageData(im, 0, 0); return c; } };
  };
  /* fn(i, o) writes the colour of the pixel i, 0 to 1, into o[0], o[1], o[2] */
  E.fill = function (s, fn) { var i, n = s.w * s.h, d = s.d, o = [0, 0, 0], a, b; for (i = 0; i < n; i++) { fn(i, o); for (a = 0; a < 3; a++) { b = o[a]; d[4 * i + a] = b < 0 ? 0 : b > 1 ? 255 : b * 255; } } s.done(); return s; };
  E.tone = function (v, top, g) { v /= top; return v <= 0 ? 0 : v >= 1 ? 1 : Math.pow(v, g || 0.6); };
  var eyes = {};
  E.eye = function (o, key, top) { if (eyes[key]) return eyes[key]; top = top || 0.28; return (eyes[key] = E.fill(E.sheet(o.w, o.h), function (i, q) { q[0] = E.tone(o.red[i], top); q[1] = E.tone(o.green[i], top); q[2] = E.tone(o.blue[i], top); })); };

  /* Where a picture of w by h stands in the part r of the figure: whole ('fit') or filling it ('fill', ax and ay say which part stays, 0 to 1). */
  E.place = function (r, w, h, how, ax, ay) {
    var k = how === 'fill' ? Math.max(r.w / w, r.h / h) : Math.min(r.w / w, r.h / h), W = w * k, Q = h * k, x = r.x + (r.w - W) * (ax == null ? 0.5 : ax), y = r.y + (r.h - Q) * (ay == null ? 0.5 : ay), b = { x: Math.max(x, r.x), y: Math.max(y, r.y) };
    b.w = Math.min(x + W, r.x + r.w) - b.x; b.h = Math.min(y + Q, r.y + r.h) - b.y;
    return { x: x, y: y, w: W, h: Q, k: k, box: b, X: function (p) { return x + p * k; }, Y: function (p) { return y + p * k; }, PX: function (s) { return K.clamp(Math.floor((s - x) / k), 0, w - 1); }, PY: function (s) { return K.clamp(Math.floor((s - y) / k), 0, h - 1); } };
  };
  /* smooth: false shows the pixels themselves. part: [x, y, w, h] of the picture that is spread over the place */
  E.show = function (ctx, im, P, smooth, part) {
    ctx.save(); ctx.beginPath(); ctx.rect(P.box.x, P.box.y, P.box.w, P.box.h); ctx.clip(); ctx.imageSmoothingEnabled = smooth !== false; ctx.imageSmoothingQuality = 'high';
    if (part) ctx.drawImage(im, part[0], part[1], part[2], part[3], P.x, P.y, P.w, P.h); else ctx.drawImage(im, P.x, P.y, P.w, P.h); ctx.restore();
  };
  E.inside = function (P, x, y) { return x >= P.box.x && x <= P.box.x + P.box.w && y >= P.box.y && y <= P.box.y + P.box.h; };
  E.wait = function (ctx, r, C) { ctx.canvas.waits = true; L.rect(ctx, r.x, r.y, r.w, r.h, 'rgba(255,255,255,0.04)'); K.text(ctx, 'הצילום נטען', r.x + r.w / 2, r.y + r.h / 2, C.muted, K.SMALL, 'center', true); };
  /* the mark of a point on a picture. room: the place of the picture; the word stays whole inside it, also when a hand takes the point to the edge */
  E.mark = function (ctx, x, y, color, s, on, room) {
    ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; [0, 1].forEach(function (k) { if (k) { ctx.lineWidth = 2.5; ctx.strokeStyle = color; } ctx.beginPath(); ctx.arc(x, y, on ? 13 : 11, 0, 7); ctx.stroke(); }); ctx.restore(); K.dot(ctx, x, y, 2, color);
    if (s) L.pill(ctx, s, x, room && y - 38 < room.y ? y + 25 : y - 25, color, { h: 20, 'in': room });
  };
  /* a curtain that is pulled over a picture: x of its edge, with a handle in the middle */
  E.curtain = function (ctx, P, x) { K.line(ctx, x, P.box.y, x, P.box.y + P.box.h, 'rgba(0,0,0,0.5)', 5); K.line(ctx, x, P.box.y, x, P.box.y + P.box.h, '#FFFFFF', 2); var y = P.box.y + P.box.h * 0.5; ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fill(); ctx.strokeStyle = '#10161f'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 3.5, y - 4.5); ctx.lineTo(x - 7.5, y); ctx.lineTo(x - 3.5, y + 4.5); ctx.moveTo(x + 3.5, y - 4.5); ctx.lineTo(x + 7.5, y); ctx.lineTo(x + 3.5, y + 4.5); ctx.stroke(); ctx.restore(); };

  /* ---- what a camera does to a picture ---- */
  /* average of squares of k by k pixels */
  E.bin = function (a, w, h, k) { var W = Math.floor(w / k), Q = Math.floor(h / k), o = new Float32Array(W * Q), x, y, i, j, s; for (y = 0; y < Q; y++) for (x = 0; x < W; x++) { s = 0; for (j = 0; j < k; j++) for (i = 0; i < k; i++) s += a[(y * k + j) * w + x * k + i]; o[y * W + x] = s / k / k; } return { a: o, w: W, h: Q }; };
  /* pixels of any size s (in pixels of the source), each the exact average of the area it covers */
  E.coarse = function (a, w, h, s) {
    var W = Math.max(1, Math.ceil(w / s - 1e-6)), Q = Math.max(1, Math.ceil(h / s - 1e-6)), t = new Float32Array(W * h), o = new Float32Array(W * Q), x, y, i, v, n, a0, a1, c;
    for (x = 0; x < W; x++) { a0 = x * s; a1 = a0 + s; for (y = 0; y < h; y++) { v = 0; n = 0; for (i = Math.floor(a0); i < a1 && i < w; i++) { c = Math.min(i + 1, a1) - Math.max(i, a0); v += a[y * w + i] * c; n += c; } t[y * W + x] = v / n; } }
    for (y = 0; y < Q; y++) { a0 = y * s; a1 = a0 + s; for (x = 0; x < W; x++) { v = 0; n = 0; for (i = Math.floor(a0); i < a1 && i < h; i++) { c = Math.min(i + 1, a1) - Math.max(i, a0); v += t[i * W + x] * c; n += c; } o[y * W + x] = v / n; } }
    return { a: o, w: W, h: Q };
  };
  function line(a, o, w, h, s, turn) {      /* a soft blur along the lines (or down the columns) */
    var r = Math.ceil(2.6 * s), g = [], i, t = 0, x, y, v, j, N = turn ? h : w, M = turn ? w : h; for (i = -r; i <= r; i++) { v = Math.exp(-i * i / 2 / s / s); g.push(v); t += v; }
    for (y = 0; y < M; y++) for (x = 0; x < N; x++) { v = 0; for (i = -r; i <= r; i++) { j = x + i; j = j < 0 ? 0 : j >= N ? N - 1 : j; v += g[i + r] * (turn ? a[j * w + y] : a[y * w + j]); } if (turn) o[x * w + y] = v / t; else o[y * w + x] = v / t; }
  }
  E.soft = function (a, w, h, s) { if (s < 0.15) return a; var t = new Float32Array(a.length), o = new Float32Array(a.length); line(a, t, w, h, s, false); line(t, o, w, h, s, true); return o; };
  /* the ground slides n pixels sideways while the picture is taken */
  E.smear = function (a, w, h, n) { if (n < 0.05) return a; var o = new Float32Array(a.length), m = Math.max(2, Math.ceil(n * 3)), x, y, k, q, i, f, v; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { v = 0; for (k = 0; k < m; k++) { q = K.clamp(x + n * ((k + 0.5) / m - 0.5), 0, w - 1.001); i = Math.floor(q); f = q - i; v += a[y * w + i] * (1 - f) + a[y * w + i + 1] * f; } o[y * w + x] = v / m; } return o; };
  /* a table of random numbers of a normal spread, always the same */
  var bell = null; E.bell = function () { if (bell) return bell; var n = 65536, s = 7, i; bell = new Float32Array(n); function r() { s = (s * 16807) % 2147483647; return s / 2147483647; } for (i = 0; i < n; i++) bell[i] = Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r()); return bell; };

  /* metres on the ground that light spreads over, for a telescope open metres wide, light of nm, km high */
  E.spread = function (open, nm, h) { return 1.22 * nm * 1e-9 * (h || H) * 1000 / open; };
  /* electrons that one line of the detector collects from a surface that returns the share rho (the Sun 45 degrees high): grows with the
     area of the opening, with the area of the pixel and with the time over it */
  E.electrons = function (rho, open, p) { return 28600 * rho * Math.pow(open / 0.2, 2) * Math.pow((p || 5) / 5, 3); };
  E.READ = 50;      /* electrons of noise when a line is read */
  E.clean = function (e) { return e / Math.sqrt(e + E.READ * E.READ); };      /* how many times the light is above its noise */
  /* looking sideways: tilt degrees -> { reach km from the point below, slant km, near: degrees above the horizon, down: metres of a pixel along the flight, side: across } */
  E.side = function (t, p) { var i = Math.asin(Math.min(1, (RE + H) / RE * Math.sin(t * D))), g = i - t * D, d = g < 1e-6 ? H : RE * Math.sin(g) / Math.sin(t * D); return { reach: RE * g, slant: d, near: 90 - i / D, down: (p || 5) * d / H, side: (p || 5) * d / H / Math.cos(i) }; };
  /* height of the Sun above the horizon. lat; day of the year; local hour of the Sun */
  E.sun = function (lat, day, hour) { var d = 23.44 * Math.sin((day - 80.5) / 365.25 * 2 * Math.PI) * D, a = (hour - 12) * 15 * D; return Math.asin(Math.sin(lat * D) * Math.sin(d) + Math.cos(lat * D) * Math.cos(d) * Math.cos(a)) / D; };
  /* The village of the chapter: houses with roofs of clay tiles or flat ones with a water heater, two roads, gardens, trees, cars and fields. One unit is 8 metres, x and y lie on the
     ground and z points up. The plan is plain JSON because tools/figures3d/village.py reads it from here and paints the two pictures: the ground from straight above, with the soft shade at the
     foot of everything that stands on it, and the sheet of skins (places in a sheet of 1024: x, y, width, height). Houses: x, y, length along x, along y, height, roof (g = gable, h = hipped,
     f = flat), colour. Trees: x, y, radius, kind. A thing beyond 8 units is drawn only where the ground has no edge (E.town(true)); there a tower of 40 metres stands in the place of one house. */
  var PLAN = {"half": 13, "edge": 8.5,
    "houses": [[-4.4, 1.9, 1.5, 1.1, 0.75, "g", 0], [-4.6, 4.3, 1.1, 1.45, 0.75, "h", 1], [-4.3, 6.8, 1.5, 1.1, 0.8, "f", 0], [1.2, 2.1, 1.6, 1.15, 0.8, "f", 1], [4.2, 2.3, 1.2, 1.3, 0.75, "g", 0], [0.9, 4.8, 1.2, 1.5, 0.75, "h", 0], [4.4, 5.3, 1.5, 1.1, 0.75, "g", 1], [6.9, 2.2, 1.4, 1.1, 0.8, "f", 0],
      [-3.7, -2.5, 1.5, 1.1, 0.75, "h", 1], [2.3, -2.6, 1.5, 1.2, 0.75, "g", 0], [5.2, -2.9, 1.2, 1.5, 0.75, "g", 1], [-6.4, -2.6, 1.2, 1.4, 0.8, "f", 1], [-3.6, -5.3, 1.5, 1.1, 0.75, "g", 0], [8.9, -2.7, 1.5, 1.1, 0.75, "h", 0], [-7.9, 2.2, 1.3, 1.1, 0.75, "h", 0], [10.2, 2.2, 1.2, 1.4, 0.75, "g", 1], [-10.2, -2.8, 1.5, 1.1, 0.75, "g", 0]],
    "blocks": [[-0.7, -2.9, 1.35, 1.35, 2.2]], "tower": [2.25, -2.75, 1.65, 1.5, 5.2],
    "roads": [[-13, -0.75, 13, 0.35], [-1.85, 0.35, -0.95, 13]], "parking": [[0.2, -3.6, 1.19, -3.0]], "zebra": [[-0.45, -0.72, 9, 1], [-1.82, 0.95, 7, 0]],
    "paths": [[-4.1, 0.35, -3.75, 1.4], [-4.1, 4.1, -1.85, 4.42], [-3.6, 6.65, -1.85, 6.97], [1.0, 0.35, 1.35, 1.6], [4.0, 0.35, 4.35, 1.7], [-0.95, 4.6, 0.4, 4.92], [2.85, 0.35, 3.15, 5.4], [2.85, 5.1, 3.7, 5.4], [6.75, 0.35, 7.1, 1.7], [-3.5, -2.0, -3.15, -0.75], [2.1, -2.1, 2.5, -0.75], [5.0, -2.2, 5.35, -0.75], [-6.6, -2.0, -6.25, -0.75], [-2.3, -5.5, -1.95, -0.75], [-3.0, -5.5, -1.95, -5.15], [0.42, -3.0, 0.95, -0.75], [8.7, -2.2, 9.05, -0.75], [-8.1, 0.35, -7.75, 1.7], [10.0, 0.35, 10.35, 1.6], [-10.4, -2.3, -10.05, -0.75]],
    "fields": [[-13, 8.4, -2.4, 13, "crop", "x"], [6.7, 4.3, 13, 13, "soil", "y"], [-0.4, 7.1, 6.3, 13, "stubble", "x"], [-13, -13, 1.3, -6.9, "crop", "y"], [1.8, -13, 13, -5.4, "soil", "x"], [-13, 3.6, -7.0, 8.0, "stubble", "y"], [-13, -6.5, -7.9, -4.3, "crop", "x"]],
    "hedges": [[-5.7, 0.72, -4.35, 0.82], [-3.5, 0.72, -2.2, 0.82], [-2.3, 0.82, -2.2, 3.7], [-5.6, 3.05, -2.6, 3.13], [-2.3, 4.8, -2.2, 6.3], [1.7, 0.72, 2.65, 0.82], [3.35, 0.72, 3.8, 0.82], [4.6, 0.72, 5.9, 0.82], [5.9, 0.82, 6.0, 3.6], [-0.55, 5.3, -0.45, 6.4], [3.4, 3.75, 5.8, 3.83], [-5.0, -1.12, -3.75, -1.02], [-5.1, -4.0, -5.0, -1.12], [3.0, -1.12, 4.7, -1.02], [5.6, -1.12, 6.9, -1.02], [6.9, -4.2, 7.0, -1.12], [3.85, -4.2, 3.95, -1.9]],
    "trees": [[-6.2, 1.3, 0.5, 0], [-6.0, 3.6, 0.44, 1], [-2.9, 2.5, 0.4, 0], [-2.8, 5.5, 0.42, 2], [-6.2, 5.9, 0.55, 0], [-5.6, 0.2, 0.01, 0], [0.0, 3.3, 0.4, 1], [2.4, 3.6, 0.5, 0], [2.3, 1.15, 0.32, 2], [5.2, 3.35, 0.4, 0], [5.4, 1.25, 0.38, 1], [2.3, 6.3, 0.5, 0], [6.1, 5.0, 0.42, 1], [-0.1, 6.3, 0.42, 0], [3.1, 6.5, 0.36, 2], [8.1, 3.3, 0.42, 0], [-5.4, -1.65, 0.4, 0], [-5.3, -4.3, 0.52, 1], [-1.4, -4.6, 0.46, 0], [0.55, -4.6, 0.5, 1], [1.4, -5.2, 0.36, 0], [3.4, -4.6, 0.42, 2], [4.0, -1.55, 0.36, 0], [4.4, -4.6, 0.5, 0], [6.4, -1.65, 0.36, 2], [6.6, -4.7, 0.46, 1], [-7.7, -1.65, 0.4, 0], [-5.2, -6.1, 0.46, 0], [-1.7, -6.2, 0.4, 2], [-0.6, -1.5, 0.3, 0], [-1.35, -1.55, 0.3, 0], [7.4, -3.4, 0.4, 0], [9.9, 0.95, 0.4, 0], [-9.3, 1.4, 0.45, 1], [10.6, -1.7, 0.42, 0], [-9.0, -1.8, 0.4, 0], [11.6, 3.4, 0.5, 1], [-11.6, -1.9, 0.45, 2]],
    "cars": [[5.9, 0.08, "x", "red"], [-5.3, -0.47, "x", "white"], [-1.17, 6.1, "y", "blue"], [0.36, -3.3, "y", "silver"], [1.02, -3.3, "y", "white"], [-3.92, 1.0, "y", "silver"], [5.17, -1.5, "y", "blue"], [2.3, -1.45, "y", "red"], [-10.3, 0.08, "x", "silver"], [9.4, -0.47, "x", "white"]],
    "skins": {"tiles0": [0, 0, 384, 192], "tiles1": [384, 0, 384, 192], "flat": [768, 0, 256, 256], "long0": [0, 192, 384, 192], "short0": [384, 192, 288, 192], "long1": [0, 384, 384, 192], "short1": [384, 384, 288, 192], "block": [672, 256, 176, 282], "tower": [848, 256, 176, 563], "leaf0": [0, 576, 256, 192], "leaf1": [256, 576, 256, 192], "leaf2": [512, 576, 256, 192],
      "white": [0, 800, 32, 32], "steel": [32, 800, 32, 32], "red": [64, 800, 32, 32], "blue": [96, 800, 32, 32], "silver": [128, 800, 32, 32], "glass": [160, 800, 32, 32], "trunk": [192, 800, 32, 32], "panel": [224, 800, 32, 32], "wall0": [256, 800, 32, 32], "wall1": [288, 800, 32, 32], "cap": [320, 800, 32, 32]},
    "paint": {"white": [224, 224, 220], "steel": [150, 154, 160], "red": [140, 32, 28], "blue": [36, 66, 116], "silver": [160, 165, 172], "glass": [24, 30, 40], "trunk": [92, 72, 54], "panel": [22, 32, 56], "wall0": [206, 192, 168], "wall1": [193, 165, 132], "cap": [198, 195, 188]}};
  function village(tall) {
    var o = [], far = tall ? 99 : 7.9, N = [0, 0, 1];
    function spot(name, u, v) { var k = PLAN.skins[name], e = k[2] < 40 ? 12 : 2; return [(k[0] + e + u * (k[2] - 2 * e)) / 1024, (k[1] + e + v * (k[3] - 2 * e)) / 1024]; }
    function put(p, n, t) { o.push(p[0], p[1], p[2], n[0], n[1], n[2], t[0], t[1]); }
    /* a, b, c, d: the corners from the lower left on, as they are seen from outside; without d it is a triangle whose tip is c */
    function face(name, a, b, c, d) {
      var n = S.unit(S.cross(S.add(b, a, -1), S.add(c, a, -1))), A = spot(name, 0, 1), B = spot(name, 1, 1), T = spot(name, d ? 1 : 0.5, 0), E = spot(name, 0, 0);
      put(a, n, A); put(b, n, B); put(c, n, T); if (d) { put(a, n, A); put(c, n, T); put(d, n, E); }
    }
    /* four walls and a lid: x0..x1, y0..y1, z0..z1; the skins of the walls along x, of the walls along y, and of the lid */
    function block(x0, y0, z0, x1, y1, z1, a, b, lid) {
      face(a, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); face(a, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]);
      face(b, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]); face(b, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]);
      if (lid) face(lid, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    }
    /* a tube between two points */
    function tube(a, b, r0, r1, n, name) {
      var w = S.unit(S.add(b, a, -1)), u = S.unit(S.cross(Math.abs(w[2]) > 0.9 ? [1, 0, 0] : N, w)), v = S.cross(w, u), k, m = spot(name, 0.5, 0.5);
      function at(c, r, k) { var t = 2 * Math.PI * k / n; return S.add(S.add(c, u, r * Math.cos(t)), v, r * Math.sin(t)); }
      for (k = 0; k < n; k++) [[a, r0, k], [a, r0, k + 1], [b, r1, k + 1], [a, r0, k], [b, r1, k + 1], [b, r1, k]].forEach(function (q) { put(at.apply(null, q), S.unit(S.add(at(a, 1, q[2]), a, -1)), m); });
      for (k = 0; k < n; k++) { put(b, w, m); put(at(b, r1, k), w, m); put(at(b, r1, k + 1), w, m); put(a, S.scale(w, -1), m); put(at(a, r0, k), S.scale(w, -1), m); put(at(a, r0, k + 1), S.scale(w, -1), m); }
    }
    /* the water heater of a flat roof: a tank and a panel that leans toward the sun */
    function heater(x, y, z) { tube([x - 0.08, y, z + 0.11], [x + 0.08, y, z + 0.11], 0.034, 0.034, 10, 'white'); face('panel', [x - 0.11, y - 0.2, z + 0.02], [x + 0.11, y - 0.2, z + 0.02], [x + 0.11, y - 0.05, z + 0.1], [x - 0.11, y - 0.05, z + 0.1]); }
    PLAN.houses.forEach(function (h, i) {
      if (Math.sqrt(h[0] * h[0] + h[1] * h[1]) > far || tall && i === 9) return;
      var lx = h[2] / 2, ly = h[3] / 2, x = h[0], y = h[1], z = h[4], w = 'wall' + h[6], t = 'tiles' + h[6], long = h[2] >= h[3], e = 0.075, up = 0.42 * Math.min(h[2], h[3]) / 2 * 1.35, q = long ? [lx + e, ly + e] : [ly + e, lx + e], g = h[5] === 'h' ? q[1] : 0;
      block(x - lx, y - ly, 0, x + lx, y + ly, z, (long ? 'long' : 'short') + h[6], (long ? 'short' : 'long') + h[6], h[5] === 'f' ? 'flat' : null);
      if (h[5] === 'f') { heater(x - lx * 0.35, y + ly * 0.3, z); heater(x + lx * 0.25, y + ly * 0.3, z); block(x + lx * 0.35, y - ly * 0.7, z, x + lx * 0.75, y - ly * 0.25, z + 0.16, w, w, 'cap'); return; }
      /* a point of the roof: along the ridge, across it, height */
      function R(a, b, c) { return long ? [x + a, y + b, z - 0.03 + c] : [x - b, y + a, z - 0.03 + c]; }
      face(t, R(-q[0], -q[1], 0), R(q[0], -q[1], 0), R(q[0] - g, 0, up), R(-q[0] + g, 0, up)); face(t, R(q[0], q[1], 0), R(-q[0], q[1], 0), R(-q[0] + g, 0, up), R(q[0] - g, 0, up));
      if (g) { face(t, R(q[0], -q[1], 0), R(q[0], q[1], 0), R(q[0] - g, 0, up)); face(t, R(-q[0], q[1], 0), R(-q[0], -q[1], 0), R(-q[0] + g, 0, up)); }
      else [1, -1].forEach(function (s) { var a = q[0] - e; face(w, R(s * a, -q[1] + e, 0), R(s * a, q[1] - e, 0), R(s * a, 0, up * (1 - e / q[1]))); });
      var c = R(q[0] * 0.42, q[1] * 0.34, 0); block(c[0] - 0.045, c[1] - 0.045, z, c[0] + 0.045, c[1] + 0.045, z + up + 0.09, w, w, 'cap');
    });
    /* houses of many floors: balconies on the two sides along y */
    function floors(b, skin, n, top) {
      var x = b[0], y = b[1], lx = b[2] / 2, ly = b[3] / 2, z = b[4], fh = (z - top) / n, f, s; block(x - lx, y - ly, 0, x + lx, y + ly, z, skin, skin, 'flat'); block(x - lx * 0.35, y - ly * 0.4, z, x + lx * 0.3, y + ly * 0.3, z + 0.3, 'wall0', 'wall0', 'cap'); heater(x + lx * 0.6, y + ly * 0.65, z); heater(x + lx * 0.6, y - ly * 0.3, z); heater(x - lx * 0.65, y + ly * 0.65, z);
      for (f = 1; f < n; f++) for (s = -1; s < 2; s += 2) [-0.62, 0.62].forEach(function (k) { var a = x + s * lx, y0 = y + (k - 0.27) * ly, y1 = y + (k + 0.27) * ly; block(Math.min(a, a + s * 0.13), y0, f * fh, Math.max(a, a + s * 0.13), y1, f * fh + 0.12, 'cap', 'cap', 'steel'); });
    }
    PLAN.blocks.forEach(function (b) { floors(b, 'block', 5, 0.12); }); if (tall) floors(PLAN.tower, 'tower', 13, 0.15);
    PLAN.hedges.forEach(function (h) { block(h[0], h[1], 0, h[2], h[3], 0.15, 'leaf1', 'leaf1', 'leaf0'); });
    PLAN.cars.forEach(function (c) {
      if (Math.sqrt(c[0] * c[0] + c[1] * c[1]) > far) return; var a = c[2] === 'x', l = 0.27, w = 0.112; function B(k0, k1, m, z0, z1, side, lid) { block(c[0] + (a ? k0 * l : -m * w), c[1] + (a ? -m * w : k0 * l), z0, c[0] + (a ? k1 * l : m * w), c[1] + (a ? m * w : k1 * l), z1, side, side, lid); }
      B(-1, 1, 1, 0.03, 0.11, c[3], c[3]); B(-0.72, 0.38, 0.86, 0.11, 0.178, 'glass', c[3]);
    });
    /* trees: a trunk and a few lumps of leaves, each a ball that bulges here and there */
    function lump(p, r, high, name, seed) {
      var n = 12, m = 8, g = [], i, j;
      function rad(i, j) { return 1 + 0.3 * (L.rnd((i % n) + 13 * j, seed) - 0.5) * (j > 0 && j < m ? 1 : 0); }
      for (j = 0; j <= m; j++) { g.push([]); for (i = 0; i <= n; i++) { var la = Math.PI * (0.5 - j / m), lo = 2 * Math.PI * i / n, k = r * rad(i, j); g[j].push([p[0] + k * Math.cos(la) * Math.cos(lo), p[1] + k * Math.cos(la) * Math.sin(lo), p[2] + high * k * Math.sin(la)]); } }
      function nor(i, j) { var a = g[j][(i + 1) % n], b = g[j][(i + n - 1) % n], c = g[Math.max(0, j - 1)][i % n], d = g[Math.min(m, j + 1)][i % n], q = S.cross(S.add(a, b, -1), S.add(c, d, -1)), l = S.len(q); return j === 0 ? N : j === m ? [0, 0, -1] : l < 1e-9 ? N : S.scale(q, 1 / l); }
      for (j = 0; j < m; j++) for (i = 0; i < n; i++) [[i, j], [i, j + 1], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i + 1, j]].forEach(function (q) { put(g[q[1]][q[0]], nor(q[0], q[1]), spot(name, q[0] / n, q[1] / m)); });
    }
    PLAN.trees.forEach(function (t, i) {
      var r = t[2], z = t[3] === 1 ? r * 1.5 : r * 1.25, k; if (Math.sqrt(t[0] * t[0] + t[1] * t[1]) > far || r < 0.1) return; tube([t[0], t[1], 0], [t[0], t[1], z], 0.05, 0.035, 6, 'trunk'); lump([t[0], t[1], z], r * 0.78, t[3] === 1 ? 1.25 : 0.92, 'leaf' + t[3], i * 7 + 1);
      for (k = 0; k < 4; k++) { var a = 1.57 * k + 5 * L.rnd(i, 21), d = r * 0.46; lump([t[0] + d * Math.cos(a), t[1] + d * Math.sin(a), z + r * (0.5 * L.rnd(i * 5 + k, 23) - 0.22)], r * (0.44 + 0.16 * L.rnd(i * 5 + k, 25)), 0.95, 'leaf' + t[3], i * 7 + k + 2); }
    });
    return o;
  }
  /* the ground: round with an edge of soil, or a square that fills the picture */
  S.shape('village-disc', function () { var o = [], k, n = 96, R = PLAN.edge, H = 2 * PLAN.half; function P(t) { var x = R * Math.cos(t), y = R * Math.sin(t); o.push(x, y, 0, 0, 0, 1, x / H + 0.5, y / H + 0.5); } for (k = 0; k < n; k++) { o.push(0, 0, 0, 0, 0, 1, 0.5, 0.5); P(2 * Math.PI * k / n); P(2 * Math.PI * (k + 1) / n); } return o; });
  S.shape('village', function () { return village(false); }); S.shape('village-tall', function () { return village(true); });
  E.town = function (tall) {
    var H = 2 * PLAN.half, one = S.mat([0, 0, 0]);
    return [tall ? { id: 'v', m: 'plate', M: S.mat([0, 0, 0], null, [H, H, 1]), k: 9, pic: 'village-ground', c: '#7d8654', r: 1 } : { id: 'v', m: 'village-disc', M: one, k: 9, pic: 'village-ground', c: '#7d8654', r: 1 },
      tall ? null : { id: 'v', m: 'rod', M: S.mat([0, 0, -0.27], null, [PLAN.edge, PLAN.edge, 0.5]), sz: [PLAN.edge, PLAN.edge, 0.5], c: '#6a5038', r: 1 }, { id: 'v', m: tall ? 'village-tall' : 'village', M: one, k: 9, pic: 'village-skins', c: '#c9b79c', r: 0.85 }];
  };

  /* ---- the globe ---- */
  /* the orbit over the ground: u degrees from the crossing of the equator going north, w = longitude of that crossing, turn = degrees the
     Earth turns in one orbit -> [lon, lat] */
  E.track = function (u, w, turn) { var i = 98.2 * D, a = u * D; return [w + Math.atan2(Math.cos(i) * Math.sin(a), Math.cos(a)) / D - (turn || 24.65) * u / 360, Math.asin(Math.sin(i) * Math.sin(a)) / D]; };
  /* is the point p seen from the camera, or is it behind the ball of radius 1 in the middle */
  E.seen = function (cam, p) { var e = cam.eye, d = S.add(p, e, -1), l = S.len(d), u = S.scale(d, 1 / l), t = -S.dot(e, u); if (t < 0 || t > l) return true; var m = S.add(e, u, t); return S.dot(m, m) > 0.997; };
  E.globe = function (ctx, cam, sun, amb) { S.draw(ctx, { cam: cam, items: [S.earthBall([0, 0, 0], 1)], sun: S.ll(sun ? sun[0] : 0, sun ? sun[1] : 0), shadow: 0, amb: amb == null ? 0.3 : amb }); };
  /* strips km wide: how many days one satellite needs until the last gap at the equator is closed, and the turn of the Earth in one orbit for
     which the strips fill the gaps one after the other */
  E.cycle = function (km) { var n = Math.max(1, Math.ceil(40075 / 14.6 / km - 1e-6)), b = 1, k, g = function (x, y) { return y ? g(y, x % y) : x; }; if (n < 3) return { days: n, per: 14 + (n === 1 ? 0 : 0.5) + (n === 1 ? 0.6 : 0) }; for (k = 1; k < n; k++) if (g(k, n) === 1 && Math.abs(k / n - 0.604) < Math.abs(b / n - 0.604)) b = k; return { days: n, per: 14 + b / n }; };
  /* A satellite with a radar: a flat antenna of plates along its flight, long metres long, that looks down and look degrees to the side (toward +y), a box in
     gold foil and two wings of solar cells. Axes and metres as in Sat3: x = the flight, z = down. wing: how far the cells are turned about y. */
  E.radar = function (long, look, wing) {
    var o = [], q = S.turn([1, 0, 0], -(look || 0)), w = S.turn([0, 1, 0], wing || 0), n = Math.max(2, Math.round(long / 2.46)), p = long / n, i, s, k;
    function add(m, at, size, z) { o.push(Object.assign({ id: 'radar', m: m, M: S.mat(at, z.q, size), sz: size }, z)); }
    function on(v) { return S.apply(q, v); }
    add('box', [0, 0, -0.35], [2.9, 1.25, 1.35], { k: 1, c: '#d8a23c', metal: 0.9, r: 0.3, rep: [3, 2] }); add('box', [0, 0, 0.42], [2.2, 0.9, 0.3], { c: '#b9c0ca', metal: 0.6, r: 0.4 });
    for (i = 0; i < n; i++) { s = (i + 0.5) * p - long / 2; add('box', on([s, 0, 0.86]), [p - 0.07, 0.86, 0.1], { q: q, c: '#e6e9ee', metal: 0.1, r: 0.55 }); for (k = -1; k < 2; k++) add('box', on([s, k * 0.27, 0.917]), [p - 0.16, 0.2, 0.012], { q: q, c: '#b7a98e', metal: 0.35, r: 0.45 }); }
    [-0.24, 0.24].forEach(function (y) { add('rod', on([0, y, 0.76]), [0.03, 0.03, long * 0.97], { q: S.mul(q, S.turn([0, 1, 0], 90)), c: '#8f98a6', metal: 0.8, r: 0.35 }); });
    [1, -1].forEach(function (d) {
      add('rod', [0, d * 1.05, -0.45], [0.05, 0.05, 0.9], { q: S.turn([1, 0, 0], 90), c: '#c3c9d2', metal: 0.8, r: 0.35 });
      for (k = 0; k < 3; k++) { var c = [0, d * (2.35 + k * 1.72), -0.45]; add('box', S.add(c, S.apply(w, [0, 0, 0.02])), [2.1, 1.64, 0.04], { q: w, c: '#c9ccd2', metal: 0.05, r: 0.6 }); add('plate', S.add(c, S.apply(w, [0, 0, -0.004])), [2.06, 1.6, 1], { q: w, k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [10, 8] }); }
    });
    return o;
  };
  E.n = function (v, d) { return (d == null ? L.num(v) : K.fmt(v, d)).replace(/\.0+$/, ''); };
  E.pct = function (v) { return K.fmt(100 * v, v < 0.0995 ? 1 : 0).replace(/\.0$/, '') + '%'; };
})();
