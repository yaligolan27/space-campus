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
    L.alive(api, function (dt) { if (!dt) return; acc += dt; if (acc < 0.06) return false; acc = 0; fill(9); });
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
      say('עם ' + n + ' מצבים ו-' + K.fmt(e, e % 1 ? 1 : 0) + ' דציבלים לביט, שגוי ' + (p < 1e-9 ? '<b>פחות מביט אחד מכל מיליארד</b>.' : 'בערך <b>ביט 1 מכל ' + N.times(1 / p) + '</b>.'));
    });
  });

  /* =====================================================================================
     3. Slow is loud. A spacecraft sends bits, always with the same power, and only the time of a bit changes: in the beam a slow bit is a long stretch of light. What
     comes to the dish is drawn like a photograph that is exposed for as long as the bit lasts: the digit that was sent, under the noise. The noise cancels itself and the
     digit gathers. The receiver decides from these very points, so it is wrong as often as on the real link (N.wrong). The noise of a square stays the same while the rate
     is moved, and so the digit is seen to come out of it.
     ===================================================================================== */
  var SHIPS = { sat: { name: 'הלוויין שלנו', c: 112.7, lo: 1e6, hi: 1e11, b: 4e8, at: 'בתחנה, בצלחת של 5 מטר' }, voy: { name: 'Voyager 1', c: 27.5, lo: 1, hi: 1e5, b: 160, at: 'בכדור הארץ, בצלחת של 70 מטר' } };
  var GRAIN = (function () {      /* a square of GW x GH points: the two digits as they are sent, and as the eye sees them (soft); M = how far apart they are */
    var W = 26, H = 34, k = [], sum = 0, i; for (i = -5; i <= 5; i++) { k.push(Math.exp(-i * i / 7.2)); sum += k[i + 5]; }
    function soft(a) { var o = new Float32Array(W * H), t = new Float32Array(W * H), x, y, j, v, u; for (y = 0; y < H; y++) for (x = 0; x < W; x++) { v = 0; for (j = -5; j <= 5; j++) { u = K.clamp(x + j, 0, W - 1); v += k[j + 5] * a[y * W + u]; } t[y * W + x] = v / sum; } for (y = 0; y < H; y++) for (x = 0; x < W; x++) { v = 0; for (j = -5; j <= 5; j++) { u = K.clamp(y + j, 0, H - 1); v += k[j + 5] * t[u * W + x]; } o[y * W + x] = v / sum; } return o; }
    function seg(x, y, a, b, c, d) { var u = K.clamp(((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) * (c - a) + (d - b) * (d - b)), 0, 1); return Math.hypot(x - a - u * (c - a), y - b - u * (d - b)); }
    function ring(x, y) { var q = Math.hypot(x / 6.4, y / 9.8); return q < 0.3 ? 9 : Math.abs(q - 1) * q / Math.hypot(x / 40.96, y / 96.04); }
    var sent = [new Float32Array(W * H), new Float32Array(W * H)], M = 0; for (i = 0; i < W * H; i++) { var x = i % W + 0.5 - W / 2, y = Math.floor(i / W) + 0.5 - H / 2; sent[0][i] = K.clamp(3.1 - ring(x, y), 0, 1); sent[1][i] = K.clamp(3.1 - Math.min(seg(x, y, 1.4, -9.6, 1.4, 9.8), seg(x, y, 1.4, -9.6, -5, -5.6), seg(x, y, -4.6, 9.8, 7.4, 9.8)), 0, 1); M += Math.pow(sent[1][i] - sent[0][i], 2); }
    return { W: W, H: H, soft: soft, sent: sent, seen: sent.map(soft), M: M };
  })();
  Campus.sim('t3-slow', function (host, api) {
    var C = api.colors, cv = L.canvas(api, K.narrow() ? 1.04 : 0.52), who = 'voy', b = 5000, dice = N.dice(7), at = 0, line = [], soon = [], STEPS = 10, HUE = ['#ff9a4d', '#58b4ff'], PALE = ['#ffe0c4', '#d6edff'];
    var s = api.slider({ label: 'קצב', min: 0, max: 100, step: 1, value: 74, format: function (v) { return N.rate(bit(v)); }, onInput: function (v) { b = bit(v); } });
    var c = api.choice({ label: 'מי משדר', options: [{ value: 'voy', label: 'Voyager 1' }, { value: 'sat', label: 'הלוויין שלנו' }], value: 'voy', onChange: function (v) { var u = pos(); who = v; b = bit(u); s.set(u); } });
    if (L.STILL) api.button('ביטים אחרים', function () { line = []; fill(); });
    function bit(v) { var h = SHIPS[who], x = h.lo * Math.pow(h.hi / h.lo, v / 100), m = Math.pow(10, Math.floor(Math.log(x) / Math.LN10 + 1e-9) - 1); return Math.round(x / m) * m; }
    function pos() { var h = SHIPS[who]; return Math.round(100 * Math.log(b / h.lo) / Math.log(h.hi / h.lo)); }
    var say = L.say(api);
    api.note('הריבועים הם המחשה: מקלט אמיתי מסכם את האות לאורך כל הביט, כמו מצלמה בחשיפה ארוכה. הרעש קופץ לשני הכיוונים ומבטל את עצמו, והספרה נשארת. מספר הטעויות הוא כמו בקשר האמיתי, והזמן דחוס: במציאות ההבדל בין הקצבים גדול הרבה יותר. Voyager 1 נמצאת במרחק של יום אור אחד, 25.9 מיליארד ק"מ: משדר של כ-22 ואט, צלחת של 3.7 מטר, ומולה בכדור הארץ צלחת של 70 מטר.');
    api.onState(function (q) { if (q.who) { who = q.who; c.set(who); } if (q.b) { b = q.b; s.set(pos()); } });
    S.onPhotos(redraw);
    function redraw() { api.redraw(); }

    /* ---- the bits: line = those that came, the newest first; soon = those that are still on their way, the nearest first ---- */
    function born() {
      var G = GRAIN, n = G.W * G.H, sum = new Float32Array(n), seen = [], q = 0, i, k; for (k = 0; k < STEPS; k++) { for (q = 0, i = 0; i < n; i++) { sum[i] += dice.bell() / Math.sqrt(STEPS); q += sum[i] * (G.sent[1][i] - G.sent[0][i]); } var one = G.soft(sum); for (i = 0; i < n; i++) { var like = q / G.M * (G.seen[1][i] - G.seen[0][i]); one[i] = like + 0.5 * (one[i] - like) + 0.05 * sum[i]; } seen.push(one); }
      var g = document.createElement('canvas'); g.width = G.W; g.height = G.H; g.ground = ''; return { v: soon.shift(), seen: seen, q: q, pic: g, key: '' };
    }
    function more() { soon.push(dice() < 0.5 ? 0 : 1); }
    function fill() { while (soon.length < 16) more(); while (line.length < 8) { line.push(born()); more(); } }
    fill();
    /* the picture of one bit after k of its steps, and what the receiver takes it for at its end. A = how much the digit stands out, in units of the noise of one point. The receiver
       looks for two shapes only, so noise that is like neither of them is drawn weaker; what is like them is drawn as it is, and a wrong bit does look like the other digit */
    function show(t, k, A) {
      var key = k + '/' + A.toFixed(4); if (t.key === key) return t; t.key = key;
      var G = GRAIN, p = t.pic.getContext('2d'), im = p.createImageData(G.W, G.H), f = Math.sqrt(k / STEPS), a = A * f, wide = Math.sqrt(a * a / 4 + 0.022), sharp = K.clamp(A - 0.35, 0, 1), sig = G.seen[t.v], own = G.sent[t.v], one = t.seen[k - 1], i, u;
      for (i = 0; i < G.W * G.H; i++) { u = K.clamp(0.46 + (a * (sig[i] + sharp * (own[i] - sig[i]) - 0.45) + one[i] / f) * 0.5 / wide, 0, 1); im.data[4 * i] = 7 + 209 * u; im.data[4 * i + 1] = 12 + 222 * u; im.data[4 * i + 2] = 25 + 230 * u; im.data[4 * i + 3] = 255; }
      p.putImageData(im, 0, 0); t.is = (t.v ? 1 : -1) * A * G.M / 2 + t.q > 0 ? 1 : 0; return t;
    }
    function lasts() { return 0.32 * Math.pow(SHIPS[who].hi / b, 0.2); }      /* seconds of one bit in the drawing */
    L.alive(api, function (dt) { at += dt / lasts(); while (at >= 1) { at -= 1; line.unshift(born()); line.length = 8; more(); } });

    /* ---- where everything stands: the scene over the squares, or beside them; the beam ends where the newest square stands ---- */
    function plan() {
      var W = cv.w, H = cv.h, tall = !cv.low && (L.small(cv) || W / H < 1.6), g = 8, w = tall ? W - 24 : W * 0.46 - 12, x = tall ? 12 : W * 0.54, rows = tall ? (H > 380 ? 3 : H > 240 ? 1 : 0) : 3, max = tall ? K.clamp(H * 0.22, 46, 150) : Math.min(H * 0.34, 170), k = GRAIN.W / GRAIN.H;
      var n = K.clamp(Math.round((w + g) / ((tall ? max * k : K.clamp(w / 5.2, 52, 140)) + g)), 4, 7), tw = Math.min((w + g) / n - g, max * k), th = tw / k, all = 20 + th + 26 + rows * 27, y = tall ? H - all : Math.max(4, (H - all) / 2), wide = n * (tw + g) - g;
      return { tall: tall, n: n, tw: tw, th: th, g: g, w: wide, x: tall ? x + w - wide : x, y: y + 20, rows: rows, ry: y + 20 + th + 40, A: tall ? { x: 0, y: 0, w: W, h: Math.round(y) - 2, mid: (y - 2) / 2 } : { x: 0, y: 0, w: Math.round(W * 0.54) - 14, h: H, mid: y + 20 + th / 2 }, key: [W, H, who].join() };
    }
    /* Voyager (tools/figures3d/voyager.py) is turned so that its dish looks along the row. All numbers are points of its picture of 1640 x 1392, from its middle after the turn */
    var V = { turn: -17.9 * D, left: -655, right: 400, top: -500, foot: 505, rim: [259, 20], a: 465, flat: 0.514 }, way = null;
    function scene(ctx, o, im) {
      var A = o.A, k, m; L.rect(ctx, 0, 0, cv.w, cv.h, '#03050b');
      for (k = 0; k < 130; k++) { var sx = L.rnd(k, 1) * cv.w, sy = L.rnd(k, 2) * cv.h; if (sx > o.x - 14 && sy > o.y - 26) continue; ctx.globalAlpha = 0.15 + 0.6 * Math.pow(L.rnd(k, 3), 3); K.dot(ctx, sx, sy, 0.5 + 0.8 * Math.pow(L.rnd(k, 4), 4), '#cfe0ff'); } ctx.globalAlpha = 1;
      if (who === 'voy') {
        var z = Math.min(A.w * (o.tall ? 0.54 : 0.60) / (V.right - V.left), A.h * 0.94 / (V.foot - V.top)), cx = A.x + 8 - V.left * z, cy = K.clamp(A.mid - V.rim[1] * z, -V.top * z, A.h - V.foot * z);
        if (im) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(V.turn); ctx.drawImage(im, -820 * z, -696 * z, 1640 * z, 1392 * z); ctx.restore(); }
        return { x: cx + V.rim[0] * z, y: cy + V.rim[1] * z, r: V.a * z * 0.5, grow: 0.02, flat: V.flat, end: A.x + A.w - (o.tall ? 6 : 0), name: Math.max(17, cy + V.top * z + 14) };
      }
      /* our satellite, its dish toward the Earth: the camera is turned so that the way down lies along the row */
      m = Math.min(A.w * 0.40, A.h * 0.9); var e = S.unit([0.45, -0.70, 0.55]), px = m / 2.5, R = Math.max(A.w, A.h) * 0.8, ex = A.x + A.w * 0.76 + R;
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); S.globe(ctx, ex, A.mid + R * 0.10, R, { api: api, lon: 20, lat: 30 }); ctx.restore(); if (!o.tall) dusk(ctx, A.x + A.w * 0.88, A.x + A.w - 2, 0, A.h);
      var cam = S.camera({ x: A.x, y: A.y, w: A.w, h: A.h, eye: S.scale(e, 30), at: [0.33, -0.3, 0.9], up: S.unit([-0.70, -0.45, 0]), fov: 2 * Math.atan(A.h / px / 60) / D, shift: [(8 + m * 0.86) / A.w - 0.5, A.mid / A.h - 0.5] });
      S.draw(ctx, { cam: cam, items: S.sat({ wing: 20 }), sun: [0.3, -0.75, -0.4], shine: 0.5, amb: 0.3 }); var p = cam.at([0.33, -0.3, 0.93]);
      return { x: p[0], y: p[1], r: 0.15 * px, grow: 0.20, flat: 0.55, end: ex - R + 6, name: Math.min(A.h - 15, A.mid + m * 0.62 + 12) };
    }
    function dusk(ctx, x0, x1, y, h) { var g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(3,5,11,0)'); g.addColorStop(1, 'rgba(3,5,11,1)'); L.rect(ctx, x0, y, x1 + 3 - x0, h, g); }
    /* one bit of the beam: a stretch of light, seen from the side to which it flies. The next one covers its front, so its digit stands on its side, in its own colour */
    function light(ctx, s0, s1, v, a) {
      var r0 = way.r + way.grow * s0, r1 = way.r + way.grow * s1, x0 = way.x + s0, x1 = way.x + s1, y = way.y, q = way.flat, g = ctx.createLinearGradient(0, y - r1, 0, y + r1), h = HUE[v];
      g.addColorStop(0, h + '30'); g.addColorStop(0.5, h + 'c8'); g.addColorStop(1, h + '30'); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x1, y, r1 * q, r1, 0, -Math.PI / 2, Math.PI / 2); ctx.ellipse(x0, y, r0 * q, r0, 0, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x1, y, r1 * q, r1, 0, 0, Math.PI * 2); ctx.fillStyle = h + '66'; ctx.fill(); ctx.strokeStyle = PALE[v]; ctx.lineWidth = Math.max(1, r1 / 34); ctx.stroke(); ctx.globalAlpha = 1;
    }
    /* it comes out of the dish, and melts away before the edge. No ring passes through it: in a long bit it stands between the two rings, and in a short one inside the first */
    function digit(ctx, s, long, v, a, edge) {
      var r = way.r + way.grow * s, q = r * way.flat, em = Math.min(r * 0.95, long * 1.2), half = em * 0.32, u = K.clamp((long - r * 1.55) / (r * 0.3), 0, 1), near = Math.max(half - long / 2, Math.min(0, 2 * q - long / 2 - half - 3)); if (r < 13) return;
      var x = way.x + s - q + near + (q - near) * u * u * (3 - 2 * u); a *= K.clamp((edge - x - half) / 14, 0, 1) * K.clamp((x - half - way.x) / 8, 0, 1); if (a < 0.02) return;
      ctx.globalAlpha = a; K.text(ctx, String(v), x, way.y + em * 0.04, '#ffffff', '700 ' + Math.round(em) + 'px Rubik, sans-serif', 'center'); ctx.globalAlpha = 1;
    }
    function odds(p) { var q = 1 / p, m = q < 20 ? 1 : Math.pow(10, Math.floor(Math.log(q) / Math.LN10) - 1); return '1 מכל ' + (q < 20 ? K.fmt(Math.round(q)) : N.times(Math.round(q / m) * m)); }
    api.onDraw(function () {
      var ctx = cv.ctx, o = plan(), h = SHIPS[who], e = h.c - N.db(b), p = N.wrong(2, e), A = 2 * Math.sqrt(2 * N.un(e) / GRAIN.M), none = p < 1e-9, col = p > 0.02 ? C.d : p > 1e-4 ? C.b : C.c, T = lasts(), im = who === 'voy' && S.shot('voyager-talks', redraw), i;
      cv.el.waits = who === 'voy' ? !im : !S.ready; ctx.clearRect(0, 0, cv.w, cv.h); L.keep(ctx, 'scene', { x: 0, y: 0, w: cv.w, h: cv.h }, [o.key, S.ready, !!im], function (q) { way = scene(q, o, im); }, 'map');
      /* the beam: the bit that comes in now is the last one, at its end */
      var far = way.end - way.x, long = 0.95 * Math.max(way.r + way.grow * far * 0.5, 22) * T / 0.45, gap = Math.min(5, long * 0.12), phase = L.STILL ? 0.35 : at, list = [];
      ctx.save(); ctx.beginPath(); ctx.rect(o.A.x, o.A.y, o.A.w, o.A.h); ctx.clip();
      for (i = 0; i < 16; i++) { var s1 = far - (i - phase) * long, s0 = s1 - long + gap; if (s1 < 6) break; list.push([Math.max(0, s0), s1, i ? soon[i - 1] : line[0].v, K.clamp(s1 / (way.r * 0.9 + 12), 0, 1) * (i ? 1 : 1 - 0.9 * phase)]); }
      for (i = list.length - 1; i >= 0; i--) if (list[i][0] < far) light(ctx, list[i][0], Math.min(list[i][1], far + 40), list[i][2], list[i][3]);
      list.forEach(function (u) { digit(ctx, u[1] - (long - gap) / 2, long - gap, u[2], u[3], o.A.x + o.A.w); });
      ctx.restore(); if (!o.tall && who === 'voy') dusk(ctx, way.end - way.r * 0.7, way.end - 2, way.y - way.r * 1.4, way.r * 2.8);
      K.text(ctx, h.name, 14, way.name, C.text, K.LABEL, 'left', who !== 'voy');

      /* the squares */
      var title = 'כך זה נקלט ' + h.at; if (L.wide(ctx, title, K.SMALL) > o.w) title = h.at; K.text(ctx, title, o.x + o.w, o.y - 11, C.muted, K.SMALL, 'right', true);
      var slide = L.STILL ? 1 : L.ease(K.clamp(at * T / 0.26, 0, 1)), n = L.STILL ? STEPS : Math.max(1, Math.ceil(at * STEPS)), step = o.tw + o.g; ctx.save(); ctx.beginPath(); ctx.rect(o.x - 1, o.y - 3, o.w + 2, o.th + 34); ctx.clip();
      for (i = L.STILL ? o.n - 1 : o.n; i >= 0; i--) {
        var now = !i && !L.STILL, t = show(line[i], now ? n : STEPS, A), j = i - (now ? 0 : 1 - slide), x = o.tall ? o.x + o.w - o.tw - j * step : o.x + j * step, bad = !now && t.is !== t.v; ctx.globalAlpha = now ? slide : i === o.n ? 1 - slide : 1; ctx.drawImage(t.pic, x, o.y, o.tw, o.th); if (i === 1) ctx.globalAlpha = slide * slide;
        if (now) { L.rect(ctx, x, o.y + o.th + 8, o.tw, 3, 'rgba(160,180,220,0.25)'); L.rect(ctx, x, o.y + o.th + 8, o.tw * at, 3, C.you); }
        else { if (bad) { ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.strokeRect(x + 1, o.y + 1, o.tw - 2, o.th - 2); K.ring(ctx, x + o.tw / 2, o.y + o.th + 15, 10, C.d, 1.6); } K.text(ctx, String(t.is), x + o.tw / 2, o.y + o.th + 15.5, bad ? C.d : HUE[t.is], '700 15px Rubik, sans-serif', 'center'); }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      var db = Math.round(Math.abs(e)), rows = [['ביט אחד נמשך', tm(1 / b), C.you], ['האות לעומת הרעש', db ? Campus.one(db + ' דציבלים') + (e < 0 ? ' מתחת' : ' מעל') : 'שווים', col], ['ביטים שגויים', none ? 'כמעט אפס' : odds(p), col]]; if (o.rows) L.rows(ctx, o.x, o.ry, o.w, o.rows === 1 ? [rows[2]] : rows, C, 27);
      say(h.name + ' בקצב של ' + N.rate(b) + ': האות ' + (db ? db + ' דציבלים ' + (e < 0 ? '<b>מתחת</b> לרעש' : 'מעל הרעש') : '<b>שווה</b> לרעש') + ', ושגוי <b>' + (none ? 'פחות מביט אחד ממיליארד' : 'ביט ' + odds(p)) + '</b>.');
    });
    function tm(t) { var u = [[1, 'שניות', 'שנייה אחת'], [1e-3, 'אלפיות שנייה', 'אלפית שנייה'], [1e-6, 'מיליוניות שנייה', 'מיליונית שנייה'], [1e-9, 'מיליארדיות שנייה', 'מיליארדית שנייה']], k = 0; while (k < 3 && t < u[k][0] * 0.0999999) k++; var q = t / u[k][0]; return q < 0.0999999 ? K.fmt(q, 2) + ' ' + u[k][1] : Math.abs(q - 1) < 1e-6 ? u[k][2] : K.fmt(q, q < 9.95 ? 1 : 0).replace(/\.0$/, '') + ' ' + u[k][1]; }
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
