/* Chapter 13, topic 3: tracking. Azimuth and elevation through a pass, the keyhole, pointing loss, Doppler. Uses 00-shared.js (window.CH13). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH13, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var ALT = 786;                     // km, Sentinel-2
  var MOTOR = 10;                    // deg/s, an example azimuth speed limit for a large dish (illustration, marked in the note)
  var RANGE_PT = 1000;               // km, distance to the satellite in t3-pointing
  /* dish and band choices of t3-pointing [f20, f22] */
  var POINT_SETS = {
    s24: { D: 2.4, band: 'S', he: '2.4 מטר, S' },
    x75: { D: 7.5, band: 'X', he: '7.5 מטר, X' },
    x13: { D: 13, band: 'X', he: '13 מטר, X' },
    ka75: { D: 7.5, band: 'Ka', he: '7.5 מטר, Ka' }
  };

  /* A pass of the satellite at 786 km with a given peak elevation: angle along the track s (rad) to time (s) and back. */
  var N_ORB = TAU / H.period(ALT);
  function passOf(peak) {
    var d = H.deltaFor(ALT, peak), sh = H.halfArc(ALT, d, H.MASK);
    return { d: d, sh: sh, tMax: sh / N_ORB };
  }
  /* Azimuth rate (deg/s) at time t (s from the middle of the pass), by a small step. */
  function azRate(P, t) {
    var a = H.sky(ALT, P.d, (t - 0.5) * N_ORB).az, b = H.sky(ALT, P.d, (t + 0.5) * N_ORB).az, x = b - a;
    if (x > 180) x -= 360; if (x < -180) x += 360; return Math.abs(x);
  }

  /* =====================================================================================
     1. One pass: azimuth and elevation, and the azimuth rate near the zenith
     ===================================================================================== */
  Campus.sim('t3-track', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.75 : 0.56), run = false;
    var pk = api.slider({ label: 'גובה שיא', min: 6, max: 90, step: 1, value: 40, unit: '°', digits: 0 });
    var tm = api.slider({ label: 'זמן', min: -7, max: 7, step: 0.1, value: -3, unit: 'דקות', format: function (v) { return H.sgn(v, 1); } });
    var tg = api.toggle({ label: 'הריצו', value: false, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('לוויין בגובה 786 ק"מ. כדור הארץ מצויר עומד במקום במשך החליפה. הזמן נמדד מאמצע החליפה. הקו המקווקו בגרף הקצב הוא מגבלת מהירות לדוגמה של מנוע אזימוט בצלחת גדולה, להמחשה.');
    api.onState(function (s) { if (s.peak != null) pk.set(s.peak); if (s.t != null) tm.set(s.t); if (s.run != null) tg.set(s.run); });
    var acc = 0;
    api.loop(function (dt) { if (!run) return; acc += dt * 0.9; if (dt && acc < 0.1) return; var n = Math.floor(acc / 0.1), P = passOf(pk.value), lim = P.tMax / 60, v = tm.value + n * 0.1; acc -= n * 0.1; if (v > lim) v = -lim; tm.set(Math.round(v * 10) / 10); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520;
      /* narrow: the two numbers and the dish stand in the free corners of the round sky, so the charts keep their height */
      if (nar) { var r = Math.min(w * 0.36, h * 0.21), cy0 = 2 * r + 76; return { sx: w / 2, sy: r + 26, sr: r, dx: 24, dy: 2 * r, tx: w - 6, ty: 22, cx: 44, cy: cy0, cw: w - 58, ch: h - cy0 - 40, nar: true }; }
      var r2 = Math.min(w * 0.19, h * 0.4), sx = r2 + 40, tight = w < 600, mid = sx + r2 + (tight ? 60 : 74), at = w * (tight ? 0.68 : 0.65);
      return { sx: sx, sy: h / 2, sr: r2, dx: mid, dy: h * 0.58, tx: mid, ty: h * 0.58 + 48, cx: at, cy: 26, cw: w - at - 14, ch: h - 92, nar: false };
    }
    function satXY(L, P, t) { var q = H.sky(ALT, P.d, t * N_ORB); return H.skyXY(L.sx, L.sy, L.sr, q.az, q.el); }
    var hand = api.grab(cv, [{ r: 22, at: function () { var L = lay(), P = passOf(pk.value); return satXY(L, P, K.clamp(tm.value * 60, -P.tMax, P.tMax)); },
      start: function () { if (run) tg.set(false); },
      set: function (x, y) { var L = lay(), P = passOf(pk.value); tm.set(Math.round(api.nearest(function (t) { return satXY(L, P, t); }, -P.tMax, P.tMax, 160, x, y) / 6) / 10); } }], { hint: 'גררו את הלוויין לאורך החליפה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), P = passOf(pk.value), t = K.clamp(tm.value * 60, -P.tMax, P.tMax), q = H.sky(ALT, P.d, t * N_ORB), k;
      ctx.clearRect(0, 0, w, h);
      H.skyDisc(ctx, L.sx, L.sy, L.sr, C, H.MASK, false);
      var pts = [];
      for (k = 0; k <= 120; k++) pts.push(satXY(L, P, -P.tMax + 2 * P.tMax * k / 120));
      H.curve(ctx, pts, C.b, 3);
      var sp = satXY(L, P, t);
      K.line(ctx, L.sx, L.sy, L.sx + L.sr * Math.sin(q.az * D2R), L.sy - L.sr * Math.cos(q.az * D2R), C.you + '88', 1.5, [4, 3]);
      K.sat(ctx, sp[0], sp[1], C);
      /* the dish, side view, pointing at the elevation */
      H.dish(ctx, L.dx, L.dy + 30, q.el, 1, C, L.nar ? 0.9 : 1.1, C.text);
      K.text(ctx, 'הגבהה ' + fmt(q.el, 0) + '°', L.tx, L.ty, C.c, K.LABEL, L.nar ? 'right' : 'center', true);
      K.text(ctx, 'אזימוט ' + fmt(q.az, 0) + '°', L.nar ? 6 : L.tx, L.nar ? L.ty : L.ty + 20, C.you, K.LABEL, L.nar ? 'left' : 'center', true);
      /* charts: elevation and azimuth rate against time */
      var halfH = (L.ch - 34) / 2, lim = Math.max(1, P.tMax / 60);
      var A1 = H.chart(ctx, L.cx, L.cy, L.cw, halfH, C, { x0: -7, x1: 7, y0: 0, y1: 90, xt: [-6, -3, 0, 3, 6], yt: [0, 45, 90], fx: function () { return ''; }, fy: function (v) { return v + '°'; } });
      var maxRate = 0, tt;
      for (k = 0; k <= 200; k++) { tt = -P.tMax + 2 * P.tMax * k / 200; maxRate = Math.max(maxRate, azRate(P, tt)); }
      var top = Math.max(15, Math.ceil(maxRate / 5) * 5), yt = top > 60 ? [0, Math.round(top / 2), top] : [0, MOTOR, top];
      var A2 = H.chart(ctx, L.cx, L.cy + halfH + 34, L.cw, halfH, C, { x0: -7, x1: 7, y0: 0, y1: top, xt: [-6, -3, 0, 3, 6], yt: yt, fx: function (v) { return H.sgn(v, 0); }, fy: function (v) { return String(v); } });
      var e1 = [], e2 = [];
      for (k = 0; k <= 200; k++) { tt = -P.tMax + 2 * P.tMax * k / 200; e1.push([A1.X(tt / 60), A1.Y(H.sky(ALT, P.d, tt * N_ORB).el)]); e2.push([A2.X(tt / 60), A2.Y(Math.min(top, azRate(P, tt)))]); }
      H.curve(ctx, e1, C.c, 2); H.curve(ctx, e2, C.you, 2);
      K.line(ctx, A2.X(-7), A2.Y(MOTOR), A2.X(7), A2.Y(MOTOR), C.d, 1.3, [5, 4]);
      K.line(ctx, A1.X(t / 60), L.cy, A1.X(t / 60), L.cy + L.ch - 0, C.text + '55', 1);
      K.text(ctx, 'הגבהה', L.cx + L.cw, L.cy - 12, C.c, K.SMALL, 'right', true);
      K.text(ctx, 'קצב האזימוט, מעלות בשנייה', L.cx + L.cw, L.cy + halfH + 22, C.you, K.SMALL, 'right', true);
      K.text(ctx, 'דקות', L.cx + L.cw / 2, L.cy + L.ch + 14 + 10, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      var r = azRate(P, t);
      out.set('גובה שיא <b>' + fmt(pk.value, 0) + '°</b>, חליפה של <b>' + fmt(2 * P.tMax / 60, 1) + ' דקות</b> · עכשיו: <span class="c-c">הגבהה</span> <b>' + fmt(q.el, 0) + '°</b>, <span class="c-you">אזימוט</span> <b>' + fmt(q.az, 0) +
        '°</b>, טווח <b>' + fmt(q.range, 0) + ' ק"מ</b> · קצב האזימוט <b>' + fmt(r, 1) + '°</b> בשנייה, בשיא <b>' + fmt(maxRate, maxRate < 10 ? 1 : 0) + '°</b>' + (maxRate > MOTOR ? ' · <span class="c-d">מהר מהמנוע</span>' : ''));
    });
  });

  /* =====================================================================================
     2. Pointing loss: a narrow beam and a satellite that is not quite where the prediction says
     ===================================================================================== */
  Campus.sim('t3-pointing', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.46), set = 'x75';
    var ch = api.choice({ label: 'צלחת ותחום', value: 'x75', options: Object.keys(POINT_SETS).map(function (k) { return { value: k, label: POINT_SETS[k].he }; }), onChange: function (v) { set = v; } });
    var er = api.slider({ label: 'שגיאת מיקום', min: 0, max: 10, step: 0.1, value: 1, unit: 'ק"מ', digits: 1 });
    var out = api.readout();
    api.note('הלוויין במרחק 1,000 ק"מ. שגיאת המיקום היא כמה רחוק הלוויין מהמקום שבו החיזוי שם אותו. ההפסד מחושב בקירוב 12(e/θ)² דציבל, טוב עד כרוחב אלומה אחד.');
    api.onState(function (s) { if (s.set != null) ch.set(s.set); if (s.e != null) er.set(s.e); });
    function lay() { var w = cv.w, h = cv.h, nar = w < 520; return { cx: nar ? w / 2 : w * 0.34, cy: nar ? h * 0.38 : h / 2, R: nar ? Math.min(w * 0.4, h * 0.3) : Math.min(w * 0.28, h * 0.44), nar: nar }; }
    function scale(L) { var S = POINT_SETS[set], bw = H.bw3(S.D, H.BANDS[S.band].f); return { bw: bw, pxPerDeg: L.R / Math.max(bw * 1.3, 0.05) }; }
    var hand = api.grab(cv, [{ r: 22, at: function () { var L = lay(), sc = scale(L), e = Math.atan(er.value / RANGE_PT) * R2D; return [L.cx + Math.min(e * sc.pxPerDeg, L.R * 1.25), L.cy]; },
      set: function (x) { var L = lay(), sc = scale(L), e = Math.max(0, (x - L.cx) / sc.pxPerDeg); er.set(Math.round(K.clamp(Math.tan(e * D2R) * RANGE_PT, 0, 10) * 10) / 10); } }], { hint: 'גררו את הלוויין הרחק ממרכז האלומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), sc = scale(L), bw = sc.bw, e = Math.atan(er.value / RANGE_PT) * R2D, k;
      ctx.clearRect(0, 0, w, h);
      /* the beam: rings every 3 dB, the 3 dB ring bold */
      for (k = 4; k >= 1; k--) {
        var rr = Math.sqrt(3 * k / 12) * bw * sc.pxPerDeg;
        ctx.save(); ctx.fillStyle = C.b + (k === 1 ? '40' : '18'); ctx.beginPath(); ctx.arc(L.cx, L.cy, rr, 0, 7); ctx.fill(); ctx.restore();
        K.ring(ctx, L.cx, L.cy, rr, C.b + (k === 1 ? 'ff' : '66'), k === 1 ? 2 : 1, k === 1 ? null : [3, 4]);
      }
      K.line(ctx, L.cx - 6, L.cy, L.cx + 6, L.cy, C.text, 1.5); K.line(ctx, L.cx, L.cy - 6, L.cx, L.cy + 6, C.text, 1.5);
      K.tag(ctx, 'כיוון הצלחת', L.cx, L.cy - bw / 2 * sc.pxPerDeg - 14, C.b, K.SMALL, 'center', true);
      var sx = L.cx + Math.min(e * sc.pxPerDeg, L.R * 1.25);
      K.sat(ctx, sx, L.cy, C); hand.paint(ctx);
      if (e * sc.pxPerDeg > L.R * 1.25) K.text(ctx, '→', sx + 16, L.cy, C.you, K.LABEL);
      /* scale bar */
      var bar = Math.pow(10, Math.floor(Math.log(bw * 0.8) / Math.LN10)), bpx = bar * sc.pxPerDeg;
      K.line(ctx, L.cx - bpx / 2, L.cy + L.R * 0.95, L.cx + bpx / 2, L.cy + L.R * 0.95, C.muted, 2);
      K.text(ctx, fmt(bar, bar < 0.1 ? 2 : bar < 1 ? 1 : 0) + '°', L.cx, L.cy + L.R * 0.95 + 13, C.muted, K.NUMS);
      /* loss bar */
      var loss = H.pointLoss(e, bw), lx = L.nar ? 30 : w * 0.66, ly = L.nar ? h - 54 : h * 0.4, lw = L.nar ? w - 60 : w * 0.3, frac = Math.pow(10, -Math.min(loss, 30) / 10);
      H.box(ctx, lx, ly, lw, 22, 'rgba(255,255,255,0.05)', C.line);
      ctx.save(); ctx.fillStyle = loss < 1 ? C.c : loss < 3 ? C.b : C.d; ctx.fillRect(lx + lw * (1 - frac), ly, lw * frac, 22); ctx.restore();
      K.text(ctx, 'האות שנשאר', lx + lw, ly - 13, C.muted, K.SMALL, 'right', true);
      K.text(ctx, loss > 12 ? 'מחוץ לאלומה' : 'הפסד ' + fmt(loss, 1) + ' דציבל', lx + lw / 2, ly + 38, loss < 1 ? C.c : loss < 3 ? C.b : C.d, K.LABEL, 'center', true);
      out.set('רוחב אלומה <b>' + fmt(bw, bw < 1 ? 2 : 1) + '°</b> · שגיאה של <b>' + fmt(er.value, 1) + ' ק"מ</b> היא <b>' + fmt(e, 3) + '°</b>, <b>' + fmt(e / bw * 100, 0) + '%</b> מרוחב האלומה · הפסד הצבעה <b>' + (loss > 12 ? 'יותר מ-12 דציבל' : fmt(loss, 1) + ' דציבל') + '</b>');
    });
  });

  /* =====================================================================================
     3. Doppler: the received frequency slides through the pass
     ===================================================================================== */
  Campus.sim('t3-doppler', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.48), band = 'X', t = -2;
    var pk = api.slider({ label: 'גובה שיא', min: 6, max: 90, step: 1, value: 60, unit: '°', digits: 0 });
    var cb = api.choice({ label: 'תדר', value: 'X', options: ['UHF', 'S', 'X'].map(function (b) { return { value: b, label: b }; }), onChange: function (v) { band = v; } });
    var out = api.readout();
    api.note('לוויין בגובה 786 ק"מ. ההסטה מחושבת מקצב השינוי של הטווח: Δf = −f·(dR/dt)/c. כדור הארץ מצויר עומד במקום במשך החליפה.');
    api.onState(function (s) { if (s.peak != null) pk.set(s.peak); if (s.band != null) cb.set(s.band); if (s.t != null) t = s.t; });
    api.keeps(function () { return t; }, function (v) { t = v; });
    function rr(P, tt) { var a = H.sky(ALT, P.d, (tt - 0.5) * N_ORB).range, b = H.sky(ALT, P.d, (tt + 0.5) * N_ORB).range; return b - a; }   // km/s
    function lay() { var w = cv.w, h = cv.h, nar = w < 520; return { x: nar ? 50 : 70, y: 24, w: w - (nar ? 64 : 96), h: h - 64 }; }
    var hand = api.grab(cv, [{ r: 20, at: function () { var L = lay(), P = passOf(pk.value), f = H.BANDS[band].f, top = topOf(); var tt = K.clamp(t * 60, -P.tMax, P.tMax); return [L.x + (tt / 60 + 7) / 14 * L.w, L.y + L.h / 2 - (-f * rr(P, tt) / K.C_LIGHT / 1e3) / top * L.h / 2]; },
      set: function (x) { var L = lay(), P = passOf(pk.value); t = Math.round(K.clamp(((x - L.x) / L.w * 14 - 7) * 60, -P.tMax, P.tMax) / 6) / 10; } }], { hint: 'גררו את הנקודה לאורך החליפה' });
    function topOf() { var f = H.BANDS[band].f; return f > 5e9 ? 200 : f > 1e9 ? 60 : 12; }   // kHz
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), P = passOf(pk.value), f = H.BANDS[band].f, top = topOf(), k, pts = [], tt;
      ctx.clearRect(0, 0, w, h);
      var A = H.chart(ctx, L.x, L.y, L.w, L.h, C, { x0: -7, x1: 7, y0: -top, y1: top, xt: [-6, -3, 0, 3, 6], yt: [-top, -top / 2, 0, top / 2, top], fx: function (v) { return H.sgn(v, 0); }, fy: function (v) { return H.sgn(v, 0); } });
      var maxD = 0, maxR = 0;
      for (k = 0; k <= 240; k++) {
        tt = -P.tMax + 2 * P.tMax * k / 240; var df = -f * rr(P, tt) / K.C_LIGHT / 1e3;   // kHz
        pts.push([A.X(tt / 60), A.Y(df)]); maxD = Math.max(maxD, Math.abs(df));
        if (k) { var d0 = -f * rr(P, tt - 2 * P.tMax / 240) / K.C_LIGHT; maxR = Math.max(maxR, Math.abs(df * 1e3 - d0) / (2 * P.tMax / 240)); }
      }
      H.curve(ctx, pts, C.e, 2.4);
      K.text(ctx, 'הסטת התדר, קילו-הרץ', L.x - 4, L.y - 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'דקות מאמצע החליפה', L.x + L.w / 2, L.y + L.h + 26, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'מתקרב: תדר גבוה', L.x + L.w - 6, L.y + 12, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'מתרחק: תדר נמוך', L.x + 6, L.y + L.h - 12, C.muted, K.SMALL, 'left', true);
      var tc = K.clamp(t * 60, -P.tMax, P.tMax), dnow = -f * rr(P, tc) / K.C_LIGHT / 1e3, slope = (-f * rr(P, tc + 1) / K.C_LIGHT - -f * rr(P, tc - 1) / K.C_LIGHT) / 2;
      K.dot(ctx, A.X(tc / 60), A.Y(dnow), 6, C.you); hand.paint(ctx);
      out.set('תחום <b>' + H.BANDS[band].short + '</b>, גובה שיא <b>' + fmt(pk.value, 0) + '°</b> · עכשיו: הסטה של <b><bdi dir="ltr">' + H.sgn(dnow, 1) + '</bdi> קילו-הרץ</b>, משתנה ב-<b>' + fmt(Math.abs(slope), 0) + ' הרץ בשנייה</b> · ההסטה הגדולה ביותר <b><bdi dir="ltr">±' + fmt(maxD, 0) + '</bdi> קילו-הרץ</b>, השינוי המהיר ביותר <b>' + fmt(maxR, 0) + ' הרץ בשנייה</b>');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Azimuth and elevation: a dish and the two angles. */
  Campus.gloss('g-azel', function (host, api) {
    var C = api.colors, cv = api.canvas(0.55), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w * 0.27, cy = h * 0.47, r = Math.min(w * 0.2, h * 0.32), az = (40 + 60 * Math.sin(t * 0.5)), el = 35 + 20 * Math.sin(t * 0.7);
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, r, C.line, 1.5); K.text(ctx, 'צפון', cx, cy - r - 9, C.muted, K.SMALL, 'center', true);
      K.line(ctx, cx, cy, cx, cy - r, C.muted, 1, [3, 3]);
      K.arrow(ctx, cx, cy, cx + r * Math.sin(az * D2R), cy - r * Math.cos(az * D2R), C.you, 2.5);
      K.text(ctx, 'אזימוט ' + fmt(az, 0) + '°', cx, h - 8, C.you, K.SMALL, 'center', true);
      var gx = w * 0.62, gy = h * 0.8;
      K.line(ctx, gx - 10, gy, w - 10, gy, C.muted, 1.5);
      H.dish(ctx, gx + 20, gy, el, 1, C, 1, C.text);
      K.text(ctx, 'הגבהה ' + fmt(el, 0) + '°', gx + 60, gy + 14, C.c, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* Keyhole: azimuth rate through a pass that goes almost over the zenith. */
  Campus.gloss('g-keyhole', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    var pk = api.slider({ label: 'גובה שיא', min: 30, max: 89, step: 1, value: 85, unit: '°', digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, P = passOf(pk.value), k, pts = [], mx = 0, tt;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k <= 200; k++) { tt = -P.tMax + 2 * P.tMax * k / 200; mx = Math.max(mx, azRate(P, tt)); }
      var top = Math.max(10, Math.ceil(mx / 10) * 10);
      var A = H.chart(ctx, 40, 14, w - 54, h - 52, C, { x0: -7, x1: 7, y0: 0, y1: top, xt: [-6, 0, 6], yt: [0, top], fx: function (v) { return H.sgn(v, 0); } });
      K.text(ctx, 'דקות מאמצע החליפה', 40 + (w - 54) / 2, h - 8, C.muted, K.SMALL, 'center', true);
      for (k = 0; k <= 200; k++) { tt = -P.tMax + 2 * P.tMax * k / 200; pts.push([A.X(tt / 60), A.Y(azRate(P, tt))]); }
      H.curve(ctx, pts, C.you, 2);
      K.text(ctx, 'קצב אזימוט בשיא: ' + fmt(mx, 1) + '° בשנייה', 40 + (w - 54) / 2, 27, C.you, K.SMALL, 'center', true);
    });
  });
})();
