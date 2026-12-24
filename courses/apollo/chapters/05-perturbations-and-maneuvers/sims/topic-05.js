/* Chapter 5, topic 5: station keeping (low orbit and geostationary) and end-of-life disposal. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, D2R = K.D2R, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var B_STATION = 191;          // kg/m^2, ballistic coefficient of a large station: 420 t, about 1,000 m^2 of frontal area, Cd 2.2
  var BAND = 10;                // km, the altitude band the station is kept in (t5-reboost)
  var BOX = 0.1;                // deg, half-width of a geostationary station-keeping box
  var SK_EDGE = 0.08;           // deg, where the operator turns the satellite back, inside the box
  var KM_PER_DEG = K.R_GEO * D2R;                              // 736 km of arc per degree at the geostationary radius
  var V_GEO = K.vcirc(K.R_GEO) * 1000;                         // m/s
  var NS_DV = V_GEO * Math.sin(H.GEO_DI * D2R);                // m/s per year to cancel the yearly growth of inclination
  var EW_DV_MAX = H.GEO_ACC * D2R * 365.25 * K.R_GEO * 1000 / 86400 / 3;   // m/s per year at the worst longitude: a change of longitude drift rate costs v/3 per unit of relative rate
  var B_TYP = 100, YEAR = 365.25 * 86400, ISP_HYD = 220;

  function lonWord(l) { return l === 0 ? '0°' : fmt(Math.abs(l)) + '° ' + (l > 0 ? 'מזרח' : 'מערב'); }
  function ewAcc(lon) { return -H.GEO_ACC * Math.sin(2 * (lon - H.GEO_STABLE) * D2R); }      // deg/day^2, positive eastward

  /* =====================================================================================
     1. Keeping a low orbit: decay and reboost, a sawtooth.
     ===================================================================================== */
  Campus.sim('t5-reboost', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.5);
    var alt = api.slider({ label: 'גובה', min: 350, max: 500, step: 10, value: 420, unit: 'ק"מ', digits: 0 });
    var act = api.slider({ label: 'פעילות השמש', min: 65, max: 250, step: 5, value: 140, digits: 0 });
    var out = api.readout();
    api.note('תחנת חלל גדולה: 420 טון, ושטח חתך ממוצע מוערך של כ-1,000 מ"ר, ערך שנותן את הירידה הממוצעת של כ-70 מטר ביום. היא מוחזקת ברצועה של 10 ק"מ סביב הגובה שבחרתם, והפעילות של השמש קבועה לאורך השנה. במציאות הקצב משתנה מיום ליום, והרמות המסלול נקבעות גם לפי לוח הטיסות אל התחנה.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.f != null) act.set(s.f); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, o = { x0: 50, y0: nar ? 44 : 16, x1: w - 14, y1: h - 40, xmin: 0, xmax: 365, ymin: alt.value - 9, ymax: alt.value + 9 }, P = H.plot(o), t, y, pts = [], boosts = [], dt = 0.1, k;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a + '22'; ctx.fillRect(o.x0, P.Y(alt.value + BAND / 2), o.x1 - o.x0, P.Y(alt.value - BAND / 2) - P.Y(alt.value + BAND / 2)); ctx.restore();
      H.frame(ctx, o, C);
      for (k = -5; k <= 5; k += 5) { K.line(ctx, o.x0, P.Y(alt.value + k), o.x1, P.Y(alt.value + k), 'rgba(255,255,255,0.08)', 1); K.text(ctx, fmt(alt.value + k), o.x0 - 6, P.Y(alt.value + k), C.muted, K.NUMS, 'right'); }
      for (k = 0; k <= 12; k += 3) { K.line(ctx, P.X(k * 30.44), o.y1, P.X(k * 30.44), o.y1 + 4, C.muted, 1); K.text(ctx, String(k), k === 12 ? o.x1 + 4 : P.X(k * 30.44), o.y1 + 14, C.muted, K.NUMS, k === 12 ? 'right' : 'center'); }
      K.text(ctx, 'חודשים', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'גובה, ק"מ', o.x0 + 8, o.y0 - (nar ? 14 : -13), C.muted, K.SMALL, 'left', true);
      y = alt.value + BAND / 2;
      for (t = 0; t <= 365; t += dt) {
        pts.push([P.X(t), P.Y(y)]);
        y -= H.decayRate(y, act.value, B_STATION) * 86400 * dt / 1000;
        if (y <= alt.value - BAND / 2) { pts.push([P.X(t + dt), P.Y(y)]); boosts.push(t + dt); y = alt.value + BAND / 2; }
      }
      H.curve(ctx, pts, C.you, 2.2);
      if (boosts.length <= 40) boosts.forEach(function (b) { K.arrow(ctx, P.X(b), P.Y(alt.value - BAND / 2) + 16, P.X(b), P.Y(alt.value - BAND / 2) + 3, C.b, 2); });
      K.legend(ctx, [[C.you, 'גובה התחנה'], [C.b, 'הרמת מסלול']], nar ? w - 10 : o.x1 - 10, nar ? 14 : o.y0 + 16, C);
      var rate = H.decayRate(alt.value, act.value, B_STATION) * 86400, every = BAND * 1000 / rate, one = H.hohmann(K.RE + alt.value - BAND / 2, K.RE + alt.value + BAND / 2).dv * 1000, year = one * 365.25 / every;
      out.set('בגובה <b>' + fmt(alt.value) + ' ק"מ</b>, כשמדד הפעילות של השמש הוא <b>' + fmt(act.value) + '</b>, התחנה מאבדת בממוצע <b>' + fmt(rate, rate < 20 ? 1 : 0) + ' מטר ביום</b>. כדי להישאר ברצועה היא צריכה הרמת מסלול של <b>' + fmt(one, 1) + ' מ/ש</b> כל <b>' + (every > 60 ? fmt(every / 30.44, 1) + ' חודשים' : fmt(every, 0) + ' ימים') + '</b>. בסך הכול: <b>' + fmt(year, year < 10 ? 1 : 0) + ' מ/ש בשנה</b>.');
    });
  });

  /* =====================================================================================
     2. The geostationary box: what happens without station keeping, and with it.
     ===================================================================================== */
  Campus.sim('t5-box', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.84 : 0.5), sk = false;
    var lon = api.slider({ label: 'קו אורך', min: -180, max: 180, step: 5, value: 0, digits: 0, format: function (v) { return lonWord(v); } });
    var days = api.slider({ label: 'ימים שעברו', min: 0, max: 120, step: 1, value: 30, digits: 0 });
    var tg = api.toggle({ label: 'תחזוקת עמדה', value: false, onChange: function (v) { sk = v; } });
    var out = api.readout();
    api.note('מבט מהקרקע אל הלוויין: ימינה מזרח, למעלה צפון. התיבה: עשירית מעלה לכל צד, כ-74 ק"מ. מודל פשוט: הנטייה גדלה בקצב קבוע של 0.85° בשנה (במציאות 0.75° עד 0.95°), הסחיפה לאורך קו המשווה מואצת בקצב קבוע, והשפעת לחץ הקרינה לא מוצגת.');
    api.onState(function (s) { if (s.lon != null) lon.set(s.lon); if (s.t != null) days.set(s.t); if (s.sk != null) tg.set(!!s.sk); });
    /* Time has no axis in this picture (the satellite swings north and south every day), so dragging sideways anywhere on it moves the days. */
    api.scrub(cv, days, { per: 120 / Math.max(150, cv.w * 0.8), min: 0, max: 120, hint: 'גררו הצידה כדי להזיז את הזמן' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, top = nar ? 50 : 10, a = ewAcc(lon.value), rate = H.GEO_DI / 365.25, T = days.value;
      var half = Math.min((w - 30) / 2, (h - top - 14) / 2 / 0.6), sc = half / 0.5, cx = w / 2, cy = top + (h - top - 14) / 2, pts = [], t, x, y, inc, tc, u, sg = a >= 0 ? 1 : -1, cur = [0, 0];
      ctx.clearRect(0, 0, w, h);
      function XY(lo, la) { return [cx + lo * sc, cy - la * sc]; }
      ctx.save(); ctx.beginPath(); ctx.rect(cx - half, cy - 0.3 * sc, 2 * half, 0.6 * sc); ctx.clip();
      for (x = -0.5; x <= 0.501; x += 0.1) K.line(ctx, cx + x * sc, cy - 0.3 * sc, cx + x * sc, cy + 0.3 * sc, 'rgba(255,255,255,0.06)', 1);
      for (y = -0.3; y <= 0.301; y += 0.1) K.line(ctx, cx - half, cy - y * sc, cx + half, cy - y * sc, 'rgba(255,255,255,0.06)', 1);
      ctx.fillStyle = C.c + '1c'; ctx.fillRect(cx - BOX * sc, cy - BOX * sc, 2 * BOX * sc, 2 * BOX * sc);
      ctx.strokeStyle = C.c; ctx.lineWidth = 1.5; ctx.strokeRect(cx - BOX * sc, cy - BOX * sc, 2 * BOX * sc, 2 * BOX * sc);
      tc = Math.abs(a) > 1e-6 ? Math.sqrt(8 * 2 * SK_EDGE / Math.abs(a)) : 1e9;
      for (t = 0; t <= T + 1e-9; t += 1 / 24) {
        if (!sk) { x = 0.5 * a * t * t; inc = rate * t; }
        else { u = (t % tc) - tc / 2; x = Math.abs(a) > 1e-6 ? sg * (0.5 * Math.abs(a) * u * u - SK_EDGE) : 0; inc = Math.abs(-SK_EDGE + rate * (t % (2 * SK_EDGE / rate))); }
        y = inc * Math.sin(TAU * t);
        cur = [x, y, inc];
        pts.push(XY(x, y));
      }
      H.curve(ctx, pts, C.you + 'aa', 1.2);
      ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(cx - half + 0.5, cy - 0.3 * sc + 0.5, 2 * half, 0.6 * sc); ctx.restore();
      var p = XY(K.clamp(cur[0], -0.5, 0.5), K.clamp(cur[1], -0.3, 0.3));
      if (Math.abs(cur[0]) <= 0.5) K.sat(ctx, p[0], p[1], C);
      else K.arrow(ctx, cx + sg * (half - 44), cy, cx + sg * (half - 8), cy, C.you, 3);
      K.text(ctx, 'מזרח', cx + half - 6, cy + 0.3 * sc - 11, C.muted, K.SMALL, 'right', true); K.text(ctx, 'מערב', cx - half + 6, cy + 0.3 * sc - 11, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'צפון', cx, cy - 0.3 * sc + 11, C.muted, K.SMALL, 'center', true);
      K.legend(ctx, [[C.c, 'התיבה של הלוויין'], [C.you, 'המקום שלו בשמיים']], nar ? w - 10 : cx + half - 10, nar ? 14 : cy - 0.3 * sc + 16, C);
      var tEW = Math.abs(a) > 1e-6 ? Math.sqrt(2 * BOX / Math.abs(a)) : Infinity, tNS = BOX / rate, ew = EW_DV_MAX * Math.abs(Math.sin(2 * (lon.value - H.GEO_STABLE) * D2R));
      var where = 'לוויין גאוסטציונרי מעל קו אורך <b>' + lonWord(lon.value) + '</b>';
      if (sk) out.set(where + ', עם תחזוקת עמדה. הוא נשאר בתוך התיבה: פעימות קטנות מחזירות אותו בכל פעם שהוא מתקרב לקצה. המחיר: <b>' + fmt(NS_DV, 0) + ' מ/ש בשנה</b> לתיקון הנטייה (צפון-דרום), ועוד <b>' + fmt(ew, 1) + ' מ/ש בשנה</b> לתיקון הסחיפה (מזרח-מערב).');
      else if (T === 0) out.set(where + ', ברגע שמפסיקים לתקן. הזיזו את מחוון הימים וראו מה קורה לו.');
      else out.set(where + ', <b>' + T + ' ימים</b> בלי תיקון. הוא נסחף <b>' + fmt(Math.abs(cur[0]), 2) + '° ' + (cur[0] >= 0 ? 'מזרחה' : 'מערבה') + '</b> (כ-' + fmt(Math.abs(cur[0]) * KM_PER_DEG, 0) + ' ק"מ), והנטייה שלו גדלה ל-<b>' + fmt(cur[2], 2) + '°</b>: בכל יום הוא עולה ויורד בשמיים בשיעור הזה. ' +
        (isFinite(tEW) ? 'מהתיבה הוא יוצא אחרי <b>' + fmt(Math.min(tEW, tNS), 0) + ' ימים</b>.' : 'כאן אין סחיפה לאורך קו המשווה: זו נקודה יציבה. מהתיבה הוא יוצא בגלל הנטייה, אחרי <b>' + fmt(tNS, 0) + ' ימים</b>.'));
    });
  });

  /* =====================================================================================
     3. Clearing a low orbit: how much braking buys how short a stay.
     ===================================================================================== */
  function hpFor(alt, dv) {            // perigee altitude (km) after a braking burn of dv (m/s) from a circular orbit at alt
    var lo = -3000, hi = alt, k, m;
    for (k = 0; k < 44; k++) { m = (lo + hi) / 2; if (H.perigeeDv(alt, m) * 1000 > dv) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function stay(alt, hp) {             // seconds until re-entry
    if (hp >= alt - 0.5) return H.life(alt, H.F_MID, B_TYP);
    if (hp <= H.H_END + 5) return 0;
    var p = H.decayPath(hp, alt, H.F_MID, B_TYP, 8);
    return p[p.length - 1][0];
  }
  Campus.sim('t5-disposal', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.98 : 0.56), alt = 800, cache = {};
    var pick = api.choice({ label: 'גובה המשימה', options: [{ value: 600, label: '600 ק"מ' }, { value: 800, label: '800 ק"מ' }, { value: 1000, label: '1,000 ק"מ' }, { value: 1200, label: '1,200 ק"מ' }], value: 800, onChange: function (v) { alt = v; } });
    var dv = api.slider({ label: 'פעימת בלימה', min: 0, max: 320, step: 2, value: 0, unit: 'מ/ש', digits: 0 });
    var out = api.readout();
    api.note('לוויין טיפוסי (100 ק"ג לכל מטר רבוע של שטח חתך), פעילות שמש בינונית וקבועה, פעימה אחת נגד כיוון התנועה. הזמן האמיתי תלוי בשמש, כמו בנושא 3, ויכול להיות קצר או ארוך פי כמה. הציר האנכי לוגריתמי.');
    api.onState(function (s) { if (s.alt != null) pick.set(s.alt); if (s.dv != null) dv.set(s.dv); });
    function curve() {
      if (cache[alt]) return cache[alt];
      var pts = [], d;
      for (d = 0; d <= 320; d += 8) pts.push([d, stay(alt, hpFor(alt, d))]);
      cache[alt] = pts; return pts;
    }
    var TICKS = [[86400, 'יום'], [30.44 * 86400, 'חודש'], [YEAR, 'שנה'], [10 * YEAR, '10 שנים'], [100 * YEAR, '100 שנים'], [1000 * YEAR, '1,000 שנים']];
    function box() { var nar = cv.w < 480; return { x0: nar ? 72 : 74, y0: nar ? 62 : 14, x1: cv.w - 14, y1: cv.h - 40, xmin: 0, xmax: 320, ymin: 0.5 * 86400, ymax: 5000 * YEAR, ylog: true }; }
    var memo = { key: null };                       // the stay for the current altitude and burn, computed once
    function now() { var key = alt + ':' + dv.value; if (memo.key !== key) { var hp = hpFor(alt, dv.value); memo = { key: key, hp: hp, L: stay(alt, hp) }; } return memo; }
    /* The gold point slides along the curve: dragging it sideways sets the braking burn. */
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()), o = box(); return [P.X(dv.value), P.Y(Math.max(now().L, o.ymin))]; },
      set: function (x) { dv.set(H.step(H.plot(box()).XI(x), 2, 0, 320)); } }], { hint: 'גררו את הנקודה לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, o = box(), P = H.plot(o), q, pts;
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      TICKS.forEach(function (t) { K.line(ctx, o.x0, P.Y(t[0]), o.x1, P.Y(t[0]), 'rgba(255,255,255,0.07)', 1); K.text(ctx, t[1], o.x0 - 6, P.Y(t[0]), C.muted, K.SMALL, 'right', true); });
      for (q = 0; q <= 300; q += 50) { K.line(ctx, P.X(q), o.y1, P.X(q), o.y1 + 4, C.muted, 1); if (!nar || q % 100 === 0) K.text(ctx, String(q), P.X(q), o.y1 + 14, C.muted, K.NUMS); }
      K.text(ctx, 'גודל פעימת הבלימה, מטר בשנייה', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      [[5, C.c], [25, C.d]].forEach(function (r) {
        K.line(ctx, o.x0, P.Y(r[0] * YEAR), o.x1, P.Y(r[0] * YEAR), r[1] + 'aa', 1.2, [6, 4]);
        K.text(ctx, r[0] + ' שנים', o.x1 - 8, P.Y(r[0] * YEAR) - 9, r[1], K.SMALL, 'right', true);
      });
      pts = curve().filter(function (p) { return p[1] > 0; }).map(function (p) { return [P.X(p[0]), P.Y(Math.max(p[1], o.ymin))]; });
      H.curve(ctx, pts, C.b, 2.6);
      var N = now(), hp = N.hp, L = N.L, x = P.X(dv.value), y = P.Y(Math.max(L, o.ymin));
      K.line(ctx, x, o.y1, x, y, C.text + '66', 1, [2, 4]);
      K.dot(ctx, x, y, 6, C.you); K.ring(ctx, x, y, 6, C.text, 1.5);
      K.legend(ctx, [[C.b, 'הזמן שנשאר עד הכניסה לאטמוספרה']], nar ? w - 10 : o.x1 - 10, nar ? 16 : o.y0 + 16, C);
      hand.paint(ctx);
      var verdict = L <= 5 * YEAR ? 'זה עומד בכלל 5 השנים.' : L <= 25 * YEAR ? 'זה עומד בהנחיית 25 השנים, אבל לא בכלל 5 השנים.' : 'זה לא עומד גם בהנחיית 25 השנים.';
      var fuel = H.propFrac(dv.value, ISP_HYD) * 100;
      if (dv.value === 0) out.set('לוויין שסיים את עבודתו בגובה <b>' + fmt(alt) + ' ק"מ</b> ופשוט כובה. הוא יישאר במסלול <b>' + H.span(L) + '</b>. ' + verdict);
      else if (L === 0) out.set('פעימת בלימה של <b>' + fmt(dv.value) + ' מ/ש</b> מגובה <b>' + fmt(alt) + ' ק"מ</b> מורידה את הפריגיאה אל מתחת ל-<b>125 ק"מ</b>, והלוויין נכנס לאטמוספרה כבר בהקפה הראשונה. כך מבצעים כניסה מבוקרת. מחיר הדלק: <b>' + fmt(fuel, 0) + '%</b> מהמסה.');
      else out.set('פעימת בלימה של <b>' + fmt(dv.value) + ' מ/ש</b> מגובה <b>' + fmt(alt) + ' ק"מ</b> מורידה את הפריגיאה ל-<b>' + fmt(Math.round(hp / 5) * 5) + ' ק"מ</b>. משם הגרר עושה את השאר, והלוויין ייכנס לאטמוספרה בתוך <b>' + H.span(L) + '</b>. ' + verdict + ' מחיר הדלק: <b>' + fmt(fuel, fuel < 10 ? 1 : 0) + '%</b> מהמסה.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Station-keeping box: the daily north-south swing grows until the satellite leaves the box. */
  Campus.gloss('g-box', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8);
    var days = api.slider({ label: 'ימים בלי תיקון', min: 0, max: 90, step: 1, value: 20, digits: 0 });
    api.scrub(cv, days, { per: 90 / Math.max(120, cv.w * 0.8), min: 0, max: 90, hint: 'גררו הצידה להזזת הזמן' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, sc = Math.min(w, h) * 0.42 / 0.25, t, pts = [], inc, x;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.c + '1c'; ctx.strokeStyle = C.c; ctx.lineWidth = 1.5; ctx.fillRect(cx - BOX * sc, cy - BOX * sc, 2 * BOX * sc, 2 * BOX * sc); ctx.strokeRect(cx - BOX * sc, cy - BOX * sc, 2 * BOX * sc, 2 * BOX * sc); ctx.restore();
      for (t = 0; t <= days.value + 1e-9; t += 1 / 24) { inc = H.GEO_DI / 365.25 * t; x = 0.5 * H.GEO_ACC * 0.5 * t * t; pts.push([cx + x * sc, cy - inc * Math.sin(TAU * t) * sc]); }
      H.curve(ctx, pts, C.you + 'aa', 1.1);
      if (pts.length) K.sat(ctx, pts[pts.length - 1][0], pts[pts.length - 1][1], C, null, 4);
    });
  });
  /* Graveyard orbit: a ring above the geostationary ring (the gap is exaggerated). */
  Campus.gloss('g-graveyard', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8);
    var up = api.slider({ label: 'הרמה', min: 0, max: 400, step: 10, value: 300, unit: 'ק"מ', digits: 0 });
    /* The dashed ring is a handle (anywhere along it): pulling it outward raises the disposal orbit. */
    function geo() { var R = Math.min(cv.w, cv.h - 30) * 0.36; return { cx: cv.w / 2, cy: cv.h / 2 + 12, R: R, Rg: R * (1 + up.value / 2400) }; }
    var hand = api.grab(cv, [{ get color() { return up.value >= 240 ? C.d : C.b; },
      at: function () { var g = geo(); return [g.cx + g.Rg * Math.SQRT1_2, g.cy + g.Rg * Math.SQRT1_2]; },
      hit: function (x, y) { var g = geo(); return Math.abs(Math.hypot(x - g.cx, y - g.cy) - g.Rg); },
      set: function (x, y) { var g = geo(); up.set(H.step((Math.hypot(x - g.cx, y - g.cy) / g.R - 1) * 2400, 10, 0, 400)); } }], { hint: 'גררו את הטבעת המקווקוות' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2 + 12, R = Math.min(w, h - 30) * 0.36;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, R * 0.15, C);
      K.ring(ctx, cx, cy, R, C.c, 2);
      K.ring(ctx, cx, cy, R * (1 + up.value / 2400), up.value >= 240 ? C.d : C.b, 2, [5, 4]);
      K.legend(ctx, [[C.c, 'הטבעת הגאוסטציונרית'], [up.value >= 240 ? C.d : C.b, up.value >= 240 ? 'מסלול קבורה' : 'קרוב מדי לטבעת']], w - 4, 10, C);
      hand.paint(ctx);
    });
  });
})();
