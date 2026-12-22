/* Chapter 2, topic 4: the rocket equation.
   Burning in chunks, propellant share against velocity change, a satellite's propellant budget, and the single-stage rocket. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     1. Burning in chunks: each chunk gives c * dm / (mass before it). The sum tends to c ln(m0/mf).
     ===================================================================================== */
  Campus.sim('t4-chunks', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.58);
    var sn = api.slider({ label: 'מספר המנות', min: 1, max: 40, step: 1, value: 5, unit: '', digits: 0 });
    var sf = api.slider({ label: 'חלק הדלק במסה', min: 10, max: 95, step: 5, value: 80, unit: '%', digits: 0 });
    var sc = api.slider({ label: 'מהירות הפליטה', min: 1000, max: 4500, step: 100, value: 3000, unit: 'מ/ש', digits: 0 });
    var out = api.readout();
    api.note('הרקטה זורקת את הדלק שלה במנות שוות, כל מנה במהירות הפליטה. כל עמודה: כמה מהירות הוסיפה מנה אחת. הקו המקווקו: הסכום כשהמנות קטנות מאוד, כלומר משוואת הרקטה.');
    api.onState(function (s) { if (s.n) sn.set(s.n); if (s.f) sf.set(s.f); if (s.c) sc.set(s.c); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, N = sn.value, f = sf.value / 100, c = sc.value, mp = f, dm = mp / N, m = 1, k, tot = 0, gains = [];
      for (k = 0; k < N; k++) { var g = c * dm / m; gains.push(g); tot += g; m -= dm; }
      var ideal = c * Math.log(1 / (1 - f));
      ctx.clearRect(0, 0, w, h);
      /* the rocket's mass, left: full at the start, the chunks still on board */
      var rx = nar ? w - 40 : w - 70, rtop = 24, rh = h - 70, rw = nar ? 22 : 34, left = Math.round(N * 0.5);
      H.round(ctx, rx - rw / 2, rtop, rw, rh, 6, null, C.line, 1.5);
      H.rect(ctx, rx - rw / 2 + 3, rtop + rh * f + 3, rw - 6, rh * (1 - f) - 6, C.a + 'aa');
      for (k = 0; k < N; k++) H.rect(ctx, rx - rw / 2 + 3, rtop + 3 + rh * f * k / N, rw - 6, Math.max(1, rh * f / N - 2), C.b + 'cc');
      K.text(ctx, 'דלק', rx, rtop - 10, C.b, K.SMALL, 'center', true);
      K.text(ctx, 'יבש', rx, rtop + rh + 12, C.a, K.SMALL, 'center', true);
      /* the bars: chunk by chunk, the velocity each one adds, then the running sum */
      var o = { x0: nar ? 44 : 60, x1: rx - rw / 2 - (nar ? 16 : 30), y0: 22, y1: h - 40 }, maxG = gains[N - 1], P = H.plot({ x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, xmin: 0, xmax: N, ymin: 0, ymax: Math.max(ideal, tot) * 1.08 });
      H.frame(ctx, o, C);
      var run = 0, bw = (o.x1 - o.x0) / N;
      for (k = 0; k < N; k++) {
        H.rect(ctx, P.X(k) + bw * 0.12, P.Y(run + gains[k]), bw * 0.76, P.Y(run) - P.Y(run + gains[k]), k === 0 ? C.c : k === N - 1 ? C.you : C.b + 'cc');
        run += gains[k];
      }
      K.line(ctx, o.x0, P.Y(ideal), o.x1, P.Y(ideal), C.text, 1.5, [5, 4]);
      K.text(ctx, 'משוואת הרקטה: ' + K.fmt(ideal, 0) + ' מ/ש', o.x0 + 6, P.Y(ideal) - 10, C.text, K.SMALL, 'left', true);
      K.text(ctx, 'מנה ראשונה', P.X(0.5), o.y1 + 12, C.c, K.NUMS, 'center', true);
      if (N > 1) K.text(ctx, 'אחרונה', P.X(N - 0.5), o.y1 + 12, C.you, K.NUMS, 'center', true);
      K.text(ctx, 'מהירות מצטברת', o.x0 - 4, 10, C.muted, K.NUMS, 'left', true);
      out.set('סך הכול <b>' + K.fmt(tot, 0) + ' מ/ש</b> ב-' + N + ' מנות' + (N > 1 ? '. המנה הראשונה הוסיפה ' + K.fmt(gains[0], 0) + ' מ/ש והאחרונה ' + K.fmt(maxG, 0) + ', פי ' + K.fmt(maxG / gains[0], 1) : '') + '. משוואת הרקטה נותנת ' + K.fmt(ideal, 0) + ' מ/ש.');
    });
  });

  /* =====================================================================================
     2. The share of propellant against the velocity change, for four engines (linear axes).
     ===================================================================================== */
  var ENG = [['הידרזין, 220 ש\'', 220, 'b'], ['דו-רכיבי, 320 ש\'', 320, 'd'], ['נפט וחמצן, 340 ש\'', 340, 'a'], ['מימן וחמצן, 450 ש\'', 450, 'c'], ['חשמלי, 1,600 ש\'', 1600, 'you']];
  Campus.sim('t4-ratio', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.6), sel = 2, dv = 3000;
    var pick = api.choice({ label: 'מנוע', options: ENG.map(function (e, k) { return { value: k, label: e[0] }; }), value: 2, onChange: function (v) { sel = v; } });
    var sd = api.slider({ label: 'שינוי מהירות', min: 0, max: 12000, step: 100, value: dv, unit: 'מ/ש', digits: 0, onInput: function (v) { dv = v; } });
    var out = api.readout();
    api.note('כמה מהמסה בתחילת התמרון היא דלק, לפי משוואת הרקטה. הקווים האנכיים: מסלול נמוך מהקרקע (כולל ההפסדים), ומעבר מ-GTO ל-GEO.');
    api.onState(function (s) { if (s.e != null) pick.set(s.e); if (s.dv != null) sd.set(s.dv); });
    function box() { return { x0: 50, x1: cv.w - 14, y0: 18, y1: cv.h - 40, xmin: 0, xmax: 12000, ymin: 0, ymax: 1 }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(dv), P.Y(H.propFrac(dv, H.cOf(ENG[sel][1])))]; },
      set: function (x) { sd.set(Math.round(H.plot(box()).XI(x) / 100) * 100); } }], { hint: 'גררו את הנקודה לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), k;
      ctx.clearRect(0, 0, w, h);
      [0.25, 0.5, 0.75, 1].forEach(function (v) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), 'rgba(255,255,255,0.07)', 1); K.text(ctx, Math.round(v * 100) + '%', o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      [0, 2000, 4000, 6000, 8000, 10000, 12000].forEach(function (v) { K.text(ctx, K.fmt(v / 1000), P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'שינוי מהירות (ק"מ/ש)', (o.x0 + o.x1) / 2, o.y1 + 27, C.muted, K.SMALL, 'center', true);
      [[9400, 'למסלול נמוך'], [1500, 'GTO ל-GEO']].forEach(function (m) { K.line(ctx, P.X(m[0]), o.y0, P.X(m[0]), o.y1, C.muted, 1, [3, 4]); K.text(ctx, m[1], P.X(m[0]) - 4, o.y1 - 10, C.muted, K.NUMS, 'right', true); });
      H.frame(ctx, o, C);
      ENG.forEach(function (e, j) {
        var pts = [];
        for (k = 0; k <= 120; k++) { var v = k * 100; pts.push([P.X(v), P.Y(H.propFrac(v, H.cOf(e[1])))]); }
        H.curve(ctx, pts, j === sel ? C[e[2]] : C[e[2]] + '55', j === sel ? 3 : 1.5);
      });
      var f = H.propFrac(dv, H.cOf(ENG[sel][1])), R = H.massRatio(dv, H.cOf(ENG[sel][1]));
      K.dot(ctx, P.X(dv), P.Y(f), 7, C.you); hand.paint(ctx);
      out.set(ENG[sel][0] + ', ' + K.fmt(dv) + ' מ/ש: יחס מסות <b>' + K.fmt(R, R < 10 ? 2 : 0) + '</b>. <b>' + K.fmt(f * 100, f > 0.99 ? 1 : 0) + '%</b> מהמסה בהתחלה הם דלק, ונשארים ' + K.fmt((1 - f) * 100, f > 0.9 ? 1 : 0) + '% לכל השאר.');
    });
  });

  /* =====================================================================================
     3. From a delta-v budget to propellant: work backwards from the dry mass at the end of life.
     ===================================================================================== */
  var MISSION = {
    leo: { name: 'לוויין צילום, 700 ק"מ', items: [['תיקון אחרי ההפרדה', 30, 0], ['שמירה על המסלול', 2, 1], ['התחמקות מפסולת', 1, 1], ['פינוי בסוף החיים', 120, 0]], dry: 400, years: 7 },
    geo: { name: 'לוויין תקשורת גאוסטציונרי', items: [['מ-GTO ל-GEO', 1500, 0], ['תחזוקת עמדה', 50, 1], ['מסלול קברות', 11, 0]], dry: 2000, years: 15 }
  };
  var PROP = [['הידרזין', 220, 'b'], ['דו-רכיבי', 320, 'c'], ['חשמלי (הול)', 1600, 'you']];
  Campus.sim('t4-budget', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.42), mis = 'leo', eng = 0;
    var pm = api.choice({ label: 'המשימה', options: [{ value: 'leo', label: 'צילום, מסלול נמוך' }, { value: 'geo', label: 'תקשורת, GEO' }], value: 'leo', onChange: function (v) { mis = v; sd.set(MISSION[v].dry); sy.set(MISSION[v].years); } });
    var pe = api.choice({ label: 'מנוע', options: PROP.map(function (p, k) { return { value: k, label: p[0] }; }), value: 0, onChange: function (v) { eng = v; } });
    var sd = api.slider({ label: 'מסה יבשה', min: 50, max: 4000, step: 50, value: 400, unit: 'ק"ג', digits: 0 });
    var sy = api.slider({ label: 'שנות פעולה', min: 1, max: 20, step: 1, value: 7, unit: 'שנים', digits: 0 });
    var out = api.readout();
    api.note('מחשבים מהסוף להתחלה: בסוף החיים נשארת המסה היבשה. כל תמרון, מהאחרון לראשון, מוסיף את הדלק שלו, וגם את הדלק שנדרש כדי להאיץ את הדלק של התמרונים שאחריו. המספרים טיפוסיים, לא של לוויין מסוים.');
    api.onState(function (s) { if (s.mis) pm.set(s.mis); if (s.e != null) pe.set(s.e); if (s.dry) sd.set(s.dry); if (s.y) sy.set(s.y); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, M = MISSION[mis], c = H.cOf(PROP[eng][1]), m = sd.value, parts = [], k, dvTot = 0;
      for (k = M.items.length - 1; k >= 0; k--) {
        var it = M.items[k], dv = it[2] ? it[1] * sy.value : it[1], add = m * (Math.exp(dv / c) - 1);
        parts.unshift([it[0], dv, add]); m += add; dvTot += dv;
      }
      var m0 = m, prop = m0 - sd.value;
      ctx.clearRect(0, 0, w, h);
      var x0 = 14, x1 = w - 14, y = nar ? 40 : 34, bh = 30, sc = (x1 - x0) / m0, x = x1;
      H.rect(ctx, x - sd.value * sc, y, sd.value * sc, bh, C.a + 'bb'); K.text(ctx, 'יבש', x - sd.value * sc / 2, y + bh / 2, C.text, K.SMALL, 'center', true); x -= sd.value * sc;
      var cols = [C.b, C.c, C.d, C.e, C.you];
      parts.slice().reverse().forEach(function (p, j) { var pw = p[2] * sc; H.rect(ctx, x - pw, y, pw, bh, cols[j % cols.length] + 'cc'); x -= pw; });
      K.text(ctx, 'מסת השיגור: ' + H.mass(m0), x1, y - 14, C.text, K.LABEL, 'right', true);
      /* the list: each maneuver, its velocity change and its propellant */
      var ly = y + bh + 26, rowH = nar ? 22 : 24;
      parts.forEach(function (p, j) {
        var col = cols[(parts.length - 1 - j) % cols.length];
        H.rect(ctx, x1 - 12, ly + j * rowH - 5, 12, 10, col);
        K.text(ctx, p[0] + ': ' + K.fmt(p[1], 0) + ' מ/ש, ' + H.mass(p[2]) + ' דלק', x1 - 18, ly + j * rowH, C.muted, nar ? K.NUMS : K.SMALL, 'right', true);
      });
      out.set(M.name + ', ' + sy.value + ' שנים, ' + PROP[eng][0] + ': תקציב של <b>' + K.fmt(dvTot, 0) + ' מ/ש</b> דורש <b>' + H.mass(prop) + '</b> דלק, ' + K.fmt(prop / m0 * 100, 0) + '% ממסת השיגור.' + (eng === 2 ? ' מנוע חשמלי צריך גם הספק, ותמרונים גדולים לוקחים איתו חודשים.' : ''));
    });
  });

  /* =====================================================================================
     4. A single-stage rocket to orbit: propellant, structure and what is left for the payload.
     ===================================================================================== */
  Campus.sim('t4-ssto', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.5);
    var sd = api.slider({ label: 'שינוי מהירות נדרש', min: 6000, max: 12000, step: 100, value: 9400, unit: 'מ/ש', digits: 0 });
    var si = api.slider({ label: 'דחף סגולי ממוצע', min: 250, max: 470, step: 5, value: 340, unit: 'שניות', digits: 0 });
    var ss = api.slider({ label: 'מבנה: מכלים, מנועים', min: 3, max: 15, step: 1, value: 8, unit: '% מהדלק והמבנה', digits: 0 });
    var out = api.readout();
    api.note('המבנה כאן הוא כל מה שאינו דלק ואינו מטען: מכלים, מנועים, צנרת ומחשבים, כאחוז מהדלק והמבנה יחד. מכלי מימן גדולים וכבדים יותר, כי המימן קל ונפחי.');
    api.onState(function (s) { if (s.dv) sd.set(s.dv); if (s.isp) si.set(s.isp); if (s.s) ss.set(s.s); });
    function payload(dv, isp, eps) { var R = H.massRatio(dv, H.cOf(isp)), mp = 1 - 1 / R, ms = eps / (1 - eps) * mp; return { mp: mp, ms: ms, pl: 1 / R - ms }; }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, r = payload(sd.value, si.value, ss.value / 100);
      ctx.clearRect(0, 0, w, h);
      /* the rocket as a tall bar: propellant, structure, payload */
      var bx = nar ? w / 2 - 22 : w * 0.16, bw = 44, by = 20, bh = h - 56, y = by + bh;
      var segs = [[r.mp, C.b, 'דלק'], [r.ms, C.a, 'מבנה'], [Math.max(0, r.pl), C.you, 'מטען']];
      segs.forEach(function (s) { var sh = s[0] * bh; H.rect(ctx, bx, y - sh, bw, sh, s[1] + 'cc'); if (sh > 14) K.text(ctx, s[2], bx + bw + 8, y - sh / 2, s[1], K.SMALL, 'left', true); y -= sh; });
      H.rect(ctx, bx, by, bw, bh, null, C.line);
      /* the payload share against the velocity change */
      if (!nar) {
        var o = { x0: w * 0.42, x1: w - 14, y0: 20, y1: h - 36, xmin: 6000, xmax: 12000, ymin: -0.05, ymax: 0.15 }, P = H.plot(o), pts = [], v;
        for (v = 6000; v <= 12000; v += 100) pts.push([P.X(v), P.Y(payload(v, si.value, ss.value / 100).pl)]);
        H.frame(ctx, o, C); K.line(ctx, o.x0, P.Y(0), o.x1, P.Y(0), C.bad || C.d, 1.5);
        [0, 0.05, 0.1, 0.15].forEach(function (q) { K.text(ctx, Math.round(q * 100) + '%', o.x0 - 6, P.Y(q), C.muted, K.NUMS, 'right'); });
        [6000, 8000, 10000, 12000].forEach(function (q) { K.text(ctx, K.fmt(q / 1000), P.X(q), o.y1 + 12, C.muted, K.NUMS); });
        K.text(ctx, 'שינוי מהירות (ק"מ/ש)', (o.x0 + o.x1) / 2, o.y1 + 26, C.muted, K.SMALL, 'center', true);
        K.text(ctx, 'המטען, כאחוז ממסת השיגור', o.x1 - 4, o.y0 + 12, C.you, K.SMALL, 'right', true);
        H.curve(ctx, pts, C.you, 3); K.dot(ctx, P.X(sd.value), P.Y(r.pl), 6, C.you);
      }
      out.set(r.pl > 0 ? 'דלק ' + K.fmt(r.mp * 100, 1) + '%, מבנה ' + K.fmt(r.ms * 100, 1) + '%, ונשארים <b>' + K.fmt(r.pl * 100, 1) + '%</b> למטען.' : 'הדלק והמבנה לבדם כבר כבדים מדי: <b>הרקטה לא מגיעה</b>, גם בלי מטען בכלל. חסרים ' + K.fmt(-r.pl * 100, 1) + '% מהמסה.');
    });
  });
})();
