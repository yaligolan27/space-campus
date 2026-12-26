/* Chapter 5, topic 2: rotation of the line of apsides, the critical inclination, and the other gravity perturbations. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var ROS_A = 12000, ROS_E = 0.4;     // km and eccentricity of the orbit integrated in t2-rosette (perigee 829 km, apogee 10,429 km above the ground)
  var ROS_K = 30;                     // the oblateness is multiplied by this in t2-rosette, so five revolutions show the rotation
  var ROS_REVS = 5;
  var I_CRIT = Math.asin(Math.sqrt(0.8)) * R2D;       // 63.435 deg, where 4 - 5 sin^2 i = 0
  var ORBITS = {                      // the orbits offered in t2-rates: name, semi-major axis km, eccentricity
    leo: ['מסלול נמוך בגובה 500 ק"מ', K.RE_EQ + 500, 0],
    mol: ['מסלול מולניה', 26554, 0.737],
    gps: ['מסלול של לווייני GPS', K.RE_EQ + 20200, 0]
  };
  var AM = 0.01;                      // m^2/kg, area-to-mass ratio of the typical satellite in t2-who
  var CR = 1.3;                       // reflectivity coefficient of that satellite (1 = absorbs all light, 2 = perfect mirror)

  function big(x) {                   // "700", "7.4 מיליון", "4.5 מיליארד"
    if (x < 1e4) return fmt(x < 100 ? Math.round(x) : Math.round(x / 10) * 10);
    if (x < 1e6) return fmt(Math.round(x / 1000)) + ' אלף';
    if (x < 1e9) return fmt(x / 1e6, x < 1e7 ? 1 : 0) + ' מיליון';
    if (x < 1e12) return fmt(x / 1e9, x < 1e10 ? 1 : 0) + ' מיליארד';
    return 'יותר מאלף מיליארד';
  }
  function pow10(e) { var sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', t = String(Math.abs(e)), s = '', k; for (k = 0; k < t.length; k++) s += sup[+t[k]]; return '10' + (e < 0 ? '⁻' : '') + s; }

  /* =====================================================================================
     1. The ellipse turns inside its plane: five revolutions around an Earth whose oblateness
        is exaggerated 30 times, integrated numerically and drawn in the plane of the orbit.
     ===================================================================================== */

  /* =====================================================================================
     2. Both rates of the book against inclination: where each one vanishes.
     ===================================================================================== */

  /* =====================================================================================
     3. Who changes an orbit, and at which height. Each of the five small pushes gets one hour alone: how far would it carry the satellite from its place?
     Above the Earth, as it is seen from that height, the places stand around the planned one at one scale; the graph has the same distances at every height.
     ===================================================================================== */
  function accels(hkm, f) {          // m/s^2, the largest value of each along the orbit
    var r = K.RE + hkm, v = K.vcirc(r);
    return {
      g: K.MU / (r * r) * 1000,
      j2: H.bulgePull(r, 45).side,
      moon: 2 * H.GM_MOON * r / Math.pow(H.D_MOON, 3) * 1000,
      sun: 2 * H.GM_SUN * r / Math.pow(H.AU, 3) * 1000,
      drag: 0.5 * H.rho(hkm, f) * v * v * 1e6 * H.CD * AM,
      srp: H.P_SUN * CR * AM
    };
  }
  Campus.sim('t8-who', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, 0.8), HALF = 3600 * 3600 / 2, SUN = S.unit([-0.23, 0.69, -0.68]), f = H.F_MID, now = 420, air = Math.log(H.F_MID);
    /* name, short name, colour, where it pushes on the picture: the air backwards, the bulge to the equator, the Moon and the Sun each to itself, light away from the Sun */
    var N = { j2: ['הפחיסות', 'b', [0.05, 1]], drag: ['הגרר', 'c', [-0.985, 0.17]], moon: ['הירח', 'e', [0.96, -0.28]], sun: ['השמש', 'you', [-0.94, -0.34]], srp: ['לחץ האור', 'd', [0.94, 0.34]] }, ALL = Object.keys(N);
    var alt = K.altSlider(api, { min: 200, max: 40000, value: 420, label: 'גובה' });
    var act = api.choice({ label: 'פעילות השמש', options: [{ value: 'low', label: 'שקטה' }, { value: 'mid', label: 'בינונית' }, { value: 'high', label: 'סוערת' }], value: 'mid', onChange: function (v) { f = v === 'low' ? H.F_LOW : v === 'high' ? H.F_HIGH : H.F_MID; } });
    var say = L.say(api);
    api.note('החישוב הוא כאילו כל גורם דוחף לבדו, שעה שלמה, תמיד לאותו כיוון ובעוצמה הגדולה ביותר שלו. הלוויין טיפוסי: מטר רבוע אחד של שטח לכל 100 ק"ג. המרחקים בקנה מידה, והלוויין מוגדל. שני הצירים של הגרף לוגריתמיים: כל שנתה בציר האנכי היא פי 100.');
    api.onState(function (s) {
      if (s.h != null) alt.set(s.h);
      if (s.f != null) { act.set(s.f); f = s.f === 'low' ? H.F_LOW : s.f === 'high' ? H.F_HIGH : H.F_MID; }
    });
    function far(n, h, a) { return accels(h, a)[n] * HALF; }                                /* metres in an hour */
    function long(m) { return m >= 9950 ? fmt(m / 1000) + ' ק"מ' : m >= 995 ? fmt(m / 1000, 1) + ' ק"מ' : m >= 9.95 ? fmt(m) + ' מטר' : m >= 0.995 ? fmt(m, 1) + ' מטר' : m >= 0.005 ? fmt(m * 100) + ' ס"מ' : 'כמעט אפס'; }
    function box() {
      var w = cv.w, h = cv.h, side = cv.low || (h < 480 && w / h > 1.4), y = cv.low ? 6 : 0, top = Math.round(h * 0.54);
      return side ? { A: { x: 0, y: 0, w: Math.round(w * 0.54), h: h }, B: { x: w * 0.54 + 4, y: y, w: w * 0.46 - 6, h: h - y } } : { A: { x: 0, y: 0, w: w, h: top }, B: { x: 0, y: top + 4, w: w, h: h - top - 4 } };
    }
    function graph(ctx, B) {
      return L.graph(ctx, B, { x: [200, 40000], y: [0.01, 1e5], xlog: true, ylog: true, xt: B.w < 300 ? [200, 2000, 20000] : [200, 1000, 5000, 20000], yt: [0.01, 1, 100, 1e4], pad: [50, 24, B.w < 300 ? 20 : 12, 22], fx: function (v) { return fmt(v) + (v === 20000 ? ' ק"מ' : ''); },
        fy: function (v) { return v < 1 ? '1 ס"מ' : v < 1000 ? fmt(v) + ' מ\'' : fmt(v / 1000) + ' ק"מ'; } }, C);
    }
    var SNAP = [420, 800, 20200, 35786];
    var hand = api.grab(cv, [{ at: function () { var P = graph(null, box().B); return [P.X(alt.h), P.Y(far('j2', alt.h, f))]; },
      hit: function (x, y) { var P = graph(null, box().B); return y < P.y0 || y > P.y1 || x < P.x0 - 12 || x > P.x1 + 12 ? Infinity : Math.abs(x - P.X(alt.h)); },
      set: function (x) { var P = graph(null, box().B), v = H.tidyAlt(P.XI(x)); SNAP.forEach(function (q) { if (Math.abs(x - P.X(q)) < 6) v = q; }); alt.set(K.clamp(v, 200, 40000)); } }],
      { hint: 'גררו את קו הגובה' });
    S.onPhotos(function () { api.redraw(); });
    L.alive(api, function (dt) {
      var a = Math.log(alt.h / now), b = Math.log(f) - air; if (L.STILL || Math.abs(a) + Math.abs(b) < 1e-4) { if (now === alt.h) return false; now = alt.h; air = Math.log(f); return; }
      now *= Math.exp(a * (1 - Math.exp(-dt / 0.25))); air += b * (1 - Math.exp(-dt / 0.2));
    });

    api.onDraw(function () {
      if (L.STILL) { now = alt.h; air = Math.log(f); }
      var ctx = cv.ctx, G = box(), A = G.A, B = G.B, F = Math.exp(air), k;
      ctx.clearRect(0, 0, cv.w, cv.h); if (S.hasGL() && !S.ready) ctx.canvas.waits = true;
      /* the ground of the scene: the Earth as it is seen from this height, always at the foot of the picture */
      var pitch = Math.acos(6371 / (6371 + now)) / D2R - 9, cam = S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: 50, pitch: pitch, dist: 6.6, at: [0, 0, 0.1], fov: 38, near: 0.2, far: 900, shift: [0, -0.02] });
      var ball = S.earthUnder(24, 14, 130, now);
      L.keep(ctx, 'earth', A, [now.toFixed(1), S.ready], function (p) {
        L.rect(p, A.x, A.y, A.w, A.h, '#04070d'); S.stars(p, cam, { a: 0.7 });
        S.draw(p, { cam: Object.assign({}, cam, { o: Object.assign({}, cam.o, { near: 1 }) }), items: S.move([ball], cam.eye), sun: SUN, shadow: 0, amb: 0.07, cover: 0.7 });
      }, 'map');
      L.fade(ctx, A, A.w > 500 ? 60 : 0, A.w > 500 ? 16 : 0);
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();

      /* one scale for the distances: the Moon's stays where it is, and all the others are measured by it */
      var z = K.clamp(A.w / 400, 0.72, 1.6), O = [A.x + A.w * 0.5, A.y + A.h * 0.34], u = Math.min(A.w * 0.29, (A.h * 0.66 - 14 * z - 10) / 1.17), px = u / far('moon', now, F);
      /* the satellite once, and a copy in the colour of each push */
      var s = Math.max(px * 1, 17 * z), E = { x: 0, y: 0, w: Math.ceil(s * 5.4), h: Math.ceil(s * 4.6) }, all = ctx.canvas.sats || (ctx.canvas.sats = {});
      function body(color) {
        var q = Math.min(2.5, Math.max(1, ctx.getTransform().a)), c = all[color || 0] || (all[color || 0] = document.createElement('canvas')), key = [E.w, E.h, q, pitch.toFixed(1), S.ready, color].join(), x;
        if (c.key === key) return c; c.key = key; c.width = Math.ceil(E.w * q); c.height = Math.ceil(E.h * q); c.ground = 'ball'; x = c.getContext('2d'); x.setTransform(q, 0, 0, q, 0, 0);
        if (color) { x.drawImage(body(), 0, 0, E.w, E.h); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.42; x.fillStyle = color; x.fillRect(0, 0, E.w, E.h); }
        else S.draw(x, { cam: S.orbitCam({ x: 0, y: 0, w: E.w, h: E.h, yaw: 50, pitch: pitch, dist: 60, at: [0, 0, 0.1], fov: 2 * Math.atan(E.h / s / 2 / 60) / D2R, near: 40, far: 80 }), items: S.sat({ wing: -48 }), sun: SUN, shine: 0.5, amb: 0.3, shadow: 2.4 });
        return c;
      }
      function stand(p, color) { ctx.drawImage(body(color), p[0] - E.w / 2, p[1] - E.h / 2, E.w, E.h); }

      /* the Moon and the Sun, each where it pulls to */
      var mr = Math.min(A.h * 0.12, 26 * z), mx = A.x + A.w - mr - 10, my = A.y + mr + 10, sr = mr * 0.62, sx = A.x + sr + 18, sy = A.y + sr + 16;
      R.pic(ctx, 'pull-moon', { x: mx - mr, y: my - mr, w: 2 * mr, h: 2 * mr }, api); R.sun(ctx, sx, sy, sr, api, 1.8);

      var put = {}, order = ALL.slice().sort(function (a, b) { return far(b, now, F) - far(a, now, F); });
      order.forEach(function (n) {
        var m = far(n, now, F), d = N[n][2], l = m * px, col = C[N[n][1]], lim = 1e9; if (m < 0.005) return;
        /* how far the line may go before the picture ends */
        [[d[0], A.x + 8 - O[0], A.x + A.w - 8 - O[0]], [d[1], A.y + 8 - O[1], A.y + A.h - 8 - O[1]]].forEach(function (e) { if (Math.abs(e[0]) > 0.01) lim = Math.min(lim, (e[0] > 0 ? e[2] : e[1]) / e[0]); });
        var out = l > lim - s * 0.8, to = [O[0] + d[0] * Math.min(l, lim), O[1] + d[1] * Math.min(l, lim)];
        put[n] = { out: out, to: to, m: m, l: Math.min(l, lim) };
        if (out) K.arrow(ctx, O[0] + d[0] * s * 0.6, O[1] + d[1] * s * 0.6, to[0], to[1], col, 3); else if (l > s * 0.55) K.line(ctx, O[0], O[1], to[0], to[1], col, 1.8);
      });
      stand(O); order.forEach(function (n) { var p = put[n]; if (!p || p.out) return; if (p.l > s * 0.55) stand(p.to, C[N[n][1]]); else { K.dot(ctx, p.to[0], p.to[1], 3.2, C[N[n][1]]); K.ring(ctx, p.to[0], p.to[1], 3.2, '#04070d', 1); } });
      /* names and distances: the Moon and the Sun say their own beside themselves, the others stand by what they name, and a push that hardly moved it under the planned place */
      var side = s * 0.8, wide = L.wide(ctx, N.moon[0] + ' ' + long(put.moon.m), K.SMALL) + 14, under = put.moon.to[0] + s * 1.9 > Math.min(mx - wide / 2, A.x + A.w - wide - 2), low = O[1] + (under ? s * 1.15 + 11 : Math.max(20, s * 1.1));
      order.forEach(function (n) {
        var p = put[n], x, y, al = 'left', t, dot; if (!p) return; t = N[n][0] + ' ' + long(p.m); dot = !p.out && p.l <= s * 0.55;
        if (n === 'sun') { x = sx + sr + 9; y = sy; }
        else if (n === 'moon') { x = under ? p.to[0] : mx; y = under ? p.to[1] + s * (1.1 + pitch / 130) + 9 : my + mr + 12; al = 'center'; }
        else if (n === 'j2') { x = p.to[0] + (p.out ? 9 : side); y = p.to[1] - (p.out ? 12 : 0); }
        else if (n === 'srp') { x = O[0] + side; y = low + 18; }
        else if (dot) { x = O[0] - side; y = low; al = 'right'; }
        else { x = p.to[0]; y = p.to[1] + (p.out ? 14 : s * 1.1 + 9); al = 'center'; }
        L.pill(ctx, t, x, y, C[N[n][1]], { h: 19, 'in': A, align: al });
      });
      L.pill(ctx, 'המקום המתוכנן', O[0] + side, low, '#e8eef8', { h: 19, 'in': A, align: 'left' });
      ctx.restore();

      /* the same distances at every height */
      var P = graph(ctx, B), xs = P.X(now);
      K.text(ctx, 'כמה כל גורם מזיז בשעה', P.x1, P.y0 - 13, C.muted, K.SMALL, 'right', true);
      ALL.forEach(function (n) { var pts = []; for (k = 0; k <= 80; k++) { var h = 200 * Math.pow(200, k / 80), m = far(n, h, F); if (m > 1e-4) pts.push(P.at(h, m)); } L.curve(ctx, pts, C[N[n][1]], 2.4); });
      var one = (P.y1 - P.y0) / 7, X = P.X(2600), at = 800, c;
      if (one > 13.4 && P.x1 - P.x0 > 260) {
        if (xs > X - 34 && xs < X + 34) X = xs + 40;
        [['j2', -1], ['moon', -1], ['sun', 1], ['srp', 1]].forEach(function (e) { K.text(ctx, N[e[0]][0], X, P.Y(far(e[0], P.XI(X), F)) + 9.5 * e[1], C[N[e[0]][1]], K.SMALL, 'center', true); });
        while (far('drag', at, F) > 0.07 && at < 2000) at += 10; while (far('drag', at, F) < 0.07 && at > 220) at -= 10; c = P.X(at); if (xs > c - 6 && xs < c + 44) K.text(ctx, N.drag[0], c - 8, P.Y(0.07), C.c, K.SMALL, 'right', true); else K.text(ctx, N.drag[0], c + 8, P.Y(0.07), C.c, K.SMALL, 'left', true);
      }
      K.line(ctx, xs, P.y0, xs, P.y1, C.text + '66', 1, [2, 4]);
      ALL.forEach(function (n) { var m = far(n, now, F); if (m >= 0.01) { K.dot(ctx, xs, P.Y(m), 4.5, C[N[n][1]]); K.ring(ctx, xs, P.Y(m), 4.5, C.text, 1.2); } });
      hand.paint(ctx, C.text);

      var T = ALL.map(function (n) { return [n === 'srp' ? 'לחץ קרינת השמש' : N[n][0], far(n, alt.h, f)]; }).sort(function (a, b) { return b[1] - a[1]; }), he = T[0][0] === 'הירח';
      say('בגובה <b>' + fmt(alt.h) + ' ק"מ</b> ההפרעה הגדולה ביותר היא <b>' + T[0][0] + '</b>: ' + (he ? 'לבדו היה מזיז' : 'לבדה הייתה מזיזה') + ' את הלוויין <b>' + long(T[0][1]) + '</b> בשעה. אחרי' + (he ? 'ו' : 'ה') + ', לפי הסדר: ' + T.slice(1).map(function (t) { return t[0] + ' (' + long(t[1]) + ')'; }).join(', ') + '.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Line of apsides: the ellipse turns slowly in its plane; the inclination sets direction and pace. */
  /* Critical inclination: the sign of the rotation of the ellipse against inclination. */
  /* Third body: the difference between the Moon's pull on the satellite and its pull on Earth stretches the orbit along the Moon's line. */
  Campus.gloss('g-third-b', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66);
    var dir = api.slider({ label: 'כיוון הירח', min: 0, max: 360, step: 5, value: 30, unit: '°', digits: 0 });
    /* The Moon is a handle: drag it round the Earth. */
    var hand = api.grab(cv, [{ color: C.e, at: function () { var R = Math.min(cv.w, cv.h) * 0.3, m = dir.value * D2R; return [cv.w / 2 + Math.cos(m) * R * 1.62, cv.h / 2 - Math.sin(m) * R * 1.62]; },
      set: function (x, y) { var a = Math.atan2(cv.h / 2 - y, x - cv.w / 2) * R2D; dir.set(H.step((a + 360) % 360, 5, 0, 360)); } }], { hint: 'גררו את הירח' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.3, m = dir.value * D2R, mx = Math.cos(m), my = -Math.sin(m), k, t, px, py, d, L = R * 0.36;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, cx - mx * R * 1.55, cy - my * R * 1.55, cx + mx * R * 1.55, cy + my * R * 1.55, C.e + '66', 1, [3, 5]);
      K.earthDisc(ctx, cx, cy, R * 0.34, C);
      K.ring(ctx, cx, cy, R, C.you, 1.8);
      for (k = 0; k < 8; k++) {
        t = TAU * k / 8; px = Math.cos(t); py = -Math.sin(t); d = px * mx + py * my;      // tidal field: 3 (r.m) m - r, in units of GM r / d^3
        K.arrow(ctx, cx + px * R, cy + py * R, cx + px * R + (3 * d * mx - px) * L * 0.5, cy + py * R + (3 * d * my - py) * L * 0.5, C.e, 2.2);
      }
      K.dot(ctx, cx + mx * R * 1.62, cy + my * R * 1.62, 7, C.e);
      K.text(ctx, 'אל הירח', cx + mx * R * 1.62, cy + my * R * 1.62 + (my > 0 ? -15 : 15), C.e, K.SMALL, 'center', true);
      hand.paint(ctx);
    });
  });
})();
