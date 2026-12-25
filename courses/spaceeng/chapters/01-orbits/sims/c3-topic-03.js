/* Chapter 1, topic 3: an ellipse drawn with two pins, a string and a pencil, on a real sheet of paper. */
(function () {
  'use strict';
  var K = window.ApolloKit, L = window.Lab, S = window.Sat3, R = window.Real, TAU = 2 * Math.PI;
  /* the picture of the table never changes, so its inks are the same in the dark and in the light campus */
  var INK = { a: '#1466c4', c: '#157a3f', line: '#3d4148', paper: 'rgba(214,207,193,0.75)' };

  Campus.sim('t3-string', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), ang = 0.9, auto = true, A = 10;      /* cm: half the length of the string */
    var dist = api.slider({ label: 'מרחק בין המוקדים', min: 0, max: 18, step: 0.5, value: 12, unit: 'ס"מ', digits: 1 });
    var tg = api.toggle({ label: 'העיפרון נע', value: true, onChange: function (v) { auto = v; } });
    var say = L.say(api); api.note('אורך החוט קבוע: 20 ס"מ. אפשר לגרור את העיפרון לכל מקום על העקומה, ואת הנעצים לאורך הקו שביניהם.');
    api.onState(function (s) { if (s.d != null) dist.set(s.d); if (s.auto != null) tg.set(s.auto); });
    S.onPhotos(function () { api.redraw(); });
    function geom() { var c = dist.value / 2; return { k: Math.min(cv.w * 0.42, cv.h * 0.44) / A, cx: cv.w / 2, cy: cv.h / 2, c: c, b: Math.sqrt(A * A - c * c) }; }
    function setFoc(x) { var g = geom(); dist.set(Math.max(0, Math.min(18, Math.round(Math.abs(x - g.cx) / g.k * 2 * 2) / 2))); }
    var hand = api.grab(cv, [
      { r: 16, color: C.b, at: function () { var g = geom(); return [g.cx - g.c * g.k, g.cy]; }, set: setFoc },
      { r: 16, color: C.b, at: function () { var g = geom(); return [g.cx + g.c * g.k, g.cy]; }, set: setFoc }
    ], { hint: 'גררו את הנעצים או את העיפרון' });
    api.drag(cv, {
      low: true,
      start: function () { if (auto) tg.set(false); return true; },
      move: function (x, y) { var g = geom(); ang = Math.atan2((g.cy - y) / Math.max(g.b, 0.01), (x - g.cx) / A); }
    });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geom(), k = g.k, ca = Math.cos(ang), sa = Math.sin(ang), near = g.c < 0.2 ? 1.6 : 0;
      var f1 = [g.cx - g.c * k, g.cy], f2 = [g.cx + g.c * k, g.cy], p = [g.cx + A * ca * k, g.cy - g.b * sa * k], d1 = A + g.c * ca, d2 = A - g.c * ca, T = { x: g.cx - 22 * k, y: g.cy - 20 * k, w: 44 * k, h: 40 * k };
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#3a2a1c'; ctx.fillRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high'; R.pic(ctx, 'desk-sheet', T, api);
      if (T.x > 0) [-1, 1].forEach(function (s) { ctx.save(); ctx.translate(g.cx + s * 22 * k, 0); ctx.scale(-1, 1); R.pic(ctx, 'desk-sheet', { x: s < 0 ? 0 : -T.w, y: T.y, w: T.w, h: T.h }, api); ctx.restore(); });      /* the table goes on at both sides */
      /* what the pencil has drawn */
      [[2.6, 'rgba(61,65,72,0.32)'], [1.5, 'rgba(48,51,57,0.80)']].forEach(function (s) { ctx.lineWidth = s[0]; ctx.strokeStyle = s[1]; ctx.beginPath(); ctx.ellipse(g.cx, g.cy, A * k, g.b * k, 0, 0, TAU); ctx.stroke(); });
      /* the string: one piece, from pin to pencil to pin */
      ctx.save(); ctx.filter = 'blur(1.6px)'; ctx.strokeStyle = 'rgba(20,16,10,0.40)'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(f1[0] + 1.5, f1[1] + 3); ctx.lineTo(p[0] + 1.5, p[1] + 3); ctx.lineTo(f2[0] + 1.5, f2[1] + 3); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.lineCap = 'round'; [[f1, INK.a, -near], [f2, INK.c, near]].forEach(function (q) { var o = q[2]; ctx.lineWidth = 3; ctx.strokeStyle = q[1]; ctx.beginPath(); ctx.moveTo(q[0][0] + o * sa, q[0][1] + o * ca); ctx.lineTo(p[0] + o * sa, p[1] + o * ca); ctx.stroke(); }); ctx.restore();
      (g.c < 0.2 ? [f1] : [f1, f2]).forEach(function (q) { var s = 5.6 * Math.max(k, 11); R.pic(ctx, 'desk-pin', { x: q[0] - 0.3393 * s, y: q[1] - 0.3393 * s, w: s, h: s }, api, [0.25952, 0.15, 0.48571, 0.45]); });
      /* the pencil leans outward, so that it never hides the string */
      var u = 10.2 * Math.max(k, 11), box = { x: -0.0392 * u, y: -u / 12, w: u, h: u / 6 }, at = [0.04111, 0.26, 0.93111, 0.48], turn = Math.atan2(-g.b * sa, A * ca);
      ctx.save(); ctx.translate(p[0] + 3, p[1] + 5); ctx.rotate(turn); ctx.filter = 'brightness(0) blur(4px)'; R.pic(ctx, 'desk-pencil', box, api, at, 0.38); ctx.restore();
      ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(turn); R.pic(ctx, 'desk-pencil', box, api, at); ctx.restore();
      /* the two pieces and their sum, written on the paper */
      var F = '700 ' + (w < 560 ? 14 : 17) + 'px "Noto Sans Hebrew", sans-serif', x = Math.max(12, g.cx - 15.6 * k), y = 22;
      ctx.save(); ctx.font = F; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr'; ctx.lineJoin = 'round';
      [[d1.toFixed(1), INK.a], [' + ', INK.line], [d2.toFixed(1), INK.c], [' = ' + (d1 + d2).toFixed(1), INK.line]].forEach(function (q) { ctx.lineWidth = 3.5; ctx.strokeStyle = INK.paper; ctx.strokeText(q[0], x, y); ctx.fillStyle = q[1]; ctx.fillText(q[0], x, y); x += ctx.measureText(q[0]).width; }); ctx.restore();
      hand.paint(ctx);
      say('החלק <span class="c-a">הכחול</span>: <b>' + d1.toFixed(1) + ' ס"מ</b> · החלק <span class="c-c">הירוק</span>: <b>' + d2.toFixed(1) + ' ס"מ</b> · יחד: <b>' + (d1 + d2).toFixed(1) + ' ס"מ</b>, בכל נקודה על העקומה.' +
        (g.c === 0 ? ' שני המוקדים באותה נקודה, והתקבל מעגל.' : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (auto) { ang += dt * 0.6; draw(); } });
  });
})();
