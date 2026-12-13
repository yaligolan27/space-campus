/* Chapter 11 (satellite navigation and emitter location): physics and drawing shared by the topic files. Everything hangs on window.CH11.
   Uses the course kit (window.ApolloKit) for the shared constants; nothing here registers a simulation.
   Fact log: plan/01-sources.md (ids in brackets). */
(function () {
  'use strict';
  var K = window.ApolloKit, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  var H = window.CH11 = {};

  /* ---- constants (units in the comments; fact log ids in brackets) ---- */
  H.C = K.C_LIGHT * 1000;          // m/s, speed of light
  H.US_M = H.C * 1e-6;             // m of range per microsecond of travel time: 299.8 [f2]
  /* Civil GNSS carriers: frequency (Hz) and wavelength (m) [f8, f9] */
  H.L1 = { f: 1575.42e6 }; H.L2 = { f: 1227.60e6 }; H.L5 = { f: 1176.45e6 };
  [H.L1, H.L2, H.L5].forEach(function (b) { b.lam = H.C / b.f; });          // 0.1903, 0.2442, 0.2548 m
  H.WIDE = H.C / (H.L1.f - H.L5.f);                                         // m, the L1-L5 widelane: 0.751 (computed)
  H.IONO_K = 40.3e16;              // m of delay per TECU times f^2 (Hz^2): delay = 40.3 TEC / f^2 [f19]
  /* The four global systems, as nominal uniform constellations (Walker i: T/P/1). Real slots differ a little. [f3, f31-f33] */
  H.SYS = {
    gps: { he: 'GPS', who: 'ארצות הברית', h: 20200, inc: 55, P: 6, S: 4 },
    glo: { he: 'GLONASS', who: 'רוסיה', h: 19100, inc: 64.8, P: 3, S: 8 },
    gal: { he: 'Galileo', who: 'האיחוד האירופי', h: 23222, inc: 56, P: 3, S: 8 },
    bds: { he: 'BeiDou', who: 'סין', h: 21528, inc: 55, P: 3, S: 8 }
  };
  Object.keys(H.SYS).forEach(function (k) { var s = H.SYS[k]; s.a = K.RE + s.h; s.T = K.period(s.a); s.key = k; });

  /* ---- constellations and sky geometry ---- */
  /* Satellites of one system t seconds after an arbitrary epoch: [{ lat, lon, r, id }]. Walker phasing with F = 1. */
  H.constellation = function (key, t) {
    var s = H.SYS[key], out = [], p, j, N = s.P * s.S, o, q;
    for (p = 0; p < s.P; p++) for (j = 0; j < s.S; j++) {
      o = { a: s.a, inc: s.inc, node: 360 * p / s.P + (key === 'gps' ? 0 : 15), M0: 360 * j / s.S + 360 * p / N + (key === 'glo' ? 7 : 0) };
      q = K.sub(o, t || 0);
      out.push({ lat: q[0], lon: q[1], r: q[2], id: p * s.S + j });
    }
    return out;
  };
  /* Earth-centred, Earth-fixed position (km) of a point at latitude, longitude (deg), distance r (km) from the centre. */
  H.ecef = function (lat, lon, r) {
    var a = lat * D2R, b = lon * D2R; return [r * Math.cos(a) * Math.cos(b), r * Math.cos(a) * Math.sin(b), r * Math.sin(a)];
  };
  /* Azimuth (deg from north, clockwise), elevation (deg) and range (km) of the point P (ECEF km) seen from the ground at (lat, lon). */
  H.look = function (lat, lon, P) {
    var o = H.ecef(lat, lon, K.RE), d = [P[0] - o[0], P[1] - o[1], P[2] - o[2]], a = lat * D2R, b = lon * D2R;
    var e = -Math.sin(b) * d[0] + Math.cos(b) * d[1];
    var n = -Math.sin(a) * Math.cos(b) * d[0] - Math.sin(a) * Math.sin(b) * d[1] + Math.cos(a) * d[2];
    var u = Math.cos(a) * Math.cos(b) * d[0] + Math.cos(a) * Math.sin(b) * d[1] + Math.sin(a) * d[2];
    var rg = Math.sqrt(e * e + n * n + u * u);
    return { az: (Math.atan2(e, n) * R2D + 360) % 360, el: Math.asin(u / rg) * R2D, range: rg };
  };
  /* Inverse of a small square matrix (Gauss-Jordan); null when singular. */
  H.inv = function (A) {
    var n = A.length, M = A.map(function (r, i) { var e = r.slice(); for (var j = 0; j < n; j++) e.push(i === j ? 1 : 0); return e; }), i, j, k, p, t;
    for (i = 0; i < n; i++) {
      p = i; for (k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
      if (Math.abs(M[p][i]) < 1e-12) return null;
      t = M[i]; M[i] = M[p]; M[p] = t;
      var d = M[i][i]; for (j = 0; j < 2 * n; j++) M[i][j] /= d;
      for (k = 0; k < n; k++) if (k !== i) { var f = M[k][i]; for (j = 0; j < 2 * n; j++) M[k][j] -= f * M[i][j]; }
    }
    return M.map(function (r) { return r.slice(n); });
  };
  /* Dilution of precision from the directions to the satellites: list of { az, el } in degrees.
     Rows of the geometry matrix: [-cos el sin az, -cos el cos az, -sin el, 1] (east, north, up, clock). Returns
     { g, p, h, v, t, Q } or null when the geometry cannot be solved (fewer than four satellites, or all in a line). [f25] */
  H.dop = function (list) {
    if (list.length < 4) return null;
    var N = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    list.forEach(function (s) {
      var ce = Math.cos(s.el * D2R), row = [-ce * Math.sin(s.az * D2R), -ce * Math.cos(s.az * D2R), -Math.sin(s.el * D2R), 1], i, j;
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) N[i][j] += row[i] * row[j];
    });
    var Q = H.inv(N); if (!Q || Q[0][0] < 0 || Q[1][1] < 0 || Q[2][2] < 0 || Q[3][3] < 0) return null;
    var h = Math.sqrt(Q[0][0] + Q[1][1]), v = Math.sqrt(Q[2][2]), t = Math.sqrt(Q[3][3]);
    if (!isFinite(h) || h > 999) return null;
    return { g: Math.sqrt(h * h + v * v + t * t), p: Math.sqrt(h * h + v * v), h: h, v: v, t: t, Q: Q };
  };
  /* Range (km) from a point on the ground to a satellite at altitude h (km) seen at elevation el (deg). */
  H.slant = function (h, el) { var r = K.RE + h, s = Math.sin(el * D2R); return Math.sqrt(r * r - K.RE * K.RE * (1 - s * s)) - K.RE * s; };
  /* Earth central angle (rad) between a point on the ground and the sub-satellite point, for a satellite at radius r (km) and range rho (km). */
  H.lamOf = function (r, rho) { return Math.acos(K.clamp((K.RE * K.RE + r * r - rho * rho) / (2 * K.RE * r), -1, 1)); };

  /* ---- planar geometry: circles, hyperbolas, contours ---- */
  /* Intersections of two circles (centres p, q as [x, y], radii r1, r2): [] or two points. */
  H.cross = function (p, r1, q, r2) {
    var dx = q[0] - p[0], dy = q[1] - p[1], d = Math.sqrt(dx * dx + dy * dy);
    if (d < 1e-9 || d > r1 + r2 || d < Math.abs(r1 - r2)) return [];
    var a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, r1 * r1 - a * a)), mx = p[0] + a * dx / d, my = p[1] + a * dy / d;
    return [[mx + hh * dy / d, my - hh * dx / d], [mx - hh * dy / d, my + hh * dx / d]];
  };
  H.dist = function (p, q) { return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1])); };
  /* Points of the hyperbola branch |PA| - |PB| = d (A, B as [x, y]; d in the same units), reaching about ext from the centre.
     d > 0: the branch round B (nearer B). |d| >= |AB|: no curve, null. d = 0: the perpendicular bisector. */
  H.hyper = function (A, B, d, ext, n) {
    var cx = (A[0] + B[0]) / 2, cy = (A[1] + B[1]) / 2, ux = B[0] - A[0], uy = B[1] - A[1], c = Math.sqrt(ux * ux + uy * uy) / 2, k, t, x, y, pts = [];
    n = n || 160;
    if (c < 1e-9 || Math.abs(d) >= 2 * c) return null;
    ux /= 2 * c; uy /= 2 * c;
    var a = Math.abs(d) / 2, b = Math.sqrt(c * c - a * a), sg = d >= 0 ? 1 : -1;
    if (a < 1e-9) { for (k = -1; k <= 1; k += 2 / n) pts.push([cx - uy * k * ext, cy + ux * k * ext]); return pts; }
    var T = Math.log(2 * ext / b + Math.sqrt(4 * ext * ext / (b * b) + 1));                       // asinh(2 ext / b)
    for (k = 0; k <= n; k++) {
      t = -T + 2 * T * k / n; x = sg * a * Math.cosh(t); y = b * Math.sinh(t);
      pts.push([cx + ux * x - uy * y, cy + uy * x + ux * y]);
    }
    return pts;
  };
  /* Zero line of f(x, y) on a grid over [x0, x1] x [y0, y1] (marching squares). Returns segments [x1, y1, x2, y2]. */
  H.contour = function (f, x0, y0, x1, y1, nx, ny) {
    var V = [], i, j, segs = [], dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (j = 0; j <= ny; j++) { V.push([]); for (i = 0; i <= nx; i++) V[j].push(f(x0 + i * dx, y0 + j * dy)); }
    function ip(xa, ya, va, xb, yb, vb) { var s = va / (va - vb); return [xa + (xb - xa) * s, ya + (yb - ya) * s]; }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var xa = x0 + i * dx, ya = y0 + j * dy, xb = xa + dx, yb = ya + dy, a = V[j][i], b = V[j][i + 1], c = V[j + 1][i + 1], d = V[j + 1][i], e = [];
      if (!isFinite(a + b + c + d)) continue;
      if ((a < 0) !== (b < 0)) e.push(ip(xa, ya, a, xb, ya, b));
      if ((b < 0) !== (c < 0)) e.push(ip(xb, ya, b, xb, yb, c));
      if ((c < 0) !== (d < 0)) e.push(ip(xb, yb, c, xa, yb, d));
      if ((d < 0) !== (a < 0)) e.push(ip(xa, yb, d, xa, ya, a));
      if (e.length >= 2) segs.push([e[0][0], e[0][1], e[1][0], e[1][1]]);
      if (e.length === 4) segs.push([e[2][0], e[2][1], e[3][0], e[3][1]]);
    }
    return segs;
  };
  H.segs = function (ctx, segs, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath();
    segs.forEach(function (s) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }); ctx.stroke(); ctx.restore();
  };
  /* One Gauss-Newton step of the planar fix with a clock offset: towers [[x, y]], measured pseudoranges pr (same units),
     guess g = [x, y, b] where b is the clock offset as a distance. Returns the new guess, or null when the geometry is singular. */
  H.step2D = function (towers, pr, g) {
    var N = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], r = [0, 0, 0], i, j, k;
    for (k = 0; k < towers.length; k++) {
      var dx = g[0] - towers[k][0], dy = g[1] - towers[k][1], d = Math.sqrt(dx * dx + dy * dy) || 1e-6;
      var row = [dx / d, dy / d, 1], res = pr[k] - (d + g[2]);
      for (i = 0; i < 3; i++) { r[i] += row[i] * res; for (j = 0; j < 3; j++) N[i][j] += row[i] * row[j]; }
    }
    var Q = H.inv(N); if (!Q) return null;
    var out = g.slice(); for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) out[i] += Q[i][j] * r[j];
    return out;
  };

  /* ---- numbers in words ---- */
  /* A length in metres: millimetres, centimetres, metres or kilometres, whichever reads best. */
  H.len = function (m, d) {
    var a = Math.abs(m);
    if (a < 0.01) return K.fmt(m * 1000, d == null ? (a < 0.001 ? 2 : 1) : d) + ' מ"מ';
    if (a < 1) return K.fmt(m * 100, d == null ? (a < 0.1 ? 1 : 0) : d) + ' ס"מ';
    if (a < 1000) return K.fmt(m, d == null ? (a < 10 ? 1 : 0) : d) + ' מ\'';
    return K.fmt(m / 1000, d == null ? (a < 10000 ? 1 : 0) : d) + ' ק"מ';
  };
  /* A time in seconds: nanoseconds, microseconds, milliseconds or seconds. */
  H.time = function (s, d) {
    var a = Math.abs(s);
    if (a < 1e-6) return K.fmt(s * 1e9, d == null ? (a < 1e-8 ? 1 : 0) : d) + ' ננו-שניות';
    if (a < 1e-3) return K.fmt(s * 1e6, d == null ? (a < 1e-5 ? 2 : a < 1e-4 ? 1 : 0) : d) + ' מיקרו-שניות';
    if (a < 1) return K.fmt(s * 1e3, d == null ? (a < 1e-2 ? 2 : 1) : d) + ' אלפיות שנייה';
    return K.fmt(s, d == null ? 1 : d) + ' שניות';
  };
  /* Rounds v to the slider's step and keeps it inside [lo, hi]; the result has no floating-point tail. */
  H.step = function (v, st, lo, hi) { var d = Math.max(0, -Math.floor(Math.log(st) / Math.LN10 + 1e-9)); return +K.clamp(Math.round(v / st) * st, lo, hi).toFixed(d + 2); };

  /* ---- drawing helpers ---- */
  /* Axes box for a graph: X(v), Y(v) mappers and their inverses XI(px), YI(px) (clamped to the axes) for handles on the graph.
     o: { x0, y0, x1, y1, xmin, xmax, ymin, ymax, xlog, ylog } */
  H.plot = function (o) {
    function f(v, lo, hi, lg) { return lg ? Math.log(v / lo) / Math.log(hi / lo) : (v - lo) / (hi - lo); }
    function g(u, lo, hi, lg) { u = K.clamp(u, 0, 1); return lg ? lo * Math.pow(hi / lo, u) : lo + (hi - lo) * u; }
    return {
      X: function (v) { return o.x0 + K.clamp(f(v, o.xmin, o.xmax, o.xlog), 0, 1) * (o.x1 - o.x0); },
      Y: function (v) { return o.y1 - K.clamp(f(v, o.ymin, o.ymax, o.ylog), 0, 1) * (o.y1 - o.y0); },
      XI: function (px) { return g((px - o.x0) / (o.x1 - o.x0), o.xmin, o.xmax, o.xlog); },
      YI: function (py) { return g((o.y1 - py) / (o.y1 - o.y0), o.ymin, o.ymax, o.ylog); }
    };
  };
  H.frame = function (ctx, o, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(o.x0 + 0.5, o.y0 + 0.5, o.x1 - o.x0, o.y1 - o.y0); ctx.restore(); };
  H.curve = function (ctx, pts, color, w, dash) {
    if (!pts || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.stroke(); ctx.restore();
  };
  H.fill = function (ctx, pts, color) {
    if (!pts || pts.length < 3) return;
    ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.closePath(); ctx.fill(); ctx.restore();
  };
  /* A ring of width 2*hw px around (x, y) with radius r: the band of positions a range with an error of +-hw allows. */
  H.band = function (ctx, x, y, r, hw, color) {
    ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r + hw, 0, TAU); ctx.arc(x, y, Math.max(0, r - hw), 0, TAU, true); ctx.fill('evenodd'); ctx.restore();
  };
  /* A wave packet drawn along the segment (x1,y1)-(x2,y2): n crests, amplitude amp px, faded at both ends. */
  H.packet = function (ctx, x1, y1, x2, y2, n, amp, color, w) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, k, u, a, N = Math.max(12, Math.round(L / 2)), pts = [];
    for (k = 0; k <= N; k++) { u = k / N; a = amp * Math.sin(Math.PI * u) * Math.sin(TAU * n * u); pts.push([x1 + dx * u + nx * a, y1 + dy * u + ny * a]); }
    H.curve(ctx, pts, color, w || 2);
  };
  /* A radio mast (a transmitter or a ground receiver) standing on (x, y): a thin tower with a dot on top. */
  H.mast = function (ctx, x, y, color, s) {
    s = s || 1;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 1.8 * s; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(x - 6 * s, y + 8 * s); ctx.lineTo(x, y - 8 * s); ctx.lineTo(x + 6 * s, y + 8 * s); ctx.moveTo(x - 3.5 * s, y + 1 * s); ctx.lineTo(x + 3.5 * s, y + 1 * s); ctx.stroke();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y - 9 * s, 3 * s, 0, TAU); ctx.fill(); ctx.restore();
  };
  /* The receiver (a phone, or the learner): a gold rounded rectangle with a screen. */
  H.phone = function (ctx, x, y, C, s) {
    s = s || 1;
    ctx.save(); ctx.fillStyle = C.you; ctx.beginPath();
    var w = 10 * s, h = 16 * s, r = 2.5 * s, x0 = x - w / 2, y0 = y - h / 2;
    ctx.moveTo(x0 + r, y0); ctx.lineTo(x0 + w - r, y0); ctx.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r); ctx.lineTo(x0 + w, y0 + h - r);
    ctx.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); ctx.lineTo(x0 + r, y0 + h); ctx.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r);
    ctx.lineTo(x0, y0 + r); ctx.quadraticCurveTo(x0, y0, x0 + r, y0); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(x0 + 1.8 * s, y0 + 2.2 * s, w - 3.6 * s, h - 5.5 * s); ctx.restore();
  };
  /* A navigation satellite: a body with two solar panels, centred at (x, y). */
  H.gsat = function (ctx, x, y, color, s) {
    s = s || 1;
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = color; ctx.fillRect(-4 * s, -4 * s, 8 * s, 8 * s);
    ctx.globalAlpha = 0.75; ctx.fillRect(-15 * s, -2.5 * s, 9 * s, 5 * s); ctx.fillRect(6 * s, -2.5 * s, 9 * s, 5 * s);
    ctx.globalAlpha = 1; ctx.strokeStyle = color; ctx.lineWidth = 1 * s; ctx.beginPath(); ctx.moveTo(-6 * s, 0); ctx.lineTo(-4 * s, 0); ctx.moveTo(4 * s, 0); ctx.lineTo(6 * s, 0); ctx.stroke();
    ctx.restore();
  };
  /* Sky plot: the sky seen from below, zenith in the middle, horizon on the rim; north up, east to the right.
     Returns { P(az, el) -> [x, y], AE(x, y) -> { az, el } }. */
  H.sky = function (ctx, cx, cy, R, C, labels) {
    var k, e;
    ctx.save(); ctx.fillStyle = C.a + '10'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.restore();
    for (e = 0; e < 90; e += 30) K.ring(ctx, cx, cy, R * (90 - e) / 90, e ? 'rgba(255,255,255,0.10)' : C.line, 1);
    for (k = 0; k < 4; k++) K.line(ctx, cx + R * Math.sin(k * Math.PI / 2) * 0.03, cy - R * Math.cos(k * Math.PI / 2) * 0.03, cx + R * Math.sin(k * Math.PI / 2), cy - R * Math.cos(k * Math.PI / 2), 'rgba(255,255,255,0.08)', 1);
    if (labels !== false) {
      K.text(ctx, 'צ', cx, cy - R - 10, C.muted, K.SMALL); K.text(ctx, 'ד', cx, cy + R + 11, C.muted, K.SMALL);
      K.text(ctx, 'מז', cx + R + 12, cy, C.muted, K.SMALL); K.text(ctx, 'מע', cx - R - 12, cy, C.muted, K.SMALL);
    }
    return {
      P: function (az, el) { var r = R * (90 - el) / 90; return [cx + r * Math.sin(az * D2R), cy - r * Math.cos(az * D2R)]; },
      AE: function (x, y) { var dx = x - cx, dy = cy - y, r = Math.sqrt(dx * dx + dy * dy); return { az: (Math.atan2(dx, dy) * R2D + 360) % 360, el: 90 - Math.min(r, R) / R * 90 }; }
    };
  };
  H.TAU = TAU;
})();
