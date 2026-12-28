/* Space engineering, chapter 5, topic 5: the heat balance of "our satellite". The area of the radiator, a hot day and a cold day, the
   temperatures along the orbit, and a thermostat that keeps the battery warm.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-heat.js (Heat) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat, D = L.D, BIG = '800 24px "Noto Sans Hebrew", sans-serif';
  function rays(ctx, cam, T, w, t, h) { var n = Math.round(K.clamp(w / 18, 1, 16)), k; for (k = 0; k < n; k++) { var x = (L.rnd(k, 4) - 0.5) * 0.7, z = (L.rnd(k, 5) - 0.5) * h * 0.85; H.ray3(ctx, cam, [x, -0.54, z], [x * 1.3, -1.2 - 0.25 * L.rnd(k, 6), z * 1.3], H.css(T, 0.95), 2, t * 1.4 + L.rnd(k, 7)); } }

  /* =====================================================================================
     1. In against out: the temperature is where the two meet.
     ===================================================================================== */
  Campus.sim('t5-balance', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), T = 20, t = 0;
    var q = api.slider({ label: 'חום מבפנים', min: 50, max: 350, step: 5, value: 200, digits: 0, unit: 'ואט' });
    var a = api.slider({ label: 'שטח המקרן', min: 0.2, max: 1.4, step: 0.1, value: 0.6, digits: 1, unit: 'מ"ר' });
    var say = L.say(api), view = L.view(api, cv, { yaw: -50, pitch: 14, dist: 5.3, fov: 34, at: [0, -0.15, 0] });
    api.note('המקרן מאריחי מראה, בצד שלא רואה את השמש, וקולט 50 ואט לכל מטר רבוע מכדור הארץ. שאר הדפנות מכוסות שמיכת בידוד. התחום הירוק הוא המותר לסוללה.');
    api.onState(function (s) { if (s.q) q.set(s.q); if (s.a) a.set(s.a); if (s.now) T = H.body(q.value, a.value); });
    function flows(x) { return { rad: H.w(x, 0.8) * a.value, foil: 0.02 * 6.1 * (H.w(x) - H.w(-23.15)), earth: 50 * a.value }; }
    T = H.body(200, 0.6); L.alive(api, function (dt) { t += dt; var goal = H.body(q.value, a.value); T += (goal - T) * Math.min(1, dt * 1.6); });
    api.onDraw(function () {
      var goal = H.body(q.value, a.value); if (L.STILL) T = goal;
      var ctx = cv.ctx, G = L.split(cv, 0.52, 0.54), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), f = flows(T), k, ok = goal >= 10 && goal <= 30;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      S.draw(ctx, { cam: cam, items: S.sat({ open: 1, wing: 0, rad: a.value, heat: function (id) { return /^(wing|star|gps|suns|mag|sband|earth|motor|fx|fy|fz|frame|dish|thr)/.test(id) ? null : H.col(T); } }).concat([{ id: 'rad', m: 'box', M: S.mat([0, -0.515, 0], null, [0.8, 0.02, a.value / 0.8 > 1.2 ? 1.2 : a.value / 0.8]), c: H.col(T), e: H.col(T), ek: 0.4, r: 0.6 }]), sun: [0.3, 0.8, -0.6], shine: 0.35, amb: 0.3 });
      rays(ctx, cam, T, f.rad, t, Math.min(1.2, a.value / 0.8)); L.pill(ctx, H.deg(T), A.x + A.w * 0.5, A.y + A.h - 18, H.col(T), { font: '800 18px "Noto Sans Hebrew", sans-serif', h: 28, 'in': A });
      /* a tank: what comes in, what goes out, and the level is the temperature */
      var bx = R.x + R.w * (sm ? 0.36 : 0.34), bw = R.w * (sm ? 0.28 : 0.32), by = R.y + (sm ? 12 : R.h * 0.13), bh = R.h - (sm ? 28 : R.h * 0.34), Y = function (v) { return by + bh * (1 - K.clamp((v + 40) / 120, 0, 1)); };
      ctx.save(); ctx.fillStyle = 'rgba(124,207,155,0.18)'; ctx.fillRect(bx, Y(30), bw, Y(10) - Y(30)); ctx.restore(); var g = ctx.createLinearGradient(0, Y(T), 0, by + bh); g.addColorStop(0, H.css(T, 0.95)); g.addColorStop(1, H.css(T, 0.45)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx + 2, by + bh); for (k = 0; k <= 20; k++) ctx.lineTo(bx + 2 + (bw - 4) * k / 20, Y(T) + Math.sin(k * 0.9 + t * 3) * 1.6); ctx.lineTo(bx + bw - 2, by + bh); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, by - 6); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by - 6); ctx.stroke(); ctx.restore();
      (sm ? [-20, 20, 60] : [-20, 0, 20, 40, 60]).forEach(function (v) { K.line(ctx, bx - 5, Y(v), bx, Y(v), C.muted, 1); K.text(ctx, H.deg(v), bx - 9, Y(v), C.muted, K.NUMS, 'right'); }); ctx.save(); ctx.strokeStyle = 'rgba(124,207,155,0.9)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2; [10, 30].forEach(function (v) { ctx.beginPath(); ctx.moveTo(bx, Y(v)); ctx.lineTo(bx + bw, Y(v)); ctx.stroke(); }); ctx.restore(); L.pill(ctx, 'מותר', bx + bw / 2, Y(20), C.c, { h: 19 });
      var inn = q.value + f.earth, out = f.rad + f.foil, rx = bx + bw + 10, rw = R.x + R.w - rx - 8;
      /* in and out, each a name, a number and a ray. A low picture has room for one line of words, not for two */
      var low = bh < 112, side = function (name, v, y, c) { if (low) K.text(ctx, name + ' ' + K.fmt(v, 0) + ' ואט', R.x + R.w - 10, y + 19, c, K.LABEL, 'right', true); else { K.text(ctx, name, R.x + R.w - 10, y, c, K.LABEL, 'right', true); K.text(ctx, K.fmt(v, 0) + ' ואט', R.x + R.w - 10, y + 19, c, K.LABEL, 'right', true); } };
      side('נכנס', inn, by + (low ? -15 : 4), C.you); H.ray(ctx, R.x + R.w - 14, by + (low ? 23 : 42), bx + bw + 6, by + (low ? 23 : 42), C.you, K.clamp(inn / 70, 1.5, 6), t * 1.4, { amp: 3 });
      side('יוצא', out, by + bh - 46, '#ff9447'); H.ray(ctx, bx + bw + 6, by + bh - 8, R.x + R.w - 12, by + bh - 8, '#ff9447', K.clamp(out / 70, 1.5, 6), t * 1.4, { amp: 3 });
      if (!sm) { var y = R.y + R.h * 0.85, W = R.w - 36; L.rows(ctx, R.x + 18, y, W, [['המקרן פולט', K.fmt(f.rad, 0) + ' ואט', H.col(T)], ['דולף דרך השמיכה', K.fmt(f.foil, 0) + ' ואט'], ['המקרן קולט מכדור הארץ', K.fmt(f.earth, 0) + ' ואט']], C, 21); }
      say('עם ' + K.fmt(q.value, 0) + ' ואט בפנים ומקרן של ' + K.fmt(a.value, 1) + ' מטר רבוע, הלוויין מתייצב על <b>' + H.say(goal) + '</b>' + (ok ? ', בתחום המותר.' : goal > 30 ? '. חם מדי.' : '. קר מדי.'));
    });
  });

  /* =====================================================================================
     2. Two days that decide: the hottest and the coldest.
     ===================================================================================== */
  Campus.sim('t5-cases', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = 0;
    var a = api.slider({ label: 'שטח המקרן', min: 0.3, max: 1.2, step: 0.05, value: 0.4, digits: 2, unit: 'מ"ר' });
    var h = api.slider({ label: 'מחממים ביום הקר', min: 0, max: 80, step: 5, value: 0, digits: 0, unit: 'ואט' });
    var say = L.say(api);
    api.note('היום החם: עבודה מלאה, 200 ואט חום. היום הקר: מצב בטוח, 125 ואט חום. שני הלוויינים מצוירים אחרי שהטמפרטורה התייצבה.');
    api.onState(function (s) { if (s.a) a.set(s.a); if (s.h != null) { h.roll(s.h); api.redraw(); } });      /* the worked example has 37 watts, between two steps of the slider */
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), hot = H.body(H.HOT, a.value), cold = H.body(H.COLD + h.value, a.value), fits = function (T) { T = Math.round(T); return T >= 10 && T <= 30; }, h1 = cv.h * (sm ? 0.56 : 0.62), W = cv.w / 2, i;
      ctx.clearRect(0, 0, cv.w, cv.h);
      [['היום הקר', cold, H.COLD + h.value, h.value], ['היום החם', hot, H.HOT, 0]].forEach(function (d, i) {
        var B = { x: i * W, y: 0, w: W, h: h1 }, cam = S.orbitCam({ x: B.x, y: B.y, w: B.w, h: B.h, yaw: -50, pitch: 14, dist: sm ? 5.6 : 5.0, fov: 34, at: [0, -0.1, 0.02] }), T = d[1], ok = fits(T);
        ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip(); var g = ctx.createLinearGradient(0, 0, 0, h1); g.addColorStop(0, i ? 'rgba(255,150,70,0.10)' : 'rgba(80,130,230,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(B.x, B.y, B.w, B.h); S.stars(ctx, cam, { a: 0.5 });
        S.draw(ctx, { cam: cam, items: S.sat({ open: 1, wing: 0, glow: d[3] ? { tank: '#ff8a4a' } : {}, heat: function (id) { return /^(wing|star|gps|suns|mag|sband|earth|motor|fx|fy|fz|frame|dish|thr)/.test(id) ? null : H.col(T); } }).concat([{ id: 'rad', m: 'box', M: S.mat([0, -0.515, 0], null, [0.8, 0.02, Math.min(1.2, a.value / 0.8)]), c: H.col(T), e: H.col(T), ek: 0.4, r: 0.6 }]), sun: i ? [0.3, 0.8, -0.6] : [0.6, 0.5, -0.5], shine: 0.3, amb: i ? 0.32 : 0.24 });
        rays(ctx, cam, T, H.w(T, 0.8) * a.value, t, Math.min(1.2, a.value / 0.8)); ctx.restore();
        L.pill(ctx, d[0] + ', ' + K.fmt(d[2], 0) + ' ואט', B.x + W / 2, 18, C.text, { 'in': B }); L.pill(ctx, H.deg(T), B.x + W / 2, h1 - 16, ok ? C.c : H.col(T), { font: '800 18px "Noto Sans Hebrew", sans-serif', h: 28, 'in': B });
      });
      K.line(ctx, W, 8, W, h1 - 6, 'rgba(255,255,255,0.14)', 1);
      /* both on one ruler, with every area behind them */
      var P = L.graph(ctx, { x: 4, y: h1 + 2, w: cv.w - 12, h: cv.h - h1 - 4 }, { x: [0.3, 1.2], y: [-32, 60], xt: [0.3, 0.6, 0.9, 1.2], yt: [-20, 10, 30, 50], fx: function (v) { return K.fmt(v, 1); }, fy: H.deg, xn: sm ? null : 'שטח המקרן, מטרים רבועים', xu: 'מ"ר', pad: [48, 6, 12, sm ? 22 : 36] }, C);
      ctx.save(); ctx.fillStyle = 'rgba(124,207,155,0.17)'; ctx.fillRect(P.x0, P.Y(30), P.x1 - P.x0, P.Y(10) - P.Y(30)); ctx.restore(); K.text(ctx, 'מותר', P.x1 - 8, P.Y(20), C.c, K.SMALL, 'right', true);
      L.curve(ctx, L.trace(P, function (v) { return H.body(H.HOT, v); }, 0.3, 1.2, 50), '#ff9447', 2.5); L.curve(ctx, L.trace(P, function (v) { return H.body(H.COLD, v); }, 0.3, 1.2, 50), 'rgba(110,170,235,0.45)', 1.5, [5, 5]); L.curve(ctx, L.trace(P, function (v) { return H.body(H.COLD + h.value, v); }, 0.3, 1.2, 50), C.a, 2.5);
      K.line(ctx, P.X(a.value), P.y0, P.X(a.value), P.y1, 'rgba(255,255,255,0.35)', 1); [[hot, '#ff9447'], [cold, C.a]].forEach(function (q) { K.dot(ctx, P.X(a.value), P.Y(q[0]), 6, q[1]); K.ring(ctx, P.X(a.value), P.Y(q[0]), 6, '#fff', 1.4); });
      var okH = fits(hot), okC = fits(cold); say('ביום החם <b>' + H.say(hot) + '</b>, ביום הקר <b>' + H.say(cold) + '</b>. ' + (okH && okC ? 'שני הימים בתחום המותר.' : !okH && !okC ? 'שניהם מחוץ לתחום המותר.' : okH ? 'היום הקר עדיין מחוץ לתחום.' : 'היום החם עדיין מחוץ לתחום.'));
    });
  });

  /* =====================================================================================
     3. Around the Earth: each part with a rhythm of its own.
     ===================================================================================== */
  Campus.sim('t5-orbit', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.64), w = 0, run = true, PER = 98.6 * 60, mode = 'day', cache = {};
    var s = api.slider({ label: 'מקום במסלול', min: 0, max: 360, step: 2, value: 0, digits: 0, unit: '°', onInput: function (v) { w = v; run = false; } });
    var m = api.choice({ label: 'מה הוא עושה', options: [{ value: 'day', label: 'מצלם ומשדר' }, { value: 'safe', label: 'מצב בטוח' }], value: 'day', onChange: function (v) { mode = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 36, pitch: 22, dist: 5.6, fov: 34, at: [0, 0, 0.05] });
    api.note('הקפה אחת, אחרי שהמחזור כבר חוזר על עצמו. הכנפיים והיריעה החיצונית דקות, והגוף שוקל 400 קילוגרם. הצבעים הם הטמפרטורה.');
    api.onState(function (q) { if (q.w != null) { w = q.w; s.set(w); run = false; } if (q.at) { mode = q.at; m.set(mode); } });
    api.keeps(function () { return run; }, function (v) { run = v; });      /* opened on the whole screen it goes on running, or goes on standing */
    /* watts inside at each place: the camera works on the day side, the transmitter over a station */
    function load(v) { return mode === 'safe' ? 125 + 37 : 125 + (v > 300 || v < 48 ? 200 : 0) + (v > 60 && v < 96 ? 120 : 0) + (v > 130 && v < 235 ? 50 : 0); }
    function orbit() {
      if (cache[mode]) return cache[mode]; var N = 360, dt = PER / N, W = 0, F = 0, B = 15, o, n, k, j;
      var mean = 0; for (k = 0; k < N; k++) mean += load(k) / N; B = H.body(mean, H.AREA); W = 30; F = 0;
      for (n = 0; n < 4; n++) { o = { wing: [], foil: [], body: [] }; for (k = 0; k < N; k++) {
        var lit = H.sunAt(k).lit, sw = lit ? 0.9 * H.SUN - 245 : 0, tk = B + 273.15; o.wing.push(W); o.foil.push(F); o.body.push(B);
        for (j = 0; j < 8; j++) { var a = W + 273.15; W += (sw + 55 - 2 * 0.85 * H.SB * a * a * a * a) * dt / 8 / 2500; }
        var top = H.onFace([0, 0, -1], k); for (j = 0; j < 40; j++) { a = F + 273.15; F += (0.4 * top + 12 - 0.75 * H.SB * a * a * a * a) * dt / 40 / 120; }
        B += (load(k) + 50 * H.AREA + 27 - (0.8 * H.AREA + 0.122) * H.SB * tk * tk * tk * tk) * dt / H.C; } }
      return (cache[mode] = o);
    }
    L.alive(api, function (dt) { if (!run) return false; w = (w + dt * 24) % 360; s.roll(w); });
    api.onDraw(function () {
      var o = orbit(), i = Math.floor(w) % 360, ctx = cv.ctx, G = L.split(cv, 0.5, 0.5), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), q = H.sunAt(w), wing = q.lit ? Math.atan2(-q.s[0], -q.s[2]) / D : 0, T = { wing: o.wing[i], foil: o.foil[i], body: o.body[i], rad: o.body[i] }, k;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      S.draw(ctx, { cam: cam, items: H.sat(T, { wing: wing }), sun: q.lit ? q.s : [0.2, -0.4, -0.7], shine: 0.2, amb: q.lit ? 0.35 : 0.2 }); if (q.lit) S.arrow(ctx, cam, S.scale(q.s, 2.5), S.scale(q.s, 1.3), C.you, 3.5);
      L.pill(ctx, q.lit ? 'באור השמש' : 'בצל כדור הארץ', A.x + A.w / 2, A.y + 18, q.lit ? C.you : '#9db8e8', { 'in': A });
      var os = sm ? 92 : Math.min(150, A.h * 0.36); H.orbit(ctx, { x: A.x + 4, y: A.y + A.h - os - 4, w: os, h: os }, w, { k: 0.15, T: T, wing: wing, sun: 0 }, C);
      if (!sm) H.ruler(ctx, A.x + os + 26, A.y + A.h - 34, A.w - os - 60, -110, 90, A.w - os < 230 ? [-100, 0] : [-100, -50, 0, 50], C);
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 20), w: R.w - 12, h: sm ? R.h - 4 : R.h * 0.6 }, { x: [0, 360], y: [-160, 80], xt: [0, 90, 180, 270, 360], yt: [-150, -100, -50, 0, 50], fx: function (v) { return v + '°'; }, fy: H.deg, pad: [48, 8, 10, 22] }, C), series = [['foil', 'היריעה החיצונית', '#d99a2b'], ['wing', 'הכנפיים', C.a], ['body', 'הגוף', '#fff']];
      ctx.save(); ctx.fillStyle = 'rgba(80,110,190,0.20)'; ctx.fillRect(P.X(118), P.y0, P.X(242) - P.X(118), P.y1 - P.y0); ctx.restore(); K.text(ctx, 'צל', P.X(180), P.y0 + 11, '#9db8e8', K.SMALL, 'center', true);
      series.forEach(function (r) { L.curve(ctx, o[r[0]].map(function (v, x) { return [P.X(x), P.Y(v)]; }), r[2], r[0] === 'body' ? 3.2 : 2.2); K.dot(ctx, P.X(w), P.Y(o[r[0]][i]), 4.5, r[2]); }); K.line(ctx, P.X(w), P.y0, P.X(w), P.y1, 'rgba(255,255,255,0.3)', 1);
      if (!sm) { var y = R.y + R.h * 0.71; series.reverse().forEach(function (r, j) { var lo = Math.min.apply(null, o[r[0]]), hi = Math.max.apply(null, o[r[0]]), Y = y + j * R.h * 0.095; L.round(ctx, R.x + R.w - 30, Y - 6, 12, 12, 3, r[2]); K.text(ctx, r[1], R.x + R.w - 38, Y, C.text, K.SMALL, 'right', true); K.text(ctx, H.deg(o[r[0]][i], r[0] === 'body' ? 1 : 0), R.x + R.w * 0.42, Y, r[2], K.LABEL, 'center'); K.text(ctx, H.deg(lo, r[0] === 'body' ? 1 : 0) + ' עד ' + H.deg(hi, r[0] === 'body' ? 1 : 0), R.x + 18, Y, C.muted, K.SMALL, 'left', true); }); }
      else { K.text(ctx, 'הגוף', P.X(334), P.Y(o.body[334]) + 11, '#fff', K.SMALL, 'center', true); K.text(ctx, 'הכנפיים', P.X(215), P.Y(o.wing[215]) + 17, C.a, K.SMALL, 'center', true); }
      var span = function (r) { return Math.max.apply(null, o[r]) - Math.min.apply(null, o[r]); }; say('עכשיו הכנפיים ב-' + H.say(o.wing[i]) + ' והגוף ב-' + H.say(o.body[i]) + '. בהקפה שלמה הכנפיים משתנות ב-<b>' + K.fmt(span('wing'), 0) + ' מעלות</b> והגוף ' + (span('body') < 0.05 ? '<b>כמעט לא משתנה</b>.' : 'ב-<b>' + K.fmt(span('body'), 1) + '</b>.'));
    });
  });

  /* =====================================================================================
     4. A thermostat keeps the battery warm.
     ===================================================================================== */
  Campus.sim('t5-heater', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), CAP = 6 * 900, G0 = 0.42, OUT = -5, t = 0, u = 0;
    var lo = api.slider({ label: 'מתי נדלק', min: 2, max: 18, step: 1, value: 10, digits: 0, unit: '°', onInput: function () { if (hi.value < lo.value + 1) hi.set(lo.value + 1); } });
    var hi = api.slider({ label: 'מתי נכבה', min: 3, max: 25, step: 1, value: 14, digits: 0, unit: '°', onInput: function () { if (lo.value > hi.value - 1) lo.set(hi.value - 1); } });
    var p = api.slider({ label: 'הספק המחמם', min: 5, max: 30, step: 1, value: 12, digits: 0, unit: 'ואט' });
    var say = L.say(api), view = L.view(api, cv, { yaw: 40, pitch: 22, dist: 1.5, fov: 34, at: [0, 0, 0] });
    api.note('סוללה של 6 קילוגרם על רגליים מבודדות, והגוף סביבה במינוס 5 מעלות, כמו במצב בטוח בלי חימום. שתים עשרה שעות מוצגות בגרף.');
    api.onState(function (s) { if (s.lo) lo.set(s.lo); if (s.hi) hi.set(s.hi); if (s.p) p.set(s.p); });
    function run() { var T = 20, on = false, out = [], n = 0, sum = 0, k, dt = 30, steps = 43200 / dt, w = 0; for (k = 0; k < steps; k++) { if (T < lo.value && !on) { on = true; n++; } else if (T > hi.value && on) on = false; T += ((on ? p.value : 0) - G0 * (T - OUT)) * dt / CAP; out.push([T, on]); if (k > steps * 0.25) { sum += on ? p.value : 0; w++; } } return { o: out, n: n, mean: sum / w, min: Math.min.apply(null, out.slice(200).map(function (q) { return q[0]; })), max: Math.max.apply(null, out.slice(200).map(function (q) { return q[0]; })) }; }
    L.alive(api, function (dt) { t += dt; u = (u + dt * 0.05) % 1; });
    api.onDraw(function () {
      var r = run(), ctx = cv.ctx, G = L.split(cv, 0.42, 0.46), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), k, i = Math.floor((L.STILL ? 0.5 : u) * (r.o.length - 1)), T = r.o[i][0], on = r.o[i][1], col = H.col(T), items = [], weak = r.min < lo.value - 1.5;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.4 });
      items.push({ m: 'box', M: S.mat([0, 0, 0.2], null, [0.8, 0.7, 0.03]), sz: [0.8, 0.7, 0.03], c: H.col(-5), r: 0.7, e: H.col(-5), ek: 0.12 }); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (a) { items.push({ m: 'rod', M: S.mat([a[0] * 0.13, a[1] * 0.1, 0.15], null, [0.014, 0.014, 0.08]), c: '#d8cfa0', r: 0.6 }); });
      for (k = 0; k < 8; k++) items.push({ m: 'box', M: S.mat([-0.1225 + k * 0.035, 0, 0], null, [0.031, 0.24, 0.2]), c: S.mixHex('#3d6ea6', col, 0.7), r: 0.45, metal: 0.25, e: col, ek: 0.18 });
      for (k = -2; k <= 2; k++) items.push({ m: 'box', M: S.mat([0, 0, 0.0 + k * 0.034 - 0.0], null, [0.292, 0.252, 0.011]), c: on ? '#ff7a3a' : '#5b4a40', e: on ? '#ff6a2a' : '#000000', ek: on ? 1 : 0, r: 0.6 });
      S.draw(ctx, { cam: cam, items: items, sun: [0.5, 0.4, -0.7], shine: 0, amb: 0.36, shadow: 0.8 }); L.pill(ctx, H.deg(T, 1), A.x + A.w / 2, A.y + A.h - 16, col, { font: '800 18px "Noto Sans Hebrew", sans-serif', h: 28, 'in': A }); L.pill(ctx, on ? 'המחמם דולק' : 'המחמם כבוי', A.x + A.w / 2, A.y + 18, on ? '#ff9c66' : C.muted, { 'in': A });
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 24), w: R.w - 12, h: sm ? R.h - 26 : R.h * 0.62 }, { x: [0, 12], y: [-6, 28], xt: [0, 3, 6, 9, 12], yt: [0, 10, 20], fy: H.deg, xn: sm ? null : 'שעות', xu: 'שעות', pad: [42, 8, 10, sm ? 20 : 36] }, C);
      ctx.save(); ctx.fillStyle = 'rgba(124,207,155,0.16)'; ctx.fillRect(P.x0, P.Y(28), P.x1 - P.x0, P.Y(10) - P.Y(28)); ctx.restore(); K.text(ctx, 'מותר לסוללה', P.x1 - 6, P.Y(26), C.c, K.SMALL, 'right', true);
      for (k = 0; k < r.o.length; k += 6) if (r.o[k][1]) L.rect(ctx, P.X(k / 120), P.y1 - 8, (P.x1 - P.x0) / 240 + 0.6, 8, '#ff7a3a'); K.line(ctx, P.x0, P.Y(lo.value), P.x1, P.Y(lo.value), 'rgba(110,170,235,0.7)', 1.2, [5, 4]); K.line(ctx, P.x0, P.Y(hi.value), P.x1, P.Y(hi.value), 'rgba(255,148,71,0.7)', 1.2, [5, 4]);
      L.curve(ctx, r.o.filter(function (q, x) { return x % 4 === 0; }).map(function (q, x) { return [P.X(x / 30), P.Y(q[0])]; }), '#fff', 2.6); K.dot(ctx, P.X(i / 120), P.Y(T), 5, col);
      var y = R.y + R.h - (sm ? 14 : R.h * 0.2), X = R.x + 18, W = R.w - 36, day = Math.round(r.n * 2);
      if (sm) K.text(ctx, K.fmt(r.mean, 1) + ' ואט בממוצע, ' + Campus.one(day + ' הדלקות') + ' ביום', X + W, y + 4, C.text, K.SMALL, 'right', true); else L.rows(ctx, X, y, W, [['הספק ממוצע', K.fmt(r.mean, 1) + ' ואט', C.you], ['הדלקות ביום', String(day), day > 60 ? '#ff7a4a' : C.text], ['הכי קר', H.deg(r.min, 1), r.min < 9.5 ? '#ff7a4a' : C.c]], C, 24);
      say(weak ? 'המחמם דולק כל הזמן ועדיין <b>חלש מדי</b>: הסוללה יורדת ל-' + H.say(r.min, 1) + '.' : 'המחמם נדלק <b>' + day + '</b> פעמים ביום וצורך בממוצע <b>' + K.fmt(r.mean, 1) + ' ואט</b>. הסוללה לא יורדת מ-<b>' + H.say(r.min, 1) + '</b>.');
    });
  });
})();
