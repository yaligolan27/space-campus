/* Chapter 3, topic 1, with real bodies: a tap over a clear bucket and a panel over a battery (power and energy), the budget of the devices along
   one orbit, the shadow of the Earth on the plane of the orbit, and the four parts of the electrical system around our satellite. The pictures of the tap and of the bucket: tools/figures3d/tap.py. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, R = window.Real, SAT = H.SAT, D = Math.PI / 180, TAU = Math.PI * 2;
  var sheet = L.canvas || function (api, a) { return api.canvas(a); };

  /* =====================================================================================
     0. Power is the stream, energy is what gathered in the bucket. The same with a panel and a battery.
     Metres; the floor of the bucket is 0. Where each picture stands: left, bottom, width, height in metres of the picture.
     ===================================================================================== */
  var BR = 0.1344, BH = 0.30, FULL = 400, MOUTH = 0.385, PA = 0.36, PB = 0.175;                                       // the bucket inside, watt-hours when it is full, and where the tap ends
  var PIC = { bucket: [-0.18, -0.05, 0.36, 0.42], water: [-0.14, -0.036, 0.28, 0.336], valve: [-0.04, -0.006, 0.32, 0.206], stream: 0.027 };
  /* The tap over the clear bucket. x: its middle, y: its floor, p: pixels to a metre. o: { lev: 0 to 1, how full it is; power: watts, how thick the stream is and how far the lever is turned; on: it runs;
     drip: closed, and a last drop falls; t: time; w: how wide the picture is, because its pipe goes out of it } */
  H.tap = function (ctx, x, y, p, o) {
    var yl = y - o.lev * BH * H.CO * p, rx = BR * p, ry = rx * H.SI, k;
    function put(name, q, sx, sw) { var im = S.shot(name); if (!im) return false; ctx.drawImage(im, sx || 0, 0, sw || im.width, im.height, x + q[0] * p, y - (q[1] + q[3]) * p, q[2] * p, q[3] * p); return true; }
    var ym = y - MOUTH * p, half = p * 0.0125 * Math.max(0.24, Math.sqrt(o.power / 200)), im = S.shot('tap-stream'), n = 6, sw;
    /* the water in the bucket: a picture of a full one, cut at its level */
    if (o.lev > 0.002) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, yl, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(x + rx, y); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI, false); ctx.closePath(); ctx.clip();
      if (!put('tap-water', PIC.water)) { ctx.fillStyle = '#6fb4e0'; ctx.fillRect(x - rx, yl - ry, 2 * rx, y + 2 * ry - yl); }
      /* where the stream falls in, it drags air down with it */
      if (o.on) for (k = 0; k < 16; k++) { var a = Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1, b = Math.abs(Math.sin(k * 78.233) * 12543.123) % 1, u = (o.t * (0.9 + a) + b) % 1, dp = Math.min(y - yl, p * 0.075) * Math.sin(u * Math.PI) * (0.4 + 0.6 * b); ctx.globalAlpha = 0.75 * (1 - u); K.dot(ctx, x + (a - 0.5) * (half * 3 + p * 0.05 * u), yl + dp, 0.8 + 1.4 * b, '#f2fbff'); }
      ctx.restore();
      var g = ctx.createLinearGradient(x - rx, yl - ry, x + rx * 0.5, yl + ry); g.addColorStop(0, '#7fbfe4'); g.addColorStop(0.45, '#c9e8f8'); g.addColorStop(1, '#8cc6e8');
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, yl, rx, ry, 0, 0, 7); ctx.fillStyle = g; ctx.fill(); ctx.clip(); ctx.strokeStyle = '#f4fbff'; ctx.lineWidth = 1.2;
      if (o.on) for (k = 0; k < 3; k++) { var q = (o.t * 0.9 + k / 3) % 1; ctx.globalAlpha = 0.8 * (1 - q); ctx.beginPath(); ctx.ellipse(x, yl, half + (rx - half) * q, (half + (rx - half) * q) * H.SI, 0, 0, 7); ctx.stroke(); }
      ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(244,251,255,0.85)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, yl, rx - 0.6, ry - 0.4, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
    }
    /* the stream: as thick as the power is large */
    var yb = o.lev > 0.002 ? yl : y;
    if (o.on && im) { sw = im.height / n; for (k = 0; k < n; k++) { var y0 = ym + (yb - ym) * k / n; ctx.drawImage(im, 0, sw * k, im.width, sw, x - half * PIC.stream / 0.025 + Math.sin(o.t * 11 + k * 1.9) * 0.35, y0, 2 * half * PIC.stream / 0.025, (yb - ym) / n + 0.6); } }
    else if (o.on) { ctx.fillStyle = '#9fd3f0'; ctx.fillRect(x - half, ym, 2 * half, yb - ym); }
    else if (o.drip) { var dr = (o.t * 0.8) % 1; K.dot(ctx, x, ym + (yb - ym) * dr * dr, 2.2, '#8fd0f2'); }
    if (o.on && o.lev > 0.002) { ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#f2fbff'; ctx.beginPath(); ctx.ellipse(x, yl, half * 1.45, half * 0.6, 0, 0, 7); ctx.fill(); ctx.restore(); }
    put('tap-bucket', PIC.bucket);
    /* the tap: its lever turns with the power, and its pipe goes out of the picture */
    var v = S.shot('tap-valve'), q0 = [PIC.valve[0], PIC.valve[1] + MOUTH, PIC.valve[2], PIC.valve[3]], f = v && v.width / 6, i = o.on ? Math.min(5, Math.round((o.power - 10) / 190 * 5)) : 0, xe = x + (q0[0] + q0[2]) * p;
    if (v) { if (xe < o.w) ctx.drawImage(v, i * f + f - 3, 0, 1, v.height, xe - 1, y - (q0[1] + q0[3]) * p, o.w - xe + 2, q0[3] * p); put('tap-valve', q0, i * f, f); }
  };
  Campus.sim('t1-tap', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.95 : 0.52), view = 'tap', REST = 3.5, run, rest, t = 0, still = H.still(cv, C);
    var vc = api.choice({ label: 'מה רואים', options: [{ value: 'tap', label: 'ברז ודלי' }, { value: 'sat', label: 'לוח וסוללה' }], value: 'tap', onChange: function (v) { view = v; } });
    var p = api.slider({ label: 'הקצב', min: 10, max: 200, step: 5, value: 60, digits: 0, unit: 'ואט', onInput: hold });
    var m = api.slider({ label: 'כמה זמן הוא זורם', min: 5, max: 120, step: 5, value: 60, digits: 0, unit: 'דקות', onInput: hold });
    var say = H.say(api.readout());
    api.note('הזרימה רצה מהר: שעתיים עוברות כאן בחמש שניות. בכל פעם היא מתחילה מדלי ריק. הלוח והסוללה אינם באותו קנה מידה, והתאים מצוירים שקופים כדי לראות כמה הם מלאים.');
    function hold() { run = 1; rest = L.STILL ? REST : 0; }                 // a hand on the sliders sees the result at once; the flow starts again when it lets go, and where motion is turned off as soon as it is started
    hold();
    api.onState(function (s) { if (s.v) { view = s.v; vc.set(s.v); } if (s.p) p.set(s.p); if (s.t) m.set(s.t); hold(); });
    ['tap-bucket', 'tap-water', 'tap-valve', 'tap-stream'].forEach(function (n) { S.shot(n, function () { api.redraw(); }); });
    H.alive(api, function (dt) { t += dt; if (run < 1) run = Math.min(1, run + dt / (0.5 + m.value / 120 * 5)); else { rest += dt; if (rest > REST) { run = 0; rest = 0; } } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, E = p.value * m.value / 60, now = E * run, on = run < 1, sat = view === 'sat', lev = Math.round(now / FULL * 400) / 400, nar = w < 460;
      var P = Math.min(h * 0.965 / 0.62, w * (nar ? 0.38 : 0.3) / 0.27), cx = w * (nar ? 0.52 : 0.5), yf = h * 0.5 + 0.262 * P, yl = yf - lev * BH * H.CO * P, k, big = '700 ' + (nar ? 16 : 20) + 'px "Noto Sans Hebrew", sans-serif';
      ctx.clearRect(0, 0, w, h); ctx.save(); ctx.imageSmoothingQuality = 'high';
      if (sat) panel(); else H.tap(ctx, cx, yf, P, { lev: lev, power: p.value, on: on, drip: rest < 1.6, t: t, w: w });
      ctx.restore();

      function panel() {
        var c = H.stage(cv, cx, yf, P), s = Math.sqrt(p.value / 200), q = S.mul(S.turn([0, 0, 1], 14), S.turn([1, 0, 0], 44)), at = [0, 0.03, 0.488], sun = [0.72, -0.12, 0.68], n = S.apply(q, [0, 0, 1]), ex = S.apply(q, [1, 0, 0]), ey = S.apply(q, [0, 1, 0]);
        var it = H.cells([0, 0, 0], 1, lev, C.c).concat(H.flat(at, PA * s, PB * s, q, { cell: 0.036, glow: on ? 0.5 : 0 }));
        it.push({ m: 'rod', M: S.mat([0, 0.05, 0.42], null, [0.008, 0.008, 0.12]), sz: [0.008, 0.008, 0.12], c: '#9aa3b0', metal: 0.85, r: 0.3 });
        still([p.value, on, lev].join(), function (g) { S.draw(g, { cam: c, items: it, sun: sun, shine: 0.25, amb: 0.24, shadow: 0.42, around: [0, 0, 0.3] }); });
        /* the wire, the charge that moves in it, and the light that falls on the panel */
        var a = c.at([0, 0.03, 0.40]), b = c.at([0, 0, 0.332]); K.line(ctx, a[0], a[1], b[0], b[1], C.b, 3);
        if (on) { H.flow(ctx, [[a[0], a[1] - 4], [b[0], b[1]]], t * 1.6, Math.round(1 + p.value / 60), C.you, 3.2); for (k = 0; k < 9; k++) { var fx = (k % 3 - 1) * 0.3, fy = (Math.floor(k / 3) - 1) * 0.3, u = (t * 0.9 + Math.abs(Math.sin(k * 12.9898) * 43758.5) % 1) % 1, o = S.add(S.add(S.add(at, ex, fx * PA * s), ey, fy * PB * s), n, 0.004), d = S.unit(sun), l0 = 0.26 * (1 - u); ctx.save(); ctx.globalAlpha = Math.min(1, 4 * u); S.path(ctx, c, [S.add(o, d, l0 + 0.055), S.add(o, d, l0)], C.you, 2.2); ctx.restore(); } }
      }
      /* the scale: watt-hours on the left, and what is inside now on the right, at its own height */
      var xs = cx - (BR + (sat ? 0.012 : 0.028)) * P; for (k = 1; k <= 4; k++) { var ys = yf - k / 4 * BH * H.CO * P; K.line(ctx, xs - 9, ys, xs, ys, C.muted, 1.5); K.text(ctx, String(k * 100), xs - 14, ys, C.muted, K.NUMS, 'right'); }
      var xr = cx + (BR + 0.03) * P, yn = K.clamp(yl, yf - BH * H.CO * P + 14, yf - 12), blue = sat ? C.c : '#8fd0f2'; K.line(ctx, xr - 6, yl, xr + 5, yl, blue, 2);
      K.text(ctx, K.fmt(now, now < 20 && now % 1 > 0.05 && !on ? 1 : 0), xr + 10, yn - 7, blue, big, 'left'); K.text(ctx, 'ואט-שעה', xr + 10, yn + 12, blue, K.SMALL, 'left', true); K.text(ctx, 'אנרגיה', xr + 10, yn - 26, C.muted, K.SMALL, 'left', true);
      var yp = yf - (MOUTH - 0.012) * P, xp = cx + (sat ? 0.05 : 0.04) * P; K.text(ctx, 'הספק: ' + K.fmt(p.value) + ' ואט', xp, yp, sat ? C.you : blue, big, 'left', true);
      /* the clock */
      var R0 = Math.min(w * 0.1, h * 0.105), kx = R0 + 10, ky = R0 + 10, a0 = -Math.PI / 2, a1 = m.value / 120 * TAU;
      K.ring(ctx, kx, ky, R0, C.line, 6); ctx.save(); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = C.you + '44'; ctx.beginPath(); ctx.arc(kx, ky, R0, a0, a0 + a1); ctx.stroke(); if (run > 0.005) { ctx.strokeStyle = C.you; ctx.beginPath(); ctx.arc(kx, ky, R0, a0, a0 + a1 * run); ctx.stroke(); } ctx.restore();
      K.text(ctx, K.fmt(m.value * run), kx, ky - 6, C.text, '700 17px "Noto Sans Hebrew", sans-serif'); K.text(ctx, 'דקות', kx, ky + 11, C.muted, K.SMALL, 'center', true);
      say('<b>' + K.fmt(p.value) + ' ואט</b> במשך ' + (m.value === 60 ? 'שעה' : m.value === 120 ? 'שעתיים' : K.fmt(m.value) + ' דקות') + ': ' + (sat ? 'בסוללה' : 'בדלי') + ' הצטברו <b>' + K.fmt(E, E < 20 && E % 1 > 0.05 ? 1 : 0) + ' ואט-שעה</b>.');
    });
  });

  /* =====================================================================================
     1. The four parts of the electrical system along one orbit, and what one more device asks of them (in orange).
     One unit of the scene is about the height of the drawing.
     ===================================================================================== */
  var PARTS = { src: 'מקור', reg: 'ויסות', sto: 'אגירה', dis: 'חלוקה' };
  /* the devices, each about 0.13 wide, standing around the point p */
  var item = H.item, DEV = H.DEV;
  Campus.sim('t1-parts', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.04 : 0.56), mode = 'all', hi = null, u = 0.1, t = 0, box = {}, still = H.still(cv, C);
    var mc = api.choice({ label: 'איפה הלוויין', options: [{ value: 'all', label: 'הקפה שלמה' }, { value: 'sun', label: 'באור' }, { value: 'dark', label: 'בצל' }], value: 'all', onChange: function (v) { mode = v; } });
    var add = api.slider({ label: 'מכשיר נוסף, שעובד תמיד', min: 0, max: 200, step: 10, value: 0, digits: 0, unit: 'ואט' });
    var say = H.say(api.readout());
    api.note('הלוויין שלנו: 240 ואט, 35 דקות צל בכל הקפה. בכתום: מה שהמכשיר הנוסף דורש, לוח נוסף ותאי סוללה נוספים. לחצו על אחד החלקים.');
    api.onState(function (s) { if (s.m) { mode = s.m; mc.set(s.m); } if (s.add != null) add.set(s.add); hi = s.hi || null; });
    api.keeps(function () { return hi; }, function (v) { hi = v; });
    api.drag(cv, { low: true, start: function (x, y) { var k, b; for (k in box) { b = box[k]; if (Math.abs(x - b[0]) < b[2] / 2 + 8 && Math.abs(y - b[1]) < b[3] / 2 + 8) { hi = hi === k ? null : k; break; } } return false; } });
    H.alive(api, function (dt) { t += dt; u = (u + dt / 14) % 1; }); S.onPhotos(function () { api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, tall = w / h < 1.3, sh = SAT.te / SAT.T, uu = mode === 'sun' ? 0.3 : mode === 'dark' ? 1 - sh / 2 : u, sun = uu < 1 - sh, more = add.value;
      /* what the device asks for: panel for its share of the whole orbit, and battery for the shadow */
      var dA = H.pArray(more, SAT.te, SAT.td) / (H.perM2(SAT.eff, SAT.sun) * H.life(SAT.deg, SAT.years)), wh = more * SAT.te / 60 / 0.9 / SAT.dod, dKg = wh / 130, lev = Math.round((sun ? 0.8 + 0.2 * Math.min(1, uu / (1 - sh) * 1.15) : 1 - 0.2 * (uu - 1 + sh) / sh) * 250) / 250;
      var m = tall ? h * 0.92 : Math.min(h, w * 0.62), c = H.stage(cv, w / 2, h / 2, m), it = [], toSun = [0.55, -0.42, 0.72], big = K.LABEL, k;
      function at(x, y) { return [c.X(x), 0, c.Z(y)]; }
      function put(a) { it = it.concat(a); }
      ctx.clearRect(0, 0, w, h);
      /* where everything stands */
      var P = tall ? { src: [w * 0.67, h * 0.15], reg: [w * 0.70, h * 0.45], sto: [w * 0.33, h * 0.595], bar: h * 0.715, dev: h * 0.85, sky: [w * 0.17, h * 0.16, h * 0.066] } : { src: [w * 0.83, h * 0.24], reg: [w * 0.575, h * 0.27], sto: [w * 0.555, h * 0.92], bar: w * 0.36, dev: w * 0.105, sky: [w * 0.88, h * 0.77, h * 0.088] };
      var names = more ? ['מחשב', 'מצלמה', 'משדר', 'מכשיר נוסף'] : ['מחשב', 'מצלמה', 'משדר'], make = [DEV.computer, DEV.camera, DEV.radio, DEV.extra], n = names.length, spots = names.map(function (q, i) { var v = (i + 0.5) / n; return tall ? [w * (0.97 - 0.94 * v), P.dev] : [P.dev, h * (0.07 + 0.84 * v)]; });

      /* the source: a panel for 2 square metres, and an orange piece for the device */
      var a0 = 0.27, b0 = 0.165, ax = a0 * dA / SAT.area, q = S.mul(S.turn([0, 0, 1], 12), S.turn([1, 0, 0], 48)), ex = S.apply(q, [1, 0, 0]), p0 = at(P.src[0], P.src[1]);
      put(H.flat(S.add(p0, ex, -ax / 2), a0, b0, q, { cell: 0.034, glow: sun ? 0.45 : 0 })); if (ax > 0.004) put(H.flat(S.add(p0, ex, a0 / 2 + 0.006), ax, b0, q, { cell: 0.034, c: C.b, face: '#7a4412', glow: 0 }));
      /* the regulator: a box of electronics with cooling fins */
      var r0 = at(P.reg[0], P.reg[1]), RW = 0.19, RH = 0.12;
      put(item(r0, 'box', [0, 0, 0], [RW, 0.12, RH], { c: '#556175', metal: 0.5, r: 0.38 })); for (k = 0; k < 9; k++) put(item(r0, 'box', [(k - 4) * 0.0205, 0, RH / 2 + 0.013], [0.007, 0.112, 0.026], { c: '#98a2b1', metal: 0.7, r: 0.35 }));
      put(item(r0, 'box', [0, -0.061, 0], [RW * 0.86, 0.002, RH * 0.7], { c: '#0f151f', r: 0.7 }));
      /* the storage: eight cells of about 100 watt-hours, and orange ones for the device */
      var bk = tall ? 0.74 : 0.82, st = H.STEP * bk, more1 = Math.ceil(wh / 100 - 0.05), cols = Math.ceil(more1 / 2), b1 = at(P.sto[0], P.sto[1]), side = tall ? -1 : 1, x1 = side * (2 + cols / 2) * st + side * 0.01;
      put(H.cells(b1, bk, lev, C.c, { n: 4, m: 2 })); if (more1 > 0) put(H.cells(S.add(b1, [x1, 0, 0]), bk, lev, C.b, { n: cols, m: 2, count: more1, strip: C.b }));
      /* the distribution: a copper bar, and a switch at every line */
      var bar = tall ? [at(w * 0.5, P.bar), [w * 0.9 / m, 0.024, 0.024]] : [at(P.bar, h * 0.49), [0.024, 0.024, h * 0.86 / m / H.CO]];
      put({ m: 'box', M: S.mat(bar[0], null, bar[1]), sz: bar[1], c: '#c98a4b', metal: 0.85, r: 0.3 });
      spots.forEach(function (p, i) { put(tall ? item(at(p[0], P.bar), 'box', [0, 0, -0.03], [0.042, 0.04, 0.036], { c: i === 3 ? C.b : '#e6e9ee', r: 0.5 }) : item(at(P.bar, p[1]), 'box', [-0.03, 0, 0], [0.036, 0.04, 0.042], { c: i === 3 ? C.b : '#e6e9ee', r: 0.5 })); put(make[i](at(p[0], p[1] - (i === 1 ? m * 0.008 : 0)), tall ? 1.02 : 0.98, C.b)); });
      /* the Earth, and the orbit around it */
      var ox = P.sky[0], oy = P.sky[1], R0 = P.sky[2], ro = R0 * 1.62, away = Math.atan2(toSun[2], -toSun[0]), half = sh * Math.PI, th = away + half + uu * TAU; put(S.earthBall(at(ox, oy), R0 / m, S.mul(S.turn([1, 0, 0], -18), S.turn([0, 0, 1], 60))));

      /* the wires go behind the bodies */
      var W1 = tall ? [[P.src[0], P.src[1] + 6], [P.reg[0], P.reg[1] - m * 0.09]] : [[P.src[0] - m * 0.05, P.reg[1]], [P.reg[0] + m * 0.1, P.reg[1]]];
      var W2 = tall ? [[P.reg[0] - m * 0.1, P.reg[1] + 3], [P.sto[0] + st * 2.2 * m, P.reg[1] + 3]] : [[P.reg[0], P.reg[1] + m * 0.07], [P.reg[0], P.sto[1] - (H.CELL * bk * H.CO + 0.03) * m]];
      var W3 = tall ? [[P.reg[0], P.reg[1] + m * 0.07], [P.reg[0], P.bar]] : [[P.reg[0] - m * 0.1, P.reg[1]], [P.bar, P.reg[1]]];
      still([sun, more, lev].join(), function (g) {
        [W1, W2, W3].forEach(function (l) { K.line(g, l[0][0], l[0][1], l[1][0], l[1][1], C.muted, 3.5); });
        spots.forEach(function (p) { if (tall) K.line(g, p[0], P.bar, p[0], p[1], C.muted, 3); else K.line(g, P.bar, p[1], p[0], p[1], C.muted, 3); });
        S.draw(g, { cam: c, items: it, sun: toSun, shine: sun ? 0.3 : 0.05, amb: sun ? 0.24 : 0.2, shadow: Math.max(0.6, w / m * 0.55), around: [0, 0, 0] });
      });

      /* what flows now: from the panel while there is light, from the battery in the shadow */
      var fc = sun ? C.you : C.c, r = 3.2;
      if (sun) { H.flow(ctx, W1, t * 0.75, 3, C.you, r); if (lev < 0.999) H.flow(ctx, W2, t * 0.9, 3, C.c, r); } else H.flow(ctx, [W2[1], W2[0]], t * 0.9, 3, C.c, r);
      H.flow(ctx, W3, t * 0.9, 3, fc, r);
      spots.forEach(function (p, i) { var e = tall ? [[P.reg[0], P.bar], [p[0], P.bar], [p[0], p[1] - m * 0.06]] : [[P.bar, P.reg[1]], [P.bar, p[1]], [p[0] + m * 0.075, p[1]]]; H.flow(ctx, e, t * 0.45 + i * 0.31, 3, i === 3 ? C.b : fc, 2.7); });
      if (sun) for (k = 0; k < 8; k++) { var rf = function (g) { return Math.abs(Math.sin(k * g) * 43758.5) % 1; }, v = (t * 0.8 + rf(12.9898)) % 1, f = S.add(S.add(p0, ex, (rf(4.1) - 0.5) * (a0 + ax) * 0.9), S.apply(q, [0, 1, 0]), (rf(7.7) - 0.5) * b0 * 0.8), o = c.at(S.add(f, toSun, 0.17 * (1 - v))), o2 = c.at(S.add(f, toSun, 0.17 * (1 - v) + 0.045)); ctx.save(); ctx.globalAlpha = Math.min(1, 5 * v, 5 * (1 - v)); K.line(ctx, o[0], o[1], o2[0], o2[1], C.you, 2.2); ctx.restore(); }

      /* names. In orange, what the device adds */
      function name(id, x, y, al) { K.text(ctx, PARTS[id], x, y, hi === id ? C.you : C.text, big, al || 'center', true); }
      function plus(txt, x, y, al) { if (more) K.text(ctx, 'עוד ' + txt, x, y, C.b, K.SMALL, al || 'center', true); }
      var a1 = K.fmt(dA, 1) + ' מ"ר', k1 = K.fmt(dKg, 1) + ' ק"ג', half1 = (2 * st + 0.012) * m, wide1 = cols * st * m, top = P.sto[1] - (H.CELL * bk * H.CO + 0.05) * m;
      if (tall) {
        name('src', P.src[0] - 12, P.src[1] + m * 0.13, 'right'); plus(a1, P.src[0] + 12, P.src[1] + m * 0.13, 'left'); name('reg', P.reg[0] + m * RW / 2 + 15, P.reg[1], 'left'); name('dis', P.reg[0] + 14, P.bar - m * 0.05, 'left');
        name('sto', P.sto[0] + half1, top - 17, 'right'); plus(k1, P.sto[0] + half1 - 52, top - 17, 'right');
      } else {
        var under = P.src[1] + Math.max(m * 0.135, m * 0.0725 + 17);      // the names leave room for the ring around a part
        name('src', P.src[0], under); plus(a1, P.src[0], under + 17); name('reg', P.reg[0], P.reg[1] - m * 0.092 - 19); name('dis', P.bar + 16, h * 0.1, 'left');
        name('sto', P.sto[0] - half1 - 10, P.sto[1] - m * 0.16, 'right'); plus(k1, P.sto[0] + half1 - 8, top - 17, 'left');
      }
      H.display(ctx, P.reg[0], P.reg[1], m * 0.164, m * 0.083, '28 וולט', '#7ef0bd');
      spots.forEach(function (p, i) { var col = i === 3 ? C.b : C.muted; if (tall) K.text(ctx, names[i], p[0], Math.min(h - 8, P.dev + m * 0.112), col, K.SMALL, 'center', true); else K.text(ctx, names[i], (p[0] + m * 0.08 + P.bar - m * 0.05) / 2, p[1] - 11, col, K.SMALL, 'center', true); });
      /* the orbit: amber in the light, grey in the shadow */
      ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = C.you; ctx.beginPath(); ctx.arc(ox, oy, ro, away + half, away - half + TAU); ctx.stroke(); ctx.strokeStyle = C.muted; ctx.beginPath(); ctx.arc(ox, oy, ro, away - half, away + half); ctx.stroke(); ctx.restore();
      K.sat(ctx, ox + ro * Math.cos(th), oy + ro * Math.sin(th), C, sun ? C.you : C.muted, 4.5); if (tall) K.text(ctx, sun ? 'באור' : 'בצל', ox + ro + 9, oy, sun ? C.you : C.muted, K.SMALL, 'left', true); else K.text(ctx, sun ? 'באור' : 'בצל', ox - ro - 9, oy, sun ? C.you : C.muted, K.SMALL, 'right', true);
      /* a ring around the part in question */
      box = { src: [P.src[0], P.src[1] - 2, (a0 + ax) * m, m * 0.145], reg: [P.reg[0], P.reg[1] - m * 0.012, m * RW, m * 0.16], sto: [P.sto[0] + side * wide1 / 2, (P.sto[1] + top) / 2 + 4, 2 * half1 + wide1, P.sto[1] - top + 4], dis: tall ? [w * 0.5, P.bar + 6, w * 0.9, m * 0.07] : [P.bar - 7, h * 0.49, m * 0.075, h * 0.86] };
      if (hi && box[hi]) { var bx = box[hi]; ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2.6); H.round(ctx, bx[0] - bx[2] / 2 - 7, bx[1] - bx[3] / 2 - 7, bx[2] + 14, bx[3] + 14, 11, null, C.you, 2.4); ctx.restore(); }

      var mo = more ? ' עוד ' + K.fmt(more) + ' ואט' : '';
      say(hi === 'src' ? '<b>מקור:</b> מייצר חשמל כל עוד יש אור.' + (mo ? mo + ' דורשים <b>עוד ' + a1 + '</b> של לוח.' : '')
        : hi === 'sto' ? '<b>אגירה:</b> מתמלאת באור ומתרוקנת בצל.' + (mo ? mo + ' דורשים <b>עוד ' + k1 + '</b> של סוללה.' : '')
        : hi === 'reg' ? '<b>ויסות:</b> שומר על מתח יציב, ועוצר את הטעינה כשהסוללה מלאה.'
        : hi === 'dis' ? '<b>חלוקה:</b> קו משלו לכל מכשיר, עם מתג והגנה.'
        : mo ? 'בשביל' + mo + ' הלוויין צריך <b>עוד ' + a1 + '</b> של לוח <b>ועוד ' + k1 + '</b> של סוללה.'
        : mode === 'dark' ? '<b>בצל:</b> הסוללה מזינה את כל המכשירים.' : mode === 'sun' ? '<b>באור:</b> הלוחות מזינים את המכשירים, וגם ממלאים את הסוללה.' : 'באור הלוחות מזינים את המכשירים וממלאים את הסוללה. בצל הסוללה מזינה לבד.');
    });
  });

  /* =====================================================================================
     3. The shadow of the Earth. The plane of the orbit lies flat like a glass table and the Sun climbs above it: the shadow on the table gets
     shorter, until it no longer reaches the orbit. Lengths in radii of the Earth; x points away from the Sun, z up from the plane.
     ===================================================================================== */
  Campus.sim('t1-eclipse', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.9 : 0.5), u = 0.3, WIDE = 1.32;
    var alt = K.altSlider(api, { min: 400, max: 36000, value: 700 });
    var be = api.slider({ label: 'זווית השמש מעל מישור המסלול', min: 0, max: 90, step: 0.5, value: 22.5, unit: '°', format: deg });
    var say = H.say(api.readout()), view = L.view(api, cv, { yaw: -102, pitch: 25, min: 6, max: 74, fov: 26, upz: 1, at: [0, 0, 0], dist: 6 });
    api.note('כדור הארץ, גובה המסלול והצל באותו קנה מידה. הלוויין מוגדל מאוד, והתנועה שלו מהירה מאוד. הצל מפושט לגליל ברוחב של כדור הארץ.');
    api.onState(function (s) { if (s.h) alt.set(s.h); if (s.b != null) be.set(s.b); });
    H.alive(api, function (dt) { u = (u + dt / 13) % 1; });

    function deg(v) { return K.fmt(v, v % 1 ? 1 : 0); }
    /* The camera. Its distance: as near as the glass table, the Earth and the Sun beside the orbit let it come. When the Sun climbs, the Earth goes down a little, and
       the Sun finds its place above it */
    function cam() {
      var tall = cv.w / cv.h < 1.35, B = { x: 0, y: 0, w: Math.round(cv.w), h: Math.round(cv.h - (tall ? 64 : 50)) }, r = K.rOf(alt.h) / K.RE, Rp = r * WIDE, pit = K.clamp(25 + view.rot.pitch, 6, 74) * D;
      var f = (B.w < B.h ? B.w : B.h) / 2 / Math.tan(13 * D), R = Math.min((B.h - 48) / 2, B.w / 2 - 40), low = B.h / 2 - 8, d = Math.max(Math.hypot(1, f / R), r * f / (B.w / 2 - 62), Rp * (f * Math.sin(pit) / low + Math.cos(pit)));
      var R0 = f / Math.sqrt(d * d - 1), edge = f * Rp * Math.sin(pit) / (d - Rp * Math.cos(pit)), sink = Math.max(0, B.h / 2 - 6 - Math.max(R0, edge)) * Math.sin(be.value * D), c = view(B, { dist: d, shift: [0, sink / B.h] });
      return { c: c, B: B, r: r, R0: R0, tall: tall, o: [B.w / 2, B.h / 2 + sink] };
    }
    function toSun(b) { return [-Math.cos(b * D), 0, Math.sin(b * D)]; }
    function sunAt(b, g) { g = g || cam(); var p = g.c.at(S.scale(toSun(b), 0.4)), x = p[0] - g.o[0], y = p[1] - g.o[1], k = 1 / (Math.hypot(x / (g.B.w / 2 - 30), y / ((y < 0 ? g.o[1] : g.B.h - g.o[1]) - 18)) || 1); return [g.o[0] + x * k, g.o[1] + y * k]; }
    var hand = api.grab(cv, [{ at: function () { return sunAt(be.value); }, set: function (x, y) { var g = cam(); be.set(Math.round(api.nearest(function (b) { return sunAt(b, g); }, 0, 90, 180, x, y) * 2) / 2); }, r: 32 }], { hint: 'גררו את השמש למעלה' });

    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = cam(), c = g.c, r = g.r, b = be.value * D, SUN = toSun(be.value), T = K.period(K.rOf(alt.h)) / 60, te = H.shadowMin(alt.h, be.value), half = Math.PI * te / T, Rp = r * WIDE, e = c.eye, k;
      ctx.clearRect(0, 0, w, h);
      function on(a, q) { return [q * Math.cos(a), q * Math.sin(a), 0]; }
      function trace(pts) { pts.forEach(function (p, i) { var q = c.at(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
      /* the Earth stands between a point and the eye */
      function hid(p) { var v = S.add(p, e, -1), A = S.dot(v, v), Q = S.dot(e, v), q = Q * Q - A * (S.dot(e, e) - 1); return q > 0 && Q < 0 && (-Q - Math.sqrt(q)) / A < 0.999; }
      var disc = [], dark = [], face = Math.atan2(e[1], e[0]), R0 = g.R0;
      for (k = 0; k < 120; k++) disc.push(on(k / 120 * TAU, Rp));
      for (k = 0; k <= 60; k++) { var y = Math.sin((k / 30 - 1) * Math.PI / 2), xe = Math.sqrt(1 - y * y); dark.push([Math.max(xe, Math.min(xe / Math.max(1e-6, Math.sin(b)), Math.sqrt(Rp * Rp - y * y))), y, 0]); }
      for (k = 60; k >= 0; k--) { y = Math.sin((k / 30 - 1) * Math.PI / 2); dark.push([Math.sqrt(1 - y * y), y, 0]); }
      function table() {
        ctx.fillStyle = C.a + '1e'; ctx.beginPath(); trace(disc); ctx.fill();
        ctx.fillStyle = C.e + '66'; ctx.beginPath(); trace(dark); ctx.fill();
      }
      /* the orbit in pieces: gold in the light, violet in the shadow; dotted where the Earth hides it */
      function ring(front) {
        var pts = [], was = null, n = 240;
        function flush() { if (pts.length > 1 && was) S.path(ctx, c, pts, (was[0] ? C.e : C.you) + (was[1] ? '99' : ''), was[1] ? 1.6 : was[0] ? 4.5 : 3, was[1] ? [2, 5] : null); }
        for (var i = 0; i <= n; i++) {
          var a = i / n * TAU, p = on(a, r), ds = Math.abs(a > Math.PI ? a - TAU : a) < half, hh = hid(p), near = S.dot(p, e) > 0, key = near === front ? [ds, hh] : null;
          if (String(key) !== String(was)) { if (was) pts.push(p); flush(); pts = []; was = key; }
          if (key) pts.push(p);
        }
        flush();
      }
      table(); ctx.save(); ctx.strokeStyle = C.a + '55'; ctx.lineWidth = 1.2; ctx.beginPath(); trace(disc); ctx.stroke(); ctx.restore(); ring(false);

      /* the satellite: its camera to the Earth, its wings to the Sun */
      var th = half + TAU * u, p = on(th, r), inD = te > 0 && u > 1 - te / T, q = S.mul(S.mul(S.turn([0, 0, 1], th / D), S.mul(S.turn([0, 0, 1], 90), S.turn([1, 0, 0], -90))), S.turn([0, 0, 1], be.value)), sb = S.apply([q[0], -q[1], -q[2], -q[3]], SUN), wing = Math.atan2(-sb[0], -sb[2]) / D, size = 0.088 * r;
      var sat = S.move(S.sat({ wing: wing }), p, q, size), back = S.dot(p, e) < 0;
      if (back) S.draw(ctx, { cam: c, items: sat, sun: inD ? c.f : SUN, shadow: 0, amb: inD ? 0.12 : 0.1, shine: inD ? 0.1 : 0.3, earth: S.scale(p, -1) });
      /* the Earth stands still, so it is painted once: over a satellite that is behind it, under one that is before it */
      L.keep(ctx, 'earth', g.B, [S.ready, be.value, alt.h, view.rot.yaw, view.rot.pitch], function (x) { S.draw(x, { cam: c, items: [S.earthBall([0, 0, 0], 1, S.mul(S.turn([1, 0, 0], -52), S.turn([0, 0, 1], -60)))], sun: SUN, shadow: 0, amb: 0.1, shine: 0.3 }); });
      /* the half of the table that is nearer than the Earth lies over it */
      ctx.save(); ctx.beginPath(); ctx.arc(g.o[0], g.o[1], R0, 0, TAU); ctx.clip(); ctx.beginPath();
      var near = []; for (k = 0; k <= 48; k++) near.push(on(face - Math.PI / 2 + k / 48 * Math.PI, Rp)); for (k = 48; k >= 0; k--) near.push(on(face - Math.PI / 2 + k / 48 * Math.PI, 1)); trace(near); ctx.clip(); table(); ctx.restore();
      ring(true);
      if (!back) S.draw(ctx, { cam: c, items: sat, sun: inD ? c.f : SUN, shadow: inD ? 0 : 2.6 * size, around: p, amb: inD ? 0.12 : 0.2, shine: inD ? 0.1 : 0.45, earth: S.scale(p, -1) });

      /* the Sun, its height above the table, and its light: three rays that stay inside the picture */
      var s = sunAt(be.value, g), vx = g.o[0] - s[0], vy = g.o[1] - s[1], l = Math.hypot(vx, vy); vx /= l; vy /= l;
      [-0.42, 0, 0.42].forEach(function (f) { f -= 0.42 * Math.min(1, be.value / 20); var a0 = 32, a1 = Math.min(l - R0 - 9, a0 + 80), X = s[0] - vy * f * R0, Y = s[1] + vx * f * R0; if (a1 - a0 < 24 || Y + vy * a0 < 6) return; K.arrow(ctx, X + vx * a0, Y + vy * a0, X + vx * a1, Y + vy * a1, C.you + 'cc', 2); });
      if (be.value >= 4) {
        var arc = [], ra = r * 1.07; for (k = 0; k <= 24; k++) arc.push([-ra * Math.cos(b * k / 24), 0, ra * Math.sin(b * k / 24)]);
        S.path(ctx, c, [[-1, 0, 0], [-Rp, 0, 0]], C.text, 1.2, [4, 4]); S.path(ctx, c, arc, C.text, 1.6); var lb = c.at([-ra * 1.13 * Math.cos(b / 2), 0, ra * 1.13 * Math.sin(b / 2)]);
        K.text(ctx, '\u2066' + deg(be.value) + '°\u2069', lb[0] - 6, lb[1], C.text, K.LABEL, 'center');
      }
      var gl = ctx.createRadialGradient(s[0], s[1], 5, s[0], s[1], 30); gl.addColorStop(0, C.you); gl.addColorStop(0.35, C.you + '77'); gl.addColorStop(1, C.you + '00');
      ctx.save(); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(s[0], s[1], 30, 0, TAU); ctx.fill(); ctx.restore(); K.dot(ctx, s[0], s[1], 11, C.you);
      var nm = c.at(on(face + 0.85, Rp)), nw = (ctx.font = K.SMALL, ctx.measureText('מישור המסלול').width);
      K.text(ctx, 'מישור המסלול', Math.min(nm[0] + 6, w - nw - 6), Math.min(nm[1] + 10, g.B.h - 6), C.a, K.SMALL, 'left', true);
      hand.paint(ctx, C.you);

      /* one time round as a strip: light, and then shadow */
      function mins(m) { return m < 119 ? K.fmt(m) + ' דקות' : K.fmt(m / 60, 1) + ' שעות'; }
      var x0 = 14, x1 = w - 14, y1 = h - (g.tall ? 20 : 14), xs = x1 - (x1 - x0) * te / T, xm = x0 + (x1 - x0) * u;
      H.rect(ctx, x0, y1 - 6, xs - x0, 12, C.you + 'cc'); if (te > 0) H.rect(ctx, xs, y1 - 6, x1 - xs, 12, C.e);
      K.text(ctx, 'באור: ' + mins(T - te), x0, y1 - 20, C.you, K.LABEL, 'left', true); K.text(ctx, te > 0 ? 'בצל: ' + mins(te) : 'אין צל', x1, y1 - 20, te > 0 ? C.e : C.muted, K.LABEL, 'right', true);
      K.dot(ctx, xm, y1, 8, C.text); K.dot(ctx, xm, y1, 5, inD ? C.e : C.you);
      say('הקפה: ' + mins(T) + '. ' + (te > 0 ? 'בצל: <b>' + mins(te) + '</b>, ' + K.fmt(te / T * 100) + '% מההקפה. באור: ' + mins(T - te) + '.' : '<b>אין צל בכלל:</b> המסלול כולו עובר לצד הצל.'));
    });
  });

  /* =====================================================================================
     2. The power budget of our satellite along one orbit: who takes how much, and when. Under the graph stand the devices themselves, and the ones that
     work at this moment are lit.
     ===================================================================================== */
  var LOADS = [   // name, watts when on, share of the orbit it is on, colour key, device
    ['מחשב', 40, 1, 'a', 'computer'], ['בקרת מצב', 60, 1, 'd', 'wheel'], ['מקלט', 10, 1, 'e', 'receiver'], ['מערכת החשמל', 15, 1, 'muted', 'power'], ['חימום', 50, 0.6, 'b', 'heater'], ['מצלמה', 200, 0.15, 'you', 'camera'], ['משדר תמונות', 150, 0.1, 'c', 'radio']
  ];
  Campus.sim('t1-loads', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.05 : 0.5), still = H.still(cv, C), DARK = 1 - SAT.te / SAT.T;
    var cam = api.slider({ label: 'המצלמה עובדת', min: 0, max: 40, step: 1, value: 15, digits: 0, unit: '% מההקפה' });
    var tx = api.slider({ label: 'המשדר עובד', min: 0, max: 40, step: 1, value: 10, digits: 0, unit: '% מההקפה' });
    var out = { set: H.say(api.readout()) }, u = 0.3;
    api.note('הקפה אחת של הלוויין שלנו, 98.6 דקות. כל פס הוא מכשיר, והגובה שלו הוא ההספק. המצלמה עובדת רק באור, והחימום בעיקר בצל.');
    api.onState(function (s) { if (s.cam != null) cam.set(s.cam); if (s.tx != null) tx.set(s.tx); });
    /* when each load is on, as an interval of the orbit (0 to 1). The shadow is the last 35 minutes */
    function span(k) { var a = tx.value / 100, b = cam.value / 100, s = Math.min(0.62, 0.98 - a); return k === 4 ? [0.4, 1] : k === 5 ? [0.32 - b / 2, 0.32 + b / 2] : k === 6 ? [s, s + a] : [0, 1]; }
    function on(k, x) { var s = span(k); return x >= s[0] && x < s[1]; }
    function total(x) { return LOADS.reduce(function (a, L, k) { return a + (on(k, x) ? L[1] : 0); }, 0); }
    function box() { var nar = cv.w < 520; return { x0: 44, x1: cv.w - 10, y0: 20, y1: cv.h - (nar ? 176 : 74), xmin: 0, xmax: 1, ymin: 0, ymax: 560, rows: nar ? [4, 3] : [7], big: nar ? 1.28 : 1 }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(u), P.Y(total(u))]; }, set: function (x) { u = K.clamp(H.plot(box()).XI(x), 0, 0.999); }, r: 22 }], { hint: 'גררו את הנקודה לאורך ההקפה' });
    api.keeps(function () { return hand.used ? u : null; }, function (v) { if (v != null) { u = v; hand.used = true; } });
    H.alive(api, function (dt) { if (hand.held || hand.used) return false; u = (u + dt / 16) % 1; });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), cut = [0, 1], avg = 0, peak = 0, k;
      ctx.clearRect(0, 0, w, h);
      H.rect(ctx, P.X(DARK), o.y0, o.x1 - P.X(DARK), o.y1 - o.y0, C.e + '26');
      K.text(ctx, 'באור', (o.x0 + P.X(DARK)) / 2, o.y0 + 12, C.you, K.SMALL, 'center', true); K.text(ctx, 'בצל', (P.X(DARK) + o.x1) / 2, o.y0 + 12, C.e, K.SMALL, 'center', true);
      /* the loads one on another, from one change to the next */
      LOADS.forEach(function (L, i) { cut = cut.concat(span(i)); avg += L[1] * (i === 5 ? cam.value / 100 : i === 6 ? tx.value / 100 : L[2]); });
      cut = cut.sort(function (a, b) { return a - b; }).filter(function (v, i, a) { return !i || v - a[i - 1] > 1e-6; });
      for (k = 0; k < cut.length - 1; k++) { var mid = (cut[k] + cut[k + 1]) / 2, base = 0; LOADS.forEach(function (L, i) { if (!on(i, mid)) return; H.col(ctx, P.X(cut[k]), P.X(cut[k + 1]), P.Y(base + L[1]), P.Y(base), C[L[3]] + 'cc'); base += L[1]; }); peak = Math.max(peak, base); }
      H.frame(ctx, o, C); o.yt = [0, 100, 200, 300, 400, 500]; H.ticks(ctx, o, C, null, function (v) { return K.fmt(v); });
      K.text(ctx, 'ואט', o.x0 - 8, o.y0 - 9, C.muted, K.SMALL, 'right', true);
      var mean = 'ממוצע ' + K.fmt(avg) + ' ואט', taken = []; K.spot(ctx, mean, K.SMALL, taken, [[o.x0 + 8, P.Y(avg) - 14, 'left']]);
      K.line(ctx, o.x0, P.Y(avg), o.x1, P.Y(avg), C.text, 2, [7, 5]); K.tag(ctx, mean, o.x0 + 8, P.Y(avg) - 14, C.text, K.SMALL, 'left', true);

      /* the devices: lit while they work */
      var cells = [], y = o.y1 + 10, p = 262 * o.big, z = 44 * o.big, c = H.stage(cv, w / 2, h / 2, p), i = 0;
      o.rows.forEach(function (n) { var cw = (w - 8) / n; for (k = 0; k < n; k++, i++) cells.push({ L: LOADS[i], x: w - 4 - (k + 0.5) * cw, y: y, w: cw, on: on(i, u) }); y += z + 28; });
      still(cells.map(function (q) { return q.on ? 1 : 0; }).join(''), function (g) {
        var it = []; cells.forEach(function (q) { var b = H.DEV[q.L[4]]([c.X(q.x), 0, c.Z(q.y + z / 2 - (q.L[4] === 'camera' ? 3 : 0))], q.L[4] === 'camera' ? 0.88 : 1); it = it.concat(q.on ? b : H.dim(b, 0.34)); });
        S.draw(g, { cam: c, items: it, sun: [-0.45, -0.75, 0.6], shine: 0.35, amb: 0.34, shadow: 0 });
      });
      cells.forEach(function (q) {
        var col = C[q.L[3]]; H.rect(ctx, q.x - q.w / 2 + 3, q.y - 4, q.w - 6, 4, q.on ? col : col.slice(0, 7) + '44');
        K.text(ctx, q.L[0], q.x, q.y + z + 2, q.on ? C.text : C.muted, K.SMALL, 'center', true); K.text(ctx, q.L[1] + ' ואט', q.x, q.y + z + 16, q.on ? C.text : C.muted, K.SMALL, 'center', true);
      });

      /* this moment */
      var X = P.X(u), now = total(u), Y = P.Y(now);
      K.line(ctx, X, o.y0 + 24, X, o.y1, C.text + '88', 1.4, [3, 4]); K.dot(ctx, X, Y, 9, C.text + '33'); K.dot(ctx, X, Y, 5, C.text); hand.paint(ctx, C.you);
      var word = 'עכשיו ' + K.fmt(now) + ' ואט', x = K.clamp(X, o.x0 + 48, o.x1 - 48), at = K.spot(ctx, word, K.SMALL, taken, [[x, Y - 22], [x, P.Y(avg) - 36], [x, Y + 22]]); K.tag(ctx, word, at[0], at[1], C.you, K.SMALL, 'center', true);
      out.set('ממוצע: <b>' + K.fmt(avg) + ' ואט</b>. עם מרווח של 20%: <b>' + K.fmt(avg * 1.2) + ' ואט</b>. הרגע העמוס ביותר: ' + K.fmt(peak) + ' ואט. אנרגיה בהקפה אחת: ' + K.fmt(avg * SAT.T / 60) + ' ואט-שעה.');
    });
  });
})();
