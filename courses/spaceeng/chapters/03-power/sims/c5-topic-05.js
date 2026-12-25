/* Chapter 3, topic 5, with real bodies: a radioisotope generator cut in half, whose fins grow when its cold side is cooled. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = window.Sat3, L = window.Lab, R = window.Real;
  var sheet = L.canvas || function (api, a) { return api.canvas(a); };
  function mix(a, b, u) { var o = '#', k; u = K.clamp(u, 0, 1); for (k = 1; k < 7; k += 2) { var x = parseInt(a.substr(k, 2), 16), y = parseInt(b.substr(k, 2), 16); o += ('0' + Math.round(x + (y - x) * u).toString(16)).slice(-2); } return o; }

  /* =====================================================================================
     3. Heat into electricity, and the heat that has to leave. After the generator of the rovers on Mars: eight blocks of fuel, the converters
     around them, the wall, and eight fins, which are the radiator. It is cut in half along its axis. Lengths in metres; the converters are drawn
     thicker than they are. The fins together, on both of their sides, have exactly the area that the calculation gives.
     ===================================================================================== */
  var CONV = { te: ['צמדים תרמיים', 0.14], st: ['מנוע סטירלינג', 0.48] };    // share of the Carnot limit that each one reaches
  var RB = 0.17, HB = 0.62, NF = 8, ROW = 0.0588, Z0 = 0.105, HOT = 0.062, COLD = 0.158, Q = 2000, PIST = [[0.2, 0], [0.42, 1.9]];
  H.turned('rtg-wall', [[0.95, 0], [1, 0], [1, 1], [0.95, 1]], 0, 180, 30);
  H.turned('rtg-cap', [[0, 0], [1, 0], [1, 1], [0, 1]], 0, 180, 30);
  function calc(k, th, tc) { var Th = th + 273, Tc = tc + 273, car = 1 - Tc / Th, eta = car * CONV[k][1], e = Q * eta; return { car: car, eta: eta, e: e, area: (Q - e) / (0.9 * 5.67e-8 * Math.pow(Tc, 4)) }; }
  function fin(area) { return area / (NF * 2 * (HB - 0.04)); }
  Campus.sim('t5-convert', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 0.98 : 0.56), k = 'te', t = 0, still = H.still(cv, C), cam = null;
    var kc = api.choice({ label: 'הממיר', options: Object.keys(CONV).map(function (x) { return { value: x, label: CONV[x][0] }; }), value: 'te', onChange: function (v) { k = v; } });
    var th = api.slider({ label: 'הצד החם', min: 300, max: 850, step: 2, value: 538, digits: 0, unit: '°C' });
    var tc = api.slider({ label: 'הצד הקר', min: 0, max: 250, step: 2, value: 210, digits: 0, unit: '°C' });
    var out = { set: H.say(api.readout()) };
    api.note('מקור של 2,000 ואט חום, כמו בגנרטור של הרכבים על מאדים, חתוך לאורכו. כל נקודה היא חלק שווה מהאנרגיה: בכתום חום, בכחול חשמל. הסנפירים הם המקרן. השטח שלהם, משני הצדדים, הוא בדיוק השטח שהחישוב נותן.');
    api.onState(function (s) { if (s.k) { k = s.k; kc.set(s.k); } if (s.h) th.set(s.h); if (s.c != null) tc.set(s.c); });
    H.alive(api, function (dt) { t += dt; });
    /* the edge of a fin follows the hand: a longer fin is a colder one */
    var hd = api.grab(cv, [{ at: function () { var p = cam ? cam.at([RB + fin(calc(k, th.value, tc.value).area), 0, HB * 0.5]) : [0, 0]; return [Math.min(p[0], cv.w - 26), p[1]]; }, r: 24, set: function (x) {
      if (!cam) return; var c = cam.at([0, 0, HB * 0.5])[0], f = (x - c) / (cam.at([1, 0, HB * 0.5])[0] - c) - RB, best = tc.value, bd = 9, v;
      for (v = 0; v <= 250; v += 2) { var d = Math.abs(fin(calc(k, th.value, v).area) - f); if (d < bd) { bd = d; best = v; } } tc.set(best);
    } }], { hint: 'גררו את קצה הסנפיר' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, r = calc(k, th.value, tc.value), F = fin(r.area), warm = K.clamp(tc.value / 250, 0, 1), hot = K.clamp((th.value - 300) / 550, 0, 1), foot = 82, X = Math.max(0.5, RB + F + 0.03), i, j;
      var q0 = { x: 0, y: 2, w: w, h: h - foot }; cam = H.eye(q0, [0, -7, 1.9], [0, 0, 0.33], [[-X, 0, 0], [X, 0, 0], [0, 0, HB + 0.17], [0, X, HB], [0, 0, -0.02]], 0.01);
      ctx.clearRect(0, 0, w, h);
      still([k, F.toFixed(3), tc.value, th.value].join(), function (g) {
        var it = [], wall = mix('#b7cfe6', '#e7bd9a', warm), hc = mix('#4a2a22', '#ff8a3c', 0.15 + 0.85 * hot), he = mix('#1a0704', '#ff7a2a', 0.1 + 0.9 * hot);
        function put(m, p, sz, look) { it.push(Object.assign({ m: m, M: S.mat(p, look.q, sz), sz: sz }, look)); }
        put('rtg-wall', [0, 0, 0], [RB, RB, HB], { c: wall, metal: 0.25, r: 0.5 }); put('rtg-cap', [0, 0, -0.016], [RB * 1.04, RB * 1.04, 0.018], { c: wall, metal: 0.3, r: 0.45 }); put('rtg-cap', [0, 0, HB], [RB * 1.04, RB * 1.04, 0.018], { c: wall, metal: 0.3, r: 0.45 });
        for (i = 0; i <= 4; i++) { var a = i * 45, d = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180), 0]; put('box', S.add([0, 0, HB / 2], d, RB + F / 2), [F, 0.008, HB - 0.04], { q: S.turn([0, 0, 1], a), c: wall, metal: 0.2, r: 0.5 });
          put('box', S.add([0, 0, HB / 2], d, RB + F), [0.007, 0.014, HB - 0.04], { q: S.turn([0, 0, 1], a), c: '#aeb9c6', metal: 0.5, r: 0.4 }); }
        /* the fuel: eight blocks, cut open, with the glowing pellets inside */
        for (i = 0; i < 8; i++) { put('box', [0, 0.025, Z0 + i * ROW], [0.1, 0.05, ROW * 0.93], { c: '#2f2b29', r: 0.85 }); [-0.024, 0.024].forEach(function (x) { put('rod', [x, 0, Z0 + i * ROW], [0.0175, 0.0175, 0.012], { q: S.turn([1, 0, 0], 90), c: '#e8632a', e: '#ff6a2a', ek: 0.7, r: 0.6 }); }); }
        /* the hot side: a plate on each side of the fuel */
        [-1, 1].forEach(function (s) { put('box', [s * (HOT - 0.004), 0.02, HB / 2], [0.011, 0.055, HB - 0.12], { c: hc, e: he, ek: 0.85, r: 0.6 }); });
        /* what stands between the hot side and the cold one */
        if (k === 'te') for (j = 0; j <= 5; j++) { var b = j * 36, q = S.turn([0, 0, 1], b), u = [Math.cos(b * Math.PI / 180), Math.sin(b * Math.PI / 180), 0], sd = [-u[1], u[0], 0];
          for (i = 0; i < 8; i++) { var m = [0, 0, Z0 + i * ROW]; [-1, 1].forEach(function (s) { put('box', S.add(S.add(S.add(m, u, (HOT + COLD) / 2), sd, j % 5 ? 0 : j ? -0.01 : 0.01), [0, 0, 1], s * 0.0125), [COLD - HOT, 0.02, 0.017], { q: q, c: s < 0 ? '#e0dccf' : '#5d6880', metal: 0.4, r: 0.4 }); }); } }
        else [-1, 1].forEach(function (s) { PIST.forEach(function (p) {
          var qx = S.turn([0, 1, 0], 90); put('rtg-cap', [s * COLD - 0.004, 0, p[0]], [0.082, 0.082, 0.008], { q: qx, c: '#9fb4c8', metal: 0.6, r: 0.35 });
          put('rtg-wall', [s > 0 ? HOT : -COLD, 0, p[0]], [0.082, 0.082, COLD - HOT], { q: qx, c: '#8d97a6', metal: 0.7, r: 0.35 });
        }); });
        /* the electricity goes up along the wall and out at the top */
        [-1, 1].forEach(function (s) { put('rod', [s * 0.163, -0.008, (Z0 + HB) / 2 + 0.012], [0.0042, 0.0042, HB - Z0 + 0.05], { c: '#c98a4b', metal: 0.85, r: 0.3 }); put('rod', [s * 0.0815, -0.008, HB + 0.036], [0.0042, 0.0042, 0.163], { q: S.turn([0, 1, 0], 90), c: '#c98a4b', metal: 0.85, r: 0.3 }); });
        put('rod', [0, -0.008, HB + 0.11], [0.0065, 0.0065, 0.15], { c: '#c98a4b', metal: 0.85, r: 0.3 });
        S.draw(g, { cam: cam, items: it, sun: [-0.62, -0.66, 0.6], shine: 0.2, amb: 0.27, shadow: 0.95, around: [0, 0.2, 0.3] });
        /* a fin is warm at its root and cooler at its edge */
        [-1, 1].forEach(function (s) { var a = cam.at([s * RB, -0.004, HB - 0.02]), b = cam.at([s * (RB + F), -0.004, 0.02]), gr = g.createLinearGradient(a[0], 0, b[0], 0), o = 0.2 + 0.35 * warm; gr.addColorStop(0, 'rgba(226,110,52,' + o.toFixed(2) + ')'); gr.addColorStop(1, 'rgba(226,110,52,0)'); g.fillStyle = gr; g.fillRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), b[1] - a[1]); });
      });
      var px = cam.at([1, 0, 0.3])[0] - cam.at([0, 0, 0.3])[0], c0 = cam.at([0, 0, 0])[0], dot = K.clamp(px * 0.0085, 2, 3.4);
      /* the light of the fuel */
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; var g0 = cam.at([0, 0, HB / 2]), gg = ctx.createRadialGradient(0, 0, 0, 0, 0, px * 0.2); gg.addColorStop(0, 'rgba(255,130,50,.34)'); gg.addColorStop(1, 'rgba(255,130,50,0)'); ctx.translate(g0[0], g0[1]); ctx.scale(0.55, 1.45); ctx.fillStyle = gg; ctx.fillRect(-px * 0.2, -px * 0.2, px * 0.4, px * 0.4); ctx.restore();
      for (i = 0; i < 8; i++) [-0.024, 0.024].forEach(function (x) { var o = cam.at([x, -0.006, Z0 + i * ROW]), rr = px * 0.0168, g1 = ctx.createRadialGradient(o[0], o[1], 0, o[0], o[1], rr); g1.addColorStop(0, '#fff0b0'); g1.addColorStop(0.45, '#ffb04a'); g1.addColorStop(1, '#e2521e'); ctx.fillStyle = g1; ctx.beginPath(); ctx.arc(o[0], o[1], rr, 0, 7); ctx.fill(); });
      /* a Stirling engine: gas that is heated on one side and cooled on the other pushes a piston to and fro */
      if (k === 'st') [-1, 1].forEach(function (s) { PIST.forEach(function (p) {
        var u = 0.5 + 0.3 * Math.sin(t * 7 + p[1] + (s > 0 ? 0 : Math.PI)), xp = HOT + 0.012 + (COLD - HOT - 0.03) * u, A = cam.at([s * (HOT + 0.004), 0, p[0]]), B = cam.at([s * xp, 0, p[0]]), D = cam.at([s * (COLD - 0.006), 0, p[0]]), rr = px * 0.074, pw = px * 0.02;
        H.rect(ctx, Math.min(A[0], B[0]), A[1] - rr, Math.abs(B[0] - A[0]), 2 * rr, 'rgba(255,140,60,' + (0.62 - 0.4 * u).toFixed(2) + ')'); H.rect(ctx, Math.min(D[0], B[0]), A[1] - rr, Math.abs(D[0] - B[0]), 2 * rr, 'rgba(110,180,240,' + (0.18 + 0.3 * u).toFixed(2) + ')');
        var gr = ctx.createLinearGradient(0, B[1] - rr, 0, B[1] + rr); gr.addColorStop(0, '#5b6472'); gr.addColorStop(0.28, '#eef2f7'); gr.addColorStop(0.6, '#8d97a6'); gr.addColorStop(1, '#3c4350'); H.rect(ctx, B[0] - pw / 2, B[1] - rr, pw, 2 * rr, gr);
      }); });
      /* equal parts of the energy: most of them go out through the fins, a few become electricity */
      var N = 84, T = 4.2; function rnd(v) { v = Math.sin(v * 12.9898) * 43758.5453; return v - Math.floor(v); }
      for (i = 0; i < N; i++) {
        var ph = t / T + i / N, c = Math.floor(ph), v = ph - c, id = (c * N + i), x1 = rnd(id + 0.3), x2 = rnd(id + 0.7), el = (id * 0.618033989) % 1 < r.eta, side = rnd(id + 0.9) < 0.5 ? 1 : -1, z = Z0 + Math.floor(x1 * 8) * ROW + (x2 - 0.5) * 0.02;
        if (k === 'st') z = PIST[id % 4 < 2 ? 0 : 1][0] + (x1 - 0.5) * 0.11;
        var way = el ? [[0.02, z], [0.163, z], [0.163, HB + 0.036], [0, HB + 0.036], [0, HB + 0.19]] : [[0.02, z], [RB + F * (0.25 + 0.75 * x2), z], [RB + F + 0.07, z]], P = H.along(way.map(function (p) { return cam.at([side * p[0], -0.01, p[1]]); }));
        if (!el) { var far = RB + F * (0.25 + 0.75 * x2), at = v * 1.08, e1 = 0.86, s0 = at < e1 ? 0.02 + (far - 0.02) * at / e1 : far, o = cam.at([side * s0, -0.01, z]); if (at < e1) { K.dot(ctx, o[0], o[1], dot * 1.9, 'rgba(255,122,42,.25)'); K.dot(ctx, o[0], o[1], dot, C.b); } else { var y = (at - e1) / (1.08 - e1); ctx.save(); ctx.globalAlpha = 1 - y; K.ring(ctx, o[0], o[1], dot * (1 + 4.5 * y), C.b, 1.6); ctx.restore(); } }
        else { var turned = v > 0.2, o2 = P(v); K.dot(ctx, o2[0], o2[1], dot * 2.4, (turned ? C.a : C.b) + '40'); K.dot(ctx, o2[0], o2[1], dot * 1.35, turned ? C.a : C.b); }
      }
      hd.paint(ctx, C.you);
      /* names */
      var yl = cam.at([0, 0, -0.016])[1] + 24, y0 = h - 38;
      function name(s, x, col, to) { var p = cam.at(to); K.line(ctx, x, yl - 9, p[0], p[1], C.muted, 1.2); K.dot(ctx, p[0], p[1], 2.2, C.muted); K.text(ctx, s, x, yl, col, K.SMALL, 'center', true); }
      name('הצד החם', c0 + 2, C.text, [HOT, 0, 0.055]); name('הצד הקר', Math.max(c0 + 76, c0 + px * RB + 22), C.text, [RB - 0.004, 0, 0.012]); name('מקרן: ' + K.fmt(r.area, 1) + ' מ"ר', Math.min(c0 - 92, c0 - px * RB - 26), C.text, [-RB - F / 2, 0, 0.03]);
      var tp = cam.at([0, 0, HB + 0.12]); K.text(ctx, 'חשמל', tp[0] + 12, tp[1], C.a, K.SMALL, 'left', true);
      /* what became of every watt */
      var x0 = 14, xe = w - 14, W = xe - x0, ew = Math.max(3, W * r.eta); H.rect(ctx, x0, y0, W - ew - 2, 12, C.b); H.rect(ctx, xe - ew, y0, ew, 12, C.a);
      K.text(ctx, 'חשמל: ' + K.fmt(r.e) + ' ואט', xe, y0 + 26, C.a, K.SMALL, 'right', true); K.text(ctx, 'חום למקרן: ' + K.fmt(Q - r.e) + ' ואט', x0, y0 + 26, C.b, K.SMALL, 'left', true);
      out.set('הגבול של הפיזיקה בין שתי הטמפרטורות: ' + K.fmt(r.car * 100) + '%. הממיר מגיע ל-<b>' + K.fmt(r.eta * 100, 1) + '%, כלומר ' + K.fmt(r.e) + ' ואט</b> של חשמל. את השאר צריך לפלוט ממקרן של ' + K.fmt(r.area, 1) + ' מ"ר.');
    });
  });

  /* =====================================================================================
     4. A small reactor: the reflectors around the core decide how many neutrons come back.
     After SNAP-10A (1965): turned away for the launch, turned in by command from the ground; about 530 W of electricity.
     The neutrons are a picture of the idea, not a calculation of a real core. Lengths in core radii, the tops of the fuel rods at height 0.
     ===================================================================================== */
  H.turned('core-wall', [[0.93, 0], [1, 0], [1, 1], [0.93, 1]], 0, 360, 48);
  H.turned('half-drum', [[0, 0], [1, 0], [1, 1], [0, 1]], -90, 90, 22);
  Campus.sim('t5-reactor', function (host, api) {
    var C = api.colors, cv = sheet(api, K.narrow() ? 1.08 : 0.54), CRIT = 0.6, TOP = 530, DEEP = 1.15, P = 0, t = 0, N = [], F = [], src = 0, log = [], seed = 7, x0 = 0, still = H.still(cv, C);
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var x = api.slider({ label: 'המחזירים פונים אל הליבה', min: 0, max: 100, step: 1, value: 0, digits: 0, unit: '%' });
    api.button('בשיגור', function () { x.set(0); }); api.button('במסלול', function () { x.set(100); });
    var say = H.say(api.readout());
    api.note('להמחשה, לפי הכור SNAP-10A מ-1965. חץ קטן הוא נייטרון, והבזק הוא ביקוע. בכור אמיתי גם החום מאט את התגובה, ולכן ההספק נעצר ברמה קבועה.');
    api.onState(function (s) { if (s.x != null) x.set(s.x); });
    function goal() { return Math.max(0, (x.value / 100 - CRIT) / (1 - CRIT)) * TOP; }
    function split(px, py) { F.push([px, py, 0]); for (var i = 0, n = rnd() < 0.5 ? 2 : 3; i < n; i++) { var a = rnd() * 6.2832; N.push([px, py, Math.cos(a), Math.sin(a), 0.25 + rnd() * 1.5, 0]); } }
    /* lengths in core radii */
    function step(dt) {
      t += dt; P += (goal() - P) * Math.min(1, dt / 1.3); var want = 3 + 34 * P / TOP, k, q, r;
      src -= dt; if (src <= 0) { src = P > 15 ? 0.32 - 0.2 * P / TOP : 1.1; if (N.length < want) { r = Math.sqrt(rnd()) * 0.8; var a = rnd() * 6.2832; split(r * Math.cos(a), r * Math.sin(a)); } }
      for (k = N.length - 1; k >= 0; k--) {
        q = N[k]; q[0] += q[2] * dt * 1.05; q[1] += q[3] * dt * 1.05; q[4] -= dt * 1.05; r = Math.hypot(q[0], q[1]);
        if (!q[5] && r < 0.97 && q[4] < 0) { N.splice(k, 1); if (N.length < want && rnd() < (P > 15 ? 0.55 : 0.2)) split(q[0], q[1]); continue; }
        if (!q[5] && r > 1.02) {                                     // at the edge: a reflector that faces the core sends it back
          if (rnd() < x.value / 100 * 0.9) { var d = q[2] * q[0] / r + q[3] * q[1] / r, e = (rnd() - 0.5) * 0.9, c = Math.cos(e), s = Math.sin(e), vx = q[2] - 2 * d * q[0] / r, vy = q[3] - 2 * d * q[1] / r; q[2] = vx * c - vy * s; q[3] = vx * s + vy * c; q[0] *= 1 / r; q[1] *= 1 / r; q[4] = 0.3 + rnd(); }
          else q[5] = 1;
        }
        if (r > 2.1) N.splice(k, 1);
      }
      for (k = F.length - 1; k >= 0; k--) { F[k][2] += dt; if (F[k][2] > 0.45) F.splice(k, 1); }
      x0 += dt; if (x0 > 0.12) { x0 = 0; log.push(P); if (log.length > 110) log.shift(); }
    }
    for (var k0 = 0; k0 < 60; k0++) step(0.05);
    H.alive(api, step);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, tall = w < h * 1.3, u = P / TOP, lv = Math.round(u * 9) / 9, i, j;
      var q0 = tall ? { x: 0, y: 2, w: w, h: h * 0.6 - 14 } : { x: 0, y: 2, w: w * 0.56, h: h - 24 }, up = 50 * Math.PI / 180, B = 1.96, cam = H.eye(q0, [0, -12 * Math.cos(up), 12 * Math.sin(up)], [0, 0, 0], [[-B, 0, 0], [B, 0, 0], [0, B * 0.86, 0], [-1.1, -1.6, -DEEP - 0.05], [1.1, -1.6, -DEEP - 0.05], [-1.6, -1.1, -DEEP], [1.6, -1.1, -DEEP]], 0.02);
      function at(px, py) { return cam.at([px, py, 0.03]); }
      ctx.clearRect(0, 0, w, h);
      still([x.value, lv.toFixed(2)].join(), function (g) {
        var it = [], fuel = mix('#77818f', '#ffb27a', lv);
        function put(m, p, sz, look) { it.push(Object.assign({ m: m, M: S.mat(p, look.q, sz), sz: sz }, look)); }
        put('core-wall', [0, 0, -DEEP], [1.1, 1.1, DEEP], { c: '#8b95a3', metal: 0.7, r: 0.34 }); put('rod', [0, 0, -0.35], [1.03, 1.03, 0.04], { c: '#1a2130', r: 0.8 });
        for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) if (Math.abs(i + j) <= 3) put('rod', [(i + j / 2) * 0.285, j * 0.247, -0.2], [0.105, 0.105, 0.4], { c: fuel, e: '#ff7a2a', ek: 0.75 * lv, metal: 0.35 * (1 - lv), r: 0.45 });
        /* four half cylinders of beryllium that turn on their axes: 0 = they look away from the core, 100 = at it */
        for (i = 0; i < 4; i++) { var a = 45 + i * 90, d = [Math.cos(a * Math.PI / 180) * 1.56, Math.sin(a * Math.PI / 180) * 1.56, 0]; put('half-drum', S.add(d, [0, 0, -DEEP]), [0.42, 0.42, DEEP], { q: S.turn([0, 0, 1], a + 1.8 * x.value), c: '#cbd7e6', metal: 0.35, r: 0.4 }); put('rod', S.add(d, [0, 0, -DEEP / 2 + 0.03]), [0.055, 0.055, DEEP + 0.06], { c: '#59636f', metal: 0.8, r: 0.35 }); put('rod', S.add(d, [0, 0, -DEEP - 0.02]), [0.46, 0.46, 0.04], { c: '#4a5568', metal: 0.5, r: 0.45 }); }
        S.draw(g, { cam: cam, items: it, sun: [-0.55, -0.5, 0.8], shine: 0.22, amb: 0.3, shadow: 2.4, around: [0, 0, -0.5] });
      });
      /* the core grows warmer with the power */
      var c = at(0, 0), rx = at(1, 0)[0] - c[0], sq = Math.abs(at(0, 1)[1] - at(0, -1)[1]) / 2 / rx, gl = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * 1.9); gl.addColorStop(0, 'rgba(255,140,64,' + (0.5 * u).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(255,140,64,0)');
      ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(1, sq); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, rx * 1.9, 0, 7); ctx.fill(); ctx.restore();
      F.forEach(function (f) { var z = f[2] / 0.45, o = at(f[0], f[1]); ctx.save(); ctx.globalAlpha = 1 - z; K.dot(ctx, o[0], o[1], rx * (0.09 + 0.2 * z), '#ffd98a'); K.dot(ctx, o[0], o[1], rx * 0.07, '#ffffff'); ctx.restore(); });
      N.forEach(function (q) { var r = Math.hypot(q[0], q[1]), o = at(q[0], q[1]), b = at(q[0] - q[2] * 0.15, q[1] - q[3] * 0.15); ctx.save(); ctx.globalAlpha = r > 1.4 ? Math.max(0, 1 - (r - 1.4) / 0.7) : 1; K.line(ctx, b[0], b[1], o[0], o[1], C.a, 2.2); K.dot(ctx, o[0], o[1], 2.6, '#d5efff'); ctx.restore(); });
      var n0 = cam.at([0, -1.1, -DEEP]), n1 = cam.at([1.1, -1.1, -DEEP]); K.text(ctx, 'ליבה', n0[0], Math.min(h - 9, n0[1] + 14), C.text, K.SMALL, 'center', true); K.text(ctx, 'מחזיר', n1[0], Math.min(h - 9, cam.at([1.1, -1.58, -DEEP - 0.04])[1] + 11), C.text, K.SMALL, 'center', true);
      /* electric power over the last seconds */
      var o = { x0: tall ? 44 : w * 0.64, x1: w - 14, y0: tall ? h * 0.72 : 38, y1: h - (tall ? 24 : 30), xmin: 0, xmax: 109, ymin: 0, ymax: 600 }, Q = H.plot(o), pts = [], off = 110 - log.length;
      o.yt = [0, 200, 400, 600]; H.grid(ctx, o, C); H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return String(v); });
      log.forEach(function (v, n) { pts.push([Q.X(n + off), Q.Y(v)]); });
      if (pts.length > 1) { ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], o.y1); pts.forEach(function (z) { ctx.lineTo(z[0], z[1]); }); ctx.lineTo(pts[pts.length - 1][0], o.y1); ctx.closePath(); ctx.fillStyle = C.you + '26'; ctx.fill(); ctx.restore(); H.curve(ctx, pts, C.you, 3); K.dot(ctx, pts[pts.length - 1][0], Q.Y(P), 5, C.b); }
      K.text(ctx, 'חשמל, בוואט', o.x1, o.y0 - 14, C.muted, K.SMALL, 'right', true); K.text(ctx, 'השניות האחרונות', (o.x0 + o.x1) / 2, o.y1 + 14, C.muted, K.SMALL, 'center', true);
      var v = x.value / 100, T = goal(), born = Math.min(10, 4 + 6 * v / CRIT);
      say(v < 0.02 ? 'המחזירים מופנים החוצה, והנייטרונים בורחים. <b>אין תגובת שרשרת</b>, והליבה קרה.' : T <= 0 ? 'מכל 10 ביקועים נולדים רק כ-' + K.fmt(born) + ' ביקועים חדשים. <b>התגובה דועכת.</b>' : 'מכל 10 ביקועים נולדים 10 חדשים: תגובה יציבה, כ-<b>' + K.fmt(Math.round(T / 10) * 10) + ' ואט</b> של חשמל. ההטיה של המחזירים קובעת כמה.');
    });
  });
})();
