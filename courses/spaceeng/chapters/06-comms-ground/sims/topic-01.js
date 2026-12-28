/* Space engineering, chapter 6, topic 1: a word on the back of a wave. Which waves pass through the air, how a wave carries bits, how
   wide a channel it takes, and what is left of a real picture that was squeezed.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-link.js (Link) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link, D = L.D;

  /* =====================================================================================
     1. Which waves get through the air. A wave from the satellite down to the ground, at every frequency.
     ===================================================================================== */
  /* the share that passes straight down, by the logarithm of the frequency in Hz (rounded from the known windows of the atmosphere) */
  var AIR = [[6, 0], [6.9, 0], [7.15, 0.3], [7.5, 0.93], [8, 0.99], [9, 0.99], [10, 0.985], [10.2, 0.97], [10.345, 0.9], [10.48, 0.95], [10.6, 0.88], [10.68, 0.5], [10.76, 0], [10.84, 0.45], [10.97, 0.78], [11.06, 0.55], [11.08, 0.35], [11.14, 0.6], [11.25, 0.1], [11.4, 0.25], [11.6, 0.02], [12, 0], [12.9, 0], [13.2, 0.25], [13.35, 0.72], [13.5, 0.75], [13.58, 0.2], [13.75, 0], [13.85, 0.75], [13.95, 0.7], [14.0, 0.05], [14.12, 0.85], [14.18, 0.2], [14.3, 0.8], [14.45, 0.85], [14.6, 0.9], [14.8, 0.8], [14.92, 0.6], [14.98, 0.05], [15.1, 0]];
  function air(g) { var i = 1; if (g <= AIR[0][0]) return 0; while (i < AIR.length - 1 && g > AIR[i][0]) i++; var a = AIR[i - 1], b = AIR[i], u = K.clamp((g - a[0]) / (b[0] - a[0]), 0, 1); return a[1] + (b[1] - a[1]) * u; }
  function hz(f) { return f >= 1e12 ? K.fmt(f / 1e12, f < 1e13 ? 1 : 0) + ' טרה-הרץ' : f >= 1e9 ? K.fmt(f / 1e9, f < 1e10 ? 1 : 0) + ' ג\'יגה-הרץ' : K.fmt(f / 1e6, f < 1e7 ? 1 : 0) + ' מגה-הרץ'; }
  Campus.sim('t1-window', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), g = 9.914, t = 0;
    var s = api.slider({ label: 'תדר', min: 6, max: 15, step: 0.002, value: 9.914, format: function (v) { return hz(Math.pow(10, v)); }, onInput: function (v) { g = v; } });
    var say = L.say(api), view = N.site(api, cv, { yaw: -76, pitch: -5, dist: 15, fov: 42, at: [0, 0, 4.5], upz: 1, min: -7, max: 30 }); api.note('השקיפות של האוויר ישר למעלה, ביום בהיר, מעוגלת. הסרגל של התדר לוגריתמי: כל קפיצה היא פי עשר. הגובה של האוויר ואורך הגל לא בקנה מידה: הוקטנו כדי שייכנסו לציור.');
    api.onState(function (q) { if (q.g != null) { g = q.g; s.set(g); } });
    L.alive(api, function (dt) { t += dt; });
    /* a wave along a way of points [x, y]; much(u) is how much of it is left there (u: the share of the way), and at the point number bend it is calm */
    function wave(ctx, way, much, col, len, ph, w, bend) {
      var l = [0], k, i; for (k = 1; k < way.length; k++) l.push(l[k - 1] + Math.hypot(way[k][0] - way[k - 1][0], way[k][1] - way[k - 1][1])); var all = l[l.length - 1], n = Math.round(all / Math.min(2.4, len / 7)), pts = [];
      for (i = 0, k = 1; i <= n; i++) { var d = all * i / n; while (k < way.length - 1 && l[k] < d) k++; var p = way[k - 1], q = way[k], v = (d - l[k - 1]) / (l[k] - l[k - 1] || 1), x = (q[0] - p[0]) / (l[k] - l[k - 1] || 1), y = (q[1] - p[1]) / (l[k] - l[k - 1] || 1), m = much(d / all), A = w * 4 * m * Math.min(1, d / 14, (all - d) / 10) * (bend ? 1 - 0.85 * Math.exp(-Math.pow((d - l[bend]) / (5 * w), 2)) : 1) * Math.sin((d / len - ph) * 2 * Math.PI); pts.push([p[0] + (q[0] - p[0]) * v - y * A, p[1] + (q[1] - p[1]) * v + x * A, m]); }
      ctx.save(); ctx.lineJoin = ctx.lineCap = 'round'; [['rgba(6,11,20,0.55)', w + 3], [col, w]].forEach(function (z) { ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; for (i = 0; i < n; i += 6) { m = pts[i][2]; if (m < 0.02) continue; ctx.globalAlpha = Math.min(1, 0.15 + m); ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); for (k = 1; k <= 6 && i + k <= n; k++) ctx.lineTo(pts[i + k][0], pts[i + k][1]); ctx.stroke(); } }); ctx.restore();
    }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.42, 0.5), A = G[0], R = G[1], sm = L.small(cv), a = air(g), f = Math.pow(10, g), wl = N.C / f * 1e5, low = g < 7.4, k;
      ctx.clearRect(0, 0, cv.w, cv.h); N.clip(ctx, A, function () {
        /* the station stands left of the middle, and the words in one column at the right: space, the air, the ground */
        var tall = A.h > A.w * 1.1, half = 15 * Math.tan((tall ? 46 : 42) * D / 2) * (tall ? 1 : A.w / A.h), aside = half * (A.w < 220 ? 0.44 : A.w < 300 ? 0.34 : 0.24), cam = view(A, { fov: tall ? 46 : 42, at: [aside * Math.cos(14 * D), aside * Math.sin(14 * D), tall ? 5.6 : 4.5] }), st = N.station(14, 90, 1.25), hy = N.stand(ctx, A, cam, st, api, { day: true, pad: 1.7 }), foc = cam.at(st.focus), x = foc ? foc[0] : A.x + A.w / 2, y1 = foc ? foc[1] : hy, sky = hy - A.y, top = A.y + sky * 0.42, y0 = A.y + (sm ? 25 : 58);
        /* above the air the sky is black, by day too */
        var q = ctx.createLinearGradient(0, A.y, 0, A.y + sky * 0.86); q.addColorStop(0, 'rgba(2,4,11,1)'); q.addColorStop(0.36, 'rgba(3,7,20,0.96)'); q.addColorStop(0.6, 'rgba(8,24,62,0.62)'); q.addColorStop(1, 'rgba(20,60,130,0)'); ctx.fillStyle = q; ctx.fillRect(A.x, A.y, A.w, sky * 0.86);
        ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, sky * 0.42); ctx.clip(); S.stars(ctx, cam, { a: 0.7 }); ctx.restore();
        var len = K.clamp(6 + 30 * (15 - g) / 9, 7, 34) * (sm ? 0.62 : 1), col = g < 9 ? C.d : g < 12 ? C.a : g < 14.55 ? C.b : '#fff3b0', b = sm ? 104 : 190, from = y0 + b * 0.09, back = top + (hy - top) * (sm ? 0.42 : 0.16);
        /* a long wave is turned back in the high air, as by a mirror: up at the angle it came down; the rest goes on to the ground */
        if (low) { var h0 = back - from, h1 = back - A.y - 6, v = Math.min(1, (x - A.x - 16) / (h0 + h1)), r = Math.min(h0, h1) * 0.4, x0 = x - h0 * v, way = [[x, from]]; for (k = 0; k <= 8; k++) { var w = k / 8, p = (1 - w) * (1 - w), n = w * w; way.push([x0 + r * v * (p - n), back - r * (p + n)]); } way.push([x0 - h1 * v, back - h1]); wave(ctx, way, function (u) { return (1 - a) * (u < 0.6 ? 1 : 1.45 - u * 0.75); }, col, len, t * 1.1, sm ? 2.2 : 3, 5); }
        if (!low || a > 0.03) wave(ctx, [[x, from], [x, y1]], function (u) { var y = (from + u * (y1 - from) - top) / (y1 - top); return low ? a : y <= 0 ? 1 : Math.pow(Math.max(a, 1e-4), y * y * (3 - 2 * y)); }, col, len, t * 1.1, sm ? 2.2 : 3);
        N.keep(ctx, 'sat', { x: x - b / 2, y: y0 - b / 2, w: b, h: b }, [], function (p) { S.draw(p, { cam: S.orbitCam({ x: x - b / 2, y: y0 - b / 2, w: b, h: b, dist: 9.5, yaw: 24, pitch: 6, fov: 34, at: [0, 0, 0] }), items: S.sat({ wing: -62, dish: [60, 30] }), sun: [0.75, 0.25, -0.6], shine: 0.5, amb: 0.3, shadow: 0 }); });
        var rx = A.x + A.w - (A.w < 300 ? 8 : sm ? 22 : 44), lost = a <= 0.03;
        L.pill(ctx, 'החלל', rx, A.y + (sm ? 20 : 58), C.text, { align: 'right' }); L.pill(ctx, low ? (lost ? 'חוזר מהאטמוספרה' : 'חלק חוזר מהאטמוספרה') : lost ? 'נבלע באוויר' : 'האוויר', rx, low ? back : top + (hy - top) * 0.42, low || lost ? C.d : C.a, { align: 'right' });
        if (!lost) L.pill(ctx, 'מגיע לקרקע: ' + K.fmt(a * 100, 0) + '%', rx, Math.max(hy + 16, y1), a > 0.6 ? C.c : C.b, { align: 'right', 'in': A });
      }); N.fade(ctx, A, sm ? 14 : 30);
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 34), w: R.w - 14, h: sm ? R.h - 4 : R.h * 0.58 }, { x: [6, 15], y: [0, 1], xt: sm ? [6, 9, 12, 14] : [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], yt: [0, 0.5, 1], fx: function (v) { return { 6: '1 MHz', 7: '10', 8: '100', 9: '1 GHz', 10: '10', 11: '100', 12: '1 THz', 13: '10', 14: sm ? '100 THz' : '100', 15: '1000' }[v]; }, fy: function (v) { return v * 100 + '%'; }, yn: sm ? null : 'כמה מהגל מגיע לקרקע', xn: sm ? null : 'תדר', pad: [44, sm ? 8 : 26, 12, sm ? 20 : 38] }, C);
      var pts = L.trace(P, air, 6, 15, 300); L.area(ctx, pts, P.y1, 'rgba(120,184,250,0.22)'); L.curve(ctx, pts, C.a, 2);
      [[8.75, 'חלון הרדיו', C.a], [14.62, 'האור', '#fff3b0'], [12.5, 'אדי מים בולעים', C.muted]].forEach(function (z, i) { if (sm && i === 2) return; L.pill(ctx, z[1], P.X(z[0]), i === 2 ? P.Y(0.2) : P.Y(sm ? 0.35 : 0.5), z[2], { 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 }, h: 20 }); });
      if (!sm) K.line(ctx, P.X(9.914), P.y0, P.X(9.914), P.y1, 'rgba(255,255,255,0.5)', 1, [4, 4]);
      K.line(ctx, P.X(g), P.y0, P.X(g), P.y1, C.you, 1.5); K.ring(ctx, P.X(g), P.Y(a), 8, '#fff', 2); K.dot(ctx, P.X(g), P.Y(a), 5, C.you);
      if (!sm) L.rows(ctx, R.x + 24, R.y + R.h * 0.72 + 8, R.w - 50, [['תדר', hz(f), C.text], ['אורך הגל', N.wave(f / 1e9), C.you], ['מגיע לקרקע', K.fmt(a * 100, 0) + '%', a > 0.6 ? C.c : a > 0.05 ? C.b : C.d]], C, 26);
      say('גל בתדר ' + hz(f) + ', באורך <b>' + N.wave(f / 1e9) + '</b>: ' + (a < 0.03 ? '<b>לא מגיע לקרקע</b>.' : K.fmt(a * 100, 0) + '% ממנו מגיעים לקרקע.'));
    });
    api.grab(cv, [{ at: function () { var G = L.split(cv, 0.42, 0.5)[1], sm = L.small(cv), P = L.graph(null, { x: G.x + 4, y: G.y + (sm ? 2 : 34), w: G.w - 14, h: sm ? G.h - 4 : G.h * 0.58 }, { x: [6, 15], y: [0, 1], pad: [44, sm ? 8 : 26, 12, sm ? 20 : 38] }); return [P.X(g), P.Y(air(g))]; }, set: function (x) { var G = L.split(cv, 0.42, 0.5)[1], sm = L.small(cv), P = L.graph(null, { x: G.x + 4, y: G.y, w: G.w - 14, h: 100 }, { x: [6, 15], y: [0, 1], pad: [44, 8, 12, 20] }); g = Math.round(P.XI(x) * 50) / 50; s.set(g); }, r: 26 }]);
  });

  /* =====================================================================================
     2. Bits on the back of a wave: the hand of the wave jumps to one of 2, 4 or 8 places.
     ===================================================================================== */
  function bitsOf(w) { var o = ''; for (var k = 0; k < w.length; k++) { var c = w.charCodeAt(k) & 255, b = c.toString(2); while (b.length < 8) b = '0' + b; o += b; } return o; }
  function gray(k) { return k ^ (k >> 1); }
  Campus.sim('t1-bits', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), n = 4, W = 'אור', p = 0, run = true;
    var m = api.choice({ label: 'מצבים של הגל', options: [{ value: '2', label: '2' }, { value: '4', label: '4' }, { value: '8', label: '8' }], value: '4', onChange: function (v) { n = +v; p = 0; run = true; } });
    var c = api.choice({ label: 'המילה', options: [{ value: 'אור', label: 'אור' }, { value: 'חלל', label: 'חלל' }, { value: 'קמח', label: 'קמח' }], value: 'אור', onChange: function (v) { W = v; p = 0; run = true; } });
    api.button('לשדר שוב', function () { p = 0; run = true; });
    var say = L.say(api); api.note('כל אות היא 8 ביטים, לפי הקוד שבו מחשבים שומרים אותיות. במציאות בכל סמל יש אלפי תנודות של הגל; כאן מציירים שתיים וחצי.');
    api.onState(function (q) { if (q.n) { n = q.n; m.set(String(n)); } if (q.w) { W = q.w; c.set(W); } p = 0; run = true; });
    L.alive(api, function (dt) { if (!run) return false; p += dt * 2.6; var all = 24 / N.STATES[n]; if (p >= all) { p = all; run = false; } });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), b = N.STATES[n], bits = bitsOf(W), all = 24 / b, at = L.STILL ? all : p, now = Math.min(all - 1, Math.floor(at)), k, i;
      ctx.clearRect(0, 0, cv.w, cv.h);
      function ang(k) { var v = parseInt(bits.substr(k * b, b), 2), j = 0; while (gray(j) !== v) j++; return n === 2 ? j * 180 : (j + 0.5) * 360 / n; }
      /* the wave: symbols that were sent, the newest on the right */
      var x0 = sm ? 10 : 24, x1 = cv.w - (sm ? 10 : 24), yw = cv.h * (sm ? 0.24 : 0.25), A = sm ? 26 : 40, show = sm ? 6 : 9, sw = (x1 - x0) / show, first = Math.max(0, Math.min(all, at) - show);
      K.line(ctx, x0, yw, x1, yw, 'rgba(255,255,255,0.14)', 1);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, cv.h); ctx.clip();
      for (k = Math.floor(first); k < Math.min(all, first + show + 1); k++) {
        var X = x0 + (k - first) * sw, done = K.clamp(at - k, 0, 1); if (k > at) break;
        if (k % 2) L.rect(ctx, X, yw - A - 14, sw, 2 * A + 28, 'rgba(255,255,255,0.03)');
        var a = ang(k) * D, pts = []; for (i = 0; i <= 60 * done; i++) { var u = i / 60; pts.push([X + u * sw, yw - A * Math.sin(2 * Math.PI * 2.5 * u + a)]); }
        L.curve(ctx, pts, k === now ? C.you : C.a, k === now ? 3 : 2.2); K.line(ctx, X, yw - A - 14, X, yw + A + 14, 'rgba(255,255,255,0.12)', 1);
        if (done > 0.15) K.text(ctx, bits.substr(k * b, b), X + sw / 2, yw + A + 26, k === now ? C.you : C.text, sm ? K.LABEL : 'bold 17px monospace');
      }
      ctx.restore(); if (!sm) K.text(ctx, 'הגל', x1, yw - A - 26, C.muted, K.SMALL, 'right', true);
      /* the dial of the states */
      var r = sm ? Math.min(46, cv.h * 0.15) : Math.min(84, cv.h * 0.17), cx = sm ? x0 + r + 16 : cv.w * 0.2, cy = cv.h * (sm ? 0.73 : 0.72); K.ring(ctx, cx, cy, r, 'rgba(255,255,255,0.18)', 1.5);
      N.dots(n).forEach(function (d, j) { var deg = n === 2 ? j * 180 : (j + 0.5) * 360 / n, on = Math.abs(deg - ang(now)) < 1, q = gray(j).toString(2); while (q.length < b) q = '0' + q; var px = cx + r * Math.cos(deg * D), py = cy - r * Math.sin(deg * D); K.dot(ctx, px, py, on ? 7 : 4.5, on ? C.you : C.muted); K.text(ctx, q, cx + (r + (sm ? 13 : 20)) * Math.cos(deg * D), cy - (r + 15) * Math.sin(deg * D), on ? C.you : C.muted, K.NUMS); });
      var an = ang(now) * D; K.arrow(ctx, cx, cy, cx + (r - 9) * Math.cos(an), cy - (r - 9) * Math.sin(an), C.you, 3);
      if (!sm) K.text(ctx, 'המחוג של הגל', cx, cy + r + 38, C.muted, K.SMALL, 'center', true);
      /* the word that arrives, letter by letter */
      var got = Math.min(24, Math.floor(at) * b), lx = cv.w - (sm ? 14 : 60), lw = sm ? 58 : Math.min(118, (lx - cx - r - 44) / 3);      /* the letters end where the words of the dial begin */
      for (i = 0; i < 3; i++) { var cxl = lx - (i + 0.5) * lw, fu = K.clamp((got - i * 8) / 8, 0, 1); K.text(ctx, W[i], cxl, cy - (sm ? 14 : 20), fu >= 1 ? C.c : 'rgba(255,255,255,0.16)', 'bold ' + (sm ? 34 : 60) + 'px Assistant, Heebo, sans-serif'); L.round(ctx, cxl - lw * 0.36, cy + (sm ? 16 : 30), lw * 0.72, 5, 2.5, 'rgba(255,255,255,0.1)'); if (fu) L.round(ctx, cxl + lw * 0.36 - lw * 0.72 * fu, cy + (sm ? 16 : 30), Math.max(5, lw * 0.72 * fu), 5, 2.5, C.c); if (!sm) K.text(ctx, bits.substr(i * 8, 8), cxl, cy + 52, C.muted, K.NUMS); }
      K.text(ctx, 'שלוש אותיות, 24 ביטים, ' + all + ' סמלים', lx - 1.5 * lw, cy + (sm ? 40 : 78), C.text, K.SMALL, 'center', true);
      say('עם ' + n + ' מצבים, כל סמל נושא <b>' + (b === 1 ? 'ביט אחד' : b + ' ביטים') + '</b>. המילה "' + W + '" יוצאת ב-<b>' + all + '</b> סמלים.');
    });
  });

  /* =====================================================================================
     3. The channel: how wide the signal is, and the neighbours on both sides.
     ===================================================================================== */
  Campus.sim('t1-band', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), n = 4, r = 229, t = 0;
    var s = api.slider({ label: 'סמלים בשנייה', min: 40, max: 480, step: 1, value: 229, digits: 0, unit: ' מיליון', onInput: function (v) { r = v; } });
    var m = api.choice({ label: 'מצבים של הגל', options: [{ value: '2', label: '2' }, { value: '4', label: '4' }, { value: '8', label: '8' }, { value: '16', label: '16' }], value: '4', onChange: function (v) { n = +v; } });
    var say = L.say(api); api.note('הרוחב שהאות תופס הוא מספר הסמלים בשנייה כפול 1.25. התחום של לווייני תצפית: 8,025 עד 8,400 מגה-הרץ. מיד מעליו מאזינות האנטנות של חלליות רחוקות.');
    api.onState(function (q) { if (q.r) { r = q.r; s.set(r); } if (q.n) { n = q.n; m.set(String(n)); } });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), w = r * 1.25, mid = 8212.5, b = N.STATES[n] * r, ok = w <= 375, P = L.graph(ctx, { x: 6, y: sm ? 4 : 26, w: cv.w - 12, h: cv.h * (sm ? 0.62 : 0.64) }, { x: [7800, 8620], y: [0, 1], xt: sm ? [7900, 8200, 8500] : [7900, 8025, 8200, 8400, 8500], fx: function (v) { return K.fmt(v); }, xn: sm ? null : 'תדר, במגה-הרץ', xu: 'מגה-הרץ', pad: [12, 8, 12, sm ? 20 : 36] }, C), k, j;
      ctx.clearRect(0, 0, cv.w, cv.h); L.graph(ctx, { x: 6, y: sm ? 4 : 26, w: cv.w - 12, h: cv.h * (sm ? 0.62 : 0.64) }, { x: [7800, 8620], y: [0, 1], xt: sm ? [7900, 8200, 8500] : [7900, 8025, 8200, 8400, 8500], fx: function (v) { return K.fmt(v); }, xn: sm ? null : 'תדר, במגה-הרץ', xu: 'מגה-הרץ', pad: [12, 8, 12, sm ? 20 : 36] }, C);
      L.rect(ctx, P.X(8025), P.y0, P.X(8400) - P.X(8025), P.y1 - P.y0, 'rgba(110,230,170,0.10)'); L.rect(ctx, P.X(8400), P.y0, P.X(8450) - P.X(8400), P.y1 - P.y0, 'rgba(255,120,150,0.16)');
      K.line(ctx, P.X(8025), P.y0, P.X(8025), P.y1, C.c, 1.5, [5, 4]); K.line(ctx, P.X(8400), P.y0, P.X(8400), P.y1, C.c, 1.5, [5, 4]);
      /* the hump of the signal, alive with the bits */
      function hump(f) { var u = Math.abs(f - mid) / (w / 2), e = 0.2; return u < 1 - e ? 1 : u < 1 + e ? 0.5 + 0.5 * Math.cos(Math.PI * (u - 1 + e) / (2 * e)) : 0; }
      var pts = [], hot = []; for (k = 0; k <= 260; k++) { var f = 7800 + 820 * k / 260, z = hump(f), j2 = 0.035 + 0.03 * L.rnd(k, Math.floor(t * 9)) + z * (0.68 * (0.82 + 0.18 * L.rnd(k, 7 + Math.floor(t * 9)))); pts.push([P.X(f), P.Y(j2)]); }
      L.area(ctx, pts, P.y1, 'rgba(120,184,250,0.30)'); L.curve(ctx, pts, ok ? C.a : C.b, 2);
      if (!ok) { ctx.save(); ctx.beginPath(); ctx.rect(P.x0, P.y0, P.X(8025) - P.x0, P.y1 - P.y0); ctx.rect(P.X(8400), P.y0, P.x1 - P.X(8400), P.y1 - P.y0); ctx.clip(); L.area(ctx, pts, P.y1, 'rgba(255,110,140,0.55)'); ctx.restore(); }
      L.pill(ctx, 'התחום שלנו', P.X(8212), P.y0 + 16, C.c, { h: 20 }); if (sm) { L.pill(ctx, 'חלל עמוק', P.X(8520), P.y0 + 16, C.d, { h: 20, 'in': { x: 0, y: 0, w: cv.w, h: cv.h } }); } else { L.pill(ctx, 'חלליות רחוקות', P.X(8425), P.y0 + 40, C.d, { h: 20, 'in': { x: 0, y: 0, w: cv.w, h: cv.h } }); L.pill(ctx, 'קישורים על הקרקע', P.X(7905), P.y0 + 16, C.muted, { h: 20 }); }
      /* its width */
      var y = P.Y(0.36), a = K.clamp(P.X(mid - w / 2), P.x0, P.x1), c = K.clamp(P.X(mid + w / 2), P.x0, P.x1); K.arrow(ctx, (a + c) / 2 - 40, y, a, y, C.you, 2); K.arrow(ctx, (a + c) / 2 + 40, y, c, y, C.you, 2); L.pill(ctx, K.fmt(w, 0) + ' מגה-הרץ', (a + c) / 2, y, C.you, { h: 20 });
      var Y = cv.h * (sm ? 0.76 : 0.77), wd = sm ? cv.w - 28 : (cv.w - 110) / 2; L.meter(ctx, sm ? 14 : cv.w - 36 - wd, Y, wd, 'קצב', K.fmt(b, 0) + ' מגה-ביט בשנייה', b / 900, b >= 457 ? C.c : C.b, C, 457 / 900);
      L.meter(ctx, sm ? 14 : 36, sm ? Y + 32 : Y, wd, 'רוחב מהתחום', K.fmt(100 * w / 375, 0) + '%', w / 600, ok ? C.c : C.d, C, 375 / 600); if (!sm) K.text(ctx, 'הקו הדק בקצב: 457, מה שצריך להעביר עם קוד התיקון', cv.w - 36, Y + 36, C.muted, K.SMALL, 'right', true);
      say(K.fmt(r, 0) + ' מיליון סמלים בשנייה, ' + N.STATES[n] + (n === 2 ? ' ביט' : ' ביטים') + ' בכל סמל: <b>' + K.fmt(b, 0) + ' מגה-ביט בשנייה</b>. האות תופס <b>' + K.fmt(w, 0) + '</b> מגה-הרץ' + (ok ? ', ונכנס לתחום.' : ', ופולש לשכנים.'));
    });
  });

  /* =====================================================================================
     4. A real picture, squeezed for real: blocks of 8 by 8 in waves, and only the strong waves are kept.
     ===================================================================================== */
  var COS = [], u8, x8; for (u8 = 0; u8 < 8; u8++) for (x8 = 0; x8 < 8; x8++) COS.push((u8 ? 0.5 : Math.SQRT1_2) * Math.cos((2 * x8 + 1) * u8 * Math.PI / 16) * (u8 ? 1 : 0.5));
  function dct(src, W, H) {      /* waves of every block, one after the other */
    var out = new Float32Array(W * H), a = new Float32Array(64), bx, by, u, v, x, y;
    for (by = 0; by < H; by += 8) for (bx = 0; bx < W; bx += 8) {
      for (v = 0; v < 8; v++) for (u = 0; u < 8; u++) { var s = 0; for (x = 0; x < 8; x++) s += COS[u * 8 + x] * src[(by + v) * W + bx + x]; a[v * 8 + u] = s; }
      for (u = 0; u < 8; u++) for (v = 0; v < 8; v++) { s = 0; for (y = 0; y < 8; y++) s += COS[v * 8 + y] * a[y * 8 + u]; out[(by + v) * W + bx + u] = s; }
    } return out;
  }
  function idct(c, W, H) {
    var out = new Float32Array(W * H), a = new Float32Array(64), bx, by, u, v, x, y, s;
    for (by = 0; by < H; by += 8) for (bx = 0; bx < W; bx += 8) {
      for (u = 0; u < 8; u++) for (y = 0; y < 8; y++) { s = 0; for (v = 0; v < 8; v++) s += COS[v * 8 + y] * c[(by + v) * W + bx + u]; a[y * 8 + u] = s; }
      for (y = 0; y < 8; y++) for (x = 0; x < 8; x++) { s = 0; for (u = 0; u < 8; u++) s += COS[u * 8 + x] * a[y * 8 + u]; out[(by + y) * W + bx + x] = s; }
    } return out;
  }
  Campus.sim('t1-squeeze', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), k = 3, W = 240, H = 160, ch = null, src = null, pic = null, made = 0, big = null;
    var s = api.slider({ label: 'דחיסה', min: 1, max: 40, step: 1, value: 3, format: function (v) { return 'פי ' + v; }, onInput: function (v) { k = v; } });
    var say = L.say(api); api.note('צילום אמיתי של חווה בקנזס מגובה רב (USDA NAIP). הדחיסה מחושבת כאן, על הצילום עצמו, באותו רעיון של קובץ JPEG: כל ריבוע של 8 על 8 פיקסלים מתפרק לגלים, ונשמרים רק החזקים.');
    api.onState(function (q) { if (q.k) { k = q.k; s.set(k); } });
    function load() {
      if (ch) return; var im = S.shot('farm-1km', function () { load(); api.redraw(); }); if (!im) return;
      try { var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, im.width * 0.28, im.height * 0.28, im.width * 0.46, im.width * 0.46 * H / W, 0, 0, W, H); src = c; var d = x.getImageData(0, 0, W, H).data, i, a = [new Float32Array(W * H), new Float32Array(W * H), new Float32Array(W * H)]; for (i = 0; i < W * H; i++) { var r = d[4 * i], g = d[4 * i + 1], b = d[4 * i + 2]; a[0][i] = 0.299 * r + 0.587 * g + 0.114 * b - 128; a[1][i] = 0.564 * (b - a[0][i] - 128); a[2][i] = 0.713 * (r - a[0][i] - 128); } ch = a.map(function (z) { return dct(z, W, H); }); big = ch.map(function (z) { var q = new Float32Array(z.length), i; for (i = 0; i < z.length; i++) q[i] = Math.abs(z[i]); return q; }); } catch (e) { ch = null; }
    }
    function squeeze() {      /* keep one number out of k (a kept number costs a little more than a raw one, so a bit fewer) */
      if (!ch || made === k) return; made = k; var keep = k === 1 ? 1 : 0.86 / k, cut = 0, i, all = [], o; for (i = 0; i < big[0].length; i += 3) { all.push(big[0][i]); if (i % 2 === 0) { all.push(big[1][i] * 0.7); all.push(big[2][i] * 0.7); } } all.sort(function (a, b) { return b - a; }); cut = k === 1 ? 0 : all[Math.min(all.length - 1, Math.floor(all.length * keep))];
      o = ch.map(function (z, j) { var q = new Float32Array(z.length), m = j ? 0.7 : 1; for (i = 0; i < z.length; i++) q[i] = big[j][i] * m >= cut || (i % W % 8 === 0 && Math.floor(i / W) % 8 === 0 && k < 36) ? (cut ? Math.round(z[i] / Math.max(1, cut * 0.8)) * Math.max(1, cut * 0.8) : z[i]) : 0; return idct(q, W, H); });
      if (!pic) { pic = document.createElement('canvas'); pic.width = W; pic.height = H; } var x = pic.getContext('2d'), im = x.createImageData(W, H), d = im.data; for (i = 0; i < W * H; i++) { var y = o[0][i] + 128, b = o[1][i], r = o[2][i]; d[4 * i] = y + 1.402 * r; d[4 * i + 1] = y - 0.344 * b - 0.714 * r; d[4 * i + 2] = y + 1.772 * b; d[4 * i + 3] = 255; } x.putImageData(im, 0, 0);
    }
    api.onDraw(function () {
      load(); squeeze(); var ctx = cv.ctx, sm = L.small(cv), g = 8, pw = sm ? cv.w - 12 : (cv.w - 3 * g) / 2, ph = pw * H / W, bits = 6.912 / k, sec = bits / 0.4, all = 778 / k * 888 / 1000, need = all / 0.4 / 60;
      ctx.clearRect(0, 0, cv.w, cv.h); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'medium';
      function frame(im, x, y, w, h, t, c) { L.rect(ctx, x, y, w, h, '#1c2a1c'); if (im) ctx.drawImage(im, x, y, w, h); L.pill(ctx, t, x + w - 8, y + 16, c, { align: 'right', h: 20 }); }
      if (sm) { ph = Math.min(ph, cv.h * 0.66); ctx.save(); ctx.beginPath(); ctx.rect(6, 4, pw, ph); ctx.clip(); frame(pic, 6, 4, pw, pw * H / W, (k > 1 ? 'אחרי דחיסה פי ' + k : 'בלי דחיסה'), C.you); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(6, 4, pw * 0.36, ph); ctx.clip(); if (src) ctx.drawImage(src, 6, 4, pw, pw * H / W); ctx.restore(); K.line(ctx, 6 + pw * 0.36, 4, 6 + pw * 0.36, 4 + ph, '#fff', 2); L.pill(ctx, 'המקור', 12, 20, C.text, { align: 'left', h: 20 }); }
      else { ph = Math.min(ph, cv.h * 0.68); pw = ph * W / H; var x0 = (cv.w - 2 * pw - g) / 2; frame(src, x0 + pw + g, 6, pw, ph, 'הצילום המקורי', C.text); frame(pic, x0, 6, pw, ph, (k > 1 ? 'אחרי דחיסה פי ' + k : 'בלי דחיסה'), C.you); }
      var Y = ph + (sm ? 24 : 40), w2 = sm ? cv.w - 24 : (cv.w - 90) / 2; L.meter(ctx, sm ? 12 : cv.w - 30 - w2, Y, w2, 'הנתונים של הקפה אחת', K.fmt(all, 0) + ' מיליארד ביטים', all / 700, need <= 9.9 ? C.c : C.b, C, 230 / 700); L.meter(ctx, sm ? 12 : 30, sm ? Y + 32 : Y, w2, 'זמן שידור ב-400 מגה-ביט בשנייה', K.fmt(need, need < 10 ? 1 : 0) + ' דקות', need / 30, need <= 9.9 ? C.c : C.b, C, 9.9 / 30);
      if (!sm) K.text(ctx, 'תמונה אחת של 60 על 60 ק"מ: ' + K.fmt(bits, 1) + ' מיליארד ביטים, ' + K.fmt(sec, sec < 10 ? 1 : 0) + ' שניות של שידור', cv.w / 2, Y + 46, C.muted, K.SMALL, 'center', true);
      say((k > 1 ? 'דחיסה פי ' + k : 'בלי דחיסה') + ': תמונה אחת היא ' + K.fmt(bits, 1) + ' מיליארד ביטים, והקפה שלמה דורשת <b>' + K.fmt(need, need < 10 ? 1 : 0) + ' דקות</b> של שידור' + (need <= 9.9 ? '.' : ', יותר מהזמן שיש.'));
    });
  });
})();
