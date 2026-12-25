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
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('החום שנותן ק"ג אחד של חומר טהור. ציר החום בסולם לוגריתמי. ביחידה אמיתית הדלק הוא תרכובת קרמית, ולכן כל ק"ג שלה נותן מעט פחות.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.y != null) y.set(s.y); });
    function heat(k, t) { return ISO[k][1] * Math.pow(2, -t / ISO[k][2]); }
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, o = { x0: 60, x1: w - 12, y0: 16, y1: cv.h - 38, xmin: 0, xmax: 50, ymin: 10, ymax: 200000, ylog: true }, P = H.plot(o);
      ctx.clearRect(0, 0, w, cv.h); o.xt = [0, 10, 20, 30, 40, 50]; o.yt = [10, 100, 1000, 10000, 100000]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return K.fmt(v); });
      Object.keys(ISO).forEach(function (k) { var pts = [], t; for (t = 0; t <= 50; t += 0.25) { var v = heat(k, t); if (v < 10) break; pts.push([P.X(t), P.Y(v)]); } H.curve(ctx, pts, C[ISO[k][3]] + (k === m ? '' : '66'), k === m ? 4 : 2); });
      [['po', 4.2, 14, -4, 'left'], ['sr', 24, 0, -14, 'center'], ['pu', 44, 0, 14, 'center'], ['am', 24, 0, 14, 'center']].forEach(function (q) { var X = P.X(q[1]) + q[2], Y = q[0] === 'po' ? P.Y(9000) : P.Y(heat(q[0], q[1])) + q[3]; if (q[0] === 'pu') { X = P.X(41); Y = P.Y(heat('pu', 41)) - 13; } K.text(ctx, ISO[q[0]][0], X, Y, C[ISO[q[0]][3]], K.SMALL, q[4], true); });
      K.line(ctx, P.X(y.value), o.y0, P.X(y.value), o.y1, C.text, 1, [4, 4]); var hv = heat(m, y.value); if (hv >= 10) K.dot(ctx, P.X(y.value), P.Y(hv), 7, C[ISO[m][3]]);
      K.text(ctx, 'ואט של חום לק"ג', o.x1 - 8, o.y0 + 12, C.muted, K.SMALL, 'right', true); K.text(ctx, 'שנים', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      /* a pellet of the chosen isotope, as hot as it still is: every spark is an alpha particle that stops in it, or near it */
      var hot = K.clamp(Math.log(Math.max(hv, 10) / 10) / Math.log(15000), 0, 1), gx = o.x1 - Math.min(74, w * 0.16), gy = P.Y(9000), gr = Math.min(17, w * 0.045), gg = ctx.createRadialGradient(gx, gy, gr * 0.4, gx, gy, gr * 2.6), k0;
      gg.addColorStop(0, 'rgba(255,140,60,' + (0.75 * hot + 0.05).toFixed(3) + ')'); gg.addColorStop(1, 'rgba(255,140,60,0)'); ctx.save(); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(gx, gy, gr * 2.6, 0, 7); ctx.fill(); ctx.restore();
      H.round(ctx, gx - gr, gy - gr * 0.75, 2 * gr, 1.5 * gr, 5, 'rgb(' + Math.round(70 + 185 * hot) + ',' + Math.round(64 + 80 * hot) + ',' + Math.round(70 - 10 * hot) + ')', C.text, 1.4);
      for (k0 = 0; k0 < Math.round(1 + 13 * hot); k0++) { var c0 = mt * 0.9 + k0 * 0.618, uu = c0 % 1, an = (Math.floor(c0) * 2.4 + k0 * 1.7) % 6.2832, r1 = gr * (0.9 + 1.5 * uu); ctx.save(); ctx.globalAlpha = (1 - uu) * 0.95; K.dot(ctx, gx + Math.cos(an) * r1, gy + Math.sin(an) * r1, 2.1, '#ffd9a0'); ctx.restore(); }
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

  /* =====================================================================================
     4. A small reactor: the reflectors around the core decide how many neutrons come back.
     After SNAP-10A (1965): turned away for the launch, turned in by command from the ground; about 530 W of electricity.
     The neutrons are a picture of the idea, not a calculation of a real core.
     ===================================================================================== */
  Campus.sim('t5-reactor', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.52), CRIT = 0.6, TOP = 530, P = 0, t = 0, N = [], F = [], src = 0, log = [], seed = 7, x0 = 0;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var x = api.slider({ label: 'המחזירים פונים אל הליבה', min: 0, max: 100, step: 1, value: 0, digits: 0, unit: '%' });
    api.button('בשיגור', function () { x.set(0); }); api.button('במסלול', function () { x.set(100); });
    var say = H.say(api.readout());
    api.note('להמחשה, לפי הכור SNAP-10A מ-1965. חץ קטן הוא נייטרון, והבזק הוא ביקוע. בכור אמיתי גם החום מאט את התגובה, ולכן ההספק נעצר ברמה קבועה.');
    api.onState(function (s) { if (s.x != null) x.set(s.x); });
    function goal() { return Math.max(0, (x.value / 100 - CRIT) / (1 - CRIT)) * TOP; }
    function split(px, py) { F.push([px, py, 0]); for (var i = 0, n = rnd() < 0.5 ? 2 : 3; i < n; i++) { var a = rnd() * 6.2832; N.push([px, py, Math.cos(a), Math.sin(a), 0.25 + rnd() * 1.5, 0]); } }
    /* lengths in core radii */
    function step(dt) {
      t += dt; P += (goal() - P) * Math.min(1, dt / 1.3); var want = 3 + 34 * P / TOP, k, q, r;
      src -= dt; if (src <= 0) { src = P > 15 ? 0.32 - 0.2 * P / TOP : 1.1; if (N.length < want) { r = Math.sqrt(rnd()) * 0.8; var a = rnd() * 6.2832; split(r * Math.cos(a), r * Math.sin(a)); } }
      for (k = N.length - 1; k >= 0; k--) {
        q = N[k]; q[0] += q[2] * dt * 1.05; q[1] += q[3] * dt * 1.05; q[4] -= dt * 1.05; r = Math.hypot(q[0], q[1]);
        if (!q[5] && r < 0.97 && q[4] < 0) { N.splice(k, 1); if (N.length < want && rnd() < (P > 15 ? 0.55 : 0.2)) split(q[0], q[1]); continue; }
        if (!q[5] && r > 1.02) {                                     // at the edge: a reflector that faces the core sends it back
          if (rnd() < x.value / 100 * 0.9) { var d = q[2] * q[0] / r + q[3] * q[1] / r, e = (rnd() - 0.5) * 0.9, c = Math.cos(e), s = Math.sin(e), vx = q[2] - 2 * d * q[0] / r, vy = q[3] - 2 * d * q[1] / r; q[2] = vx * c - vy * s; q[3] = vx * s + vy * c; q[0] *= 1 / r; q[1] *= 1 / r; q[4] = 0.3 + rnd(); }
          else q[5] = 1;
        }
        if (r > 2.1) N.splice(k, 1);
      }
      for (k = F.length - 1; k >= 0; k--) { F[k][2] += dt; if (F[k][2] > 0.45) F.splice(k, 1); }
      x0 += dt; if (x0 > 0.12) { x0 = 0; log.push(P); if (log.length > 110) log.shift(); }
    }
    for (var k0 = 0; k0 < 60; k0++) step(0.05);
    H.alive(api, step);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, cx = nar ? w * 0.5 : w * 0.27, cy = nar ? h * 0.31 : h * 0.5, R = nar ? Math.min(w * 0.2, h * 0.19) : Math.min(w * 0.15, h * 0.29), k, i, j, u = P / TOP;
      ctx.clearRect(0, 0, w, h);
      /* the core: its fuel rods, warmer as the power grows */
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.9); g.addColorStop(0, 'rgba(255,150,80,' + (0.55 * u).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,150,80,0)'); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.9, 0, 7); ctx.fill(); ctx.restore();
      K.dot(ctx, cx, cy, R, '#131c2e'); K.ring(ctx, cx, cy, R, C.text, 2);
      for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) { if (Math.abs(i + j) > 3) continue; K.dot(ctx, cx + (i + j / 2) * R * 0.27, cy + j * R * 0.234, R * 0.095, 'rgb(' + Math.round(74 + 181 * u) + ',' + Math.round(90 + 66 * u) + ',' + Math.round(116 - 26 * u) + ')'); }
      /* four reflectors that turn: the bright half throws neutrons back */
      for (i = 0; i < 4; i++) {
        var a = Math.PI / 4 + i * Math.PI / 2, dx = cx + Math.cos(a) * R * 1.5, dy = cy + Math.sin(a) * R * 1.5, rr = R * 0.4, to = a + Math.PI * x.value / 100;      // 0: the bright half looks away; 100: at the core
        K.dot(ctx, dx, dy, rr, '#1a2438'); ctx.save(); ctx.fillStyle = '#c9d6ea'; ctx.beginPath(); ctx.arc(dx, dy, rr * 0.92, to - Math.PI / 2, to + Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore(); K.ring(ctx, dx, dy, rr, C.muted, 1.5);
      }
      F.forEach(function (f) { var z = f[2] / 0.45; ctx.save(); ctx.globalAlpha = 1 - z; K.dot(ctx, cx + f[0] * R, cy + f[1] * R, R * (0.09 + 0.2 * z), '#ffd98a'); K.dot(ctx, cx + f[0] * R, cy + f[1] * R, R * 0.07, '#ffffff'); ctx.restore(); });
      N.forEach(function (q) { var X = cx + q[0] * R, Y = cy + q[1] * R, L = R * 0.13, r = Math.hypot(q[0], q[1]); ctx.save(); ctx.globalAlpha = r > 1.4 ? Math.max(0, 1 - (r - 1.4) / 0.7) : 1; K.line(ctx, X - q[2] * L, Y - q[3] * L, X, Y, C.a, 2); K.dot(ctx, X, Y, 2.3, '#d5efff'); ctx.restore(); });
      K.text(ctx, 'ליבה', cx, cy + R * 1.18 + 4, C.muted, K.SMALL, 'center', true);
      /* electric power over the last seconds */
      var o = { x0: nar ? 44 : w * 0.6, x1: w - 14, y0: nar ? h * 0.67 : 38, y1: h - (nar ? 26 : 30), xmin: 0, xmax: 109, ymin: 0, ymax: 600 }, Q = H.plot(o), pts = [], off = 110 - log.length;
      o.yt = [0, 200, 400, 600]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return String(v); });
      log.forEach(function (v, n) { pts.push([Q.X(n + off), Q.Y(v)]); });
      if (pts.length > 1) { ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], o.y1); pts.forEach(function (z) { ctx.lineTo(z[0], z[1]); }); ctx.lineTo(pts[pts.length - 1][0], o.y1); ctx.closePath(); ctx.fillStyle = C.you + '26'; ctx.fill(); ctx.restore(); H.curve(ctx, pts, C.you, 3); K.dot(ctx, pts[pts.length - 1][0], Q.Y(P), 5, C.b); }
      K.text(ctx, 'חשמל, בוואט', o.x1, o.y0 - 14, C.muted, K.SMALL, 'right', true); K.text(ctx, 'השניות האחרונות', (o.x0 + o.x1) / 2, o.y1 + 14, C.muted, K.SMALL, 'center', true);
      var v = x.value / 100, T = goal(), born = Math.min(10, 4 + 6 * v / CRIT);
      say(v < 0.02 ? 'המחזירים מופנים החוצה, והנייטרונים בורחים. <b>אין תגובת שרשרת</b>, והליבה קרה.' : T <= 0 ? 'מכל 10 ביקועים נולדים רק כ-' + K.fmt(born) + ' ביקועים חדשים. <b>התגובה דועכת.</b>' : 'מכל 10 ביקועים נולדים 10 חדשים: תגובה יציבה, כ-<b>' + K.fmt(Math.round(T / 10) * 10) + ' ואט</b> של חשמל. ההטיה של המחזירים קובעת כמה.');
    });
  });

  /* =====================================================================================
     5. Voyager 1 lives with less every year: the power of its generators, and the instruments that were turned off.
     Power: a smooth line through 470 W at launch and 252 W at the start of 2016 (halving in 43 years: plutonium and worn thermocouples).
     Dates: NASA's table of the instruments, updated 17 April 2026.
     ===================================================================================== */
  var T0 = 1977.68, NOW = 2026.9, INS = [['מצלמות', 1990.12], ['על-סגול', 2016.3], ['תת-אדום', 1998.42], ['קיטוב האור', 1980.08], ['רדיו מכוכבי לכת', 2008.04], ['פלזמה', 2007.09], ['קרינה קוסמית', 2025.15], ['חלקיקים טעונים', 2026.29], ['שדה מגנטי', 9999], ['גלי פלזמה', 9999]];
  INS.sort(function (a, b) { return a[1] - b[1]; });
  var FAR = [[1977.68, 1], [1979.17, 5.2], [1980.87, 9.5], [1990.12, 40], [2004.96, 94], [2012.65, 121.6], [2026.9, 172]];      // astronomical units from the Sun
  Campus.sim('t5-voyager', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.66);
    var y = api.slider({ label: 'השנה', min: T0, max: NOW, step: 0.1, value: NOW, format: function (v) { return String(Math.floor(v + 0.06)); }, unit: '' });
    var say = H.say(api.readout());
    api.note('Voyager 1. ההספק: עקומה חלקה דרך שני ערכים שפורסמו, 470 ואט בשיגור ו-252 בתחילת 2016. תאריכי הכיבוי: נאס"א, אפריל 2026. שני מכשירים, קיטוב האור ופלזמה, כובו כי התקלקלו.');
    api.onState(function (s) { if (s.y) y.set(s.y); });
    function watts(v) { return 470 * Math.exp(-0.01625 * (v - T0)); }
    function au(v) { for (var k = 1; k < FAR.length; k++) if (v <= FAR[k][0]) return FAR[k - 1][1] + (FAR[k][1] - FAR[k - 1][1]) * (v - FAR[k - 1][0]) / (FAR[k][0] - FAR[k - 1][0]); return 172; }
    function box() { return cv.low ? { x0: cv.w * 0.5 + 36, x1: cv.w - 12, y0: 12, y1: cv.h - 24, xmin: 1977, xmax: 2027, ymin: 0, ymax: 500 } : { x0: 44, x1: cv.w - 14, y0: 14, y1: cv.h * 0.45, xmin: 1977, xmax: 2027, ymin: 0, ymax: 500 }; }
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(y.value), P.Y(watts(y.value))]; }, set: function (x) { y.set(K.clamp(H.plot(box()).XI(x), T0, NOW)); }, r: 20 }]);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, low = cv.low, o = box(), P = H.plot(o), v = y.value, X = P.X(v), pts = [], k, on = 0, W = watts(v);
      /* the instruments: under the graph on its own years, or beside it in a low place */
      var Q = low ? H.plot({ x0: 10, x1: w * 0.5 - 8, y0: 0, y1: h, xmin: 1977, xmax: 2027, ymin: 0, ymax: 1 }) : P, XQ = Q.X(v);
      ctx.clearRect(0, 0, w, h); o.yt = [0, 100, 200, 300, 400, 500]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (z) { return String(z); });
      for (k = 0; k <= 80; k++) { var yy = T0 + (NOW - T0) * k / 80; pts.push([P.X(yy), P.Y(watts(yy))]); }
      ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], P.Y(200)); pts.forEach(function (z) { if (z[0] <= X + 0.5) ctx.lineTo(z[0], z[1]); }); ctx.lineTo(X, P.Y(W)); ctx.lineTo(X, P.Y(200)); ctx.closePath(); ctx.fillStyle = C.c + '2e'; ctx.fill(); ctx.restore();
      H.rect(ctx, o.x0 + 1, P.Y(200), o.x1 - o.x0 - 2, o.y1 - P.Y(200) - 1, C.line + '55'); K.line(ctx, o.x0, P.Y(200), o.x1, P.Y(200), C.text, 1.4, [6, 5]);
      K.text(ctx, low ? 'החללית עצמה: כ-200 ואט' : 'החללית עצמה, בלי אף מכשיר: כ-200 ואט', (o.x0 + o.x1) / 2, P.Y(100), C.muted, K.SMALL, 'center', true); K.text(ctx, 'ההספק, בוואט', o.x1 - 8, o.y0 + 13, C.muted, K.SMALL, 'right', true);
      H.curve(ctx, pts, C.you, 3);
      /* one line for each instrument, from the launch to the day it was turned off */
      var y0 = low ? 6 : o.y1 + 8, rh = (h - y0 - 20) / INS.length, bh = Math.min(rh - 3, 15), fs = '600 ' + (rh < 15 ? 10.5 : 12) + 'px "Noto Sans Hebrew", sans-serif';
      INS.forEach(function (q, i) {
        var yy = y0 + rh * i + rh / 2, end = Math.min(q[1], NOW), xa = Q.X(T0), xe = Q.X(end), live = v < q[1]; if (live) on++;
        H.round(ctx, xa, yy - bh / 2, Math.max(4, xe - xa), bh, 3, C.line + '88', null); if (v > T0) H.round(ctx, xa, yy - bh / 2, Math.max(4, Math.min(XQ, xe) - xa), bh, 3, live ? C.c + 'bb' : C.muted + '66', null);
        if (live) K.dot(ctx, Math.max(xa + 3, XQ), yy, 3.8, C.c);
        var inside = xe - xa > 118; K.text(ctx, q[0], inside ? xa + 7 : xe + 7, yy + 0.5, live ? C.text : inside ? 'rgba(255,255,255,0.62)' : C.muted, fs, 'left', true);
      });
      K.line(ctx, X, o.y0, X, low ? o.y1 : h - 18, C.b, 1.6, [4, 4]); if (low) K.line(ctx, XQ, 4, XQ, h - 18, C.b, 1.6, [4, 4]); K.dot(ctx, X, P.Y(W), 6.5, C.b); g.paint(ctx, C.b);
      [1980, 1990, 2000, 2010, 2020].forEach(function (z) { K.text(ctx, String(z), P.X(z), h - 8, C.muted, K.NUMS); if (low) K.text(ctx, String(z), Q.X(z), h - 8, C.muted, K.NUMS); });
      var d = au(v), weak = d * d;
      say('ב-' + Math.floor(v + 0.06) + ': כ-<b>' + K.fmt(W) + ' ואט</b>, ו-<b>' + on + ' מתוך 10</b> מכשירים פועלים. ' + (d < 1.6 ? 'השמש עוד קרובה.' : 'האור שם חלש פי ' + K.fmt(H.tidy2(weak)) + ' מאשר אצלנו.'));
    });
  });
})();
