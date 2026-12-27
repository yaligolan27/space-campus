/* The small pictures of the glossary of this chapter. They are made of the same real things as the demonstrations of its topics: the launcher and the engines that were
   rendered from true models (c4-launcher.js, c0-nozzle.js), the empty suit of topic 1, NASA's photographs, the sky and the edge of the Earth.
   Each picture says one thing in one line, and it says it already at its first moment: who asked for less motion sees only that one. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, S = window.Sat3, L = window.Lab, R = window.Real, N = window.Nozzle, V = window.Launcher, D = Math.PI / 180, TAU = 2 * Math.PI;

  /* One picture: how high it is for its width, and draw(ctx, w, h, t, C, api) with t in seconds. A hand can also pull the time back, so a drawing remembers nothing from one moment to the next. */
  function pic(a, draw) {
    return function (host, api) {
      var cv = api.canvas(a), t = 0, seen = -1;
      api.onDraw(function () { cv.ctx.clearRect(0, 0, cv.w, cv.h); cv.ctx.imageSmoothingQuality = 'high'; draw(cv.ctx, cv.w, cv.h, t, api.colors, api); });
      api.loop(function (dt) { if (!dt) return; t = Math.max(0, t + dt); if (Math.abs(t - seen) < 0.03) return; seen = t; api.redraw(); });
    };
  }
  /* A story of T seconds that is told again and again. u: where it is now. veil: how dark it is at the turn, so that nothing jumps; never at the very first moment. */
  function lap(t, T) { var u = t % T, e = 0.35; return { u: u, veil: u > T - e ? (u - T + e) / e : t > T && u < e ? 1 - u / e : 0 }; }
  function dark(ctx, r, v) { if (v > 0.01) { ctx.fillStyle = 'rgba(4,8,16,' + v.toFixed(2) + ')'; ctx.fillRect(r.x, r.y, r.w, r.h); } }
  /* Words on the page (T), and words on a picture, with a dark rim (word). They never leave the drawing: they move in from its edge, and get smaller when they are too long for it. */
  var T = L.label;
  function word(ctx, w, s, x, y, col, font, al) {
    font = font || K.SMALL; al = al || 'center'; var m = 8, tw = L.wide(ctx, s, font), px = parseFloat(/([\d.]+)px/.exec(font)[1]);
    if (tw > w - 2 * m) { font = font.replace(/[\d.]+px/, Math.max(9, px * (w - 2 * m) / tw).toFixed(1) + 'px'); tw = L.wide(ctx, s, font); }
    var l = al === 'center' ? x - tw / 2 : al === 'right' ? x - tw : x; R.word(ctx, s, x + Math.max(0, m - l) - Math.max(0, l + tw - w + m), y, col, font, true, al);
  }
  var INK = '#10142A';      /* on something bright: glowing gas, polished foil. It is the same by day and by night */
  /* photograph i of the ten engines (engine-row.webp, squares of 176 pixels) with round corners */
  function engine(ctx, i, x, y, s, api) { var im = S.shot('engine-row', function () { api.redraw(); }); if (im) R.inside(ctx, { x: x, y: y, w: s, h: s }, function () { ctx.drawImage(im, i * 176, 0, 176, 176, x, y, s, s); }, s * 0.24); }

  /* ---- topic 1: thrust, momentum, specific impulse ---- */
  Campus.gloss('g-thrust', pic(0.56, function (ctx, w, h, t, C, api) {          // a stage above the Earth throws gas back and is pushed forward
    var im = V.sheet(api), r = { x: 0, y: 0, w: w, h: h }, k = w / 32, x = w * 0.48, y = h * 0.3;
    R.inside(ctx, r, function () {
      N.sky(ctx, r, 60, api, 0.76); if (!im) return;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 2);                  // its nose is on the right
      V.fire(ctx, 0, 3.66 * k, 2.45 * k, 10.6 * k, t, 0); V.put(ctx, im, 'vac', 0, 0.02 * k, k); V.body(ctx, im, 'skin', 0, 0.3, -5 * k, k); V.put(ctx, im, 'nose', 0, -5 * k, k); ctx.restore();
      R.arrow(ctx, x + 10.9 * k, y, x + 15.6 * k, y, C.a, 4); word(ctx, w, 'דחף', x + 13.2 * k, y - 16, '#FFFFFF');
      R.arrow(ctx, x - 3.6 * k, h * 0.58, x - 12 * k, h * 0.58, C.b, 4); word(ctx, w, 'ṁ ק"ג גז בכל שנייה, במהירות vₑ', x, h * 0.58 + 17, '#FFFFFF');
    });
  }));

  /* The suit of topic 1 throws a ball, in slow motion. s: seconds since the ball left the hand (below 0 it is still pushed); n: how many balls it has. Its feet begin at (x, y), p pixels to a metre.
     Gives the places on the screen of the ball, and of a point in the net frame's place behind the back of the suit. */
  function toss(ctx, api, col, s, n, x, y, p) {
    var go = Math.max(0, s) * 0.35, rad = 0.087, who = H.thrower(x + 0.5 * go * p, y, p), k = Math.round(K.clamp(s < 0 ? 5 + s * 5.5 : 5 - (s - 0.3) * 6, 0, 5)), b = who.hand(s < 0 ? k : 5, rad), at = who.at([b[0] - 10.5 * go, 0.1, b[2]]);
    if (s >= 0) R.ball(ctx, at[0], at[1], rad * p, col); who.paint(ctx, api, col, rad, n - (s >= 0 ? 1 : 0), k, s < 0); return { ball: at, back: who.at([0.52, 0, 1.36]) };
  }
  Campus.gloss('g-action-reaction', pic(0.78, function (ctx, w, h, t, C, api) {      // as long as the hand pushes the ball, the ball pushes the hand: two equal forces
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t, 4.6), s = q.u - 1.3, p = h * 0.36, a = w * 0.17, on = s < 0, o;
    R.inside(ctx, r, function () {
      N.sky(ctx, r, 60, api, 0.86); o = toss(ctx, api, C.b, s < 0 ? s * 0.32 : s, 10, w * 0.54, h * 0.94, p);
      if (on) {
        R.arrow(ctx, o.ball[0] - 11, o.ball[1], o.ball[0] - 11 - a, o.ball[1], C.e, 4); R.arrow(ctx, o.back[0], o.ball[1], o.back[0] + a, o.ball[1], C.e, 4);
        word(ctx, w, 'על הכדור', o.ball[0] - 11 - a / 2, o.ball[1] - 16, '#FFFFFF'); word(ctx, w, 'על החליפה', o.back[0] + 3, o.ball[1] - 16, '#FFFFFF', K.SMALL, 'left');
      }
      word(ctx, w, on ? 'שני כוחות שווים, בכיוונים הפוכים' : 'הכדור עזב: אין יותר כוח', w / 2, 16, '#FFFFFF'); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-momentum', pic(0.98, function (ctx, w, h, t, C, api) {             // after the throw the ball carries as much one way as the suit the other way
    var q = lap(t + 1.12, 5), s = q.u - 1, r = { x: 0, y: 0, w: w, h: h - 60 }, p = r.h * 0.38, m = w / 2, y = h - 46, b = (m - 8) * (s < 0 ? L.ease(1 + s) : 1);
    R.inside(ctx, r, function () {
      N.sky(ctx, r, 60, api, 0.86); toss(ctx, api, C.b, s < 0 ? s * 0.9 : s, 1, w * 0.56, r.h * 0.96, p); word(ctx, w, 'תנע שווה לכל צד: הסכום נשאר אפס', m, 16, '#FFFFFF'); dark(ctx, r, q.veil);
    });
    ctx.save(); ctx.globalAlpha = 1 - q.veil; if (b > 3) { H.round(ctx, m - 1.5 - b, y - 6, b, 12, Math.min(5, b / 2), C.b); H.round(ctx, m + 1.5, y - 6, b, 12, Math.min(5, b / 2), C.you); } ctx.restore();
    [['הכדור', '5 ק"ג · 10 מ/ש', w * 0.25, C.b], ['החליפה', '100 ק"ג · 0.5 מ/ש', w * 0.75, C.you]].forEach(function (o) { T(ctx, o[0], o[2], y + 18, o[3]); T(ctx, o[1], o[2], y + 34, C.text); });
  }));
  Campus.gloss('g-impulse', pic(0.76, function (ctx, w, h, t, C, api) {              // a strong short push and a weak long one: the same area
    var x0 = 24, x1 = w - 4, y0 = 30, y1 = h - 22, W = x1 - x0, Q = y1 - y0, now = ((t + 5.2) % 7.4) / 5, B = [[0.03, 0.15, 0.96, C.b], [0.26, 0.72, 0.96 * 0.15 / 0.72, C.you]], low = y1 - B[1][2] * Q, s = 30;
    T(ctx, 'שטחים שווים: אותו מתקף', w / 2, 10, C.text);
    B.forEach(function (b) {
      var x = x0 + b[0] * W, y = y1 - b[2] * Q, f = K.clamp((now - b[0]) / b[1], 0, 1); ctx.fillStyle = b[3].slice(0, 7) + '30'; ctx.fillRect(x, y, b[1] * W, b[2] * Q); ctx.fillStyle = b[3]; ctx.fillRect(x, y, b[1] * W * f, b[2] * Q); ctx.strokeStyle = b[3]; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, b[1] * W, b[2] * Q);
    });
    engine(ctx, 3, x0 + 0.23 * W, y0 + 3, s, api); T(ctx, 'חזק וקצר', x0 + 0.23 * W + s + 7, y0 + 3 + s / 2, C.b, K.SMALL, 'left');
    engine(ctx, 8, x0 + 0.36 * W, low - s - 7, s, api); T(ctx, 'חלש וארוך', x0 + 0.36 * W + s + 7, low - 7 - s / 2, C.you, K.SMALL, 'left');
    K.line(ctx, x0, y0, x0, y1, C.muted, 1.5); K.line(ctx, x0, y1, x1, y1, C.muted, 1.5); T(ctx, 'הזמן', (x0 + x1) / 2, h - 9, C.muted); ctx.save(); ctx.translate(11, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); K.text(ctx, 'הדחף', 0, 0, C.muted, K.SMALL, 'center', true); ctx.restore();
  }));
  /* One kilogram in each engine, and each of them pushes with the weight of one kilogram: how many seconds it lasts is its specific impulse. */
  var ROW = [[0, 'גז קר', 70, 'c'], [1, 'הידרזין', 225, 'b'], [4, 'נפט וחמצן', 340, 'b'], [6, 'מימן וחמצן', 450, 'b'], [8, 'מנוע הול', 1800, 'you'], [9, 'מנוע יוני', 3000, 'you']];
  Campus.gloss('g-isp', pic(0.94, function (ctx, w, h, t, C, api) {
    var u = t % 9, now = u < 1.5 ? 3000 : Math.min(3000, (u - 1.5) / 5 * 3000), top = 24, d = (h - top) / 6, s = Math.min(26, d - 4), x0 = w * 0.43, W = w - x0 - 46;
    T(ctx, 'כמה שניות ק"ג דלק מחזיק את משקלו', w / 2, 9, C.text);
    ROW.forEach(function (e, i) {
      var y = top + (i + 0.5) * d, a = e[2] / 3000 * W, b = Math.min(now, e[2]) / 3000 * W, col = C[e[3]]; engine(ctx, e[0], x0 - 8 - s, y - s / 2, s, api); K.text(ctx, e[1], x0 - 14 - s, y, C.text, K.SMALL, 'right', true);
      H.round(ctx, x0, y - 6, Math.max(3, a), 12, Math.min(4, a / 2), col.slice(0, 7) + '30'); if (b > 1) H.round(ctx, x0, y - 6, b, 12, Math.min(4, b / 2), col); K.text(ctx, K.fmt(e[2], 0), x0 + a + 5, y, C.text, K.NUMS, 'left');
    });
  }));

  /* ---- topics 2 and 3: the pressure at the exit, the nozzle, the gas in the chamber ---- */
  /* The engine of a first stage above its own fire. (cx, ye): the middle of its exit; s: pixels in a metre; r: the picture it stands in; pa: the air around it, in pascal. */
  var SL = { left: 0.7485, w: 1.3636, h: 2.3818, re: 0.55, pe: 60000, area: 0.95 }, BELL = N.bell(SL.area / (Math.PI * 0.127 * 0.127)), GAS = N.flow(BELL);
  function firing(ctx, r, cx, ye, s, pa, t, api) {
    var k = SL.re * s / BELL.re, L0 = BELL.L * k; ctx.save(); ctx.translate(cx, ye - L0); ctx.rotate(Math.PI / 2);
    N.gas(ctx, { k: k, sh: BELL, fl: GAS, pc: SL.pe / GAS.pe, pa: pa, t: t, from: L0 - 2, end: r.y + r.h - ye + L0, half: r.w / 2 }); ctx.restore();
    R.pic(ctx, 'engine-sl', { x: cx - SL.left * s, y: ye - SL.h * s, w: SL.w * s, h: SL.h * s }, api);
  }
  Campus.gloss('g-pressure-thrust', pic(0.96, function (ctx, w, h, t, C, api) {      // the gas presses on what is behind the exit, and the air presses back; the higher, the less of it
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t, 10), hk = 46 * L.ease(K.clamp((q.u - 1.2) / 6.2, 0, 1)), pa = H.pAir(hk), F = (280 * 2980 + (SL.pe - pa) * SL.area) / 1000, s = h * 0.42 / SL.h, x = w / 2, ye = 30 + SL.h * s, d = SL.re * s + 17, a = 36 * SL.pe / H.P0, b = 36 * pa / H.P0;
    R.inside(ctx, r, function () {
      N.sky(ctx, r, hk, api, 0.8); N.shade(ctx, r, 40); N.shade(ctx, r, 62, true); firing(ctx, r, x, ye, s, pa, t, api);
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); [-1, 1].forEach(function (o) { ctx.moveTo(x + o * (SL.re * s + 3), ye); ctx.lineTo(x + o * (d + 22), ye); }); ctx.stroke(); ctx.restore();
      R.arrow(ctx, x - d, ye + 5, x - d, ye + 5 + a, C.b, 4); if (b > 3) R.arrow(ctx, x + d, ye + 5 + b, x + d, ye + 5, C.a, 4);
      word(ctx, w, 'לחץ הגז', x - d - 9, ye + 14, '#FFFFFF', K.SMALL, 'right'); word(ctx, w, 'לחץ האוויר', x + d + 9, ye + 14, '#FFFFFF', K.SMALL, 'left');
      word(ctx, w, hk < 3 ? 'ליד הקרקע: האוויר לוחץ בחזרה' : hk < 38 ? 'עולים: האוויר נחלש' : 'בריק: אין מי שילחץ בחזרה', w / 2, 15, '#FFFFFF'); word(ctx, w, 'הדחף: ' + K.fmt(F, 0) + ' אלף ניוטון', w / 2, h - 14, '#FFFFFF'); dark(ctx, r, q.veil);
    });
  }));
  var WAY = N.bell(9, { rc: 2.3, lc: 4.6 }), WAYF = N.flow(WAY);
  Campus.gloss('g-nozzle', pic(0.8, function (ctx, w, h, t, C) {                     // narrow, then wide: slower than sound before the throat, as fast as sound in it, faster behind it
    var k = w / 17.4, x = 5.6 * k + 4, y = h * 0.51, v = function (m) { return m * Math.sqrt((N.G + 1) / (2 + (N.G - 1) * m * m)); };
    N.cut(ctx, { x: x, y: y, k: k, sh: WAY, fl: WAYF, pc: 5e6, pa: 5e6 * WAYF.pe, t: t, end: w - x, half: 4.3 * k, wall: 6, feed: 0 });
    [-3.2, 0.1, WAY.L * 0.62].forEach(function (p, i) { var a = Math.max(5, 17 * v(WAYF.at(p, 'm'))), c = x + p * k; K.arrow(ctx, c - a / 2, y, c + a / 2, y, INK, Math.min(3, a * 0.2)); });
    K.line(ctx, x, y - 1.7 * k, x, y - 3.1 * k, C.text, 1.2); T(ctx, 'הצוואר', x, y - 3.8 * k, C.text); T(ctx, 'מאך 1', x, y + 3.3 * k, C.you);
    T(ctx, 'הגז מאיץ לכל אורך הנחיר', w / 2, 10, C.text); T(ctx, 'איטי מהקול', 3.1 * k, h - 10, C.muted); T(ctx, 'מהיר מהקול, עד מאך ' + K.fmt(WAYF.at(WAY.L, 'm'), 1), w - 4.8 * k, h - 10, C.you);
  }));
  Campus.gloss('g-expansion', pic(1.06, function (ctx, w, h, t, C, api) {            // the same nozzle at three heights
    var g = 5, a = (w - 2 * g) / 3, top = 24, H1 = h - top - 42, s = Math.min(a * 0.5 / SL.w, H1 * 0.4 / SL.h);
    T(ctx, 'אותו נחיר בשלושה גבהים', w / 2, 10, C.text);
    [['ליד הקרקע', 0.2, 'יתר', 'האוויר לוחץ'], ['4 ק"מ', 4.4, 'מותאמת', 'לחצים שווים'], ['בחלל', 60, 'חסר', 'הגז מתנפח']].forEach(function (o, i) {
      var r = { x: (2 - i) * (a + g), y: top, w: a, h: H1 }, x = r.x + a / 2;                      // from right to left, as one reads
      R.inside(ctx, r, function () { N.sky(ctx, r, o[1], api, 0.8); N.shade(ctx, r, 34); firing(ctx, r, x, r.y + 26 + SL.h * s, s, H.pAir(o[1]), t, api); R.word(ctx, o[0], x, r.y + 13, '#FFFFFF', K.SMALL, true, 'center'); }, 10);
      T(ctx, o[2], x, h - 27, C.you); T(ctx, o[3], x, h - 11, C.muted);
    });
  }));
  Campus.gloss('g-divergence', pic(0.8, function (ctx, w, h, t, C) {                 // the wider a cone opens, the more of the gas leaves sideways
    var a = 10 + 20 * L.wave(t + 1.2, 7), sh = N.cone(8, a, { rc: 2, lc: 2.4 }), k = w / 19.5, x = 4.4 * k + 4, y = h * 0.5, xe = x + sh.L * k, re = sh.re * k, i, u, b, deg = '\u2066' + Math.round(a) + '°\u2069';
    N.cut(ctx, { x: x, y: y, k: k, sh: sh, fl: N.flow(sh), pc: 5e6, pa: 1e5, t: t, plume: false, half: re + 2, wall: 5, feed: 0 });
    for (i = -2; i <= 2; i++) { u = i / 2 * 0.88; b = u * a * D; K.arrow(ctx, xe + 4, y + u * re, xe + 4 + 30 * Math.cos(b), y + u * re + 30 * Math.sin(b), i ? C.b : C.a, 2.4); }
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = C.text; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(xe - 2, y); ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x - k / Math.tan(a * D), y, k / Math.tan(a * D) + 2.4 * k, 0, a * D); ctx.stroke(); ctx.restore();
    T(ctx, 'חצי זווית הפתיחה: ' + deg, w / 2, 10, C.you); T(ctx, 'נשאר ' + K.fmt(50 * (1 + Math.cos(a * D)), 1) + '% מהדחף', w / 2, h - 10, C.text);
  }));
  Campus.gloss('g-regen', pic(0.82, function (ctx, w, h, t, C) {                      // cold fuel runs inside the wall from the exit to the chamber
    var sh = WAY, k = w / 17.4, x = 5.8 * k + 4, y = h * 0.5, th = 11, i, n = 60, side;
    N.cut(ctx, { x: x, y: y, k: k, sh: sh, fl: WAYF, pc: 5e6, pa: 5e6 * WAYF.pe, t: t, end: w - x, half: 4.6 * k, wall: th, feed: 0 });
    for (side = -1; side <= 1; side += 2) {
      var g = ctx.createLinearGradient(x + sh.L * k, 0, x - sh.lc * k, 0); g.addColorStop(0, C.a); g.addColorStop(0.45, C.a); g.addColorStop(1, C.b);
      ctx.save(); ctx.lineJoin = 'round'; ctx.beginPath();
      for (i = 0; i <= n; i++) { var p = sh.L - (sh.L + sh.lc) * i / n, m = Math.atan2(sh.r(p + 0.02) - sh.r(p - 0.02), 0.04), f = th * (p < 0 ? 1 : 1 - 0.4 * p / sh.L) * 0.55, X = x + p * k - Math.sin(m) * f, Y = y + side * (sh.r(p) * k + Math.cos(m) * f); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.strokeStyle = g; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2; ctx.setLineDash([3, 10]); ctx.lineDashOffset = -t * 26; ctx.stroke(); ctx.restore();
    }
    T(ctx, 'דלק קר זורם בתוך הדופן', w / 2, 10, C.a); T(ctx, 'ונכנס לתא כשהוא כבר חם', w / 2, h - 10, C.b);
  }));
  var ROOM = N.bell(6, { rc: 3, lc: 8.6 }), ROOMF = N.flow(ROOM);
  function bounce(u) { u = Math.abs(u) % 2; return u > 1 ? 2 - u : u; }                 // 0 to 1 and back, at a steady speed
  Campus.gloss('g-chamber', pic(0.74, function (ctx, w, h, t, C) {                    // hot molecules fly in all directions; the nozzle makes one stream of them
    var sh = ROOM, k = w / 17.8, x = 10 * k, y = h * 0.51, i, kinds = ['h2o', 'h2', 'co2', 'h2o', 'h2'];
    N.cut(ctx, { x: x, y: y, k: k, sh: sh, fl: ROOMF, pc: 5e6, pa: 5e6 * ROOMF.pe, t: t, end: w - x, half: 3.4 * k, wall: 6, feed: 0, glow: 0.62 });
    for (i = 0; i < 17; i++) { var a = i * 2.39996 + 0.5, v = 0.42 + 0.2 * ((i * 7) % 5) / 4; N.molecule(ctx, kinds[i % 5], x - sh.lc * k + 7 + bounce(i * 0.37 + t * v * Math.cos(a)) * (sh.lc - 3.4) * k, y + (bounce(i * 0.71 + t * v * 1.7 * Math.sin(a)) - 0.5) * (2 * sh.rc * k - 16), 3.6, a + t * 2); }
    for (i = 0; i < 9; i++) { var u = (t * 0.55 + i / 9) % 1, p = -2.6 + (sh.L + 4.6) * u * (0.55 + 0.45 * u), q = Math.min(p, sh.L); N.molecule(ctx, kinds[i % 5], x + p * k, y + ((i * 0.618 % 1) * 1.5 - 0.75) * sh.r(q) * k, 3.6, i + t * 2); }
    T(ctx, 'בתא: חום, תנועה לכל הכיוונים', w / 2, 10, C.text); T(ctx, 'בנחיר: זרם אחד', w - 5.2 * k, h - 10, C.b); T(ctx, 'תא השריפה', 5.4 * k, h - 10, C.muted);
  }));
  Campus.gloss('g-molar', pic(0.86, function (ctx, w, h, t, C, api) {                 // two gases of the same heat: the light molecules are three times as fast
    var s = w * 0.212 / N.TANK.r, top = 21, rad = N.TANK.r * s, y = top + N.TANK.mid * s;
    [['h2', 0.75, 'מימן: 2', 'מהיר פי 3', 78, C.a], ['h2o', 0.25, 'אדי מים: 18', 'איטי', 26, C.b]].forEach(function (o) {
      var x = w * o[1], i, g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, 'rgba(255,150,70,0.34)'); g.addColorStop(1, 'rgba(120,46,16,0.55)'); ctx.fillStyle = 'rgba(10,12,22,0.9)'; ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill(); ctx.fillStyle = g; ctx.fill();
      for (i = 0; i < 9; i++) {                                                               // a ball that bounces in a round room flies along chords of the same length
        var b = 0.25 + 0.95 * ((i * 0.618) % 1), Q = rad - 6, c = 2 * Q * Math.cos(b), d = i * 23 + t * o[4], n = Math.floor(d / c), f = d / c - n, A = i * 2.4 + n * (Math.PI - 2 * b), B = A + Math.PI - 2 * b;
        N.molecule(ctx, o[0], x + Q * (Math.cos(A) * (1 - f) + Math.cos(B) * f), y + Q * (Math.sin(A) * (1 - f) + Math.sin(B) * f), o[0] === 'h2' ? 3.2 : 4, i + t * 2);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(x - N.TANK.left * s, 0, N.TANK.w * s, top + N.TANK.cut * s); ctx.clip(); R.pic(ctx, 'tank-engine', { x: x - N.TANK.left * s, y: top, w: N.TANK.w * s, h: N.TANK.h * s }, api); ctx.restore();
      T(ctx, o[2], x, h - 26, o[5]); T(ctx, o[3], x, h - 10, C.text);
    });
    T(ctx, 'אותה טמפרטורה', w / 2, 10, C.text);
  }));

  /* ---- topic 4: the rocket equation ---- */
  /* the round tank of glass on its engine, full to the share f: (x, y) = the middle of its top, s = pixels in a metre */
  function flask(ctx, x, y, s, f, col, api) {
    var A = N.TANK, cy = y + A.mid * s; ctx.fillStyle = 'rgba(8,12,22,0.55)'; ctx.beginPath(); ctx.arc(x, cy, A.r * s, 0, TAU); ctx.fill(); N.liquid(ctx, x, cy, A.r * s, f, col); R.pic(ctx, 'tank-engine', { x: x - A.left * s, y: y, w: A.w * s, h: A.h * s }, api);
  }
  var SMALL = N.bell(40, { rc: 1.6, lc: 1 }), SMALLF = N.flow(SMALL);
  Campus.gloss('g-rocket-eq', pic(0.94, function (ctx, w, h, t, C, api) {            // four parts of mass of which three are propellant: each time it is twice as light it has gained the same speed
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t + 2.4, 9.4), f = 1 - K.clamp((q.u - 0.6) / 6.6, 0, 1), v = Math.log(4 / (1 + 3 * f)), s = h * 0.62 / N.TANK.h, x = w * 0.25, top = 34, ye = top + N.TANK.exit * s, k = N.TANK.re * s / SMALL.re, X = w * 0.53, Y = function (e) { return h - 30 - e / 1.386 * (h - 92); };
    R.inside(ctx, r, function () {
      N.sky(ctx, r, 60, api, 0.76);
      if (f > 0 && f < 1) { ctx.save(); ctx.translate(x, ye - SMALL.L * k); ctx.rotate(Math.PI / 2); N.gas(ctx, { k: k, sh: SMALL, fl: SMALLF, pc: 12000 / SMALLF.pe, pa: 40, t: t, from: SMALL.L * k - 2, end: SMALL.L * k + h - ye, half: w * 0.24 }); ctx.restore(); }
      flask(ctx, x, top, s, f, C.b, api);
      K.line(ctx, X, Y(0), X, Y(1.386), 'rgba(255,255,255,0.45)', 6); if (v > 0.004) K.line(ctx, X, Y(0), X, Y(v), C.you, 6);
      [[0, 'מלא: 0'], [0.693, 'קל פי 2: 0.69'], [1.386, 'קל פי 4: 1.39']].forEach(function (o) { K.line(ctx, X - 7, Y(o[0]), X + 7, Y(o[0]), '#FFFFFF', 2); word(ctx, w, o[1], X + 13, Y(o[0]), v >= o[0] - 0.004 ? C.you : '#FFFFFF', K.SMALL, 'left'); });
      K.dot(ctx, X, Y(v), 6, C.you); word(ctx, w, 'Δv, במהירויות פליטה', w / 2, 15, '#FFFFFF'); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-ln', pic(0.82, function (ctx, w, h, t, C) {                        // equal steps up, twice as far each time
    var x0 = 22, y0 = 28, y1 = h - 24, X = function (v) { return x0 + (v - 0.55) / 7.9 * (w - x0 - 8); }, Y = function (v) { return y1 - v / 2.3 * (y1 - y0); }, on = Math.floor(t / 1.5) % 3, pts = [], i;
    for (i = 0; i <= 80; i++) pts.push([X(1 + i * 7 / 80), Y(Math.log(1 + i * 7 / 80))]);
    K.line(ctx, x0, y0 - 4, x0, y1, C.line, 1.4); K.line(ctx, x0, y1, w - 4, y1, C.line, 1.4); H.curve(ctx, pts, C.a, 3);
    for (i = 0; i < 3; i++) { var a = Math.pow(2, i), l = i * Math.LN2, c = on === i ? 4 : 2.2; K.line(ctx, X(a), Y(l), X(2 * a), Y(l), C.muted, 1.3, [4, 3]); K.line(ctx, X(2 * a), Y(l), X(2 * a), Y(l + Math.LN2), C.you, c); K.line(ctx, X(2 * a), Y(l), X(2 * a), y1, C.line, 1, [3, 4]); K.dot(ctx, X(2 * a), Y(l + Math.LN2), 4, C.you); T(ctx, 'פי ' + 2 * a, X(2 * a), h - 10, C.text); T(ctx, '0.69', X(2 * a) + (i < 2 ? 6 : -6), Y(l + Math.LN2 / 2) + (i < 2 ? 5 : 4), C.you, K.NUMS, i < 2 ? 'left' : 'right'); }
    T(ctx, 'כל הכפלה מוסיפה 0.69', w / 2, 10, C.text);
  }));
  Campus.gloss('g-exponential', pic(0.66, function (ctx, w, h, t, C, api) {           // the same satellite with the tank it needs for one, two, three and four exhaust speeds: volumes 2.7, 7.4, 20 and 55
    var u = w / 28.4, on = 1 + (Math.floor((t + 3.2) / 1.6) % 4), x = 1.4 * u, base = h - 24, i;
    for (i = 0; i < 5; i++) {
      var rad = Math.exp(i / 3) * u, s = rad / N.TANK.r, cx = x + rad, top = base - N.TANK.cut * s, col = i === on ? C.you : C.muted; x += 2 * rad + 0.7 * u;
      if (!i) R.ball(ctx, cx, base - rad - 3, rad, C.you, 1);
      else { ctx.save(); ctx.beginPath(); ctx.rect(cx - N.TANK.left * s, 0, N.TANK.w * s, base); ctx.clip(); flask(ctx, cx, top, s, 0.97, C.b, api); ctx.restore(); }
      T(ctx, i ? String(i) : '0', cx, h - 10, i === on ? C.you : C.text);
    }
    T(ctx, ['', 'Δv של מהירות פליטה אחת: מסה פי 2.7', 'Δv של 2 מהירויות פליטה: מסה פי 7.4', 'Δv של 3 מהירויות פליטה: מסה פי 20', 'Δv של 4 מהירויות פליטה: מסה פי 55'][on], w / 2, 10, C.you);
  }));

  /* ---- topic 5: the way up ---- */
  Campus.gloss('g-staging', pic(0.8, function (ctx, w, h, t, C, api) {               // the boosters fall, the first stage falls, the upper stage goes on alone
    var im = V.sheet(api), r = { x: 0, y: 0, w: w, h: h }, q = lap(t, 9.6), u = q.u, k = h * 0.6 / V.LONG, x = w / 2, y = 34 + V.tall(9, 5) * k, hk = 0.6 + 6.4 * u * u, air = H.pAir(hk), z = 0.62, off = 2.6, cut = 5;
    function away(g, side, cx, cy, fn) { if (g > 1.5) return; ctx.save(); ctx.globalAlpha = 1 - L.ease((g - 0.9) / 0.6); ctx.translate(cx + side * (1.2 * g + 1.6 * g * g) * k, cy + 9 * k * g * g); ctx.rotate(side * 0.42 * g * g + 0.12 * g * side); ctx.translate(-cx, -cy); fn(); ctx.restore(); }
    R.inside(ctx, r, function () {
      N.sky(ctx, r, hk, api); if (!im) return; N.shade(ctx, r, 46);
      var ya = y - (V.FOOT + 9) * k, yb = ya - V.RING * k, g1 = u - off, g2 = u - cut;
      [-1, 1].forEach(function (side) {
        var X = x + side * 3.2 * k, Y = y + 0.3 * k; if (g1 < 0) { ctx.save(); ctx.translate(X, Y + 2.4 * z * k); ctx.scale(z, z); V.fire(ctx, 0, 0, 3.1 * k, 10 * k, t + side, air); ctx.restore(); }
        away(Math.max(0, g1), side, X, Y - 5 * k, function () { V.put(ctx, im, 'big', X, Y, z * k); V.put(ctx, im, 'skirt', X, Y, z * k); V.body(ctx, im, 'skin', X, Y - 1.65 * z * k + 0.3, Y - 10.4 * z * k, z * k); V.put(ctx, im, 'nose', X, Y - 10.4 * z * k, z * k); });
      });
      if (g2 < 0) V.fire(ctx, x, y + 1.25 * k, 3.1 * k, 10 * k, t, air); if (g2 > 0.5) { ctx.save(); ctx.globalAlpha = K.clamp((g2 - 0.5) / 0.3, 0, 1); V.fire(ctx, x, yb + 1.98 * k, 1.35 * k, 7 * k, t, 0); ctx.restore(); }
      if (g2 > 0) V.put(ctx, im, 'vac', x, yb + 0.02 * k, 0.54 * k);
      away(Math.max(0, g2), 1, x, y - 6 * k, function () { V.put(ctx, im, 'nine', x, y, k); V.put(ctx, im, 'skirt', x, y, k); V.body(ctx, im, 'skin', x, y - V.FOOT * k + 0.3, ya, k); V.put(ctx, im, 'inter', x, ya, k); });
      V.body(ctx, im, 'skin', x, yb + 0.3, yb - 5 * k, k); V.put(ctx, im, 'nose', x, yb - 5 * k, k);
      word(ctx, w, u < off ? 'שלב ראשון ושני מאיצי צד' : u < cut ? 'המאיצים התרוקנו ונופלים' : 'השלב הראשון נופל, השלב העליון ממשיך', w / 2, 16, '#FFFFFF'); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-gravity-loss', pic(0.78, function (ctx, w, h, t, C, api) {         // a thrust that only equals the weight burns propellant and gains nothing
    var im = V.sheet(api), r = { x: 0, y: 0, w: w, h: h }, q = lap(t, 4.8), s = Math.max(0, q.u - 0.9), k = h * 0.36 / V.LONG, y0 = h * 0.64, a = h * 0.17;
    R.inside(ctx, r, function () {
      N.stay(ctx, r, 0.7, api); if (!im) return; N.shade(ctx, r, 60, true);
      [[0.27, 1, 'הדחף שווה למשקל', 'המשגר מרחף במקום'], [0.73, 1.5, 'הדחף גדול פי 1.5', 'המשגר מטפס']].forEach(function (o) {
        var x = w * o[0], y = y0 - (o[1] - 1) * 0.5 * 9.81 * s * s * k, m = y - 13 * k, X = 5.2 * k; V.fire(ctx, x, y + 1.25 * k, 3.1 * k, 11 * k, t + o[0], 1e5); V.whole(ctx, im, x, y, k);
        R.arrow(ctx, x + X, m, x + X, m + a, C.e, 4); R.arrow(ctx, x - X, m, x - X, m - a * o[1], C.b, 4); word(ctx, w, 'משקל', x + X + 9, m + a * 0.5, '#FFFFFF', K.SMALL, 'left'); word(ctx, w, 'דחף', x - X - 9, m - a * 0.5, '#FFFFFF', K.SMALL, 'right');
        word(ctx, w, o[2], x, h - 30, '#FFFFFF'); word(ctx, w, o[3], x, h - 13, '#FFFFFF');
      });
      dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-gimbal', pic(0.86, function (ctx, w, h, t, C, api) {               // the engine tilts, the thrust passes beside the centre of mass, and the launcher turns
    var im = V.sheet(api), r = { x: 0, y: 0, w: w, h: h }, tall = V.tall(10, 5), k = h * 0.6 / tall, x = w * 0.5, y = h * 0.4, c = Math.cos(t * 1.1), dir = 7 * c * D, tilt = 13 * c * D, a = dir + tilt, J = [x - (tall / 2 - 1.2) * k * Math.sin(dir), y + (tall / 2 - 1.2) * k * Math.cos(dir)], side = c > 0 ? 1 : -1;
    function on(d) { return [J[0] - d * Math.sin(a), J[1] + d * Math.cos(a)]; }                    // d metres under the joint, on the line of the thrust
    R.inside(ctx, r, function () {
      N.stay(ctx, { x: 0, y: 0, w: w, h: h * 1.12 }, 8, api); if (!im) return; N.shade(ctx, r, 40, true); var E = on(4.2 * k), q = on(-19 * k);
      V.fire(ctx, E[0], E[1], 2.36 * k, 9 * k, t, H.pAir(9), a);
      ctx.save(); ctx.translate(J[0], J[1]); ctx.rotate(a); V.put(ctx, im, 'big', 0, 1.6 * k, k); ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.rotate(dir); V.ship(ctx, im, 0, tall / 2 * k, k, 10, 5); ctx.restore();
      K.line(ctx, E[0], E[1], q[0], q[1], 'rgba(20,8,0,0.45)', 4, [6, 5]); K.line(ctx, E[0], E[1], q[0], q[1], '#FF8A3C', 2.2, [6, 5]);
      K.dot(ctx, x, y, 8, '#0B1020'); K.ring(ctx, x, y, 8, '#FFC94A', 2.4); K.dot(ctx, x, y, 2.6, '#FFC94A');
      ctx.save(); ctx.globalAlpha = Math.min(1, Math.abs(c) * 4);                                 // the words change their side while the launcher stands straight, and there they are not seen
      word(ctx, w, 'מרכז הכובד', x + side * 30, y, '#FFD978', K.SMALL, side > 0 ? 'left' : 'right'); word(ctx, w, 'קו הדחף', q[0] + side * 12, Math.max(14, q[1] + 6), '#FFB27A', K.SMALL, side > 0 ? 'left' : 'right'); ctx.restore();
      word(ctx, w, 'הדחף עובר ליד מרכז הכובד, והמשגר מסתובב', w / 2, h - 14, '#FFFFFF');
    });
  }));

  Campus.gloss('g-maxq', pic(0.84, function (ctx, w, h, t, C, api) {                 // the pressure of the air on the launcher: it is fast enough and the air is still thick enough about a minute after the start
    var r = { x: 0, y: 0, w: w, h: h }, x0 = 10, x1 = w - 10, y1 = h - 24, y0 = 78, TOP = 130, now = 10 + ((t + 3.6) % 9) / 9 * (TOP - 26), pts = [], i;
    function high(s) { return 10.6 * Math.pow(s / 60, 2.6); } function q(s) { var z = high(s), v = 2.6 * z * 1000 / s, d = z < 11 ? 1.225 * Math.pow(1 - z / 44.33, 4.256) : 0.3639 * Math.exp(-(z - 11) / 6.34); return 0.5 * d * v * v; }
    var most = q(59.5), X = function (s) { return x0 + s / TOP * (x1 - x0); }, Y = function (v) { return y1 - v / most * (y1 - y0); };
    R.inside(ctx, r, function () {
      L.keep(ctx, 'air', r, [], function (c) { for (var j = 0; j < w; j += 2) { var a = K.clamp(high(Math.max(0, (j - x0) / (x1 - x0) * TOP)) / 45, 0, 1), g = c.createLinearGradient(0, 0, 0, h), n = 1 - L.ease(Math.sqrt(a)); g.addColorStop(0, 'rgb(' + [Math.round(26 * n), Math.round(74 * n + 2), Math.round(150 * n + 8)].join(',') + ')'); g.addColorStop(1, 'rgb(' + [Math.round(96 * n + 4), Math.round(146 * n + 8), Math.round(206 * n + 18)].join(',') + ')'); c.fillStyle = g; c.fillRect(j, 0, 2.6, h); } }, 'map');
      for (i = 1; i <= 65; i++) pts.push([X(i * 2), Y(q(i * 2))]);
      ctx.beginPath(); ctx.moveTo(x0, y1); pts.forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.lineTo(x1, y1); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,0.20)'; ctx.fill(); H.curve(ctx, [[x0, y1]].concat(pts), '#FFFFFF', 2.4); K.line(ctx, x0, y1, x1, y1, 'rgba(255,255,255,0.7)', 1.2);
      K.line(ctx, X(59.5), y0, X(59.5), y1, 'rgba(255,255,255,0.7)', 1.2, [4, 4]); word(ctx, w, 'Max Q, כדקה אחרי ההמראה', X(59.5), 34, C.you); word(ctx, w, 'לחץ האוויר על המשגר', w / 2, 14, '#FFFFFF'); word(ctx, w, 'הזמן', w / 2, h - 11, '#FFFFFF');
      H.rocket(ctx, X(now) + 10, Y(q(now)) - 18, 40, C, 0.5, 1);     // its tail is at the point of the curve
    });
  }));
  Campus.gloss('g-gravity-turn', pic(0.72, function (ctx, w, h, t, C, api) {         // straight up, a small tilt, and then gravity bends the path down to the horizon
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t + 4.2, 8.4), u = Math.min(1, q.u / 7), P = [], i, a = 90, x = 0, y = 0;
    for (i = 0; i <= 60; i++) { P.push([x, y, a]); a = i < 9 ? 90 : i < 13 ? 90 - (i - 8) * 2.5 : Math.max(2, a - 1.05 - 0.75 * Math.sin((i - 13) / 47 * Math.PI)); x += Math.cos(a * D); y += Math.sin(a * D); }
    var end = P[60], s = Math.min((w - 74) / end[0], (h - 66) / end[1]), at = function (p) { return [26 + p[0] * s, h - 30 - p[1] * s]; }, n = Math.round(u * 60), here = P[n], z = at(here);
    R.inside(ctx, r, function () {
      N.stay(ctx, r, 1.2, api); N.shade(ctx, r, 44); H.curve(ctx, P.map(at), 'rgba(255,255,255,0.85)', 2, [2, 5]); H.rocket(ctx, z[0], z[1], 46, C, (90 - here[2]) * D, 1);
      word(ctx, w, n < 9 ? 'עולים ישר למעלה' : n < 16 ? 'הטיה קטנה, פעם אחת' : 'הכבידה מכופפת את המסלול לאופק', w / 2, 16, '#FFFFFF'); dark(ctx, r, q.veil);
    });
  }));
  Campus.gloss('g-liquid', pic(1.06, function (ctx, w, h, t, C, api) {               // two cold liquids, two pumps, one engine
    var im = V.sheet(api), r = { x: 0, y: 0, w: w, h: h }, q = lap(t, 9), k = h / 18.6, x = w * 0.5, top = 12, yb = top + 8.6 * k, yp = yb + 1.25 * k, ye = yb + 2.6 * k, full = 0.92 - 0.6 * q.u / 9, low = 0.36, ym = yb - (8.6 - 1.06) * k * low;
    R.inside(ctx, r, function () {
      N.stay(ctx, { x: 0, y: 0, w: w, h: h * 1.1 }, 8, api); if (!im) return; V.fire(ctx, x, ye + 2.6 * k, 2.36 * k, 7 * k, t, H.pAir(9));
      [[-1, C.a], [1, C.b]].forEach(function (o) {                                               // a pipe from each tank to its pump, and from the pump to the engine
        [['#39424F', 6], [o[1], 3.4]].forEach(function (z) { ctx.strokeStyle = z[0]; ctx.lineWidth = z[1] * k / 11; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x + o[0] * 0.95 * k, yb - 0.1 * k); ctx.lineTo(x + o[0] * 0.95 * k, yp); ctx.lineTo(x + o[0] * 0.3 * k, ye + 0.1 * k); ctx.stroke(); });
      });
      V.put(ctx, im, 'big', x, ye, k); V.tanks(ctx, im, x, yb, top, k, full, low, C.b, C.a);
      [-1, 1].forEach(function (o) { var X = x + o * 1.0 * k, g = ctx.createRadialGradient(X - 0.2 * k, yp - 0.25 * k, 0, X, yp, 0.72 * k), i; g.addColorStop(0, '#F1F5FA'); g.addColorStop(0.6, '#98A4B4'); g.addColorStop(1, '#4A5563'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, yp, 0.7 * k, 0, TAU); ctx.fill(); for (i = 0; i < 6; i++) { var a = o * t * 9 + i * TAU / 6; K.line(ctx, X + 0.12 * k * Math.cos(a), yp + 0.12 * k * Math.sin(a), X + 0.55 * k * Math.cos(a + 0.5), yp + 0.55 * k * Math.sin(a + 0.5), '#27303C', 1.6); } });
      [['מחמצן קר', ym - 2.6 * k, -1, 1.7], ['דלק', yb - 1.2 * k, -1, 1.7], ['משאבות', yp, 1, 1.8], ['מנוע', ye + 1.5 * k, 1, 1.4]].forEach(function (o) { var X = x + o[2] * o[3] * k, Z = x + o[2] * 3.4 * k; K.line(ctx, X, o[1], Z, o[1], 'rgba(255,255,255,0.85)', 1.3); word(ctx, w, o[0], Z + o[2] * 5, o[1], '#FFFFFF', K.SMALL, o[2] > 0 ? 'left' : 'right'); });
      dark(ctx, r, q.veil);
    });
  }));

  /* ---- topic 6: the kinds of engines ---- */
  Campus.gloss('g-grain', pic(0.86, function (ctx, w, h, t, C, api) {                 // the motor of topic 6, cut across: it burns from the star outwards
    var G = H.grain, im = G.parts(api), q = lap(t + 1.6, 9), p = K.clamp((q.u - 0.5) / 7, 0, 1), heat = L.ease(K.clamp(q.u / 0.5, 0, 1)) * L.ease(K.clamp((8.2 - q.u) / 0.7, 0, 1)), W; if (!im) return;
    W = G.across(im, { q: h * 0.33, s: G.SHAPE.star, p: p * 0.96, heat: heat, t: t }); ctx.save(); ctx.globalAlpha = 1 - q.veil; ctx.drawImage(G.sheet, w / 2 - W / 2, h / 2 - W / 2, W, W); ctx.restore();
    T(ctx, 'דלק ומחמצן בגוש אחד', w / 2, 10, C.text); T(ctx, 'צורת החור קובעת את הדחף', w / 2, h - 10, C.b);
  }));
  Campus.gloss('g-mono', pic(0.75, function (ctx, w, h, t, C, api) {                  // hydrazine meets the grains of the catalyst and leaves as hot gas
    var r = { x: 0, y: 0, w: w, h: h }, i, u, x, a, y = 0.5 * h;
    R.inside(ctx, r, function () {
      if (!R.pic(ctx, 'engine-mono', r, api)) return;
      ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = C.a; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(0.165 * w, y); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.8; ctx.setLineDash([3, 8]); ctx.lineDashOffset = -t * 24; ctx.stroke(); ctx.setLineDash([]);
      ctx.globalCompositeOperation = 'lighter'; var g = ctx.createRadialGradient(0.53 * w, y, 2, 0.53 * w, y, 0.46 * w); g.addColorStop(0, 'rgba(255,196,120,0.75)'); g.addColorStop(0.35, 'rgba(255,140,64,0.34)'); g.addColorStop(1, 'rgba(255,110,40,0.04)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0.535 * w, y - 0.034 * h); for (i = 0; i <= 12; i++) ctx.lineTo((0.535 + 0.425 * i / 12) * w, y - (0.034 + 0.236 * Math.pow(i / 12, 0.72)) * h); for (i = 12; i >= 0; i--) ctx.lineTo((0.535 + 0.425 * i / 12) * w, y + (0.034 + 0.236 * Math.pow(i / 12, 0.72)) * h); ctx.closePath(); ctx.fill();
      for (i = 0; i < 70; i++) { u = (t * 1.1 + i * 0.61803) % 1; x = 0.44 + 0.60 * u * (0.45 + 0.55 * u); a = (((i * 0.7548) % 1) * 2 - 1) * 0.86; var hy = function (z) { return z < 0.535 ? 0.05 + (0.535 - z) * 0.9 : 0.034 + 0.236 * Math.pow((z - 0.535) / 0.425, 0.72); }, z = x + 0.022 + 0.05 * u; ctx.strokeStyle = 'rgba(255,' + Math.round(214 - 74 * u) + ',' + Math.round(160 - 100 * u) + ',' + (0.42 * Math.sin(Math.PI * Math.min(1, u + 0.12))).toFixed(2) + ')'; ctx.lineWidth = 0.9 + 1.4 * u; ctx.beginPath(); ctx.moveTo(x * w, y + a * hy(x) * h); ctx.lineTo(z * w, y + a * hy(z) * h); ctx.stroke(); }
      ctx.restore();
      word(ctx, w, 'נוזל אחד, בלי מחמצן ובלי להבה', w / 2, 15, '#FFFFFF'); word(ctx, w, 'הידרזין', 0.02 * w, h * 0.8, C.a, K.SMALL, 'left'); word(ctx, w, 'זרז', 0.32 * w, h * 0.8, '#FFB27A'); word(ctx, w, 'גז חם', 0.8 * w, h * 0.9, '#FFD9A0');
    });
  }));
  var PAIR = N.bell(5, { rc: 2.4, lc: 4.4 }), PAIRF = N.flow(PAIR);
  Campus.gloss('g-hypergolic', pic(0.78, function (ctx, w, h, t, C) {                 // the two liquids meet and light by themselves, again and again
    var u = (t + 0.4) % 6, fire = u < 3 ? 1 : u < 3.5 ? 1 - (u - 3) / 0.5 : u > 5.15 ? K.clamp((u - 5.15) / 0.2, 0, 1) : 0, open = u < 3 || u > 4.4, k = w / 19, feed = 2.9 * k, x = feed + 5.6 * k, y = h * 0.51, rc = PAIR.rc * k + 6, x0 = x - PAIR.lc * k, head = u > 4.4 ? K.clamp((u - 4.4) / 0.45, 0, 1) : 1, jet = u > 4.4 ? K.clamp((u - 4.85) / 0.3, 0, 1) : open ? 1 : 0;
    N.cut(ctx, { x: x, y: y, k: k, sh: PAIR, fl: PAIRF, pc: 1e6, pa: 1e6 * PAIRF.pe, t: t, end: w - x, half: 4 * k, wall: 6, feed: feed, glow: fire });
    [[-0.52, C.b], [0.52, C.a]].forEach(function (o) {
      var Y = y + o[0] * rc; if (!open) return; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = o[1]; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(0, Y); ctx.lineTo((x0 - 3) * head, Y); ctx.stroke(); ctx.setLineDash([3, 9]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]);
      if (jet > 0) { ctx.strokeStyle = o[1]; ctx.lineWidth = 2.6; ctx.globalAlpha = 1 - 0.55 * fire; ctx.beginPath(); ctx.moveTo(x0 + 1, Y); ctx.lineTo(x0 + 1 + 1.7 * k * jet, Y + (y - Y) * jet); ctx.stroke(); } ctx.restore();
    });
    T(ctx, 'נפגשים, ונדלקים מעצמם', w / 2, 10, C.text); T(ctx, 'דלק', 1.6 * k, y - 0.52 * rc - 15, C.b); T(ctx, 'מחמצן', 1.5 * k, y + 0.52 * rc + 15, C.a); T(ctx, 'בלי מצת', w / 2, h - 10, C.muted);
  }));
  Campus.gloss('g-cold-gas', pic(0.84, function (ctx, w, h, t, C, api) {              // two puffs at opposite corners: a turn, and no way
    var r = { x: 0, y: 0, w: w, h: h }, q = lap(t + 0.35, 8), T1 = 0.8, W0 = 34, u = q.u, on = u < T1 ? 1 : u > 5 && u < 5 + T1 ? -1 : 0, ang = u < T1 ? W0 * u * u / 2 / T1 : u < 5 ? W0 * (u - T1 / 2) : u < 5 + T1 ? W0 * (5 - T1 / 2) + W0 * ((u - 5) - (u - 5) * (u - 5) / 2 / T1) : W0 * 5, p = h / 5.6, a = ang * D, x = w / 2, y = h / 2;
    R.inside(ctx, r, function () {
      R.pic(ctx, 'see-bay', R.cover(r, 1, 0.3, 0.55), api); ctx.fillStyle = 'rgba(4,8,18,0.42)'; ctx.fillRect(0, 0, w, h); N.shade(ctx, r, 40); N.shade(ctx, r, 40, true);
      S.draw(ctx, { cam: R.above(r, p), items: S.move(S.sat({ wing: 0 }), [0, 0, 0], S.turn([0, 0, 1], ang + 60)), sun: [-0.45, 0.35, -0.8], shine: 0.5, amb: 0.34 });
      if (on) [1, -1].forEach(function (o) {                                                      // a puff leaves along the side of the body; the push on the corner is the other way
        for (var i = 0; i < 9; i++) { var v = (t * 1.6 + i / 9) % 1, d = 0.55 + 1.5 * v, e = 0.5, g, z = a + 60 * D, X = x + p * o * (Math.cos(z) * d * on - Math.sin(z) * e), Y = y - p * o * (Math.sin(z) * d * on + Math.cos(z) * e), m = p * (0.07 + 0.3 * v); g = ctx.createRadialGradient(X, Y, 0, X, Y, m); g.addColorStop(0, 'rgba(255,255,255,' + (0.75 * (1 - v)).toFixed(2) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(X - m, Y - m, 2 * m, 2 * m); }
      });
      word(ctx, w, 'שתי נשיפות בפינות הפוכות', w / 2, 15, '#FFFFFF'); word(ctx, w, 'הלוויין מסתובב ולא זז ממקומו', w / 2, h - 14, '#FFFFFF'); dark(ctx, r, q.veil);
    });
  }));
  /* dots of light that fly over a photograph: n of them, at(i, u) = [x, y, size, how bright] for the i-th at the part u of its way */
  function sparks(ctx, n, t, speed, col, at) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (var i = 0; i < n; i++) { var z = at(i, (t * speed + i * 0.61803) % 1), g = ctx.createRadialGradient(z[0], z[1], 0, z[0], z[1], z[2] * 2.4); g.addColorStop(0, 'rgba(255,255,255,' + (0.95 * z[3]).toFixed(2) + ')'); g.addColorStop(0.35, 'rgba(' + col + ',' + (0.8 * z[3]).toFixed(2) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); ctx.fillStyle = g; ctx.fillRect(z[0] - z[2] * 2.4, z[1] - z[2] * 2.4, z[2] * 4.8, z[2] * 4.8); } ctx.restore(); }
  Campus.gloss('g-ion', pic(0.76, function (ctx, w, h, t, C, api) {                   // the engine of Deep Space 1 at work: charged grids shoot ions out
    var r = { x: 0, y: 0, w: w, h: h };
    R.inside(ctx, r, function () {
      R.pic(ctx, 'engine-ion', R.cover(r, 960 / 733, 0.5, 0.5), api); N.shade(ctx, r, 44); N.shade(ctx, r, 44, true);
      sparks(ctx, 16, t, 0.55, '120,200,255', function (i, u) { var a = ((i * 0.7548) % 1) * 2 - 1, z = u * u; return [w * (0.485 + 0.56 * z), h * (0.485 + a * (0.085 + 0.075 * z)), 1.7, Math.min(1, u * 5) * (1 - 0.6 * z)]; });
      word(ctx, w, 'רשתות טעונות יורות את היונים', w / 2, 15, '#FFFFFF'); word(ctx, w, '30 ק"מ בשנייה', w * 0.74, h - 14, '#FFFFFF');
    });
  }));
  Campus.gloss('g-hall', pic(0.76, function (ctx, w, h, t, C, api) {                  // a Hall engine at work: electrons run around in the ring, and their field shoots the ions out
    var r = { x: 0, y: 0, w: w, h: h };
    R.inside(ctx, r, function () {
      R.pic(ctx, 'engine-hall', R.cover(r, 960 / 724, 0.5, 0.5), api); N.shade(ctx, r, 40); N.shade(ctx, r, 40, true);
      sparks(ctx, 14, t, 0.5, '140,210,255', function (i, u) { var a = i * 2.39996, z = u * u; return [w * (0.55 + 0.092 * Math.cos(a) * (1 - 0.4 * z) - 0.52 * z), h * (0.55 + 0.25 * Math.sin(a) * (1 - 0.45 * z)), 1.7, Math.min(1, u * 5) * (1 - 0.7 * z)]; });
      for (var i = 0; i < 9; i++) { var a = i * TAU / 9 + t * 1.6; K.dot(ctx, w * (0.55 + 0.083 * Math.cos(a)), h * (0.548 + 0.24 * Math.sin(a)), 3.4, '#3A2600'); K.dot(ctx, w * (0.55 + 0.083 * Math.cos(a)), h * (0.548 + 0.24 * Math.sin(a)), 2.3, '#FFC93C'); }
      word(ctx, w, 'אלקטרונים לכודים בטבעת', w / 2, 15, '#FFE2A0'); word(ctx, w, 'היונים נורים החוצה', w * 0.3, h - 14, '#FFFFFF');
    });
  }));
  Campus.gloss('g-sail', pic(0.86, function (ctx, w, h, t, C, api) {                  // sunlight bounces off thin foil on four booms, and pushes it
    var r = { x: 0, y: 0, w: w, h: h }, go = 0.35 * L.wave(t, 12), sail = [], i, box = function (p, q, s, o) { sail.push(Object.assign({ m: 'box', M: S.mat([p[0] - go, p[1], p[2]], q, s) }, o)); };
    R.inside(ctx, r, function () {
      N.sky(ctx, r, 60, api, 0.7); var cam = S.orbitCam({ x: 0, y: 0, w: w, h: h, dist: 10, yaw: -38, pitch: 12, fov: 34, at: [0, 1.0, 0.05] }), sun = [w * 0.1, h * 0.27];
      for (i = 0; i < 2; i++) box([0.02, 0, 0], S.turn([1, 0, 0], 45 + 90 * i), [0.03, 0.035, 4.9], { c: '#aeb8c4', metal: 0.7, r: 0.35 });
      box([0, 0, 0], null, [0.012, 3.46, 3.46], { k: 1, c: '#e9edf3', metal: 0.92, r: 0.2, rep: [3, 3] }); box([-0.2, 0, 0], null, [0.3, 0.26, 0.26], { c: '#d6a437', metal: 0.9, r: 0.3 });
      S.draw(ctx, { cam: cam, items: sail, sun: [0.86, 0.1, -0.5], shine: 0.7, amb: 0.42, earth: [0, 0, 1] }); R.sun(ctx, sun[0], sun[1], h * 0.075, api);
      [[1.15, -0.95], [1.15, 0.55]].forEach(function (o, j) {                                       // light that comes from the Sun, and light that goes back
        var p = cam.at([0.05 - go, o[0], o[1]]), X = w * 0.27, Y = X * 0.42, u = (t * 0.45 + j * 0.5) % 1, e = 0.3; ctx.save(); ctx.globalAlpha = 0.9; R.arrow(ctx, p[0] - X, p[1] - Y, p[0], p[1], C.you, 2.4); ctx.globalAlpha = 0.6; R.arrow(ctx, p[0] - 3, p[1] + 5, p[0] - X * 0.8, p[1] + 5 + Y * 0.8, C.you, 2.4); ctx.restore();
        var q = u < 0.5 ? [p[0] - X * (1 - 2 * u), p[1] - Y * (1 - 2 * u)] : [p[0] - 3 - X * 0.8 * (2 * u - 1), p[1] + 5 + Y * 0.8 * (2 * u - 1)]; K.dot(ctx, q[0], q[1], 3, '#FFFFFF');
      });
      var m = cam.at([-go, 0.1, -0.05]); K.arrow(ctx, m[0], m[1], m[0] + w * 0.17, m[1], INK, 4); K.text(ctx, 'דחף', m[0] + w * 0.08, m[1] - 14, INK, K.SMALL, 'center', true);
      word(ctx, w, 'האור מוחזר, ודוחף את המפרש', w / 2, 15, '#FFFFFF'); word(ctx, w, 'בלי דלק', w / 2, h - 14, '#FFFFFF');
    });
  }));
})();
