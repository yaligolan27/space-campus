/* Chapter 5, topic 4: maneuvers. Delta-v and propellant, the two-burn (Hohmann) transfer, the plane change. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, D2R = K.D2R, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H0 = 420;                               // km, the starting orbit of every maneuver in this topic (the space station's altitude)
  var R0 = K.RE + H0, V0 = K.vcirc(R0);
  var ENG = {                                 // typical specific impulse, seconds
    hyd: [220, 'מנוע הידרזין קטן', 'b'],
    bi: [320, 'מנוע כימי דו-רכיבי', 'c'],
    el: [1600, 'מנוע חשמלי', 'e']
  };
  var WHERE = {
    leo: [V0, 'במסלול נמוך, בגובה 420 ק"מ'],
    geo: [K.vcirc(K.R_GEO), 'במסלול הגאוסטציונרי'],
    apo: [K.vis(K.R_GEO, (R0 + K.R_GEO) / 2), 'באפוגיאה של מסלול מעבר, בגובה הגאוסטציונרי']
  };
  /* Altitude (km) that the same delta-v (m/s) would buy as a two-burn climb from H0. */
  function climbFor(dv) {
    var lo = H0, hi = 400000, k, m;
    for (k = 0; k < 50; k++) { m = (lo + hi) / 2; if (H.hohmann(R0, K.RE + m).dv * 1000 < dv) lo = m; else hi = m; }
    return lo;
  }

  /* =====================================================================================
     1. What a velocity change costs in propellant: the rocket equation.
     ===================================================================================== */
  Campus.sim('t4-fuel', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.52), eng = 'hyd';
    var dv = H.logSlider(api, { label: 'שינוי מהירות', min: 0.5, max: 10000, value: 100, unit: 'מ/ש' });
    var pick = api.choice({ label: 'מנוע', options: [{ value: 'hyd', label: 'הידרזין' }, { value: 'bi', label: 'דו-רכיבי' }, { value: 'el', label: 'חשמלי' }], value: 'hyd', onChange: function (v) { eng = v; } });
    var out = api.readout();
    api.note('משוואת הרקטה, לשלושה מנועים טיפוסיים: דחף סגולי של 220, 320 ו-1,600 שניות. החישוב מניח פעימה קצרה. מנוע חשמלי חסכוני מאוד, אבל הדחף שלו זעיר, ותמרון גדול נמשך איתו שבועות או חודשים. ציר שינוי המהירות לוגריתמי.');
    api.onState(function (s) { if (s.eng != null && ENG[s.eng]) pick.set(s.eng); if (s.dv != null) dv.set(s.dv); });
    function box() { return { x0: 48, y0: cv.w < 480 ? 112 : 64, x1: cv.w - 14, y1: cv.h - 40, xmin: 0.5, xmax: 10000, xlog: true, ymin: 0, ymax: 1 }; }
    function bar() { return { x0: 14, x1: cv.w - 14, y: cv.w < 480 ? 66 : 14, h: 24 }; }
    function setDv(v) { dv.set(K.clamp(H.tidy2(K.clamp(v, 0.5, 10000)), 0.5, 10000)); }
    /* Two handles: the gold point slides along the curve (velocity change), and the edge of the propellant in the bar above sets the
       share of propellant, from which the rocket equation gives the velocity change. */
    var hand = api.grab(cv, [
      { at: function () { var P = H.plot(box()); return [P.X(dv.value), P.Y(H.propFrac(dv.value, ENG[eng][0]))]; },
        set: function (x) { setDv(H.plot(box()).XI(x)); } },
      { get color() { return C[ENG[eng][2]]; }, at: function () { var b = bar(); return [b.x1 - (b.x1 - b.x0) * H.propFrac(dv.value, ENG[eng][0]), b.y + b.h / 2]; },
        set: function (x) { var b = bar(), f = K.clamp((b.x1 - x) / (b.x1 - b.x0), 0, 0.9999); setDv(-Math.log(1 - f) * ENG[eng][0] * H.G0); } }
    ], { hint: 'גררו את הנקודה, או את גבול הדלק בפס' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, o = box(), P = H.plot(o), k, x, pts, v;
      var f = H.propFrac(dv.value, ENG[eng][0]);
      ctx.clearRect(0, 0, w, h);
      /* one tonne at the moment of the burn */
      var B = bar(), bx0 = B.x0, bx1 = B.x1, by = B.y, bh = B.h, cut = bx1 - (bx1 - bx0) * f;
      ctx.save(); ctx.fillStyle = C.a + '88'; ctx.fillRect(bx0, by, cut - bx0, bh); ctx.fillStyle = C[ENG[eng][2]]; ctx.fillRect(cut, by, bx1 - cut, bh);
      ctx.strokeStyle = C.line; ctx.strokeRect(bx0 + 0.5, by + 0.5, bx1 - bx0, bh); ctx.restore();
      K.text(ctx, 'לוויין של טון אחד: כמה ממנו דלק לתמרון הזה', bx1, by + bh + 13, C.muted, K.SMALL, 'right', true);
      if (nar) K.legend(ctx, [[C[ENG[eng][2]], 'דלק'], [C.a + '88', 'כל השאר']], w - 10, 16, C);
      H.frame(ctx, o, C);
      for (v = 0; v <= 1.001; v += 0.25) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), 'rgba(255,255,255,0.07)', 1); K.text(ctx, Math.round(v * 100) + '%', o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); }
      [1, 10, 100, 1000, 10000].forEach(function (q) {
        K.line(ctx, P.X(q), o.y1, P.X(q), o.y1 + 4, C.muted, 1);
        K.text(ctx, fmt(q), q === 10000 ? o.x1 + 10 : P.X(q), o.y1 + 14, C.muted, K.NUMS, q === 10000 ? 'right' : 'center');
      });
      K.text(ctx, 'שינוי המהירות, מטר בשנייה', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'חלק הדלק במסה', o.x0 + 8, o.y0 + 13, C.muted, K.SMALL, 'left', true);
      ['el', 'bi', 'hyd'].forEach(function (e) {
        pts = []; for (k = 0; k <= 90; k++) { x = 0.5 * Math.pow(20000, k / 90); pts.push([P.X(x), P.Y(H.propFrac(x, ENG[e][0]))]); }
        H.curve(ctx, pts, C[ENG[e][2]] + (e === eng ? '' : '66'), e === eng ? 2.8 : 1.4);
      });
      x = P.X(dv.value);
      K.line(ctx, x, o.y0, x, o.y1, C.text + '66', 1, [2, 4]);
      K.dot(ctx, x, P.Y(f), 6, C.you); K.ring(ctx, x, P.Y(f), 6, C.text, 1.5);
      hand.paint(ctx);
      var other = eng === 'el' ? 'hyd' : 'el', f2 = H.propFrac(dv.value, ENG[other][0]);
      out.set('שינוי מהירות של <b>' + fmt(dv.value, dv.value < 10 ? 1 : 0) + ' מ/ש</b> ב' + ENG[eng][1] + ': <b>' + fmt(f * 100, f < 0.1 ? 1 : 0) + '%</b> מהמסה של הלוויין ברגע התמרון היא דלק, <b>' + fmt(f * 1000, f < 0.01 ? 1 : 0) + ' ק"ג</b> מכל טון. באותו תמרון, ' + ENG[other][1] + ' צורך <b>' + fmt(f2 * 1000, f2 < 0.01 ? 1 : 0) + ' ק"ג</b>.');
    });
  });

  /* =====================================================================================
     2. From one circular orbit to a higher one: two burns, half a revolution apart.
     ===================================================================================== */
  Campus.sim('t4-hohmann', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.6), stage = 0, clock = 0;
    var alt = K.altSlider(api, { min: 500, max: 36000, value: 4500, label: 'גובה היעד' });
    var st = api.choice({ label: 'שלב', options: [{ value: 0, label: 'לפני' }, { value: 1, label: 'פעימה אחת' }, { value: 2, label: 'שתי פעימות' }], value: 0, onChange: function (v) { stage = v; clock = 0; } });
    var out = api.readout();
    api.note('בקנה מידה. שתי הפעימות מחושבות כרגעיות, ושני המסלולים המעגליים באותו מישור. הלוויין נע בהדמיה מהר מהמציאות, אבל היחס בין המהירויות שלו בנקודות השונות נשמר.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.stage != null) st.set(s.stage); });
    /* The picture zooms to fit the target orbit. While the target ring is dragged the zoom is frozen (hold), so the ring follows the pointer. */
    var hold = null;
    function geo() { var w = cv.w, h = cv.h, top = w < 480 ? 78 : 10; return { cx: w / 2, cy: top + (h - top - 10) / 2, sc: hold || Math.min((w - 20) / 2, (h - top - 10) / 2) / (K.RE + alt.h) }; }
    var hand = api.grab(cv, [{ color: C.c,
      at: function () { var g = geo(), r = (K.RE + alt.h) * g.sc; return [g.cx + r * Math.SQRT1_2, g.cy + r * Math.SQRT1_2]; },
      hit: function (x, y) { var g = geo(); return Math.abs(Math.hypot(x - g.cx, y - g.cy) - (K.RE + alt.h) * g.sc); },
      start: function () { hold = geo().sc; },
      set: function (x, y) {
        var g = geo(), v = H.tidyAlt(Math.hypot(x - g.cx, y - g.cy) / g.sc - K.RE);
        alt.set(Math.abs(v - K.H_GEO) < 250 ? K.H_GEO : K.clamp(v, 500, 36000));
      },
      end: function () { hold = null; draw(); } }], { hint: 'גררו את מסלול היעד פנימה או החוצה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, r2 = K.RE + alt.h, T = H.hohmann(R0, r2), g = geo();
      var sc = g.sc, cx = g.cx, cy = g.cy, e = (r2 - R0) / (r2 + R0), c = T.at - R0, b = Math.sqrt(T.at * T.at - c * c), p, M, E, per;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, K.RE * sc, C);
      K.ring(ctx, cx, cy, R0 * sc, C.a, stage === 0 ? 2.4 : 1.4, stage === 0 ? null : [4, 4]);
      K.ring(ctx, cx, cy, r2 * sc, C.c, stage === 2 ? 2.4 : 1.4, stage === 2 ? null : [4, 4]);
      if (stage > 0) {
        ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = stage === 1 ? 2.4 : 1.8; ctx.beginPath();
        ctx.ellipse(cx - c * sc, cy, T.at * sc, b * sc, 0, stage === 1 ? 0 : Math.PI, stage === 1 ? TAU : TAU); ctx.stroke(); ctx.restore();
        K.arrow(ctx, cx + R0 * sc, cy, cx + R0 * sc, cy - 30, C.b, 3);
        K.dot(ctx, cx + R0 * sc, cy, 4, C.b);
      }
      if (stage === 2) { K.arrow(ctx, cx - r2 * sc, cy, cx - r2 * sc, cy + 30, C.b, 3); K.dot(ctx, cx - r2 * sc, cy, 4, C.b); }
      /* the satellite */
      if (stage === 0) { M = clock * 0.9; p = [cx + R0 * sc * Math.cos(M), cy - R0 * sc * Math.sin(M)]; }
      else if (stage === 2) { per = K.period(r2) / K.period(R0); M = Math.PI + clock * 0.9 / per; p = [cx + r2 * sc * Math.cos(M), cy - r2 * sc * Math.sin(M)]; }
      else { per = K.period(T.at) / K.period(R0); M = clock * 0.9 / per; E = K.kepler(M, e); p = [cx + T.at * (Math.cos(E) - e) * sc, cy - b * Math.sin(E) * sc]; }
      K.sat(ctx, p[0], p[1], C);
      K.legend(ctx, [[C.a, 'מסלול ההתחלה, 420 ק"מ'], [C.you, 'מסלול המעבר'], [C.c, 'מסלול היעד'], [C.b, 'פעימת מנוע']], w - 10, 16, C);
      hand.paint(ctx);
      if (stage === 0) out.set('הלוויין במסלול מעגלי בגובה <b>420 ק"מ</b>, במהירות של <b>' + fmt(T.v1, 2) + ' ק"מ בשנייה</b>. היעד: מסלול מעגלי בגובה <b>' + fmt(alt.h) + ' ק"מ</b>, שבו המהירות היא <b>' + fmt(T.v2, 2) + ' ק"מ בשנייה</b> בלבד. עברו לשלב הבא ותנו פעימה.');
      else if (stage === 1) out.set('פעימה אחת בכיוון התנועה: <b>' + fmt(T.dv1 * 1000, 0) + ' מ/ש</b>. הצד הנגדי של המסלול עלה לגובה <b>' + fmt(alt.h) + ' ק"מ</b>, אבל נקודת הפעימה נשארה בגובה <b>420 ק"מ</b>, והלוויין חוזר אליה בכל הקפה. זה עוד לא מסלול מעגלי. בנקודה הגבוהה הוא נע רק ב-<b>' + fmt(T.va, 2) + ' ק"מ בשנייה</b>, לאט מדי בשביל להישאר שם.');
      else out.set('פעימה שנייה בנקודה הגבוהה, <b>' + K.dur(T.time) + '</b> אחרי הראשונה: עוד <b>' + fmt(T.dv2 * 1000, 0) + ' מ/ש</b> בכיוון התנועה. עכשיו גם הצד השני עלה, והמסלול מעגלי בגובה <b>' + fmt(alt.h) + ' ק"מ</b>. המחיר הכולל: <b>' + fmt(T.dv * 1000, 0) + ' מ/ש</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { clock += dt; draw(); });
  });

  /* =====================================================================================
     3. Turning the plane: the triangle of velocities.
     ===================================================================================== */
  Campus.sim('t4-plane', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5), where = 'leo';
    var di = api.slider({ label: 'שינוי נטייה', min: 0, max: 90, step: 0.5, value: 10, unit: '°', digits: 1 });
    var wh = api.choice({ label: 'איפה', options: [{ value: 'leo', label: 'מסלול נמוך' }, { value: 'geo', label: 'גאוסטציונרי' }, { value: 'apo', label: 'אפוגיאה גבוהה' }], value: 'leo', onChange: function (v) { where = v; } });
    var out = api.readout();
    api.note('מבט מלמעלה על נקודת התמרון: שני החצים הם המהירות לפני הסיבוב ואחריו, באותו גודל, והחץ הכתום הוא מה שהמנוע צריך להוסיף. האורכים בקנה מידה, ביחס למהירות במסלול נמוך. התמרון מחושב כפעימה אחת שמשנה רק את הכיוון.');
    api.onState(function (s) { if (s.where != null && WHERE[s.where]) wh.set(s.where); if (s.di != null) di.set(s.di); });
    function geo() { var w = cv.w, h = cv.h, L0 = Math.min(w - 70, h - (w < 480 ? 78 : 14) - 34); return { L0: L0, L: L0 * WHERE[where][0] / V0, ox: (w - L0) / 2, oy: h - 22 }; }
    /* The head of the green arrow (the velocity after the turn) is a handle: turning it sets the change of inclination. */
    var hand = api.grab(cv, [{ color: C.c, at: function () { var g = geo(), a = di.value * D2R; return [g.ox + g.L * Math.cos(a), g.oy - g.L * Math.sin(a)]; },
      set: function (x, y) { var g = geo(); di.set(H.step(Math.atan2(g.oy - y, Math.max(0, x - g.ox)) * K.R2D, 0.5, 0, 90)); } }], { hint: 'גררו את ראש החץ הירוק' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, v = WHERE[where][0], a = di.value * D2R, g = geo();
      var L0 = g.L0, L = g.L;
      var ox = g.ox, oy = g.oy, x1 = ox + L, y1 = oy, x2 = ox + L * Math.cos(a), y2 = oy - L * Math.sin(a);
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, ox, oy, ox + L0, oy, C.muted + '55', 1, [2, 5]);
      if (a > 0.02) { ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ox, oy, Math.min(46, L * 0.4), -a, 0); ctx.stroke(); ctx.restore(); K.text(ctx, fmt(di.value, 1) + '°', ox + Math.min(46, L * 0.4) + 6, oy + 14, C.muted, K.NUMS, 'center'); }   // under the 'before' arrow, clear of the 'after' arrow at any angle
      K.arrow(ctx, ox, oy, x1, y1, C.a, 3.5);
      K.arrow(ctx, ox, oy, x2, y2, C.c, 3.5);
      if (a > 0.004) K.arrow(ctx, x1, y1, x2, y2, C.b, 3.5);
      K.dot(ctx, ox, oy, 4, C.text);
      K.legend(ctx, [[C.a, 'המהירות לפני'], [C.c, 'המהירות אחרי'], [C.b, 'מה שהמנוע מוסיף']], w - 10, nar ? Math.max(16, y2 - 76) : 16, C);      /* in a tall place it stays near the arrows */
      hand.paint(ctx);
      var dv = H.planeDv(v, di.value) * 1000;
      if (di.value === 0) out.set(WHERE[where][1] + ' המהירות היא <b>' + fmt(v, 2) + ' ק"מ בשנייה</b>. הזיזו את המחוון כדי לסובב את מישור המסלול.');
      else out.set('סיבוב של <b>' + fmt(di.value, 1) + '°</b> ' + WHERE[where][1] + ', שם המהירות היא <b>' + fmt(v, 2) + ' ק"מ בשנייה</b>, עולה <b>' + fmt(dv, 0) + ' מ/ש</b>: <b>' + fmt(dv / (v * 10), 0) + '%</b> מהמהירות עצמה. במחיר הזה לוויין נמוך יכול להעלות את המסלול שלו מ-420 ק"מ ל-<b>' + fmt(Math.round(climbFor(dv) / 10) * 10) + ' ק"מ</b>.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Delta-v: the burn adds a small vector to the velocity; its direction decides what changes. */
  Campus.gloss('g-dv', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7);
    var dir = api.slider({ label: 'כיוון הפעימה', min: 0, max: 360, step: 5, value: 60, unit: '°', digits: 0 });
    /* The head of the burn arrow is a handle: turning it round sets the direction of the burn. */
    var hand = api.grab(cv, [{ color: C.b, at: function () { var x1 = cv.w * 0.62, oy = cv.h / 2 + 20, d = cv.w * 0.21, a = dir.value * D2R; return [x1 + d * Math.cos(a), oy - d * Math.sin(a)]; },
      set: function (x, y) { var a = Math.atan2(cv.h / 2 + 20 - y, x - cv.w * 0.62) * K.R2D; dir.set(H.step((a + 360) % 360, 5, 0, 360)); } }], { hint: 'גררו את ראש הפעימה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, L = w * 0.5, ox = w * 0.12, oy = h / 2 + 20, a = dir.value * D2R, d = L * 0.42, x1 = ox + L, x2 = x1 + d * Math.cos(a), y2 = oy - d * Math.sin(a);
      ctx.clearRect(0, 0, w, h);
      K.arrow(ctx, ox, oy, x1, oy, C.a, 3);
      K.arrow(ctx, x1, oy, x2, y2, C.b, 3);
      K.arrow(ctx, ox, oy, x2, y2, C.c, 2, [5, 4]);
      K.legend(ctx, [[C.a, 'המהירות לפני'], [C.b, 'הפעימה'], [C.c, 'המהירות אחרי']], w - 4, 10, C);
      hand.paint(ctx);
    });
  });
  /* Hohmann transfer: half an ellipse that touches both circles. */
  Campus.gloss('g-hohmann', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8);
    var ratio = api.slider({ label: 'יחס הרדיוסים', min: 1.2, max: 5, step: 0.1, value: 2.5, digits: 1, format: function (v) { return 'פי ' + v.toFixed(1); } });
    /* The inner circle is a handle (anywhere along it): pulling it in or out sets the ratio of the radii. */
    var hand = api.grab(cv, [{ color: C.a,
      at: function () { var r1 = Math.min(cv.w, cv.h) * 0.45 / ratio.value; return [cv.w / 2 - r1 * 0.5, cv.h / 2 + r1 * 0.866]; },
      hit: function (x, y) { return Math.abs(Math.hypot(x - cv.w / 2, y - cv.h / 2) - Math.min(cv.w, cv.h) * 0.45 / ratio.value); },
      set: function (x, y) { ratio.set(H.step(Math.min(cv.w, cv.h) * 0.45 / Math.max(1, Math.hypot(x - cv.w / 2, y - cv.h / 2)), 0.1, 1.2, 5)); } }],
      { hint: 'גררו את המסלול הפנימי' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, r2 = Math.min(w, h) * 0.45, r1 = r2 / ratio.value, a = (r1 + r2) / 2, c = a - r1, b = Math.sqrt(a * a - c * c);
      ctx.clearRect(0, 0, w, h);
      K.dot(ctx, cx, cy, Math.min(r1 * 0.7, 12), C.a + 'aa');
      K.ring(ctx, cx, cy, r1, C.a, 1.6); K.ring(ctx, cx, cy, r2, C.c, 1.6);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(cx - c, cy, a, b, 0, Math.PI, TAU); ctx.stroke(); ctx.restore();
      K.dot(ctx, cx + r1, cy, 4.5, C.b); K.dot(ctx, cx - r2, cy, 4.5, C.b);
      hand.paint(ctx);
    });
  });
  /* Plane change: two rings that share the line of nodes and differ in tilt. */
  Campus.gloss('g-plane', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8);
    var di = api.slider({ label: 'שינוי נטייה', min: 0, max: 60, step: 1, value: 20, unit: '°', digits: 0 });
    /* The southernmost point of the green ring is a handle: dragging it tilts the ring (api.nearest on the globe of the last frame). */
    var lastG = null;
    function low(G, d) { return G.P(-(30 + d), -90, 1.45); }
    var hand = api.grab(cv, [{ color: C.c, at: function () { if (!lastG) return null; var p = low(lastG, di.value); return p.hid ? null : [p.x, p.y]; },
      set: function (x, y) { if (lastG) di.set(H.step(api.nearest(function (d) { return low(lastG, d); }, 0, 60, 60, x, y), 1, 0, 60)); } }],
      { hint: 'גררו את הטבעת הירוקה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.26, rho = 1.45, G, a, b;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, R, C, { lat0: 22, lon0: -35 });
      G = lastG = K.globe(ctx, cx, cy, R, C, { lat0: 22, lon0: -35 }, { bare: true });
      a = G.P(0, 0, rho); b = G.P(0, 180, rho);
      K.line(ctx, a.x, a.y, b.x, b.y, C.muted, 1, [3, 4]);
      G.path(K.ring3(30, 0, 90), C.a, 2.2, { rho: rho, back: C.a + '55' });
      G.path(K.ring3(30 + di.value, 0, 90), C.c, 2.2, { rho: rho, back: C.c + '55' });
      K.dot(ctx, a.x, a.y, 4.5, C.b);
      hand.paint(ctx);
    });
  });
})();
