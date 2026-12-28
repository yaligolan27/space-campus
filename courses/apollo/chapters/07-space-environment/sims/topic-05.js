/* Chapter 7, topic 5: radiation in space. A trapped particle, the two belts, the South Atlantic Anomaly, bit flips in a memory, dose behind a shield. */
(function () {
  'use strict';
  var K = window.ApolloKit, X = window.CH07, fmt = K.fmt, D2R = K.D2R;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var RE_KM = X.A_REF, RE_M = RE_KM * 1000;
  var ATM_KM = 100;                                  // km: a mirror point below this lies in the atmosphere, and the particle is lost
  var PART = {                                       // the two particles of t5-trap
    p: { name: 'פרוטון', mev: 10, rest: X.MP_MEV, kg: 1.672622e-27, drift: -1 },   // protons drift westward
    e: { name: 'אלקטרון', mev: 1, rest: X.ME_MEV, kg: 9.109384e-31, drift: 1 }     // electrons drift eastward
  };
  /* belt model: relative intensity against L (distance of the field line from Earth's centre at the equator, in Earth radii).
     Inner belt (protons): peak L 1.47 (about 3,000 km), 1% edges about 1,000 and 6,000 km. Outer belt (electrons): peak L 4.3
     (about 21,000 km), 1% edges about 13,000 and 60,000 km. Shapes are illustrative; positions follow the fact log (f57, f58). */
  var INNER = [1.47, 0.146, 0.22], OUTER = [4.3, 0.587, 2.85];
  var B_BELT = 20500;                                // nT: in t5-saa the inner belt reaches every place where the field is weaker than this
  /* yearly dose behind 5 mm of aluminium (NASA mission radiation modelling, Table 3) split into an electron-like part (most of it
     stopped within a few mm, the rest, hard electrons and the X-rays they make, falling slowly) and a proton-like part that the
     shield barely slows. Fitted to the 1 mm value of the same study and to its remark that 20 mm halves the dose of 5 mm. */
  var DOSE = {
    l0: { name: 'LEO, קו המשווה', e: 3, p: 133 },
    l51: { name: 'LEO, נטייה 51°', e: 110, p: 320 },
    lp: { name: 'LEO, קוטבי', e: 100, p: 233 },
    geo: { name: 'GEO', e: 5800, p: 130 },
    gto: { name: 'GTO', e: 45000, p: 14630 }
  };
  var COTS = 10000, HARD = 100000;                   // rad: tolerance of an ordinary commercial part and of a hardened part (typical)

  var M = X.t5 = {};
  /* speed of a particle of kinetic energy mev: [beta, gamma] */
  M.beta = function (part) { var g = 1 + part.mev / part.rest; return [Math.sqrt(1 - 1 / (g * g)), g]; };
  /* latitude (deg) of the mirror point for equatorial pitch angle a (deg), dipole field: cos^6(lat)/sqrt(1+3 sin^2(lat)) = sin^2(a) */
  M.mirrorLat = function (a) {
    var s2 = Math.pow(Math.sin(a * D2R), 2), lo = 0, hi = 89.999, k, m, c, f;
    if (s2 >= 1) return 0;
    for (k = 0; k < 60; k++) { m = (lo + hi) / 2; c = Math.cos(m * D2R); f = Math.pow(c, 6) / Math.sqrt(1 + 3 * (1 - c * c)); if (f > s2) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };
  /* altitude (km) of the mirror point on field line L */
  M.mirrorAlt = function (a, L) { var c = Math.cos(M.mirrorLat(a) * D2R); return (L * c * c - 1) * RE_KM; };
  /* loss cone: the smallest equatorial pitch angle (deg) whose mirror point is still above the atmosphere */
  M.lossCone = function (L) {
    var c2 = (1 + ATM_KM / RE_KM) / L; if (c2 >= 1) return 90;
    return Math.asin(Math.sqrt(Math.pow(c2, 3) / Math.sqrt(1 + 3 * (1 - c2)))) / D2R;
  };
  /* gyration (at the equator), bounce and drift periods in seconds (standard dipole approximations) */
  M.periods = function (part, L, a) {
    var bg = M.beta(part), v = bg[0] * X.C, g = bg[1], B = X.B0 * 1e-9 / (L * L * L), sa = Math.sin(a * D2R);
    return {
      g: 2 * Math.PI * g * part.kg / (X.QE * B),
      b: 4 * L * RE_M / v * (1.30 - 0.56 * sa),
      d: 4 * Math.PI * X.QE * X.B0 * 1e-9 * RE_M * RE_M / (3 * g * part.kg * v * v * L * (0.7 + 0.3 * sa))
    };
  };
  function bell(L, b) { var s = L < b[0] ? b[1] : b[2]; return L < 1 ? 0 : Math.exp(-Math.pow((L - b[0]) / s, 2)); }
  M.inner = function (L) { return bell(L, INNER); };
  M.outer = function (L) { return bell(L, OUTER); };
  /* dose per year (rad) behind t mm of aluminium */
  M.dose = function (key, t) { var d = DOSE[key]; return d.e * (0.3 * Math.exp(-(t - 5) / 0.777) + 0.7 * Math.pow(5 / t, 0.35)) + d.p * Math.pow(5 / t, 0.6); };
  M.DOSE = DOSE;
  /* one day of a circular orbit at altitude h and inclination inc, against the field model: share of time and passes inside the belt */
  M.saaDay = function (h, inc, nmax) {
    var o = { a: K.RE + h, e: 0, inc: inc, node: 0, argp: 0, M0: 0 }, T = K.period(o.a), dt = 20, n = Math.round(86164 / dt), k, p, inside, was = false,
      count = 0, orbits = {}, run = 0, longest = 0, pts = [];
    for (k = 0; k <= n; k++) {
      p = K.sub(o, k * dt); inside = X.field(p[0], p[1], h, nmax) < B_BELT;
      pts.push([p[0], p[1], inside]);
      if (inside) { count++; run += dt; orbits[Math.floor(k * dt / T)] = 1; if (!was) run = dt; longest = Math.max(longest, run); }
      was = inside;
    }
    return { share: count / (n + 1), orbits: Object.keys(orbits).length, perDay: 86164 / T, longest: longest, pts: pts };
  };

  function dur(s) {
    if (s < 1) return X.num(s * 1000) + ' אלפיות שנייה';
    if (s < 90) return X.num(s) + ' שניות';
    if (s < 5400) return X.num(s / 60) + ' דקות';
    return X.num(s / 3600) + ' שעות';
  }
  function span(days) {
    if (days < 60) return 'כ-<b>' + K.fmt(Math.max(1, Math.round(days))) + ' ימים</b>';
    if (days < 730) return 'כ-<b>' + K.fmt(Math.round(days / 30.4)) + ' חודשים</b>';
    if (days > 36525) return '<b>יותר ממאה שנה</b>';
    return 'כ-<b>' + X.num(days / 365.25) + ' שנים</b>';
  }
  /* a point on dipole field line L at magnetic latitude lat (rad) and longitude lon (rad), in Earth radii; z is the magnetic axis */
  function fieldPt(L, lat, lon, rho) {
    var r = L * Math.cos(lat) * Math.cos(lat);
    if (rho) r = rho;
    return [r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat)];
  }
  /* draws a 3D polyline, only the segments on one side: pass 0 = behind the centre plane, pass 1 = in front */
  function poly3(ctx, api, view, pts, color, width, pass, dash) {
    var k, a, b, pen = false;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (k = 1; k < pts.length; k++) {
      a = api.project(pts[k - 1], view); b = api.project(pts[k], view);
      if (((a.d + b.d) / 2 > 0 ? 0 : 1) === pass) { if (!pen) ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); pen = true; } else pen = false;
    }
    ctx.stroke(); ctx.restore();
  }

  /* =====================================================================================
     1. A trapped particle: it turns around the field line, bounces between two mirror points, and drifts around the Earth.
     ===================================================================================== */
  Campus.sim('t5-trap', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.56), rot = api.orbit(cv, { min: -80, max: 60 });
    var a = 40, L = 1.5, pk = 'p', ph = 0, gy = 0, lon = 0.4, trail = [], gone = 0;
    var sa = api.slider({ label: 'זווית לקו השדה', min: 5, max: 90, step: 1, value: 40, unit: '°', digits: 0, onInput: function (x) { a = x; reset(); } });
    var sl = api.slider({ label: 'מרחק קו השדה', min: 1.2, max: 7, step: 0.1, value: 1.5, unit: 'רדיוסים', digits: 1, onInput: function (x) { L = x; reset(); } });
    var sp = api.choice({ label: 'החלקיק', options: [{ value: 'p', label: 'פרוטון, 10 MeV' }, { value: 'e', label: 'אלקטרון, 1 MeV' }], value: 'p', onChange: function (x) { pk = x; reset(); } });
    var out = api.readout();
    api.note('שדה של מגנט מוט במרכז כדור הארץ, בלי נטייה. התנועה מואטת מאוד, המעגל סביב קו השדה מוגדל כדי שיהיה אפשר לראות אותו, והיחס בין שלוש התנועות אינו בקנה מידה. המספרים בקריאה הם האמיתיים.');
    api.onState(function (s) { if (s.p != null) sp.set(s.p); if (s.L != null) sl.set(s.L); if (s.a != null) sa.set(s.a); reset(); });
    function reset() { ph = 0; trail = []; gone = 0; }
    /* the two mirror points slide along the field line; where they stand sets the angle to the field line
       (sin^2 of the angle = cos^6(lat) / sqrt(1 + 3 sin^2(lat)), the same rule M.mirrorLat inverts). Below the top of the
       atmosphere the line goes on into the Earth, so the points can be pulled down into the loss cone too.
       The handles win over the drag that turns the picture. */
    var VW = null;
    function mp(la) { return api.project(fieldPt(L, la * D2R, lon), VW); }
    var hand = api.grab(cv, [1, -1].map(function (sg) {
      return { color: C.b, at: function () { if (!VW) return null; var q = mp(sg * M.mirrorLat(a)); return [q.x, q.y]; },
        set: function (x, y) {
          var la = Math.abs(api.nearest(function (d) { return mp(sg * d); }, 0, 89, 90, x, y)), c = Math.cos(la * D2R);
          sa.set(K.clamp(Math.round(Math.asin(Math.sqrt(Math.min(1, Math.pow(c, 6) / Math.sqrt(1 + 3 * (1 - c * c))))) / D2R), 5, 90));
        } };
    }), { hint: 'גררו את נקודות המראה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, part = PART[pk], k, j, lm = M.mirrorLat(a), lost = M.mirrorAlt(a, L) < ATM_KM;
      var ext = Math.max(L, 1.7), S = Math.min((w / 2 - 14) / ext, (hh / 2 - 26) / (0.75 * ext));
      var view = { yaw: (-35 + rot.yaw) * D2R, pitch: (18 + rot.pitch) * D2R, scale: S, cx: w / 2, cy: hh / 2 + 6 };
      VW = view;
      ctx.clearRect(0, 0, w, hh);
      var latS = Math.acos(Math.sqrt(Math.min(1, (1 + ATM_KM / RE_KM) / L)));      // where the field line meets the top of the atmosphere
      var line = [], shell = [], eq = [], mir1 = [], mir2 = [], rm = L * Math.pow(Math.cos(lm * D2R), 2);
      for (k = 0; k <= 60; k++) line.push(fieldPt(L, -latS + 2 * latS * k / 60, lon));
      for (k = 0; k <= 72; k++) { j = 2 * Math.PI * k / 72; shell.push(fieldPt(L, 0, j)); eq.push(fieldPt(1, 0, j, 1)); mir1.push(fieldPt(L, lm * D2R, j)); mir2.push(fieldPt(L, -lm * D2R, j)); }
      var others = [];
      for (j = 0; j < 6; j++) { var ol = [], lj = lon + (j + 0.5) * Math.PI / 3; for (k = 0; k <= 40; k++) ol.push(fieldPt(L, -latS + 2 * latS * k / 40, lj)); others.push(ol); }
      var axisN = [0, 0, 1.3], axisS = [0, 0, -1.3];
      function layer(pass) {
        others.forEach(function (ol) { poly3(ctx, api, view, ol, C.c + '40', 1, pass); });
        poly3(ctx, api, view, shell, C.c + '66', 1, pass, [3, 4]);
        poly3(ctx, api, view, eq, C.muted, 1, pass);
        if (!lost) { poly3(ctx, api, view, mir1, C.b + '77', 1, pass, [2, 3]); poly3(ctx, api, view, mir2, C.b + '77', 1, pass, [2, 3]); }
        poly3(ctx, api, view, line, C.c, 2, pass);
        poly3(ctx, api, view, trail, C.you + 'aa', 1.6, pass);
      }
      layer(0);
      var o = api.project([0, 0, 0], view);
      K.earthDisc(ctx, o.x, o.y, S, C);
      poly3(ctx, api, view, [axisS, [0, 0, -1]], C.muted, 1.2, 1); poly3(ctx, api, view, [[0, 0, 1], axisN], C.muted, 1.2, 1);
      var pn = api.project(axisN, view); K.text(ctx, 'צפון', pn.x, pn.y - 10, C.muted, K.SMALL, 'center', true);
      layer(1);
      /* the particle */
      if (trail.length) { var q = api.project(trail[trail.length - 1], view); K.sat(ctx, q.x, q.y, C, gone ? C.d : null, 4.5); }
      if (!lost) [lm, -lm].forEach(function (la) { var m = api.project(fieldPt(L, la * D2R, lon), view); K.dot(ctx, m.x, m.y, 4, C.b); });
      K.legend(ctx, [[C.c, 'קו השדה'], [C.b, 'נקודות המראה'], [C.you, 'החלקיק']], w - 8, 14, C);
      hand.paint(ctx);
      /* words */
      var P = M.periods(part, L, a), hq = (L - 1) * RE_KM, ma = M.mirrorAlt(a, L), lc = M.lossCone(L);
      var head = part.name + ' של <b>' + part.mev + ' MeV</b> על קו שדה שחוצה את קו המשווה בגובה <b>' + fmt(Math.round(hq / 10) * 10) + ' ק"מ</b>, בזווית <b>' + a + '°</b> לקו השדה. ';
      if (lost) out.set(head + 'נקודת המראה שלו הייתה צריכה להיות ' + (ma < 0 ? 'מתחת לפני הקרקע' : 'בגובה <b>' + fmt(Math.round(ma)) + ' ק"מ</b>, בתוך האטמוספרה') +
        ', ולכן <span class="c-d">הוא נבלע באוויר כבר בירידה הראשונה</span>. על קו השדה הזה כל חלקיק שהזווית שלו קטנה מ-<b>' + fmt(lc) + '°</b> אובד כך.');
      else out.set(head + 'הוא מסתובב סביב קו השדה פעם ב-<b>' + dur(P.g) + '</b>, קופץ בין שתי נקודות מראה בקו רוחב <b>' + fmt(lm) + '°</b>, בגובה <b>' + fmt(Math.round(ma / 10) * 10) + ' ק"מ</b>, פעם ב-<b>' + dur(P.b) + '</b>, וסוחף <b>' + (part.drift < 0 ? 'מערבה' : 'מזרחה') + '</b> סביב כדור הארץ פעם ב-<b>' + dur(P.d) + '</b>. <span class="c-c">הוא לכוד.</span>');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      var part = PART[pk], lm = M.mirrorLat(a) * D2R, lost = M.mirrorAlt(a, L) < ATM_KM, latS = Math.acos(Math.sqrt(Math.min(1, (1 + ATM_KM / RE_KM) / L)));
      dt = Math.min(dt, 0.05);
      if (gone) { gone -= dt; if (gone <= 0) reset(); draw(); return; }
      ph += dt * 2 * Math.PI / 3.2; gy += dt * 2 * Math.PI / 0.24; if (!hand.held) lon += part.drift * dt * 2 * Math.PI / 45;      // the field line does not drift out of the hand that holds a point of it
      var la = lost ? latS * Math.min(1, ph / (Math.PI / 2)) : lm * Math.sin(ph);
      if (lost && ph >= Math.PI / 2) gone = 1.2;
      /* field direction at (la, lon): radial -2 sin(la), northward cos(la) */
      var cl = Math.cos(la), sl2 = Math.sin(la), co = Math.cos(lon), so = Math.sin(lon);
      var rh = [cl * co, cl * so, sl2], lh = [-sl2 * co, -sl2 * so, cl], br = -2 * sl2, bl = cl, bn = Math.sqrt(br * br + bl * bl);
      var b = [(br * rh[0] + bl * lh[0]) / bn, (br * rh[1] + bl * lh[1]) / bn, (br * rh[2] + bl * lh[2]) / bn], e1 = [-so, co, 0];
      var e2 = [b[1] * e1[2] - b[2] * e1[1], b[2] * e1[0] - b[0] * e1[2], b[0] * e1[1] - b[1] * e1[0]];
      var ratio = Math.sqrt(1 + 3 * sl2 * sl2) / Math.pow(cl, 6), rho = 0.06 * Math.max(L, 1.7) / ratio;
      var c = fieldPt(L, la, lon), g1 = Math.cos(gy) * rho, g2 = Math.sin(gy) * rho;
      trail.push([c[0] + g1 * e1[0] + g2 * e2[0], c[1] + g1 * e1[1] + g2 * e2[1], c[2] + g1 * e1[2] + g2 * e2[2]]);
      if (trail.length > 420) trail.shift();
      draw();
    });
  });

  /* =====================================================================================
     2. The two belts in a cross-section, and the altitude of each orbit.
     ===================================================================================== */
  Campus.sim('t5-belts', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.2 : 0.7), h = 420;
    var sh = K.altSlider(api, { min: 200, max: 60000, value: 420, label: 'גובה', onInput: function (x) { h = x; } });
    var out = api.readout();
    api.note('מודל להמחשה: המיקום והגובה של החגורות לפי מדידות, והצורה מוחלקת. כל חגורה מוצגת ביחס לשיא שלה, כי אלה חלקיקים שונים. החגורות משתנות עם מזג האוויר בחלל, והחיצונית יכולה להתעצם פי מאה בסערה ולהיעלם אחריה.');
    api.onState(function (s) { if (s.h != null) { sh.set(s.h); h = s.h; } });
    var SATS = [[420, 'תחנת החלל'], [786, 'לוויין תצפית'], [20200, 'GPS'], [35786, 'GEO']];
    /* two handles for the one altitude: the orbit's ring in the cross-section (grab it anywhere, pull it in or out),
       and the gold line in the graph below. Altitudes are rounded the way the slider rounds them. */
    function sect() { var w = cv.w, top = cv.h * 0.58; return { top: top, ey: top / 2 + 4, ex: 14, re: Math.min((w - 24) / 10, (top / 2 - 6) / 3.6) }; }
    function tidy(x) { x = K.clamp(x, 200, 60000); return x < 1000 ? Math.round(x / 5) * 5 : x < 10000 ? Math.round(x / 50) * 50 : Math.round(x / 100) * 100; }
    var G = null;
    var hand = api.grab(cv, [
      { at: function () { var g = sect(); return [g.ex + (RE_KM + h) / RE_KM * g.re, g.ey]; },
        hit: function (x, y) { var g = sect(); return y > g.top + 6 ? 1e9 : Math.abs(Math.hypot(x - g.ex, y - g.ey) - (RE_KM + h) / RE_KM * g.re); },
        set: function (x, y) { var g = sect(); sh.set(tidy((Math.hypot(x - g.ex, y - g.ey) / g.re - 1) * RE_KM)); } },
      { at: function () { return G ? [G.X(h), G.Y(0.575)] : null; },
        hit: function (x, y) { return G && y > G.o.y - 8 && y < G.o.y + G.o.h + 4 ? Math.abs(x - G.X(h)) : 1e9; },
        set: function (x) { sh.set(tidy(200 * Math.pow(300, (x - G.o.x) / G.o.w))); } }
    ], { hint: 'גררו את המסלול או את הקו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, nar = w < 480, k, j;
      ctx.clearRect(0, 0, w, hh);
      /* top: meridian cross-section, Earth on the left, out to 11 Earth radii */
      var sc = sect(), top = sc.top, ey = sc.ey, ex = sc.ex, re = sc.re, step = nar ? 4 : 3;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, top + 6); ctx.clip();
      for (j = 0; j < top; j += step) for (k = ex; k < w; k += step) {
        var x = (k + step / 2 - ex) / re, y = (ey - j - step / 2) / re, r = Math.sqrt(x * x + y * y);
        if (r <= 1) continue;
        var cl = x / r, Lq = r / (cl * cl), g = Math.pow(cl, 4), pi = M.inner(Lq) * g, po = M.outer(Lq) * g;
        if (pi > 0.02) { ctx.fillStyle = C.d; ctx.globalAlpha = Math.min(0.85, pi * 0.9); ctx.fillRect(k, j, step, step); }
        if (po > 0.02) { ctx.fillStyle = C.b; ctx.globalAlpha = Math.min(0.85, po * 0.9); ctx.fillRect(k, j, step, step); }
      }
      ctx.globalAlpha = 1;
      K.earthDisc(ctx, ex, ey, re, C);
      var ro = (RE_KM + h) / RE_KM;
      K.ring(ctx, ex, ey, ro * re, C.you, 1.5, [4, 4]);
      ctx.restore();
      K.sat(ctx, ex + ro * re, ey, C, null, 4);
      K.legend(ctx, [[C.d, 'חגורה פנימית: פרוטונים'], [C.b, 'חגורה חיצונית: אלקטרונים']], w - 6, 12, C);
      /* bottom: intensity against altitude, logarithmic */
      G = X.graph(ctx, C, { x: 22, y: top + 24, w: w - 58, h: hh - top - 64, x0: 200, x1: 60000, lx: true, y0: 0, y1: 1.15, xt: [200, 1000, 10000, 60000], xf: function (v) { return fmt(v); }, xl: 'גובה מעל קו המשווה (ק"מ, סולם לוגריתמי)' });
      G.curve(function (v) { return M.inner(1 + v / RE_KM); }, C.d, 2.5, null, 200);
      G.curve(function (v) { return M.outer(1 + v / RE_KM); }, C.b, 2.5, null, 200);
      SATS.forEach(function (s, i) {
        var px = G.X(s[0]); K.line(ctx, px, G.Y(1.15), px, G.Y(0), C.muted, 1, [2, 3]);
        var right = nar ? i === 2 : i === 0;
        if (!nar || i !== 1) K.text(ctx, s[1], px + (right ? -3 : 3), G.Y(1.15) - 8 - (i === 1 ? 12 : 0), C.muted, K.SMALL, right ? 'right' : 'left', true);
      });
      K.line(ctx, G.X(h), G.Y(1.15), G.X(h), G.Y(0), C.you, 2);
      hand.paint(ctx);
      /* words */
      var Lh = 1 + h / RE_KM, vi = M.inner(Lh), vo = M.outer(Lh);
      function where(v) { return v >= 0.6 ? 'בלב' : v >= 0.1 ? 'בתוך' : v >= 0.01 ? 'בשולי' : null; }
      var txt = 'בגובה <b>' + fmt(h) + ' ק"מ</b> מעל קו המשווה המגנטי: ', wi = where(vi), wo = where(vo);
      if (wi) txt += '<span class="c-d">' + wi + ' החגורה הפנימית</span>, בין פרוטונים של עשרות עד מאות MeV. ';
      else if (wo) txt += '<span class="c-b">' + wo + ' החגורה החיצונית</span>, בין אלקטרונים של עד כמה MeV. ';
      else txt += 'מחוץ לשתי החגורות. ';
      txt += h < 1000 ? 'כאן נמצאים רוב הלוויינים הנמוכים: מתחת לחגורה הפנימית, חוץ מאזור אחד שנכיר מיד.' :
        h < 6500 ? 'בגבהים האלה כמעט אין לוויינים: הפרוטונים חודרים כמעט כל מיגון.' :
        h < 12000 ? 'זה הרווח שבין שתי החגורות, שקט יחסית.' :
        h < 30000 ? 'כאן מסלולי הניווט, כמו GPS ב-20,200 ק"מ: בתוך החגורה החיצונית, ולכן הם בנויים לקרינה חזקה.' :
        h < 45000 ? 'כאן ה-GEO, בחלק החיצוני של החגורה החיצונית. בסערות היא מתעצמת ומתרחבת, והלוויינים נטענים.' :
        'מעבר לחגורות, ליד גבול המגנטוספרה. כאן כבר אין הגנה מפני החלקיקים מהשמש.';
      out.set(txt);
    });
  });

  /* =====================================================================================
     3. The South Atlantic Anomaly: the field at the satellite's altitude, a centred magnet against the real field.
     ===================================================================================== */
  Campus.sim('t5-saa', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.78 : 0.6), h = 420, model = 'real', inc = 51.6, cache = {}, day = null, dayKey = '';
    var sm = api.choice({ label: 'השדה', options: [{ value: 'dip', label: 'מגנט במרכז' }, { value: 'real', label: 'השדה האמיתי' }], value: 'real', onChange: function (x) { model = x; } });
    var sh = K.altSlider(api, { min: 200, max: 1500, value: 420, label: 'גובה', onInput: function (x) { h = x; } });
    var si = api.slider({ label: 'נטיית המסלול', min: 0, max: 98, step: 0.1, value: 51.6, unit: '°', digits: 1, onInput: function (x) { inc = x; } });
    var out = api.readout();
    api.note('עוצמת השדה מחושבת ממודל השדה הבין-לאומי IGRF-14 (2025), עד סדר 6. הכלל "החגורה יורדת לכל מקום שבו השדה חלש מ-20,500 ננו-טסלה" הוא קירוב, אבל הוא נותן את המקום ואת הגובה בערך הנכון. המסלול: יממה אחת.');
    api.onState(function (s) { if (s.m != null) sm.set(s.m); if (s.h != null) { sh.set(s.h); h = s.h; } if (s.i != null) si.set(s.i); });
    /* 2D / 3D switch: the globe opens over the anomaly */
    var V = window.ApolloView.add(api, cv, { lat0: -15, lon0: -40 });
    /* colours of the field cells: pink where the inner belt reaches this altitude, orange in eight steps for a weak field */
    var BELT = C.d + '9e', WEAK = [], lv;
    for (lv = 0; lv <= 8; lv++) WEAK.push(C.b + ('0' + Math.round(0.42 * lv / 8 * 255).toString(16)).slice(-2));
    /* handle on the flat map: the first northern turning point of the track. Its latitude is the inclination (180 minus it for a
       retrograde orbit; a drag stays on the side of 90 it started on). Hidden on the globe. */
    var box = null, retro = false;
    function apex() { var o = { a: K.RE + h, e: 0, inc: inc, node: 0, argp: 0, M0: 0 }; return K.sub(o, K.period(o.a) / 4); }
    var hand = api.grab(cv, [{ off: function () { return V.is3d; },
      at: function () { if (!box) return null; var p = apex(); return [box.x + (p[1] + 180) / 360 * box.w, box.y + (90 - p[0]) / 180 * box.h]; },
      start: function () { retro = inc > 90; },
      set: function (x, y) { var lat = K.clamp(90 - (y - box.y) / box.h * 180, 0, 90); si.set(Math.round((retro ? K.clamp(180 - lat, 90, 98) : lat) * 10) / 10); } }],
      { hint: 'גררו את קצה המסלול צפונה או דרומה' });
    function grid() {
      var key = model + h, g = cache[key], la, lo, n = model === 'dip' ? 1 : 6;
      if (g) return g;
      g = { v: [], min: [1e9, 0, 0] };
      for (la = 0; la < 60; la++) { g.v.push([]); for (lo = 0; lo < 120; lo++) {
        var lat = 88.5 - la * 3, lon = -178.5 + lo * 3, B = X.field(lat, lon, h, n); g.v[la].push(B);
        if (B < g.min[0]) g.min = [B, lat, lon];
      } }
      /* refine the minimum */
      var best = g.min.slice(), a, b;
      for (a = -3; a <= 3; a += 0.5) for (b = -3; b <= 3; b += 0.5) { var B2 = X.field(g.min[1] + a, g.min[2] + b, h, n); if (B2 < best[0]) best = [B2, g.min[1] + a, g.min[2] + b]; }
      g.min = best; cache[key] = g; return g;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, nar = w < 480, la, lo;
      ctx.clearRect(0, 0, w, hh);
      var mw = w - 8, mh = mw / 2, my = 4;
      if (mh > hh - 44) { mh = hh - 44; mw = mh * 2; }
      var mx = (w - mw) / 2, Mp = V.map(K, ctx, mx, my, mw, mh, C), g = grid(), lev, fill;
      box = V.is3d ? null : { x: mx, y: my, w: mw, h: mh };
      /* 3-degree cells: row la spans latitudes 90 - 3 la down to 87 - 3 la, column lo longitudes -180 + 3 lo to -177 + 3 lo */
      ctx.save();
      for (la = 0; la < 60; la++) for (lo = 0; lo < 120; lo++) {
        var B = g.v[la][lo];
        if (B < B_BELT) fill = BELT;
        else if (B < 30000 && (lev = Math.round((30000 - B) / 10000 * 8))) fill = WEAK[lev];
        else continue;
        Mp.cell(87 - la * 3, -180 + lo * 3, 90 - la * 3, -177 + lo * 3, fill);
      }
      Mp.flush(); ctx.restore();
      var dk = model + h + '|' + inc;
      if (dk !== dayKey) { day = M.saaDay(h, inc, model === 'dip' ? 1 : 6); dayKey = dk; }
      var k, seg = [];
      Mp.track(day.pts.map(function (p) { return [p[0], p[1]]; }), C.you + '55', 1);
      for (k = 0; k < day.pts.length; k++) {
        if (day.pts[k][2]) seg.push([day.pts[k][0], day.pts[k][1]]);
        else if (seg.length) { Mp.track(seg, C.you, 3); seg = []; }
      }
      if (seg.length) Mp.track(seg, C.you, 3);
      Mp.dot(g.min[1], g.min[2], 4, '#ffffff');
      hand.paint(ctx);
      /* wide: one row on the right, so the drag hint in the bottom-right corner does not cover a key */
      if (nar) K.legend(ctx, [[C.d, 'החגורה הפנימית מגיעה לגובה הזה'], [C.b, 'שדה חלש']], w - 6, my + mh + 16, C);
      else { K.legend(ctx, [[C.d, 'החגורה הפנימית מגיעה לגובה הזה']], w - 6, my + mh + 16, C); K.legend(ctx, [[C.b, 'שדה חלש'], [C.you, 'מסלול הלוויין']], w * 0.34, my + mh + 16, C); }
      /* words */
      var txt = (model === 'dip' ? 'מגנט במרכז' : 'השדה האמיתי') + ', גובה <b>' + fmt(h) + ' ק"מ</b>. השדה החלש ביותר בגובה הזה: <b>' + fmt(Math.round(g.min[0] / 10) * 10) + ' ננו-טסלה</b>';
      txt += model === 'dip' ? ', לאורך כל קו המשווה המגנטי. ' : ', מעל <b>' + fmt(Math.abs(g.min[1])) + '° ' + (g.min[1] < 0 ? 'דרום' : 'צפון') + ', ' + fmt(Math.abs(g.min[2])) + '° ' + (g.min[2] < 0 ? 'מערב' : 'מזרח') + '</b>. ';
      if (!day.orbits) txt += 'בגובה הזה החגורה הפנימית אינה מגיעה לשום מקום, והלוויין, בנטייה <b>' + K.fmt(inc, inc % 1 ? 1 : 0) + '°</b>, אינו פוגש אותה.';
      else txt += 'לוויין בנטייה <b>' + K.fmt(inc, inc % 1 ? 1 : 0) + '°</b> עובר באזור הקרינה ב-<b>' + day.orbits + '</b> מתוך <b>' + X.num(day.perDay) + '</b> ההקפות שלו ביממה, ומבלה שם <b>' + X.num(day.share * 100) + '%</b> מהזמן, עד <b>' + fmt(Math.round(day.longest / 60)) + ' דקות</b> במעבר אחד.';
      out.set(txt);
    });
  });

  /* =====================================================================================
     4. Single-event upsets in a memory, and error correction.
     ===================================================================================== */
  Campus.sim('t5-seu', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.6), WORDS = 24, BITS = 16, rate = 1, edac = false, every = 2;
    var err, bad, flash, hits, fixed, lost, clock, streaks, seed = 1 + Math.floor(Math.random() * 1e9);
    function clear() { err = []; bad = []; flash = []; for (var k = 0; k < WORDS; k++) { err.push(new Array(BITS).fill(0)); bad.push(0); flash.push(0); } hits = 0; fixed = 0; lost = 0; clock = 0; streaks = []; }
    clear();
    var sr = api.slider({ label: 'קצב הפגיעות', min: 0.1, max: 20, step: 0.1, value: 1, log: true, unit: 'בשנייה', digits: 1, onInput: function (x) { rate = x; settle(); } });
    var te = api.toggle({ label: 'תיקון שגיאות', value: false, onChange: function (x) { edac = x; settle(); } });
    var ss = api.slider({ label: 'מרווח בין סריקות', min: 0.5, max: 10, step: 0.5, value: 2, unit: 'שניות', digits: 1, onInput: function (x) { every = x; settle(); } });
    api.button('נקו את הזיכרון', function () { clear(); });
    var out = api.readout();
    api.note('זיכרון של 24 מילים, 16 ביט בכל מילה. כל פגיעה הופכת ביט אחד. הקוד לתיקון שגיאות מתקן שגיאה אחת במילה ומזהה שתיים. הקצב כאן מוגדל מאוד כדי שיהיה מה לראות; הקצב האמיתי תלוי ברכיב, במסלול ובמזג האוויר בחלל.');
    api.onState(function (s) { if (s.r != null) sr.set(s.r); if (s.edac != null) te.set(s.edac); if (s.s != null) ss.set(s.s); clear(); settle(); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, nar = w < 480, k, b;
      ctx.clearRect(0, 0, w, hh);
      var cs = Math.floor(Math.min((nar ? w - 24 : w * 0.56) / BITS, (hh - 30) / WORDS)), gx = nar ? w - cs * BITS - 8 : 14, gy = 22;
      K.text(ctx, 'שבב זיכרון', gx + cs * BITS, 10, C.muted, K.SMALL, 'right', true);
      for (k = 0; k < WORDS; k++) {
        for (b = 0; b < BITS; b++) {
          ctx.fillStyle = err[k][b] ? (bad[k] ? C.d : C.b) : C.a + '33';
          ctx.fillRect(gx + b * cs + 1, gy + k * cs + 1, cs - 2, cs - 2);
        }
        if (flash[k] > 0) { ctx.save(); ctx.strokeStyle = C.ok; ctx.globalAlpha = Math.min(1, flash[k] * 2); ctx.lineWidth = 2; ctx.strokeRect(gx + 0.5, gy + k * cs + 0.5, cs * BITS - 1, cs - 1); ctx.restore(); }
        if (bad[k]) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.strokeRect(gx + 0.5, gy + k * cs + 0.5, cs * BITS - 1, cs - 1); ctx.restore(); }
      }
      streaks.forEach(function (s) {
        var x = gx + s.b * cs + cs / 2, y = gy + s.k * cs + cs / 2;
        ctx.save(); ctx.globalAlpha = Math.max(0, s.t / 0.5); K.line(ctx, x - 40 * s.dx, y - 40 * s.dy, x + 12 * s.dx, y + 12 * s.dy, C.you, 2); ctx.restore();
      });
      /* scrub progress bar */
      if (edac) { var px = gx, py = gy + WORDS * cs + 6; ctx.fillStyle = C.line; ctx.fillRect(px, py, cs * BITS, 4); ctx.fillStyle = C.ok; ctx.fillRect(px, py, cs * BITS * (clock / every), 4); }
      var wrong = 0; err.forEach(function (r) { r.forEach(function (v) { wrong += v; }); });
      K.legend(ctx, [[C.a + '55', 'ביט תקין'], [C.b, 'ביט שהתהפך'], [C.d, 'מילה שאי אפשר לתקן'], [C.ok, 'מילה שתוקנה']], nar ? gx - 8 : w - 10, 30, C);
      var txt = '<b>' + fmt(hits) + '</b> פגיעות עד עכשיו, ו-<b>' + fmt(wrong) + '</b> ביטים שגויים בזיכרון כרגע. ';
      txt += edac ? 'התיקון סורק את הזיכרון כל <b>' + X.num(every) + ' שניות</b> ותיקן עד עכשיו <b>' + fmt(fixed) + '</b> מילים. ' + (lost ? '<span class="c-d"><b>' + fmt(lost) + '</b> מילים ספגו שתי פגיעות בין סריקות, והקוד מזהה אותן אבל אינו יכול לתקן.</span>' : 'עד עכשיו אף מילה לא ספגה שתי פגיעות בין סריקות.') :
        'בלי תיקון, השגיאות מצטברות. שום רכיב לא נהרס: כתיבה מחדש של הנתונים מחזירה כל ביט לערכו.';
      out.set(txt);
    }
    api.onDraw(draw);
    function dice() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
    /* what dt seconds bring: the hits, and the correction on its way through the memory */
    function pass(dt) {
      var n = 0, L = Math.exp(-rate * dt), p = dice();
      while (p > L) { n++; p *= dice(); }
      while (n--) {
        var k = Math.floor(dice() * WORDS), b = Math.floor(dice() * BITS), a = dice() * Math.PI;
        err[k][b] ^= 1; hits++; streaks.push({ k: k, b: b, t: 0.5, dx: Math.cos(a), dy: Math.sin(a) });
      }
      streaks.forEach(function (s) { s.t -= dt; }); streaks = streaks.filter(function (s) { return s.t > 0; });
      flash = flash.map(function (f) { return Math.max(0, f - dt); });
      if (edac) {
        clock += dt;
        if (clock >= every) {
          clock = 0;
          err.forEach(function (r, i) {
            if (bad[i]) return;
            var c = r.reduce(function (s, v) { return s + v; }, 0);
            if (c === 1) { err[i] = new Array(BITS).fill(0); fixed++; flash[i] = 0.6; }
            else if (c >= 2) { bad[i] = 1; lost++; }
          });
        }
      }
    }
    /* where nothing moves by itself (less motion) the memory is seen as six seconds leave it, the same hits each time */
    function settle() { if (!Campus.still()) return; clear(); seed = 11; for (var k = 0; k < 120; k++) pass(0.05); }
    settle();
    api.loop(function (dt) { pass(Math.min(dt, 0.1)); draw(); });
  });

  /* =====================================================================================
     5. Dose per year behind a shield, by orbit.
     ===================================================================================== */
  Campus.sim('t5-dose', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5), key = 'l51', t = 5;
    var so = api.choice({ label: 'המסלול', options: Object.keys(DOSE).map(function (k) { return { value: k, label: DOSE[k].name }; }), value: 'l51', onChange: function (x) { key = x; } });
    var st = api.slider({ label: 'עובי המיגון', min: 1, max: 10, step: 0.5, value: 5, unit: 'מ"מ אלומיניום', digits: 1, onInput: function (x) { t = x; } });
    var out = api.readout();
    api.note('המינון מאחורי 5 מ"מ לפי מחקר מידול של NASA. מסלולי ה-LEO בגובה 500 ק"מ. השינוי עם העובי הוא מודל מפושט: אלקטרונים נעצרים מהר, ופרוטונים כמעט לא. המחקר מוסיף לכל מסלול 120 rad בשנה מאירועי שמש, גם ב-LEO המשווני, שבו השדה חוסם את רובם. ב-GTO הטבלה של המחקר אינה עקבית, ולכן המספר שם הוא סדר גודל בלבד.');
    api.onState(function (s) { if (s.o != null) so.set(s.o); if (s.t != null) st.set(s.t); });
    /* the gold point slides along the chosen orbit's curve: its place on the axis is the shield's thickness */
    var G = null;
    var hand = api.grab(cv, [{ at: function () { return G ? [G.X(t), G.Y(M.dose(key, t))] : null; },
      set: function (x) { st.set(K.clamp(Math.round((1 + (x - G.o.x) / G.o.w * 9) * 2) / 2, 1, 10)); } }],
      { hint: 'גררו את הנקודה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, nar = w < 480;
      ctx.clearRect(0, 0, w, hh);
      G = X.graph(ctx, C, { x: 46, y: 26, w: w - (nar ? 60 : 160), h: hh - 72, x0: 1, x1: 10, y0: 10, y1: 3e6, ly: true, xt: [1, 2, 4, 6, 8, 10], yt: [10, 100, 1000, 1e4, 1e5, 1e6], yf: function (v) { return v >= 1e4 ? X.pow10(Math.round(Math.log10(v))) : fmt(v); }, xl: 'עובי האלומיניום (מ"מ)', yl: 'rad בשנה (סולם לוגריתמי)' });
      [[2000, 'רכיב רגיל, 5 שנים'], [20000, 'רכיב מוקשח, 5 שנים']].forEach(function (r) { G.pts([[1, r[0]], [10, r[0]]], C.muted, 1, [4, 4]); K.text(ctx, r[1], G.X(10) - 4, G.Y(r[0]) + 10, C.muted, K.SMALL, 'right', true); });
      var tags = [];
      Object.keys(DOSE).forEach(function (k) {
        var on = k === key; G.curve(function (x) { return M.dose(k, x); }, on ? C.you : C.a + '77', on ? 3 : 1.5);
        tags.push([G.Y(M.dose(k, 10)), k, on]);
      });
      /* names at the right end, pushed apart so they do not overlap */
      tags.sort(function (p, q) { return p[0] - q[0]; });
      for (var i = 1; i < tags.length; i++) if (tags[i][0] < tags[i - 1][0] + 15) tags[i][0] = tags[i - 1][0] + 15;
      if (!nar) tags.forEach(function (g) { K.text(ctx, DOSE[g[1]].name, G.X(10) + 6, g[0], g[2] ? C.you : C.muted, K.SMALL, 'left', true); });
      var D = M.dose(key, t);
      K.dot(ctx, G.X(t), G.Y(D), 5, C.you);
      hand.paint(ctx);
      out.set(DOSE[key].name + ', מאחורי <b>' + X.num(t) + ' מ"מ</b> אלומיניום: כ-<b>' + fmt(X.sig(D, 2)) + ' rad</b> בשנה. רכיב מסחרי רגיל, שעומד בכ-<b>10 krad</b>, יחזיק ' + span(COTS / D * 365.25) + '. רכיב מוקשח, שעומד ב-<b>100 krad</b>, יחזיק ' + span(HARD / D * 365.25) + '. כל מ"ר של מיגון כזה שוקל <b>' + X.num(t * 2.7) + ' ק"ג</b>.');
    });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-mirror', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, L = 3, lm = 38 * D2R, re = Math.min(w / (2 * L + 0.6), hh / 2.4), cx = w / 2 - L * re * 0.55, cy = hh / 2, k;
      ctx.clearRect(0, 0, w, hh);
      var P = function (la) { var r = L * Math.cos(la) * Math.cos(la); return [cx + r * Math.cos(la) * re, cy - r * Math.sin(la) * re]; };
      ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 1.5; ctx.beginPath();
      var lim = Math.acos(Math.sqrt(1 / L));
      for (k = 0; k <= 60; k++) { var p = P(-lim + 2 * lim * k / 60); if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
      ctx.stroke(); ctx.restore();
      K.earthDisc(ctx, cx, cy, re, C);
      [lm, -lm].forEach(function (la) { var p = P(la); K.dot(ctx, p[0], p[1], 4, C.b); });
      var la = lm * Math.sin(t * 1.6), q = P(la), wob = 5 * Math.cos(la) * Math.cos(la) * Math.sin(t * 22);
      K.sat(ctx, q[0] + wob, q[1] + wob * 0.6, C, null, 4);
      K.text(ctx, 'נקודת מראה', P(lm)[0] + 6, P(lm)[1] - 15, C.b, K.SMALL, 'center', true);        // above the line, which is level there
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-belts', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), t = 0, rot = api.orbit(cv, { min: -60, max: 60 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, S = Math.min(w, hh * 1.6) / 13, view = { yaw: (t * 8 + rot.yaw) * D2R, pitch: (15 + rot.pitch) * D2R, scale: S, cx: w / 2, cy: hh / 2 }, j, k;
      ctx.clearRect(0, 0, w, hh);
      var lines = [];
      [[1.5, C.d], [4.5, C.b]].forEach(function (b) {
        var lim = Math.acos(Math.sqrt(1 / b[0]));
        for (j = 0; j < 16; j++) { var pts = []; for (k = 0; k <= 30; k++) pts.push(fieldPt(b[0], -lim + 2 * lim * k / 30, j * Math.PI / 8)); lines.push([pts, b[1]]); }
      });
      lines.forEach(function (l) { poly3(ctx, api, view, l[0], l[1] + '66', 2, 0); });
      var o = api.project([0, 0, 0], view); K.earthDisc(ctx, o.x, o.y, S, C);
      lines.forEach(function (l) { poly3(ctx, api, view, l[0], l[1] + 'cc', 2, 1); });
    }
    api.onDraw(draw); api.loop(function (dt) { if (!rot.touched) t += dt; draw(); });
  });
  Campus.gloss('g-saa', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), g = null, V = window.ApolloView.add(api, cv, { lat0: -20, lon0: -45 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, la, lo;
      ctx.clearRect(0, 0, w, hh);
      var mw = Math.min(w, hh * 2), mx = (w - mw) / 2, Mp = V.map(K, ctx, mx, 0, mw, mw / 2, C, { plain: true });
      if (!g) { g = []; for (la = 0; la < 45; la++) { g.push([]); for (lo = 0; lo < 90; lo++) g[la].push(X.field(88 - la * 4, -178 + lo * 4, 420, 6)); } }
      /* 4-degree cells around the sampled centres */
      ctx.save();
      for (la = 0; la < 45; la++) for (lo = 0; lo < 90; lo++) if (g[la][lo] < B_BELT) Mp.cell(86 - la * 4, -180 + lo * 4, 90 - la * 4, -176 + lo * 4, C.d + 'b3');
      Mp.flush(); ctx.restore();
    });
  });
  Campus.gloss('g-seu', function (host, api) {
    var C = api.colors, cv = api.canvas(0.4), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, n = 8, cs = Math.min((w - 20) / n, hh * 0.45), gx = (w - cs * n) / 2, gy = hh / 2 - cs / 2, ph = t % 4, k;
      ctx.clearRect(0, 0, w, hh);
      for (k = 0; k < n; k++) {
        var on = k === 5 && ph > 1 && ph < 3;
        ctx.fillStyle = on ? C.b : C.a + '44'; ctx.fillRect(gx + k * cs + 2, gy + 2, cs - 4, cs - 4);
        K.text(ctx, (k === 5 ? (on ? 1 : 0) : [1, 0, 1, 1, 0, 0, 1, 0][k]) + '', gx + k * cs + cs / 2, gy + cs / 2, C.text, K.NUM, 'center');
      }
      if (ph > 0.6 && ph < 1.2) { var f = (ph - 0.6) / 0.6, x = gx + 5.5 * cs; K.line(ctx, x - 60 + 60 * f, gy - 40 + 40 * f + cs / 2 * f, x - 50 + 60 * f, gy - 30 + 40 * f + cs / 2 * f, C.you, 3); }
      if (ph > 3 && ph < 3.6) { ctx.save(); ctx.strokeStyle = C.ok; ctx.lineWidth = 2; ctx.strokeRect(gx, gy, cs * n, cs); ctx.restore(); }
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
