/* Chapter 4, shared helpers for every topic file of this chapter (loaded first: the build concatenates sims/*.js in file-name order).
   Holds: the course constants, orbit and visibility geometry, first-order J2 rates, and the flat-map and globe drawing code.
   Everything hangs on window.ApolloCh4; nothing here registers a simulation. The coastline data is in 00-land.js. */
(function () {
  'use strict';
  var K = window.ApolloCh4 = {};

  /* ---- shared course constants (plan/conventions.md section 7; fact log: plan/01-sources.md) ---- */
  K.MU = 398600.4418;          // km^3/s^2, Earth's gravitational parameter GM
  K.RE = 6371;                 // km, mean radius (geometry: footprints, ranges, altitudes of circular orbits)
  K.RE_EQ = 6378.137;          // km, equatorial radius (J2 formulas, sun-synchronous and repeat-track altitudes)
  K.T_SID = 86164.0905;        // s, sidereal day
  K.T_SOL = 86400;             // s, mean solar day
  K.H_GEO = 35786;             // km, geostationary altitude
  K.J2 = 1.08263e-3;           // Earth's oblateness coefficient
  K.YEAR = 365.2422;           // mean solar days in a tropical year
  K.C_LIGHT = 299792.458;      // km/s
  K.R_GEO = Math.pow(K.MU * K.T_SID * K.T_SID / (4 * Math.PI * Math.PI), 1 / 3);   // km, about 42,164
  K.ROT = 360 / K.T_SID;       // deg/s, Earth's rotation rate
  K.SUN_RATE = 360 / K.YEAR;   // deg/day, mean motion of the Sun along the equator (0.9856)
  var D2R = K.D2R = Math.PI / 180, R2D = K.R2D = 180 / Math.PI, TAU = 2 * Math.PI;

  /* ---- canvas fonts: same families as api.fonts, plus small variants for dense figures ---- */
  K.LABEL = '600 14px "Noto Sans Hebrew", sans-serif';
  K.SMALL = '600 12px "Noto Sans Hebrew", sans-serif';
  K.NUM = '700 17px "Handjet", monospace';
  K.NUMS = '600 12px "Noto Sans Hebrew", sans-serif';   // small numerals: the gauge font is hard to read below about 16 px
  K.SYM = 'italic 600 19px "STIX Two Text", "STIX Two Math", serif';

  /* ---- numbers and words ---- */
  K.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  K.narrow = function () { return !Campus.flat() && (window.innerWidth || 1000) < 560; };   // a phone-width page: a few figures then ask for a taller canvas, but not in the low place above the text of a lesson (Campus.flat)
  K.wrap = function (l) { return ((l + 180) % 360 + 360) % 360 - 180; };
  K.fmt = function (n, d) { return n.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  /* Duration in words, for readouts: minutes up to three hours, hours and minutes above. */
  K.dur = function (sec) {
    if (sec < 3 * 3600) return K.fmt(sec / 60, 1) + ' דקות';
    var m = Math.round(sec / 60), hh = Math.floor(m / 60), mm = m % 60;
    return hh + ' שעות' + (mm ? ' ו-' + mm + ' דקות' : '');
  };
  /* Clock time from hours: 10.5 -> "10:30". */
  K.hm = function (hours) { var m = Math.round(((hours % 24) + 24) % 24 * 60) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); };

  /* ---- orbit geometry ---- */
  K.period = function (a) { return TAU * Math.sqrt(a * a * a / K.MU); };                       // s, a = semi-major axis in km
  /* Orbit radius (km) of a circular orbit at altitude h: mean radius plus altitude, except that the geostationary altitude 35,786 km maps to
     r = 42,164 km (conventions, section 7), so its period comes out as one sidereal day. */
  K.rOf = function (h) { return Math.abs(h - K.H_GEO) < 0.5 ? K.R_GEO : K.RE + h; };
  K.vcirc = function (r) { return Math.sqrt(K.MU / r); };                                      // km/s
  K.vis = function (r, a) { return Math.sqrt(K.MU * (2 / r - 1 / a)); };                       // km/s, vis-viva
  /* Earth central angle (rad) from the sub-satellite point to the edge of coverage, for a minimum elevation in degrees. */
  K.lam = function (h, elDeg) { var e = (elDeg || 0) * D2R; return Math.acos(K.RE / (K.RE + h) * Math.cos(e)) - e; };
  /* Fraction of Earth's surface inside the coverage cap. */
  K.capFrac = function (h, elDeg) { return (1 - Math.cos(K.lam(h, elDeg))) / 2; };
  /* Elevation (deg) and slant range (km) of a satellite at altitude h, seen from a point at Earth central angle g (rad) from its sub-satellite point. */
  K.elev = function (h, g) { return Math.atan2(Math.cos(g) - K.RE / (K.RE + h), Math.sin(g)) * R2D; };
  K.range = function (h, g) { var r = K.RE + h; return Math.sqrt(K.RE * K.RE + r * r - 2 * K.RE * r * Math.cos(g)); };
  K.central = function (la1, lo1, la2, lo2) {
    var a = la1 * D2R, b = la2 * D2R;
    return Math.acos(K.clamp(Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos((lo1 - lo2) * D2R), -1, 1));
  };
  /* Kepler's equation M = E - e sin E, solved for E (rad) by Newton's method. */
  K.kepler = function (M, e) {
    M = M % TAU; if (M > Math.PI) M -= TAU; else if (M < -Math.PI) M += TAU;
    var E = M + e * Math.sin(M), k, d;
    for (k = 0; k < 14; k++) { d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-11) break; }
    return E;
  };
  /* Sub-satellite point t seconds after epoch. Returns [lat (deg), lon (deg), r (km), u (rad, argument of latitude)].
     o: { a (km), e, inc (deg), node (deg, longitude of the ascending node on the rotating Earth at t = 0), argp (deg), M0 (deg),
          rot (deg/s, Earth's rotation; default sidereal), nodeRate (deg/s, drift of the plane), argpRate (deg/s) } */
  K.sub = function (o, t) {
    var n = Math.sqrt(K.MU / (o.a * o.a * o.a)), e = o.e || 0, M = (o.M0 || 0) * D2R + n * t, E = M, nu = M;
    if (e) { E = K.kepler(M, e); nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)); }
    var u = ((o.argp || 0) + (o.argpRate || 0) * t) * D2R + nu, i = o.inc * D2R, su = Math.sin(u), cu = Math.cos(u);
    var lat = Math.asin(K.clamp(Math.sin(i) * su, -1, 1));
    var lon = (o.node || 0) + Math.atan2(Math.cos(i) * su, cu) * R2D - (o.rot == null ? K.ROT : o.rot) * t + (o.nodeRate || 0) * t;
    return [lat * R2D, K.wrap(lon), o.a * (1 - e * Math.cos(E)), u];
  };
  /* [lat, lon] points of the ground track between t0 and t1 (s), n steps. */
  K.track = function (o, t0, t1, n) { var p = [], k; for (k = 0; k <= n; k++) p.push(K.sub(o, t0 + (t1 - t0) * k / n)); return p; };
  /* [lat, lon] points of an orbit ring in a non-rotating frame: inclination and node longitude in degrees. */
  K.ring3 = function (inc, node, n) {
    var p = [], k, u, i = inc * D2R;
    for (k = 0; k <= (n || 90); k++) { u = TAU * k / (n || 90); p.push([Math.asin(K.clamp(Math.sin(i) * Math.sin(u), -1, 1)) * R2D, node + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) * R2D]); }
    return p;
  };

  /* ---- effects of Earth's oblateness, first order in J2. Chapter 5 explains the mechanism; here the rates are used as given facts. ---- */
  /* Drift of the orbit plane (node), degrees per day. Negative = westward. */
  K.nodeRate = function (a, e, incDeg) {
    var n = Math.sqrt(K.MU / (a * a * a)), p = a * (1 - e * e);
    return -1.5 * n * K.J2 * Math.pow(K.RE_EQ / p, 2) * Math.cos(incDeg * D2R) * R2D * 86400;
  };
  /* Rotation of the ellipse inside its plane (argument of perigee), degrees per day. Zero at 63.4 and 116.6 degrees. */
  K.apsRate = function (a, e, incDeg) {
    var n = Math.sqrt(K.MU / (a * a * a)), p = a * (1 - e * e), s = Math.sin(incDeg * D2R);
    return 0.75 * n * K.J2 * Math.pow(K.RE_EQ / p, 2) * (4 - 5 * s * s) * R2D * 86400;
  };
  /* Time between two ascending equator crossings of a circular orbit, seconds. */
  K.nodalPeriod = function (a, incDeg) {
    var s = Math.sin(incDeg * D2R);
    return K.period(a) / (1 + 1.5 * K.J2 * Math.pow(K.RE_EQ / a, 2) * (3 - 4 * s * s));
  };
  /* Inclination (deg) that makes a circular orbit at altitude h (above the equatorial radius) sun-synchronous, or null when none exists. */
  K.ssoInc = function (h) {
    var a = K.RE_EQ + h, n = Math.sqrt(K.MU / (a * a * a));
    var c = -(K.SUN_RATE * D2R / 86400) / (1.5 * n * K.J2 * Math.pow(K.RE_EQ / a, 2));
    return c < -1 ? null : Math.acos(c) * R2D;
  };
  /* Fraction of a circular orbit spent in Earth's shadow (cylindrical shadow), for the angle beta (deg) between the Sun and the orbit plane. */
  K.eclipse = function (h, betaDeg) {
    var r = K.RE + h, x = Math.sqrt(r * r - K.RE * K.RE) / (r * Math.cos((betaDeg || 0) * D2R));
    return x >= 1 ? 0 : Math.acos(x) / Math.PI;
  };

  /* ---- small drawing helpers ---- */
  K.text = function (ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font || K.LABEL; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  };
  /* the plate under a label: dark on the night sky; light when the drawing stands on a light card of the glossary (?gl=light) */
  function PLATE() { return document.documentElement.classList.contains('gl-light') ? 'rgba(235,240,250,0.88)' : 'rgba(0,0,0,0.62)'; }
  /* Text on a dark plate, for labels that sit on top of a map or a busy drawing. */
  K.tag = function (ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font || K.SMALL; ctx.direction = rtl ? 'rtl' : 'ltr';
    var tw = ctx.measureText(s).width, a = align || 'center', x0 = a === 'center' ? x - tw / 2 : a === 'right' ? x - tw : x;
    ctx.fillStyle = PLATE(); ctx.fillRect(x0 - 5, y - 10, tw + 10, 20);
    ctx.restore();
    K.text(ctx, s, x, y, color, font || K.SMALL, a, rtl);
  };
  K.dot = function (ctx, x, y, r, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); };
  K.ring = function (ctx, x, y, r, color, w, dash) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); };
  K.line = function (ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  };
  K.arrow = function (ctx, x1, y1, x2, y2, color, w, dash) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (len < 1) { ctx.restore(); return; }
    if (dash) ctx.setLineDash(dash);
    var ux = dx / len, uy = dy / len, head = Math.min(11, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  /* The satellite: a gold dot with a soft halo (C.you is "the thing the learner follows"). */
  K.sat = function (ctx, x, y, C, color, r) {
    var c = color || C.you, far = c.length > 7;      /* far: a pale colour, #rrggbbaa, is a satellite behind the Earth */
    K.dot(ctx, x, y, (r || 5) * 2, c.slice(0, 7) + (far ? '1a' : '30')); K.dot(ctx, x, y, r || 5, c);
  };
  /* House-style Earth: a filled circle with a soft radial gradient. */
  K.earthDisc = function (ctx, cx, cy, R, C, view) {
    if (window.Campus && Campus.earth && Campus.earth(ctx, cx, cy, R, view)) return true;      /* the photograph, in a lesson */
    var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  };
  /* A legend: rows of [color, words], right-aligned at x (Hebrew reads from the right). Returns the y below the last row. */
  K.legend = function (ctx, rows, x, y, C, font) {
    rows.forEach(function (r, k) {
      var yy = y + k * 19;
      ctx.save(); ctx.fillStyle = r[0]; ctx.fillRect(x - 12, yy - 5, 12, 10); ctx.restore();
      K.text(ctx, r[1], x - 18, yy, r[2] || C.muted, font || K.SMALL, 'right', true);
    });
    return y + rows.length * 19;
  };

  /* Logarithmic altitude slider. o: { min, max, value, label, onInput(h) }. Returns { h (getter), set(h) }.
     A value given through set() or as the start value is kept exactly; dragging rounds to a tidy number. */
  K.altSlider = function (api, o) {
    var lo = o.min || 200, hi = o.max || 40000, h = o.value || 420, N = 1000;
    function toV(x) { return Math.round(N * Math.log(x / lo) / Math.log(hi / lo)); }
    function toH(v) {
      var x = lo * Math.pow(hi / lo, v / N);
      return x < 1000 ? Math.round(x / 5) * 5 : x < 10000 ? Math.round(x / 50) * 50 : Math.round(x / 100) * 100;
    }
    var exact = h, exactV = toV(h);
    function cur(v) { return Math.abs(v - exactV) < 0.5 ? exact : toH(v); }
    var s = api.slider({ label: o.label || 'גובה', min: 0, max: N, step: 1, value: exactV, unit: 'ק"מ',
      format: function (v) { return K.fmt(cur(v)); },
      onInput: function (v) { h = cur(v); if (o.onInput) o.onInput(h); } });
    var me = { get h() { return h; }, set: function (x) { exact = x; exactV = toV(x); h = x; s.set(exactV); }, el: s.el };
    api.keeps(function () { return h; }, me.set); return me;
  };

  /* ---- coastline and graticule as [lat, lon] polylines, built once on first use ---- */
  var COAST = null, GRAT = null;
  function land() { return window.ApolloCh4Land || []; }
  function prep() {
    if (COAST) return;
    COAST = []; GRAT = [];
    var L = land(), i, j, la, lo, p;
    for (i = 0; i < L.length; i++) {
      var g = L[i], n = g.length / 2, seg = [];
      for (j = 0; j <= n; j++) {
        var a = (j % n) * 2, b = ((j + n - 1) % n) * 2;
        var seam = j > 0 && ((Math.abs(g[a]) >= 179.5 && Math.abs(g[b]) >= 179.5) || (g[a + 1] <= -89.5 && g[b + 1] <= -89.5));
        if (seam) { if (seg.length > 1) COAST.push(seg); seg = []; }
        seg.push([g[a + 1], g[a]]);
      }
      if (seg.length > 1) COAST.push(seg);
    }
    for (la = -60; la <= 60; la += 30) { p = []; for (lo = -180; lo <= 180; lo += 6) p.push([la, lo]); GRAT.push(p); }
    for (lo = -180; lo < 180; lo += 30) { p = []; for (la = -84; la <= 84; la += 6) p.push([la, lo]); GRAT.push(p); }
  }

  /* ---- flat map: equirectangular (longitude and latitude as plain x and y), the whole world in a 2:1 rectangle ---- */
  K.map = function (ctx, x, y, w, h, C, o) {
    o = o || {};
    var M = { x: x, y: y, w: w, h: h }, L = land(), r, k, g, v;
    M.X = function (lon) { return x + (lon + 180) / 360 * w; };
    M.Y = function (lat) { return y + (90 - lat) / 180 * h; };
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    var photo = window.Campus && Campus.earthMap && Campus.earthMap(ctx, x, y, w, h);      /* the photograph, in a lesson */
    if (!photo) { ctx.fillStyle = C.a + '10'; ctx.fillRect(x, y, w, h); }
    ctx.fillStyle = C.a + (o.dim ? '1c' : '2c'); ctx.strokeStyle = C.a + (o.dim ? '44' : '6a'); ctx.lineWidth = 1; ctx.lineJoin = 'round';
    if (photo) ctx.strokeStyle = 'rgba(255,255,255,' + (o.dim ? '0.12' : '0.2') + ')';
    for (r = 0; r < L.length; r++) {
      g = L[r]; ctx.beginPath();
      for (k = 0; k < g.length; k += 2) { if (k) ctx.lineTo(M.X(g[k]), M.Y(g[k + 1])); else ctx.moveTo(M.X(g[k]), M.Y(g[k + 1])); }
      ctx.closePath(); if (!photo) ctx.fill(); ctx.stroke();
    }
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.beginPath();
    for (v = -150; v <= 150; v += 30) { ctx.moveTo(Math.round(M.X(v)) + 0.5, y); ctx.lineTo(Math.round(M.X(v)) + 0.5, y + h); }
    for (v = -60; v <= 60; v += 30) if (v) { ctx.moveTo(x, Math.round(M.Y(v)) + 0.5); ctx.lineTo(x + w, Math.round(M.Y(v)) + 0.5); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.moveTo(x, Math.round(M.Y(0)) + 0.5); ctx.lineTo(x + w, Math.round(M.Y(0)) + 0.5); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); ctx.restore();
    if (!o.plain && w > 300) {
      for (v = -60; v <= 60; v += 30) K.text(ctx, Math.abs(v) + '°', x + 5, M.Y(v) - 8, C.muted, '600 11px "Noto Sans Hebrew", sans-serif', 'left');
    }
    /* A line through [lat, lon] points. Crossing the map's left or right edge continues on the other side. */
    M.track = function (pts, color, width, dash) {
      if (pts.length < 2) return;
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      ctx.strokeStyle = color; ctx.lineWidth = width || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(M.X(pts[0][1]), M.Y(pts[0][0]));
      for (var q = 1; q < pts.length; q++) {
        var A = pts[q - 1], B = pts[q], d = B[1] - A[1];
        if (d > 180) d -= 360; else if (d < -180) d += 360;
        if (Math.abs(d) > 100) { ctx.moveTo(M.X(B[1]), M.Y(B[0])); continue; }                 // a jump across a pole: do not connect
        var end = A[1] + d;
        if (end > 180 || end < -180) {                                                         // crosses the edge of the map
          var edge = end > 180 ? 180 : -180, f = (edge - A[1]) / d, latE = A[0] + (B[0] - A[0]) * f;
          ctx.lineTo(M.X(edge), M.Y(latE)); ctx.moveTo(M.X(-edge), M.Y(latE));
        }
        ctx.lineTo(M.X(B[1]), M.Y(B[0]));
      }
      ctx.stroke(); ctx.restore();
    };
    /* A circle on the globe (all points within Earth central angle lam of lat0, lon0), as it appears on the flat map. */
    M.cap = function (lat0, lon0, lam, fill, stroke, lw, dash) {
      var s0 = Math.sin(lat0 * D2R), c0 = Math.cos(lat0 * D2R), cl = Math.cos(lam), row, la, c, d, a, b;
      if (fill) {
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = fill;
        for (row = 0; row < h; row += 2) {
          la = (90 - (row + 1) / h * 180) * D2R;
          c = (cl - Math.sin(la) * s0) / (Math.cos(la) * c0 + 1e-9);
          if (c >= 1) continue;
          if (c <= -1) { ctx.fillRect(x, y + row, w, 2); continue; }
          d = Math.acos(c) * R2D; a = lon0 - d; b = lon0 + d;
          if (a < -180) { ctx.fillRect(M.X(a + 360), y + row, x + w - M.X(a + 360), 2); a = -180; }
          if (b > 180) { ctx.fillRect(x, y + row, M.X(b - 360) - x, 2); b = 180; }
          ctx.fillRect(M.X(a), y + row, M.X(b) - M.X(a), 2);
        }
        ctx.restore();
      }
      if (stroke) {
        var pts = [], th, lat;
        for (th = 0; th <= 360; th += 3) {
          lat = Math.asin(K.clamp(s0 * cl + c0 * Math.sin(lam) * Math.cos(th * D2R), -1, 1));
          pts.push([lat * R2D, K.wrap(lon0 + Math.atan2(Math.sin(th * D2R) * Math.sin(lam) * c0, cl - s0 * Math.sin(lat)) * R2D)]);
        }
        M.track(pts, stroke, lw || 2, dash);
      }
    };
    M.dot = function (lat, lon, r, color) { K.dot(ctx, M.X(lon), M.Y(lat), r, color); };
    return M;
  };

  /* ---- regional map: a window of the flat map, centred on v.lon0, v.lat0 at v.scale pixels per degree. Call end() when done. ---- */
  K.region = function (ctx, x, y, w, h, C, v) {
    var s = v.scale, W = 360 * s, H = 180 * s, X0 = x + w / 2 - (v.lon0 + 180) * s, Y0 = y + h / 2 - (90 - v.lat0) * s, offs = [0];
    if (X0 > x) offs.push(-W); if (X0 + W < x + w) offs.push(W);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    var maps = offs.map(function (o) { return K.map(ctx, X0 + o, Y0, W, H, C, { plain: true }); });
    var Rg = { x: x, y: y, w: w, h: h };
    Rg.X = function (lon) { return x + w / 2 + K.wrap(lon - v.lon0) * s; };
    Rg.Y = function (lat) { return y + h / 2 - (lat - v.lat0) * s; };
    Rg.track = function (pts, color, width, dash) { maps.forEach(function (m) { m.track(pts, color, width, dash); }); };
    Rg.cap = function (a, b, c, d, e, f, g) { maps.forEach(function (m) { m.cap(a, b, c, d, e, f, g); }); };
    Rg.end = function () { ctx.restore(); ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); ctx.restore(); };
    return Rg;
  };

  /* ---- globe: orthographic view of the sphere, centred on v.lat0, v.lon0 (degrees) ---- */
  K.globe = function (ctx, cx, cy, R, C, v, o) {
    o = o || {}; prep();
    var la0 = (v.lat0 || 0) * D2R, s0 = Math.sin(la0), c0 = Math.cos(la0), lon0 = v.lon0 || 0;
    var G = { cx: cx, cy: cy, R: R };
    /* View-frame unit vector of a point: X to the right, Y up, Z towards the viewer. */
    G.V = function (lat, lon) {
      var la = lat * D2R, dl = (lon - lon0) * D2R, cl = Math.cos(la), sl = Math.sin(la);
      return [cl * Math.sin(dl), c0 * sl - s0 * cl * Math.cos(dl), s0 * sl + c0 * cl * Math.cos(dl)];
    };
    /* rho is the distance from Earth's centre in Earth radii (1 = on the surface). hid = behind the planet. */
    G.P = function (lat, lon, rho) {
      var u = G.V(lat, lon), k = rho || 1, X = u[0] * k, Y = u[1] * k, Z = u[2] * k;
      return { x: cx + R * X, y: cy - R * Y, z: Z, hid: Z < 0 && X * X + Y * Y < 1 };
    };
    /* Draws a line through [lat, lon] points. q: { rho, dash, back } where back is the colour for the far side (omit to skip it). */
    G.path = function (pts, color, width, q) {
      q = q || {};
      var rho = q.rho || 1, P = [], n, pen, pass, a, b, front;
      for (n = 0; n < pts.length; n++) P.push(G.P(pts[n][0], pts[n][1], q.vary ? pts[n][2] : rho));            // q.vary: each point carries its own rho
      for (pass = 0; pass < 2; pass++) {
        if (pass === 0 && !q.back) continue;
        ctx.save(); ctx.strokeStyle = pass ? color : q.back; ctx.lineWidth = width || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        if (q.dash) ctx.setLineDash(q.dash);
        ctx.beginPath(); pen = false;
        for (n = 1; n < P.length; n++) {
          a = P[n - 1]; b = P[n]; front = a.z >= 0 && b.z >= 0;                                  // near half in colour; far half, where the planet does not hide it, in q.back
          if ((pass ? front : (!front && !a.hid && !b.hid))) { if (!pen) ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); pen = true; } else pen = false;
        }
        ctx.stroke(); ctx.restore();
      }
    };
    /* Fills (and outlines) a spherical cap: all surface points within radDeg of (lat, lon). Handles caps cut by the edge of the disc. */
    G.cap = function (lat, lon, radDeg, fill, stroke, lw) {
      var c = G.V(lat, lon), cr = Math.cos(radDeg * D2R), sr = Math.sin(radDeg * D2R), n = 144, k, a, B = [], vis = 0;
      var ref = Math.abs(c[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
      var e1 = [c[1] * ref[2] - c[2] * ref[1], c[2] * ref[0] - c[0] * ref[2], c[0] * ref[1] - c[1] * ref[0]];
      var l1 = Math.sqrt(e1[0] * e1[0] + e1[1] * e1[1] + e1[2] * e1[2]); e1 = [e1[0] / l1, e1[1] / l1, e1[2] / l1];
      var e2 = [c[1] * e1[2] - c[2] * e1[1], c[2] * e1[0] - c[0] * e1[2], c[0] * e1[1] - c[1] * e1[0]];
      for (k = 0; k < n; k++) {
        a = TAU * k / n;
        B.push([c[0] * cr + sr * (e1[0] * Math.cos(a) + e2[0] * Math.sin(a)), c[1] * cr + sr * (e1[1] * Math.cos(a) + e2[1] * Math.sin(a)), c[2] * cr + sr * (e1[2] * Math.cos(a) + e2[2] * Math.sin(a))]);
        if (B[k][2] >= 0) vis++;
      }
      function sx(p) { return cx + R * p[0]; } function sy(p) { return cy - R * p[1]; }
      function limb(p, q) { var f = p[2] / (p[2] - q[2]), X = p[0] + (q[0] - p[0]) * f, Y = p[1] + (q[1] - p[1]) * f, l = Math.sqrt(X * X + Y * Y) || 1; return [X / l, Y / l, 0]; }
      ctx.save();
      if (vis === n) {
        ctx.beginPath(); for (k = 0; k < n; k++) { if (k) ctx.lineTo(sx(B[k]), sy(B[k])); else ctx.moveTo(sx(B[k]), sy(B[k])); } ctx.closePath();
        if (fill) { if (c[2] < 0) { ctx.moveTo(cx + R, cy); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = fill; ctx.fill('evenodd'); } else { ctx.fillStyle = fill; ctx.fill(); } }
        if (stroke) { ctx.beginPath(); for (k = 0; k < n; k++) { if (k) ctx.lineTo(sx(B[k]), sy(B[k])); else ctx.moveTo(sx(B[k]), sy(B[k])); } ctx.closePath(); ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
      } else if (vis === 0) {
        if (fill && c[2] > 0 && radDeg > 90) { ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
      } else {
        var s = 0; while (!(B[s][2] >= 0 && B[(s + n - 1) % n][2] < 0)) s++;               // first visible point after a hidden one
        var run = [limb(B[(s + n - 1) % n], B[s])], j = s;
        while (B[j % n][2] >= 0 && j < s + n) { run.push(B[j % n]); j++; }
        run.push(limb(B[(j - 1) % n], B[j % n]));
        var p0 = run[0], p1 = run[run.length - 1], a0 = Math.atan2(p0[1], p0[0]), a1 = Math.atan2(p1[1], p1[0]);
        var d = ((a0 - a1) % TAU + TAU) % TAU, mid = a1 + d / 2;
        if (Math.cos(mid) * c[0] + Math.sin(mid) * c[1] < cr) d -= TAU;                       // go round the other way: that side is inside the cap
        if (fill) {
          ctx.beginPath(); for (k = 0; k < run.length; k++) { if (k) ctx.lineTo(sx(run[k]), sy(run[k])); else ctx.moveTo(sx(run[k]), sy(run[k])); }
          for (k = 1; k <= 48; k++) { a = a1 + d * k / 48; ctx.lineTo(cx + R * Math.cos(a), cy - R * Math.sin(a)); }
          ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
        }
        if (stroke) { ctx.beginPath(); for (k = 0; k < run.length; k++) { if (k) ctx.lineTo(sx(run[k]), sy(run[k])); else ctx.moveTo(sx(run[k]), sy(run[k])); } ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
      }
      ctx.restore();
    };
    /* Fills the visible part of the belt between two latitudes. */
    G.band = function (la1, la2, fill) {
      function edge(la) {
        la = K.clamp(la, -89.9, 89.9);
        var t = -Math.tan(la0) * Math.tan(la * D2R), lm, pts = [], k;
        if (t >= 1) return pts;
        lm = t <= -1 ? 180 : Math.acos(t) * R2D;
        for (k = 0; k <= 36; k++) pts.push(G.P(la, lon0 - lm + 2 * lm * k / 36, 1));
        return pts;
      }
      var la, A, B, k;
      ctx.save(); ctx.fillStyle = fill; ctx.beginPath();
      for (la = la1; la < la2 - 1e-6; la += 2) {
        A = edge(la); B = edge(Math.min(la2, la + 2));
        if (!A.length || !B.length) continue;
        ctx.moveTo(A[0].x, A[0].y); for (k = 1; k < A.length; k++) ctx.lineTo(A[k].x, A[k].y);
        for (k = B.length - 1; k >= 0; k--) ctx.lineTo(B[k].x, B[k].y);
        ctx.closePath();
      }
      ctx.fill(); ctx.restore();
    };
    if (!o.bare) {
      var photo = K.earthDisc(ctx, cx, cy, R, C, { lat0: v.lat0 || 0, lon0: lon0 });
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
      var n;
      for (n = 0; n < GRAT.length; n++) G.path(GRAT[n], 'rgba(255,255,255,0.10)', 1);
      if (!photo) for (n = 0; n < COAST.length; n++) G.path(COAST[n], 'rgba(255,255,255,' + (o.faint ? '0.25' : '0.42') + ')', 1.2);
      ctx.restore();
    }
    return G;
  };
})();
