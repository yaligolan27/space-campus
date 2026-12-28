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
      N.keep(ctx, 'sat', { x: 0, y: 0, w: bw, h: top }, [how], function (p) { S.draw(p, { cam: ca, items: S.sat({ wing: 20, dish: [0, 78], hide: how === 'wide' ? { dish: 1 } : null }), sun: [0.35, 0.55, 0.3], shine: 0.5, amb: 0.35 }); }); N.keep(ctx, 'station', { x: W - bw, y: 0, w: bw, h: top }, [Math.min(el, 40)], function (p) { S.draw(p, { cam: cb, items: st, sun: [-0.4, -0.7, 0.6], shine: 0.2, amb: 0.5 }); });
      /* the ledger */
      var P = L.graph(ctx, { x: 0, y: top + (sm ? 2 : 8), w: W, h: cv.h - top - (sm ? 2 : 8) }, { x: [0, 1], y: [-178, 45], yt: [0, -50, -100, -150], fy: function (v) { return { 0: '1 W', '-50': '10 µW', '-100': '0.1 nW', '-150': '1 fW' }[v]; }, pad: [sm ? 50 : 62, 8, 8, sm ? 34 : 44] }, C);
      var n = 7.6, cw = (P.x1 - P.x0) / n, tight = sm || cw < 80, steps = [['משדר', q.p, 0], ['אנטנה', q.g, 1], ['המרחק', -q.path, 2], ['גשם', -q.rain, 3], [tight ? 'הפסדים' : 'הפסדים קטנים', -q.small, 4], [tight ? 'תחנה' : 'צלחת התחנה', q.G, 5]], lv = 0, nb = q.n0 + N.db(400e6), need = nb + N.NEED;
      steps.forEach(function (e, i) { var a = lv, b = lv + e[1], X = P.x0 + cw * (i + 0.14), wd = cw * 0.72, ya = P.Y(a), yb = P.Y(b), col = i === 0 ? C.you : e[1] >= 0 ? C.c : C.d; if (Math.abs(e[1]) > 0.05) L.round(ctx, X, Math.min(ya, yb), wd, Math.max(3, Math.abs(yb - ya)), 3, col); K.line(ctx, X + wd, yb, X + cw + (cw - wd) / 2, yb, 'rgba(255,255,255,0.55)', 1.2); K.text(ctx, e[0], X + wd / 2, P.y1 + 13, C.muted, K.SMALL, 'center', true); var tx = (e[1] >= 0 ? '+' : '\u2212') + K.fmt(Math.abs(e[1]), Math.abs(e[1]) < 20 && !sm ? 1 : 0); K.text(ctx, Math.abs(e[1]) < 0.05 ? '0' : tx, X + wd / 2, P.y1 + (sm ? 26 : 31), col, K.NUMS); lv = b; });
      var X0 = P.x0 + cw * 6.05, X1 = P.x1, yn = P.Y(nb), yl = P.Y(q.got), yd = P.Y(need), ok = q.over >= 0; L.rect(ctx, X0, yn, X1 - X0, P.y1 - yn, 'rgba(255,120,140,0.24)'); for (k = 0; k < 90; k++) K.dot(ctx, X0 + L.rnd(k, Math.floor(t * 12)) * (X1 - X0), yn + Math.pow(L.rnd(k, 7 + Math.floor(t * 12)), 2) * (P.y1 - yn), 1, 'rgba(255,170,185,0.8)');
      K.line(ctx, X0, yd, X1, yd, C.d, 1.5, [5, 4]); K.line(ctx, X0 - cw * 0.2, yl, X1, yl, C.you, 3); var xm = X1 - 12; if (Math.abs(yl - yd) > 5) K.line(ctx, xm, yl, xm, yd, ok ? C.c : C.d, 4); K.text(ctx, 'רעש', (X0 + X1) / 2, Math.min(P.y1 - 9, yn + 14), '#ffc2cc', K.SMALL, 'center', true);
      L.pill(ctx, (ok ? 'מרווח ' : 'חסרים ') + K.fmt(Math.abs(q.over), Math.abs(q.over) < 10 ? 1 : 0) + ' דציבלים', X1 - 4, Math.min(yl, yd) - 16, ok ? (q.over < 3 ? C.b : C.c) : C.d, { align: 'right', font: K.LABEL, h: 25, 'in': { x: 0, y: top, w: W, h: cv.h - top } });
      say('מגיעים ' + tiny(q.got) + '. האות ' + K.fmt(Math.abs(q.bit), 1) + ' דציבלים ' + (q.bit < 0 ? '<b>מתחת</b> לרעש לכל ביט, וצריך ' + K.fmt(N.NEED, 1) + ' מעליו. ' : 'מעל הרעש לכל ביט, וצריך ' + K.fmt(N.NEED, 1) + '. ') + (ok ? 'המרווח: <b>' + K.fmt(q.over, 1) + ' דציבלים</b>.' : 'חסרים <b>' + K.fmt(-q.over, 1) + ' דציבלים</b>, אין קשר.'));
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
    var say = L.say(api), view = N.site(api, cv, { yaw: -76, pitch: -5, dist: 14, fov: 42, at: [0, 0, 3.2], upz: 1, min: -7, max: 34 });
    api.note('משדר של 10 ואט, 229 מיליון סמלים בשנייה, ומעל כל סף נשארים 3 דציבלים של רזרבה. הקשר נחשב מעל 10 מעלות.');
    api.onState(function (q) { run = false; if (q.max) { max = q.max; s.set(max); } if (q.rate) { rate = q.rate; r.set(rate); } if (q.how) { how = q.how; c.set(how); } if (q.at != null) at = q.at; });
    api.keeps(function () { return [at, run]; }, function (v) { at = v[0]; run = v[1]; });
    L.alive(api, function (dt) { if (!run) return false; at += dt * 75; if (at > N.half(max, 10)) { at = N.half(max, 10); run = false; } });
    function level(z) { var q = N.pass(max, z); return N.link(Object.assign({ p: 10, el: q.el, d: q.d }, anti(how))).c - N.db(SYM); }
    function mode(e) { var m = -1, k; for (k = 0; k < (rate === 'one' ? 1 : 4); k++) if (e >= MODES[k][1] + SPARE) m = k; return m; }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.44, 0.46), A = G[0], R = G[1], sm = L.small(cv), cam = view(A, { fov: A.h > A.w ? 66 : Math.max(42, 2 * Math.atan(0.65 * A.h / A.w) / D) }), H = N.half(max, 10), z, k, sum = 0, on = 0; at = K.clamp(at, -H, H);
      for (z = -H; z < H; z += 2) { k = mode(level(z)); if (k >= 0) { sum += MODES[k][0] * 2; on += 2; } }
      ctx.clearRect(0, 0, cv.w, cv.h); var now = N.pass(max, at), e = level(at), m = mode(e);
      N.clip(ctx, A, function () {
        N.stand(ctx, A, cam, N.station(now.az, now.el, 1.15), api, { pad: 1.7 });
        var RR = 7.6, last = null; for (z = -H; z <= H; z += 8) { var q = N.pass(max, z), p3 = cam.at(S.scale(q.p, RR)), mm = mode(level(z)); if (last && p3) K.line(ctx, last[0], last[1], p3[0], p3[1], mm < 0 ? 'rgba(255,130,150,0.55)' : MODES[mm][2], mm < 0 ? 2 : 4); last = p3; }
        var a = cam.at([0, 0, 1.5]), b = cam.at(S.scale(now.p, RR)); if (a && b) { K.line(ctx, a[0], a[1], b[0], b[1], m < 0 ? 'rgba(255,130,150,0.6)' : MODES[m][2], 1.6, [5, 5]); S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 58 }), S.scale(now.p, RR), S.mul(S.turn([0, 0, 1], 62), S.turn([1, 0, 0], 180)), sm ? 0.6 : 0.52), sun: [-0.4, -0.6, 0.62], shine: 0.4, amb: 0.45, shadow: 0 }); }
      }); N.fade(ctx, A, sm ? 12 : 30);
      var P = L.graph(ctx, { x: R.x, y: R.y + (sm ? 2 : 24), w: R.w - 6, h: R.h * (sm ? 1 : 0.7) - (sm ? 4 : 24) }, { x: [-300, 300], y: [0, 40], xt: sm ? [-240, 0, 240] : [-240, -120, 0, 120, 240], yt: [0, 10, 20, 30], xn: sm ? null : 'שניות מהרגע הגבוה ביותר', xu: 'שניות', yn: 'האות מעל הרעש לכל סמל, בדציבלים', pad: sm ? [30, 26, 10, 22] : null }, C);
      for (z = -H; z < H; z += 2) { k = mode(level(z)); if (k >= 0) L.rect(ctx, P.X(z), P.Y(0) - (P.Y(0) - P.y0) * MODES[k][0] / 1700, P.X(z + 2) - P.X(z) + 0.7, (P.Y(0) - P.y0) * MODES[k][0] / 1700, MODES[k][2] + '88'); }
      MODES.forEach(function (q, i) { if (rate === 'one' && i) return; var y = P.Y(q[1] + SPARE); K.line(ctx, P.x0, y, P.x1, y, q[2], 1.2, [5, 4]); if (!sm) K.text(ctx, String(q[0]), P.x1 - 3, y - 7, q[2], K.NUMS, 'right'); });
      var pts = []; for (z = -H; z <= H; z += 6) pts.push([P.X(z), P.Y(level(z))]); L.curve(ctx, pts, C.text, 2.6); K.line(ctx, P.X(at), P.y0, P.X(at), P.y1, 'rgba(255,255,255,0.4)', 1); K.dot(ctx, P.X(at), P.Y(e), 6, C.you);
      var txt = 'במעבר: ' + K.fmt(sum / 1000, 0) + ' ג\'יגה-ביט'; if (sm) L.pill(ctx, txt, (P.x0 + P.x1) / 2, P.y1 - 15, C.you, { h: 21 });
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
    var say = L.say(api), view = N.site(api, cv, { yaw: -76, pitch: -5, dist: 10.5, fov: 42, at: [1.5, 0, 2.9], upz: 1, min: -7, max: 34 });
    api.note('הלוויין 10 מעלות מעל האופק, והגובה של ענן הגשם כ-4 ק"מ. צלחת של 30 ס"מ בלוויין, 10 ואט, 400 מגה-ביט בשנייה. לפי מודל הגשם של איגוד הטלקומוניקציה הבין-לאומי. 25 מ"מ בשעה הוא גשם כבד.');
    api.onState(function (q) { if (q.R != null) { R0 = q.R; s.set(R0); } if (q.f) { f = q.f; c.set(String(f)); } });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.5), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), loss = N.rain(R0, 10, f), q = N.link({ p: 10, m: 0.3, el: 10, f: f, R: R0 }), k, wet = K.clamp(R0 / 60, 0, 1);
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        /* the same place, dry and under clouds; the first rain covers the sky little by little */
        var st = N.station(0, 22, 1.2), cl = K.clamp(R0 / 8, 0, 1); if (cl < 1) N.stand(ctx, A, cam, st, api, { day: true }); if (cl) { ctx.save(); ctx.globalAlpha = cl; N.stand(ctx, A, cam, st, api, { rain: true }); ctx.restore(); }
        var a = cam.at(st.focus), far = S.add(st.focus, st.dir, 9), side = [[-1, 1], [1, 1]].map(function (z) { return cam.at(S.add(far, [-st.dir[2], 0, st.dir[0]], z[0] * 0.75)); });
        var bright = K.clamp(1 - loss / 26, 0.05, 1); if (a && side[0] && side[1]) { ctx.save(); var gb = ctx.createLinearGradient(a[0], a[1], (side[0][0] + side[1][0]) / 2, (side[0][1] + side[1][1]) / 2); gb.addColorStop(0, 'rgba(255,236,170,' + 0.75 * bright + ')'); gb.addColorStop(0.45, 'rgba(255,236,170,' + 0.5 * Math.sqrt(bright) + ')'); gb.addColorStop(0.8, 'rgba(255,236,170,0.42)'); ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(side[0][0], side[0][1]); ctx.lineTo(side[1][0], side[1][1]); ctx.fill(); ctx.restore(); }
        if (R0 > 0) { ctx.save(); ctx.fillStyle = 'rgba(150,160,172,' + 0.42 * wet + ')'; ctx.fillRect(A.x, A.y, A.w, A.h); /* three curtains of drops: the far ones are short, slow and faint */
          [[0.55, 7, 0.9, 0.24, 1.5], [0.3, 14, 1.1, 0.34, 2.1], [0.12, 26, 1.5, 0.42, 3]].forEach(function (z, j) { var n = Math.round((24 + 420 * wet) * z[0]), l = z[1] * (0.75 + 0.5 * wet) * (sm ? 0.75 : 1); ctx.strokeStyle = 'rgba(222,232,246,' + z[3] * (0.7 + 0.5 * wet) + ')'; ctx.lineWidth = z[2]; ctx.beginPath(); for (k = 0; k < n; k++) { var x = A.x + L.rnd(k, 1 + j * 9) * (A.w + 40), y = A.y - l + (A.h + 2 * l) * ((L.rnd(k, 2 + j * 9) + t * z[4] * (0.55 + 0.1 * L.rnd(k, 6))) % 1); ctx.moveTo(x, y); ctx.lineTo(x - l * 0.26, y + l); } ctx.stroke(); }); ctx.restore(); }
        L.pill(ctx, !R0 ? 'שמיים יבשים' : loss < 0.05 ? 'הגשם כמעט לא מורגש' : 'מגיע פי ' + N.times(N.un(loss)) + ' פחות', sm ? A.x + 10 : A.x + A.w / 2, sm ? A.y + 18 : A.y + A.h - 22, loss < 3 ? C.c : loss < 15 ? C.b : C.d, { 'in': A, font: K.LABEL, h: 25, align: sm ? 'left' : 'center' });
      }); N.fade(ctx, A, sm ? 10 : 26);
      var P = L.graph(ctx, { x: R.x + 2, y: R.y + (sm ? 2 : 26), w: R.w - 12, h: R.h * (sm ? 1 : 0.62) - (sm ? 4 : 26) }, { x: [1, 40], y: [0, 60], xt: [2.2, 8.2, 20, 26, 40].filter(function (v) { return !sm || v !== 20; }), yt: [0, 20, 40, 60], fx: function (v) { return String(v); }, xn: sm ? null : 'תדר, בג\'יגה-הרץ', xu: 'ג\'יגה-הרץ', yn: 'דציבלים שהגשם לוקח', pad: sm ? [32, 26, 10, 22] : null }, C);
      if (R0 > 0) { var pts = L.trace(P, function (x) { var v = N.rain(R0, 10, x); return v > 60 ? null : v; }, 1, 40, 160); L.area(ctx, pts, P.Y(0), 'rgba(120,184,250,0.16)'); L.curve(ctx, pts, C.a, 2.6); } K.line(ctx, P.X(f), P.y0, P.X(f), P.y1, 'rgba(255,255,255,0.35)', 1, [4, 4]); K.dot(ctx, P.X(f), P.Y(Math.min(60, loss)), 6, C.you);
      if (sm) L.pill(ctx, q.over >= 0 ? 'מרווח ' + K.fmt(q.over, 1) : 'אין קשר', P.x0 + 6, P.y0 + 13, q.over >= 0 ? C.c : C.d, { align: 'left', h: 21 });
      else L.rows(ctx, R.x + 26, R.y + R.h * 0.62 + 34, R.w - 56, [['הגשם לוקח', K.fmt(loss, 1) + ' דציבלים', C.a], ['התחנה שומעת גם את הגשם', K.fmt(q.T, 0) + ' קלווין', C.b], ['המרווח שנשאר', q.over >= 0 ? K.fmt(q.over, 1) + ' דציבלים' : 'אין קשר', q.over >= 3 ? C.c : q.over >= 0 ? C.b : C.d]], C, 30);
      say((R0 ? 'גשם של ' + R0 + ' מ"מ בשעה לוקח <b>' + (loss < 0.1 ? 'פחות מעשירית הדציבל' : N.n(loss, 1) + ' דציבלים') + '</b> מגל של ' + f + ' ג\'יגה-הרץ. ' : 'בלי גשם. ') + (q.over >= 0 ? 'נשאר מרווח של <b>' + N.n(q.over, 1) + ' דציבלים</b>.' : '<b>הקשר נותק.</b>'));
    });
  });

  /* =====================================================================================
     4. How strong a transmitter? Our satellite sends the pictures of one orbit to a station at the edge of its sight. Eight real strips of the
     ground: those that come down in one pass are in colour, the others stay in space, and a mark says how far the power reaches.
     ===================================================================================== */
  Campus.sim('t4-cut', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), p = 30, b = 400, how = 'dish', t = 0, ONE = 50, MANY = 8, GUESS = 150;      /* one of the eight pictures needs 50 megabits a second through the whole pass */
    var s = L.log(api, { label: 'הספק הרדיו', min: 1, max: 60, value: 30, format: function (v) { return N.n(v) + ' ואט'; }, onInput: function (v) { p = v; } });
    var q = L.log(api, { label: 'קצב', min: 25, max: 1000, value: 400, format: function (v) { return K.fmt(v, 0) + ' מגה-ביט בשנייה'; }, onInput: function (v) { b = v; } });
    var c = api.choice({ label: 'האנטנה', options: [{ value: 'dish', label: 'צלחת' }, { value: 'wide', label: 'רחבה (הצלחת תקועה)' }], value: 'dish', onChange: function (v) { how = v; } });
    var say = L.say(api); api.note('הלוויין 10 מעלות מעל האופק של התחנה, המקום הרחוק ביותר במעבר, בלי גשם. מעבר אחד נמשך 9.6 דקות. החשמל: 20 ואט קבועים ועוד 4.33 ואט לכל ואט של רדיו. הרצועות הן צילומים אמיתיים של Landsat ו-Sentinel-2, כל אחת מיום אחר, ממקומות ליד המסלול שלנו.');
    api.onState(function (o) { if (o.p) { p = o.p; s.set(p); } if (o.b) { b = o.b; q.set(b); } if (o.how) { how = o.how; c.set(how); } });
    L.alive(api, function (dt) { t += dt; }); S.onPhotos(function () { api.redraw(); });
    function over(pw, br) { return N.link(Object.assign({ p: pw, el: 10, b: br * 1e6 }, anti(how))).over; }

    /* where everything stands: the satellite, the eight strips and the bar of electricity */
    function box() {
      var w = cv.w, h = cv.h, side = cv.low || (h < 480 && w / h > 1.55), m = side ? 16 : 22, y = cv.low ? 8 : 0;
      if (side) { var x = w * 0.47 + m, two = w - x - 22 < 236;      /* in a narrow place the two names over the strips stand one under the other */
        y += two ? 46 : 34; return { A: { x: 0, y: 0, w: w * 0.47, h: h }, B: { x: x, y: y, w: w - x - 22, h: h - y - 72 }, side: true, two: two }; }
      var top = Math.round(h * 0.5); return { A: { x: 0, y: 0, w: w, h: top }, B: { x: m, y: top + 32, w: w - 2 * m, h: h - top - 32 - 66 }, side: false };
    }
    function step(B) { var g = B.w > 500 ? 5 : 3; return [(B.w + g) / MANY, (B.w + g) / MANY - g]; }
    function X(B, v) { var a = step(B), u = Math.min(v, ONE * MANY) / ONE, k = Math.min(MANY - 1, Math.floor(u)); return B.x + k * a[0] + (u - k) * a[1]; }
    function back(B, x) { var a = step(B), k = K.clamp(Math.floor((x - B.x) / a[0]), 0, MANY - 1); return (k + K.clamp((x - B.x - k * a[0]) / a[1], 0, 1)) * ONE; }
    var grab = api.grab(cv, [{ r: 26, at: function () { var B = box().B; return [X(B, b), B.y + B.h / 2]; }, set: function (x) { var v = Math.max(25, back(box().B, x)), m = Math.pow(10, Math.floor(Math.log(v) / Math.LN10 + 1e-9) - 1); b = Math.round(v / m) * m; q.set(b); } }], { hint: 'גררו: כמה צילומים יורדים' });

    /* the station is ahead and to the right, on the edge of what the satellite sees: 10 degrees there are 62.5 degrees from straight down here */
    var DISH = [0.33, -0.3, 0.86], SUN = S.unit([0.62, -0.42, -0.66]), WAY = 163, TILT = 62.5, TO = toward(TILT, WAY);
    function toward(a, z) { return [Math.sin(a * D) * Math.cos(z * D), Math.sin(a * D) * Math.sin(z * D), Math.cos(a * D)]; }
    function cam(A) {      /* the satellite at one side, the station at the other */
      var tall = A.w / A.h < 1.2, f = WAY - (tall ? 13 : 34), side = [-Math.sin(f * D), Math.cos(f * D), 0]; return S.orbitCam({ x: A.x, y: A.y, w: A.w, h: A.h, yaw: f - 180, pitch: 8, dist: tall ? 7 : 4.6, at: S.add([0, 0, 0.1], side, tall ? 0.7 : 0.8 * A.w / A.h - 0.3), fov: 50, near: 0.2, far: 900, shift: [0, tall ? -0.1 : -0.21] });
    }
    api.onDraw(function () {
      var ctx = cv.ctx, G = box(), A = G.A, B = G.B, k = cam(A), im = S.shot('orbit-strips', function () { api.redraw(); }), m = over(p, b), ok = m >= 0, col = m >= N.SMALL ? C.c : ok ? C.b : C.d, sm = A.w < 300, i, u;
      ctx.clearRect(0, 0, cv.w, cv.h); if ((S.hasGL() && !S.ready) || !im) ctx.canvas.waits = true;
      L.keep(ctx, 'earth', A, [S.ready].concat(k.VP), function (x) { L.rect(x, A.x, A.y, A.w, A.h, '#04070d'); S.stars(x, k, { a: 0.75 }); S.draw(x, { cam: Object.assign({}, k, { o: Object.assign({}, k.o, { near: 1 }) }), items: S.move([S.earthUnder(21, 61, 197, 700)], k.eye), sun: SUN, shadow: 0, amb: 0.06, cover: 0.7 }); }, 'map');
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      /* the beam: with the dish all of it goes to a small place around the station, with the wide antenna it goes to the whole Earth */
      var a = k.at(DISH), e = k.at(S.add(k.eye, TO, 800)), power = 0.4 + 0.6 * Math.log(p) / Math.log(60), ring = [], U = S.unit(S.cross(TO, [0, 0, 1])), W = S.cross(TO, U);
      if (how === 'dish') { for (i = 0; i < 36; i++) ring.push(k.at(S.add(k.eye, S.add(TO, S.add(S.scale(U, Math.cos(i * 10 * D)), W, Math.sin(i * 10 * D)), Math.tan(N.beam(0.3) / 2 * D)), 800))); N.cone(ctx, a, ring, '120,200,255', 1.6 * power); }
      else { var g = ctx.createRadialGradient(a[0], a[1], 4, a[0], a[1], Math.hypot(A.w, A.h) * 0.8); g.addColorStop(0, 'rgba(255,196,110,' + 0.9 * power + ')'); g.addColorStop(0.35, 'rgba(255,196,110,' + 0.34 * power + ')'); g.addColorStop(1, 'rgba(255,196,110,' + 0.1 * power + ')'); ctx.fillStyle = g; ctx.beginPath(); for (i = -72; i <= 72; i += 4) { var h = k.at(S.add(k.eye, toward(66, WAY - 20 + i), 800)); if (h) ctx.lineTo(h[0], h[1]); } ctx.lineTo(A.x + A.w + 40, A.y + A.h + 40); ctx.lineTo(A.x - 40, A.y + A.h + 40); ctx.fill(); }
      ctx.restore();
      L.keep(ctx, 'sat', A, [S.ready, how].concat(k.VP), function (x) { S.draw(x, { cam: k, items: S.sat({ wing: -43, dish: how === 'dish' ? [WAY, TILT] : [WAY + 150, 70] }), sun: SUN, shine: 0.5, amb: 0.24, shadow: 2.4 }); });
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      /* the pictures on their way */
      var share = Math.min(MANY, b / ONE), n = K.clamp(Math.round(1 + b / 110), 1, 5), v = 0.1 + 0.1 * Math.min(1, b / 400);
      if (im) for (i = n - 1; i >= 0; i--) {
        var f = (t * v + (i + 0.5) / n) % 1, at = S.add(DISH, TO, 0.5 * Math.pow(90, f)), z = k.at(at), w = k.px(at, 0.46), l = w * 2.3, pic = (Math.floor(t * v + (i + 0.5) / n) * n + n - 1 - i) % Math.max(1, Math.ceil(share)); if (!z || w < 1) continue;
        ctx.globalAlpha = Math.min(1, f * 8, ok ? (1 - f) * 6 : Math.max(0, 1 - f * 1.5)); ctx.drawImage(im, pic * im.width / MANY, im.height * 0.1, im.width / MANY, im.height * 0.8, z[0] - w / 2, z[1] - l / 2, w, l);
      }
      ctx.globalAlpha = 1;
      if (e) { K.ring(ctx, e[0], e[1], 8, col, 2.2); K.dot(ctx, e[0], e[1], 3.4, col); }
      ctx.restore(); L.fade(ctx, A, A.w > 500 ? 60 : 0, A.w > 500 ? 16 : 0);
      if (e) L.pill(ctx, ok ? 'מרווח ' + K.fmt(m, 1) + (sm ? '' : ' דציבלים') : 'אין קשר', e[0], e[1] + (e[1] + 40 < A.y + A.h ? 25 : -25), col, { 'in': A, font: K.LABEL, h: 25 });

      /* the eight strips */
      var T = step(B), edge = X(B, b), far = N.un(over(p, 1) - N.SMALL), lit = ok ? edge : B.x, r = Math.min(8, T[1] * 0.14); S.onBox(ctx, B.x, B.y, B.w, B.h);
      for (i = 0; i < MANY; i++) {
        var x0 = B.x + i * T[0], sw = im ? im.width / MANY : 0, sh = im ? Math.min(im.height, sw * B.h / T[1]) : 0, cut = im ? Math.min(1, im.height / (sw * B.h / T[1])) : 1; ctx.save(); L.round(ctx, x0, B.y, T[1], B.h, r, '#0a0f1a'); ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0, B.y, T[1], B.h, r); else ctx.rect(x0, B.y, T[1], B.h); ctx.clip();
        if (im) { ctx.globalAlpha = 0.2; ctx.drawImage(im, sw * i + sw * (1 - cut) / 2, (im.height - sh) / 2, sw * cut, sh, x0, B.y, T[1], B.h); u = K.clamp((lit - x0) / T[1], 0, 1); if (u > 0) { ctx.globalAlpha = 1; ctx.beginPath(); ctx.rect(x0, B.y, T[1] * u, B.h); ctx.clip(); ctx.drawImage(im, sw * i + sw * (1 - cut) / 2, (im.height - sh) / 2, sw * cut, sh, x0, B.y, T[1], B.h); } }
        ctx.restore();
      }
      var down = ok ? share : 0; K.text(ctx, 'הצילומים של הקפה אחת', B.x + B.w, B.y - (G.two ? 32 : 15), C.muted, K.SMALL, 'right', true);
      K.text(ctx, !ok ? 'לא יורד כלום' : m < N.SMALL ? 'יורדים בקושי' : down < 0.95 ? 'יורד חצי צילום' : down >= MANY ? 'יורדים כולם' : (Math.abs(down - 1) < 0.06 ? 'יורד ' : 'יורדים ') + K.fmt(down, Math.abs(down - Math.round(down)) < 0.06 ? 0 : 1) + ' מתוך 8', G.two ? B.x + B.w : B.x, B.y - 15, col, K.LABEL, G.two ? 'right' : 'left', true);
      var fx = X(B, Math.min(far, ONE * MANY)), from = far < ONE * MANY && fx > lit && B.x + B.w - fx > fx - lit ? fx : lit, to = far < ONE * MANY && fx > lit && from === lit ? fx : B.x + B.w; if (to - from > L.wide(ctx, 'נשארים בחלל', K.SMALL) + 26) L.pill(ctx, 'נשארים בחלל', (from + to) / 2 + (ok ? 3 : 0), B.y + 15, '#dfe6f2', { h: 20 });
      if (far < ONE * MANY) {      /* its words stand at the side that has room for them, never on the line of the rate */
        var need = L.wide(ctx, 'גבול ההספק', K.SMALL) + 24, room = (edge > fx ? edge - 6 : B.x + B.w + 14) - fx >= need ? 1 : fx - (edge < fx ? edge + 6 : B.x) >= need ? -1 : 0; K.line(ctx, fx, B.y - 4, fx, B.y + B.h + 4, C.d, 2.5, [5, 4]);
        if (room) L.pill(ctx, 'גבול ההספק', fx + 7 * room, B.y + B.h - 15, C.d, { align: room > 0 ? 'left' : 'right', h: 20 });
      }
      K.line(ctx, edge, B.y - 5, edge, B.y + B.h + 5, C.you, 2.5); K.dot(ctx, edge, B.y + B.h / 2, 7, C.you); grab.paint(ctx, C.you);

      /* the electricity: what leaves as radio, and what stays in the satellite as heat */
      var el = N.watts(p), y = B.y + B.h + 28, MOST = 280, bw = B.w * el / MOST, rw = B.w * p / MOST, gx = B.x + B.w * (1 - GUESS / MOST);
      K.text(ctx, 'חשמל בזמן שידור', B.x + B.w, y, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(el, 0) + ' ואט', B.x, y, C.you, K.LABEL, 'left', true);
      L.round(ctx, B.x, y + 12, B.w, 8, 4, 'rgba(255,255,255,0.1)'); L.round(ctx, B.x + B.w - bw, y + 12, bw, 8, 4, C.b); L.round(ctx, B.x + B.w - Math.max(4, rw), y + 12, Math.max(4, rw), 8, 4, C.you); if (B.w > 330) K.line(ctx, gx, y + 8, gx, y + 24, C.text, 2);
      K.text(ctx, N.n(p) + (N.n(p) === '1' ? ' יוצא' : ' יוצאים') + ' כרדיו, ' + K.fmt(el - p, 0) + ' נשארים כחום', B.x + B.w, y + 32, C.muted, K.SMALL, 'right', true); if (B.w > 330) K.text(ctx, 'הניחוש מפרק 3: 150', gx + 4, y + 32, C.muted, K.SMALL, 'right', true);
      say((how === 'dish' ? 'עם הצלחת' : 'עם האנטנה הרחבה') + ', ' + N.n(p) + ' ואט ו-' + K.fmt(b, 0) + ' מגה-ביט בשנייה: ' + (ok ? 'מרווח של <b>' + K.fmt(m, 1) + ' דציבלים</b>' : '<b>אין קשר</b>') + ', ו-<b>' + K.fmt(el, 0) + ' ואט</b> של חשמל.');
    });
  });
})();
