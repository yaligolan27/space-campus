/* Chapter 13 (ground station and mission chain): physics and drawing shared by the topic files. Everything hangs on window.CH13.
   Uses the course kit (window.ApolloKit) for the shared constants; nothing here registers a simulation.
   Fact log: plan/01-sources.md (ids in brackets). */
(function () {
  'use strict';
  var K = window.ApolloKit, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  var H = window.CH13 = {};

  /* ---- constants (units in the comments; fact log ids in brackets) ---- */
  H.C = K.C_LIGHT * 1000;            // m/s, speed of light
  H.MASK = 5;                        // deg, the minimum elevation of the course (chapter 3) [f39]
  /* Sentinel-2, the example satellite of the chapter: circular sun-synchronous orbit [f1, f2, f5, f6] */
  H.S2 = {
    h: 786,                          // km, mean altitude
    inc: 98.54,                      // deg, sun-synchronous inclination for 786 km in the course model (published 98.62)
    xRate: 560e6,                    // bit/s, X-band payload downlink [f5]
    sUp: 64e3,                       // bit/s, S-band telecommand uplink [f6]
    sDown: 2e6,                      // bit/s, S-band telemetry downlink [f6]
    memory: 2.4e12                   // bit, onboard mass memory at end of life [f8]
  };
  /* Frequency bands used in the chapter: a representative frequency (Hz) for each [f37] */
  H.BANDS = {
    UHF: { f: 435e6, he: 'UHF ‏(435 מגה-הרץ)', short: 'UHF' },        // amateur satellite band 435-438 MHz
    S: { f: 2.25e9, he: 'S ‏(2.25 ג\'יגה-הרץ)', short: 'S' },          // space-to-Earth 2200-2290 MHz
    X: { f: 8.1e9, he: 'X ‏(8.1 ג\'יגה-הרץ)', short: 'X' },            // Earth-exploration downlink 8025-8400 MHz
    Ka: { f: 26e9, he: 'Ka ‏(26 ג\'יגה-הרץ)', short: 'Ka' }             // Earth-exploration downlink 25.5-27 GHz
  };
  H.ETA = 0.6;                       // aperture efficiency used by the simulations (published range 0.55-0.70) [f21]
  H.BW_K = 70;                       // deg: half-power beamwidth ~ 70 lambda / D for a typical dish [f22]
  H.BOLTZ = -228.6;                  // dBW/K/Hz, Boltzmann's constant [f33]
  /* UNOOSA small-satellite S-band downlink example, every term as published [f31, f32] */
  H.UNO = {
    f: 2250e6, ptDbm: 20, cable: -1, gt: 4, h: 500, el: 15, dish: 2.4, etaRx: 0.5,
    tsys: 135, rate: 100e3, ebn0Req: 9.6, other: 0   // other losses (atmosphere, polarisation, pointing) left at 0 in the example
  };
  /* Contact with a sun-synchronous satellite at 786 km (5 deg mask), by station latitude 0, 5, ..., 90 deg:
     passes per day and minutes per day, averaged over 20 days and six station longitudes [f14, calc.py] */
  H.LAT_P = [3.68, 3.69, 3.76, 3.82, 3.93, 4.1, 4.31, 4.6, 4.95, 5.46, 6.17, 7.33, 9.81, 10.21, 10.92, 12.74, 14.35, 14.35, 14.35];
  H.LAT_M = [36.1, 36.2, 36.7, 37.5, 38.6, 40.2, 42.2, 44.9, 48.4, 53.1, 59.6, 69.3, 89.1, 104.1, 116.1, 131.9, 155.6, 164.8, 167.5];
  H.latLook = function (tab, lat) {
    var a = K.clamp(Math.abs(lat), 0, 90) / 5, i = Math.min(17, Math.floor(a)), f = a - i;
    return tab[i] * (1 - f) + tab[i + 1] * f;
  };

  /* ---- geometry of a pass ---- */
  H.period = function (h) { return K.period(K.RE + h); };                       // s
  /* Longest pass (s) over a station, for an orbit that goes right over it, and the share of the orbit it takes. */
  H.passMax = function (h, mask) { return H.period(h) * K.lam(h, mask == null ? H.MASK : mask) / Math.PI; };
  /* A pass as seen from the station. delta = Earth central angle (rad) of closest approach (east of the station, satellite heading north);
     s = angle along the track from closest approach (rad). Returns elevation (deg), azimuth (deg from north, clockwise), range (km). */
  H.sky = function (h, delta, s) {
    var g = Math.acos(K.clamp(Math.cos(delta) * Math.cos(s), -1, 1));
    var az = Math.atan2(Math.sin(delta) * Math.cos(s), Math.sin(s)) * R2D;
    return { el: K.elev(h, g), az: (az + 360) % 360, range: K.range(h, g), g: g };
  };
  /* Half-length (rad along the track) of the part of a pass above the mask; 0 when the pass stays below it. */
  H.halfArc = function (h, delta, mask) {
    var L = K.lam(h, mask == null ? H.MASK : mask);
    return delta >= L ? 0 : Math.acos(K.clamp(Math.cos(L) / Math.cos(delta), -1, 1));
  };
  /* The track offset delta (rad) that gives a pass a chosen peak elevation (deg). */
  H.deltaFor = function (h, peakEl) {
    var e = peakEl * D2R, r = K.RE + h;
    return Math.acos(K.clamp(K.RE / r * Math.cos(e), -1, 1)) - e;
  };

  /* ---- antennas and links ---- */
  H.lamOf = function (f) { return H.C / f; };                                             // m
  H.gainLin = function (D, f, eta) { var x = Math.PI * D / H.lamOf(f); return (eta == null ? H.ETA : eta) * x * x; };
  H.gainDb = function (D, f, eta) { return 10 * Math.log(H.gainLin(D, f, eta)) / Math.LN10; };   // dBi
  H.bw3 = function (D, f) { return H.BW_K * H.lamOf(f) / D; };                             // deg
  H.db = function (x) { return 10 * Math.log(Math.max(x, 1e-30)) / Math.LN10; };
  H.fspl = function (dKm, fHz) { return 20 * Math.log(dKm) / Math.LN10 + 20 * Math.log(fHz / 1e6) / Math.LN10 + 32.45; };   // dB
  /* Pointing loss (dB) of a pointing error e (deg) for a half-power beamwidth bw (deg): 12 (e/bw)^2 [f29] */
  H.pointLoss = function (e, bw) { return 12 * Math.pow(e / bw, 2); };
  /* Pattern (power, 1 at the peak) of a circular aperture D wavelengths across, at angle th (rad) off the axis.
     taper 0: uniform illumination (Airy pattern, first sidelobe -17.6 dB); taper 1: parabolic taper to zero at the rim (-24.6 dB). */
  function j1(x) {   // Bessel function J1, series and asymptotic forms (enough for the pattern)
    var ax = Math.abs(x), k, term, s;
    if (ax < 12) { s = 0; term = x / 2; for (k = 0; k < 40; k++) { s += term; term *= -(x * x / 4) / ((k + 1) * (k + 2)); } return s; }
    return Math.sqrt(2 / (Math.PI * ax)) * Math.cos(ax - 3 * Math.PI / 4) * (x < 0 ? -1 : 1);
  }
  function j2(x) {   // Bessel function J2 (series and asymptotic forms)
    var ax = Math.abs(x), k, term, s;
    if (ax < 12) { s = 0; term = x * x / 8; for (k = 0; k < 40; k++) { s += term; term *= -(x * x / 4) / ((k + 1) * (k + 3)); } return s; }
    return Math.sqrt(2 / (Math.PI * ax)) * Math.cos(ax - 5 * Math.PI / 4);
  }
  H.pattern = function (th, Dl, taper) {
    var u = Math.PI * Dl * Math.sin(th), t = taper || 0, e0 = (1 - t) + t / 2;
    if (Math.abs(u) < 1e-6) return 1;
    var e = (1 - t) * 2 * j1(u) / u + t * 4 * j2(u) / (u * u);   // field of the illumination (1 - t) + t (1 - rho^2)
    return Math.pow(e / e0, 2);
  };
  /* Aperture efficiency of the taper (illumination efficiency only): 1 for uniform, 0.75 for a full parabolic taper. */
  H.taperEff = function (t) { var a = 1 - t, b = t; return Math.pow(a + b / 2, 2) / (a * a + a * b * 2 / 2 + b * b / 3); };

  /* ---- formatting ---- */
  H.bits = function (b, d) {   // a number of bits in words
    if (b >= 1e12) return K.fmt(b / 1e12, d == null ? 1 : d) + ' טרה-ביט';
    if (b >= 1e9) return K.fmt(b / 1e9, d == null ? 1 : d) + ' ג\'יגה-ביט';
    if (b >= 1e6) return K.fmt(b / 1e6, d == null ? 1 : d) + ' מגה-ביט';
    if (b >= 1e3) return K.fmt(b / 1e3, d == null ? 0 : d) + ' קילו-ביט';
    return K.fmt(b, 0) + ' ביט';
  };
  H.bytes = function (b, d) {  // bits shown as bytes
    var B = b / 8;
    if (B >= 1e12) return K.fmt(B / 1e12, d == null ? 1 : d) + ' טרה-בייט';
    if (B >= 1e9) return K.fmt(B / 1e9, d == null ? 1 : d) + ' ג\'יגה-בייט';
    if (B >= 1e6) return K.fmt(B / 1e6, d == null ? 0 : d) + ' מגה-בייט';
    return K.fmt(B / 1e3, d == null ? 0 : d) + ' קילו-בייט';
  };
  H.rate = function (r) {      // bit/s in words
    if (r >= 1e9) return K.fmt(r / 1e9, 1) + ' ג\'יגה-ביט בשנייה';
    if (r >= 1e6) return K.fmt(r / 1e6, r < 1e7 ? 1 : 0) + ' מגה-ביט בשנייה';
    return K.fmt(r / 1e3, 0) + ' קילו-ביט בשנייה';
  };
  H.sgn = function (v, d) { var q = d == null ? 1 : d; if (Math.abs(v) < 0.5 * Math.pow(10, -q)) v = 0; return (v > 0 ? '+' : v < 0 ? '−' : '') + K.fmt(Math.abs(v), q); };

  /* ---- drawing ---- */
  H.curve = function (ctx, pts, color, w, dash) {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.stroke(); ctx.restore();
  };
  H.fill = function (ctx, pts, color) {
    if (pts.length < 3) return;
    ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.closePath(); ctx.fill(); ctx.restore();
  };
  H.box = function (ctx, x, y, w, h, fill, stroke) {
    ctx.save(); if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); }
    ctx.restore();
  };
  /* A ground-station dish on a pedestal, standing at (x, y) on the ground, pointing at elevation el (deg) towards the side dir (+1 right, -1 left).
     s scales it (1 = about 40 px tall). */
  H.dish = function (ctx, x, y, el, dir, C, s, color) {
    s = s || 1; var c = color || C.text, a = (dir < 0 ? Math.PI - el * D2R : el * D2R);
    ctx.save();
    ctx.fillStyle = C.muted; ctx.beginPath(); ctx.moveTo(x - 9 * s, y); ctx.lineTo(x + 9 * s, y); ctx.lineTo(x + 3 * s, y - 20 * s); ctx.lineTo(x - 3 * s, y - 20 * s); ctx.closePath(); ctx.fill();
    ctx.translate(x, y - 22 * s); ctx.rotate(-a);
    ctx.fillStyle = c; ctx.beginPath();
    ctx.moveTo(4 * s, -17 * s); ctx.quadraticCurveTo(-10 * s, 0, 4 * s, 17 * s); ctx.lineTo(0, 17 * s); ctx.quadraticCurveTo(-15 * s, 0, 0, -17 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = C.muted; ctx.lineWidth = 1.4 * s; ctx.beginPath(); ctx.moveTo(1 * s, -14 * s); ctx.lineTo(16 * s, 0); ctx.lineTo(1 * s, 14 * s); ctx.stroke();
    ctx.fillStyle = C.a; ctx.beginPath(); ctx.arc(16 * s, 0, 2.6 * s, 0, 7); ctx.fill();
    ctx.restore();
  };
  /* The sky of a station as a disc: zenith in the middle, horizon on the rim, north up and east to the right (as on a map). */
  H.skyDisc = function (ctx, cx, cy, r, C, mask, small) {
    var rm = r * (90 - mask) / 90, WD = 'rgba(255,255,255,0.22)';
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.moveTo(cx + rm, cy); ctx.arc(cx, cy, rm, 0, TAU, true); ctx.fillStyle = C.d + '30'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, rm, 0, TAU); ctx.fillStyle = C.c + '12'; ctx.fill();
    ctx.strokeStyle = WD; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, r * 2 / 3, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r / 3, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
    ctx.strokeStyle = C.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
    ctx.restore();
    if (!small) {
      K.text(ctx, 'צפון', cx, cy - r - 11, C.muted, K.SMALL, 'center', true); K.text(ctx, 'דרום', cx, cy + r + 12, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'מזרח', cx + r + 6, cy, C.muted, K.SMALL, 'left', true); K.text(ctx, 'מערב', cx - r - 6, cy, C.muted, K.SMALL, 'right', true);
      K.text(ctx, '30°', cx + 4, cy - r * 2 / 3 - 8, C.muted, K.NUMS, 'left');
      K.text(ctx, '60°', cx + 4, cy - r / 3 - 8, C.muted, K.NUMS, 'left');
    }
  };
  /* A legend in one row, right-aligned at x (Hebrew reads from the right): rows of [color, words]. */
  H.legendRow = function (ctx, rows, x, y, C) {
    var xx = x; ctx.save(); ctx.font = K.SMALL;
    rows.forEach(function (r) {
      var tw = ctx.measureText(r[1]).width;
      ctx.fillStyle = r[0]; ctx.fillRect(xx - 11, y - 5, 11, 10);
      K.text(ctx, r[1], xx - 16, y, r[2] || C.muted, K.SMALL, 'right', true);
      xx -= tw + 32;
    });
    ctx.restore();
  };
  H.skyXY = function (cx, cy, r, az, el) { var rr = r * (90 - Math.max(el, 0)) / 90; return [cx + rr * Math.sin(az * D2R), cy - rr * Math.cos(az * D2R)]; };
  /* Axes of a small chart: frame, x and y ticks. o = { x0, x1, y0, y1 (data ranges), xt: [ticks], yt: [ticks], fx, fy (tick text) }.
     Returns { X(v), Y(v) } in pixels. */
  H.chart = function (ctx, x, y, w, h, C, o) {
    var X = function (v) { return x + (v - o.x0) / (o.x1 - o.x0) * w; }, Y = function (v) { return y + h - (v - o.y0) / (o.y1 - o.y0) * h; };
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    (o.yt || []).forEach(function (v) { ctx.beginPath(); ctx.moveTo(x, Y(v) + 0.5); ctx.lineTo(x + w, Y(v) + 0.5); ctx.stroke(); });
    (o.xt || []).forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v) + 0.5, y); ctx.lineTo(X(v) + 0.5, y + h); ctx.stroke(); });
    ctx.restore();
    (o.yt || []).forEach(function (v) { K.text(ctx, o.fy ? o.fy(v) : String(v), x - 5, Y(v), C.muted, K.NUMS, 'right'); });
    (o.xt || []).forEach(function (v) { K.text(ctx, o.fx ? o.fx(v) : String(v), X(v), y + h + 11, C.muted, K.NUMS, 'center'); });
    return { X: X, Y: Y };
  };
})();
