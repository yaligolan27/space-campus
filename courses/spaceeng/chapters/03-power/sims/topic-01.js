/* Space engineering, chapter 3, topic 1: how much power a satellite needs, how strong sunlight is, and the shadow of the Earth.
   Needs sims/00-kit.js (window.HN03) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT, D2R = Math.PI / 180, TAU = Math.PI * 2;

  /* =====================================================================================
     1. The power budget of our satellite along one orbit.
     ===================================================================================== */
  var LOADS = [   // name, watts when on, share of the orbit it is on, colour key
    ['מחשב', 40, 1, 'a'], ['בקרת מצב', 60, 1, 'd'], ['מקלט', 10, 1, 'e'], ['מערכת החשמל', 15, 1, 'muted'], ['חימום', 50, 0.6, 'b'], ['מצלמה', 200, 0.15, 'you'], ['משדר תמונות', 150, 0.1, 'c']
  ];
  Campus.sim('t1-loads', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.5);
    var cam = api.slider({ label: 'המצלמה עובדת', min: 0, max: 40, step: 1, value: 15, digits: 0, unit: '% מההקפה' });
    var tx = api.slider({ label: 'המשדר עובד', min: 0, max: 40, step: 1, value: 10, digits: 0, unit: '% מההקפה' });
    var out = { set: H.say(api.readout()) }, mt = 0;
    api.note('הקפה אחת של הלוויין שלנו, 98.6 דקות. כל פס הוא מכשיר, והגובה שלו הוא ההספק. האזור הכהה הוא הצל. המצלמה עובדת רק באור, והחימום בעיקר בצל.');
    api.onState(function (s) { if (s.cam != null) cam.set(s.cam); if (s.tx != null) tx.set(s.tx); });
    /* When each load is on, as intervals of the orbit (0 to 1). The shadow is the last 35 minutes. */
    function spans(k) {
      var sh = 1 - S.te / S.T, u;
      if (k === 4) return [[1 - 0.6, 1]];
      if (k === 5) { u = cam.value / 100; return [[0.32 - u / 2, 0.32 + u / 2]]; }
      if (k === 6) { u = tx.value / 100; return [[Math.min(0.62, 0.98 - u), Math.min(0.62, 0.98 - u) + u]]; }
      return [[0, 1]];
    }
    H.alive(api, function (dt) { mt += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, o = { x0: 44, x1: w - 10, y0: 16, y1: h - (nar ? 78 : 58), xmin: 0, xmax: 1, ymin: 0, ymax: 560 }, P = H.plot(o), n = 200, base = [], k, j;
      ctx.clearRect(0, 0, w, h);
      for (j = 0; j < n; j++) base.push(0);
      H.rect(ctx, P.X(1 - S.te / S.T), o.y0, o.x1 - P.X(1 - S.te / S.T), o.y1 - o.y0, C.line + '55');
      K.text(ctx, 'צל', (P.X(1 - S.te / S.T) + o.x1) / 2, o.y0 + 12, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'אור', (o.x0 + P.X(1 - S.te / S.T)) / 2, o.y0 + 12, C.muted, K.SMALL, 'center', true);
      var avg = 0, peak = 0;
      LOADS.forEach(function (L, i) {
        var sp = spans(i), on;
        for (j = 0; j < n; j++) {
          var x = (j + 0.5) / n; on = sp.some(function (s) { return x >= s[0] && x < s[1]; });
          if (!on) continue;
          H.col(ctx, P.X(j / n), P.X((j + 1) / n), P.Y(base[j] + L[1]), P.Y(base[j]), C[L[3]] + 'bb'); base[j] += L[1];
        }
        avg += L[1] * (i === 5 ? cam.value / 100 : i === 6 ? tx.value / 100 : L[2]);
      });
      base.forEach(function (b) { if (b > peak) peak = b; });
      H.frame(ctx, o, C); o.yt = [0, 100, 200, 300, 400, 500]; H.ticks(ctx, o, C, null, function (v) { return K.fmt(v); });
      K.text(ctx, 'ואט', o.x0 - 8, o.y0 - 6, C.muted, K.SMALL, 'right', true);
      K.line(ctx, o.x0, P.Y(avg), o.x1, P.Y(avg), C.text, 2, [7, 5]);
      K.tag(ctx, 'ממוצע ' + K.fmt(avg) + ' ואט', o.x0 + 8, P.Y(avg) - 14, C.text, K.SMALL, 'left', true);
      /* the satellite on its way around: where it is now, and how much it takes at this moment */
      var u = (mt / 14) % 1, X = P.X(u), now = base[Math.min(n - 1, Math.floor(u * n))];
      K.line(ctx, X, o.y0 + 46, X, o.y1, C.text + '66', 1.4, [3, 4]); K.dot(ctx, X, P.Y(now), 9, C.text + '33'); K.dot(ctx, X, P.Y(now), 4.5, C.text);
      H.craft(ctx, K.clamp(X, o.x0 + 18, o.x1 - 18), o.y0 + 34, 17, C, 1, u < 1 - S.te / S.T);
      H.legend(ctx, LOADS.map(function (L) { return [C[L[3]] + 'dd', L[0] + ' ' + L[1]]; }), w - 8, o.y1 + 20, 6, C);
      out.set('ממוצע: <b>' + K.fmt(avg) + ' ואט</b>. עם מרווח של 20%: <b>' + K.fmt(avg * 1.2) + ' ואט</b>. הרגע העמוס ביותר: ' + K.fmt(peak) + ' ואט. אנרגיה בהקפה אחת: ' + K.fmt(avg * S.T / 60) + ' ואט-שעה.');
    });
  });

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

  /* =====================================================================================
     3. The shadow of the Earth, for any altitude and any angle between the orbit and the Sun.
     ===================================================================================== */
  Campus.sim('t1-eclipse', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.52), u = 0.2;
    var alt = K.altSlider(api, { min: 400, max: 36000, value: 700 });
    var be = api.slider({ label: 'זווית השמש מעל מישור המסלול', min: 0, max: 90, step: 0.5, value: 22.5, digits: 0, unit: '°' });
    var out = api.readout();
    api.note('השמש משמאל. הרצועה הכהה היא הצל, מפושט לגליל ברוחב של כדור הארץ. בזווית 0 המסלול חוצה את אמצע הצל. ב-90 מעלות הלוויין רוכב על קו הזריחה.');
    api.onState(function (s) { if (s.h) alt.set(s.h); if (s.b != null) be.set(s.b); });
    var YAW = 24 * D2R, PIT = 26 * D2R;
    /* x points away from the Sun, z up. Returns [screen x, screen y, depth]. */
    function proj(p, sc, cx, cy) {
      var x = p[0] * Math.cos(YAW) - p[1] * Math.sin(YAW), y = p[0] * Math.sin(YAW) + p[1] * Math.cos(YAW);
      return [cx + x * sc, cy - (p[2] * Math.cos(PIT) - y * Math.sin(PIT) * -1) * sc, y * Math.cos(PIT) - p[2] * Math.sin(PIT)];
    }
    function pos(r, th, b) { return [r * Math.cos(th) * Math.cos(b), r * Math.sin(th), r * Math.cos(th) * Math.sin(b)]; }
    function dark(p) { return p[0] > 0 && p[1] * p[1] + p[2] * p[2] < K.RE * K.RE; }
    api.loop(function (dt) { u = (u + dt / 9) % 1; api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, r = K.rOf(alt.h), b = be.value * D2R, cx = w * 0.5, cy = h * 0.46, sc = Math.min(w * 0.4, h * 0.4) / r, R = K.RE * sc, k, n = 180;
      ctx.clearRect(0, 0, w, h);
      var dx = Math.cos(YAW), dy = -Math.sin(YAW) * Math.sin(PIT), al = w * 0.1;                // the direction of sunlight on the screen
      for (k = 0; k < 5; k++) { var yy = h * (0.17 + k * 0.16); K.arrow(ctx, 8, yy, 8 + al * dx, yy + al * dy, C.you + '99', 2); }
      K.text(ctx, 'אור השמש', 10, h * 0.05, C.you, K.SMALL, 'left', true);
      var far = proj([r * 2.2, 0, 0], sc, cx, cy), sg = ctx.createLinearGradient(cx + R * 0.8, 0, w, 0); sg.addColorStop(0, C.line + 'aa'); sg.addColorStop(1, C.line + '00');   // the shadow goes on behind the Earth: it fades, it is not cut by the edge of the drawing
      ctx.save(); ctx.strokeStyle = sg; ctx.lineWidth = 2 * R; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(far[0], far[1]); ctx.stroke(); ctx.restore();
      function seg(back) {
        for (var k = 0; k < n; k++) {
          var p = pos(r, 2 * Math.PI * k / n, b), q = pos(r, 2 * Math.PI * (k + 1) / n, b), a = proj(p, sc, cx, cy), c = proj(q, sc, cx, cy);
          if ((a[2] > 0) !== back) continue;
          K.line(ctx, a[0], a[1], c[0], c[1], dark(p) ? C.b : C.a, dark(p) ? 4 : 2.5);
        }
      }
      seg(true); K.earthDisc(ctx, cx, cy, R, C); seg(false);
      var s = pos(r, 2 * Math.PI * u + 0.4, b), sp = proj(s, sc, cx, cy), hid = sp[2] > 0 && Math.hypot(sp[0] - cx, sp[1] - cy) < R;
      if (!hid) K.sat(ctx, sp[0], sp[1], C, dark(s) ? C.muted : C.you, 5);
      /* the orbit as a strip of time */
      var T = K.period(r) / 60, te = H.shadowMin(alt.h, be.value), y0 = h - 30, bx = 14, bw = w - 28;
      H.rect(ctx, bx, y0, bw, 14, C.you + '88'); H.rect(ctx, bx, y0, bw * te / T, 14, C.b);
      K.text(ctx, 'אור', bx + bw - 4, y0 - 10, C.you, K.SMALL, 'right', true); if (te > 0) K.text(ctx, 'צל', bx + 2, y0 - 10, C.b, K.SMALL, 'left', true);
      function mins(m) { return m < 119 ? K.fmt(m) + ' דקות' : K.fmt(m / 60, 1) + ' שעות'; }
      out.set('הקפה: ' + mins(T) + '. ' + (te > 0 ? 'בצל: <b>' + mins(te) + '</b>, ' + K.fmt(te / T * 100) + '% מההקפה. באור: ' + mins(T - te) + '.' : '<b>אין צל בכלל:</b> המסלול כולו עובר לצד הצל.'));
    });
  });
})();
