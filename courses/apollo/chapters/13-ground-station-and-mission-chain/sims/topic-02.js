/* Chapter 13, topic 2: antennas. Focusing by a dish, gain and beamwidth, radiation pattern, polarisation. Uses 00-shared.js (window.CH13). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH13, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var RAYS = 11;                    // rays drawn in t2-focus
  var FOCAL = 0.42;                 // focal length / diameter of the dish in t2-focus (a typical deep dish)
  var PATTERN_F = 8.1e9;            // Hz, X band of t2-pattern
  var DISHES = [2.4, 7.5, 13];      // m, dishes of t2-pattern: a small station, a 7.5 m reception dish, an ESTRACK-class dish [f20, f26]
  var FAR_KM = 1000;                // km, the distance at which t2-gain shows the size of the beam
  var FARADAY_1GHZ = 108;           // deg, one-way Faraday rotation at 1 GHz for a total electron content of 1e17 per m^2 (ITU-R P.531) [f27]

  /* =====================================================================================
     1. A dish focuses a plane wave from one direction: the rays meet at the focus in step
     ===================================================================================== */
  Campus.sim('t2-focus', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.52);
    var dl = api.slider({ label: 'קוטר הצלחת', min: 4, max: 40, step: 1, value: 10, unit: 'אורכי גל', digits: 0 });
    var ang = api.slider({ label: 'כיוון הגל', min: -20, max: 20, step: 0.5, value: 0, unit: '°', digits: 1 });
    var out = api.readout();
    api.note('פרוסה דו-ממדית של צלחת פרבולית. כל קרן מייצגת רצועה של הגל; האות במוקד הוא הסכום של כולן לפי המופע שבו הן מגיעות. זוויות הקרניים מצוירות בקנה מידה.');
    api.onState(function (s) { if (s.D != null) dl.set(s.D); if (s.a != null) ang.set(s.a); });
    /* power at the focus (1 on the axis) for a dish Dl wavelengths across and a wave from angle a (deg) */
    function power(Dl, a) {
      var n = 240, f = FOCAL * Dl, ux = Math.sin(a * D2R), uy = -Math.cos(a * D2R), re = 0, im = 0, k, x, y, ph;
      for (k = 0; k < n; k++) {
        x = -Dl / 2 + Dl * (k + 0.5) / n; y = x * x / (4 * f);
        ph = TAU * (ux * x + uy * y + Math.sqrt(x * x + (f - y) * (f - y)));
        re += Math.cos(ph); im += Math.sin(ph);
      }
      return (re * re + im * im) / (n * n);
    }
    function halfPower(Dl) { var lo = 0, hi = 60 / Dl, k, m; for (k = 0; k < 30; k++) { m = (lo + hi) / 2; if (power(Dl, m) > 0.5) lo = m; else hi = m; } return lo; }
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520;
      return nar ? { dx: w / 2, dy: h * 0.5, dw: w * 0.74, px: 44, py: h * 0.62, pw: w - 62, ph: h * 0.3, nar: true }
        : { dx: w * 0.3, dy: h * 0.86, dw: w * 0.42, px: w * 0.6, py: h * 0.14, pw: w * 0.36, ph: h * 0.62, nar: false };
    }
    function dirHandle(L) { var r = L.nar ? L.dw * 0.62 : L.dw * 0.95, a = ang.value * D2R; return [L.dx + r * Math.sin(a), L.dy - r * Math.cos(a)]; }
    var hand = api.grab(cv, [{ r: 22, at: function () { return dirHandle(lay()); },
      set: function (x, y) { var L = lay(), a = Math.atan2(x - L.dx, L.dy - y) * R2D; ang.set(Math.round(K.clamp(a, -20, 20) * 2) / 2); } }], { hint: 'גררו את החץ כדי לשנות את כיוון הגל' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), Dl = dl.value, a = ang.value * D2R, s = L.dw / Dl, f = FOCAL * Dl, k, x, y;
      var Fx = L.dx, Fy = L.dy - f * s, ux = Math.sin(a), uy = Math.cos(a);   // screen: y down; the wave travels down and sideways
      ctx.clearRect(0, 0, w, h);
      /* the dish */
      var pts = [];
      for (k = 0; k <= 60; k++) { x = -Dl / 2 + Dl * k / 60; pts.push([L.dx + x * s, L.dy - x * x / (4 * f) * s]); }
      H.curve(ctx, pts, C.text, 4);
      K.dot(ctx, Fx, Fy, 5, C.c); K.tag(ctx, 'מוקד', Fx + 12, Fy - 2, C.c, K.SMALL, 'left', true);
      K.line(ctx, L.dx, L.dy + 8, Fx, Fy, C.muted + '66', 1, [3, 4]);
      /* the rays: in along the wave direction, out by reflection */
      var top = L.nar ? 14 : 10, miss = 0;
      for (k = 0; k < RAYS; k++) {
        x = -Dl / 2 + Dl * (k + 0.5) / RAYS; y = x * x / (4 * f);
        var Px = L.dx + x * s, Py = L.dy - y * s, t0 = (Py - top) / uy, Sx = Px - ux * t0, Sy = top;
        K.line(ctx, Sx, Sy, Px, Py, C.a + 'aa', 1.4);
        var m = x / (2 * f), nx = -m / Math.sqrt(1 + m * m), ny = 1 / Math.sqrt(1 + m * m);       // normal in dish units (y up)
        var dx = ux, dy = -uy, dot = dx * nx + dy * ny, rx = dx - 2 * dot * nx, ry = dy - 2 * dot * ny;  // reflected direction (y up)
        var len = (f - y + f * 0.35) * s / Math.max(0.2, ry), Ex = Px + rx * len, Ey = Py - ry * len;
        var dist = Math.abs((Fx - Px) * (-ry) - (Fy - Py) * rx) / s;        // distance of the reflected ray from the focus, in wavelengths
        if (dist > 0.25) miss++;
        K.line(ctx, Px, Py, Ex, Ey, dist <= 0.25 ? C.c + 'cc' : C.b + 'cc', 1.4);
      }
      /* wavefronts */
      for (k = 1; k <= 3; k++) {
        var cy0 = top + k * (Fy - top) * 0.22, half = L.dw * 0.62, cx0 = L.dx - ux * (L.dy - cy0) / Math.max(uy, 0.3) * 0;
        K.line(ctx, cx0 - half * uy, cy0 - half * ux, cx0 + half * uy, cy0 + half * ux, C.a + '55', 1.2, [6, 5]);
      }
      var hp = dirHandle(L); K.arrow(ctx, hp[0], hp[1], hp[0] - ux * 40, hp[1] + uy * 40, C.you, 3);
      hand.paint(ctx);
      /* the received power against direction */
      var A = H.chart(ctx, L.px, L.py, L.pw, L.ph, C, { x0: -20, x1: 20, y0: -30, y1: 0, xt: [-20, -10, 0, 10, 20], yt: [-30, -20, -10, 0], fx: function (v) { return v + '°'; }, fy: function (v) { return String(v); } });
      var cur = [], n;
      for (n = 0; n <= 200; n++) { var aa = -20 + 40 * n / 200; cur.push(K.point(A.X(aa), A.Y(H.db(power(Dl, aa))), L.py, L.py + L.ph)); }
      ctx.save(); ctx.beginPath(); ctx.rect(L.px, L.py, L.pw, L.ph); ctx.clip(); H.curve(ctx, cur, C.c, 2); ctx.restore();
      var pw = power(Dl, ang.value), pd = H.db(pw);
      K.dot(ctx, A.X(ang.value), A.Y(Math.max(-30, pd)), 6, C.you);
      K.text(ctx, 'האות במוקד, דציבל', L.px + L.pw, L.py - 12, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'כיוון הגל', L.px + L.pw / 2, L.py + L.ph + 26, C.muted, K.SMALL, 'center', true);
      out.set('גל מ-<b>' + fmt(ang.value, 1) + '°</b> · האות במוקד: <b>' + fmt(pw * 100, pw < 0.1 ? 1 : 0) + '%</b> מהמרבי (<b><bdi dir="ltr">' + H.sgn(pd, 1) + '</bdi> דציבל</b>) · ' +
        (miss === 0 ? 'כל הקרניים <span class="c-c">נפגשות במוקד</span>' : '<span class="c-b">' + miss + ' מתוך ' + RAYS + '</span> קרניים מחטיאות את המוקד') +
        ' · רוחב האלומה בקוטר הזה: כ-<b>' + fmt(2 * halfPower(Dl), 1) + '°</b>');
    });
  });

  /* =====================================================================================
     2. Gain and beamwidth from diameter and frequency
     ===================================================================================== */
  Campus.sim('t2-gain', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.5), band = 'X';
    var ch = api.choice({ label: 'תחום תדר', value: 'X', options: ['UHF', 'S', 'X', 'Ka'].map(function (b) { return { value: b, label: b }; }), onChange: function (v) { band = v; } });
    var dd = api.slider({ label: 'קוטר הצלחת', min: 0.5, max: 70, step: 0.1, log: true, value: 7.5, unit: 'מטר', format: function (v) { return v < 10 ? fmt(v, 1) : fmt(v, 0); } });
    var out = api.readout();
    api.note('נצילות של 60% ורוחב אלומה של 70λ/D, כמו בטקסט. האלומה מצוירת בזווית האמיתית שלה. העיגול בצד מראה כמה רחבה היא במרחק 1,000 ק"מ, בסולם לוגריתמי; גודל הצלחת מצויר גם הוא בסולם לוגריתמי.');
    api.onState(function (s) { if (s.band != null) ch.set(s.band); if (s.D != null) dd.set(s.D); });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 520;
      return { gx: nar ? w * 0.36 : w * 0.36, gy: h - (nar ? 46 : 40), maxW: nar ? w * 0.6 : w * 0.56, bx: nar ? w * 0.8 : w * 0.82, by: nar ? h * 0.6 : h * 0.55, br: nar ? w * 0.14 : Math.min(w * 0.14, h * 0.32), nar: nar };
    }
    function widthOf(L, D) { return 24 + (L.maxW - 24) * Math.log(D / 0.5) / Math.log(140); }
    var hand = api.grab(cv, [{ r: 22, at: function () { var L = lay(), wd = widthOf(L, dd.value); return [L.gx + wd / 2, L.gy - 14 - wd * 0.12]; },
      set: function (x) { var L = lay(), wd = K.clamp((x - L.gx) * 2, 24, L.maxW); dd.set(Math.round(0.5 * Math.exp((wd - 24) / (L.maxW - 24) * Math.log(140)) * 10) / 10); } }], { hint: 'גררו את שפת הצלחת' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), D = dd.value, f = H.BANDS[band].f, G = H.gainDb(D, f), bw = H.bw3(D, f), wd = widthOf(L, D), k;
      ctx.clearRect(0, 0, w, h);
      /* the beam: true angle, out to the top of the canvas */
      var half = Math.min(bw, 170) / 2 * D2R, top = 8, len = L.gy - top;
      var ry = L.gy - 14 - wd * 0.12; len = ry - top;
      ctx.save(); ctx.fillStyle = C.b + '33'; ctx.strokeStyle = C.b; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L.gx, ry);
      if (half < Math.PI / 2 - 0.05) { var sp = Math.tan(half) * len; ctx.lineTo(L.gx - Math.max(0.6, sp), top); ctx.lineTo(L.gx + Math.max(0.6, sp), top); }
      else { ctx.lineTo(0, ry); ctx.lineTo(0, top); ctx.lineTo(w, top); ctx.lineTo(w, ry); }
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      /* the dish, its size on a log scale */
      var pts = [];
      for (k = 0; k <= 40; k++) { var xx = -0.5 + k / 40; pts.push([L.gx + xx * wd, L.gy - 14 - xx * xx * wd * 0.48]); }
      H.curve(ctx, pts, C.text, 4);
      K.line(ctx, L.gx, L.gy - 12, L.gx, L.gy + 2, C.muted, 3);
      K.text(ctx, fmt(D, D < 10 ? 1 : 0) + ' מטר', L.gx, L.gy + 16, C.text, K.LABEL, 'center', true);
      /* the beam at 1,000 km */
      var fk = 2 * FAR_KM * Math.tan(Math.min(bw, 170) / 2 * D2R), rr = L.br * K.clamp(Math.log(1 + fk) / Math.log(1 + 12000), 0.02, 1);
      K.ring(ctx, L.bx, L.by, L.br, C.line, 1, [3, 4]);
      K.dot(ctx, L.bx, L.by, Math.max(1.5, rr), C.b + '88');
      if (L.nar) { K.text(ctx, 'רוחב האלומה', L.bx, L.by - L.br - 28, C.muted, K.SMALL, 'center', true); K.text(ctx, 'ב-1,000 ק"מ', L.bx, L.by - L.br - 13, C.muted, K.SMALL, 'center', true); }
      else K.text(ctx, 'רוחב האלומה במרחק 1,000 ק"מ', L.bx, L.by - L.br - 14, C.muted, K.SMALL, 'center', true);
      K.text(ctx, fk >= 1 ? fmt(fk, fk < 10 ? 1 : 0) + ' ק"מ' : fmt(fk * 1000, 0) + ' מטר', L.bx, L.by + L.br + 14, C.b, K.LABEL, 'center', true);
      hand.paint(ctx);
      out.set('תחום <b>' + H.BANDS[band].short + '</b>, אורך גל <b>' + fmt(H.lamOf(f) * 100, H.lamOf(f) < 0.1 ? 1 : 0) + ' ס"מ</b>: הצלחת היא <b>' + fmt(D / H.lamOf(f), 0) + '</b> אורכי גל · שבח <b>' +
        fmt(G, 1) + ' dBi</b>, ריכוז פי <b>' + (G > 30 ? fmt(Math.pow(10, G / 10) / 1000, 0) + ' אלף' : fmt(Math.pow(10, G / 10), 0)) + '</b> · רוחב אלומה <b>' + (bw >= 1 ? fmt(Math.min(bw, 180), 1) : fmt(bw, bw < 0.1 ? 3 : 2)) + '°</b>');
    });
  });

  /* =====================================================================================
     3. Radiation pattern in dB: main lobe, side lobes, and what tapering the illumination buys
     ===================================================================================== */
  Campus.sim('t2-pattern', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5), dish = 7.5, cur = 1.2;
    var ch = api.choice({ label: 'צלחת בתחום X', value: 7.5, options: DISHES.map(function (d) { return { value: d, label: fmt(d, d % 1 ? 1 : 0) + ' מטר' }; }), onChange: function (v) { dish = v; } });
    var tp = api.slider({ label: 'החלשה בשוליים', min: 0, max: 1, step: 0.05, value: 0, format: function (v) { return fmt(v * 100, 0) + '%'; } });
    var env = api.toggle({ label: 'מעטפת ITU', value: false });
    var out = api.readout();
    api.note('צלחת עגולה בתדר 8.1 ג\'יגה-הרץ. "החלשה בשוליים" היא כמה פחות הספק המזין שולח לשולי הצלחת לעומת המרכז. השבח כולל רק את נצילות ההארה; הפסדים אחרים יורידו אותו עוד.');
    api.onState(function (s) { if (s.dish != null) ch.set(s.dish); if (s.taper != null) tp.set(s.taper); if (s.env != null) env.set(s.env); if (s.cur != null) cur = s.cur; });
    api.keeps(function () { return cur; }, function (v) { cur = v; });
    function lay() { var w = cv.w, h = cv.h, nar = w < 520; return { x: nar ? 40 : 56, y: 22, w: w - (nar ? 54 : 80), h: h - (nar ? 62 : 58) }; }
    function gainAt(th) { var Dl = dish / H.lamOf(PATTERN_F), g0 = H.db(H.taperEff(tp.value) * Math.pow(Math.PI * Dl, 2)); return g0 + H.db(H.pattern(th * D2R, Dl, tp.value)); }
    var X0 = 0, X1 = 3, Y0 = -10, Y1 = 70;
    var hand = api.grab(cv, [{ r: 20, at: function () { var L = lay(); return [L.x + cur / X1 * L.w, L.y + L.h - (Math.max(Y0, gainAt(cur)) - Y0) / (Y1 - Y0) * L.h]; },
      set: function (x, y) { var L = lay(); cur = Math.round(api.nearest(function (t) { return [L.x + t / X1 * L.w, L.y + L.h - (Math.max(Y0, gainAt(t)) - Y0) / (Y1 - Y0) * L.h]; }, X0, X1, 300, x, y) * 1000) / 1000; } }], { hint: 'גררו את הנקודה לאורך העקום' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), Dl = dish / H.lamOf(PATTERN_F), n, th;
      ctx.clearRect(0, 0, w, h);
      var A = H.chart(ctx, L.x, L.y, L.w, L.h, C, { x0: X0, x1: X1, y0: Y0, y1: Y1, xt: [0, 0.5, 1, 1.5, 2, 2.5, 3], yt: [0, 20, 40, 60], fx: function (v) { return v + '°'; } });
      var pts = [];
      for (n = 0; n <= 900; n++) { th = X1 * n / 900; pts.push(K.point(A.X(th), A.Y(gainAt(th)), L.y, L.y + L.h)); }
      var fill = pts.slice(); fill.push([A.X(X1), A.Y(Y0)]); fill.push([A.X(0), A.Y(Y0)]);
      H.fill(ctx, fill, C.a + '22'); H.curve(ctx, pts, C.a, 1.8);
      var g0 = gainAt(0), half = 0, lo = 0, hi = 30 / Dl * R2D;          // half-power half-angle by bisection
      for (n = 0; n < 40; n++) { var mid = (lo + hi) / 2; if (gainAt(mid) > g0 - 3) lo = mid; else hi = mid; } half = lo;
      K.line(ctx, A.X(half), A.Y(g0 - 3), A.X(half), A.Y(Y0), C.c, 1.4, [4, 3]);
      K.line(ctx, A.X(0), A.Y(g0 - 3), A.X(half), A.Y(g0 - 3), C.c, 1.4, [4, 3]);
      /* first side lobe: first local maximum after the first null */
      var prev = g0, down = true, sl = null;
      for (n = 1; n < 6000 && sl == null; n++) { th = n * 0.0005; var g = gainAt(th); if (down && g > prev) down = false; else if (!down && g < prev) sl = { th: th - 0.0005, g: prev }; prev = g; }
      if (sl && sl.th < X1) { K.dot(ctx, A.X(sl.th), A.Y(sl.g), 4, C.b); K.tag(ctx, 'אונת צד ראשונה', A.X(sl.th) + 10, A.Y(sl.g) - 16, C.b, K.SMALL, 'left', true); }
      if (env.value) {
        var ep = [];
        for (n = 0; n <= 60; n++) { th = 1 + (X1 - 1) * n / 60; ep.push([A.X(th), A.Y(29 - 25 * Math.log(th) / Math.LN10)]); }
        H.curve(ctx, ep, C.d, 2, [6, 4]);
        /* its words stand over the end of the line, clear of the line, of the lobes that rise over it and of the name of the first of them */
        var wx = A.X(X1) - 96, wy = A.Y(29 - 25 * Math.log(X1 * (wx - A.X(0)) / (A.X(X1) - A.X(0))) / Math.LN10);
        pts.forEach(function (q) { if (q && q[0] > wx) wy = Math.min(wy, q[1]); });
        if (sl && sl.th < X1 && A.X(sl.th) + 100 > wx) wy = Math.min(wy, A.Y(sl.g) - 24);
        K.tag(ctx, '29 − 25 log θ', A.X(X1) - 4, wy - 13, C.d, K.SMALL, 'right');
      }
      K.tag(ctx, 'אונה ראשית', A.X(Math.min(half * 1.2, X1 * 0.4)) + 6, A.Y(g0) + 4, C.a, K.SMALL, 'left', true);
      K.text(ctx, 'שבח, dBi', L.x - 4, L.y - 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'זווית מהציר', L.x + L.w / 2, L.y + L.h + 26, C.muted, K.SMALL, 'center', true);
      var gc = gainAt(cur);
      K.dot(ctx, A.X(cur), A.Y(Math.max(Y0, gc)), 5, C.you); hand.paint(ctx);
      var over = false;
      if (env.value) for (n = 0; n <= 400; n++) { th = 1 + (X1 - 1) * n / 400; if (gainAt(th) > 29 - 25 * Math.log(th) / Math.LN10 + 0.05) { over = true; break; } }
      out.set('שבח בשיא <b>' + fmt(g0, 1) + ' dBi</b>, נצילות הארה <b>' + fmt(H.taperEff(tp.value) * 100, 0) + '%</b> · <span class="c-c">רוחב אלומה</span> <b>' + fmt(2 * half, 2) + '°</b>' +
        (sl ? ' · <span class="c-b">אונת צד ראשונה</span> <b>' + fmt(g0 - sl.g, 1) + ' דציבל</b> מתחת לשיא' : '') +
        ' · בזווית <b>' + fmt(cur, 2) + '°</b>: <b>' + fmt(gc, 1) + ' dBi</b>' + (env.value ? (over ? ' · <span class="c-d">חורג מהמעטפת</span>' : ' · <span class="c-c">בתוך המעטפת</span>') : ''));
    });
  });

  /* =====================================================================================
     4. Polarisation: the direction the field swings, the receiving antenna, and Faraday rotation
     ===================================================================================== */
  Campus.sim('t2-pol', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.46), wave = 'lin', ant = 'lin', band = 'S', phi = 0, t = 0;
    var cw = api.choice({ label: 'הלוויין משדר', value: 'lin', options: [{ value: 'lin', label: 'ליניארי' }, { value: 'rhcp', label: 'מעגלי ימני' }], onChange: function (v) { wave = v; } });
    var ca = api.choice({ label: 'אנטנת הקליטה', value: 'lin', options: [{ value: 'lin', label: 'ליניארית' }, { value: 'rhcp', label: 'מעגלית ימנית' }, { value: 'lhcp', label: 'מעגלית שמאלית' }], onChange: function (v) { ant = v; } });
    var cb = api.choice({ label: 'תדר', value: 'S', options: ['UHF', 'S', 'X'].map(function (b) { return { value: b, label: b }; }), onChange: function (v) { band = v; } });
    var tec = api.toggle({ label: 'יונוספרה', value: true });
    var out = api.readout();
    api.note('הלוויין משדר בקיטוב אנכי (או מעגלי ימני). סיבוב פאראדיי מחושב לתכולת אלקטרונים גבוהה, 10¹⁷ אלקטרונים למ"ר (ITU-R P.531): 108° ב-1 ג\'יגה-הרץ, ביחס הפוך לריבוע התדר. בפועל התכולה משתנה בין יום ללילה ולפי פעילות השמש.');
    api.onState(function (s) { if (s.wave != null) cw.set(s.wave); if (s.ant != null) ca.set(s.ant); if (s.band != null) cb.set(s.band); if (s.phi != null) phi = s.phi; if (s.tec != null) tec.set(s.tec); });
    api.keeps(function () { return phi; }, function (v) { phi = v; });
    api.loop(function (dt) { t += dt; api.redraw(); });
    function lay() { var w = cv.w, h = cv.h, nar = w < 520; var r = nar ? Math.min(w * 0.3, h * 0.26) : Math.min(w * 0.17, h * 0.34); return { ax: nar ? w / 2 : w * 0.3, ay: nar ? Math.max(h * 0.42, r * 1.1 + 48) : h * 0.54, r: r, nar: nar }; }
    var hand = api.grab(cv, [{ r: 22, off: function () { return ant !== 'lin'; }, at: function () { var L = lay(); return [L.ax + L.r * 1.1 * Math.sin(phi * D2R), L.ay - L.r * 1.1 * Math.cos(phi * D2R)]; },
      set: function (x, y) { var L = lay(), a = Math.atan2(x - L.ax, L.ay - y) * R2D; if (a > 90) a -= 180; if (a < -90) a += 180; phi = Math.round(a); } }], { hint: 'גררו את קצה האנטנה כדי לסובב אותה' });
    function faraday() { if (!tec.value) return 0; var g = H.BANDS[band].f / 1e9; return FARADAY_1GHZ / (g * g); }
    function loss() {
      var rot = faraday();
      if (wave === 'lin' && ant === 'lin') { var c = Math.cos((rot - phi) * D2R); return c * c; }
      if (wave === 'lin') return 0.5;
      if (ant === 'lin') return 0.5;
      return ant === 'rhcp' ? 1 : 0;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), rot = faraday(), k;
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, L.ax, L.ay, L.r, C.line, 1, [3, 4]);
      K.text(ctx, 'מבט אל הלוויין: לאן השדה החשמלי מתנודד', L.ax, 12, C.muted, K.SMALL, 'center', true);
      /* the field of the arriving wave */
      var trace = [];
      if (wave === 'lin') {
        var a = rot * D2R, amp = Math.sin(t * 4);
        K.line(ctx, L.ax - L.r * Math.sin(a), L.ay + L.r * Math.cos(a), L.ax + L.r * Math.sin(a), L.ay - L.r * Math.cos(a), C.a + '55', 2, [4, 4]);
        K.arrow(ctx, L.ax, L.ay, L.ax + L.r * amp * Math.sin(a), L.ay - L.r * amp * Math.cos(a), C.a, 3);
      } else {
        for (k = 0; k <= 40; k++) trace.push([L.ax + L.r * Math.cos(TAU * k / 40), L.ay + L.r * Math.sin(TAU * k / 40)]);
        H.curve(ctx, trace, C.a + '55', 2, [4, 4]);
        K.arrow(ctx, L.ax, L.ay, L.ax + L.r * Math.cos(-t * 4), L.ay + L.r * Math.sin(-t * 4), C.a, 3);
      }
      /* the receiving antenna */
      if (ant === 'lin') {
        var p = phi * D2R;
        K.line(ctx, L.ax - L.r * 1.1 * Math.sin(p), L.ay + L.r * 1.1 * Math.cos(p), L.ax + L.r * 1.1 * Math.sin(p), L.ay - L.r * 1.1 * Math.cos(p), C.you, 5);
      } else {
        for (k = 0; k < 3; k++) K.ring(ctx, L.ax, L.ay, L.r * (0.35 + 0.15 * k), C.you + (k === 1 ? 'cc' : '66'), 3);
        K.text(ctx, ant === 'rhcp' ? '↻' : '↺', L.ax, L.ay, C.you, '600 26px sans-serif');
      }
      hand.paint(ctx);
      /* the bar of received power */
      var g = loss(), bx = L.nar ? 40 : w * 0.62, by = L.nar ? h * 0.78 : h * 0.3, bw = L.nar ? w - 80 : w * 0.32, bh = 24;
      H.box(ctx, bx, by, bw, bh, 'rgba(255,255,255,0.05)', C.line);
      ctx.save(); ctx.fillStyle = g > 0.7 ? C.c : g > 0.3 ? C.b : C.d; ctx.fillRect(bx + bw * (1 - g), by, bw * g, bh); ctx.restore();
      K.text(ctx, 'ההספק שנקלט', bx + bw, by - 14, C.muted, K.SMALL, 'right', true);
      K.text(ctx, fmt(g * 100, 0) + '%', bx + bw / 2, by + bh + 16, C.text, K.LABEL, 'center');
      if (!L.nar) K.text(ctx, 'סיבוב פאראדיי בתדר הזה: ' + (rot > 360 ? fmt(rot / 360, 1) + ' סיבובים' : fmt(rot, rot < 10 ? 1 : 0) + '°'), bx + bw, by + bh + 46, C.muted, K.SMALL, 'right', true);
      var ld = g > 0.001 ? '<bdi dir="ltr">' + H.sgn(H.db(g), 1) + '</bdi> דציבל' : 'כמעט אפס';
      out.set('סיבוב פאראדיי: <b>' + (rot > 360 ? fmt(rot, 0) + '°, ' + fmt(rot / 360, 1) + ' סיבובים' : fmt(rot, rot < 10 ? 1 : 0) + '°') + '</b>' + (ant === 'lin' && wave === 'lin' ? ' · זווית האנטנה <b>' + fmt(phi, 0) + '°</b>' : '') +
        ' · נקלט <b>' + fmt(g * 100, 0) + '%</b> (<b>' + ld + '</b>)' + (wave === 'rhcp' && ant === 'lhcp' ? ' · כיוון סיבוב הפוך: האנטנה דוחה את הגל' : ''));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Feed and reflector: parallel rays meet at the focus, where the feed sits. */
  Campus.gloss('g-dish', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, by = h - 16, D = w * 0.7, f = D * 0.38, k, pts = [];
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k <= 40; k++) { var x = -D / 2 + D * k / 40; pts.push([cx + x, by - x * x / (4 * f)]); }
      H.curve(ctx, pts, C.text, 4);
      for (k = 0; k < 7; k++) {
        var xx = -D / 2 + D * (k + 0.5) / 7, py = by - xx * xx / (4 * f), u = (t * 0.6) % 1;
        K.line(ctx, cx + xx, 8, cx + xx, py, C.a + '88', 1.2);
        K.line(ctx, cx + xx, py, cx, by - f, C.c + '88', 1.2);
        if (u < 0.5) K.dot(ctx, cx + xx, 8 + (py - 8) * u * 2, 2.5, C.a); else K.dot(ctx, cx + xx + (-xx) * (u - 0.5) * 2, py + (by - f - py) * (u - 0.5) * 2, 2.5, C.c);
      }
      K.dot(ctx, cx, by - f, 6, C.b);
      K.tag(ctx, 'מזין', cx + 10, by - f - 14, C.b, K.SMALL, 'left', true);
      K.tag(ctx, 'מחזיר', cx + D / 2 - 4, by - D * D / 16 / f - 4, C.text, K.SMALL, 'right', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* Gain: the same power spread to all sides, or squeezed into a beam. */
  Campus.gloss('g-gain', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    var dl = api.slider({ label: 'קוטר', min: 2, max: 20, step: 1, value: 6, unit: 'אורכי גל', digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w * 0.22, cy = h / 2, r0 = Math.min(h * 0.22, w * 0.1), k, pts = [];
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, r0, C.muted, 2); K.dot(ctx, cx, cy, 4, C.text);
      K.text(ctx, 'לכל הכיוונים', cx, h - 12, C.muted, K.SMALL, 'center', true);
      var Gl = Math.pow(Math.PI * dl.value, 2), R = (w * 0.5) * Math.sqrt(Gl) / (Math.PI * 20) + r0, x0 = w * 0.44;
      for (k = 0; k <= 360; k++) { var a = -Math.PI / 2 + Math.PI * k / 360, p = H.pattern(a, dl.value, 0.5), r = R * Math.sqrt(p); pts.push([x0 + r * Math.cos(a), cy + r * Math.sin(a)]); }
      pts.push([x0, cy]); H.fill(ctx, pts, C.b + '33'); pts.pop(); H.curve(ctx, pts, C.b, 1.8);
      K.dot(ctx, x0, cy, 4, C.text);
      K.text(ctx, 'שבח: פי ' + fmt(Gl * 0.6, 0) + ' לכיוון אחד', x0 + 6, 14, C.b, K.SMALL, 'left', true);
    });
  });
  /* Radiation pattern: main lobe and side lobes on a dB scale. */
  Campus.gloss('g-pattern', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, n, pts = [];
      ctx.clearRect(0, 0, w, h);
      var A = H.chart(ctx, 34, 12, w - 46, h - 40, C, { x0: -6, x1: 6, y0: -40, y1: 0, xt: [-6, -3, 0, 3, 6], yt: [-40, -20, 0], fx: function (v) { return v === 0 ? '0' : v + 'λ/D'; } });
      for (n = 0; n <= 600; n++) { var u = -6 + 12 * n / 600; pts.push([A.X(u), A.Y(Math.max(-40, H.db(H.pattern(Math.asin(K.clamp(u / 20, -1, 1)), 20, 0))))]); }
      H.curve(ctx, pts, C.a, 1.8);
      K.tag(ctx, 'אונה ראשית', A.X(0), A.Y(-8), C.a, K.SMALL, 'center', true);
      K.tag(ctx, 'אונות צד', A.X(3.4), A.Y(-12), C.b, K.SMALL, 'center', true);
    });
  });
  /* Polarisation: linear and circular, side by side. */
  Campus.gloss('g-pol', function (host, api) {
    var C = api.colors, cv = api.canvas(0.45), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, r = Math.min(w * 0.18, h * 0.32), y = h * 0.48, x1 = w * 0.73, x2 = w * 0.27, s = Math.sin(t * 3);
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, x1, y, r, C.line, 1, [3, 4]); K.ring(ctx, x2, y, r, C.line, 1, [3, 4]);
      K.line(ctx, x1, y - r, x1, y + r, C.a + '44', 2, [4, 4]);
      K.arrow(ctx, x1, y, x1, y - r * s, C.a, 3);
      K.arrow(ctx, x2, y, x2 + r * Math.cos(-t * 3), y + r * Math.sin(-t * 3), C.b, 3);
      K.text(ctx, 'ליניארי', x1, h - 12, C.a, K.SMALL, 'center', true);
      K.text(ctx, 'מעגלי', x2, h - 12, C.b, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
