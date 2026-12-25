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
    var sp = H.logSlider(api, { label: 'הספק חשמלי להנעה', min: 1, max: 30, value: 10, unit: 'קילוואט', format: function (v) { return K.fmt(v, v < 10 ? 1 : 0); }, onInput: function () { api.redraw(); } });
    var sm = api.slider({ label: 'מסת הלוויין בהתחלה', min: 500, max: 5000, step: 100, value: 2000, unit: 'ק"ג', digits: 0 });
    var si = api.slider({ label: 'דחף סגולי של המנוע החשמלי', min: 1200, max: 3500, step: 50, value: 1800, unit: 'שניות', digits: 0 });
    function go() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.button('יוצאים לדרך', go); api.keeps(function () { return p; }, function (v) { p = v; run = v < 1 && !H.STILL; });
    var out = api.readout(), view = L.view(api, cv, { yaw: YAW, pitch: 40, dist: 40, at: [0, 0, 0], upz: 1, min: 8, max: 88 });
    api.note('ממסלול נמוך של 500 ק"מ למסלול הגאוסטציונרי. בכתום: מנוע כימי דו-רכיבי (320 שניות), בשתי פעימות במעבר הוהמן. בזהב: מנוע חשמלי שדוחף כל הזמן, ביעילות של 55%. הספירלה מצוירת עם מעט הקפות: במציאות היא מקיפה את כדור הארץ מאות פעמים. בצילומים: מנועים כימיים קטנים בפעולה מעל הצד הלילי של כדור הארץ, ומנוע הול בפעולה בתא ריק.');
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
      out.set('המנוע החשמלי דוחף ב-<b>' + K.fmt(r.F, 2) + ' ניוטון</b>, בערך המשקל של ' + K.fmt(r.F / 9.81 * 1000, 0) + ' גרם. הוא צריך יותר שינוי מהירות (' + K.fmt(DV_LOW / 1000, 1) + ' ק"מ בשנייה מול ' + K.fmt(DV_HOH / 1000, 1) + '), אבל חוסך ' + K.fmt(r.mpc - r.mpe, 0) + ' ק"ג של דלק, ומשלם בזמן: ' + H.span(r.te) + ' במקום ' + H.span(T_HOH) + '.');
    });
  });

  /* =====================================================================================
     4. Choosing propulsion for a mission.
     ===================================================================================== */
  var ENG = [   // [name, Isp, kind: c = chemical (restarts), s = solid (one burn), e = electric, efficiency]
    ['גז קר', 70, 'c'], ['חד-רכיבי (הידרזין)', 225, 'c'], ['דו-רכיבי אגיר', 320, 'c'], ['מוצק', 290, 's'], ['חשמלי, הול', 1800, 'e', 0.55], ['חשמלי, יוני', 3000, 'e', 0.65]
  ];
  var MIS = [   // name, velocity change, dry mass, power for propulsion (W), needs thrust above the Moon's weight, most days of thrusting
    { n: 'לוויין תצפית נמוך, 7 שנים', dv: 150, dry: 400, pw: 400, lift: 0, days: 7 * 365, solid: 'נדלק פעם אחת ולא נכבה, והמשימה צריכה הרבה פעימות קטנות לאורך שנים', short: 'נדלק פעם אחת, וצריך הרבה פעימות קטנות',
      real: 'לווייני תצפית רבים נושאים הידרזין. אבל לפי מספר הלוויינים, ההנעה החשמלית כבר מובילה: אלפי לווייני תקשורת נמוכים טסים היום עם מנועי הול.' },
    { n: 'לוויין תקשורת: אל המסלול הגאוסטציונרי ו-15 שנים בו', dv: 2250, dry: 2000, pw: 10000, lift: 0, days: 365, solid: 'יכול לתת את הדחיפה הגדולה אל המסלול, אבל לא לתחזק אותו 15 שנים', short: 'נדלק פעם אחת, ולא יתחזק את המסלול 15 שנים',
      real: 'רוב לווייני התקשורת נושאים מנוע דו-רכיבי אגיר. מאז 2015 יש גם לוויינים חשמליים לגמרי: הם מגיעים למסלול הגאוסטציונרי אחרי כחצי שנה במקום כמה שבועות, ובזכות זה שוקלים הרבה פחות בשיגור.' },
    { n: 'נחתת על הירח: מהמסלול סביב הירח אל הקרקע', dv: 1900, dry: 1000, pw: 1000, lift: 1.62 * 1.5, days: 1, solid: 'אי אפשר לווסת אותו, ואי אפשר לכבות אותו בדיוק מעל הקרקע', short: 'אי אפשר לווסת אותו או לכבות אותו בזמן',
      real: 'נחתות משתמשות במנוע כימי שאפשר לווסת, בדרך כלל דו-רכיבי. רק מנוע כזה נותן דחף גדול מספיק כדי להחזיק את הנחתת מול הכבידה של הירח עד הקרקע.' },
    { n: 'גשושית לחגורת האסטרואידים', dv: 11000, dry: 750, pw: 10000, lift: 0, days: 10 * 365, solid: 'נדלק פעם אחת, והדלק כבד פי עשרות מהגשושית', short: 'נדלק פעם אחת, והדלק כבד פי עשרות מהגשושית',
      real: 'הגשושית Dawn של נאס"א קיבלה ממנועי יונים יותר מ-11 ק"מ בשנייה, והקיפה בזה אחר זה את וסטה ואת קרס. בהנעה כימית משימה כזאת לא הייתה אפשרית.' }
  ];
  Campus.sim('t6-choose', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.25 : 0.56), mi = 0;
    var mc = api.choice({ label: 'המשימה', options: MIS.map(function (m, k) { return { value: k, label: m.n.split(':')[0].split(',')[0] }; }), value: 0, onChange: function (v) { mi = +v; } });
    var out = api.readout();
    api.note('לכל מנוע: כמה דלק המשימה דורשת, כאחוז מהמסה היבשה של החללית, והאם הוא יכול לבצע אותה. המנועים החשמליים מקבלים את ההספק שיש לחללית להנעה.');
    api.onState(function (s) { if (s.m != null) { mi = s.m; mc.set(s.m); } });
    function judge(e, m) {
      var c = H.cOf(e[1]), prop = m.dry * (Math.exp(m.dv / c) - 1), r = { prop: prop, ok: 2, why: '' };
      if (e[2] === 's') { r.ok = 0; r.why = m.solid; r.short = m.short; return r; }
      if (m.lift && (e[2] === 'e' || e[0] === 'גז קר')) {
        var F = e[2] === 'e' ? 2 * e[3] * m.pw / c : 10;
        r.ok = 0; r.why = 'דחף של ' + H.sig(F) + ' ניוטון, וצריך יותר מ-' + K.fmt((m.dry + prop) * m.lift / 1000, 1) + ' אלף ניוטון רק כדי לא ליפול'; r.short = 'חלש מדי: ' + H.sig(F) + ' ניוטון, וצריך ' + K.fmt((m.dry + prop) * m.lift / 1000, 1) + ' אלף'; return r;
      }
      if (prop > 3 * m.dry) { r.ok = 0; r.why = prop > 1000 * m.dry ? 'הדלק כבד יותר מפי אלף מהחללית' : 'הדלק כבד פי ' + K.fmt(prop / m.dry, prop > 30 * m.dry ? 0 : 1) + ' מהחללית'; return r; }
      if (e[2] === 'e') {
        var Fe = 2 * e[3] * m.pw / c, days = prop * c / Fe / 86400;
        if (days > m.days) { r.ok = 0; r.why = 'בדחף של ' + H.sig(Fe) + ' ניוטון זה ייקח ' + H.span(days * 86400); return r; }
        r.why = 'דחף של ' + H.sig(Fe) + ' ניוטון: ' + H.span(days * 86400) + ' של דחיפה בסך הכול';
      }
      if (prop > 1.5 * m.dry) { r.ok = 1; r.why = 'אפשרי, אבל הדלק כבד מהחללית עצמה'; }
      if (!r.why) r.why = e[2] === 'c' && e[1] < 100 ? 'פשוט ובטוח, אבל כבד' : 'מתאים';
      return r;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, m = MIS[mi];
      ctx.clearRect(0, 0, w, h);
      if (nar) K.text(ctx, 'שינוי מהירות: ' + K.fmt(m.dv) + ' מ/ש, מסה יבשה: ' + K.fmt(m.dry) + ' ק"ג', w - 12, 14, C.text, K.SMALL, 'right', true);
      else K.text(ctx, m.n + ': שינוי מהירות של ' + K.fmt(m.dv) + ' מטר בשנייה, ' + K.fmt(m.dry) + ' ק"ג יבש', w - 10, 14, C.text, K.SMALL, 'right', true);
      var top = nar ? 30 : 34, flat = cv.low, rh = (h - top - (nar ? 2 : 8)) / ENG.length, nameW = nar ? 0 : flat ? 122 : 150, bx0 = 12, bx1 = w - 12 - nameW;
      ENG.forEach(function (e, k) {
        var r = judge(e, m), y = top + k * rh, col = r.ok === 2 ? C.ok || C.c : r.ok === 1 ? C.b : (C.bad || C.d);
        if (!nar) K.text(ctx, e[0], w - 12, y + rh * 0.35, C.text, K.LABEL, 'right', true);
        var pct = r.prop / m.dry * 100, fuel = (r.ok === 2 ? '✓ ' : r.ok === 1 ? '~ ' : '✗ ') + (pct > 300 ? 'דלק: יותר מפי 3 מהמסה היבשה' : 'דלק: ' + H.mass(r.prop) + ' (' + K.fmt(pct, pct < 10 ? 1 : 0) + '%)');
        /* phone: the name and the fuel on one line, a thin bar, and the reason under it */
        var low = rh < 50, by = nar ? y + 17 : y + rh * (low ? 0.1 : 0.18), bh = nar ? 4 : low ? 8 : 12, frac = K.clamp(r.prop / (3 * m.dry), 0, 1), bw = (bx1 - bx0) * frac;
        if (flat) {
          var fx = bx1 - 138; bw = (fx - bx0) * frac;
          H.rect(ctx, bx0, y + 4, fx - bx0, 8, C.line + '33'); H.rect(ctx, fx - bw, y + 4, Math.max(2, bw), 8, col + 'cc');
          K.text(ctx, fuel, bx1, y + 8, col, K.SMALL, 'right', true); K.text(ctx, r.short || r.why, bx1, y + 22, C.muted, K.NUMS, 'right', true);
          return;
        }
        H.rect(ctx, bx0, by, bx1 - bx0, bh, C.line + '33');
        H.rect(ctx, bx1 - bw, by, Math.max(2, bw), bh, col + 'cc');
        if (nar) { K.text(ctx, e[0], bx1, y + 8, C.text, K.SMALL, 'right', true); K.text(ctx, fuel, bx0, y + 8, col, K.SMALL, 'left', true); }
        else K.text(ctx, fuel, bx1, by + bh + (low ? 9 : 12), col, K.SMALL, 'right', true);
        K.text(ctx, nar && r.short || r.why, bx1, nar ? y + 31 : by + bh + (low ? 23 : 28), C.muted, K.NUMS, 'right', true);
      });
      out.set('<b>בפועל:</b> ' + m.real);
    });
  });
})();
