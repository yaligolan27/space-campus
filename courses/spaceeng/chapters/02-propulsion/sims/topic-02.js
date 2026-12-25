/* Chapter 2, topic 2: exhaust velocity and specific impulse.
   The specific-impulse ladder, and thrust against specific impulse at a fixed power. The two engines with their tanks and the thrust against altitude are in c2-topic-02.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     1. The specific-impulse ladder, and what each step saves for one velocity change.
     ===================================================================================== */
  var FAM = [   // [name, Isp low, Isp high (s, in vacuum), colour key, note]
    ['גז קר', 60, 75, 'muted', 'חנקן דחוס שיוצא דרך נחיר קטן. בלי שריפה ובלי חום.'],
    ['חד-רכיבי (הידרזין)', 220, 235, 'b', 'נוזל אחד שמתפרק על זרז. המנוע הנפוץ בלוויינים.'],
    ['מוצק', 260, 300, 'd', 'דלק ומחמצן מעורבבים בגוש אחד. מאיצי שיגור ומנועי בעיטה.'],
    ['דו-רכיבי אגיר', 300, 325, 'b', 'שני נוזלים שנדלקים במגע ונשמרים שנים. מנועי אפוגיאה.'],
    ['נפט וחמצן נוזלי', 300, 350, 'a', 'המנוע של רוב השלבים הראשונים.'],
    ['מתאן וחמצן נוזלי', 330, 380, 'a', 'דור חדש של מנועי משגרים.'],
    ['מימן וחמצן נוזלי', 420, 465, 'c', 'הכימי החסכוני ביותר. מימן קר מאוד ונפחי מאוד.'],
    ['גרעיני-תרמי', 850, 1000, 'e', 'כור שמחמם מימן. נוסה על הקרקע בשנות ה-60 וה-70, לא טס.'],
    ['חשמלי, הול', 1200, 2500, 'you', 'יונים שמואצים בשדה חשמלי. לוויינים מודרניים.'],
    ['חשמלי, יוני', 2500, 4500, 'you', 'רשתות שמאיצות יונים. גשושיות לחלל העמוק.']
  ];
  Campus.sim('t2-ladder', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.62), sel = 1;
    var dv = H.logSlider(api, { label: 'שינוי מהירות', min: 10, max: 10000, value: 1000, unit: 'מ/ש', onInput: function () {} });
    var out = api.readout();
    api.note('דחף סגולי בריק, טווחים טיפוסיים, בסולם לוגריתמי. הפס: כמה מלוויין של טון אחד צריך להיות דלק כדי לתת לו את שינוי המהירות שבחרתם. לחצו על שורה.');
    api.onState(function (s) { if (s.sel != null) sel = s.sel; if (s.dv) dv.set(s.dv); });
    api.keeps(function () { return sel; }, function (v) { sel = v; });
    function box() { var nar = cv.w < 520; return { x0: nar ? 12 : 16, x1: cv.w - (nar ? 118 : 150), y0: 16, y1: cv.h - 74 }; }
    api.drag(cv, { tap: true, start: function (x, y) { var o = box(), k = Math.floor((y - o.y0) / ((o.y1 - o.y0) / FAM.length)); if (k >= 0 && k < FAM.length) { sel = k; api.redraw(); } return false; } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), nar = w < 520, P = H.plot({ x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, xmin: 40, xmax: 6000, xlog: true, ymin: 0, ymax: 1 });
      ctx.clearRect(0, 0, w, h);
      var tight = P.X(2000) - P.X(1000) < 44;
      [50, 100, 200, 500, 1000, 2000, 5000].forEach(function (v, i) { K.line(ctx, P.X(v), o.y0, P.X(v), o.y1, 'rgba(255,255,255,0.07)', 1); if (!tight || i % 2 === 0) K.text(ctx, K.fmt(v), P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'דחף סגולי (שניות)', (o.x0 + o.x1) / 2, o.y1 + 26, C.muted, K.SMALL, 'center', true);
      var rh = (o.y1 - o.y0) / FAM.length;
      FAM.forEach(function (f, k) {
        var y = o.y0 + (k + 0.5) * rh, on = k === sel, col = C[f[3]] || C.muted;
        if (on) H.rect(ctx, 0, y - rh / 2, w, rh, 'rgba(255,255,255,0.05)');
        H.round(ctx, P.X(f[1]), y - 6, Math.max(8, P.X(f[2]) - P.X(f[1])), 12, 5, on ? C.you : col + 'bb');
        K.text(ctx, f[0], w - 6, y, on ? C.text : C.muted, nar ? K.SMALL : K.LABEL, 'right', true);
      });
      /* the bar: one tonne at the start, the share that is propellant for this velocity change, at the middle of the selected range */
      var f = FAM[sel], isp = Math.sqrt(f[1] * f[2]), frac = H.propFrac(dv.value, isp * H.G0), by = h - 34, bx0 = 14, bx1 = w - 14, cut = bx1 - (bx1 - bx0) * frac;
      H.rect(ctx, bx0, by, cut - bx0, 18, C.a + '66'); H.rect(ctx, cut, by, bx1 - cut, 18, C.b + 'dd'); H.rect(ctx, bx0, by, bx1 - bx0, 18, null, C.line);
      K.text(ctx, 'דלק: ' + K.fmt(frac * 1000, 0) + ' ק"ג מתוך טון', bx1 - 4, by - 9, C.b, K.SMALL, 'right', true);
      out.set('<b>' + f[0] + '</b>: ' + K.fmt(f[1]) + ' עד ' + K.fmt(f[2]) + ' שניות. ' + f[4] + ' כדי לתת ' + K.fmt(dv.value) + ' מ/ש ללוויין של טון, כ-<b>' + K.fmt(frac * 1000, 0) + ' ק"ג</b> ממנו הם דלק.');
    });
  });

  /* =====================================================================================
     2. A fixed electric power: faster exhaust means less thrust. F = 2 eta P / ve.
     ===================================================================================== */
  var REAL = [   // [name, power W, thrust N, Isp s, side of the dot the label stands on, label shift in px, name on a phone]
    ['מנוע הול קטן', 1350, 0.083, 1600, 'left', 14],
    ['מנוע יונים של גשושית', 2300, 0.092, 3100, 'right', -12, 'מנוע יונים'],
    ['מנוע הול גדול', 4500, 0.29, 1800, 'right', -10]
  ];
  Campus.sim('t2-power', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.58);
    var pw = H.logSlider(api, { label: 'הספק חשמלי', min: 100, max: 30000, value: 1500, unit: 'ואט', onInput: function () {} });
    var isp = H.logSlider(api, { label: 'דחף סגולי', min: 200, max: 10000, value: 1600, unit: 'שניות', onInput: function () {} });
    var ETA = 0.55;
    var out = api.readout();
    api.note('הספק הסילון הוא חצי הדחף כפול מהירות הפליטה. כאן 55% מההספק החשמלי הופך להספק סילון. הנקודות: מנועים אמיתיים, כל אחד בהספק שלו.');
    api.onState(function (s) { if (s.p) pw.set(s.p); if (s.isp) isp.set(s.isp); });
    function box() { return { x0: 54, x1: cv.w - 24, y0: 20, y1: cv.h - 40, xmin: 200, xmax: 10000, xlog: true, ymin: 0.001, ymax: 20, ylog: true }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(isp.value), P.Y(2 * ETA * pw.value / (isp.value * H.G0))]; },
      set: function (x) { isp.set(H.tidy2(H.plot(box()).XI(x))); } }], { hint: 'גררו את הנקודה לאורך הקו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), F = 2 * ETA * pw.value / (isp.value * H.G0);
      ctx.clearRect(0, 0, w, h);
      [0.001, 0.01, 0.1, 1, 10].forEach(function (v) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), 'rgba(255,255,255,0.07)', 1); K.text(ctx, K.fmt(v, v < 1 ? 3 : 0), o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      [200, 500, 1000, 2000, 5000, 10000].forEach(function (v) { K.text(ctx, K.fmt(v), P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'דחף סגולי (שניות)', (o.x0 + o.x1) / 2, o.y1 + 27, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'ניוטון', o.x0 - 4, 9, C.muted, K.NUMS, 'right', true);
      H.frame(ctx, o, C);
      var pts = [], v;
      for (v = Math.log10(200); v <= 4.0001; v += 0.02) { var s = Math.pow(10, v); pts.push([P.X(s), P.Y(2 * ETA * pw.value / (s * H.G0))]); }
      H.curve(ctx, pts, C.c, 3);
      REAL.forEach(function (r) {                        // no two labels meet, and none runs past the frame on a phone
        var x = P.X(r[3]), y = P.Y(r[2]), s = (w < 520 && r[6] || r[0]) + ', ' + K.fmt(r[1] / 1000, 1) + ' קו"ט', end;
        K.dot(ctx, x, y, 5, C.d); ctx.font = K.NUMS;
        end = r[4] === 'left' ? x - 8 : Math.min(o.x1 - 4, x + 8 + ctx.measureText(s).width);
        K.text(ctx, s, end, y + r[5], C.d, K.NUMS, 'right', true);
      });
      K.dot(ctx, P.X(isp.value), P.Y(F), 7, C.you); hand.paint(ctx);
      var days = 1000 * 1000 / F / 86400;   // one tonne, 1,000 m/s, thrust held constant
      out.set('בהספק של ' + K.fmt(pw.value) + ' ואט ובדחף סגולי ' + K.fmt(isp.value) + ' שניות: דחף של <b>' + (F < 1 ? K.fmt(F * 1000, 0) + ' מיליניוטון' : K.fmt(F, 2) + ' ניוטון') + '</b>. ללוויין של טון, 1,000 מ/ש לוקחים כ-<b>' + K.fmt(days, days < 10 ? 1 : 0) + ' ימים</b> של דחיפה רצופה.');
    });
  });
})();
