/* Chapter 2, topic 2: exhaust velocity and specific impulse.
   Two engines with the same thrust, the specific-impulse ladder, thrust against altitude, and thrust against specific impulse at a fixed power. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     1. Two engines, the same thrust, different exhaust speeds: who empties the tank first?
     ===================================================================================== */
  Campus.sim('t2-twins', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.85 : 0.48), t = 0, run = false, MP = 100;
    var F = api.slider({ label: 'דחף (לשניהם)', min: 1, max: 1000, step: 1, value: 400, unit: 'ניוטון', digits: 0, onInput: reset });
    var ia = api.slider({ label: 'דחף סגולי, מנוע כתום', min: 60, max: 3000, step: 10, value: 220, unit: 'שניות', digits: 0, onInput: reset });
    var ib = api.slider({ label: 'דחף סגולי, מנוע ירוק', min: 60, max: 3000, step: 10, value: 320, unit: 'שניות', digits: 0, onInput: reset });
    api.button('הדלקה', function () { reset(); light(); });
    var out = api.readout();
    api.note('לכל מנוע מכל של 100 ק"ג. שני המנועים דוחפים באותו כוח, ולכן החללית מקבלת מכל אחד מהם אותו מתקף בכל שנייה. ההבדל הוא כמה מהר המכל מתרוקן.');
    api.onState(function (s) { if (s.f) F.set(s.f); if (s.a) ia.set(s.a); if (s.b) ib.set(s.b); reset(); if (s.at) t = s.at * Math.max(burn(ia.value), burn(ib.value)); if (s.run) light(); });   // at: a moment, as a part of the longer burn
    function light() { if (H.STILL) { t = Math.max(burn(ia.value), burn(ib.value)); api.redraw(); } else run = true; }
    function reset() { t = 0; run = false; api.redraw(); }
    function burn(isp) { return MP / (F.value / (isp * H.G0)); }       // seconds until the tank is empty
    api.loop(function (dt) {
      if (!run) return;
      var Tmax = Math.max(burn(ia.value), burn(ib.value));
      t += dt * Tmax / 6;                           // the longer burn plays in six seconds
      if (t >= Tmax) { t = Tmax; run = false; }
      api.redraw();
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520;
      ctx.clearRect(0, 0, w, h);
      [[ia.value, C.b, 0.72], [ib.value, C.c, 0.28]].forEach(function (e) {
        var isp = e[0], T = burn(isp), left = Math.max(0, 1 - t / T), cx = w * e[2], tw = nar ? 64 : 80, th = h * 0.52, ty = 26;
        H.round(ctx, cx - tw / 2, ty, tw, th, 10, null, C.line, 2);
        H.round(ctx, cx - tw / 2 + 4, ty + 4 + (th - 8) * (1 - left), tw - 8, (th - 8) * left, 7, e[1] + 'cc');
        K.text(ctx, K.fmt(MP * left, 0) + ' ק"ג', cx, ty + th / 2, C.text, K.LABEL, 'center', true);
        H.rocket(ctx, cx, ty + th + 34, 40, C, 0, left > 0 && t > 0 ? 0.9 : 0);
        K.text(ctx, 'נגמר אחרי ' + H.span(T), cx, h - 30, e[1], K.SMALL, 'center', true);
        K.text(ctx, 'מתקף: ' + K.fmt(MP * isp * H.G0 / 1000, 0) + ' אלף ניוטון-שנייה', cx, h - 12, C.muted, K.NUMS, 'center', true);
      });
      K.text(ctx, 'זמן: ' + H.span(t), w / 2, 12, C.muted, K.SMALL, 'center', true);
      var ra = burn(ia.value), rb = burn(ib.value), better = rb > ra ? 'הירוק' : 'הכתום', k = Math.max(ra, rb) / Math.min(ra, rb);
      out.set(Math.abs(ra - rb) < 1e-6 ? 'שני המנועים זהים.' : 'המנוע ' + better + ' פולט מהר יותר, ולכן שורף פחות דלק בכל שנייה. מאותו מכל הוא נותן מתקף גדול פי <b>' + K.fmt(k, 2) + '</b>, בדיוק היחס בין הדחפים הסגוליים.');
    });
  });

  /* =====================================================================================
     2. The specific-impulse ladder, and what each step saves for one velocity change.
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
    function box() { var nar = cv.w < 520; return { x0: nar ? 12 : 16, x1: cv.w - (nar ? 118 : 150), y0: 16, y1: cv.h - 74 }; }
    api.drag(cv, { tap: true, start: function (x, y) { var o = box(), k = Math.floor((y - o.y0) / ((o.y1 - o.y0) / FAM.length)); if (k >= 0 && k < FAM.length) { sel = k; api.redraw(); } return false; } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), nar = w < 520, P = H.plot({ x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, xmin: 40, xmax: 6000, xlog: true, ymin: 0, ymax: 1 });
      ctx.clearRect(0, 0, w, h);
      [50, 100, 200, 500, 1000, 2000, 5000].forEach(function (v) { K.line(ctx, P.X(v), o.y0, P.X(v), o.y1, 'rgba(255,255,255,0.07)', 1); K.text(ctx, K.fmt(v), P.X(v), o.y1 + 12, C.muted, K.NUMS); });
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
     3. Thrust against altitude: the momentum term stays, the pressure term grows as the air thins.
     ===================================================================================== */
  var ENG = {   // [mass flow kg/s, exhaust speed m/s, exit area m^2, exit pressure Pa]
    sl: [280, 2980, 0.95, 60000, 'מנוע של שלב ראשון'],
    vac: [280, 3250, 9.0, 6000, 'מנוע ואקום של שלב עליון']
  };
  Campus.sim('t2-altitude', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.56), eng = 'sl';
    var pick = api.choice({ label: 'המנוע', options: [{ value: 'sl', label: 'נחיר קצר, לשלב ראשון' }, { value: 'vac', label: 'נחיר ענק, לשלב עליון' }], value: 'sl', onChange: function (v) { eng = v; } });
    var hs = api.slider({ label: 'גובה', min: 0, max: 80, step: 1, value: 0, unit: 'ק"מ', digits: 0 });
    var out = api.readout();
    api.note('אותה זרימת מסה בשני המנועים. הלחץ באוויר לפי מודל פשוט, שקטן פי 2.7 בכל 7.2 ק"מ. המנוע הגדול הוא דוגמה: מנוע ואקום אמיתי לא מדליקים ליד הקרקע.');
    api.onState(function (s) { if (s.eng) pick.set(s.eng); if (s.h != null) hs.set(s.h); });
    function thrust(e, hk) { return e[0] * e[1] + (e[3] - H.pAir(hk)) * e[2]; }
    function box() { var nar = cv.w < 520; return { x0: nar ? 46 : 52, x1: nar ? cv.w - 14 : cv.w * 0.6, y0: 20, y1: cv.h - 40, xmin: 0, xmax: 80, ymin: -100, ymax: 1100 }; }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, e = ENG[eng], o = box(), P = H.plot(o), hk = hs.value;
      ctx.clearRect(0, 0, w, h);
      [0, 250, 500, 750, 1000].forEach(function (v) { K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), 'rgba(255,255,255,0.07)', 1); K.text(ctx, K.fmt(v), o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      [0, 20, 40, 60, 80].forEach(function (v) { K.text(ctx, String(v), P.X(v), o.y1 + 12, C.muted, K.NUMS); });
      K.text(ctx, 'גובה (ק"מ)', (o.x0 + o.x1) / 2, o.y1 + 27, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'אלף ניוטון', Math.max(o.x0 - 4, 62), 9, C.muted, K.NUMS, 'right', true);
      H.frame(ctx, o, C);
      var mom = [], tot = [], k;
      for (k = 0; k <= 80; k++) { mom.push([P.X(k), P.Y(e[0] * e[1] / 1000)]); tot.push([P.X(k), P.Y(thrust(e, k) / 1000)]); }
      H.curve(ctx, mom, C.a, 2, [5, 4]); H.curve(ctx, tot, C.b, 3);
      K.dot(ctx, P.X(hk), P.Y(thrust(e, hk) / 1000), 6, C.you);
      if (!nar) { K.text(ctx, 'זרימה כפול מהירות', P.X(78), P.Y(e[0] * e[1] / 1000) + 14, C.a, K.SMALL, 'right', true); K.text(ctx, 'הדחף כולו', P.X(78), P.Y(thrust(e, 80) / 1000) - 12, C.b, K.SMALL, 'right', true); }
      /* the nozzle exit: inside pressure against outside pressure */
      if (!nar) {
        var nx = w * 0.8, ny = h * 0.45, ew = 26 + Math.sqrt(e[2]) * 22, pa = H.pAir(hk);
        ctx.save(); ctx.fillStyle = C.line; ctx.beginPath(); ctx.moveTo(nx - 14, ny - 60); ctx.lineTo(nx + 14, ny - 60); ctx.lineTo(nx + 7, ny - 30); ctx.lineTo(nx + ew / 2, ny + 40); ctx.lineTo(nx - ew / 2, ny + 40); ctx.lineTo(nx - 7, ny - 30); ctx.closePath(); ctx.globalAlpha = 0.6; ctx.fill(); ctx.restore();
        var inn = Math.min(40, e[3] / 2000 + 4), outv = Math.min(40, pa / 2000 + 2);
        K.arrow(ctx, nx, ny + 46, nx, ny + 46 + inn, C.b, 3); K.text(ctx, 'לחץ ביציאה ' + K.fmt(e[3] / 1000) + ' kPa', nx, ny + 98, C.b, K.SMALL, 'center', true);
        K.arrow(ctx, nx + ew / 2 + 26, ny + 70, nx + ew / 2 + 26, ny + 70 - outv, C.a, 3); K.text(ctx, 'לחץ האוויר ' + K.fmt(pa / 1000, pa < 10000 ? 1 : 0) + ' kPa', nx, ny + 116, C.a, K.SMALL, 'center', true);
      }
      var Fk = thrust(e, hk), isp = Fk / (e[0] * H.G0), warn = e[3] < 0.35 * H.pAir(hk);
      out.set(e[4] + ', בגובה ' + hk + ' ק"מ: דחף <b>' + K.fmt(Fk / 1000, 0) + ' אלף ניוטון</b>, דחף סגולי <b>' + K.fmt(isp, 0) + ' שניות</b>. ' +
        (warn ? 'לחץ היציאה נמוך בהרבה מלחץ האוויר: בפועל הזרם היה מתנתק מדפנות הנחיר, והמנוע עלול להיפגע.' : Fk > e[0] * e[1] ? 'הגז יוצא בלחץ גבוה מהאוויר, והעודף מוסיף דחף.' : 'לחץ האוויר גבוה מהלחץ ביציאה, וההפרש מוריד מהדחף.'));
    });
  });

  /* =====================================================================================
     4. A fixed electric power: faster exhaust means less thrust. F = 2 eta P / ve.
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
    function box() { return { x0: 54, x1: cv.w - 20, y0: 20, y1: cv.h - 40, xmin: 200, xmax: 10000, xlog: true, ymin: 0.001, ymax: 10, ylog: true }; }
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
