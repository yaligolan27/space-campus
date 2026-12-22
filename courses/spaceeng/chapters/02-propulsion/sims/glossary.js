/* Chapter 2 (rocket propulsion): the small moving pictures of the glossary. Each one shows the idea of a word in a few
   seconds and loops; none takes input. Names are g-*, and every glossary entry names its picture in "viz". */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;
  var TAU = Math.PI * 2;
  function arrow(ctx, x1, y1, x2, y2, c, w) { K.arrow(ctx, x1, y1, x2, y2, c, w || 3); }
  /* A label that always stays inside the picture: shrinks a little when the panel is narrow, and slides in from an edge. */
  function label(ctx, s, x, y, c, font, align) {
    font = font || K.SMALL; align = align || 'center';
    var W = ctx.canvas.clientWidth || ctx.canvas.width, m = 6, tw;
    ctx.save(); ctx.font = font; tw = ctx.measureText(s).width; ctx.restore();
    if (tw > W - 2 * m) { var px = parseFloat((/([\d.]+)px/.exec(font) || [0, 12])[1]), f = Math.max(9, px * (W - 2 * m) / tw); font = font.replace(/[\d.]+px/, f.toFixed(1) + 'px'); tw = tw * f / px; }
    var left = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
    if (left < m) x += m - left; else if (left + tw > W - m) x -= left + tw - (W - m);
    K.text(ctx, s, x, y, c, font, align, true);
  }
  function rnd(i, k) { var x = Math.sin(i * 127.1 + (k || 0) * 311.7) * 43758.5453; return x - Math.floor(x); }   // a fixed pseudo-random number per particle
  function run(api, draw) { var t = 0; api.onDraw(function () { draw(t); }); api.loop(function (dt) { t += dt; draw(t); }); }
  /* A converging-diverging nozzle lying along x, throat at xt, from x0 (chamber end) to x1 (exit), centre line y.
     r(x) = its half-height there. */
  function cdNozzle(x0, xt, x1, y, rc, rt, re) {
    return function (x) {
      if (x <= xt) { var u = (x - x0) / (xt - x0); return rc + (rt - rc) * (0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, u)))); }
      var v = (x - xt) / (x1 - xt); return rt + (re - rt) * Math.sqrt(Math.max(0, Math.min(1, v)));
    };
  }
  function drawWall(ctx, r, x0, x1, y, C, w) {
    var top = [], bot = [];
    for (var x = x0; x <= x1 + 0.5; x += 2) { top.push([x, y - r(x)]); bot.push([x, y + r(x)]); }
    H.curve(ctx, top, C.text, w || 2.5); H.curve(ctx, bot, C.text, w || 2.5);
  }

  /* ---- topic 1 ---- */
  Campus.gloss('g-thrust', function (host, api) {          // a stream of exhaust leaves to the left, the rocket is pushed right
    var C = api.colors, cv = api.canvas(0.42);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.52, len = Math.min(w * 0.3, 150), rx = w * 0.62, nx = rx - len / 2 - len * 0.1, i;
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < 70; i++) {
        var a = (t * 0.9 + i / 70) % 1, x = nx - a * nx * 0.95, yy = y + (rnd(i) - 0.5) * (10 + a * 34);
        K.dot(ctx, x, yy, 2.4, a < 0.25 ? C.you : C.b + 'bb');
      }
      H.rocket(ctx, rx, y, len, C, Math.PI / 2, 0.5 + 0.08 * Math.sin(t * 20));
      arrow(ctx, rx + len / 2 + 6, y, rx + len / 2 + 6 + w * 0.13, y, C.a, 4);
      label(ctx, 'דחף', rx + len / 2 + 6 + w * 0.065, y - 18, C.a, K.LABEL);
      label(ctx, 'ṁ ק"ג בכל שנייה, במהירות vₑ', nx * 0.5, h * 0.14, C.muted);
    });
  });
  Campus.gloss('g-action-reaction', function (host, api) {  // the astronaut throws a ball: two equal and opposite pushes
    var C = api.colors, cv = api.canvas(0.42);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.55, ph = t % 4, push = ph > 0.6 && ph < 1.2, tc = Math.max(0, ph - 0.9);
      var xa = w * 0.5 - tc * w * 0.03, xb = w * 0.5 + 40 + tc * w * 0.15;
      ctx.clearRect(0, 0, w, h);
      H.round(ctx, xa - 26, y - 26, 52, 52, 10, C.you + '33', C.you, 2); label(ctx, 'אסטרונאוטית', xa, y + 36, C.muted);
      K.dot(ctx, xb, y, 10, C.b); label(ctx, 'כדור', xb + 16, y, C.muted, K.SMALL, 'left');
      if (push) { arrow(ctx, xb, y - 34, xb + 56, y - 34, C.e, 3.5); arrow(ctx, xa, y - 44, xa - 56, y - 44, C.e, 3.5); label(ctx, 'שני כוחות שווים, בכיוונים הפוכים', w / 2, h * 0.12, C.text); }
    });
  });
  Campus.gloss('g-momentum', function (host, api) {          // after the throw: the two bars of momentum are always equal
    var C = api.colors, cv = api.canvas(0.5);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.4, ph = t % 5, s = Math.max(0, ph - 0.8), cx = w / 2;
      var mA = 80, mB = 5, vB = 10, vA = mB * vB / mA, k = w * 0.035;
      ctx.clearRect(0, 0, w, h);
      var xa = cx - 26 - s * vA * k, xb = cx + 26 + s * vB * k;
      H.round(ctx, xa - 22, y - 22, 44, 44, 9, C.you + '33', C.you, 2); K.dot(ctx, Math.min(xb, w - 10), y, 8, C.b);
      var bar = s > 0 ? w * 0.3 : 0, by = h * 0.78;
      H.rect(ctx, cx - bar, by - 8, bar, 16, C.you + 'aa'); H.rect(ctx, cx, by - 8, bar, 16, C.b + 'aa');
      K.line(ctx, cx, by - 16, cx, by + 16, C.muted, 1.5);
      label(ctx, s > 0 ? 'תנע קדימה = תנע אחורה: הסכום נשאר אפס' : 'לפני הזריקה: תנע כולל אפס', cx, h * 0.1, C.text);
      label(ctx, '80 ק"ג · 0.6 מ/ש', cx - 8, by + 24, C.muted, K.SMALL, 'right'); label(ctx, '5 ק"ג · 10 מ/ש', cx + 8, by + 24, C.muted, K.SMALL, 'left');
    });
  });
  Campus.gloss('g-impulse', function (host, api) {           // a strong short push and a weak long push with the same area
    var C = api.colors, cv = api.canvas(0.5);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 40, x1: w - 16, y0: h * 0.12, y1: h * 0.8 }, phase = Math.floor(t / 3) % 2;
      var A = (o.x1 - o.x0) * (o.y1 - o.y0) * 0.18, W = phase ? (o.x1 - o.x0) * 0.8 : (o.x1 - o.x0) * 0.2, Hh = A / W;
      ctx.clearRect(0, 0, w, h); H.frame(ctx, o, C);
      var grow = Math.min(1, (t % 3) / 1.2);
      H.rect(ctx, o.x0, o.y1 - Hh, W * grow, Hh, (phase ? C.b : C.a) + '88', phase ? C.b : C.a);
      label(ctx, phase ? 'דחף חלש לזמן ארוך' : 'דחף חזק לזמן קצר', (o.x0 + o.x1) / 2, h * 0.06, C.text);
      label(ctx, 'הזמן', (o.x0 + o.x1) / 2, h * 0.9, C.muted); label(ctx, 'דחף', 20, (o.y0 + o.y1) / 2, C.muted);
      if (grow >= 1) label(ctx, 'אותו שטח = אותו מתקף', o.x0 + W / 2 + (phase ? 0 : w * 0.25), o.y1 - Hh - 14, C.text);
    });
  });

  /* ---- topic 2 ---- */
  Campus.gloss('g-isp', function (host, api) {               // how many seconds one kilogram can push its own weight: growing bars
    var C = api.colors, cv = api.canvas(0.55);
    var E = [['גז קר', 70], ['הידרזין', 225], ['נפט וחמצן', 340], ['מימן וחמצן', 450], ['מנוע הול', 1800], ['מנוע יוני', 3000]];
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = w * 0.28, x1 = w - 50, row = (h - 30) / E.length, g = Math.min(1, (t % 6) / 3);
      ctx.clearRect(0, 0, w, h);
      label(ctx, 'דחף סגולי, בשניות (סולם לוגריתמי)', w / 2, 12, C.muted);
      E.forEach(function (e, i) {
        var y = 30 + row * (i + 0.5), f = Math.log(e[1] / 30) / Math.log(4000 / 30), L = (x1 - x0) * f * g;
        label(ctx, e[0], x0 - 8, y, C.text, K.SMALL, 'right');
        H.rect(ctx, x0, y - row * 0.3, L, row * 0.6, (i > 3 ? C.c : C.b) + 'aa');
        if (g >= 1) K.text(ctx, K.fmt(e[1], 0), x0 + L + 6, y, C.text, K.NUMS, 'left');
      });
    });
  });
  Campus.gloss('g-pressure-thrust', function (host, api) {   // the push of the exit pressure against the air: from the ground to vacuum
    var C = api.colors, cv = api.canvas(0.5);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, f = 0.5 - 0.5 * Math.cos(t * 0.7), pa = 1 - f, x0 = w * 0.18, xt = w * 0.3, x1 = w * 0.56;
      var r = cdNozzle(x0, xt, x1, y, h * 0.2, h * 0.07, h * 0.3), i, n = 5;
      ctx.clearRect(0, 0, w, h); drawWall(ctx, r, x0, x1, y, C);
      for (i = 0; i < n; i++) {
        var yy = y - r(x1) * 0.8 + (i / (n - 1)) * r(x1) * 1.6;
        arrow(ctx, x1 - 26, yy, x1 - 4, yy, C.you, 2.5);                              // the gas at the exit: p_e, always the same
        if (pa > 0.04) arrow(ctx, x1 + 6 + 30 * pa, yy, x1 + 6, yy, C.muted, 2.5);       // the air outside: p_a, falls with height
      }
      var F = w * (0.12 + 0.06 * f);
      arrow(ctx, w * 0.1, h * 0.14, w * 0.1 + F, h * 0.14, C.a, 4);
      label(ctx, 'דחף', w * 0.1 + F / 2, h * 0.27, C.a);
      label(ctx, pa > 0.7 ? 'ליד הקרקע: האוויר לוחץ בחזרה' : pa < 0.1 ? 'בריק: אין מי שילחץ בחזרה' : 'עולים: האוויר נחלש', w * 0.66, h * 0.14, C.text);
      label(ctx, 'pₑ', x1 - 15, y + r(x1) + 16, C.you); if (pa > 0.04) label(ctx, 'pₐ', x1 + 22, y + r(x1) + 16, C.muted);
    });
  });

  /* ---- topic 3 ---- */
  Campus.gloss('g-chamber', function (host, api) {           // molecules racing in all directions in the chamber leave as one stream
    var C = api.colors, cv = api.canvas(0.46);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, x0 = w * 0.08, xt = w * 0.46, x1 = w * 0.8, i;
      var r = cdNozzle(x0, xt, x1, y, h * 0.36, h * 0.09, h * 0.3);
      ctx.clearRect(0, 0, w, h);
      H.rect(ctx, x0, y - r(x0), xt - x0, 2 * r(x0), C.bad + '18'); drawWall(ctx, r, x0, x1, y, C);
      for (i = 0; i < 46; i++) {                       // in the chamber: bouncing in every direction
        var a = rnd(i) * TAU, sp = 60 + rnd(i, 1) * 60, X = x0 + 8 + Math.abs(((rnd(i, 2) * 400 + Math.cos(a) * sp * t) % (2 * (xt - x0 - 30))) - (xt - x0 - 30));
        var Y = y - r(x0) * 0.8 + Math.abs(((rnd(i, 3) * 400 + Math.sin(a) * sp * t) % (2 * r(x0) * 1.6)) - r(x0) * 1.6);
        K.dot(ctx, Math.min(X, xt - 26), Y, 2.4, C.bad);
      }
      for (i = 0; i < 40; i++) {                       // in the nozzle and out: one stream backwards
        var u = (t * 0.7 + i / 40) % 1, X2 = xt - 20 + u * (w - xt + 10), R = X2 < x1 ? r(Math.max(xt, X2)) : r(x1) * (1 + (X2 - x1) / w);
        K.dot(ctx, X2, y + (rnd(i, 4) - 0.5) * 1.6 * R * 0.8, 2.4, C.you);
      }
      label(ctx, 'תא השריפה: חום, תנועה לכל הכיוונים', (x0 + xt) / 2, h * 0.06, C.text);
      label(ctx, 'הנחיר: זרם אחד', (xt + x1) / 2 + 20, h * 0.94, C.text);
    });
  });
  Campus.gloss('g-molar', function (host, api) {             // same temperature: light molecules run faster
    var C = api.colors, cv = api.canvas(0.46);
    function box(ctx, x, y, bw, bh, n, sp, rad, col, t, k) {
      H.round(ctx, x, y, bw, bh, 8, null, C.line, 1.5);
      for (var i = 0; i < n; i++) {
        var a = rnd(i, k) * TAU, X = Math.abs(((rnd(i, k + 1) * 600 + Math.cos(a) * sp * t) % (2 * (bw - 2 * rad))) - (bw - 2 * rad));
        var Y = Math.abs(((rnd(i, k + 2) * 600 + Math.sin(a) * sp * t) % (2 * (bh - 2 * rad))) - (bh - 2 * rad));
        K.dot(ctx, x + rad + X, y + rad + Y, rad, col);
      }
    }
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, bw = w * 0.42, bh = h * 0.66, y = h * 0.16;
      ctx.clearRect(0, 0, w, h);
      box(ctx, w * 0.54, y, bw, bh, 22, 150, 3, C.b, t, 1);
      box(ctx, w * 0.04, y, bw, bh, 10, 150 / 3, 8, C.d, t, 5);
      label(ctx, 'מולקולות קלות', w * 0.54 + bw / 2, h * 0.07, C.b);
      label(ctx, 'כבדות פי 9', w * 0.04 + bw / 2, h * 0.07, C.d);
      label(ctx, 'אותה טמפרטורה: הקלות מהירות פי 3', w / 2, h * 0.92, C.text);
    });
  });
  Campus.gloss('g-nozzle', function (host, api) {            // the gas speeds up toward the throat and keeps speeding up after it
    var C = api.colors, cv = api.canvas(0.42);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.52, x0 = w * 0.06, xt = w * 0.36, x1 = w * 0.94, i;
      var r = cdNozzle(x0, xt, x1, y, h * 0.34, h * 0.08, h * 0.36);
      ctx.clearRect(0, 0, w, h); drawWall(ctx, r, x0, x1, y, C);
      K.line(ctx, xt, h * 0.13, xt, y + r(xt) + 6, C.muted, 1, [3, 3]);
      for (i = 0; i < 60; i++) {                       // each dot: position along the nozzle from a speed that grows (subsonic, then supersonic)
        var u = (t * 0.25 + i / 60) % 1;
        var X = u < 0.5 ? x0 + (xt - x0) * Math.pow(u / 0.5, 2) : xt + (x1 - xt) * (u - 0.5) / 0.5;
        var M = X < xt ? (X - x0) / (xt - x0) : 1 + 2.4 * (X - xt) / (x1 - xt);
        K.dot(ctx, X, y + (rnd(i) - 0.5) * 1.6 * r(X) * 0.85, 2.6, M < 1 ? C.b : C.you);
      }
      label(ctx, 'מאך 1 בצוואר', xt, h * 0.07, C.text);
      label(ctx, 'תת-קולי', (x0 + xt) / 2, h * 0.95, C.b); label(ctx, 'על-קולי, ממשיך להאיץ', (xt + x1) / 2 + 10, h * 0.95, C.you);
    });
  });
  Campus.gloss('g-expansion', function (host, api) {         // the plume at three heights: squeezed, straight, bulging
    var C = api.colors, cv = api.canvas(0.42);
    var S = [['התרחבות יתר: ליד הקרקע', -1], ['התרחבות מותאמת', 0], ['התרחבות חסר: גבוה למעלה', 1]];
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, k = Math.floor(t / 2.6) % 3, s = S[k][1], x0 = w * 0.04, xt = w * 0.14, x1 = w * 0.3;
      var r = cdNozzle(x0, xt, x1, y, h * 0.2, h * 0.07, h * 0.2), re = r(x1), i;
      ctx.clearRect(0, 0, w, h);
      var top = [], bot = [];
      for (i = 0; i <= 60; i++) {
        var u = i / 60, X = x1 + u * (w - x1 - 10);
        var R = re * (1 + (s > 0 ? 1.2 * Math.sin(Math.min(1, u * 1.6) * Math.PI / 2) : s < 0 ? -0.35 * Math.sin(u * Math.PI * 3) * (1 - u * 0.4) : 0.06 * u));
        top.push([X, y - R]); bot.push([X, y + R]);
      }
      ctx.save(); ctx.beginPath(); ctx.moveTo(top[0][0], top[0][1]); top.forEach(function (p) { ctx.lineTo(p[0], p[1]); });
      bot.slice().reverse().forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = C.you + '40'; ctx.fill(); ctx.restore();
      if (s < 0) for (i = 1; i <= 3; i++) { var Xd = x1 + (i / 3 - 1 / 6) * (w - x1 - 10) * 0.66; K.dot(ctx, Xd, y, 6 - i, C.you); }
      drawWall(ctx, r, x0, x1, y, C);
      label(ctx, S[k][0], (x1 + w) / 2, h * 0.08, C.text);
    });
  });
  Campus.gloss('g-divergence', function (host, api) {        // a cone opening wider: shorter, but more gas leaves at a slant
    var C = api.colors, cv = api.canvas(0.46);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, a = (8 + 11 * (1 - Math.cos(t * 0.6))) * Math.PI / 180, xt = w * 0.1, rt = h * 0.05, re = h * 0.32;
      var L = (re - rt) / Math.tan(a), x1 = Math.min(w * 0.92, xt + L), lam = (1 + Math.cos(a)) / 2, i;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, xt, y - rt, x1, y - rt - (x1 - xt) * Math.tan(a), C.text, 2.5); K.line(ctx, xt, y + rt, x1, y + rt + (x1 - xt) * Math.tan(a), C.text, 2.5);
      for (i = -2; i <= 2; i++) { var b = a * i / 2, yy = y + i * (rt * 0.6); arrow(ctx, x1 - 30, yy + (x1 - 30 - xt) * Math.tan(b) * 0.0, x1 + 26 * Math.cos(b), yy + 26 * Math.sin(b) + (i ? (x1 - xt) * Math.tan(b) * 0.82 : 0), C.you, 2); }
      K.line(ctx, xt, y, xt + 60, y, C.muted, 1, [3, 3]);
      ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xt, y, 44, -a, 0); ctx.stroke(); ctx.restore();
      K.text(ctx, 'α = ' + K.fmt(a * 180 / Math.PI, 0) + '°', xt + 2, h * 0.19, C.a, K.NUMS, 'left');
      K.text(ctx, 'λ = ' + K.fmt(lam, 3), w * 0.5, h * 0.92, C.text, K.NUM);
      label(ctx, 'זווית גדולה: נחיר קצר, יותר גז באלכסון', w * 0.5, h * 0.06, C.muted);
    });
  });
  Campus.gloss('g-regen', function (host, api) {             // the cold fuel runs inside the wall, then burns in the chamber
    var C = api.colors, cv = api.canvas(0.46);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.55, x0 = w * 0.08, xt = w * 0.4, x1 = w * 0.92, i;
      var r = cdNozzle(x0, xt, x1, y, h * 0.24, h * 0.07, h * 0.36), ro = function (x) { return r(x) + 9; };
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < 50; i++) { var u = (t * 0.5 + i / 50) % 1, X = x0 + (x1 - x0) * u; K.dot(ctx, X, y + (rnd(i) - 0.5) * 1.5 * r(X), 2.2, C.bad + 'cc'); }
      drawWall(ctx, r, x0, x1, y, C, 2); drawWall(ctx, ro, x0, x1, y, C, 2);
      for (i = 0; i < 26; i++) {                       // coolant: from the exit back to the chamber, inside the wall, top and bottom
        var v = (t * 0.35 + i / 26) % 1, X3 = x1 - (x1 - x0) * v, Y = r(X3) + 4.5;
        K.dot(ctx, X3, y - Y, 2.4, C.b); K.dot(ctx, X3, y + Y, 2.4, C.b);
      }
      label(ctx, 'הדלק הקר זורם בתוך הדופן, ונכנס לתא חם', w / 2, h * 0.07, C.text);
    });
  });

  /* ---- topic 4 ---- */
  Campus.gloss('g-rocket-eq', function (host, api) {         // the tank empties; the speed grows like the logarithm of m0/m
    var C = api.colors, cv = api.canvas(0.5), c = 3000, mf = 1;
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, f = Math.min(1, (t % 6) / 4.5), m0 = 5, m = m0 - (m0 - mf) * f, dv = c * Math.log(m0 / m);
      ctx.clearRect(0, 0, w, h);
      var tx = w * 0.12, ty = h * 0.14, tw = w * 0.18, th = h * 0.62;
      H.round(ctx, tx, ty, tw, th, 8, null, C.text, 2);
      var fill = th * (m - mf) / m0; H.rect(ctx, tx + 3, ty + th - fill - th * mf / m0, tw - 6, fill, C.b + 'aa');
      H.rect(ctx, tx + 3, ty + th - th * mf / m0, tw - 6, th * mf / m0 - 3, C.muted + '88');
      label(ctx, 'דלק', tx + tw / 2, ty - 10, C.b); label(ctx, 'מסה יבשה', tx + tw / 2, ty + th + 14, C.muted);
      var bx = w * 0.42, bw = w * 0.5, L = bw * dv / (c * Math.log(m0 / mf));
      H.rect(ctx, bx, h * 0.42, L, 22, C.a + 'aa');
      K.text(ctx, 'Δv = ' + K.fmt(dv, 0) + ' מ/ש', bx, h * 0.3, C.text, K.NUM, 'left');
      K.text(ctx, 'm₀/m = ' + K.fmt(m0 / m, 2), bx, h * 0.66, C.muted, K.NUMS, 'left');
    });
  });
  Campus.gloss('g-ln', function (host, api) {                // each doubling of the mass ratio adds the same step
    var C = api.colors, cv = api.canvas(0.52);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 46, x1: w - 16, y0: 18, y1: h - 30, xmin: 1, xmax: 16, ymin: 0, ymax: 2.9 }, P = H.plot(o), pts = [], x;
      ctx.clearRect(0, 0, w, h); H.frame(ctx, o, C);
      for (x = 1; x <= 16; x += 0.1) pts.push([P.X(x), P.Y(Math.log(x))]);
      H.curve(ctx, pts, C.a, 2.5);
      var k = Math.floor(t / 1.2) % 5;
      [1, 2, 4, 8, 16].forEach(function (v, i) {
        if (i > k) return;
        K.dot(ctx, P.X(v), P.Y(Math.log(v)), 5, C.you);
        K.line(ctx, o.x0, P.Y(Math.log(v)), P.X(v), P.Y(Math.log(v)), C.muted, 1, [3, 3]);
        K.text(ctx, '×' + v, P.X(v), o.y1 + 14, C.muted, K.NUMS);
        K.text(ctx, K.fmt(Math.log(v), 2), o.x0 - 6, P.Y(Math.log(v)), C.text, K.NUMS, 'right');
      });
      label(ctx, 'כל הכפלה מוסיפה 0.69', w * 0.6, o.y1 - 20, C.text);
    });
  });
  Campus.gloss('g-exponential', function (host, api) {       // the share of the mass that must be propellant, against dv / c
    var C = api.colors, cv = api.canvas(0.52);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 46, x1: w - 16, y0: 20, y1: h - 30, xmin: 0, xmax: 4, ymin: 0, ymax: 1 }, P = H.plot(o), pts = [], x;
      ctx.clearRect(0, 0, w, h); H.frame(ctx, o, C);
      for (x = 0; x <= 4; x += 0.02) pts.push([P.X(x), P.Y(H.propFrac(x, 1))]);
      H.curve(ctx, pts, C.a, 2.5);
      var u = (t % 6) / 6 * 4, f = H.propFrac(u, 1);
      K.dot(ctx, P.X(u), P.Y(f), 6, C.you);
      K.text(ctx, K.fmt(f * 100, 0) + '% דלק', P.X(u) - 8, P.Y(f) + 18, C.you, K.NUMS, 'right');
      [1, 2, 3].forEach(function (v) { K.text(ctx, v + 'c', P.X(v), o.y1 + 14, C.muted, K.NUMS); });
      K.text(ctx, '100%', o.x0 - 6, o.y0, C.muted, K.NUMS, 'right'); K.text(ctx, '0', o.x0 - 6, o.y1, C.muted, K.NUMS, 'right');
      label(ctx, 'Δv במהירויות פליטה', (o.x0 + o.x1) / 2, h - 6, C.muted);
    });
  });

  /* ---- topic 5 ---- */
  Campus.gloss('g-staging', function (host, api) {           // a two-stage rocket with side boosters: boosters off, first stage off, the upper stage goes on
    var C = api.colors, cv = api.canvas(0.7);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, ph = t % 7, cx = w * 0.5, up = Math.min(h * 0.32, ph * ph * 9), y = h * 0.72 - up, sw = 22;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 0, h * 0.94, w, h * 0.94, C.muted, 1.5);
      var bOff = ph > 2.2, sOff = ph > 4, fall = function (t0) { return Math.max(0, ph - t0); };
      var top = y - 70;
      // upper stage and payload
      H.round(ctx, cx - sw / 2, top - 56, sw, 56, 4, C.text, null);
      ctx.save(); ctx.fillStyle = C.a; ctx.beginPath(); ctx.moveTo(cx - sw / 2, top - 56); ctx.lineTo(cx, top - 80); ctx.lineTo(cx + sw / 2, top - 56); ctx.fill(); ctx.restore();
      if (sOff) K.dot(ctx, cx, top + 6, 6 + Math.sin(t * 30), C.you);
      // first stage
      var f1 = fall(4), y1 = top + f1 * f1 * 30, x1 = cx - f1 * 8;
      H.round(ctx, x1 - sw / 2 - 2, y1, sw + 4, 92, 3, C.text + (sOff ? '88' : ''), C.line);
      if (!sOff) K.dot(ctx, cx, y1 + 98, 7 + Math.sin(t * 30), C.you);
      // side boosters
      var fb = fall(2.2);
      [-1, 1].forEach(function (s) {
        var bx = cx + s * (sw / 2 + 9 + fb * 22), by = top + 40 + fb * fb * 34;
        H.round(ctx, bx - 7, by, 14, 52, 3, C.muted + (bOff ? '88' : ''), null);
        if (!bOff) K.dot(ctx, bx, by + 58, 5 + Math.sin(t * 25 + s), C.you);
      });
      label(ctx, ph < 2.2 ? 'המראה: שלב ראשון ומאיצי צד' : ph < 4 ? 'מאיצי הצד נפרדים' : 'השלב הראשון נפרד, השלב העליון ממשיך', w / 2, h * 0.06, C.text);
    });
  });
  Campus.gloss('g-gravity-loss', function (host, api) {      // T/W = 1 hovers and gains nothing; T/W = 1.5 climbs
    var C = api.colors, cv = api.canvas(0.6);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, ph = t % 5, base = h * 0.64, len = 64;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 0, base + len / 2 + 22, w, base + len / 2 + 22, C.muted, 1.5);
      var xa = w * 0.27, xb = w * 0.73, yb = base - Math.min(h * 0.28, 0.5 * 4.9 * ph * ph * 3);
      H.rocket(ctx, xa, base, len, C, 0, 0.6); H.rocket(ctx, xb, yb, len, C, 0, 0.75);
      arrow(ctx, xa - 30, base + 10, xa - 30, base - 40, C.a, 3); arrow(ctx, xa + 30, base - 40, xa + 30, base + 10, C.bad, 3);
      arrow(ctx, xb - 30, yb + 20, xb - 30, yb - 55, C.a, 3); arrow(ctx, xb + 30, yb - 30, xb + 30, yb + 20, C.bad, 3);
      label(ctx, 'דחף = משקל', xa, h * 0.06, C.text); label(ctx, 'מרחפת במקום', xa, h * 0.14, C.muted);
      label(ctx, 'דחף פי 1.5 מהמשקל', xb, h * 0.06, C.text); label(ctx, 'מטפסת', xb, h * 0.14, C.muted);
    });
  });
  Campus.gloss('g-maxq', function (host, api) {              // the pressure of the air on the rocket rises, peaks near one minute, falls
    var C = api.colors, cv = api.canvas(0.5);
    function q(s) { var v = 25 * s * s, hk = 0.0028 * Math.pow(s, 2.6); return 0.5 * 1.225 * Math.exp(-hk / 7.2) * v * v; }   // a smooth picture, not a model
    var QM = 0; for (var s = 0; s < 120; s++) QM = Math.max(QM, q(s));
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = { x0: 40, x1: w - 16, y0: 24, y1: h - 30, xmin: 0, xmax: 120, ymin: 0, ymax: 1.08 }, P = H.plot(o), pts = [], x;
      ctx.clearRect(0, 0, w, h); H.frame(ctx, o, C);
      for (x = 0; x <= 120; x += 1) pts.push([P.X(x), P.Y(q(x) / QM)]);
      H.curve(ctx, pts, C.b, 2.5);
      var u = (t % 6) / 6 * 120; K.dot(ctx, P.X(u), P.Y(q(u) / QM), 6, C.you);
      var pk = 0; for (x = 0; x <= 120; x++) if (q(x) > q(pk)) pk = x;
      K.line(ctx, P.X(pk), o.y0, P.X(pk), o.y1, C.muted, 1, [3, 3]);
      label(ctx, 'Max Q', P.X(pk), o.y0 - 10, C.text);
      label(ctx, 'הזמן מההמראה', (o.x0 + o.x1) / 2, h - 8, C.muted);
      label(ctx, 'לחץ דינמי', o.x1 - 8, o.y0 + 12, C.b, K.SMALL, 'right');
    });
  });
  Campus.gloss('g-gravity-turn', function (host, api) {      // straight up, a small tilt, then gravity bends the path to the horizon
    var C = api.colors, cv = api.canvas(0.55);
    var PTS = (function () {                                    // a picture of a gravity turn: angle from the vertical grows as the speed builds
      var out = [], x = 0, y = 0, g = 0, v = 0, dt = 0.25, k;
      for (k = 0; k < 400; k++) {
        v += dt * 1.2; if (k > 18 && g < 0.06) g = 0.06; if (g > 0) g += dt * Math.sin(g) * 0.12 / Math.max(1, v * 0.04);
        g = Math.min(g, Math.PI / 2); x += v * Math.sin(g) * dt; y += v * Math.cos(g) * dt; out.push([x, y, g]);
        if (g >= Math.PI / 2 - 0.01) break;
      }
      return out;
    })();
    var XM = PTS[PTS.length - 1][0], YM = 0; PTS.forEach(function (p) { YM = Math.max(YM, p[1]); });
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sx = (w * 0.78) / XM, sy = (h * 0.7) / YM, X = function (p) { return w * 0.1 + p[0] * sx; }, Y = function (p) { return h * 0.86 - p[1] * sy; };
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 0, h * 0.86, w, h * 0.86, C.muted, 1.5);
      var n = Math.min(PTS.length - 1, Math.floor((t % 6) / 5 * PTS.length)), path = PTS.slice(0, n + 1).map(function (p) { return [X(p), Y(p)]; });
      H.curve(ctx, PTS.map(function (p) { return [X(p), Y(p)]; }), C.muted + '66', 1.5, [4, 4]);
      H.curve(ctx, path, C.a, 2.5);
      var p = PTS[n]; H.rocket(ctx, X(p), Y(p), 30, C, p[2], 0.7);
      var gam = 90 - p[2] * 180 / Math.PI;
      K.text(ctx, 'γ = ' + K.fmt(gam, 0) + '°', w * 0.95, h * 0.94, C.text, K.NUMS, 'right');
      label(ctx, n < 20 ? 'עולים ישר למעלה' : n < 40 ? 'הטיה ראשונית קטנה' : 'הכבידה מכופפת את המסלול אל האופק', w * 0.55, h * 0.06, C.text);
    });
  });
  Campus.gloss('g-gimbal', function (host, api) {            // the engine tilts on its joint, the thrust passes off the centre of mass and turns the rocket
    var C = api.colors, cv = api.canvas(0.62);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h * 0.45, d = 6 * Math.sin(t * 1.4) * Math.PI / 180, body = -0.9 * Math.sin(t * 1.4 - 1.2) * 6 * Math.PI / 180;   // the body turns a little after the engine
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(body);
      H.round(ctx, -14, -h * 0.34, 28, h * 0.6, 5, C.text, null);
      K.dot(ctx, 0, 0, 5, C.a); label(ctx, 'מרכז הכובד', 52, 0, C.a, K.SMALL, 'center');
      ctx.save(); ctx.translate(0, h * 0.26); ctx.rotate(d);
      ctx.fillStyle = C.muted; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.lineTo(13, 22); ctx.lineTo(-13, 22); ctx.closePath(); ctx.fill();
      K.arrow(ctx, 0, 70, 0, 30, C.you, 3.5);
      ctx.restore(); ctx.restore();
      label(ctx, 'המנוע מוטה, הדחף לא עובר במרכז הכובד, והמשגר מסתובב', w / 2, h * 0.94, C.text);
    });
  });

  /* ---- topic 6 ---- */
  Campus.gloss('g-liquid', function (host, api) {            // two tanks, a turbopump, the chamber
    var C = api.colors, cv = api.canvas(0.62);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, tw = w * 0.2, i;
      ctx.clearRect(0, 0, w, h);
      H.round(ctx, cx - tw - 12, h * 0.06, tw, h * 0.34, 10, C.b + '33', C.b, 2); label(ctx, 'דלק', cx - tw / 2 - 12, h * 0.23, C.b);
      H.round(ctx, cx + 12, h * 0.06, tw, h * 0.34, 10, C.c + '33', C.c, 2); label(ctx, 'מחמצן', cx + tw / 2 + 12, h * 0.23, C.c);
      var py = h * 0.56, pr = 16;
      K.line(ctx, cx - tw / 2 - 12, h * 0.4, cx - pr, py, C.b, 3); K.line(ctx, cx + tw / 2 + 12, h * 0.4, cx + pr, py, C.c, 3);
      K.ring(ctx, cx, py, pr, C.text, 2);
      for (i = 0; i < 3; i++) { var a = t * 8 + i * TAU / 3; K.line(ctx, cx, py, cx + Math.cos(a) * pr * 0.9, py + Math.sin(a) * pr * 0.9, C.text, 2); }
      label(ctx, 'משאבת טורבו', cx + pr + 50, py, C.muted);
      for (i = 0; i < 8; i++) {
        var u = (t * 0.8 + i / 8) % 1;
        K.dot(ctx, cx - tw / 2 - 12 + (tw / 2 + 12 - pr) * u, h * 0.4 + (py - h * 0.4) * u, 3, C.b);
        K.dot(ctx, cx + tw / 2 + 12 - (tw / 2 + 12 - pr) * u, h * 0.4 + (py - h * 0.4) * u, 3, C.c);
      }
      var r = cdNozzle(py + pr + 8, py + pr + 40, h * 0.94, 0, 22, 8, 24);
      for (var y = py + pr + 8; y <= h * 0.94; y += 2) { K.dot(ctx, cx - r(y), y, 1.2, C.text); K.dot(ctx, cx + r(y), y, 1.2, C.text); }
      for (i = 0; i < 14; i++) { var v = (t * 1.2 + i / 14) % 1, Y2 = py + pr + 12 + v * (h * 0.94 - py - pr - 12); K.dot(ctx, cx + (rnd(i) - 0.5) * r(Y2) * 1.4, Y2, 2.2, C.you); }
    });
  });
  Campus.gloss('g-grain', function (host, api) {             // a star-shaped port in the grain burns outward
    var C = api.colors, cv = api.canvas(0.62);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h * 0.5, R = Math.min(w, h) * 0.42, f = (t % 7) / 6, b = Math.min(1, f), k;
      ctx.clearRect(0, 0, w, h);
      K.dot(ctx, cx, cy, R, C.d + '66'); K.ring(ctx, cx, cy, R, C.text, 3);
      ctx.save(); ctx.beginPath();
      for (k = 0; k <= 200; k++) {
        var a = k / 200 * TAU, star = Math.pow(Math.max(0, Math.cos(5 * a)), 2), r = Math.min(R - 2, R * (0.22 + 0.25 * star * (1 - b)) + b * R * 0.75);
        if (k) ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); else ctx.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
      }
      ctx.closePath(); ctx.globalCompositeOperation = 'destination-out'; ctx.fill(); ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = C.you; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      label(ctx, b < 1 ? 'הדופן של החור בוערת והולכת החוצה' : 'הדלק נגמר', cx, h * 0.05, C.text);
    });
  });
  Campus.gloss('g-mono', function (host, api) {              // one liquid runs over the catalyst and turns to hot gas, no flame
    var C = api.colors, cv = api.canvas(0.42);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, bx = w * 0.36, bw = w * 0.22, i, j;
      ctx.clearRect(0, 0, w, h);
      H.round(ctx, w * 0.02, y - h * 0.2, w * 0.18, h * 0.4, 10, C.b + '33', C.b, 2); label(ctx, 'הידרזין', w * 0.11, y, C.b);
      K.line(ctx, w * 0.2, y, bx, y, C.b, 3);
      H.rect(ctx, bx, y - h * 0.18, bw, h * 0.36, null, C.text);
      for (i = 0; i < 6; i++) for (j = 0; j < 4; j++) K.ring(ctx, bx + 8 + i * (bw - 16) / 5, y - h * 0.13 + j * h * 0.087, 3.5, C.muted, 1.2);
      label(ctx, 'זרז', bx + bw / 2, y + h * 0.28, C.text);
      for (i = 0; i < 10; i++) { var u = (t + i / 10) % 1; K.dot(ctx, w * 0.2 + u * (bx - w * 0.2), y, 3, C.b); }
      for (i = 0; i < 30; i++) { var v = (t * 0.8 + i / 30) % 1, X = bx + bw + v * (w - bx - bw); K.dot(ctx, X, y + (rnd(i) - 0.5) * (14 + v * 50), 2.4, C.you); }
      label(ctx, 'גזים חמים, בלי להבה ובלי מחמצן', (bx + bw + w) / 2, h * 0.08, C.text);
    });
  });
  Campus.gloss('g-hypergolic', function (host, api) {        // two liquids meet and light by themselves
    var C = api.colors, cv = api.canvas(0.42);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, mx = w * 0.45, my = h * 0.5, ph = t % 3, i;
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < 10; i++) {
        var u = Math.min(1, ((ph * 1.4) + i / 10) % 1.0);
        K.dot(ctx, w * 0.05 + (mx - w * 0.05) * u, h * 0.12 + (my - h * 0.12) * u, 3, C.b);
        K.dot(ctx, w * 0.05 + (mx - w * 0.05) * u, h * 0.88 - (h * 0.88 - my) * u, 3, C.c);
      }
      if (ph > 0.6) { for (i = 0; i < 26; i++) { var v = ((ph - 0.6) * 0.9 + i / 26) % 1; K.dot(ctx, mx + v * (w * 0.5), my + (rnd(i) - 0.5) * (8 + v * 40), 2.6, C.you); } K.dot(ctx, mx, my, 9 + 3 * Math.sin(t * 20), C.you); }
      label(ctx, 'דלק', w * 0.1, h * 0.06, C.b); label(ctx, 'מחמצן', w * 0.1, h * 0.96, C.c);
      label(ctx, 'נפגשים ונדלקים מעצמם', w * 0.72, h * 0.12, C.text);
    });
  });
  Campus.gloss('g-cold-gas', function (host, api) {          // puffs at opposite corners turn the satellite without moving it
    var C = api.colors, cv = api.canvas(0.55);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h * 0.52, s = Math.min(w, h) * 0.22, ph = t % 4, puff = ph < 0.5, a = 0.5 * Math.min(1, ph / 3) * 1.2;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      H.round(ctx, -s, -s * 0.7, 2 * s, 1.4 * s, 6, C.text + '22', C.text, 2);
      H.rect(ctx, -s - s * 0.9, -s * 0.18, s * 0.85, s * 0.36, C.b + '55'); H.rect(ctx, s + s * 0.05, -s * 0.18, s * 0.85, s * 0.36, C.b + '55');
      if (puff) for (var i = 0; i < 8; i++) {
        var d = (ph / 0.5) * 30 + i * 3;
        K.dot(ctx, s * 0.8 + (rnd(i) - 0.5) * 6, -s * 0.7 - d, 2.4, C.muted); K.dot(ctx, -s * 0.8 + (rnd(i, 2) - 0.5) * 6, s * 0.7 + d, 2.4, C.muted);
      }
      ctx.restore();
      label(ctx, 'שתי נשיפות בפינות הפוכות: הלוויין מסתובב ולא זז ממקומו', w / 2, h * 0.06, C.text);
    });
  });
  Campus.gloss('g-ion', function (host, api) {               // ions pulled through the grids; electrons join the beam on the way out
    var C = api.colors, cv = api.canvas(0.46);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, g1 = w * 0.42, g2 = w * 0.48, i;
      ctx.clearRect(0, 0, w, h);
      H.round(ctx, w * 0.04, y - h * 0.32, g1 - w * 0.04, h * 0.64, 10, C.c + '18', C.text, 2);
      for (i = -4; i <= 4; i++) { K.line(ctx, g1, y + i * h * 0.07 - h * 0.025, g1, y + i * h * 0.07 + h * 0.025, C.a, 3); K.line(ctx, g2, y + i * h * 0.07 - h * 0.025, g2, y + i * h * 0.07 + h * 0.025, C.bad, 3); }
      for (i = 0; i < 26; i++) {                       // ions: slow in the chamber, fast after the grids
        var u = (t * 0.35 + i / 26) % 1, X = u < 0.6 ? w * 0.08 + (g1 - w * 0.1) * (u / 0.6) : g1 + (w - g1) * Math.pow((u - 0.6) / 0.4, 0.6);
        K.text(ctx, '+', X, y + (rnd(i) - 0.5) * h * 0.5 * (X < g1 ? 1 : 0.7), C.c, K.NUMS);
      }
      for (i = 0; i < 8; i++) { var v = (t * 0.5 + i / 8) % 1; K.text(ctx, '−', w * 0.66 + v * w * 0.1, h * 0.92 - v * h * 0.3, C.b, K.NUMS); }
      label(ctx, 'רשתות טעונות', (g1 + g2) / 2, h * 0.08, C.text); label(ctx, 'אלקטרונים מנטרלים את הקרן', w * 0.8, h * 0.96, C.b);
    });
  });
  Campus.gloss('g-hall', function (host, api) {              // front view: electrons trapped in a ring; side view: ions leave through the open channel
    var C = api.colors, cv = api.canvas(0.5);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w * 0.25, cy = h * 0.5, R1 = Math.min(w, h) * 0.18, R2 = R1 * 1.7, i;
      ctx.clearRect(0, 0, w, h);
      K.dot(ctx, cx, cy, R2, C.c + '22'); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; K.dot(ctx, cx, cy, R1, '#000'); ctx.restore(); K.ring(ctx, cx, cy, R2, C.text, 2); K.ring(ctx, cx, cy, R1, C.text, 2);
      for (i = 0; i < 16; i++) { var a = t * 2.4 + i * TAU / 16, r = (R1 + R2) / 2; K.text(ctx, '−', cx + r * Math.cos(a), cy + r * Math.sin(a), C.b, K.NUMS); }
      label(ctx, 'אלקטרונים לכודים', cx, h * 0.94, C.b);
      var x0 = w * 0.56, y1 = cy - h * 0.32, y2 = cy + h * 0.32, ch = h * 0.12;
      H.rect(ctx, x0, y1, w * 0.12, ch, C.muted + '66'); H.rect(ctx, x0, y2 - ch, w * 0.12, ch, C.muted + '66'); H.rect(ctx, x0, cy - ch / 2, w * 0.12, ch, C.muted + '66');
      [cy - h * 0.16, cy + h * 0.16].forEach(function (yc, k) {
        for (var j = 0; j < 7; j++) { var u = (t * 0.6 + j / 7 + k * 0.3) % 1; K.text(ctx, '+', x0 + u * (w - x0), yc + (rnd(j, k) - 0.5) * h * 0.06 * (1 + u), C.c, K.NUMS); }
      });
      label(ctx, 'יונים מואצים', w * 0.8, h * 0.94, C.c);
    });
  });
  Campus.gloss('g-sail', function (host, api) {              // light bounces off the sail and pushes it, very gently
    var C = api.colors, cv = api.canvas(0.46);
    run(api, function (t) {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sx = w * 0.62 + (t % 8) * 3, i;
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < 18; i++) {
        var u = (t * 0.5 + i / 18) % 1, y = h * 0.15 + rnd(i) * h * 0.7, x = u < 0.5 ? w * 0.02 + (sx - w * 0.02) * (u / 0.5) : sx - (sx - w * 0.02) * ((u - 0.5) / 0.5);
        K.dot(ctx, x, y, 2.4, u < 0.5 ? C.you : C.you + '77');
      }
      K.line(ctx, sx, h * 0.1, sx, h * 0.9, C.text, 4);
      arrow(ctx, sx + 10, h * 0.5, sx + 10 + w * 0.12, h * 0.5, C.a, 3);
      label(ctx, 'האור מוחזר ודוחף את המפרש', w * 0.3, h * 0.05, C.text);
    });
  });
})();
