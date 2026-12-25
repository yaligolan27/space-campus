/* Chapter 3, topic 1, with real bodies: a tap over a clear bucket and a panel over a battery (power and energy), and the four parts of the
   electrical system around our satellite. The pictures of the tap and of the bucket: tools/figures3d/tap.py. */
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
  Campus.sim('t1-tap', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.95 : 0.52), view = 'tap', run = 1, rest = 0, t = 0, still = H.still(cv, C);
    var vc = api.choice({ label: 'מה רואים', options: [{ value: 'tap', label: 'ברז ודלי' }, { value: 'sat', label: 'לוח וסוללה' }], value: 'tap', onChange: function (v) { view = v; } });
    var p = api.slider({ label: 'הקצב', min: 10, max: 200, step: 5, value: 60, digits: 0, unit: 'ואט', onInput: hold });
    var m = api.slider({ label: 'כמה זמן הוא זורם', min: 5, max: 120, step: 5, value: 60, digits: 0, unit: 'דקות', onInput: hold });
    var say = H.say(api.readout());
    api.note('הזרימה רצה מהר: שעתיים עוברות כאן בחמש שניות. בכל פעם היא מתחילה מדלי ריק. הלוח והסוללה אינם באותו קנה מידה, והתאים מצוירים שקופים כדי לראות כמה הם מלאים.');
    function hold() { run = 1; rest = 0; }                 // a hand on the sliders sees the result at once; the flow starts again when it lets go
    api.onState(function (s) { if (s.v) { view = s.v; vc.set(s.v); } if (s.p) p.set(s.p); if (s.t) m.set(s.t); hold(); });
    ['tap-bucket', 'tap-water', 'tap-valve', 'tap-stream'].forEach(function (n) { S.shot(n, function () { api.redraw(); }); });
    H.alive(api, function (dt) { t += dt; if (run < 1) run = Math.min(1, run + dt / (0.5 + m.value / 120 * 5)); else { rest += dt; if (rest > 3.5) { run = 0; rest = 0; } } });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, E = p.value * m.value / 60, now = E * run, on = run < 1, sat = view === 'sat', lev = Math.round(now / FULL * 400) / 400, nar = w < 460;
      var P = Math.min(h * 0.965 / 0.62, w * (nar ? 0.38 : 0.3) / 0.27), cx = w * (nar ? 0.52 : 0.5), yf = h * 0.5 + 0.262 * P, yl = yf - lev * BH * H.CO * P, rx = BR * P, ry = rx * H.SI, k, big = '700 ' + (nar ? 16 : 20) + 'px "Noto Sans Hebrew", sans-serif';
      ctx.clearRect(0, 0, w, h); ctx.save(); ctx.imageSmoothingQuality = 'high';
      function put(name, q, sx, sw) { var im = S.shot(name); if (!im) return false; ctx.drawImage(im, sx || 0, 0, sw || im.width, im.height, cx + q[0] * P, yf - (q[1] + q[3]) * P, q[2] * P, q[3] * P); return true; }
      if (sat) panel(); else water();
      ctx.restore();

      function water() {
        var ym = yf - MOUTH * P, half = P * 0.0125 * Math.max(0.24, Math.sqrt(p.value / 200)), im = S.shot('tap-stream'), n = 6, sw;
        /* the water in the bucket: a picture of a full one, cut at its level */
        if (lev > 0.002) {
          ctx.save(); ctx.beginPath(); ctx.ellipse(cx, yl, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + rx, yf); ctx.ellipse(cx, yf, rx, ry, 0, 0, Math.PI, false); ctx.closePath(); ctx.clip();
          if (!put('tap-water', PIC.water)) { ctx.fillStyle = '#6fb4e0'; ctx.fillRect(cx - rx, yl - ry, 2 * rx, yf + 2 * ry - yl); }
          /* where the stream falls in, it drags air down with it */
          if (on) for (k = 0; k < 16; k++) { var a = Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1, b = Math.abs(Math.sin(k * 78.233) * 12543.123) % 1, u = (t * (0.9 + a) + b) % 1, dp = Math.min(yf - yl, P * 0.075) * Math.sin(u * Math.PI) * (0.4 + 0.6 * b); ctx.globalAlpha = 0.75 * (1 - u); K.dot(ctx, cx + (a - 0.5) * (half * 3 + P * 0.05 * u), yl + dp, 0.8 + 1.4 * b, '#f2fbff'); }
          ctx.restore();
          var g = ctx.createLinearGradient(cx - rx, yl - ry, cx + rx * 0.5, yl + ry); g.addColorStop(0, '#7fbfe4'); g.addColorStop(0.45, '#c9e8f8'); g.addColorStop(1, '#8cc6e8');
          ctx.save(); ctx.beginPath(); ctx.ellipse(cx, yl, rx, ry, 0, 0, 7); ctx.fillStyle = g; ctx.fill(); ctx.clip(); ctx.strokeStyle = '#f4fbff'; ctx.lineWidth = 1.2;
          if (on) for (k = 0; k < 3; k++) { var q = (t * 0.9 + k / 3) % 1; ctx.globalAlpha = 0.8 * (1 - q); ctx.beginPath(); ctx.ellipse(cx, yl, half + (rx - half) * q, (half + (rx - half) * q) * H.SI, 0, 0, 7); ctx.stroke(); }
          ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(244,251,255,0.85)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(cx, yl, rx - 0.6, ry - 0.4, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
        }
        /* the stream: as thick as the power is large */
        var yb = lev > 0.002 ? yl : yf;
        if (on && im) { sw = im.height / n; for (k = 0; k < n; k++) { var y0 = ym + (yb - ym) * k / n; ctx.drawImage(im, 0, sw * k, im.width, sw, cx - half * PIC.stream / 0.025 + Math.sin(t * 11 + k * 1.9) * 0.35, y0, 2 * half * PIC.stream / 0.025, (yb - ym) / n + 0.6); } }
        else if (on) { ctx.fillStyle = '#9fd3f0'; ctx.fillRect(cx - half, ym, 2 * half, yb - ym); }
        else if (rest < 1.6) { var dr = (t * 0.8) % 1; K.dot(ctx, cx, ym + (yb - ym) * dr * dr, 2.2, '#8fd0f2'); }
        if (on && lev > 0.002) { ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#f2fbff'; ctx.beginPath(); ctx.ellipse(cx, yl, half * 1.45, half * 0.6, 0, 0, 7); ctx.fill(); ctx.restore(); }
        put('tap-bucket', PIC.bucket);
        /* the tap: its lever turns with the power, and its pipe goes out of the picture */
        var v = S.shot('tap-valve'), q0 = [PIC.valve[0], PIC.valve[1] + MOUTH, PIC.valve[2], PIC.valve[3]], f = v && v.width / 6, i = on ? Math.round((p.value - 10) / 190 * 5) : 0, xe = cx + (q0[0] + q0[2]) * P;
        if (v) { if (xe < w) ctx.drawImage(v, i * f + f - 3, 0, 1, v.height, xe - 1, yf - (q0[1] + q0[3]) * P, w - xe + 2, q0[3] * P); put('tap-valve', q0, i * f, f); }
      }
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
  function item(p, m, o, sz, look) { return Object.assign({ m: m, M: S.mat(S.add(p, o), look.q, sz), sz: sz }, look); }
  var DEV = {
    computer: function (p, k) {
      var it = [item(p, 'box', [0, 0, 0], [0.13 * k, 0.1 * k, 0.085 * k], { c: '#4a5568', metal: 0.45, r: 0.4 })], i;
      for (i = 0; i < 6; i++) it.push(item(p, 'box', [(i - 2.5) * 0.021 * k, 0, 0.054 * k], [0.007 * k, 0.096 * k, 0.024 * k], { c: '#8d97a6', metal: 0.7, r: 0.35 }));
      it.push(item(p, 'box', [0, -0.051 * k, 0], [0.104 * k, 0.002, 0.05 * k], { c: '#141a24', r: 0.6 }));
      for (i = 0; i < 4; i++) it.push(item(p, 'box', [(i - 1.5) * 0.022 * k, -0.053 * k, 0.008 * k], [0.012 * k, 0.002, 0.012 * k], { c: '#57d8a4', e: '#57d8a4', ek: 0.8 }));
      return it;
    },
    camera: function (p, k) {
      var d = S.unit([-0.62, -0.72, -0.18]), q = S.toZ(d), g = function (l) { return S.scale(d, l * k); };
      return [item(p, 'box', [0.03 * k, 0.03 * k, 0], [0.075 * k, 0.09 * k, 0.095 * k], { c: '#566072', metal: 0.45, r: 0.4 }), item(p, 'pipe', g(0.045), [0.047 * k, 0.047 * k, 0.09 * k], { q: q, c: '#1b1f27', r: 0.6, metal: 0.2 }),
        item(p, 'ring', g(0.09), [0.049 * k, 0.049 * k, 0.045 * k], { q: q, c: '#c3cad4', metal: 0.85, r: 0.25 }), item(p, 'rod', g(0.07), [0.043 * k, 0.043 * k, 0.004 * k], { q: q, k: 6 })];
    },
    radio: function (p, k) {
      var d = S.unit([-0.5, -0.72, 0.42]), q = S.toZ(d), g = function (l) { return S.scale(d, l * k); };
      return [item(p, 'box', [0.012 * k, 0.03 * k, -0.045 * k], [0.05 * k, 0.05 * k, 0.03 * k], { c: '#566072', metal: 0.45, r: 0.4 }), item(p, 'rod', [0.008 * k, 0.02 * k, -0.02 * k], [0.008 * k, 0.008 * k, 0.05 * k], { c: '#aab3bf', metal: 0.8, r: 0.3 }),
        item(p, 'dish', g(0.0), [0.068 * k, 0.068 * k, 0.068 * k], { q: q, c: '#eef1f5', r: 0.45, metal: 0.1 }), item(p, 'rod', g(0.035), [0.003 * k, 0.003 * k, 0.06 * k], { q: q, c: '#aab3bf', metal: 0.8, r: 0.3 }), item(p, 'rod', g(0.066), [0.009 * k, 0.009 * k, 0.014 * k], { q: q, c: '#1b1f27' })];
    },
    extra: function (p, k, color) {
      return [item(p, 'box', [0, 0, 0], [0.115 * k, 0.095 * k, 0.095 * k], { c: color, r: 0.45, metal: 0.1 }), item(p, 'rod', [-0.02 * k, -0.05 * k, 0.006 * k], [0.026 * k, 0.026 * k, 0.02 * k], { q: S.toZ([0, -1, 0]), c: '#20242c', r: 0.4, metal: 0.4 }),
        item(p, 'box', [0.034 * k, -0.049 * k, 0.018 * k], [0.016 * k, 0.004 * k, 0.016 * k], { c: '#fff2dd', e: '#fff2dd', ek: 0.8 })];
    }
  };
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
})();
