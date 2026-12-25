/* Space engineering, chapter 2, topic 6: sources of energy for propulsion, and choosing an engine for a mission.
   Needs sims/00-kit.js (window.HN02) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     3. Electric against chemical: from a low orbit to the geostationary orbit.
     ===================================================================================== */
  var R1 = K.RE + 500, R2 = K.R_GEO, V1 = K.vcirc(R1) * 1000, V2 = K.vcirc(R2) * 1000;
  var AT = (R1 + R2) / 2, DV_HOH = (K.vis(R1, AT) - K.vcirc(R1) + K.vcirc(R2) - K.vis(R2, AT)) * 1000, DV_LOW = V1 - V2;
  var T_HOH = Math.PI * Math.sqrt(AT * AT * AT / K.MU);
  Campus.sim('t6-electric', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.5), p = 1, run = false;
    var sp = H.logSlider(api, { label: 'הספק חשמלי להנעה', min: 1, max: 30, value: 10, unit: 'קילוואט', format: function (v) { return K.fmt(v, v < 10 ? 1 : 0); }, onInput: function () { api.redraw(); } });
    var sm = api.slider({ label: 'מסת הלוויין בהתחלה', min: 500, max: 5000, step: 100, value: 2000, unit: 'ק"ג', digits: 0 });
    var si = api.slider({ label: 'דחף סגולי של המנוע החשמלי', min: 1200, max: 3500, step: 50, value: 1800, unit: 'שניות', digits: 0 });
    function go() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.button('יוצאים לדרך', go);
    var out = api.readout();
    api.note('ממסלול נמוך של 500 ק"מ למסלול הגאוסטציונרי. בכחול: מנוע כימי דו-רכיבי (320 שניות), בשתי פעימות במעבר הוהמן. בזהב: מנוע חשמלי שדוחף כל הזמן, ביעילות של 55%. הספירלה מצוירת בסכמה: במציאות היא מקיפה את כדור הארץ מאות פעמים.');
    api.onState(function (s) { if (s.p) sp.set(s.p); if (s.m) sm.set(s.m); if (s.isp) si.set(s.isp); go(); });
    api.loop(function (dt) { if (!run) return; p += dt / 4; if (p >= 1) { p = 1; run = false; } api.redraw(); });
    function calc() {
      var m0 = sm.value, cc = H.cOf(320), ce = H.cOf(si.value), F = 2 * 0.55 * sp.value * 1000 / ce;
      var mpc = m0 * H.propFrac(DV_HOH, cc), mpe = m0 * H.propFrac(DV_LOW, ce);
      return { m0: m0, mpc: mpc, mpe: mpe, F: F, te: mpe * ce / F };
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, r = calc(), k;
      ctx.clearRect(0, 0, w, h);
      var by = nar ? Math.min(h * 0.56, h - 132) : h * 0.12, step = nar ? 21 : 26, cx = nar ? w / 2 : w * 0.27, cy = nar ? by * 0.48 : h / 2, Rg = nar ? Math.min(w * 0.44, by * 0.44) : Math.min(h * 0.46, w * 0.25), sc = Rg / R2;
      K.ring(ctx, cx, cy, Rg, C.line, 1, [3, 5]); K.ring(ctx, cx, cy, R1 * sc, C.line, 1, [3, 5]);
      K.earthDisc(ctx, cx, cy, K.RE * sc, C);
      /* Hohmann half-ellipse */
      var e = (R2 - R1) / (R2 + R1), hp = [], th;
      for (k = 0; k <= 90; k++) { th = Math.PI * Math.min(p, 1) * k / 90; var rr = AT * (1 - e * e) / (1 + e * Math.cos(th)); hp.push([cx + rr * sc * Math.cos(th), cy - rr * sc * Math.sin(th)]); }
      H.curve(ctx, hp, C.b, 2.5);
      /* the electric spiral: v drops linearly with the velocity change; revolutions are denser near Earth */
      var sp2 = [], n = 600, tot = 0, cum = [0], s;
      for (k = 1; k <= n; k++) { s = (k - 0.5) / n; var v = V1 - s * DV_LOW; tot += v * v * v; cum.push(tot); }
      for (k = 0; k <= Math.round(n * p); k++) {
        s = k / n; var vv = V1 - s * DV_LOW, rs = K.MU / (vv * vv / 1e6), ang = -2 * Math.PI * 16 * cum[k] / tot;
        sp2.push([cx + rs * sc * Math.cos(ang), cy - rs * sc * Math.sin(ang)]);
      }
      H.curve(ctx, sp2, C.you, 1.6);
      /* bars: propellant and time */
      var bx = nar ? 18 : w * 0.56, bw = nar ? w - 36 : w * 0.41, row = nar ? 36 : 54;
      /* the words stand left of the bar, or on it when it is long */
      function word(str, ww, y, color) { var on = ww > bw * 0.55; K.text(ctx, str, on ? bx + bw - 8 : bx + bw - ww - 6, y, on ? '#0b1020' : color, K.SMALL, 'right', true); }
      K.text(ctx, 'דלק, מתוך ' + K.fmt(r.m0) + ' ק"ג', bx + bw, by, C.muted, K.SMALL, 'right', true);
      [[r.mpc, C.b, 'כימי'], [r.mpe, C.you, 'חשמלי']].forEach(function (q, i) {
        var y = by + 12 + i * step, ww = bw * q[0] / r.m0;
        H.rect(ctx, bx, y, bw, 14, C.line + '44'); H.rect(ctx, bx + bw - ww, y, ww, 14, q[1]);
        word(q[2] + ': ' + K.fmt(q[0], 0) + ' ק"ג (' + K.fmt(q[0] / r.m0 * 100, 0) + '%)', ww, y + 7, q[1]);
      });
      var ty = by + 12 + 2 * step + row - 20;
      K.text(ctx, 'זמן הדרך', bx + bw, ty, C.muted, K.SMALL, 'right', true);
      var lmin = Math.log(3600), lmax = Math.log(3e8), L = function (t) { return bw * K.clamp((Math.log(t) - lmin) / (lmax - lmin), 0.02, 1); };
      [[T_HOH, C.b, 'כימי'], [r.te, C.you, 'חשמלי']].forEach(function (q, i) {
        var y = ty + 12 + i * step, ww = L(q[0]);
        H.rect(ctx, bx, y, bw, 14, C.line + '44'); H.rect(ctx, bx + bw - ww, y, ww, 14, q[1]);
        word(q[2] + ': ' + H.span(q[0]), ww, y + 7, q[1]);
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
