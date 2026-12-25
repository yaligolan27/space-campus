/* Chapter 11, topic 5: locating a transmitter. A time difference leaves a hyperbola; three receivers and their error regions;
   the Doppler curve of one low satellite passing a distress beacon; frequency differences between two moving receivers. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH11, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  var CKM = H.C * 1e-9;          // km of path per microsecond (0.2998)
  var CKMS = H.C / 1000;         // km/s

  /* Fits a model rectangle (km) into a box of the canvas; y grows downwards. */
  function fitBox(x, y, w, h, W, Hh) {
    var s = Math.min(w / W, h / Hh), ox = x + (w - W * s) / 2, oy = y + (h - Hh * s) / 2;
    return { s: s, ox: ox, oy: oy, W: W, Hh: Hh, X: function (v) { return ox + v * s; }, Y: function (v) { return oy + v * s; },
      XI: function (px) { return (px - ox) / s; }, YI: function (py) { return (py - oy) / s; } };
  }
  function area(ctx, F, C) {
    ctx.save(); ctx.fillStyle = C.a + '0a'; ctx.fillRect(F.X(0), F.Y(0), F.W * F.s, F.Hh * F.s);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(F.X(0) + 0.5, F.Y(0) + 0.5, F.W * F.s, F.Hh * F.s); ctx.restore();
  }
  function clipArea(ctx, F) { ctx.save(); ctx.beginPath(); ctx.rect(F.X(0), F.Y(0), F.W * F.s, F.Hh * F.s); ctx.clip(); }
  function toPx(F, pts) { return pts ? pts.map(function (p) { return [F.X(p[0]), F.Y(p[1])]; }) : null; }
  /* The transmitter: a gold dot with two arcs of waves. */
  function beacon(ctx, x, y, C, s) {
    s = s || 1;
    K.dot(ctx, x, y, 4.5 * s, C.you);
    ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 1.6 * s; ctx.lineCap = 'round';
    [8, 13].forEach(function (r) { ctx.beginPath(); ctx.arc(x, y, r * s, -0.7, 0.7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r * s, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke(); });
    ctx.restore();
  }
  /* A receiver: a mast with its letter beside it. */
  function receiver(ctx, x, y, color, name, nar) { H.mast(ctx, x, y, color, nar ? 0.85 : 1); K.text(ctx, name, x + 13, y - 10, color, K.LABEL); }
  function mover(F, obj, key, color, lim, after) {
    return { color: color, r: 18, at: function () { var f = F(); return [f.X(obj[key][0]), f.Y(obj[key][1])]; },
      set: function (x, y) { var f = F(); obj[key] = [K.clamp(f.XI(x), lim, f.W - lim), K.clamp(f.YI(y), lim, f.Hh - lim)]; if (after) after(); } };
  }

  /* =====================================================================================
     1. Two receivers: the moment of transmission is unknown, so only the difference counts. A constant difference is a hyperbola.
     ===================================================================================== */
  Campus.sim('t5-hyper', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.68 : 0.56), O = { A: [36, 40], B: [84, 40], P: [72, 18] }, lock = false, W = 120, Hh = 74;
    function dOf(P) { return H.dist(P, O.A) - H.dist(P, O.B); }
    var dt = api.slider({ label: 'הפרש זמני ההגעה (A פחות B)', min: -150, max: 150, step: 1, value: Math.round(dOf(O.P) / CKM), unit: 'מיקרו-שניות', digits: 0,
      onInput: function (v) {
        if (lock) return;
        var pts = H.hyper(O.A, O.B, v * CKM, 220, 600); if (!pts) return;
        var best = null, bd = 1e9;
        pts.forEach(function (p) { if (p[0] < 2 || p[0] > W - 2 || p[1] < 2 || p[1] > Hh - 2) return; var d = H.dist(p, O.P); if (d < bd) { bd = d; best = p; } });
        if (best) O.P = best.slice();
      } });
    var out = api.readout();
    api.note('מישור, והאות נע במהירות האור בלי עיכובים. המקלטים יודעים רק מתי האות הגיע לכל אחד מהם, לא מתי יצא. העקומות האפורות: הפרשים של 40, 80 ו-120 מיקרו-שניות לכל צד.');
    api.onState(function (s) { if (s.P) { O.P = s.P.slice(); sync(); } if (s.dt != null) dt.set(s.dt); });
    api.keeps(function () { return O; }, function (v) { Object.assign(O, v); });
    function sync() { lock = true; dt.set(K.clamp(Math.round(dOf(O.P) / CKM), -150, 150)); lock = false; }
    var F = null;
    function lay() { F = fitBox(8, 8, cv.w - 16, cv.h - 16, W, Hh); return F; }
    function getF() { return F || lay(); }
    var hand = api.grab(cv, [mover(getF, O, 'P', C.you, 2, sync), mover(getF, O, 'A', C.a, 4, sync), mover(getF, O, 'B', C.b, 4, sync)], { hint: 'גררו את המשדר או את המקלטים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, f = lay(), k;
      ctx.clearRect(0, 0, w, h);
      area(ctx, f, C);
      clipArea(ctx, f);
      for (k = -120; k <= 120; k += 40) H.curve(ctx, toPx(f, H.hyper(O.A, O.B, k * CKM, 220, 300)), 'rgba(255,255,255,0.16)', 1.2, [4, 4]);
      var d = dt.value * CKM, cur = toPx(f, H.hyper(O.A, O.B, d, 220, 500));
      H.curve(ctx, cur, C.you, 2.6);
      ctx.restore();
      var P = O.P, px = f.X(P[0]), py = f.Y(P[1]);
      [['A', C.a], ['B', C.b]].forEach(function (r) {
        var q = O[r[0]], qx = f.X(q[0]), qy = f.Y(q[1]);
        K.line(ctx, px, py, qx, qy, r[1] + '99', 1.4, [4, 4]);
        var by = Math.hypot(px - qx, py - qy) < 86;      /* the transmitter is at the receiver: the distance stands under it */
        K.tag(ctx, fmt(H.dist(P, q), 1) + ' ק"מ', by ? qx : qx + (px - qx) * 0.56, by ? qy + (py > qy ? -26 : 30) : qy + (py - qy) * 0.56, r[1], K.NUMS, 'center');
      });
      receiver(ctx, f.X(O.A[0]), f.Y(O.A[1]), C.a, 'A', nar); receiver(ctx, f.X(O.B[0]), f.Y(O.B[1]), C.b, 'B', nar);
      beacon(ctx, px, py, C, nar ? 0.85 : 1);
      hand.paint(ctx);
      var v = dt.value, near = v > 0 ? 'B' : 'A', far = v > 0 ? 'A' : 'B', cn = v > 0 ? 'b' : 'a', cf = v > 0 ? 'a' : 'b';
      if (Math.abs(v) < 1) out.set('האות הגיע לשני המקלטים כמעט יחד: המשדר במרחק שווה משניהם, על <b>האנך האמצעי</b> בין A ל-B. גם זו עקומה של הפרש קבוע, הפרש אפס.');
      else out.set('האות הגיע ל-<span class=\'c-' + cn + '\'>' + near + '</span> לפני <span class=\'c-' + cf + '\'>' + far + '</span> ב-<b>' + Math.abs(v) + ' מיקרו-שניות</b>: המשדר קרוב יותר ל-' + near + ' ב-<b>' + fmt(Math.abs(v) * CKM, 1) + ' ק"מ</b>. ' +
        'כל נקודה על העקומה המודגשת נותנת בדיוק אותו הפרש, והיא מתעקלת סביב המקלט הקרוב: <b>היפרבולה</b>.');
    });
  });

  /* =====================================================================================
     2. Three receivers: two differences, two hyperbolas. A timing error turns each into a band; the overlap is the error region.
     ===================================================================================== */
  Campus.sim('t5-three', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.68 : 0.56), O = { A: [9, 19], B: [31, 20], C: [20, 5], P: [23, 13] }, W = 40, Hh = 26;
    var sg = api.slider({ label: 'שגיאה בהפרש הזמנים (±)', min: 0.1, max: 3, step: 0.1, value: 1, unit: 'מיקרו-שניות', digits: 1 });
    var out = api.readout();
    api.note('מישור. שני ההפרשים: A פחות B, ו-A פחות C. ההפרש השלישי, B פחות C, לא מוסיף מידע: הוא ההפרש בין שני הראשונים. שגיאה של מיקרו-שנייה גדולה מאוד; מערכות אמיתיות מתזמנות בעשרות ננו-שניות.');
    api.onState(function (s) { ['A', 'B', 'C', 'P'].forEach(function (k) { if (s[k]) O[k] = s[k].slice(); }); if (s.s != null) sg.set(s.s); });
    api.keeps(function () { return O; }, function (v) { Object.assign(O, v); });
    var F = null;
    function lay() { F = fitBox(8, 8, cv.w - 16, cv.h - 16, W, Hh); return F; }
    function getF() { return F || lay(); }
    var hand = api.grab(cv, [mover(getF, O, 'P', C.you, 1), mover(getF, O, 'A', C.a, 1.5), mover(getF, O, 'B', C.b, 1.5), mover(getF, O, 'C', C.c, 1.5)], { hint: 'גררו את המשדר או את המקלטים' });
    function inTri(p, a, b, c) {
      function s(p1, p2, p3) { return (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1]); }
      var d1 = s(p, a, b), d2 = s(p, b, c), d3 = s(p, c, a);
      return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
    }
    /* km2 inside both bands, counted on a net of its own, so it is the same number on every screen: a cell that may touch both of
       them is cut into small ones. (The difference of two distances changes by 2 km per km at most, and a corner is 0.71 of a cell away.) */
    function both(e, D1, D2) {
      var c = 0.5, n = K.clamp(Math.ceil(3 * c / e), 4, 24), q = c / n, sum = 0, i, j, a, b;
      function inside(x, y, m) { var p = [x, y], d = H.dist(p, O.A); return Math.abs(d - H.dist(p, O.B) - D1) <= m && Math.abs(d - H.dist(p, O.C) - D2) <= m; }
      for (j = 0; j < Hh / c; j++) for (i = 0; i < W / c; i++) if (inside((i + 0.5) * c, (j + 0.5) * c, e + 1.42 * c))
        for (b = 0; b < n; b++) for (a = 0; a < n; a++) if (inside(i * c + (a + 0.5) * q, j * c + (b + 0.5) * q, e)) sum++;
      return sum * q * q;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, f = lay(), i, j;
      ctx.clearRect(0, 0, w, h);
      area(ctx, f, C);
      var e = sg.value * CKM, D1 = H.dist(O.P, O.A) - H.dist(O.P, O.B), D2 = H.dist(O.P, O.A) - H.dist(O.P, O.C);
      /* the bands on a grid of small cells; gold where both bands overlap */
      var cell = 3, nx = Math.ceil(W * f.s / cell), ny = Math.ceil(Hh * f.s / cell), G = new Uint8Array(nx * ny);
      ctx.save();
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        var q = [(i + 0.5) * cell / f.s, (j + 0.5) * cell / f.s], da = H.dist(q, O.A);
        var in1 = Math.abs(da - H.dist(q, O.B) - D1) <= e, in2 = Math.abs(da - H.dist(q, O.C) - D2) <= e;
        if (!in1 && !in2) continue;
        if (in1 && in2) { G[j * nx + i] = 1; ctx.fillStyle = C.you + 'cc'; }
        else ctx.fillStyle = in1 ? C.b + '40' : C.c + '40';
        ctx.fillRect(f.X(0) + i * cell, f.Y(0) + j * cell, cell + 0.3, cell + 0.3);
      }
      ctx.restore();
      /* separate overlap regions (flood fill): two of them means two possible places */
      var seen = new Uint8Array(nx * ny), comps = 0, stack;
      for (j = 0; j < nx * ny; j++) if (G[j] && !seen[j]) {
        comps++; stack = [j]; seen[j] = 1;
        while (stack.length) { var c = stack.pop(), ci = c % nx, cj = (c - ci) / nx; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (o) { var a = ci + o[0], b = cj + o[1], n = b * nx + a; if (a >= 0 && a < nx && b >= 0 && b < ny && G[n] && !seen[n]) { seen[n] = 1; stack.push(n); } }); }
      }
      clipArea(ctx, f);
      H.curve(ctx, toPx(f, H.hyper(O.A, O.B, D1, 120, 400)), C.b, 1.4);
      H.curve(ctx, toPx(f, H.hyper(O.A, O.C, D2, 120, 400)), C.c, 1.4);
      ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.setLineDash([3, 4]); ctx.beginPath();
      ctx.moveTo(f.X(O.A[0]), f.Y(O.A[1])); ctx.lineTo(f.X(O.B[0]), f.Y(O.B[1])); ctx.lineTo(f.X(O.C[0]), f.Y(O.C[1])); ctx.closePath(); ctx.stroke(); ctx.restore();
      receiver(ctx, f.X(O.A[0]), f.Y(O.A[1]), C.a, 'A', nar); receiver(ctx, f.X(O.B[0]), f.Y(O.B[1]), C.b, 'B', nar); receiver(ctx, f.X(O.C[0]), f.Y(O.C[1]), C.c, 'C', nar);
      beacon(ctx, f.X(O.P[0]), f.Y(O.P[1]), C, nar ? 0.75 : 0.9);
      /* scale bar: 5 km */
      var sx = f.X(W) - 10, sy = f.Y(Hh) - 12;
      K.line(ctx, sx - 5 * f.s, sy, sx, sy, C.muted, 2); K.text(ctx, '5 ק"מ', sx - 2.5 * f.s, sy - 10, C.muted, K.NUMS, 'center', true);
      hand.paint(ctx);
      var km2 = both(e, D1, D2), inside = inTri(O.P, O.A, O.B, O.C);
      function unit(R) { var dx = O.P[0] - R[0], dy = O.P[1] - R[1], d = Math.sqrt(dx * dx + dy * dy) || 1e-6; return [dx / d, dy / d]; }
      var uA = unit(O.A), uB = unit(O.B), uC = unit(O.C), g1 = [uA[0] - uB[0], uA[1] - uB[1]], g2 = [uA[0] - uC[0], uA[1] - uC[1]];
      var cr = Math.abs(g1[0] * g2[1] - g1[1] * g2[0]), dt = g1[0] * g2[0] + g1[1] * g2[1], ang = Math.atan2(cr, Math.abs(dt)) * R2D;
      out.set('שגיאה של <b>' + fmt(sg.value, 1) + ' מיקרו-שניות</b> בהפרש הזמנים היא <b>' + H.len(e * 1000) + '</b> בהפרש המרחקים, ולכן כל היפרבולה הופכת לפס. הפסים נחתכים במשדר בזווית של <b>' + fmt(ang, 0) + '°</b>, ואזור השגיאה הוא כ-<b>' + fmt(km2, km2 < 1 ? 2 : km2 < 10 ? 1 : 0) + ' קמ"ר</b>. ' +
        (comps >= 2 ? 'שני הפסים נחתכים ב<b>שני מקומות</b>: שלושה מקלטים לבדם לא יודעים באיזה מהם המשדר. '
          : inside ? 'המשדר בתוך המשולש של המקלטים: הפסים נחתכים בזווית רחבה.' : 'המשדר מחוץ למשולש המקלטים: הפסים נחתכים בזווית חדה, ואזור השגיאה נמתח.'));
    });
  });

  /* =====================================================================================
     3. One low satellite passes a beacon: the Doppler curve. Zero crossing = closest approach; slope = distance from the track.
     ===================================================================================== */
  var PASS = { h: 850, f: 406.0e6 };
  PASS.v = Math.sqrt(K.MU / (K.RE + PASS.h));                        // km/s, about 7.43
  PASS.reach = K.RE * Math.acos(K.RE / (K.RE + PASS.h));           // km of ground range to the horizon, about 3,100
  function doppler(t, a, x) {                                        // Hz at time t (s); beacon at along-track a (km), cross-track x (km); flat ground
    var u = PASS.v * t - a, rho = Math.sqrt(u * u + x * x + PASS.h * PASS.h);
    return -PASS.f / CKMS * PASS.v * u / rho;
  }
  Campus.sim('t5-pass', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.2 : 0.72), B = { a: 600, x: 500 }, lock = false, AL = 4200, XL = 2600, TM = 540;
    var xs = api.slider({ label: 'מרחק המשואה מהעקבה', min: 0, max: 2500, step: 50, value: 500, unit: 'ק"מ', digits: 0,
      onInput: function (v) { if (!lock) B.x = (B.x < 0 ? -1 : 1) * v; } });
    var out = api.readout();
    api.note('קרקע שטוחה, לוויין בגובה 850 ק"מ שנע בקו ישר במהירות קבועה של 7.4 ק"מ בשנייה, ומשואה ב-406 מגה-הרץ. הקו המקווקו בגרף: הלוויין מתחת לאופק של המשואה ולא שומע אותה. סיבוב כדור הארץ, שמכריע בפועל בין שני הצדדים, לא מוצג.');
    api.onState(function (s) { if (s.a != null) B.a = s.a; if (s.x != null) { B.x = s.x; lock = true; xs.set(Math.abs(s.x)); lock = false; } });
    api.keeps(function () { return B; }, function (v) { B = v; });
    var L = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480, top = nar ? 0.46 : 0.55;
      L = { nar: nar, M: cv.low ? fitBox(6, 8, w * 0.52, h - 16, 2 * AL, 2 * XL) : fitBox(10, 8, w - 20, h * top - 14, 2 * AL, 2 * XL) };
      var g = cv.low ? { x0: w * 0.52 + 38, x1: w - 8, y0: 12, y1: h - 34 } : { x0: nar ? 44 : 60, x1: w - 14, y0: h * top + 12, y1: h - 28 };
      L.g = g; L.P = H.plot({ x0: g.x0, y0: g.y0, x1: g.x1, y1: g.y1, xmin: -TM, xmax: TM, ymin: -11000, ymax: 11000 });
      return L;
    }
    function MX(a) { return L.M.X(a + AL); } function MY(x) { return L.M.Y(XL - x); }
    var hand = api.grab(cv, [{ color: C.you, r: 18,
      at: function () { if (!L) lay(); return [MX(B.a), MY(B.x)]; },
      set: function (px, py) {
        if (!L) lay();
        B.a = H.step(K.clamp(L.M.XI(px) - AL, -2400, 2400), 50, -2400, 2400);
        var x = H.step(K.clamp(XL - L.M.YI(py), -2500, 2500), 50, -2500, 2500); B.x = x;
        lock = true; xs.set(Math.abs(x)); lock = false;
      } }], { hint: 'גררו את המשואה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; lay();
      var M = L.M, nar = L.nar, k, t;
      ctx.clearRect(0, 0, w, h);
      /* the map: ground track, the satellite at closest approach, the beacon and its mirror image */
      var mx0 = M.X(0), my0 = M.Y(0), mw = 2 * AL * M.s, mh = 2 * XL * M.s;
      ctx.save(); ctx.fillStyle = C.a + '0a'; ctx.fillRect(mx0, my0, mw, mh); ctx.strokeStyle = C.line; ctx.strokeRect(mx0 + 0.5, my0 + 0.5, mw, mh); ctx.restore();
      K.line(ctx, mx0, MY(0), mx0 + mw, MY(0), C.a + 'aa', 1.6, [6, 4]);
      K.text(ctx, 'עקבת הלוויין', mx0 + 6, MY(0) - 10, C.a, K.SMALL, 'left', true);
      ctx.save(); ctx.beginPath(); ctx.rect(mx0, my0, mw, mh); ctx.clip();
      K.ring(ctx, MX(B.a), MY(B.x), PASS.reach * M.s, C.you + '33', 1, [3, 4]);
      ctx.restore();
      var sx = MX(B.a);
      H.gsat(ctx, sx, MY(0), C.a, nar ? 0.65 : 0.8);
      K.arrow(ctx, sx + 18, MY(0) + 14, sx + 46, MY(0) + 14, C.a, 2);
      K.line(ctx, sx, MY(0), MX(B.a), MY(B.x), C.you + '66', 1.2, [2, 3]);
      var gx = MX(B.a), gy = MY(-B.x);
      if (Math.abs(B.x) >= 100) { K.ring(ctx, gx, gy, 9, C.text + '88', 1.5, [3, 3]); K.text(ctx, '?', gx, gy, C.text, K.SMALL); }
      beacon(ctx, MX(B.a), MY(B.x), C, nar ? 0.75 : 0.85);
      /* the Doppler curve */
      var g = L.g, P = L.P, vis = [], hid = [], seg = null;
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(g.x0 + 0.5, g.y0 + 0.5, g.x1 - g.x0, g.y1 - g.y0); ctx.restore();
      K.line(ctx, g.x0, P.Y(0), g.x1, P.Y(0), 'rgba(255,255,255,0.2)', 1);
      for (k = -10; k <= 10; k += 5) K.text(ctx, String(k), g.x0 - 6, P.Y(k * 1000), C.muted, K.NUMS, 'right');
      for (k = -8; k <= (nar || cv.low ? 8 : 4); k += 4) K.text(ctx, String(k), P.X(k * 60), g.y1 + 10, C.muted, K.NUMS);
      K.text(ctx, 'דקות', cv.low ? (g.x0 + g.x1) / 2 : g.x0, g.y1 + (cv.low ? 26 : 22), C.muted, K.SMALL, cv.low ? 'center' : 'left', true);
      K.text(ctx, 'דופלר (קילו-הרץ)', g.x1 - 4, g.y0 + 10, C.muted, K.SMALL, 'right', true);
      var pts = [], up = [];
      for (t = -TM; t <= TM; t += 4) { var u = PASS.v * t - B.a; pts.push([P.X(t), P.Y(doppler(t, B.a, B.x))]); up.push(Math.sqrt(u * u + B.x * B.x) <= PASS.reach); }
      for (k = 1; k < pts.length; k++) K.line(ctx, pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], up[k] && up[k - 1] ? C.you : C.you + '44', up[k] && up[k - 1] ? 2.6 : 1.4, up[k] && up[k - 1] ? null : [3, 3]);
      var t0 = B.a / PASS.v, rho0 = Math.sqrt(B.x * B.x + PASS.h * PASS.h), slope = -PASS.f / CKMS * PASS.v * PASS.v / rho0;   // Hz per second
      if (t0 > -TM && t0 < TM) {
        K.line(ctx, P.X(t0), g.y0, P.X(t0), g.y1, C.a + '88', 1.2, [4, 3]);
        var dtn = 90; K.line(ctx, P.X(t0 - dtn), P.Y(-slope * dtn), P.X(t0 + dtn), P.Y(slope * dtn), C.b, 2);
        K.tag(ctx, cv.low ? 'הכי קרוב' : 'אפס: הגישה הקרובה', P.X(t0) + (t0 > 0 ? -6 : 6), g.y1 - 12, C.a, K.SMALL, t0 > 0 ? 'right' : 'left', true);
      }
      hand.paint(ctx);
      out.set('המשואה במרחק <b>' + fmt(Math.abs(B.x)) + ' ק"מ</b> מהעקבה. הדופלר מתאפס בדקה <b>' + fmt(t0 / 60, 1) + '</b>, ברגע שהלוויין הכי קרוב אליה, וזה נותן את מקומה <b>לאורך</b> העקבה. השיפוע באפס, <b>' + fmt(Math.abs(slope), 0) + ' הרץ בשנייה</b>, נותן את המרחק <b>מהעקבה</b>: משואה רחוקה יותר נותנת עקומה מתונה יותר. ' +
        'אותה עקומה בדיוק מתקבלת ממשואה באותו מרחק בצד השני: <b>תמונת ראי</b>.');
    });
  });

  /* =====================================================================================
     4. Two moving receivers: the frequency difference (FDOA) leaves another curve; with the time difference, a point.
     ===================================================================================== */
  var F0 = 406.0e6;   // Hz
  function fdoaAt(Q, R1, V1, R2, V2) {
    function fd(R, V) { var dx = R[0] - Q[0], dy = R[1] - Q[1], d = Math.sqrt(dx * dx + dy * dy) || 1e-6; return -F0 / CKMS * (V[0] * dx + V[1] * dy) / d; }
    return fd(R1, V1) - fd(R2, V2);
  }
  Campus.sim('t5-fdoa', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.68 : 0.56), W = 100, Hh = 62, VS = 2.2;   // VS: km of arrow per km/s of speed
    var O = { R1: [26, 12], R2: [70, 10], P: [52, 46], V1: [7.4, 0], V2: [6.4, 3.6] };
    var show = api.choice({ label: 'הציגו', value: 'both', options: [{ value: 't', label: 'הפרש זמנים' }, { value: 'f', label: 'הפרש תדרים' }, { value: 'both', label: 'שניהם' }] });
    var out = api.readout();
    api.note('מישור: שני מקלטים נעים, למשל שני לוויינים, במישור של המשדר, ומשדר קבוע ב-406 מגה-הרץ. החצים מראים את כיוון התנועה ואת המהירות (עד כ-8 ק"מ בשנייה). בפועל הלוויינים גבוהים מעל המשדר, והעקומות הן משטחים במרחב.');
    api.onState(function (s) { ['R1', 'R2', 'P', 'V1', 'V2'].forEach(function (k) { if (s[k]) O[k] = s[k].slice(); }); if (s.show) show.set(s.show); });
    var F = null;
    function lay() { F = fitBox(8, 8, cv.w - 16, cv.h - 16, W, Hh); return F; }
    function getF() { return F || lay(); }
    function tip(k) {
      var R = O['R' + k], V = O['V' + k];
      return { color: k === 1 ? C.a : C.b, r: 14,
        at: function () { var f = getF(); return [f.X(R[0] + V[0] * VS), f.Y(R[1] + V[1] * VS)]; },
        set: function (x, y) {
          var f = getF(), vx = (f.XI(x) - O['R' + k][0]) / VS, vy = (f.YI(y) - O['R' + k][1]) / VS, s = Math.sqrt(vx * vx + vy * vy);
          if (s > 8) { vx *= 8 / s; vy *= 8 / s; } if (s < 2) { vx *= 2 / Math.max(s, 1e-6); vy *= 2 / Math.max(s, 1e-6); }
          O['V' + k] = [vx, vy];
        } };
    }
    var hand = api.grab(cv, [mover(getF, O, 'P', C.you, 2), mover(getF, O, 'R1', C.a, 2), mover(getF, O, 'R2', C.b, 2), tip(1), tip(2)], { hint: 'גררו את המשדר, את המקלטים או את חיצי התנועה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, f = lay(), m = show.value;
      ctx.clearRect(0, 0, w, h);
      area(ctx, f, C);
      var R1 = O.R1, R2 = O.R2, P = O.P, F1 = fdoaAt(P, R1, O.V1, R2, O.V2), D = H.dist(P, R1) - H.dist(P, R2);
      clipArea(ctx, f);
      var segs = H.contour(function (x, y) { return fdoaAt([x, y], R1, O.V1, R2, O.V2) - F1; }, 0, 0, W, Hh, 100, 62);
      var segPx = segs.map(function (s) { return [f.X(s[0]), f.Y(s[1]), f.X(s[2]), f.Y(s[3])]; });
      if (m !== 't') H.segs(ctx, segPx, C.c, 2.4);
      if (m !== 'f') H.curve(ctx, toPx(f, H.hyper(R1, R2, D, 160, 500)), C.d, 2.4);
      ctx.restore();
      /* where the two curves meet: walk the FDOA line and look for sign changes of the time-difference residual */
      var hits = [];
      segs.forEach(function (s) {
        var a = H.dist([s[0], s[1]], R1) - H.dist([s[0], s[1]], R2) - D, b = H.dist([s[2], s[3]], R1) - H.dist([s[2], s[3]], R2) - D;
        if ((a < 0) !== (b < 0)) { var u = a / (a - b), q = [s[0] + (s[2] - s[0]) * u, s[1] + (s[3] - s[1]) * u]; if (!hits.some(function (o) { return H.dist(o, q) < 2; })) hits.push(q); }
      });
      if (m === 'both') hits.forEach(function (q) { if (H.dist(q, P) > 2) { K.ring(ctx, f.X(q[0]), f.Y(q[1]), 9, C.text + 'aa', 1.6, [3, 3]); K.text(ctx, '?', f.X(q[0]), f.Y(q[1]), C.text, K.SMALL); } });
      [1, 2].forEach(function (k) {
        var R = O['R' + k], V = O['V' + k], col = k === 1 ? C.a : C.b;
        K.arrow(ctx, f.X(R[0]), f.Y(R[1]), f.X(R[0] + V[0] * VS), f.Y(R[1] + V[1] * VS), col, 2.2);
        H.gsat(ctx, f.X(R[0]), f.Y(R[1]), col, nar ? 0.6 : 0.75);
        K.text(ctx, String(k), f.X(R[0]) - 4, f.Y(R[1]) - 14, col, K.LABEL);
      });
      beacon(ctx, f.X(P[0]), f.Y(P[1]), C, nar ? 0.8 : 0.9);
      if (m === 'both' && hits.length) K.ring(ctx, f.X(P[0]), f.Y(P[1]), 13, C.you, 2);
      /* legend */
      var lg = [];
      if (m !== 'f') lg.push([C.d, 'אותו הפרש זמנים']);
      if (m !== 't') lg.push([C.c, 'אותו הפרש תדרים']);
      K.legend(ctx, lg, f.X(0) + 140, f.Y(Hh) - 10 - 19 * (lg.length - 1), C);
      hand.paint(ctx);
      var head = 'הפרש הזמנים: <b>' + fmt(D / CKM, 1) + ' מיקרו-שניות</b>. הפרש התדרים: <b>' + fmt(F1, 0) + ' הרץ</b>. ';
      if (m === 't') out.set(head + 'הפרש הזמנים לבדו משאיר <b>היפרבולה</b>, כמו בהדמיות הקודמות.');
      else if (m === 'f') out.set(head + 'הפרש התדרים לבדו משאיר <b>עקומה אחרת</b>: כל המקומות שבהם שני המקלטים שומעים את המשדר באותו הפרש של דופלר.');
      else out.set(head + 'שתי העקומות נחתכות ב-<b>' + hits.length + '</b> ' + (hits.length === 1 ? 'נקודה: המשדר.' : 'נקודות. אחת מהן המשדר; את השנייה פוסלים במדידה נוספת או בידע על האזור.'));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Hyperbola: a point slides along the curve while the difference of its two distances stays the same. */
  Campus.gloss('g-hyper', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, A = [30, 31], B = [70, 31], d = 16, f = fitBox(6, 6, w - 12, h - 30, 100, 62);
      ctx.clearRect(0, 0, w, h);
      var pts = H.hyper(A, B, d, 60, 200), k = Math.round((0.5 + 0.42 * Math.sin(t * 0.8)) * (pts.length - 1)), P = pts[k];
      ctx.save(); ctx.beginPath(); ctx.rect(f.X(0), f.Y(0), 100 * f.s, 62 * f.s); ctx.clip(); H.curve(ctx, toPx(f, pts), C.you, 2.4); ctx.restore();
      K.line(ctx, f.X(P[0]), f.Y(P[1]), f.X(A[0]), f.Y(A[1]), C.a + 'aa', 1.4, [4, 4]); K.line(ctx, f.X(P[0]), f.Y(P[1]), f.X(B[0]), f.Y(B[1]), C.b + 'aa', 1.4, [4, 4]);
      H.mast(ctx, f.X(A[0]), f.Y(A[1]), C.a, 0.85); H.mast(ctx, f.X(B[0]), f.Y(B[1]), C.b, 0.85); beacon(ctx, f.X(P[0]), f.Y(P[1]), C, 0.75);
      K.text(ctx, 'הפרש המרחקים: ' + fmt(H.dist(P, A) - H.dist(P, B), 1) + ' ק"מ, תמיד', w / 2, h - 12, C.text, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* FDOA: two moving receivers; the curve of equal frequency difference crosses the hyperbola at the transmitter. */
  Campus.gloss('g-fdoa', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, f = fitBox(6, 6, w - 12, h - 12, 100, 62), R1 = [26, 12], R2 = [70, 10], V1 = [7.4, 0], V2 = [6.4, 3.6], P = [52, 46];
      ctx.clearRect(0, 0, w, h);
      var F1 = fdoaAt(P, R1, V1, R2, V2), segs = H.contour(function (x, y) { return fdoaAt([x, y], R1, V1, R2, V2) - F1; }, 0, 0, 100, 62, 70, 44);
      ctx.save(); ctx.beginPath(); ctx.rect(f.X(0), f.Y(0), 100 * f.s, 62 * f.s); ctx.clip();
      H.segs(ctx, segs.map(function (s) { return [f.X(s[0]), f.Y(s[1]), f.X(s[2]), f.Y(s[3])]; }), C.c, 2.2);
      H.curve(ctx, toPx(f, H.hyper(R1, R2, H.dist(P, R1) - H.dist(P, R2), 160, 300)), C.d, 2.2);
      ctx.restore();
      [[R1, V1, C.a], [R2, V2, C.b]].forEach(function (r) { K.arrow(ctx, f.X(r[0][0]), f.Y(r[0][1]), f.X(r[0][0] + r[1][0] * 2.2), f.Y(r[0][1] + r[1][1] * 2.2), r[2], 2); H.gsat(ctx, f.X(r[0][0]), f.Y(r[0][1]), r[2], 0.6); });
      beacon(ctx, f.X(P[0]), f.Y(P[1]), C, 0.75);
    });
  });
})();
