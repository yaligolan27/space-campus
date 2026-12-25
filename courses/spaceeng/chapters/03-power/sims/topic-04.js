/* Space engineering, chapter 3, topic 4: batteries. What moves inside a cell, depth of discharge against cycles, sizing,
   and the energy balance orbit after orbit. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;

  /* =====================================================================================
     1. Inside a lithium-ion cell: ions cross inside, electrons go round outside.
     ===================================================================================== */
  Campus.sim('t4-cell', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.46), soc = 0.9, mode = 'dis', t = 0;
    var mc = api.choice({ label: 'מה קורה', options: [{ value: 'dis', label: 'פריקה, בצל' }, { value: 'chg', label: 'טעינה, באור' }], value: 'dis', onChange: function (v) { mode = v; } });
    var out = api.readout();
    api.note('תא ליתיום-יון בסכמה. היונים (בזהב) עוברים בתוך התא, והאלקטרונים (בכחול) מקיפים דרך המעגל. מספר החלקיקים להמחשה בלבד.');
    api.onState(function (s) { if (s.mode) { mode = s.mode; mc.set(s.mode); } if (s.soc != null) soc = s.soc; });
    api.loop(function (dt) { t += dt; soc = K.clamp(soc + (mode === 'dis' ? -1 : 1) * dt / 9, 0.05, 1); api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, bx = w * 0.18, bw = w * 0.64, by = h * 0.42, bh = h * 0.42, ew = bw * 0.2, k, n = 16, moving = mode === 'dis' ? soc > 0.051 : soc < 0.999, dir = mode === 'dis' ? 1 : -1;
      ctx.clearRect(0, 0, w, h);
      H.round(ctx, bx, by, bw, bh, 8, C.bg2, C.text, 2); H.rect(ctx, bx + 2, by + 2, ew, bh - 4, C.muted + '55'); H.rect(ctx, bx + bw - ew - 2, by + 2, ew, bh - 4, C.d + '55');
      K.line(ctx, bx + bw / 2, by + 6, bx + bw / 2, by + bh - 6, C.line, 3, [4, 5]);
      K.text(ctx, 'אלקטרודה שלילית', bx + ew / 2, by + bh + 14, C.muted, K.SMALL, 'center', true); K.text(ctx, 'אלקטרודה חיובית', bx + bw - ew / 2, by + bh + 14, C.d, K.SMALL, 'center', true);
      /* wire with the lamp or the panel */
      var wy = h * 0.17, xa = bx + ew / 2, xb = bx + bw - ew / 2; ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xa, by); ctx.lineTo(xa, wy); ctx.lineTo(xb, wy); ctx.lineTo(xb, by); ctx.stroke(); ctx.restore();
      if (mode === 'dis') { K.dot(ctx, w / 2, wy, 26, moving ? C.you + '33' : C.bg2); K.dot(ctx, w / 2, wy, 13, moving ? C.you : C.line); K.text(ctx, 'מכשיר', w / 2, wy + 30, C.muted, K.SMALL, 'center', true); }
      else { H.rect(ctx, w / 2 - 34, wy - 10, 68, 20, C.a, C.text); for (k = 1; k < 4; k++) K.line(ctx, w / 2 - 34 + 17 * k, wy - 10, w / 2 - 34 + 17 * k, wy + 10, 'rgba(255,255,255,0.4)', 1); K.text(ctx, 'לוח סולרי', w / 2, wy + 30, C.muted, K.SMALL, 'center', true); }
      /* ions stored on each side */
      var left = Math.round(n * soc);
      for (k = 0; k < n; k++) { var L = k < left, i = L ? k : k - left, col = i % 3, row = Math.floor(i / 3), x = (L ? bx + 8 : bx + bw - ew + 2) + (col + 0.5) * (ew - 8) / 3, y = by + bh - 12 - row * (bh - 20) / 6; K.dot(ctx, x, y, 4.5, C.you); }
      if (moving) for (k = 0; k < 4; k++) {
        var u = (t * 0.55 + k / 4) % 1; if (dir < 0) u = 1 - u; K.dot(ctx, bx + ew + 6 + (bw - 2 * ew - 12) * u, by + bh * (0.25 + 0.17 * k), 4.5, C.you);
        var p = (t * 0.55 + k / 4) % 1; if (dir < 0) p = 1 - p; var len = (by - wy) * 2 + (xb - xa), d = p * len, ex, ey;
        if (d < by - wy) { ex = xa; ey = by - d; } else if (d < by - wy + xb - xa) { ex = xa + d - (by - wy); ey = wy; } else { ex = xb; ey = wy + d - (by - wy) - (xb - xa); }
        K.dot(ctx, ex, ey, 4, C.a);
      }
      var V = 3.0 + 1.1 * soc - 0.35 * Math.pow(1 - soc, 6);
      out.set('התא טעון ל-<b>' + K.fmt(soc * 100) + '%</b> ונותן ' + K.fmt(V, 1) + ' וולט. ' + (moving ? (mode === 'dis' ? 'היונים עוברים לצד החיובי, והאלקטרונים מפעילים בדרך את המכשיר.' : 'הלוח דוחף את האלקטרונים ואת היונים חזרה לצד השלילי.') : mode === 'dis' ? 'המתח נמוך מדי, ופריקה נוספת תפגע בתא. כאן מנתקים.' : 'התא מלא. טעינה נוספת תפגע בו, ולכן מפסיקים.'));
    });
  });

  /* =====================================================================================
     2. Depth of discharge against the number of cycles.
     ===================================================================================== */
  Campus.sim('t4-dod', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.49);
    var d = api.slider({ label: 'עומק הפריקה בכל מחזור', min: 5, max: 100, step: 1, value: 60, digits: 0, unit: '%' });
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('עקומה מפושטת לתאי ליתיום-יון לחלל, לפי ערכים מעוגלים שפורסמו. סוללה אמיתית נבחרת לפי ניסוי של שנים. ציר המחזורים בסולם לוגריתמי. גררו את הנקודה.');
    api.onState(function (s) { if (s.d) d.set(s.d); });
    function box() { return { x0: 62, x1: cv.w - 20, y0: 16, y1: cv.h - H.foot(cv.w), xmin: 5, xmax: 100, ymin: 500, ymax: 1e6, ylog: true }; }
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(d.value), P.Y(H.cycles(d.value / 100))]; }, set: function (x) { d.set(H.plot(box()).XI(x)); }, r: 20 }], { hint: 'גררו לאורך העקומה' });
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, o = box(), P = H.plot(o), k, pts = [], n = H.cycles(d.value / 100), leo = 37300, geo = 1350;
      ctx.clearRect(0, 0, cv.w, cv.h); o.xt = [20, 40, 60, 80, 100]; o.yt = [1000, 10000, 100000, 1000000]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, function (v) { return v + '%'; }, function (v) { return K.fmt(v); });
      for (k = 5; k <= 100; k++) pts.push([P.X(k), P.Y(H.cycles(k / 100))]); H.curve(ctx, pts, C.c, 3);
      [[leo, 'מסלול נמוך, 7 שנים: 37,000', C.you], [geo, 'גאוסטציונרי, 15 שנים: 1,350', C.a]].forEach(function (q, i) { K.line(ctx, o.x0, P.Y(q[0]), o.x1, P.Y(q[0]), q[2], 1.5, [6, 5]); K.text(ctx, q[1], i ? o.x0 + 8 : o.x1 - 6, P.Y(q[0]) + (i ? 11 : -10), q[2], K.SMALL, i ? 'left' : 'right', true); });
      K.text(ctx, 'עומק הפריקה', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true); K.text(ctx, 'מחזורים', o.x0 + 6, o.y0 + 11, C.muted, K.SMALL, 'left', true);
      /* the same battery, emptied and filled again to the chosen depth */
      var bs = Math.min(46, (P.Y(leo) - o.y0) * 0.5), bx = o.x1 - bs - (cv.low ? 210 : 14), by = o.y0 + 18, dn = d.value / 100 * H.breath(mt, 3.2); H.battery(ctx, bx, by, bs, bs * 1.1, 1 - dn, C.c, C); K.line(ctx, bx - 5, by + 4 + (bs * 1.1 - 8) * d.value / 100, bx + bs + 5, by + 4 + (bs * 1.1 - 8) * d.value / 100, C.b, 2);
      K.dot(ctx, P.X(d.value), P.Y(n), 7, C.b); g.paint(ctx, C.b);
      function yrs(v) { return v > 40 ? 'יותר מ-40 שנים' : v < 2 ? K.fmt(v * 12) + ' חודשים' : K.fmt(v, v < 10 ? 1 : 0) + ' שנים'; }
      out.set('בפריקה של ' + K.fmt(d.value) + '% הסוללה שורדת כ-<b>' + K.fmt(H.tidy2(n)) + '</b> מחזורים. במסלול נמוך, 14.6 מחזורים ביום: ' + yrs(n / 5332) + '. במסלול גאוסטציונרי, 90 בשנה: ' + yrs(n / 90) + '.');
    });
  });

  /* =====================================================================================
     3. Sizing the battery.
     ===================================================================================== */
  var CH = { li: ['ליתיום-יון', 130, function (d) { return H.cycles(d); }], nih: ['ניקל-מימן', 35, function (d) { return 40000 * Math.pow(0.35 / d, 2.3); }], nicd: ['ניקל-קדמיום', 30, function (d) { return 38000 * Math.pow(0.2 / d, 2.3); }] };
  Campus.sim('t4-size', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.85 : 0.42), chem = 'li', orb = 'leo';
    var oc = api.choice({ label: 'המסלול', options: [{ value: 'leo', label: 'נמוך: 35 דקות צל, 7 שנים' }, { value: 'geo', label: 'גאוסטציונרי: 70 דקות, 15 שנים' }], value: 'leo', onChange: function (v) { orb = v; } });
    var cc = api.choice({ label: 'סוג הסוללה', options: Object.keys(CH).map(function (k) { return { value: k, label: CH[k][0] }; }), value: 'li', onChange: function (v) { chem = v; } });
    var p = api.slider({ label: 'צריכה בצל', min: 50, max: 600, step: 10, value: 240, digits: 0, unit: 'ואט' });
    var d = api.slider({ label: 'עומק פריקה', min: 10, max: 90, step: 1, value: 50, digits: 0, unit: '%' });
    var out = api.readout();
    api.note('החלק הצבוע הוא מה שמרוקנים בכל צל. החלק הריק נשאר תמיד טעון, והוא מה ששומר על הסוללה. יעילות הפריקה: 90%.');
    api.onState(function (s) { if (s.o) { orb = s.o; oc.set(s.o); } if (s.c) { chem = s.c; cc.set(s.c); } if (s.p) p.set(s.p); if (s.d) d.set(s.d); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, te = orb === 'leo' ? 35 : 70, need = orb === 'leo' ? 37300 : 1350, E = p.value * te / 60 / 0.9, cap = E / (d.value / 100), kg = cap / CH[chem][1], n = CH[chem][2](d.value / 100), ok = n >= need * 0.985;
      ctx.clearRect(0, 0, w, h);
      var mx = 2400, side = Math.min(h - 60, w * 0.42), bh = side * Math.sqrt(Math.min(cap, mx) / mx), bw = bh * 0.8, cx = w * 0.27, y0 = h - 34;
      H.battery(ctx, cx - bw / 2, y0 - bh, bw, bh, 1, C.c + '55', C); H.rect(ctx, cx - bw / 2 + 4, y0 - bh + 4, bw - 8, (bh - 8) * d.value / 100, C.you + 'cc');
      K.text(ctx, K.fmt(H.tidy2(cap)) + ' ואט-שעה' + (cap > mx ? ' (גדולה מהציור)' : ''), cx, y0 + 16, C.text, K.LABEL, 'center', true);
      var X = w - 14, Bw = w * 0.42, bx = X - Bw, y = h * 0.16;
      K.text(ctx, 'מסה: ' + K.fmt(kg, 1) + ' ק"ג', X, y, C.text, K.SMALL, 'right', true); H.bar(ctx, bx, y + 10, Bw, 14, kg / 40, C.d, C);
      K.text(ctx, 'מחזורים שהסוללה שורדת: ' + K.fmt(H.tidy2(n)), X, y + h * 0.27, ok ? C.c : C.b, K.SMALL, 'right', true);
      var lg = function (v) { return Math.log(v / 300) / Math.log(4e5 / 300); }; H.bar(ctx, bx, y + h * 0.27 + 10, Bw, 14, lg(n), ok ? C.c : C.b, C);
      var nx = bx + Bw * (1 - lg(need)); K.line(ctx, nx, y + h * 0.27 + 10, nx, y + h * 0.27 + 29, C.text, 2, [4, 3]); K.text(ctx, 'דרושים ' + K.fmt(need), nx, y + h * 0.27 + 39, C.text, K.SMALL, 'center', true);
      out.set('בכל צל נפרקים ' + K.fmt(E) + ' ואט-שעה. הסוללה: <b>' + K.fmt(H.tidy2(cap)) + ' ואט-שעה, ' + K.fmt(kg, 1) + ' ק"ג</b>. ' + (ok ? 'היא שורדת את המשימה.' : '<b>היא לא תשרוד:</b> צריך פריקה רדודה יותר, כלומר סוללה גדולה יותר.'));
    });
  });

  /* =====================================================================================
     4. State of charge over a day: the balance has to close on every orbit.
     ===================================================================================== */
  Campus.sim('t4-orbit', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.85 : 0.44), N = 15;
    var pa = api.slider({ label: 'הלוחות נותנים באור', min: 200, max: 700, step: 1, value: 487, digits: 0, unit: 'ואט' });
    var p = api.slider({ label: 'הלוויין צורך', min: 100, max: 400, step: 5, value: 240, digits: 0, unit: 'ואט' });
    var out = api.readout();
    api.note('הסוללה של הלוויין שלנו, 800 ואט-שעה, לאורך 15 הקפות, קצת יותר מיממה. הפסים הכהים הם הצל. הקו המקווקו: 80%, הרצפה שתכננו לה.');
    api.onState(function (s) { if (s.pa) pa.set(s.pa); if (s.p) p.set(s.p); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 46, x1: w - 12, y0: 16, y1: h - 36, xmin: 0, xmax: N, ymin: 0, ymax: 1 }, P = H.plot(o), e = S.wh, pts = [[P.X(0), P.Y(1)]], k, i, dead = null, lost = 0, us = S.td / (S.te + S.td), min1 = 1, last = 1;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < N; k++) H.rect(ctx, P.X(k + us), o.y0, P.X(k + 1) - P.X(k + us), o.y1 - o.y0, C.line + '55');
      o.yt = [0, 0.2, 0.4, 0.6, 0.8, 1]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return K.fmt(v * 100) + '%'; });
      var net = (pa.value - p.value / H.PATH_D), gain = net > 0 ? net * H.PATH_E / 0.9 : net * H.PATH_D / 0.9;
      for (k = 0; k < N && dead == null; k++) for (i = 1; i <= 40; i++) {                // 26 steps of sunlight, then 14 of shadow, so both last exactly as long as they should
        var sun = i <= 26, u = sun ? us * i / 26 : us + (1 - us) * (i - 26) / 14, dtH = (sun ? S.td / 26 : S.te / 14) / 60, de = (sun ? gain : -p.value / 0.9) * dtH; e += de; if (e > S.wh) { lost += e - S.wh; e = S.wh; } if (e <= 0) { e = 0; dead = k + u; }
        pts.push([P.X(k + u), P.Y(e / S.wh)]); if (k === 0) min1 = Math.min(min1, e / S.wh); last = Math.min(k === N - 1 ? (i === 1 ? 1 : last) : 1, e / S.wh); if (dead != null) break;
      }
      K.line(ctx, o.x0, P.Y(0.8), o.x1, P.Y(0.8), C.muted, 1.5, [6, 5]);
      H.curve(ctx, pts, dead != null || last < min1 - 0.02 ? C.b : C.c, 3);
      if (dead != null) { K.dot(ctx, P.X(dead), P.Y(0), 7, C.b); K.tag(ctx, 'הלוויין נכבה', P.X(dead) - 8, P.Y(0) - 16, C.b, K.SMALL, 'right', true); }
      for (k = 0; k <= N; k += 3) K.text(ctx, String(k), P.X(k), o.y1 + 13, C.muted, K.NUMS);
      K.text(ctx, 'הקפות', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      var need = H.pArray(p.value, S.te, S.td), drop = p.value * S.te / 60 / 0.9, back = Math.max(-999, gain * S.td / 60);
      out.set('בצל נפרקים ' + K.fmt(drop) + ' ואט-שעה, ובאור אפשר להחזיר ' + K.fmt(Math.max(0, back)) + '. ' + (back >= drop - 0.6 ? '<b>המאזן נסגר</b>, והסוללה מתמלאת בכל הקפה.' : '<b>המאזן לא נסגר:</b> חסרים ' + K.fmt(drop - back) + ' ואט-שעה בכל הקפה' + (dead != null ? ', והסוללה מתרוקנת אחרי ' + K.fmt(dead * S.T / 60) + ' שעות.' : '.') + ' הלוחות היו צריכים לתת ' + K.fmt(need) + ' ואט.'));
    });
  });

  /* =====================================================================================
     5. One year of shadows: many short ones low, few long ones high, and the battery that each orbit needs.
     ===================================================================================== */
  Campus.sim('t4-year', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.56), t = 0, day = 0, YR = 365, PER = 1440 / S.T, geo = [], total = 0, k;
    /* minutes of shadow on every day of the year in the geostationary orbit: the Sun's height over the equator, day 0 = 1 January */
    for (k = 0; k < YR; k++) { var dec = 23.44 * Math.sin(2 * Math.PI * (k - 79) / 365.25), mn = K.eclipse(K.H_GEO, Math.abs(dec)) * 1436; geo.push(mn); if (mn > 0) total++; }
    var ROW = [['מסלול נמוך', S.te, function (d) { return d * PER; }, YR * PER, 'you'], ['גאוסטציונרי', 70, function (d) { var n = 0, i; for (i = 0; i < d; i++) if (geo[i] > 0) n++; return n; }, 90, 'a']];
    var lo = api.slider({ label: 'פריקה, מסלול נמוך', min: 10, max: 80, step: 1, value: 80, digits: 0, unit: '%' });
    var hi = api.slider({ label: 'פריקה, גאוסטציונרי', min: 10, max: 80, step: 1, value: 80, digits: 0, unit: '%' });
    var say = H.say(api.readout());
    api.note('אותו לוויין בשני המסלולים: 240 ואט בצל, סוללת ליתיום-יון. כל קו הוא צל אחד, והגובה שלו הוא אורך הצל. במסלול הנמוך יש כל כך הרבה צללים שהקווים מתחברים.');
    api.onState(function (s) { if (s.lo) lo.set(s.lo); if (s.geo) hi.set(s.geo); });
    H.alive(api, function (dt) { t += dt; day = (day + dt * YR / 16) % (YR + 40); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, d = Math.min(YR, day), res = [];
      ctx.clearRect(0, 0, w, h);
      ROW.forEach(function (R, i) {
        var y0 = i ? h * 0.52 : 6, hh = h * 0.44, D = (i ? hi : lo).value / 100, E = S.plan * R[1] / 60 / 0.9, cap = E / D, yrs = H.cycles(D) / R[3], goal = i ? 15 : S.years, ok = yrs >= goal * 0.985, col = C[R[4]];
        res.push([cap, yrs, ok]);
        /* the year */
        var o = { x0: nar ? 30 : 36, x1: nar ? w * 0.66 : w * 0.68, y0: y0 + 24, y1: y0 + hh - 20, xmin: 0, xmax: YR, ymin: 0, ymax: 80 }, P = H.plot(o), x;
        K.text(ctx, R[0], o.x1, y0 + 9, col, K.LABEL, 'right', true); K.text(ctx, K.fmt(Math.round(R[2](Math.floor(d)))) + ' צללים', o.x0, y0 + 9, C.text, '700 14px "Noto Sans Hebrew", sans-serif', 'left', true);
        o.yt = [0, 35, 70]; H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return String(v); }); K.line(ctx, o.x0, P.Y(35), o.x1, P.Y(35), 'rgba(255,255,255,0.07)', 1);
        if (!i) { H.rect(ctx, o.x0 + 1, P.Y(S.te), o.x1 - o.x0 - 2, o.y1 - P.Y(S.te), col + '26'); H.rect(ctx, o.x0 + 1, P.Y(S.te), P.X(d) - o.x0 - 1, o.y1 - P.Y(S.te), col + 'aa'); for (x = o.x0 + 3; x < P.X(d); x += 3) K.line(ctx, x, P.Y(S.te), x, o.y1, 'rgba(0,0,0,0.28)', 1); }
        else for (k = 0; k < YR; k++) if (geo[k] > 0) K.line(ctx, P.X(k + 0.5), o.y1, P.X(k + 0.5), P.Y(geo[k]), k < d ? col : col + '44', Math.max(0.8, (o.x1 - o.x0) / YR * 0.62));
        if (d < YR) K.line(ctx, P.X(d), o.y0, P.X(d), o.y1, C.text, 1.4);
        if (i) [['ינואר', 0.03], ['מרץ', 0.215], ['יוני', 0.46], ['ספטמבר', 0.725], ['דצמבר', 0.955]].forEach(function (q) { if (nar && q[1] !== 0.215 && q[1] !== 0.725) return; K.text(ctx, q[0], o.x0 + (o.x1 - o.x0) * q[1], o.y1 + 12, C.muted, K.SMALL, 'center', true); });
        /* the battery: as big as the depth of discharge asks for, and it drains with every shadow that passes */
        var bs = Math.sqrt(Math.min(cap, 2500) / 800), bh = Math.min(hh * 0.52, w * 0.13) * bs * 0.72, bw = bh * 0.86, cx = w * (nar ? 0.84 : 0.752), cy = y0 + hh * (nar ? 0.4 : 0.52), ph = i ? (geo[Math.floor(d) % YR] > 0 ? 0.5 - 0.5 * Math.cos(t * 6) : 0) : 0.5 - 0.5 * Math.cos(t * 9), lev = 1 - D * ph;
        H.battery(ctx, cx - bw / 2, cy - bh / 2, bw, bh, 1, ok ? C.c + '30' : C.b + '26', C); H.rect(ctx, cx - bw / 2 + 4, cy - bh / 2 + 4 + (bh - 8) * (1 - lev), bw - 8, (bh - 8) * lev, ok ? C.c : C.b);
        var tx = nar ? cx : w - 10, al = nar ? 'center' : 'right', ty = nar ? y0 + hh * 0.79 : cy - 12;
        K.text(ctx, K.fmt(H.tidy2(cap)) + (nar ? '' : ' ואט-שעה'), tx, ty, C.text, '700 ' + (nar ? 14 : 15) + 'px "Noto Sans Hebrew", sans-serif', al, true); if (nar) K.text(ctx, 'ואט-שעה', tx, ty + 15, C.text, K.SMALL, al, true);
        var life = yrs > 30 ? 'יותר מ-30 שנה' : yrs < 1 ? K.fmt(yrs * 12) + ' חודשים' : K.fmt(yrs, yrs < 10 ? 1 : 0) + ' שנים'; K.text(ctx, life, tx, ty + (nar ? 31 : 21), ok ? C.c : C.b, K.SMALL, al, true);
      });
      function yr(v) { return v > 30 ? 'יותר מ-30 שנה' : v < 1 ? K.fmt(v * 12) + ' חודשים' : K.fmt(v, v < 10 ? 1 : 0) + ' שנים'; }
      say(!res[0][2] ? 'במסלול הנמוך הסוללה <b>נשחקת אחרי ' + yr(res[0][1]) + '</b>, והמשימה נמשכת 7 שנים. צריך לרוקן אותה פחות.' : !res[1][2] ? 'בגאוסטציונרי הסוללה מחזיקה רק ' + yr(res[1][1]) + ', והמשימה שם נמשכת 15.'
        : 'שתי הסוללות שורדות את המשימה: <b>' + K.fmt(H.tidy2(res[0][0])) + ' ואט-שעה</b> במסלול הנמוך, <b>' + K.fmt(H.tidy2(res[1][0])) + '</b> בגאוסטציונרי.');
    });
  });
})();
