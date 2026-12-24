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
  /* the mark of a point on a picture */
  E.mark = function (ctx, x, y, color, s, on) {
    ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; [0, 1].forEach(function (k) { if (k) { ctx.lineWidth = 2.5; ctx.strokeStyle = color; } ctx.beginPath(); ctx.arc(x, y, on ? 13 : 11, 0, 7); ctx.stroke(); }); ctx.restore(); K.dot(ctx, x, y, 2, color);
    if (s) L.pill(ctx, s, x, y - 25, color, { h: 20 });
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
  /* a village on a round piece of ground, z up, x east, y north; one unit is about 8 metres */
  var TOWN = null; E.town = function () {
    if (TOWN) return TOWN; var o = []; function add(m, p, s, c, z) { o.push(Object.assign({ id: 'v', m: m, M: S.mat(p, z && z.q, s), sz: s, c: c, r: 0.9 }, z)); }
    add('rod', [0, 0, -0.06], [17, 17, 0.12], '#7d8f55', { r: 1 }); add('box', [0, -0.2, 0.012], [17, 1.1, 0.02], '#a9a294', { r: 1 }); add('box', [-1.4, 3, 0.011], [0.9, 7, 0.02], '#a9a294', { r: 1 });
    [[-4.6, 2, 1.5, 1.1, 0.9, '#d9cfc0'], [-4.4, 4.2, 1.2, 1.5, 0.75, '#c98f6d'], [1.4, 2.2, 1.7, 1.2, 1.1, '#e4ddd0'], [3.9, 2.6, 1.2, 1.2, 0.8, '#c98f6d'], [1.6, 4.7, 1.3, 1.3, 0.8, '#d9cfc0'], [-3.4, -2.6, 1.6, 1.2, 1, '#c98f6d'], [-0.6, -2.8, 1.3, 1.3, 2.2, '#dfe3e8'], [2.4, -2.5, 1.5, 1.3, 0.8, '#d9cfc0'], [4.8, -3.4, 1.2, 1.6, 0.9, '#e4ddd0']].forEach(function (b) { add('box', [b[0], b[1], b[4] / 2], [b[2], b[3], b[4]], b[5]); });
    [[-6.2, -1.6], [-5.6, -4.2], [-2, -4.9], [0.9, -5.2], [3.6, -5.4], [5.9, 0.9], [6.2, 3.4], [4.6, 5], [-0.2, 6.2], [-6.4, 5]].forEach(function (t, i) { var h = 0.9 + 0.35 * L.rnd(i, 3); add('rod', [t[0], t[1], h * 0.3], [0.13, 0.13, h * 0.6], '#6b5138'); add('ball', [t[0], t[1], h * 0.95], [0.5, 0.5, 0.55], '#3f6f3c'); }); return (TOWN = o);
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
  E.n = function (v, d) { return (d == null ? L.num(v) : K.fmt(v, d)).replace(/\.0+$/, ''); };
  E.pct = function (v) { return K.fmt(100 * v, v < 0.0995 ? 1 : 0).replace(/\.0$/, '') + '%'; };
})();
