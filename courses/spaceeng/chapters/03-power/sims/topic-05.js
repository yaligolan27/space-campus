/* Space engineering, chapter 3, topic 5: power without the Sun. The heat of radioisotopes.
   The other drawings of this topic are in c5-topic-05.js. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03;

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

})();
