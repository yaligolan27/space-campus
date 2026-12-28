/* Space engineering, chapter 3, topic 5: power without the Sun. The heat of radioisotopes.
   The other drawings of this topic are in c5-topic-05.js. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03;

  /* =====================================================================================
     2. One kilogram of each of four isotopes: how hot every lump still is, and beside them the graph of its heat over the years.
     The lump at ten temperatures is one picture, fuel-heat (tools/figures3d/fuel.py): the drawing goes from one to the next as the heat falls.
     ===================================================================================== */
  var ISO = { po: ['פולוניום-210', 141000, 0.379, 'b'], sr: ['סטרונציום-90', 930, 28.8, 'd'], pu: ['פלוטוניום-238', 570, 87.7, 'you'], am: ['אמריציום-241', 114, 432, 'c'] };
  var HOT = [760, 800, 900, 1000, 1120, 1300, 1600, 2100, 2900, 4100];
  Campus.sim('t5-decay', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, K.narrow() ? 1.04 : 0.52), m = 'pu', cells = [];
    var mc = api.choice({ label: 'האיזוטופ', options: Object.keys(ISO).map(function (k) { return { value: k, label: ISO[k][0] }; }), value: 'pu', onChange: function (v) { m = v; } });
    var y = api.slider({ label: 'שנים מאז ההכנה', min: 0, max: 50, step: 0.5, value: 0, digits: 1, unit: 'שנים' });
    var say = H.say(api.readout());
    api.note('ק"ג אחד של חומר טהור מכל סוג, וציר החום בסולם לוגריתמי. הגושים מצוירים זהים כדי להשוות, והצבע הוא לפי הטמפרטורה שגוש כזה מגיע אליה בחלל. פולוניום בכמות כזאת היה נמס מיד. ביחידה אמיתית הדלק הוא תרכובת קרמית, ולכן כל ק"ג שלה נותן מעט פחות.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.y != null) y.set(s.y); });
    api.drag(cv, { low: true, start: function (px, py) { cells.some(function (c) { if (Math.abs(px - c.x) > c.w / 2 || Math.abs(py - c.y) > c.h / 2) return false; m = c.k; mc.set(m); return true; }); return false; } });
    function heat(k, t) { return ISO[k][1] * Math.pow(2, -t / ISO[k][2]); }
    /* a lump of a kilogram has sides of about 100 square centimetres together, and in space it loses its heat only by shining */
    function degrees(v) { return Math.pow(v / (0.8 * 5.67e-8 * 0.01), 0.25); }
    function lump(ctx, v, x, yy, z) {
      var im = S.shot('fuel-heat', function () { api.redraw(); }), T = degrees(v), i = 0, a; if (!im) { ctx.canvas.waits = true; return; }
      while (i < HOT.length - 2 && T > HOT[i + 1]) i++;
      a = im.width / 5; [[i, 1], [i + 1, K.clamp((T - HOT[i]) / (HOT[i + 1] - HOT[i]), 0, 1)]].forEach(function (q) {
        if (q[1] < 0.02) return; ctx.save(); ctx.globalAlpha *= q[1]; ctx.drawImage(im, q[0] % 5 * a, Math.floor(q[0] / 5) * a, a, a, x - z / 2, yy - z * 0.47, z, z); ctx.restore();
      });
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = L.small(cv) && !cv.low, n = nar ? 4 : 2, A = nar ? { x: 0, y: 0, w: w, h: Math.min(h * 0.46, w * 0.36) } : { x: w * 0.6, y: 0, w: w * 0.4, h: h };
      var o = { x0: 58, x1: nar ? w - 12 : A.x - 18, y0: nar ? A.h + 14 : 14, y1: h - 38, xmin: 0, xmax: 50, ymin: 10, ymax: 200000, ylog: true }, P = H.plot(o), hv = heat(m, y.value);
      ctx.clearRect(0, 0, w, h); cells = [];
      R.inside(ctx, A, function () {
        L.rect(ctx, A.x, A.y, A.w, A.h, '#05070d'); S.onBox(ctx, A.x, A.y, A.w, A.h);
        Object.keys(ISO).forEach(function (k, i) {
          var cw = A.w / n, ch = A.h * n / 4, x = A.x + A.w - cw * (i % n + 0.5), y0 = A.y + ch * Math.floor(i / n), z = Math.min(cw * 1.44, (ch - 50) / 0.58), v = heat(k, y.value), on = k === m;
          cells.push({ k: k, x: x, y: y0 + ch / 2, w: cw, h: ch });
          lump(ctx, v, x, y0 + (ch - 37) / 2 + 1, z);
          K.text(ctx, ISO[k][0], x, y0 + ch - 29, C[ISO[k][3]], on ? '700 13px "Noto Sans Hebrew", sans-serif' : K.SMALL, 'center', true);
          K.text(ctx, v < 1 ? 'כמעט 0' : K.fmt(v) + ' ואט', x, y0 + ch - 12, on ? C.text : C.muted, on ? '700 14px "Noto Sans Hebrew", sans-serif' : K.SMALL, 'center', true);
        });
      });
      o.xt = [0, 10, 20, 30, 40, 50]; o.yt = [10, 100, 1000, 10000, 100000]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return K.fmt(v); });
      Object.keys(ISO).forEach(function (k) { var pts = [], t; for (t = 0; t <= 50; t += 0.25) { var v = heat(k, t); if (v < 10) break; pts.push([P.X(t), P.Y(v)]); } H.curve(ctx, pts, C[ISO[k][3]] + (k === m ? '' : '66'), k === m ? 4 : 2); });
      K.line(ctx, P.X(y.value), o.y0, P.X(y.value), o.y1, C.text, 1, [4, 4]);
      /* the names of the curves; the line of the year passes behind them */
      [['po', 4.2, 50, 0], ['sr', 22, 0, -14], ['pu', 41, 0, -14], ['am', 22, 0, 14]].forEach(function (q) { L.pill(ctx, ISO[q[0]][0], P.X(q[1]) + q[2], q[0] === 'po' ? P.Y(9000) : P.Y(heat(q[0], q[1])) + q[3], C[ISO[q[0]][3]], { h: 16, 'in': { x: o.x0, y: o.y0, w: o.x1 - o.x0, h: o.y1 - o.y0 }, bg: C.bg, font: K.SMALL }); });
      if (hv >= 10) K.dot(ctx, P.X(y.value), P.Y(hv), 7, C[ISO[m][3]]);
      K.text(ctx, 'ואט של חום לק"ג', o.x1 - 8, o.y0 + 12, C.muted, K.SMALL, 'right', true); K.text(ctx, 'שנים', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      var hl = ISO[m][2] < 1 ? '138 ימים' : K.fmt(ISO[m][2], ISO[m][2] < 100 ? 1 : 0) + ' שנים';
      say(ISO[m][0] + ', זמן מחצית חיים של ' + hl + '. ' + (y.value ? 'אחרי ' + K.fmt(y.value, y.value % 1 ? 1 : 0) + ' שנים' : 'ביום ההכנה') + ' ק"ג אחד נותן <b>' + (hv < 1 ? 'פחות מוואט אחד' : K.fmt(hv) + ' ואט</b> של חום') + (hv < 1 ? '</b>' : '') + (y.value ? ', ' + (hv / ISO[m][1] < 0.0005 ? 'כמעט כלום לעומת מה שנתן בהתחלה.' : K.fmt(hv / ISO[m][1] * 100, hv / ISO[m][1] < 0.1 ? 1 : 0) + '% ממה שנתן בהתחלה.') : '.'));
    });
  });

})();
