/* Space engineering, chapter 6, topic 3: to hear a whisper. The noise of everything warm, points that shake, why slow is loud, and a code
   that finds the mistake by itself.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-link.js (Link) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link, D = L.D;

  /* =====================================================================================
     1. Everything warm sends radio: what a dish hears as it comes down to the horizon.
     ===================================================================================== */
  var OWN = { room: 290, good: 100, cold: 15 };
  Campus.sim('t3-noise', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), el = 40, own = 'good', t = 0, sun = false;
    var s = api.slider({ label: 'גובה מעל האופק', min: 0, max: 90, step: 1, value: 40, digits: 0, unit: '°', onInput: function (v) { el = v; } });
    var c = api.choice({ label: 'המקלט', options: [{ value: 'room', label: 'פשוט' }, { value: 'good', label: 'רגיש' }, { value: 'cold', label: 'מקורר בהליום' }], value: 'good', onChange: function (v) { own = v; } });
    var u = api.toggle({ label: 'השמש מאחורי הלוויין', value: false, onChange: function (v) { sun = v; } });
    var say = L.say(api), view = N.site(api, cv, { yaw: -74, pitch: -6, dist: 9.2, fov: 46, at: [0.9, 0, 2.9], upz: 1, min: -8, max: 34 });
    api.note('האות בציור קבוע, וחזק כמו הרעש של 100 מעלות קלווין. במציאות גם האות משתנה עם המרחק. הטמפרטורה כאן היא דרך לומר כמה רעש יש, ולא החום של הצלחת.');
    api.onState(function (q) { if (q.el != null) { el = q.el; s.set(el); } if (q.own) { own = q.own; c.set(own); } if (q.sun != null) { sun = q.sun; u.set(sun); } });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.52), A = G[0], R = G[1], sm = L.small(cv), cam = view(A, A.h > A.w ? { fov: 58, at: [1.35, 0, 3.1] } : null), sky = 3 + 278 * (1 - N.un(-0.05 / Math.sin(Math.max(el, 3) * D))), gr = 30 * Math.exp(-el / 9) + (el < 3 ? 110 : 0), T = OWN[own] + sky + gr + (sun ? 9000 : 0), st = N.station(0, el, 1), k;
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        var hy = N.stand(ctx, A, cam, st, api, { day: sun, sun: sun ? [Math.cos(el * D), -0.45, Math.max(0.22, Math.sin(el * D))] : null, pad: 1.45 });
        /* what it looks at */
        var dir = [Math.cos(el * D), 0, Math.sin(el * D)], f = st.focus, way = 5.2, far, b, a = cam.at(f); do { far = S.add(f, dir, way); b = cam.at(far); way -= 0.2; } while (way > 2 && b && (b[1] < A.y + (sm ? 22 : 40) || b[0] > A.x + A.w - (sm ? 34 : 56))); var low = !b || b[1] > hy - (sm ? 14 : 24); if (low) way = 13; if (sun && a) { var e1 = cam.at(S.add(f, dir, 4)), xs = A.x + A.w - (sm ? 26 : 40), ps = low && e1 ? [xs, a[1] + (e1[1] - a[1]) * (xs - a[0]) / Math.max(1, e1[0] - a[0])] : b; if (ps) S.sun(ctx, cam, cam.ray(ps[0] + (low ? 0 : sm ? 9 : 16), ps[1] - (low ? 0 : sm ? 8 : 14)), sm ? 11 : 17); }
        if (a && b) { var side = [], w = 0.17; [-1, 1].forEach(function (z) { side.push(cam.at(S.add(f, S.add(S.scale(dir, way + 0.6), [-dir[2], 0, dir[0]], z * w * (way + 0.6))))); }); N.cone(ctx, a, [side[0], cam.at(S.add(f, dir, way + 0.7)), side[1]], sun ? '255,220,120' : '150,210,255', 0.7); if (!low) { far = S.add(f, dir, way + 0.2); var c0 = cam.at(far), m = cam.px(far, 1.3); if (c0) N.keep(ctx, 'sat', { x: c0[0] - m, y: c0[1] - m, w: 2 * m, h: 2 * m }, [el, way].concat(cam.VP), function (p) { S.draw(p, { cam: cam, items: S.move(S.sat({ wing: 58 }), far, S.mul(S.turn([0, 1, 0], 90 + el), S.turn([0, 0, 1], 62)), 0.36), sun: [-0.4, -0.6, 0.62], shine: 0.4, amb: 0.4, shadow: 0 }); }); } }
        /* waves from the warm ground */
        for (k = 0; k < 4; k++) { var P0 = cam.at([1.6 + k * 0.8, -0.4 + k * 0.25, 0.02]), P1 = cam.at(S.add(f, [0.15, 0, -0.1])), q = K.clamp((26 - el) / 26, 0, 1); if (q && P0 && P1) { ctx.save(); ctx.globalAlpha = q; N.ripple(ctx, P0[0], P0[1], P0[0] + (P1[0] - P0[0]) * 0.72, P0[1] + (P1[1] - P0[1]) * 0.72, C.b, { len: 13, amp: 4, w: 1.8, ph: t * 1.4 + k * 0.3 }); ctx.restore(); } }
        if (el < 26) L.pill(ctx, sm ? 'הקרקע חמה ומשדרת' : 'הקרקע חמה, והיא משדרת', A.x + (sm ? 14 : 24), A.y + A.h - (sm ? 14 : 22), C.b, { 'in': A, h: 20, align: 'left' });
      }); N.fade(ctx, A, sm ? 12 : 30);
      /* the trace: a message under the noise */
      var x0 = R.x + (sm ? 12 : 26), W = R.w - (sm ? 24 : 46), y = R.y + (sm ? 60 : R.h * 0.29), H = sm ? 24 : R.h * 0.115, sg = Math.sqrt(T / 100) * 0.62, M = [1, 1, -1, 1, -1, -1, 1, -1], pts = [], n = 260, nf = Math.floor(t * 14);
      K.text(ctx, 'מה שהמקלט שומע', x0 + W, y - H * 1.7 - (sm ? 9 : 14), C.muted, K.SMALL, 'right', true); if (!sm) L.rect(ctx, x0, y - H * 1.7, W, H * 3.4, 'rgba(255,255,255,0.025)');
      N.clip(ctx, { x: x0, y: y - H * 1.7, w: W, h: H * 3.4 }, function () {
        for (k = 0; k <= n; k++) { var z = Math.min(7.99, k / n * 8), v = M[Math.floor(z)] * 0.62, r = (L.rnd(k, nf) + L.rnd(k, nf + 31) + L.rnd(k, nf + 57) - 1.5) * 1.9; pts.push([x0 + W * k / n, y - H * (v + sg * r)]); }
        L.curve(ctx, pts, 'rgba(120,184,250,0.75)', 1.2); var q = []; for (k = 0; k < 8; k++) { q.push([x0 + W * k / 8, y - H * M[k] * 0.62]); q.push([x0 + W * (k + 1) / 8, y - H * M[k] * 0.62]); } L.curve(ctx, q, C.you, 2.5);
      });
      var col = T < 90 ? C.c : T < 220 ? C.a : T < 500 ? C.b : C.d, yb = y + H * 1.7 + (sm ? 14 : 30), rows = [['המקלט עצמו', OWN[own], C.a], ['האוויר והשמיים', sky, C.text], ['הקרקע', gr, C.b]]; if (sun) rows.push(['השמש', 9000, C.d]); if (sm) rows = [];
      rows.forEach(function (q, i) { L.meter(ctx, x0, yb + i * 36, W, q[0], K.fmt(q[1], 0), q[1] / 320, q[2], C); });
      L.meter(ctx, x0, yb + rows.length * 36, W, 'כל הרעש, בקלווין', K.fmt(T, 0), T / 450, col, C);
      say('הצלחת מביטה ' + el + ' מעלות מעל האופק ושומעת רעש של <b>' + K.fmt(T, 0) + ' קלווין</b>' + (sun ? '. השמש מכסה על הכול.' : ': ' + OWN[own] + ' של המקלט, ' + K.fmt(sky, 0) + ' של האוויר והשמיים ו-' + K.fmt(gr, 0) + ' של הקרקע.'));
    });
  });

  /* =====================================================================================
     2. Points that shake: noise turns one symbol into its neighbour.
     ===================================================================================== */
  Campus.sim('t3-dots', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), n = 4, e = 7, dots = [], sent = 0, bad = 0, dice = N.dice(77), acc = 0;
    var s = api.slider({ label: 'האות מעל הרעש', min: 0, max: 20, step: 0.5, value: 7, digits: 1, unit: ' דציבלים', onInput: function (v) { e = v; zero(); } });
    var c = api.choice({ label: 'מצבים של הגל', options: [{ value: '2', label: '2' }, { value: '4', label: '4' }, { value: '8', label: '8' }, { value: '16', label: '16' }], value: '4', onChange: function (v) { n = +v; zero(); } });
    var say = L.say(api); api.note('כל נקודה היא סמל אחד כמו שהתחנה מדדה אותו. הקווים הם הגבולות: מה שעבר גבול נקרא כסמל אחר. האות מעל הרעש נמדד לכל ביט, ולא לכל סמל.');
    function zero() { dots = []; sent = 0; bad = 0; dice = N.dice(77); fill(260); }
    function fill(k) { var P = N.dots(n), g = N.un(e) * N.STATES[n], sd = Math.sqrt(1 / (2 * g)), i, j; for (i = 0; i < k; i++) { var w = Math.floor(dice() * n), x = P[w][0] + sd * dice.bell(), y = P[w][1] + sd * dice.bell(), best = 0, bd = 9; for (j = 0; j < n; j++) { var d = Math.hypot(P[j][0] - x, P[j][1] - y); if (d < bd) { bd = d; best = j; } } sent++; if (best !== w) bad++; dots.push([x, y, best !== w]); } if (dots.length > 420) dots.splice(0, dots.length - 420); }
    api.onState(function (q) { if (q.n) { n = q.n; c.set(String(n)); } if (q.e != null) { e = q.e; s.set(e); } zero(); });
    L.alive(api, function (dt) { acc += dt; if (acc < 0.06) return false; acc = 0; fill(9); });
    fill(260);
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.52, 0.72), A = G[0], R = G[1], sm = L.small(cv), r = Math.min(A.w, A.h) * (sm ? 0.36 : 0.33), cx = A.x + A.w / 2, cy = A.y + A.h / 2, k, i, p = N.wrong(n, e);
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, { x: A.x + 2, y: A.y + 2, w: A.w - 4, h: A.h - 4 }, function () {
        L.rect(ctx, A.x, A.y, A.w, A.h, 'rgba(255,255,255,0.02)'); K.ring(ctx, cx, cy, r, 'rgba(255,255,255,0.14)', 1);
        if (n === 16) for (k = -1; k <= 1; k++) { var z = k * 2 / Math.sqrt(10) * r; K.line(ctx, cx + z, A.y, cx + z, A.y + A.h, 'rgba(255,255,255,0.22)', 1, [4, 4]); K.line(ctx, A.x, cy + z, A.x + A.w, cy + z, 'rgba(255,255,255,0.22)', 1, [4, 4]); }
        else for (k = 0; k < n; k++) { var a = (n === 2 ? 90 + k * 180 : k * 360 / n) * D; K.line(ctx, cx, cy, cx + 900 * Math.cos(a), cy - 900 * Math.sin(a), 'rgba(255,255,255,0.22)', 1, [4, 4]); }
        dots.forEach(function (d, i) { ctx.globalAlpha = 0.25 + 0.75 * i / dots.length; K.dot(ctx, cx + d[0] * r, cy - d[1] * r, d[2] ? 3.6 : 2.4, d[2] ? C.d : C.a); }); ctx.globalAlpha = 1;
        N.dots(n).forEach(function (q) { K.ring(ctx, cx + q[0] * r, cy - q[1] * r, 6, C.you, 2); });
      });
      function one(x) { return x < 1e-9 ? 'כמעט אפס' : '1 מכל ' + N.times(1 / x); }
      var X = R.x + (sm ? 12 : 22), W = R.w - (sm ? 24 : 40), y = R.y + (sm ? 12 : 40);
      if (sm) L.rows(ctx, X, y, W, [['ביט שגוי, בממוצע', one(p), p > 1e-2 ? C.d : p > 1e-5 ? C.b : C.c], ['ביטים בכל סמל', String(N.STATES[n]), C.text]], C, 24);
      if (!sm || cv.low) {
        if (!sm) L.rows(ctx, X, y, W, [['סמלים ששלחנו', K.fmt(sent), C.text], ['סמלים שנקראו לא נכון', K.fmt(bad), bad ? C.d : C.c], ['ביט שגוי, לפי החישוב', one(p), p > 1e-2 ? C.d : p > 1e-5 ? C.b : C.c]], C, 30);
        var P = L.graph(ctx, sm ? { x: R.x + 2, y: R.y + 50, w: R.w - 8, h: R.h - 50 } : { x: R.x + 2, y: R.y + R.h * 0.36, w: R.w - 14, h: R.h * 0.58 }, { x: [0, 20], y: [1e-7, 0.5], ylog: 1, xt: [0, 5, 10, 15, 20], yt: [1e-1, 1e-3, 1e-5, 1e-7], fy: function (v) { return '1/' + N.times(1 / v).replace(' מיליון', 'M'); }, xn: 'האות מעל הרעש, בדציבלים לביט', yn: sm ? null : 'ביטים שגויים', pad: [58, sm ? 6 : 26, 12, 38] }, C);
        [2, 8, 16].forEach(function (m) { var on = m === n || (m === 2 && n === 4); L.curve(ctx, L.trace(P, function (x) { return N.wrong(m, x) < 1e-7 ? null : N.wrong(m, x); }, 0, 20, 90), on ? C.you : C.muted, on ? 2.6 : 1.4); }); K.dot(ctx, P.X(e), P.Y(p), 6, C.you);
      }
      say('עם ' + n + ' מצבים ו-' + K.fmt(e, e % 1 ? 1 : 0) + ' דציבלים לביט, שגוי בערך <b>' + (p < 1e-9 ? 'פחות מביט אחד מכל מיליארד' : 'ביט 1 מכל ' + N.times(1 / p)) + '</b>.');
    });
  });

  /* =====================================================================================
     3. Slow is loud: a bit that lasts gathers energy, and the noise cancels itself.
     ===================================================================================== */
  var SHIPS = { sat: { name: 'הלוויין שלנו', c: 112.7, lo: 1e6, hi: 1e11, b: 4e8 }, voy: { name: 'Voyager 1', c: 27.5, lo: 1, hi: 1e5, b: 160 } };
  Campus.sim('t3-slow', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), who = 'voy', b = 5000, seed = 5;
    var s = api.slider({ label: 'קצב', min: 0, max: 100, step: 1, value: 74, format: function (v) { return N.rate(bit(v)); }, onInput: function (v) { b = bit(v); } });
    var c = api.choice({ label: 'מי משדר', options: [{ value: 'voy', label: 'Voyager 1' }, { value: 'sat', label: 'הלוויין שלנו' }], value: 'voy', onChange: function (v) { var u = pos(); who = v; b = bit(u); s.set(u); } });
    api.button('ביטים אחרים', function () { seed += 7; });
    function bit(v) { var h = SHIPS[who], x = h.lo * Math.pow(h.hi / h.lo, v / 100), m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; } function pos() { var h = SHIPS[who]; return Math.round(100 * Math.log(b / h.lo) / Math.log(h.hi / h.lo)); }
    var say = L.say(api); api.note('Voyager 1 במרחק של יום אור אחד, 25.9 מיליארד ק"מ: משדר של 23 ואט, צלחת של 3.7 מטר, ומולה צלחת של 70 מטר. כל קו הוא ביט אחד שהתחנה סוכמת מתחילתו ועד סופו.');
    api.onState(function (q) { if (q.who) { who = q.who; c.set(who); } if (q.b) { b = q.b; s.set(pos()); } });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), h = SHIPS[who], e = h.c - N.db(b), g = N.un(e), p = N.wrong(2, e), n = 90, k, i, M = Math.sqrt(2 * g), top = Math.max(4.5, M * 1.35), dice = N.dice(1234 + seed * 91), miss = 0, box = { x: 8, y: sm ? 4 : 30, w: cv.w * (sm ? 1 : 0.66) - 16, h: cv.h * (sm ? 0.68 : 0.9) - (sm ? 0 : 14) };
      ctx.clearRect(0, 0, cv.w, cv.h);
      var P = L.graph(ctx, box, { x: [0, 1], y: [-top, top], xt: [0, 0.5, 1], fx: function (v) { return v === 0 ? '0' : tm(v / b); }, xn: sm ? null : 'זמן מתחילת הביט', yn: sm ? null : 'מה שנאסף עד עכשיו', pad: [16, sm ? 8 : 26, sm ? 30 : 40, sm ? 20 : 38] }, C);
      L.rect(ctx, P.x0, P.y0, P.x1 - P.x0, P.Y(0) - P.y0, 'rgba(120,184,250,0.05)'); L.rect(ctx, P.x0, P.Y(0), P.x1 - P.x0, P.y1 - P.Y(0), 'rgba(255,170,90,0.05)'); K.line(ctx, P.x0, P.Y(0), P.x1, P.Y(0), 'rgba(255,255,255,0.5)', 1.2);
      for (k = 0; k < 26; k++) { var one = k % 2 ? 1 : -1, y = 0, pts = [[P.X(0), P.Y(0)]]; for (i = 1; i <= n; i++) { y += one * M / n + dice.bell() / Math.sqrt(n); pts.push(P.at(i / n, y)); } var wr = y * one < 0; if (wr) miss++; ctx.save(); ctx.globalAlpha = wr ? 1 : 0.55; L.curve(ctx, pts, wr ? C.d : one > 0 ? C.a : C.b, wr ? 2 : 1.3); ctx.restore(); K.dot(ctx, P.X(1), P.Y(y), 3.4, wr ? C.d : one > 0 ? C.a : C.b); }
      K.line(ctx, P.X(0), P.Y(0), P.X(1), P.Y(M), 'rgba(255,255,255,0.75)', 1.5, [6, 5]); K.line(ctx, P.X(0), P.Y(0), P.X(1), P.Y(-M), 'rgba(255,255,255,0.75)', 1.5, [6, 5]);
      K.text(ctx, '1', P.x1 + (sm ? 16 : 22), P.Y(top * 0.5), C.a, 'bold 20px Assistant, sans-serif'); K.text(ctx, '0', P.x1 + (sm ? 16 : 22), P.Y(-top * 0.5), C.b, 'bold 20px Assistant, sans-serif');
      function tm(t) { return t >= 1 ? K.fmt(t, 1) + ' ש\'' : t >= 1e-3 ? K.fmt(t * 1e3, t < 0.01 ? 1 : 0) + ' ms' : t >= 1e-6 ? K.fmt(t * 1e6, t < 1e-5 ? 1 : 0) + ' µs' : K.fmt(t * 1e9, t < 1e-8 ? 1 : 0) + ' ns'; }
      var X = sm ? 14 : cv.w * 0.66 + 14, W = sm ? cv.w - 28 : cv.w * 0.34 - 36, y0 = sm ? cv.h * 0.68 + 16 : 62, col = p > 0.02 ? C.d : p > 1e-4 ? C.b : C.c;
      if (!sm) { K.text(ctx, h.name, X + W, y0 - 22, C.text, K.LABEL, 'right', true); L.rows(ctx, X, y0 + 14, W, [['קצב', N.rate(b), C.you]], C); y0 += 52; }
      L.rows(ctx, X, y0, W, [['האות מעל הרעש', N.sgn(e, 0) + ' דציבלים', col], ['ביטים שגויים בציור', miss + ' מתוך 26', miss ? C.d : C.c]].concat(sm ? [] : [['בממוצע', p < 1e-9 ? 'כמעט אפס' : '1 מכל ' + N.times(1 / p), col]]), C, sm ? 24 : 32);
      if (!sm) { K.text(ctx, 'האות מושך תמיד לאותו צד.', X + W, y0 + 128, C.muted, K.SMALL, 'right', true); K.text(ctx, 'הרעש מושך לשני הצדדים,', X + W, y0 + 150, C.muted, K.SMALL, 'right', true); K.text(ctx, 'ולאורך זמן מבטל את עצמו.', X + W, y0 + 172, C.muted, K.SMALL, 'right', true); }
      say(h.name + ' בקצב של ' + N.rate(b) + ': האות ' + K.fmt(Math.abs(e), 0) + ' דציבלים ' + (e < 0 ? '<b>מתחת</b> לרעש' : 'מעל הרעש') + ', ושגוי <b>' + (p < 1e-9 ? 'פחות מביט אחד ממיליארד' : 'ביט 1 מכל ' + N.times(1 / p)) + '</b>.');
    });
  });

  /* =====================================================================================
     4. Three circles that find the mistake (the code of Richard Hamming), and a picture sent through a noisy channel.
     ===================================================================================== */
  /* bits 0..3 = data in the middle: 0 = all three circles, 1 = A and B, 2 = A and C, 3 = B and C; 4, 5, 6 = the checks of A, B, C */
  var IN = [[0, 1, 2], [0, 1], [0, 2], [1, 2], [0], [1], [2]];
  function code(d) { var b = d.slice(0, 4), q; for (q = 0; q < 3; q++) { var x = 0; [0, 1, 2, 3].forEach(function (i) { if (IN[i].indexOf(q) >= 0) x ^= b[i]; }); b.push(x); } return b; }
  function odd(b) { return [0, 1, 2].map(function (q) { var x = 0; b.forEach(function (v, i) { if (IN[i].indexOf(q) >= 0) x ^= v; }); return x; }); }
  function who(o) { if (!(o[0] | o[1] | o[2])) return -1; for (var i = 0; i < 7; i++) if ([0, 1, 2].every(function (q) { return (IN[i].indexOf(q) >= 0 ? 1 : 0) === o[q]; })) return i; return -1; }
  Campus.sim('t3-code', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), data = [1, 0, 1, 1], flip = [0, 0, 1, 0, 0, 0, 0], fixed = false, p = 0.02, spots = [], raw = null, pic = [null, null], made = -1, W = 132, H = 88;
    var s = api.slider({ label: 'שגיאות בדרך', min: 0, max: 100, step: 1, value: 43, format: function (v) { return 'ביט 1 מכל ' + N.times(1 / prob(v)); }, onInput: function (v) { p = prob(v); } });
    api.button('לתקן', function () { fixed = true; }); api.button('להפוך ביט אקראי', function () { if (fixed) { flip = [0, 0, 0, 0, 0, 0, 0]; fixed = false; } var i = Math.floor(Math.random() * 7); flip[i] ^= 1; }); api.button('מילה חדשה', function () { data = data.map(function () { return Math.random() < 0.5 ? 0 : 1; }); flip = [0, 0, 0, 0, 0, 0, 0]; fixed = false; });
    function prob(v) { return Math.pow(10, -3.5 + 2.7 * v / 100); } function at(q) { return Math.round((Math.log(q) / Math.LN10 + 3.5) / 2.7 * 100); }
    var say = L.say(api); api.note('ארבעה ביטים של מידע באמצע, ושלושה ביטים של בדיקה בקצוות. בכל עיגול מספר האחדות חייב להיות זוגי. לחצו על ביט כדי להפוך אותו. התמונה עוברת בערוץ ומפוענחת כאן באמת, באותו קוד.');
    api.onState(function (q) { fixed = !!q.fix; if (q.flip) { flip = [0, 0, 0, 0, 0, 0, 0]; q.flip.forEach(function (i) { flip[i] = 1; }); } if (q.p) { p = q.p; s.set(at(p)); } });
    cv.el.addEventListener('click', function (ev) { var r = cv.el.getBoundingClientRect(), x = (ev.clientX - r.left) * cv.w / r.width, y = (ev.clientY - r.top) * cv.h / r.height; spots.forEach(function (q, i) { if (Math.hypot(q[0] - x, q[1] - y) < 20) { if (fixed) { flip = [0, 0, 0, 0, 0, 0, 0]; fixed = false; } flip[i] ^= 1; api.redraw(); } }); });
    function load() { if (raw) return; var im = S.shot('farm-1km', function () { load(); api.redraw(); }); if (!im) return; try { var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, im.width * 0.3, im.height * 0.3, im.width * 0.44, im.width * 0.44 * H / W, 0, 0, W, H); raw = x.getImageData(0, 0, W, H).data; } catch (e) { raw = null; } }
    /* the same picture twice through the same channel: as it is, and four bits at a time with three checks */
    function send() {
      if (!raw || made === p) return; made = p; var dice = N.dice(4242), TB = []; for (var v = 0; v < 16; v++) TB.push(code([v >> 3 & 1, v >> 2 & 1, v >> 1 & 1, v & 1]));
      [0, 1].forEach(function (m) { if (!pic[m]) { pic[m] = document.createElement('canvas'); pic[m].width = W; pic[m].height = H; } var x = pic[m].getContext('2d'), im = x.createImageData(W, H), d = im.data, i, j, k; for (i = 0; i < W * H * 4; i++) { if (i % 4 === 3) { d[i] = 255; continue; } var b = raw[i], o = 0; if (!m) { for (j = 0; j < 8; j++) if (dice() < p) b ^= 1 << j; d[i] = b; continue; } for (k = 0; k < 2; k++) { var nb = k ? b & 15 : b >> 4, w = null; for (j = 0; j < 7; j++) if (dice() < p) { w = w || TB[nb].slice(); w[j] ^= 1; } if (w) { var f = who(odd(w)); if (f >= 0) w[f] ^= 1; nb = w[0] << 3 | w[1] << 2 | w[2] << 1 | w[3]; } o = o << 4 | nb; } d[i] = o; } x.putImageData(im, 0, 0); });
    }
    api.onDraw(function () {
      load(); send(); var ctx = cv.ctx, G = L.split(cv, 0.52, 0.56), A = G[0], R = G[1], sm = L.small(cv), r = Math.min(A.w * 0.24, A.h * (sm ? 0.27 : 0.25)), cx = A.x + A.w / 2, cy = A.y + A.h * (sm ? 0.46 : 0.5), k = r * 0.62, ctr = [[cx, cy - k * 1.0], [cx - k * 0.95, cy + k * 0.62], [cx + k * 0.95, cy + k * 0.62]], good = code(data), b = good.map(function (v, i) { return v ^ flip[i]; }), o = odd(b), sus = who(o), after = b.slice(); if (fixed && sus >= 0) after[sus] ^= 1; var o2 = odd(after), wrong = after.filter(function (v, i) { return v !== good[i]; }).length;
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctr.forEach(function (q, i) { var bad = (fixed ? o2 : o)[i]; ctx.save(); ctx.fillStyle = bad ? 'rgba(255,110,140,0.16)' : 'rgba(110,230,170,0.10)'; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); ctx.restore(); K.ring(ctx, q[0], q[1], r, bad ? C.d : C.c, 2.5); });
      spots = [[cx, cy + k * 0.08], [cx - k * 0.78, cy - k * 0.36], [cx + k * 0.78, cy - k * 0.36], [cx, cy + k * 0.98], [cx, cy - k * 1.75], [cx - k * 1.65, cy + k * 1.05], [cx + k * 1.65, cy + k * 1.05]];
      spots.forEach(function (q, i) { var cul = !fixed && i === sus, was = fixed && i === sus, rr = sm ? 11 : 15; if (cul) K.ring(ctx, q[0], q[1], rr + 6, C.you, 3); if (was) K.ring(ctx, q[0], q[1], rr + 6, C.c, 3); K.dot(ctx, q[0], q[1], rr, i < 4 ? '#24538f' : '#3a4353'); K.ring(ctx, q[0], q[1], rr, after[i] !== good[i] ? C.d : 'rgba(255,255,255,0.5)', after[i] !== good[i] ? 3 : 1.2); K.text(ctx, String(after[i]), q[0], q[1] + 0.5, '#fff', 'bold ' + (sm ? 13 : 17) + 'px Assistant, sans-serif'); });
      var nf = flip.reduce(function (a, v) { return a + v; }, 0), msg = fixed ? (wrong ? 'תוקן הביט הלא נכון' : 'תוקן') : sus < 0 ? (nf ? 'שגיאה שלא נתפסה' : 'הכול זוגי, אין שגיאה') : 'כל החשדות מצביעים על ביט אחד'; L.pill(ctx, msg, A.x + A.w / 2, A.y + A.h - (sm ? 6 : 18), fixed ? (wrong ? C.d : C.c) : sus < 0 ? (nf ? C.d : C.c) : C.you, { 'in': A }); if (!sm) [['ארבעה ביטים של מידע', '#3f7fd0'], ['שלושה ביטים של בדיקה', '#6b7484']].forEach(function (q, i) { K.dot(ctx, A.x + A.w - 14, A.y + 18 + i * 22, 6, q[1]); K.text(ctx, q[0], A.x + A.w - 26, A.y + 18 + i * 22, C.muted, K.SMALL, 'right', true); });
      /* the picture without the code and with it */
      var gap = 8, low = cv.low, by = sm && !low, pw = by ? (R.w - 24) / 2 : Math.min(R.w - 24, (R.h - (low ? 16 : 70)) / 2 * W / H), ph = pw * H / W; if (sm && ph > R.h - 8) { ph = R.h - 8; pw = ph * W / H; }
      [0, 1].forEach(function (m) { var x = by ? R.x + R.w / 2 + (m ? -pw - gap / 2 : gap / 2) : R.x + (R.w - pw) / 2, y = low ? R.y + m * (ph + gap) : sm ? R.y + 4 : R.y + 22 + m * (ph + 26); L.rect(ctx, x, y, pw, ph, '#1c2a1c'); ctx.imageSmoothingEnabled = false; if (pic[m]) ctx.drawImage(pic[m], x, y, pw, ph); ctx.imageSmoothingEnabled = true; L.pill(ctx, m ? 'עם הקוד' : 'בלי קוד', x + pw - 6, y + 14, m ? C.c : C.d, { align: 'right', h: 19 }); });
      var left = 9 * p * p; say((fixed ? (wrong ? 'שתי שגיאות באותה שביעייה הטעו את הקוד. ' : 'הקוד מצא את הביט ותיקן אותו. ') : sus >= 0 ? 'העיגולים האי-זוגיים מצביעים על ביט אחד. ' : '') + 'בערוץ שגוי ביט 1 מכל <b>' + N.times(1 / p) + '</b>. אחרי הקוד נשאר שגוי ביט 1 מכל <b>' + N.times(1 / Math.max(left, 1e-9)) + '</b>.');
    });
  });
})();
