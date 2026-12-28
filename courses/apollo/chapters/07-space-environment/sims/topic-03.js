/* Chapter 7, topic 3: micrometeoroids and space debris. Impact energy, the population by size, a toy model of the collision cascade, avoidance manoeuvres. */
(function () {
  'use strict';
  var K = window.ApolloKit, X = window.CH07, fmt = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var RHO_AL = 2700;                   // kg/m^3, the aluminium sphere used as the standard debris particle
  /* everyday energies for comparison, joules */
  var LADDER = [[1, 'תפוח שנופל ממטר'], [71, 'הגשה של כדור טניס'], [7e4, 'מכונית ב-36 קמ"ש'], [6.25e6, 'משאית ב-90 קמ"ש'], [1.39e9, 'רכבת ב-300 קמ"ש']];
  /* ESA model of the population, November 2026: objects larger than 1 mm, 1 cm and 10 cm (cumulative), and the number tracked in catalogues */
  var POP = [[1, 68450 + 1.5e6 + 2.3e8], [10, 68450 + 1.5e6], [100, 68450]], TRACKED = 47520;
  /* toy cascade model of one altitude shell */
  var SHELL = { 550: { tau: 5, he: '550 ק"מ' }, 800: { tau: 150, he: '800 ק"מ' }, 1000: { tau: 1000, he: '1,000 ק"מ' } };   // tau: years a fragment stays up
  var CAS = { D0: 1500, F0: 6000, launch: 100, perHit: 1500, rate0: 0.05, cap: 1e6 };   // derelicts and fragments today, satellites launched per year, fragments per collision, collisions per year today
  CAS.k = CAS.rate0 / (CAS.D0 * (CAS.F0 + CAS.D0 / 2));
  var N_ORB = 2 * Math.PI / K.period(K.RE + X.ISS_H);   // rad/s, mean motion of the reference orbit

  var M = X.t3 = {};
  M.mass = function (dmm) { return RHO_AL * Math.PI / 6 * Math.pow(dmm / 1000, 3); };            // kg
  M.energy = function (dmm, vkms) { return 0.5 * M.mass(dmm) * vkms * vkms * 1e6; };             // J
  M.count = function (dmm) {                                                                   // objects larger than dmm, power law between the model's three points
    var i = dmm < 10 ? 0 : 1, a = POP[i], b = POP[i + 1], f = Math.log(dmm / a[0]) / Math.log(b[0] / a[0]);
    return Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * K.clamp(f, 0, 1));
  };
  /* Cascade: yearly steps. p = share of satellites removed at end of life (0..1), stop = no more launches. Returns fragments per year and the last collision rate. */
  M.cascade = function (alt, p, stop, years) {
    var tau = SHELL[alt].tau, D = CAS.D0, F = CAS.F0, out = [F], y, R = 0, s, n = 10;
    for (y = 0; y < years; y++) {
      for (s = 0; s < n; s++) {
        R = CAS.k * D * (F + D / 2);
        F += (CAS.perHit * R - F / tau) / n;
        D += ((stop ? 0 : (1 - p) * CAS.launch) - D / (4 * tau) - R) / n;      // a dead satellite is denser than a fragment and stays up longer
        if (D < 0) D = 0;
        if (F > CAS.cap) F = CAS.cap;                                          // beyond this the toy model means nothing: the shell is lost
      }
      out.push(F);
    }
    return { F: out, rate: R, D: D };
  };
  /* Along-track shift (m) of a satellite, t seconds after a small push dv (m/s) along its motion. Linearised relative motion on a circular orbit. */
  M.shift = function (dv, t) { return 3 * dv * t - 4 * dv / N_ORB * Math.sin(N_ORB * t); };

  function massTxt(kg) { var g = kg * 1000; return g >= 1000 ? X.num(kg) + ' ק"ג' : g >= 1 ? X.num(g) + ' גרם' : g >= 1e-3 ? X.num(g * 1e3) + ' מיליגרם' : X.num(g * 1e6) + ' מיקרוגרם'; }
  function enTxt(j) { return j >= 1e9 ? X.num(j / 1e9) + ' ג\'יגה-ג\'אול' : j >= 1e6 ? X.num(j / 1e6) + ' מגה-ג\'אול' : j >= 1e3 ? X.num(j / 1e3) + ' קילוג\'אול' : j >= 1 ? X.num(j) + ' ג\'אול' : X.num(j * 1000) + ' אלפיות ג\'אול'; }
  function sizeTxt(mm) { return mm >= 10 ? fmt(mm / 10, mm % 10 ? 1 : 0) + ' ס"מ' : fmt(mm, mm % 1 ? 1 : 0) + ' מ"מ'; }
  function like(j) {
    function kmh(m) { return fmt(X.sig(Math.sqrt(2 * j / m) * 3.6, 2)); }
    return j < 1 ? 'פחות מתפוח שנופל מגובה מטר' : j < 150 ? 'כמו כדור טניס שנע ב-<b>' + kmh(0.057) + ' קמ"ש</b>' : j < 2e4 ? 'כמו כדור באולינג שנע ב-<b>' + kmh(7) + ' קמ"ש</b>' :
      j < 1.5e6 ? 'כמו מכונית של 1.4 טון שנוסעת ב-<b>' + kmh(1400) + ' קמ"ש</b>' : j < 3e7 ? 'כמו משאית של 20 טון שנוסעת ב-<b>' + kmh(2e4) + ' קמ"ש</b>' : 'כמו רכבת של 400 טון שנוסעת ב-<b>' + kmh(4e5) + ' קמ"ש</b>';
  }

  /* =====================================================================================
     1. Impact energy: half the mass times the speed squared.
     ===================================================================================== */
  Campus.sim('t3-energy', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.08 : 0.5), d = 10, v = 10;
    var sd = api.slider({ label: 'קוטר הגרגר', min: 0.1, max: 100, step: 0.1, value: 10, log: true, format: sizeTxt, onInput: function (x) { d = x; } });
    var sv = api.slider({ label: 'מהירות הפגיעה', min: 1, max: 72, step: 1, value: 10, unit: 'ק"מ בשנייה', digits: 0, onInput: function (x) { v = x; } });
    var out = api.readout();
    api.note('הגרגר הוא כדור אלומיניום. ההדגמה מחשבת אנרגיה בלבד. הנזק בפועל תלוי גם בצורת הגרגר, בזווית הפגיעה ובמה שנמצא מאחורי הדופן.');
    api.onState(function (s) { if (s.d != null) sd.set(s.d); if (s.v != null) sv.set(s.v); });
    /* the grain's size, to scale with the coin: pw, ph = the panel of the grain and the coin; mmpx = pixels per millimetre */
    function scene() {
      var w = cv.w, hh = cv.h, nar = w < 480, pw = nar ? w : w * 0.34, ph = nar ? hh * 0.34 : hh;
      var mmpx = nar ? Math.min((w * 0.5 - 20) / 100, (ph - 40) / 100) : Math.min((pw - 30) / 130, (ph - 40) / 105);
      return { nar: nar, pw: pw, ph: ph, mmpx: mmpx, cx: nar ? w * 0.76 : pw * 0.3, cy: ph * 0.5, gx: nar ? w * 0.3 : pw * 0.3 + (9 + 14 + 50) * mmpx };
    }
    /* the handle sits just outside the grain's right edge (9 px, so that a tiny grain can still be caught); dragging it sideways resizes the grain */
    var hand = api.grab(cv, [{ color: C.b, at: function () { var g = scene(); return [g.gx + 9 + d / 2 * g.mmpx, g.cy]; },
      set: function (x) { var g = scene(); sd.set(K.clamp(Math.round(2 * (x - g.gx - 9) / g.mmpx * 10) / 10, 0.1, 100)); } }],
      { hint: 'גררו את קצה הגרגר' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, E = M.energy(d, v), sc = scene(), nar = sc.nar;
      ctx.clearRect(0, 0, w, hh);
      /* left: the grain beside a one-shekel coin, same scale */
      var pw = sc.pw, ph = sc.ph, mmpx = sc.mmpx, cx = sc.cx, cy = sc.cy;
      K.ring(ctx, cx, cy, 9 * mmpx, C.muted, 1.5);
      /* in a small place the coin's name stands in two lines, clear of the largest grain */
      (nar || mmpx > 1.4 ? ['מטבע של שקל'] : ['מטבע', 'של שקל']).forEach(function (s, i) { K.text(ctx, s, cx, cy + 9 * mmpx + 13 + 14 * i, C.muted, K.SMALL, 'center', true); });
      var gx = sc.gx, gr = Math.max(1.2, d / 2 * mmpx);
      K.dot(ctx, gx, cy, gr, C.b); if (gr < 4) K.ring(ctx, gx, cy, 9, C.b + '66', 1, [2, 3]);
      K.text(ctx, 'הגרגר: ' + sizeTxt(d), gx, cy + Math.max(gr, 9) + 13, C.b, K.SMALL, 'center', true);
      /* right: the energy on a logarithmic ladder */
      var lx = nar ? 44 : pw + 50, ly = nar ? ph + 8 : 26, lh = hh - ly - 22, lo = -4, hi = 10, Y = function (j) { return ly + lh - (K.clamp(Math.log10(j), lo, hi) - lo) / (hi - lo) * lh; }, e;
      K.line(ctx, lx, ly, lx, ly + lh, C.muted, 1.5);
      for (e = lo; e <= hi; e += 2) { K.line(ctx, lx - 4, Y(Math.pow(10, e)), lx, Y(Math.pow(10, e)), C.muted, 1); K.text(ctx, X.pow10(e), lx - 7, Y(Math.pow(10, e)), C.muted, '600 11px "Noto Sans Hebrew", sans-serif', 'right'); }
      K.text(ctx, 'ג\'אול', lx - 16, ly - 16, C.muted, K.SMALL, 'center', true);
      LADDER.forEach(function (r) { K.line(ctx, lx, Y(r[0]), lx + 14, Y(r[0]), C.a, 1.5); K.text(ctx, r[1], lx + 20, Y(r[0]), C.a, K.SMALL, 'left', true); });
      var ey = Y(E), ex = w - 14, from = lx;
      /* the line of the grain never crosses the name of a step it is near: it goes on after it */
      ctx.font = K.SMALL; LADDER.forEach(function (r) { if (Math.abs(Y(r[0]) - ey) < 10) from = Math.max(from, lx + 28 + ctx.measureText(r[1]).width); });
      K.line(ctx, from, ey, ex, ey, C.you + '99', 1.5, [5, 4]); K.sat(ctx, lx, ey, C);
      K.tag(ctx, enTxt(E), ex, ey - 13 < ly ? ey + 13 : ey - 13, C.you, K.SMALL, 'right', true);
      hand.paint(ctx);
      out.set('כדור אלומיניום בקוטר <b>' + sizeTxt(d) + '</b> שוקל <b>' + massTxt(M.mass(d)) + '</b>. במהירות של <b>' + v + ' ק"מ בשנייה</b> יש לו אנרגיה של <b>' + enTxt(E) + '</b>: ' + like(E) + '.');
    });
  });

  /* =====================================================================================
     2. How many are there: the population by size, drawn as areas.
     ===================================================================================== */
  Campus.sim('t3-pop', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.12 : 0.5), d = 100;
    var sd = api.slider({ label: 'גודל מינימלי', min: 1, max: 100, step: 1, value: 100, log: true, format: sizeTxt, onInput: function (x) { d = x; } });
    var out = api.readout();
    api.note('הערכות המודל של ESA, נכון לנובמבר 2026. שטח כל ריבוע מתאים למספר העצמים. בין שלוש נקודות המודל (מילימטר, סנטימטר ו-10 ס"מ) ההדגמה משלימה בעצמה.');
    api.onState(function (s) { if (s.d != null) sd.set(s.d); });
    /* the dashed square's top-right corner can be dragged: a bigger square is a smaller minimum size. Below 1 cm it lives in the
       main square, from 1 cm up in the enlarged corner, so api.nearest looks for the size whose corner lands under the finger. */
    function boxes() {
      var w = cv.w, hh = cv.h, nar = w < 480, S = nar ? Math.min(w - 24, hh * 0.52) : Math.min(hh - 44, w * 0.42), x0 = nar ? (w - S) / 2 : 14, y0 = 26;
      var S2 = nar ? Math.min(w * 0.42, hh - S - 96) : Math.min(hh * 0.5, w * (cv.low ? 0.19 : 0.24));      /* in a low place the list of colours needs the rest of the width */
      return { S: S, x0: x0, y0: y0, S2: S2, x2: nar ? 14 : x0 + S + (cv.low ? 24 : 50), y2: nar ? y0 + S + 46 : hh - S2 - 18 };
    }
    function corner(dd) {
      var b = boxes(), N = M.count(dd), s;
      if (dd < 10) { s = b.S * Math.sqrt(N / POP[0][1]); return [b.x0 + s, b.y0 + b.S - s]; }
      s = b.S2 * Math.sqrt(N / POP[1][1]); return [b.x2 + s, b.y2 + b.S2 - s];
    }
    var hand = api.grab(cv, [{ at: function () { return corner(d); },
      set: function (x, y) { sd.set(K.clamp(Math.round(Math.pow(10, api.nearest(function (q) { return corner(Math.pow(10, q)); }, 0, 2, 100, x, y))), 1, 100)); } }],
      { hint: 'גררו את פינת הריבוע המקווקו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, nar = w < 480, N = M.count(d), all = POP[0][1], n1 = POP[1][1], n10 = POP[2][1];
      ctx.clearRect(0, 0, w, hh);
      var bx = boxes(), S = bx.S, x0 = bx.x0, y0 = bx.y0, S2 = bx.S2, x2 = bx.x2, y2 = bx.y2;
      function sq(x, y, side, n, tot, fill, stroke, lw, dash) {
        var s = side * Math.sqrt(n / tot); ctx.save();
        if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y + side - s, s, s); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; if (dash) ctx.setLineDash(dash); ctx.strokeRect(x, y + side - s, s, s); }
        ctx.restore(); return s;
      }
      /* main square: everything larger than a millimetre */
      sq(x0, y0, S, all, all, C.d + '30', C.d, 1.5);
      var s1 = sq(x0, y0, S, n1, all, C.b, null);
      K.text(ctx, 'גדולים ממילימטר: ' + X.big(all), x0 + S - 6, y0 + 14, C.d, K.SMALL, 'right', true);
      /* zoom: the small corner square, enlarged */
      sq(x2, y2, S2, n1, n1, C.b + '40', C.b, 1.5);
      sq(x2, y2, S2, n10, n1, C.c, null);
      var st = sq(x2, y2, S2, TRACKED, n1, null, C.you, 2);
      K.line(ctx, x0 + s1, y0 + S - s1, x2 + (nar ? S2 : 0), y2, C.b + '88', 1, [3, 3]); K.line(ctx, x0 + (nar ? 0 : s1), y0 + S, x2, y2 + (nar ? 0 : S2), C.b + '88', 1, [3, 3]);
      K.text(ctx, 'הגדלה של הפינה', x2 + S2 / 2, y2 - 10, C.b, K.SMALL, 'center', true);
      /* the list of colours stands beside the enlarged corner, and where that leaves it too little room, over it, at the top */
      var tx = x2 + S2 + 12, over = !nar && !cv.low && w - tx < 170;
      K.legend(ctx, [[C.b, 'גדולים מסנטימטר: ' + X.big(n1)], [C.c, 'גדולים מ-10 ס"מ: ' + X.big(n10)], [C.you, 'במעקב: ' + X.big(TRACKED)]], nar || over ? w - 8 : Math.min(w - 8, tx + 210), over ? y0 + 10 : y2 + 10, C);
      /* the learner's threshold: an outline that shrinks as the size grows */
      if (d < 10) sq(x0, y0, S, N, all, null, C.text, 2.5, [6, 4]); else sq(x2, y2, S2, N, n1, null, C.text, 2.5, [6, 4]);
      hand.paint(ctx);
      var share = TRACKED / N * 100, cls = d >= 100 ? 'עצם בגודל כזה רואים מהקרקע, ולוויין פעיל יכול להתחמק ממנו.' : d >= 10 ? 'רוב העצמים בגודל הזה אינם במעקב, ושום מגן מעשי אינו עוצר אותם.' : 'אי אפשר לעקוב אחרי גרגרים כאלה. עד סנטימטר בערך, מגן טוב עוצר אותם.';
      out.set('גדולים מ-<b>' + sizeTxt(d) + '</b>: כ-<b>' + X.big(N) + '</b> עצמים. במעקב נמצאים כ-<b>' + X.big(TRACKED) + '</b>, כלומר <b>' + (share >= 1 ? fmt(share) + '%' : share >= 0.1 ? fmt(share, 1) + '%' : 'אחד מכל ' + fmt(X.sig(N / TRACKED, 2))) + '</b>. ' + cls);
    });
  });

  /* =====================================================================================
     3. The collision cascade in one altitude shell (a toy model).
     ===================================================================================== */
  Campus.sim('t3-cascade', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.5), alt = 800, p = 90, stop = true, YEARS = 200;
    var ca = api.choice({ label: 'גובה הקליפה', options: [550, 800, 1000].map(function (a) { return { value: a, label: SHELL[a].he }; }), value: 800, onChange: function (x) { alt = x; } });
    var sp = api.slider({ label: 'שיעור פינוי', min: 0, max: 100, step: 5, value: 90, unit: '%', digits: 0, onInput: function (x) { p = x; } });
    var tg = api.toggle({ label: 'מפסיקים לשגר', value: true, onChange: function (x) { stop = x; } });
    var out = api.readout();
    api.note('מודל צעצוע של קליפה אחת, לא תחזית. הוא מחשב ממוצעים, בעוד שהתנגשות אמיתית היא אירוע אקראי. ההנחות: לוויינים פעילים מתחמקים, מי שלא פונה בסוף חייו נשאר כגוף מת, וכל התנגשות יוצרת 1,500 רסיסים.');
    api.onState(function (s) { if (s.alt != null) ca.set(s.alt); if (s.p != null) sp.set(s.p); if (s.stop != null) tg.set(s.stop); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, r = M.cascade(alt, p / 100, stop, YEARS), mx = Math.max.apply(null, r.F), top = mx <= 12000 ? 12000 : mx <= 24000 ? 24000 : mx <= 60000 ? 60000 : mx <= 120000 ? 120000 : 240000, yt = [], k;
      ctx.clearRect(0, 0, w, hh);
      for (k = 0; k <= 4; k++) yt.push(top * k / 4);
      var G = X.graph(ctx, C, { x: 50, y: 26, w: w - 64, h: hh - 70, x0: 0, x1: YEARS, y0: 0, y1: top, xt: [0, 50, 100, 150, 200], yt: yt, yf: function (v) { return v >= 1000 ? fmt(v / 1000) + ' אלף' : '0'; }, xl: 'שנים מהיום', yl: 'רסיסים בקליפה' });
      K.line(ctx, G.X(0), G.Y(CAS.F0), G.X(YEARS), G.Y(CAS.F0), C.muted, 1, [4, 4]);
      K.text(ctx, 'היום', G.X(YEARS) - 4, G.Y(CAS.F0) - 9, C.muted, K.SMALL, 'right', true);
      G.pts(r.F.map(function (f, y) { return [y, f]; }), C.b, 2.5);
      if (r.F[YEARS] <= top) K.sat(ctx, G.X(YEARS), G.Y(r.F[YEARS]), C);
      else K.text(ctx, 'העקומה יוצאת מהתמונה', G.X(YEARS) - 6, G.Y(top) + 12, C.b, K.SMALL, 'right', true);
      var end = r.F[YEARS], ratio = end / CAS.F0, every = 1 / r.rate, lost = end >= CAS.cap;
      out.set('קליפה בגובה <b>' + SHELL[alt].he + '</b>, ' + (stop ? 'בלי שיגורים חדשים' : 'עם שיגורים, כש-<b>' + p + '%</b> מהלוויינים מפונים בסוף חייהם') + '. בעוד 200 שנה: ' + (lost ? '<b>יותר ממיליון</b> רסיסים. ההתנגשויות יצאו משליטה, והקליפה אינה שמישה עוד.' : 'כ-<b>' + X.big(end) + '</b> רסיסים, ' +
        (ratio > 1.05 ? '<b>פי ' + X.num(ratio) + '</b> מהיום' : ratio < 0.95 ? 'פחות מהיום' : 'כמו היום') + '. ' + (every > 1000 ? 'התנגשויות כמעט אינן קורות.' : 'התנגשות אחת בממוצע כל <b>' + (every >= 2 ? fmt(every) + ' שנים' : X.num(every * 12) + ' חודשים') + '</b>.')));
    });
  });

  /* =====================================================================================
     4. An avoidance manoeuvre: a tiny push, made early.
     ===================================================================================== */
  Campus.sim('t3-avoid', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.5), dv = 1, lead = 24;
    var sv = api.slider({ label: 'שינוי מהירות', min: 1, max: 20, step: 1, value: 1, unit: 'ס"מ בשנייה', digits: 0, onInput: function (x) { dv = x; } });
    var sl = api.slider({ label: 'זמן מראש', min: 0.5, max: 48, step: 0.5, value: 24, unit: 'שעות', log: true, format: function (x) { return fmt(x, x % 1 ? 1 : 0); }, onInput: function (x) { lead = x; } });
    var out = api.readout();
    api.note('דחיפה קטנה בכיוון התנועה, במסלול מעגלי בגובה 420 ק"מ. חישוב מקורב של תנועה יחסית. בפועל גם מיקום הרסיס ידוע רק בקירוב, ולכן מחליטים לפי הסיכוי לפגיעה ולא לפי מרחק בלבד.');
    api.onState(function (s) { if (s.dv != null) sv.set(s.dv); if (s.lead != null) sl.set(s.lead); });
    /* the graph's axes follow the chosen values, so nothing in it sits still to be picked up; a sideways drag moves the warning time
       (to the right = pushed earlier), like the time axis itself */
    api.scrub(cv, sl, { per: 48 / Math.max(240, cv.w - 60), min: 0.5, max: 48, hint: 'גררו הצידה כדי לשנות את זמן ההתראה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, hh = cv.h, T = lead * 3600, end = M.shift(dv / 100, T) / 1000, top = [0.04, 0.1, 0.2, 0.4, 1, 2, 4, 10, 20, 40, 100, 200, 400].filter(function (q) { return q >= end * 1.08; })[0] || 400, k, xt = [], yt = [];
      ctx.clearRect(0, 0, w, hh);
      for (k = 0; k <= 4; k++) { xt.push(lead * k / 4); yt.push(top * k / 4); }
      var G = X.graph(ctx, C, { x: 46, y: 26, w: w - 60, h: hh - 70, x0: 0, x1: lead, y0: 0, y1: top, xt: xt, yt: yt, xf: function (v) { return fmt(v, lead < 8 ? 1 : 0); }, yf: function (v) { return fmt(v, top >= 4 ? (top === 10 ? 1 : 0) : top >= 2 ? 1 : 2); },
        xl: 'שעות אחרי הדחיפה', yl: 'ההיסט לאורך המסלול (ק"מ)' });
      G.curve(function (t) { return M.shift(dv / 100, t * 3600) / 1000; }, C.b, 2.5, null, 240);
      G.curve(function (t) { return 3 * dv / 100 * t * 3.6; }, C.muted, 1, [4, 4]);
      K.sat(ctx, G.X(lead), G.Y(end), C);
      K.tag(ctx, 'רגע המפגש', G.X(lead) - 8, G.Y(end) + (end > top * 0.5 ? 16 : -16), C.you, K.SMALL, 'right', true);
      var orbits = T / K.period(K.RE + X.ISS_H);
      out.set('דחיפה של <b>' + dv + ' ס"מ בשנייה</b>, <b>' + fmt(lead, lead % 1 ? 1 : 0) + ' שעות</b> לפני המפגש (' + X.num(orbits) + ' הקפות): הלוויין יגיע לנקודת המפגש במרחק של <b>' +
        (end >= 1 ? X.num(end) + ' ק"מ' : fmt(end * 1000) + ' מטר') + '</b> מהמקום שבו היה אמור להיות. המהירות שלו השתנתה בחלק אחד מתוך <b>' + fmt(X.sig(K.vcirc(K.RE + X.ISS_H) * 1e5 / dv, 2)) + '</b>.');
    });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-whipple', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 1.36;        // opens on the cloud between the plates: with less motion this is the picture that stays
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, xb = w * 0.42, xw = w * 0.8, foot = h - 24, cy = (6 + foot) / 2, f = (t * 0.5) % 1, k;        // the names stand under the plates
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.muted; ctx.fillRect(xb - 1.5, 6, 3, foot - 6);
      ctx.fillStyle = C.a; ctx.fillRect(xw, 6, 9, foot - 6);
      if (f < 0.4) K.dot(ctx, 10 + (xb - 10) * f / 0.4, cy, 4, C.b);
      else [[1, 5, 1.8], [0.78, 3, 1.4]].forEach(function (s) {        // the cloud: a shell of fragments that opens, and a thinner one behind it
        for (k = -s[1]; k <= s[1]; k++) {
          var a = k * 0.4 / s[1], end = (xw - xb - 2) / Math.cos(a), r = Math.min(end, (f - 0.4) / 0.6 * 1.4 * s[0] * (xw - xb));
          K.dot(ctx, xb + r * Math.cos(a), cy + r * Math.sin(a), s[2], C.b + (r < end ? 'ff' : '55'));
        }
      });
      K.text(ctx, 'לוח דק', xb, h - 9, C.muted, K.SMALL, 'center', true); K.text(ctx, 'דופן', xw + 4, h - 9, C.a, K.SMALL, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-kessler', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = h * 0.22, ph = (t * 0.25) % 1, n = Math.round(6 * Math.pow(2, ph * 4)), k;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, R, C);
      for (k = 0; k < n; k++) { var a = k * 2.399 + t * (0.3 + (k % 5) * 0.05), r = R * (1.35 + ((k * 37) % 50) / 100); K.dot(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a) * 0.9, 1.8, k < 6 ? C.you : C.b); }
      K.text(ctx, String(n), w - 10, 14, C.b, K.NUM, 'right');
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-avoid', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cy = h * 0.55, f = (t * 0.3) % 1, xc = w * 0.72, xs = 16 + (xc - 16) * f, lag = 34 * f;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 10, cy, w - 10, cy, C.line, 1.5);
      K.line(ctx, xc + 26, 8, xc - 26, h - 8, C.d + '88', 1.5, [4, 4]);
      K.dot(ctx, xc + 26 - 52 * f, 8 + (h - 16) * f, 3, C.d);
      K.ring(ctx, xs, cy, 5, C.muted, 1.5, [2, 2]);
      K.sat(ctx, xs - lag, cy, C, null, 4);
      K.text(ctx, 'בלי תמרון', xs, cy - 14, C.muted, K.SMALL, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
