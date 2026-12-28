/* Space engineering, chapter 2, topic 6: sources of energy for propulsion, and choosing an engine for a mission.
   Needs sims/00-kit.js (window.HN02) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     3. Electric against chemical: from a low orbit to the geostationary orbit, on one clock. The chemical engine arrives after a few hours, and
     then the clock runs faster and the electric one climbs for months. The scene is in radii of the Earth.
     ===================================================================================== */
  var R1 = K.RE + 500, R2 = K.R_GEO, V1 = K.vcirc(R1) * 1000, V2 = K.vcirc(R2) * 1000;
  var AT = (R1 + R2) / 2, DV_HOH = (K.vis(R1, AT) - K.vcirc(R1) + K.vcirc(R2) - K.vis(R2, AT)) * 1000, DV_LOW = V1 - V2;
  var T_HOH = Math.PI * Math.sqrt(AT * AT * AT / K.MU);
  Campus.sim('t6-electric', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, K.narrow() ? 1.06 : 0.52), p = 1, run = false, FIRST = 0.3, YAW = 38, LOOPS = 14, D = Math.PI / 180;
    var sp = H.logSlider(api, { label: 'הספק חשמלי להנעה', min: 1, max: 30, value: 10, unit: 'קילוואט', format: function (v) { return v < 2 ? String(+v.toFixed(2)) : K.fmt(v, v < 10 ? 1 : 0); }, onInput: function () { api.redraw(); } });
    var sm = api.slider({ label: 'מסת הלוויין בהתחלה', min: 500, max: 5000, step: 100, value: 2000, unit: 'ק"ג', digits: 0 });
    var si = api.slider({ label: 'דחף סגולי של המנוע החשמלי', min: 1200, max: 3500, step: 50, value: 1800, unit: 'שניות', digits: 0 });
    function go() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.button('יוצאים לדרך', go); api.keeps(function () { return p; }, function (v) { p = v; run = v < 1 && !H.STILL; });
    var out = api.readout(), view = L.view(api, cv, { yaw: YAW, pitch: 40, dist: 40, at: [0, 0, 0], upz: 1, min: 8, max: 88 });
    api.note('ממסלול נמוך של 500 ק"מ למסלול הגאוסטציונרי. בכתום: מנוע כימי דו-רכיבי (320 שניות), בשתי פעימות במעבר הוהמן. בצהוב: מנוע חשמלי שדוחף כל הזמן, ביעילות של 55%. הספירלה מצוירת עם מעט הקפות: במציאות היא מקיפה את כדור הארץ מאות פעמים. בצילומים: מנועים כימיים קטנים בפעולה מעל הצד הלילי של כדור הארץ, ומנוע הול בפעולה בתא ריק.');
    api.onState(function (s) { if (s.p) sp.set(s.p); if (s.m) sm.set(s.m); if (s.isp) si.set(s.isp); go(); });
    api.loop(function (dt) { if (!run) return; p += Math.min(dt, 0.1) / 8; if (p >= 1) { p = 1; run = false; } api.redraw(); });
    function calc() {
      var m0 = sm.value, cc = H.cOf(320), ce = H.cOf(si.value), F = 2 * 0.55 * sp.value * 1000 / ce;
      var mpc = m0 * H.propFrac(DV_HOH, cc), mpe = m0 * H.propFrac(DV_LOW, ce);
      return { m0: m0, mpc: mpc, mpe: mpe, F: F, te: mpe * ce / F };
    }
    function at(r, a) { return [r / K.RE * Math.cos(a), r / K.RE * Math.sin(a), 0]; }
    /* the way of the chemical engine: half an ellipse, from the left side of the picture through its front to the right side */
    var A0 = (YAW - 90) * D, e = (R2 - R1) / (R2 + R1), HOH = [], SPI = [], n = 900, tot = 0, cum = [0], k, s, v;
    for (k = 0; k <= 120; k++) { v = Math.PI * k / 120; HOH.push(at(AT * (1 - e * e) / (1 + e * Math.cos(v)), A0 + v)); }
    /* the way of the electric engine: its speed falls evenly, and the turns are denser near the Earth */
    for (k = 1; k <= n; k++) { v = V1 - (k - 0.5) / n * DV_LOW; tot += v * v * v; cum.push(tot); }
    for (k = 0; k <= n; k++) { v = V1 - k / n * DV_LOW; SPI.push(at(K.MU / (v * v / 1e6), A0 + 2 * Math.PI * LOOPS * cum[k] / tot - 0.5)); }
    /* a line in space, first the part behind the Earth and later the part before it */
    function part(ctx, c, pts, front, color, w) {
      var f = pts.map(function (q) { return S.dot(q, c.eye) > 0 === front; });
      S.path(ctx, c, pts.map(function (q, i) { return f[i] || f[i - 1] || f[i + 1] ? q : null; }), color, w);
    }
    function craft(ctx, c, q, color, glow, hot) {
      var a = c.at(q), g; if (!a) return; g = ctx.createRadialGradient(a[0], a[1], 1, a[0], a[1], hot); g.addColorStop(0, glow + 'cc'); g.addColorStop(1, glow + '00');
      ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(a[0], a[1], hot, 0, 7); ctx.fill(); ctx.restore(); K.dot(ctx, a[0], a[1], 5, color);
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = L.small(cv) && !cv.low, r = calc(), row = nar ? 44 : Math.min(84, h * 0.33), th = 24 + 2 * row, A = nar ? { x: 0, y: 0, w: w, h: h - th - 4 } : { x: 0, y: 0, w: w * 0.5, h: h };
      ctx.clearRect(0, 0, w, h);
      /* the orbits fill the box: the lower the box, the lower the camera stands */
      var G = R2 / K.RE, rg = Math.min(A.w * 0.452, A.h * 1.1), pitch = Math.asin(K.clamp(A.h * 0.45 / rg, 0.36, 0.94)) / D, tall = A.w < A.h, c = view(A, { pitch: pitch, fov: 2 * Math.atan((tall ? A.w : A.h) / 2 / rg * G / 40) / D, near: 1, far: 200 });
      var a = Math.min(1, p / FIRST), b = K.clamp((p - FIRST) / (1 - FIRST), 0, 1), now = p < FIRST ? T_HOH * a : T_HOH + (r.te - T_HOH) * b;
      /* the chemical one flies half an ellipse by the law of the areas; the electric one meanwhile goes round and has hardly climbed */
      var M = Math.PI * a, E = M, i; for (i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); var nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)), ih = Math.round(120 * (a >= 1 ? 1 : nu / Math.PI)), ie = Math.round(n * b);
      var one = HOH.slice(0, ih + 1), two = SPI.slice(0, ie + 1), spot = b > 0 ? SPI[ie] : at(R1, A0 - 0.5 + 6 * Math.PI * a), ring = [], geo = []; for (i = 0; i <= 120; i++) { ring.push(at(R1, i / 60 * Math.PI)); geo.push(at(R2, i / 60 * Math.PI)); }
      [false, true].forEach(function (front) {
        if (front) S.draw(ctx, { cam: c, items: [S.earthBall([0, 0, 0], 1)], sun: S.unit([Math.cos((YAW - 42) * D), Math.sin((YAW - 42) * D), 0.5]), shadow: 0, amb: 0.05, night: 0.85, clouds: 0, cover: 0.55 });
        part(ctx, c, geo, front, C.muted + '88', 1); part(ctx, c, ring, front, C.you + (b > 0 ? '55' : 'aa'), 1.2); part(ctx, c, two, front, C.you + 'cc', 1.1); part(ctx, c, one, front, C.b, 2.6);
      });
      var burn = a < 0.08 || a > 0.97 && b < 0.06, box = [A.x + 4, A.y + 4, A.x + A.w - 4, A.y + A.h - 4], qc = one[one.length - 1], ac = c.at(qc), ae = c.at(spot);
      if (S.dot(spot, c.eye) > 0 || Math.hypot(ae[0] - A.x - A.w / 2, ae[1] - A.y - A.h / 2) > rg / G) craft(ctx, c, spot, C.you, '#6fb7ff', p < 1 ? 14 : 9);
      craft(ctx, c, qc, C.b, '#ff9a4a', burn ? 19 : 7);
      if (p > 0.1) S.tag(ctx, 'כימי', ac[0], ac[1] + 20, C.b, { box: box, line: false }); if (b > 0.5) S.tag(ctx, 'חשמלי', ae[0], ae[1] - 20, C.you, { box: box, line: false });
      L.pill(ctx, 'עברו ' + H.span(now), A.x + A.w - 6, A.y + 14, C.text, { align: 'right' });
      /* the price of each way: how much propellant, and how long. The engines are real photographs */
      var T = nar ? { x: 8, y: A.h + 4, w: w - 16 } : { x: A.w + 16, y: Math.max(6, (h - th) / 2), w: w - A.w - 28 }, pr = nar ? 18 : Math.min(30, row * 0.36), right = T.x + T.w, bx1 = right - 2 * pr - (nar ? 60 : 16), gap = nar ? 16 : 20, cw = (bx1 - T.x - gap) / 2, wide = cw > 104;
      [[bx1, 'דלק', K.fmt(r.m0) + ' ק"ג'], [bx1 - cw - gap, 'זמן הדרך', 'שנה']].forEach(function (q) { K.text(ctx, q[1], q[0], T.y + 8, C.muted, K.SMALL, 'right', true); if (cw > 96) K.text(ctx, q[2], q[0] - cw, T.y + 8, C.muted, K.SMALL, 'left', true); });
      [['כימי', C.b, 'engine-draco', [0.43, 0.19, 0.42], r.mpc, T_HOH], ['חשמלי', C.you, 'engine-hall', [0.29, 0.15, 0.51], r.mpe, r.te]].forEach(function (q, j) {
        var y = T.y + 24 + row * (j + 0.5), z = 2 * pr / q[3][2], cx = right - pr, py = nar ? y : y - 8, u = q[4] / r.m0, year = q[5] / (365.25 * 86400), by = y + 5;
        R.inside(ctx, { x: cx - pr, y: py - pr, w: 2 * pr, h: 2 * pr }, function () { L.rect(ctx, cx - pr, py - pr, 2 * pr, 2 * pr, '#05070d'); R.pic(ctx, q[2], { x: cx - pr - q[3][0] * z, y: py - pr - q[3][1] * z, w: z, h: z * 0.754 }, api); }, pr);
        ctx.save(); ctx.strokeStyle = q[1]; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, py, pr, 0, 7); ctx.stroke(); ctx.restore();
        K.text(ctx, q[0], nar ? right - 2 * pr - 8 : cx, nar ? y : py + pr + 11, q[1], '700 13px "Noto Sans Hebrew", sans-serif', nar ? 'right' : 'center', true);
        K.text(ctx, K.fmt(q[4], 0) + ' ק"ג' + (wide ? ' (' + K.fmt(u * 100, 0) + '%)' : ''), bx1, y - 7, C.text, K.LABEL, 'right', true); K.text(ctx, H.span(q[5]), bx1 - cw - gap, y - 7, C.text, K.LABEL, 'right', true);
        bar(bx1, by, u); bar(bx1 - cw - gap, by, Math.min(1, year), year > 1);
        function bar(x1, yy, v, more) {
          L.round(ctx, x1 - cw, yy, cw, 8, 4, 'rgba(255,255,255,0.10)'); var ww = Math.max(3, cw * v); L.round(ctx, x1 - ww, yy, ww, 8, Math.min(4, ww / 2), q[1]);
          if (more) [0, 5].forEach(function (d) { K.line(ctx, x1 - cw + 12 + d, yy + 11, x1 - cw + 17 + d, yy - 3, C.bg, 2.4); });      /* longer than a year: the bar is cut */
        }
      });
      out.set('המנוע החשמלי דוחף ב-<b>' + K.fmt(r.F, 2) + ' ניוטון</b>, בערך המשקל של ' + K.fmt(+r.F.toFixed(2) / 9.81 * 1000, 0) + ' גרם. הוא צריך יותר שינוי מהירות (' + K.fmt(DV_LOW / 1000, 1) + ' ק"מ בשנייה מול ' + K.fmt(DV_HOH / 1000, 1) + '), אבל חוסך ' + K.fmt(r.mpc - r.mpe, 0) + ' ק"ג של דלק, ומשלם בזמן: ' + H.span(r.te) + ' במקום ' + H.span(T_HOH) + '.');
    });
  });

  /* =====================================================================================
     4. Choosing propulsion for a mission: beside the spacecraft stand the tanks of six engines at their real size, and under every tank a photograph of its engine, the mass
     of the propellant, and a sign: fits, possible, or ruled out. A press on an engine says why. The spacecraft and the tanks: tools/figures3d/craft.py; one scale for all of them.
     ===================================================================================== */
  /* from the most economical engine to the least: name; specific impulse; how many kilograms a cubic metre of its tank holds; the picture of its tank and how many tanks; the photograph: name, and the left, the top and
     the width of the part that is seen (shares of its width) */
  var ENG = [
    ['יוני', 3000, 1600, 'fibre', 1, 'ion', 0.27, 0.11, 0.50], ['הול', 1800, 1600, 'fibre', 1, 'hall', 0.29, 0.15, 0.51], ['דו-רכיבי', 320, 1160, 'metal', 2, 'draco', 0.43, 0.19, 0.42],
    ['מוצק', 290, 1600, 'motor', 1, 'solid', 0.30, 0.26, 0.48], ['הידרזין', 225, 1004, 'metal', 1, 'mono', 0.12, 0.10, 0.60], ['גז קר', 70, 270, 'fibre', 1, 'gas', 0.40, 0.08, 0.42]
  ];
  /* the mission on its button, and the spacecraft in the drawing; velocity change (m/s); mass without the propellant (kg); the engine that was chosen in reality; cut = its tank of cold gas is too large for the picture;
     the picture of the spacecraft: name, width and height in metres; how far the spacecraft reaches from the middle of it to the left, right, up and down; low = how far down it reaches at 14 places, from its left end to its
     right end; floor = it stands on the ground; for every engine 2 = fits, 1 = possible, 0 = ruled out, and why */
  var MIS = [
    { n: 'הלוויין שלנו', s: 'הלוויין שלנו', dv: 193, dry: 400, eng: 4, pic: null, w: 4.2, h: 4.2, at: [1.24, 1.18, 1.02, 0.89], low: [0.46, 0.40, 0.37, 0.61, 0.63, 0.87, 0.89, 0.89, 0.89, 0.75, 0.67, 0.47, -0.32, -0.46], why: [
      [2, 'כמעט בלי דלק, אבל כל דחיפה צריכה הרבה חשמל.'], [2, 'אלפי לווייני תקשורת נמוכים כבר טסים איתו.'], [2, 'חוסך 11 ק"ג, אבל צריך שני מכלים.'],
      [0, 'נדלק פעם אחת, וצריך הרבה דחיפות קטנות.'], [2, 'פשוט, ונדלק אלפי פעמים. בו בחרנו.'], [1, 'אבל הדלק שוקל שליש מהלוויין.']],
      real: 'לווייני תצפית רבים נושאים הידרזין. אבל לפי מספר הלוויינים, ההנעה החשמלית כבר מובילה: אלפי לווייני תקשורת נמוכים טסים היום עם מנועי הול.' },
    { n: 'לוויין תקשורת', s: 'לוויין תקשורת', dv: 2250, dry: 2000, eng: 2, cut: true, pic: 'craft-geo', w: 11.6, h: 7.0, at: [5.30, 5.30, 2.90, 3.10], low: [-0.31, -0.02, 0.28, 0.57, 0.94, 1.98, 2.41, 2.41, 2.04, 2.34, 2.63, 2.93, 3.10, 2.43], why: [
      [2, 'חוסך כמעט 2 טון, אבל העלייה נמשכת חודשים.'], [2, 'חוסך 1.8 טון, אבל העלייה נמשכת חודשים.'], [2, 'עולה מהר, אבל הדלק שוקל כמו הלוויין.'],
      [0, 'נדלק פעם אחת, ולא ישמור על המסלול 15 שנה.'], [1, 'אבל הדלק כבד כמעט פי 2 מהלוויין.'], [0, 'הדלק כבד פי 25 מהלוויין.']],
      real: 'רוב לווייני התקשורת נושאים מנוע דו-רכיבי אגיר. מאז 2015 יש גם לוויינים חשמליים לגמרי: הם מגיעים למסלול הגאוסטציונרי אחרי כחצי שנה במקום כמה שבועות, ובזכות זה שוקלים הרבה פחות בשיגור.' },
    { n: 'נחתת הירח של אפולו', s: 'נחתת אפולו', dv: 2100, dry: 7000, eng: 2, cut: true, floor: true, pic: 'craft-moon', w: 9.7, h: 7.9, at: [4.24, 4.18, 3.76, 3.87], low: [3.2, 3.2, 3.8, 3.87, 3.87, 3.1, 3.1, 3.1, 3.1, 3.0, 3.0, 2.9, 3.7, 3.7], why: [
      [0, 'הדחף קטן פי 90 אלף מהמשקל של הנחתת.'], [0, 'הדחף קטן פי 70 אלף מהמשקל של הנחתת.'], [2, 'חזק, ואפשר לווסת אותו עד הנחיתה.'],
      [0, 'אי אפשר להחליש אותו או לכבות אותו בזמן.'], [1, 'אבל הדלק כבד פי 1.6 מהנחתת.'], [0, 'הדלק כבד פי 20 מהנחתת.']],
      real: 'מנוע הנחיתה של אפולו היה דו-רכיבי. הוא דחף בכוח של עד 45 אלף ניוטון, ואפשר היה להחליש אותו בהדרגה עד שהנחתת ירדה לאט אל הקרקע.' },
    { n: 'הגשושית Dawn', s: 'Dawn', dv: 11000, dry: 750, eng: 0, cut: true, pic: 'craft-dawn', w: 9.4, h: 5.4, at: [3.70, 3.70, 2.45, 2.52], low: [-0.14, 0.06, 0.26, 0.47, 0.67, 1.14, 1.10, 1.10, 1.50, 1.70, 1.90, 2.11, 2.31, 2.52], why: [
      [2, 'הדחיפה חלשה, אבל נמשכת שנים. כך טסה Dawn.'], [2, 'אבל צריך כמעט פי 2 דלק.'], [0, 'הדלק כבד פי 32 מהגשושית.'],
      [0, 'הדלק כבד פי 47 מהגשושית.'], [0, 'הדלק כבד פי 145 מהגשושית.'], [0, 'הדלק כבד פי 9 מיליון מהגשושית.']],
      real: 'הגשושית Dawn של נאס"א קיבלה ממנועי יונים יותר מ-11 ק"מ בשנייה, והקיפה בזה אחר זה את וסטה ואת קרס. בהנעה כימית משימה כזאת לא הייתה אפשרית.' }
  ];
  MIS.forEach(function (m) {
    m.fuel = ENG.map(function (e) { return m.dry * (Math.exp(m.dv / H.cOf(e[1])) - 1); });
    m.dia = ENG.map(function (e, k) { return Math.pow(6 * m.fuel[k] / e[2] / e[4] / Math.PI, 1 / 3); });      // metres across one tank
  });
  Campus.sim('t6-choose', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, K.narrow() ? 1 : 0.6), F = 'px "Noto Sans Hebrew", sans-serif', mi = 0, sel = MIS[0].eng, now = null, aim = null, size = '', from = 0, mix = 1;
    function go(v) { if (v !== mi) { from = mi; mix = L.STILL ? 1 : 0; } mi = v; sel = MIS[v].eng; }
    var mc = api.choice({ label: 'המשימה', options: MIS.map(function (m, k) { return { value: k, label: m.n }; }), value: 0, onChange: function (v) { go(+v); api.redraw(); } });
    api.button('המנוע הבא', function () { sel = (sel + 1) % 6; api.redraw(); });
    S.onPhotos(function () { api.redraw(); });
    var out = api.readout();
    api.note('החלליות והמכלים מצוירים באותו קנה מידה. כל מכל הוא הכדור שהיה מכיל את כל הדלק של המשימה, ולמנוע הדו-רכיבי יש שניים: אחד לדלק ואחד למחמצן. הלוויין שלנו נשאר 7 שנים במסלול נמוך. לוויין התקשורת עולה מהמסלול שאליו הוא שוגר אל המסלול הגאוסטציונרי ונשאר בו 15 שנה. הנחתת יורדת מהמסלול סביב הירח אל הקרקע, ו-Dawn טסה אל חגורת האסטרואידים. מסת הדלק מחושבת ממשוואת הרקטה, בלי המשקל של המכלים עצמם, שמכביד בעיקר על הגז הקר.');
    api.onState(function (s) { if (s.m != null) { mc.set(s.m); go(s.m); } if (s.e != null) sel = s.e; api.redraw(); });
    api.keeps(function () { return sel; }, function (v) { sel = v; });
    api.drag(cv, { tap: true, start: function (x, y) {
      if (!aim) return false; var best = -1, d = 1e9; aim.x.forEach(function (q, k) { var u = Math.abs(x - q), top = aim.big && k === 5 ? aim.big.y : aim.y0 - aim.hi[k] - 12; if (y > top && u < d && u < aim.c[k] / 2 + 6) { d = u; best = k; } });
      if (best >= 0) { sel = best; api.redraw(); } return false;
    } });
    api.loop(function (dt) {
      if (!now || !aim) return; var go_ = false, u = 1 - Math.exp(-Math.min(dt, 0.05) / 0.13);
      ['x', 'r'].forEach(function (n) { aim[n].forEach(function (v, k) { var d = v - now[n][k]; if (Math.abs(d) > 0.2) { now[n][k] += d * u; go_ = true; } else now[n][k] = v; }); });
      if (mix < 1) { mix = Math.min(1, mix + dt / 0.35); go_ = true; } if (go_) api.redraw();
    });

    /* Where everything stands. The scale s (pixels in a metre) is the largest at which the spacecraft and all the tanks have room: they stand in one row on a floor (y0), above the photographs of their engines, and the
       spacecraft beside them or above them. Its wing may pass over a small tank; `low` says where. The words of the spacecraft have a column of their own (or, in a high picture, the corner above). */
    function place(m) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, tall = w / h < 1.3, f = K.clamp(Math.round(Math.min(w / 40, h / 20) * 2) / 2, 12, 15), t = { tall: tall, one: '600 ' + f + F, bold: '700 ' + f + F, row: f + 3.5 }, big = w >= 700, gap = big ? 16 : 5, A = m.at, lo = 1, hi = 900, k, s, q;
      t.words = [m.s, tons(m.dry, 1000) + ' בלי דלק', 'שינוי מהירות', K.fmt(m.dv) + ' מ\'/ש']; var W = Math.max.apply(null, t.words.map(function (a, i) { return L.wide(ctx, a, i ? t.one : t.bold); })) + (big ? 30 : 10), G = m.cut ? K.clamp(w * 0.16, 60, 150) : 0;
      var lab = K.clamp((w - 4 - (tall ? 0 : W) - G) / (m.cut ? 5 : 6) * 0.97, 40, big ? 96 : f * 4.7); t.pr = Math.min(K.clamp(h * 0.105, 17, 50), lab / 2 - 2);
      t.say = h - t.row * 0.66; t.mass = t.say - t.row * (big ? 1.5 : 1.25); t.name = t.mass - t.row; t.py = t.name - t.row * 0.55 - t.pr - 4; t.y0 = t.py - t.pr - (big ? 16 : 8);
      function lay(s) {
        var c = ENG.map(function (e, k) { return m.cut && k === 5 ? G : Math.max(lab, m.dia[k] * s + gap); }), side = tall ? 0 : Math.max(W, m.floor ? (A[0] + A[1]) * s + gap : 0), more = (w - 4 - side - c.reduce(function (a, b) { return a + b; }, 0)) / 6, x = w - 2 - side, q = { s: s, c: [], x: [], r: [], hi: [] }; if (more < 0) return null;
        c.forEach(function (d, k) { d += more; q.c[k] = d; q.x[k] = x - d / 2; x -= d; var r = q.r[k] = m.dia[k] * s / 2; q.hi[k] = m.cut && k === 5 ? 0 : ENG[k][3] === 'motor' ? 3.4 * r : ENG[k][4] === 2 ? 4 * r + Math.max(2, r * 0.12) + 4 : 2 * r + 4; });
        var free = w - (tall ? W + 8 : 0), up = A[2] * s + 3, dn = t.y0 + (m.floor ? 4 : -2) - A[3] * s; if ((A[0] + A[1]) * s > free - 4 || Math.max.apply(null, q.hi) > t.y0 - 3) return null;
        q.sx = tall ? K.clamp(free / 2, A[0] * s + 2, free - A[1] * s) : m.floor ? w - 2 - side / 2 + (A[0] - A[1]) * s / 2 : w - 3 - A[1] * s;
        q.low = function (a, b) { var n = m.low.length, u = function (x) { return ((x - q.sx) / s + A[0]) / (A[0] + A[1]) * n; }, i = Math.max(0, Math.floor(u(a))), z = Math.min(n - 1, Math.floor(u(b))), d = null; for (; i <= z; i++) d = d === null ? m.low[i] : Math.max(d, m.low[i]); return d; };
        ENG.forEach(function (e, k) { var d = m.cut && k === 5 ? null : q.low(q.x[k] - q.r[k] - 3, q.x[k] + q.r[k] + 3); if (d !== null) dn = Math.min(dn, t.y0 - q.hi[k] - 4 - d * s); });
        if (dn < up) return null; q.sy = m.floor && !tall ? dn : up + (dn - up) * (tall ? 0.35 : 0.5); q.side = side; return q;
      }
      for (k = 0; k < 36; k++) { s = Math.sqrt(lo * hi); if (lay(s)) lo = s; else hi = s; }
      q = lay(lo) || lay(1); Object.keys(q).forEach(function (n) { t[n] = q[n]; }); t.wx = tall ? w - 6 : w - 2 - t.side / 2;
      if (m.cut) { var x1 = t.x[5] + t.c[5] / 2 - gap, d = t.low(0, x1); t.big = { x: 0, x1: x1, y: d === null ? 0 : Math.max(0, t.sy + d * t.s + 5) }; }
      return t;
    }
    /* a mass in words: kilograms, and from `from` kilograms on tonnes */
    function tons(m, from) { return m > 1e9 ? K.fmt(m / 1e9, 0) + ' מיליון טון' : m >= from ? K.fmt(m / 1000, m < 9950 && m % 1000 ? 1 : 0) + ' טון' : K.fmt(m, m < 9.5 ? 1 : 0) + ' ק"ג'; }
    function shot(n) { return S.shot(n, function () { api.redraw(); }); }
    function put(ctx, n, x, y, w, h) { var im = shot(n); if (im) ctx.drawImage(im, x, y, w, h); else cv.el.waits = true; }
    /* one tank, r = its radius, its middle at x, y */
    function tank(ctx, kind, x, y, r) { if (kind === 'motor') put(ctx, 'ball-motor', x - 1.12 * r, y - 1.13 * r, 2.24 * r, 3.5 * r); else put(ctx, 'ball-' + kind, x - 1.12 * r, y - 1.12 * r, 2.24 * r, 2.24 * r); }
    function pipe(ctx, x, y0, y1, big) { var a = big ? 3 : 2, g = ctx.createLinearGradient(x - a, 0, x + a, 0); g.addColorStop(0, '#5d6672'); g.addColorStop(0.4, '#c3c9d2'); g.addColorStop(1, '#4c545f'); ctx.fillStyle = g; ctx.fillRect(x - a, y0, 2 * a, y1 - y0); }
    function craft(ctx, m, t, al) {
      ctx.save(); ctx.globalAlpha *= al;
      if (m.pic) put(ctx, m.pic, t.sx - m.w * t.s / 2, t.sy - m.h * t.s / 2, m.w * t.s, m.h * t.s);
      else { var z = m.w * t.s, q = { x: t.sx - z / 2, y: t.sy - z / 2, w: z, h: z }; if (!S.ready) cv.el.waits = true;
        L.keep(ctx, 'ours', q, S.ready, function (x) { var a = 62 * Math.PI / 180, e = 10 * Math.PI / 180, D = 60, eye = [D * Math.cos(e) * Math.cos(a), D * Math.cos(e) * Math.sin(a), -D * Math.sin(e)];
          S.draw(x, { cam: S.camera({ x: q.x, y: q.y, w: z, h: z, eye: eye, at: [0, 0, 0.1], fov: 2 * Math.atan(m.w / 2 / D) * 180 / Math.PI, near: 40, far: 80 }), items: S.sat({ wing: 40 }), sun: S.unit([0.75, -0.1, -0.7]), amb: 0.32, shadow: 2.4 }); }, ''); }
      ctx.restore();
    }
    /* what became of an engine: a green tick, an amber wave or a red cross, with a gap between it and the photograph */
    function sign(ctx, ok, x, y, r) {
      var u = r * 0.45; ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x, y, r + 1.6, 0, 7); ctx.fill(); ctx.restore(); ctx.save(); S.onBall(ctx, x, y, r); ctx.fillStyle = [C.bad, C.b, C.ok][ok]; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      ctx.strokeStyle = '#0a0e18'; ctx.lineWidth = Math.max(1.8, r * 0.24); ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath();
      if (ok === 2) { ctx.moveTo(x - u, y + u * 0.1); ctx.lineTo(x - u * 0.25, y + u * 0.8); ctx.lineTo(x + u, y - u * 0.75); }
      else if (ok === 1) { ctx.moveTo(x - u * 1.1, y + u * 0.3); ctx.bezierCurveTo(x - u * 0.4, y - u * 1.3, x + u * 0.4, y + u * 1.3, x + u * 1.1, y - u * 0.3); }
      else { ctx.moveTo(x - u * 0.8, y - u * 0.8); ctx.lineTo(x + u * 0.8, y + u * 0.8); ctx.moveTo(x + u * 0.8, y - u * 0.8); ctx.lineTo(x - u * 0.8, y + u * 0.8); }
      ctx.stroke(); ctx.restore();
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, m = MIS[mi], t = aim = place(m), key = [w, h].join(); ctx.clearRect(0, 0, w, h); cv.el.waits = false;
      if (!now || key !== size || L.STILL) { size = key; now = { x: t.x.slice(), r: t.r.slice() }; mix = 1; }
      if (t.big) { ctx.save(); ctx.globalAlpha *= mix; giant(ctx, m, t); ctx.restore(); }
      if (mix < 1) craft(ctx, MIS[from], place(MIS[from]), 1 - mix); craft(ctx, m, t, mix);
      ENG.forEach(function (e, k) {
        var x = now.x[k], r = now.r[k], ok = m.why[k][0], on = k === sel, pr = t.pr, y0 = t.y0, q = { x: x - pr, y: t.py - pr, w: 2 * pr, h: 2 * pr }, z = 2 * pr / e[8], b = pr > 40 ? 11 : 7;
        /* the tank, and a pipe from it to its engine */
        if (t.big && k === 5) r = 0;
        else if (e[3] === 'motor') tank(ctx, 'motor', x, y0 + 4 - 2.36 * r, r);
        else { pipe(ctx, x, y0 - 2 * r * (e[4] - 1) - 4, t.py - pr + 3, pr > 40); tank(ctx, e[3], x, y0 - r, r); if (e[4] === 2) tank(ctx, e[3], x, y0 - 3 * r - Math.max(2, r * 0.12), r); }
        /* the photograph of the engine */
        ctx.save(); if (!ok) ctx.globalAlpha *= 0.6; R.inside(ctx, q, function () { L.rect(ctx, q.x, q.y, 2 * pr, 2 * pr, '#05070d'); put(ctx, 'engine-' + e[5], q.x - e[6] * z, q.y - e[7] * z, z, z * 0.755); }, pr); ctx.restore();
        ctx.save(); ctx.strokeStyle = on ? C.you : C.muted + '88'; ctx.lineWidth = on ? 3 : 1; ctx.beginPath(); ctx.arc(x, t.py, pr + (on ? 0.5 : 0), 0, 7); ctx.stroke(); ctx.restore();
        sign(ctx, ok, x - pr * 0.74, t.py + pr * 0.74, b);
        K.text(ctx, e[0], x, t.name, on ? C.you : C.text, on ? t.bold : t.one, 'center', true); K.text(ctx, tons(m.fuel[k], 1000), x, t.mass, ok ? C.text : C.muted, t.one, 'center', true);
      });
      /* the spacecraft in words, and why the engine that was pressed fits or not */
      t.words.forEach(function (a, i) { K.text(ctx, a, t.wx, t.tall ? 11 + i * t.row : [t.py - t.row * 0.55, t.py + t.row * 0.45, t.name, t.mass][i], C.text, i ? t.one : t.bold, t.tall ? 'right' : 'center', true); });
      var y = m.why[sel], a = 'מנוע ' + ENG[sel][0] + ' ' + ['נפסל:', 'אפשרי,', 'מתאים' + (/^אבל/.test(y[1]) ? ',' : ':')][y[0]], wa = L.wide(ctx, a, t.bold), wb = L.wide(ctx, y[1], t.one), x1 = Math.min(w - 4, w / 2 + (wa + wb + 5) / 2);
      K.text(ctx, a, x1, t.say, [C.bad, C.b, C.ok][y[0]], t.bold, 'right', true); K.text(ctx, y[1], x1 - wa - 5, t.say, C.text, t.one, 'right', true);
      out.set('<b>בפועל:</b> ' + m.real);
    });
    /* A tank that is too large for the picture: only the side of it that looks at the others is seen, and its width is written on it. */
    function giant(ctx, m, t) {
      var g = t.big, d = m.dia[5], r = d * t.s / 2, foot = t.y0 + 4, b = { x: g.x, y: Math.max(g.y, foot - 2.16 * r - 4), w: g.x1 + 4 - g.x, h: 0 }, over = b.y > g.y ? 0 : 1; b.h = foot - b.y; var cy = over ? b.y + b.h / 2 : foot - 1.08 * r, cx = g.x1 - r, im = r < 460 && shot('ball-fibre'), x = (g.x + g.x1) / 2 + 1;
      L.keep(ctx, 'giant', b, [Math.round(r * 2), Math.round(cx), Math.round(cy), !!im], function (p) {
        if (im) p.drawImage(im, cx - 1.12 * r, cy - 1.12 * r, 2.24 * r, 2.24 * r);
        else if (r >= 460) { var q = p.createRadialGradient(cx, cy, Math.max(0, r - 90), cx, cy, r); [[0, '#15171c'], [0.5, '#1f2229'], [0.86, '#343a45'], [0.97, '#77808f'], [1, '#444b57']].forEach(function (a) { q.addColorStop(a[0], a[1]); }); p.fillStyle = q; p.beginPath(); p.arc(cx, cy, r, 0, 7); p.fill(); }
        else cv.el.waits = true;
        /* a darker place under its words, and an end that melts where the picture cuts it */
        var u = p.createRadialGradient(0, 0, 0, 0, 0, 1); u.addColorStop(0, 'rgba(6,8,12,0.72)'); u.addColorStop(0.55, 'rgba(6,8,12,0.55)'); u.addColorStop(1, 'rgba(6,8,12,0)'); p.save(); p.globalCompositeOperation = 'source-atop'; p.translate(x, cy); p.scale(t.row * 2.7, t.row * 1.9); p.fillStyle = u; p.fillRect(-1, -1, 2, 2); p.restore();
        p.save(); p.globalCompositeOperation = 'destination-out'; (over ? [[0, b.y, 0, b.y + 16], [0, foot, 0, foot - 16]] : []).concat(Campus.free() || cv.el.parentNode.clientWidth - cv.el.clientWidth > 8 ? [[b.x, 0, b.x + 24, 0]] : []).forEach(function (a) {
          var v = p.createLinearGradient(a[0], a[1], a[2], a[3]); v.addColorStop(0, '#000'); v.addColorStop(1, 'rgba(0,0,0,0)'); p.fillStyle = v; p.fillRect(b.x, b.y, b.w, b.h + 2);
        }); p.restore();
      }, 'map');
      K.text(ctx, 'רוחב', x, cy - t.row / 2, '#E8EEF8', t.one, 'center', true); K.text(ctx, K.fmt(d < 20 ? d : Math.round(d / 10) * 10, 0) + ' מטר', x, cy + t.row / 2, '#FFFFFF', t.bold, 'center', true);
    }
  });
})();
