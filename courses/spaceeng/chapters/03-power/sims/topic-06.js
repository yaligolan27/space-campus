/* Space engineering, chapter 3, topic 6: the whole power system. Surplus power, bus voltage, faults, and choosing a source.
   Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;

  /* =====================================================================================
     1. Where the surplus goes: direct connection with a shunt, or peak-power tracking.
     Path shares follow the usual first-sizing values: 0.85 and 0.65 direct, 0.80 and 0.60 through a tracker.
     ===================================================================================== */
  var REG = { sh: ['חיבור ישיר ומווסת מקבילי', 0.85, 0.65], tr: ['מעקב אחר נקודת ההספק', 0.80, 0.60] }, HOT = H.cell({ t: 75 }).pmp;
  Campus.sim('t6-balance', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.48), m = 'sh';
    var mc = api.choice({ label: 'שיטת הוויסות', options: [{ value: 'sh', label: 'חיבור ישיר' }, { value: 'tr', label: 'מעקב' }], value: 'sh', onChange: function (v) { m = v; } });
    var y = api.slider({ label: 'שנים במסלול', min: 0, max: 10, step: 0.5, value: 0, digits: 1, unit: 'שנים' });
    var p = api.slider({ label: 'הלוויין צורך', min: 100, max: 400, step: 5, value: 240, digits: 0, unit: 'ואט' });
    var out = api.readout();
    api.note('63 דקות של אור בהקפה אחת, מהיציאה מהצל. הלוחות: 2 מ"ר, 1.5% דעיכה בשנה. ביציאה מהצל הלוח קפוא, ומתחמם תוך כחצי שעה.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.y != null) y.set(s.y); if (s.p) p.set(s.p); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 48, x1: w - 12, y0: 30, y1: h - 38, xmin: 0, xmax: S.td, ymin: 0, ymax: 900 }, P = H.plot(o), Xd = REG[m][1], Xe = REG[m][2], N = 252, dt = S.td / N, j;
      ctx.clearRect(0, 0, w, h);
      var base = S.area * H.perM2(S.eff, S.sun) * H.life(S.deg, y.value), load = p.value / Xd, need = p.value * S.te / Xe, got = 0, extra = 0, full = null, top = [];
      for (j = 0; j < N; j++) {
        var t = (j + 0.5) * dt, T = 75 - 155 * Math.exp(-t / 7), av = base * (m === 'tr' ? H.cell({ t: T }).pmp / HOT : 1), a = Math.min(av, load), b = Math.min(av - a, (need - got) / dt), c = Math.max(0, av - a - b), x = P.X(j * dt), x2 = P.X((j + 1) * dt);
        got += b * dt; extra += c * dt; if (full == null && got >= need - 1e-6) full = t;
        H.col(ctx, x, x2, P.Y(a), o.y1, C.a + 'cc'); if (b > 0.5) H.col(ctx, x, x2, P.Y(a + b), P.Y(a), C.c + 'cc'); if (c > 0.5) H.col(ctx, x, x2, P.Y(av), P.Y(a + b), C.b + (m === 'sh' ? 'cc' : '44'));
        top.push([P.X(t), P.Y(av)]);
      }
      o.xt = [0, 10, 20, 30, 40, 50, 60]; o.yt = [0, 200, 400, 600, 800]; H.grid(ctx, o, C); H.curve(ctx, top, C.text, 2.5); H.frame(ctx, o, C); H.ticks(ctx, o, C);
      K.text(ctx, 'ואט', o.x0 - 8, 14, C.muted, K.SMALL, 'right', true); K.text(ctx, 'דקות מהיציאה מהצל', (o.x0 + o.x1) / 2, o.y1 + 30, C.muted, K.SMALL, 'center', true);
      var L = [['לצרכנים', C.a], ['לסוללה', C.c], [m === 'sh' ? 'עודף לנגדים' : 'עודף שלא נלקח', C.b]], lx = w - 12; L.forEach(function (q) { H.rect(ctx, lx - 11, 9, 11, 11, q[1]); ctx.font = K.SMALL; K.text(ctx, q[0], lx - 16, 15, C.text, K.SMALL, 'right', true); lx -= ctx.measureText(q[0]).width + 36; });
      out.set(full == null ? '<b>הסוללה לא מתמלאת:</b> חסרים לה ' + K.fmt((need - got) / 60) + ' ואט-שעה בסוף האור. בהקפה הבאה היא תתחיל מנקודה נמוכה יותר.'
        : 'הסוללה מלאה אחרי <b>' + K.fmt(full) + ' דקות</b>. עד סוף האור נשאר עודף של ' + K.fmt(extra / 60) + ' ואט-שעה, ' + (m === 'sh' ? 'שהופך לחום בנגדים.' : 'שנשאר כחום בלוחות, כי המעגל לא לוקח אותו.'));
    });
  });

  /* =====================================================================================
     2. The same power at different voltages: the loss in a given cable, or the copper needed for a given loss.
     ===================================================================================== */
  var RHO = 1.72e-8, CU = 8960, LEN = 20, R0 = 0.05;            // ohm m; kg/m^3; m of wire out and back; ohm of the sample cable
  Campus.sim('t6-bus', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.8 : 0.4), m = 'loss', V = 28, t = 0;
    var mc = api.choice({ label: 'מה קבוע', options: [{ value: 'loss', label: 'אותו כבל' }, { value: 'mass', label: 'אותו הפסד' }], value: 'loss', onChange: function (v) { m = v; } });
    var vc = api.choice({ label: 'מתח', options: [28, 50, 100, 160].map(function (v) { return { value: v, label: v + ' וולט' }; }), value: 28, onChange: function (v) { V = +v; } });
    var p = H.logSlider(api, { label: 'הספק', min: 50, max: 100000, value: 1000, unit: 'ואט', format: function (v) { return K.fmt(v); }, onInput: function () { api.redraw(); } });
    var out = api.readout();
    api.note('"אותו כבל": התנגדות של 0.05 אוהם, הלוך ושוב. "אותו הפסד": כבל נחושת לעשרה מטרים, עבה בדיוק כמה שצריך כדי לאבד 2%.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.v) { V = s.v; vc.set(s.v); } if (s.p) p.set(s.p); });
    api.loop(function (dt) { t += dt; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, P = p.value, I = P / V, R = m === 'loss' ? R0 : 0.02 * V * V / P, loss = Math.min(P, I * I * R), u = loss / P, A = RHO * LEN / R, kg = A * LEN * CU, y0 = h * 0.36, x0 = 70, x1 = w - 70, i;
      ctx.clearRect(0, 0, w, h);
      var th = m === 'loss' ? 22 : K.clamp(2 * Math.sqrt(A / Math.PI) * 1000 * 2.2, 3, h * 0.5), heat = K.clamp(Math.sqrt(u) * 1.6, 0, 1);
      H.rect(ctx, x0, y0 - th / 2, x1 - x0, th, C.d + '66', C.d); if (m === 'loss') { ctx.save(); ctx.globalAlpha = heat; H.rect(ctx, x0, y0 - th / 2, x1 - x0, th, C.b); ctx.restore(); }
      var n = Math.round(K.clamp(4 + 7 * Math.log(Math.max(1, I)) / Math.LN10 * 2, 3, 44)); for (i = 0; i < n; i++) { var z = (t * 0.12 + i / n) % 1; K.dot(ctx, x1 - (x1 - x0) * z, y0 + (((i * 0.618) % 1) - 0.5) * Math.max(0, th - 7), 2.6, C.you); }
      H.round(ctx, w - 62, y0 - 26, 52, 52, 6, C.a + '55', C.a, 1.5); K.text(ctx, 'מקור', w - 36, y0, C.text, K.SMALL, 'center', true); H.round(ctx, 10, y0 - 26, 52, 52, 6, C.c + '55', C.c, 1.5); K.text(ctx, 'צרכן', 36, y0, C.text, K.SMALL, 'center', true);
      K.text(ctx, 'זרם: ' + K.fmt(I, I < 10 ? 1 : 0) + ' אמפר', w / 2, h * 0.07 + 4, C.you, K.LABEL, 'center', true);
      var by = h * 0.8, bw = w - 24;
      if (m === 'loss') { K.text(ctx, 'אבד בדרך: ' + K.fmt(loss, loss < 10 ? 1 : 0) + ' ואט, ' + K.fmt(u * 100, u < 0.1 ? 1 : 0) + '%', w - 12, by - 14, C.b, K.SMALL, 'right', true); H.bar(ctx, 12, by, bw, 14, u, C.b, C); }
      else { K.text(ctx, 'נחושת: ' + (kg < 1 ? K.fmt(kg * 1000) + ' גרם' : K.fmt(kg, kg < 10 ? 1 : 0) + ' ק"ג') + ', קוטר ' + K.fmt(2 * Math.sqrt(A / Math.PI) * 1000, 1) + ' מ"מ', w - 12, by - 14, C.d, K.SMALL, 'right', true); H.bar(ctx, 12, by, bw, 14, Math.log(1 + kg * 20) / Math.log(1 + 400 * 20), C.d, C); }
      out.set(m === 'loss' ? (u >= 1 ? '<b>הכבל הזה לא יכול להעביר את ההספק הזה</b> במתח של ' + V + ' וולט.' : K.fmt(I, I < 10 ? 1 : 0) + ' אמפר דרך 0.05 אוהם: <b>' + K.fmt(loss, loss < 10 ? 1 : 0) + ' ואט הופכים לחום</b> בכבל, מתוך ' + K.fmt(P) + '.')
        : 'כדי לאבד רק 2% ב-' + V + ' וולט צריך <b>' + (kg < 1 ? K.fmt(kg * 1000) + ' גרם' : K.fmt(kg, kg < 10 ? 1 : 0) + ' ק"ג') + ' של נחושת</b>. ב-' + (V === 28 ? 100 : 28) + ' וולט היו צריכים ' + (function (k) { return k < 1 ? K.fmt(k * 1000) + ' גרם' : K.fmt(k, k < 10 ? 1 : 0) + ' ק"ג'; })(kg * Math.pow(V / (V === 28 ? 100 : 28), 2)) + '.');
    });
  });

  /* =====================================================================================
     3. One fault, with and without protection.
     ===================================================================================== */
  var LD = [['מחשב', 40, 1], ['מקלט', 10, 1], ['בקרת מצב', 60, 1], ['חימום', 30, 1], ['מצלמה', 30, 0], ['משדר', 15, 0]];       // average watts; 1 = essential
  Campus.sim('t6-fault', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.5), f = 'none', t = 0;
    var fc = api.choice({ label: 'מה נשבר', options: [{ value: 'none', label: 'הכול תקין' }, { value: 'short', label: 'קצר במצלמה' }, { value: 'cell', label: 'סוללה אחת' }, { value: 'wing', label: 'כנף אחת' }], value: 'none', onChange: function (v) { f = v; } });
    var pr = api.toggle({ label: 'הגנות', value: true });
    var out = api.readout();
    api.note('ההגנות: מגביל זרם לכל צרכן, מתג לכל סוללה, וניתוק צרכנים לפי סדר חשיבות. המספרים: ההספק הממוצע של כל מכשיר בלוויין שלנו.');
    api.onState(function (s) { if (s.f) { f = s.f; fc.set(s.f); } if (s.pr != null) pr.set(s.pr); });
    api.loop(function (dt) { t += dt; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = pr.value, dead = !g && (f === 'short' || f === 'cell'), dying = !g && f === 'wing', yb = h * 0.5, bx0 = w * 0.06, bx1 = w * 0.94;
      ctx.clearRect(0, 0, w, h);
      function wire(x, y0, y1, on, up, hot) { K.line(ctx, x, y0, x, y1, hot ? C.b : on ? C.you : C.line, hot ? 4 : 2.5); if (on) for (var i = 0; i < 3; i++) { var u = (t * 0.7 + i / 3) % 1; if (up) u = 1 - u; K.dot(ctx, x, y0 + (y1 - y0) * u, 3, hot ? C.b : C.you); } }
      function cross(x, y) { K.line(ctx, x - 7, y - 7, x + 7, y + 7, C.b, 3); K.line(ctx, x - 7, y + 7, x + 7, y - 7, C.b, 3); }
      var src = [[0.17, 'כנף 1', 'w'], [0.39, 'כנף 2', 'w'], [0.61, 'סוללה 1', 'b'], [0.83, 'סוללה 2', 'b']], sw = Math.min(84, w * 0.19), sh = h * 0.16, sy = h * 0.16;
      src.forEach(function (s, i) {
        var x = w * s[0], bad = (f === 'wing' && i === 1) || (f === 'cell' && i === 3), off = bad && (f === 'wing' || g);
        wire(x, sy + sh, yb, !off && !dead || (f === 'cell' && !g), false, dead);
        if (s[2] === 'w') { H.rect(ctx, x - sw / 2, sy, sw, sh, bad ? C.line : C.a + 'aa', C.text + '88'); for (var k = 1; k < 4; k++) K.line(ctx, x - sw / 2 + sw * k / 4, sy, x - sw / 2 + sw * k / 4, sy + sh, 'rgba(255,255,255,0.35)', 1); }
        else H.battery(ctx, x - sw * 0.3, sy + 4, sw * 0.6, sh - 4, bad ? 0.1 : dying ? 0.25 : f === 'cell' ? 0.6 : 0.8, bad || dying ? C.b : C.c, C);
        K.text(ctx, s[1], x, sy - 14, bad ? C.b : C.text, K.SMALL, 'center', true); if (bad) cross(x, sy + sh / 2);
      });
      H.rect(ctx, bx0, yb - 5, bx1 - bx0, 10, dead ? C.line : dying ? C.d : C.you); K.text(ctx, (w < 520 ? '' : 'הפס: ') + (dead ? 'כמעט 0' : '28 וולט'), w * 0.72, yb - 17, dead ? C.b : C.you, K.SMALL, 'center', true);
      var lw = (bx1 - bx0) / LD.length, ly = h * 0.72, lh = h * 0.18, sum = 0;
      LD.forEach(function (L, i) {
        var x = bx1 - (i + 0.5) * lw, cam = i === 4, cut = g && ((f === 'short' && cam) || (f === 'wing' && !L[2])), on = !dead && !cut, W = f === 'wing' && g && i === 2 ? 30 : L[1];
        wire(x, yb + 5, ly, on, false, f === 'short' && cam && !g); if (cut) { H.rect(ctx, x - 6, (yb + ly) / 2 - 6, 12, 12, C.panel || C.bg2, C.b); }
        H.round(ctx, x - lw * 0.44, ly, lw * 0.88, lh, 6, on ? C.c + '44' : C.line + '55', f === 'short' && cam ? C.b : on ? C.c : C.line, 1.5);
        K.text(ctx, w < 520 && L[0] === 'בקרת מצב' ? 'בקרה' : L[0], x, ly + lh * 0.36, on ? C.text : C.muted, K.SMALL, 'center', true); K.text(ctx, on ? String(W) : '0', x, ly + lh * 0.72, on ? C.you : C.muted, K.NUMS, 'center'); if (on) sum += W; if (f === 'short' && cam) cross(x, ly - 10);
      });
      var one = S.area / 2 * H.perM2(S.eff, S.sun) * H.life(S.deg, S.years), safe = one / S.sun, can = safe * S.td / (S.te / H.PATH_E + S.td / H.PATH_D);
      var per = (S.plan / H.PATH_D - one) * H.PATH_D / 0.9 * S.td / 60 + S.plan / 0.9 * S.te / 60, hrs = S.wh / per * S.T / 60, dod = 2 * S.dod, yr = H.cycles(dod) / (365.25 * 1440 / S.T);
      out.set({
        none: 'הכול עובד. שתי כנפיים ושתי סוללות מזינות פס אחד, וכל צרכן מחובר אליו דרך מתג משלו.',
        short: g ? '<b>מגביל הזרם ניתק את המצלמה.</b> המשימה נפגעה, אבל הלוויין חי, ואפשר לחקור את התקלה מהקרקע.' : '<b>הלוויין כבוי.</b> כל הזרם זורם לקצר, המתח של הפס צונח, וגם המחשב והמקלט נופלים.',
        cell: g ? 'הסוללה התקולה נותקה. הסוללה השנייה נפרקת עכשיו ל-<b>' + K.fmt(dod * 100) + '% במקום 20%</b>, ותחזיק כ-' + K.fmt(yr, 1) + ' שנים. מצלמים פחות כדי להאריך את חייה.' : '<b>הלוויין כבוי.</b> הסוללה התקולה מושכת זרם גם מהסוללה הבריאה, ושתיהן מתרוקנות.',
        wing: g ? 'הלוויין עבר ל<b>מצב בטוח</b>: כיבה את המצלמה והמשדר ופנה אל השמש. הוא צורך ' + K.fmt(sum) + ' ואט, והכנף שנשארה מספיקה ל-' + K.fmt(can) + '.' : 'הלוויין ממשיך כרגיל, אבל הכנף שנשארה לא מספיקה. <b>הסוללה תתרוקן תוך כ-' + K.fmt(hrs) + ' שעות.</b>'
      }[f]);
    });
  });

  /* =====================================================================================
     4. The lightest source for every power and duration.
     Rough system masses in kg (P in kW, T in hours, d in astronomical units). For a first choice only.
     ===================================================================================== */
  var SRC = {
    bat: ['סוללה', 'c', function (P, T) { return P * T * 1000 / 130; }],
    fc: ['תא דלק', 'e', function (P, T) { return 17 * P + 0.37 * P * T; }],
    sol: ['לוחות וסוללה', 'you', function (P, T, d) { return P * (55 * d * d + 25); }],
    rtg: ['גנרטור רדיואיזוטופי', 'b', function (P, T) { return P > 1 ? Infinity : 300 * P * Math.pow(0.98, -Math.min(T / 8766, 50)); }],
    re: ['כור', 'd', function (P) { return Math.max(400, 400 * Math.pow(P, 0.57), 150 * P); }]
  }, MIS = { our: ['הלוויין שלנו', 0.24, 7 * 8766, 1], crew: ['צוות, 4 ימים', 10, 96, 1], vo: ['Voyager', 0.47, 12 * 8766, 20], lau: ['משגר', 1, 0.2, 1], big: ['גשושית גדולה', 20, 10 * 8766, 20] };
  function best(P, T, d) { var b = null, v = Infinity; Object.keys(SRC).forEach(function (k) { var x = SRC[k][2](P, T, d); if (x < v) { v = x; b = k; } }); return b; }
  Campus.sim('t6-map', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.56), pt = { P: 0.24, T: 7 * 8766 }, cache = null, key = '';
    var mc = api.choice({ label: 'משימה לדוגמה', options: Object.keys(MIS).map(function (k) { return { value: k, label: MIS[k][0] }; }), value: 'our', onChange: function (v) { go(v); } });
    var d = H.logSlider(api, { label: 'מרחק מהשמש', min: 0.4, max: 30, value: 1, unit: 'פעמים המרחק של כדור הארץ', format: function (v) { return K.fmt(v, v < 10 ? 1 : 0); }, onInput: function () { api.redraw(); } });
    var out = api.readout();
    function go(k) { var q = MIS[k]; pt.P = q[1]; pt.T = q[2]; d.set(q[3]); api.redraw(); }
    api.note('הצבע הוא המקור הקל ביותר, לפי מסות גסות של מערכת שלמה. שני הצירים בסולם לוגריתמי. המפה לא יודעת מחיר, זמינות ובטיחות: פלוטוניום נדיר, ולכן גם חלליות ליד צדק טסות עם לוחות.');
    api.onState(function (s) { if (s.k) { mc.set(s.k); go(s.k); } if (s.d) d.set(s.d); });
    function box() { return { x0: 62, x1: cv.w - 10, y0: 12, y1: cv.h - H.foot(cv.w), xmin: 0.1, xmax: 438300, ymin: 0.01, ymax: 100, xlog: true, ylog: true }; }
    var paint = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(pt.T), P.Y(pt.P)]; }, set: function (x, y) { var P = H.plot(box()); pt.T = P.XI(x); pt.P = P.YI(y); }, r: 24 }], { hint: 'גררו את המשימה' });
    api.onDraw(function () {
      var ctx = cv.ctx, o = box(), P = H.plot(o), k = [cv.w, cv.h, d.value].join(), i, j;
      ctx.clearRect(0, 0, cv.w, cv.h);
      if (k !== key) {
        key = k; var nx = 90, ny = 60, cells = [], cen = {};
        for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) { var T = 0.1 * Math.pow(4383000, (i + 0.5) / nx), p = 0.01 * Math.pow(10000, (j + 0.5) / ny), b = best(p, T, d.value); cells.push(b); var q = cen[b] = cen[b] || [0, 0, 0]; q[0] += i + 0.5; q[1] += j + 0.5; q[2]++; }
        cache = { nx: nx, ny: ny, cells: cells, cen: cen };
      }
      var sx = (o.x1 - o.x0) / cache.nx, sy = (o.y1 - o.y0) / cache.ny;
      for (i = 0; i < cache.nx; i++) for (j = 0; j < cache.ny; j++) H.col(ctx, o.x0 + i * sx, o.x0 + (i + 1) * sx, Math.round(o.y1 - (j + 1) * sy), Math.round(o.y1 - j * sy), C[SRC[cache.cells[i * cache.ny + j]][1]] + '77');
      H.frame(ctx, o, C); o.yt = [0.01, 0.1, 1, 10, 100]; H.ticks(ctx, o, C, null, function (v) { return K.fmt(v, v < 0.1 ? 2 : v < 1 ? 1 : 0); });
      [[1, 'שעה'], [24, 'יום'], [730, 'חודש'], [8766, 'שנה'], [87660, '10 שנים']].forEach(function (q) { K.line(ctx, P.X(q[0]), o.y1, P.X(q[0]), o.y1 + 4, C.muted, 1); K.text(ctx, q[1], P.X(q[0]), o.y1 + 15, C.muted, K.SMALL, 'center', true); });
      K.text(ctx, 'קילוואט', o.x0 + 6, o.y0 + 12, C.text, K.SMALL, 'left', true); K.text(ctx, 'משך המשימה', (o.x0 + o.x1) / 2, o.y1 + 32, C.muted, K.SMALL, 'center', true);
      Object.keys(cache.cen).forEach(function (b) { var q = cache.cen[b]; if (q[2] / cache.cells.length < 0.035) return; K.tag(ctx, SRC[b][0], o.x0 + q[0] / q[2] * sx, o.y1 - q[1] / q[2] * sy, C[SRC[b][1]], K.SMALL, 'center', true); });
      paint.paint(ctx, C.text); var X = P.X(pt.T), Y = P.Y(pt.P); K.dot(ctx, X, Y, 9, C.bg2); K.dot(ctx, X, Y, 6.5, C.text);
      var w0 = best(pt.P, pt.T, d.value), list = Object.keys(SRC).map(function (b) { return [b, SRC[b][2](pt.P, pt.T, d.value)]; }).filter(function (q) { return isFinite(q[1]); }).sort(function (a, b) { return a[1] - b[1]; });
      function kg(v) { return v < 1 ? 'פחות מק"ג' : v >= 1e4 ? K.fmt(v / 1000) + ' טון' : K.fmt(H.tidy2(v)) + ' ק"ג'; }
      out.set(H.watt(pt.P * 1000) + ' במשך ' + H.span(pt.T) + ': הקל ביותר הוא <b>' + SRC[w0][0] + ', כ-' + kg(list[0][1]) + '</b>. אחריו ' + SRC[list[1][0]][0] + ', ' + kg(list[1][1]) + '.');
    });
  });
})();
