/* Chapter 6 shared helpers: calendar and time scales, the Sun and sidereal time, rotations, a small 3D satellite model.
   Everything hangs on window.CH06. Constants and orbit maths come from the course kit (window.ApolloKit).
   Fact log: plan/01-sources.md (f3, f12-f24, f27, f34, f35). */
(function () {
  'use strict';
  var K = window.ApolloKit, D2R = Math.PI / 180, R2D = 180 / Math.PI;
  var H = window.CH06 = {};

  /* ---- constants ---- */
  H.OBL = 23.44;               // deg, obliquity of the ecliptic (shared course constant)
  H.MJD_J2000 = 51544.5;       // MJD of J2000 (1 Jan 2000, 12:00)
  H.MJD_GPS0 = 44244;          // MJD of the GPS epoch, 6 Jan 1980 00:00
  H.TAI_GPS = 19;              // s, TAI - GPS, constant
  H.MJD_CONT = 61545;          // MJD of 20 May 2027: UTC becomes continuous (CGPM Resolution 5, 2026)
  H.H_IMG = 500;               // km, altitude of the generic imaging satellite of topics 3 to 5
  H.MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];

  /* ---- calendar (Gregorian) ---- */
  H.mjd = function (y, m, d) {
    var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045 - 2400001;
  };
  H.cal = function (mjd) {
    var a = Math.floor(mjd) + 2400001 + 32044, b = Math.floor((4 * a + 3) / 146097), c = a - Math.floor(146097 * b / 4);
    var d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), m = Math.floor((5 * e + 2) / 153);
    return { d: e - Math.floor((153 * m + 2) / 5) + 1, m: m + 3 - 12 * Math.floor(m / 10), y: 100 * b + d - 4800 + Math.floor(m / 10) };
  };
  H.dateStr = function (mjd) { var c = H.cal(mjd); return c.d + ' ב' + H.MONTHS[c.m - 1] + ' ' + c.y; };
  H.dayStr = function (mjd) { var c = H.cal(mjd); return c.d + ' ב' + H.MONTHS[c.m - 1]; };
  H.MJD_2027 = H.mjd(2027, 1, 1);                                   // day 1 of the year the date sliders use
  H.doy = function (m, d) { return H.mjd(2027, m, d) - H.MJD_2027 + 1; };

  /* ---- leap seconds: TAI - UTC (s). Each entry is the first day of the new value. ---- */
  var LEAP = [[1972, 7], [1973, 1], [1974, 1], [1975, 1], [1976, 1], [1977, 1], [1978, 1], [1979, 1], [1980, 1], [1981, 7], [1982, 7], [1983, 7], [1985, 7],
    [1988, 1], [1990, 1], [1991, 1], [1992, 7], [1993, 7], [1994, 7], [1996, 1], [1997, 7], [1999, 1], [2006, 1], [2009, 1], [2012, 7], [2015, 7], [2017, 1]];
  H.LEAP_MJD = LEAP.map(function (e) { return H.mjd(e[0], e[1], 1); });
  H.taiUtc = function (mjd) { var n = 10, k; for (k = 0; k < H.LEAP_MJD.length; k++) if (mjd >= H.LEAP_MJD[k]) n++; return n; };

  /* ---- the Sun and sidereal time (USNO approximate formulas). D = days since J2000 (UT). Angles in degrees. ---- */
  H.sun = function (D) {
    var g = (357.529 + 0.98560028 * D) * D2R, q = 280.459 + 0.98564736 * D;
    var L = ((q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) % 360 + 360) % 360, e = (23.439 - 0.00000036 * D) * D2R;
    return { L: L, q: (q % 360 + 360) % 360,
      ra: (Math.atan2(Math.cos(e) * Math.sin(L * D2R), Math.cos(L * D2R)) * R2D + 360) % 360,
      dec: Math.asin(Math.sin(e) * Math.sin(L * D2R)) * R2D,
      R: 1.00014 - 0.01671 * Math.cos(g) - 0.00014 * Math.cos(2 * g) };
  };
  H.gmst = function (D) { return ((280.46061837 + 360.98564736629 * D) % 360 + 360) % 360; };
  /* D for day n of 2027 (1 = 1 January) at UT hour h. */
  H.D2027 = function (n, h) { return H.MJD_2027 + (n - 1) + (h || 0) / 24 - H.MJD_J2000; };
  /* Hours of daylight at latitude lat (deg) for solar declination dec (deg): geometric, no refraction. */
  H.dayLen = function (lat, dec) { var x = -Math.tan(lat * D2R) * Math.tan(dec * D2R); return x >= 1 ? 0 : x <= -1 ? 24 : 2 * Math.acos(x) * R2D / 15; };

  /* ---- 3x3 rotations (degrees). Matrices are rows; M * v = app(M, v). ---- */
  H.Rx = function (a) { var c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [[1, 0, 0], [0, c, -s], [0, s, c]]; };
  H.Ry = function (a) { var c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [[c, 0, s], [0, 1, 0], [-s, 0, c]]; };
  H.Rz = function (a) { var c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
  H.mul = function (A, B) { var M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], i, j, k; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) M[i][j] += A[i][k] * B[k][j]; return M; };
  H.app = function (M, v) { return [M[0][0] * v[0] + M[0][1] * v[1] + M[0][2] * v[2], M[1][0] * v[0] + M[1][1] * v[1] + M[1][2] * v[2], M[2][0] * v[0] + M[2][1] * v[1] + M[2][2] * v[2]]; };
  H.tr = function (M) { return [[M[0][0], M[1][0], M[2][0]], [M[0][1], M[1][1], M[2][1]], [M[0][2], M[1][2], M[2][2]]]; };
  H.dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  /* Rotation by a degrees about the unit vector u (Rodrigues). */
  H.rotAxis = function (u, a) {
    var c = Math.cos(a * D2R), s = Math.sin(a * D2R), t = 1 - c, x = u[0], y = u[1], z = u[2];
    return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]];
  };
  /* Body-to-orbital-frame matrix for yaw, then pitch, then roll (the common aerospace order 3-2-1), each about the body's own axis. */
  H.att = function (roll, pitch, yaw) { return H.mul(H.mul(H.Rz(yaw), H.Ry(pitch)), H.Rx(roll)); };
  /* Angle (deg) of the single rotation that M represents. */
  H.angleOf = function (M) { return Math.acos(K.clamp((M[0][0] + M[1][1] + M[2][2] - 1) / 2, -1, 1)) * R2D; };

  /* Ground distance (km) from the sub-satellite point to where a line of sight tilted eta degrees off nadir meets a spherical Earth,
     from altitude h (km). Returns null when the line of sight misses Earth. */
  H.offNadir = function (h, eta) {
    var r = K.RE + h, s = r / K.RE * Math.sin(eta * D2R);
    return s >= 1 ? null : (Math.asin(s) * R2D - eta) * D2R * K.RE;
  };

  /* ---- a 3D scene in the orbital frame (X forward, Y right, Z down), drawn with the engine's orthographic projection ---- */
  /* Returns P(v): orbital-frame point -> screen {x, y, d}. The display turns the frame so that nadir is down on the screen. */
  /* Drag-to-rotate for the 3D pictures of this chapter: offsets in degrees that H.proj and H.viewDir add to the default view. */
  H.orbit3d = function (api, cv) { return api.orbit(cv, { min: -60, max: 65 }); };
  H.proj = function (api, o) {
    var r = o.rot || { yaw: 0, pitch: 0 };
    var view = { yaw: ((o.yaw == null ? -35 : o.yaw) + r.yaw) * D2R, pitch: ((o.pitch == null ? 20 : o.pitch) + r.pitch) * D2R, scale: o.scale, cx: o.cx, cy: o.cy };
    return function (v) { return api.project([v[0], -v[1], -v[2]], view); };
  };
  /* An axis triad. R: matrix of the triad's axes in the orbital frame (null = the orbital frame itself). o: { len, dash, alpha, names, C, at } */
  H.triad = function (ctx, P, R, o) {
    var C = o.C, cols = [C.b, C.c, C.a], names = o.names || ['X', 'Y', 'Z'], k, e, a, b, at = o.at || [0, 0, 0], L = o.len || 1.3, al = o.alpha || '';
    var list = [];
    for (k = 0; k < 3; k++) {
      e = [k === 0 ? 1 : 0, k === 1 ? 1 : 0, k === 2 ? 1 : 0]; if (R) e = H.app(R, e);
      a = P(at); b = P([at[0] + e[0] * L, at[1] + e[1] * L, at[2] + e[2] * L]); list.push({ a: a, b: b, k: k });
    }
    list.sort(function (p, q) { return q.b.d - p.b.d; });
    list.forEach(function (it) {
      K.arrow(ctx, it.a.x, it.a.y, it.b.x, it.b.y, cols[it.k] + al, o.w || 2.5, o.dash);
      if (names[it.k]) K.text(ctx, names[it.k], it.b.x + (it.b.x - it.a.x) * 0.13, it.b.y + (it.b.y - it.a.y) * 0.13, cols[it.k] + al, K.SYM);
    });
  };
  /* The satellite: a bus, two solar panels whose sensitive side faces body +X, and a camera on the +Z face. R = body-to-orbital-frame matrix. */
  H.satModel = function (ctx, P, R, C, o) {
    o = o || {};
    var s = o.size || 1, at = o.at || [0, 0, 0], faces = [], bx = 0.28 * s, by = 0.28 * s, bz = 0.36 * s;
    function W(v) { var w = R ? H.app(R, v) : v; return P([at[0] + w[0], at[1] + w[1], at[2] + w[2]]); }
    function N(v) { return R ? H.app(R, v) : v; }
    var viewDir = o.viewDir;                                           // orbital-frame unit vector pointing from the scene to the viewer
    /* n = outward normal in body axes. Solid faces that look away from the viewer are skipped; a panel is kept and shows its grey back. */
    function face(pts, n, fill) {
      var nn = N(n), back = viewDir && H.dot(nn, viewDir) < 0;
      if (back && fill !== 'panel') return;
      var q = pts.map(W), d = 0; q.forEach(function (p) { d += p.d; });
      faces.push({ q: q, d: d / q.length, back: back, fill: fill });
    }
    var X = [-bx, bx], Y = [-by, by], Z = [-bz, bz];
    function box(x0, x1, y0, y1, z0, z1, cols) {
      face([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0], cols[0]);
      face([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0], cols[1]);
      face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], cols[2]);
      face([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], cols[2]);
      face([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1], cols[3]);
      face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], cols[4]);
    }
    box(X[0], X[1], Y[0], Y[1], Z[0], Z[1], ['rgba(255,255,255,0.56)', 'rgba(255,255,255,0.34)', 'rgba(255,255,255,0.45)', 'rgba(255,255,255,0.62)', 'rgba(255,255,255,0.4)']);
    /* panels: thin sheets in the body Y-Z plane; the +X side carries the cells */
    [1, -1].forEach(function (sg) {
      var y0 = sg * (by + 0.05 * s), y1 = sg * (by + 1.05 * s), z0 = -0.26 * s, z1 = 0.26 * s;
      face([[0, y0, z0], [0, y1, z0], [0, y1, z1], [0, y0, z1]], [1, 0, 0], 'panel');
    });
    /* camera: a small square tube on the +Z face */
    var c = 0.13 * s, z2 = bz + 0.2 * s;
    box(-c, c, -c, c, bz, z2, [C.you + 'cc', C.you + '88', C.you + 'aa', C.you, C.you]);
    faces.sort(function (p, q) { return q.d - p.d; });
    faces.forEach(function (f) {
      var fill = f.fill === 'panel' ? (f.back ? 'rgba(255,255,255,0.26)' : C.a) : f.fill;
      ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1; ctx.lineJoin = 'round';
      ctx.beginPath(); f.q.forEach(function (p, k) { if (k) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath();
      ctx.fillStyle = C.bg; ctx.fill(); ctx.fillStyle = fill; ctx.fill(); ctx.stroke(); ctx.restore();   // the ground under a shade of white: faces stay opaque
    });
  };
  /* The unit vector (orbital frame) that points from the scene towards the viewer, for a projection made with the same yaw and pitch. */
  H.viewDir = function (yawDeg, pitchDeg, rot) {
    var r = rot || { yaw: 0, pitch: 0 }, y = ((yawDeg == null ? -35 : yawDeg) + r.yaw) * D2R, p = ((pitchDeg == null ? 20 : pitchDeg) + r.pitch) * D2R;
    /* depth d = y'cos(p) - z sin(p) grows away from the viewer, with y' = x sin(yaw) + y cos(yaw) in display coordinates */
    var dx = -Math.sin(y) * Math.cos(p), dy = -Math.cos(y) * Math.cos(p), dz = Math.sin(p);
    return [dx, -dy, -dz];                                            // back to the orbital frame (display = [X, -Y, -Z])
  };
  /* A flat ground grid below the satellite (orbital frame: plane Z = depth), with the ground track along X. */
  H.ground = function (ctx, P, C, depth, half, step) {
    var v, a, b;
    for (v = -half; v <= half + 1e-9; v += step) {
      a = P([v, -half, depth]); b = P([v, half, depth]); K.line(ctx, a.x, a.y, b.x, b.y, C.a + '30', 1);
      a = P([-half, v, depth]); b = P([half, v, depth]); K.line(ctx, a.x, a.y, b.x, b.y, C.a + '30', 1);
    }
    a = P([-half, 0, depth]); b = P([half, 0, depth]); K.line(ctx, a.x, a.y, b.x, b.y, C.b + '99', 1.5, [6, 5]);
  };
  /* Signed number with a real minus sign and no "-0". */
  H.sgn = function (v, d) { var s = K.fmt(Math.abs(v), d || 0); return (v < 0 && +s !== 0 ? '−' : '') + s; };
})();
