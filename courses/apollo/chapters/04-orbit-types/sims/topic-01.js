/* Chapter 4, topic 1: classifying orbits by altitude (LEO, MEO, GEO, HEO). What altitude buys and what it costs. */
(function () {
  'use strict';
  var K = window.ApolloCh4, fmt = K.fmt;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var LEO_TOP = 2000;                 // km, conventional upper edge of LEO
  var MOL_HP = 600, MOL_HA = 39767;   // km, perigee and apogee altitude of a Molniya orbit (the HEO example)
  var REF_H = 500, REF_GSD = 0.5;     // km and m: the example camera resolves half a metre from 500 km, looking straight down
  var SCENE_M = 128;                  // m, side of the synthetic scene
  /* Real civil systems on the ruler: [name, altitude km] */
  var FAR = [['O3b', 8000], ['GPS', 20200], ['Galileo', 23222], ['GEO', 35786]];
  var NEAR = [['תחנת החלל', 420, -26], ['Starlink', 480, 0], ['Landsat', 705, 0], ['Sentinel-2', 786, 0], ['OneWeb', 1200, 0]];   // third value: label shift in px

  function className(h) {
    return h < LEO_TOP ? 'מסלול נמוך (LEO)' : Math.abs(h - K.H_GEO) <= 150 ? 'הגובה הגאוסטציונרי (GEO)' : h < K.H_GEO ? 'מסלול בינוני (MEO)' : 'מעל GEO';
  }

  /* =====================================================================================
     1. One altitude ruler, to scale: where the families sit and how the period stretches.
     ===================================================================================== */
  Campus.sim('t1-ruler', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.74 : 0.6), zoom = false, ph = 0;
    var alt = K.altSlider(api, { min: 200, max: 40000, value: 420, label: 'גובה הלוויין' });
    var tg = api.toggle({ label: 'הגדילו את ה-LEO', value: false, onChange: function (v) { zoom = v; } });
    var out = api.readout();
    api.note('בקנה מידה. הקשת הצהובה היא הדרך שהלוויין עובר ב-10 דקות (במבט המוגדל: בדקה אחת).');
    api.onState(function (s) { if (s.zoom != null) tg.set(s.zoom); if (s.h != null) alt.set(s.h); });
    function rx() {                                       // where altitude 0 sits on the ruler, and pixels per km, in the current mode
      var w = cv.w, h = cv.h, cy = Math.round(h * 0.44);
      if (zoom) { var kz = (w - 70) / 2100; return { x0: 40, k: kz, cy: cy, max: 2080 }; }
      var legW = w > 520 ? 150 : 0, k = Math.min((w - 42 - legW) / (2 * K.RE + 40000), (Math.min(cy, h - cy) - 12) / 17960);
      return { x0: 18 + 2 * K.RE * k, k: k, cy: cy, max: 40000 };
    }
    var hand = api.grab(cv, [{ off: function () { return zoom && alt.h > 2080; }, at: function () { var g = rx(); return [g.x0 + alt.h * g.k, g.cy]; },
      set: function (x) { var g = rx(), v = K.clamp((x - g.x0) / g.k, 200, g.max); alt.set(v < 2000 ? Math.round(v / 10) * 10 : Math.round(v / 100) * 100); } }],
      { hint: 'גררו את הלוויין לאורך הסרגל' });

    /* the region between LEO and GEO is higher than the picture: it fades towards the edges, and is not cut there */
    function fades(ctx, w, h) {
      ctx.save(); ctx.globalCompositeOperation = 'destination-out';
      [[0, 0, 0, h * 0.26], [0, h, 0, h * 0.68], [0, 0, w * 0.3, 0]].forEach(function (q) {
        var g = ctx.createLinearGradient(q[0], q[1], q[2], q[3]); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      });
      ctx.restore();
    }
    function ticks(ctx, list, X, cy, levels) {
      list.forEach(function (s, k) {
        var x = X(s[1]), y = cy + 40 + (levels[k] || 0) * 22;
        K.line(ctx, x, cy + 5, x, y - 10, C.muted, 1);
        K.dot(ctx, x, cy, 3, C.text);
        K.tag(ctx, s[0] + ' ' + fmt(s[1]), x + (s[2] || 0), y, C.text, K.SMALL, 'center', true);
      });
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cy = Math.round(h * 0.44), hs = alt.h, r = K.rOf(hs), v = K.vcirc(r), T = K.period(r), i, x;
      ctx.clearRect(0, 0, w, h);
      if (!zoom) {
        var legW = w > 520 ? 150 : 0, k = Math.min((w - 42 - legW) / (2 * K.RE + 40000), (Math.min(cy, h - cy) - 12) / 17960);
        var cx = 18 + K.RE * k, x0 = cx + K.RE * k, X = function (a) { return x0 + a * k; };
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, (K.RE + K.H_GEO) * k, 0, 7); ctx.arc(cx, cy, (K.RE + LEO_TOP) * k, 0, 7); ctx.fillStyle = C.a + '14'; ctx.fill('evenodd'); fades(ctx, w, h);
        ctx.beginPath(); ctx.arc(cx, cy, (K.RE + LEO_TOP) * k, 0, 7); ctx.arc(cx, cy, K.RE * k, 0, 7); ctx.fillStyle = C.c + '55'; ctx.fill('evenodd');
        ctx.restore();
        var gr = ctx.createLinearGradient(0, 0, 0, h); [[0, '00'], [0.2, 'FF'], [0.76, 'FF'], [1, '00']].forEach(function (q) { gr.addColorStop(q[0], C.b + q[1]); });
        K.ring(ctx, cx, cy, (K.RE + K.H_GEO) * k, gr, 2);
        /* the HEO example: a Molniya ellipse with one focus at Earth's centre */
        var a = K.RE + (MOL_HP + MOL_HA) / 2, c = a - (K.RE + MOL_HP), b = Math.sqrt(a * a - c * c);
        ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.ellipse(cx + c * k, cy, a * k, b * k, 0, 0, 7); ctx.stroke(); ctx.restore();
        K.earthDisc(ctx, cx, cy, K.RE * k, C);
        K.line(ctx, x0, cy, X(40000), cy, C.muted, 1.5);
        for (i = 0; i <= 40000; i += 5000) {
          x = X(i); K.line(ctx, x, cy - (i % 10000 ? 3 : 5), x, cy + (i % 10000 ? 3 : 5), C.muted, 1.5);
          if (i % 10000 === 0 && i) K.text(ctx, fmt(i), x, cy + 16, C.muted, K.NUMS);
        }
        ticks(ctx, FAR, X, cy, w > 620 ? [0, 0, 1, 0] : [0, 1, 2, 0]);
        K.line(ctx, X(1000), cy + 5, X(1000), cy + 52, C.c, 1); K.tag(ctx, 'LEO', X(1000), cy + 62, C.c, K.SMALL);
        if (legW) K.legend(ctx, [[C.c, 'LEO: עד 2,000 ק"מ'], [C.a + '55', 'MEO: בין LEO ל-GEO'], [C.b, 'GEO: 35,786 ק"מ'], [C.e, 'HEO: אליפסה מוארכת']], w - 10, 16, C);
        var ang = v * 600 / r;
        ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r * k, 0, -ang, true); ctx.stroke(); ctx.restore();
        K.dot(ctx, cx + r * k * Math.cos(ang * ph), cy - r * k * Math.sin(ang * ph), 3, C.text);
        K.sat(ctx, X(hs), cy, C); hand.paint(ctx);
      } else {
        var kz = (w - 70) / 2100, xz = 40, Rz = K.RE * kz, cz = xz - Rz, Xz = function (q) { return xz + q * kz; };
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
        ctx.beginPath(); ctx.arc(cz, cy, (K.RE + LEO_TOP) * kz, 0, 7); ctx.arc(cz, cy, Rz, 0, 7); ctx.fillStyle = C.c + '2a'; ctx.fill('evenodd');
        ctx.beginPath(); ctx.arc(cz, cy, Rz, 0, 7); ctx.fillStyle = C.a + '66'; ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
        K.ring(ctx, cz, cy, (K.RE + LEO_TOP) * kz, C.c + '99', 1.5);
        K.text(ctx, 'כדור הארץ', 8, cy - h * 0.3, C.a, K.SMALL, 'left', true);
        K.text(ctx, 'סוף ה-LEO', Xz(LEO_TOP) - 8, 14, C.c, K.SMALL, 'right', true);
        K.line(ctx, xz, cy, Xz(2100), cy, C.muted, 1.5);
        for (i = 0; i <= 2000; i += 250) {
          x = Xz(i); K.line(ctx, x, cy - (i % 500 ? 3 : 5), x, cy + (i % 500 ? 3 : 5), C.muted, 1.5);
          if (i % 500 === 0 && i) K.text(ctx, fmt(i), x, cy + 16, C.muted, K.NUMS);
        }
        ticks(ctx, NEAR, Xz, cy, w > 520 ? [0, 1, 2, 0, 0] : [0, 1, 2, 3, 0]);
        if (hs <= 2080) {
          var az = v * 60 / r;
          ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cz, cy, r * kz, 0, -az, true); ctx.stroke(); ctx.restore();
          K.dot(ctx, cz + r * kz * Math.cos(az * ph), cy - r * kz * Math.sin(az * ph), 3, C.text);
          K.sat(ctx, Xz(hs), cy, C); hand.paint(ctx);
        } else {
          K.arrow(ctx, w - 60, cy - 30, w - 16, cy - 30, C.you, 3);
          K.text(ctx, 'הלוויין רחוק מכאן: ' + fmt(hs) + ' ק"מ', w - 68, cy - 30, C.you, K.SMALL, 'right', true);
        }
      }
      out.set('גובה <b>' + fmt(hs) + ' ק"מ</b>, ' + className(hs) + ': מהירות <b>' + fmt(v, 2) + ' ק"מ בשנייה</b>, הקפה אחת ב-<b>' + K.dur(T) + '</b>, <b>' + fmt(86400 / T, 1) + ' הקפות</b> ביממה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { ph = ((ph + dt / 2.2) % 1 + 1) % 1; draw(); });
  });

  /* =====================================================================================
     2. How much of the Earth a satellite sees: the visible cap grows with altitude, never to a half.
     ===================================================================================== */
  Campus.sim('t1-footprint', function (host, api) {
    var C = api.colors, cv = api.canvas(0.56), min10 = false;
    var alt = K.altSlider(api, { min: 200, max: 40000, value: 420, label: 'גובה הלוויין' });
    var tg = api.toggle({ label: 'רק מעל 10°', value: false, onChange: function (v) { min10 = v; } });
    var out = api.readout();
    api.note('שני המבטים בקנה מידה. משמאל: כדור הארץ מלמעלה, והלוויין בדיוק מעל מרכז התמונה. מימין: אותו מצב במבט מהצד.');
    api.onState(function (s) { if (s.min10 != null) tg.set(s.min10); if (s.h != null) alt.set(s.h); });
    function side() { var w = cv.w, h = cv.h, Rg = Math.min(w * 0.25, h / 2 - 12), sx0 = 14 + 2 * Rg + 26, ks = (w - 12 - sx0) / (2 * K.RE + 40400); return { ex: sx0 + K.RE * ks, ey: h * 0.62, ks: ks }; }
    var hand = api.grab(cv, [{ at: function () { var g = side(); return [g.ex + (K.RE + alt.h) * g.ks, g.ey]; },
      set: function (x) { var g = side(), v = K.clamp((x - g.ex) / g.ks - K.RE, 200, 40000); alt.set(v < 2000 ? Math.round(v / 10) * 10 : Math.round(v / 100) * 100); } }],
      { hint: 'גררו את הלוויין במבט מהצד' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, hs = alt.h, l0 = K.lam(hs, 0), l10 = K.lam(hs, 10), lam = min10 ? l10 : l0;
      var f0 = K.capFrac(hs, 0), f10 = K.capFrac(hs, 10), f = min10 ? f10 : f0;
      ctx.clearRect(0, 0, w, h);
      /* left: the globe from far above the sub-satellite point */
      var Rg = Math.min(w * 0.25, h / 2 - 12), gx = 14 + Rg, gy = h / 2;
      K.globe(ctx, gx, gy, Rg, C, { lat0: 31.5, lon0: 35 });
      ctx.save();
      ctx.beginPath(); ctx.arc(gx, gy, Rg, 0, 7); ctx.arc(gx, gy, Rg * Math.sin(l0), 0, 7); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill('evenodd');
      ctx.beginPath(); ctx.arc(gx, gy, Rg * Math.sin(lam), 0, 7); ctx.fillStyle = C.c + '30'; ctx.fill();
      ctx.restore();
      K.ring(ctx, gx, gy, Rg * Math.sin(l0), C.c, min10 ? 1.5 : 2.5, min10 ? [4, 4] : null);
      if (min10) K.ring(ctx, gx, gy, Rg * Math.sin(l10), C.c, 2.5);
      K.sat(ctx, gx, gy, C, null, 4);
      /* right: side view, to scale */
      var sx0 = gx + Rg + 26, sw = w - 12 - sx0, ks = sw / (2 * K.RE + 40400), Rs = K.RE * ks, ex = sx0 + Rs, ey = h * 0.62;
      var px = ex + (K.RE + hs) * ks, cl = Math.cos(lam), sl = Math.sin(lam), c0 = Math.cos(l0), s0 = Math.sin(l0);
      ctx.save(); ctx.fillStyle = C.c + '22'; ctx.beginPath(); ctx.moveTo(px, ey); ctx.lineTo(ex + Rs * cl, ey - Rs * sl); ctx.lineTo(ex + Rs * cl, ey + Rs * sl); ctx.closePath(); ctx.fill(); ctx.restore();
      K.earthDisc(ctx, ex, ey, Rs, C);
      K.line(ctx, ex, ey - Rs - 14, ex, ey + Rs + 14, C.muted, 1, [3, 4]);
      K.text(ctx, 'חצי כדור', ex, ey + Rs + 24, C.muted, K.SMALL, 'center', true);
      if (min10) {
        ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(ex, ey, Rs, -l0, l0); ctx.stroke(); ctx.restore();
        K.line(ctx, px, ey, ex + Rs * c0, ey - Rs * s0, C.c + '77', 1, [4, 4]); K.line(ctx, px, ey, ex + Rs * c0, ey + Rs * s0, C.c + '77', 1, [4, 4]);
      }
      K.line(ctx, px, ey, ex + Rs * cl, ey - Rs * sl, C.c, 1.5); K.line(ctx, px, ey, ex + Rs * cl, ey + Rs * sl, C.c, 1.5);
      ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex, ey, Rs, -lam, lam); ctx.stroke(); ctx.restore();
      K.sat(ctx, px, ey, C, null, 4); hand.paint(ctx);
      K.text(ctx, fmt(f * 100, 1) + '%', sx0 + sw / 2, h * 0.14, C.c, '700 34px "Handjet", monospace');
      K.text(ctx, 'משטח כדור הארץ נראה מהלוויין', sx0 + sw / 2, h * 0.14 + 28, C.muted, K.SMALL, 'center', true);
      out.set('מגובה <b>' + fmt(hs) + ' ק"מ</b> הלוויין רואה כיפה ברדיוס <b>' + fmt(l0 * K.RE) + ' ק"מ</b> סביב הנקודה שמתחתיו: <b>' + fmt(f0 * 100, 1) + '%</b> משטח כדור הארץ.' +
        (min10 ? ' האזור שבו הלוויין נראה גבוה מ-10° מעל האופק קטן יותר: רדיוס <b>' + fmt(l10 * K.RE) + ' ק"מ</b>, <b>' + fmt(f10 * 100, 1) + '%</b>.' : ''));
    });
  });

  /* =====================================================================================
     3. What altitude costs: the same camera and the same transmitter, from farther away.
     ===================================================================================== */
  function buildScene() {
    var N = 512, q = N / SCENE_M, v = new Float32Array(N * N), seed = 11, i, j;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function rect(x, y, ww, hh, b) {
      var x0 = Math.max(0, Math.round(x * q)), x1 = Math.min(N, Math.round((x + ww) * q)), y0 = Math.max(0, Math.round(y * q)), y1 = Math.min(N, Math.round((y + hh) * q)), a, c;
      for (c = y0; c < y1; c++) for (a = x0; a < x1; a++) v[c * N + a] = b;
    }
    rect(0, 0, 128, 128, 0.15);                                             // ground
    rect(0, 58, 128, 10, 0.3);                                              // road
    for (i = 2; i < 126; i += 8) rect(i, 62.75, 3, 0.5, 0.85);              // lane marks
    rect(20, 59.4, 4.5, 1.8, 0.92); rect(88, 64.6, 4.5, 1.8, 0.75); rect(54, 64.8, 4.5, 1.8, 0.5);   // cars on the road
    for (i = 0; i < 4; i++) rect(6 + i * 12, 49, 5, 5, 0.05);               // trees
    rect(8, 76, 66, 46, 0.23);                                              // parking lot
    for (j = 0; j < 3; j++) for (i = 0; i < 22; i++) if (rnd() > 0.25) rect(10.5 + i * 2.85, 80 + j * 14, 1.8, 4.5, 0.42 + 0.55 * rnd());
    rect(120, 80, 4, 40, 0.04); rect(82, 78, 38, 40, 0.56);                 // large building and its shadow
    rect(88, 84, 3, 3, 0.85); rect(96, 84, 3, 3, 0.85); rect(88, 104, 26, 6, 0.4);
    rect(40, 12, 3, 30, 0.04); rect(8, 10, 32, 30, 0.5); rect(13, 15, 22, 20, 0.64);                  // small building
    rect(58, 4, 68, 48, 0.25);                                              // apron
    rect(70, 26, 37, 4, 0.97); rect(86, 11, 6, 34, 0.93); rect(70, 21, 3.5, 14, 0.93);                // an airliner: body, wings, tail
    var S = new Float64Array((N + 1) * (N + 1)), row;
    for (j = 0; j < N; j++) { row = 0; for (i = 0; i < N; i++) { row += v[j * N + i]; S[(j + 1) * (N + 1) + i + 1] = S[j * (N + 1) + i + 1] + row; } }
    return { N: N, q: q, S: S };
  }
  Campus.sim('t1-cost', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), scene = null, img = null, key = '';
    var alt = K.altSlider(api, { min: 300, max: 40000, value: 500, label: 'גובה הלוויין' });
    var out = api.readout();
    api.note('מצלמה לדוגמה: מבחינה בפרט של חצי מטר מגובה 500 ק"מ, במבט ישר למטה. התמונה מדומה. ההשהיה היא זמן המעוף של האות בלבד, לכיוון אחד.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); });
    function render(P, g) {
      var k = P + '|' + g; if (k === key && img) return; key = k;
      if (!scene) scene = buildScene();
      var N = scene.N, S = scene.S, ge = Math.max(g, SCENE_M / P), nb = Math.ceil(SCENE_M / ge), B = new Float32Array(nb * nb), bi, bj, x0, x1, y0, y1, px, py, val, o;
      for (bj = 0; bj < nb; bj++) for (bi = 0; bi < nb; bi++) {
        x0 = Math.min(N - 1, Math.floor(bi * ge * scene.q)); x1 = Math.min(N, Math.max(x0 + 1, Math.floor((bi + 1) * ge * scene.q)));
        y0 = Math.min(N - 1, Math.floor(bj * ge * scene.q)); y1 = Math.min(N, Math.max(y0 + 1, Math.floor((bj + 1) * ge * scene.q)));
        B[bj * nb + bi] = (S[y1 * (N + 1) + x1] - S[y0 * (N + 1) + x1] - S[y1 * (N + 1) + x0] + S[y0 * (N + 1) + x0]) / ((x1 - x0) * (y1 - y0));
      }
      img = cv.ctx.createImageData(P, P);
      for (py = 0; py < P; py++) {
        bj = Math.min(nb - 1, Math.floor(py / P * SCENE_M / ge));
        for (px = 0; px < P; px++) {
          bi = Math.min(nb - 1, Math.floor(px / P * SCENE_M / ge));
          val = Math.round(12 + 238 * B[bj * nb + bi]); o = (py * P + px) * 4;
          img.data[o] = val; img.data[o + 1] = val; img.data[o + 2] = val; img.data[o + 3] = 255;
        }
      }
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, hs = alt.h, g = REF_GSD * hs / REF_H, ms = hs / K.C_LIGHT * 1000, loss = Math.pow(hs / REF_H, 2);
      var dpr = cv.el.width / w, S = Math.round(Math.min(h - 8, w * 0.46)), x0 = 4, y0 = Math.round((h - S) / 2), P = Math.round(S * dpr);
      ctx.clearRect(0, 0, w, h);
      render(P, g);
      ctx.putImageData(img, Math.round(x0 * dpr), Math.round(y0 * dpr)); Campus.scene(ctx, x0, y0, S, S);
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, S - 1, S - 1); ctx.restore();
      var mpx = S / SCENE_M;
      K.line(ctx, x0 + 10, y0 + S - 12, x0 + 10 + 20 * mpx, y0 + S - 12, C.you, 3);
      K.tag(ctx, "20 מ'", x0 + 10 + 10 * mpx, y0 + S - 28, C.you, K.SMALL, 'center', true);
      /* right: the three prices */
      var narrow = w < 520, rx1 = w - 12, rx0 = x0 + S + (narrow ? 14 : 28), rw = rx1 - rx0, rowH = (h - 16) / 3;
      var sig = hs > REF_H * 1.004 ? 'חלש פי ' + fmt(loss, loss < 10 ? 1 : 0) : hs < REF_H * 0.996 ? 'חזק פי ' + fmt(1 / loss, 1) : 'נקודת ההשוואה';
      var rows = [
        [narrow ? 'הפרט הקטן ביותר' : 'הפרט הקטן ביותר שהמצלמה מבחינה בו', fmt(g, g < 10 ? 1 : 0) + " מ'", C.a, Math.log(g / 0.3) / Math.log(40 / 0.3)],
        [narrow ? 'השהיה לכיוון אחד' : 'השהיה: זמן המעוף של האות לכיוון אחד', fmt(ms, 1) + ' אלפיות שנייה', C.b, Math.log(ms) / Math.log(134)],
        [narrow ? 'עוצמת האות' : 'עוצמת האות, לעומת גובה 500 ק"מ', sig, C.d, Math.log(loss / 0.36) / Math.log(6400 / 0.36)]
      ];
      rows.forEach(function (r, k) {
        var y = 20 + k * rowH, f = K.clamp(r[3], 0.02, 1);
        K.text(ctx, r[0], rx1, y, C.muted, K.SMALL, 'right', true);
        K.text(ctx, r[1], rx1, y + 26, r[2], '700 22px "Handjet", "Noto Sans Hebrew", monospace', 'right', true);
        ctx.save(); ctx.fillStyle = C.line; ctx.fillRect(rx0, y + 46, rw, 7); ctx.fillStyle = r[2]; ctx.fillRect(rx0, y + 46, rw * f, 7); ctx.restore();
      });
      var ratio = hs / REF_H;
      out.set('מגובה <b>' + fmt(hs) + ' ק"מ</b>' + (ratio >= 1.5 ? ' (פי ' + fmt(ratio, ratio < 10 ? 1 : 0) + ' מ-500 ק"מ)' : '') + ' אותה מצלמה מבחינה בפרטים של <b>' + fmt(g, g < 10 ? 1 : 0) + " מ'</b> ומעלה, " +
        (hs > REF_H * 1.004 ? 'האות מגיע חלש <b>פי ' + fmt(loss, loss < 10 ? 1 : 0) + '</b>' : hs < REF_H * 0.996 ? 'האות מגיע חזק <b>פי ' + fmt(1 / loss, 1) + '</b>' : 'האות מגיע בעוצמת ההשוואה') +
        ', וכל כיוון של הקשר מתעכב <b>' + fmt(ms, 1) + ' אלפיות שנייה</b>.');
    });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-classes', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, k = (Math.min(w, h) / 2 - 8) / (K.RE + K.H_GEO), a;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, (K.RE + LEO_TOP) * k, 0, 7); ctx.arc(cx, cy, K.RE * k, 0, 7); ctx.fillStyle = C.c + '66'; ctx.fill('evenodd');
      ctx.beginPath(); ctx.arc(cx, cy, (K.RE + K.H_GEO) * k, 0, 7); ctx.arc(cx, cy, (K.RE + LEO_TOP) * k, 0, 7); ctx.fillStyle = C.a + '14'; ctx.fill('evenodd'); ctx.restore();
      K.ring(ctx, cx, cy, (K.RE + K.H_GEO) * k, C.b, 2);
      K.ring(ctx, cx, cy, (K.RE + 20200) * k, C.a + '77', 1, [3, 4]);
      K.earthDisc(ctx, cx, cy, K.RE * k, C);
      a = t * 2.1; K.dot(ctx, cx + (K.RE + 1200) * k * Math.cos(a), cy - (K.RE + 1200) * k * Math.sin(a), 3, C.c);
      a = t * 2.1 * 109 / 718; K.dot(ctx, cx + (K.RE + 20200) * k * Math.cos(a), cy - (K.RE + 20200) * k * Math.sin(a), 4, C.a);
      a = t * 2.1 * 109 / 1436; K.dot(ctx, cx + (K.RE + K.H_GEO) * k * Math.cos(a), cy - (K.RE + K.H_GEO) * k * Math.sin(a), 4, C.b);
      K.text(ctx, 'LEO', cx, cy - (K.RE + LEO_TOP) * k - 9, C.c, K.SMALL);
      K.text(ctx, 'MEO', cx, cy - (K.RE + 20200) * k - 9, C.a, K.SMALL);
      K.text(ctx, 'GEO', cx + (K.RE + K.H_GEO) * k * 0.62, cy - (K.RE + K.H_GEO) * k * 0.62, C.b, K.SMALL);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-footprint', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = h * 0.3, ex = R + 14, ey = h / 2, hs = 400 + 17000 * (0.5 - 0.5 * Math.cos(t * 0.7));
      var lam = K.lam(hs, 0), px = ex + R * (1 + hs / K.RE);
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.c + '22'; ctx.beginPath(); ctx.moveTo(px, ey); ctx.lineTo(ex + R * Math.cos(lam), ey - R * Math.sin(lam)); ctx.lineTo(ex + R * Math.cos(lam), ey + R * Math.sin(lam)); ctx.closePath(); ctx.fill(); ctx.restore();
      K.earthDisc(ctx, ex, ey, R, C);
      K.line(ctx, px, ey, ex + R * Math.cos(lam), ey - R * Math.sin(lam), C.c, 1.5); K.line(ctx, px, ey, ex + R * Math.cos(lam), ey + R * Math.sin(lam), C.c, 1.5);
      ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex, ey, R, -lam, lam); ctx.stroke(); ctx.restore();
      K.sat(ctx, px, ey, C, null, 4);
      K.text(ctx, fmt(K.capFrac(hs, 0) * 100, 0) + '%', w - 12, 16, C.c, K.NUM, 'right');
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
