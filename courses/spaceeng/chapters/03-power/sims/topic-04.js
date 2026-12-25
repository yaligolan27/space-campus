/* Space engineering, chapter 3, topic 4: batteries. The energy balance orbit after orbit, and the shadows of a whole year. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;

  /* =====================================================================================
     4. State of charge over a day: the balance has to close on every orbit.
     ===================================================================================== */
  Campus.sim('t4-orbit', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.85 : 0.44), N = 15;
    var p = api.slider({ label: 'הלוויין צורך', min: 100, max: 400, step: 5, value: 240, digits: 0, unit: 'ואט' });
    var pa = api.slider({ label: 'הלוחות נותנים באור', min: 200, max: 700, step: 1, value: 487, digits: 0, unit: 'ואט' });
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
     Both batteries stand before the same camera, and a cylinder is 50 watt-hours in both, as in t4-size.
     ===================================================================================== */
  Campus.sim('t4-year', function (host, api) {
    var V = window.Sat3, L = window.Lab, C = api.colors, cv = L.canvas(api, K.narrow() ? 1.05 : 0.56), t = 0, day = 0, YR = 365, PER = 1440 / S.T, geo = [], total = 0, k, still = H.still(cv, C), ONE = 50;
    /* minutes of shadow on every day of the year in the geostationary orbit: the Sun's height over the equator, day 0 = 1 January */
    for (k = 0; k < YR; k++) { var dec = 23.44 * Math.sin(2 * Math.PI * (k - 79) / 365.25), mn = K.eclipse(K.H_GEO, Math.abs(dec)) * 1436; geo.push(mn); if (mn > 0) total++; }
    var ROW = [['מסלול נמוך', S.te, function (d) { return d * PER; }, YR * PER, 'you'], ['גאוסטציונרי', 70, function (d) { var n = 0, i; for (i = 0; i < d; i++) if (geo[i] > 0) n++; return n; }, 90, 'a']];
    var lo = api.slider({ label: 'פריקה, מסלול נמוך', min: 10, max: 80, step: 1, value: 80, digits: 0, unit: '%' });
    var hi = api.slider({ label: 'פריקה, גאוסטציונרי', min: 10, max: 80, step: 1, value: 80, digits: 0, unit: '%' });
    var say = H.say(api.readout());
    api.note('אותו לוויין בשני המסלולים: 240 ואט בצל, סוללת ליתיום-יון. כל גליל הוא 50 ואט-שעה, ובצהוב מה שצל אחד מרוקן. כל קו בגרף הוא צל אחד, והגובה שלו הוא אורך הצל. במסלול הנמוך יש כל כך הרבה צללים שהקווים מתחברים.');
    api.onState(function (s) { if (s.lo) lo.set(s.lo); if (s.geo) hi.set(s.geo); });
    H.alive(api, function (dt) { t += dt; day = (day + dt * YR / 16) % (YR + 40); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = L.small(cv) && !cv.low, d = Math.min(YR, day), res = [], bat = [];
      ctx.clearRect(0, 0, w, h);
      ROW.forEach(function (R, i) {
        var y0 = i ? h * 0.52 : 6, hh = h * 0.44, D = (i ? hi : lo).value / 100, E = S.plan * R[1] / 60 / 0.9, cap = E / D, yrs = H.cycles(D) / R[3], goal = i ? 15 : S.years, ok = yrs >= goal * 0.985, col = C[R[4]];
        res.push([cap, yrs, ok]);
        /* the year */
        var o = { x0: nar ? 30 : 36, x1: w * 0.6, y0: y0 + 24, y1: y0 + hh - 20, xmin: 0, xmax: YR, ymin: 0, ymax: 80 }, P = H.plot(o), x;
        K.text(ctx, R[0], o.x1, y0 + 9, col, K.LABEL, 'right', true); K.text(ctx, K.fmt(Math.round(R[2](Math.floor(d)))) + ' צללים', o.x0, y0 + 9, C.text, '700 14px "Noto Sans Hebrew", sans-serif', 'left', true);
        o.yt = [0, 35, 70]; H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return String(v); }); K.line(ctx, o.x0, P.Y(35), o.x1, P.Y(35), 'rgba(255,255,255,0.07)', 1);
        if (!i) { H.rect(ctx, o.x0 + 1, P.Y(S.te), o.x1 - o.x0 - 2, o.y1 - P.Y(S.te), col + '26'); H.rect(ctx, o.x0 + 1, P.Y(S.te), P.X(d) - o.x0 - 1, o.y1 - P.Y(S.te), col + 'aa'); for (x = o.x0 + 3; x < P.X(d); x += 3) K.line(ctx, x, P.Y(S.te), x, o.y1, 'rgba(0,0,0,0.28)', 1); }
        else for (k = 0; k < YR; k++) if (geo[k] > 0) K.line(ctx, P.X(k + 0.5), o.y1, P.X(k + 0.5), P.Y(geo[k]), k < d ? col : col + '44', Math.max(0.8, (o.x1 - o.x0) / YR * 0.62));
        if (d < YR) K.line(ctx, P.X(d), o.y0, P.X(d), o.y1, C.text, 1.4);
        if (i) [['ינואר', 0.03], ['מרץ', 0.215], ['יוני', 0.46], ['ספטמבר', 0.725], ['דצמבר', 0.955]].forEach(function (q) { if (nar && q[1] !== 0.215 && q[1] !== 0.725) return; K.text(ctx, q[0], o.x0 + (o.x1 - o.x0) * q[1], o.y1 + 12, C.muted, K.SMALL, 'center', true); });
        /* the battery: as many cells as the depth of discharge asks for. The yellow part is what one shadow empties and the light fills again */
        var bx = w * (nar ? 0.62 : 0.615), bw = nar ? w - bx - 2 : w * 0.175, bh = nar ? hh - 52 : hh, ph = !i || geo[Math.floor(d) % YR] > 0 ? H.breath(t, i ? 3.2 : 1.6) : 0;
        bat.push({ q: { x: bx, y: y0, w: bw, h: bh }, N: K.clamp(Math.round(cap / ONE), 1, 64), D: D, fill: Math.round((1 - ph) * 10) / 10, col: ok ? C.c : C.b });
        var tx = nar ? bx + bw / 2 : w - 10, al = nar ? 'center' : 'right', ty = nar ? y0 + bh + 10 : y0 + hh / 2 - 10;
        K.text(ctx, K.fmt(H.tidy2(cap)) + (nar ? '' : ' ואט-שעה'), tx, ty, C.text, '700 ' + (nar ? 14 : 15) + 'px "Noto Sans Hebrew", sans-serif', al, true); if (nar) K.text(ctx, 'ואט-שעה', tx, ty + 15, C.text, K.SMALL, al, true);
        K.text(ctx, yr(yrs), tx, ty + (nar ? 31 : 21), ok ? C.c : C.b, K.SMALL, al, true);
      });
      still(bat.map(function (b) { return [b.N, b.D, b.fill, b.col].join(); }).join('/'), function (g) {
        bat.forEach(function (b) {
          var m = Math.max(2, Math.round(Math.sqrt(b.N / 2.4))), a = Math.ceil(b.N / m), c = H.eye(b.q, [0.9, -4.2, 1.9], [0, 0, 0.1], [[-0.46, -0.16, 0], [0.46, -0.16, 0], [-0.46, 0.16, 0.33], [0.46, 0.16, 0.33]], 0.02, true);
          V.draw(g, { cam: c, items: H.cells([0, 0, 0.012], 1, 1 - b.D, b.col, { n: a, m: m, count: b.N, used: b.D * b.fill, usedColor: C.you }), sun: [-0.45, -0.6, 0.85], shine: 0.35, amb: 0.36, shadow: 0 });
        });
      });
      function yr(v) { return v > 30 ? 'יותר מ-30 שנה' : v < 1 ? K.fmt(v * 12) + ' חודשים' : K.fmt(v, v < 10 ? 1 : 0) + ' שנים'; }
      say(!res[0][2] ? 'במסלול הנמוך הסוללה <b>נשחקת אחרי ' + yr(res[0][1]) + '</b>, והמשימה נמשכת 7 שנים. צריך לרוקן אותה פחות.' : !res[1][2] ? 'בגאוסטציונרי הסוללה מחזיקה רק ' + yr(res[1][1]) + ', והמשימה שם נמשכת 15.'
        : 'שתי הסוללות שורדות את המשימה: <b>' + K.fmt(H.tidy2(res[0][0])) + ' ואט-שעה</b> במסלול הנמוך, <b>' + K.fmt(H.tidy2(res[1][0])) + '</b> בגאוסטציונרי.');
    });
  });
})();
