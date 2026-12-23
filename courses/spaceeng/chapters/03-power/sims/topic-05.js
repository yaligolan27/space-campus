/* Space engineering, chapter 3, topic 5: power without the Sun. Fuel cells, the heat of radioisotopes, and turning heat into
   electricity. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03;

  /* =====================================================================================
     1. A fuel cell at work, and what it weighs against a battery.
     ===================================================================================== */
  var FC = { perKWh: 0.37, cell: 17, wh: 130 };       // kg of hydrogen and oxygen per kWh; kg of cell per kW; battery Wh/kg
  Campus.sim('t5-fuelcell', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.2 : 0.52), t = 0;
    var p = H.logSlider(api, { label: 'הספק', min: 0.05, max: 20, value: 1, unit: 'קילוואט', format: function (v) { return K.fmt(v, v < 1 ? 2 : v < 10 ? 1 : 0); }, onInput: function () { api.redraw(); } });
    var d = H.logSlider(api, { label: 'משך המשימה', min: 0.1, max: 3000, value: 7, unit: 'ימים', format: function (v) { return K.fmt(v, v < 10 ? 1 : 0); }, onInput: function () { api.redraw(); } });
    var out = api.readout();
    api.note('המסות בלי מכלים וצנרת, שמוסיפים לתא הדלק עוד. סוללה: 130 ואט-שעה לכל ק"ג, בפריקה אחת מלאה. הפסים בסולם לוגריתמי.');
    api.onState(function (s) { if (s.p) p.set(s.p); if (s.d) d.set(s.d); });
    api.loop(function (dt) { t += dt; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, bw = nar ? w * 0.86 : w * 0.46, bh = nar ? h * 0.42 : h * 0.62, bx = nar ? w * 0.07 : 12, by = nar ? h * 0.13 : h * 0.24, mid = bx + bw / 2, k;
      ctx.clearRect(0, 0, w, h);
      H.round(ctx, bx + bw * 0.24, by, bw * 0.52, bh, 6, C.bg2, C.text, 2);
      H.rect(ctx, bx + bw * 0.27, by + 4, bw * 0.09, bh - 8, C.muted + '66'); H.rect(ctx, bx + bw * 0.64, by + 4, bw * 0.09, bh - 8, C.muted + '66'); H.rect(ctx, mid - bw * 0.1, by + 4, bw * 0.2, bh - 8, C.d + '22');
      K.text(ctx, 'מימן', bx + bw * 0.1, by + bh * 0.2, C.a, K.LABEL, 'center', true); K.text(ctx, 'חמצן', bx + bw * 0.9, by + bh * 0.2, C.b, K.LABEL, 'center', true); K.text(ctx, 'מים', bx + bw * 0.9, by + bh * 0.95, C.c, K.LABEL, 'center', true);
      var xa = bx + bw * 0.315, xb = bx + bw * 0.685, wy = by - h * 0.09; ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xa, by); ctx.lineTo(xa, wy); ctx.lineTo(xb, wy); ctx.lineTo(xb, by); ctx.stroke(); ctx.restore(); K.dot(ctx, mid, wy, 17, C.you + '33'); K.dot(ctx, mid, wy, 9, C.you);
      var v = 0.35;
      for (k = 0; k < 5; k++) {
        var u = (t * v + k / 5) % 1, y0 = by + bh * (0.34 + 0.1 * k);
        K.dot(ctx, bx + bw * (0.02 + 0.26 * u), y0, 4, C.a);                                                                           // hydrogen in
        K.dot(ctx, bx + bw * (0.98 - 0.26 * u), by + bh * (0.3 + 0.09 * k), 5, C.b);                                                    // oxygen in
        K.dot(ctx, bx + bw * (0.37 + 0.26 * u), y0, 3, C.you);                                                                          // ions cross
        if (k < 4) { var q = (t * v + k / 4) % 1, len = 2 * (by - wy) + xb - xa, s = q * len, ex = s < by - wy ? xa : s < by - wy + xb - xa ? xa + s - (by - wy) : xb, ey = s < by - wy ? by - s : s < by - wy + xb - xa ? wy : wy + s - (by - wy) - (xb - xa); K.dot(ctx, ex, ey, 3.5, C.a); }
        if (k < 3) { var g = (t * v * 0.8 + k / 3) % 1; K.dot(ctx, bx + bw * (0.7 + 0.24 * g), by + bh * (0.82 + 0.04 * Math.sin(k * 2 + g * 6)), 5, C.c); }
      }
      var E = p.value * 24 * d.value, fuel = E * FC.perKWh, cell = p.value * FC.cell, bat = E * 1000 / FC.wh, X = w - 12, Bw = nar ? w - 24 : w * 0.42, x0 = X - Bw, y = nar ? h * 0.7 : h * 0.3, st = nar ? h * 0.15 : h * 0.3, lg = function (m) { return Math.log(Math.max(1, m)) / Math.log(1e6); };
      K.text(ctx, 'תא דלק: ' + K.fmt(cell + fuel) + ' ק"ג', X, y - 10, C.c, K.SMALL, 'right', true); H.bar(ctx, x0, y, Bw, 14, lg(cell + fuel), C.c, C);
      K.text(ctx, 'סוללה: ' + K.fmt(bat) + ' ק"ג', X, y + st - 10, C.d, K.SMALL, 'right', true); H.bar(ctx, x0, y + st, Bw, 14, lg(bat), C.d, C);
      out.set('בסך הכול ' + K.fmt(E, E < 10 ? 1 : 0) + ' קילוואט-שעה. תא הדלק צורך <b>' + K.fmt(fuel, fuel < 10 ? 1 : 0) + ' ק"ג</b> של מימן וחמצן, ומשאיר אותה כמות של מים. סוללה לאותה אנרגיה, בפריקה אחת: ' + K.fmt(bat) + ' ק"ג.');
    });
  });

  /* =====================================================================================
     2. Heat from one kilogram of four isotopes over the years.
     ===================================================================================== */
  var ISO = { po: ['פולוניום-210', 141000, 0.379, 'b'], sr: ['סטרונציום-90', 930, 28.8, 'd'], pu: ['פלוטוניום-238', 570, 87.7, 'you'], am: ['אמריציום-241', 114, 432, 'c'] };
  Campus.sim('t5-decay', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.48), m = 'pu';
    var mc = api.choice({ label: 'האיזוטופ', options: Object.keys(ISO).map(function (k) { return { value: k, label: ISO[k][0] }; }), value: 'pu', onChange: function (v) { m = v; } });
    var y = api.slider({ label: 'שנים מאז ההכנה', min: 0, max: 50, step: 0.5, value: 0, digits: 1, unit: 'שנים' });
    var out = api.readout();
    api.note('החום שנותן ק"ג אחד של חומר טהור. ציר החום בסולם לוגריתמי. ביחידה אמיתית הדלק הוא תרכובת קרמית, ולכן כל ק"ג שלה נותן מעט פחות.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.y != null) y.set(s.y); });
    function heat(k, t) { return ISO[k][1] * Math.pow(2, -t / ISO[k][2]); }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, o = { x0: 60, x1: w - 12, y0: 16, y1: cv.h - 38, xmin: 0, xmax: 50, ymin: 10, ymax: 200000, ylog: true }, P = H.plot(o);
      ctx.clearRect(0, 0, w, cv.h); o.xt = [0, 10, 20, 30, 40, 50]; o.yt = [10, 100, 1000, 10000, 100000]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return K.fmt(v); });
      Object.keys(ISO).forEach(function (k) { var pts = [], t; for (t = 0; t <= 50; t += 0.25) { var v = heat(k, t); if (v < 10) break; pts.push([P.X(t), P.Y(v)]); } H.curve(ctx, pts, C[ISO[k][3]] + (k === m ? '' : '66'), k === m ? 4 : 2); });
      [['po', 4.2, 14, -4, 'left'], ['sr', 24, 0, -14, 'center'], ['pu', 44, 0, 14, 'center'], ['am', 24, 0, 14, 'center']].forEach(function (q) { var X = P.X(q[1]) + q[2], Y = q[0] === 'po' ? P.Y(9000) : P.Y(heat(q[0], q[1])) + q[3]; if (q[0] === 'pu') { X = P.X(41); Y = P.Y(heat('pu', 41)) - 13; } K.text(ctx, ISO[q[0]][0], X, Y, C[ISO[q[0]][3]], K.SMALL, q[4], true); });
      K.line(ctx, P.X(y.value), o.y0, P.X(y.value), o.y1, C.text, 1, [4, 4]); var hv = heat(m, y.value); if (hv >= 10) K.dot(ctx, P.X(y.value), P.Y(hv), 7, C[ISO[m][3]]);
      K.text(ctx, 'ואט של חום לק"ג', o.x1 - 8, o.y0 + 12, C.muted, K.SMALL, 'right', true); K.text(ctx, 'שנים', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      var hl = ISO[m][2] < 1 ? '138 ימים' : K.fmt(ISO[m][2], ISO[m][2] < 100 ? 1 : 0) + ' שנים';
      out.set(ISO[m][0] + ', זמן מחצית חיים של ' + hl + '. ' + (y.value ? 'אחרי ' + K.fmt(y.value, y.value % 1 ? 1 : 0) + ' שנים' : 'ביום ההכנה') + ' ק"ג אחד נותן <b>' + (hv < 1 ? 'פחות מוואט אחד' : K.fmt(hv) + ' ואט</b> של חום') + (hv < 1 ? '</b>' : '') + (y.value ? ', ' + K.fmt(hv / ISO[m][1] * 100, hv / ISO[m][1] < 0.1 ? 1 : 0) + '% ממה שנתן בהתחלה.' : '.'));
    });
  });

  /* =====================================================================================
     3. Heat into electricity, and the heat that has to leave.
     ===================================================================================== */
  var CONV = { te: ['צמדים תרמיים', 0.14], st: ['מנוע סטירלינג', 0.48] };    // share of the Carnot limit that each one reaches
  Campus.sim('t5-convert', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.44), k = 'te', t = 0;
    var kc = api.choice({ label: 'הממיר', options: Object.keys(CONV).map(function (x) { return { value: x, label: CONV[x][0] }; }), value: 'te', onChange: function (v) { k = v; } });
    var th = api.slider({ label: 'הצד החם', min: 300, max: 850, step: 2, value: 538, digits: 0, unit: '°C' });
    var tc = api.slider({ label: 'הצד הקר', min: 0, max: 250, step: 2, value: 210, digits: 0, unit: '°C' });
    var out = api.readout();
    api.note('מקור של 2,000 ואט חום, כמו בגנרטור של הרכבים על מאדים. רוחב הזרם הוא כמות האנרגיה. הצד הקר פולט את החום לחלל דרך מקרן, וככל שהוא קר יותר המקרן צריך להיות גדול יותר.');
    api.onState(function (s) { if (s.k) { k = s.k; kc.set(s.k); } if (s.h) th.set(s.h); if (s.c != null) tc.set(s.c); });
    api.loop(function (dt) { t += dt; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, Q = 2000, Th = th.value + 273, Tc = tc.value + 273, car = 1 - Tc / Th, eta = car * CONV[k][1], e = Q * eta, area = (Q - e) / (0.9 * 5.67e-8 * Math.pow(Tc, 4)), y0 = h * 0.2, W = h * 0.5, x1 = w * 0.3, x2 = w * 0.52, x3 = w * 0.8, ew = Math.max(3, W * eta), i;
      ctx.clearRect(0, 0, w, h);
      H.rect(ctx, 10, y0, x1 - 10, W, C.b + '88'); H.round(ctx, x1, y0 - 12, x2 - x1, W + 24, 8, C.bg2, C.text, 2);
      H.rect(ctx, x2, y0, x3 - x2, ew, C.you); H.rect(ctx, x2, y0 + ew + 14, x3 - x2, W - ew, C.b + '44');
      for (i = 0; i < 14; i++) { var u = (t * 0.35 + i / 14) % 1, yy = y0 + W * (((i * 0.618) % 1) * 0.9 + 0.05); K.dot(ctx, 10 + (x1 - 10) * u, yy, 3, C.b); var y2 = y0 + ew + 14 + (W - ew) * (((i * 0.618) % 1) * 0.9 + 0.05); K.dot(ctx, x2 + (x3 - x2) * u, y2, 3, C.b + 'aa'); }
      K.text(ctx, 'חום: 2,000 ואט', (10 + x1) / 2, y0 - 12, C.b, K.SMALL, 'center', true); (w < 520 ? CONV[k][0].split(' ') : [CONV[k][0]]).forEach(function (s, j, a) { K.text(ctx, s, (x1 + x2) / 2, y0 + W / 2 - 9 - 17 * (a.length - 1 - j), C.text, K.SMALL, 'center', true); });
      K.text(ctx, K.fmt(eta * 100, 1) + '%', (x1 + x2) / 2, y0 + W / 2 + 11, C.you, K.NUM, 'center');
      K.text(ctx, 'חשמל: ' + K.fmt(e) + ' ואט', x2 + 8, y0 - 12, C.you, K.SMALL, 'left', true); K.text(ctx, 'חום למקרן: ' + K.fmt(Q - e) + ' ואט', x2 + 8, y0 + W + 28, C.b, K.SMALL, 'left', true);
      var sc = Math.min(h * 0.62, w * 0.16) / 2.6, s = Math.sqrt(Math.min(area, 6.5)) * sc; H.rect(ctx, w * 0.9 - s / 2, y0 + W * 0.55 - s / 2, s, s, C.d + '88', C.d); K.text(ctx, 'מקרן', w * 0.9, y0 + W * 0.55 - s / 2 - 22, C.d, K.SMALL, 'center', true); K.text(ctx, K.fmt(area, 1) + ' מ"ר', w * 0.9, y0 + W * 0.55 - s / 2 - 8, C.d, K.SMALL, 'center', true);
      out.set('הגבול של הפיזיקה בין שתי הטמפרטורות: ' + K.fmt(car * 100) + '%. הממיר מגיע ל-<b>' + K.fmt(eta * 100, 1) + '%, כלומר ' + K.fmt(e) + ' ואט</b> של חשמל. את השאר צריך לפלוט ממקרן של ' + K.fmt(area, 1) + ' מ"ר.');
    });
  });
})();
