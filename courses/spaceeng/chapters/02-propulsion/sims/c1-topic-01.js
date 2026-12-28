/* Chapter 2, topic 1, with real bodies: the suit that throws balls from its platform, and thrust beside photographs of real engines.
   The pictures: tools/figures3d/cart.py and campus/assets/ground/credits.json. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, S = window.Sat3, L = window.Lab, R = window.Real;

  /* =====================================================================================
     The throwing cart: a suit on a platform in orbit throws balls one way and drifts the other way.
     Metres: x to the right, y away from the reader, z up; 0 = between the boots. The same camera took the pictures.
     ===================================================================================== */
  var SIDE = 2.755, SUIT = [0.20123, 0.1287, 0.75485, 0.79162], NET = [0.63636, 0.45965, 0.24821, 0.37181], ARM = [0.13994, 0.2523, 0.27477, 0.15832];   // the height of the whole picture, and where its parts stand in it
  var HAND = [[-0.277, 0.064, 1.561], [-0.42, 0.042, 1.585], [-0.573, 0.046, 1.587], [-0.702, 0.083, 1.559], [-0.776, 0.141, 1.518], [-0.799, 0.201, 1.483]];      // the palm in the six pictures of the arm
  var SLOW = 0.35, FREE = 0.45;                   // slow motion; the share of one swing after which the ball leaves the hand
  function held(k, r) { var h = HAND[k], s = k / 5; return [h[0] - 0.05 - s * (0.05 + r), h[1] - 0.05, h[2] + (1 - s) * (r + 0.03)]; }      // the middle of a ball of radius r in the hand
  /* The suit with its platform between the boots at x, on the height y, p pixels to a metre (the glossary shows it too). at = the place of a point on the screen; paint = the suit with n balls of the radius r (metres), its arm in
     picture k of the six, and has = one of the balls is in its hand. */
  H.thrower = function (x, y, p) {
    var s = SIDE * p, q = { x: x + 0.15 * p - s / 2, y: y - 0.98 * p - s / 2, w: s, h: s }, cam = S.camera({ x: q.x, y: q.y, w: s, h: s, eye: [0.15, -9.5, 1.9], at: [0.15, 0, 0.98], fov: 16.5, up: [0, 0, 1] });
    return { at: cam.at, hand: held, paint: function (ctx, api, col, r, n, k, has) {
      var i, row, u, at, im; R.pic(ctx, 'cart-suit', q, api, SUIT);
      for (i = 0; i < n - (has ? 1 : 0); i++) {                                  // the net, from the bottom: rows of three and of two
        row = Math.floor(i / 5) * 2 + (i % 5 > 2 ? 1 : 0); u = i % 5 > 2 ? i % 5 - 3 : i % 5; at = cam.at([0.88 + (u - (row % 2 ? 0.5 : 1)) * 2.06 * r, 0, 0.03 + r + row * 1.8 * r]); R.ball(ctx, at[0], at[1], r * p, col);
      }
      R.pic(ctx, 'cart-net', q, api, NET);
      if (has) { at = cam.at(held(k, r)); R.ball(ctx, at[0], at[1], r * p, col); }
      im = S.shot('cart-arm', function () { api.redraw(); }); if (im) ctx.drawImage(im, (5 - k) * im.width / 6, 0, im.width / 6, im.height, q.x + ARM[0] * s, q.y + ARM[1] * s, ARM[2] * s, ARM[3] * s);
    } };
  };
  Campus.sim('t1-cart', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.62);
    var BODY = 100, N = 10;                       // kg of astronaut and platform, balls in the net
    var mb = 5, u = 10, thrown = 0, v = 0, x = 0, look = 0, balls = [], want = 0, swing = null;
    var sm = api.slider({ label: 'מסת כדור', min: 1, max: 10, step: 1, value: mb, unit: 'ק"ג', digits: 0, onInput: function (q) { mb = q; reset(); } });
    var su = api.slider({ label: 'מהירות הזריקה', min: 2, max: 20, step: 1, value: u, unit: 'מ\'/ש', digits: 0, onInput: function (q) { u = q; reset(); } });
    api.button('לזרוק כדור אחד', function () { ask(1); });
    api.button('לזרוק את כולם', function () { ask(N); });
    api.button('מההתחלה', function () { reset(); });
    var out = api.readout();
    api.note('אין כאן חיכוך ואין אוויר, והתנועה מוצגת בהילוך איטי. לשם הפשטות, האסטרונאוטית, החליפה והמשטח הם יחד 100 ק"ג (חליפה אמיתית כבדה יותר), וברשת עשרה כדורים. כל זריקה היא במהירות שנבחרה ביחס אליה.');
    api.onState(function (s) { if (s.mb) sm.set(s.mb); if (s.u) su.set(s.u); reset(); if (s.auto || s.n) ask(s.auto ? N : s.n); });      // n: that many balls are thrown when the words come to it
    api.keeps(function () { return [thrown, v, x, look, balls, want]; }, function (q) { thrown = q[0]; v = q[1]; x = q[2]; look = q[3]; balls = q[4]; want = q[5]; swing = null; });      // no control holds the throws: they go along to the whole screen, and there are none again where the text asks for none
    function ask(n) { want = Math.min(want + n, N - thrown); if (H.STILL) for (; want; want--) leave(); api.redraw(); }
    function mass() { return BODY + (N - thrown) * mb; }
    function size() { return 0.11 * Math.pow(mb / 10, 1 / 3); }                       // metres
    function leave() {                            // momentum: the ball gets mb*u backwards relative to the thrower, the rest gets the same forwards
      var dv = mb * u / mass(), p = held(5, size()); balls.push({ x: x + p[0], z: p[2], v: v + dv - u }); v += dv; thrown++;
    }
    function reset() { thrown = 0; v = 0; x = 0; look = 0; balls = []; want = 0; swing = null; api.redraw(); }
    api.loop(function (dt) {
      dt = Math.min(dt, 0.05); if (want && swing == null) swing = 0;
      if (swing != null) { var was = swing; swing += dt / 0.55; if (was < FREE && swing >= FREE) { leave(); want--; } if (swing >= 1) swing = null; }
      x += v * dt * SLOW; balls.forEach(function (b) { b.x += b.v * dt * SLOW; });
      if (v || balls.length || swing != null) api.redraw();
    });
    function draw(ctx, r) {
      var p = (r.h - 44) / 2.12, home = r.x + r.w * (r.w < 420 ? 0.46 : 0.52), most = r.w * 0.1 / p; look = Math.max(look, x - most);     // the camera follows only after the platform moved a little
      var who = H.thrower(home + (x - look) * p, r.y + r.h - 44, p);
      R.pic(ctx, 'cart-edge', R.cover(r, 1700 / 707, 0.5, 0.5), api);
      /* a ruler that stays where the story began: a mark at every metre */
      var ry = r.y + r.h - 24, X = function (m) { return home + (m - look) * p; }, k, ink = '#0B1D3E'; ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(r.x, ry); ctx.lineTo(r.x + r.w, ry);
      for (k = Math.ceil(look - home / p); X(k) < r.x + r.w; k++) { ctx.moveTo(X(k), ry); ctx.lineTo(X(k), ry + (k ? 5 : 8)); if (X(k) > r.x + 16 && X(k) < r.x + r.w - 16) K.text(ctx, k ? R.lr(K.fmt(k)) + ' מ\'' : '0', X(k), ry + 15, ink, K.NUMS, 'center', true); }
      ctx.stroke(); ctx.restore();
      balls.forEach(function (o) { var at = who.at([o.x - x, 0.1, o.z]); if (at[0] > r.x - 30) R.ball(ctx, at[0], at[1], size() * p, C.b); });
      /* the arm: it swings out, the ball leaves, it comes back with the next one */
      var f = swing == null ? 0 : swing < FREE ? Math.min(5, swing / FREE * 5.6) : Math.max(0, 5 * (1 - (swing - FREE - 0.1) / (0.9 - FREE))), fk = Math.min(5, Math.round(Math.min(5, f))), has = thrown < N && (swing == null || swing < FREE || swing > 0.93);
      who.paint(ctx, api, C.b, size(), N - thrown, fk, has);
      if (v > 0) { var from = who.at([0.56, 0, 1.42]), al = 12 + Math.min(1, v / 14) * (Math.min(r.x + r.w - 12, from[0] + 1.6 * p) - from[0] - 12); R.arrow(ctx, from[0], from[1], from[0] + al, from[1], C.you, 4); R.word(ctx, K.fmt(v, 2) + ' מ\'/ש', from[0], from[1] - 17, C.you, K.LABEL, true, 'left'); }
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, foot = 62, r = { x: 0, y: 0, w: w, h: h - foot }; ctx.clearRect(0, 0, w, h);
      R.inside(ctx, r, function () { draw(ctx, r); });
      /* momentum: what the balls carry one way, what she carries the other way. They are always equal. */
      var pb = 0; balls.forEach(function (o) { pb -= mb * o.v; });
      var pa = mass() * v, mid = w / 2, room = mid - 8, k = room / (BODY * 20 * 0.62), y = h - 16;
      var brief = L.wide(ctx, 'תנע האסטרונאוטית קדימה: ' + K.fmt(pa, 0), K.SMALL) > mid - 10;
      [[-1, pb, C.b, brief ? 'תנע לאחור: ' : 'תנע הכדורים לאחור: '], [1, pa, C.you, brief ? 'תנע קדימה: ' : 'תנע האסטרונאוטית קדימה: ']].forEach(function (o) {
        var len = Math.min(room, Math.abs(o[1]) * k); if (len > 1) H.round(ctx, o[0] < 0 ? mid - 2 - len : mid + 2, y - 7, len, 14, Math.min(6, len / 2), o[2]);
        K.text(ctx, o[3] + K.fmt(o[1], 0), mid + o[0] * 8, y - 23, o[2], K.SMALL, o[0] < 0 ? 'right' : 'left', true);
      });
      K.line(ctx, mid, y - 12, mid, y + 12, C.line, 1.5);
      var last = thrown ? mb * u / (mass() + mb) : 0;
      out.set((!thrown ? 'עוד לא נזרק אף כדור, והאסטרונאוטית עומדת במקום' : (thrown === 1 ? 'נזרק כדור אחד' : 'נזרקו ' + thrown + ' כדורים') + ' מתוך ' + N + '. מהירות האסטרונאוטית: <b>' + K.fmt(v, 2) + ' מ\'/ש</b> (הזריקה האחרונה הוסיפה ' + K.fmt(last, 2) + ')') + '. ' +
        (thrown === N ? 'בלי הכדורים היא קלה יותר, ולכן כל זריקה מאוחרת הוסיפה קצת יותר מהקודמת.' : 'כל זריקה מוסיפה את מסת הכדור כפול מהירות הזריקה, חלקי המסה שלה לפני הזריקה.'));
    });
  });

  /* =====================================================================================
     Thrust = mass flow x exhaust speed, on logarithmic scales. Seven real engines stand on the chart, and beside it the photograph of the one that is nearest to the reader's point.
     ===================================================================================== */
  var ENG = [   // name of the picture, mass flow (kg/s), exhaust speed (m/s), name on the chart, name and thrust on the photograph, the point of the picture that has to be seen; the sources: plan/01-sources.md
    ['f1', 2600, 2600, 'F-1', 'מנוע F-1 של Saturn V', '6.8 מיליון ניוטון', 0.5, 0.62], ['rs25', 514, 4436, 'RS-25', 'מנוע RS-25 של משגר', '2.3 מיליון ניוטון בריק', 0.46, 0.6],
    ['orion', 8.4, 3070, 'Orion', 'המנוע הראשי של Orion', '25,700 ניוטון', 0.3, 0.36], ['draco', 0.136, 2940, 'Draco', 'שני מנועי Draco של Dragon', '400 ניוטון כל אחד', 0.62, 0.5],
    ['ours', 0.00045, 2207, 'הלוויין שלנו', 'ארבעת המנועים של הלוויין שלנו', '1 ניוטון כל אחד'], ['hall', 1.59e-5, 17650, 'מנוע הול', 'מנוע הול של הגשושית Psyche', '0.28 ניוטון', 0.5, 0.55],
    ['ion', 3.03e-6, 30400, 'מנוע יונים', 'מנוע היונים של Deep Space 1', '0.09 ניוטון', 0.5, 0.5]
  ];
  Campus.sim('t1-thrust', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.6), near = null, was = null, mix = 1;
    var md = H.logSlider(api, { label: 'זרימת מסה', min: 1e-6, max: 3000, value: 300, format: function (v) { return v < 1e-3 ? H.sig(v * 1e6) + ' מ"ג/ש' : v < 1 ? H.sig(v * 1e3) + ' גרם/ש' : H.sig(v) + ' ק"ג/ש'; }, onInput: function () {} });
    var ve = H.logSlider(api, { label: 'מהירות הפליטה', min: 300, max: 50000, value: 3000, unit: 'מ\'/ש', onInput: function () {} });
    var out = api.readout();
    api.note('הדחף הוא זרימת המסה כפול מהירות הפליטה. הקווים האלכסוניים מחברים מנועים עם אותו דחף. שני הצירים לוגריתמיים. אפשר ללחוץ על כל אחד מהמנועים שבגרף.');
    api.onState(function (s) { if (s.md) md.set(s.md); if (s.ve) ve.set(s.ve); });
    function boxes() {
      var tall = cv.w / cv.h < 1.2, p = R.split(cv, tall ? 0 : 0.62, 0.38), a = p[tall ? 1 : 0], b = p[tall ? 0 : 1];
      return { o: { x0: 40, x1: a.x + a.w - 14, y0: a.y + 34, y1: a.y + a.h - 38, xmin: 1e-6, xmax: 3000, xlog: true, ymin: 300, ymax: 50000, ylog: true }, r: tall ? { x: 0, y: 0, w: b.w, h: b.h - 4 } : { x: b.x + 4, y: 0, w: b.w - 4, h: b.h } };
    }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(boxes().o); return [P.X(md.value), P.Y(ve.value)]; },
      set: function (x, y) { var P = H.plot(boxes().o); md.set(H.tidy2(P.XI(x))); ve.set(H.tidy2(P.YI(y))); } }], { hint: 'גררו את הנקודה' });
    api.drag(cv, { tap: true, start: function (x, y) {
      var P = H.plot(boxes().o), hit = null, best = 22; ENG.forEach(function (e) { var d = Math.hypot(P.X(e[1]) - x, P.Y(e[2]) - y); if (d < best) { best = d; hit = e; } }); if (hit) { md.set(hit[1]); ve.set(hit[2]); } return false;
    } });
    api.loop(function (dt) { if (mix < 1) { mix = Math.min(1, mix + dt / 0.35); api.redraw(); } });
    function pick() { var best = 1e9, hit = ENG[0]; ENG.forEach(function (e) { var d = Math.hypot(Math.log10(e[1] / md.value), Math.log10(e[2] / ve.value)); if (d < best) { best = d; hit = e; } }); return hit; }
    function ready(e) { return !!S.shot(e[0] === 'ours' ? 'cart-edge' : 'engine-' + e[0], function () { api.redraw(); }); }
    function photo(ctx, r, e, al) {
      ctx.save(); ctx.globalAlpha *= al;
      if (e[0] !== 'ours') R.pic(ctx, 'engine-' + e[0], R.cover(r, 960 / 725, e[6], e[7]), api);
      else {
        R.pic(ctx, 'cart-edge', R.cover(r, 1700 / 707, 0.4, 0.6), api);
        S.draw(ctx, { cam: S.orbitCam({ x: r.x, y: r.y - r.h * 0.06, w: r.w, h: r.h, yaw: 205, pitch: 16, dist: 11, fov: r.w > r.h * 1.4 ? 9.5 : 13, at: [-0.5, 0, 0] }), items: S.sat({ wing: 28, fire: { t1: 1, t2: 1, t3: 1, t4: 1 } }), sun: [0.2, 0.62, -0.75], shine: 0.5, amb: 0.24, shadow: 0 });
      }
      ctx.restore();
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, b = boxes(), o = b.o, r = b.r, P = H.plot(o), F = md.value * ve.value, nar = o.x1 - o.x0 < 300, e = pick();
      ctx.clearRect(0, 0, w, cv.h);
      /* the photograph; it stays until the next one has come */
      if (!near) near = e; else if (e !== near && ready(e)) { was = near; near = e; mix = H.STILL ? 1 : 0; }
      R.inside(ctx, r, function () {
        if (was && mix < 1) photo(ctx, r, was, 1); photo(ctx, r, near, mix);
        var g = ctx.createLinearGradient(0, r.y + r.h - 74, 0, r.y + r.h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.55, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0.75)'); ctx.fillStyle = g; ctx.fillRect(r.x, r.y + r.h - 74, r.w, 74);
        g = ctx.createLinearGradient(0, r.y, 0, r.y + 34); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, 34);
        var x = r.x + r.w - 12, y = r.y + r.h; R.word(ctx, r.w < 230 ? 'הכי קרוב לנקודה:' : 'המנוע הקרוב ביותר לנקודה:', x, r.y + 14, '#E8EEF8', K.SMALL, true, 'right');
        R.word(ctx, r.w < 230 ? near[4].replace(/^(ארבעת המנועים של|מנוע הול של הגשושית|שני מנועי|מנוע היונים של) ?/, '') : near[4], x, y - 34, '#FFFFFF', L.wide(ctx, near[4], K.LABEL) > r.w - 20 ? K.SMALL : K.LABEL, true, 'right'); R.word(ctx, near[5], x, y - 14, '#FFFFFF', K.SMALL, true, 'right');
      });
      /* the chart */
      [1e-3, 1, 1e3, 1e6].forEach(function (f, k) {           // lines of equal thrust: F = md * ve
        var pts = [], m;
        for (m = -6; m <= Math.log10(3000) + 0.01; m += 0.05) { var q = Math.pow(10, m), vv = f / q; if (vv >= 300 && vv <= 50000) pts.push([P.X(q), P.Y(vv)]); }
        H.curve(ctx, pts, C.muted + '88', 1.5, [4, 5]);
        if (pts.length) K.text(ctx, nar ? ['', '1', '1,000', 'מיליון ניוטון'][k] : [o.x1 - o.x0 < 340 ? '' : '1 מיליניוטון', '1 ניוטון', '1,000 ניוטון', 'מיליון ניוטון'][k], pts[0][0] + (k ? 0 : 6), pts[0][1] - 11, C.muted, K.NUMS, 'left', true);
      });
      H.frame(ctx, o, C);
      [1e-6, 1e-3, 1, 1000].forEach(function (q) { K.text(ctx, q < 1 ? (q === 1e-6 ? 'מיליוניות' : 'אלפיות') : K.fmt(q), Math.max(P.X(q), o.x0 + (q === 1e-6 ? 2 : 0)), o.y1 + 13, C.muted, K.NUMS, 'center', true); });
      [300, 1000, 3000, 10000, 30000].forEach(function (q) { K.text(ctx, K.fmt(q / 1000, q < 1000 ? 1 : 0), o.x0 - 6, P.Y(q), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'זרימת מסה (ק"ג בשנייה)', (o.x0 + o.x1) / 2, o.y1 + 28, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'ק"מ/ש', o.x0 - 4, o.y0 - 24, C.muted, K.NUMS, 'right', true);
      ENG.forEach(function (q, i) {
        var x = P.X(q[1]), y = P.Y(q[2]), on = q === near; K.dot(ctx, x, y, on ? 5.5 : 4, C.d); if (on) K.ring(ctx, x, y, 9, C.d, 1.5);
        if (!nar) K.text(ctx, q[3], x + [-9, -2, 0, 0, 0, 12, 12][i], y + [15, -17, 17, -15, 17, 0, 0][i], C.d, K.NUMS, ['right', 'center', 'center', 'center', 'center', 'left', 'left'][i], true);
      });
      K.dot(ctx, P.X(md.value), P.Y(ve.value), 7, C.you); hand.paint(ctx);
      out.set('דחף: <b>' + fmtF(F) + '</b>. ' + 'הספק הסילון: ' + fmtP(0.5 * md.value * ve.value * ve.value) + '.');
    });
    function fmtF(F) { return F >= 1e6 ? K.fmt(F / 1e6, 1) + ' מיליון ניוטון' : F >= 1 ? K.fmt(F, F < 10 ? 1 : 0) + ' ניוטון' : K.fmt(F * 1000, F < 0.01 ? 1 : 0) + ' מיליניוטון'; }
    function fmtP(P) { return P >= 1e9 ? K.fmt(P / 1e9, 1) + ' ג\'יגה-ואט' : P >= 1e6 ? K.fmt(P / 1e6, 1) + ' מגה-ואט' : P >= 1000 ? K.fmt(P / 1000, 1) + ' קילוואט' : K.fmt(P, 0) + ' ואט'; }
  });
})();
