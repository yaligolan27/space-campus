/* Chapter 3, topic 2, with real bodies: one photon and one electron in a clear piece of a cell, the light of the Sun on a cell and what becomes of every colour, and a string of solar cells on a panel, the shadow of an antenna
   on one of them, and the diode that leads the current around it. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, R = window.Real, D = Math.PI / 180, TAU = Math.PI * 2;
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
    var sh = api.toggle({ label: 'תא אחד בצל', value: false }), by = api.toggle({ label: 'דיודות מעקף', value: false });
    var tc = api.choice({ label: 'טמפרטורה', options: [{ value: 'hot', label: 'חם, 75°' }, { value: 'mid', label: 'מעבדה, 28°' }, { value: 'cold', label: 'יוצא מהצל, מינוס 80°' }], value: 'hot', onChange: function (v) { tm = v; } });
    var out = { set: H.say(api.readout()) };
    api.note('כל תא נותן כ-1.2 ואט. הקו המקווקו: 34 וולט, המתח הדרוש כדי לטעון את הסוללה של הלוויין. תא בצל מקבל כאן 10% מהאור.');
    api.onState(function (s) { if (s.n) n.set(s.n); if (s.t) { tm = s.t; tc.set(s.t); } if (s.sh != null) sh.set(s.sh); if (s.by != null) by.set(s.by); });
    H.alive(api, function (dt) {
      mt += dt; var a = sh.value ? 1 : 0, q = sh.value && !by.value ? 1 : 0;
      arm += K.clamp(a - arm, -dt * 1.6, dt * 1.6); heat += K.clamp(q - heat, -dt * 0.9, dt * 0.45);
    });
    api.onDraw(function () {
      if (L.STILL) { arm = sh.value ? 1 : 0; heat = sh.value && !by.value ? 1 : 0; }      /* with less motion the antenna already stands in the light */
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

  /* =====================================================================================
     1. One photon, one electron. A piece of the cell, clear as glass: its atoms, the metal lines above and below it, and a wire with a lamp between them. A photon with
     enough energy frees one electron, which goes round through the lamp; what is left of the energy shakes the atoms. A photon that is too weak goes out below, as it came.
     ===================================================================================== */
  var GAPS = { ge: ['גרמניום', 0.67, ['#a4abb4']], si: ['צורן', 1.12, ['#8da1ba']], gaas: ['גליום ארסניד', 1.42, ['#a9a188', '#9b93b2']], ingap: ['אינדיום גליום פוספיד', 1.88, ['#b2947f', '#a9a188', '#8fad9d']] };
  var PX = 0.68, PY = 0.86, PZ = 0.56, ZL = 0.93, HIT = 1.05, ROUND = 3, MAX = 4.3;
  /* the atoms: three layers, two rows in depth; the middle layer stands between the atoms of the others. bonds: pairs of neighbours */
  var ATOMS = [], BONDS = [];
  [1, 0].forEach(function (j) { [0, 2, 1].forEach(function (k) { for (var i = 0; i < (k === 1 ? 5 : 6); i++) ATOMS.push({ p: [(i - (k === 1 ? 2 : 2.5)) * PX, (j - 0.5) * PY, (k - 1) * PZ], n: i + j + k, hit: j === 0 && k === 1 && i === 2 }); }); });
  ATOMS.forEach(function (a, i) { ATOMS.forEach(function (b, n) { if (n <= i) return; var d = S.add(a.p, b.p, -1), l = S.len(d); if (Math.abs(d[1]) < 0.01 ? Math.abs(d[2]) > 0.01 && l < 0.7 : l < PY + 0.01) BONDS.push([i, n]); }); });
  /* The colour of a wavelength in nm as the eye sees it: H.hue(nm). What the eye does not see gets a stand-in */
  var SEEN = [[400, 268], [450, 236], [480, 205], [500, 160], [530, 125], [560, 82], [580, 54], [600, 32], [620, 14], [650, 2], [720, 0]];
  H.hue = function (nm) {
    if (nm < 400) return '#9a7bff'; if (nm > 720) return '#d46f64';
    for (var k = 1; k < SEEN.length - 1 && nm > SEEN[k][0]; k++); var a = SEEN[k - 1], b = SEEN[k]; return 'hsl(' + Math.round(a[1] + (b[1] - a[1]) * (nm - a[0]) / (b[0] - a[0])) + ',90%,62%)';
  };
  function light(nm) { return nm < 400 ? 'אור על-סגול' : nm < 450 ? 'אור סגול' : nm < 495 ? 'אור כחול' : nm < 570 ? 'אור ירוק' : nm < 590 ? 'אור צהוב' : nm < 625 ? 'אור כתום' : nm <= 720 ? 'אור אדום' : 'תת-אדום'; }

  Campus.sim('t2-photon', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.84 : 0.46), m = 'si', t = 1.95, still = H.still(cv, C);
    function again() { t = L.STILL ? 1.95 : 0; }
    var mc = api.choice({ label: 'חומר התא', options: Object.keys(GAPS).map(function (k) { return { value: k, label: GAPS[k][0] }; }), value: 'si', onChange: function (v) { m = v; again(); } });
    var l = api.slider({ label: 'אורך הגל', min: 300, max: 2000, step: 10, value: 600, digits: 0, unit: 'ננומטר', onInput: again });
    var say = H.say(api.readout());
    api.note('חתיכה זעירה של תא. הכדורים: אטומים, ועל כל אחד מהם אלקטרון אחד מסומן בכחול. האפור שמעל ומתחת: קווי מתכת שאוספים את הזרם. מספר האטומים, הגודל והסידור שלהם להמחשה בלבד, וגם הנורה: אלקטרון אחד לא היה מדליק אותה.');
    api.onState(function (s) { if (s.m) { m = s.m; mc.set(s.m); } if (s.l) l.set(s.l); again(); });
    H.alive(api, function (dt) { t += dt; if (t > (H.HC / l.value >= GAPS[m][1] ? HIT + ROUND + 0.7 : 3.1)) t = 0; });

    /* the bar of the photon's energy: a column beside the piece of the cell, or a row under it on a tall picture */
    function bar() { var tall = cv.w / cv.h < 1.35; return tall ? { tall: true, x: 16, y: cv.h - 42, len: cv.w - 32 } : { x: cv.w - 86, y: cv.h - 12, len: cv.h - 30 }; }
    function end(b, e) { return b.tall ? [b.x + e / MAX * b.len, b.y + 8] : [b.x + 8, b.y - e / MAX * b.len]; }
    var hand = api.grab(cv, [{ at: function () { return end(bar(), H.HC / l.value); }, set: function (x, y) { var b = bar(), e = b.tall ? (x - b.x) / b.len * MAX : (b.y - y) / b.len * MAX; l.set(Math.round(K.clamp(H.HC / Math.max(e, 0.1), 300, 2000) / 10) * 10); again(); }, r: 28 }], { hint: 'גררו את קצה הפס: פוטון חזק או חלש' });

    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, gap = GAPS[m][1], E = H.HC / l.value, ok = E >= gap, col = H.hue(l.value), b = bar(), k;
      var A = [0, -PY / 2, 0], dir = S.unit([0.42, 0.1, -0.9]), from = S.add(A, dir, -2.5), to = S.add(A, dir, 2.05), q = b.tall ? { x: 4, y: 2, w: w - 8, h: h - 92 } : { x: 6, y: 2, w: w - 136, h: h - 6 };
      var cam = H.eye(q, [-2.1, -9, 3.5], [0.3, 0, 0], [from, to, [-2.1, -0.9, -ZL], [-2.1, 0.9, ZL], [3.2, 0.8, ZL], [3.2, 0.8, -ZL], [1.6, -0.9, -ZL]], 0.03);
      ctx.clearRect(0, 0, w, h);
      still(m, function (g) {
        var it = [];
        function put(mesh, p, sz, look) { it.push(Object.assign({ m: mesh, M: S.mat(p, look.q, sz), sz: sz }, look)); }
        var METAL = { c: '#c3cad4', metal: 0.85, r: 0.3 }, WIRE = { c: '#c98a4b', metal: 0.85, r: 0.3 };
        [1, -1].forEach(function (s) {
          for (k = -1; k <= 1; k++) put('box', [k * 1.36, -0.04, s * 0.84], [0.15, 1.72, 0.07], METAL);
          put('box', [0, 0.8, s * 0.88], [3.7, 0.12, 0.12], METAL); put('rod', [2.3, 0.8, s * ZL], [0.035, 0.035, 0.96], Object.assign({ q: S.turn([0, 1, 0], 90) }, WIRE));
          put('rod', [2.78, 0.8, s * 0.6], [0.035, 0.035, 0.68], WIRE); put('ball', [2.78, 0.8, s * ZL], [0.035, 0.035, 0.035], WIRE);
        });
        /* the lamp */
        put('rod', [2.78, 0.8, -0.24], [0.13, 0.13, 0.16], { c: '#8d97a6', metal: 0.8, r: 0.35 }); put('ball', [2.78, 0.8, 0.06], [0.27, 0.27, 0.27], { c: '#e8eef6', a: 0.3, r: 0.12, metal: 0, noShadow: true });
        put('box', [0, 0, 0], [3.96, 1.72, 1.6], { c: '#7fb0e0', a: 0.13, r: 0.15, metal: 0, noShadow: true });
        S.draw(g, { cam: cam, items: it, sun: [-0.35, -0.5, 0.8], shine: 0.3, amb: 0.32, shadow: 0 });
        /* the edges of the piece */
        g.save(); g.strokeStyle = C.text + '40'; g.lineWidth = 1; g.beginPath();
        [[-1, -1, -1, 1, -1, -1], [-1, -1, 1, 1, -1, 1], [-1, -1, -1, -1, -1, 1], [1, -1, -1, 1, -1, 1], [-1, 1, 1, 1, 1, 1], [-1, -1, 1, -1, 1, 1], [1, -1, 1, 1, 1, 1]].forEach(function (e) { var a = cam.at([e[0] * 1.98, e[1] * 0.86, e[2] * 0.8]), c = cam.at([e[3] * 1.98, e[4] * 0.86, e[5] * 0.8]); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); }); g.stroke(); g.restore();
      });

      /* the atoms. What the electron did not need shakes the ones around it */
      var over = ok ? E - gap : 0, heat = over > 0.05 && t > HIT ? Math.exp(-(t - HIT) / 1.7) : 0, at = ATOMS.map(function (a, i) {
        var v = cam.at(a.p), near = Math.exp(-Math.pow(S.len(S.add(a.p, A, -1)) / 0.8, 2)), sh = heat * near * Math.min(5.5, 1.4 + 2 * over); return { x: v[0] + sh * Math.sin(t * 47 + i * 2.1), y: v[1] + sh * Math.cos(t * 41 + i * 1.3), r: cam.px(a.p, 0.17), a: a, hot: heat * near };
      });
      ctx.save(); ctx.strokeStyle = C.text + '33'; ctx.lineWidth = 1.6; ctx.beginPath(); BONDS.forEach(function (p) { ctx.moveTo(at[p[0]].x, at[p[0]].y); ctx.lineTo(at[p[1]].x, at[p[1]].y); }); ctx.stroke(); ctx.restore();
      if (heat > 0.02) { var gl = cam.at(A), rr = cam.px(A, 1.25), gr = ctx.createRadialGradient(gl[0], gl[1], 2, gl[0], gl[1], rr); gr.addColorStop(0, C.b); gr.addColorStop(1, C.b.slice(0, 7) + '00'); ctx.save(); ctx.globalAlpha = heat * Math.min(0.95, 0.35 + 0.35 * over); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(gl[0], gl[1], rr, 0, TAU); ctx.fill(); ctx.restore(); }
      var free = ok && t > HIT, u = free ? K.clamp((t - HIT - 0.12) / ROUND, 0, 1) : 0, gone = free && u < 1;
      at.forEach(function (o) {
        var c = GAPS[m][2], back = o.a.p[1] > 0; R.ball(ctx, o.x, o.y, back ? o.r * 0.9 : o.r, c[o.a.n % c.length], back ? 0.38 : 1); if (o.hot > 0.05) { ctx.save(); ctx.globalAlpha = Math.min(0.8, o.hot * (0.5 + 0.4 * over)); K.dot(ctx, o.x, o.y, o.r, C.b); ctx.restore(); }
        if (back) return;
        if (o.a.hit && gone) K.ring(ctx, o.x + o.r * 0.8, o.y - o.r * 0.8, o.r * 0.42, C.a, 1.4); else R.ball(ctx, o.x + o.r * 0.8, o.y - o.r * 0.8, o.r * (o.a.hit ? 0.5 : 0.36), C.a);
      });

      /* the photon: a short packet of waves on its line */
      var a = cam.at(from), z = cam.at(A), e = cam.at(to), d1 = Math.hypot(z[0] - a[0], z[1] - a[1]), d2 = Math.hypot(e[0] - z[0], e[1] - z[1]), ux = (z[0] - a[0]) / d1, uy = (z[1] - a[1]) / d1, len = Math.min(84, d1 * 0.72), head = len + (d1 - len) * Math.min(1, t / HIT) + (ok ? 0 : Math.max(0, t - HIT) * d1 / HIT * 0.8);
      var tail = Math.max(head - len, ok ? (t - HIT) / 0.12 * len + d1 - len : 0), fade = ok ? 1 : K.clamp((d1 + d2 + len * 0.6 - head) / (len * 0.6), 0, 1), wave = K.clamp(l.value / 2000 * 36, 6, 36), amp = K.clamp(h * 0.035, 6, 10);
      if (tail < Math.min(head, ok ? d1 : 1e9) && fade > 0) {
        ctx.save(); ctx.globalAlpha = fade; ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.beginPath(); var first = true;
        for (k = 0; k <= 90; k++) { var s = head - len + len * k / 90; if (s < tail || (ok && s > d1)) continue; var f = Math.sin(Math.PI * k / 90) * amp * Math.sin(s / wave * TAU), X = a[0] + ux * s - uy * f, Y = a[1] + uy * s + ux * f; if (first) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); first = false; }
        ctx.stroke(); ctx.restore();
      }
      if (ok && t > HIT && t < HIT + 0.35) { var o = (t - HIT) / 0.35; ctx.save(); ctx.globalAlpha = 1 - o; K.ring(ctx, z[0], z[1], 8 + 26 * o, col, 2.5); ctx.restore(); }
      K.text(ctx, light(l.value), a[0] + ux * len * 0.5 + 18, Math.max(12, a[1] + uy * len * 0.5 - 6), col, K.LABEL, 'left', true);

      /* the free electron goes round: to the metal line, through the lamp, and back to an atom that misses one */
      if (gone) {
        var way = [S.add(A, [0.1, 0, 0.12]), [0, -PY / 2, 0.8], [0, 0.8, 0.95], [2.78, 0.8, ZL], [2.78, 0.8, 0.06], [2.78, 0.8, -ZL], [0, 0.8, -0.95], [0, -PY / 2, -0.8], S.add(A, [0.1, 0, 0.12])].map(cam.at), p = H.along(way)(u), lamp = way[4], lit = Math.exp(-Math.pow(Math.hypot(p[0] - lamp[0], p[1] - lamp[1]) / cam.px([2.78, 0.8, 0], 0.55), 2)), re = Math.max(4, cam.px(A, 0.085));
        if (lit > 0.03) { var rl = cam.px([2.78, 0.8, 0], 0.75), gg = ctx.createRadialGradient(lamp[0], lamp[1], 1, lamp[0], lamp[1], rl); gg.addColorStop(0, C.you); gg.addColorStop(1, C.you.slice(0, 7) + '00'); ctx.save(); ctx.globalAlpha = lit; ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(lamp[0], lamp[1], rl, 0, TAU); ctx.fill(); ctx.restore(); }
        K.dot(ctx, p[0], p[1], re * 2, C.a.slice(0, 7) + '44'); R.ball(ctx, p[0], p[1], re, C.a);
      }

      /* its energy: what the electron takes along, and what becomes heat */
      function part(e0, e1, c) { if (e1 <= e0) return; var p0 = end(b, e0), p1 = end(b, e1); if (b.tall) H.rect(ctx, p0[0], b.y, p1[0] - p0[0], 16, c); else H.rect(ctx, b.x, p1[1], 16, p0[1] - p1[1], c); }
      part(0, MAX, C.text + '14'); part(0, Math.min(E, gap), ok ? C.a : C.muted + '99'); if (ok) part(gap, E, C.b);
      var g0 = end(b, gap), g1 = end(b, E), tight;
      if (b.tall) {
        K.line(ctx, g0[0], b.y - 7, g0[0], b.y + 23, C.text, 2); tight = Math.abs(g1[0] - g0[0]) < 44; K.text(ctx, 'הפער: ' + K.fmt(gap, 2), K.clamp(g0[0], 44, w - 44), b.y + 33, C.text, K.SMALL, 'center', true);
        if (ok) { K.text(ctx, 'חשמל', g0[0] / 2 + b.x / 2, b.y - 12, C.a, K.SMALL, 'center', true); if (E - gap > 0.45) K.text(ctx, 'חום', (g0[0] + g1[0]) / 2, b.y - 12, C.b, K.SMALL, 'center', true); } else K.text(ctx, 'חלש מדי', g1[0] / 2 + b.x / 2, b.y - 12, C.muted, K.SMALL, 'center', true);
        if (E < 3.1) K.text(ctx, 'הפוטון: ' + K.fmt(E, 2) + ' אלקטרון-וולט', w - 16, b.y - 12, C.text, K.SMALL, 'right', true); else K.text(ctx, 'הפוטון: ' + K.fmt(E, 2) + ' אלקטרון-וולט', w - 16, b.y + 33, C.text, K.SMALL, 'right', true);
      } else {
        K.line(ctx, b.x - 7, g0[1], b.x + 23, g0[1], C.text, 2); tight = Math.abs(g1[1] - g0[1]) < 15;
        K.text(ctx, 'הפער ' + K.fmt(gap, 2), b.x + 26, g0[1], C.text, K.SMALL, 'left', true); K.text(ctx, 'פוטון ' + K.fmt(E, 2), b.x + 26, tight ? g0[1] + (ok ? -15 : 15) : g1[1], C.text, K.SMALL, 'left', true);
        if (ok) { K.text(ctx, 'חשמל', b.x - 10, (b.y + g0[1]) / 2, C.a, K.SMALL, 'right', true); if (g0[1] - g1[1] > 12) K.text(ctx, 'חום', b.x - 10, (g0[1] + g1[1]) / 2 - 3, C.b, K.SMALL, 'right', true); } else K.text(ctx, 'חלש מדי', b.x - 10, Math.min(b.y - 6, (b.y + g1[1]) / 2 + 4), C.muted, K.SMALL, 'right', true);
      }
      hand.paint(ctx, C.you);
      say(ok ? 'הפוטון נושא ' + K.fmt(E, 2) + ' אלקטרון-וולט, יותר מהפער. הוא משחרר <b>אלקטרון אחד</b>. ' + K.fmt(gap / E * 100) + '% מהאנרגיה שלו נשארת בחשמל, והשאר הופך לחום.' : 'הפוטון נושא ' + K.fmt(E, 2) + ' אלקטרון-וולט, פחות מהפער של ' + K.fmt(gap, 2) + '. <b>שום אלקטרון לא משתחרר.</b>');
    });
  });

  /* =====================================================================================
     2. The share of sunlight that a cell can use. The light of the Sun stands on the cell like a curtain: every colour in its place, as high as its power (a black body of
     5,772 K). In the cell each colour fades in the layer that takes it, and under the cell hangs what became of it: as high as the light above it, divided into electricity,
     heat, and light that went through. A hand moves the gap of a cell with one junction.
     ===================================================================================== */
  var SETS = { si: ['צורן', [1.12], 17], gaas: ['גליום ארסניד', [1.42], 19], tri: ['שלושה צמתים', [1.88, 1.42, 0.67], 30] };
  var SKIN = { si: [[17, 33, 70]], gaas: [[42, 31, 70]], tri: [[14, 50, 72], [66, 26, 48], [44, 50, 62]] };      // the layers of each cell, from the top
  var FROM = 160, TO = 2200, STEP = 4, COUNT = (TO - FROM) / STEP + 1, ROWS = 48;
  /* The colour of light: what the eye sees between 390 and 700 nm, a violet that fades before it, and a deep red that fades after it */
  var TONE = [[160, 40, 34, 84], [250, 58, 48, 120], [320, 84, 62, 176], [390, 118, 70, 226], [420, 104, 72, 255], [455, 64, 104, 255], [490, 40, 190, 240], [515, 52, 214, 120], [560, 170, 222, 60], [585, 250, 214, 60], [610, 255, 150, 50], [650, 246, 70, 48], [700, 200, 38, 40], [780, 156, 32, 40], [1000, 122, 32, 44], [1400, 94, 34, 48], [1800, 78, 36, 50], [2200, 66, 36, 52]];
  function tone(nm) { for (var k = 1; k < TONE.length - 1 && nm > TONE[k][0]; k++); var a = TONE[k - 1], b = TONE[k], u = K.clamp((nm - a[0]) / (b[0] - a[0]), 0, 1); return [1, 2, 3].map(function (i) { return a[i] + (b[i] - a[i]) * u; }); }
  function sheetOf(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; c.ground = 'map'; return c; }
  var HUES = [], SUN = [], SUMS = 0, STRIP = sheetOf(COUNT, 1), INNER = sheetOf(COUNT, ROWS);
  function planck(nm) { return 1 / Math.pow(nm / 1000, 5) / (Math.exp(14388 / (nm / 1000) / 5772) - 1); }
  (function () { var x = STRIP.getContext('2d'), im = x.createImageData(COUNT, 1), i; for (i = 0; i < COUNT; i++) { HUES.push(tone(FROM + i * STEP)); SUN.push(planck(FROM + i * STEP) / planck(502)); SUMS += SUN[i]; im.data.set([HUES[i][0], HUES[i][1], HUES[i][2], 255], i * 4); } x.putImageData(im, 0, 0); })();
  var PICK = (function () { var o = [], s = 0, i; for (i = 0; i < COUNT; i++) { s += SUN[i]; while (o.length < 97 && (o.length + 0.5) / 97 * SUMS <= s) o.push(i); } return o; })();      // colours for photons: more of them where there is more light
  /* what a cell with these gaps does with light of this wavelength: the share of its energy that becomes electricity, and the layer that takes it (-1: none) */
  function used(nm, gaps) { var E = H.HC / nm, k; for (k = 0; k < gaps.length; k++) if (E >= gaps[k]) return [gaps[k] / E, k]; return [0, -1]; }
  function shares(gaps) { var a = 0, b = 0, c = 0, nm, r; for (nm = 200; nm < 6000; nm += 5) { var p = planck(nm), u = used(nm, gaps); a += p; b += p * u[0]; if (u[1] < 0) c += p; } r = [Math.round(b / a * 100), 0, Math.round(c / a * 100)]; r[1] = 100 - r[0] - r[2]; return r; }

  Campus.sim('t2-spectrum', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.95 : 0.6), still = H.still(cv, C), m = 'si', gap = 1.12, busy = false, mt = 0, now = null, turn = 0, was = '', q, r;
    var mc = api.choice({ label: 'התא', options: Object.keys(SETS).map(function (k) { return { value: k, label: SETS[k][0] }; }), value: 'si', onChange: function (v) { if (!v || busy) return; m = v; if (v !== 'tri') { gap = SETS[v][1][0]; busy = true; gs.set(gap); busy = false; } show(); } });
    var gs = api.slider({ label: 'הפער', min: 0.58, max: 2.3, step: 0.01, value: 1.12, digits: 2, unit: ' אלקטרון-וולט', onInput: function (v) { if (busy) return; gap = v; m = Math.abs(v - 1.12) < 0.005 ? 'si' : Math.abs(v - 1.42) < 0.005 ? 'gaas' : ''; busy = true; mc.set(m || null); busy = false; show(); } });
    function show() { gs.el.parentNode.style.visibility = m === 'tri' ? 'hidden' : ''; }      // three layers have three gaps of their own
    var out = { set: H.say(api.readout()) };
    api.note('הספקטרום של השמש, מפושט לגוף חם ב-5,772 קלווין. "לכל היותר" הוא מה שיוצא אם כל פוטון חזק מספיק נותן אלקטרון אחד עם כל האנרגיה של הפער. תא אמיתי מפסיד עוד: מתח, החזרה מהפנים והתנגדות. התא מצויר עבה בהרבה ממה שהוא.');
    api.onState(function (s) { if (s.g) gs.set(s.g); if (s.m) mc.set(s.m); });

    function box() {
      var w = cv.w, h = cv.h, big = h > 420 && w > 560, foot = big ? 28 : 21, top = big ? 24 : 12, face = K.clamp(h * 0.145, 33, 104), lid = face * 0.42, high = (h - top - foot - face - lid / 2 - 4) / 2, x0 = 12, x1 = w - 12;
      return { w: w, h: h, big: big, x0: x0, x1: x1, top: top, high: high, base: top + high, lid: lid, y0: top + high + lid / 2, face: face, y1: top + high + lid / 2 + face, foot: h - foot, X: function (nm) { return x0 + (nm - FROM) / (TO - FROM) * (x1 - x0); }, NM: function (x) { return FROM + (x - x0) / (x1 - x0) * (TO - FROM); } };
    }
    var hand = api.grab(cv, [{ off: function () { return m === 'tri'; }, at: function () { var b = box(); return [b.X(H.HC / gap), b.y0 + b.face / 2]; }, hit: function (x, y) { var b = box(); return y > b.y0 - 10 && y < b.y1 + 10 ? Math.abs(x - b.X(H.HC / gap)) : 999; },
      set: function (x) { var v = H.HC / K.clamp(box().NM(x), 539, 2150); if (Math.abs(v - 1.12) < 0.03) v = 1.12; if (Math.abs(v - 1.42) < 0.035) v = 1.42; gs.set(v); }, r: 22 }], { hint: 'גררו את הפער' });

    /* for every colour: the share that becomes electricity (e), whether the cell takes it at all (t), where in the cell it starts to fade (a) and how fast (d), in heights of the cell */
    function goal(gaps) {
      var n = gaps.length, q = { e: [], t: [], a: [], d: [] }, i;
      for (i = 0; i < COUNT; i++) { var nm = FROM + i * STEP, u = used(nm, gaps), k = u[1], l0 = k > 0 ? H.HC / gaps[k - 1] : FROM; q.e.push(u[0]); q.t.push(k < 0 ? 0 : 1); q.a.push(k < 0 ? 1 : k / n); q.d.push(k < 0 ? 0.3 : (0.2 + 0.16 * Math.pow((nm - l0) / (H.HC / gaps[k] - l0), 1.6)) / n); }
      return q;
    }
    H.alive(api, function (dt) { mt += dt; if (now) now.dt += dt; });

    api.onDraw(function () {
      var ctx = cv.ctx, b = box(), w = b.w, h = b.h, gaps = m === 'tri' ? SETS.tri[1] : [gap], skin = SKIN[m || 'si'], n = skin.length, i, far = 0, f = !now || L.STILL ? 1 : 1 - Math.exp(-now.dt / 0.12);
      if (was !== gaps.join()) { was = gaps.join(); q = goal(gaps); r = shares(gaps); }
      if (!now) now = { e: q.e.slice(), t: q.t.slice(), a: q.a.slice(), d: q.d.slice(), dt: 0 }; now.dt = 0;
      ['e', 't', 'a', 'd'].forEach(function (c) { for (var j = 0; j < COUNT; j++) { var g = q[c][j] - now[c][j]; now[c][j] = Math.abs(g) < 0.004 ? q[c][j] : now[c][j] + g * f; far = Math.max(far, Math.abs(g)); } });
      ctx.clearRect(0, 0, w, h);
      function X(i) { return b.x0 + i / (COUNT - 1) * (b.x1 - b.x0); }
      function side(c, fn, back) { var last = null; for (var j = 0; j < COUNT; j++) { var i = back ? COUNT - 1 - j : j, y = fn(i); if (last != null && Math.abs(y - last) > 3) c.lineTo(back ? X(i + 1) : X(i), back ? y : last); c.lineTo(X(i), y); last = y; } }
      function shape(c, f0, f1) { c.beginPath(); side(c, f0); side(c, f1, true); c.closePath(); }
      function lit(c, f0, f1, y0, y1, al) { c.save(); shape(c, f0, f1); c.clip(); c.globalAlpha = al; c.drawImage(STRIP, b.x0, y0, b.x1 - b.x0, y1 - y0); c.restore(); }
      var curve = function (i) { return b.base - SUN[i] * b.high; }, base = function () { return b.base; }, el = function (i) { return b.y1 + SUN[i] * b.high * now.e[i]; }, all = function (i) { return b.y1 + SUN[i] * b.high * now.t[i]; }, end = function (i) { return b.y1 + SUN[i] * b.high; };

      if (far > 0.004) turn++;
      still([m || 'si', gap, turn].join(), function (c) {
        var ins = b.lid * 0.62, xL = b.x0 - 4, xR = b.x1 + 4, th = b.face / n, x, im, k, s, g;
        /* the top of the cell, with its thin lines of metal, and the light that it mirrors */
        c.save(); c.beginPath(); c.moveTo(xL, b.y0); c.lineTo(xR, b.y0); c.lineTo(xR - ins, b.y0 - b.lid); c.lineTo(xL + ins, b.y0 - b.lid); c.closePath(); c.clip();
        g = c.createLinearGradient(0, b.y0 - b.lid, 0, b.y0); k = skin[0].map(function (v) { return Math.round(v * 1.1 + 12); }); s = skin[0].map(function (v) { return Math.round(v * 1.8 + 26); }); g.addColorStop(0, 'rgb(' + k + ')'); g.addColorStop(1, 'rgb(' + s + ')'); c.fillStyle = g; c.fillRect(xL, b.y0 - b.lid, xR - xL, b.lid);
        c.strokeStyle = 'rgba(214,222,236,0.8)'; c.lineWidth = b.big ? 1.6 : 1.1; for (k = 0, s = Math.round((xR - xL) / (b.big ? 40 : 26)); k <= s; k++) { x = k / s; c.beginPath(); c.moveTo(xL + 3 + (xR - xL - 6) * x, b.y0); c.lineTo(xL + ins + 2 + (xR - xL - 2 * ins - 4) * x, b.y0 - b.lid); c.stroke(); }
        c.restore();
        lit(c, curve, base, b.top, b.base, 1);
        c.save(); c.globalCompositeOperation = 'screen'; lit(c, base, function (i) { return b.base + SUN[i] * b.lid * 0.5; }, b.base, b.y0, 0.75); c.restore();
        /* its front: the light on its way in */
        x = INNER.getContext('2d'); im = x.createImageData(COUNT, ROWS);
        for (var row = 0; row < ROWS; row++) for (i = 0; i < COUNT; i++) { var y = (row + 0.5) / ROWS, v = 0.92 * (y < now.a[i] ? 1 : Math.exp(-(y - now.a[i]) / now.d[i])), at = (row * COUNT + i) * 4; s = skin[Math.min(n - 1, Math.floor(y * n))]; for (k = 0; k < 3; k++) im.data[at + k] = s[k] * (1 - v) + HUES[i][k] * v; im.data[at + 3] = 255; }
        x.putImageData(im, 0, 0); c.drawImage(INNER, b.x0, b.y0, b.x1 - b.x0, b.face); c.drawImage(INNER, 0, 0, 1, ROWS, xL, b.y0, 4.5, b.face); c.drawImage(INNER, COUNT - 1, 0, 1, ROWS, xR - 4.5, b.y0, 4.5, b.face);
        c.fillStyle = 'rgba(3,6,14,0.55)'; for (k = 1; k < n; k++) c.fillRect(xL, b.y0 + k * th - 0.75, xR - xL, 1.5);
        c.fillStyle = 'rgba(226,234,248,0.5)'; c.fillRect(xL, b.y0, xR - xL, 1);
        /* what became of it */
        var y2 = function (i) { return now.t[i] < 0.01 ? b.y1 : b.y1 - 0.7; }; lit(c, function (i) { return now.t[i] < 0.01 ? b.y1 - 0.7 : all(i); }, end, b.y1 - 1, b.y1 + b.high, 1);
        c.fillStyle = C.b; shape(c, y2, all); c.fill(); c.fillStyle = C.a; shape(c, y2, el); c.fill();
        c.save(); c.globalCompositeOperation = 'source-atop'; g = c.createLinearGradient(0, b.y1, 0, b.y1 + b.high); g.addColorStop(0, 'rgba(3,8,22,0)'); g.addColorStop(1, 'rgba(3,8,22,0.3)'); c.fillStyle = g; c.fillRect(0, b.y1, w, b.high + 2); c.restore();
      });
      S.onBox(ctx, b.x0, b.y0, b.x1 - b.x0, b.face);
      var pts = []; for (i = 0; i < COUNT; i += 3) pts.push([X(i), curve(i)]); H.curve(ctx, pts, C.you, 2);
      var rs = K.clamp(Math.min(w * 0.07, b.high * 0.23), 13, 62); R.sun(ctx, w - rs * 2.05, rs * 2.05, rs, api, 2);

      /* photons on their way: each one falls to where the cell takes it, and its energy comes out under it, as electricity and as heat; a weak one goes through */
      function streak(x, a, e, z, c3, al) { var y = a + (e - a + 16) * z; if (e - a < 5) return; ctx.save(); ctx.beginPath(); ctx.rect(x - 3, a, 6, e - a); ctx.clip(); var g = ctx.createLinearGradient(0, y - 16, 0, y); g.addColorStop(0, 'rgba(' + c3 + ',0)'); g.addColorStop(1, 'rgba(' + c3 + ',' + al + ')'); ctx.fillStyle = g; ctx.fillRect(x - 1.1, y - 16, 2.2, 16); ctx.restore(); }
      if (!L.STILL) for (var j = 0, N = Math.round(w / 24); j < N; j++) {
        var z = mt / (2.4 + 0.9 * L.rnd(j, 5)) + L.rnd(j, 7), lap = Math.floor(z), dead; z -= lap; i = PICK[Math.floor(L.rnd(j * 7 + lap, 11) * 97)]; dead = now.t[i] > 0.5;
        var tint = HUES[i].map(function (v) { return Math.round(v * 0.4 + 153); }), px = X(i);
        if (!dead) streak(px, curve(i), end(i), z, tint, 0.95);
        else if (z < 0.6) streak(px, curve(i), b.y0 + (now.a[i] + 1.7 * now.d[i]) * b.face, z / 0.6, tint, 0.95);
        else { streak(px, b.y1, el(i), (z - 0.6) / 0.4, '255,255,255', 0.75); streak(px, el(i) + 1, all(i), (z - 0.6) / 0.4, '255,255,255', 0.75); }
      }

      /* the axis, and the gap */
      [500, 1000, 1500, 2000].forEach(function (v) { K.text(ctx, K.fmt(v) + (v === 500 ? ' ננומטר' : ''), b.X(v), b.foot + 12, C.muted, K.SMALL, 'center', v === 500); });
      K.text(ctx, 'תת-אדום', b.X(1500), curve(Math.round((1290 - FROM) / STEP)) - 10, C.muted, K.SMALL, 'center', true);
      function name(g, y, off) { var x = b.X(H.HC / g), right = x < w * 0.64, s = 'הפער ' + K.fmt(g, 2), wide = L.wide(ctx, s, K.SMALL); x += right ? off : -off; if (off > 9) L.round(ctx, right ? x - 6 : x - wide - 6, y - 9, wide + 12, 18, 6, 'rgba(6,10,22,0.5)'); K.text(ctx, s, x, y, C.text, K.SMALL, right ? 'left' : 'right', true); }
      if (m !== 'tri') { var gx = b.X(H.HC / gap), gi = K.clamp(Math.round((H.HC / gap - FROM) / STEP), 0, COUNT - 1); K.line(ctx, gx, curve(gi) - 7, gx, end(gi) + 7, C.you, 1.5, [4, 4]); name(gap, b.y0 + b.face / 2, 30); }
      else if (b.face / n >= 13) gaps.forEach(function (g, i) { name(g, b.y0 + (i + 0.5) * b.face / n, 9); });

      var st = b.big ? 30 : 19, fn = b.big ? '600 21px "Noto Sans Hebrew", sans-serif' : K.LABEL;
      [[C.a, 'חשמל', r[0]], [C.b, 'חום', r[1]], [null, 'עובר דרך התא', r[2]]].forEach(function (o, i) { var Y = b.foot - 12 - st * (2 - i), x = b.x1; if (o[0]) H.rect(ctx, x - 11, Y - 6, 11, 11, o[0]); else ctx.drawImage(STRIP, 210, 0, 60, 1, x - 11, Y - 6, 11, 11); K.text(ctx, o[1], x - 17, Y, C.muted, K.SMALL, 'right', true); K.text(ctx, o[2] + '%', x - 24 - L.wide(ctx, o[1], K.SMALL), Y, C.text, fn, 'right'); });
      hand.paint(ctx, C.you);
      out.set((m ? 'לכל היותר <b>' : 'פער של ' + K.fmt(gap, 2) + ' אלקטרון-וולט: לכל היותר <b>') + r[0] + '%</b> מהאור הופך לחשמל. ' + r[1] + '% הופך לחום, ו-' + r[2] + '% חלש מדי ועובר דרך התא.' + (m ? ' תא אמיתי בחלל נותן כ-<b>' + SETS[m][2] + '%</b>.' : ''));
    });
  });
})();
