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
  Campus.gloss('g-push', pic(0.76, function (ctx, w, h, t, C, api) {                // the same push on one stone and on two: twice the mass, half the acceleration
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t + 1.9, 4.2), u = Math.min(q.u, 2.4), s = w * 0.165, x0 = w * 0.27, a = w * 0.6 / (2.4 * 2.4), l = w * 0.13;
    function stone(x, y, al) { ctx.save(); ctx.globalAlpha = al; R.pic(ctx, 'rink-stone', { x: x - s / 2, y: y - s * 0.44, w: s, h: s * 191 / 250 }, api); ctx.restore(); }
    function shade(x, y) { var g = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.62); g.addColorStop(0, 'rgba(20,40,60,0.6)'); g.addColorStop(1, 'rgba(20,40,60,0)'); ctx.save(); ctx.translate(x + s * 0.12, y + s * 0.3); ctx.scale(1, 0.26); ctx.fillStyle = g; ctx.fillRect(-s, -s, 2 * s, 2 * s); ctx.restore(); }
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#8fa9b8'; ctx.fillRect(0, 0, w, h); R.pic(ctx, 'rink', { x: -w * 1.3, y: -w * 0.5, w: w * 2.4, h: w * 1.6 }, api);
      [[h * 0.33, 1], [h * 0.75, 2]].forEach(function (o) {
        var y = o[0], n = o[1], at = function (v) { return x0 + a * v * v / n; }, x = at(u), j;
        K.line(ctx, x0, y + s * 0.42, w - 10, y + s * 0.42, 'rgba(36,80,111,0.45)', 1.4);
        for (j = 0; j < n; j++) stone(x0, y - j * s * 0.4, 0.28);      /* where it started */
        shade(x, y); for (j = 0; j < n; j++) stone(x, y - j * s * 0.4, 1); K.arrow(ctx, x - s * 0.56 - l, y - (n - 1) * s * 0.2, x - s * 0.54, y - (n - 1) * s * 0.2, RUST, 5);
      });
      T(ctx, 'אותו כוח', 8, 14, RUST, K.LABEL, 'left'); T(ctx, 'מסה כפולה: חצי מהתאוצה', w / 2, h - 11, INK); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-weigh', L.fixed(0.8, function (ctx, w, h, C, api) {               // one case of 80 kg on the Earth and on the Moon: the same mass, another weight
    var m = w / 2, y = h * 0.4;
    [['earth', 0, 'כדור הארץ', 785], ['moon', m, 'הירח', 130]].forEach(function (p) {
      var r = { x: p[1] + (p[1] ? 1.5 : 0), y: 0, w: m - 1.5, h: h - 40 }, i = R.scale({ x: r.x, y: r.y - 6, w: r.w, h: r.h + 6 }), a, cx = r.x + r.w / 2;
      R.inside(ctx, r, function () { R.pic(ctx, 'weigh-' + p[0], i.q, api); a = i.cam.at([0, -0.25, 0.4]); word(ctx, w, p[2], cx, 14, '#FFFFFF'); word(ctx, w, '80 ק"ג', cx, a[1] - 16, '#FFFFFF', K.LABEL); R.arrow(ctx, cx, a[1] - 4, cx, a[1] - 4 + p[3] / 785 * 58, C.e, 5); }, 12);
      T(ctx, p[3] + ' ניוטון', cx, h - 27, C.e, K.LABEL);
    });
    T(ctx, 'המסה זהה, המשקל שונה', w / 2, h - 9, C.text);
  }));
  Campus.gloss('g-floating', pic(1.02, function (ctx, w, h, t, C, api) {            // a lift that falls freely, and the case in it: nothing presses on the scale
    var r = { x: 0, y: 0, w: w, h: h }, H = h * 1.0, q = { x: w / 2 - 0.42 * H, y: h * 0.9 - 0.948 * H, w: 0.84 * H, h: H }, m = H / 2.5, cam = S.camera({ x: q.x, y: q.y, w: q.w, h: q.h, eye: [0, -6, 1], at: [0, 0, 1], fov: 26.3, up: [0, 0, 1] }), kw = w / 4.4, P = 3 * kw, i, y;
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#17130f'; ctx.fillRect(0, 0, w, h);
      for (i = 0; i < 6; i++) for (y = mod(-t * 7 * kw - i * kw * 0.16, P) - P; y < h; y += P) R.pic(ctx, 'lift-wall', { x: w / 2 - 3.1 * kw, y: y, w: 6.2 * kw, h: P + 0.6 }, api, null, 1 / (i + 1));
      R.pic(ctx, 'lift-cage', q, api, [0.14167, 0.134, 0.71667, 0.814]);
      var b = cam.at([0, -0.25, 0.122]), e = (0.2 + 0.04 * Math.sin(1 + t * 1.7)) * m, c = [0.32381, 0.617, 0.35238, 0.211];
      ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 0.36 * m, 0.03 * m, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(b[0], b[1] - e - 0.26 * m); ctx.rotate(0.05 * Math.sin(0.6 + t * 0.9)); ctx.translate(-b[0], -b[1] + 0.26 * m); R.pic(ctx, 'lift-case', q, api, c); ctx.restore();
      var p0 = cam.at([-0.42, 0.482, 1.2475]), p1 = cam.at([0.42, 0.482, 1.0125]), f = (p1[1] - p0[1]) * 0.78; ctx.save(); ctx.shadowColor = C.you; ctx.shadowBlur = f * 0.35; K.text(ctx, '0 N', (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, '#FFC233', '700 ' + f.toFixed(1) + 'px "Noto Sans Hebrew", sans-serif', 'center'); ctx.restore();
      word(ctx, w, 'המעלית והארגז נופלים יחד', w / 2, h - 11, '#FFFFFF');
    });
  }));
  Campus.gloss('g-centripetal', pic(0.6, function (ctx, w, h, t, C, api) {          // the same role, two actors: a string pulls the stone to the middle, gravity pulls the satellite
    var y = (h - 42) / 2 + 2, ro = Math.min(w * 0.215, (h - 58) / 2), l = ro * 0.5;
    [[w * 0.75, 0.9 + t * 2.1, 0], [w * 0.25, 2.2 + t * 0.9, 1]].forEach(function (o) {
      var cx = o[0], a = o[1], c = Math.cos(a), s = -Math.sin(a), x = cx + ro * c, v = y + ro * s; K.ring(ctx, cx, y, ro, C.muted + '99', 1.4, [4, 5]);
      if (o[2]) earth(ctx, cx, y, ro * 0.5, C); else { K.line(ctx, cx, y, x, v, C.text, 1.6); K.dot(ctx, cx, y, 3.5, C.text); }
      K.arrow(ctx, x - c * 10, v - s * 10, x - c * (10 + l), v - s * (10 + l), C.e, 4);
      if (o[2]) sat(ctx, x, v, 6, { turn: Math.PI / 2 - a }); else { ctx.save(); ctx.translate(x, v); ctx.rotate(-a); R.pic(ctx, 'lake-stone', { x: -11, y: -9, w: 22, h: 18 }, api); ctx.restore(); }
    });
    T(ctx, 'החוט מושך', w * 0.75, h - 28, C.e); T(ctx, 'הכבידה מושכת', w * 0.25, h - 28, C.e); T(ctx, 'כוח אל המרכז מחזיק אותם במעגל', w / 2, h - 9, C.text);
  }));
  /* A stone thrown sideways from a high tower, k times as fast as for a circle: how far from the middle of the Earth it is (in heights of the tower) after the angle th */
  function thrown(k, th) { var e = 1 - k * k; return k * k / (1 - e * Math.cos(th)); }
  Campus.gloss('g-orbit', pic(1, function (ctx, w, h, t, C) {                       // thrown faster and faster, it falls farther and farther away; at last the ground bends away under it, and it goes on falling round and round
    var cx = w / 2, cy = (h - 24) / 2 + 3, r0 = (h - 24) * 0.44, rE = r0 * 0.8, a = 0.9 + t * 0.55, k, p;
    function at(r, th) { return [cx + r * r0 * Math.sin(th), cy - r * r0 * Math.cos(th)]; }
    K.ring(ctx, cx, cy, r0, C.you, 2.4); earth(ctx, cx, cy, rE, C); K.line(ctx, cx, cy - rE + 1, cx, cy - r0 + 2, C.text, 3);
    [[0.5, 23.6], [0.75, 47.3], [0.9, 93.8]].forEach(function (o) { ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath(); for (k = 0; k <= 24; k++) { p = at(thrown(o[0], o[1] * D * k / 24), o[1] * D * k / 24); ctx.lineTo(p[0], p[1]); } ctx.stroke(); ctx.restore(); K.dot(ctx, p[0], p[1], 3.6, C.b); });
    p = at(1, a); sat(ctx, p[0], p[1], 6.5, { turn: a }); T(ctx, 'נופל כל הזמן, ומחטיא את הקרקע', w / 2, h - 9, C.you);
  }));
  Campus.gloss('g-mu', pic(0.8, function (ctx, w, h, t, C, api) {                   // the same distance from the middle: round the Earth the satellite goes nine times as fast as round the Moon. To scale
    var y = (h - 54) / 2 + 2, ro = Math.min(w * 0.215, (h - 70) / 2), rM = ro * 0.1737;
    [[w * 0.75, 1.1 + t * 1.8, 34, 1], [w * 0.25, 1.1 + t * 0.2, 34 / 9, 0]].forEach(function (o) {
      var cx = o[0], a = o[1], c = Math.cos(a), s = Math.sin(a), x = cx + ro * c, v = y - ro * s; K.ring(ctx, cx, y, ro, C.muted + '99', 1.4, [4, 5]); tail(ctx, cx, y, ro, a, o[3] ? 1.26 : 0.14, C.b, 4);
      if (o[3]) earth(ctx, cx, y, ro * 0.637, C); else if (!R.pic(ctx, 'pull-moon', { x: cx - rM, y: y - rM, w: 2 * rM, h: 2 * rM }, api)) ctx.canvas.waits = true;
      sat(ctx, x, v, 5.5, { turn: Math.PI / 2 - a });
    });
    T(ctx, 'כדור הארץ', w * 0.75, h - 44, C.text); T(ctx, 'הירח', w * 0.25, h - 44, C.text); T(ctx, 'אותו מרחק מהמרכז, כבידה פי 81', w / 2, h - 26, C.text); T(ctx, 'לכן ההקפה מהירה פי 9', w / 2, h - 9, C.b);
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
  /* the way a satellite just made on a circle: a tail that fades, s radians long (less than 0: it goes the other way round) */
  function tail(ctx, cx, cy, r, a, s, col, w) { ctx.save(); ctx.globalAlpha = 0.15; ctx.strokeStyle = col; ctx.lineWidth = w || 4; for (var i = 1; i < 15; i++) { ctx.beginPath(); ctx.arc(cx, cy, r, s < 0 ? -a + i * s / 14 : -a, s < 0 ? -a : -a + i * s / 14); ctx.stroke(); } ctx.restore(); }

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
    var r2 = Math.min(w * 0.42, (h - 68) / 2), r1 = r2 / 4, cx = w / 2, cy = r2 + 9, n = mod(t + 4.9, 12) / 1.5, a = Math.PI / 2 + TAU * n, b = Math.PI / 2 + TAU * n / 8;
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
    var e = o.sep.value / 100, a = Math.min(w * 0.35, (h - 57) / 2), y = a + 6, q = orbit(w / 2, y, a, e), u = 2.1 + t * 0.8, x = w / 2 + a * Math.cos(u), v = y - q.b * Math.sin(u), f = w / 2 - a * e, l = a * (1 + e * Math.cos(u)), by = y + a + 9;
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
  /* A place in space by its three numbers, in radii of the Earth: z to the north pole, x and y in the plane of the equator */
  function xyz(G, x, y, z) { var m = Math.hypot(x, y, z); return m < 1e-6 ? { x: G.cx, y: G.cy, z: 0 } : G.P(Math.asin(z / m) / D, Math.atan2(y, x) / D, m); }
  Campus.gloss('g-axes', pic(0.95, function (ctx, w, h, t, C, api, o) {             // three straight axes from the middle of the Earth, and the three numbers that lead from there to the satellite
    var X = w / 2 - 14, y = (h - 26) / 2 + 10, r = w * 0.15, v = eye(o, t, 24, 30), G = K.globe(ctx, X, y, r, C, v, { bare: true }), A = 2.5, p = [1, 2.2, 1.7], O = xyz(G, 0, 0, 0), q, way3 = [[0, 0, 0], [p[0], 0, 0], [p[0], p[1], 0], p], col = [C.b, C.c, C.e], k;
    earth(ctx, X, y, r, C, v.lat0, v.lon0);
    [[A, 0, 0, 'x'], [0, A, 0, 'y'], [0, 0, A * 0.92, 'z']].forEach(function (a) { q = xyz(G, a[0], a[1], a[2]); L.rim(ctx, 1.5, function () { K.arrow(ctx, O.x, O.y, q.x, q.y, C.muted, 1.8); }); var l = Math.hypot(q.x - O.x, q.y - O.y) || 1; K.text(ctx, a[3], q.x + (q.x - O.x) / l * 10, q.y + (q.y - O.y) / l * 10, C.text, SYM, 'center'); });
    for (k = 0; k < 3; k++) { var a = xyz(G, way3[k][0], way3[k][1], way3[k][2]), b = xyz(G, way3[k + 1][0], way3[k + 1][1], way3[k + 1][2]); K.line(ctx, a.x, a.y, b.x, b.y, col[k], 4); }
    K.dot(ctx, O.x, O.y, 4.5, C.you); q = xyz(G, p[0], p[1], p[2]); sat(ctx, q.x, q.y, 7);
    T(ctx, 'הראשית: מרכז כדור הארץ', w / 2, h - 26, C.you); T(ctx, 'ממנה שלושה מרחקים, אל הלוויין', w / 2, h - 9, C.text);
  }, function (api, cv) { return turned(api, cv, 24); }));
  Campus.gloss('g-pro', pic(0.95, function (ctx, w, h, t, C) {                      // from above the north pole: one satellite goes the way the Earth turns, the other one against it
    var cx = w / 2, cy = (h - 38) / 2, r = (h - 38) * 0.25, a = 0.75 + t * 0.6, b = 2.5 - t * 0.6, r1 = r * 1.42, r2 = r * 1.82, turn = t * 0.12;
    earth(ctx, cx, cy, r, C, 90, Math.round(mod(-turn / D - 60 + 180, 360) - 180)); L.rim(ctx, 2, function () { L.turnArrow(ctx, cx, cy, r * 0.6, 40, -90, '#FFFFFF', 2.6); });
    [[r1, a, C.c, 1], [r2, b, C.d, -1]].forEach(function (o) { K.ring(ctx, cx, cy, o[0], o[2] + '77', 1.4); tail(ctx, cx, cy, o[0], o[1], 1.1 * o[3], o[2], 4.5); sat(ctx, cx + o[0] * Math.cos(o[1]), cy - o[0] * Math.sin(o[1]), 5.5, { turn: Math.PI / 2 - o[1] }); });
    T(ctx, 'פרוגרדי: עם הסיבוב של כדור הארץ', w / 2, h - 26, C.c); T(ctx, 'רטרוגרדי: נגד הסיבוב', w / 2, h - 9, C.d);
  }));
  Campus.gloss('g-guess', pic(0.92, function (ctx, w, h, t, C) {                    // Kepler's equation is solved by guessing: every guess corrects the one before it
    var e = 0.7, M = 0.8, y = (h - 38) / 2 + 7, q = orbit(w / 2, y, w * 0.36, e), n = Math.min(3, Math.floor(((t + 3.4) % 6) / 1.1)), E = [M], k, p; for (k = 0; k < 9; k++) E.push(M + e * Math.sin(E[k]));
    function at(E) { return [w / 2 + q.a * Math.cos(E), y - q.b * Math.sin(E)]; }
    q.piece(ctx, 0, TAU, C.muted, 1.6); earth(ctx, q.f, y, 14, C); p = at(E[9]); ctx.save(); ctx.globalAlpha = n < 2 ? 0.35 : 1; sat(ctx, p[0], p[1], 7); ctx.restore();
    for (k = 0; k <= Math.min(2, n); k++) { p = at(E[k]); var c = Math.cos(E[k]) / q.a, s = -Math.sin(E[k]) / q.b, l = Math.hypot(c, s); K.dot(ctx, p[0], p[1], 3.8, C.b); K.text(ctx, String(k + 1), p[0] + c / l * 16, p[1] + s / l * 16, C.b, K.LABEL, 'center'); }
    T(ctx, 'יודעים את השעה, מחפשים את המקום', w / 2, h - 26, C.text); T(ctx, 'כל ניחוש מתקן את הקודם', w / 2, h - 9, C.b);
  }));
  Campus.gloss('g-epoch', pic(0.95, function (ctx, w, h, t, C) {                    // the elements hold for one moment; since then the space station has gone on, almost 4 degrees in every minute
    var cx = w / 2, cy = (h - 38) / 2 + 4, ro = (h - 38) * 0.4, m = mod(9 + t * 2.6, 92), a0 = 2.1, a = a0 - m * 3.88 * D, m2 = Math.floor(m);
    function clock(x) { return '\u206612:' + (x < 10 ? '0' : '') + x + '\u2069'; }
    earth(ctx, cx, cy, ro * 0.72, C); K.ring(ctx, cx, cy, ro, C.muted + '99', 1.4, [4, 5]); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, ro, -a0, -a); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.5; sat(ctx, cx + ro * Math.cos(a0), cy - ro * Math.sin(a0), 7, { turn: Math.PI / 2 - a0 }); ctx.restore(); sat(ctx, cx + ro * Math.cos(a), cy - ro * Math.sin(a), 7, { turn: Math.PI / 2 - a });
    T(ctx, clock(0), cx + (ro + 24) * Math.cos(a0) - 6, cy - (ro + 14) * Math.sin(a0), C.you, K.LABEL);
    T(ctx, 'האלמנטים נכונים לשעה 12:00', w / 2, h - 26, C.you); T(ctx, 'עברו ' + m2 + ' דקות, והלוויין כבר ' + K.fmt(m2 * 3.88, 0) + '° הלאה', w / 2, h - 9, C.c);
  }));
  var SIX = [['a', 'גודל המסלול'], ['e', 'כמה הוא מוארך'], ['i', 'כמה המישור נטוי'], ['Ω', 'לאן המישור פונה'], ['ω', 'לאן האליפסה פונה במישור'], ['M', 'איפה הלוויין עכשיו']];
  Campus.gloss('g-elements', pic(1.02, function (ctx, w, h, t, C, api, o) {         // six numbers, one after the other, and what each of them says about the orbit
    var k = Math.floor(t / 2.2) % 6, i = 50, node = 20, om = 62, e = 0.45, a = 2.3, y = (h - 38) / 2 - w * 0.03, r = w * 0.12, v = eye(o, t, 26, 0), G = K.globe(ctx, w / 2, y, r, C, v, { bare: true }), E = K.kepler(1.9 + t * 0.35, e), nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)) / D, on = C.you, x0 = w / 2 - 2.5 * 27, j;
    var far = function (u) { return a * (1 - e * e) / (1 + e * Math.cos((u - om) * D)); }, q = spot(i, node, om + nu, far), P = function (u, m) { return place(G, spot(i, node, u, m || far)); }, n = P(0), p = P(om), z = P(om + 180), g;
    function bar(A, B, col, wd) { L.rim(ctx, 1.5, function () { K.line(ctx, A.x, A.y, B.x, B.y, col, wd); }); }
    plane(ctx, G, 0, 0, 2.7, false, C.a + '26'); plane(ctx, G, i, node, far, false, C.c + '2a'); flies(ctx, G, q, false); earth(ctx, w / 2, y, r, C, v.lat0, v.lon0); plane(ctx, G, 0, 0, 2.7, true, C.a + '26'); plane(ctx, G, i, node, far, true, C.c + '2a');
    way(ctx, G, arc(0, 0, 0, 360, 2.7), C.a, 1.3, C.a + '88'); way(ctx, G, arc(i, node, 0, 360, far), k === 1 ? on : C.c, k === 1 ? 4 : 2.4, (k === 1 ? on : C.c) + '99');
    if (k === 0) { bar(p, z, on, 4); } if (k === 2) { g = []; for (j = 0; j <= 20; j++) g.push(spot(i * j / 20, node, 90, 1.6)); way(ctx, G, g, on, 4, on); }
    if (k === 3) way(ctx, G, arc(0, node - 75, 0, 75, 2), on, 4, on); if (k === 4) { way(ctx, G, arc(i, node, 0, om, 1.55), on, 4, on); K.dot(ctx, p.x, p.y, 4.5, on); } if (k > 2) K.dot(ctx, n.x, n.y, k === 5 ? 0.1 : 4.5, on);
    flies(ctx, G, q, true); if (k === 5) { g = place(G, q); K.ring(ctx, g.x, g.y, 14, on, 3); }
    SIX.forEach(function (s, m) { K.text(ctx, s[0], x0 + 27 * m, h - 28, m === k ? on : C.muted, m === k ? SYM.replace('18px', '22px') : SYM, 'center'); }); T(ctx, SIX[k][1], w / 2, h - 9, C.text);
  }, function (api, cv) { return turned(api, cv, 26); }));
  Campus.gloss('g-subsat', pic(0.94, function (ctx, w, h, t, C, api, o) {              // straight down from the satellite: the point on the ground goes with it, and leaves a line behind it
    var y = (h - 38) / 2 + 2, r = (h - 38) * 0.33, u = 34 + t * 9, i = 50, now = spot(i, 0, u, 1), v = eye(o, t, 6 + now[0] * 0.3, now[1] - 58), G = K.globe(ctx, w / 2 - 14, y, r, C, v, { bare: true }), p = place(G, now), q = place(G, spot(i, 0, u, 1.6)), l = Math.hypot(q.x - p.x, q.y - p.y) || 1;
    earth(ctx, w / 2 - 14, y, r, C, v.lat0, v.lon0); way(ctx, G, arc(i, 0, u - 62, u, 1), C.b, 2.6, null, true);
    if (p.z > 0) { L.rim(ctx, 2, function () { K.line(ctx, q.x, q.y, p.x, p.y, C.you, 1.8, [4, 4]); }); K.ring(ctx, p.x, p.y, 8, C.you, 1.6); K.dot(ctx, p.x, p.y, 4.2, C.you); } sat(ctx, q.x, q.y, 8.5, { turn: Math.PI / 2 - Math.atan2(p.y - q.y, q.x - p.x) });
    T(ctx, 'הנקודה שבדיוק מתחת ללוויין', w / 2, h - 26, C.you); T(ctx, 'מי שעומד בה רואה אותו ישר מעליו', w / 2, h - 9, C.text);
  }, function (api, cv) { return turned(api, cv, 14); }));
  Campus.gloss('g-off-nadir', L.fixed(0.92, function (ctx, w, h, C, api, o) {       // to scale, from 786 km: the farther from straight down the satellite looks, the farther away is the place it sees
    var g = o.geo(), a = o.ang.value * D, km = o.far(a), b = km / 6371, X = g.x + 6371 * g.k * Math.sin(b), Y = g.gy + 6371 * g.k * (1 - Math.cos(b)), q = { x: 0, y: 0, w: w, h: h - 36 };
    S.limb(ctx, q, { lon: 33, lat: 34, cx: g.x, gy: g.gy, r: 6371 * g.k, km: g.k, cover: 0.4 }); L.fade(ctx, q, 12, 12);
    L.rim(ctx, 2, function () { K.line(ctx, g.x, g.y + 10, g.x, g.gy, C.a, 1.8, [4, 4]); K.line(ctx, g.x, g.y, X, Y, C.you, 2.4); });
    if (a > 0.05) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(g.x, g.y, 44, Math.PI / 2 - a, Math.PI / 2); ctx.stroke(); ctx.restore(); ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(g.x, g.gy + 6371 * g.k, 6371 * g.k, -Math.PI / 2, -Math.PI / 2 + b); ctx.stroke(); ctx.restore(); }
    K.dot(ctx, g.x, g.gy, 4, C.a); K.dot(ctx, X, Y, 4.5, C.you); sat(ctx, g.x, g.y, 10); o.hand.paint(ctx); T(ctx, 'הנדיר', g.x - 9, (g.y + g.gy) / 2 + 12, C.a, K.SMALL, 'right');
    T(ctx, '\u2066' + K.fmt(o.ang.value, 0) + '°\u2069 מהכיוון ישר למטה', w / 2, h - 26, C.you); T(ctx, 'רואים נקודה במרחק ' + K.fmt(10 * Math.round(km / 10), 0) + ' ק"מ', w / 2, h - 9, C.b);
  }, function (api, cv) {
    var o = { geo: function () { var k = (cv.h - 36) * 0.74 / 786; return { x: cv.w * 0.32, y: 20, gy: 20 + 786 * k, k: k }; }, far: function (a) { return 6371 * (Math.asin(Math.min(1, (1 + 786 / 6371) * Math.sin(a))) - a); } };
    o.ang = api.slider({ label: 'זווית מהנדיר', min: 0, max: 45, step: 5, value: 25, unit: '°', digits: 0 });
    o.hand = api.grab(cv, [{ color: api.colors.you, at: function () { var g = o.geo(), b = o.far(o.ang.value * D) / 6371; return [g.x + 6371 * g.k * Math.sin(b), g.gy + 6371 * g.k * (1 - Math.cos(b))]; }, set: function (x, y) { var g = o.geo(); o.ang.set(K.clamp(Math.round(Math.atan2(x - g.x, g.gy - g.y) / D / 5) * 5, 0, 45)); } }], { hint: 'גררו את הנקודה' });
    return o;
  }));
  Campus.gloss('g-sidereal', pic(0.95, function (ctx, w, h, t, C, api) {            // one turn, and the arrow points to the same star again; the Earth went on around the Sun, so the arrow needs a little more to point to the Sun
    var cx = w / 2, sy = 20, ro = (h - 38) * 0.72, r = 25, A = -110 * D, B = -70 * D, q = lap(t + 5.4, 7), f = K.clamp(q.u / 3.6, 0, 1), x = K.clamp((q.u - 4.2) / 0.9, 0, 1), b = A + (B - A) * f, P = function (a) { return [cx + ro * Math.cos(a), sy - ro * Math.sin(a)]; }, a0 = A + Math.PI, way0 = P(A), p = P(b), turn = a0 + TAU * f + (B - A) * x, late = f >= 1;
    function hand(c, a, col, len, dash) { L.rim(ctx, 1.5, function () { K.arrow(ctx, c[0], c[1], c[0] + len * Math.cos(a), c[1] - len * Math.sin(a), col, 3, dash); }); }
    R.sun(ctx, cx, sy, 13, api, 2); ctx.save(); ctx.strokeStyle = C.muted + '99'; ctx.lineWidth = 1.3; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc(cx, sy, ro, 38 * D, 142 * D); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.5; earth(ctx, way0[0], way0[1], r, C, 90, 0); ctx.restore(); hand(way0, a0, C.a + '99', r + 17);
    earth(ctx, p[0], p[1], r, C, 90, Math.round(mod(-turn / D - 90 + 180, 360) - 180)); if (late) hand(p, a0, C.a, r + 17, [5, 4]);
    if (late) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(p[0], p[1], r + 8, -a0 - (B - A) * x, -a0); ctx.stroke(); ctx.restore(); T(ctx, 'אל הכוכב', p[0] + (r + 17) * Math.cos(a0) + 9, p[1] - (r + 17) * Math.sin(a0) - 12, C.a, K.SMALL); } hand(p, turn, late && x > 0 ? C.you : C.a, r + 17);
    T(ctx, 'לא בקנה מידה', w - 4, 9, C.muted, K.SMALL, 'right'); T(ctx, 'סיבוב שלם מול הכוכבים: \u206623:56\u2069 שעות', w / 2, h - 26, C.a); T(ctx, 'ועוד קצת, עד השמש: \u206624:00\u2069', w / 2, h - 9, C.you); gone(ctx, w, h - 36, q.veil);
  }));
  Campus.gloss('g-delay', pic(0.64, function (ctx, w, h, t, C) {                    // to scale: a radio wave leaves the ground, and reaches the near satellite at once and the far one after 120 thousandths of a second
    var r = 21, x = r + 10, y = (h - 38) / 2 + 12, k = r / K.RE, X = x + K.R_GEO * k, ms = mod(46 + t * 30, 150), d = Math.min(ms, 119.4) * 299.79 * k, x0 = x + r, al = ms > 132 ? K.clamp((150 - ms) / 18, 0, 1) : 1, n;
    K.line(ctx, x0, y, X, y, C.muted + '77', 1.4, [3, 5]); earth(ctx, x, y, r, C, 20, 40); ctx.save(); ctx.globalAlpha = al; K.line(ctx, x0, y, x0 + d, y, C.b, 2.6);
    for (n = 0; n < 3; n++) if (d > 9 * n + 6) { ctx.save(); ctx.globalAlpha = al * (1 - n * 0.3); ctx.strokeStyle = C.b; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x0 + d - 9 * n - 12, y, 12, -0.8, 0.8); ctx.stroke(); ctx.restore(); } ctx.restore();
    if (ms >= 119.4) K.ring(ctx, X, y, 14, C.b, 2.4); sat(ctx, X, y, 8, { turn: Math.PI / 2 }); sat(ctx, x + 7, y - r - 5, 5);
    T(ctx, '550 ק"מ: 2 אלפיות שנייה', 4, y - r - 20, C.c, K.SMALL, 'left'); T(ctx, '35,786 ק"מ: 120', w - 4, y - 24, C.you, K.SMALL, 'right');
    T(ctx, 'הגל בדרך כבר ' + Math.min(119, Math.floor(ms)) + ' אלפיות שנייה', w / 2, h - 26, C.b); T(ctx, 'כל 300 ק"מ מוסיפים אלפית שנייה', w / 2, h - 9, C.text);
  }));
  Campus.gloss('g-noon', pic(0.95, function (ctx, w, h, t, C, api) {               // from above the north pole: the hour of a place is told by its angle to the Sun
    var cx = w / 2 + 15, cy = (h - 38) / 2, r = (h - 38) * 0.31, hour = mod(9 + t * 1.6, 24), a = Math.PI + (hour - 12) * 15 * D, ro = r + 15, p = [cx + r * 0.85 * Math.cos(a), cy - r * 0.85 * Math.sin(a)], m = Math.floor(hour * 6) * 10, k, g;
    R.sun(ctx, 13, cy, 12, api, 1.8); earth(ctx, cx, cy, r, C, 90, Math.round(mod(35 - a / D - 90 + 180, 360) - 180));
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r + 0.5, 0, TAU); ctx.clip(); g = ctx.createLinearGradient(cx - 8, 0, cx + 10, 0); g.addColorStop(0, 'rgba(2,6,18,0)'); g.addColorStop(1, 'rgba(2,6,18,0.8)'); ctx.fillStyle = g; ctx.fillRect(cx - r - 2, cy - r - 2, 2 * r + 4, 2 * r + 4); ctx.restore();
    for (k = 0; k < 4; k++) { g = Math.PI + (k * 6 - 12) * 15 * D; T(ctx, ['\u20660:00\u2069', '\u20666:00\u2069', '\u206612:00\u2069', '\u206618:00\u2069'][k], cx + (ro + (k % 2 ? 0 : 6)) * Math.cos(g), cy - ro * Math.sin(g), C.muted, K.SMALL); }
    L.rim(ctx, 2, function () { K.line(ctx, cx, cy, p[0], p[1], C.you, 2.4); }); K.dot(ctx, p[0], p[1], 5, C.you);
    T(ctx, 'השעה בנקודה: \u2066' + Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2) + '\u2069', w / 2, h - 26, C.you, K.LABEL); T(ctx, 'כל 15° של סיבוב הם שעה אחת', w / 2, h - 9, C.text);
  }));
  Campus.gloss('g-critical', pic(1.06, function (ctx, w, h, t, C) {                 // two long orbits over the north: at 63.4 degrees the far end stays there, at another inclination the whole ellipse turns, slowly
    var cx = w / 2, cy = (h - 38) * 0.72, a = (h - 38) * 0.36, e = 0.62, f = a * e, q = lap(t + 4, 8), z = 62 * D * K.clamp(q.u / 7.4, 0, 1), k, p;
    function long(z, col, wd, dash) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(-z); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.ellipse(0, -f, a * Math.sqrt(1 - e * e), a, 0, 0, TAU); ctx.stroke(); ctx.restore(); return [cx - (a + f) * Math.sin(z), cy - (a + f) * Math.cos(z)]; }
    for (k = 1; k < 4; k++) if (z > k * 0.36) long((k - 1) * 0.36 + 0.18, C.d + '55', 1.3); p = long(z, C.d, 2.2, [5, 4]); K.dot(ctx, p[0], p[1], 5, C.d); if (z > 0.3) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, a + f + 7, -Math.PI / 2 - z, -Math.PI / 2 - 0.12); ctx.stroke(); ctx.restore(); }
    p = long(0, C.c, 2.8); earth(ctx, cx, cy, a * 0.24, C, 10, 60); K.dot(ctx, p[0], p[1], 5, C.c); k = orbit(0, 0, a, e).at(2.2 + t * 0.9); sat(ctx, cx + k.y, cy - (a * e - k.x), 6.5);
    T(ctx, 'ב-63.4° הקצה הרחוק נשאר במקומו', w / 2, h - 26, C.c); T(ctx, 'בנטייה אחרת הוא נודד לאט', w / 2, h - 9, C.d); gone(ctx, w, h - 36, q.veil);
  }));
  Campus.gloss('g-burn', pic(1.02, function (ctx, w, h, t, C, api, o) {             // a short burn at one point: the point stays on the orbit, and the other side goes up or down. To scale, for a circle of two radii of the Earth
    var g = o.geo(), v = o.v.value, x = o.far(v), r = 2 * g.k, a = (r + x * g.k) / 2, up = x >= 2, e = Math.abs(x - 2) / (x + 2), px = g.x + r, q = orbit(px - a, g.y, a, e), T1 = 7 * Math.pow(a / r, 1.5), M = 1.4 + TAU * t / T1, p = q.at(up ? M : M + Math.PI), s = p.x, z = p.y, l = v / 700 * 46;
    if (!up) { p = q.at(Math.PI + M); s = 2 * (px - a) - p.x; z = 2 * g.y - p.y; }                        /* the Earth stands in the other focus: the burn was at the far end */
    K.ring(ctx, g.x, g.y, r, C.muted, 1.5, [4, 5]); q.piece(ctx, 0, TAU, C.c, 2.6); earth(ctx, g.x, g.y, g.k, C, 90, 40); K.dot(ctx, px, g.y, 5.5, C.b); K.dot(ctx, px - 2 * a, g.y, 5, C.c); if (Math.abs(v) > 20) L.rim(ctx, 2, function () { K.arrow(ctx, px, g.y, px, g.y - l, C.b, 4); }); sat(ctx, s, z, 6.5); o.hand.paint(ctx);
    T(ctx, v > 20 ? 'פעימה קדימה: הצד השני עולה' : v < -20 ? 'פעימה אחורה: הצד השני יורד' : 'בלי פעימה: אותו מסלול', w / 2, h - 26, C.c); T(ctx, 'מקום הפעימה נשאר על המסלול', w / 2, h - 9, C.b);
  }, function (api, cv) {
    var o = { far: function (v) { var u = Math.sqrt(398600 / (2 * 6371)) + v / 1000; return 2 / (2 / (2 * 6371) - u * u / 398600) / 2 / 6371 * 2 - 2; }, geo: function () { var k = Math.min((cv.w - 26) / 5.6, (cv.h - 50) / 5.3); return { k: k, x: cv.w - 16 - 2 * k, y: (cv.h - 38) / 2 }; } };
    o.v = api.slider({ label: 'הפעימה', min: -400, max: 700, step: 50, value: 550, unit: 'מ\'/ש\'', digits: 0 });
    o.hand = api.grab(cv, [{ color: api.colors.c, at: function () { var g = o.geo(); return [g.x - o.far(o.v.value) * g.k, g.y]; }, set: function (x) { var g = o.geo(), far = (g.x - x) / g.k, v, best = 0, d = 9; for (v = -400; v <= 700; v += 50) if (Math.abs(o.far(v) - far) < d) { d = Math.abs(o.far(v) - far); best = v; } o.v.set(best); } }], { hint: 'גררו את הצד השני' });
    return o;
  }));
  Campus.gloss('g-vis-viva', pic(0.98, function (ctx, w, h, t, C) {                 // one distance, one speed: on a long orbit from 300 km up to 35,786 km. To scale
    var rp = 6671, ra = 42157, A = (rp + ra) / 2, a = w * 0.42, e = (ra - rp) / (ra + rp), y = (h - 20) / 2 - 2, q = orbit(w / 2, y, a, e), p = q.at(4.2 + t * 0.7), r = Math.hypot(p.x - q.f, p.y - y) / a * A, v = Math.sqrt(398600 * (2 / r - 1 / A)), n = Math.hypot(p.u, p.v);
    q.piece(ctx, 0, TAU, C.muted, 1.6); K.line(ctx, q.f, y, p.x, p.y, C.you, 2); earth(ctx, q.f, y, 6371 / A * a, C); K.arrow(ctx, p.x, p.y, p.x + p.u / n * v * 6.4, p.y + p.v / n * v * 6.4, C.b, 3.6); sat(ctx, p.x, p.y, 6.5);
    T(ctx, 'מהמרחק יודעים את המהירות', w / 2, 9, C.text); T(ctx, 'המרחק: ' + K.fmt((r < 1e4 ? 100 : 500) * Math.round(r / (r < 1e4 ? 100 : 500)), 0) + ' ק"מ', w / 2, h - 26, C.you); T(ctx, 'המהירות: ' + v.toFixed(1) + ' ק"מ בשנייה', w / 2, h - 9, C.b);
  }));
  Campus.gloss('g-fuel', L.fixed(0.98, function (ctx, w, h, C, api) {               // tanks of 20 kg for a satellite of 100 kg with a small hydrazine engine: twice the change of speed takes more than twice the fuel
    var y0 = 34, dy = (h - y0 - 24) / 4, i, k, m, n, s = 11.6, x, y;
    T(ctx, 'לוויין של 100 ק"ג, מיכלים של 20 ק"ג', w / 2, 9, C.text);
    for (i = 0; i < 4; i++) {
      m = 100 * (Math.exp((i + 1) * 1000 / (9.81 * 220)) - 1); n = m / 20; y = y0 + dy * (i + 0.5) - 8; T(ctx, (i + 1) + ' ק"מ/ש', w - 2, y, i < 2 ? C.you : C.text, K.SMALL, 'right');
      for (k = 0; k < n - 0.2; k++) { x = w - 62 - s * (k % 14); m = K.clamp(n - k, 0, 1); ctx.save(); ctx.globalAlpha = m < 0.95 ? 0.35 + 0.65 * m : 1; if (!R.pic(ctx, 'ball-metal', { x: x - s / 2, y: y - s / 2 + (Math.floor(k / 14) - (n > 14 ? 0.5 : 0)) * s, w: s, h: s }, api)) ctx.canvas.waits = true; ctx.restore(); }
    }
    T(ctx, 'Δv כפול: פי 2.6 דלק', w / 2, h - 9, C.you);
  }));
  Campus.gloss('g-save', L.fixed(0.92, function (ctx, w, h, C, api) {               // the same satellite of 100 kg and the same change of speed, 1 km/s, with three engines
    var dy = (h - 22 - 22) / 3, l = w - 62 - 58;
    T(ctx, 'אותו תמרון, שלושה מנועים', w / 2, 9, C.text);
    [['engine-mono', 220, [0.08, 0.06, 0.66]], ['engine-orion', 320, [0.05, 0.12, 0.36]], ['engine-ion', 1500, [0.3, 0.14, 0.52]]].forEach(function (o, i) {
      var y = 24 + dy * (i + 0.5), r = Math.min(24, dy / 2 - 3), m = 100 * (Math.exp(1000 / (9.81 * o[1])) - 1), x = w - 2 - r, L0 = x - r - 9, b = m / 59 * l, c = o[2], W = 2 * r / c[2], H = W * 3 / 4;
      S.onBall(ctx, x, y, r); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = '#05070f'; ctx.fill(); ctx.clip(); if (!R.pic(ctx, o[0], { x: x - r - c[0] * W, y: y - r - c[1] * H, w: W, h: H }, api)) ctx.canvas.waits = true; ctx.restore();
      T(ctx, K.fmt(o[1], 0) + ' שניות', L0, y - 10, C.muted, K.SMALL, 'right'); ctx.save(); ctx.fillStyle = '#f5a623'; L.round(ctx, L0 - b, y + 2, b, 9, 4); ctx.fill(); ctx.restore(); T(ctx, K.fmt(m, 0) + ' ק"ג', L0 - b - 6, y + 7, C.you, K.SMALL, 'right');
    });
    T(ctx, 'דחף סגולי גבוה: פחות דלק', w / 2, h - 9, C.you);
  }));
  Campus.gloss('g-nudges', pic(0.92, function (ctx, w, h, t, C, api) {              // one large pull, and four small pushes that never stop
    var r = { x: 0, y: 0, w: w, h: h - 38 }, cx = w / 2, cy = r.h * 0.42, now = Math.floor(t / 1.1) % 4;
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#01040c'; ctx.fillRect(0, 0, w, r.h); var e = w * 1.5; R.pic(ctx, 'cart-edge', { x: -e * 0.2, y: r.h - e * 0.21, w: e, h: e * 707 / 1700 }, api);
      R.arrow(ctx, cx, cy + 14, cx, cy + 82, C.e, 6); word(ctx, w, 'הכבידה', cx + 12, cy + 66, C.e, K.LABEL, 'left'); L.sat(ctx, cx, cy, 12, { yaw: 40, pitch: 14, wing: 0, dish: 0, glow: { wingL: '#2f7bf0', wingR: '#2f7bf0' }, sun: [0.6, 0.45, -0.66] });
      [['הירח והשמש', 0.8, -1, cx + 74, cy - 34], ['אור השמש', -0.8, -1, cx - 72, cy - 34], ['האוויר', -1, 0.12, cx - 78, cy + 24], ['הפחיסות', 0.9, 0.5, cx + 78, cy + 30]].forEach(function (p, k) {
        var l = 15 + (k === now ? 5 : 0), n = Math.hypot(p[1], p[2]), ux = p[1] / n, uy = p[2] / n, a = [cx + ux * 26, cy + uy * 20]; R.arrow(ctx, a[0], a[1], a[0] + ux * l, a[1] + uy * l, C.b, k === now ? 3.4 : 2.4); word(ctx, w, p[0], p[3], p[4], k === now ? '#FFFFFF' : C.b, K.SMALL);
      });
    });
    T(ctx, 'כוחות קטנים, בלי הפסקה', w / 2, h - 26, C.b); T(ctx, 'לאט לאט הם משנים את המסלול', w / 2, h - 9, C.text);
  }));
  var DOTS = null;
  Campus.gloss('g-j2', pic(0.92, function (ctx, w, h, t, C) {                       // an Earth of one thousand dots, and one more at its belt: that is how much the flat shape adds to the gravity
    var cx = w / 2, cy = (h - 38) / 2, r = (h - 38) * 0.47, k, a, m, s = r / Math.sqrt(1000) * 0.84, p = 1 + 0.18 * Math.sin(t * 2.4);
    if (!DOTS) for (DOTS = [], k = 0; k < 1000; k++) { a = k * 2.399963; m = Math.sqrt((k + 0.5) / 1000) * 0.985; DOTS.push([m * Math.cos(a), m * Math.sin(a)]); }
    S.onBall(ctx, cx, cy, r); ctx.save(); ctx.beginPath(); DOTS.forEach(function (d) { ctx.moveTo(cx + d[0] * r + s, cy + d[1] * r); ctx.arc(cx + d[0] * r, cy + d[1] * r, s, 0, TAU); }); ctx.clip(); earth(ctx, cx, cy, r, C, 0, 30); ctx.restore();
    ctx.save(); ctx.fillStyle = '#f5a623'; ctx.beginPath(); ctx.arc(cx + r + 9, cy, 4.6 * p, 0, TAU); ctx.fill(); ctx.restore(); K.ring(ctx, cx + r + 9, cy, 9.5 * p, C.you, 1.6);
    T(ctx, 'הכבידה של כדור עגול: אלף חלקים', w / 2, h - 26, C.text); T(ctx, 'הפחיסות: עוד חלק אחד', w / 2, h - 9, C.you);
  }));
  Campus.gloss('g-light', pic(0.8, function (ctx, w, h, t, C, api) {                // sunlight falls on the wings and pushes them, very gently
    var r = { x: 0, y: 0, w: w, h: h }, cx = w * 0.6, cy = h * 0.47, k, x, y, u;
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#01040c'; ctx.fillRect(0, 0, w, h); if (!R.pic(ctx, 'sun-limb', { x: -66, y: -h * 0.6, w: h * 2.2 * 238 / 900, h: h * 2.2 }, api)) ctx.canvas.waits = true;
      for (k = 0; k < 7; k++) { y = cy + (k - 3) * 11; u = mod(t * 0.55 + L.rnd(k, 2), 1); x = 52 + u * (cx - 68); K.line(ctx, 50, y, cx - 14, y, 'rgba(255,196,84,0.28)', 1.2); K.line(ctx, x - 14, y, x, y, '#ffd27a', 3); }
      L.sat(ctx, cx, cy, 17, { yaw: -52, pitch: 10, wing: 90, dish: 0, glow: { wingL: '#2f7bf0', wingR: '#2f7bf0' }, sun: [-0.9, 0.2, 0.2] }); R.arrow(ctx, cx + 24, cy, cx + 58, cy, C.b, 4);
      word(ctx, w, 'האור דוחף כל מה שהוא פוגע בו', w / 2, 15, '#FFFFFF'); word(ctx, w, 'דחיפה זעירה: 4.5 מיליוניות ניוטון למ"ר', w / 2, h - 13, C.b);
    });
  }));
  Campus.gloss('g-dragco', pic(0.8, function (ctx, w, h, t, C, api) {               // the air up there is so thin that its molecules hit the satellite one by one, and bounce off
    var r = { x: 0, y: 0, w: w, h: h }, cx = w * 0.4, cy = h * 0.46, k, u, y, hit = cx + 15, x, dy;
    R.inside(ctx, r, function () {
      ctx.fillStyle = '#01040c'; ctx.fillRect(0, 0, w, h); var e = w * 1.5; R.pic(ctx, 'cart-edge', { x: -e * 0.2, y: h - e * 0.24, w: e, h: e * 707 / 1700 }, api);
      L.sat(ctx, cx, cy, 19, { yaw: 40, pitch: 14, wing: 0, dish: 0, glow: { wingL: '#2f7bf0', wingR: '#2f7bf0' }, sun: [0.6, 0.45, -0.66] });
      for (k = 0; k < 9; k++) { u = mod(t * 0.42 + k / 9 + 0.05, 1) * 2; y = cy - 13 + 26 * L.rnd(k, 4); dy = (L.rnd(k, 5) - 0.5) * 120; x = u < 1 ? w + 10 - u * (w + 10 - hit) : hit + (u - 1) * 74; y += u < 1 ? 0 : (u - 1) * dy; ctx.save(); ctx.globalAlpha = u < 1 ? 1 : 2 - u;
        K.line(ctx, x, y, u < 1 ? x + 15 : x - 9, u < 1 ? y : y - dy * 0.12, 'rgba(190,220,255,0.6)', 1.6); K.dot(ctx, x, y, 3, u < 1 ? '#bfe0ff' : '#ffb27a'); ctx.restore(); }
      word(ctx, w, 'המולקולות פוגעות אחת אחת וניתזות', w / 2, 15, '#FFFFFF'); word(ctx, w, 'לוויין: 2.2. מכונית: 0.3', w / 2, h - 13, C.you);
    });
  }));
  Campus.gloss('g-life', pic(0.86, function (ctx, w, h, t, C, api) {                // 750 m/s in the tank, 50 of them for every year: when it is empty, the mission ends
    var y = mod(6 + t * 0.9, 17), n = Math.min(15, Math.floor(y)), left = 750 - 50 * Math.min(15, y), r = (h - 46) * 0.46, cx = w / 2, cy = (h - 38) / 2, k, f = left / 750, z = cy + r * 0.86 - 2 * r * 0.86 * f, a;
    S.onBall(ctx, cx, cy, r); if (!R.pic(ctx, 'ball-metal', { x: cx - r, y: cy - r, w: 2 * r, h: 2 * r }, api)) ctx.canvas.waits = true;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, TAU); ctx.fillStyle = '#0b1220'; ctx.fill(); ctx.clip(); if (f > 0.004) { a = ctx.createLinearGradient(0, z, 0, cy + r); a.addColorStop(0, '#ffcf6b'); a.addColorStop(1, '#d9860f'); ctx.fillStyle = a; ctx.beginPath(); ctx.moveTo(cx - r, cy + r); for (k = 0; k <= 24; k++) ctx.lineTo(cx - r + r * k / 12, z + 1.6 * Math.sin(k * 0.8 + t * 2)); ctx.lineTo(cx + r, cy + r); ctx.fill(); } ctx.restore();
    word(ctx, w, n >= 15 ? 'הדלק נגמר' : 'שנה ' + (n + 1), cx, f > 0.5 ? cy - r * 0.45 : cy - r * 0.3, '#FFFFFF', K.LABEL);
    T(ctx, n >= 15 ? 'וגם המשימה נגמרת' : 'נשארו ' + K.fmt(50 * Math.round(left / 50), 0) + ' מטר בשנייה', w / 2, h - 26, C.you); T(ctx, 'כל שנה עולה 50 מטר בשנייה', w / 2, h - 9, C.text);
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
