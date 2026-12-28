/* Chapter 11, topic 2: the receiver's clock offset and the fourth satellite. Pseudoranges, the iterative fix, relativity. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH11, fmt = K.fmt, TAU = 2 * Math.PI;
  var KM_US = H.US_M / 1000;     // km of range per microsecond: 0.2998
  var AREA = { w: 100, h: 62 };  // km, the flat area of t2-bias and t2-solve

  function fit(cv, W, Hh, m) {
    var s = Math.min((cv.w - 2 * m) / W, (cv.h - 2 * m) / Hh), ox = (cv.w - W * s) / 2, oy = (cv.h - Hh * s) / 2;
    return { s: s, X: function (x) { return ox + x * s; }, Y: function (y) { return oy + y * s; }, XI: function (px) { return (px - ox) / s; }, YI: function (py) { return (py - oy) / s; } };
  }
  function area(ctx, f, C) {
    ctx.save(); ctx.fillStyle = C.a + '0c'; ctx.fillRect(f.X(0), f.Y(0), AREA.w * f.s, AREA.h * f.s);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(f.X(0) + 0.5, f.Y(0) + 0.5, AREA.w * f.s, AREA.h * f.s); ctx.restore();
  }
  function clip(ctx, f) { ctx.save(); ctx.beginPath(); ctx.rect(f.X(0), f.Y(0), AREA.w * f.s, AREA.h * f.s); ctx.clip(); }
  /* The point nearest to P among the crossings of each pair of circles: three points that coincide when the circles meet in one point. */
  function corners(T, r, P) {
    var out = [], k, X;
    for (k = 0; k < 3; k++) {
      X = H.cross(T[k], r[k], T[(k + 1) % 3], r[(k + 1) % 3]);
      if (!X.length) return null;
      out.push(H.dist(X[0], P) < H.dist(X[1], P) ? X[0] : X[1]);
    }
    return out;
  }

  /* =====================================================================================
     1. Clock offset: a receiver clock that runs ahead adds the same distance to every range. Only the right guess makes the circles meet.
     ===================================================================================== */
  Campus.sim('t2-bias', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.7 : 0.56);
    var T = [[16, 14], [86, 18], [50, 56]], P = [44, 30], cols = [C.a, C.b, C.c], names = ['A', 'B', 'C'], bias = 23;
    var g = api.slider({ label: 'ניחוש היסט השעון', min: -40, max: 80, step: 0.5, value: 0, unit: 'מיקרו-שניות', digits: 1 });
    api.button('שעון חדש', function () { var nb; do { nb = Math.round(-30 + Math.random() * 100); } while (Math.abs(nb - bias) < 8); bias = nb; });
    var out = api.readout();
    api.note('המקלט מודד זמני הגעה בשעון שלו, ששונה מהשעון של המשדרים ב"היסט" שאינו ידוע לו. כאן המשדרים על הקרקע, במישור, וכל השאר מדויק; ההיסט האמיתי מוגרל מחדש בכפתור "שעון חדש".');
    api.onState(function (s) { if (s.bias != null) bias = s.bias; if (s.g != null) g.set(s.g); });
    api.keeps(function () { return bias; }, function (v) { bias = v; });
    var F = null;
    function lay() { F = fit(cv, AREA.w, AREA.h, K.narrow() ? 12 : 20); return F; }
    function pr(k) { return H.dist(P, T[k]) + bias * KM_US; }                                   // km, what the receiver measures
    function rad(k) { return pr(k) - g.value * KM_US; }                                          // km, the circle drawn with the guess
    /* Each circle's rim is a handle: dragging it to a new radius sets the guess. */
    function rim(k) {
      return { color: cols[k], r: 14,
        at: function () { var f = F || lay(), a = Math.atan2(P[1] - T[k][1], P[0] - T[k][0]) + 0.5, rr = Math.max(0, rad(k)); return [f.X(T[k][0] + rr * Math.cos(a)), f.Y(T[k][1] + rr * Math.sin(a))]; },
        hit: function (x, y) { var f = F || lay(), d = Math.hypot(x - f.X(T[k][0]), y - f.Y(T[k][1])); return Math.abs(d - Math.max(0, rad(k)) * f.s); },
        set: function (x, y) { var f = F || lay(), d = H.dist([f.XI(x), f.YI(y)], T[k]); g.set(H.step((pr(k) - d) / KM_US, 0.5, -40, 80)); } };
    }
    var hand = api.grab(cv, [rim(0), rim(1), rim(2)], { hint: 'גררו את שפת אחד המעגלים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, f = lay(), nar = w < 480, k, r = [0, 1, 2].map(rad), err = (bias - g.value) * KM_US;
      ctx.clearRect(0, 0, w, h);
      area(ctx, f, C);
      clip(ctx, f);
      var cor = corners(T, r, P);
      if (cor && Math.abs(err) > 0.05) H.fill(ctx, cor.map(function (p) { return [f.X(p[0]), f.Y(p[1])]; }), C.d + '55');
      for (k = 0; k < 3; k++) { if (r[k] > 0) K.ring(ctx, f.X(T[k][0]), f.Y(T[k][1]), r[k] * f.s, cols[k], 2.2); }
      ctx.restore();
      if (cor && Math.abs(err) > 0.05) cor.forEach(function (p) { K.dot(ctx, f.X(p[0]), f.Y(p[1]), 3, C.d); });
      for (k = 0; k < 3; k++) { H.mast(ctx, f.X(T[k][0]), f.Y(T[k][1]), cols[k], nar ? 0.9 : 1.1); K.text(ctx, names[k], f.X(T[k][0]) + 14, f.Y(T[k][1]) - 14, cols[k], K.LABEL); }
      H.phone(ctx, f.X(P[0]), f.Y(P[1]), C, nar ? 0.85 : 1);
      hand.paint(ctx);
      var spread = cor ? Math.max(H.dist(cor[0], cor[1]), H.dist(cor[1], cor[2]), H.dist(cor[0], cor[2])) : null;
      var head = 'ניחוש: <b>' + fmt(g.value, 1) + ' מיקרו-שניות</b>. ';
      if (Math.abs(bias - g.value) < 0.26) out.set(head + 'שלושת המעגלים נפגשים ב<b>נקודה אחת</b>. מצאתם את היסט השעון, <b>' + fmt(bias, 1) + ' מיקרו-שניות</b>, ואת המקום באותה הזדמנות.');
      else out.set(head + 'כל המעגלים ' + (err > 0 ? 'גדולים' : 'קטנים') + ' מדי באותם <b>' + fmt(Math.abs(err), 2) + ' ק"מ</b>, ולכן הם לא נפגשים בנקודה אחת' +
        (spread != null ? ': החיתוכים שלהם רחוקים זה מזה עד <b>' + fmt(spread, 1) + ' ק"מ</b>.' : '.') + ' שנו את הניחוש עד שהמשולש ' + (spread != null ? '<span class=\'c-d\'>הוורוד</span> ' : '') + 'נעלם.');
    });
  });

  /* =====================================================================================
     2. The iterative fix: guess a position and a clock offset, correct, repeat. Three towers, three unknowns.
     ===================================================================================== */
  Campus.sim('t2-solve', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.7 : 0.56);
    var T = [[16, 14], [86, 18], [50, 56]], P = [58, 34], bias = 40, cols = [C.a, C.b, C.c];
    var G0 = [20, 48, 0], trail = [G0.slice()];
    function pr() { return T.map(function (t) { return H.dist(P, t) + bias * KM_US; }); }
    function reset(g) { G0 = g || G0; trail = [G0.slice()]; }
    api.button('צעד', function () { var g = trail[trail.length - 1], n = H.step2D(T, pr(), g); if (n && trail.length < 12) trail.push(n); });
    api.button('מההתחלה', function () { reset(); });
    var out = api.readout();
    api.note('כל צעד מניח שהניחוש קרוב, מחשב כמה כל מרחק מחושב שונה מהמדוד, ומתקן את שלושת הנעלמים יחד (שיטת ניוטון, בקירוב של קווים ישרים). המעגלים מצוירים עם היסט השעון של הניחוש הנוכחי.');
    api.onState(function (s) { if (s.g) reset(s.g.concat([0])); });
    api.keeps(function () { return [G0, trail]; }, function (v) { G0 = v[0]; trail = v[1]; });
    var F = null;
    function lay() { F = fit(cv, AREA.w, AREA.h, K.narrow() ? 12 : 20); return F; }
    var hand = api.grab(cv, [{ color: C.you, r: 18,
      at: function () { var f = F || lay(), g = trail[trail.length - 1]; return [f.X(g[0]), f.Y(g[1])]; },
      set: function (x, y) { var f = F || lay(); reset([K.clamp(f.XI(x), 1, AREA.w - 1), K.clamp(f.YI(y), 1, AREA.h - 1), 0]); } }],
      { hint: 'גררו את הניחוש, ולחצו "צעד"' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, f = lay(), nar = w < 480, k, g = trail[trail.length - 1], m = pr();
      ctx.clearRect(0, 0, w, h);
      area(ctx, f, C);
      clip(ctx, f);
      for (k = 0; k < 3; k++) { var rr = m[k] - g[2]; if (rr > 0) K.ring(ctx, f.X(T[k][0]), f.Y(T[k][1]), rr * f.s, cols[k] + 'aa', 1.6); }
      ctx.restore();
      for (k = 0; k < 3; k++) H.mast(ctx, f.X(T[k][0]), f.Y(T[k][1]), cols[k], nar ? 0.9 : 1.1);
      H.phone(ctx, f.X(P[0]), f.Y(P[1]), C, nar ? 0.8 : 0.95);
      for (k = 1; k < trail.length; k++) K.arrow(ctx, f.X(trail[k - 1][0]), f.Y(trail[k - 1][1]), f.X(trail[k][0]), f.Y(trail[k][1]), C.text + 'cc', 1.6);
      for (k = 0; k < trail.length - 1; k++) K.ring(ctx, f.X(trail[k][0]), f.Y(trail[k][1]), 4, C.muted, 1.4);
      K.dot(ctx, f.X(g[0]), f.Y(g[1]), 5, C.text); K.ring(ctx, f.X(g[0]), f.Y(g[1]), 8, C.text, 1.4);
      hand.paint(ctx);
      var miss = H.dist([g[0], g[1]], P), db = g[2] / KM_US - bias, n = trail.length - 1;
      var rows = trail.map(function (t) { return H.len(H.dist([t[0], t[1]], P) * 1000); });
      out.set((n ? 'אחרי <b>' + n + '</b> ' + (n === 1 ? 'צעד' : 'צעדים') + ' ' : 'הניחוש הראשון ') + 'רחוק מהמקום האמיתי <b>' + H.len(miss * 1000) + '</b>, וטועה בהיסט השעון ב-<b>' + fmt(Math.abs(db), Math.abs(db) < 0.1 ? 3 : 1) + ' מיקרו-שניות</b>. ' +
        (miss < 0.001 ? 'המקלט התכנס: עוד צעד כבר לא משנה דבר.' : n >= 6 && miss > 1 ? 'הניחוש התכנס לנקודה אחרת: עם שלושה משדרים לפעמים יש שני פתרונות, ומקלט אמיתי בוחר לפי פתרון קודם או לפי לוויין נוסף.' : 'לחצו "צעד".') +
        (n ? ' המרחק מהמקום האמיתי בכל צעד: ' + rows.join(' ← ') + '.' : ''));
    });
  });

  /* =====================================================================================
     3. Relativity: a clock in orbit gains from weaker gravity and loses from its speed. The sum, in microseconds a day, against altitude.
     ===================================================================================== */
  var GMC2 = K.MU / (K.C_LIGHT * K.C_LIGHT);                     // km, GM/c^2 = 4.435e-6 km
  function relGR(h) { return GMC2 * (1 / K.RE - 1 / (K.RE + h)) * 86400e6; }      // microseconds a day gained, weaker gravity [f15]
  function relSR(h) { return -GMC2 / (2 * (K.RE + h)) * 86400e6; }                 // microseconds a day lost, orbital speed (circular orbit)
  var MARKS = [{ h: 420, he: 'תחנת החלל' }, { h: 20200, he: 'GPS' }, { h: 23222, he: 'Galileo' }, { h: 35786, he: 'גאוסטציונרי' }];
  Campus.sim('t2-rel', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.5);
    var alt = K.altSlider(api, { label: 'גובה המסלול', min: 200, max: 40000, value: 20200 });
    var out = api.readout();
    api.note('מסלולים מעגליים. השעון על הקרקע נמצא כאן בקוטב ולא מסתובב עם כדור הארץ; בקו המשווה התנועה שלו משנה את התוצאה בפחות מ-0.1 מיקרו-שנייה ביום. ציר הגובה לוגריתמי.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); });
    var Pl = null;
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      Pl = H.plot({ x0: nar ? 44 : 64, x1: w - (nar ? 14 : 24), y0: 16, y1: h - (nar ? 46 : 40), xmin: 200, xmax: 40000, ymin: -35, ymax: cv.low ? 68 : 55, xlog: true });      /* in a low place there is room over the curves for the name of the geostationary orbit */
      Pl.o = { x0: nar ? 44 : 64, x1: w - (nar ? 14 : 24), y0: 16, y1: h - (nar ? 46 : 40) }; Pl.nar = nar;
      return Pl;
    }
    var hand = api.grab(cv, [{ color: C.you, r: 20, at: function () { var P = Pl || lay(), hh = alt.h; return [P.X(hh), P.Y(relGR(hh) + relSR(hh))]; },
      set: function (x) { var P = Pl || lay(), v = P.XI(x); alt.set(v < 1000 ? Math.round(v / 10) * 10 : Math.round(v / 100) * 100); } }],
      { hint: 'גררו את הנקודה לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, P = lay(), o = P.o, nar = P.nar, k, x, gr = [], sr = [], net = [];
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      [-30, -15, 0, 15, 30, 45].forEach(function (v) {
        K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), v ? 'rgba(255,255,255,0.06)' : C.muted + 'aa', 1);
        K.text(ctx, (v > 0 ? '+' : '') + v, o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right');
      });
      [200, 500, 1000, 2000, 5000, 10000, 20000, 40000].forEach(function (v) {
        if (nar && (v === 500 || v === 2000)) return;
        K.line(ctx, P.X(v), o.y1, P.X(v), o.y1 + 4, C.muted, 1);
        K.text(ctx, v >= 1000 ? fmt(v / 1000) + 'K' : String(v), P.X(v), o.y1 + 14, C.muted, K.NUMS);
      });
      K.text(ctx, 'גובה, ק"מ', (o.x0 + o.x1) / 2, h - 10, C.muted, K.SMALL, 'center', true);
      ctx.save(); ctx.translate(nar ? 10 : 16, (o.y0 + o.y1) / 2); ctx.rotate(-Math.PI / 2); K.text(ctx, 'מיקרו-שניות ביום', 0, 0, C.muted, K.SMALL, 'center', true); ctx.restore();
      for (k = 0; k <= 200; k++) { x = 200 * Math.pow(200, k / 200); gr.push([P.X(x), P.Y(relGR(x))]); sr.push([P.X(x), P.Y(relSR(x))]); net.push([P.X(x), P.Y(relGR(x) + relSR(x))]); }
      H.curve(ctx, gr, C.c, 1.8, [5, 4]); H.curve(ctx, sr, C.b, 1.8, [5, 4]); H.curve(ctx, net, C.a, 2.8);
      MARKS.forEach(function (m) {
        var xx = P.X(m.h), yy = P.Y(relGR(m.h) + relSR(m.h)), pos = { 420: [0, -13, 'center'], 20200: [-6, 15, 'right'], 23222: [6, 15, 'left'], 35786: cv.low ? [4, P.Y(relGR(m.h)) - yy - 13, 'right'] : [-8, -2, 'right'] }[m.h];
        K.dot(ctx, xx, yy, 3.5, C.text);
        if (!nar || m.h !== 23222) K.text(ctx, m.he, xx + pos[0], yy + pos[1], C.muted, K.SMALL, pos[2], true);
      });
      K.legend(ctx, [[C.c, 'כבידה חלשה: מקדים'], [C.b, 'מהירות: מפגר'], [C.a, 'סך הכול', C.text]], o.x0 + (nar ? 150 : 180), o.y0 + 14, C);
      var hh = alt.h, a = relGR(hh), b = relSR(hh), n = a + b;
      K.line(ctx, P.X(hh), o.y0, P.X(hh), o.y1, C.you + '66', 1, [3, 3]);
      K.dot(ctx, P.X(hh), P.Y(n), 5, C.you);
      hand.paint(ctx);
      out.set('בגובה <b>' + fmt(hh) + ' ק"מ</b> השעון ב' + '<span class=\'c-c\'>כבידה החלשה</span> מקדים ב-<b>' + fmt(a, 1) + '</b>, ובגלל <span class=\'c-b\'>המהירות</span> מפגר ב-<b>' + fmt(-b, 1) + '</b>: בסך הכול <b>' + (n >= 0 ? 'מקדים' : 'מפגר') + ' ' + fmt(Math.abs(n), 1) + ' מיקרו-שניות ביום</b>. ' +
        'בלי תיקון, טעות כזאת בשעון של לוויין ניווט הייתה מזיזה את המרחק אליו ב-<b>' + H.len(Math.abs(n) * H.US_M, 1) + ' ביום</b>.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Clock offset: three circles that grow and shrink together, and meet in one point only once. */
  Campus.gloss('g-bias', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, s = Math.min(w / 100, (h - 24) / 62), ox = (w - 100 * s) / 2, oy = (h - 24 - 62 * s) / 2;
      var T = [[18, 16], [84, 20], [52, 54]], P = [44, 30], cols = [C.a, C.b, C.c], e = 8 * Math.sin(t * 1.3), k;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h - 24); ctx.clip();      /* the circles end above the line of words */
      for (k = 0; k < 3; k++) K.ring(ctx, ox + T[k][0] * s, oy + T[k][1] * s, Math.max(1, H.dist(P, T[k]) + e) * s, cols[k], 2);
      ctx.restore();
      for (k = 0; k < 3; k++) H.mast(ctx, ox + T[k][0] * s, oy + T[k][1] * s, cols[k], 0.9);
      H.phone(ctx, ox + P[0] * s, oy + P[1] * s, C, 0.85);
      K.text(ctx, Math.abs(e) < 0.6 ? 'השעון נכון: נקודה אחת' : 'שעון שטועה: כל המעגלים ' + (e > 0 ? 'גדולים' : 'קטנים') + ' מדי', w / 2, h - 10, C.text, K.SMALL, 'center', true);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* Relativity: the net rate of an orbiting clock against altitude, with GPS marked. */
  Campus.gloss('g-rel', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, P = H.plot({ x0: 30, x1: w - 10, y0: 10, y1: h - 24, xmin: 200, xmax: 40000, ymin: -30, ymax: 50, xlog: true }), k, x, net = [];
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 30, P.Y(0), w - 10, P.Y(0), C.muted, 1);
      for (k = 0; k <= 120; k++) { x = 200 * Math.pow(200, k / 120); net.push([P.X(x), P.Y(relGR(x) + relSR(x))]); }
      H.curve(ctx, net, C.a, 2.4);
      var gx = P.X(20200), gy = P.Y(relGR(20200) + relSR(20200));
      K.dot(ctx, gx, gy, 4, C.you); K.text(ctx, 'GPS: +38', gx - 10, gy - 6, C.text, K.SMALL, 'right');
      K.text(ctx, 'מקדים', 36, P.Y(30), C.muted, K.SMALL, 'left', true); K.text(ctx, 'מפגר', w - 14, P.Y(-16), C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'גובה', w / 2, h - 8, C.muted, K.SMALL, 'center', true);
    });
  });
})();
