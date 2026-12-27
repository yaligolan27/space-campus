/* The small pictures of the glossary of this chapter. They are made of the same real things as the demonstrations of its topics: the granite stone on the ice, the empty suit and the tool bag, the hammer
   and the feather, our satellite, NASA's photographs of the Earth, the Moon and the Sun. Each picture says one thing in one line, and it says it already at its first moment: who asked for less motion
   sees only that one. The two frames of reference (g-eci, g-ecef) stand beside their demonstration, in c3-frames.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, R = window.Real, D = Math.PI / 180, TAU = 2 * Math.PI;
  /* Words on the page: T. Words on a picture, with a dark rim: word. A story that is told again and again, and its turn, on a picture and on the page: lap, dark, gone (all in 00-tools.js) */
  var pic = L.pic, lap = L.lap, dark = L.dark, gone = L.gone, word = L.word, T = L.label;
  var INK = '#10142A', BLUE = '#1d4ed8', RUST = '#c2410c', GREEN = '#047857';      /* on the bright ice: the same by day and by night */
  function mod(a, n) { return ((a % n) + n) % n; }
  /* the photograph of the Earth in the middle of a drawing; lat, lon: the point that looks at us */
  function earth(ctx, x, y, r, C, lat, lon) { K.earthDisc(ctx, x, y, r, C, { lat0: lat == null ? 24 : lat, lon0: lon == null ? 30 : lon }); }
  /* our satellite, s pixels to a metre; its cells are lit, so that it is seen on the page by night and by day */
  function sat(ctx, x, y, s, o) { L.sat(ctx, x, y, s, Object.assign({ glow: { wingL: '#2f7bf0', wingR: '#2f7bf0' } }, o)); }

  /* ---- topics 1 and 2: vectors, forces, Newton's three laws, gravity, the circular orbit ---- */
  /* The stone on the ice, with a camera that travels with it. way: how far it has come, [x, y] in metres: the scratches in the ice pass by. under(cam) draws what lies on the ice */
  function ice(ctx, r, api, way, under) {
    var i = R.ice(r), k, x, y, l, a, q; ctx.fillStyle = '#8fa9b8'; ctx.fillRect(r.x, r.y, r.w, r.h); R.pic(ctx, 'rink', i.q, api);
    for (k = 0; k < 80; k++) {
      x = mod(L.rnd(k, 1) * 6 - way[0], 6) - 2; y = mod(L.rnd(k, 2) * 6 - way[1], 6) - 2.2; l = 0.05 + 0.13 * L.rnd(k, 3); a = L.rnd(k, 4) * TAU; q = i.cam.at([x, y, 0]);
      if (!q || q[1] < r.y + 34 || q[1] > r.y + r.h - 34) continue;      /* there the words stand */
      S.path(ctx, i.cam, [[x, y, 0], [x + l * Math.cos(a), y + l * Math.sin(a), 0]], L.rnd(k, 5) > 0.5 ? 'rgba(255,255,255,0.6)' : 'rgba(40,80,110,0.34)', 1.2);
    }
    under(i.cam); R.pic(ctx, 'rink-stone', i.q, api, R.STONE);
  }
  function polar(l, a) { return [l * Math.cos(a * D), l * Math.sin(a * D)]; }
  function onIce(ctx, cam, a, b, col, w, dash) { return S.arrow(ctx, cam, [a[0], a[1], 0.03], [b[0], b[1], 0.03], col, w, dash); }

  /* the velocity of the stone: first its length changes, then its direction. The ice under it passes as the arrow says */
  var TV = 9, speed = function (u) { var s = u < TV / 2 ? Math.sin(TAU * u / TV) : 0; return 0.44 + 0.36 * s * s; }, course = function (u) { var s = u > TV / 2 ? Math.sin(TAU * (u - TV / 2) / TV) : 0; return -8 - 74 * s * s; };
  function went(t) { var x = 0, y = 0, u, v; for (u = 0; u < t; u += 0.05) { v = polar(speed(u) * 1.5 * Math.min(0.05, t - u), course(u)); x += v[0]; y += v[1]; } return [x, y]; }
  var LAP = null;
  Campus.gloss('g-vec-sum', pic(0.72, function (ctx, w, h, t, C, api) {             // the length of the arrow says how much, its direction says where to
    LAP = LAP || went(TV); var r = { x: 0, y: 0, w: w, h: h }, u = t % TV, n = Math.floor(t / TV), a = went(u), v = polar(speed(u) + 0.12, course(u)), turns = u > TV / 2;
    R.inside(ctx, r, function () {
      ice(ctx, r, api, [n * LAP[0] + a[0], n * LAP[1] + a[1]], function (cam) { onIce(ctx, cam, [0, 0], v, RUST, 5); });
      T(ctx, 'האורך: כמה מהר', 10, 16, turns ? INK : RUST, K.SMALL, 'left'); T(ctx, 'הכיוון: לאן', w - 10, 16, turns ? RUST : INK, K.SMALL, 'right');
    });
  }));
  Campus.gloss('g-net-force', pic(0.72, function (ctx, w, h, t, C, api) {           // two forces on the stone, and the one arrow that does the same as both: the stone speeds up along it
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t, 6.5), A = polar(0.6, -62), B = polar(1.02, 66), N = [A[0] + B[0], A[1] + B[1]], s = 0.16 * q.u * q.u, l = Math.hypot(N[0], N[1]);
    R.inside(ctx, r, function () {
      ice(ctx, r, api, [N[0] / l * s, N[1] / l * s], function (cam) {
        onIce(ctx, cam, A, N, 'rgba(194,65,12,0.6)', 1.6, [4, 4]); onIce(ctx, cam, B, N, 'rgba(29,78,216,0.6)', 1.6, [4, 4]); onIce(ctx, cam, [0, 0], A, BLUE, 4); onIce(ctx, cam, [0, 0], B, RUST, 4);
        var p = onIce(ctx, cam, [0, 0], N, GREEN, 6); T(ctx, 'הכוח השקול', p[0] + 12, p[1] - 13, GREEN, K.LABEL);
      });
      T(ctx, 'האבן מאיצה בכיוון הכוח השקול', w / 2, h - 13, INK); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-inertia', pic(0.56, function (ctx, w, h, t, C, api) {             // no net force: the stone covers the same way in every second
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t + 3, 5.6), step = w * 0.235, s = w * 0.175, y = h * 0.56, n = Math.floor(q.u), k, x0 = -w * 0.02, al;
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#8fa9b8'; ctx.fillRect(0, 0, w, h); R.pic(ctx, 'rink', { x: -w * 1.3, y: -w * 0.5, w: w * 2.4, h: w * 1.6 }, api);
      function stone(x, al) {
        ctx.save(); ctx.globalAlpha = al; var g = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.62); g.addColorStop(0, 'rgba(20,40,60,0.6)'); g.addColorStop(1, 'rgba(20,40,60,0)'); ctx.save(); ctx.translate(x + s * 0.12, y + s * 0.3); ctx.scale(1, 0.26); ctx.fillStyle = g; ctx.fillRect(-s, -s, 2 * s, 2 * s); ctx.restore();
        R.pic(ctx, 'rink-stone', { x: x - s / 2, y: y - s * 0.44, w: s, h: s * 191 / 250 }, api); ctx.restore();
      }
      K.line(ctx, 0, y + s * 0.46, w, y + s * 0.46, 'rgba(36,80,111,0.5)', 1.4);
      for (k = 1; k <= n && k < 6; k++) { K.line(ctx, x0 + k * step, y + s * 0.4, x0 + k * step, y + s * 0.62, INK, 1.8); al = K.clamp((q.u - k - 0.7) / 0.3, 0, 1) * 0.36; if (al > 0.02) stone(x0 + k * step, al); if (k > 1 && x0 + k * step < w - 8) T(ctx, 'שנייה', x0 + (k - 0.5) * step, y + s * 0.74, INK); }
      var x = x0 + step * q.u; stone(x, 1); K.arrow(ctx, x + s * 0.54, y, x + s * 1.2, y, RUST, 4);
      T(ctx, 'הכוח השקול אפס: אותה מהירות תמיד', w / 2, 15, INK); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-action-reaction', pic(0.74, function (ctx, w, h, t, C, api) {     // two equal forces in opposite directions, on two bodies; the light one leaves faster
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t, 5), on = q.u < 1.9, s = Math.max(0, q.u - 1.9), p = L.ease(Math.min(1, q.u / 1.9)), ha = h * 0.6, wa = ha * 152 / 313, wb = wa * 0.92, hb = wb * 185 / 266, y = h * 0.52, yh = y - ha * 0.09, l = w * 0.17;
    var xa = w * 0.4 - p * 0.8 - s * 2.2, xb = w * 0.4 + wa * 0.5 + wb * 0.46 + p * 5 + s * 22;
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#01040c'; ctx.fillRect(0, 0, w, h); var e = h * 2.6; R.pic(ctx, 'drift-earth', { x: w - e, y: h - e * 0.171, w: e, h: e * 0.238 }, api);
      R.pic(ctx, 'drift-suit', { x: xa - wa / 2, y: y - ha / 2, w: wa, h: ha }, api); R.pic(ctx, 'drift-bag', { x: xb - wb / 2, y: yh - hb / 2, w: wb, h: hb }, api);
      if (on) {
        R.arrow(ctx, xa - wa * 0.44, yh, xa - wa * 0.44 - l, yh, C.e, 4); R.arrow(ctx, xb + wb * 0.42, yh, xb + wb * 0.42 + l, yh, C.e, 4);
        word(ctx, w, 'על החליפה', xa - wa * 0.44 - l * 0.95, yh - 16, '#FFFFFF'); word(ctx, w, 'על התיק', xb + wb * 0.42 + l * 0.7, yh - 16, '#FFFFFF');
      }
      word(ctx, w, on ? 'שני כוחות שווים, בכיוונים הפוכים' : 'התיק קל, ולכן הוא מהיר יותר', w / 2, 16, '#FFFFFF'); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-free-fall', pic(1, function (ctx, w, h, t, C, api) {              // no air: only gravity acts, and it gives every body the same acceleration
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t + 1.55, 4.4), H = 5, G0 = 9.80665, u = q.u * 0.45, s = w * 0.2, y0 = 34 + s, yG = h - 22, k = (yG - y0) / H, end = Math.sqrt(2 * H / G0), xh = w * 0.38, xf = w * 0.7, i, now = fall(u);
    function fall(v) { return Math.min(H, 0.5 * G0 * v * v); }
    function both(d, al, lie) {
      var hh = s, ww = s * 339 / 589, fw = s * 1.15, fh = fw * 156 / 760, y = y0 + d * k; ctx.save(); ctx.translate(xh, y); if (lie) ctx.rotate(-1.13 * lie * lie); R.pic(ctx, 'drop-hammer', { x: -ww * 0.93, y: -hh, w: ww, h: hh }, api, null, al); ctx.restore();
      R.pic(ctx, 'drop-feather', { x: xf - fw / 2, y: y - fh, w: fw, h: fh }, api, null, al);
    }
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#0d1118'; ctx.fillRect(0, 0, w, h); R.pic(ctx, 'chamber', R.cover({ x: 0, y: 0, w: w, h: h }, 778 / 722, 0.3, 0.6), api); ctx.fillStyle = 'rgba(6,9,15,0.5)'; ctx.fillRect(0, 0, w, h);
      K.line(ctx, 0, yG, w, yG, 'rgba(214,226,238,0.6)', 1.5); for (i = 0; i * 0.2 < Math.min(u, end) - 0.02; i++) both(fall(i * 0.2), 0.3);
      both(now, 1, K.clamp((u - end) / 0.16, 0, 1));
      if (u < end) { [xh - s * 0.86, xf + s * 0.8].forEach(function (x) { R.arrow(ctx, x, y0 + now * k - s * 0.7, x, y0 + now * k - s * 0.7 + 30, C.d, 4); word(ctx, w, 'g', x + (x < w / 2 ? -12 : 12), y0 + now * k - s * 0.7 + 14, '#FFFFFF', '600 14px "Noto Sans Hebrew", sans-serif'); }); }
      word(ctx, w, 'בלי אוויר נופלים יחד', w / 2, 16, '#FFFFFF'); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-inverse-square', pic(0.6, function (ctx, w, h, t, C) {            // the force on our satellite at one, two and three distances from the middle of the Earth
    var u = t % 9, x0 = w * 0.88, d = w * 0.25, y = h * 0.37, k = Math.floor(u / 3), go = L.ease(K.clamp((u - 3 * k - 1.9) / 1.1, 0, 1)), at = k + 1 + (k < 2 ? go : -2 * go), RE = d * 0.46, A = d * 0.62, near = Math.round(at), W = ['1', 'רבע', 'תשיעית'];
    function pull(x, n, al) { K.arrow(ctx, x + 4, y - 24, x + 4 + A / n / n, y - 24, C.e + al, Math.max(2, 5 / n)); }
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip(); earth(ctx, x0, y, RE, C); ctx.restore(); K.line(ctx, x0 - RE - 3, y, 4, y, C.line, 1.4, [4, 5]);
    [1, 2, 3].forEach(function (n) {
      var x = x0 - n * d, on = Math.abs(at - n) < 0.08; if (!on) { ctx.save(); ctx.globalAlpha = 0.36; sat(ctx, x, y, 8); ctx.restore(); pull(x, n, '88'); }
      T(ctx, String(n), x, h - 30, n === near ? C.you : C.muted, K.LABEL); T(ctx, W[n - 1], x, h - 11, n === near ? C.e : C.muted, K.LABEL);
    });
    sat(ctx, x0 - at * d, y, 8); pull(x0 - at * d, at, '');
    T(ctx, 'המרחק:', w - 6, h - 30, C.text, K.SMALL, 'right'); T(ctx, 'הכוח:', w - 6, h - 11, C.text, K.SMALL, 'right');
  }));
  Campus.gloss('g-accel-in', pic(1, function (ctx, w, h, t, C) {                    // the velocity along the orbit, the acceleration to the middle of the Earth: it only turns the arrow of the velocity
    var a = 0.9 - t * 0.55, cx = w / 2, cy = (h - 38) / 2, ro = (h - 38) * 0.38, c = Math.cos(a), s = Math.sin(a), x = cx + ro * c, y = cy - ro * s, l = w * 0.17, g = ro * 0.5;
    earth(ctx, cx, cy, ro * 0.62, C); K.ring(ctx, cx, cy, ro, C.muted + '99', 1.4, [4, 5]);
    K.arrow(ctx, x + s * 11, y + c * 11, x + s * (11 + l), y + c * (11 + l), C.b, 4); K.arrow(ctx, x - c * 9, y + s * 9, x - c * (9 + g), y + s * (9 + g), C.d, 4); sat(ctx, x, y, 6, { turn: Math.PI / 2 - a });
    T(ctx, 'המהירות: לאורך המסלול', w / 2, h - 26, C.b); T(ctx, 'התאוצה: אל מרכז כדור הארץ', w / 2, h - 9, C.d);
  }));
  Campus.gloss('g-two-orbits', pic(1, function (ctx, w, h, t, C) {                  // two circular orbits: how far each satellite comes in the same time
    var cx = w / 2, cy = (h - 38) / 2, r2 = (h - 38) * 0.45, r1 = r2 * 0.52, w1 = 0.62, w2 = w1 * Math.pow(r1 / r2, 1.5);
    earth(ctx, cx, cy, r1 * 0.68, C);
    [[r1, w1, 1.3, C.a, 24], [r2, w2, 2.2, C.you, 24 * Math.sqrt(r1 / r2)]].forEach(function (o) {
      var a = o[2] + t * o[1], x = cx + o[0] * Math.cos(a), y = cy - o[0] * Math.sin(a), i; K.ring(ctx, cx, cy, o[0], o[3] + '66', 1.4);
      for (i = 0; i < 12; i++) { ctx.save(); ctx.globalAlpha = 1 - i / 12; ctx.strokeStyle = o[3]; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(cx, cy, o[0], -(a - i * 0.12 * o[1]), -(a - (i + 1) * 0.12 * o[1] - 0.01)); ctx.stroke(); ctx.restore(); }
      K.arrow(ctx, x - Math.sin(a) * 9, y - Math.cos(a) * 9, x - Math.sin(a) * (9 + o[4]), y - Math.cos(a) * (9 + o[4]), C.b, 3.4); sat(ctx, x, y, 5, { turn: Math.PI / 2 - a });
    });
    T(ctx, 'מסלול נמוך: מהיר, הקפה קצרה', w / 2, h - 26, C.a); T(ctx, 'מסלול גבוה: איטי, הקפה ארוכה', w / 2, h - 9, C.you);
  }));

  /* ---- topics 3 and 6 to 8: the ellipse, Kepler's laws, the important orbits, what changes an orbit, manoeuvres ---- */
  /* An orbit with the Earth in its right focus: its middle (x, y), half its length a. at(M): where the satellite is after that share of its round (M in radians from the perigee, by Kepler's equation),
     and its velocity (u to the right, v down). piece: a part of the line, from one angle E to another; sector: what the line from the Earth covered on the way */
  function orbit(x, y, a, e) {
    var b = a * Math.sqrt(1 - e * e), o = { f: x + a * e, a: a, b: b };
    o.at = function (M) { M = mod(M, TAU); var E = M + e * Math.sin(M), i, c, s, k; for (i = 0; i < 7; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); c = Math.cos(E); s = Math.sin(E); k = a / (1 - e * c); return { E: E, x: x + a * c, y: y - b * s, u: -s * k, v: -c * k * b / a }; };
    o.piece = function (ctx, E0, E1, col, w, dash) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, -E0, -E1, true); ctx.stroke(); ctx.restore(); };
    o.sector = function (ctx, E0, E1, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(o.f, y); ctx.ellipse(x, y, a, b, 0, -E0, -E1, true); ctx.closePath(); ctx.fill(); ctx.restore(); };
    return o;
  }
  /* the way a satellite just made on a circle: a tail that fades, s radians long */
  function tail(ctx, cx, cy, r, a, s, col, w) { ctx.save(); ctx.globalAlpha = 0.15; ctx.strokeStyle = col; ctx.lineWidth = w || 4; for (var i = 1; i < 15; i++) { ctx.beginPath(); ctx.arc(cx, cy, r, -a, -a + i * s / 14); ctx.stroke(); } ctx.restore(); }

  Campus.gloss('g-areas', pic(0.77, function (ctx, w, h, t, C) {                   // in the same time the line from the Earth to the satellite covers the same area, near and far
    var y = (h - 20) / 2, q = orbit(w / 2, y, w * 0.44, 0.65), d = Math.PI / 7, M = Math.PI + d * 0.6 + t * 0.7, p = q.at(M);
    [[0, C.d], [Math.PI, C.e]].forEach(function (s) {
      var a = s[0] ? q.at(Math.PI - d).E : -q.at(d).E, b = s[0] ? TAU - a : -a, u = mod(M - s[0] + d, TAU), now = !s[0] && p.E > Math.PI ? p.E - TAU : p.E;
      q.sector(ctx, a, b, s[1] + '3a'); ctx.save(); ctx.globalAlpha = u < 2 * d ? 1 : K.clamp((3.6 - u) / 0.9, 0, 1); q.sector(ctx, a, u < 2 * d ? now : b, s[1] + '99'); ctx.restore(); q.piece(ctx, a, b, s[1], 4);
    });
    q.piece(ctx, 0, TAU, C.muted, 1.5); K.line(ctx, q.f, y, p.x, p.y, C.you, 1.8); earth(ctx, q.f, y, 14, C); sat(ctx, p.x, p.y, 6);
    T(ctx, 'אותו זמן, אותו שטח', w / 2, h - 9, C.text);
  }));
  Campus.gloss('g-apsides', pic(0.62, function (ctx, w, h, t, C) {                 // the two ends of the orbit: near the Earth and fast, far from it and slow
    var y = h / 2, x = w * 0.355, q = orbit(x, y, w * 0.335, 0.65), p = q.at(5.6 + t * 0.7), n = Math.hypot(p.u, p.v);
    q.piece(ctx, 0, TAU, C.muted, 1.6); K.dot(ctx, x + q.a, y, 4.5, C.d); K.dot(ctx, x - q.a, y, 4.5, C.e); earth(ctx, q.f, y, 14, C);
    T(ctx, 'פריגיאה', w - 4, y - 8, C.d, K.SMALL, 'right'); T(ctx, 'קרוב, מהיר', w - 4, y + 8, C.text, K.SMALL, 'right'); T(ctx, 'אפוגיאה', x - q.a + 11, y - 8, C.e, K.SMALL, 'left'); T(ctx, 'רחוק, איטי', x - q.a + 11, y + 8, C.text, K.SMALL, 'left');
    K.arrow(ctx, p.x + p.u / n * 9, p.y + p.v / n * 9, p.x + p.u / n * 9 + p.u * 0.2, p.y + p.v / n * 9 + p.v * 0.2, C.b, 3.4); sat(ctx, p.x, p.y, 6);
  }));
  Campus.gloss('g-third', pic(1.16, function (ctx, w, h, t, C) {                   // four times the radius: in the time of one round, the inner satellite makes eight
    var r2 = w * 0.42, r1 = r2 / 4, cx = w / 2, cy = r2 + 12, n = mod(t + 4.9, 12) / 1.5, a = Math.PI / 2 + TAU * n, b = Math.PI / 2 + TAU * n / 8;
    earth(ctx, cx, cy, 13, C);
    [[r1, a, C.a, 4.4, 2.6], [r2, b, C.you, 5, 0.33]].forEach(function (o) { K.ring(ctx, cx, cy, o[0], o[2] + '77', 1.4); tail(ctx, cx, cy, o[0], o[1], o[4], o[2]); sat(ctx, cx + o[0] * Math.cos(o[1]), cy - o[0] * Math.sin(o[1]), o[3], { turn: Math.PI / 2 - o[1] }); });
    T(ctx, 'הקפות באותו זמן:', w / 2, h - 46, C.text);
    [['רדיוס 1:', C.a, 8, n], ['רדיוס 4:', C.you, 1, n / 8]].forEach(function (o, i) {
      var y = h - 27 + 18 * i, k, x; T(ctx, o[0], w - 8, y, o[1], K.SMALL, 'right');
      for (k = 0; k < o[2]; k++) { x = w - 72 - 18 * k; K.ring(ctx, x, y, 5.5, o[1], 1.3); var s = K.clamp(o[3] - k, 0, 1); if (s > 0) { ctx.save(); ctx.fillStyle = o[1]; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 5.5, -Math.PI / 2, -Math.PI / 2 - TAU * s, true); ctx.closePath(); ctx.fill(); ctx.restore(); } }
    });
  }));
  Campus.gloss('g-classes', pic(0.96, function (ctx, w, h, t, C) {                 // the three heights, to scale, and how fast each one goes round
    var r3 = w * 0.4, k = r3 / K.R_GEO, cx = w / 2, cy = r3 + 10, R0 = K.RE * k, r1 = (K.RE + 2000) * k, r2 = 26560 * k;
    [[R0, r1, C.a + '88'], [r1, r3, C.e + '1f']].forEach(function (b) { ctx.save(); ctx.fillStyle = b[2]; ctx.beginPath(); ctx.arc(cx, cy, b[1], 0, TAU); ctx.arc(cx, cy, b[0], 0, TAU, true); ctx.fill(); ctx.restore(); });
    K.ring(ctx, cx, cy, r2, C.e + 'aa', 1.3, [3, 4]); K.ring(ctx, cx, cy, r3, C.you, 2); earth(ctx, cx, cy, R0, C);
    [[(K.RE + 1400) * k, 3.4], [r2, 4.6], [r3, 5]].forEach(function (o, i) { var a = [2.2, 0.35, 2.75][i] + t * TAU / 60 * Math.pow(r3 / o[0], 1.5); sat(ctx, cx + o[0] * Math.cos(a), cy - o[0] * Math.sin(a), o[1], { turn: Math.PI / 2 - a }); });
    T(ctx, 'בינוני (MEO)', cx, cy - (r2 + r3) / 2, C.e); T(ctx, 'נמוך (LEO)', cx, cy + r1 + 15, C.a); T(ctx, 'גאוסטציונרי (GEO)', cx, h - 9, C.you);
  }));
  Campus.gloss('g-geo', pic(1, function (ctx, w, h, t, C) {                        // from above the north pole, to scale: a place on the ground and the satellite above it turn together
    var cx = w / 2, cy = (h - 38) / 2, ro = cy - 9, r = ro * K.RE / K.R_GEO, a = 0.7 + t * 0.5, c = Math.cos(a), s = Math.sin(a);
    K.ring(ctx, cx, cy, ro, C.muted + '99', 1.4, [4, 5]); tail(ctx, cx, cy, ro, a, 0.75, C.a, 4); earth(ctx, cx, cy, r, C, 90, Math.round(mod(20 - a / D - 90 + 180, 360) - 180));
    K.line(ctx, cx + r * c, cy - r * s, cx + (ro - 8) * c, cy - (ro - 8) * s, C.you, 1.6, [3, 4]); K.dot(ctx, cx + r * c, cy - r * s, 3.4, C.you); sat(ctx, cx + ro * c, cy - ro * s, 6.5, { turn: Math.PI / 2 - a });
    T(ctx, 'הקרקע והלוויין מסתובבים יחד', w / 2, h - 26, C.text); T(ctx, 'גובה: 35,786 ק"מ, בקנה מידה אמיתי', w / 2, h - 9, C.muted);
  }));
  Campus.gloss('g-fig8', pic(1, function (ctx, w, h, t, C, api) {                  // an orbit of one day that is tilted by 40 degrees: over the ground the satellite draws an 8
    var r = { x: 0, y: 0, w: w, h: h }, k = w / 104, i = 40 * D, u0 = 0.9 + t * 0.55;
    function at(u) { var lon = mod(Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) - u + Math.PI, TAU) - Math.PI; return [w / 2 + lon / D * k, h / 2 + 4 - Math.asin(Math.sin(i) * Math.sin(u)) / D * k]; }
    function way(a, b, col, lw) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); for (var n = 0; n <= 60; n++) { var p = at(a + (b - a) * n / 60); ctx[n ? 'lineTo' : 'moveTo'](p[0], p[1]); } ctx.stroke(); ctx.restore(); }
    R.inside(ctx, r, function () {
      Campus.earthMap(ctx, w / 2 - 200 * k, h / 2 + 4 - 90 * k, 360 * k, 180 * k); ctx.fillStyle = 'rgba(4,10,24,0.3)'; ctx.fillRect(0, 0, w, h);
      L.rim(ctx, 3, function () { K.line(ctx, 0, h / 2 + 4, w, h / 2 + 4, 'rgba(255,255,255,0.75)', 1.2, [5, 5]); }); word(ctx, w, 'קו המשווה', 8, h / 2 - 7, '#FFFFFF', K.SMALL, 'left');
      way(0, TAU, 'rgba(0,0,0,0.55)', 5); way(0, TAU, C.you, 2.2); way(u0 - 1.5, u0, '#FFFFFF', 3); var p = at(u0); sat(ctx, p[0], p[1], 7);
      word(ctx, w, 'פעם ביממה: ספרה 8', w / 2, 15, '#FFFFFF');
    });
  }));
  Campus.gloss('g-sso', pic(0.98, function (ctx, w, h, t, C, api) {                // the Earth goes round the Sun, and the plane of the orbit turns with it: its angle to the Sun stays
    var cx = w / 2, cy = (h - 38) / 2, ro = cy - 27, k;
    R.sun(ctx, cx, cy, 15, api, 2.2); K.ring(ctx, cx, cy, ro, C.muted + '66', 1.2, [3, 5]);
    function plane(half) { ctx.strokeStyle = C.you; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, 0, 27, 3.8, -22.5 * D, 0, half ? Math.PI : TAU); ctx.stroke(); }
    function place(b, al, now) {      /* seen from above the north pole, the Sun to the left: one half of the orbit passes over the pole, the other one behind the Earth */
      ctx.save(); ctx.globalAlpha = al; ctx.translate(cx + ro * Math.cos(b), cy - ro * Math.sin(b)); ctx.rotate(-b); if (now) K.line(ctx, -14, 0, 19 - ro, 0, C.muted, 1.4, [3, 3]);
      plane(); earth(ctx, 0, 0, 14, C, 90, 0); ctx.beginPath(); ctx.arc(0, 0, 14.4, 0, TAU); ctx.save(); ctx.clip(); var g = ctx.createLinearGradient(-1, 0, 8, 0); g.addColorStop(0, 'rgba(2,6,18,0)'); g.addColorStop(1, 'rgba(2,6,18,0.84)'); ctx.fillStyle = g; ctx.fillRect(-15, -15, 30, 30); ctx.restore(); plane(true); ctx.restore();
    }
    var b = 0.8 + t * 0.35; for (k = 0; k < 4; k++) { var c = k * Math.PI / 2 + 0.02, far = Math.abs(mod(b - c + Math.PI, TAU) - Math.PI); if (far > 0.45) place(c, 0.72 * Math.min(1, (far - 0.45) / 0.3)); } place(b, 1, true);
    T(ctx, 'המישור מסתובב כמעלה אחת ביום', w / 2, h - 26, C.you); T(ctx, 'הזווית שלו אל השמש לא משתנה', w / 2, h - 9, C.text);
  }));

  /* ---- topics 4 to 6: two angles, straight down and straight up, what is seen from a height, the long orbit ---- */
  Campus.gloss('g-anomaly', pic(0.92, function (ctx, w, h, t, C) {                 // two angles at the Earth: where the satellite is, and how much of the time of one round has gone by
    var y = (h - 40) / 2, q = orbit(w / 2, y, w * 0.43, 0.6), M = mod(1.15 + t * 0.6, TAU), p = q.at(M), nu = mod(Math.atan2(y - p.y, p.x - q.f), TAU), l = 47;
    q.piece(ctx, 0, TAU, C.muted, 1.5); K.line(ctx, q.f, y, w / 2 + q.a, y, C.d, 2); K.dot(ctx, w / 2 + q.a, y, 4, C.d);
    K.line(ctx, q.f, y, q.f + l * Math.cos(M), y - l * Math.sin(M), C.e, 2.2, [5, 4]); K.line(ctx, q.f, y, p.x, p.y, C.you, 2);
    [[21, M, C.e], [31, nu, C.you]].forEach(function (o) { ctx.save(); ctx.strokeStyle = o[2]; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q.f, y, o[0], 0, -o[1], true); ctx.stroke(); ctx.restore(); });
    earth(ctx, q.f, y, 13, C); sat(ctx, p.x, p.y, 6); T(ctx, 'ν: הזווית אל הלוויין', w / 2, h - 26, C.you); T(ctx, 'M: הזמן שעבר מהפריגיאה, כזווית', w / 2, h - 9, C.e);
  }));
  Campus.gloss('g-nadir', pic(0.92, function (ctx, w, h, t, C) {                   // straight down from the satellite, straight up from a person on the ground: both on a line with the middle of the Earth
    var H = h - 40, r = H * 0.3, cx = w / 2, cy = H * 0.62, a = 0.95 + 0.4 * Math.sin(0.4 + t * 0.6), b = 2.2, d = r * 1.95, P = function (q, m) { return [cx + m * Math.cos(q), cy - m * Math.sin(q)]; }, s = P(a, d), g = P(a, r), o = P(b, r), z = P(b, r + 38), n = P(a, d - 11);
    earth(ctx, cx, cy, r, C); [[g, C.a], [o, C.c]].forEach(function (l) { L.rim(ctx, 2, function () { K.line(ctx, l[0][0], l[0][1], cx, cy, l[1], 1.6, [3, 4]); }); }); K.dot(ctx, cx, cy, 3, '#FFFFFF');
    K.arrow(ctx, n[0], n[1], g[0], g[1], C.a, 3.6); K.arrow(ctx, o[0], o[1], z[0], z[1], C.c, 3.6); K.dot(ctx, o[0], o[1], 4.5, C.c); sat(ctx, s[0], s[1], 9, { turn: Math.PI / 2 - a });
    T(ctx, 'נדיר: מהלוויין ישר למטה', w / 2, h - 26, C.a); T(ctx, 'זניט: מהצופה ישר למעלה', w / 2, h - 9, C.c);
  }));
  Campus.gloss('g-footprint', pic(0.74, function (ctx, w, h, t, C) {               // the higher the satellite, the larger the part of the Earth that it sees, and never one half
    var r = w * 0.195, x = r + 8, y = (h - 38) / 2, H = 400 + 17000 * (0.5 - 0.5 * Math.cos(1.25 + t * 0.6)), m = K.lam(H, 0), p = x + r * (1 + H / K.RE), gx = x + r * Math.cos(m), gy = r * Math.sin(m);
    ctx.save(); ctx.fillStyle = C.c + '2e'; ctx.beginPath(); ctx.moveTo(p, y); ctx.lineTo(gx, y - gy); ctx.lineTo(gx, y + gy); ctx.closePath(); ctx.fill(); ctx.restore(); earth(ctx, x, y, r, C);
    K.line(ctx, p, y, gx, y - gy, C.c, 1.5); K.line(ctx, p, y, gx, y + gy, C.c, 1.5); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, -m, m); ctx.stroke(); ctx.restore(); sat(ctx, p, y, 8, { turn: Math.PI / 2 });
    T(ctx, 'רואים ' + K.fmt(K.capFrac(H, 0) * 100, 0) + '% מכדור הארץ', w / 2, h - 27, C.c, K.LABEL); T(ctx, 'מגובה ' + K.fmt(100 * Math.round(H / 100)) + ' ק"מ', w / 2, h - 9, C.muted);
  }));
  Campus.gloss('g-heo', pic(0.8, function (ctx, w, h, t, C) {                      // equal times between the points: most of them gather at the far end, where the satellite is slow. To scale
    var y = (h - 20) / 2, x = w / 2, a = w * 0.455, e = 0.7, q = orbit(w - x, y, a, e), k, p, f = w - q.f;      /* the Earth to the left, the far end to the right */
    q.piece(ctx, 0, TAU, C.e + 'aa', 1.6); earth(ctx, f, y, K.RE / 26562 * a, C);
    for (k = 0; k < 24; k++) { p = q.at(TAU * (k + 0.5) / 24); K.dot(ctx, w - p.x, y - (p.y - y), 3, Math.cos(p.E) < 0 ? C.b : C.a); }
    K.ring(ctx, x + a, y, 6.5, C.b, 1.8); K.ring(ctx, x - a, y, 6.5, C.a, 1.8); p = q.at(1.9 + TAU * t / 9); sat(ctx, w - p.x, y - (p.y - y), 6.5);
    T(ctx, 'אפוגיאה', x + a - 13, y - 9, C.b, K.LABEL, 'right'); T(ctx, 'כאן רוב הזמן', x + a - 13, y + 9, C.text, K.SMALL, 'right'); T(ctx, 'פריגיאה', 6, 9, C.a, K.SMALL, 'left');
    T(ctx, 'בין נקודה לנקודה עובר אותו זמן', w / 2, h - 9, C.text);
  }));

  /* ---- topics 7 and 8: the flat Earth, the Moon, the air, burns ---- */
  Campus.gloss('g-oblate', L.fixed(1.02, function (ctx, w, h, C, api, o) {         // a round ball, and a belt of more ground around the equator
    var g = o.geo(), f = o.F * o.ex.value, r = g.R * (1 - f);
    ctx.save(); ctx.translate(g.x, g.y); ctx.scale(1, 1 - f); earth(ctx, 0, 0, g.R, C, 0, 30); ctx.restore();
    ctx.save(); ctx.fillStyle = '#f59e4c99'; ctx.beginPath(); ctx.ellipse(g.x, g.y, g.R, r, 0, 0, TAU); ctx.arc(g.x, g.y, r, 0, TAU, true); ctx.fill('evenodd'); ctx.restore();
    R.arrow(ctx, g.x, g.y, g.x + g.R - 1, g.y, C.b, 3); R.arrow(ctx, g.x, g.y, g.x, g.y - r + 1, C.c, 3); K.dot(ctx, g.x, g.y, 3, '#FFFFFF'); o.hand.paint(ctx);
    T(ctx, 'רדיוס המשווה: 6,378 ק"מ', w / 2, h - 26, C.b); T(ctx, 'רדיוס הקוטב: 6,357 ק"מ', w / 2, h - 9, C.c);
  }, function (api, cv) {
    var o = { F: (6378 - 6357) / 6378, geo: function () { return { R: Math.min(cv.w * 0.43, (cv.h - 46) / 2), x: cv.w / 2, y: (cv.h - 38) / 2 }; } };
    o.ex = api.slider({ label: 'הגזמה', min: 1, max: 60, step: 1, value: 40, digits: 0, format: function (v) { return 'פי ' + v; } });
    o.hand = api.grab(cv, [{ color: api.colors.c, at: function () { var g = o.geo(); return [g.x, g.y - g.R * (1 - o.F * o.ex.value)]; }, set: function (x, y) { var g = o.geo(); o.ex.set(K.clamp(Math.round((1 - (g.y - y) / g.R) / o.F), 1, 60)); } }], { hint: 'גררו את הקוטב' });
    return o;
  }));
  Campus.gloss('g-third-b', L.fixed(1.08, function (ctx, w, h, C, api, o) {        // the Moon pulls the near side of the orbit more and the far side less than the Earth: the difference stretches the orbit
    var g = o.geo(), m = o.dir.value * D, ux = Math.cos(m), uy = -Math.sin(m), k, a, x, y, d, l = g.r * 0.2, mx = g.x + ux * g.d, my = g.y + uy * g.d;
    K.line(ctx, g.x - ux * g.d, g.y - uy * g.d, mx, my, C.muted + '99', 1.2, [3, 5]); K.ring(ctx, g.x, g.y, g.r, C.you, 1.8); earth(ctx, g.x, g.y, g.r * 0.36, C);
    for (k = 0; k < 8; k++) { a = m + TAU * k / 8; x = Math.cos(a); y = -Math.sin(a); d = x * ux + y * uy; K.arrow(ctx, g.x + x * g.r, g.y + y * g.r, g.x + x * g.r + (3 * d * ux - x) * l, g.y + y * g.r + (3 * d * uy - y) * l, C.e, 2.8); }
    if (!R.pic(ctx, 'pull-moon', { x: mx - 13, y: my - 13, w: 26, h: 26 }, api)) ctx.canvas.waits = true; o.hand.paint(ctx);
    T(ctx, 'לא בקנה מידה', w - 4, 9, C.muted, K.SMALL, 'right'); T(ctx, 'ההפרש מותח לכיוון הירח ולוחץ מהצדדים', w / 2, h - 9, C.e);
  }, function (api, cv) {
    var o = { geo: function () { var s = Math.min(cv.w, cv.h - 18); return { r: s * 0.24, d: s * 0.42, x: cv.w / 2, y: (cv.h - 14) / 2 }; } };
    o.dir = api.slider({ label: 'כיוון הירח', min: 0, max: 360, step: 5, value: 30, unit: '°', digits: 0 });
    o.hand = api.grab(cv, [{ r: 15, color: api.colors.e, at: function () { var g = o.geo(), m = o.dir.value * D; return [g.x + Math.cos(m) * g.d, g.y - Math.sin(m) * g.d]; }, set: function (x, y) { var g = o.geo(); o.dir.set(Math.round(mod(Math.atan2(g.y - y, x - g.x) / D, 360) / 5) * 5); } }], { hint: 'גררו את הירח' });
    return o;
  }));
  Campus.gloss('g-drag', pic(0.74, function (ctx, w, h, t, C, api, o) {            // what is left of the air hits the satellite from the front; wings that stand against it stop more of it
    var r = { x: 0, y: 0, w: w, h: h }, cx = w * 0.54, cy = h * 0.42, A = o.area.value, k, x, y, wing = Math.asin(K.clamp((A - 1.2) / 2, 0, 1)) / D, p = 17;
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#01040c'; ctx.fillRect(0, 0, w, h); var e = w * 1.5; R.pic(ctx, 'cart-edge', { x: -e * 0.2, y: h - e * 0.27, w: e, h: e * 707 / 1700 }, api);
      for (k = 0; k < 46; k++) { x = mod(L.rnd(k, 1) * w - t * (62 + 30 * L.rnd(k, 3)), w); y = 26 + L.rnd(k, 2) * (h - 52); if (Math.abs(x - cx) < 32 && Math.abs(y - cy) < 24 || Math.abs(y - cy + 7) < 19) continue;      /* there the satellite, the arrows and their names stand */
        K.line(ctx, x, y, x + 5, y, 'rgba(190,220,255,0.55)', 1.6); }
      L.sat(ctx, cx, cy, p, { yaw: 40, pitch: 14, wing: -Math.round(wing), dish: 0, glow: { wingL: '#2f7bf0', wingR: '#2f7bf0' }, sun: [0.6, 0.45, -0.66] });
      R.arrow(ctx, cx + 34, cy, cx + 76, cy, C.a, 4); R.arrow(ctx, cx - 34, cy, cx - 34 - 16 * A, cy, C.b, 4);
      word(ctx, w, 'המהירות', cx + 58, cy - 15, C.a); word(ctx, w, 'הגרר', cx - 34 - 8 * A, cy - 15, C.b); word(ctx, w, 'יותר שטח מול האוויר: יותר גרר', w / 2, h - 13, '#FFFFFF');
    });
  }, function (api) { return { area: api.slider({ label: 'שטח מול האוויר', min: 1.2, max: 3.2, step: 0.2, value: 2.2, unit: 'מ"ר', digits: 1 }) }; }));
  Campus.gloss('g-dv', pic(0.86, function (ctx, w, h, t, C, api, o) {              // the engine adds an arrow to the velocity: the new velocity is the sum of the two
    var r = { x: 0, y: 0, w: w, h: h }, g = o.geo(), a = o.dir.value * D, x2 = g.x1 + g.d * Math.cos(a), y2 = g.y - g.d * Math.sin(a), l = 23 + 3 * Math.sin(t * 23), k;
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#01040c'; ctx.fillRect(0, 0, w, h); var e = w * 1.5; R.pic(ctx, 'cart-edge', { x: -e * 0.3, y: h - e * 0.2, w: e, h: e * 707 / 1700 }, api);
      ctx.save(); ctx.translate(g.x0 - 22, g.y); ctx.rotate(-a); for (k = -1; k < 2; k += 2) { var c = ctx.createLinearGradient(-6, 0, -6 - l, 0); c.addColorStop(0, 'rgba(214,234,255,0.95)'); c.addColorStop(0.3, 'rgba(127,182,255,0.6)'); c.addColorStop(1, 'rgba(90,140,255,0)'); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-6, 3.4 * k - 1); ctx.lineTo(-6 - l, 5 * k - 4); ctx.lineTo(-6 - l, 5 * k + 4); ctx.lineTo(-6, 3.4 * k + 1); ctx.fill(); } ctx.restore();
      L.sat(ctx, g.x0 - 22, g.y, 9, { yaw: 90, pitch: 89.9, wing: 0, glow: { wingL: '#2f7bf0', wingR: '#2f7bf0' }, sun: [-0.3, 0.3, -0.9], turn: -a });
      R.arrow(ctx, g.x0, g.y, g.x1, g.y, C.a, 4); R.arrow(ctx, g.x1, g.y, x2, y2, C.b, 4); L.rim(ctx, 3, function () { K.arrow(ctx, g.x0, g.y, x2, y2, C.c, 3, [5, 4]); }); o.hand.paint(ctx);
      [['המהירות לפני', C.a], ['הפעימה: Δv', C.b], ['המהירות אחרי', C.c]].forEach(function (l, i) { word(ctx, w, l[0], w - 8, 14 + 17 * i, l[1], K.SMALL, 'right'); });
    });
  }, function (api, cv) {
    var o = { geo: function () { return { x0: cv.w * 0.2, x1: cv.w * 0.63, y: cv.h * 0.64, d: cv.w * 0.21 }; } };
    o.dir = api.slider({ label: 'כיוון הפעימה', min: 0, max: 360, step: 5, value: 60, unit: '°', digits: 0 });
    o.hand = api.grab(cv, [{ color: api.colors.b, at: function () { var g = o.geo(), a = o.dir.value * D; return [g.x1 + g.d * Math.cos(a), g.y - g.d * Math.sin(a)]; }, set: function (x, y) { var g = o.geo(); o.dir.set(Math.round(mod(Math.atan2(g.y - y, x - g.x1) / D, 360) / 5) * 5); } }], { hint: 'גררו את ראש הפעימה' });
    return o;
  }));
  Campus.gloss('g-hohmann', pic(1.04, function (ctx, w, h, t, C, api, o) {         // two burns: the first one lifts the other side of the orbit, the second one makes it round
    var g = o.geo(), k = o.ratio.value, r2 = g.r, r1 = r2 / k, a = (r1 + r2) / 2, e = (r2 - r1) / (r2 + r1), T1 = 4.2 * Math.pow(k, -0.5), T2 = T1 * Math.pow(k, 1.5), Th = T1 * Math.pow((1 + k) / 2, 1.5) / 2, all = T1 + Th + T2 * 0.75, q = lap(t + T1 + Th * 0.45, all), u = q.u, c = orbit(g.x - (a - r1), g.y, a, e), p, x, y, th, burn = 0;
    K.ring(ctx, g.x, g.y, r1, C.a, 1.8); K.ring(ctx, g.x, g.y, r2, C.c, 1.8); earth(ctx, g.x, g.y, K.clamp(r1 * 0.62, 13, 34), C); c.piece(ctx, 0, Math.PI, C.you, 2.6);
    if (u < T1) { th = -TAU + TAU * u / T1; x = g.x + r1 * Math.cos(th); y = g.y - r1 * Math.sin(th); burn = u > T1 - 0.25 || u < 0.01; }
    else if (u < T1 + Th) { p = c.at(Math.PI * (u - T1) / Th); x = p.x; y = p.y; th = Math.atan2(-p.v, p.u) - Math.PI / 2; burn = u < T1 + 0.25 || u > T1 + Th - 0.25; }
    else { th = Math.PI + TAU * (u - T1 - Th) / T2; x = g.x + r2 * Math.cos(th); y = g.y - r2 * Math.sin(th); burn = u < T1 + Th + 0.25; }
    [[g.x + r1, '1'], [g.x - r2, '2']].forEach(function (b) { K.dot(ctx, b[0], g.y, 8, C.b); K.text(ctx, b[1], b[0], g.y + 0.5, C.bg, K.SMALL, 'center'); }); o.hand.paint(ctx);
    if (burn) { var m = [-Math.sin(th), -Math.cos(th)]; K.arrow(ctx, x + m[0] * 9, y + m[1] * 9, x + m[0] * 34, y + m[1] * 34, C.b, 4); } sat(ctx, x, y, 6.5, { turn: Math.PI / 2 - th });
    T(ctx, 'פעימה 1 מרימה את הצד השני', w / 2, h - 26, C.text); T(ctx, 'פעימה 2 הופכת את המסלול למעגל', w / 2, h - 9, C.text); gone(ctx, w, h - 36, q.veil);
  }, function (api, cv) {
    var o = { geo: function () { return { r: Math.min(cv.w, cv.h - 34) * 0.44, x: cv.w / 2, y: (cv.h - 36) / 2 }; } };
    o.ratio = api.slider({ label: 'יחס הרדיוסים', min: 1.2, max: 5, step: 0.1, value: 2.5, digits: 1, format: function (v) { return 'פי ' + v.toFixed(1); } });
    o.hand = api.grab(cv, [{ color: api.colors.a, at: function () { var g = o.geo(), r = g.r / o.ratio.value; return [g.x - r * 0.5, g.y + r * 0.866]; }, hit: function (x, y) { var g = o.geo(); return Math.abs(Math.hypot(x - g.x, y - g.y) - g.r / o.ratio.value); },
      set: function (x, y) { var g = o.geo(); o.ratio.set(K.clamp(Math.round(10 * g.r / Math.max(1, Math.hypot(x - g.x, y - g.y))) / 10, 1.2, 5)); } }], { hint: 'גררו את המסלול הפנימי' });
    return o;
  }));

  /* ---- topics 3 to 5 and 8: the two foci, planes in space and the angles between them, the track on the ground ---- */
  var SYM = 'italic 600 18px "STIX Two Text", "STIX Two Math", serif';
  function two(ctx, w, y, a, ca, b, cb) { T(ctx, a, w * 0.74, y, ca); T(ctx, b, w * 0.26, y, cb); }      // two names in one line
  /* A place on an orbit whose plane is tilted by i and crosses the equator northward at the longitude node: u degrees after that crossing, r radii of the Earth from its middle (a number, or a function of u). */
  function spot(i, node, u, r) { var a = i * D, b = u * D; return [Math.asin(Math.sin(a) * Math.sin(b)) / D, node + Math.atan2(Math.cos(a) * Math.sin(b), Math.cos(b)) / D, typeof r === 'function' ? r(u) : r]; }
  function arc(i, node, from, to, r) { var p = [], n = Math.max(2, Math.ceil(Math.abs(to - from) / 4)), k; for (k = 0; k <= n; k++) p.push(spot(i, node, from + (to - from) * k / n, r)); return p; }
  /* from where we look: over a latitude and a longitude. It sways a little until a hand turns it */
  function eye(o, t, lat, lon) { if (!o.rot.touched) o.sway = 13 * Math.sin(t * 0.5); return { lat0: lat + o.rot.pitch, lon0: lon + (o.sway || 0) - o.rot.yaw }; }
  function turned(api, cv, lat) { return { rot: api.orbit(cv, { min: -80 - lat, max: 85 - lat }) }; }
  function place(G, q) { return G.P(q[0], q[1], q[2]); }
  /* the half of a flat plane around the Earth that is nearer to us, or the farther one */
  function plane(ctx, G, i, node, r, near, col) {
    var a = Math.atan2(place(G, spot(i, node, 90, 1)).z, place(G, spot(i, node, 0, 1)).z) / D + (near ? -90 : 90), k, p;
    ctx.save(); ctx.fillStyle = col; ctx.beginPath(); for (k = 0; k <= 45; k++) { p = place(G, spot(i, node, a + 4 * k, r)); ctx.lineTo(p.x, p.y); } for (k = 45; k >= 0; k--) { p = place(G, spot(i, node, a + 4 * k, 1)); ctx.lineTo(p.x, p.y); } ctx.closePath(); ctx.fill(); ctx.restore();
  }
  /* A line around the Earth: paler behind it, and gone where the Earth hides it. In front of the Earth it is drawn in short pieces, so that each of them finds out by itself that it stands on a photograph. */
  function way(ctx, G, pts, col, w, back, on) {                                    // on: it lies on the ground, and ends a little before the edge of the Earth
    var P = pts.map(function (q) { return place(G, q); }), R2 = G.R * G.R, kind = function (p) { var d = Math.pow(p.x - G.cx, 2) + Math.pow(p.y - G.cy, 2); return on && (p.z < 0 || d > R2 * 0.93) ? 0 : p.z < 0 ? p.hid ? 0 : 1 : d < R2 ? 3 : 2; };
    [1, 2, 3].forEach(function (n) {
      var run = false, k, a, b, c; if (n === 1 && !back) return; ctx.save(); ctx.strokeStyle = n === 1 ? back : col; ctx.lineWidth = n === 1 ? Math.max(1, w - 0.6) : w; ctx.lineJoin = 'round'; ctx.lineCap = n === 1 ? 'butt' : 'round'; ctx.beginPath();
      for (k = 1; k < P.length; k++) { a = P[k - 1]; b = P[k]; c = !kind(a) || !kind(b) ? 0 : Math.min(kind(a), kind(b)); if (c !== n) { run = false; continue; } if (n === 3 && k % 2) { ctx.stroke(); ctx.beginPath(); run = false; } if (!run) ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); run = true; }
      ctx.stroke(); ctx.restore();
    });
  }
  function flies(ctx, G, q, near, s) { var p = place(G, q); if (p.z >= 0 === near) sat(ctx, p.x, p.y, s || 6); }

  Campus.gloss('g-ellipse', pic(0.95, function (ctx, w, h, t, C, api, o) {         // two fixed points: the ways to them from any point of the ellipse, put together, are always as long as the whole ellipse
    var e = o.sep.value / 100, a = w * 0.35, y = a + 6, q = orbit(w / 2, y, a, e), u = 2.1 + t * 0.8, x = w / 2 + a * Math.cos(u), v = y - q.b * Math.sin(u), f = w / 2 - a * e, l = a * (1 + e * Math.cos(u)), by = y + a + 12;
    q.piece(ctx, 0, TAU, C.text, 2); K.line(ctx, f, y, x, v, C.a, 2.8); K.line(ctx, q.f, y, x, v, C.c, 2.8); earth(ctx, q.f, y, 13, C); K.dot(ctx, f, y, 4.5, C.b); K.ring(ctx, q.f, y, 15.5, C.b, 2); sat(ctx, x, v, 6);
    [-1, 1].forEach(function (s) { K.line(ctx, w / 2 + s * a, y + 4, w / 2 + s * a, by + 6, C.muted + '88', 1, [2, 4]); }); K.line(ctx, w / 2 - a, by, w / 2 - a + l, by, C.a, 6); K.line(ctx, w / 2 - a + l, by, w / 2 + a, by, C.c, 6);
    T(ctx, 'הכחול והירוק יחד: תמיד אותו אורך', w / 2, h - 26, C.text); T(ctx, 'שני המוקדים: כדור הארץ ונקודה ריקה', w / 2, h - 9, C.b);
  }, function (api) { return { sep: api.slider({ label: 'מרחק בין המוקדים', min: 0, max: 90, step: 1, value: 60, unit: '%', digits: 0 }) }; }));
  Campus.gloss('g-ecc', L.fixed(0.89, function (ctx, w, h, C, api, o) {            // half the length, half the width, and one number for the shape
    var e = o.e.value, a = w * 0.35, x = w / 2, y = a + 6, q = orbit(x, y, a, e);
    q.piece(ctx, 0, TAU, C.text, 2); earth(ctx, q.f, y, 13, C); K.line(ctx, x, y, x - a, y, C.a, 3.2); K.line(ctx, x, y, x, y - q.b, C.c, 3.2); K.dot(ctx, x, y, 4, C.text);
    K.text(ctx, 'a', x - a / 2, y + 13, C.a, SYM, 'center'); K.text(ctx, 'b', x - 11, y - q.b / 2, C.c, SYM, 'center');
    two(ctx, w, h - 27, 'a: חצי האורך', C.a, 'b: חצי הרוחב', C.c); T(ctx, e < 0.01 ? 'e = 0: מעגל' : e < 0.35 ? 'כמעט מעגל, וכדור הארץ כבר לא במרכז' : e < 0.7 ? 'אליפסה, וכדור הארץ קרוב לקצה שלה' : 'אליפסה מוארכת מאוד', w / 2, h - 9, C.you);
  }, function (api) { return { e: api.slider({ label: 'אקסצנטריות e', min: 0, max: 0.9, step: 0.05, value: 0.6, digits: 2 }) }; }));

  Campus.gloss('g-incl', pic(0.95, function (ctx, w, h, t, C, api, o) {            // the angle between two planes: of the equator, and of the orbit
    var i = o.i.value, y = (h - 30) / 2, r = w * 0.2, m = 1.9, v = eye(o, t, 16, 0), G = o.G = K.globe(ctx, w / 2, y, r, C, v, { bare: true }), q = spot(i, o.node, 40 + t * 45, m), e, s;
    plane(ctx, G, 0, 0, m, false, C.a + '30'); plane(ctx, G, i, o.node, m, false, C.c + '30'); flies(ctx, G, q, false); earth(ctx, w / 2, y, r, C, v.lat0, v.lon0);
    plane(ctx, G, 0, 0, m, true, C.a + '30'); plane(ctx, G, i, o.node, m, true, C.c + '30'); way(ctx, G, arc(0, 0, 0, 360, m), C.a, 1.8, C.a + '88'); way(ctx, G, arc(i, o.node, 0, 360, m), C.c, 2.4, C.c + '88');
    way(ctx, G, [spot(0, o.node, 90, 1), spot(0, o.node, 90, 1.45), spot(0, o.node, 90, m)], C.a, 1.8, C.a); way(ctx, G, [spot(i, o.node, 90, 1), spot(i, o.node, 90, 1.45), spot(i, o.node, 90, m)], C.c, 1.8, C.c);
    e = []; for (s = 0; s <= 20; s++) e.push(spot(i * s / 20, o.node, 90, 1.5)); way(ctx, G, e, C.you, 3, C.you); s = place(G, spot(i / 2, o.node, 90, 1.72)); if (i > 14 && !s.hid) K.text(ctx, 'i', s.x, s.y, C.you, SYM, 'center');
    flies(ctx, G, q, true); o.hand.paint(ctx); two(ctx, w, h - 26, 'מישור המסלול', C.c, 'מישור המשווה', C.a); T(ctx, 'הנטייה i: הזווית ביניהם', w / 2, h - 9, C.you);
  }, function (api, cv) {
    var o = turned(api, cv, 16); o.node = -22; o.i = api.slider({ label: 'נטייה', min: 0, max: 180, step: 1, value: 52, unit: '°', digits: 0 });
    o.hand = api.grab(cv, [{ color: api.colors.c, at: function () { if (!o.G) return null; var p = place(o.G, spot(o.i.value, o.node, 90, 1.9)); return p.hid ? null : [p.x, p.y]; }, set: function (x, y) { if (o.G) o.i.set(Math.round(api.nearest(function (d) { return place(o.G, spot(d, o.node, 90, 1.9)); }, 0, 180, 90, x, y))); } }], { hint: 'גררו את ראש המסלול' });
    return o;
  }));
  Campus.gloss('g-node', pic(0.9, function (ctx, w, h, t, C, api, o) {             // where the two planes meet: a line through the middle of the Earth, and on it the place where the satellite goes north
    var i = 52, node = 46, y = (h - 38) / 2, r = w * 0.2, m = 1.9, v = eye(o, t, 20, 0), G = K.globe(ctx, w / 2, y, r, C, v, { bare: true }), q = spot(i, node, 75 + t * 45, m), a = place(G, spot(i, node, 0, m)), b = place(G, spot(i, node, 180, m)), n;
    function line(near) { [[a, 0], [b, 180]].forEach(function (e) { if (e[0].z >= 0 !== near) return; var c = place(G, spot(i, node, e[1], 0.98)); K.line(ctx, c.x, c.y, e[0].x, e[0].y, C.b, 2.2, [5, 4]); if (e[1]) K.ring(ctx, e[0].x, e[0].y, 4.5, C.b, 2); }); }
    function through() { var c = place(G, spot(i, node, 0, 0.93)), d = place(G, spot(i, node, 180, 0.93)); K.line(ctx, c.x, c.y, d.x, d.y, C.b, 2.2, [5, 4]); }      /* inside the Earth: seen through it */
    plane(ctx, G, 0, 0, m, false, C.a + '30'); plane(ctx, G, i, node, m, false, C.c + '30'); line(false); flies(ctx, G, q, false); earth(ctx, w / 2, y, r, C, v.lat0, v.lon0); through();
    plane(ctx, G, 0, 0, m, true, C.a + '30'); plane(ctx, G, i, node, m, true, C.c + '30'); way(ctx, G, arc(0, 0, 0, 360, m), C.a, 1.8, C.a + '88'); way(ctx, G, arc(i, node, 0, 360, m), C.c, 2.4, C.c + '88'); line(true);
    if (!a.hid) { n = place(G, spot(i, node, 24, m)); K.arrow(ctx, a.x, a.y, a.x + (n.x - a.x) * 1.15, a.y + (n.y - a.y) * 1.15, C.b, 3.4); K.dot(ctx, a.x, a.y, 6, C.b); } flies(ctx, G, q, true);
    T(ctx, 'הנקודה: הצומת העולה, בדרך צפונה', w / 2, h - 26, C.b); T(ctx, 'הקו המקווקו: קו הצמתים', w / 2, h - 9, C.b);
  }, function (api, cv) { return turned(api, cv, 20); }));
  Campus.gloss('g-raan', pic(0.86, function (ctx, w, h, t, C, api, o) {            // from a direction that is fixed in the sky, eastward along the equator, to the place where the satellite goes north
    var i = 52, om = o.om.value, y = (h - 38) / 2, r = w * 0.17, m = 1.9, v = eye(o, t, 42, 0), G = o.G = K.globe(ctx, w / 2, y, r, C, v, { bare: true }), node = o.zero + om, q = spot(i, node, 60 + t * 45, m), st = place(G, spot(0, o.zero, 0, 2.5)), g = place(G, spot(0, o.zero, 0, 1)), a = place(G, spot(0, node, 0, m)), c = place(G, spot(0, node, 0, 1)), l = place(G, spot(0, o.zero + om / 2, 0, 1.88));
    function fixed(near) { if (st.z >= 0 === near) K.arrow(ctx, g.x, g.y, g.x + (st.x - g.x) * 0.9, g.y + (st.y - g.y) * 0.9, C.text, 2); if (a.z >= 0 === near) K.line(ctx, c.x, c.y, a.x, a.y, C.b, 2); }
    plane(ctx, G, 0, 0, 2.3, false, C.a + '30'); fixed(false); flies(ctx, G, q, false); earth(ctx, w / 2, y, r, C, v.lat0, v.lon0); plane(ctx, G, 0, 0, 2.3, true, C.a + '30'); way(ctx, G, arc(0, 0, 0, 360, 2.3), C.a, 1.4, C.a + '88');
    way(ctx, G, arc(i, node, 0, 360, m), C.c, 2.4, C.c + '88'); fixed(true); way(ctx, G, arc(0, o.zero, 0, om, 1.55), C.b, 3.4, C.b); if (om > 24 && !l.hid) K.text(ctx, 'Ω', l.x, l.y, C.b, SYM, 'center'); flies(ctx, G, q, true); o.hand.paint(ctx); o.star(ctx, st.x, st.y, 8, C.text);
    T(ctx, 'הכוכב: נקודת האביב, כיוון קבוע', w / 2, h - 26, C.text); T(ctx, 'Ω: ממנה מזרחה, עד הצומת העולה', w / 2, h - 9, C.b);
  }, function (api, cv) {
    var o = turned(api, cv, 42); o.zero = -28; o.om = api.slider({ label: 'הזווית Ω', min: 0, max: 360, step: 1, value: 75, unit: '°', digits: 0 });
    o.star = function (ctx, x, y, r, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); for (var k = 0; k < 8; k++) ctx.lineTo(x + (k % 2 ? 0.36 : 1) * r * Math.sin(k * Math.PI / 4), y - (k % 2 ? 0.36 : 1) * r * Math.cos(k * Math.PI / 4)); ctx.closePath(); ctx.fill(); ctx.restore(); };
    o.hand = api.grab(cv, [{ color: api.colors.b, at: function () { if (!o.G) return null; var p = place(o.G, spot(0, o.zero + o.om.value, 0, 1.9)); return p.hid ? null : [p.x, p.y]; }, set: function (x, y) { if (o.G) o.om.set(Math.round(api.nearest(function (d) { return place(o.G, spot(0, o.zero + d, 0, 1.9)); }, 0, 360, 120, x, y))); } }], { hint: 'גררו את הצומת העולה' });
    return o;
  }));
  Campus.gloss('g-argp', pic(0.94, function (ctx, w, h, t, C, api, o) {               // the ellipse turns inside its own plane: from the place where the satellite goes north to the point nearest to the Earth
    var i = 50, node = 50, om = o.om.value, e = 0.5, a = 2.35, y = (h - 38) / 2 - w * 0.05, r = w * 0.13, v = eye(o, t, 24, 0), G = o.G = K.globe(ctx, w / 2, y, r, C, v, { bare: true }), E = K.kepler(2 + TAU * t / 9, e), nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)) / D;
    var far = function (u) { return a * (1 - e * e) / (1 + e * Math.cos((u - om) * D)); }, q = spot(i, node, om + nu, far), n = place(G, spot(i, node, 0, far)), p = place(G, spot(i, node, om, far)), l = place(G, spot(i, node, om / 2, 2.05));
    function ends(near) { [[n, 0], [p, om]].forEach(function (k) { if (k[0].z >= 0 !== near) return; var c = place(G, spot(i, node, k[1], 1)), col = k[1] ? C.d : C.b; K.line(ctx, c.x, c.y, k[0].x, k[0].y, col, 2); K.dot(ctx, k[0].x, k[0].y, 4.5, col); }); }
    plane(ctx, G, 0, 0, 3, false, C.a + '26'); plane(ctx, G, i, node, far, false, C.c + '30'); ends(false); flies(ctx, G, q, false); earth(ctx, w / 2, y, r, C, v.lat0, v.lon0); plane(ctx, G, 0, 0, 3, true, C.a + '26'); plane(ctx, G, i, node, far, true, C.c + '30');
    way(ctx, G, arc(0, 0, 0, 360, 3), C.a, 1.3, C.a + '88'); way(ctx, G, arc(i, node, 0, 360, far), C.c, 2.4, C.c + '88'); ends(true); way(ctx, G, arc(i, node, 0, om, 1.55), C.d, 3.2, C.d); if (om > 24 && !l.hid) K.text(ctx, 'ω', l.x, l.y, C.d, SYM, 'center'); flies(ctx, G, q, true); o.hand.paint(ctx);
    T(ctx, 'ω: מהצומת העולה עד הפריגיאה', w / 2, h - 26, C.d); T(ctx, 'קובעת לאן האליפסה פונה במישור שלה', w / 2, h - 9, C.text);
  }, function (api, cv) {
    var o = turned(api, cv, 24), e = 0.5, a = 2.35, per = function (d) { return place(o.G, spot(50, 50, d, a * (1 - e))); }; o.om = api.slider({ label: 'הזווית ω', min: 0, max: 360, step: 1, value: 70, unit: '°', digits: 0 });
    o.hand = api.grab(cv, [{ color: api.colors.d, at: function () { if (!o.G) return null; var p = per(o.om.value); return p.hid ? null : [p.x, p.y]; }, set: function (x, y) { if (o.G) o.om.set(Math.round(api.nearest(per, 0, 360, 120, x, y))); } }], { hint: 'גררו את הפריגיאה' });
    return o;
  }));

  Campus.gloss('g-molniya', pic(0.94, function (ctx, w, h, t, C, api, o) {         // half a day for one round, and most of it high over the north. To scale; the Earth makes half a turn in the meantime
    var i = 63.4, e = 0.737, a = 26562 / K.RE, r = w * 0.082, y = h - 42 - r * 1.35, x = w * 0.56, v = eye(o, t * 0.6, 12, 0), G = K.globe(ctx, x, y, r, C, v, { bare: true }), k, p, q, d, far = function (u) { return a * (1 - e * e) / (1 + e * Math.cos((u + 90) * D)); };
    var at = function (M) { var E = K.kepler(M, e), nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)) / D; return [spot(i, 140, nu - 90, far), Math.cos(E) < 0]; };
    function dots(near) { for (k = 0; k < 24; k++) { p = at(TAU * (k + 0.5) / 24); d = place(G, p[0]); if (d.z >= 0 === near && !d.hid) K.dot(ctx, d.x, d.y, 2.8, p[1] ? C.b : C.a); } }
    q = at(2.6 + TAU * t / 10)[0]; dots(false); flies(ctx, G, q, false); earth(ctx, x, y, r, C, v.lat0, v.lon0 + 30 - 18 * t); way(ctx, G, arc(i, 140, 0, 360, far), C.muted, 1.4, C.muted + '99'); dots(true); flies(ctx, G, q, true);
    T(ctx, 'נטייה: 63.4°', w - 8, 12, C.text, K.LABEL, 'right'); T(ctx, 'רוב הזמן גבוה מעל הצפון', w / 2, h - 26, C.b); T(ctx, 'בין נקודה לנקודה: חצי שעה', w / 2, h - 9, C.muted);
  }, function (api, cv) { return turned(api, cv, 12); }));
  Campus.gloss('g-polar', pic(1, function (ctx, w, h, t, C, api, o) {              // the orbit stands still in space, and the Earth turns under it: every round passes over another strip of ground
    var y = (h - 38) / 2, r = w * 0.35, m = 1.13, v = eye(o, t, 20, 0), G = K.globe(ctx, w / 2, y, r, C, v, { bare: true }), T0 = 6, now = t + 26, u = function (s) { return 360 * s / T0; }, node = -24, q = spot(90, node, u(now), m), p = [], k, s, n = 6 * 60;
    flies(ctx, G, q, false); earth(ctx, w / 2, y, r, C, v.lat0, v.lon0 - 25.3 * now / T0);
    for (k = 0; k <= n; k++) { s = now - 6 * T0 * (n - k) / n; if (s < 0) continue; q = spot(90, node, u(s), 1); q[1] += 25.3 * (now - s) / T0; p.push(q); }
    way(ctx, G, p, C.c, 2.8, null, true); way(ctx, G, arc(90, node, 0, 360, m), C.b, 2.4, C.b + '88'); flies(ctx, G, spot(90, node, u(now), m), true, 7);
    T(ctx, 'כדור הארץ מסתובב מתחת למסלול', w / 2, h - 26, C.b); T(ctx, 'בכל הקפה: פס אחר של קרקע', w / 2, h - 9, C.c);
  }, function (api, cv) { return turned(api, cv, 20); }));
  Campus.gloss('g-plane', L.fixed(0.98, function (ctx, w, h, C, api, o) {          // a burn to the side, where the two planes meet: the old velocity, the burn, the new velocity
    var d = o.di.value, i = 30, node = -8, y = (h - 38) / 2, r = w * 0.2, m = 1.9, v = { lat0: 22, lon0: 0 }, G = o.G = K.globe(ctx, w / 2, y, r, C, v, { bare: true }), a = place(G, spot(i, node, 0, m)), l = w * 0.27, one = function (k) { var p = place(G, spot(k, node, 90, 1)), q = place(G, [0, 0, 0]); return [a.x + (p.x - q.x) / r * l, a.y + (p.y - q.y) / r * l]; }, b = one(i), c = one(i + d);
    plane(ctx, G, i, node, m, false, C.a + '26'); plane(ctx, G, i + d, node, m, false, C.c + '26'); earth(ctx, w / 2, y, r, C, 22, 0); plane(ctx, G, i, node, m, true, C.a + '26'); plane(ctx, G, i + d, node, m, true, C.c + '26');
    way(ctx, G, arc(i, node, 0, 360, m), C.a, 1.8, C.a + '88'); way(ctx, G, arc(i + d, node, 0, 360, m), C.c, 1.8, C.c + '88');
    L.rim(ctx, 2, function () { K.arrow(ctx, a.x, a.y, b[0], b[1], C.a, 3.4); K.arrow(ctx, a.x, a.y, c[0], c[1], C.c, 3.4); }); if (d > 6) K.arrow(ctx, b[0], b[1], c[0], c[1], C.b, 4); sat(ctx, a.x, a.y, 7); o.hand.paint(ctx);
    T(ctx, 'הפעימה: ' + K.fmt(2 * 7.66 * Math.sin(d * D / 2), 1) + ' ק"מ בשנייה', w / 2, h - 26, C.b, K.LABEL); T(ctx, 'המהירות עצמה: 7.7 ק"מ בשנייה', w / 2, h - 9, C.a);
  }, function (api, cv) {
    var o = {}, top = function (k) { return place(o.G, spot(30 + k, -8, -90, 1.9)); }; o.di = api.slider({ label: 'שינוי נטייה', min: 0, max: 60, step: 1, value: 30, unit: '°', digits: 0 });
    o.hand = api.grab(cv, [{ color: api.colors.c, at: function () { if (!o.G) return null; var p = top(o.di.value); return [p.x, p.y]; }, set: function (x, y) { if (o.G) o.di.set(Math.round(api.nearest(top, 0, 60, 60, x, y))); } }], { hint: 'גררו את המסלול הירוק' });
    return o;
  }));
  Campus.gloss('g-decay', L.fixed(1, function (ctx, w, h, C, api, o) {             // the air brakes the satellite where the orbit is low, and the far end comes down
    var p = o.path || (o.path = window.CH05.decayPath(300, 4000, window.CH05.F_MID, 100, 40)), t = p[p.length - 1][0] * o.time.value / 100, k = 1, a, b, u, near, far, y = (h - 40) / 2, m = (h - 48) / (2 * (K.RE + 2150)), x = w / 2 + 1850 * m;
    while (k < p.length - 1 && p[k][0] < t) k++; a = p[k - 1]; b = p[k]; u = b[0] > a[0] ? K.clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 0; near = a[1] + (b[1] - a[1]) * u; far = a[2] + (b[2] - a[2]) * u;
    function line(n, f, col, wide, dash) { var c = (f - n) / 2, half = K.RE + (n + f) / 2; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wide; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.ellipse(x - c * m, y, half * m, Math.sqrt(half * half - c * c) * m, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    earth(ctx, x, y, K.RE * m, C); line(300, 4000, C.muted, 1.2, [3, 4]); line(near, far, C.you, 2.6); K.dot(ctx, x - (K.RE + far) * m, y, 5, C.b); K.dot(ctx, x + (K.RE + near) * m, y, 5, C.a);
    T(ctx, 'הקצה הרחוק: ' + K.fmt(10 * Math.round(far / 10)) + ' ק"מ', w / 2, h - 26, C.b); T(ctx, 'הקצה הקרוב: ' + K.fmt(10 * Math.round(near / 10)) + ' ק"מ', w / 2, h - 9, C.a);
  }, function (api, cv) {
    var o = { time: api.slider({ label: 'זמן שעבר', min: 0, max: 100, step: 1, value: 60, unit: '%', digits: 0 }) };
    api.scrub(cv, o.time, { per: 100 / Math.max(120, cv.w * 0.8), min: 0, max: 100, hint: 'גררו הצידה להזזת הזמן' }); return o;
  }));

  /* ---- the ground track, on the flat map and on the globe (the switch of shared/20-view3d.js) ---- */
  function map(ctx, w, h, C, V) { var m = Math.min(w - 8, (h - 26) * 2); return V.is3d ? V.map(K, ctx, 0, 0, w, h - 20, C, { plain: true }) : V.map(K, ctx, (w - m) / 2, (h - 18 - m / 2) / 2, m, m / 2, C, { plain: true }); }
  Campus.gloss('g-track', pic(0.52, function (ctx, w, h, t, C, api, V) {            // the point on the ground under the satellite draws a line
    var o = { a: K.RE + 420, inc: 51.6, node: -150 }, T1 = K.period(o.a), now = (0.8 * T1 + t * 260) % (3 * T1), M = map(ctx, w, h, C, V), pts = K.track(o, 0, now, Math.max(2, Math.ceil(now / 60))), q = pts[pts.length - 1];
    M.track(pts, C.b, 2.2); M.dot(q[0], q[1], 5, C.you); T(ctx, 'הקו שמתחת ללוויין, על פני הקרקע', w / 2, h - 8, C.text);
  }, function (api, cv) { return window.ApolloView.add(api, cv, { lat0: 25, lon0: 20 }); }));
  Campus.gloss('g-shift', pic(0.52, function (ctx, w, h, t, C, api, V) {            // in one round of the space station the Earth turns 23 degrees, so the next track lies that far to the west
    var o = { a: K.RE + 420, inc: 51.6, node: 60 }, T1 = K.period(o.a), d = K.ROT * T1, n = Math.floor((t + 2.6) / 1.3) % 4, k, p, q, M = map(ctx, w, h, C, V);
    for (k = 0; k < 3 && k <= n; k++) M.track(K.track(o, k * T1, (k + 1) * T1, 90), k === Math.min(n, 2) ? C.b : C.b + '66', 2);
    for (k = 0; k < 3 && k <= n; k++) M.dot(0, 60 - d * k, 3, C.text); p = M.xy(-15, 60); q = M.xy(-15, 60 - d * Math.min(n, 2)); if (n && p.vis && q.vis) K.arrow(ctx, p.x + 3, p.y, q.x - 3, q.y, C.text, 2.5); T(ctx, 'בכל הקפה העקבה זזה \u206623°\u2069 מערבה', w / 2, h - 8, C.text);
  }, function (api, cv) { return window.ApolloView.add(api, cv, { lat0: 22, lon0: 38 }); }));
})();
