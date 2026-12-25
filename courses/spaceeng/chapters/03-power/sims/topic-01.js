/* Space engineering, chapter 3, topic 1: how strong sunlight is, near the Sun and far from it.
   Needs sims/00-kit.js (window.HN03) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;

  /* =====================================================================================
     2. Sunlight on one square metre, at every distance from the Sun.
     ===================================================================================== */
  var PLANETS = [['חמה', 0.387], ['נוגה', 0.723], ['כדור הארץ', 1], ['מאדים', 1.524], ['צדק', 5.203], ['שבתאי', 9.58], ['אורנוס', 19.2], ['נפטון', 30.07]];
  Campus.sim('t1-sunlight', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.47);
    var d = H.logSlider(api, { label: 'מרחק מהשמש', min: 0.3, max: 35, value: 1, unit: 'מרחקי ארץ-שמש', format: function (v) { return K.fmt(v, v < 10 ? 2 : 1); }, onInput: function () { api.redraw(); } });
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('שני הצירים בסולם לוגריתמי: כל קו הוא פי 10. גררו את הנקודה, או לחצו על שם של כוכב לכת.');
    api.onState(function (s) { if (s.d) d.set(s.d); });
    function box() { return { x0: 54, x1: cv.w - 14, y0: 18, y1: cv.h - H.foot(cv.w), xmin: 0.3, xmax: 35, ymin: 0.8, ymax: 20000, xlog: true, ylog: true }; }
    var g = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(d.value), P.Y(H.flux(d.value))]; }, set: function (x) { d.set(H.plot(box()).XI(x)); }, r: 20 }], { hint: 'גררו לאורך הקו' });
    api.drag(cv, { low: true, start: function (x, y) { var P = H.plot(box()), hit = PLANETS.filter(function (p) { return Math.abs(P.X(p[1]) - x) < 16 && Math.abs(P.Y(H.flux(p[1])) - y) < 34; })[0]; if (hit) { d.set(hit[1]); } return false; } });
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, o = box(), P = H.plot(o), k, pts = [];
      ctx.clearRect(0, 0, cv.w, cv.h); o.yt = [1, 10, 100, 1000, 10000]; o.xt = [0.3, 1, 3, 10, 30];
      H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, function (v) { return String(v); }, function (v) { return K.fmt(v); });
      for (k = 0; k <= 60; k++) { var x = 0.3 * Math.pow(35 / 0.3, k / 60); pts.push([P.X(x), P.Y(H.flux(x))]); }
      H.curve(ctx, pts, C.you, 3);
      PLANETS.forEach(function (p, i) {               // names above the line; the last two below it, where there is room; clear of the handle
        var X = P.X(p[1]), Y = P.Y(H.flux(p[1])), near = Math.abs(P.X(d.value) - X) < 22; K.dot(ctx, X, Y, 4.5, C.a);
        if (i > 5) K.text(ctx, p[0], X - (near ? 24 : 9), Y + (near ? 14 : 9), C.muted, K.SMALL, 'right', true); else K.text(ctx, p[0], X + (near ? 24 : 9), Y - (near ? 14 : 9), C.muted, K.SMALL, 'left', true);
      });
      K.text(ctx, 'ואט למטר רבוע', o.x0 + 8, o.y1 - 12, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'מרחק מהשמש (כדור הארץ = 1)', (o.x0 + o.x1) / 2, o.y1 + 30, C.muted, K.SMALL, 'center', true);
      K.dot(ctx, P.X(d.value), P.Y(H.flux(d.value)), 7, C.b); g.paint(ctx, C.b);
      /* one square metre at this distance: fewer photons reach it as the Sun gets farther (their number goes with the square root, so that a few are still seen far away) */
      var f = H.flux(d.value), side = Math.min(54, cv.w * 0.13), sx = o.x1 - side - 14, sy = o.y0 + 34;
      H.panel(ctx, sx + side / 2, sy + side / 2, side, side, C, 1, 3, 3); H.hits(ctx, sx, sy, side, side, mt, K.clamp(Math.round(9 * Math.sqrt(f / H.S0)), 1, 26), C.you); K.text(ctx, 'מטר רבוע', sx + side / 2, sy + side + 13, C.muted, K.SMALL, 'center', true);
      out.set('על כל מטר רבוע שפונה לשמש נופלים <b>' + (f < 10 ? K.fmt(f, 1) : K.fmt(f)) + ' ואט</b> של אור' + (Math.abs(d.value - 1) < 0.02 ? '.' : ', ' + (f < H.S0 ? 'פי ' + K.fmt(H.S0 / f, H.S0 / f < 10 ? 1 : 0) + ' פחות' : 'פי ' + K.fmt(f / H.S0, 1) + ' יותר') + ' מאשר ליד כדור הארץ.'));
    });
  });
})();
