/* Topic 8: the Moon pulls the satellite and the Earth, and only the difference between the two pulls changes the orbit. Uses Sat3, Lab and Real.
   The Earth stands to scale beside the orbit; every arrow is computed with the Moon at its true distance. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, R = window.Real, fmt = K.fmt, D = Math.PI / 180;
  var GM_MOON = 4902.8, D_MOON = 384400, PE = GM_MOON / (D_MOON * D_MOON), DAY = 86164;        // km^3/s^2, km, km/s^2: the pull of the Moon in the middle of the Earth; s

  Campus.sim('t8-moon', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.72 : 0.54), t = 0.6, spin = 0, m = 'pull', part = 0;
    var mc = api.choice({ label: 'מה רואים', options: [{ value: 'pull', label: 'המשיכה של הירח' }, { value: 'diff', label: 'רק ההפרש' }], value: 'pull', onChange: function (v) { m = v; if (L.STILL) part = v === 'diff' ? 1 : 0; } });
    var hs = api.slider({ label: 'גובה הלוויין', min: 420, max: K.H_GEO, step: 10, log: true, value: K.H_GEO, digits: 0, unit: 'ק"מ', format: function (v) { return fmt(v > 35700 ? K.H_GEO : v < 1000 ? v : Math.round(v / 100) * 100); } });
    var say = L.say(api); api.note('המסלול מצויר תמיד באותו גודל, וכדור הארץ בקנה מידה ביחס אליו. הירח מצויר קרוב הרבה יותר מכפי שהוא: באמת הוא רחוק פי 9 מהמסלול הגאוסטציונרי. החיצים מחושבים לפי המרחק האמיתי.');
    api.onState(function (s) { if (s.m) mc.set(s.m); if (s.h) hs.set(s.h); });
    S.onPhotos(function () { api.redraw(); });
    function radius() { return hs.value > 35700 ? K.R_GEO : K.RE + hs.value; }
    /* the pull at a point (km from the middle of the Earth, x towards the Moon), in units of the pull in the middle */
    function pull(x, y) { var dx = D_MOON - x, r = Math.hypot(dx, y), f = GM_MOON / (r * r * r) / PE; return [f * dx, -f * y]; }
    function draw() {
      /* one unit of the scene is the radius of the orbit */
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, r = radius(), RE = K.RE / r, Rg = Math.min(h * 0.37, w * (nar ? 0.235 : 0.2)), len = nar ? 46 : 60, k;
      var cx = w * (nar ? 0.4 : 0.42), cy = h * 0.47, d = 9, fov = 2 * Math.atan(h / 2 / Rg / d) / D, cam = S.orbitCam({ x: cx - w / 2, y: cy - h / 2, w: w, h: h, yaw: -90, pitch: 53, dist: d, fov: w < h ? 2 * Math.atan(w / 2 / Rg / d) / D : fov, upz: 1, at: [0, 0, 0] });
      ctx.clearRect(0, 0, w, h); S.stars(ctx, cam, { a: 0.6 });
      var sun = [-0.42, -0.62, 0.66], mr = Math.min(h * 0.2, w * 0.13), mx = w - mr * 0.62, my = cam.at([1.6, 0, 0])[1];
      R.pic(ctx, 'pull-moon', { x: mx - mr, y: my - mr, w: 2 * mr, h: 2 * mr }, api);
      function P(a, q) { return [q * Math.cos(a), q * Math.sin(a), 0]; }
      function hidden(p) { var e = cam.eye, v = S.add(p, e, -1), a = S.dot(v, v), b = S.dot(e, v), c = S.dot(e, e) - RE * RE, q = b * b - a * c; return q > 0 && (-b - Math.sqrt(q)) / a < 0.999; }
      S.draw(ctx, { cam: cam, sun: sun, amb: 0.24, shadow: 0, items: [S.earthBall([0, 0, 0], RE, S.turn([0, 0, 1], spin / D - 60))] });
      var ring = []; for (k = 0; k <= 120; k++) { var p = P(k * Math.PI / 60, 1); ring.push(hidden(p) ? null : p); } S.path(ctx, cam, ring, 'rgba(4,8,16,0.35)', 4); S.path(ctx, cam, ring, C.text, 1.8);
      var px = Rg, vis = !hidden(P(t, 1));
      function vec(from, v, f, col, wd) { var a = cam.at(from), b = cam.at([from[0] + v[0] * f / px, from[1] + v[1] * f / px, 0]); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 4) K.dot(ctx, a[0], a[1], 2.6, col); else R.arrow(ctx, a[0], a[1], b[0], b[1], col, wd); return b; }
      function gap(a) { var v = pull(r * Math.cos(a), r * Math.sin(a)); return [v[0] - 1, v[1]]; }
      if (part > 0.01) for (k = 0; k < 12; k++) { var a = k * Math.PI / 6; if (!hidden(P(a, 1))) { ctx.save(); ctx.globalAlpha = 0.62 * part; vec(P(a, 1), gap(a), len * 5 * part, C.b, 2.6); ctx.restore(); } }
      /* our satellite: x along the flight, z to the Earth, the cells of its wings to the Sun */
      var q = (nar ? 11 : 15) / px, X = [-Math.sin(t), Math.cos(t), 0], Z = [-Math.cos(t), -Math.sin(t), 0], Y = S.cross(Z, X), o = P(t, 1), M = [X[0] * q, X[1] * q, X[2] * q, 0, Y[0] * q, Y[1] * q, Y[2] * q, 0, Z[0] * q, Z[1] * q, Z[2] * q, 0, o[0], o[1], o[2], 1];
      ctx.save(); if (!vis) ctx.globalAlpha = 0.35;
      if (vis) S.draw(ctx, { cam: cam, sun: sun, amb: 0.4, shadow: 0, items: S.sat({ wing: Math.atan2(-S.dot(sun, X), -S.dot(sun, Z)) / D }).map(function (i) { return Object.assign({}, i, { M: S.mm(M, i.M) }); }) }); else { var g = cam.at(o); K.dot(ctx, g[0], g[1], 4, C.you); }
      ctx.restore();
      if (part < 0.99) {
        ctx.save(); ctx.globalAlpha = 1 - part; vec([0, 0, 0], [1, 0], len, C.a, 4);
        vec(o, pull(r * Math.cos(t), r * Math.sin(t)), len, C.e, 4); ctx.restore();
      }
      if (part > 0.01) vec(o, gap(t), len * 5 * part, C.b, 4.4);
      /* what is what */
      K.text(ctx, 'הירח', Math.min(mx, w - 24), my - mr - 12, C.text, nar ? K.SMALL : K.LABEL, 'center', true); K.text(ctx, 'לא בקנה מידה', w - 8, my + mr + 14, C.muted, K.SMALL, 'right', true);
      var rows = m === 'diff' ? [[C.b, 'ההפרש בין שתי המשיכות, מוגדל פי 5']] : [[C.a, 'הירח מושך את כדור הארץ'], [C.e, 'הירח מושך את הלוויין']];
      rows.forEach(function (u, i) { var y = h - 13 - 19 * (rows.length - 1 - i); K.dot(ctx, w - 14, y, 5, u[0]); K.text(ctx, u[1], w - 26, y, C.text, nar ? K.SMALL : K.LABEL, 'right', true); });
      var up = (Math.pow(D_MOON / (D_MOON - r), 2) - 1) * 100, ratio = (K.MU / (r * r)) / (2 * GM_MOON * r / Math.pow(D_MOON, 3)), one = Math.pow(10, Math.floor(Math.log(ratio) / Math.LN10)), R1 = Math.round(ratio / one) * one;
      say(m === 'pull' ? 'הירח מושך את שניהם כמעט באותה מידה. ההבדל הוא עד <b>' + fmt(up, up < 10 ? 1 : 0) + '%</b> בלבד, לפי מקום הלוויין.'
        : 'ההפרש חלש מהכבידה של כדור הארץ בערך <b>פי ' + (R1 >= 1e6 ? fmt(R1 / 1e6) + ' מיליון' : fmt(R1)) + '</b>. ' + (hs.value > 20000 ? 'רחוק מאיתנו הוא כבר מורגש.' : 'ככל שעולים הוא גדל.'));
    }
    api.onDraw(draw);
    /* the satellite always takes the same time around the screen; the Earth turns under it at its true pace */
    L.alive(api, function (dt) { t += dt * 0.42; spin += dt * 0.42 * 2 * Math.PI * Math.sqrt(Math.pow(radius(), 3) / K.MU) / DAY; part += ((m === 'diff' ? 1 : 0) - part) * Math.min(1, dt * 6); });
  });
})();
