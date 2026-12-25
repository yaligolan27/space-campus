/* Chapter 3, topic 2, with real bodies: a string of solar cells on a panel, the shadow of an antenna on one of them, and the diode that leads
   the current around it. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, D = Math.PI / 180;
  var sheet = L.canvas || function (api, a) { return api.canvas(a); };
  /* a solar cell for space: a thin plate with two corners cut off, 1 by 1, its face up */
  S.shape('cell-cut', function () {
    var c = 0.13, e = c * 1.6, P = [[-0.5 + c, -0.5], [0.5 - c, -0.5], [0.5, -0.5 + e], [0.5, 0.5], [-0.5, 0.5], [-0.5, -0.5 + e]], o = [], k;
    for (k = 1; k < P.length - 1; k++) [P[0], P[k], P[k + 1]].forEach(function (p) { o.push(p[0], p[1], 0, 0, 0, 1, p[0] + 0.5, p[1] + 0.5); });
    return o;
  });

  /* =====================================================================================
     4. Cells in a row, one of them in the shade. One unit of the scene = from one cell to the next.
     ===================================================================================== */
  var PY = 0.66, SUN = S.unit([0.30, 0.62, 0.72]), T = { hot: 75, mid: 28, cold: -80 }, MAST = 1.05, NEED = 34, VM = 80, PM = 24 * 1.5;
  Campus.sim('t2-string', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.86 : 0.5), tm = 'hot', mt = 0, arm = 0, heat = 0, still = H.still(cv, C);
    var n = api.slider({ label: 'תאים בשרשרת', min: 4, max: 24, step: 1, value: 10, digits: 0, unit: '' });
    var tc = api.choice({ label: 'טמפרטורה', options: [{ value: 'hot', label: 'חם, 75°' }, { value: 'mid', label: 'מעבדה, 28°' }, { value: 'cold', label: 'יוצא מהצל, מינוס 80°' }], value: 'hot', onChange: function (v) { tm = v; } });
    var sh = api.toggle({ label: 'תא אחד בצל', value: false }), by = api.toggle({ label: 'דיודות מעקף', value: false });
    var out = { set: H.say(api.readout()) };
    api.note('כל תא נותן כ-1.2 ואט. הקו המקווקו: 34 וולט, המתח הדרוש כדי לטעון את הסוללה של הלוויין. תא בצל מקבל כאן 10% מהאור.');
    api.onState(function (s) { if (s.n) n.set(s.n); if (s.t) { tm = s.t; tc.set(s.t); } if (s.sh != null) sh.set(s.sh); if (s.by != null) by.set(s.by); });
    H.alive(api, function (dt) {
      mt += dt; var a = sh.value ? 1 : 0, q = sh.value && !by.value ? 1 : 0;
      arm = L.STILL ? a : arm + K.clamp(a - arm, -dt * 1.6, dt * 1.6); heat = L.STILL ? q : heat + K.clamp(q - heat, -dt * 0.9, dt * 0.45);
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, tall = w / h < 1.45, N = Math.round(n.value), c = H.cell({ t: T[tm] }), dark = Math.min(tall ? 3 : 4, Math.floor(N / 2)), i, k;
      var V = N * c.vmp, I = c.imp; if (sh.value && by.value) V = (N - 1) * c.vmp - 0.7; if (sh.value && !by.value) I = c.imp * 0.1;
      var full = N * c.pmp, p = V * I, foot = tall ? 92 : 50, per = tall ? 6 : 8, rows = 24 / per, X0 = per / 2 + 0.12, Y0 = rows * PY / 2 + 0.06;
      ctx.clearRect(0, 0, w, h);
      function place(j) { var r = Math.floor(j / per), q = j % per; return [(r % 2 ? 1 : -1) * (q - (per - 1) / 2), PY * ((rows - 1) / 2 - r), 0.05]; }

      /* the camera: the whole panel across, and the antenna behind it */
      var P0 = place(dark), foot0 = S.add([P0[0], P0[1], 0], [SUN[0] / SUN[2] * MAST, SUN[1] / SUN[2] * MAST, 0]), lean = S.turn([1, 0, 0], -58 * (1 - arm)), up = S.apply(lean, [0, 0, 1]), dish = S.add(foot0, up, MAST), turned = S.mul(lean, S.turn([1, 0, 0], 22));
      var q0 = { x: 0, y: 4, w: w, h: h - foot - 8 }, cam = H.eye(q0, [0, -8.4, 7.4], [0, 0.4, 0.3], [[-X0, -Y0, 0], [X0, -Y0, 0], [-X0, Y0, 0], [X0, Y0, 0], S.add(foot0, [0.5, 0.2, MAST + 0.32]), S.add(foot0, [-0.5, -0.3, MAST + 0.32])], 0.03);
      still([N, tm, by.value, Math.round(arm * 60), Math.round(heat * 30)].join(), function (g) {
        var it = [], silver = { c: '#c9d0da', metal: 0.85, r: 0.3 };
        function put(m, pos, sz, look) { it.push(Object.assign({ m: m, M: S.mat(pos, look.q, sz), sz: sz }, look)); }
        /* the panel, and the corner of the satellite with the antenna */
        put('box', [0, 0, 0], [2 * X0, 2 * Y0, 0.07], { c: '#3a4354', r: 0.6, metal: 0.2 }); put('box', [0, 0, -0.03], [2 * X0 + 0.08, 2 * Y0 + 0.08, 0.07], { c: '#b9c0ca', r: 0.4, metal: 0.6 });
        put('box', [foot0[0], Y0 + 0.62, -0.42], [2.3, 1.1, 0.84], { k: 1, c: '#c99a45', metal: 0.75, r: 0.35 });
        put('rod', S.add(foot0, up, MAST / 2 - 0.03), [0.035, 0.035, MAST - 0.06], { q: lean, c: '#aab3bf', metal: 0.8, r: 0.3 }); put('dish', dish, [0.52, 0.52, 0.52], { q: turned, c: '#eef1f5', r: 0.45, metal: 0.1 });
        put('rod', S.add(dish, S.apply(turned, [0, 0, 1]), 0.27), [0.014, 0.014, 0.5], { q: turned, c: '#aab3bf', metal: 0.8, r: 0.3 }); put('rod', S.add(dish, S.apply(turned, [0, 0, 1]), 0.52), [0.05, 0.05, 0.08], { q: turned, c: '#1b1f27', r: 0.5 });
        for (i = 0; i < N; i++) {
          var q = place(i), d = i === dark, dir = Math.floor(i / per) % 2 ? 1 : -1, last = i === N - 1, end = i % per === per - 1;
          put('cell-cut', q, [0.94, 0.6, 1], { k: 2, c: '#16315f', metal: 0.3, r: 0.55, rep: [1, 1], e: d && heat > 0.02 ? '#ff4a1c' : null, ek: 0.85 * heat });
          /* the tabs from one cell to the next, at the end of a row to the next row, and at the end of the string to the edge of the panel */
          if (!i) put('box', [q[0] - dir * 0.53, q[1], 0.055], [0.14, 0.2, 0.012], silver);
          if (last) { var xe = dir * X0, x1 = q[0] + dir * 0.47; put('box', [(x1 + xe) / 2, q[1], 0.055], [Math.abs(xe - x1), end ? 0.2 : 0.05, 0.012], silver); }
          else if (end) { put('box', [q[0] + dir * 0.51, q[1] - PY / 2, 0.055], [0.05, PY + 0.2, 0.012], silver); } else put('box', [q[0] + dir * 0.5, q[1], 0.058], [0.13, 0.2, 0.012], silver);
          if (by.value) { put('rod', [q[0], q[1] - 0.33, 0.075], [0.05, 0.05, 0.2], { q: S.turn([0, 1, 0], 90), c: '#15181f', r: 0.4 }); put('rod', [q[0] + dir * 0.06, q[1] - 0.33, 0.075], [0.053, 0.053, 0.03], { q: S.turn([0, 1, 0], 90), c: '#e6e9ee', r: 0.35 }); }
        }
        S.draw(g, { cam: cam, items: it, sun: SUN, shine: 0.3, amb: 0.2, shadow: X0 + 0.7, around: [0, 0.4, 0.2] });
      });
      function on(q) { return cam.at(q); }

      /* the current: the same through every cell, so one dark cell slows all of them */
      var weak = sh.value && !by.value, W = [], len = 0;
      for (i = 0; i < N; i++) { var q = place(i), dir = Math.floor(i / per) % 2 ? 1 : -1; W.push([q[0] - dir * 0.5, q[1], 0.07]); if (i === dark && sh.value && by.value) W.push([q[0] - dir * 0.5, q[1] - 0.33, 0.09], [q[0] + dir * 0.5, q[1] - 0.33, 0.09]); W.push([q[0] + dir * 0.5, q[1], 0.07]); }
      W = W.map(on); for (i = 1; i < W.length; i++) len += Math.hypot(W[i][0] - W[i - 1][0], W[i][1] - W[i - 1][1]);
      if (sh.value && by.value) { var a = W[2 * dark], z = W.slice(2 * dark, 2 * dark + 4); ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); z.forEach(function (v) { ctx.lineTo(v[0], v[1]); }); ctx.stroke(); ctx.restore(); }
      H.flow(ctx, W, (weak ? mt * 0.2 : mt) * 62 / len, weak ? 2 : Math.max(3, Math.round(len / 52)), C.you, weak ? 2.6 : 3.6);

      /* the voltages add up, a piece for every cell. The power is the voltage times the one current */
      var good = V >= NEED, bw = tall ? w - 28 : (w - 52) / 2, y1 = h - foot + 26, one = c.vmp / VM * bw, xr = w - 14, bh = 14;
      K.text(ctx, 'מתח: ' + K.fmt(V, 1) + ' וולט', xr, y1 - 13, good ? C.c : C.b, K.SMALL, 'right', true); K.text(ctx, 'דרוש: 34', xr - bw * NEED / VM - 6, y1 - 13, C.muted, K.SMALL, 'right', true);
      H.rect(ctx, xr - bw, y1, bw, bh, C.line + '66');
      var left = V / VM * bw, off = sh.value && by.value; for (i = 0; i < N; i++) { var xq = xr - i * one; if (xr - xq > left - 0.5) break; var ww = Math.min(one, left - (xr - xq)); H.rect(ctx, xq - ww, y1, Math.max(1, ww - 1.2), bh, good ? C.c : C.b); }
      if (off) H.rect(ctx, xr - N * one, y1, N * one - left - 1, bh, null, C.b, 1.5);
      var nx = xr - bw * NEED / VM; K.line(ctx, nx, y1 - 6, nx, y1 + bh + 5, C.text, 2, [4, 3]);
      var y2 = tall ? y1 + 44 : y1, x2 = tall ? xr : xr - bw - 24; K.text(ctx, 'הספק: ' + K.fmt(p, 1) + ' מתוך ' + K.fmt(full, 1) + ' ואט', x2, y2 - 13, C.you, K.SMALL, 'right', true);
      H.rect(ctx, x2 - bw, y2, bw, bh, C.line + '66'); H.rect(ctx, x2 - bw * full / PM, y2, bw * full / PM, bh, null, C.you, 1); H.rect(ctx, x2 - bw * p / PM, y2, bw * p / PM, bh, C.you);
      if (heat > 0.6) { var hq = on([P0[0], P0[1], 0.05]); K.text(ctx, 'מתחמם', hq[0], hq[1], '#ffffff', K.SMALL, 'center', true); }

      out.set((V < NEED ? 'השרשרת נותנת ' + K.fmt(V, 1) + ' וולט, <b>פחות מהדרוש</b>. צריך לפחות ' + Math.ceil((NEED + (sh.value && by.value ? 0.7 : 0)) / c.vmp + (sh.value && by.value ? 1 : 0)) + ' תאים בטמפרטורה הזאת.' : 'השרשרת מגיעה למתח הדרוש.')
        + (sh.value ? (by.value ? ' הזרם עוקף את התא המוצל, ו<b>אבד רק החלק שלו</b>.' : ' התא המוצל חוסם את הזרם של כולם: <b>נשאר כ-10% מההספק</b>.') : ''));
    });
  });
})();
