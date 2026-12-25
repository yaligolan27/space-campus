/* Space engineering, chapter 2, summary: the propulsion card of the imaging satellite from the end of chapter 1
   (sun-synchronous, 700 km, seven years). Needs sims/00-kit.js (window.HN02) and the course kit (window.ApolloKit). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;
  var BUDGET = [   // [what, m/s]
    ['תיקון אחרי ההפרדה', 30], ['שמירה על הגובה והשעה, 7 שנים', 14], ['התחמקות מפסולת, 7 שנים', 7], ['הורדה בסוף החיים', 110]
  ];
  var POWER = 400;   // W the satellite can give its thruster
  var SAT = [   // [name, Isp, thrust (N, or null = from the power), density of the stored propellant (kg per litre, rough), what it asks of the satellite]
    ['גז קר (חנקן)', 70, 2, 0.3, 'מכל גדול בלחץ של מאות אטמוספרות. בלי רעלים ובלי חום: הכי פשוט והכי בטוח.'],
    ['חד-רכיבי (הידרזין)', 225, 4, 1.0, 'מכל אחד וגז שדוחף את הדלק, מחממים נגד קיפאון, ומילוי בקרקע בחליפות מגן.'],
    ['דו-רכיבי אגיר', 320, 22, 1.2, 'שני מכלים ויותר צנרת ושסתומים. מנוע חזק יותר ממה שהמשימה צריכה.'],
    ['חשמלי, הול', 1800, null, 1.5, POWER + ' ואט מלוחות השמש, יחידת חשמל, ומכל קסנון בלחץ גבוה. תמרונים לוקחים שעות וימים.']
  ];
  Campus.sim('sum-card', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.56), ei = 1;
    var ec = api.choice({ label: 'ההנעה', options: SAT.map(function (s, k) { return { value: k, label: s[0].split(' (')[0] }; }), value: 1, onChange: function (v) { ei = +v; } });
    var sm = api.slider({ label: 'מרווח ביטחון בתקציב', min: 0, max: 50, step: 5, value: 20, unit: '%', digits: 0 });
    var sd = api.slider({ label: 'מסה יבשה של הלוויין', min: 300, max: 600, step: 10, value: 400, unit: 'ק"ג', digits: 0 });
    var out = api.readout();
    api.note('התקציב קבוע: ארבעת הסעיפים של לוויין הצילום מפרק 1. נפח המכל מחושב בצפיפות משוערת של הדלק כפי שהוא מאוחסן, בלי מקום ריק ובלי גז הדחיסה.');
    api.onState(function (s) { if (s.e != null) { ei = s.e; ec.set(s.e); } if (s.mg != null) sm.set(s.mg); if (s.dry) sd.set(s.dry); });
    function card(k) {
      var s = SAT[k], dv = BUDGET.reduce(function (a, b) { return a + b[1]; }, 0) * (1 + sm.value / 100), c = H.cOf(s[1]);
      var prop = sd.value * (Math.exp(dv / c) - 1), F = s[2] || 2 * 0.55 * POWER / c, m = sd.value + prop;
      return { s: s, dv: dv, prop: prop, F: F, vol: prop / s[3], avoid: m * 1 / F, dispose: m * 110 / F };
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, r = card(ei), k;
      ctx.clearRect(0, 0, w, h);
      /* the card */
      /* phone: the card on top, and the four choices under it with the name and the bar on one line */
      var row = nar ? Math.min(20, h * 0.066) : 0, cx0 = nar ? 6 : w * 0.36, cw = nar ? w - 12 : w * 0.64 - 12, ch = nar ? h - 4 * row - 32 : Math.min(h - 16, 330), cy0 = nar ? 4 : (h - ch) / 2;
      H.round(ctx, cx0, cy0, cw, ch, 12, C.panel || C.bg2, C.line, 1.5);
      var lh = nar ? Math.min(34, (ch - 24) / 7.4) : Math.min(37, (ch - 44) / 7.2), x = cx0 + cw - 14, y = cy0 + (nar ? 16 : 24);
      K.text(ctx, 'כרטיס הנעה: לוויין צילום, 700 ק"מ, 7 שנים', x, y, C.you, K.LABEL, 'right', true); y += lh + (nar ? 0 : 4);
      var rows = [
        ['תקציב Δv עם מרווח', K.fmt(r.dv, 0) + ' מ/ש'],
        ['הנעה', r.s[0] + ', ' + K.fmt(r.s[1]) + ' שניות'],
        ['דלק', K.fmt(r.prop, 1) + ' ק"ג (' + K.fmt(r.prop / sd.value * 100, 1) + '% מהמסה היבשה)'],
        ['נפח מכל, בקירוב', K.fmt(r.vol, 0) + ' ליטר'],
        ['דחף', (r.F < 1 ? K.fmt(r.F * 1000, 0) + ' מיליניוטון' : K.fmt(r.F, 0) + ' ניוטון')],
        ['התחמקות של 1 מ/ש', H.span(r.avoid)],
        ['ההורדה בסוף החיים', H.span(r.dispose) + ' של דחיפה']
      ];
      rows.forEach(function (q) {
        K.text(ctx, q[0], x, y, C.muted, K.SMALL, 'right', true);
        K.text(ctx, q[1], x - 122, y, C.text, K.SMALL, 'right', true);
        y += lh;
      });
      /* the four choices side by side: propellant mass */
      var bx = nar ? 14 : 14, bw = nar ? w - 28 : w * 0.36 - 28, by = nar ? cy0 + ch + 28 : cy0 + 38, rh = nar ? row : (ch - 54) / SAT.length, max = 0;
      K.text(ctx, 'דלק לאותו תקציב', bx + bw, by - 14, C.muted, K.SMALL, 'right', true);
      var all = SAT.map(function (s, k2) { var q = card(k2); max = Math.max(max, q.prop); return q; });
      all.forEach(function (q, k2) {
        var yy = by + k2 * rh, on = k2 === ei, off = nar ? 130 : 0, bwid = (bw - off) * q.prop / max;
        K.text(ctx, q.s[0].split(' (')[0] + ': ' + K.fmt(q.prop, 0) + ' ק"ג', bx + bw, yy + 4, on ? C.text : C.muted, K.SMALL, 'right', true);
        H.rect(ctx, bx + bw - off - bwid, nar ? yy - 1 : yy + 12, Math.max(2, bwid), nar ? 8 : 10, on ? C.you : C.line);
      });
      out.set('<b>מה זה דורש מהלוויין:</b> ' + r.s[4]);
    });
  });
})();
