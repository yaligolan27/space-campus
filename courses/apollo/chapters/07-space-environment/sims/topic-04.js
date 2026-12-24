/* Chapter 7, topic 4: the Sun and Earth's magnetic field. Three arrivals from one eruption, the sunspot cycle, a charge in a magnetic field, the dipole, the magnetosphere. */
(function () {
  'use strict';
  var K = window.ApolloKit, X = window.CH07, fmt = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var C_KMS = K.C_LIGHT;                         // km/s
  var SPIRAL_AU = 1.2;                           // AU, length of the curved magnetic field line that energetic particles follow from the Sun to Earth
  var P_FAST = 100, P_SLOW = 10;                 // MeV, the range of proton energies shown
  var MINIMA = [1986.71, 1996.62, 2008.96, 2019.96];   // start of solar cycles 22-25 (SILSO)
  var FIRST_CYCLE = 22;
  var EVENTS = [[2003.79, 'סערות אוקטובר-נובמבר 2003, יותר משנתיים אחרי השיא'], [2022.12, 'סערה חלשה מפילה 38 לווייני Starlink'], [2024.37, 'הסערה הגאומגנטית החזקה ביותר מאז 2003']];
  var TODAY = 2026.93;                           // December 2026
  var MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  var MP_KG = 1.672622e-27, MU0 = 4e-7 * Math.PI;
  var RE_KM = X.A_REF, GEO_RE = K.R_GEO / RE_KM;
  var SHAPE = 0.58;                              // flaring exponent of the magnetopause shape (empirical, Shue et al.)

  var M = X.t4 = {};
  M.beta = function (mev) { var g = 1 + mev / X.MP_MEV; return Math.sqrt(1 - 1 / (g * g)); };            // proton speed as a share of light speed
  M.tLight = X.AU / C_KMS;                                                                              // s
  M.tProton = function (mev) { return SPIRAL_AU * X.AU / (M.beta(mev) * C_KMS); };                      // s
  M.tCloud = function (v) { return X.AU / v; };                                                         // s
  M.ssn = function (m) { return m < X.SSN.length ? X.SSN[m] : null; };
  M.smooth = function (m) {
    if (m < X.SSN_S.length && X.SSN_S[m] != null) return X.SSN_S[m];
    var k = Math.round((X.SSN_Y0 + (m + 0.5) / 12 - X.PRED_T0) * 12); return k >= 0 && k < X.PRED.length ? X.PRED[k] : (k < 0 ? X.PRED[0] : null);
  };
  M.cycleOf = function (t) { var k = 0; while (k < MINIMA.length - 1 && MINIMA[k + 1] <= t) k++; return t < MINIMA[0] ? -1 : k; };
  M.peak = function (k) {                                                                               // [decimal year, smoothed value] of the maximum of cycle k
    var a = Math.round((MINIMA[k] - X.SSN_Y0) * 12), b = k + 1 < MINIMA.length ? Math.round((MINIMA[k + 1] - X.SSN_Y0) * 12) : X.SSN_S.length, best = [0, 0], m;
    for (m = a; m < b; m++) if (X.SSN_S[m] != null && X.SSN_S[m] > best[1]) best = [X.SSN_Y0 + (m + 0.5) / 12, X.SSN_S[m]];
    return best;
  };
  /* Proton on a circle: radius in km and period in s, for speed v (km/s) across a field B (nT). */
  M.gyro = function (v, B) { var w = X.QE * B * 1e-9 / MP_KG; return { r: v / w, T: 2 * Math.PI / w }; };
  /* Solar-wind ram pressure in nPa (protons only) and the distance of the magnetopause nose in Earth radii (pressure balance with the compressed dipole). */
  M.ram = function (n, v) { return n * 1e6 * MP_KG * v * v * 1e6 * 1e9; };
  M.standoff = function (n, v) { return Math.pow(2 * Math.pow(X.B0 * 1e-9, 2) / (MU0 * M.ram(n, v) * 1e-9), 1 / 6); };

  function clock(sec) {
    if (sec < 3600) return X.num(sec / 60) + ' דקות';
    if (sec < 86400 * 2) return X.num(sec / 3600) + ' שעות';
    return X.num(sec / 86400) + ' ימים';
  }
  /* dipole field line through equatorial distance L (in Earth radii), drawn in a frame tilted by tilt radians */
  function fieldLine(ctx, cx, cy, re, L, tilt, color, lw) {
    var k, lam, r, x, y, s, lim = Math.acos(Math.sqrt(1 / L));
    for (s = -1; s <= 1; s += 2) {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw || 1.2; ctx.beginPath();
      for (k = 0; k <= 60; k++) {
        lam = -lim + 2 * lim * k / 60; r = L * Math.cos(lam) * Math.cos(lam); x = s * r * Math.cos(lam); y = r * Math.sin(lam);
        var xr = x * Math.cos(tilt) - y * Math.sin(tilt), yr = x * Math.sin(tilt) + y * Math.cos(tilt);
        if (k) ctx.lineTo(cx + xr * re, cy - yr * re); else ctx.moveTo(cx + xr * re, cy - yr * re);
      }
      ctx.stroke(); ctx.restore();
    }
  }
  /* magnetopause: distance from Earth's centre at angle th from the Sun line, for a nose at r0 */
  function mpause(r0, th) { return r0 * Math.pow(2 / (1 + Math.cos(th)), SHAPE); }
  function drawMpause(ctx, ex, ey, re, r0, color, lw, maxX) {
    var th, r, x, y, first = true;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw || 2; ctx.beginPath();
    for (th = -2.6; th <= 2.6; th += 0.04) {
      r = mpause(r0, th); x = ex - r * Math.cos(th) * re; y = ey - r * Math.sin(th) * re;
      if (x > maxX) { first = true; continue; }
      if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
  }

  /* =====================================================================================
     1. One eruption, three arrivals.
     ===================================================================================== */
  Campus.sim('t4-burst', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.84 : 0.44), t = 60, vc = 1000;
    var st = api.slider({ label: 'זמן מההתפרצות', min: 60, max: 432000, step: 1, value: 60, log: true, format: clock, onInput: function (x) { t = x; } });
    var sv = api.slider({ label: 'מהירות הענן', min: 400, max: 3000, step: 50, value: 1000, unit: 'ק"מ בשנייה', digits: 0, onInput: function (x) { vc = x; } });
    var out = api.readout();
    api.note('המרחק בקנה מידה, אבל השמש וכדור הארץ מוגדלים. הפרוטונים נעים לאורך קו שדה מגנטי מעוקל, ולכן דרכם ארוכה יותר. בפועל ענן פלזמה מאט או מאיץ בדרך, וזמן ההגעה שלו ידוע רק בקירוב של שעות.');
    api.onState(function (s) { if (s.vc != null) sv.set(s.vc); if (s.t != null) st.set(s.t); });
    /* the logarithmic timeline at the bottom: TX(seconds) -> x, and back */
    function line() {
      var w = cv.w, hh = cv.h, nar = w < 480, x0 = nar ? 16 : 40, x1 = w - (nar ? 16 : 40), lo = Math.log(60), hi = Math.log(432000);
      return { nar: nar, x0: x0, x1: x1, ty: hh - (nar ? 96 : 86), TX: function (s) { return x0 + (Math.log(K.clamp(s, 60, 432000)) - lo) / (hi - lo) * (x1 - x0); },
        sec: function (x) { return Math.exp(lo + (x - x0) / (x1 - x0) * (hi - lo)); } };
    }
    /* two handles on the timeline: the white "now" line (time since the eruption) and the cloud's arrival (its speed) */
    var hand = api.grab(cv, [
      { at: function () { var g = line(); return [g.TX(t), g.ty]; },
        hit: function (x, y) { var g = line(); return y > g.ty - 18 && y < g.ty + (g.nar ? 82 : 64) ? Math.abs(x - g.TX(t)) : 1e9; },
        set: function (x) { st.set(K.clamp(Math.round(line().sec(x)), 60, 432000)); } },
      { color: C.b, at: function () { var g = line(); return [g.TX(M.tCloud(vc)), g.ty + 16 + 2 * (g.nar ? 22 : 16)]; },
        set: function (x) { sv.set(K.clamp(Math.round(X.AU / line().sec(x) / 50) * 50, 400, 3000)); } }
    ], { hint: 'גררו את קו הזמן או את הענן' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, nar = w < 480, sx = nar ? 20 : 34, ex = w - (nar ? 22 : 40), cy = hh * (nar ? 0.3 : 0.36), D = ex - sx;
      ctx.clearRect(0, 0, w, hh);
      var fl = Math.min(1, t / M.tLight), fp1 = Math.min(1, t / M.tProton(P_FAST)), fp2 = Math.min(1, t / M.tProton(P_SLOW)), fc = Math.min(1, t / M.tCloud(vc));
      /* the curved path of the energetic particles */
      function spiral(f) { return [sx + D * f, cy - Math.sin(Math.PI * f) * hh * (nar ? 0.16 : 0.2)]; }
      var k, p;
      ctx.save(); ctx.strokeStyle = C.d + '44'; ctx.lineWidth = 1; ctx.setLineDash([3, 4]); ctx.beginPath();
      for (k = 0; k <= 40; k++) { p = spiral(k / 40); if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
      ctx.stroke(); ctx.restore();
      K.line(ctx, sx, cy, ex, cy, C.line, 1);
      /* the plasma cloud: an expanding arc */
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.globalAlpha = fc >= 1 ? 0.45 : 1; ctx.beginPath(); ctx.arc(sx, cy, Math.max(6, D * fc), -0.5, 0.5); ctx.stroke(); ctx.restore();
      /* energetic protons: a band between the fast and the slow ones */
      ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
      for (k = 0; k <= 20; k++) { p = spiral(fp2 + (fp1 - fp2) * k / 20); if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
      ctx.stroke(); ctx.restore();
      p = spiral(fp1); K.dot(ctx, p[0], p[1], 4, C.d);
      /* light */
      if (fl < 1) { K.line(ctx, sx + D * fl - 14, cy, sx + D * fl, cy, C.you, 3); K.dot(ctx, sx + D * fl, cy, 3.5, C.you); }
      X.sun(ctx, sx, cy, nar ? 12 : 16, C);
      K.earthDisc(ctx, ex, cy, nar ? 7 : 9, C);
      K.text(ctx, 'השמש', sx + 4, cy + (nar ? 30 : 38), C.you, K.SMALL, 'left', true); K.text(ctx, 'כדור הארץ', ex + 12, cy + (nar ? 22 : 26), C.a, K.SMALL, 'right', true);
      /* timeline, logarithmic */
      var tx0 = nar ? 16 : 40, tx1 = w - (nar ? 16 : 40), ty = hh - (nar ? 96 : 86), lo = Math.log(60), hi = Math.log(432000), TX = function (s) { return tx0 + (Math.log(K.clamp(s, 60, 432000)) - lo) / (hi - lo) * (tx1 - tx0); };
      K.line(ctx, tx0, ty, tx1, ty, C.muted, 1.5);
      [[60, 'דקה'], [600, '10 דקות'], [3600, 'שעה'], [36000, '10 שעות'], [86400, 'יממה'], [432000, '5 ימים']].forEach(function (q) { K.line(ctx, TX(q[0]), ty - 4, TX(q[0]), ty + 4, C.muted, 1.5); if (!(nar && q[0] === 36000)) K.text(ctx, q[1], TX(q[0]), ty - 14, C.muted, '600 11px "Noto Sans Hebrew", sans-serif', 'center', true); });
      var rows = [[M.tLight, M.tLight, C.you, 'אור וקרני X'], [M.tProton(P_FAST), M.tProton(P_SLOW), C.d, 'פרוטונים מהירים'], [M.tCloud(vc), M.tCloud(vc), C.b, 'ענן הפלזמה']];
      rows.forEach(function (r, i) {
        var y = ty + 16 + i * (nar ? 22 : 16), xa = TX(r[0]), xb = TX(r[1]);
        ctx.fillStyle = r[2]; ctx.fillRect(xa - 3, y - 4, Math.max(6, xb - xa + 6), 8);
        var right = xa > (tx0 + tx1) / 2;
        K.text(ctx, r[3], right ? xa - 9 : xb + 9, y, r[2], K.SMALL, right ? 'right' : 'left', true);
      });
      K.line(ctx, TX(t), ty - 8, TX(t), ty + (nar ? 76 : 58), C.text, 2);
      hand.paint(ctx);
      var stat = function (f, name, what) { return f >= 1 ? name + ' ' + what : ''; };
      out.set('<b>' + clock(t) + '</b> אחרי ההתפרצות. ' + (t < M.tLight ? 'דבר עוד לא הגיע, ועל כדור הארץ עוד לא יודעים שהיא קרתה. האור יגיע בעוד <b>' + clock(M.tLight - t) + '</b>.' :
        'האור וקרני ה-X הגיעו אחרי <b>' + clock(M.tLight) + '</b>. ' + (fp1 < 1 ? 'הפרוטונים המהירים עוד בדרך: הראשונים יגיעו <b>' + clock(M.tProton(P_FAST)) + '</b> אחרי ההתפרצות.' :
          'פרוטונים מהירים מגיעים מאז הדקה ה-<b>' + fmt(M.tProton(P_FAST) / 60) + '</b>. ' + (fc < 1 ? 'ענן הפלזמה, ב-<b>' + fmt(vc) + ' ק"מ בשנייה</b>, עבר <b>' + fmt(fc * 100) + '%</b> מהדרך ויגיע <b>' + clock(M.tCloud(vc)) + '</b> אחרי ההתפרצות.' :
            'ענן הפלזמה הגיע אחרי <b>' + clock(M.tCloud(vc)) + '</b>, והסערה הגאומגנטית התחילה.'))));
    });
  });

  /* =====================================================================================
     2. Forty years of sunspots: the solar cycle, measured.
     ===================================================================================== */
  Campus.sim('t4-cycle', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.48), N = (2031 - X.SSN_Y0) * 12 - 1, m = 503, smooth = true;
    function tOf(q) { return X.SSN_Y0 + (q + 0.5) / 12; }
    function label(q) { return MONTHS[q % 12] + ' ' + (X.SSN_Y0 + Math.floor(q / 12)); }
    var sm = api.slider({ label: 'תאריך', min: 0, max: N, step: 1, value: 503, format: label, onInput: function (x) { m = x; } });
    var tg = api.toggle({ label: 'קו מוחלק', value: true, onChange: function (x) { smooth = x; } });
    var out = api.readout();
    api.note('מספר כתמי השמש החודשי של המרכז העולמי SILSO, כפי שמפרסם NOAA, עד נובמבר 2026. הקו המוחלק הוא ממוצע של 13 חודשים. ההמשך המקווקו הוא תחזית של NOAA, ותחזיות כאלה כבר טעו בעבר.');
    api.onState(function (s) { if (s.smooth != null) tg.set(s.smooth); if (s.m != null) sm.set(s.m); });
    /* the date line can be grabbed anywhere along its height and moved through the years */
    var G = null;
    function markY(q) { var v = M.ssn(q), s = M.smooth(q), yv = v != null ? v : s; return yv == null ? 150 : smooth && s != null ? s : yv; }
    var hand = api.grab(cv, [{ at: function () { return G ? [G.X(tOf(m)), G.Y(markY(m))] : null; },
      hit: function (x, y) { return G && y > G.o.y - 6 && y < G.o.y + G.o.h + 6 ? Math.abs(x - G.X(tOf(m))) : 1e9; },
      set: function (x) { sm.set(K.clamp(Math.round((x - G.o.x) / G.o.w * (2031 - X.SSN_Y0) * 12 - 0.5), 0, N)); } }],
      { hint: 'גררו את הקו לאורך השנים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, k, t = tOf(m), nar = w < 480;
      ctx.clearRect(0, 0, w, hh);
      G = X.graph(ctx, C, { x: 40, y: 26, w: w - 54, h: hh - 70, x0: X.SSN_Y0, x1: 2031, y0: 0, y1: 300, xt: nar ? [1990, 2000, 2010, 2020, 2030] : [1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030], xf: String, yt: [0, 100, 200, 300], xl: 'שנה', yl: 'מספר כתמי השמש' });
      MINIMA.forEach(function (y, i) {
        var nx = i + 1 < MINIMA.length ? MINIMA[i + 1] : 2031;
        if (i % 2 === 0) { ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fillRect(G.X(y), G.Y(300), G.X(nx) - G.X(y), G.Y(0) - G.Y(300)); }
        K.text(ctx, (nar ? '' : 'מחזור ') + (FIRST_CYCLE + i), (G.X(y) + G.X(Math.min(nx, y + 11))) / 2, G.Y(300) + 11, C.muted, K.SMALL, 'center', true);
      });
      var mo = [], sp = [], pr = [];
      for (k = 0; k < X.SSN.length; k++) { mo.push([tOf(k), X.SSN[k]]); if (X.SSN_S[k] != null) sp.push([tOf(k), X.SSN_S[k]]); }
      for (k = 0; k < X.PRED.length; k++) pr.push([X.PRED_T0 + k / 12, X.PRED[k]]);
      G.pts(mo, C.a + (smooth ? '77' : 'ff'), smooth ? 1 : 1.5);
      if (smooth) { G.pts(sp, C.b, 2.5); }
      G.pts(pr, C.b, 2, [5, 4]);
      EVENTS.forEach(function (e) { var px = G.X(e[0]); ctx.fillStyle = C.d; ctx.beginPath(); ctx.moveTo(px, G.Y(0) - 3); ctx.lineTo(px - 5, G.Y(0) - 12); ctx.lineTo(px + 5, G.Y(0) - 12); ctx.closePath(); ctx.fill(); });
      K.line(ctx, G.X(TODAY), G.Y(300) + 22, G.X(TODAY), G.Y(0), C.muted, 1, [2, 3]); K.text(ctx, 'היום', G.X(TODAY) - 3, G.Y(300) + 30, C.muted, K.SMALL, 'right', true);
      var v = M.ssn(m), s = M.smooth(m), yv = v != null ? v : s;
      K.line(ctx, G.X(t), G.Y(0), G.X(t), G.Y(300), C.you + '88', 1.5);
      if (yv != null) K.sat(ctx, G.X(t), G.Y(smooth && s != null ? s : yv), C);
      hand.paint(ctx);
      var c = M.cycleOf(t), txt = '<b>' + label(m) + '</b>: ';
      txt += v != null ? 'מספר כתמי השמש החודשי <b>' + fmt(v) + '</b>' + (s != null && m < X.SSN_S.length && X.SSN_S[m] != null ? ', והמוחלק <b>' + fmt(s) + '</b>. ' : '. ') : 'עוד אין מדידה. התחזית: כ-<b>' + fmt(s) + '</b>. ';
      if (c >= 0) {
        var pk = M.peak(c), nxt = c + 1 < MINIMA.length ? MINIMA[c + 1] : 2030.9, ph = Math.abs(t - pk[0]) < 1 ? 'סביב השיא' : (t - MINIMA[c] < 1 || nxt - t < 1) ? 'סביב המינימום' : t < pk[0] ? 'בעלייה' : 'בירידה';
        txt += 'מחזור <b>' + (FIRST_CYCLE + c) + '</b>, ' + ph + '. השיא שלו: <b>' + fmt(pk[1]) + '</b>, ב' + MONTHS[Math.floor((pk[0] % 1) * 12)] + ' ' + Math.floor(pk[0]) + '.';
      }
      EVENTS.forEach(function (e) { if (Math.abs(e[0] - t) < 0.13) txt += ' <span class="c-d">בחודש הזה: ' + e[1] + '.</span>'; });
      out.set(txt);
    });
  });

  /* =====================================================================================
     3. A charge in a magnetic field: the force turns, it does not push.
     ===================================================================================== */
  Campus.sim('t4-lorentz', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5), B = 50, v = 400, sign = 1, ang = 0, trail = [];
    var sb = api.slider({ label: 'עוצמת השדה', min: 20, max: 100, step: 5, value: 50, unit: 'ננו-טסלה', digits: 0, onInput: function (x) { B = x; trail = []; } });
    var sv = api.slider({ label: 'מהירות המטען', min: 200, max: 800, step: 50, value: 400, unit: 'ק"מ בשנייה', digits: 0, onInput: function (x) { v = x; trail = []; } });
    var ch = api.choice({ label: 'המטען', options: [{ value: 1, label: 'חיובי' }, { value: -1, label: 'שלילי' }], value: 1, onChange: function (x) { sign = x; trail = []; } });
    var out = api.readout();
    api.note('פרוטון בשדה אחיד שיוצא מהמסך אליכם (הנקודות). התנועה מוצגת בזמן אמת. המטען השלילי כאן הוא בעל אותה מסה, כדי שיהיה אפשר להשוות. אלקטרון אמיתי קל פי 1,836, והמעגל שלו קטן באותו יחס.');
    api.onState(function (s) { if (s.sign != null) ch.set(s.sign); if (s.B != null) sb.set(s.B); if (s.v != null) sv.set(s.v); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, g = M.gyro(v, B), k, j;
      ctx.clearRect(0, 0, w, hh);
      for (k = 20; k < w; k += 36) for (j = 18; j < hh; j += 36) { K.dot(ctx, k, j, 1.6, C.c + '77'); K.ring(ctx, k, j, 5, C.c + '33', 1); }
      var sc = (Math.min(w, hh) / 2 - 20) / 430, R = g.r * sc, cx = w / 2, cy = hh / 2;
      K.ring(ctx, cx, cy, R, C.line, 1, [3, 4]);
      /* positive charge with the field toward the viewer turns clockwise on the screen */
      var a = sign * ang, px = cx + R * Math.cos(a), py = cy + R * Math.sin(a), tx = -Math.sin(a) * sign, ty = Math.cos(a) * sign;
      ctx.save(); ctx.strokeStyle = C.you + '66'; ctx.lineWidth = 2; ctx.beginPath(); trail.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore();
      var vl = 26 + v / 800 * 40, fl = 18 + (v / 800) * (B / 100) * 44;
      K.arrow(ctx, px, py, px + tx * vl, py + ty * vl, C.a, 3);
      K.arrow(ctx, px, py, px + (cx - px) / (R || 1) * fl, py + (cy - py) / (R || 1) * fl, C.d, 3);
      K.sat(ctx, px, py, C, null, 6); K.text(ctx, sign > 0 ? '+' : '−', px, py, '#000', '700 12px sans-serif');
      K.legend(ctx, [[C.a, 'מהירות'], [C.d, 'כוח'], [C.c, 'שדה (אליכם)']], w - 10, 16, C);
      /* scale bar */
      K.line(ctx, 14, hh - 14, 14 + 100 * sc, hh - 14, C.muted, 2); K.text(ctx, '100 ק"מ', 14 + 50 * sc, hh - 26, C.muted, K.SMALL, 'center', true);
      out.set('מטען ' + (sign > 0 ? 'חיובי' : 'שלילי') + ' שנע ב-<b>' + v + ' ק"מ בשנייה</b> בשדה של <b>' + B + ' ננו-טסלה</b>: מעגל ברדיוס <b>' + fmt(g.r) + ' ק"מ</b>, והקפה אחת בכל <b>' + fmt(g.T, 1) + ' שניות</b>, ' +
        (sign > 0 ? 'עם כיוון השעון' : 'נגד כיוון השעון') + '. הכוח ניצב תמיד למהירות, ולכן גודל המהירות אינו משתנה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      var g = M.gyro(v, B), w = cv.w, hh = cv.h, sc = (Math.min(w, hh) / 2 - 20) / 430, R = g.r * sc;
      ang = (ang + dt * 2 * Math.PI / g.T) % (2 * Math.PI);
      trail.push([w / 2 + R * Math.cos(sign * ang), hh / 2 + R * Math.sin(sign * ang)]); if (trail.length > 70) trail.shift();
      draw();
    });
  });

  /* =====================================================================================
     4. Earth as a tilted bar magnet.
     ===================================================================================== */
  Campus.sim('t4-dipole', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5), lat = 0, alt = 0;
    var sl = api.slider({ label: 'קו רוחב מגנטי', min: -90, max: 90, step: 5, value: 0, unit: '°', digits: 0, onInput: function (x) { lat = x; } });
    var sa = K.altSlider(api, { min: 100, max: 36000, value: 420, label: 'גובה', onInput: function (x) { alt = x; } }); alt = 420;
    var out = api.readout();
    api.note('שדה של דיפול טהור: מגנט מוט קטן במרכז כדור הארץ, שנוטה 9.2° מציר הסיבוב (נכון ל-2025). השדה האמיתי סוטה ממנו בעד עשרות אחוזים, ואת הסטייה החשובה ביותר נפגוש בנושא הבא.');
    api.onState(function (s) { if (s.lat != null) sl.set(s.lat); if (s.h != null) sa.set(s.h); });
    /* the probe can be dragged around the Earth: the direction from the centre, measured from the tilted magnetic equator, is its
       magnetic latitude. Its distance stays with the altitude slider, because the view zooms with the altitude. */
    function probe() {
      var w = cv.w, hh = cv.h, r = (RE_KM + alt) / RE_KM, tilt = X.TILT * K.D2R, lam = lat * K.D2R, re = Math.min(w / 2 - 14, hh / 2 - 14) / Math.max(2.2, r * 1.12);
      var x = r * Math.cos(lam), y = r * Math.sin(lam);
      return { cx: w / 2, cy: hh / 2, tilt: tilt, x: w / 2 + (x * Math.cos(tilt) - y * Math.sin(tilt)) * re, y: hh / 2 - (x * Math.sin(tilt) + y * Math.cos(tilt)) * re };
    }
    var hand = api.grab(cv, [{ at: function () { var p = probe(); return [p.x, p.y]; },
      set: function (x, y) {
        var p = probe(), dx = x - p.cx, dy = p.cy - y; if (dx * dx + dy * dy < 25) return;
        var xm = dx * Math.cos(p.tilt) + dy * Math.sin(p.tilt), ym = -dx * Math.sin(p.tilt) + dy * Math.cos(p.tilt);
        sl.set(K.clamp(Math.round(Math.atan2(ym, Math.abs(xm)) / K.D2R / 5) * 5, -90, 90));
      } }], { hint: 'גררו את הלוויין סביב כדור הארץ' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, cx = w / 2, cy = hh / 2, r = (RE_KM + alt) / RE_KM, re = Math.min(w / 2 - 14, hh / 2 - 14) / Math.max(2.2, r * 1.12), tilt = X.TILT * K.D2R, k;
      ctx.clearRect(0, 0, w, hh);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, hh); ctx.clip();
      [1.5, 2, 3, 4.5, 6.6, 10].forEach(function (L) { fieldLine(ctx, cx, cy, re, L, tilt, C.c + (L === 6.6 ? '99' : '55'), 1.2); });
      ctx.restore();
      K.earthDisc(ctx, cx, cy, re, C);
      K.line(ctx, cx, cy - re * 1.9, cx, cy + re * 1.9, C.muted, 1, [3, 4]);
      K.line(ctx, cx - Math.sin(tilt) * re * 1.9, cy - Math.cos(tilt) * re * 1.9, cx + Math.sin(tilt) * re * 1.9, cy + Math.cos(tilt) * re * 1.9, C.c, 1.5);
      K.text(ctx, 'ציר הסיבוב', cx + 6, cy - re * 1.9 - 8, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'ציר המגנט', cx - Math.sin(tilt) * re * 1.9 - 6, cy - Math.cos(tilt) * re * 1.9 - 8, C.c, K.SMALL, 'right', true);
      /* the probe */
      var lam = lat * K.D2R, x = r * Math.cos(lam), y = r * Math.sin(lam), xr = x * Math.cos(tilt) - y * Math.sin(tilt), yr = x * Math.sin(tilt) + y * Math.cos(tilt), px = cx + xr * re, py = cy - yr * re;
      /* field direction of a dipole at magnetic latitude lam: radial part -2 sin(lam), part toward the north along the meridian cos(lam) */
      var br = -2 * Math.sin(lam), bl = Math.cos(lam), bx = br * Math.cos(lam) - bl * Math.sin(lam), by = br * Math.sin(lam) + bl * Math.cos(lam), bn = Math.sqrt(bx * bx + by * by);
      var dx = (bx * Math.cos(tilt) - by * Math.sin(tilt)) / bn, dy = (bx * Math.sin(tilt) + by * Math.cos(tilt)) / bn;
      K.arrow(ctx, px - dx * 16, py + dy * 16, px + dx * 18, py - dy * 18, C.d, 3);
      K.sat(ctx, px, py, C, null, 4);
      hand.paint(ctx);
      var Bv = X.dipole(lat, RE_KM + alt), eq0 = X.B0, L = r / (Math.cos(lam) * Math.cos(lam));
      out.set('קו רוחב מגנטי <b>' + lat + '°</b>, גובה <b>' + fmt(alt) + ' ק"מ</b>: עוצמת השדה <b>' + (Bv >= 1000 ? X.num(Bv / 1000) + ' מיקרו-טסלה' : fmt(Bv) + ' ננו-טסלה') + '</b>, ' +
        (Bv >= eq0 ? '<b>פי ' + X.num(Bv / eq0) + '</b> מהשדה על הקרקע בקו המשווה המגנטי' : Bv / eq0 > 0.095 ? '<b>' + fmt(Bv / eq0 * 100) + '%</b> מהשדה על הקרקע בקו המשווה המגנטי' : 'חלש <b>פי ' + fmt(X.sig(eq0 / Bv, 2)) + '</b> מהשדה על הקרקע בקו המשווה המגנטי') + '. ' +
        (Math.abs(lat) > 85 ? 'ליד הקוטב השדה כמעט אנכי.' : Math.abs(lat) < 5 ? 'בקו המשווה המגנטי השדה אופקי.' : 'קו השדה שעובר כאן מתרחק עד <b>' + (L > 60 ? 'יותר מ-60' : X.num(L)) + ' רדיוסים</b> ממרכז כדור הארץ.'));
    });
  });

  /* =====================================================================================
     5. The magnetosphere: the solar wind against the field.
     ===================================================================================== */
  Campus.sim('t4-msphere', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.8 : 0.46), vw = 400, n = 5, ph = 0;
    var sv = api.slider({ label: 'מהירות הרוח', min: 300, max: 1000, step: 50, value: 400, unit: 'ק"מ בשנייה', digits: 0, onInput: function (x) { vw = x; } });
    var sn = api.slider({ label: 'צפיפות הרוח', min: 1, max: 50, step: 1, value: 5, unit: 'חלקיקים לסמ"ק', digits: 0, onInput: function (x) { n = x; } });
    var out = api.readout();
    api.note('הגבול מחושב ממאזן לחצים פשוט בין רוח השמש לשדה של דיפול, וצורתו לפי נוסחה אמפירית. חסרים כאן זנב המגנטוספרה המלא, גל ההלם שלפניה, וכיוון השדה המגנטי שהרוח נושאת, שקובע עד כמה הסערה חזקה.');
    api.onState(function (s) { if (s.v != null) sv.set(s.v); if (s.n != null) sn.set(s.n); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, r0 = M.standoff(n, vw), nar = w < 480, re = Math.min((hh / 2 - 6) / 16, w / 34), ex = w * (nar ? 0.5 : 0.46), ey = hh / 2, k;
      ctx.clearRect(0, 0, w, hh);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, hh); ctx.clip();
      /* inside the boundary: Earth's field lines, squeezed on the day side */
      [2, 3.2, 4.6].forEach(function (L) { fieldLine(ctx, ex, ey, re * Math.min(1, r0 / 10.5 + 0.25), L, 0, C.c + '66', 1.2); });
      /* the wind: streaks that flow from the Sun and slide around the boundary */
      for (k = 0; k < 15; k++) {
        var y0 = (k + 0.5) / 15 * hh, d = (y0 - ey) / re, f = ((ph * vw / 400 + k * 0.37) % 1), x = f * w, yy = y0, xe = (ex - x) / re;
        /* push the streak outside the boundary */
        var th = Math.atan2(-(yy - ey), -(x - ex)), rr = Math.sqrt(Math.pow((x - ex) / re, 2) + Math.pow((yy - ey) / re, 2)), rb = mpause(r0, th) * 1.12;
        if (Math.abs(th) < 2.6 && rr < rb) { yy = ey - Math.sin(th) * rb * re * (d < 0 ? 1 : 1); x = ex - Math.cos(th) * rb * re; }
        if (xe < -40) continue;
        K.line(ctx, x - 9, yy, x, yy, C.b + 'cc', Math.min(3.5, 1 + n / 12));
      }
      drawMpause(ctx, ex, ey, re, r0, C.you, 2.5, w + 4);
      K.ring(ctx, ex, ey, GEO_RE * re, C.a + 'aa', 1.5, [4, 4]);
      K.earthDisc(ctx, ex, ey, re, C);
      ctx.restore();
      K.text(ctx, 'רוח השמש', 8, 14, C.b, K.SMALL, 'left', true);
      K.text(ctx, 'GEO', ex + GEO_RE * re * 0.72, ey - GEO_RE * re * 0.72 - 9, C.a, K.SMALL, 'left');
      K.tag(ctx, 'המגנטופאוזה', ex - r0 * re - 6, ey + 14, C.you, K.SMALL, 'right', true);
      /* scale: 10 Earth radii */
      K.line(ctx, w - 14 - 10 * re, hh - 12, w - 14, hh - 12, C.muted, 2); K.text(ctx, '10 רדיוסים', w - 14 - 5 * re, hh - 24, C.muted, K.SMALL, 'center', true);
      var pr = M.ram(n, vw);
      out.set('רוח של <b>' + vw + ' ק"מ בשנייה</b> ו-<b>' + n + ' חלקיקים לסמ"ק</b> לוחצת ב-<b>' + X.num(pr) + ' ננו-פסקל</b>. בצד היום הגבול נמצא במרחק <b>' + fmt(r0, 1) + ' רדיוסים</b> ממרכז כדור הארץ, כ-<b>' + fmt(Math.round(r0 * RE_KM / 1000) * 1000) + ' ק"מ</b>. ' +
        (r0 < GEO_RE ? 'זה קרוב יותר מהמסלול הגאוסטציונרי (6.6 רדיוסים): לוויין שנמצא שם בצד היום חשוף ישירות לרוח השמש.' : 'המסלול הגאוסטציונרי (6.6 רדיוסים) נמצא בתוך המגנטוספרה.'));
    }
    api.onDraw(draw);
    api.loop(function (dt) { ph = ((ph + dt * 0.25) % 100 + 100) % 100; draw(); });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-cycle', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, p = [], k;
      ctx.clearRect(0, 0, w, h);
      var G = X.graph(ctx, C, { x: 10, y: 8, w: w - 20, h: h - 30, x0: X.SSN_Y0, x1: 2031, y0: 0, y1: 240, xt: [1990, 2000, 2010, 2020, 2030], xf: String });
      for (k = 0; k < X.SSN_S.length; k++) if (X.SSN_S[k] != null) p.push([X.SSN_Y0 + (k + 0.5) / 12, X.SSN_S[k]]);
      G.pts(p, C.b, 2); G.pts(X.PRED.map(function (v, i) { return [X.PRED_T0 + i / 12, v]; }), C.b, 1.5, [4, 4]);
      K.dot(ctx, G.X(TODAY), G.Y(M.smooth(503)), 4, C.you);
    });
  });
  Campus.gloss('g-gyro', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k, x, y;
      ctx.clearRect(0, 0, w, h);
      K.arrow(ctx, 12, h / 2, w - 12, h / 2, C.c, 2);
      K.text(ctx, 'קו שדה', w - 16, h / 2 + 14, C.c, K.SMALL, 'right', true);
      ctx.save(); ctx.strokeStyle = C.you + '88'; ctx.lineWidth = 2; ctx.beginPath();
      for (k = 0; k <= 200; k++) { var s = k / 200 * ((t * 0.18) % 1); x = 16 + s * (w - 40); y = h / 2 + Math.sin(s * 40) * h * 0.22; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore(); K.sat(ctx, x, y, C, null, 4);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-dipole', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, re = h / 9, tilt = X.TILT * K.D2R;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
      [1.6, 2.4, 3.6, 5.5].forEach(function (L) { fieldLine(ctx, w / 2, h / 2, re, L, tilt, C.c + '88', 1.2); });
      ctx.restore();
      K.earthDisc(ctx, w / 2, h / 2, re, C);
      K.line(ctx, w / 2, h / 2 - re * 1.8, w / 2, h / 2 + re * 1.8, C.muted, 1, [3, 3]);
      K.line(ctx, w / 2 - Math.sin(tilt) * re * 1.8, h / 2 - Math.cos(tilt) * re * 1.8, w / 2 + Math.sin(tilt) * re * 1.8, h / 2 + Math.cos(tilt) * re * 1.8, C.c, 1.5);
    });
  });
  Campus.gloss('g-msphere', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, re = h / 34, ex = w * 0.42, ey = h / 2, r0 = 10 - 2.5 * (0.5 + 0.5 * Math.sin(t * 0.8)), k;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
      for (k = 0; k < 6; k++) K.arrow(ctx, 6, (k + 0.5) / 6 * h, 6 + 18 + 6 * Math.sin(t * 0.8), (k + 0.5) / 6 * h, C.b, 2);
      drawMpause(ctx, ex, ey, re, r0, C.you, 2, w + 4);
      [2.5, 4.5].forEach(function (L) { fieldLine(ctx, ex, ey, re, L, 0, C.c + '77', 1); });
      K.earthDisc(ctx, ex, ey, re * 1.4, C);
      ctx.restore();
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
