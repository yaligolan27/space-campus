/* The radio link, for the simulations of chapter 6 (communications and ground stations). Everything hangs on window.Link: decibels,
   antennas, noise, rain, the passes of "our satellite" over a station, the drawing of waves, of a ground station and of the globe.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab) and the course kit. Registers no simulation. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link = {}, D = L.D, RE = 6371, H = 700;
  N.RE = RE; N.H = H; N.C = 299792.458; N.F = 8.2; N.V = 7.504;      /* km/s of light, GHz of the picture channel, km/s of the satellite */

  /* ---- decibels, and numbers in words ---- */
  N.db = function (x) { return 10 * Math.log(x) / Math.LN10; };
  N.un = function (d) { return Math.pow(10, d / 10); };
  N.n = function (v, d) { return (d == null ? L.num(v) : K.fmt(v, d)).replace(/\.0+$/, ''); };      /* 2 and not 2.0 */
  N.sgn = function (v, d) { return '\u2066' + (v < -0.04 ? '\u2212' : '') + K.fmt(Math.abs(v), d || 0) + '\u2069'; };      /* the sign stays on the left of the number */
  /* how many times, in words: 2, 9.5, 366, 102,000, 40 million */
  N.times = function (x) { if (x < 1.02 && x > 0.98) return '1'; if (x < 10) return K.fmt(x, 1).replace(/\.0$/, ''); if (x < 1000) return K.fmt(x, 0); if (x < 1e6) { var m = Math.pow(10, Math.max(0, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 2)); return K.fmt(Math.round(x / m) * m, 0); } return x < 1e9 ? K.fmt(x / 1e6, x < 1e7 ? 1 : 0).replace(/\.0$/, '') + ' מיליון' : K.fmt(x / 1e9, x < 1e10 ? 1 : 0).replace(/\.0$/, '') + ' מיליארד'; };
  N.rate = function (b, short) { function n(x) { return K.fmt(x, x < 9.95 ? 1 : 0).replace(/\.0$/, ''); } return (b >= 0.995e9 ? n(b / 1e9) + ' ג\'יגה-ביט' : b >= 0.995e6 ? n(b / 1e6) + ' מגה-ביט' : b >= 995 ? n(b / 1000) + ' קילו-ביט' : K.fmt(b, 0) + ' ביט') + (short ? '' : ' בשנייה'); };
  N.wave = function (f) { var c = N.C / f / 1e4; return c >= 100 ? K.fmt(c / 100, c < 1000 ? 1 : 0) + ' מטר' : c >= 1 ? K.fmt(c, c < 10 ? 1 : 0) + ' ס"מ' : c >= 0.1 ? K.fmt(c * 10, 1) + ' מ"מ' : K.fmt(c * 1e4, c * 1e4 < 10 ? 1 : 0) + ' מיקרון'; };      /* length of a wave of f GHz */

  /* ---- where the satellite is, seen from a station ---- */
  N.range = function (el, h) { var r = RE + (h || H), s = Math.sin(el * D), c = Math.cos(el * D); return Math.sqrt(r * r - RE * RE * c * c) - RE * s; };      /* km at el degrees above the horizon */
  N.arc = function (el, h) { return Math.acos(RE * Math.cos(el * D) / (RE + (h || H))) / D - el; };      /* degrees on the ground from the station to the point below it */
  N.elev = function (a, h) { var r = (RE + (h || H)) / RE; return Math.atan2(Math.cos(a * D) - 1 / r, Math.sin(a * D)) / D; };
  N.W = 360 / (98.6 * 60);      /* degrees of the orbit in a second */
  /* one pass whose highest point is max degrees: s = seconds from that point -> { el, az (from the flight direction), d km, v km/s of coming closer } */
  N.pass = function (max, s) {
    var off = N.arc(max), a = s * N.W, x = Math.cos(off * D) * Math.sin(a * D), y = Math.sin(off * D), z = Math.cos(off * D) * Math.cos(a * D), r = RE + H, P = [r * x, r * y, r * z - RE], d = Math.hypot(P[0], P[1], P[2]);
    var w = N.W * D, V = [r * Math.cos(off * D) * Math.cos(a * D) * w, 0, -r * Math.cos(off * D) * Math.sin(a * D) * w];
    return { el: Math.asin(P[2] / d) / D, az: Math.atan2(P[1], P[0]) / D, d: d, v: -(V[0] * P[0] + V[2] * P[2]) / d, p: S.scale(P, 1 / d) };
  };
  N.half = function (max, min) { var lo = 0, hi = 700, k; for (k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (N.pass(max, m).el > min) lo = m; else hi = m; } return lo; };      /* seconds from the highest point until it is min degrees high */

  /* ---- power and noise ---- */
  N.path = function (d, f) { return 20 * Math.log(4 * Math.PI * d * (f || N.F) * 1e9 / (N.C)) / Math.LN10; };      /* dB lost over d km */
  N.gain = function (m, f) { var w = N.C / ((f || N.F) * 1e6); return N.db(0.55 * Math.pow(Math.PI * m / w, 2)); };      /* a dish of m metres */
  N.beam = function (m, f) { return 70 * N.C / ((f || N.F) * 1e6) / m; };      /* degrees between the points of half the power */
  N.off = function (deg, m, f) { var u = deg / N.beam(m, f); return Math.min(34, 12 * u * u); };      /* dB lost when it looks deg degrees aside */
  /* rain: dB for each km (ITU-R P.838, by frequency), and over the slanted way through it */
  var RT = [[1, 0.0000259, 0.9691], [2, 0.0000847, 1.0664], [4, 0.000107, 1.6009], [6, 0.000706, 1.59], [8, 0.004115, 1.3905], [10, 0.01217, 1.2571], [12, 0.02386, 1.1825], [15, 0.04481, 1.1233], [20, 0.09164, 1.0568], [25, 0.1571, 0.9991], [30, 0.2403, 0.9485], [40, 0.4431, 0.8673]];
  N.wet = function (f, R) { if (R <= 0) return 0; var i = 1; while (i < RT.length - 1 && f > RT[i][0]) i++; var a = RT[i - 1], b = RT[i], u = K.clamp(Math.log(f / a[0]) / Math.log(b[0] / a[0]), 0, 1), k = Math.exp(Math.log(a[1]) * (1 - u) + Math.log(b[1]) * u), p = a[2] * (1 - u) + b[2] * u; return k * Math.pow(R, p); };
  N.rain = function (R, el, f) { if (R <= 0) return 0; var way = Math.min(4 / Math.sin(Math.max(el, 5) * D), 35), g = way * Math.cos(el * D), r = 1 / (1 + g / (35 * Math.exp(-0.015 * Math.min(R, 100)))); return N.wet(f || N.F, R) * way * r; };
  /* degrees Kelvin that the station hears: its own receiver, the sky (more air near the horizon), and warm rain */
  N.hear = function (el, rain, own) { var a = 0.05 / Math.sin(Math.max(el, 3) * D) + (rain || 0), t = N.un(-a); return (own == null ? 100 : own) + 3 + 278 * (1 - t) + 30 * Math.exp(-el / 9); };
  /* The whole link. o: { p: watts of radio, g: dB of the antenna on the satellite (or m: metres of its dish), G: metres of the station's dish,
     el or d, f, b: bits in a second, R: mm of rain in an hour, need: dB for each bit } -> every step, in dB */
  N.NEED = 4.5; N.SMALL = 3; N.WIDE = 5;
  N.link = function (o) {
    var f = o.f || N.F, d = o.d || N.range(o.el), el = o.el == null ? 90 : o.el, r = { p: N.db(o.p), g: o.g != null ? o.g : N.gain(o.m || 0.3, f), G: N.gain(o.G || 5, f), path: N.path(d, f), rain: N.rain(o.R || 0, el, f), small: N.SMALL };
    r.out = r.p + r.g; r.at = r.out - r.path - r.rain - r.small; r.got = r.at + r.G; r.T = N.hear(el, r.rain, o.own); r.n0 = -228.6 + N.db(r.T); r.c = r.got - r.n0; r.bit = r.c - N.db(o.b || 400e6); r.over = r.bit - (o.need == null ? N.NEED : o.need); return r;
  };
  N.watts = function (p) { return 20 + p * 4.33; };      /* electricity of the transmitter for p watts of radio: 30 W take 150 */

  /* how often a bit is read wrong (BPSK or QPSK), for e dB of energy in a bit over the noise */
  function erfc(x) { var z = Math.abs(x), t = 1 / (1 + 0.5 * z), r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; }
  N.erfc = erfc;
  /* n states: 2, 4, 8 on a circle, 16 on two circles. Wrong bits out of all the bits, for e dB of energy in a bit */
  N.wrong = function (n, e) { var g = N.un(e); return n <= 4 ? 0.5 * erfc(Math.sqrt(g)) : n === 8 ? erfc(Math.sqrt(3 * g) * Math.sin(Math.PI / 8)) / 3 : 0.375 * erfc(Math.sqrt(0.4 * g)); };
  N.STATES = { 2: 1, 4: 2, 8: 3, 16: 4 };
  N.dots = function (n) { var o = [], k; if (n === 16) { for (k = 0; k < 16; k++) o.push([((k >> 2) * 2 - 3) / Math.sqrt(10), ((k & 3) * 2 - 3) / Math.sqrt(10)]); return o; } for (k = 0; k < n; k++) { var a = (k + 0.5) * 2 * Math.PI / n; if (n === 2) a = k * Math.PI; o.push([Math.cos(a), Math.sin(a)]); } return o; };
  /* a random number of a normal spread, from a stream of its own */
  N.dice = function (s) { s = s || 1; function r() { s = (s * 16807) % 2147483647; return s / 2147483647; } r.bell = function () { return Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r()); }; return r; };

  /* ---- drawing ---- */
  /* a wave that travels from a to b on the figure: o: { len: pixels, amp, w, ph: 0..1 moves it, fade } */
  N.ripple = function (ctx, x0, y0, x1, y1, color, o) {
    o = o || {}; var dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, W = o.len || 18, A = o.amp == null ? 6 : o.amp, n = Math.min(900, Math.max(8, Math.round(l / Math.min(3, W / 7)))), k;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = o.w || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
    for (k = 0; k <= n; k++) { var s = l * k / n, e = Math.min(1, s / 14, (l - s) / 14 + 0.02) * (o.fade ? 1 - (1 - o.fade) * s / l : 1), a = A * e * Math.sin((s / W - (o.ph || 0)) * 2 * Math.PI); if (k) ctx.lineTo(x0 + ux * s - uy * a, y0 + uy * s + ux * a); else ctx.moveTo(x0, y0); } ctx.stroke(); ctx.restore();
  };
  /* a ground station: a dish of radius k on its turning tower, z up. az, el: where it looks (az from the x axis toward y) */
  N.station = function (az, el, k, o) {
    o = o || {}; k = k || 1; var q1 = S.turn([0, 0, 1], az), q = S.mul(q1, S.turn([0, 1, 0], 90 - el)), up = [0, 0, 1.05 * k], items = [], c = o.c || '#eef1f5', steel = '#9aa3b0'; function add(m, p, s, z) { items.push(Object.assign({ id: 'st', m: m, M: S.mat(S.add(o.at || [0, 0, 0], p), z && z.q, s), sz: typeof s === 'number' ? [s, s, s] : s }, z)); }
    add('rod', [0, 0, 0.36 * k], [0.24 * k, 0.24 * k, 0.72 * k], { c: '#cfd5de', r: 0.6 }); add('box', [0, 0, 0.82 * k], [0.4 * k, 0.56 * k, 0.34 * k], { q: q1, c: steel, metal: 0.4, r: 0.5 });
    var v = function (p) { return S.add(up, S.apply(q, p)); }, r = k; add('dish', v([0, 0, 0.16 * k]), [r, r, r], { q: q, c: c, r: 0.5, metal: 0.05 }); add('box', v([0, 0, 0.06 * k]), [0.3 * k, 0.3 * k, 0.2 * k], { q: q, c: steel, metal: 0.4, r: 0.5 });
    [0, 120, 240].forEach(function (a) { var A = [r * 0.72 * Math.cos(a * D), r * 0.72 * Math.sin(a * D), 0.32 * k], B = [0, 0, 0.98 * k], m = S.scale(S.add(A, B), 0.5), d = S.add(B, A, -1); add('rod', v(m), [0.014 * k, 0.014 * k, S.len(d)], { q: S.mul(q, S.toZ(d)), c: steel, metal: 0.6, r: 0.4 }); });
    add('rod', v([0, 0, 0.98 * k]), [0.1 * k, 0.1 * k, 0.1 * k], { q: q, c: '#5a6472', r: 0.5 }); items.focus = v([0, 0, 1.0 * k]).map(function (x, i) { return x + (o.at || [0, 0, 0])[i]; }); items.dir = S.apply(q, [0, 0, 1]); return items;
  };
  N.land = function (size, c, z) { return { id: 'land', m: 'rod', M: S.mat([0, 0, (z || 0) - 0.02 * size], null, [size, size, 0.04 * size]), sz: [size, size, 0.04 * size], c: c || '#3c4636', r: 1, noShadow: false }; };
  /* softens the two sides of the part r of the figure */
  N.fade = function (ctx, r, w) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; [[r.x, r.x + w], [r.x + r.w, r.x + r.w - w]].forEach(function (a) { var g = ctx.createLinearGradient(a[0], 0, a[1], 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(Math.min(a[0], a[1]), r.y, w, r.h); }); ctx.restore(); };
  /* draws only inside the part r of the figure */
  N.clip = function (ctx, r, fn) { ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); fn(); ctx.restore(); };
  /* a beam: from the point a to a ring of points, both on the figure */
  N.cone = function (ctx, a, ring, color, k) {
    var p = [a].concat(ring).filter(Boolean).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; }), h = []; function half(q) { var o = []; q.forEach(function (c) { while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (c[1] - o[o.length - 2][1]) - (o[o.length - 1][1] - o[o.length - 2][1]) * (c[0] - o[o.length - 2][0]) <= 0) o.pop(); o.push(c); }); o.pop(); return o; }
    if (p.length < 3) return; h = half(p).concat(half(p.slice().reverse())); var m = [0, 0]; ring.forEach(function (c) { if (c) { m[0] += c[0] / ring.length; m[1] += c[1] / ring.length; } }); var g = ctx.createLinearGradient(a[0], a[1], m[0], m[1]); g.addColorStop(0, 'rgba(' + color + ',' + 0.55 * (k || 1) + ')'); g.addColorStop(1, 'rgba(' + color + ',' + 0.14 * (k || 1) + ')');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); h.forEach(function (c, i) { if (i) ctx.lineTo(c[0], c[1]); else ctx.moveTo(c[0], c[1]); }); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(' + color + ',' + 0.22 * (k || 1) + ')'; ctx.strokeStyle = 'rgba(' + color + ',0.9)'; ctx.lineWidth = 1.5; ctx.beginPath(); var on = false; ring.forEach(function (c) { if (!c) return; if (on) ctx.lineTo(c[0], c[1]); else ctx.moveTo(c[0], c[1]); on = true; }); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  };
  /* The satellite over a station. s seconds from the highest point of a pass, which is max degrees high; the station stands at lon, lat and the
     satellite flies toward az. -> { to: direction of the station in the axes of the satellite, km, dish: [turn, tilt], at: the station in the
     scene of S.earthUnder, earth: that Earth, q: the pass } */
  N.over = function (max, s, lon, lat, az) {
    var q = N.pass(max, s), off = N.arc(max), a = s * N.W * D, U = S.ll(lon, lat), E = [-Math.sin(lon * D), Math.cos(lon * D), 0], T = S.cross(U, E), X = S.add(S.scale(T, Math.cos(az * D)), E, Math.sin(az * D)), Y = S.cross(U, X);
    function geo(v) { return S.add(S.add(S.scale(X, v[0]), Y, v[1]), U, v[2]); }
    var rh = geo([Math.cos(off * D) * Math.sin(a), Math.sin(off * D), Math.cos(off * D) * Math.cos(a)]), vh = geo([Math.cos(a), 0, -Math.sin(a)]), lo = Math.atan2(rh[1], rh[0]) / D, la = Math.asin(K.clamp(rh[2], -1, 1)) / D, e2 = [-Math.sin(lo * D), Math.cos(lo * D), 0], n2 = S.cross(rh, e2), A2 = Math.atan2(S.dot(vh, e2), S.dot(vh, n2)) / D, d = geo(S.scale(q.p, -1)), z = S.scale(rh, -1), y = S.cross(z, vh), to = [S.dot(d, vh), S.dot(d, y), S.dot(d, z)];
    return { to: to, km: q.d, dish: [Math.atan2(to[1], to[0]) / D, Math.acos(K.clamp(to[2], -1, 1)) / D], at: S.scale(to, q.d / RE * 100), earth: S.earthUnder(lo, la, A2, H), q: q };
  };
  /* a ring on the ground of that scene: deg degrees about the direction v as seen from the satellite */
  N.spot = function (v, deg) { var u = S.unit(S.cross(v, Math.abs(v[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), w = S.cross(v, u), o = [], k, C = 100 * (RE + H) / RE; for (k = 0; k < 48; k++) { var t = k * 7.5 * D, d = S.unit(S.add(S.add(S.scale(v, Math.cos(deg * D)), u, Math.sin(deg * D) * Math.cos(t)), w, Math.sin(deg * D) * Math.sin(t))), b = d[2] * C, q = b * b - C * C + 10000; if (q < 0) { q = 0; if (b < 0) b = 0; } o.push(S.scale(d, b - Math.sqrt(q))); } return o; };
  /* a sky behind a scene that stands on the ground: t = 0 night, 1 day */
  N.sky = function (ctx, r, t, y) { var g = ctx.createLinearGradient(0, r.y, 0, y || r.y + r.h), A = [[6, 10, 24], [52, 104, 172]], B = [[24, 34, 66], [178, 208, 236]]; function m(p) { return 'rgb(' + p[0].map(function (v, i) { return Math.round(v + (p[1][i] - v) * t); }).join(',') + ')'; } g.addColorStop(0, m(A)); g.addColorStop(1, m(B)); ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h); };

  /* ---- the globe ---- */
  /* the orbit over the ground: u degrees from the crossing of the equator going north, w = longitude of that crossing -> [lon, lat] */
  N.track = function (u, w) { var i = 98.2 * D, a = u * D; return [w + Math.atan2(Math.cos(i) * Math.sin(a), Math.cos(a)) / D - 24.65 * u / 360, Math.asin(Math.sin(i) * Math.sin(a)) / D]; };
  N.far = function (a, b) { var p = S.ll(a[0], a[1]), q = S.ll(b[0], b[1]); return Math.acos(K.clamp(S.dot(p, q), -1, 1)) / D; };      /* degrees between two places */
  /* is the point p seen from the camera, or is it behind the ball of radius 1 in the middle */
  N.seen = function (cam, p) { var e = cam.eye, d = S.add(p, e, -1), l = S.len(d), u = S.scale(d, 1 / l), t = -S.dot(e, u); if (t < 0 || t > l) return true; var m = S.add(e, u, t); return S.dot(m, m) > 0.997; };
  N.line = function (ctx, cam, pts, color, w, dash, back) { S.path(ctx, cam, pts.map(function (p) { return N.seen(cam, p) ? p : null; }), color, w, dash); if (back) S.path(ctx, cam, pts.map(function (p) { return N.seen(cam, p) ? null : p; }), back, Math.max(1, (w || 2) * 0.6), [3, 5]); };
  N.circle = function (lon, lat, a, r) { var c = S.ll(lon, lat), n = S.unit(c), u = S.unit(S.cross(n, Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), v = S.cross(n, u), o = [], k; for (k = 0; k <= 72; k++) { var t = k * 5 * D; o.push(S.scale(S.add(S.scale(n, Math.cos(a * D)), S.add(S.scale(u, Math.cos(t)), v, Math.tan(t) * Math.cos(t)), Math.sin(a * D)), r || 1.002)); } return o; };
  /* the ball itself: Blue Marble with the lights of the night. sun: where the Sun stands above, [lon, lat] */
  N.globe = function (ctx, cam, sun, amb) { S.draw(ctx, { cam: cam, items: [S.earthBall([0, 0, 0], 1)], sun: S.ll(sun ? sun[0] : 0, sun ? sun[1] : 0), shadow: 0, amb: amb == null ? 0.16 : amb }); };
  /* all the passes of a day over the places P = [[lon, lat]], above min degrees: a list for each place of { t: seconds of the start, len, top } ;
     both = the time that at least one of them sees the satellite */
  N.day = function (P, min, w0) {
    var a = N.arc(min == null ? 10 : min), T = 86164, st = 10, out = P.map(function () { return []; }), on = P.map(function () { return null; }), any = 0, t, gap = 0, long = 0;
    for (t = 0; t < 86400; t += st) { var u = t * N.W, g = N.track(u % 360, (w0 || 0) - 24.65 * Math.floor(u / 360)), see = false; P.forEach(function (p, i) { var d = N.far(p, g); if (d < a) { see = true; if (!on[i]) on[i] = { t: t, len: 0, near: d }; on[i].len += st; on[i].near = Math.min(on[i].near, d); } else if (on[i]) { on[i].top = N.elev(on[i].near); out[i].push(on[i]); on[i] = null; } }); if (see) { any += st; long = Math.max(long, gap); gap = 0; } else gap += st; }
    P.forEach(function (p, i) { if (on[i]) { on[i].top = N.elev(on[i].near); out[i].push(on[i]); } }); return { list: out, any: any, wait: Math.max(long, gap) };
  };
  N.PLACES = { svalbard: ['סוולברד', 15.4, 78.2], troll: ['אנטארקטיקה', 2.5, -72], inuvik: ['צפון קנדה', -133.5, 68.3], mid: ['קו רוחב 32', 34.8, 32], equator: ['סינגפור', 103.8, 1.4], punta: ['צ\'ילה', -70.9, -53] };
})();
