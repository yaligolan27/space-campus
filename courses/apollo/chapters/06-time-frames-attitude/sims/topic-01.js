/* Chapter 6, topic 1: time scales and time formats. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH06, fmt = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H_IMG = H.H_IMG;                                     // km, generic imaging satellite
  var V_GROUND = K.vcirc(K.RE + H_IMG) * K.RE / (K.RE + H_IMG);   // km/s, speed of the sub-satellite point: 7.06
  var FRAME = 10000, PIXEL = 0.5;                          // m, image width and pixel size of the example camera
  var ROLL = [51412, 58580, 65748];                        // MJD of the GPS week rollovers: 22.8.1999, 7.4.2019, 21.11.2038
  var BIG = '500 25px "Handjet", monospace';

  function dist(m) { return m < 1 ? fmt(m * 100) + ' ס"מ' : m < 1000 ? fmt(m, m < 10 ? 1 : 0) + ' מ\'' : fmt(m / 1000, m < 10000 ? 2 : 1) + ' ק"מ'; }
  function frame(ctx, x0, y0, x1, y1, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, y1 - y0); ctx.restore(); }

  /* =====================================================================================
     1. A clock error is a position error: where the image lands when the clock is off.
     ===================================================================================== */
  Campus.sim('t1-miss', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.82 : 0.5);
    var err = api.slider({ label: 'שגיאת השעון', log: true, min: 0.01, max: 1000, value: 0.1, unit: 'אלפיות שנייה', format: function (v) { return fmt(v, v < 10 ? 2 : 0); } });
    var out = api.readout();
    api.note('לוויין צילום במסלול מעגלי בגובה 500 ק"מ: נקודת תת-הלוויין נעה על הקרקע ב-7.06 ק"מ בשנייה. התמונה לדוגמה ברוחב 10 ק"מ, עם פיקסל של חצי מטר. החלון העליון מחליף קנה מידה לפי גודל השגיאה; הסרגל התחתון לוגריתמי: כל שנתה היא פי עשרה.');
    api.onState(function (s) { if (s.ms != null) err.set(s.ms); });
    /* Layout. W0: the window's width is frozen while the image centre is dragged, so the cross stays under the finger. */
    var W0 = null;
    function lay() {
      var w = cv.w, h = cv.h, d = err.value * V_GROUND, W = W0 || 20, x0 = 14, x1 = w - 14, y0 = 12, y1 = h * 0.62, pw = x1 - x0;   // d: m on the ground
      if (!W0) while (d > 0.6 * W && W < 200000) W *= 10;                                     // m, width of the window
      return { d: d, W: W, x0: x0, x1: x1, y0: y0, y1: y1, pw: pw, ppm: pw / W, tx: x0 + pw * 0.2, ty: (y0 + y1) / 2, rx0: x0 + 18, rx1: x1 - 18, ry: h - 30 };
    }
    function toMs(m) { return K.clamp(+(m / V_GROUND).toPrecision(2), 0.01, 1000); }          // m on the ground -> ms of clock error
    var hand = api.grab(cv, [
      { color: C.you, at: function () { var g = lay(); return [g.tx + g.d * g.ppm, g.ty]; },
        start: function () { W0 = lay().W; }, end: function () { W0 = null; },
        set: function (x) { var g = lay(); err.set(toMs(K.clamp((x - g.tx) / g.ppm, 0, (g.x1 - 4 - g.tx) / g.ppm))); } },
      { color: C.you, at: function () { var g = lay(); return [g.rx0 + (Math.log(K.clamp(g.d, 0.01, 10000)) / Math.LN10 + 2) / 6 * (g.rx1 - g.rx0), g.ry]; },
        set: function (x) { var g = lay(); err.set(toMs(Math.pow(10, K.clamp((x - g.rx0) / (g.rx1 - g.rx0), 0, 1) * 6 - 2))); } }
    ], { hint: 'גררו את מרכז התמונה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = lay(), d = g.d, W = g.W;
      var x0 = g.x0, x1 = g.x1, y0 = g.y0, y1 = g.y1, pw = g.pw, ppm = g.ppm, tx = g.tx, ty = g.ty, ax = tx + d * ppm, k;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a + '0e'; ctx.fillRect(x0, y0, pw, y1 - y0); ctx.beginPath(); ctx.rect(x0, y0, pw, y1 - y0); ctx.clip();
      K.line(ctx, x0, ty, x1, ty, C.b + '77', 1.5, [6, 5]);                                     // the ground track
      if (W === 20) { ctx.fillStyle = C.muted + '88'; ctx.fillRect(tx - 2.25 * ppm, ty - 0.9 * ppm, 4.5 * ppm, 1.8 * ppm); }
      else if (W <= 2000) { ctx.strokeStyle = C.c + 'aa'; ctx.lineWidth = 1.5; ctx.strokeRect(tx - 52.5 * ppm, ty - 34 * ppm, 105 * ppm, 68 * ppm); }
      else { K.ring(ctx, tx, ty, 5000 * ppm, C.c + '99', 1.5); }
      if (W >= 20000) { ctx.strokeStyle = C.you + 'cc'; ctx.lineWidth = 1.5; ctx.setLineDash([]); ctx.strokeRect(ax - FRAME / 2 * ppm, ty - FRAME / 2 * ppm, FRAME * ppm, FRAME * ppm); }
      ctx.restore(); frame(ctx, x0, y0, x1, y1, C);
      K.line(ctx, tx - 9, ty, tx + 9, ty, C.d, 2.5); K.line(ctx, tx, ty - 9, tx, ty + 9, C.d, 2.5);
      K.line(ctx, ax - 9, ty - 9, ax + 9, ty + 9, C.you, 2.5); K.line(ctx, ax - 9, ty + 9, ax + 9, ty - 9, C.you, 2.5);
      K.tag(ctx, 'המטרה', tx, ty - 24, C.d, K.SMALL, 'center', true);
      K.tag(ctx, 'מרכז התמונה', K.clamp(ax, x0 + 50, x1 - 50), ty + 26, C.you, K.SMALL, 'center', true);
      K.tag(ctx, W === 20 ? 'מכונית' : W <= 2000 ? 'מגרש כדורגל' : 'עיר, 10 ק"מ', x0 + 8, y0 + 14, W === 20 ? C.muted : C.c, K.SMALL, 'left', true);
      var bar = W / 4;
      K.line(ctx, x1 - 12 - bar * ppm, y1 - 12, x1 - 12, y1 - 12, C.text, 2); K.tag(ctx, dist(bar), x1 - 12 - bar * ppm / 2, y1 - 26, C.text, K.SMALL, 'center', true);
      /* log ruler: 10 cm to 100 km */
      var ry = g.ry, rx0 = g.rx0, rx1 = g.rx1;
      function RX(m) { return rx0 + (Math.log(m) / Math.LN10 + 2) / 6 * (rx1 - rx0); }
      K.line(ctx, rx0, ry, rx1, ry, C.muted, 1.5);
      var labs = ['1 ס"מ', '10 ס"מ', '1 מ\'', '10 מ\'', '100 מ\'', '1 ק"מ', '10 ק"מ'];
      for (k = 0; k <= 6; k++) { K.line(ctx, RX(Math.pow(10, k - 2)), ry - 5, RX(Math.pow(10, k - 2)), ry + 5, C.muted, 1.5); if (w > 480 || k % 2 === 0) K.text(ctx, labs[k], RX(Math.pow(10, k - 2)), ry + 17, C.muted, K.SMALL, 'center', true); }
      K.dot(ctx, RX(PIXEL), ry, 3.5, C.c); K.text(ctx, 'פיקסל', RX(PIXEL), ry - 15, C.c, K.SMALL, 'center', true);
      K.dot(ctx, RX(FRAME / 2), ry, 3.5, C.d); K.text(ctx, 'חצי תמונה', RX(FRAME / 2), ry - 15, C.d, K.SMALL, 'center', true);
      K.sat(ctx, RX(K.clamp(d, 0.01, 10000)), ry, C, C.you, 5);
      hand.paint(ctx);
      var word = d < PIXEL ? 'פחות מפיקסל אחד: אי אפשר להבחין בהזזה.' : d < 100 ? 'התמונה מוזזת ב-<b>' + (d < 1.5 * PIXEL ? 'פיקסל אחד' : fmt(d / PIXEL) + ' פיקסלים') + '</b>. המטרה בתמונה, אבל כל מדידה של מקום בתוכה שגויה.' :
        d < FRAME / 2 ? 'המטרה עדיין בתוך התמונה, רחוק מהמרכז.' : 'המטרה <b>מחוץ לתמונה</b>: הלוויין צילם מקום אחר.';
      out.set('שעון שטועה ב-<b>' + (err.value < 999.5 ? fmt(err.value, err.value < 10 ? 2 : 0) + ' אלפיות שנייה' : 'שנייה שלמה') + '</b>: מרכז התמונה נופל <b>' + dist(d) + '</b> מהמטרה, לאורך העקבה. ' + word);
    });
  });

  /* =====================================================================================
     2. Earth as a clock: a day that is a few milliseconds long adds up.
     ===================================================================================== */
  Campus.sim('t1-lod', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.7 : 0.46), YEARS = 10;
    var ex = api.slider({ label: 'עודף אורך היממה', min: -1, max: 3, step: 0.1, value: 1.7, unit: 'אלפיות שנייה', digits: 1 });
    var out = api.readout();
    api.note('העודף כאן קבוע. במציאות אורך היממה משתנה מיום ליום ומשנה לשנה, ואי אפשר לחזות אותו יותר מכמה חודשים מראש.');
    api.onState(function (s) { if (s.ms != null) ex.set(s.ms); });
    /* The end of the line after ten years: dragging it up or down sets the excess that makes it so. */
    var hand = api.grab(cv, [{ color: C.d, r: 13, at: function () { var y1 = cv.h - 34, s = K.clamp(ex.value * 365.25 / 1000 * YEARS, -4, 12); return [cv.w - 14, y1 - (s + 4) / 16 * (y1 - 14)]; },
      set: function (x, y) { var y1 = cv.h - 34, s = (y1 - y) / (y1 - 14) * 16 - 4; ex.set(K.clamp(Math.round(s / YEARS / 365.25 * 1000 * 10) / 10, -1, 3)); } }],
      { hint: 'גררו את קצה הקו למעלה או למטה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 44, x1 = w - 14, y0 = 14, y1 = h - 34, e = ex.value, rate = e * 365.25 / 1000, v, n;
      function X(y) { return x0 + y / YEARS * (x1 - x0); } function Y(s) { return y1 - (s + 4) / 16 * (y1 - y0); }
      ctx.clearRect(0, 0, w, h); frame(ctx, x0, y0, x1, y1, C);
      for (v = -4; v <= 12; v += 2) { K.line(ctx, x0, Y(v), x1, Y(v), v ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.32)', 1); K.text(ctx, H.sgn(v), x0 - 7, Y(v), C.muted, K.NUMS, 'right'); }
      for (v = 0; v <= YEARS; v += 2) K.text(ctx, String(v), X(v), y1 + 13, C.muted, K.NUMS);
      K.text(ctx, 'שנים', (x0 + x1) / 2, y1 + 26, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'הפער שהצטבר, בשניות', x1 - 8, y0 + 13, C.muted, K.SMALL, 'right', true);
      K.line(ctx, X(0), Y(0), X(YEARS), Y(K.clamp(rate * YEARS, -4, 12)), C.d, 3);
      for (n = 1; Math.abs(rate) > 1e-9 && n <= Math.floor(Math.abs(rate) * YEARS + 1e-9) && n <= 12; n++) {
        var yr = n / Math.abs(rate), sv = n * (rate > 0 ? 1 : -1);
        if (sv <= 12 && sv >= -4) { K.line(ctx, X(yr), Y(0), X(yr), Y(sv), C.b + '88', 1, [3, 4]); K.dot(ctx, X(yr), Y(sv), 4.5, C.b); }
      }
      var tot = rate * YEARS, leaps = Math.floor(Math.abs(tot) + 1e-9);
      hand.paint(ctx);
      if (Math.abs(e) < 0.05) out.set('יממה של <b>86,400 שניות</b> בדיוק: שעון כדור הארץ והשעון האטומי נשארים יחד, ואין צורך בתיקון.');
      else out.set('יממה ' + (e > 0 ? 'ארוכה' : 'קצרה') + ' ב-<b>' + fmt(Math.abs(e), 1) + ' אלפיות שנייה</b> מ-86,400 שניות: אחרי שנה השעון האטומי ' + (e > 0 ? 'מקדים את' : 'מפגר אחרי') + ' כדור הארץ ב-<b>' + fmt(Math.abs(rate), 2) + ' שניות</b>, ואחרי עשר שנים ב-<b>' + fmt(Math.abs(tot), 1) + ' שניות</b>. ' +
        (leaps ? 'כדי להצמיד את השעונים צריך <b>' + leaps + '</b> ' + (e > 0 ? 'שניות מעוברות' : 'שניות מעוברות שליליות, דבר שלא נוסה מעולם') + ' (הנקודות הכתומות).' : 'בעשר שנים הפער עדיין קטן משנייה אחת.'));
    });
  });

  /* =====================================================================================
     3. TAI, UTC and GPS on one timeline: the staircase of leap seconds.
     ===================================================================================== */
  function leapChart(ctx, C, x0, y0, x1, y1, yearA, yearB, small) {
    function X(y) { return x0 + (y - yearA) / (yearB - yearA) * (x1 - x0); } function Y(s) { return y0 + s / 42 * (y1 - y0); }
    function yearOf(mjd) { var c = H.cal(mjd); return c.y + (mjd - H.mjd(c.y, 1, 1)) / 365.25; }
    var v, k, prev = 10, px = X(1972), yr;
    frame(ctx, x0, y0, x1, y1, C);
    for (v = 10; v <= 40; v += 10) { K.line(ctx, x0, Y(v), x1, Y(v), 'rgba(255,255,255,0.07)', 1); if (!small) K.text(ctx, '−' + v, x0 - 6, Y(v), C.muted, K.NUMS, 'right'); }
    for (v = Math.ceil(yearA / 10) * 10; v <= yearB; v += 10) { K.line(ctx, X(v), y1, X(v), y1 + 4, C.muted, 1); if (!small) K.text(ctx, String(v), X(v), y1 + 14, C.muted, K.NUMS); }
    K.line(ctx, x0, Y(0) + 1.5, x1, Y(0) + 1.5, C.a, 3);
    K.line(ctx, X(1980.015), Y(19), x1, Y(19), C.c, 2.5);
    ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(px, Y(prev));
    for (k = 0; k < H.LEAP_MJD.length; k++) { yr = yearOf(H.LEAP_MJD[k]); ctx.lineTo(X(yr), Y(prev)); prev++; ctx.lineTo(X(yr), Y(prev)); }
    yr = yearOf(H.MJD_CONT); ctx.lineTo(X(yr), Y(prev)); ctx.stroke(); ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(X(yr), Y(prev)); ctx.lineTo(x1, Y(prev)); ctx.stroke(); ctx.restore();
    K.line(ctx, X(yr), y0, X(yr), y1, C.text + '66', 1, [2, 4]);
    return { X: X, Y: Y, cont: yr };
  }
  Campus.sim('t1-leap', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.74 : 0.48);
    var year = api.slider({ label: 'שנה', min: 1972, max: 2035, step: 0.5, value: 2026.5, digits: 1 });
    var out = api.readout();
    api.note('הציר האנכי: כמה שניות כל סקאלה מפגרת אחרי TAI. כל מדרגה בקו הכתום היא שנייה מעוברת אמיתית, במועד שבו הוכנסה.');
    api.onState(function (s) { if (s.y != null) year.set(s.y); });
    /* The year line: picked up anywhere along its height, it slides along the years. */
    function XY(y) { return 40 + (y - 1970) / 66 * (cv.w - 52); }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var y = year.value, m = H.mjd(Math.floor(y), 1, 1) + (y % 1) * 365.25; return [XY(y), 14 + H.taiUtc(m) / 42 * (cv.h - 44)]; },
      hit: function (x, y) { return y < 8 || y > cv.h - 24 ? 1e9 : Math.abs(x - XY(year.value)); },
      set: function (x) { year.set(K.clamp(Math.round((1970 + (x - 40) / (cv.w - 52) * 66) * 2) / 2, 1972, 2035)); } }],
      { hint: 'גררו את הקו הצהוב לאורך השנים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = year.value, m = H.mjd(Math.floor(y), 1, 1) + (y % 1) * 365.25, off = H.taiUtc(m);
      ctx.clearRect(0, 0, w, h);
      var G = leapChart(ctx, C, 40, 14, w - 12, h - 30, 1970, 2036);
      K.tag(ctx, 'TAI', G.X(1971), G.Y(0) + 13, C.a, K.SMALL, 'left');
      K.tag(ctx, 'GPS', G.X(1992), G.Y(19) - 12, C.c, K.SMALL, 'left');
      K.tag(ctx, 'UTC', G.X(1984), G.Y(27) + 12, C.b, K.SMALL, 'left');
      K.tag(ctx, 'UTC רציף', w > 480 ? G.X(G.cont) + 6 : w - 16, G.Y(w > 480 ? 40 : 31), C.text, K.SMALL, w > 480 ? 'left' : 'right', true);
      K.line(ctx, G.X(y), 14, G.X(y), h - 30, C.you, 1.5);
      K.dot(ctx, G.X(y), G.Y(off), 5.5, C.b); K.ring(ctx, G.X(y), G.Y(off), 5.5, C.text, 1.5);
      if (y >= 1980.02) K.dot(ctx, G.X(y), G.Y(19), 4.5, C.c);
      hand.paint(ctx);
      var when = (y % 1 ? 'באמצע ' : 'בתחילת ') + Math.floor(y);
      out.set(when + ': <span class=\'c-a\'>TAI</span> מקדים את <span class=\'c-b\'>UTC</span> ב-<b>' + off + ' שניות</b>, אחרי <b>' + (off - 10) + '</b> שניות מעוברות. ' +
        (y < 1980.02 ? 'זמן GPS עוד לא התחיל.' : '<span class=\'c-c\'>זמן GPS</span> מקדים את <span class=\'c-b\'>UTC</span> ב-<b>' + (off - H.TAI_GPS) + ' שניות</b>' + (off === 19 ? ': זה הרגע שבו שעון ה-GPS הופעל, צמוד ל-UTC.' : '.')) +
        (m >= H.MJD_CONT ? ' מ-20 במאי 2027 אין עוד שניות מעוברות, וההפרשים קבועים.' : ''));
    });
  });

  /* =====================================================================================
     4. GPS time: a week counter of 10 bits rolls over every 1,024 weeks.
     ===================================================================================== */
  Campus.sim('t1-gps', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.7 : 0.44), M0 = H.MJD_GPS0, M1 = 69000;
    var day = api.slider({ label: 'תאריך', min: M0, max: M1, step: 1, value: 61381, format: function (v) { return H.dateStr(v); } });
    var out = api.readout();
    api.note('המונה המשודר שייך להודעת הניווט הוותיקה של GPS, שעדיין משודרת לצד החדשות. בהודעות החדשות המונה בן 13 סיביות, ומספיק ל-157 שנים.');
    api.onState(function (s) { if (s.mjd != null) day.set(s.mjd); });
    /* The date line: picked up anywhere along its height, it slides along the years. */
    function XD(q) { return 46 + (q - M0) / (M1 - M0) * (cv.w - 60); }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var wk = Math.floor((day.value - M0) / 7); return [XD(day.value), cv.h - 30 - (wk % 1024) / 3600 * (cv.h - 44)]; },
      hit: function (x, y) { return y < 8 || y > cv.h - 24 ? 1e9 : Math.abs(x - XD(day.value)); },
      set: function (x) { day.set(K.clamp(Math.round(M0 + (x - 46) / (cv.w - 60) * (M1 - M0)), M0, M1)); } }],
      { hint: 'גררו את הקו הצהוב לאורך השנים' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 46, x1 = w - 14, y0 = 14, y1 = h - 30, m = day.value, days = m - M0, wk = Math.floor(days / 7), k, v;
      function X(q) { return x0 + (q - M0) / (M1 - M0) * (x1 - x0); } function Y(n) { return y1 - n / 3600 * (y1 - y0); }
      ctx.clearRect(0, 0, w, h); frame(ctx, x0, y0, x1, y1, C);
      for (v = 0; v <= 3072; v += 1024) { K.line(ctx, x0, Y(v), x1, Y(v), 'rgba(255,255,255,0.08)', 1); K.text(ctx, fmt(v), x0 - 6, Y(v), C.muted, K.NUMS, 'right'); }
      for (v = 1980; v <= 2040; v += 10) { K.line(ctx, X(H.mjd(v, 1, 1)), y1, X(H.mjd(v, 1, 1)), y1 + 4, C.muted, 1); if (w > 440 || v % 20 === 0) K.text(ctx, String(v), X(H.mjd(v, 1, 1)), y1 + 14, C.muted, K.NUMS); }
      K.line(ctx, X(M0), Y(0), X(M1), Y((M1 - M0) / 7), C.c, 2.5);
      for (k = 0; k < 4; k++) {
        var a = M0 + k * 7168, b = Math.min(a + 7168, M1);
        K.line(ctx, X(a), Y(0), X(b), Y((b - a) / 7), C.d, 2.5);
        if (k < 3) K.line(ctx, X(b), Y(1024), X(b), Y(0), C.d + '88', 1.5, [3, 3]);
      }
      if (w > 440) {
        K.text(ctx, 'שבועות מאז 1980', X(M1) - 8, Y(1900), C.c, K.SMALL, 'right', true);
        K.text(ctx, 'המונה המשודר', X(M0) + 8, Y(1024) - 12, C.d, K.SMALL, 'left', true);
      } else {                                                       // narrow: both labels in the empty top-left corner
        K.text(ctx, 'שבועות מאז 1980', X(M0) + 8, Y(3350), C.c, K.SMALL, 'left', true);
        K.text(ctx, 'המונה המשודר', X(M0) + 8, Y(2850), C.d, K.SMALL, 'left', true);
      }
      K.line(ctx, X(m), y0, X(m), y1, C.you, 1.5);
      K.dot(ctx, X(m), Y(wk), 5, C.c); K.dot(ctx, X(m), Y(wk % 1024), 5, C.d); hand.paint(ctx);
      var rolls = Math.floor(wk / 1024), naive = M0 + days % 7168, gu = H.taiUtc(m) - H.TAI_GPS;
      out.set('<b>' + H.dateStr(m) + '</b>: עברו <b>' + fmt(wk) + '</b> שבועות מאז תחילת זמן GPS. המונה של 10 סיביות מראה <b>' + fmt(wk % 1024) + '</b>' +
        (rolls ? ', כי הוא כבר התאפס ' + (rolls === 1 ? 'פעם אחת' : rolls === 2 ? 'פעמיים' : 'שלוש פעמים') + '. מקלט שלא יודע על כך יפרש את התאריך כ-<b>' + H.dateStr(naive) + '</b>.' : ', ועוד לא התאפס.') +
        ' זמן GPS מקדים את UTC ב-<b>' + gu + ' שניות</b>.');
    });
  });

  /* =====================================================================================
     5. One instant, several formats: calendar date, Julian date, MJD, days since J2000.
     ===================================================================================== */
  Campus.sim('t1-mjd', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.78 : 0.3);
    var day = api.slider({ label: 'תאריך', min: 51544, max: 62867, step: 1, value: 61381, format: function (v) { return H.dateStr(v); } });
    var hour = api.slider({ label: 'שעה (UTC)', min: 0, max: 23.75, step: 0.25, value: 12, format: function (v) { return K.hm(v); } });
    var out = api.readout();
    api.note('התאריך והשעה ב-UTC. תאריך יוליאני מוגדר בקפדנות לכל סקאלת זמן בנפרד; ההבדל בין הסקאלות, עשרות שניות, קטן מהספרה האחרונה שמוצגת כאן.');
    api.onState(function (s) { if (s.mjd != null) day.set(s.mjd); if (s.h != null) hour.set(s.h); });
    /* The marker on the timeline (1850 to 2040) moves the date, within the slider's range; the hour stays. */
    var TA = H.mjd(1850, 1, 1), TB = H.mjd(2040, 1, 1);
    var hand = api.grab(cv, [{ color: C.you, at: function () { return [30 + (day.value + hour.value / 24 - TA) / (TB - TA) * (cv.w - 50), cv.h - 34]; },
      set: function (x) { day.set(K.clamp(Math.round(TA + (x - 30) / (cv.w - 50) * (TB - TA) - hour.value / 24), 51544, 62867)); } }],
      { hint: 'גררו את הסמן על ציר הזמן' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, m = day.value + hour.value / 24, nar = w < 480, rows, k;
      ctx.clearRect(0, 0, w, h);
      rows = [['תאריך יוליאני, JD', fmt(m + 2400000.5, 3), C.a], ['MJD', fmt(m, 3), C.you], ['ימים מאז J2000', H.sgn(m - H.MJD_J2000, 3), C.c]];
      var rh = nar ? K.clamp((h - 118) / 3, 44, 58) : 34, top = nar ? Math.max(16, h - 104 - 3 * rh) : 16;      /* in a tall place the numbers stand near their date */
      rows.forEach(function (r, i) {
        var y = top + i * rh + rh / 2;
        if (nar) { K.text(ctx, r[0], w - 16, y - 11, r[2], K.SMALL, 'right', true); K.text(ctx, r[1], w - 16, y + 9, C.text, BIG, 'right'); }
        else { K.text(ctx, r[0], w - 16, y, r[2], K.LABEL, 'right', true); K.text(ctx, r[1], w - 190, y, C.text, BIG, 'right'); }
      });
      K.text(ctx, H.dateStr(m) + ', ' + K.hm(hour.value), nar ? 16 : 20, nar ? h - 78 : top + rh * 1.5, C.text, K.LABEL, 'left', true);
      /* timeline 1850 to 2040 */
      var x0 = 30, x1 = w - 20, ty = h - 34, A = H.mjd(1850, 1, 1), B = H.mjd(2040, 1, 1);
      function X(q) { return x0 + (q - A) / (B - A) * (x1 - x0); }
      K.line(ctx, x0, ty, x1, ty, C.muted, 1.5); K.arrow(ctx, x0 + 26, ty, x0 - 14, ty, C.a, 2);
      K.text(ctx, nar ? 'JD: מ-4713 לפנה"ס' : 'JD נספר מ-4713 לפנה"ס', x0 - 12, ty - 14, C.a, K.SMALL, 'left', true);
      [[0, 'MJD 0, 1858', C.you, 16], [H.MJD_GPS0, 'GPS, 1980', C.muted, 16], [H.MJD_J2000, 'J2000', C.c, -14]].forEach(function (e) {
        K.dot(ctx, X(e[0]), ty, 4.5, e[2]); K.text(ctx, e[1], X(e[0]), ty + e[3], e[2], K.SMALL, e[0] ? 'center' : 'left');
      });
      K.sat(ctx, X(m), ty, C, C.text, 4); hand.paint(ctx);
      var c = H.cal(m), d2 = m - H.MJD_J2000;
      out.set('<b>' + c.d + '.' + c.m + '.' + c.y + '</b> בשעה <b>' + K.hm(hour.value) + '</b>: MJD <b>' + fmt(m, 3) + '</b>, כלומר ' + fmt(Math.floor(m)) + ' ימים שלמים מאז 17 בנובמבר 1858 ועוד <b>' + fmt(m % 1, 3) + '</b> של יממה. ' +
        (Math.abs(d2) < 1e-9 ? 'זה בדיוק הרגע <b>J2000</b>.' : 'זה <b>' + fmt(Math.abs(d2), 3) + ' ימים</b> ' + (d2 > 0 ? 'אחרי' : 'לפני') + ' J2000.'));
    });
  });

  /* ---------- glossary visuals ---------- */
  Campus.gloss('g-scales', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 0;
    function clock(s) { var m = Math.floor(s / 60) % 60, q = Math.floor(s) % 60; return '12:' + ('0' + m).slice(-2) + ':' + ('0' + q).slice(-2); }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, rows = [['TAI', 37, C.a], ['GPS', 18, C.c], ['UTC', 0, C.b]], s = Math.floor(t);
      ctx.clearRect(0, 0, w, h);
      rows.forEach(function (r, i) {
        var y = h * (0.22 + 0.28 * i);
        K.text(ctx, r[0], w - 16, y, r[2], K.LABEL, 'right'); K.text(ctx, clock(s + r[1]), w / 2, y, C.text, BIG, 'center');
        K.text(ctx, r[1] ? '+' + r[1] : '', 16, y, r[2], K.NUM, 'left');
      });
    }
    api.onDraw(draw); api.loop(function (dt) { t = ((t + dt) % 20 + 20) % 20; draw(); });
  });
  Campus.gloss('g-leap', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h);
      var G = leapChart(ctx, C, 10, 10, w - 10, h - 10, 1970, 2036, true);
      K.tag(ctx, 'TAI', G.X(1972), G.Y(0) + 13, C.a, K.SMALL, 'left'); K.tag(ctx, 'GPS', G.X(2034), G.Y(19) - 12, C.c, K.SMALL, 'right');
      K.tag(ctx, 'UTC', G.X(1973), G.Y(27), C.b, K.SMALL, 'left'); K.tag(ctx, '37 שניות', G.X(2034), G.Y(32), C.b, K.SMALL, 'right', true);
    });
  });
})();
