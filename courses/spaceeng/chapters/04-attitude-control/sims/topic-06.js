/* Space engineering, chapter 4, topic 6: the loop that joins sensors and wheels, stopping a tumbling satellite, a mode for every moment,
   and a gyro that lies (what happened to Hitomi). Needs sims/00-scene.js (window.Sat3), sims/00-tools.js (window.Lab) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, D = L.D, SAT = L.SAT, KMD = 700 * D;     /* km on the ground for one degree */

  /* =====================================================================================
     1. The loop: how strongly to react, how much to damp. Starts two degrees off.
     ===================================================================================== */
  L.loop = function (kp, kd, span) {     /* thousandths of N·m for a degree, and for a degree a second */
    var th = 2, w = 0, dt = 0.1, n = Math.round((span || 240) / dt), q = [], lag = 3, out = [2], tq = [0], settle = 0, low = 0, k, T, s;
    for (k = 0; k < n; k++) { q.push([th, w]); s = q[Math.max(0, k - lag)]; T = K.clamp(-(kp * s[0] + kd * s[1]) / 1000, -SAT.wheelT, SAT.wheelT); w += T / SAT.I / D * dt; th += w * dt; if (Math.abs(th) > 0.05) settle = (k + 1) * dt; low = Math.min(low, th); out.push(th); tq.push(T); }
    return { th: out, T: tq, settle: settle >= n * dt - 0.5 ? null : settle, over: Math.max(0, -low / 2) };
  };
  Campus.sim('t6-loop', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), SPAN = 120, t = SPAN, run = false, R0 = null, key = '', W = 60, H = 40;
    var p = api.slider({ label: 'עוצמת התגובה', min: 2, max: 60, step: 1, value: 20, digits: 0, unit: '', onInput: go });
    var d = api.slider({ label: 'ריסון', min: 0, max: 800, step: 10, value: 60, digits: 0, unit: '', onInput: go });
    api.button('להריץ', go); var say = L.say(api);
    api.note('הלוויין סיים סיבוב, והמצלמה מפספסת בשתי מעלות. עוצמת התגובה: אלפיות ניוטון-מטר לכל מעלה של טעות. הריסון: אלפיות ניוטון-מטר לכל מעלה לשנייה של סיבוב. המחשב מבקש מהגלגלים עד 0.1 ניוטון-מטר, והוא מגיב באיחור של 0.3 שנייה.');
    api.onState(function (s) { if (s.p != null) p.set(s.p); if (s.d != null) d.set(s.d); t = s.t != null ? s.t : SPAN; run = false; if (s.go) go(); });
    function go() { t = 0; run = !L.STILL; if (!run) t = SPAN; }
    function res() { var k = p.value + '|' + d.value; if (k !== key) { key = k; R0 = L.loop(p.value, d.value); } return R0; }
    L.alive(api, function (dt) { if (!run) return false; t += dt * 12; if (t >= SPAN) { t = SPAN; run = false; } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.5), A = G[0], R = G[1], sm = L.small(cv), r = res(), th = r.th[Math.min(r.th.length - 1, Math.round(t * 10))], im = S.shot('delta', function () { api.redraw(); }), kmw = 138, sc = A.w / kmw, cx = A.x + A.w / 2, cy = A.y + A.h / 2, k, ok = Math.abs(th) <= 0.05;
      ctx.clearRect(0, 0, cv.w, cv.h); ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); ctx.fillStyle = '#5a4b34'; ctx.fillRect(A.x, A.y, A.w, A.h);
      if (im) { ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, cx - 236 * sc, cy - 176 * sc, 477 * sc, 444 * sc); } ctx.fillStyle = 'rgba(4,8,16,0.42)'; ctx.fillRect(A.x, A.y, A.w, A.h);
      var x = cx + th * KMD * sc, fw = W * sc, fh = H * sc;
      if (im) { ctx.save(); ctx.beginPath(); ctx.rect(x - fw / 2, cy - fh / 2, fw, fh); ctx.clip(); ctx.drawImage(im, cx - 236 * sc, cy - 176 * sc, 477 * sc, 444 * sc); ctx.restore(); }
      ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.strokeStyle = C.c; ctx.strokeRect(cx - fw / 2, cy - fh / 2, fw, fh); ctx.setLineDash([]); ctx.strokeStyle = ok ? C.c : C.you; ctx.lineWidth = 3; ctx.strokeRect(x - fw / 2, cy - fh / 2, fw, fh); K.dot(ctx, x, cy, 4, ok ? C.c : C.you); K.ring(ctx, cx, cy, 9, C.c, 2);
      var y0 = cy + fh / 2 + 16; for (k = 1; k <= Math.round(t * 10); k += 6) { var a0 = cx + r.th[k - 1] * KMD * sc, a1 = cx + r.th[Math.min(r.th.length - 1, k + 5)] * KMD * sc; K.line(ctx, a0, y0 + k * 0.03, a1, y0 + (k + 6) * 0.03, C.you, 2); }
      ctx.restore(); L.pill(ctx, 'מה שהלקוח ביקש', cx, cy - fh / 2 - 14, C.c, { h: 21, 'in': A }); L.pill(ctx, 'טעות: ' + K.fmt(Math.abs(th), Math.abs(th) < 0.095 ? 2 : 1) + '°', A.x + A.w - 10, A.y + 18, ok ? C.c : C.you, { align: 'right', font: K.LABEL, h: 26, 'in': A });
      var gh = sm ? R.h : R.h * 0.68, P = L.graph(ctx, { x: R.x, y: R.y, w: R.w, h: gh }, { x: [0, SPAN], y: [-2.4, 2.4], xt: [0, 30, 60, 90, 120], yt: [-2, -1, 0, 1, 2], fy: function (v) { return K.fmt(v) + '°'; }, xn: sm || R.h > gh ? null : 'שניות', xu: R.h > gh ? null : 'שניות', yn: 'הטעות של המצלמה' }, C), all = [], done = [];
      ctx.fillStyle = C.c + '55'; ctx.fillRect(P.x0, P.Y(0.05), P.x1 - P.x0, Math.max(3, P.Y(-0.05) - P.Y(0.05))); for (k = 0; k <= SPAN * 10; k += 4) { var q = P.at(k / 10, r.th[k]); all.push(q); if (k / 10 <= t) done.push(q); }
      L.curve(ctx, all, C.muted, 1.3, [4, 4]); L.curve(ctx, done, C.you, 3); K.dot(ctx, P.X(t), P.Y(th), 5, C.you); if (r.settle && r.settle < SPAN) { K.line(ctx, P.X(r.settle), P.y0, P.X(r.settle), P.y1, C.c, 1.5, [5, 4]); L.pill(ctx, K.fmt(r.settle, 0) + ' שניות', P.X(r.settle), P.y0 + 12, C.c, { h: 20, 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } }); }
      if (!sm) { var Q = L.graph(ctx, { x: R.x, y: R.y + gh, w: R.w, h: R.h - gh }, { x: [0, SPAN], y: [-0.12, 0.12], xt: [0, 30, 60, 90, 120], yt: [-0.1, 0, 0.1], fy: function (v) { return K.fmt(v, 1); }, xn: 'שניות', yn: 'מומנט הגלגלים, נ·מ' }, C), tp = []; for (k = 0; k <= t * 10; k += 4) tp.push([Q.X(k / 10), Q.Y(r.T[k] || 0)]); L.curve(ctx, tp, C.a, 2.2); }
      say(r.settle == null ? 'הלוויין מתנדנד סביב המטרה, ואחרי ארבע דקות <b>עדיין לא נכנס לדיוק</b>.' : 'הלוויין נכנס לדיוק אחרי <b>' + K.fmt(r.settle, 0) + ' שניות</b>, ועבר את המטרה ב-<b>' + K.fmt(r.over * 100, 0) + '%</b>.');
    });
  });

  /* =====================================================================================
     2. Stopping a satellite that tumbles: magnets, wheels, thrusters, on one clock.
     ===================================================================================== */
  Campus.sim('t6-tumble', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), who = 'mag', u = 0, run = false, ang = 0, LO = Math.log(1), HI = Math.log(200000), NAME = { mag: 'מגנטים', whl: 'גלגלים', thr: 'נחירים' }, TQ = { mag: 4.5e-4, whl: 0.231, thr: 0.76 };
    var w = api.slider({ label: 'קצב ההתהפכות', min: 0.5, max: 12, step: 0.5, value: 3, format: function (v) { return K.fmt(v, 1) + '°'; }, unit: 'לשנייה', onInput: function () { u = 0; run = false; } });
    var wc = api.choice({ label: 'מי עוצר', options: [{ value: 'mag', label: 'מגנטים' }, { value: 'whl', label: 'גלגלים' }, { value: 'thr', label: 'נחירים' }], value: who, onChange: function (v) { who = v; go(); } });
    api.button('לעצור אותו', go); var say = L.say(api), view = L.view(api, cv, { yaw: 40, pitch: 18, dist: 7.4, fov: 34, at: [0, 0, 0] });
    api.note('הלוויין שלנו מיד אחרי ההפרדה מהמשגר. ציר הזמן מכווץ: כל קו הוא פי 60 מהקו שלפניו, בערך. הסיבוב מצויר מהר פי חמישה.');
    api.onState(function (s) { if (s.w) w.set(s.w); if (s.who) { who = s.who; wc.set(who); } u = s.u != null ? s.u : 0; run = false; if (s.go) go(); });
    api.keeps(function () { return [u, run]; }, function (v) { u = v[0]; run = v[1]; });
    function go() { u = 0; run = !L.STILL; if (!run) u = 1; }
    function calc(k) { var h = SAT.I * w.value * D, full = k === 'whl' && h > 9.24, T = (full ? 9.24 : h) / TQ[k]; return { T: T, left: full ? (h - 9.24) / SAT.I / D : 0, kg: k === 'thr' ? h / SAT.arm / (SAT.isp * 9.81) : 0, h: h }; }
    function rate(k, t) { var c = calc(k); return Math.max(c.left, w.value - (w.value - c.left) * Math.min(1, t / c.T)); }
    function clock() { return Math.exp(LO + (HI - LO) * u); }
    L.alive(api, function (dt) { if (run) { u += dt / 7; if (u >= 1) { u = 1; run = false; } } var r = rate(who, u ? clock() : 0); ang = (ang + dt * r * 5) % 360000; if (!run && r < 0.01) return false; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.52), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), t = u ? clock() : 0, r = rate(who, t), c = calc(who), glow = {}, on = u > 0 && r > c.left + 0.001, k;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.8 }); if (who === 'mag') glow = { rodx: '#ffd36b', rody: '#ffd36b', rodz: '#ffd36b' }; if (who === 'whl') glow = { w1: '#ffd36b', w2: '#ffd36b', w3: '#ffd36b', w4: '#ffd36b' };
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 0, open: 0.9, glow: glow, spin: [ang * 9, ang * 9, ang * 9, ang * 9], fire: who === 'thr' && on ? { t1: 1, t4: 1 } : {} }), [0, 0, 0], S.turn(S.unit([0.75, 0.35, 0.56]), ang)), sun: [0.35, 0.55, -0.75], shine: 0.5, amb: 0.22 });
      L.pill(ctx, K.fmt(r, r < 1 ? 2 : 1) + '° לשנייה', A.x + A.w / 2, A.y + A.h - 18, r < 0.05 ? C.c : C.you, { font: K.LABEL, h: 26, 'in': A });
      var P = L.graph(ctx, R, { x: [1, 200000], xlog: true, y: [0, 12], xt: [1, 60, 3600, 86400], fx: function (v) { return { 1: 'שנייה', 60: 'דקה', 3600: 'שעה', 86400: 'יממה' }[v]; }, yt: [0, 3, 6, 9, 12], fy: function (v) { return K.fmt(v) + '°'; }, yn: 'קצב ההתהפכות, לשנייה' }, C), col = { mag: C.a, whl: C.you, thr: C.d };
      var end = 0; ['thr', 'whl', 'mag'].forEach(function (q) { var pts = [], done = [], j; for (j = 0; j <= 160; j++) { var tt = Math.exp(LO + (HI - LO) * j / 160), e = [P.X(tt), P.Y(rate(q, tt))]; pts.push(e); if (j / 160 <= u) done.push(e); } L.curve(ctx, pts, col[q] + (q === who ? 'ff' : '55'), q === who ? 1.6 : 1.4, [5, 4]); if (q === who) L.curve(ctx, done, col[q], 3.4); 
        /* the name stands over the line, where this one leaves it, so the point that goes along the line never covers it */
        var top = P.Y(w.value), b = L.pill(ctx, NAME[q], Math.max(P.X(calc(q).T * 0.4), end + L.wide(ctx, NAME[q], K.SMALL) / 2 + 11), top - P.y0 > 30 ? top - 17 : top + 19, col[q], { h: 20, 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } }); end = b[0] + b[2];
      });
      if (u > 0) K.dot(ctx, P.X(t), P.Y(r), 5.5, col[who]);
      function tm(s) { return s < 90 ? K.fmt(s, 0) + ' שניות' : s < 5400 ? K.fmt(s / 60, 0) + ' דקות' : K.fmt(s / 3600, 1) + ' שעות'; }
      say(c.left ? 'הגלגלים מתמלאים אחרי ' + tm(c.T) + ', והלוויין <b>עדיין מתהפך</b> ב-' + K.fmt(c.left, 1) + ' מעלות לשנייה.' : 'ה' + NAME[who] + ' עוצרים את הלוויין אחרי <b>' + tm(c.T) + '</b>' + (who === 'thr' ? ', ושורפים <b>' + K.fmt(c.kg * 1000, 0) + ' גרם</b> דלק.' : who === 'mag' ? ', בלי דלק.' : ', והתנע נשאר בתוכם עד הפריקה.'));
    });
  });

  /* =====================================================================================
     3. A mode for every moment: what is on, and what the satellite knows.
     ===================================================================================== */
  var SUN = S.unit([0.55, 0.45, -0.7]), Y1 = '#ffd36b', B1 = '#7fd0ff';
  var MODE = {
    calm: { n: 'הרגעה', when: 'אחרי ההפרדה, או כשמתהפכים', sees: 'מגנטומטר', moves: 'מוטות מגנטיים', acc: 'עוד לא יודעים', pow: 'מהסוללה', pic: 'לא', g: { mag: B1, rodx: Y1, rody: Y1, rodz: Y1 } },
    sun: { n: 'חיפוש שמש', when: 'ההתהפכות נרגעה', sees: 'חיישני שמש', moves: 'גלגלים', acc: 'כמה מעלות', pow: 'מתחיל להיטען', pic: 'לא', g: { suns: B1, w1: Y1, w2: Y1, w3: Y1, w4: Y1 } },
    norm: { n: 'שגרה', when: 'רוב הזמן', sees: 'כוכבים וג׳ירוסקופ', moves: 'גלגלים', acc: '0.01°', pow: 'מלא', pic: 'כן', g: { star1: B1, star2: B1, gyro: B1, w1: Y1, w2: Y1, w3: Y1, w4: Y1 } },
    slew: { n: 'סיבוב למטרה', when: 'בין צילום לצילום', sees: 'ג׳ירוסקופ', moves: 'גלגלים, במלוא הכוח', acc: 'כמה מאיות', pow: 'מלא', pic: 'לא, הכול נמרח', g: { gyro: B1, w1: Y1, w2: Y1, w3: Y1, w4: Y1 } },
    safe: { n: 'מצב בטוח', when: 'משהו השתבש', sees: 'חיישני שמש ומגנטומטר', moves: 'מוטות מגנטיים', acc: 'כמה מעלות', pow: 'מלא, והצריכה קטנה', pic: 'לא, מחכים לקרקע', g: { suns: B1, mag: B1, rodx: Y1, rody: Y1, rodz: Y1 } }
  };
  Campus.sim('t6-modes', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), m = 'norm', t = 0, from = null, mix = 1, cur = [1, 0, 0, 0];
    var mc = api.choice({ label: 'אופן הפעולה', options: Object.keys(MODE).map(function (k) { return { value: k, label: MODE[k].n }; }), value: m, onChange: function (v) { set(v); } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 62, pitch: 14, dist: 7.2, fov: 36, at: [0, 0, 0.1] });
    api.note('כחול: החיישנים שעובדים עכשיו. זהב: מה שמסובב את הלוויין. התנועה מצוירת מהר מהמציאות.');
    api.onState(function (s) { if (s.m) { mc.set(s.m); set(s.m); mix = 1; } });
    function set(v) { from = cur; mix = L.STILL ? 1 : 0; m = v; t = 0; }
    function aim(k, s) {
      if (k === 'calm') return S.turn(S.unit([0.7, 0.45, 0.55]), 25 + s * 22);
      if (k === 'sun' || k === 'safe') return S.mul(S.turn(SUN, s * (k === 'safe' ? 9 : 0)), S.toZ(S.scale(SUN, -1)));
      if (k === 'slew') return S.turn([1, 0, 0], 26 * Math.sin(s * 0.9)); return S.turn([0, 1, 0], 0);
    }
    function slerp(a, b, u) { var c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = c < 0 ? -1 : 1, q = [0, 1, 2, 3].map(function (i) { return a[i] * (1 - u) + b[i] * s * u; }), l = Math.hypot(q[0], q[1], q[2], q[3]); return q.map(function (v) { return v / l; }); }
    L.alive(api, function (dt) { t += dt; if (mix < 1) mix = Math.min(1, mix + dt / 1.1); if (m === 'norm' && mix >= 1 && t > 3) return false; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.56), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), M = MODE[m]; cur = mix < 1 && from ? slerp(from, aim(m, t), L.ease(mix)) : aim(m, t);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.7 }); var spin = t * 500;
      S.draw(ctx, { cam: cam, items: [S.earthUnder(20, 24, 188, 700)].concat(S.move(S.sat({ wing: m === 'norm' || m === 'slew' ? 38 : 0, open: 0.85, dim: 0.55, glow: M.g, spin: [spin, spin, spin, spin] }), [0, 0, 0], cur)), sun: SUN, shine: 0.5, amb: 0.2, earth: [0, 0, 1] });
      if (m === 'norm' || m === 'slew') { var a = cam.at(S.apply(cur, [0, 0, 0.95])), b = cam.at(S.apply(cur, [0, 0, 5])); if (a && b) { ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); ctx.globalAlpha = 0.5; ctx.strokeStyle = m === 'norm' ? C.c : C.muted; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); } }
      else { S.arrow(ctx, cam, S.scale(SUN, 1.3), S.scale(SUN, 2.4), '#ffe9a8', 3); var e = cam.at(S.scale(SUN, 2.4)); L.pill(ctx, 'השמש', e[0], e[1] - 14, '#ffe9a8', { 'in': A, h: 20 }); }
      L.pill(ctx, M.n, A.x + A.w / 2, sm ? A.y + A.h - 18 : A.y + 20, C.text, { font: K.LABEL, h: 28, 'in': A });   /* on a phone the Sun's own label stands at the top */
      var x = R.x + 14, W = R.w - 30, st = cv.low ? (R.h - 26) / 5 : G[2] ? (R.h - 16) / 6 : 46, y = R.y + (cv.low || G[2] ? 14 : R.h * 0.13), rows = [['מתי', M.when, C.text], ['מה רואה', M.sees, B1], ['מה מסובב', M.moves, Y1], ['הדיוק', M.acc, C.text], ['חשמל', M.pow, C.text], ['מצלמים?', M.pic, M.pic === 'כן' ? C.c : C.d]];
      rows.forEach(function (q, i) { K.text(ctx, q[0], x + W, y + i * st, C.muted, K.SMALL, 'right', true); K.text(ctx, q[1], x + W - (sm ? 74 : 84), y + i * st, q[2], K.LABEL, 'right', true); if (i) K.line(ctx, x, y + (i - 0.5) * st, x + W, y + (i - 0.5) * st, 'rgba(255,255,255,0.09)', 1); });
      say('<b>' + M.n + '</b>: רואים בעזרת ' + M.sees + ', ומסובבים בעזרת ' + M.moves + '.');
    });
  });

  /* =====================================================================================
     4. A gyro that lies: what the satellite believes, and what really happens.
     ===================================================================================== */
  Campus.sim('t6-lie', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.64), chk = false, run = false, sun = S.unit([0.72, 0.5, -0.48]), Q0 = S.toZ(S.scale(sun, -1)), AX = S.unit(S.cross(sun, [0.2, 0.1, 1]));
    var t = api.slider({ label: 'שעות', min: 0, max: 6, step: 0.05, value: 2, digits: 1, unit: '', onInput: function () { run = false; } });
    var b = api.slider({ label: 'טעות הג׳ירוסקופ', min: 0, max: 30, step: 0.1, value: 21.7, format: function (v) { return K.fmt(v, 1) + '°'; }, unit: 'לשעה' });
    var cc = api.toggle({ label: 'לשאול גם את חיישן השמש', value: false, onChange: function (v) { chk = v; } });
    api.button('להריץ', function () { t.set(0); run = !L.STILL; if (!run) t.set(6); }); var say = L.say(api), view = L.view(api, cv, { yaw: 34, pitch: 18, dist: 8.4, fov: 34, at: [0, 0, 0] });
    api.note('הלוויין שלנו עם הטעות שהייתה בלוויין Hitomi: הג׳ירוסקופ מדווח על סיבוב שלא קיים, והגלגלים "מתקנים" אותו. כשחיישן השמש רואה הפרש של עשר מעלות, המחשב מפסיק להאמין לג׳ירוסקופ.');
    api.onState(function (s) { if (s.b != null) b.set(s.b); if (s.chk != null) { chk = s.chk; cc.set(chk); } run = false; if (s.t != null) t.set(s.t); });
    function alarm() { return chk && b.value > 0 ? 10 / b.value : 1e9; }
    function real(h) { var a = alarm(); if (h <= a) return b.value * h; return 10 * Math.max(0, 1 - (h - a) / 0.25); }
    L.alive(api, function (dt) { if (!run) return false; var v = t.value + dt * 0.7; if (v >= 6) { v = 6; run = false; } t.roll(v); });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), top = cv.h * (sm ? 0.52 : 0.58), hw = cv.w / 2, h = t.value, a = real(h), pw = Math.max(0, Math.cos(a * D)), late = h > alarm();
      ctx.clearRect(0, 0, cv.w, cv.h);
      [['מה באמת קורה', a, hw, pw < 0.5 ? C.d : pw < 0.95 ? C.you : C.c], ['מה הלוויין חושב', 0, 0, C.c]].forEach(function (q, i) {
        var A = { x: q[2], y: 0, w: hw, h: top }, cam = view(A), it = S.move(S.sat({ wing: 0 }), [0, 0, 0], S.mul(S.turn(AX, q[1]), Q0)); ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); S.stars(ctx, cam, { a: 0.6 });
        S.draw(ctx, { cam: cam, items: it, sun: sun, shine: 0.5, amb: 0.1 }); S.arrow(ctx, cam, S.scale(sun, 2), S.scale(sun, 3.1), '#ffe9a8', 3); if (!sm) { var e = cam.at(S.scale(sun, 3.1)); L.pill(ctx, 'השמש', e[0], e[1] - 14, '#ffe9a8', { 'in': A, h: 20 }); }
        ctx.restore(); L.pill(ctx, q[0], A.x + A.w / 2, 18, C.text, { font: K.LABEL, h: 26, 'in': A }); var e2 = i ? 1 : pw; L.pill(ctx, 'חשמל: ' + K.fmt(e2 * 100, 0) + '%', A.x + A.w / 2, top - 16, q[3], { font: K.LABEL, h: 25, 'in': A });
      });
      K.line(ctx, hw, 8, hw, top - 4, 'rgba(255,255,255,0.18)', 1);
      var P = L.graph(ctx, { x: 0, y: top, w: cv.w, h: cv.h - top }, { x: [0, 6], y: [0, 180], xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 45, 90, 135, 180], fy: function (v) { return K.fmt(v) + '°'; }, xn: sm ? null : 'שעות', xu: 'שעות', yn: 'הסטייה מהשמש' }, C), all = [], done = [], k;
      for (k = 0; k <= 240; k++) { var x = 6 * k / 240, p = [P.X(x), P.Y(real(x))]; all.push(p); if (x <= h) done.push(p); } done.push([P.X(h), P.Y(a)]);
      K.line(ctx, P.x0, P.Y(90), P.x1, P.Y(90), C.d, 1.3, [5, 5]); L.pill(ctx, 'אין יותר שמש על הלוחות', P.x0 + 4, P.Y(90) - 12, C.d, { align: 'left', h: 19 });
      K.line(ctx, P.x0, P.Y(0), P.X(h), P.Y(0), C.c, 4); L.curve(ctx, all, C.muted, 1.4, [4, 4]); L.curve(ctx, done, pw < 0.5 ? C.d : C.you, 3); K.dot(ctx, P.X(h), P.Y(a), 5, pw < 0.5 ? C.d : C.you);
      if (chk && alarm() < 6) { K.dot(ctx, P.X(alarm()), P.Y(10), 6, C.a); L.pill(ctx, 'אזעקה', P.X(alarm()), P.Y(10) - 18, C.a, { h: 20, 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } }); }
      say(late ? 'אחרי <b>' + K.fmt(alarm() * 60, 0) + ' דקות</b> שני החיישנים לא הסכימו. המחשב הפסיק להאמין לג׳ירוסקופ, וחזר אל השמש.' : 'הלוויין בטוח שהוא עומד. ' + (a < 0.5 ? 'בינתיים הוא כמעט לא סטה' : 'באמת הוא סטה ב-<b>' + K.fmt(a, 0) + ' מעלות</b>') + ', והלוחות נותנים ' + K.fmt(pw * 100, 0) + '% מהחשמל.');
    });
  });
})();
