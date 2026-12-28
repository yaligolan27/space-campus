/* Chapter 1, topic 1: Newton's laws and gravity, shown on real bodies. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, R = window.Real, f = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var G0 = 9.80665, BIG_G = 6.6743e-11;      /* m/s^2, standard gravity (shown as 9.81); the constant of gravitation */
  var PUSH_V0 = 4;                           /* m/s, speed of the stone right after the push */

  /* =====================================================================================
     1. Net force: several forces on one body add up as vectors. Drag the arrow heads.
     ===================================================================================== */
  Campus.sim('t1-net-force', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.6), f1 = [40, 0], f2 = [0, 40], f3 = [-30, -20], three = false;
    var tg = api.toggle({ label: 'כוח שלישי', value: false, onChange: function (v) { three = v; } });
    api.button('אזנו את הכוחות', function () { if (three) { f1 = [40, 0]; f2 = [-20, 30]; f3 = [-20, -30]; } else { f2 = [-f1[0], -f1[1]]; } });
    api.button('התחילו מחדש', function () { f1 = [40, 0]; f2 = [0, 40]; f3 = [-30, -20]; });
    var say = L.say(api); api.note('מבט מלמעלה על הלוויין. כל משבצת היא 10 ניוטון. אפשר לגרור את ראשי החצים.');
    api.onState(function (s) { if (s.f1) f1 = s.f1.slice(); if (s.f2) f2 = s.f2.slice(); if (s.f3) f3 = s.f3.slice(); if (s.three != null) tg.set(s.three); });
    api.keeps(function () { return [f1, f2, f3]; }, function (v) { f1 = v[0]; f2 = v[1]; f3 = v[2]; });
    function geom() { return { k: Math.min(cv.w / 190, (cv.w - 68) / 160, cv.h / 124), ox: cv.w / 2, oy: cv.h / 2 }; }      /* 80 newtons, and the name past the head of the arrow */
    function px(v, g) { return [g.ox + v[0] * g.k, g.oy - v[1] * g.k]; }
    function sum() { return [f1[0] + f2[0] + (three ? f3[0] : 0), f1[1] + f2[1] + (three ? f3[1] : 0)]; }
    /* how far to the side each force is drawn, so that forces along one line do not hide each other */
    function aside(i) { var v = [f1, f2, f3][i], s = R.lanes(three ? [f1, f2, f3] : [f1, f2], sum())[i] || 0, l = Math.hypot(v[0], v[1]) || 1; return [s * v[1] / l, s * v[0] / l]; }
    function head(i) { var p = px([f1, f2, f3][i], geom()), q = aside(i); return [p[0] + q[0], p[1] + q[1]]; }
    function put(v, x, y) {
      var g = geom(), mx = Math.floor(cv.w / 2 / g.k / 10) * 10 - 10, my = Math.floor(cv.h / 2 / g.k / 10) * 10 - 10;
      v[0] = K.clamp(Math.round((x - g.ox) / g.k / 5) * 5, -mx, mx); v[1] = K.clamp(Math.round((g.oy - y) / g.k / 5) * 5, -my, my);
    }
    function end(i, col, off) { return { r: 22, color: col, off: off, at: function () { return head(i); }, set: function (x, y) { var q = aside(i); put([f1, f2, f3][i], x - q[0], y - q[1]); } }; }
    var hand = api.grab(cv, [end(0, C.a), end(1, C.b), end(2, C.e, function () { return !three; })], { hint: 'גררו את ראשי החצים' });
    S.onPhotos(function () { api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = geom(), o = [g.ox, g.oy], i, p, r = 26;
      ctx.clearRect(0, 0, w, h); ctx.save(); ctx.globalAlpha = 0.5;
      for (i = -Math.ceil(g.ox / g.k / 10); i <= g.ox / g.k / 10; i++) { p = g.ox + i * 10 * g.k; K.line(ctx, p, 0, p, h, C.line, 1); }
      for (i = -Math.ceil(g.oy / g.k / 10); i <= g.oy / g.k / 10; i++) { p = g.oy - i * 10 * g.k; K.line(ctx, 0, p, w, p, C.line, 1); }
      ctx.restore();
      S.draw(ctx, { cam: R.above(L.all(cv), 13 * g.k), items: S.move(S.sat({ wing: 6 }), [0, 0, 0], S.turn([0, 0, 1], -38)), sun: [-0.45, 0.35, -0.8], shine: 0.5, amb: 0.3 });
      var net = sum(), ln = Math.hypot(net[0], net[1]), even = ln < 0.5;
      var p1 = px(f1, g), p2 = px(f2, g), p3 = px(f3, g), p12 = px([f1[0] + f2[0], f1[1] + f2[1]], g), pn = px(net, g);
      K.arrow(ctx, p1[0], p1[1], p12[0], p12[1], C.b + 'aa', 2, [6, 5]); if (three) K.arrow(ctx, p12[0], p12[1], pn[0], pn[1], C.e + 'aa', 2, [6, 5]);      /* each force moved to the head of the one before it */
      function force(i, col) { var q = aside(i), e = head(i); K.arrow(ctx, o[0] + q[0], o[1] + q[1], e[0], e[1], col, 4); }
      force(0, C.a); force(1, C.b); if (three) force(2, C.e);
      if (even) K.ring(ctx, o[0], o[1], r, C.c, 3.5); else K.arrow(ctx, o[0], o[1], pn[0], pn[1], C.c, 5.5);
      K.dot(ctx, o[0], o[1], 4, C.text);
      /* the name of an arrow stands past its head; where arrows lie side by side it also stands further out than its own arrow */
      function name(s, pt, v, col, q) { var l = Math.hypot(v[0], v[1]); if (l < 1) return; q = q || [0, 0]; K.text(ctx, s, K.clamp(pt[0] + v[0] / l * 19 + q[0] * 0.6, 14, w - 18), K.clamp(pt[1] - v[1] / l * 19 + q[1] * 0.6, 12, h - 12), col, F.sym); }
      name('F₁', head(0), f1, C.a, aside(0)); name('F₂', head(1), f2, C.b, aside(1)); if (three) name('F₃', head(2), f3, C.e, aside(2)); if (!even) name('ΣF', pn, net, C.c);
      hand.paint(ctx);
      say('<span class="c-a">F₁</span>: <b>' + f(Math.hypot(f1[0], f1[1])) + ' N</b> · <span class="c-b">F₂</span>: <b>' + f(Math.hypot(f2[0], f2[1])) + ' N</b>' +
        (three ? ' · <span class="c-e">F₃</span>: <b>' + f(Math.hypot(f3[0], f3[1])) + ' N</b>' : '') + ' · הכוח השקול <span class="c-c">ΣF</span>: <b>' + f(ln) + ' N</b>. ' +
        (even ? 'הכוחות מאוזנים: הלוויין מתנהג כאילו לא פועל עליו שום כוח.' : 'הלוויין יאיץ בכיוון של החץ הירוק, כאילו פעל עליו רק הכוח הזה.'));
    });
  });

  /* =====================================================================================
     2. The first law: one push, less and less friction. With none, the stone never stops.
     ===================================================================================== */
  Campus.sim('t1-inertia', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.62), t = 0, hold = 0, TT = 15, MARK = '#24506f', N = 90;
    function again() { t = 0; hold = 0; }
    var mu = api.slider({ label: 'מקדם החיכוך', min: 0, max: 0.3, step: 0.01, value: 0.1, digits: 2, onInput: again });
    api.button('דחפו שוב', again); var say = L.say(api);
    api.note('הדחיפה זהה בכל פעם: האבן יוצאת ב-4 מ\'/ש. המצלמה נוסעת יחד עם האבן, והקווים על הקרח מסמנים כל מטר. בלי התנגדות אוויר.');
    api.onState(function (s) { if (s.mu != null) mu.set(s.mu); });
    function at(T) { var a = mu.value * G0, ts = a > 0 ? PUSH_V0 / a : 1e9, u = Math.min(T, ts); return { a: a, ts: ts, x: PUSH_V0 * u - 0.5 * a * u * u, v: Math.max(0, PUSH_V0 - a * u) }; }
    function draw() {
      var ctx = cv.ctx, P = R.split(cv, 0.55, 0.56), A = P[0], B = P[1], s = at(t), d = s.a > 0 ? PUSH_V0 * PUSH_V0 / (2 * s.a) : null, sm = P[2];
      ctx.clearRect(0, 0, cv.w, cv.h); if (!sm) A = { x: 0, y: 0, w: A.w - 8, h: A.h };
      R.inside(ctx, A, function () {
        var i = R.ice(A), cam = i.cam, k, x, p, al, u = mu.value / 0.3, vl = 0.2;
        while (vl > 0.06 && cam.at([0.2 + PUSH_V0 * vl, 0, 0.055])[0] > A.x + A.w - 26) vl -= 0.01;      /* the longest arrow of the speed ends inside the picture */
        ctx.fillStyle = '#8fa9b8'; ctx.fillRect(A.x, A.y, A.w, A.h); R.pic(ctx, 'rink', i.q, api); if (u > 0) R.pic(ctx, 'rink-snow', i.q, api, null, u);
        /* scratches in the ice, so that the eye sees the ground pass by */
        for (k = 0; k < N; k++) { x = ((L.rnd(k, 1) * 9 - s.x) % 9 + 9) % 9 - 1.6; var y = L.rnd(k, 2) * 3.6 - 1.4, l = 0.05 + 0.13 * L.rnd(k, 3), g = L.rnd(k, 4) * 6.3; S.path(ctx, cam, [[x, y, 0], [x + l * Math.cos(g), y + l * Math.sin(g), 0]], L.rnd(k, 5) > 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(40,80,110,0.28)', 1.2); }
        [-0.72, 0.72].forEach(function (y) { S.path(ctx, cam, [[-1.6, y, 0], [9, y, 0]], 'rgba(36,80,111,0.55)', 2); });
        for (k = Math.max(0, Math.ceil(s.x - 1.3)); k <= s.x + 6.5; k++) {
          x = k - s.x; S.path(ctx, cam, [[x, -0.72, 0], [x, 0.72, 0]], 'rgba(36,80,111,0.5)', k % 5 ? 1.5 : 3); p = cam.at([x, 0.86, 0]);
          /* the number of a metre fades in and out before it meets the edge of the picture */
          al = p ? K.clamp(Math.min(p[0] - A.x - 14, A.x + A.w - 14 - p[0], p[1] - A.y - 12, A.y + A.h - 12 - p[1]) / 14, 0, 1) : 0;
          if (al > 0.05) { ctx.save(); ctx.globalAlpha = al; K.text(ctx, String(k), p[0], p[1], MARK, '700 ' + K.clamp(34 / p[2], 9, 17).toFixed(1) + 'px "Noto Sans Hebrew", sans-serif'); ctx.restore(); }
        }
        if (d != null && d - s.x < 7) S.path(ctx, cam, [[d - s.x + 0.15, -0.72, 0], [d - s.x + 0.15, 0.72, 0]], '#c2410c', 3.5, [9, 6]);
        /* the shadow and the stone stand still in the picture: the ice moves under them */
        R.pic(ctx, 'rink-stone', i.q, api, R.STONE);
        if (s.v > 0.03) { p = S.arrow(ctx, cam, [0.17, 0, 0.055], [0.2 + s.v * vl, 0, 0.055], '#c2410c', 5); if (p) K.text(ctx, 'v', p[0] + 13, p[1] - 6, '#9a3412', F.sym); if (mu.value > 0) S.arrow(ctx, cam, [-0.16, -0.02, 0.02], [-0.2 - mu.value / 0.3 * 0.5, -0.02, 0.02], '#6d28d9', 5); }
      });
      /* speed against time */
      var gr = L.graph(ctx, B, { x: [0, TT], y: [0, 4.6], xt: [0, 5, 10, 15], yt: [0, 2, 4], xn: 'זמן (שניות)', yn: 'מהירות (מ\'/ש)' }, C), te = Math.min(TT, s.ts), pts = [[gr.X(0), gr.Y(PUSH_V0)], [gr.X(te), gr.Y(Math.max(0, PUSH_V0 - s.a * te))]];
      if (s.ts < TT) pts.push([gr.x1, gr.Y(0)]); L.curve(ctx, pts, C.b, 3.5); var tc = Math.min(t, TT); K.dot(ctx, gr.X(tc), gr.Y(at(tc).v), 6.5, C.you);
      say(mu.value === 0 ? 'בלי חיכוך אין שום כוח אופקי על האבן. המהירות נשארת <b>4.0 מ\'/ש</b>, הקו בגרף אופקי, והאבן לא נעצרת.' : 'מקדם חיכוך <b>' + mu.value.toFixed(2) + '</b>: <span class="c-e">החיכוך</span> מאט את האבן ב-<b>' + s.a.toFixed(2) + ' מ\'/ש²</b>. היא נעצרת אחרי <b>' + f(d, 1) + ' מ\'</b>, בתוך <b>' + f(s.ts, 1) + ' שניות</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { var s = at(t); if (t >= s.ts) { hold += dt; if (hold > 2.2) again(); } else t += dt; draw(); });
  });

  /* =====================================================================================
     3. The second law: force, mass and the slope of the speed line.
     ===================================================================================== */
  Campus.sim('t1-fma', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.62);
    var force = api.slider({ label: 'כוח המנוע', min: 0, max: 100, step: 1, value: 50, unit: 'N', digits: 0 }), mass = api.slider({ label: 'מסת החללית', min: 200, max: 1000, step: 10, value: 500, unit: 'ק"ג', digits: 0 });
    var say = L.say(api); api.note('הכוח קבוע והמסה קבועה. בלי כבידה ובלי חיכוך: רק המנוע פועל על החללית.');
    api.onState(function (s) { if (s.f != null) force.set(s.f); if (s.m != null) mass.set(s.m); });
    function size() { return Math.pow(mass.value / 500, 1 / 3); }
    function place() { var P = R.split(cv, 0.52, 0.47), A = P[0]; return { A: A, B: P[1], cam: S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: 118, pitch: 24, dist: 13, fov: 24, at: [0.75, 0, -0.1] }) }; }
    /* the flame is the handle: pulling it out asks for more force */
    function tip(p, u) { return p.cam.at([-(0.62 + 0.95 * u) * size(), 0, 0]); }
    var hand = api.grab(cv, [{ color: C.b, at: function () { return tip(place(), force.value / 100); }, set: function (x, y) { var p = place(), a = tip(p, 0), b = tip(p, 1), dx = b[0] - a[0], dy = b[1] - a[1]; force.set(Math.round(K.clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1) * 100)); } }], { hint: 'גררו את הלהבה כדי לשנות את הכוח' });
    S.onPhotos(function () { api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, p = place(), A = p.A, cam = p.cam, u = force.value / 100, a = force.value / mass.value, k = size(), z = 0.95 * k + 0.35, fr = {}, q;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.7 });
      if (u > 0) ['t1', 't2', 't3', 't4'].forEach(function (n) { fr[n] = 0.25 + 1.05 * u; });
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 28, fire: fr }), [0, 0, 0], [1, 0, 0, 0], k), sun: [0.2, 0.62, -0.75], shine: 0.5, amb: 0.22 });
      if (u > 0) {
        q = S.arrow(ctx, cam, [0.62 * k, 0, 0], [0.62 * k + 0.35 + 2.4 * u, 0, 0], C.e, 5); if (q) K.text(ctx, 'F', q[0] + 14, q[1], C.e, F.sym);
        q = S.arrow(ctx, cam, [-0.5 * k, 0, -z], [-0.5 * k + 0.3 + a * 5.2, 0, -z], C.d, 5); if (q) K.text(ctx, 'a', q[0] + 13, q[1] - 1, C.d, F.sym);
      }
      hand.paint(ctx);
      /* speed against time over one minute */
      var gr = L.graph(ctx, p.B, { x: [0, 60], y: [0, 12], xt: [0, 20, 40, 60], yt: [0, 4, 8, 12], xn: 'זמן (שניות)', yn: 'מהירות (מ\'/ש)' }, C), te = a * 60 > 12 ? 12 / a : 60;
      L.curve(ctx, [[gr.X(0), gr.Y(0)], [gr.X(te), gr.Y(a * te)]], C.b, 3.5); K.dot(ctx, gr.X(te), gr.Y(a * te), 5.5, C.you);
      say(force.value === 0 ? 'בלי כוח אין תאוצה: המהירות לא משתנה, והקו אופקי. זה החוק הראשון, כמקרה פרטי של השני.' : 'כוח של <b>' + f(force.value) + ' N</b> על מסה של <b>' + f(mass.value) + ' ק"ג</b>: התאוצה <span class="c-d">a = F/m</span> היא <b>' + a.toFixed(3) + ' מ\'/ש²</b>. אחרי דקה החללית נעה ב-<b>' + f(a * 60, 1) + ' מ\'/ש</b>, שהם <b>' + f(a * 60 * 3.6) + ' קמ"ש</b>.');
    });
  });

  /* =====================================================================================
     4. The law of gravitation: two satellites, their masses and the distance between them.
     ===================================================================================== */
  Campus.sim('t1-inverse-square', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.46);
    var m1 = api.slider({ label: 'מסה 1', min: 1, max: 3, step: 0.5, value: 1, unit: 'טון', digits: 1 }), m2 = api.slider({ label: 'מסה 2', min: 1, max: 3, step: 0.5, value: 1, unit: 'טון', digits: 1 });
    var d = api.slider({ label: 'מרחק', min: 10, max: 30, step: 1, value: 10, unit: 'מ\'', digits: 0 }), say = L.say(api);
    api.note('אורך החצים יחסי לגודל הכוח. המרחק נמדד בין מרכזי הלוויינים.');
    api.onState(function (s) { if (s.m1 != null) m1.set(s.m1); if (s.m2 != null) m2.set(s.m2); if (s.d != null) d.set(s.d); });
    /* metres to pixels: at the greatest distance both satellites still stand inside the figure */
    function kk() { return (cv.w - 24) / 38; }
    function spread(x, side) { d.set(K.clamp(Math.round(2 * side * (x - cv.w / 2) / kk()), 10, 30)); }
    function end(side, col) { return { r: 26, color: col, at: function () { return [cv.w / 2 + side * d.value * kk() / 2, cv.h * 0.48]; }, set: function (x) { spread(x, side); } }; }
    var hand = api.grab(cv, [end(-1, C.a), end(1, C.you)], { hint: 'גררו לוויין כדי לשנות את המרחק' });
    S.onPhotos(function () { api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.48, k = kk(), xa = w / 2 - d.value * k / 2, xb = w / 2 + d.value * k / 2, F0 = BIG_G * 1e6 / 100, fo = BIG_G * m1.value * m2.value * 1e6 / (d.value * d.value), Lf = fo / F0 * w * 0.055;
      var sa = 1.6 * Math.pow(m1.value, 1 / 3), sb = 1.6 * Math.pow(m2.value, 1 / 3), D = 60, cam = S.orbitCam({ x: 0, y: y - h / 2, w: w, h: h, yaw: 90, pitch: 14, dist: D, fov: 2 * Math.atan(Math.min(w, h) / 2 / k / D) / L.D });
      ctx.clearRect(0, 0, w, h); S.stars(ctx, cam, { a: 0.7 });
      function sat(x, s, turn, wing) { return S.move(S.sat({ wing: wing }), [x, 0, 0], S.turn([0, 0, 1], turn), s); }
      S.draw(ctx, { cam: cam, items: sat(-d.value / 2, sa, 62, -50).concat(sat(d.value / 2, sb, -118, 50)), sun: [0.25, 0.7, -0.6], shine: 0.5, amb: 0.22, shadow: 0 });
      var ha = 1.15 * sa * k, hb = 1.15 * sb * k;
      K.line(ctx, xa, y, xb, y, C.line, 1.5, [4, 5]);
      hand.paint(ctx);
      K.arrow(ctx, xa, y - ha - 12, xa + Lf, y - ha - 12, C.e, 5); K.text(ctx, 'F', xa - 13, y - ha - 13, C.e, F.sym);
      K.arrow(ctx, xb, y - hb - 12, xb - Lf, y - hb - 12, C.e, 5); K.text(ctx, 'F', xb + 13, y - hb - 13, C.e, F.sym);
      var yd = Math.min(h - 24, y + Math.max(ha, hb) + 26); K.line(ctx, xa, yd - 6, xa, yd + 6, C.muted, 1.5); K.line(ctx, xb, yd - 6, xb, yd + 6, C.muted, 1.5); K.line(ctx, xa, yd, xb, yd, C.muted, 1.5);
      K.text(ctx, d.value.toFixed(0) + ' מטר', (xa + xb) / 2, yd + 13, C.text, K.LABEL, 'center', true);
      var ratio = fo / F0, rs = ratio >= 0.995 ? 'פי ' + f(ratio, ratio % 1 < 0.005 || ratio % 1 > 0.995 ? 0 : 2) : f(ratio * 100, ratio < 0.1 ? 1 : 0) + '%';
      say('כל לוויין מושך את האחר בכוח של <b>' + (fo * 1e6).toFixed(2) + ' מיליוניות ניוטון</b>. שני החצים שווים תמיד, גם כשהמסות שונות. ' + (Math.abs(ratio - 1) < 0.005 ? 'זו נקודת ההתחלה: טון, טון ו-10 מטרים.' : 'זה <b>' + rs + '</b> מהכוח בנקודת ההתחלה (טון, טון ו-10 מטרים).'));
    });
  });

  /* =====================================================================================
     5. The third law: an astronaut pushes a bag, the bag pushes back.
     ===================================================================================== */
  Campus.sim('t1-recoil', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.56), t = 0, hold = 0, MA = 200, PUSH = 200, TP = 0.5, WAIT = 0.9, SLOW = 0.22;      /* kg, N, s, s; the push is shown slowly */
    var WIDE = 10, WALL = 1.2, XA = 4.2, BIG = 1.7;      /* metres across the picture; the wall of the station; the astronaut; the bodies are drawn larger */
    function again() { t = L.STILL ? WAIT + TP - 1e-4 : 0; hold = 0; }      /* with less motion: the last moment of the push, with both forces and both speeds */
    var mb = api.slider({ label: 'מסת התיק', min: 10, max: 200, step: 5, value: 20, unit: 'ק"ג', digits: 0, onInput: again });
    api.button('דחפו שוב', again); var say = L.say(api); again();
    api.note('הדחיפה מוצגת בהילוך איטי, והגופים מוגדלים. המספרים להמחשה: אסטרונאוט עם חליפה 200 ק"ג, דחיפה של 200 ניוטון במשך חצי שנייה. בצילומים: חליפת חלל ריקה ששוחררה מתחנת החלל ב-2006, ותיק כלים שנשמט ליד התחנה ב-2008.');
    api.onState(function (s) { if (s.m != null) mb.set(s.m); });
    /* the way and the speed of a body of m kilograms that is pushed for half a second and then coasts */
    function go(m) { var a = PUSH / m, u = K.clamp(t - WAIT, 0, TP); return { x: 0.5 * a * u * u + a * TP * Math.max(0, t - WAIT - TP), v: a * u }; }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k = w / WIDE, sm = w < 560, top = sm ? 58 : 64, y = top + (h - top) * 0.42, A = go(MA), B = go(mb.value), im, e = Math.max(w, h * 1.5);
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#01040c'; ctx.fillRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high';
      R.pic(ctx, 'drift-earth', { x: w - e, y: h - e * 0.171, w: e, h: e * 0.238 }, api);
      im = h * 262 / 870; R.pic(ctx, 'drift-wall', { x: WALL * k - im * 0.985, y: 0, w: im, h: h }, api);
      /* the astronaut, whose hands are at the right edge of the picture, and the bag that touches them until the push is over */
      var ha = 1.6 * BIG * k, wa = ha * 152 / 313, wb = 0.29 * Math.pow(mb.value, 1 / 3) * BIG * k * 0.62, hb = wb * 185 / 266, xa = Math.max(WALL * k + wa / 2 + 2, (XA - A.x) * k), home = xa <= WALL * k + wa / 2 + 2, xb = XA * k + wa / 2 + wb * 0.46 + B.x * k, yh = y - ha * 0.09;
      R.pic(ctx, 'drift-suit', { x: xa - wa / 2, y: y - ha / 2, w: wa, h: ha }, api); if (xb < w + wb) R.pic(ctx, 'drift-bag', { x: xb - wb / 2, y: yh - hb / 2, w: wb, h: hb }, api);
      var on = t > WAIT && t < WAIT + TP, l = Math.min(1.25 * k, 90);
      if (on) {
        R.arrow(ctx, xa - wa * 0.42, yh, Math.max(18, xa - wa * 0.42 - l), yh, C.e, 5); R.arrow(ctx, xb + wb * 0.42, yh, xb + wb * 0.42 + l, yh, C.e, 5);
        R.word(ctx, '−F', Math.max(24, xa - wa * 0.42 - l) + 4, yh - 19, C.e, F.sym); R.word(ctx, 'F', xb + wb * 0.42 + l - 4, yh - 19, C.e, F.sym);
        L.pill(ctx, L.STILL ? 'סוף הדחיפה' : 'הדחיפה, בהילוך איטי', (xa + xb) / 2, y - ha / 2 - 15, C.text, { 'in': { x: WALL * k, y: top - 8, w: w - WALL * k, h: h } });
      } else if (t >= WAIT + TP) {
        if (!home) R.arrow(ctx, xa - wa * 0.45, yh, xa - wa * 0.45 - Math.max(13, A.v * k * 0.22), yh, C.b, 4); if (xb < w) R.arrow(ctx, xb + wb * 0.45, yh, xb + wb * 0.45 + Math.max(13, Math.min(B.v, 12) * k * 0.22), yh, C.b, 4);
      }
      R.word(ctx, MA + ' ק"ג', xa, y + ha / 2 + 13, C.text, K.SMALL, true); if (xb < w - 20) R.word(ctx, f(mb.value) + ' ק"ג', Math.max(xb, xa + wa / 2 + 32), yh + hb / 2 + 15, C.text, K.SMALL, true);
      /* both speeds, each above its body */
      var x0 = WALL * k + 16, g = 20, cw = Math.min(290, (w - 14 - x0 - g) / 2);
      L.meter(ctx, x0, 20, cw, sm ? 'האסטרונאוט' : 'מהירות האסטרונאוט', f(A.v, 1) + ' מ\'/ש', A.v / 20, C.b, C); L.meter(ctx, w - 14 - cw, 20, cw, sm ? 'התיק' : 'מהירות התיק', f(B.v, 1) + ' מ\'/ש', B.v / 20, C.b, C);
      say('האסטרונאוט דוחף את התיק בכוח של <b>' + PUSH + ' N</b>, והתיק דוחף אותו בחזרה באותו כוח בדיוק. התיק (<b>' + f(mb.value) + ' ק"ג</b>) מאיץ ב-<b>' + f(PUSH / mb.value, 1) + ' מ\'/ש²</b> ויוצא ב-<b>' + f(PUSH * TP / mb.value, 2) + ' מ\'/ש</b>. האסטרונאוט (<b>' + MA + ' ק"ג</b>) מאיץ ב-<b>' + f(PUSH / MA, 1) + ' מ\'/ש²</b> ונע אל התחנה ב-<b>' + f(PUSH * TP / MA, 2) + ' מ\'/ש</b>.');
      return home;
    }
    api.onDraw(draw);
    api.loop(function (dt) { if (draw()) { hold += dt; if (hold > 1.8) again(); } else t += t > WAIT && t < WAIT + TP ? dt * SLOW : dt; });
  });

  /* =====================================================================================
     6. Mass and weight: one case of 80 kg on one scale, in four places.
     ===================================================================================== */
  Campus.sim('t1-weight', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.6), CASE = 80, GM = 12, PLACES = [['earth', 9.81, 'כדור הארץ'], ['moon', 1.62, 'הירח'], ['mars', 3.73, 'מאדים']];
    var g = api.slider({ label: 'תאוצת הכובד', min: 0, max: GM, step: 0.01, value: 9.81, unit: 'מ\'/ש²', digits: 2 });
    [1, 2, 0].forEach(function (i) { api.button(PLACES[i][2], function () { g.set(PLACES[i][1]); }); });
    var say = L.say(api); api.note('הארגז והמשקל הם הדמיה, והנוף שמאחוריהם הוא צילום אמיתי: הרים בדרום אפריקה, הר הדלי בצילום של אפולו 15 (1971), ומאדים בצילום של הרובר Spirit (2005). W הוא המשקל, ו-N הוא הכוח שבו המאזניים דוחפים את הארגז למעלה. אורך החצים יחסי לגודל הכוח.');
    api.onState(function (s) { if (s.g != null) g.set(s.g); });
    S.onPhotos(function () { api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, i = R.scale({ x: 0, y: 0, w: w, h: h }), q = i.q, cam = i.cam, N = CASE * g.value, l = N / CASE / GM * 0.4, here = null, a;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#101b2b'; ctx.fillRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high'; R.pic(ctx, 'weigh-lab', q, api);
      /* each place comes into view as the acceleration gets near its own value */
      PLACES.forEach(function (p) { a = K.clamp((0.25 - Math.abs(g.value - p[1])) / 0.2, 0, 1); if (a > 0) R.pic(ctx, 'weigh-' + p[0], q, api, null, a); if (Math.abs(g.value - p[1]) < 0.02) here = p[2]; });
      var sh = ctx.createLinearGradient(0, 0, 0, 104); sh.addColorStop(0, 'rgba(4,8,16,0.86)'); sh.addColorStop(0.55, 'rgba(4,8,16,0.6)'); sh.addColorStop(1, 'rgba(4,8,16,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 0, w, 104);
      /* what the scale shows is the force that it feels */
      var d = R.GLASS, fs = d[3] * q.h * 0.62; ctx.save(); ctx.shadowColor = C.you; ctx.shadowBlur = fs * 0.35; K.text(ctx, f(N) + ' N', q.x + (d[0] + d[2] / 2) * q.w, q.y + (d[1] + d[3] / 2) * q.h, C.you, '700 ' + fs.toFixed(1) + 'px "Noto Sans Hebrew", sans-serif', 'center'); ctx.restore();
      function pull(x, z, dz, col, s) { var p = cam.at([x, -0.25, z]), e = cam.at([x, -0.25, z + dz]); if (Math.abs(p[1] - e[1]) < 3) return; R.arrow(ctx, p[0], p[1], e[0], e[1], col, 5); R.word(ctx, s, p[0], Math.min(p[1], e[1]) - 14, col, F.sym); }
      pull(-0.47, 0.46, -l, C.e, 'W'); pull(0.47, 0.11, l, C.a, 'N');
      var cw = Math.min(280, (w - 28 - 22) / 2), x = w - 14 - cw; L.meter(ctx, x, 20, cw, 'מסה', CASE + ' ק"ג', CASE / 120, C.text, C); L.meter(ctx, x - 22 - cw, 20, cw, 'משקל', R.lr(f(N) + ' N'), N / CASE / GM, C.e, C);
      if (here) L.pill(ctx, here, w - 12, h - 18, C.text, { align: 'right' });
      if (g.value === 0) say('בלי כבידה המשקל הוא <b>0 N</b>, והמאזניים לא מראים דבר. המסה עדיין <b>80 ק"ג</b>: כדי להאיץ את הארגז הזה ב-1 מ\'/ש² עדיין צריך לדחוף אותו ב-80 ניוטון.');
      else say((here ? 'על ' + here + ', ' : '') + 'תאוצת כובד של <b>' + g.value.toFixed(2) + ' מ\'/ש²</b>: המסה נשארת <b>80 ק"ג</b>, והמשקל <span class="c-e">W = mg</span> הוא <b>' + f(N) + ' N</b>. מאזני אמבטיה היו מציגים כאן <b>' + f(N / 9.81, 1) + '</b> "קילו", כי הם מודדים כוח ומניחים שהם על כדור הארץ.');
    });
  });

  /* =====================================================================================
     7. A hammer and a feather fall five metres, with air and without it.
     ===================================================================================== */
  Campus.sim('t1-drop', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.66), t = 0, vac = false, H = 5, VT = 1;      /* metres; m/s, the steady speed of the feather in air (an estimate) */
    var TH = Math.sqrt(2 * H / G0), TF = (H + VT * VT / G0 * Math.LN2) / VT;      /* 1.01 s for the hammer, 5.07 s for the feather in air */
    var tg = api.toggle({ label: 'בלי אוויר', value: false, onChange: function (v) { vac = v; again(); } }); api.button('שחררו שוב', again); var say = L.say(api);
    function again() { t = L.STILL ? (vac ? TH : TF) + 0.4 : 0; }      /* with less motion: both on the ground, and where they stood on the way */
    again();
    api.note('הפטיש והנוצה מוגדלים. מאחוריהם צילום של תא הוואקום הגדול של נאס"א באוהיו, שממנו אפשר לשאוב את האוויר. סימון כל 0.2 שניות. התנגדות האוויר על הפטיש זניחה ולא מחושבת. לנוצה נקבעה מהירות סופית של 1 מ\'/ש, הערכה לצורך ההמחשה.');
    api.onState(function (s) { if (s.vac != null) tg.set(!!s.vac); });
    function free(u) { return Math.min(H, 0.5 * G0 * u * u); }
    function slow(u) { return vac ? free(u) : Math.min(H, VT * VT / G0 * Math.log(Math.cosh(G0 * u / VT))); }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sm = w < 560, s = K.clamp(Math.min(w * 0.2, h * 0.23), 46, 120), yG = h - (sm ? 26 : 34), y0 = 40 + s, k = (yG - y0) / H, xh = w * 0.42, xf = w * 0.74, rx = sm ? 34 : 54, end = vac ? TH : TF, i, y, a, u;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#0d1118'; ctx.fillRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high'; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, yG); ctx.clip(); R.pic(ctx, 'chamber', R.cover({ x: 0, y: 0, w: w, h: yG }, 778 / 722, 0.3, 0.6), api); ctx.fillStyle = 'rgba(6,9,15,0.42)'; ctx.fillRect(0, 0, w, yG); ctx.restore();
      var sh = ctx.createLinearGradient(0, yG, 0, h); sh.addColorStop(0, '#2a3038'); sh.addColorStop(1, '#0a0d12'); ctx.fillStyle = sh; ctx.fillRect(0, yG, w, h - yG + 2); K.line(ctx, 0, yG, w, yG, 'rgba(214,226,238,0.55)', 1.5);
      /* the ruler */
      K.line(ctx, rx, y0, rx, yG, C.muted, 1.5); for (i = 0; i <= H; i++) { y = yG - i * k; K.line(ctx, rx - 6, y, rx + (i ? 0 : 0), y, C.muted, 1.5); R.word(ctx, String(i), rx - 16, y, C.text, K.NUMS); } R.word(ctx, 'מטרים', rx - 20, y0 - 18, C.muted, K.SMALL, true, 'left');
      /* a body: its lowest point stands at the height that it has reached */
      function hammer(y, al, lie) { var hh = s, ww = hh * 339 / 589; ctx.save(); ctx.translate(xh, y); if (lie) ctx.rotate(-1.13 * lie); R.pic(ctx, 'drop-hammer', { x: -ww * 0.93, y: -hh, w: ww, h: hh }, api, null, al); ctx.restore(); }
      function feather(y, al, x, turn) { var ww = s * 1.15, hh = ww * 156 / 760; ctx.save(); ctx.translate(x, y - hh / 2); ctx.rotate(turn || 0); R.pic(ctx, 'drop-feather', { x: -ww / 2, y: -hh / 2, w: ww, h: hh }, api, null, al); ctx.restore(); }
      function sway(u) { return vac || u >= TF ? 0 : Math.sin(u * 3.4) * Math.min(1, u * 1.6) * Math.min(1, (TF - u) * 2.5); }
      /* where they stood every 0.2 s, as in a photograph with a flashing light */
      for (i = 0; i * 0.2 < Math.min(t, end) - 0.02; i++) {
        u = i * 0.2; if (u < TH) { hammer(y0 + free(u) * k, 0.32); K.dot(ctx, xh + s * 0.16, y0 + free(u) * k, 2.6, C.text); }
        if (vac) feather(y0 + slow(u) * k, 0.22, xf, 0); K.dot(ctx, xf + s * 0.72, y0 + slow(u) * k, 2.6, C.text);
      }
      var yh = y0 + free(t) * k, yf = y0 + slow(t) * k, q = sway(t), dx = q * s * 0.16; hammer(yh, 1, K.clamp((t - TH) / 0.32, 0, 1) * K.clamp((t - TH) / 0.32, 0, 1)); feather(yf, 1, xf + dx, q * 0.2);
      /* the acceleration of each of them now */
      var L1 = s * 0.7, aH = t < TH ? 1 : 0, aF = vac ? aH : t < TF ? 1 / Math.pow(Math.cosh(Math.min(20, G0 * t / VT)), 2) : 0;
      if (aH) { R.arrow(ctx, xh - s * 0.78, yh - s, xh - s * 0.78, yh - s + L1, C.d, 4); R.word(ctx, 'a', xh - s * 0.78 - 14, yh - s + L1 * 0.55, C.d, F.sym); }
      if (aF * L1 > 4) { R.arrow(ctx, xf - s * 0.78, yf - s * 0.45, xf - s * 0.78, yf - s * 0.45 + L1 * aF, C.d, 4); if (aF > 0.4) R.word(ctx, 'a', xf - s * 0.78 - 14, yf - s * 0.45 + L1 * 0.5, C.d, F.sym); }
      if (t >= TH) R.word(ctx, TH.toFixed(1) + ' שניות', xh - s * 0.3, yG + (h - yG) / 2, C.text, K.LABEL, true); if (t >= end) R.word(ctx, end.toFixed(1) + ' שניות', xf, yG + (h - yG) / 2, C.text, K.LABEL, true);
      L.pill(ctx, vac ? 'בלי אוויר' : 'עם אוויר', w - 12, 20, vac ? C.c : C.text, { align: 'right' }); R.word(ctx, Math.min(t, end).toFixed(1) + ' שניות', sm ? w * 0.44 : w * 0.5, 20, C.text, K.LABEL, true);
      if (vac) say('בלי אוויר הפטיש והנוצה נופלים צמודים ופוגעים בקרקע באותו רגע: אחרי <b>' + TH.toFixed(2) + ' ש\'</b>, במהירות <b>' + (G0 * TH).toFixed(1) + ' מ\'/ש</b>. התאוצה של שניהם זהה לאורך כל הדרך: <b>9.81 מ\'/ש²</b>.');
      else say('עם אוויר הפטיש פוגע בקרקע אחרי <b>' + TH.toFixed(2) + ' ש\'</b>. הנוצה מפסיקה להאיץ כמעט מיד, צונחת במהירות קבועה ומגיעה רק אחרי <b>' + TF.toFixed(1) + ' ש\'</b>. מה שמעכב אותה הוא האוויר, לא המסה הקטנה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; if (t > (vac ? TH : TF) + 1.8) t = 0; draw(); });
  });
})();
