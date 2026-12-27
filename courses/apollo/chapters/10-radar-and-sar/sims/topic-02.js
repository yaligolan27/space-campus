/* Chapter 10, topic 2: pulses. Blind range, range ambiguity, the radar equation (R^4) and radar cross section. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH10, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var BLIND_VIEW = 4000;         // m, the stretch of ground shown in t2-blind
  var AMB_VIEW = 600;            // km, the true-range axis of t2-ambig
  var NEAR_T = 40;               // km, the fixed near target in t2-ambig
  var STAGGER = 1.25;            // ratio of the second PRF when the PRF alternates
  var NEX = H.NEX;               // NEXRAD numbers for the radar equation [f18]
  var AE = NEX.gain * NEX.lam * NEX.lam / (4 * Math.PI);     // m^2, effective area of the dish from its gain (31.2)

  /* Ray tracing in a 90-degree corner (two mirrors meeting at vertex V, each of length S, opening toward the left, turned by a rad).
     Draws a ray that comes from the left edge at height y0: blue going in, orange after the bounces. */
  function traceCorner(ctx, V, S, a, y0, C, xStart) {
    var d1 = [Math.cos(Math.PI * 0.75 + a), Math.sin(Math.PI * 0.75 + a)], d2 = [Math.cos(Math.PI * 1.25 + a), Math.sin(Math.PI * 1.25 + a)];
    var P = [xStart, y0], D = [1, 0], pts = [P], k, best, hit, n, m;
    for (k = 0; k < 3; k++) {
      best = null;
      [d1, d2].forEach(function (dm) {
        var den = D[0] * dm[1] - D[1] * dm[0]; if (Math.abs(den) < 1e-9) return;
        var qx = V[0] - P[0], qy = V[1] - P[1], s1 = (qx * dm[1] - qy * dm[0]) / den, s2 = (qx * D[1] - qy * D[0]) / den;
        if (s1 > 1e-6 && s2 >= 0 && s2 <= S && (!best || s1 < best.s)) best = { s: s1, dm: dm };
      });
      if (!best) break;
      hit = [P[0] + D[0] * best.s, P[1] + D[1] * best.s]; pts.push(hit);
      n = [-best.dm[1], best.dm[0]]; m = D[0] * n[0] + D[1] * n[1]; D = [D[0] - 2 * m * n[0], D[1] - 2 * m * n[1]]; P = hit;
    }
    var far = pts.length > 1 ? 2.2 * S : 3 * S;
    pts.push([P[0] + D[0] * far, P[1] + D[1] * far]);
    for (k = 0; k + 1 < pts.length; k++) {
      if (k === pts.length - 2 && pts.length > 2) K.arrow(ctx, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], C.b + 'cc', 1.4);
      else K.line(ctx, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], k === 0 ? C.a + '99' : C.b + 'cc', 1.3);
    }
    return [d1, d2];
  }

  /* =====================================================================================
     1. Blind range: while the pulse is going out the receiver is closed. Echoes from closer than c tau / 2 are lost.
     ===================================================================================== */
  Campus.sim('t2-blind', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.46);
    var tau = H.logSlider(api, { label: 'משך הפולס', min: 0.2, max: 20, value: 4.7, unit: 'מיקרו-שנייה',
      format: function (x) { return K.fmt(x, x < 1 ? 2 : 1); } });
    var rt = api.slider({ label: 'טווח המטרה', min: 50, max: BLIND_VIEW, step: 10, value: 500, unit: 'מ\'', digits: 0 });
    var out = api.readout();
    api.note('המקלט סגור בדיוק כל זמן השידור. במכ"ם אמיתי הוא נשאר סגור עוד רגע קצר אחרי סוף הפולס, עד שהמתג מתחלף, והאזור העיוור גדול מעט יותר.');
    api.onState(function (s) { if (s.tau != null) tau.set(s.tau); if (s.R != null) rt.set(s.R); });
    var T_VIEW = H.timeOf(BLIND_VIEW) * 1e6 + 2;                 // microseconds shown on the time line
    function lay() { var w = cv.w, h = cv.h, nar = w < 480; return { x0: nar ? 44 : 80, x1: w - (nar ? 18 : 36), gy: h * (nar ? 0.32 : 0.38), ty: h - (nar ? 92 : 66), nar: nar }; }
    function xR(L, m) { return L.x0 + (L.x1 - L.x0) * m / BLIND_VIEW; }
    function xT(L, us) { return L.x0 + (L.x1 - L.x0) * us / T_VIEW; }
    var hand = api.grab(cv, [{ at: function () { var L = lay(); return [xR(L, rt.value), L.gy - 22]; },
      set: function (x) { var L = lay(); rt.set(H.step((x - L.x0) / (L.x1 - L.x0) * BLIND_VIEW, 10, 50, BLIND_VIEW)); } },
      { color: C.a, at: function () { var L = lay(); return [xT(L, tau.value), L.ty - 9]; },
        set: function (x) { var L = lay(); tau.set(K.clamp(H.tidy2(Math.max(0.2, (x - L.x0) / (L.x1 - L.x0) * T_VIEW)), 0.2, 20)); } }],
      { hint: 'גררו את המטרה, או את סוף הפולס' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, ta = tau.value, R = rt.value, rb = H.C * ta * 1e-6 / 2, k;
      ctx.clearRect(0, 0, w, h);
      /* the scene */
      var bx = xR(L, Math.min(rb, BLIND_VIEW));
      ctx.save(); ctx.fillStyle = C.d + '26'; ctx.fillRect(L.x0, L.gy - 52, bx - L.x0, 52); ctx.restore();
      K.line(ctx, bx, L.gy - 56, bx, L.gy + 6, C.d, 1.5, [4, 3]);
      if (rb < BLIND_VIEW) K.text(ctx, 'אזור עיוור', Math.max(L.x0 + 40, (L.x0 + bx) / 2), L.gy - 62, C.d, K.SMALL, 'center', true);
      K.line(ctx, L.x0 - 10, L.gy + 6, L.x1, L.gy + 6, C.line, 1);
      for (k = 0; k <= BLIND_VIEW; k += 500) { K.line(ctx, xR(L, k), L.gy + 2, xR(L, k), L.gy + 10, C.muted, 1); if (!nar || k % 1000 === 0) K.text(ctx, fmt(k), xR(L, k), L.gy + 22, C.muted, K.NUMS); }
      K.text(ctx, 'טווח, מטרים', (L.x0 + L.x1) / 2, L.gy + 40, C.muted, K.SMALL, 'center', true);
      H.dish(ctx, L.x0 - 14, L.gy - 22, 0, C, nar ? 0.7 : 0.85);
      var lost = H.timeOf(R) * 1e6 < ta;
      H.plane(ctx, xR(L, R), L.gy - 22, lost ? C.muted : C.c, nar ? 0.7 : 0.85);
      /* the pulse in the air at the moment the transmitter stops: c tau long */
      var plen = Math.min(BLIND_VIEW, H.C * ta * 1e-6);
      H.packet(ctx, L.x0, L.gy - 22, xR(L, plen), L.gy - 22, Math.max(3, Math.min(40, plen / 60)), 7, C.a + 'bb', 1.4);
      /* the time line */
      var y = L.ty;
      ctx.save(); ctx.fillStyle = C.a; ctx.fillRect(xT(L, 0), y - 18, xT(L, ta) - xT(L, 0), 18); ctx.restore();
      ctx.save(); ctx.fillStyle = C.d + '30'; ctx.fillRect(xT(L, 0), y - 40, xT(L, ta) - xT(L, 0), 22); ctx.restore();
      K.text(ctx, nar ? 'מקלט סגור' : 'המקלט סגור', Math.max(xT(L, 0) + 34, xT(L, ta) / 2 + L.x0 / 2), y - 29, C.d, K.SMALL, 'center', true);
      var e0 = H.timeOf(R) * 1e6;
      ctx.save(); ctx.fillStyle = C.b + (lost ? '66' : ''); ctx.fillRect(xT(L, e0), y - 14, Math.max(2, xT(L, e0 + ta) - xT(L, e0)), 10); ctx.restore();
      if (lost) { ctx.save(); ctx.fillStyle = C.b; ctx.fillRect(xT(L, ta), y - 14, Math.max(0, xT(L, e0 + ta) - xT(L, ta)), 10); ctx.restore(); }
      K.line(ctx, L.x0, y, L.x1, y, C.muted, 1.2);
      var st = T_VIEW > 20 ? 5 : 2;
      for (k = 0; k <= T_VIEW; k += st) { K.line(ctx, xT(L, k), y - 3, xT(L, k), y + 3, C.muted, 1); if (!nar || k % 10 === 0) K.text(ctx, String(k), xT(L, k), y + 14, C.muted, K.NUMS); }
      K.text(ctx, 'זמן מתחילת השידור, מיקרו-שניות', (L.x0 + L.x1) / 2, y + 32, C.muted, K.SMALL, 'center', true);
      K.legend(ctx, [[C.a, 'שידור'], [C.b, 'הד']], w - 8, 16, C);
      hand.paint(ctx);
      var part = lost ? (e0 + ta <= ta ? 1 : (ta - e0) / ta) : 0;
      out.set('פולס של <b>' + fmt(ta, ta < 1 ? 2 : 1) + ' מיקרו-שניות</b> תופס באוויר <b>' + H.len(H.C * ta * 1e-6) + '</b>. הטווח העיוור הוא חצי מזה: <b>' + H.len(rb) + '</b>. ' +
        (lost ? 'המטרה ב-' + H.len(R) + ' מחזירה הד שמתחיל אחרי ' + fmt(e0, 2) + ' מיקרו-שניות, כשהמשדר עוד פועל: <b>' + fmt(part * 100) + '% מההד הולך לאיבוד</b>.' :
          'המטרה ב-' + H.len(R) + ' מחזירה הד אחרי ' + fmt(e0, 2) + ' מיקרו-שניות, אחרי סוף השידור, ו<b>נקלטת</b>.'));
    });
  });

  /* =====================================================================================
     2. Range ambiguity: an echo that arrives after the next pulse has left is measured from the wrong pulse.
     ===================================================================================== */
  Campus.sim('t2-ambig', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.45 : 0.62);
    var prf = api.slider({ label: 'PRF', min: 300, max: 3000, step: 10, value: 1000, unit: 'הרץ', digits: 0 });
    var stag = api.toggle({ label: 'PRF מתחלף', value: false });
    var far = { R: 200 };
    var out = api.readout();
    api.note('מטרה קרובה קבועה ב-40 ק"מ, ומטרה רחוקה שאפשר להזיז. במצב "PRF מתחלף" המכ"ם משדר לסירוגין שתי רכבות פולסים, השנייה בקצב גבוה פי 1.25, ומציג כל אחת בשורה משלה. ההד לא נחלש עם המרחק בהדמיה הזאת.');
    api.onState(function (s) { if (s.prf != null) prf.set(s.prf); if (s.R != null) { far.R = s.R; api.redraw(); } if (s.stag != null) stag.set(!!s.stag); });
    api.keeps(function () { return far.R; }, function (v) { far.R = v; });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      if (cv.low || (!nar && h < 300)) return { x0: 16, x1: w - 16, yTrue: 44, yTime: 116, yA: 198, yB: 198, nar: false, low: true };
      return { x0: nar ? 16 : 30, x1: w - (nar ? 16 : 30), yTrue: nar ? 54 : 50, yTime: h * (nar ? 0.37 : 0.4), yA: h * (nar ? 0.63 : 0.66), yB: h * (nar ? 0.87 : 0.925), nar: nar };
    }
    function xTrue(L, km) { return L.x1 - (L.x1 - L.x0) * km / AMB_VIEW; }           // range grows to the left, like Hebrew text
    var hand = api.grab(cv, [{ at: function () { var L = lay(); return [xTrue(L, far.R), L.yTrue - 14]; },
      set: function (x) { var L = lay(); far.R = H.step((L.x1 - x) / (L.x1 - L.x0) * AMB_VIEW, 5, 5, AMB_VIEW); } }], { hint: 'גררו את המטרה הרחוקה' });
    api.scrub(cv, prf, { per: -4, min: 300, max: 3000 });
    function scope(ctx, L, y, p, label, C) {
      /* one display line: 0 to the unambiguous range of this PRF; each echo lands at (R mod Rua) */
      var Rua = H.runamb(p) / 1000, k;
      function xs(km) { return L.x1 - (L.x1 - L.x0) * km / Rua; }
      K.line(ctx, L.x0, y, L.x1, y, C.muted, 1.2);
      var step = Rua > 300 ? 100 : Rua > 120 ? 50 : 20;
      for (k = 0; k <= Rua; k += step) { K.line(ctx, xs(k), y - 3, xs(k), y + 3, C.muted, 1); if (!L.nar || k % (2 * step) === 0) K.text(ctx, String(k), xs(k), y + 14, C.muted, K.NUMS); }
      K.text(ctx, label, L.x1, y - 50, C.text, K.SMALL, 'right', true);
      [[NEAR_T, C.c], [far.R, C.b]].forEach(function (t) {
        var app = t[0] % Rua, ghost = t[0] >= Rua, x = xs(app);
        ctx.save(); ctx.fillStyle = t[1]; ctx.globalAlpha = ghost ? 0.55 : 1; ctx.fillRect(x - 2.5, y - 22, 5, 22); ctx.restore();
        if (ghost) K.tag(ctx, 'רוח', x, y - 30, C.b, K.SMALL, 'center', true);
      });
      return Rua;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, p = prf.value, k;
      ctx.clearRect(0, 0, w, h);
      var Rua = H.runamb(p) / 1000;
      /* 1. the true ranges, with the unambiguous range marked again and again */
      K.text(ctx, 'הטווח האמיתי, ק"מ', L.x1, L.yTrue - (L.low ? 34 : 38), C.muted, K.SMALL, 'right', true);
      K.line(ctx, L.x0, L.yTrue, L.x1, L.yTrue, C.line, 1.2);
      for (k = 0; k <= AMB_VIEW; k += 100) { K.line(ctx, xTrue(L, k), L.yTrue - 3, xTrue(L, k), L.yTrue + 3, C.muted, 1); if (!nar || k % 200 === 0) K.text(ctx, String(k), xTrue(L, k), L.yTrue + 14, C.muted, K.NUMS); }
      for (k = 1; k * Rua <= AMB_VIEW; k++) K.line(ctx, xTrue(L, k * Rua), L.yTrue - 22, xTrue(L, k * Rua), L.yTrue + 4, C.d, 1.2, [3, 3]);
      ctx.save(); ctx.fillStyle = C.c + '22'; ctx.fillRect(xTrue(L, Rua), L.yTrue - 22, L.x1 - xTrue(L, Math.min(Rua, AMB_VIEW)), 22); ctx.restore();
      K.dot(ctx, xTrue(L, NEAR_T), L.yTrue - 10, 5, C.c);
      H.plane(ctx, xTrue(L, far.R), L.yTrue - 14, C.b, nar ? 0.7 : 0.8);
      /* 2. the time line: pulses (blue) and the echoes they cause */
      var pri = 1e6 / p, span = 3.3 * pri, y = L.yTime;
      function xt(us) { return L.x1 - (L.x1 - L.x0) * us / span; }
      K.text(ctx, 'ציר הזמן: פולסים והדים', L.x1, y - 40, C.muted, K.SMALL, 'right', true);
      K.line(ctx, L.x0, y, L.x1, y, C.muted, 1.2);
      for (k = 0; k * pri <= span; k++) {
        ctx.save(); ctx.fillStyle = C.a; ctx.fillRect(xt(k * pri) - 2, y - 26, 4, 26); ctx.restore();
        [[NEAR_T, C.c], [far.R, C.b]].forEach(function (t) {
          var te = k * pri + H.timeOf(t[0] * 1000) * 1e6;
          if (te <= span) { ctx.save(); ctx.fillStyle = t[1]; ctx.fillRect(xt(te) - 1.5, y - 14, 3, 14); ctx.restore(); }
        });
        if (k < 3 && (!nar || k === 0)) K.text(ctx, 'PRI', (xt(k * pri) + xt((k + 1) * pri)) / 2, y + 14, C.a, K.NUMS);
      }
      if (nar) K.text(ctx, 'PRI = ' + H.time(pri * 1e-6), (L.x0 + L.x1) / 2, y + 30, C.a, K.NUMS);
      /* 3. what the radar shows */
      /* in a low place the two trains stand side by side, and the names of the colours beside the one line */
      var low = L.low, LA = low ? { x0: stag.value ? w / 2 + 14 : 150, x1: L.x1 } : L, LB = low ? { x0: L.x0, x1: w / 2 - 14 } : L;
      scope(ctx, LA, L.yA, p, stag.value ? (nar || low ? 'רכבת A, ‏' : 'מה המכ"ם מציג: רכבת A, ‏') + fmt(p) + ' הרץ' : 'מה המכ"ם מציג, ק"מ', C);
      if (stag.value) scope(ctx, LB, L.yB, p * STAGGER, 'רכבת B, ‏' + fmt(p * STAGGER) + ' הרץ', C);
      else K.legend(ctx, [[C.c, 'מטרה קרובה'], [C.b, 'מטרה רחוקה'], [C.a, 'פולס']], low ? 128 : w - 8, low ? L.yA - 38 : L.yA + 34, C);
      hand.paint(ctx);
      var app = far.R % Rua, ghost = far.R >= Rua, n = Math.floor(far.R / Rua);
      var txt = 'PRF של <b>' + fmt(p) + '</b> פולסים בשנייה: פולס כל <b>' + H.time(pri * 1e-6) + '</b>, והטווח החד-משמעי <b>' + fmt(Rua, Rua < 100 ? 1 : 0) + ' ק"מ</b>. ';
      if (!ghost) txt += 'המטרה הרחוקה, ב-' + fmt(far.R) + ' ק"מ, בתוך הטווח הזה: ההד שלה חוזר לפני הפולס הבא, והיא מוצגת <b>במקומה</b>.';
      else txt += 'המטרה הרחוקה, ב-' + fmt(far.R) + ' ק"מ, מחזירה הד אחרי ' + H.time(H.timeOf(far.R * 1000)) + ', כש' + (n === 1 ? 'הפולס הבא כבר יצא' : '-' + n + ' פולסים חדשים כבר יצאו') + '. המכ"ם מודד מהפולס האחרון ומציג אותה ב-<b>' + fmt(app, app < 10 ? 1 : 0) + ' ק"מ</b>: רוח.';
      if (stag.value && ghost) { var R2 = H.runamb(p * STAGGER) / 1000; txt += ' ברכבת B היא קופצת ל-<b>' + fmt(far.R % R2, 0) + ' ק"מ</b>, והמטרה הקרובה נשארת במקומה: כך מזהים רוח.'; }
      out.set(txt);
    });
  });

  /* =====================================================================================
     3. The radar equation: the echo falls with the fourth power of range (NEXRAD numbers, a 1 m^2 target).
     ===================================================================================== */
  Campus.sim('t2-r4', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.5);
    var rr = H.logSlider(api, { label: 'טווח', min: 10, max: 400, value: 50, unit: 'ק"מ', format: function (x) { return fmt(x); } });
    var one = api.toggle({ label: 'להשוואה: דרך אחת', value: true });
    var out = api.readout();
    api.note('המספרים של מכ"ם מזג אוויר: הספק שיא של 700 קילוואט, צלחת של 8.5 מטר, גל של 10.5 ס"מ. המטרה: שטח חתך של מטר רבוע אחד. בלי הפסדים באוויר ובמכשיר. שני הצירים לוגריתמיים.');
    api.onState(function (s) { if (s.R != null) { rr.set(s.R); ref = s.R; } });
    api.keeps(function () { return ref; }, function (v) { ref = v; });
    var ref = 50;
    function pr(R) { return H.radarEq(NEX.pt, NEX.gain, AE, 1, R * 1000); }
    function oneWay(R) { return pr(ref) * Math.pow(ref / R, 2); }                       // a 1/R^2 curve through the reference point, for comparison
    function box() { var w = cv.w, h = cv.h, nar = w < 480; return { x0: nar ? 56 : 74, y0: nar ? 40 : 28, x1: w - (nar ? 14 : 24), y1: h - (nar ? 74 : 46), xmin: 10, xmax: 400, ymin: 1e-14, ymax: 1e-6, xlog: true, ylog: true }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(rr.value), P.Y(pr(rr.value))]; },
      start: function () { ref = rr.value; },
      set: function (x) { var P = H.plot(box()); rr.set(K.clamp(H.tidy2(P.XI(x)), 10, 400)); } }], { hint: 'גררו את הנקודה לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, o = box(), P = H.plot(o), k, e, pts = [], q;
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      for (e = -14; e <= -6; e++) { K.line(ctx, o.x0, P.Y(Math.pow(10, e)), o.x1, P.Y(Math.pow(10, e)), 'rgba(255,255,255,0.07)', 1); if (!nar || e % 2 === 0) K.text(ctx, H.sci(Math.pow(10, e), 0).replace('1·', ''), o.x0 - 6, P.Y(Math.pow(10, e)), C.muted, K.NUMS, 'right'); }
      [10, 20, 50, 100, 200, 400].forEach(function (v) { K.line(ctx, P.X(v), o.y1, P.X(v), o.y1 + 4, C.muted, 1); K.text(ctx, String(v), P.X(v), o.y1 + 14, C.muted, K.NUMS); });
      K.text(ctx, 'טווח, ק"מ', (o.x0 + o.x1) / 2, o.y1 + 32, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'הספק ההד, וואט', o.x0 + 8, o.y0 - (nar ? 26 : 14), C.muted, K.SMALL, 'left', true);
      for (k = 0; k <= 60; k++) { q = 10 * Math.pow(40, k / 60); pts.push([P.X(q), P.Y(pr(q))]); }
      H.curve(ctx, pts, C.b, 2.6);
      if (one.value) { pts = []; for (k = 0; k <= 60; k++) { q = 10 * Math.pow(40, k / 60); pts.push([P.X(q), P.Y(oneWay(q))]); } H.curve(ctx, pts, C.a + 'aa', 1.6, [6, 4]); }
      var R = rr.value, v = pr(R);
      K.dot(ctx, P.X(ref), P.Y(pr(ref)), 4, C.muted);
      K.line(ctx, P.X(R), o.y1, P.X(R), P.Y(v), C.text + '55', 1, [2, 4]);
      K.dot(ctx, P.X(R), P.Y(v), 6, C.you);
      K.legend(ctx, [[C.b, 'ההד: הלוך וחזור, \u20661/R⁴\u2069']].concat(one.value ? [[C.a, 'דרך אחת בלבד, \u20661/R²\u2069']] : []), o.x1 - 6, o.y0 + 14, C);
      hand.paint(ctx);
      var ratio = R / ref, pw = Math.pow(ratio, 4);
      out.set('ב-<b>' + fmt(R) + ' ק"מ</b> חוזרים <b><span dir="ltr">' + H.sci(v, 1) + '</span> וואט</b> מתוך 700,000 ששודרו: חלק אחד מכל <b><span dir="ltr">' + H.sci(NEX.pt / v, 1) + '</span></b>. ' +
        (Math.abs(ratio - 1) < 0.01 ? 'גררו את הנקודה כדי להשוות לטווח אחר.' :
          'לעומת ' + fmt(ref) + ' ק"מ: המרחק גדל <b>' + H.times(ratio > 1 ? ratio : 1 / ratio) + '</b>, וההד ' + (ratio > 1 ? 'נחלש' : 'התחזק') + ' <b>' + H.times(ratio > 1 ? pw : 1 / pw) + '</b>' +
          (one.value ? ' (בדרך אחת בלבד היה ' + H.times(ratio > 1 ? ratio * ratio : 1 / (ratio * ratio)) + ').' : '.')));
    });
  });

  /* =====================================================================================
     4. Radar cross section: a sphere, a flat plate and a corner reflector of the same size, turned against the beam.
     ===================================================================================== */
  Campus.sim('t2-rcs', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.12 : 0.52);
    var shape = api.choice({ label: 'מטרה', value: 'corner', options: [{ value: 'sphere', label: 'כדור' }, { value: 'plate', label: 'לוח שטוח' }, { value: 'corner', label: 'מחזיר פינתי' }] });
    var size = api.slider({ label: 'גודל', min: 10, max: 100, step: 5, value: 30, unit: 'ס"מ', digits: 0 });
    var ang = api.slider({ label: 'סיבוב', min: -60, max: 60, step: 1, value: 0, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('גל של 3.1 ס"מ (תחום X). כדור: קוטר בגודל שנבחר. לוח: ריבוע בצלע הזאת, שמסתובב סביב ציר אחד. מחזיר פינתי: שלושה משולשים ניצבים זה לזה בצלע הזאת; ירידת העוצמה שלו עם הזווית מקורבת. הציור דו-ממדי.');
    api.onState(function (s) { if (s.shape) shape.set(s.shape); if (s.a != null) size.set(s.a); if (s.ang != null) ang.set(s.ang); });
    var LAM = H.BANDS.X.lam;
    function sigma(kind, a, th) {
      var t = th * D2R, kk = TAU / LAM, s;
      if (kind === 'sphere') return Math.PI * a * a / 4;                                        // radius a/2
      if (kind === 'plate') { s = H.sinc(kk * a * Math.sin(t)); return 4 * Math.PI * Math.pow(a, 4) / (LAM * LAM) * Math.pow(Math.cos(t) * s, 2); }
      var m = 4 * Math.PI * Math.pow(a, 4) / (3 * LAM * LAM), f = Math.max(0, 1 - Math.abs(th) / 50);   // trihedral: wide response, falling off past ~±40°
      return m * f * f;
    }
    function lay() { var w = cv.w, h = cv.h, nar = w < 480; return nar ? { cx: w * 0.55, cy: h * 0.27, S: Math.min(w * 0.22, 70), px0: 50, py0: h * 0.56, px1: w - 14, py1: h - 58, nar: nar } :
      { cx: w * 0.27, cy: h * 0.48, S: Math.min(w * 0.11, h * 0.26), px0: w * 0.5 + 40, py0: 40, px1: w - 20, py1: h - 40, nar: nar }; }
    function pbox(L) { return { x0: L.px0, y0: L.py0, x1: L.px1, y1: L.py1, xmin: -60, xmax: 60, ymin: 1e-4, ymax: 1e5, ylog: true }; }
    /* Handles: the tip of the target (turn it), and the point on the graph (move along the angle axis). */
    var hand = api.grab(cv, [
      { at: function () { var L = lay(), t = ang.value * D2R; return [L.cx + L.S * 1.15 * Math.sin(t), L.cy - L.S * 1.15 * Math.cos(t)]; },
        set: function (x, y) { var L = lay(), a = Math.atan2(x - L.cx, L.cy - y) * R2D; ang.set(H.step(a, 1, -60, 60)); } },
      { color: C.b, at: function () { var L = lay(), P = H.plot(pbox(L)); return [P.X(ang.value), P.Y(Math.max(1e-4, sigma(shape.value, size.value / 100, ang.value)))]; },
        set: function (x) { var L = lay(), P = H.plot(pbox(L)); ang.set(H.step(P.XI(x), 1, -60, 60)); } }
    ], { hint: 'גררו את קצה המטרה כדי לסובב אותה' });
    function rays(ctx, L, kind, t) {
      /* parallel rays from the radar (left), and where a few of them go after hitting the target */
      var S = L.S, k, y0, c = Math.cos(t), s = Math.sin(t), ex, ey;
      for (k = -2; k <= 2; k++) {
        y0 = L.cy + k * S * 0.32;
        if (kind === 'sphere') {
          var dy = (y0 - L.cy) / (S * 0.5); if (Math.abs(dy) >= 1) continue;
          ex = L.cx - S * 0.5 * Math.sqrt(1 - dy * dy);
          K.line(ctx, 6, y0, ex, y0, C.a + '99', 1.2);
          var nx = (ex - L.cx) / (S * 0.5), ny = (y0 - L.cy) / (S * 0.5), rx = 1 - 2 * nx * nx, ry = -2 * nx * ny;   // reflect (1, 0) about the normal
          K.arrow(ctx, ex, y0, ex + rx * S * 0.9, y0 + ry * S * 0.9, C.b + 'cc', 1.4);
        } else if (kind === 'plate') {
          /* the plate: a segment through the centre, perpendicular to the direction t (t = 0 faces the radar) */
          var px = -s, py = c, dd = (y0 - L.cy) / (py || 1e-9); if (Math.abs(dd) > S * 0.5 || Math.abs(py) < 0.05) continue;
          ex = L.cx + px * dd; ey = y0;
          K.line(ctx, 6, y0, ex, ey, C.a + '99', 1.2);
          var nX = -c, nY = -s;                                  // the plate's normal, toward the radar when t = 0
          var dot = 1 * nX, rX = 1 - 2 * dot * nX, rY = -2 * dot * nY;
          K.arrow(ctx, ex, ey, ex + rX * S * 0.9, ey + rY * S * 0.9, C.b + 'cc', 1.4);
        } else {
          traceCorner(ctx, [L.cx + S * 0.3, L.cy], S * 0.85, t, y0, C, 6);
        }
      }
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = lay(), nar = L.nar, kind = shape.value, a = size.value / 100, t = ang.value * D2R, S = L.S, k, e;
      ctx.clearRect(0, 0, w, h);
      K.text(ctx, 'הגל מהמכ"ם', 8, L.cy - S - 14, C.a, K.SMALL, 'left', true);
      rays(ctx, L, kind, t);
      /* the target */
      ctx.save(); ctx.translate(L.cx, L.cy); ctx.rotate(t); ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.fillStyle = C.text + '22';
      if (kind === 'sphere') { ctx.beginPath(); ctx.arc(0, 0, S * 0.5, 0, TAU); ctx.fill(); ctx.stroke(); }
      else if (kind === 'plate') { ctx.beginPath(); ctx.moveTo(0, -S * 0.5); ctx.lineTo(0, S * 0.5); ctx.stroke(); }
      ctx.restore();
      if (kind === 'corner') { var d1 = [Math.cos(Math.PI * 0.75 + t), Math.sin(Math.PI * 0.75 + t)], d2 = [Math.cos(Math.PI * 1.25 + t), Math.sin(Math.PI * 1.25 + t)], V = [L.cx + S * 0.3, L.cy];
        ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(V[0] + d1[0] * S * 0.85, V[1] + d1[1] * S * 0.85); ctx.lineTo(V[0], V[1]); ctx.lineTo(V[0] + d2[0] * S * 0.85, V[1] + d2[1] * S * 0.85); ctx.stroke(); ctx.restore(); }
      /* the graph: sigma against angle */
      var o = pbox(L), P = H.plot(o), pts = [], q;
      H.frame(ctx, o, C);
      for (e = -4; e <= 5; e++) { K.line(ctx, o.x0, P.Y(Math.pow(10, e)), o.x1, P.Y(Math.pow(10, e)), 'rgba(255,255,255,0.07)', 1); if (e % 2 === 0) K.text(ctx, e >= 0 ? fmt(Math.pow(10, e)) : H.sci(Math.pow(10, e), 0).replace('1·', ''), o.x0 - 5, P.Y(Math.pow(10, e)), C.muted, K.NUMS, 'right'); }
      [-60, -30, 0, 30, 60].forEach(function (v) { K.text(ctx, v + '°', P.X(v), o.y1 + 13, C.muted, K.NUMS); });
      K.text(ctx, 'שטח חתך, מ"ר, לפי זווית הסיבוב', (o.x0 + o.x1) / 2, o.y0 - 16, C.muted, K.SMALL, 'center', true);
      ['sphere', 'plate', 'corner'].forEach(function (kd) {
        pts = []; for (k = 0; k <= 240; k++) { q = -60 + k / 2; pts.push(P.at(q, sigma(kd, a, q))); }
        H.curve(ctx, pts, kd === kind ? C.b : 'rgba(255,255,255,0.18)', kd === kind ? 2.2 : 1.2);
      });
      var sg = sigma(kind, a, ang.value);
      K.dot(ctx, P.X(ang.value), P.Y(Math.max(1e-4, sg)), 5, C.you);
      hand.paint(ctx);
      var eq = 2 * Math.sqrt(sg / Math.PI), sph = sigma('sphere', a, 0);
      out.set((kind === 'sphere' ? 'כדור בקוטר <b>' + fmt(size.value) + ' ס"מ</b>' : kind === 'plate' ? 'לוח שטוח בצלע <b>' + fmt(size.value) + ' ס"מ</b>' : 'מחזיר פינתי בצלע <b>' + fmt(size.value) + ' ס"מ</b>') +
        ', מסובב ב-<b>' + Math.abs(ang.value) + '°</b>: שטח החתך <b>' + (sg >= 0.1 ? fmt(sg, sg < 10 ? 1 : 0) : '<span dir="ltr">' + H.sci(sg, 1) + '</span>') + ' מ"ר</b>. ' +
        (sg < 1e-4 ? 'מהכיוון הזה <b>כמעט שום דבר</b> לא חוזר אל המכ"ם.' : 'למכ"ם הוא נראה כמו כדור בקוטר <b>' + H.len(eq) + '</b>' + (kind === 'sphere' ? '.' : ', ' + (sg >= sph ? 'חזק ' + H.times(sg / sph) : 'חלש ' + H.times(sph / Math.max(sg, 1e-12))) + ' מכדור באותו גודל.')));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* PRI and the receive window: pulse, silence, pulse. */
  Campus.gloss('g-pri', function (host, api) {
    var C = api.colors, cv = api.canvas(0.36);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 16, x1 = w - 16, y = h * 0.6, P = (x1 - x0) / 2.6, k, x;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, x0, y, x1, y, C.muted, 1.2);
      for (k = 0; k < 3; k++) {
        x = x1 - k * P;
        ctx.save(); ctx.fillStyle = C.a; ctx.fillRect(x - 10, y - 30, 10, 30); ctx.restore();
        if (k < 2) { ctx.save(); ctx.fillStyle = C.c + '22'; ctx.fillRect(x - P + 2, y - 30, P - 14, 30); ctx.restore(); K.text(ctx, 'חלון קליטה', x - P / 2 - 4, y - 15, C.c, K.SMALL, 'center', true); }
        ctx.save(); ctx.fillStyle = C.b; ctx.fillRect(x - P * 0.55, y - 12, 4, 12); ctx.restore();
      }
      K.arrow(ctx, x1 - 5, y + 16, x1 - P - 5, y + 16, C.a, 1.3); K.arrow(ctx, x1 - P - 5, y + 16, x1 - 5, y + 16, C.a, 1.3);
      K.text(ctx, 'PRI = 1 / PRF', x1 - P / 2, y + 30, C.a, K.NUMS);
      K.text(ctx, 'זמן ←', x0 + 4, y + 30, C.muted, K.SMALL, 'left', true);
    });
  });
  /* Ambiguity: a far echo lands in the next receive window, at a short apparent range. */
  Campus.gloss('g-ambig', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    var R = api.slider({ label: 'טווח', min: 10, max: 400, step: 5, value: 200, unit: 'ק"מ', digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 16, x1 = w - 16, Rua = 150, y1 = h * 0.35, y2 = h * 0.78, k;
      function xa(km) { return x1 - (x1 - x0) * km / 450; }
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, x0, y1, x1, y1, C.muted, 1.2);
      for (k = 1; k <= 3; k++) K.line(ctx, xa(k * Rua), y1 - 16, xa(k * Rua), y1 + 4, C.d, 1.2, [3, 3]);
      K.dot(ctx, xa(R.value), y1 - 7, 5, C.b);
      K.text(ctx, 'אמיתי', x1, y1 - 24, C.muted, K.SMALL, 'right', true);
      function xb(km) { return x1 - (x1 - x0) * km / Rua; }
      K.line(ctx, x0, y2, x1, y2, C.muted, 1.2);
      K.dot(ctx, xb(R.value % Rua), y2 - 7, 5, C.b);
      K.text(ctx, 'על המסך (טווח חד-משמעי 150 ק"מ)', x1, y2 - 24, C.muted, K.SMALL, 'right', true);
      K.line(ctx, xa(R.value), y1, xb(R.value % Rua), y2 - 12, C.b + '77', 1, [3, 3]);
    });
  });
  /* Corner reflector: whatever the angle, the ray comes back the way it came. */
  Campus.gloss('g-corner', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w * 0.62, cy = h / 2, S = Math.min(w, h) * 0.36, a = 0.35 * Math.sin(t * 0.7);
      ctx.clearRect(0, 0, w, h);
      /* the corner: two mirrors at right angles, turned by a */
      var dd = [-0.45, -0.2, 0.2, 0.45].map(function (f) { return traceCorner(ctx, [cx, cy], S, a, cy + f * S, C, 10); })[0];
      K.line(ctx, cx, cy, cx + dd[0][0] * S, cy + dd[0][1] * S, C.text, 3); K.line(ctx, cx, cy, cx + dd[1][0] * S, cy + dd[1][1] * S, C.text, 3);
      K.text(ctx, 'הגל מהמכ"ם', 10, 14, C.a, K.SMALL, 'left', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
})();
