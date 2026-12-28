/* Topic 7: turning the plane of an orbit, seen in space: the Earth, the two orbits, our satellite in the node and the triangle of its velocities. Uses Sat3, Lab, Real and CH05. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, R = window.Real, H = window.CH05, fmt = K.fmt, D = Math.PI / 180;
  var H0 = 420, R0 = K.RE + H0, V0 = K.vcirc(R0), GEO = K.R_GEO / K.RE;      // km, the low orbit of this topic; km/s; the radius of the geostationary orbit in radii of the Earth
  /* v: km/s in the node; a, e: the orbit, in radii of the Earth (a low orbit is drawn a little higher than it is, so that it is seen) */
  var WHERE = {
    leo: { v: V0, a: 1.13, e: 0, s: 'במסלול נמוך, בגובה 420 ק"מ' },
    geo: { v: K.vcirc(K.R_GEO), a: GEO, e: 0, s: 'במסלול הגאוסטציונרי' },
    apo: { v: K.vis(K.R_GEO, (R0 + K.R_GEO) / 2), a: (GEO + 1.13) / 2, e: (GEO - 1.13) / (GEO + 1.13), s: 'באפוגיאה של מסלול מעבר, בגובה הגאוסטציונרי' }
  };
  var AWAY = (Math.SQRT2 - 1) * V0 * 1000;      /* from here on (m/s) one push is enough to leave the Earth for good */
  /* The altitude (km) that the same change of speed (m/s) would buy as a climb from H0 with two burns. */
  function climb(dv) { var lo = H0, hi = 400000, k, m; for (k = 0; k < 50; k++) { m = (lo + hi) / 2; if (H.hohmann(R0, K.RE + m).dv * 1000 < dv) lo = m; else hi = m; } return lo; }

  Campus.sim('t7-plane', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.72 : 0.54), where = 'leo', far = 0, wide = 1, t = 0.35;
    var di = api.slider({ label: 'שינוי נטייה', min: 0, max: 90, step: 0.5, value: 10, unit: '°', digits: 1 });
    var wh = api.choice({ label: 'איפה', options: [{ value: 'leo', label: 'מסלול נמוך' }, { value: 'geo', label: 'גאוסטציונרי' }, { value: 'apo', label: 'אפוגיאה גבוהה' }], value: 'leo', onChange: function (v) { where = v; if (L.STILL) go(1); } });
    var say = L.say(api); api.note('המבט הוא מהחלל אל נקודת התמרון, מעל קו המשווה. שני החצים הם המהירות לפני הסיבוב ואחריו, באותו אורך, והחץ הכתום הוא מה שהמנוע צריך להוסיף. אורך החצים יחסי למהירות. הלוויין מוגדל, והמסלול הנמוך מצויר גבוה מעט מכפי שהוא. התמרון מחושב כפעימה אחת שמשנה רק את הכיוון.');
    api.onState(function (s) { if (s.where != null && WHERE[s.where]) wh.set(s.where); if (s.di != null) di.set(s.di); });
    S.onPhotos(function () { api.redraw(); });
    /* far: 0 beside the Earth, 1 the whole orbit; wide: a narrow orbit is looked at from nearer */
    function go(k) { var a = where === 'leo' ? 0 : 1, b = where === 'apo' ? 0.6 : 1; far += (a - far) * k; wide += (b - wide) * k; if (Math.abs(a - far) < 0.002) far = a; if (Math.abs(b - wide) < 0.002) wide = b; }

    /* The camera, the node (it lies on the x axis, east is y and north is z) and pixels to one radius of the Earth there. */
    function view() {
      var w = cv.w, h = cv.h, as = K.clamp(w / h, 1, 1.5), d = Math.exp(Math.log(9.4) * (1 - far) + Math.log(GEO * wide / (0.8 * 0.176 * as)) * far), r = 1.13 + (GEO - 1.13) * far, N = [r, 0, 0], up = 0, k, cam, p, q, z;
      for (k = 0; k < 3; k++) {      /* the camera goes up or down until the node stands where it is wanted */
        cam = S.orbitCam({ x: 0, y: 0, w: w, h: h, yaw: 24, pitch: 20, dist: d, fov: 20, upz: 1, at: [0.6 * GEO * (1 - wide) / 0.4, 0.16 * (1 - far) + 0.5 * far, up] }); p = cam.at(N); q = cam.at([r, 0.01, 0]); z = cam.at([r, 0, 0.01]);
        up += (h * (0.64 + 0.07 * far) - p[1]) / Math.max(1, (p[1] - z[1]) * 100);
      }
      return { cam: cam, N: N, p: p, Y: [(q[0] - p[0]) * 100, (q[1] - p[1]) * 100], Z: [(z[0] - p[0]) * 100, (z[1] - p[1]) * 100], k: Math.hypot(q[0] - p[0], q[1] - p[1]) * 100 / Math.cos(24 * D) };
    }
    function long(g) { return Math.min(cv.h * 0.6, cv.w * 0.5, cv.w - g.p[0] - (cv.w < 520 ? 92 : 128)) * WHERE[where].v / V0 / g.k; }      /* length of a velocity, in radii of the Earth */
    var hand = api.grab(cv, [{ color: C.c, at: function () { var g = view(), l = long(g), a = di.value * D; return [g.p[0] + (g.Y[0] * Math.cos(a) + g.Z[0] * Math.sin(a)) * l, g.p[1] + (g.Y[1] * Math.cos(a) + g.Z[1] * Math.sin(a)) * l]; },
      set: function (x, y) { var g = view(), X = x - g.p[0], Y = y - g.p[1], n = g.Y[0] * g.Z[1] - g.Y[1] * g.Z[0]; di.set(H.step(Math.atan2((g.Y[0] * Y - g.Y[1] * X) / n, Math.max(0, (X * g.Z[1] - Y * g.Z[0]) / n)) / D, 0.5, 0, 90)); } }], { hint: 'גררו את ראש החץ הירוק' });

    /* A point of the orbit whose plane is tilted by i: u = 0 in the node, growing with the motion. */
    function on(o, i, u) { var r = o.e ? o.a * (1 - o.e * o.e) / (1 - o.e * Math.cos(u)) : o.a, s = r * Math.sin(u); return [r * Math.cos(u), s * Math.cos(i), s * Math.sin(i)]; }
    function hidden(cam, p) { var e = cam.eye, d = S.add(p, e, -1), a = S.dot(d, d), b = S.dot(e, d), c = S.dot(e, e) - 1, q = b * b - a * c; return q > 0 && (-b - Math.sqrt(q)) / a < 0.999 && -b > 0; }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, o = WHERE[where], g = view(), cam = g.cam, i = di.value * D, l = long(g), sun = [0.72, -0.42, 0.42], k;
      ctx.clearRect(0, 0, w, h); S.stars(ctx, cam, { a: 0.7 });
      var e = cam.at([0, 0, 0]), er = Math.abs(cam.at(S.scale([-Math.sin(24 * D), Math.cos(24 * D), 0], 1))[0] - e[0]) * 1.004;
      function sheet(tilt, col, front) {
        var pts = []; for (k = 0; k <= 72; k++) { var p = on(o, tilt, front ? (k / 72 - 0.5) * Math.PI : k / 72 * 2 * Math.PI); pts.push(cam.at(p)); }
        ctx.save(); if (front) { ctx.beginPath(); ctx.arc(e[0], e[1], er, 0, 7); ctx.clip(); } ctx.globalAlpha = front ? 0.16 : 0.1; ctx.fillStyle = col; ctx.beginPath(); pts.forEach(function (p, n) { if (n) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      function ring(tilt, col) {
        var seen = []; for (k = 0; k <= 180; k++) { var p = on(o, tilt, k / 180 * 2 * Math.PI); seen.push(hidden(cam, p) ? null : p); }
        S.path(ctx, cam, seen, 'rgba(4,8,16,0.35)', 4); S.path(ctx, cam, seen, col, 2.2);
      }
      sheet(0, C.a); if (i > 0.004) sheet(i, C.c);
      S.draw(ctx, { cam: cam, sun: sun, amb: 0.2, shadow: 0, items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], -38))] });
      sheet(0, C.a, true); if (i > 0.004) sheet(i, C.c, true);
      if (far > 0.5 && i > 0.02) { var far2 = on(o, 0, Math.PI), cut = []; for (k = 0; k <= 60; k++) { var c = S.add(S.scale(g.N, 1 - k / 60), S.scale(far2, k / 60)); cut.push(S.dot(c, c) < 1 || hidden(cam, c) ? null : c); } S.path(ctx, cam, cut, C.muted, 1.4, [3, 5]); }
      ring(0, C.a); if (i > 0.004) ring(i, C.c);
      /* a point of light comes along the first orbit, turns in the node and goes on along the second */
      var u = (t % 1) * 2 * Math.PI - Math.PI, m = on(o, u > 0 ? i : 0, u); if (!hidden(cam, m)) { var mp = cam.at(m); K.dot(ctx, mp[0], mp[1], 5.5, 'rgba(4,8,16,0.6)'); K.dot(ctx, mp[0], mp[1], 3.8, u > 0 && i > 0.004 ? C.c : C.a); }
      /* the triangle */
      function tip(a) { return [g.p[0] + (g.Y[0] * Math.cos(a) + g.Z[0] * Math.sin(a)) * l, g.p[1] + (g.Y[1] * Math.cos(a) + g.Z[1] * Math.sin(a)) * l]; }
      var A = tip(0), B = tip(i), W = nar ? 4 : 4.6, lab = nar ? K.SMALL : K.LABEL, f0 = Math.atan2(A[1] - g.p[1], A[0] - g.p[0]), f1 = Math.atan2(B[1] - g.p[1], B[0] - g.p[0]), ar = Math.max(26, l * g.k * 0.42);
      if (i > 0.02) { ctx.save(); ctx.strokeStyle = 'rgba(4,8,16,0.6)'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(g.p[0], g.p[1], ar, f1, f0); ctx.stroke(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
      /* our satellite: its engine pushes along the orange arrow */
      var bd = i > 0.004 ? [0, -Math.sin(i / 2), Math.cos(i / 2)] : [0, 1, 0], y = S.cross([-1, 0, 0], bd), q = (nar ? 13 : 17) * (1 - 0.34 * far) / g.k, M = [bd[0] * q, bd[1] * q, bd[2] * q, 0, y[0] * q, y[1] * q, y[2] * q, 0, -q, 0, 0, 0, g.N[0], 0, 0, 1], on1 = i > 0.004 ? 0.9 : 0;
      S.draw(ctx, { cam: cam, sun: sun, amb: 0.34, shadow: 0, items: S.sat({ wing: 0, fire: on1 ? { t1: on1, t2: on1, t3: on1, t4: on1 } : null }).map(function (p) { return Object.assign({}, p, { M: S.mm(M, p.M) }); }) });
      R.arrow(ctx, g.p[0], g.p[1], A[0], A[1], C.a, W); if (i > 0.004) { R.arrow(ctx, g.p[0], g.p[1], B[0], B[1], C.c, W); R.arrow(ctx, A[0], A[1], B[0], B[1], C.b, W); }
      hand.paint(ctx);
      /* names stand beside the heads of the arrows */
      var box = { x: 0, y: 0, w: w, h: h }; L.pill(ctx, 'לפני', A[0] + 2, A[1] + 21, C.a, { 'in': box, font: lab, h: nar ? 20 : 24 });
      if (i > 0.004) {
        L.pill(ctx, 'אחרי', B[0], B[1] - 19, C.c, { 'in': box, font: lab, h: nar ? 20 : 24 }); L.pill(ctx, 'המנוע מוסיף', (A[0] + B[0]) / 2 + 12, (A[1] + B[1]) / 2, C.b, { 'in': box, align: 'left', font: lab, h: nar ? 20 : 24 });
        if (l * g.k > 110) L.pill(ctx, '\u2066' + fmt(di.value, 1) + '°\u2069', g.p[0] + Math.max(ar, 40) * 0.9, g.p[1] + 25, C.text, { 'in': box });
      }
      var dv = H.planeDv(o.v, di.value) * 1000;
      if (di.value === 0) say(o.s + ' המהירות היא <b>' + fmt(o.v, 2) + ' ק"מ בשנייה</b>. הזיזו את המחוון כדי לסובב את מישור המסלול.');
      else say('סיבוב של <b>' + fmt(di.value, 1) + '°</b> ' + o.s + ', שם המהירות היא <b>' + fmt(o.v, 2) + ' ק"מ בשנייה</b>, עולה <b>' + fmt(dv, 0) + ' מ\'/ש</b>: <b>' + fmt(dv / (o.v * 10), 0) + '%</b> מהמהירות עצמה. במחיר הזה לוויין נמוך יכול ' + (dv > AWAY ? '<b>לעזוב את כדור הארץ</b> ולא לחזור.' : 'להעלות את המסלול שלו מ-420 ק"מ ל-<b>' + fmt(Math.round(climb(dv) / 10) * 10) + ' ק"מ</b>.'));
    }
    api.onDraw(draw);
    L.alive(api, function (dt) { t += dt * (where === 'leo' ? 0.12 : 0.07); go(Math.min(1, dt * 5)); });
  });
})();
