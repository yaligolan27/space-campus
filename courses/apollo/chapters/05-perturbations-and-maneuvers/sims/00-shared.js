/* Chapter 5 (perturbations and maneuvers): physics shared by the topic files. Everything hangs on window.CH05.
   Uses the course kit (window.ApolloKit) for the shared constants; nothing here registers a simulation.
   Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  var H = window.CH05 = {};

  /* ---- constants (units in the comments; fact log ids in brackets) ---- */
  H.RE_POL = 6356.752;            // km, polar radius of the reference ellipsoid (WGS 84) [f2]
  H.J3 = -2.5327e-6;              // Earth's north-south asymmetry coefficient [f31]
  H.G0 = 9.80665;                 // m/s^2, standard gravity (rocket equation)
  H.GM_MOON = 4902.8;             // km^3/s^2
  H.GM_SUN = 1.32712440018e11;    // km^3/s^2
  H.D_MOON = 384400;              // km, mean distance of the Moon
  H.AU = 149597870.7;             // km
  H.P_SUN = 1361 / 299792458;     // N/m^2, pressure of sunlight at 1 AU on an absorbing surface: solar constant / c (4.54e-6) [f17]
  H.CD = 2.2;                     // drag coefficient of a satellite in free molecular flow [f20]
  H.H_END = 120;                  // km, altitude at which the decay calculations stop: re-entry follows within the hour
  H.GEO_DI = 0.85;                // deg/year, mean growth of a geostationary orbit's inclination (0.75 to 0.95 over the Moon's 18.6-year cycle) [f15]
  H.GEO_ACC = 0.00168;            // deg/day^2, peak longitude acceleration of a geostationary satellite (equator's ellipticity) [f14]
  H.GEO_STABLE = 75.1;            // deg east, the stable point the acceleration is measured from (the other one: 105.3 west) [f14]

  /* ---- atmosphere: total density (kg/m^3) against altitude for three levels of solar activity.
     Reference values of ECSS-E-ST-10-04C (JB-2006 model): low F10.7 = 65, moderate 140, high (long term) 250.
     Between the rows and between the columns the logarithm of the density is interpolated. [f21] ---- */
  var T = [
    [100, 5.31e-7, 5.47e-7, 5.44e-7], [120, 2.18e-8, 2.40e-8, 2.45e-8], [140, 3.12e-9, 3.98e-9, 4.32e-9], [160, 9.17e-10, 1.36e-9, 1.54e-9], [180, 3.45e-10, 6.15e-10, 7.40e-10],
    [200, 1.47e-10, 3.17e-10, 4.10e-10], [220, 6.96e-11, 1.77e-10, 2.46e-10], [240, 3.54e-11, 1.05e-10, 1.56e-10], [260, 1.88e-11, 6.47e-11, 1.04e-10], [280, 1.03e-11, 4.12e-11, 7.12e-11],
    [300, 5.86e-12, 2.69e-11, 5.00e-11], [320, 3.40e-12, 1.80e-11, 3.59e-11], [340, 2.02e-12, 1.23e-11, 2.61e-11], [360, 1.22e-12, 8.48e-12, 1.93e-11], [380, 7.46e-13, 5.95e-12, 1.44e-11],
    [400, 4.63e-13, 4.22e-12, 1.09e-11], [420, 2.92e-13, 3.02e-12, 8.32e-12], [440, 1.87e-13, 2.18e-12, 6.40e-12], [460, 1.21e-13, 1.59e-12, 4.96e-12], [480, 8.04e-14, 1.17e-12, 3.87e-12],
    [500, 5.44e-14, 8.60e-13, 3.04e-12], [520, 3.77e-14, 6.39e-13, 2.40e-12], [540, 2.68e-14, 4.77e-13, 1.91e-12], [560, 1.96e-14, 3.58e-13, 1.52e-12], [580, 1.47e-14, 2.71e-13, 1.22e-12],
    [600, 1.14e-14, 2.06e-13, 9.82e-13], [620, 9.10e-15, 1.57e-13, 7.93e-13], [640, 7.41e-15, 1.20e-13, 6.43e-13], [660, 6.16e-15, 9.28e-14, 5.22e-13], [680, 5.22e-15, 7.19e-14, 4.25e-13],
    [700, 4.50e-15, 5.60e-14, 3.47e-13], [720, 3.93e-15, 4.40e-14, 2.84e-13], [740, 3.48e-15, 3.48e-14, 2.34e-13], [760, 3.10e-15, 2.79e-14, 1.92e-13], [780, 2.79e-15, 2.26e-14, 1.59e-13],
    [800, 2.53e-15, 1.85e-14, 1.32e-13], [820, 2.30e-15, 1.53e-14, 1.10e-13], [840, 2.11e-15, 1.28e-14, 9.21e-14], [860, 1.94e-15, 1.08e-14, 7.72e-14], [880, 1.78e-15, 9.27e-15, 6.50e-14], [900, 1.65e-15, 8.01e-15, 5.49e-14]];
  var LT = T.map(function (r) { return [r[0], Math.log(r[1]), Math.log(r[2]), Math.log(r[3])]; });
  H.F_LOW = 65; H.F_MID = 140; H.F_HIGH = 250;
  /* Density (kg/m^3) at altitude h (km) for solar activity f (the F10.7 index, 65 to 250). Above 900 km the last slope continues. */
  H.rho = function (h, f) {
    if (h < 100) h = 100;
    var k = Math.min(LT.length - 2, Math.max(0, Math.floor((h - 100) / 20))), a = LT[k], b = LT[k + 1], u = (h - a[0]) / 20, w;
    function col(j) { return a[j] + (b[j] - a[j]) * u; }
    f = K.clamp(f == null ? H.F_MID : f, H.F_LOW, H.F_HIGH);
    if (f <= H.F_MID) { w = (f - H.F_LOW) / (H.F_MID - H.F_LOW); return Math.exp(col(1) * (1 - w) + col(2) * w); }
    w = (f - H.F_MID) / (H.F_HIGH - H.F_MID); return Math.exp(col(2) * (1 - w) + col(3) * w);
  };
  /* Drag force (N) on a body of drag area cdA (m^2, already multiplied by the drag coefficient) moving at v (km/s) through density rho. */
  H.dragForce = function (rho, v, cdA) { return 0.5 * rho * v * v * 1e6 * cdA; };
  /* Decay of a circular orbit, metres per second of altitude lost. B = m / (Cd A), the ballistic coefficient in kg/m^2. */
  H.decayRate = function (h, f, B) { var a = (K.RE + h) * 1000; return H.rho(h, f) * Math.sqrt(K.MU * 1e9 * a) / B; };
  /* Lifetime (s) of a circular orbit from altitude h0 down to H_END: B times the integral of dh / (rho sqrt(mu a)). One table per activity level. */
  var lifeCache = {};
  function lifeTable(f) {
    var key = Math.round(f), tb = lifeCache[key], h, s = 0, dh = 2;
    if (tb) return tb;
    tb = [0];                                                   // tb[n] = integral from H_END to H_END + n*dh, for B = 1
    for (h = H.H_END; h < 1500; h += dh) {
      s += dh * 1000 / (H.rho(h + dh / 2, key) * Math.sqrt(K.MU * 1e9 * (K.RE + h + dh / 2) * 1000));
      tb.push(s);
    }
    lifeCache[key] = tb; return tb;
  }
  H.life = function (h0, f, B) {
    var tb = lifeTable(f), x = K.clamp((h0 - H.H_END) / 2, 0, tb.length - 1.001), n = Math.floor(x);
    return B * (tb[n] + (tb[n + 1] - tb[n]) * (x - n));
  };
  /* Decay of an elliptical orbit (King-Hele's orbit-averaged equations, integrated numerically).
     hp, ha: perigee and apogee altitudes in km. Returns a list of [t (s), hp, ha], ending when the perigee reaches H_END.
     stepKm: the largest change of either altitude in one step. */
  H.decayPath = function (hp, ha, f, B, stepKm) {
    var a = (2 * K.RE + hp + ha) / 2 * 1000, x = (ha - hp) / 2 * 1000, t = 0, out = [[0, hp, ha]], guard = 0, N = 72, k, E, c, e, r, rho, da, dx, w, per, n, m;
    stepKm = stepKm || 3;
    while (guard++ < 6000) {
      e = x / a; da = 0; dx = 0;
      for (k = 0; k < N; k++) {
        E = TAU * (k + 0.5) / N; c = Math.cos(E); r = a * (1 - e * c);
        rho = H.rho(r / 1000 - K.RE, f); w = Math.sqrt((1 + e * c) / (1 - e * c));
        da += rho * (1 + e * c) * w; dx += rho * w * (c + e);
      }
      da *= -a * a / B * TAU / N; dx *= -a * a / B * TAU / N;                           // change of a and of x = a e in one revolution, metres
      per = TAU * Math.sqrt(a * a * a / (K.MU * 1e9));
      m = Math.max(Math.abs(da + dx), Math.abs(da - dx), 1e-9);                        // metres per revolution, the faster of apogee and perigee
      n = Math.max(1, stepKm * 1000 / m);                                              // revolutions in this step
      a += da * n; x = Math.max(0, x + dx * n); t += per * n;
      hp = (a - x) / 1000 - K.RE; ha = (a + x) / 1000 - K.RE;
      out.push([t, hp, ha]);
      if (hp <= H.H_END || t > 3.2e11) break;
    }
    return out;
  };

  /* ---- maneuvers ---- */
  /* Two-burn (Hohmann) transfer between circular orbits of radius r1 and r2 (km). Speeds in km/s, time in s. */
  H.hohmann = function (r1, r2) {
    var at = (r1 + r2) / 2, v1 = K.vcirc(r1), v2 = K.vcirc(r2), vp = K.vis(r1, at), va = K.vis(r2, at);
    return { at: at, v1: v1, v2: v2, vp: vp, va: va, dv1: Math.abs(vp - v1), dv2: Math.abs(v2 - va), dv: Math.abs(vp - v1) + Math.abs(v2 - va), time: K.period(at) / 2 };
  };
  /* Turning the velocity v (km/s) by an angle (deg) without changing its size. */
  H.planeDv = function (v, deg) { return 2 * v * Math.sin(Math.abs(deg) * D2R / 2); };
  /* Rocket equation: the share of the starting mass that is propellant, for a velocity change dv (m/s) and specific impulse isp (s). */
  H.propFrac = function (dv, isp) { return 1 - Math.exp(-dv / (isp * H.G0)); };
  /* Lowering the perigee of a circular orbit at altitude h to altitude hp: the braking burn, km/s. */
  H.perigeeDv = function (h, hp) { var r = K.RE + h; return K.vcirc(r) - K.vis(r, (2 * K.RE + h + hp) / 2); };

  /* ---- motion around an oblate Earth: numerical integration with the J2 term multiplied by k (k = 1 is the real Earth) ---- */
  function acc(s, k) {
    var x = s[0], y = s[1], z = s[2], r2 = x * x + y * y + z * z, r = Math.sqrt(r2), g = -K.MU / (r2 * r);
    var q = -1.5 * K.J2 * k * K.MU * K.RE_EQ * K.RE_EQ / (r2 * r2 * r), zz = 5 * z * z / r2;
    return [g * x + q * x * (1 - zz), g * y + q * y * (1 - zz), g * z + q * z * (3 - zz)];
  }
  /* state: [x, y, z, vx, vy, vz] (km, km/s). Returns n + 1 states over the time T (s), by fourth-order Runge-Kutta. */
  H.integrate = function (s0, Ttot, n, k) {
    var dt = Ttot / n, out = [s0.slice()], s = s0.slice(), i, j, a1, a2, a3, a4, p2, p3, p4;
    for (i = 0; i < n; i++) {
      a1 = acc(s, k);
      p2 = [s[0] + s[3] * dt / 2, s[1] + s[4] * dt / 2, s[2] + s[5] * dt / 2, s[3] + a1[0] * dt / 2, s[4] + a1[1] * dt / 2, s[5] + a1[2] * dt / 2]; a2 = acc(p2, k);
      p3 = [s[0] + p2[3] * dt / 2, s[1] + p2[4] * dt / 2, s[2] + p2[5] * dt / 2, s[3] + a2[0] * dt / 2, s[4] + a2[1] * dt / 2, s[5] + a2[2] * dt / 2]; a3 = acc(p3, k);
      p4 = [s[0] + p3[3] * dt, s[1] + p3[4] * dt, s[2] + p3[5] * dt, s[3] + a3[0] * dt, s[4] + a3[1] * dt, s[5] + a3[2] * dt]; a4 = acc(p4, k);
      for (j = 0; j < 3; j++) {
        s[j] += dt / 6 * (s[3 + j] + 2 * p2[3 + j] + 2 * p3[3 + j] + p4[3 + j]);
      }
      s[3] += dt / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]); s[4] += dt / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]); s[5] += dt / 6 * (a1[2] + 2 * a2[2] + 2 * a3[2] + a4[2]);
      out.push(s.slice());
    }
    return out;
  };
  /* Starting state at the ascending node (on the +x axis) of an orbit with perigee there: radius rp (km), speed v (km/s), inclination (deg). */
  H.nodeState = function (rp, v, incDeg) { var i = incDeg * D2R; return [rp, 0, 0, 0, v * Math.cos(i), v * Math.sin(i)]; };
  /* The sideways pull of the bulge (toward the equator) and the central pull, m/s^2, at radius r (km) and latitude (deg). */
  H.bulgePull = function (r, latDeg) {
    var la = latDeg * D2R;
    return { side: 3 * K.J2 * K.MU * K.RE_EQ * K.RE_EQ / Math.pow(r, 4) * Math.sin(la) * Math.cos(la) * 1000, centre: K.MU / (r * r) * 1000 };
  };

  /* ---- repeating ground tracks with the drift of the plane: altitude (km above the equatorial radius) at which a circular orbit of the
     given inclination completes exactly R revolutions in D turns of the Earth under its plane. j2 = false ignores the oblateness. ---- */
  H.revsPerNodalDay = function (h, inc, j2) {
    var a = K.RE_EQ + h;
    if (j2 === false) return K.T_SID / K.period(a);
    var nodeDay = K.T_SID / (1 - K.nodeRate(a, 0, inc) / 86400 * K.T_SID / 360);     // s, one turn of the Earth relative to the drifting plane
    return nodeDay / K.nodalPeriod(a, inc);
  };
  H.lockAlt = function (R, D, inc, j2) {
    var lo = 150, hi = 3000, k, mid, target = R / D;
    if (H.revsPerNodalDay(lo, inc, j2) < target || H.revsPerNodalDay(hi, inc, j2) > target) return null;
    for (k = 0; k < 50; k++) { mid = (lo + hi) / 2; if (H.revsPerNodalDay(mid, inc, j2) > target) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  };
  /* First-order frozen eccentricity (perigee over the northernmost point) of a near-circular orbit. */
  H.frozenE = function (a, incDeg) { return -H.J3 / (2 * K.J2) * (K.RE_EQ / a) * Math.sin(incDeg * D2R); };

  /* Logarithmic slider that keeps a value given through set() (or as the start value) exactly; dragging rounds to two significant digits.
     o: { label, min, max, value, unit, onInput(v) }. Returns { value (getter), set(v) }. */
  H.logSlider = function (api, o) {
    var lo = o.min, hi = o.max, v = o.value, N = 1000;
    function toT(x) { return Math.round(N * Math.log(x / lo) / Math.log(hi / lo)); }
    function tidy(x) { var m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; }
    var exact = v, exactT = toT(v);
    function cur(t) { return Math.abs(t - exactT) < 0.5 ? exact : tidy(lo * Math.pow(hi / lo, t / N)); }
    var s = api.slider({ label: o.label, min: 0, max: N, step: 1, value: exactT, unit: o.unit,
      format: function (t) { var x = cur(t); return K.fmt(x, x < 10 ? 1 : 0); },
      onInput: function (t) { v = cur(t); if (o.onInput) o.onInput(v); } });
    var me = { get value() { return v; }, set: function (x) { exact = x; exactT = toT(x); v = x; s.set(exactT); }, el: s.el };
    api.keeps(function () { return v; }, me.set); return me;
  };

  /* ---- small drawing helpers used by several topic files ---- */
  /* Axes box for a graph: returns X(v), Y(v) mappers, and their inverses XI(px), YI(px) (clamped to the axes) for handles on the graph.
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
  /* Rounding for values set by dragging on the canvas, the same way the logarithmic sliders round:
     tidy2 keeps two significant digits (H.logSlider), tidyAlt rounds an altitude like K.altSlider. */
  H.tidy2 = function (x) { var m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; };
  H.tidyAlt = function (x) { return x < 1000 ? Math.round(x / 5) * 5 : x < 10000 ? Math.round(x / 50) * 50 : Math.round(x / 100) * 100; };
  /* Rounds v to the slider's step and keeps it inside [lo, hi]; the result has no floating-point tail (0.1 + 0.2). */
  H.step = function (v, st, lo, hi) { var d = Math.max(0, -Math.floor(Math.log(st) / Math.LN10 + 1e-9)); return +K.clamp(Math.round(v / st) * st, lo, hi).toFixed(d + 2); };
  H.frame = function (ctx, o, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(o.x0 + 0.5, o.y0 + 0.5, o.x1 - o.x0, o.y1 - o.y0); ctx.restore(); };
  H.curve = function (ctx, pts, color, w, dash) {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.stroke(); ctx.restore();
  };
  /* A number with a fixed count of significant digits, for readouts of very small or very large values ("3.0·10⁻¹²"). */
  H.sci = function (v, d) {
    if (!isFinite(v) || v === 0) return '0';
    var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10), m = v / Math.pow(10, e), sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', s = '', t = String(Math.abs(e)), k;
    if (+m.toFixed(d == null ? 1 : d) >= 10) { m /= 10; e += 1; t = String(Math.abs(e)); }
    for (k = 0; k < t.length; k++) s += sup[+t[k]];
    return m.toFixed(d == null ? 1 : d) + '·10' + (e < 0 ? '⁻' : '') + s;
  };
  /* A time span in words: days, months or years, whichever reads best. */
  H.span = function (sec) {
    var d = sec / 86400;
    if (d < 1) return K.fmt(d * 24, 0) + ' שעות';
    if (d < 60) return K.fmt(d, d < 10 ? 1 : 0) + ' ימים';
    if (d < 730) return K.fmt(d / 30.44, d < 300 ? 1 : 0) + ' חודשים';
    var y = d / 365.25;
    return y < 20 ? K.fmt(y, 1) + ' שנים' : y < 10000 ? K.fmt(Math.round(y / (y < 200 ? 1 : 10)) * (y < 200 ? 1 : 10), 0) + ' שנים' : 'יותר מ-10,000 שנים';
  };
})();
