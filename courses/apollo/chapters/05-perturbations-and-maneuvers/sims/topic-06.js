/* Chapter 5, topic 6: putting the perturbations to work. Sun-synchronous, repeating and frozen orbits. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, D2R = K.D2R, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var LT0 = 10.5;                           // h, local time of the node at the start of t6-sso (as Sentinel-2 in chapter 4)
  var MONTH = 30.44;                        // days
  var H_FROZEN = 786, I_FROZEN = 98.62;     // km, deg: the orbit of t6-frozen (the same as chapter 4's frozen orbit)
  var E_FROZEN = 0.00115;                   // its frozen eccentricity, as in chapter 4 (the first-order formula gives 0.00103)
  var LOCK_MIN = 200, LOCK_MAX = 1250;      // km, altitude range of the ladder in t6-lock

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  /* =====================================================================================
     1. Sun-synchronous: does the plane keep up with the Sun?
     ===================================================================================== */
  Campus.sim('t6-sso', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.2 : 0.5);
    var alt = api.slider({ label: 'גובה', min: 400, max: 1200, step: 10, value: 600, unit: 'ק"מ', digits: 0 });
    var inc = api.slider({ label: 'נטייה', min: 90, max: 104, step: 0.01, value: 97.79, unit: '°', digits: 2 });
    var mon = api.slider({ label: 'חודשים שעברו', min: 0, max: 12, step: 0.5, value: 6, digits: 1 });
    api.button('מצאו נטייה הליוסינכרונית', function () { var i = K.ssoInc(alt.value); if (i != null) inc.set(Math.round(i * 100) / 100); });
    var out = api.readout();
    api.note('מסלול מעגלי. קצב הסיבוב של המישור מחושב מנוסחת הספר, עם a שווה לרדיוס המשווה ועוד הגובה. הלוויין מתחיל עם שעת מעבר של 10:30 בקו המשווה. בציור העליון, מבט מעל הקוטב הצפוני: השמש בצד שמאל, לא בקנה מידה.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.inc != null) inc.set(s.inc); if (s.t != null) mon.set(s.t); });
    function box() { var w = cv.w, h = cv.h; return w < 480 ? { x0: 56, y0: h * 0.36 + 24, x1: w - 14, y1: h - 40, xmin: 0, xmax: 12, ymin: LT0 - 6.5, ymax: LT0 + 6.5 } : { x0: w * 0.34 + 60, y0: 22, x1: w - 14, y1: h - 40, xmin: 0, xmax: 12, ymin: LT0 - 6.5, ymax: LT0 + 6.5 }; }
    function ltAt(m) { return LT0 + (K.nodeRate(K.RE_EQ + alt.value, 0, inc.value) - K.SUN_RATE) * 4 * MONTH * m / 60; }
    /* Two handles on the graph: the gold point slides along the line (months), and a point further along the line, at 12 months
       (at 4 months when the gold point is late in the year), tips the line up or down: the inclination that gives that slope.
       Near the flat line it snaps onto the sun-synchronous inclination, as the button does. */
    var mI = 12;
    var hand = api.grab(cv, [
      { at: function () { var P = H.plot(box()); return [P.X(mon.value), P.Y(ltAt(mon.value))]; },
        set: function (x) { mon.set(H.step(H.plot(box()).XI(x), 0.5, 0, 12)); } },
      { color: C.b, at: function () { var P = H.plot(box()); if (!hand || hand.held !== this) mI = mon.value > 8 ? 4 : 12; return [P.X(mI), P.Y(ltAt(mI))]; },
        set: function (x, y) {
          var P = H.plot(box()), rate = (P.YI(y) - LT0) * 60 / (4 * MONTH * mI) + K.SUN_RATE, c = rate / K.nodeRate(K.RE_EQ + alt.value, 0, 0), i = K.ssoInc(alt.value);
          inc.set(Math.abs(y - P.Y(LT0)) < 4 && i != null ? H.step(i, 0.01, 90, 104) : H.step(Math.acos(K.clamp(c, -1, 1)) * K.R2D, 0.01, 90, 104));
        } }
    ], { hint: 'גררו את הנקודה, או את קצה הקו כדי ליישר אותו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, rate = K.nodeRate(K.RE_EQ + alt.value, 0, inc.value), drift = rate - K.SUN_RATE, perMonth = drift * 4 * MONTH, k, pts = [], v;
      var pic = nar ? { x: 0, y: 0, w: w, h: h * 0.36 } : { x: 0, y: 0, w: w * 0.34, h: h };
      var o = box();
      ctx.clearRect(0, 0, w, h);
      /* the view from above the north pole */
      var cx = pic.x + pic.w * 0.58, cy = pic.y + pic.h / 2, R = Math.min(pic.w, pic.h) * 0.2, L = R * 1.9;
      function nodeAng(lt) { return (lt - 12) * 15 * D2R; }                    // angle of the ascending node from the sub-solar direction, eastward (counter-clockwise from above)
      K.arrow(ctx, pic.x + 12, cy, cx - L - 8, cy, C.you, 2.5);
      K.text(ctx, 'אור השמש', pic.x + 12, cy + 15, C.you, K.SMALL, 'left', true);
      ctx.save(); ctx.fillStyle = C.a + '55'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke(); ctx.restore();
      function planeLine(lt, color, lw, dash) { var a = Math.PI + nodeAng(lt), dx = Math.cos(a) * L, dy = -Math.sin(a) * L; K.line(ctx, cx - dx, cy - dy, cx + dx, cy + dy, color, lw, dash); K.dot(ctx, cx + dx, cy + dy, 4, color); }
      var ltNow = LT0 + drift * 4 * MONTH * mon.value / 60;
      planeLine(LT0, C.muted, 1.4, [4, 4]);
      planeLine(ltNow, C.b, 2.6);
      /* local time of the node through the year */
      var G = { x0: o.x0, y0: o.y0, x1: o.x1, y1: o.y1, xmin: 0, xmax: 12, ymin: LT0 - 6.5, ymax: LT0 + 6.5 }, P = H.plot(G);
      H.frame(ctx, G, C);
      for (v = 6; v <= 16; v += 2) { K.line(ctx, G.x0, P.Y(v), G.x1, P.Y(v), 'rgba(255,255,255,0.07)', 1); K.text(ctx, K.hm(v), G.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); }
      for (k = 0; k <= 12; k += 3) { K.line(ctx, P.X(k), G.y1, P.X(k), G.y1 + 4, C.muted, 1); K.text(ctx, String(k), k === 12 ? G.x1 + 4 : P.X(k), G.y1 + 14, C.muted, K.NUMS, k === 12 ? 'right' : 'center'); }
      K.text(ctx, 'חודשים', (G.x0 + G.x1) / 2, G.y1 + 31, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'השעה המקומית במעבר', G.x1 - 8, G.y0 + 13, C.muted, K.SMALL, 'right', true);
      K.line(ctx, G.x0, P.Y(LT0), G.x1, P.Y(LT0), C.muted, 1.2, [4, 4]);
      ctx.save(); ctx.beginPath(); ctx.rect(G.x0, G.y0, G.x1 - G.x0, G.y1 - G.y0); ctx.clip();
      for (k = 0; k <= 48; k++) { v = LT0 + perMonth * (k / 4) / 60; pts.push([G.x0 + (G.x1 - G.x0) * k / 48, G.y1 - (v - G.ymin) / (G.ymax - G.ymin) * (G.y1 - G.y0)]); }
      H.curve(ctx, pts, C.b, 2.6);
      ctx.restore();
      if (Math.abs(ltNow - LT0) <= 6.5) { K.dot(ctx, P.X(mon.value), P.Y(ltNow), 6, C.you); K.ring(ctx, P.X(mon.value), P.Y(ltNow), 6, C.text, 1.5); }
      K.legend(ctx, [[C.b, 'מישור המסלול עכשיו'], [C.muted, 'מישור המסלול בהתחלה']], nar ? w - 10 : pic.x + pic.w - 4, 14, C);
      hand.paint(ctx);
      var head = 'בגובה <b>' + fmt(alt.value) + ' ק"מ</b> ובנטייה של <b>' + fmt(inc.value, 2) + '°</b>, ' + (Math.abs(rate) < 0.0005 ? 'מישור המסלול <b>לא מסתובב</b>. ' : 'מישור המסלול מסתובב <b>' + fmt(Math.abs(rate), 3) + '° ביום ' + (rate >= 0 ? 'מזרחה' : 'מערבה') + '</b>. ');
      if (Math.abs(perMonth) < 0.25) out.set(head + 'זה בדיוק הקצב שבו מתקדמת השמש, <b>0.986° ביום</b>. שעת המעבר נשארת <b>10:30</b> כל השנה: המסלול <b>הליוסינכרוני</b>.');
      else out.set(head + 'השמש מתקדמת <b>0.986° ביום</b> מזרחה, והמישור ' + (drift < 0 ? 'מפגר אחריה' : 'מקדים אותה') + '. שעת המעבר ' + (drift < 0 ? 'מקדימה' : 'מתאחרת') + ' ב-<b>' + fmt(Math.abs(perMonth), Math.abs(perMonth) < 10 ? 1 : 0) + ' דקות בכל חודש</b>. אחרי <b>' + fmt(mon.value, 1) + ' חודשים</b> הלוויין עובר בשעה <b>' + K.hm(ltNow) + '</b> במקום ב-<b>10:30</b>.');
    });
  });

  /* =====================================================================================
     2. Repeating ground tracks: the ladder of lock altitudes, with and without the drift of the plane.
     ===================================================================================== */
  Campus.sim('t6-lock', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.42), dmax = 1, plain = {};
    var inc = api.slider({ label: 'נטייה', min: 0, max: 120, step: 0.1, value: 98, unit: '°', digits: 1 });
    var dd = api.choice({ label: 'מחזור עד', options: [{ value: 1, label: 'יום' }, { value: 2, label: 'יומיים' }, { value: 3, label: '3 ימים' }], value: 1, onChange: function (v) { dmax = v; } });
    var out = api.readout();
    api.note('מסלולים מעגליים; הגובה נמדד מעל קו המשווה. בשורה העליונה: גובה הנעילה אילו כדור הארץ היה כדור מושלם. בשורה התחתונה: עם הפרצסיה של קו הצמתים ועם התיקון של הפחיסות לזמן המחזור. מודל מסדר ראשון, מדויק עד קילומטרים בודדים.');
    api.onState(function (s) { if (s.d != null) dd.set(s.d); if (s.inc != null) inc.set(s.inc); });
    function list() {
      var out2 = [], D, R, key, hj;
      for (D = 1; D <= dmax; D++) for (R = 12 * D; R <= 17 * D; R++) {
        if (gcd(R, D) !== 1) continue;
        key = R + '/' + D; if (!(key in plain)) plain[key] = H.lockAlt(R, D, 0, false);
        hj = H.lockAlt(R, D, inc.value, true);
        if (hj != null && hj >= LOCK_MIN && hj <= LOCK_MAX) out2.push({ R: R, D: D, hj: hj, hn: plain[key] });
      }
      return out2;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, x0 = 16, x1 = w - 16, top = nar ? 66 : 50, yA = top + (h - top - 46) * 0.2, yB = top + (h - top - 46) * 0.8, L = list(), q;
      function X(a) { return x0 + (a - LOCK_MIN) / (LOCK_MAX - LOCK_MIN) * (x1 - x0); }
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, x0, yA, x1, yA, C.muted + '88', 1.2); K.line(ctx, x0, yB, x1, yB, C.b + '88', 1.2);
      K.text(ctx, 'כדור מושלם, בלי פרצסיה', x1, yA - 24, C.muted, K.SMALL, 'right', true);
      K.tag(ctx, 'כדור הארץ האמיתי, בנטייה שבחרתם', x1, yB - 22, C.b, K.SMALL, 'right', true);
      for (q = 200; q <= 1200; q += 200) { K.line(ctx, X(q), h - 30, X(q), h - 26, C.muted, 1); if (q > 200) K.text(ctx, fmt(q), X(q), h - 16, C.muted, K.NUMS); }
      K.line(ctx, x0, h - 30, x1, h - 30, C.line, 1);
      K.text(ctx, 'גובה, ק"מ', x0, h - 42, C.muted, K.SMALL, 'left', true);
      var lastX = [-1e9, -1e9];
      L.slice().sort(function (p, q2) { return p.hj - q2.hj; }).forEach(function (m) { m.row = 0; if (m.D > 1) { var gx = X(m.hj); m.row = gx - lastX[0] > 34 ? 0 : gx - lastX[1] > 34 ? 1 : 2; if (m.row < 2) lastX[m.row] = gx; } else lastX[0] = X(m.hj); });
      L.forEach(function (m) {
        var big = m.D === 1, lab = big ? String(m.R) : m.R + '/' + m.D;
        if (m.hn != null && m.hn >= LOCK_MIN && m.hn <= LOCK_MAX) {
          K.line(ctx, X(m.hn), yA, X(m.hj), yB, (big ? C.text : C.muted) + '55', 1, [2, 3]);
          K.line(ctx, X(m.hn), yA - (big ? 9 : 6), X(m.hn), yA + (big ? 9 : 6), C.muted, big ? 2.4 : 1.4);
        }
        K.line(ctx, X(m.hj), yB - (big ? 9 : 6), X(m.hj), yB + (big ? 9 : 6), big ? C.b : C.b + 'aa', big ? 2.6 : 1.5);
        if (big || (!nar && m.row < 2)) K.text(ctx, lab, X(m.hj), yB + 18 + m.row * 14, big ? C.b : C.b + 'cc', K.NUMS);
      });
      K.legend(ctx, [[C.b, nar ? 'גובה נעילה; המספר: הקפות ליום' : 'גובה נעילה; המספר: הקפות ליום, או הקפות חלקי ימים']], w - 10, 16, C);
      var m15 = null; L.forEach(function (m) { if (m.D === 1 && m.R === 15) m15 = m; });
      var tail = ' בסך הכול יש בנטייה הזאת <b>' + L.length + ' גבהים נעולים</b> בין 200 ל-1,250 ק"מ, עם מחזור חזרה של עד ' + (dmax === 1 ? 'יום אחד' : dmax === 2 ? 'יומיים' : '3 ימים') + '.';
      if (m15) out.set('בנטייה של <b>' + fmt(inc.value, 1) + '°</b>, מסלול שמשלים 15 הקפות ביום נעול בגובה <b>' + fmt(m15.hj, 0) + ' ק"מ</b>. על כדור מושלם, בלי פרצסיה, הגובה היה <b>' + fmt(m15.hn, 0) + ' ק"מ</b>: הבדל של <b>' + fmt(Math.abs(m15.hj - m15.hn), 0) + ' ק"מ</b>.' + tail);
      else out.set('בנטייה של <b>' + fmt(inc.value, 1) + '°</b>.' + tail);
    });
  });

  /* =====================================================================================
     3. The frozen orbit as a tug of war: the bulge turns the perigee one way, the north-south
        asymmetry pushes it the other way, and the smaller the eccentricity the harder it pushes.
     ===================================================================================== */
  Campus.sim('t6-frozen', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.1 : 0.5), A = K.RE_EQ + H_FROZEN, J2RATE = Math.abs(K.apsRate(A, 0, I_FROZEN)), ang = 0;
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0.0004, max: 0.004, step: 0.00005, value: 0.003, digits: 5 });
    api.button('הקפיאו את המסלול', function () { ecc.set(E_FROZEN); });
    var out = api.readout();
    api.note('מסלול בגובה ממוצע של 786 ק"מ ובנטייה של 98.6 מעלות, ברגע שהפריגיאה נמצאת מעל הנקודה הצפונית שלו. האליפסה מוגזמת מאוד בציור. שני הקצבים נכונים לרגע הזה; כשהפריגיאה מתרחקת מהצפון הם משתנים, והתנועה המלאה היא המעגל שראיתם בפרק 4.');
    api.onState(function (s) { if (s.e != null) ecc.set(s.e); });
    function rates() { var j3 = J2RATE * E_FROZEN / ecc.value; return { j2: J2RATE, j3: j3, net: j3 - J2RATE }; }   // deg/day; positive net = forward
    function bars() { var w = cv.w, h = cv.h, nar = w < 480, b = nar ? { x0: 16, x1: w - 16, y: h * 0.56 } : { x0: w * 0.44 + 20, x1: w - 16, y: 46 }; b.unit = (b.x1 - b.x0) / 8; b.max = b.x1 - b.x0 - 64; b.y1 = b.y + (nar ? 46 : 58); return b; }
    /* The end of the purple bar is a handle: the push of the north-south asymmetry grows as the eccentricity shrinks, so making the bar
       longer or shorter sets the eccentricity. Where the purple bar matches the orange one it snaps onto the frozen value. */
    var hand = api.grab(cv, [{ color: C.e, at: function () { var b = bars(); return [b.x1 - Math.min(rates().j3 * b.unit, b.max), b.y1 + 18]; },
      set: function (x) {
        var b = bars(), len = K.clamp(b.x1 - x, 2, b.max);
        ecc.set(Math.abs(len - J2RATE * b.unit) < 5 ? E_FROZEN : H.step(J2RATE * E_FROZEN / (len / b.unit), 0.00005, 0.0004, 0.004));
      } }], { hint: 'גררו את קצה הפס הסגול' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, r = rates(), frozen = Math.abs(r.net) < 0.02;
      var pic = nar ? { x: 0, y: 44, w: w, h: h * 0.5 - 44 } : { x: 0, y: 0, w: w * 0.44, h: h };
      var bars = nar ? { x0: 16, x1: w - 16, y: h * 0.56 } : { x0: w * 0.44 + 20, x1: w - 16, y: 46 };
      ctx.clearRect(0, 0, w, h);
      /* the orbit, seen face-on, north up; the ellipse is exaggerated */
      var cx = pic.x + pic.w / 2, cy = pic.y + pic.h / 2 + 6, a = Math.min(pic.w, pic.h) * 0.36, e = 0.28, b = a * Math.sqrt(1 - e * e), k, t, pts = [], th = Math.PI / 2 + ang, c = Math.cos(th), s = Math.sin(th);
      function XY(x, y) { return [cx + x * c - y * s, cy - (x * s + y * c)]; }
      K.earthDisc(ctx, cx, cy, a * 0.5, C);
      K.text(ctx, 'צפון', cx, cy - a * 0.5 + 12, C.text, K.SMALL, 'center', true);
      for (k = 0; k <= 80; k++) { t = TAU * k / 80; pts.push(XY(a * Math.cos(t) - a * e, b * Math.sin(t))); }
      H.curve(ctx, pts, C.you, 2);
      var p = XY(a * (1 - e), 0), top = [cx, cy - a * (1 - e)];
      K.line(ctx, cx, cy - a * 0.5, cx, cy - a * 1.18, C.muted + '88', 1, [3, 4]);
      K.dot(ctx, p[0], p[1], 5.5, C.d);
      K.text(ctx, 'פריגיאה', p[0] + (ang > 0.05 ? 34 : ang < -0.05 ? -34 : 0), p[1] - 30, C.d, K.SMALL, 'center', true);
      var sc = Math.min(46, a * 0.6) / J2RATE;
      K.arrow(ctx, top[0] - 6, top[1] - 13, top[0] - 6 - Math.min(r.j2 * sc, a * 0.9), top[1] - 13, C.b, 3);
      K.arrow(ctx, top[0] + 6, top[1] - 13, top[0] + 6 + Math.min(r.j3 * sc, a * 0.9), top[1] - 13, C.e, 3);
      /* the two rates as bars */
      var bw = bars.x1 - bars.x0, unit = bw / 8, y = bars.y, rows = [['הפחיסות מסובבת את הפריגיאה אחורה', r.j2, C.b], ['האי-סימטריה בין צפון לדרום דוחפת קדימה', r.j3, C.e], [frozen ? 'נטו: הפריגיאה עומדת' : r.net > 0 ? 'נטו: הפריגיאה נעה קדימה' : 'נטו: הפריגיאה נעה אחורה', Math.abs(r.net), frozen ? C.c : C.you]];
      rows.forEach(function (row, n) {
        var yy = y + n * (nar ? 46 : 58);
        K.text(ctx, row[0], bars.x1, yy, row[2], K.SMALL, 'right', true);
        ctx.save(); ctx.fillStyle = row[2]; ctx.fillRect(bars.x1 - Math.min(row[1] * unit, bw - 64), yy + 12, Math.max(2, Math.min(row[1] * unit, bw - 64)), 12); ctx.restore();
        K.text(ctx, fmt(row[1], 2) + '°', bars.x1 - Math.min(row[1] * unit, bw - 64) - 8, yy + 18, C.text, K.NUMS, 'right');
      });
      K.text(ctx, 'האורך של כל פס: מעלות ביום', bars.x1, y + 3 * (nar ? 46 : 58) - 8, C.muted, K.SMALL, 'right', true);
      if (nar) K.legend(ctx, [[C.b, 'הפחיסות'], [C.e, 'האי-סימטריה בין צפון לדרום']], w - 10, 14, C);
      hand.paint(ctx);
      if (frozen) out.set('באקסצנטריות של <b>' + fmt(ecc.value, 5) + '</b> שתי ההשפעות שוות: <b>' + fmt(r.j2, 2) + '° ביום</b> כל אחת, בכיוונים מנוגדים. הפריגיאה נשארת מעל הנקודה הצפונית של המסלול. זה <b>מסלול קפוא</b>: ההפרעות לא נעלמו, הן מבטלות זו את זו.');
      else out.set('באקסצנטריות של <b>' + fmt(ecc.value, 5) + '</b> הפחיסות מסובבת את הפריגיאה <b>' + fmt(r.j2, 2) + '° ביום</b> אחורה, והאי-סימטריה בין צפון לדרום דוחפת אותה <b>' + fmt(r.j3, 2) + '° ביום</b> קדימה. נטו: <b>' + fmt(Math.abs(r.net), 2) + '° ביום ' + (r.net > 0 ? 'קדימה' : 'אחורה') + '</b>. הפריגיאה עוזבת את הצפון, והגובה של הלוויין מעל כל מקום מתחיל להשתנות.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      var r = rates(), lim = 0.9;
      if (Math.abs(r.net) < 0.02) ang *= Math.max(0, 1 - dt * 3);
      else { ang += -r.net * dt * 0.12; if (Math.abs(ang) > lim) ang = 0; }
      draw();
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Sun-synchronous: as Earth goes around the Sun, the plane turns with it and keeps its angle to the sunlight. */
  Campus.gloss('g-sso', function (host, api) {
    var C = api.colors, cv = api.canvas(0.86), on = true;
    var mon = api.slider({ label: 'חודש', min: 0, max: 12, step: 0.5, value: 2, digits: 1 });
    api.toggle({ label: 'הליוסינכרוני', value: true, onChange: function (v) { on = v; } });
    /* The Earth is a handle: dragging it round the Sun moves the months (one turn is a year, so 12 meets 0). */
    var hand = api.grab(cv, [{ color: C.a, at: function () { var R = Math.min(cv.w, cv.h) * 0.36, a = TAU * mon.value / 12; return [cv.w / 2 + R * Math.cos(a), cv.h / 2 - R * Math.sin(a)]; },
      set: function (x, y) { var a = Math.atan2(cv.h / 2 - y, x - cv.w / 2) / TAU * 12; mon.set(H.step((a + 12) % 12, 0.5, 0, 12)); } }], { hint: 'גררו את כדור הארץ' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.36, a = TAU * mon.value / 12, ex = cx + R * Math.cos(a), ey = cy - R * Math.sin(a), L = R * 0.3, pl = (on ? a : 0) + 0.6;
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, R, C.muted + '66', 1, [3, 5]);
      K.dot(ctx, cx, cy, 9, C.you);
      K.line(ctx, cx, cy, ex, ey, C.you + '55', 1);
      K.dot(ctx, ex, ey, 7, C.a);
      K.line(ctx, ex - L * Math.cos(pl), ey + L * Math.sin(pl), ex + L * Math.cos(pl), ey - L * Math.sin(pl), C.b, 2.6);
      hand.paint(ctx);
    });
  });
  /* Frozen orbit: the eccentricity vector circles the frozen point; on the point it stays put. */
  Campus.gloss('g-frozen', function (host, api) {
    var C = api.colors, cv = api.canvas(0.86), t = 0;
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0, max: 0.003, step: 0.00005, value: 0.0022, digits: 5 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, low = 0.003 - 2 * E_FROZEN, sc = (h - 24) / (0.0031 + low), y0 = h - 10 - low * sc, d = Math.abs(ecc.value - E_FROZEN), fy = y0 - E_FROZEN * sc, th = t * 0.9;      /* room under the axis for the widest circle */
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 8, y0, w - 8, y0, C.line, 1); K.line(ctx, cx, h - 4, cx, 8, C.line, 1);
      if (d * sc > 1.5) K.ring(ctx, cx, fy, d * sc, C.b + 'aa', 1.5, [3, 4]);
      K.ring(ctx, cx, fy, 5, C.c, 2);
      K.dot(ctx, cx + (ecc.value - E_FROZEN) * sc * Math.sin(th), fy - (ecc.value - E_FROZEN) * sc * Math.cos(th), 5, C.you);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
