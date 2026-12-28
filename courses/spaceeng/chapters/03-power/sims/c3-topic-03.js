/* Chapter 3, topic 3, with real bodies: the panel that leans before the Sun and its shadow, the three ways to carry the cells along an orbit,
   and the wings that our satellite would need at other planets. The pictures of the planets: campus/assets/ground/credits.json. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, R = window.Real, SAT = H.SAT, D = Math.PI / 180, TAU = Math.PI * 2;
  var sheet = L.canvas || function (api, a) { return api.canvas(a); };

  /* =====================================================================================
     0. A panel that leans away from the Sun. What it takes from the light is exactly its shadow on the screen behind it.
     Metres: x along the light, y towards the depth of the picture, z up; the panel turns about the line of y through its middle.
     ===================================================================================== */
  var PH = 1.6, PW = 1.24, SC = 1.9;                       // height and width of the panel, and how far behind it the screen stands
  Campus.sim('t3-tilt', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.04 : 0.5), t = 0;
    var a = api.slider({ label: 'הלוח נטוי מהשמש', min: 0, max: 90, step: 0.5, value: 35, digits: 0, unit: '°' });
    var say = H.say(api.readout());
    api.note('השמש משמאל, והקרניים שלה מקבילות. מאחורי הלוח עומד מסך, והצל עליו הוא בדיוק האור שהלוח תפס. הקו המקווקו הוא הניצב ללוח.');
    api.onState(function (s) { if (s.a != null) a.set(s.a); });
    function cam() { var r = L.split(cv, 0.56, 0.58)[0]; return S.camera({ x: r.x, y: r.y, w: r.w, h: r.h, eye: [-3.5, -5.3, 1.55], at: [0.72, 0, -0.04], up: [0, 0, 1], fov: r.w / r.h > 1.25 ? 24.5 : 27, fit: 1 }); }
    function edge(deg, y) { return [PH / 2 * Math.sin(deg * D), y, PH / 2 * Math.cos(deg * D)]; }
    var g = api.grab(cv, [{ at: function () { return cam().at(edge(a.value, -PW / 2)); }, r: 24, set: function (x, y) {        // the angle whose corner comes nearest to the hand
      var c = cam(), best = 0, bd = 1e9, k; for (k = 0; k <= 90; k += 0.5) { var p = c.at(edge(k, -PW / 2)), d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = k; } } a.set(best); } }], { hint: 'גררו את קצה הלוח' });
    H.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, B = L.split(cv, 0.56, 0.58)[1], c = cam(), v = a.value * D, cs = Math.max(0, Math.cos(v)), sn = Math.sin(v), q = S.turn([0, 1, 0], a.value), k, i;
      ctx.clearRect(0, 0, cv.w, cv.h);
      /* the panel's own axes: its height is z, its cells look at -x */
      var qp = S.mul(q, S.turn([0, 1, 0], -90)), face = S.apply(q, [-1, 0, 0]), items = [
        { m: 'box', M: S.mat([SC + 0.03, 0, 0], null, [0.05, 2.3, 2.2]), sz: [0.05, 2.3, 2.2], c: '#b9b6ae', r: 0.95 },
        { m: 'box', M: S.mat([0, 0, 0], q, [0.035, PW, PH]), sz: [0.035, PW, PH], c: '#c9ccd2', r: 0.55, metal: 0.1 },
        { m: 'plate', M: S.mat(S.scale(face, 0.0195), qp, [PH * 0.975, PW * 0.97, 1]), sz: [PH * 0.975, PW * 0.97, 1], k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [16, 12] },
        { m: 'rod', M: S.mat([0, 0, 0], S.turn([1, 0, 0], 90), [0.028, 0.028, PW + 0.26]), sz: [0.028, 0.028, PW + 0.26], c: '#9aa3b0', metal: 0.8, r: 0.35 }];
      [-1, 1].forEach(function (s) { items.push({ m: 'rod', M: S.mat([0, s * (PW / 2 + 0.1), -0.55], null, [0.022, 0.022, 1.1]), sz: [0.022, 0.022, 1.1], c: '#9aa3b0', metal: 0.8, r: 0.35 }); items.push({ m: 'box', M: S.mat([0, s * (PW / 2 + 0.1), -1.09], null, [0.5, 0.09, 0.04]), sz: [0.5, 0.09, 0.04], c: '#5b6472', metal: 0.4, r: 0.5 }); });
      S.draw(ctx, { cam: c, items: items, sun: [-1, 0.02, 0.02], shine: 0, amb: 0.2, shadow: 1.75, around: [0.9, 0, 0] });
      /* the light: every ray ends on the panel, or passes it and ends on the screen */
      function behind(p) { var d = S.add(p, c.eye, -1), n = S.dot(d, face), h; if (Math.abs(n) < 1e-6) return false; h = -S.dot(c.eye, face) / n; if (h <= 0 || h >= 0.995) return false; h = S.add(c.eye, d, h); return Math.abs(h[1]) < PW / 2 && Math.hypot(h[0], h[2]) < PH / 2; }
      for (k = 0; k < 7; k++) for (i = -1; i <= 1; i++) {
        var z = (k - 3) * 0.32 + i * 0.04, y = i * 0.42, hit = Math.abs(z) < PH / 2 * cs - 0.004, xe = hit ? z * sn / cs : SC, x0 = -2.1, jit = Math.abs(Math.sin(k * 12.9898 + i * 78.233) * 43758.5453) % 1, u = (t * 0.42 + jit) % 1, x = x0 + (SC - x0) * u; if (x > xe || behind([x, y, z])) continue;
        ctx.save(); ctx.globalAlpha = Math.min(1, 7 * u) * (hit ? 1 : 0.6); S.path(ctx, c, [[Math.max(x0, x - 0.3), y, z], [x, y, z]], C.you, 2.2); ctx.restore();
      }
      for (k = -3; k <= 3; k += 3) { ctx.save(); ctx.globalAlpha = 0.3; S.path(ctx, c, [[-2.1, 0, k * 0.32], [Math.abs(k * 0.32) < PH / 2 * cs - 0.004 ? k * 0.32 * sn / cs : SC, 0, k * 0.32]], C.you, 1.2); ctx.restore(); }
      /* the normal of the panel, and the angle from it to the Sun */
      var nl = 0.95, o = [0, 0, 0]; S.path(ctx, c, [o, S.scale(face, nl)], '#ffffff', 2, [5, 5]);
      if (a.value > 4) { var arc = []; for (k = 0; k <= 24; k++) arc.push(S.scale(S.apply(S.turn([0, 1, 0], a.value * k / 24), [-1, 0, 0]), nl * 0.62)); S.path(ctx, c, arc, C.b, 2.6); var m = c.at(S.scale(S.apply(S.turn([0, 1, 0], a.value / 2), [-1, 0, 0]), nl * 0.98)); L.pill(ctx, '\u2066' + K.fmt(a.value, a.value % 1 ? 1 : 0) + '°\u2069', m[0] - 6, m[1], C.b, { font: K.LABEL, 'in': c.o }); }
      var e = c.at(edge(a.value, -PW / 2)); K.dot(ctx, e[0], e[1], 6, C.b); g.paint(ctx, C.b);
      /* how high the shadow is, against the whole panel */
      var X = SC, yb = -1.24; S.path(ctx, c, [[X, yb, -PH / 2], [X, yb, PH / 2]], C.line, 5); if (cs > 0.01) S.path(ctx, c, [[X, yb, -PH / 2 * cs], [X, yb, PH / 2 * cs]], C.you, 5);
      var top = c.at([X, 0, 1.1]), w0 = c.at([-2.1, 0, 0.96]); L.pill(ctx, 'הצל של הלוח: ' + K.fmt(cs * 100) + '%', top[0], top[1] - 13, C.you, { 'in': c.o }); K.text(ctx, 'אור השמש', Math.max(c.o.x + 8, w0[0] - 2), Math.max(c.o.y + 12, w0[1] - 14), C.you, K.SMALL, 'left', true);
      /* the cosine */
      var P = L.graph(ctx, B, { x: [0, 90], y: [0, 1], xt: [0, 30, 60, 90], yt: [0, 0.5, 1], fx: function (q) { return '\u2066' + q + '°\u2069'; }, fy: function (q) { return K.fmt(q * 100) + '%'; }, xn: 'הטיה מהשמש', yn: 'כמה נשאר מההספק' }, C), pts = L.trace(P, function (q) { return Math.cos(q * D); }, 0, 90, 60);
      L.area(ctx, L.trace(P, function (q) { return Math.cos(q * D); }, 0, a.value, 40), P.y1, C.you + '22'); L.curve(ctx, pts, C.you, 3); K.line(ctx, P.X(a.value), P.Y(cs), P.X(a.value), P.y1, C.b, 1.5, [3, 4]); K.dot(ctx, P.X(a.value), P.Y(cs), 6.5, C.b);
      var lost = (1 - cs) * 100;
      say(a.value < 0.3 ? 'הלוח פונה ישר לשמש ותופס <b>את מלוא האור</b>.' : a.value > 89.7 ? 'האור מחליק לאורך הלוח. <b>הוא לא תופס כלום.</b>' : 'בהטיה של ' + K.fmt(a.value, a.value % 1 ? 1 : 0) + ' מעלות הלוח תופס <b>' + K.fmt(cs * 100, cs > 0.95 ? 1 : 0) + '%</b> מהאור' + (lost < 3 ? '. כמעט לא איבדנו כלום.' : '.'));
    });
  });

  /* =====================================================================================
     1. The same area of cells, carried in three ways, along one orbit. The satellite keeps its camera on the Earth, so in its own sky the
     Sun rises ahead of it, passes overhead, sets behind it, and the Earth hides it for a while. Everything is drawn in the axes of the
     satellite (x flight, y wings, z to the Earth); u = the angle along the orbit from the point under the Sun, b = the Sun above the orbit.
     ===================================================================================== */
  var MOUNT = {                                            /* the cosine of the Sun on the cells, for every square metre of them */
    body: ['על הגוף, חמש פאות', function (u, b) { return (Math.max(0, Math.cos(b) * Math.cos(u)) + Math.abs(Math.cos(b) * Math.sin(u)) + Math.sin(b)) / 5; }],
    fixed: ['כנף קבועה, פונה למעלה', function (u, b) { return Math.max(0, Math.cos(b) * Math.cos(u)); }],
    track: ['כנף שמסתובבת', function (u, b) { return Math.cos(b); }]
  };
  var FACES = [[0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]];
  Campus.sim('t3-mount', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.22 : 0.5), m = 'fixed', u = -0.9, t = 0, wait = 0, FAR = 2.75;
    var mc = api.choice({ label: 'איך התאים מורכבים', options: Object.keys(MOUNT).map(function (k) { return { value: k, label: MOUNT[k][0] }; }), value: 'fixed', onChange: function (v) { m = v; } });
    var be = api.slider({ label: 'זווית השמש מעל מישור המסלול', min: 0, max: 60, step: 0.5, value: 22.5, digits: 0, unit: '°' });
    var out = api.readout();
    api.note('כאן עומדים ליד הלוויין וטסים איתו. בכל המקרים אותו שטח של תאים, והמצלמה תמיד פונה לכדור הארץ. על הגוף השטח מתחלק בין חמש הפאות שאינן פונות לקרקע. השמש מצוירת קרוב רק כדי שיראו מאיפה האור מגיע. גובה 700 ק"מ.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.b != null) be.set(s.b); if (s.u != null) u = s.u * D; });
    api.keeps(function () { return u; }, function (v) { u = v; wait = 2.5; }, true);
    function sun(a) { var b = be.value * D; return [-Math.cos(b) * Math.sin(a), -Math.sin(b), -Math.cos(b) * Math.cos(a)]; }
    function dark() { return K.eclipse(SAT.h, be.value) * Math.PI; }                    /* half of the shadow, as an angle along the orbit */
    function lit(a) { return Math.abs(a) <= Math.PI - dark(); }
    function g(a) { return lit(a) ? MOUNT[m][1](a, be.value * D) : 0; }
    function box() { return L.split(cv, 0.54, 0.6); }
    /* The mark of the Sun goes round the satellite. Its distance is chosen so that it meets the edge of the Earth in the picture just when the
       Earth hides the Sun: before and after, it is farther out than the satellite is long. */
    var way = { key: '' }, MID = [0, 0, 100 * (6371 + SAT.h) / 6371];                    /* the middle of the Earth in the scene, where its radius is 100 */
    function places(c) {
      var key = [be.value, c.o.w, c.o.h].join(); if (way.key === key) return way; way.key = key; way.e = Math.PI - dark();
      var edge = [], k, to = S.add(MID, c.eye, -1), far = Math.hypot(to[0], to[1], to[2]), a = S.scale(to, 1 / far), up = S.unit(S.add([0, 0, -1], a, a[2])), side = S.cross(a, up), h = Math.asin(100 / far);
      for (k = -50; k <= 50; k += 2) edge.push(c.at(S.add(c.eye, S.add(S.scale(a, Math.cos(h)), S.add(S.scale(up, Math.cos(k * D)), side, Math.sin(k * D)), Math.sin(h)), 90)));
      function over(q) { var best = null; edge.forEach(function (p) { if (p && (!best || Math.abs(p[0] - q[0]) < Math.abs(best[0] - q[0]))) best = p; }); return best ? best[1] : 1e9; }
      way.reach = function (a) { for (var d = 1; d < 4.4; d += 0.04) { var q = c.at(S.scale(sun(a), d)); if (q && q[1] >= over(q)) return d; } return 4.4; };
      way.l = way.reach(-way.e); way.r = way.reach(way.e); return way;
    }
    function mark(a, c) {
      var w = places(c), v = Math.abs(a) / w.e, end = a < 0 ? w.l : w.r, d;
      if (end >= FAR) d = FAR + (end - FAR) * v * v * v; else { d = w.reach(a) * (v > 1 ? 1 + 3 * (v - 1) : 0.8 + 0.2 * Math.pow(v, 6)); d = Math.pow(Math.pow(d, -8) + Math.pow(FAR, -8), -1 / 8); }
      return S.scale(sun(a), d);
    }
    function cam() { var r = box()[0]; return S.orbitCam({ x: r.x, y: r.y, w: r.w, h: r.h, yaw: 238 - Math.max(0, be.value - 22.5) * 0.9, pitch: 14, dist: 10, at: [0, 0, -0.62], fov: r.w / r.h > 1.2 ? 34 : 38, near: 0.2, far: 900 }); }
    function plot(ctx) { return L.graph(ctx, box()[1], { x: [-180, 180], y: [0, 1], xt: [0], yt: [0, 0.5, 1], fx: function () { return 'השמש מעל הלוויין'; }, fy: function (q) { return K.fmt(q * 100) + '%'; }, yn: 'כמה מההספק המלא' }, C); }
    var hd = api.grab(cv, [
      { r: 22, at: function () { if (!lit(u)) return null; var c = cam(); return c.at(mark(u, c)); }, set: function (x, y) { var c = cam(), e = Math.PI - dark(); wait = 2.5; u = api.nearest(function (a) { return c.at(mark(a, c)); }, -e, e, 90, x, y); } },
      { r: 18, at: function () { var P = plot(null); return [P.X(u / D), P.Y(g(u))]; }, set: function (x) { wait = 2.5; u = K.clamp(plot(null).XI(x), -180, 180) * D; } }], { hint: 'גררו את השמש' });
    S.onPhotos(function () { api.redraw(); });
    L.alive(api, function (dt) { t += dt; if (wait > 0) wait -= dt; else { u += dt / 14 * TAU; if (u > Math.PI) u -= TAU; } });
    api.onDraw(function () {
      var ctx = cv.ctx, B = box(), c = cam(), s = sun(u), on = lit(u), b = be.value * D, now = g(u), Y = [0, 1, 0], k, half = dark();
      ctx.clearRect(0, 0, cv.w, cv.h);
      /* the satellite, its cells brighter the straighter the Sun stands on them */
      var items = m === 'body' ? S.sat({ hide: { wingL: 1, wingR: 1, motor: 1, rad: 1, gps: 1, star1: 1, star2: 1 } }) : S.sat({ wing: m === 'track' ? u / D : 0 });
      if (m === 'body') FACES.forEach(function (n) { var q = S.toZ(n), a = [0.632, 0.632, 1], v = on ? Math.max(0, S.dot(n, s)) : 0; items.push({ m: 'plate', M: S.mat(S.scale(n, n[2] ? 0.612 : 0.512), q, a), sz: a, k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [8, 8], e: '#2f7bf0', ek: 0.62 * v }); });
      else items.forEach(function (i) { if (i.k === 2) { i.e = '#2f7bf0'; i.ek = 0.62 * now; } });
      /* the Earth turns under it, and so do the stars */
      var turn = S.turn(Y, u / D), ball = S.move([S.earthUnder(20, 24, 188, SAT.h)], S.add(MID, S.apply(turn, MID), -1), turn)[0];
      R.inside(ctx, B[0], function () {
        L.rect(ctx, B[0].x, B[0].y, B[0].w, B[0].h, '#04070d'); S.stars(ctx, c, { a: 0.8, q: turn });
        /* the way of the Sun, and the Sun; then the Earth, which hides both */
        var e = Math.PI - half, line = [], q; for (k = -4; k <= 64; k++) line.push(mark(-e + 2 * e * k / 60, c)); ctx.save(); ctx.globalAlpha = 0.5; S.path(ctx, c, line, '#ffd98a', 1.4, [3, 5]); ctx.restore();
        if (Math.abs(u) < e + 0.25 && (q = c.at(mark(u, c)))) H.sun(ctx, q[0], q[1], Math.max(7, B[0].h * 0.032), C);
        S.draw(ctx, { cam: c, items: [ball], sun: s, shadow: 0, amb: 0.04 });
        S.draw(ctx, { cam: c, items: items, sun: on ? s : c.f, shine: on ? 0.42 : 0.06, amb: on ? 0.17 : 0.07, shadow: on ? 2.4 : 0 });
        if (on) {
          /* light: every ray ends on what it meets */
          var to = m === 'body' ? [-0.3, 0, 0.3].map(function (y) { return S.add(S.scale(s, 1 / Math.max(Math.abs(s[0]) / 0.5, Math.abs(s[1]) / 0.5, Math.abs(s[2]) / 0.6)), [0, y * (Math.abs(s[1]) > 0.7 ? 0 : 1), 0]); }) : [-1.55, -1.0, 1.0, 1.55].map(function (y) { return [0, y, 0]; });
          to.forEach(function (p, i) { for (var j = 0; j < 2; j++) { var v = (t * 0.55 + i * 0.37 + j * 0.5) % 1, a = 0.06 + (1 - v) * 1.7; ctx.save(); ctx.globalAlpha = Math.min(1, 5 * v, 1); S.path(ctx, c, [S.add(p, s, a + 0.34), S.add(p, s, a)], '#ffd98a', 2.4); ctx.restore(); } });
        } else L.pill(ctx, 'כדור הארץ מסתיר את השמש', B[0].x + B[0].w / 2, B[0].y + 20, '#cfe0f5', { 'in': c.o });
        hd.paint(ctx, '#ffd98a');
      });
      /* power along the orbit */
      var P = plot(ctx), pts = [], sum = 0, n = 360, w = half / D;
      [[-180, -180 + w], [180 - w, 180]].forEach(function (x) { L.rect(ctx, P.X(x[0]), P.y0, P.X(x[1]) - P.X(x[0]), P.y1 - P.y0, C.line + '66'); if (P.X(x[1]) - P.X(x[0]) > 26) K.text(ctx, 'צל', (P.X(x[0]) + P.X(x[1])) / 2, P.y0 + 13, C.muted, K.SMALL, 'center', true); });
      for (k = 0; k < n; k++) { var a = (k + 0.5) / n * TAU - Math.PI; pts.push([P.X(a / D), P.Y(g(a))]); sum += g(a) / n; }
      L.area(ctx, pts, P.y1, C.you + '1c'); L.curve(ctx, pts, C.you, 3); K.line(ctx, P.x0, P.Y(sum), P.x1, P.Y(sum), C.text, 1.5, [6, 5]);
      K.line(ctx, P.X(u / D), P.Y(now), P.X(u / D), P.y1, C.b, 1.5, [3, 4]); K.dot(ctx, P.X(u / D), P.Y(now), 6.5, C.b);
      out.set('בממוצע על כל ההקפה, כולל הצל: <b>' + K.fmt(sum * 100) + '%</b> ממה שאותו שטח היה נותן אילו פנה תמיד ישר לשמש. כרגע: ' + K.fmt(now * 100) + '%.');
    });
  });

  /* our satellite with wings of any area, seen from behind and a little above with its cells turned to the Sun. half: how far a wing reaches */
  var LEAN = 52, HAVE = H.wingSize(SAT.area);
  function near(r, area, down) { var g = H.wingSize(area), half = 0.76 + g.l, f = r.w / r.h > 1.2 ? 30 : 34; return S.orbitCam({ x: r.x, y: r.y, w: r.w, h: r.h, yaw: 207, pitch: 14, at: [0, 0, 0], shift: [0, down || 0], fov: f, near: 0.3, far: 900, dist: Math.max(5.6, half * 1.24 / Math.tan(f * D / 2) / Math.max(1, r.w / r.h)) }); }
  function winged(area, glow) { var it = H.sat(area, { wing: LEAN }); it.forEach(function (i) { if (i.k === 2) { i.e = '#2f7bf0'; i.ek = glow; } }); return it; }
  var LIGHT = S.unit([-0.79, -0.3, -0.62]);
  /* the gold line: the wings that our satellite has today, on the same plane as the ones that are drawn */
  function had(ctx, c) { var q = S.turn([0, 1, 0], LEAN); [1, -1].forEach(function (e) { var a = 0.74, b = a + HAVE.l, x = HAVE.w / 2; S.path(ctx, c, [[-x, a], [x, a], [x, b], [-x, b], [-x, a]].map(function (o) { return S.add([0, e * o[1], 0], S.apply(q, [o[0], 0, -0.03])); }), '#ffcf6b', 2.2); }); }
  H.near = near; H.winged = winged; H.LIGHT = LIGHT; H.had = had;      /* the card at the end of the chapter draws the same satellite */

  /* =====================================================================================
     3. From a square metre of light to the wings of the satellite, in their true size
     ===================================================================================== */
  Campus.sim('t3-size', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.24 : 0.5), eff = 0.3, dg = 0.015;
    var p = api.slider({ label: 'צריכה ממוצעת, כולל מרווח', min: 50, max: 800, step: 5, value: 240, digits: 0, unit: 'ואט' });
    var te = api.slider({ label: 'זמן בצל בכל הקפה', min: 0, max: 36, step: 1, value: 35, digits: 0, unit: 'דקות' });
    var y = api.slider({ label: 'שנות משימה', min: 1, max: 15, step: 1, value: 7, digits: 0, unit: '' });
    var ce = api.choice({ label: 'התאים', options: [{ value: 'tri', label: 'משולש צומת, 30%' }, { value: 'si', label: 'צורן, 17%' }], value: 'tri', onChange: set });
    function set(v) { eff = v === 'si' ? 0.17 : 0.3; dg = v === 'si' ? 0.0375 : 0.015; }
    var out = api.readout();
    api.note('בכל שורה: כמה נשאר ממטר רבוע של אור אחרי עוד הפסד. הלוחות מצוירים בגודל האמיתי שלהם לעומת הלוויין. הקפה של 98 דקות, זווית שמש של 22.5 מעלות. הירידה השנתית: 1.5% למשולש צומת, 3.75% לצורן.');
    api.onState(function (s) { if (s.p) p.set(s.p); if (s.te != null) te.set(s.te); if (s.y) y.set(s.y); if (s.c) { set(s.c); ce.set(s.c); } });
    S.onPhotos(function () { api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, B = L.split(cv, 0.52, 0.5), A = B[0], b = B[1], td = 98 - te.value, need = H.pArray(p.value, te.value, td), v = H.S0, rows = [['אור השמש על מטר רבוע', v, C.you]];
      v *= eff; rows.push(['אחרי היעילות של התאים', v, C.a]); v *= H.PACK; rows.push(['אחרי ההרכבה בלוח', v, C.a]); v *= SAT.sun; rows.push(['אחרי הזווית אל השמש', v, C.a]); v *= H.life(dg, y.value); rows.push([Campus.one('אחרי ' + K.fmt(y.value) + ' שנים'), v, C.c]);
      var area = need / v, c = near(A, area);
      ctx.clearRect(0, 0, cv.w, cv.h);
      R.inside(ctx, A, function () {
        L.rect(ctx, A.x, A.y, A.w, A.h, '#04070d'); S.stars(ctx, c, { a: 0.75 });
        S.draw(ctx, { cam: c, items: winged(area, 0.5), sun: LIGHT, shine: 0.3, amb: 0.17, shadow: 2.6 });
        L.pill(ctx, 'שטח הלוחות: ' + K.fmt(area, 1) + ' מ"ר', A.x + A.w / 2, A.y + A.h - 18, '#ffffff', { 'in': c.o, font: K.LABEL });
      });
      /* what is left of a square metre of light: what each step takes away stays as a pale piece of the bar */
      var pad = B[2] ? 10 : 14, bx = b.x + pad, bw = b.w - 2 * pad, top = b.y + (B[2] ? 12 : 8), rh = (b.y + b.h - top) / rows.length, bh = K.clamp(rh * 0.36, 5, 15);
      rows.forEach(function (r, i) {
        var yy = top + i * rh, was = i ? rows[i - 1][1] / H.S0 : 0, u = r[1] / H.S0, yb = yy + 14;
        K.text(ctx, r[0], bx + bw, yy + 4, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(r[1]) + ' ואט', bx, yy + 4, C.text, K.SMALL, 'left', true);
        L.rect(ctx, bx, yb, bw, bh, C.line.slice(0, 7) + '33'); if (i) L.rect(ctx, bx + bw * (1 - was), yb, bw * (was - u), bh, r[2].slice(0, 7) + '44'); L.rect(ctx, bx + bw * (1 - u), yb, bw * u, bh, r[2]);
      });
      out.set('כדי לתת ' + K.fmt(p.value) + ' ואט לאורך כל ההקפה, הלוחות צריכים לתת באור <b>' + K.fmt(need) + ' ואט</b>. בסוף המשימה מטר רבוע נותן ' + K.fmt(v) + ' ואט, ולכן צריך <b>' + K.fmt(area, 1) + ' מ"ר</b>.');
    });
  });

  /* =====================================================================================
     4. Far from the Sun: the same satellite at other places, with the wings that it would need there
     u, v: where the world stands in the picture (shares), s: its height as a share of the height of the picture
     ===================================================================================== */
  var PL = [['כדור הארץ', 1], ['מאדים', 1.524, 'far-mars', 0.27, 0.44, 0.62], ['חגורת האסטרואידים', 2.7, 'far-asteroid', 0.27, 0.42, 0.5], ['צדק', 5.203, 'far-jupiter', 0.3, 0.46, 0.84], ['שבתאי', 9.58, 'far-saturn', 0.45, 0.36, 0.62]];
  Campus.sim('t3-distance', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.96 : 0.46), sel = 0, d = 1;
    var ch = api.choice({ label: 'איפה הלוויין', options: PL.map(function (p, i) { return { value: i, label: p[0] }; }), value: 0, onChange: function (v) { sel = +v; if (L.STILL) d = PL[sel][1]; } });
    var say = H.say(api.readout());
    api.note('הלוויין והלוחות מצוירים באותו קנה מידה. שני המלבנים הזהובים הם הלוחות שיש לו היום, 2 מ"ר חדשים שפונים ישר לשמש. בקור עמוק ובאור חלש תאים מתנהגים אחרת, והחישוב מתעלם מזה. גודל כוכבי הלכת ברקע אינו בקנה מידה. הצילומים: מאדים, NASA/ESA (Hubble); האסטרואיד Ida, NASA/JPL (Galileo); צדק, NASA/JPL/University of Arizona (Cassini); שבתאי, NASA/JPL/Space Science Institute (Cassini).');
    api.onState(function (s) { if (s.i != null) { sel = +s.i; ch.set(sel); if (L.STILL) d = PL[sel][1]; } });
    S.onPhotos(function () { api.redraw(); });
    api.loop(function (dt) { var to = PL[sel][1]; if (d === to) return; d = Math.abs(d / to - 1) < 0.004 ? to : to * Math.pow(d / to, Math.exp(-dt * 4.2)); api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, A = L.all(cv), P = PL[sel], P0 = H.S0 * SAT.eff * H.PACK * SAT.area, area = SAT.area * d * d, tall = w / h < 1.3, c = near(A, area, tall ? 0.02 : 0.05), k = PL[sel][1], im;
      ctx.clearRect(0, 0, w, h);
      R.inside(ctx, A, function () {
        L.rect(ctx, 0, 0, w, h, '#04070d'); S.stars(ctx, c, { a: 0.8 });
        if (!P[2]) { var r = h * 0.33, x = w * 0.27, y = h * 0.45; L.keep(ctx, 'earth', { x: x - r, y: y - r, w: 2 * r, h: 2 * r }, [S.ready], function (p) { S.draw(p, { cam: S.camera({ x: x - r, y: y - r, w: 2 * r, h: 2 * r, eye: [-6, 0, 0], at: [0, 0, 0], up: [0, 0, 1], fov: 2 * Math.asin(1 / 6) / D }), items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], 150))], sun: [-0.8, 0.45, 0.35], shadow: 0, amb: 0.03 }); }); }
        else if ((im = S.shot(P[2], api.redraw))) { var H1 = h * P[5], W1 = H1 * im.width / im.height, rings = sel === 4, m = w * (rings ? tall ? 0.64 : 0.9 : 0.52); if (W1 > m) { H1 *= m / W1; W1 = m; } ctx.drawImage(im, w * (rings && tall ? 0.345 : P[3]) - W1 / 2, h * P[4] - H1 / 2, W1, H1); }
        S.draw(ctx, { cam: c, items: winged(area, 0.5 / Math.sqrt(d)), sun: LIGHT, shine: 0.25, amb: 0.17, shadow: Math.max(2.6, 0.6 * H.wingSize(area).l) });
        /* the wings that it has: two square metres */
        had(ctx, c);
        /* the Sun as it is seen from there: its size goes down with the distance */
        var sx = w - (tall ? 62 : 84), sy = h * 0.13 + 6; H.sun(ctx, sx, sy, Math.max(1.6, h * 0.08 / d), C); R.word(ctx, 'כך נראית השמש משם', sx, sy + (h < 280 ? h * 0.11 + 12 : h * 0.18 + 10), '#dfe7f2', K.SMALL, 'center');
        var yb = h - 17, one = d < 1.02;
        L.pill(ctx, 'הלוחות שיש לו: 2 מ"ר', one || tall ? w / 2 : w * 0.27, tall && !one ? yb - 25 : yb, '#ffcf6b', { 'in': c.o }); if (!one) L.pill(ctx, 'לאותו הספק צריך שם: ' + K.fmt(area, area < 10 ? 1 : 0) + ' מ"ר', tall ? w / 2 : w * 0.7, yb, '#9cc4ff', { 'in': c.o });
      });
      say(k === 1 ? 'ליד כדור הארץ הלוחות של הלוויין שלנו נותנים <b>' + K.fmt(P0) + ' ואט</b>, כשהם חדשים ופונים ישר לשמש.' : 'הלוחות של הלוויין שלנו היו נותנים שם <b>' + K.fmt(P0 / k / k, P0 / k / k < 20 ? 1 : 0) + ' ואט</b> במקום ' + K.fmt(P0) + '. כדי לקבל אותו הספק צריך שטח גדול פי ' + K.fmt(k * k, k < 3 ? 1 : 0) + '.');
    });
  });
})();
