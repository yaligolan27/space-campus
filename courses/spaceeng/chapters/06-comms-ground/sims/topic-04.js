/* Space engineering, chapter 6, topic 4: the link budget. A ledger from watt to bit, a signal that swells and sinks in one pass, rain,
   and the choice: how strong a transmitter do we really need.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-link.js (Link) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link, D = L.D;
  function anti(how) { return how === 'wide' ? { g: N.WIDE } : { m: 0.3 }; }

  /* =====================================================================================
     1. The ledger: every step of the way adds or takes decibels.
     ===================================================================================== */
  Campus.sim('t4-ledger', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.64), p = 10, el = 10, how = 'dish', wet = false, t = 0;
    var s = L.log(api, { label: 'הספק הרדיו', min: 1, max: 60, value: 10, format: function (v) { return N.n(v) + ' ואט'; }, onInput: function (v) { p = v; } });
    var h = api.slider({ label: 'גובה מעל האופק', min: 5, max: 90, step: 1, value: 10, digits: 0, unit: '°', onInput: function (v) { el = v; } });
    var c = api.choice({ label: 'אנטנת הלוויין', options: [{ value: 'dish', label: 'צלחת 30 ס"מ' }, { value: 'wide', label: 'אנטנה רחבה' }], value: 'dish', onChange: function (v) { how = v; } });
    var w = api.toggle({ label: 'גשם כבד', value: false, onChange: function (v) { wet = v; } });
    var say = L.say(api); api.note('החשבון בקצב של 400 מגה-ביט בשנייה, מול צלחת של 5 מטר. "הפסדים קטנים" הם 3 דציבלים קבועים: כבלים, כוונון לא מושלם ומשדר ומקלט אמיתיים. 0 בציר הוא ואט אחד.');
    api.onState(function (q) { if (q.p) { p = q.p; s.set(p); } if (q.el) { el = q.el; h.set(el); } if (q.how) { how = q.how; c.set(how); } wet = !!q.wet; w.set(wet); });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), W = cv.w, top = cv.h * (sm ? 0.27 : 0.3), o = Object.assign({ p: p, el: el, R: wet ? 25 : 0 }, anti(how)), q = N.link(o), k, bw = Math.min(W * 0.22, top * 1.5);
      ctx.clearRect(0, 0, W, cv.h);
      /* the way itself: from the satellite on the left to the station on the right */
      var g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#04060d'); g.addColorStop(0.55, '#0a1430'); g.addColorStop(1, wet ? '#39434f' : '#2f4a78'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top);
      var ca = S.orbitCam({ x: 0, y: 0, w: bw, h: top, yaw: 78, pitch: 14, dist: 5.4, fov: 34, at: [0, 0, 0.1] }), cb = S.orbitCam({ x: W - bw, y: 0, w: bw, h: top, yaw: 90, pitch: 6, dist: 5.6, fov: 32, at: [0, 0, 1.15], upz: 1 }), st = N.station(180, Math.min(el, 40), 1);
      S.stars(ctx, S.orbitCam({ x: 0, y: 0, w: W * 0.6, h: top, yaw: 20, pitch: 5, dist: 5, fov: 40, at: [0, 0, 0] }), { a: 0.5 });
      if (wet) { ctx.save(); ctx.strokeStyle = 'rgba(200,220,245,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); for (k = 0; k < 60; k++) { var rx = W * 0.72 + L.rnd(k, 1) * W * 0.28, ry = ((L.rnd(k, 2) + t * 1.8) % 1) * top; ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 11); } ctx.stroke(); ctx.restore(); }
      var x0 = bw * 0.62, x1 = W - bw * 0.62, yy = top * 0.46; for (k = 0; k < 3; k++) N.ripple(ctx, x0, yy + (k - 1) * top * 0.1, x1, yy + (k - 1) * top * 0.1 + top * 0.04, how === 'wide' ? C.b : C.a, { len: sm ? 16 : 24, amp: (sm ? 5 : 8) * K.clamp(0.45 + q.out / 60, 0.4, 1.1), w: 2, ph: t * 1.3, fade: 0.12 });
      S.draw(ctx, { cam: ca, items: S.sat({ wing: 20, dish: [0, 78], hide: how === 'wide' ? { dish: 1 } : null }), sun: [0.35, 0.55, 0.3], shine: 0.5, amb: 0.35 }); S.draw(ctx, { cam: cb, items: st, sun: [-0.4, -0.7, 0.6], shine: 0.2, amb: 0.5 });
      /* the ledger */
      var P = L.graph(ctx, { x: 0, y: top + (sm ? 2 : 8), w: W, h: cv.h - top - (sm ? 2 : 8) }, { x: [0, 1], y: [-178, 45], yt: [0, -50, -100, -150], fy: function (v) { return { 0: '1 W', '-50': '10 µW', '-100': '0.1 nW', '-150': '1 fW' }[v]; }, pad: [sm ? 50 : 62, 8, 8, sm ? 34 : 44] }, C);
      var n = 7.6, cw = (P.x1 - P.x0) / n, tight = sm || cw < 80, steps = [['משדר', q.p, 0], ['אנטנה', q.g, 1], ['המרחק', -q.path, 2], ['גשם', -q.rain, 3], [tight ? 'הפסדים' : 'הפסדים קטנים', -q.small, 4], [tight ? 'תחנה' : 'צלחת התחנה', q.G, 5]], lv = 0, nb = q.n0 + N.db(400e6), need = nb + N.NEED;
      steps.forEach(function (e, i) { var a = lv, b = lv + e[1], X = P.x0 + cw * (i + 0.14), wd = cw * 0.72, ya = P.Y(a), yb = P.Y(b), col = i === 0 ? C.you : e[1] >= 0 ? C.c : C.d; if (Math.abs(e[1]) > 0.05) L.round(ctx, X, Math.min(ya, yb), wd, Math.max(3, Math.abs(yb - ya)), 3, col); K.line(ctx, X + wd, yb, X + cw + (cw - wd) / 2, yb, 'rgba(255,255,255,0.55)', 1.2); K.text(ctx, e[0], X + wd / 2, P.y1 + 13, C.muted, K.SMALL, 'center', true); var tx = (e[1] >= 0 ? '+' : '\u2212') + K.fmt(Math.abs(e[1]), Math.abs(e[1]) < 20 && !sm ? 1 : 0); K.text(ctx, Math.abs(e[1]) < 0.05 ? '0' : tx, X + wd / 2, P.y1 + (sm ? 26 : 31), col, K.NUMS); lv = b; });
      var X0 = P.x0 + cw * 6.05, X1 = P.x1, yn = P.Y(nb), yl = P.Y(q.got), yd = P.Y(need), ok = q.over >= 0; L.rect(ctx, X0, yn, X1 - X0, P.y1 - yn, 'rgba(255,120,140,0.24)'); for (k = 0; k < 90; k++) K.dot(ctx, X0 + L.rnd(k, Math.floor(t * 12)) * (X1 - X0), yn + Math.pow(L.rnd(k, 7 + Math.floor(t * 12)), 2) * (P.y1 - yn), 1, 'rgba(255,170,185,0.8)');
      K.line(ctx, X0, yd, X1, yd, C.d, 1.5, [5, 4]); K.line(ctx, X0 - cw * 0.2, yl, X1, yl, C.you, 3); var xm = X1 - 12; if (Math.abs(yl - yd) > 5) K.line(ctx, xm, yl, xm, yd, ok ? C.c : C.d, 4); K.text(ctx, 'רעש', (X0 + X1) / 2, Math.min(P.y1 - 9, yn + 14), '#ffc2cc', K.SMALL, 'center', true);
      L.pill(ctx, (ok ? 'מרווח ' : 'חסרים ') + K.fmt(Math.abs(q.over), Math.abs(q.over) < 10 ? 1 : 0) + ' דציבלים', X1 - 4, Math.min(yl, yd) - 16, ok ? (q.over < 3 ? C.b : C.c) : C.d, { align: 'right', font: K.LABEL, h: 25, 'in': { x: 0, y: top, w: W, h: cv.h - top } });
      say('מגיעים ' + tiny(q.got) + '. האות ' + K.fmt(q.bit, 1) + ' דציבלים מעל הרעש לכל ביט, וצריך ' + K.fmt(N.NEED, 1) + '. ' + (ok ? 'המרווח: <b>' + K.fmt(q.over, 1) + ' דציבלים</b>.' : 'חסרים <b>' + K.fmt(-q.over, 1) + ' דציבלים</b>, אין קשר.'));
    });
  });
  function tiny(db) { var w = N.un(db); return w >= 1e-9 ? K.fmt(w * 1e9, 1) + ' ננו-ואט' : w >= 1e-12 ? K.fmt(w * 1e12, w < 1e-11 ? 1 : 0) + ' פיקו-ואט' : K.fmt(w * 1e15, 1) + ' פמטו-ואט'; }

  /* =====================================================================================
     2. One pass: the signal swells and sinks, and the rate can go with it.
     ===================================================================================== */
  var MODES = [[400, 6.9, '#8f7bf0'], [573, 9.4, '#4f9bf5'], [763, 11.6, '#3cc7b0'], [954, 14.3, '#a5dd5b']], SPARE = 3, SYM = 229e6;
  Campus.sim('t4-pass', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), max = 60, how = 'wide', rate = 'one', at = -120, run = false;
    var s = api.slider({ label: 'שיא המעבר', min: 15, max: 90, step: 1, value: 60, digits: 0, unit: '°', onInput: function (v) { max = v; } });
    var r = api.choice({ label: 'הקצב', options: [{ value: 'one', label: 'קבוע' }, { value: 'many', label: 'משתנה' }], value: 'one', onChange: function (v) { rate = v; } });
    var c = api.choice({ label: 'האנטנה', options: [{ value: 'wide', label: 'רחבה' }, { value: 'dish', label: 'צלחת' }], value: 'wide', onChange: function (v) { how = v; } });
    api.button('מעבר שלם', function () { if (L.STILL) { at = 0; return; } at = -N.half(max, 10); run = true; });
    var say = L.say(api), view = L.view(api, cv, { yaw: -60, pitch: 12, dist: 21, fov: 44, at: [0, 0, 3.8], upz: 1, min: 2, max: 60 });
    api.note('משדר של 10 ואט, 229 מיליון סמלים בשנייה, ומעל כל סף נשארים 3 דציבלים של רזרבה. הקשר נחשב מעל 10 מעלות.');
    api.onState(function (q) { run = false; if (q.max) { max = q.max; s.set(max); } if (q.rate) { rate = q.rate; r.set(rate); } if (q.how) { how = q.how; c.set(how); } if (q.at != null) at = q.at; });
    L.alive(api, function (dt) { if (!run) return false; at += dt * 75; if (at > N.half(max, 10)) { at = N.half(max, 10); run = false; } });
    function level(z) { var q = N.pass(max, z); return N.link(Object.assign({ p: 10, el: q.el, d: q.d }, anti(how))).c - N.db(SYM); }
    function mode(e) { var m = -1, k; for (k = 0; k < (rate === 'one' ? 1 : 4); k++) if (e >= MODES[k][1] + SPARE) m = k; return m; }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.44, 0.46), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), H = N.half(max, 10), z, k, sum = 0, on = 0; at = K.clamp(at, -H, H);
      for (z = -H; z < H; z += 2) { k = mode(level(z)); if (k >= 0) { sum += MODES[k][0] * 2; on += 2; } }
      ctx.clearRect(0, 0, cv.w, cv.h); var now = N.pass(max, at), e = level(at), m = mode(e);
      N.clip(ctx, A, function () {
        var hz = cam.at([400, 0, 0]), hy = hz ? hz[1] : A.y + A.h * 0.8; N.sky(ctx, A, 0.1, hy); S.stars(ctx, cam, { a: 0.6 }); ctx.fillStyle = '#141d1c'; ctx.fillRect(A.x, hy, A.w, A.h);
        S.draw(ctx, { cam: cam, items: [N.land(300, '#1a2622')].concat(N.station(now.az, now.el, 1.15)), sun: [-0.4, -0.6, 0.62], shine: 0.2, amb: 0.42 });
        var RR = 7.6, last = null; for (z = -H; z <= H; z += 8) { var q = N.pass(max, z), p3 = cam.at(S.scale(q.p, RR)), mm = mode(level(z)); if (last && p3) K.line(ctx, last[0], last[1], p3[0], p3[1], mm < 0 ? 'rgba(255,130,150,0.55)' : MODES[mm][2], mm < 0 ? 2 : 4); last = p3; }
        var a = cam.at([0, 0, 1.5]), b = cam.at(S.scale(now.p, RR)); if (a && b) { K.line(ctx, a[0], a[1], b[0], b[1], m < 0 ? 'rgba(255,130,150,0.6)' : MODES[m][2], 1.6, [5, 5]); S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 15 }), S.scale(now.p, RR), S.turn([0, 1, 0], 180), 0.36), sun: [-0.4, -0.6, 0.62], shine: 0.4, amb: 0.45, shadow: 0 }); }
      }); N.fade(ctx, A, sm ? 12 : 30);
      var P = L.graph(ctx, { x: R.x, y: R.y + (sm ? 2 : 24), w: R.w - 6, h: R.h * (sm ? 1 : 0.7) - (sm ? 4 : 24) }, { x: [-300, 300], y: [0, 40], xt: sm ? [-240, 0, 240] : [-240, -120, 0, 120, 240], yt: [0, 10, 20, 30], xn: sm ? null : 'שניות מהרגע הגבוה ביותר', yn: sm ? null : 'האות מעל הרעש לכל סמל, בדציבלים', pad: sm ? [30, 8, 10, 22] : null }, C);
      for (z = -H; z < H; z += 2) { k = mode(level(z)); if (k >= 0) L.rect(ctx, P.X(z), P.Y(0) - (P.Y(0) - P.y0) * MODES[k][0] / 1700, P.X(z + 2) - P.X(z) + 0.7, (P.Y(0) - P.y0) * MODES[k][0] / 1700, MODES[k][2] + '88'); }
      MODES.forEach(function (q, i) { if (rate === 'one' && i) return; var y = P.Y(q[1] + SPARE); K.line(ctx, P.x0, y, P.x1, y, q[2], 1.2, [5, 4]); if (!sm) K.text(ctx, String(q[0]), P.x1 - 3, y - 7, q[2], K.NUMS, 'right'); });
      var pts = []; for (z = -H; z <= H; z += 6) pts.push([P.X(z), P.Y(level(z))]); L.curve(ctx, pts, C.text, 2.6); K.line(ctx, P.X(at), P.y0, P.X(at), P.y1, 'rgba(255,255,255,0.4)', 1); K.dot(ctx, P.X(at), P.Y(e), 6, C.you);
      var txt = 'במעבר: ' + K.fmt(sum / 1000, 0) + ' ג\'יגה-ביט'; if (sm) L.pill(ctx, txt, P.x0 + 6, P.y0 + 13, C.you, { align: 'left', h: 21 });
      else { var y0 = R.y + R.h * 0.7 + 22; L.rows(ctx, R.x + 30, y0, R.w - 62, [['הקצב עכשיו', m < 0 ? 'אין קשר' : N.rate(MODES[m][0] * 1e6), m < 0 ? C.d : MODES[m][2]], ['דקות של שידור', K.fmt(on / 60, 1), C.text], ['סך הכול במעבר', K.fmt(sum / 1000, 0) + ' ג\'יגה-ביט', C.you]], C, 27); }
      say('מעבר שמגיע עד ' + max + ' מעלות, קצב ' + (rate === 'one' ? 'קבוע' : 'משתנה') + ': <b>' + K.fmt(sum / 1000, 0) + ' ג\'יגה-ביט</b> ב-' + K.fmt(on / 60, 1) + ' דקות של שידור.');
    });
  });

  /* =====================================================================================
     3. Rain: drops of the size of the wave swallow it.
     ===================================================================================== */
  Campus.sim('t4-rain', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), R0 = 25, f = 8.2, t = 0;
    var s = api.slider({ label: 'גשם', min: 0, max: 100, step: 1, value: 25, digits: 0, unit: ' מ"מ בשעה', onInput: function (v) { R0 = v; } });
    var c = api.choice({ label: 'תדר', options: [{ value: '2.2', label: '2.2 ג\'יגה-הרץ' }, { value: '8.2', label: '8.2 ג\'יגה-הרץ' }, { value: '26', label: '26 ג\'יגה-הרץ' }], value: '8.2', onChange: function (v) { f = +v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: -78, pitch: 5, dist: 10.5, fov: 40, at: [1.5, 0, 2.1], upz: 1, min: 1, max: 40 });
    api.note('הלוויין 10 מעלות מעל האופק, והגובה של ענן הגשם כ-4 ק"מ. צלחת של 30 ס"מ בלוויין, 10 ואט, 400 מגה-ביט בשנייה. לפי מודל הגשם של איגוד הטלקומוניקציה הבין-לאומי. 25 מ"מ בשעה הוא גשם כבד.');
    api.onState(function (q) { if (q.R != null) { R0 = q.R; s.set(R0); } if (q.f) { f = q.f; c.set(String(f)); } });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.5), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), loss = N.rain(R0, 10, f), q = N.link({ p: 10, m: 0.3, el: 10, f: f, R: R0 }), k, wet = K.clamp(R0 / 60, 0, 1);
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        var hz = cam.at([600, 0, 0]), hy = hz ? hz[1] : A.y + A.h * 0.8, g = ctx.createLinearGradient(0, A.y, 0, hy); g.addColorStop(0, wet > 0.02 ? '#39434f' : '#335f9b'); g.addColorStop(1, wet > 0.02 ? '#77838f' : '#a9c8e6'); ctx.fillStyle = g; ctx.fillRect(A.x, A.y, A.w, A.h); ctx.fillStyle = '#2c3a2c'; ctx.fillRect(A.x, hy, A.w, A.h);
        S.draw(ctx, { cam: cam, items: [N.land(400, '#33442f')], sun: [-0.4, -0.6, 0.62], shine: 0.1, amb: 0.5 });
        var st = N.station(0, 22, 1.2), a = cam.at(st.focus), far = S.add(st.focus, st.dir, 9), side = [[-1, 1], [1, 1]].map(function (z) { return cam.at(S.add(far, [-st.dir[2], 0, st.dir[0]], z[0] * 0.75)); });
        var bright = K.clamp(1 - loss / 26, 0.05, 1); if (a && side[0] && side[1]) { ctx.save(); var gb = ctx.createLinearGradient(a[0], a[1], (side[0][0] + side[1][0]) / 2, (side[0][1] + side[1][1]) / 2); gb.addColorStop(0, 'rgba(255,236,170,' + 0.75 * bright + ')'); gb.addColorStop(0.45, 'rgba(255,236,170,' + 0.5 * Math.sqrt(bright) + ')'); gb.addColorStop(0.8, 'rgba(255,236,170,0.42)'); ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(side[0][0], side[0][1]); ctx.lineTo(side[1][0], side[1][1]); ctx.fill(); ctx.restore(); }
        if (R0 > 0) { ctx.save(); for (k = 0; k < 34; k++) { var X = A.x + L.rnd(k, 3) * A.w, Y = A.y + A.h * (0.02 + 0.13 * L.rnd(k, 4)), r = A.w * (0.09 + 0.09 * L.rnd(k, 5)), gg = ctx.createRadialGradient(X, Y, 0, X, Y, r); gg.addColorStop(0, 'rgba(' + (120 - 50 * wet) + ',' + (130 - 50 * wet) + ',' + (145 - 50 * wet) + ',0.55)'); gg.addColorStop(1, 'rgba(90,100,115,0)'); ctx.fillStyle = gg; ctx.fillRect(X - r, Y - r, 2 * r, 2 * r); } ctx.strokeStyle = 'rgba(215,228,245,' + (0.25 + 0.35 * wet) + ')'; ctx.lineWidth = 1 + wet * 0.6; ctx.beginPath(); var n = Math.round(30 + 330 * wet); for (k = 0; k < n; k++) { var x = A.x + L.rnd(k, 1) * (A.w + 40), u = (L.rnd(k, 2) + t * (1.1 + 0.5 * L.rnd(k, 6))) % 1, y = A.y + A.h * (0.1 + 0.9 * u); ctx.moveTo(x, y); ctx.lineTo(x - 4 - 3 * wet, y + 10 + 10 * wet); } ctx.stroke(); ctx.restore(); }
        S.draw(ctx, { cam: cam, items: st, sun: [-0.4, -0.6, 0.62], shine: 0.2, amb: 0.5, shadow: 0 });
        L.pill(ctx, !R0 ? 'שמיים יבשים' : loss < 0.05 ? 'הגשם כמעט לא מורגש' : 'מגיע פי ' + N.times(N.un(loss)) + ' פחות', A.x + A.w / 2, A.y + A.h - (sm ? 14 : 22), loss < 3 ? C.c : loss < 15 ? C.b : C.d, { 'in': A, font: K.LABEL, h: 25 });
      }); N.fade(ctx, A, sm ? 10 : 26);
      var P = L.graph(ctx, { x: R.x + 2, y: R.y + (sm ? 2 : 26), w: R.w - 12, h: R.h * (sm ? 1 : 0.62) - (sm ? 4 : 26) }, { x: [1, 40], y: [0, 60], xt: [2.2, 8.2, 20, 26, 40].filter(function (v) { return !sm || v !== 20; }), yt: [0, 20, 40, 60], fx: function (v) { return String(v); }, xn: sm ? null : 'תדר, בג\'יגה-הרץ', yn: sm ? null : 'דציבלים שהגשם לוקח', pad: sm ? [32, 8, 10, 22] : null }, C);
      if (R0 > 0) { var pts = L.trace(P, function (x) { var v = N.rain(R0, 10, x); return v > 60 ? null : v; }, 1, 40, 160); L.area(ctx, pts, P.Y(0), 'rgba(120,184,250,0.16)'); L.curve(ctx, pts, C.a, 2.6); } K.line(ctx, P.X(f), P.y0, P.X(f), P.y1, 'rgba(255,255,255,0.35)', 1, [4, 4]); K.dot(ctx, P.X(f), P.Y(Math.min(60, loss)), 6, C.you);
      if (sm) L.pill(ctx, q.over >= 0 ? 'מרווח ' + K.fmt(q.over, 1) : 'אין קשר', P.x0 + 6, P.y0 + 13, q.over >= 0 ? C.c : C.d, { align: 'left', h: 21 });
      else L.rows(ctx, R.x + 26, R.y + R.h * 0.62 + 34, R.w - 56, [['הגשם לוקח', K.fmt(loss, 1) + ' דציבלים', C.a], ['התחנה שומעת גם את הגשם', K.fmt(q.T, 0) + ' קלווין', C.b], ['המרווח שנשאר', q.over >= 0 ? K.fmt(q.over, 1) + ' דציבלים' : 'אין קשר', q.over >= 3 ? C.c : q.over >= 0 ? C.b : C.d]], C, 30);
      say((R0 ? 'גשם של ' + R0 + ' מ"מ בשעה לוקח <b>' + (loss < 0.1 ? 'פחות מעשירית הדציבל' : N.n(loss, 1) + ' דציבלים') + '</b> מגל של ' + f + ' ג\'יגה-הרץ. ' : 'בלי גשם. ') + (q.over >= 0 ? 'נשאר מרווח של <b>' + K.fmt(q.over, 1) + '</b>.' : '<b>הקשר נותק.</b>'));
    });
  });

  /* =====================================================================================
     4. How strong a transmitter? A map of power against rate, for the dish and for the day the dish is stuck.
     ===================================================================================== */
  Campus.sim('t4-cut', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), p = 30, b = 400, how = 'dish';
    var s = L.log(api, { label: 'הספק הרדיו', min: 1, max: 60, value: 30, format: function (v) { return N.n(v) + ' ואט'; }, onInput: function (v) { p = v; } });
    var q = L.log(api, { label: 'קצב', min: 25, max: 1000, value: 400, format: function (v) { return K.fmt(v, 0) + ' מגה-ביט בשנייה'; }, onInput: function (v) { b = v; } });
    var c = api.choice({ label: 'האנטנה', options: [{ value: 'dish', label: 'צלחת' }, { value: 'wide', label: 'רחבה (הצלחת תקועה)' }], value: 'dish', onChange: function (v) { how = v; } });
    var say = L.say(api), grip = { x: 0, y: 0 }, P = null; api.note('הלוויין 10 מעלות מעל האופק, המקום הכי רחוק במעבר, בלי גשם. החשמל: 20 ואט קבועים ועוד 4.33 ואט לכל ואט של רדיו.');
    api.onState(function (o) { if (o.p) { p = o.p; s.set(p); } if (o.b) { b = o.b; q.set(b); } if (o.how) { how = o.how; c.set(how); } });
    api.grab(cv, [{ at: function () { return [grip.x, grip.y]; }, set: function (x, y) { if (!P) return; function two(v) { var m = Math.pow(10, Math.floor(Math.log(v) / Math.LN10 + 1e-9) - 1); return Math.round(v / m) * m; } p = two(P.XI(x)); b = two(P.YI(y)); s.set(p); q.set(b); }, r: 26 }], { hint: 'גררו את הנקודה' });
    function over(pw, br) { return N.link(Object.assign({ p: pw, el: 10, b: br * 1e6 }, anti(how))).over; }
    api.onDraw(function () {
      var ctx = cv.ctx, low = cv.low, G = L.split(cv, low ? 0.55 : 0.62, 0.7), A = G[0], R = G[1], sm = L.small(cv), k, i;
      ctx.clearRect(0, 0, cv.w, cv.h);
      P = L.graph(ctx, { x: A.x, y: A.y + (sm ? 0 : 26), w: A.w - 4, h: A.h - (sm ? 2 : 34) }, { x: [1, 60], y: [25, 1000], xlog: 1, ylog: 1, xt: [1, 2, 5, 10, 30, 60], yt: [50, 100, 200, 400, 1000], xn: sm ? null : 'הספק הרדיו, בוואט', yn: sm ? null : 'קצב, במגה-ביט בשנייה', pad: sm ? [40, 8, 10, 22] : null }, C);
      var nx = 48, ny = 32, base = over(1, 1), bw = (P.x1 - P.x0) / nx, bh = (P.y1 - P.y0) / ny; for (i = 0; i < nx; i++) for (k = 0; k < ny; k++) { var x = P.x0 + (i + 0.5) * bw, y = P.y0 + (k + 0.5) * bh, m = base + N.db(P.XI(x)) - N.db(P.YI(y)); L.rect(ctx, Math.round(P.x0 + i * bw), Math.round(P.y0 + k * bh), Math.round(P.x0 + (i + 1) * bw) - Math.round(P.x0 + i * bw), Math.round(P.y0 + (k + 1) * bh) - Math.round(P.y0 + k * bh), m < 0 ? 'rgba(255,100,130,0.36)' : m < 3 ? 'rgba(255,190,90,0.42)' : 'rgba(' + Math.round(70 + 30 * Math.max(0, 1 - m / 20)) + ',' + Math.round(200 - 60 * Math.min(1, m / 28)) + ',' + Math.round(150 + 60 * Math.min(1, m / 28)) + ',' + (0.42 - 0.2 * Math.min(1, m / 28)) + ')'); }
      N.clip(ctx, { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 }, function () { [[0, C.d, 'אין מרווח'], [3, C.you, '3 דציבלים'], [10, C.c, '10 דציבלים'], [20, C.a, '20 דציבלים']].forEach(function (z) { function yb(pw) { return base + N.db(pw) - z[0]; } var e0 = N.un(yb(1)), e1 = N.un(yb(60)), y0 = P.y1 - Math.log(e0 / 25) / Math.log(40) * (P.y1 - P.y0), y1 = P.y1 - Math.log(e1 / 25) / Math.log(40) * (P.y1 - P.y0); K.line(ctx, P.x0, y0, P.x1, y1, z[1], z[0] ? 1.4 : 2.4, z[0] ? [6, 5] : null); var u = K.clamp((P.y1 - 24 - y0) / (y1 - y0), 0.12, 0.8), lx = P.x0 + (P.x1 - P.x0) * u, ly = y0 + (y1 - y0) * u; if (ly > P.y0 + 8 && ly < P.y1 - 8) L.pill(ctx, z[2], lx, ly, z[1], { h: 18, 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } }); }); });
      var m = over(p, b), X = P.X(p), Y = P.Y(b); grip.x = X; grip.y = Y; K.ring(ctx, X, Y, 12, '#fff', 2.5); K.dot(ctx, X, Y, 7, C.you);
      var el = N.watts(p), per = b * 576 / 1000, w = R.w - (sm ? 24 : 40), x0 = R.x + (sm ? 12 : 18), y0 = R.y + (low ? 18 : sm ? 14 : 44), col = m >= 3 ? C.c : m >= 0 ? C.b : C.d;
      if (sm && !low) L.rows(ctx, x0, y0, w, [['מרווח', m >= 0 ? K.fmt(m, 1) + ' דציבלים' : 'אין קשר', col], ['חשמל בזמן שידור', K.fmt(el, 0) + ' ואט', C.you]], C, 24);
      else { L.rows(ctx, x0, y0, w, [['מרווח', m >= 0 ? K.fmt(m, 1) + ' דציבלים' : 'אין קשר', col]], C); L.meter(ctx, x0, y0 + 42, w, 'חשמל בזמן שידור', K.fmt(el, 0) + ' ואט', el / 280, C.you, C); L.meter(ctx, x0, y0 + 90, w, 'מתוכו נשאר חום', K.fmt(el - p, 0) + ' ואט', (el - p) / 280, C.b, C); L.meter(ctx, x0, y0 + 138, w, 'במעבר של 9.6 דקות', K.fmt(per, 0) + ' ג\'יגה-ביט', per / 576, per >= 229 ? C.c : C.d, C, 230 / 576); K.text(ctx, 'הסימון: 230, מה שצריך בכל הקפה', x0 + w, y0 + 176, C.muted, K.SMALL, 'right', true); }
      say((how === 'dish' ? 'עם הצלחת' : 'עם האנטנה הרחבה') + ', ' + N.n(p) + ' ואט ו-' + K.fmt(b, 0) + ' מגה-ביט בשנייה: ' + (m >= 0 ? 'מרווח של <b>' + K.fmt(m, 1) + ' דציבלים</b>' : '<b>אין קשר</b>') + ', ו-<b>' + K.fmt(el, 0) + ' ואט</b> של חשמל.');
    });
  });
})();
