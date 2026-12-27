/* Chapter 1, topic 2: two falling balls, the lift, the stone on a string, and a spacecraft that pushes all the time, shown on real bodies. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, R = window.Real, f = K.fmt;
  var G0 = 9.80665, G = 9.81, STONE = 0.2;      /* m/s^2 (the text shows 9.81); kg, the stone on the string */

  /* =====================================================================================
     1. One ball is dropped from a mast and one is thrown sideways: they reach the ground together. As in a photograph with a flashing light.
     ===================================================================================== */
  Campus.sim('t2-projectile', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.48), H = 20, TF = Math.sqrt(2 * H / G0), t = L.STILL ? TF : 0;      /* with less motion: both on the ground, and where they stood on the way */
    var vx = api.slider({ label: 'מהירות אופקית', min: 0, max: 25, step: 1, value: 12, unit: 'מ\'/ש', digits: 0, onInput: again });
    function again() { t = L.STILL ? TF : 0; }
    api.button('זרקו שוב', again);
    var say = L.say(api); api.note('המגדל הוא הדמיה בקנה מידה: 20 מטרים, וכל קטע צבוע הוא 2.5 מטרים. השדה והשמיים הם צילום אמיתי. הכדורים מוגדלים. הבזק כל רבע שנייה, בלי התנגדות אוויר.');
    api.onState(function (s) { if (s.v != null) { vx.set(s.v); again(); } });
    S.onPhotos(function () { api.redraw(); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sm = w < 560, low = Math.max(sm ? 40 : 46, h * 0.17), yG = h - low, k = Math.min((w - 18) / 56, (yG - 44) / 22), xT = 2.1 * k + 7, x0 = xT + 2.7 * k, r = K.clamp(k * 0.62, 4.6, 8.5);
      var tc = Math.min(t, TF), sv = k * 0.24, i, u, y, d = 0.5 * G0 * tc * tc, vy = G0 * tc;
      function at(m) { return yG - (H - m) * k - r; }
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#1a2436'; ctx.fillRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high';
      var kf = Math.max(k, w / 86); R.pic(ctx, 'fall-field', { x: Math.max(w - 86 * kf, Math.min(0, xT - 14 * kf)), y: yG - 80 * kf, w: 86 * kf, h: 102 * kf }, api);
      R.pic(ctx, 'fall-tower', { x: xT - 3 * k, y: yG - 22.1 * k, w: 6 * k, h: 23 * k }, api, [0.25926, 0, 0.59259, 0.96739]);
      /* every flash catches both of them at the same height */
      for (i = 0; i * 0.25 <= tc + 1e-6; i++) {
        u = i * 0.25; if (tc - u < 0.03) continue; y = at(0.5 * G0 * u * u); if (vx.value > 0) K.line(ctx, x0 + r, y, x0 + vx.value * u * k - r, y, 'rgba(236,241,247,0.38)', 1);
        R.ball(ctx, x0, y, r, C.a, 0.5); if (vx.value > 0) R.ball(ctx, x0 + vx.value * u * k, y, r, C.you, 0.5);
      }
      y = at(d); var xb = x0 + vx.value * tc * k;
      if (t < TF) {
        if (vx.value > 0) {
          if (vy * sv > 5) { K.line(ctx, xb, y, xb + vx.value * sv, y, 'rgba(255,160,102,0.65)', 1.6); K.line(ctx, xb, y, xb, y + vy * sv, 'rgba(255,160,102,0.65)', 1.6); }
          R.arrow(ctx, xb, y, xb + vx.value * sv, y + vy * sv, C.b, 3.4);
        }
        if (vy * sv > 5) R.arrow(ctx, x0, y, x0, y + vy * sv, C.b, 3.4);
      }
      /* metres from the mast, on the grass */
      for (i = 0; x0 + i * k < w - 12; i += 10) { u = x0 + i * k; K.line(ctx, u, yG + 1, u, yG + 7, 'rgba(236,241,247,0.8)', 1.5); R.word(ctx, String(i), u, yG + 17, C.text, K.NUMS); }
      R.word(ctx, 'מטרים', x0 + 5 * k, yG + 17, C.muted, K.SMALL, true);
      R.ball(ctx, x0, y, r, C.a); R.ball(ctx, xb, y, r, C.you);
      R.word(ctx, tc.toFixed(1) + ' שניות', w / 2, 20, C.text, K.LABEL, true);
      if (t >= TF && vx.value > 0) R.word(ctx, R.lr(f(vx.value * TF) + ' m'), Math.min(xb, w - 26), y - r - 13, C.you, F.num);
      if (vx.value === 0) say('בלי מהירות אופקית שני הכדורים נופלים זה לצד זה ופוגעים בקרקע אחרי <b>' + TF.toFixed(2) + ' ש\'</b>.');
      else say('שני הכדורים פוגעים בקרקע באותו רגע, אחרי <b>' + TF.toFixed(2) + ' ש\'</b>. הכדור שנזרק ב-<b>' + vx.value.toFixed(0) + ' מ\'/ש</b> נוחת <b>' + (vx.value * TF).toFixed(1) +
        ' מ\'</b> מהמגדל. המהירות האופקית שלו לא משתנה בדרך, והאנכית גדלה בדיוק כמו אצל הכדור שנשמט: <b>' + (G0 * TF).toFixed(1) + ' מ\'/ש</b> ברגע הפגיעה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; if (t > TF + 2.2) t = 0; draw(); });
  });

  /* =====================================================================================
     4. A goods lift: what the scale shows while it speeds up, slows down and falls.
     ===================================================================================== */
  Campus.sim('t2-elevator', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.6), M = 80, W = M * G, TOP = M * 14.81, t = 0, v = 0, pos = 0.9, up = 0, cut = 0;
    var a = api.slider({ label: 'תאוצת המעלית', min: -9.81, max: 5, step: 0.01, value: 0, unit: 'מ\'/ש²', digits: 2 });
    api.button('קרעו את הכבל', function () { a.set(-9.81); });
    api.button('עצרו', function () { a.set(0); v = 0; });
    var say = L.say(api); api.note('ערך חיובי: המעלית מאיצה כלפי מעלה. ערך שלילי: כלפי מטה. קיר הפיר מאחור מראה כמה מהר היא נעה. הארגז והמאזניים הם הדמיה, ואורך החצים יחסי לגודל הכוח.');
    api.onState(function (s) { if (s.a != null) { a.set(s.a); v = 0; } });
    S.onPhotos(function () { api.redraw(); });
    /* the place of the lift: a picture of 2.1 by 2.5 metres, seen by the camera of tools/figures3d/lift.py */
    function place() {
      var w = cv.w, h = cv.h, qh = Math.min((h - 62) / 0.812, w * 0.62 / 0.717 / 0.84), y = Math.max(h - 10 - 0.948 * qh, 0), q; if (h > w) y -= (y - (52 - 0.134 * qh)) * 0.4; q = { x: w / 2 - 0.42 * qh, y: y, w: 0.84 * qh, h: qh };
      return { q: q, m: qh / 2.5, cam: S.camera({ x: q.x, y: q.y, w: q.w, h: q.h, eye: [0, -6, 1], at: [0, 0, 1], fov: 26.3, up: [0, 0, 1] }) };
    }
    function side() { var g = place(); return { x: g.q.x + g.q.w * 0.86 + (cv.w - g.q.x - g.q.w * 0.86) * 0.42, y: g.q.y + g.q.h * 0.56, k: g.q.h * 0.26 / G }; }
    var hand = api.grab(cv, [{ color: C.d, at: function () { var g = side(); return [g.x, g.y - a.value * g.k]; }, set: function (x, y) { var g = side(), q = (g.y - y) / g.k; a.set(q < -9.6 ? -9.81 : Math.max(-9.81, Math.min(5, Math.round(q * 10) / 10))); } }], { hint: 'גררו את החץ a למעלה או למטה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = place(), q = g.q, free = a.value <= -9.805, N = free ? 0 : M * (G + a.value), i, n, y; if (L.STILL) up = free ? 1 : 0;      /* with less motion the case floats at once */
      var kw = Math.max(g.m * 5.35 / 7, w / 6.15), P = 3 * kw, W0 = 6.2 * kw;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#17130f'; ctx.fillRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high';
      /* the shaft slides past; when it is fast, the eye sees streaks */
      n = K.clamp(Math.ceil(Math.abs(v) / 60 * kw / 3), 1, 7);
      for (i = 0; i < n; i++) for (y = ((pos + v / 60 * i / n) * kw % P + P) % P - P; y < h; y += P) R.pic(ctx, 'lift-wall', { x: w / 2 - W0 / 2, y: y, w: W0, h: P + 0.6 }, api, null, 1 / (i + 1));
      var sh = ctx.createLinearGradient(0, 0, 0, 64); sh.addColorStop(0, 'rgba(6,7,10,0.88)'); sh.addColorStop(0.6, 'rgba(6,7,10,0.6)'); sh.addColorStop(1, 'rgba(6,7,10,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 0, w, 64);      /* the two meters stand on it */
      /* the cable */
      var hx = w / 2, hy = q.y + 0.142 * q.h, cw = Math.max(2.4, 0.026 * g.m);
      function rope(x0, y0, x1, y1, bend) { ctx.save(); ctx.lineCap = 'butt'; [[cw + 1.6, '#0c0d10'], [cw, '#8f979f'], [cw * 0.35, '#d4dae0']].forEach(function (s) { ctx.lineWidth = s[0]; ctx.strokeStyle = s[1]; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + bend, (y0 + y1) / 2, x1, y1); ctx.stroke(); }); ctx.restore(); }
      if (!free) rope(hx, -4, hx, hy, 0);
      else {
        var fl = Math.sin(t * 7) * 0.05 * g.m; rope(hx, hy, hx + fl, hy - 0.32 * g.m, -fl * 1.5); y = hy - 0.62 * g.m - cut * cut * 0.5 * G * g.m; if (y > 0) rope(hx, -4, hx - fl * 0.6, y, fl);
        for (i = -1; i <= 1; i++) K.line(ctx, hx + fl, hy - 0.32 * g.m, hx + fl + i * cw * 1.4, hy - 0.32 * g.m - cw * 2.2, '#b9c0c7', 1);
      }
      R.pic(ctx, 'lift-cage', q, api, LIFT.cage);
      /* the case: it stands on the plate, and floats when everything falls together */
      var b = g.cam.at([0, -0.25, 0.122]), e = up * (0.10 + 0.03 * Math.sin(t * 1.7)) * g.m;
      ctx.save(); ctx.globalAlpha = 0.62 - 0.4 * up; ctx.filter = 'blur(' + (0.02 * g.m * (1 + up)).toFixed(1) + 'px)'; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(b[0], b[1] + 0.004 * g.m, 0.40 * g.m, 0.028 * g.m, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(b[0], b[1] - e - 0.26 * g.m); ctx.rotate(up * 0.035 * Math.sin(t * 0.9)); ctx.translate(-b[0], -b[1] + 0.26 * g.m); R.pic(ctx, 'lift-case', q, api, LIFT['case']); ctx.restore();
      /* what the scale shows */
      var p0 = g.cam.at([-0.42, 0.482, 1.2475]), p1 = g.cam.at([0.42, 0.482, 1.0125]), fs = (p1[1] - p0[1]) * 0.74;
      ctx.save(); ctx.shadowColor = C.you; ctx.shadowBlur = fs * 0.35; K.text(ctx, f(N) + ' N', (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, C.you, '700 ' + fs.toFixed(1) + 'px "Noto Sans Hebrew", sans-serif', 'center'); ctx.restore();
      /* the two forces on the case, and the acceleration of the lift */
      function pull(x, z, dz, col, s) { var p = g.cam.at([x, -0.25, z]), o = g.cam.at([x, -0.25, z + dz]); if (Math.abs(p[1] - o[1]) < 3) return; R.arrow(ctx, p[0], p[1] - e, o[0], o[1] - e, col, 4.5); R.word(ctx, s, p[0] + (x < 0 ? -1 : 1) * 13, (p[1] + o[1]) / 2 - e, col, F.sym); }
      pull(-0.46, 0.60, -W / TOP * 0.62, C.e, 'W'); pull(0.46, 0.122, N / TOP * 0.62, C.a, 'N');
      var s = side(), al = a.value * s.k; if (Math.abs(al) > 3) { R.arrow(ctx, s.x, s.y, s.x, s.y - al, C.d, 4.5); R.word(ctx, 'a', s.x + 15, s.y - al / 2, C.d, F.sym); } hand.paint(ctx);
      var mw = Math.min(280, (w - 28 - 44) / 2), x = w - 14 - mw; L.meter(ctx, x, 20, mw, 'המשקל', R.lr(f(W) + ' N'), W / TOP, C.e, C); L.meter(ctx, 14, 20, mw, 'המאזניים', R.lr(f(N) + ' N'), N / TOP, C.a, C);
      if (free) L.pill(ctx, 'נפילה חופשית', w - 12, h - 18, C.you, { align: 'right' });
      var ws = '<b>' + f(W) + ' N</b>', ns = '<b>' + f(N) + ' N</b>';
      if (free) say('הכבל נקרע והמעלית בנפילה חופשית. המאזניים מראים <b>0 N</b>, והארגז מרחף בתא. כוח הכבידה עליו לא השתנה: ' + ws + '. הרצפה פשוט נופלת יחד איתו, ואין מה שידחוף אותו. זה חוסר משקל.');
      else if (Math.abs(a.value) < 0.005) say('המעלית עומדת או נעה במהירות קבועה. המאזניים דוחפים את הארגז ב-' + ns + ', בדיוק כגודל המשקל שלו.');
      else if (a.value > 0) say('המעלית מאיצה כלפי מעלה ב-<b>' + a.value.toFixed(2) + ' מ\'/ש²</b>. המאזניים דוחפים את הארגז ב-' + ns + ', יותר מהמשקל שלו. המשקל עצמו לא השתנה: ' + ws + '.');
      else say('המעלית מאיצה כלפי מטה ב-<b>' + (-a.value).toFixed(2) + ' מ\'/ש²</b>. המאזניים דוחפים את הארגז רק ב-' + ns + ', פחות מהמשקל שלו. המשקל עצמו לא השתנה: ' + ws + '.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      var free = a.value <= -9.805, w0 = up; dt = Math.min(dt, 0.05); t += dt; cut = free ? cut + dt : 0; up += ((free ? 1 : 0) - up) * Math.min(1, dt * (free ? 2.2 : 14)); if (up < 0.004) up = 0;
      if (Math.abs(a.value) > 0.004) v = K.clamp(v + a.value * dt, -15, 9);
      pos += v * dt; if (v || free || up !== w0) draw();
    });
  });
  var LIFT = { cage: [0.14167, 0.134, 0.71667, 0.814], 'case': [0.32381, 0.617, 0.35238, 0.211] };      /* where each of them stands in the picture */

  /* =====================================================================================
     5. A stone on a string, on a frozen lake: it is pulled to the middle all the time, and when the string is cut it goes straight on.
     ===================================================================================== */
  Campus.sim('t2-string', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.64), th = 0.6, cut = null, tc = 0, SLOW = 0.4;
    var v = api.slider({ label: 'מהירות', min: 2, max: 5, step: 0.1, value: 4, unit: 'מ\'/ש', digits: 1 });
    var r = api.slider({ label: 'אורך החוט', min: 0.6, max: 1.4, step: 0.05, value: 1, unit: 'מ\'', digits: 2 });
    function doCut() { if (!cut) { cut = { th: th, x: r.value * Math.cos(th), y: r.value * Math.sin(th), ux: -Math.sin(th), uy: Math.cos(th), v: v.value, r: r.value }; tc = L.STILL ? 0.55 / v.value : 0; } }      /* with less motion: half a metre further on */
    api.button('חתכו את החוט', doCut); api.button('חברו מחדש', function () { cut = null; });
    var say = L.say(api); api.note('מבט מלמעלה על אבן של 200 גרם שמחליקה על קרח חלק, קשורה בחוט ליתד. אין חיכוך. האבן מוגדלת, והתנועה מוצגת לאט פי 2.5.');
    api.onState(function (s) { if (s.v != null) v.set(s.v); if (s.r != null) r.set(s.r); if (s.cut === true) doCut(); if (s.cut === false) cut = null; });
    api.keeps(function () { return [cut, tc]; }, function (q) { cut = q[0]; tc = q[1]; }); api.keeps(function () { return th; }, function (q) { th = q; }, true);
    S.onPhotos(function () { api.redraw(); });
    function kk() { return Math.min(cv.w, cv.h) * 0.40 / 1.4; }
    var hand = api.grab(cv, [{ r: 22, off: function () { return !!cut; }, at: function () { var k = kk(); return [cv.w / 2 + r.value * Math.cos(th) * k, cv.h / 2 - r.value * Math.sin(th) * k]; },
      set: function (x, y) { th = Math.atan2(cv.h / 2 - y, x - cv.w / 2); r.set(Math.max(0.6, Math.min(1.4, Math.round(Math.hypot(x - cv.w / 2, y - cv.h / 2) / kk() * 20) / 20))); } }], { hint: 'גררו את האבן פנימה או החוצה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, xc = w / 2, yc = h / 2, k = kk(), z = K.clamp(0.36 * k, 26, 46), A = v.value * v.value / r.value, sx, sy, m = k / 78;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#0d2a33'; ctx.fillRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high'; R.pic(ctx, 'lake-ice', R.cover({ x: 0, y: 0, w: w, h: h }, 1240 / 940), api); ctx.fillStyle = 'rgba(4,14,20,0.16)'; ctx.fillRect(0, 0, w, h);
      function cord(pts) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; [[4.4, 'rgba(3,10,14,0.55)'], [2.2, '#efe3c8']].forEach(function (s) { ctx.lineWidth = s[0]; ctx.strokeStyle = s[1]; ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }); ctx.restore(); }
      function stone(x, y, turn) { var im = S.shot('lake-stone', function () { api.redraw(); }); ctx.save(); ctx.filter = 'blur(3px)'; ctx.fillStyle = 'rgba(0,8,12,0.6)'; ctx.beginPath(); ctx.ellipse(x + z * 0.10, y + z * 0.14, z * 0.46, z * 0.30, -turn, 0, 7); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.rotate(-turn - 1.2); if (im) ctx.drawImage(im, -z / 2, -z / 2 * im.height / im.width, z, z * im.height / im.width); else K.dot(ctx, 0, 0, z * 0.35, C.you); ctx.restore(); }
      function peg() { ctx.save(); ctx.filter = 'blur(2px)'; ctx.fillStyle = 'rgba(0,8,12,0.6)'; ctx.beginPath(); ctx.arc(xc + 2, yc + 3, 7, 0, 7); ctx.fill(); ctx.restore(); var gr = ctx.createRadialGradient(xc - 2, yc - 2.5, 0.5, xc, yc, 6.5); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, '#aeb7bf'); gr.addColorStop(1, '#444c54'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(xc, yc, 6, 0, 7); ctx.fill(); }
      if (!cut) {
        var ux = -Math.sin(th), uy = Math.cos(th), nx = Math.cos(th), ny = Math.sin(th); sx = xc + r.value * nx * k; sy = yc - r.value * ny * k;
        K.ring(ctx, xc, yc, r.value * k, 'rgba(236,241,247,0.5)', 1.4, [4, 6]); cord([[xc, yc], [sx, sy]]); stone(sx, sy, th);
        R.arrow(ctx, sx - nx * z * 0.3, sy + ny * z * 0.3, sx - nx * (z * 0.3 + A * 2.1 * m), sy + ny * (z * 0.3 + A * 2.1 * m), C.d, 4); R.arrow(ctx, sx + ux * z * 0.4, sy - uy * z * 0.4, sx + ux * (z * 0.4 + v.value * 12 * m), sy - uy * (z * 0.4 + v.value * 12 * m), C.b, 4);
        peg();
        R.word(ctx, 'v', sx + ux * (z * 0.4 + v.value * 12 * m + 13), sy - uy * (z * 0.4 + v.value * 12 * m + 13), C.b, F.sym);
        if (A * 2.1 * m > 14) R.word(ctx, 'a', sx - nx * (z * 0.3 + A * 1.05 * m) - ux * 15, sy + ny * (z * 0.3 + A * 1.05 * m) + uy * 15, C.d, F.sym);
        hand.paint(ctx);
        say('האבן נעה ב-<b>' + v.value.toFixed(1) + ' מ\'/ש</b> במעגל שהרדיוס שלו <b>' + r.value.toFixed(2) + ' מ\'</b>. התאוצה שלה פונה אל המרכז וגודלה <b>' + A.toFixed(1) +
          ' מ\'/ש²</b>. כדי לתת אותה, החוט מושך את האבן בכוח של <b>' + (STONE * A).toFixed(1) + ' N</b>.');
      } else {
        var px = cut.x + cut.ux * cut.v * tc, py = cut.y + cut.uy * cut.v * tc, cx0 = xc + cut.x * k, cy0 = yc - cut.y * k, nx0 = Math.cos(cut.th), ny0 = Math.sin(cut.th), i, s, pts = [], tl = []; sx = xc + px * k; sy = yc - py * k;
        K.ring(ctx, xc, yc, cut.r * k, 'rgba(236,241,247,0.5)', 1.4, [4, 6]); K.line(ctx, cx0, cy0, sx, sy, 'rgba(255,209,102,0.75)', 2, [6, 5]);
        /* what is left of the string: one part lies at the peg, a short one follows the stone */
        for (i = 0; i <= 14; i++) { s = i / 14; pts.push([xc + (nx0 * s * cut.r * 0.6 - ny0 * Math.sin(s * 7) * 0.05 * s) * k, yc - (ny0 * s * cut.r * 0.6 + nx0 * Math.sin(s * 7) * 0.05 * s) * k]); }
        for (i = 0; i <= 8; i++) { s = i / 8; tl.push([sx + (-nx0 * s * 0.22 - ny0 * 0.03 * Math.sin(s * 6)) * k, sy + (ny0 * s * 0.22 - nx0 * 0.03 * Math.sin(s * 6)) * k]); }
        cord(pts); cord(tl); peg(); stone(sx, sy, cut.th);
        R.arrow(ctx, sx + cut.ux * z * 0.4, sy - cut.uy * z * 0.4, sx + cut.ux * (z * 0.4 + cut.v * 12 * m), sy - cut.uy * (z * 0.4 + cut.v * 12 * m), C.b, 4);
        say('החוט נחתך, ושום כוח לא פועל עוד על האבן. היא ממשיכה בקו ישר לאורך המשיק, במהירות קבועה של <b>' + cut.v.toFixed(1) + ' מ\'/ש</b>. היא לא נזרקת החוצה מהמרכז, ולא ממשיכה להסתובב.');
        if (Math.abs(sx - xc) > w / 2 + 40 || Math.abs(sy - yc) > h / 2 + 40) { if (tc > 0 && !cut.gone) cut.gone = tc; if (tc - cut.gone > 0.5) cut = null; }
      }
      L.pill(ctx, 'הילוך איטי', w - 12, 18, C.text, { align: 'right' });
    }
    api.onDraw(draw);
    api.loop(function (dt) { dt = Math.min(dt, 0.05) * SLOW; if (cut) tc += dt; else if (!hand.held) th += v.value / r.value * dt; draw(); });      /* the stone waits in the hand that holds it */
  });

  /* =====================================================================================
     6. A spacecraft far from every planet, whose engine pushes all the time with the same force and at the same angle to the velocity. Seen from above,
     so that the angle on the page is the true one. Units: 100 m and 100 s; 25 N on 500 kg give 0.05 m/s^2, so at 90 degrees and 5 m/s the circle is 500 m.
     ===================================================================================== */
  Campus.sim('t2-force-angle', function (host, api) {
    var C = api.colors, F = api.fonts, cv = L.canvas(api, K.narrow() ? 0.92 : 0.6), V0 = 5, A0 = 5, st, trail, hold, big = 1, FAR = 40, size = 0, was;
    function reset() { if (!hand || !hand.held) begin(); }      /* while the hand turns the arrow the spacecraft waits where it is: only so the arrow stays in the hand */
    function begin() { st = { x: 5, y: 0, s: V0, phi: Math.PI / 2 }; trail = [[5, 0]]; hold = 0; big = 1; if (L.STILL) for (var i = 0; i < 45; i++) go(1 / 30); }      /* with less motion: after a part of the way */
    var ang = api.slider({ label: 'זווית הכוח', min: 60, max: 120, step: 1, value: 90, unit: '°', digits: 0, onInput: reset });
    api.button('התחילו מחדש', reset);
    var say = L.say(api);
    api.note('חללית של 500 ק"ג, רחוקה מכל כוכב לכת, במבט מלמעלה. המנועים דוחפים כל הזמן בכוח של 25 ניוטון, ולכן בזווית של 90° היא נעה במעגל ברדיוס של 500 מטר, המעגל המקווקו. החללית מוגדלת, והתנועה מוצגת מהר פי 100.');
    api.onState(function (s) { if (s.ang != null) { ang.set(s.ang); reset(); } });
    S.onPhotos(function () { api.redraw(); });
    /* the page: the middle of the circle, pixels to 100 m (less when the way goes far out), pixels to a metre of the spacecraft */
    function page() { var w = cv.w, h = cv.h, top = cv.low ? 0 : 34, k = Math.min((h - top) * 0.33, w * 0.32) / 5; return { x: w / 2 - (cv.low ? w * 0.08 : 0), y: top + (h - top) / 2, k: k * big, q: K.clamp(Math.min(w, h) * 0.066, 16, 27) }; }
    function dir() { return st.phi + ang.value * Math.PI / 180; }
    function at(p) { return [p.x + st.x * p.k, p.y - st.y * p.k]; }
    var FL = 58, hand = api.grab(cv, [{ color: C.e, r: 22, at: function () { var p = page(), a = at(p), d = dir(), l = p.q * 0.75 + FL; return [a[0] + Math.cos(d) * l, a[1] - Math.sin(d) * l]; }, set: function (x, y) {
      var a = at(page()), d = Math.round((((Math.atan2(a[1] - y, x - a[0]) - st.phi) * 180 / Math.PI) % 360 + 540) % 360 - 180), v = K.clamp(d, 60, 120); if (v !== ang.value) ang.set(v);
    }, off: function () { return hold > 0; }, start: function () { was = ang.value; }, end: function () { if (ang.value !== was) begin(); } }], { hint: 'גררו את החץ F כדי לשנות את הזווית' });
    reset();
    function step(dt) {
      var th = ang.value * Math.PI / 180, n = 8, i, h = dt / n, dphi;
      for (i = 0; i < n; i++) {
        dphi = A0 * Math.sin(th) / st.s * h;
        st.x += st.s * Math.cos(st.phi + dphi / 2) * h; st.y += st.s * Math.sin(st.phi + dphi / 2) * h;
        st.phi += dphi; st.s = Math.max(0.3, st.s + A0 * Math.cos(th) * h);
      }
      trail.push([st.x, st.y]); if (trail.length > 700) trail.shift();
    }
    function draw() {
      if (L.STILL && size !== cv.w * 1e4 + cv.h) { size = cv.w * 1e4 + cv.h; reset(); }      /* how far the page draws back depends on its size */
      var ctx = cv.ctx, w = cv.w, h = cv.h, p = page(), a = at(p), d = dir(), th = ang.value * Math.PI / 180, on = hold <= 0, i, n = trail.length;
      ctx.clearRect(0, 0, w, h); S.stars(ctx, S.orbitCam({ x: 0, y: 0, w: w, h: h, yaw: 200, pitch: 12, dist: 5, fov: 50 }), { a: 0.6 });
      K.ring(ctx, p.x, p.y, 5 * p.k, C.muted, 1.4, [4, 6]);
      ctx.save(); ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.strokeStyle = C.you;
      for (i = Math.max(1, n - 420); i < n; i += 6) { ctx.globalAlpha = 0.12 + 0.75 * (1 - (n - i) / 420); ctx.beginPath(); ctx.moveTo(p.x + trail[i - 1][0] * p.k, p.y - trail[i - 1][1] * p.k); for (var j = i; j < Math.min(n, i + 7); j++) ctx.lineTo(p.x + trail[j][0] * p.k, p.y - trail[j][1] * p.k); ctx.stroke(); }
      ctx.restore();
      /* the spacecraft: its nose points where the force does, and the flames come out behind it */
      var cam = S.camera({ x: 0, y: 0, w: w, h: h, eye: [0, 0, -FAR], at: [0, 0, 0], up: [0, -1, 0], fov: 2 * Math.atan(h / 2 / p.q / FAR) * 180 / Math.PI, fit: w / h, far: 120 }), fire = {}, z = on ? (L.STILL ? 1.5 : 1.4 + 0.2 * Math.sin(st.x * 40 + st.y * 31)) : 0;
      if (on) ['t1', 't2', 't3', 't4'].forEach(function (q) { fire[q] = z; });
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 0, fire: fire }), [(a[0] - w / 2) / p.q, (a[1] - h / 2) / p.q, 0], S.turn([0, 0, 1], -d * 180 / Math.PI)), sun: [-0.5, -0.55, -0.67], shine: 0.5, amb: 0.34, shadow: 0 });
      /* the arrows: the velocity, the force, and the two parts of the force */
      var ux = Math.cos(st.phi), uy = -Math.sin(st.phi), nx = Math.cos(d), ny = -Math.sin(d), r0 = p.q * 0.75, vl = 10 + st.s * 9, bx = a[0] + nx * r0, by = a[1] + ny * r0, ex = bx + nx * FL, ey = by + ny * FL, co = Math.cos(th) * FL, vx = a[0] + ux * p.q * 1.95, vy = a[1] + uy * p.q * 1.95;
      K.arrow(ctx, vx, vy, vx + ux * vl, vy + uy * vl, C.b, 4); K.text(ctx, 'v', vx + ux * (vl + 13), vy + uy * (vl + 13), C.b, F.sym);
      if (on) {
        if (Math.abs(co) > 3) { K.line(ctx, bx, by, ex - ux * co, ey - uy * co, C.a, 2.5, [5, 4]); K.arrow(ctx, ex - ux * co, ey - uy * co, ex, ey, C.c, 4); }
        K.arrow(ctx, bx, by, ex, ey, C.e, 4); K.text(ctx, 'F', ex + nx * 14, ey + ny * 14, C.e, F.sym);
        ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(a[0], a[1], p.q * 1.5, -st.phi, -d, true); ctx.stroke(); ctx.restore();
        var mid = st.phi + th / 2; K.text(ctx, '\u2066' + ang.value + '°\u2069', a[0] + Math.cos(mid) * (p.q * 1.5 + 17), a[1] - Math.sin(mid) * (p.q * 1.5 + 17), C.text, K.LABEL);
      }
      hand.paint(ctx);
      var mw = Math.min(180, w * 0.42); L.meter(ctx, w - 14 - mw, 16, mw, 'גודל המהירות', K.fmt(st.s, 1) + ' מ\'/ש', st.s / 10, C.b, C, 0.5);
      if (ang.value === 90) say('ב-<b>90°</b> הכוח מאונך למהירות בכל רגע. הוא משנה רק את כיוון המהירות: גודלה נשאר <b>' + V0.toFixed(1) + ' מ\'/ש</b>, והחללית נעה במעגל.');
      else if (ang.value < 90) say('ב-<b>' + ang.value.toFixed(0) + '°</b> לכוח יש <span class="c-c">רכיב בכיוון התנועה</span>. הרכיב הזה מגדיל את גודל המהירות, והמעגל נפתח לספירלה. <span class="c-a">הרכיב המאונך</span> ממשיך לסובב את הכיוון.');
      else say('ב-<b>' + ang.value.toFixed(0) + '°</b> לכוח יש <span class="c-c">רכיב נגד כיוון התנועה</span>. הרכיב הזה מקטין את גודל המהירות, והחללית נעה בספירלה פנימה. <span class="c-a">הרכיב המאונך</span> ממשיך לסובב את הכיוון.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      dt = Math.min(dt, 0.05);
      if (hold > 0) { hold -= dt; if (hold <= 0) reset(); }
      else if (dt && !hand.held) go(dt);
      draw();
    });
    function go(dt) {
      step(dt); var p = page(), l = p.q * 1.95 + 10 + st.s * 9 + 22, X = st.x * p.k, Y = -st.y * p.k, ox = Math.cos(st.phi) * l, oy = -Math.sin(st.phi) * l;      /* the page draws back before the spacecraft or the head of v reaches its edge, or the gauge at its top */
      function fits(c, a, o, lo, hi) { var m = p.q * 2, out = a > 0 ? Math.max(m, o) : Math.max(m, -o); return Math.abs(a) < 1 ? 1 : ((a > 0 ? hi - c : c - lo) - out) / Math.abs(a); }
      var e = Math.min(1, fits(p.x, X, ox, 4, cv.w - 4), fits(p.y, Y, oy, cv.low ? 4 : 38, cv.h - 4)); if (e < 1) big = Math.max(0.2, big * Math.max(0.5, e)); if (st.s <= 0.45 || big <= 0.2) hold = 1.2;
    }
  });
})();
