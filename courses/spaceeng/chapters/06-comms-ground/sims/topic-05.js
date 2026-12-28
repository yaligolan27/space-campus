/* Space engineering, chapter 6, topic 5: the station that waits. Where on Earth to build it, a dish that must follow, a tone that falls as the
   satellite passes, and a relay high above that never lets go.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-link.js (Link) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link, D = L.D, NEED = 140;

  /* a satellite in the way it flies, for a globe of radius 1: u = degrees along the orbit, w = where it crosses the equator */
  function spot(t) { var u = t * N.W, g = N.track(u % 360, -24.65 * Math.floor(u / 360)); return g; }
  function clock(s) { var m = Math.round(s / 60); return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); }
  function wait(s) { var m = Math.round(s / 60); return m < 100 ? m + ' דקות' : N.n(s / 3600, 1) + ' שעות'; }
  /* the day as a line: the passes of each place, from left to right */
  function strip(ctx, x, y, w, h, lists, colors, now, C, sm) {
    lists.forEach(function (l, i) { var Y = y + i * (h + 6); L.round(ctx, x, Y, w, h, 3, 'rgba(255,255,255,0.07)'); l.forEach(function (p) { L.rect(ctx, x + w * p.t / 86400, Y, Math.max(1.6, w * p.len / 86400), h, colors[i]); }); });
    var H = lists.length * (h + 6) - 6; [0, 6, 12, 18, 24].forEach(function (k) { K.text(ctx, String(k), x + w * k / 24, y + H + 11, C.muted, K.NUMS); }); if (now != null) K.line(ctx, x + w * now / 86400, y - 4, x + w * now / 86400, y + H + 4, C.you, 2); return H;
  }

  /* =====================================================================================
     1. Where to stand: the same orbit, seen from every latitude.
     ===================================================================================== */
  Campus.sim('t5-globe', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), lat = 32, two = false, t = 0, memo = {}, lon = 20;
    var s = api.slider({ label: 'קו רוחב', min: 0, max: 85, step: 1, value: 32, digits: 0, unit: '°', onInput: function (v) { lat = v; } });
    var b = api.toggle({ label: 'תחנה שנייה באנטארקטיקה', value: false, onChange: function (v) { two = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 0, pitch: 34, dist: 4.5, fov: 34, at: [0, 0, 0], upz: 1, min: -80, max: 88 });
    api.note('כל מסלולי היום על הארץ, 14.6 הקפות. העיגול הוא האזור שבו הלוויין נמצא יותר מ-10 מעלות מעל האופק של התחנה. צריך 140 דקות ביום כדי להוריד את כל התמונות בקצב של 400 מגה-ביט בשנייה.');
    api.onState(function (q) { if (q.lat != null) { lat = q.lat; s.set(lat); } if (q.two != null) { two = q.two; b.set(two); } });
    L.alive(api, function (dt) { t = (t + dt * 1100) % 86400; });
    var trk = []; for (var k = 0; k <= 14.6 * 90; k++) { var u = k * 4, g = N.track(u % 360, -24.65 * Math.floor(u / 360)); trk.push(g); }
    var P3 = trk.map(function (g) { return S.ll(g[0], g[1], 1.004); });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.62), A = G[0], R = G[1], sm = L.small(cv), cam = view(A, sm ? { dist: 3.9 } : null), places = [lat === 78 ? [15.4, 78.2] : [lon, lat]], key = lat + '/' + two, k; if (two) places.push([2.5, -72]);
      var day = memo[key] || (memo[key] = N.day(places, 10, 0)), a = N.arc(10), cols = [C.c, C.a];
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        S.stars(ctx, cam, { a: 0.5 }); N.globe(ctx, cam, [-10, 10], 0.34); N.line(ctx, cam, P3, 'rgba(255,255,255,0.34)', 1);
        places.forEach(function (p, i) { var c = S.ll(p[0], p[1]), run = []; trk.forEach(function (g, j) { if (N.far(p, g) < a) run.push(P3[j]); else if (run.length) { N.line(ctx, cam, run, cols[i], 3); run = []; } }); N.line(ctx, cam, N.circle(p[0], p[1], a), cols[i], 2.2); if (N.seen(cam, c)) { var q = cam.at(c); if (q) { K.dot(ctx, q[0], q[1], 5, '#fff'); K.ring(ctx, q[0], q[1], 8, cols[i], 2); } } });
        var now = spot(t), n3 = S.ll(now[0], now[1], 1.11), q = cam.at(n3), hot = places.map(function (p) { return N.far(p, now) < a; }); if (q && N.seen(cam, n3)) { places.forEach(function (p, i) { if (hot[i]) { var z = cam.at(S.ll(p[0], p[1])); if (z) K.line(ctx, q[0], q[1], z[0], z[1], cols[i], 2, [4, 3]); } }); K.dot(ctx, q[0], q[1], 9, 'rgba(255,211,107,0.3)'); K.dot(ctx, q[0], q[1], 4.5, C.you); }
      });
      var mins = day.any / 60, ok = mins >= NEED, low = cv.low, x = R.x + (sm ? 14 : 16), W = R.w - (sm ? 28 : 38), y = R.y + (low ? 20 : sm ? 6 : 34), n = day.list[0].length;
      if (sm && !low) { var H0 = strip(ctx, x, y, W, two ? 9 : 14, day.list, cols, t, C, sm); L.rows(ctx, x, y + H0 + 32, W, [['ביום', N.n(mins, 0) + ' דקות מתוך ' + NEED, ok ? C.c : C.b], ['ההמתנה הארוכה', wait(day.wait), day.wait > 7200 ? C.d : C.c]], C, 21); }
      else {
        K.text(ctx, 'הקשר לאורך 24 שעות', x + W, y - 10, C.muted, K.SMALL, 'right', true); var H1 = strip(ctx, x, y + 6, W, low ? two ? 10 : 16 : two ? 18 : 26, day.list, cols, t, C, sm), y1 = y + H1 + (low ? 46 : 54);
        L.rows(ctx, x, y1, W, [[two ? 'מעברים ביום, בשתיהן' : 'מעברים ביום', String(n + (two ? day.list[1].length : 0)), C.text], ['ההמתנה הארוכה ביותר', wait(day.wait), day.wait > 7200 ? C.d : C.c]], C, low ? 27 : 30); L.meter(ctx, x, y1 + (low ? 60 : 70), W, 'דקות קשר ביום', N.n(mins, 0), mins / 200, ok ? C.c : C.b, C, NEED / 200); K.text(ctx, 'הסימון: 140 דקות, מה שהמשימה צריכה', x + W, y1 + (low ? 96 : 108), C.muted, K.SMALL, 'right', true);
      }
      say('תחנה בקו רוחב ' + lat + (two ? ' ועוד אחת באנטארקטיקה' : '') + ': <b>' + N.n(mins, 0) + ' דקות</b> של קשר ביום ב-' + (n + (two ? day.list[1].length : 0)) + ' מעברים. ההמתנה הארוכה ביותר: ' + wait(day.wait) + '.');
    });
  });

  /* =====================================================================================
     2. The dish that must follow, and the pass that is too good.
     ===================================================================================== */
  Campus.sim('t5-follow', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), max = 50, ax = 'two', at = -60, run = false, LIM = 5, cur = null, key = '';
    var s = api.slider({ label: 'שיא המעבר', min: 15, max: 90, step: 1, value: 50, digits: 0, unit: '°', onInput: function (v) { max = v; } });
    var c = api.choice({ label: 'הצלחת', options: [{ value: 'two', label: 'שני צירים' }, { value: 'three', label: 'עם ציר שלישי' }], value: 'two', onChange: function (v) { ax = v; } });
    api.button('מעבר שלם', function () { if (L.STILL) { at = 4; return; } at = -70; run = true; });
    var say = L.say(api), view = N.site(api, cv, { yaw: -76, pitch: -6, dist: 11.5, fov: 42, at: [0, 0, 3.1], upz: 1, min: -8, max: 34 });
    api.note('מנוע הסיבוב של הצלחת מגיע עד 5 מעלות בשנייה. הציר השלישי מטה את כל המגדל ב-7 מעלות הצידה לפני שהמעבר מתחיל. צלחת של 5 מטר מאבדת את האות כשהיא מחמיצה ברבע מעלה.');
    api.onState(function (q) { run = false; if (q.max) { max = q.max; s.set(max); } if (q.ax) { ax = q.ax; c.set(ax); } if (q.at != null) at = q.at; });
    api.keeps(function () { return [at, run]; }, function (v) { at = v[0]; run = v[1]; });
    L.alive(api, function (dt) { if (!run) return false; at += dt * 16; if (at > 70) { at = 70; run = false; } });
    function plan() {
      var kk = max + ax; if (kk === key) return cur; key = kk; var tilt = ax === 'three' ? 7 * D : 0, H = Math.min(280, N.half(max, 8)), dt = 0.25, o = { H: H, dt: dt, p: [], lost: 0, top: 0 }, az = null, last = null, z;
      for (z = -H; z <= H; z += dt) { var q = N.pass(max, z).p, m = [q[0], q[1] * Math.cos(tilt) + q[2] * Math.sin(tilt), -q[1] * Math.sin(tilt) + q[2] * Math.cos(tilt)], a = Math.atan2(m[1], m[0]) / D, e = Math.asin(K.clamp(m[2], -1, 1)) / D; if (last != null) { while (a - last > 180) a -= 360; while (a - last < -180) a += 360; } var v = last == null ? 0 : (a - last) / dt; last = a; if (az == null) az = a; else az += K.clamp(a - az, -LIM * dt, LIM * dt); var er = Math.acos(K.clamp(Math.cos((a - az) * D) * Math.pow(Math.cos(e * D), 2) + Math.pow(Math.sin(e * D), 2), -1, 1)) / D, ok = er < 0.25; if (!ok) o.lost += dt; o.top = Math.max(o.top, Math.abs(v)); o.p.push({ v: Math.abs(v), az: az, el: e, ok: ok, er: er }); }
      o.at = function (z) { return o.p[K.clamp(Math.round((z + H) / dt), 0, o.p.length - 1)]; }; return cur = o;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.56), A = G[0], R = G[1], sm = L.small(cv), cam = view(A, { fov: A.h > A.w ? 60 : Math.max(42, 2 * Math.atan(0.56 * A.h / A.w) / D) }), o = plan(), now = o.at(at), p = N.pass(max, at), RR = 5.6, z, tilt = ax === 'three' ? 7 : 0;
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        var Q = S.turn([1, 0, 0], tilt), st = N.station(now.az, now.el, 1.5); if (tilt) st = S.move(st, [0, 0, 0], Q); var dir = S.apply(Q, [Math.cos(now.el * D) * Math.cos(now.az * D), Math.cos(now.el * D) * Math.sin(now.az * D), Math.sin(now.el * D)]);
        N.stand(ctx, A, cam, st, api, { pad: 2.1 });
        var last = null; for (z = -o.H; z <= o.H; z += 3) { var P = cam.at(S.scale(N.pass(max, z).p, RR)); if (last && P) K.line(ctx, last[0], last[1], P[0], P[1], o.at(z).ok ? 'rgba(110,230,170,0.75)' : C.d, o.at(z).ok ? 2 : 4); last = P; }
        var a = cam.at([0, 0, 2.2]), b = cam.at(S.scale(p.p, RR)), f = cam.at(S.scale(dir, RR)); if (a && f) { ctx.save(); ctx.globalAlpha = 0.5; K.line(ctx, a[0], a[1], f[0], f[1], now.ok ? C.c : C.d, 7); ctx.restore(); }
        S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 58 }), S.scale(p.p, RR), S.mul(S.turn([0, 0, 1], 62), S.turn([1, 0, 0], 180)), sm ? 0.42 : 0.36), sun: [-0.4, -0.6, 0.62], shine: 0.4, amb: 0.45, shadow: 0 });
        L.pill(ctx, now.ok ? 'הצלחת עוקבת' : 'הצלחת מפגרת ' + (now.er < 0.95 ? 'בפחות ממעלה' : now.er < 1.5 ? 'במעלה אחת' : 'ב-' + N.n(now.er, 0) + ' מעלות'), sm ? A.x + 10 : A.x + A.w / 2, sm ? A.y + 16 : A.y + A.h - 22, now.ok ? C.c : C.d, { 'in': A, align: sm ? 'left' : 'center' });
      }); N.fade(ctx, A, sm ? 10 : 26);
      var P = L.graph(ctx, { x: R.x, y: R.y + (sm ? 2 : 26), w: R.w - 8, h: R.h * (sm ? 1 : 0.6) - (sm ? 4 : 26) }, { x: [-70, 70], y: [0, 20], xt: [-60, -30, 0, 30, 60], yt: [0, 5, 10, 15, 20], xn: sm ? null : 'שניות מהרגע הגבוה ביותר', xu: 'שניות', yn: 'כמה מעלות בשנייה צריך להסתובב', pad: sm ? [30, 26, 10, 22] : null }, C), pts = L.trace(P, function (x) { return Math.min(20, o.at(x).v); }, -70, 70, 280);
      for (z = -70; z < 70; z += 0.5) if (!o.at(z).ok) L.rect(ctx, P.X(z), P.y0, P.X(z + 0.5) - P.X(z) + 0.6, P.y1 - P.y0, 'rgba(255,100,130,0.22)'); L.curve(ctx, pts, C.a, 2.6); K.line(ctx, P.x0, P.Y(LIM), P.x1, P.Y(LIM), C.d, 1.6, [6, 5]); L.pill(ctx, 'המנוע: עד 5', P.x0 + 6, P.Y(LIM) - 14, C.d, { align: 'left', h: 19 }); if (Math.abs(at) <= 70) { K.line(ctx, P.X(at), P.y0, P.X(at), P.y1, 'rgba(255,255,255,0.35)', 1); K.dot(ctx, P.X(at), P.Y(Math.min(20, now.v)), 6, C.you); }
      if (sm) L.pill(ctx, o.lost < 0.5 ? 'בלי נתק' : 'נתק של ' + N.n(o.lost, 0) + ' שניות', P.x1 - 6, P.y0 + 12, o.lost < 0.5 ? C.c : C.d, { align: 'right', h: 21 });
      else L.rows(ctx, R.x + 28, R.y + R.h * 0.6 + 30, R.w - 58, [['הסיבוב המהיר ביותר', N.n(o.top, 1) + '° בשנייה', o.top > LIM ? C.d : C.c], ['הקשר נקטע', o.lost < 0.5 ? 'בכלל לא' : 'ל-' + N.n(o.lost, 0) + ' שניות', o.lost < 0.5 ? C.c : C.d]], C, 30);
      say('מעבר שמגיע עד ' + max + ' מעלות דורש סיבוב של עד <b>' + N.n(o.top, 1) + ' מעלות בשנייה</b>. ' + (o.lost < 0.5 ? 'הצלחת עומדת בזה, והקשר רצוף.' : 'הקשר נקטע ל-<b>' + N.n(o.lost, 0) + ' שניות</b>.'));
    });
  });

  /* =====================================================================================
     3. Doppler: waves crowd in front of the satellite and spread behind it.
     ===================================================================================== */
  Campus.sim('t5-doppler', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), max = 60, at = -150, run = false, t = 0, ear = null, heard = 0;
    var s = api.slider({ label: 'זמן במעבר', min: -300, max: 300, step: 5, value: -150, digits: 0, unit: ' שניות', onInput: function (v) { at = v; run = false; hush(); } });
    var m = api.slider({ label: 'שיא המעבר', min: 15, max: 90, step: 1, value: 60, digits: 0, unit: '°', onInput: function (v) { max = v; } });
    api.button('לשמוע את Sputnik 1', listen); api.button('מעבר שלם', function () { hush(); if (L.STILL) { at = 0; s.set(0); return; } at = -300; run = true; heard = 0; });
    var say = L.say(api), view = N.site(api, cv, { yaw: -76, pitch: -5, dist: 15, fov: 42, at: [0, 0, 3.7], upz: 1, min: -7, max: 34 }), TO = S.mul(S.turn([0, 0, 1], 62), S.turn([1, 0, 0], 180)); api.note('המרחקים והגלים בציור לא בקנה מידה, והגלים הואטו פי עשרות אלפים: במציאות הלוויין איטי מהאור פי 45,000, והשינוי בתדר הוא 22 חלקים ממיליון. הצליל הוא שחזור של מה ששמעו בשנת 1957: 1,500 הרץ בהתחלת המעבר, 500 בסופו.');
    api.onState(function (q) { hush(); run = false; if (q.at != null) { at = q.at; s.set(at); } if (q.max) { max = q.max; m.set(max); } });
    function hush() { if (ear) { try { ear.o.stop(); } catch (e) { /* it has ended by itself */ } ear = null; } }
    function listen() {
      hush(); var X = window.AudioContext || window.webkitAudioContext, T = 9; if (window.CampusFx && window.CampusFx.sound && !window.CampusFx.sound()) { heard = 2; return; } if (!X) return; heard = 1;
      try { var A = window.LinkAudio || (window.LinkAudio = new X()), o = A.createOscillator(), g = A.createGain(), n = 120, v = new Float32Array(n), t0 = A.currentTime + 0.05, k, top = N.pass(70, -300).v; if (A.resume) A.resume(); for (k = 0; k < n; k++) v[k] = 1000 + 500 * N.pass(70, -300 + 600 * k / (n - 1)).v / top; o.type = 'sine'; o.frequency.setValueCurveAtTime(v, t0, T); g.gain.setValueAtTime(0, A.currentTime); for (k = 0; k < T / 0.6; k++) { var b = t0 + k * 0.6; g.gain.setValueAtTime(0, b); g.gain.linearRampToValueAtTime(0.13, b + 0.02); g.gain.setValueAtTime(0.13, b + 0.28); g.gain.linearRampToValueAtTime(0, b + 0.31); } o.connect(g); g.connect(A.destination); o.start(t0); o.stop(t0 + T); ear = { o: o }; } catch (e) { return; }
      at = -300; run = true;
    }
    L.alive(api, function (dt) { t += dt; if (run) { at += dt * 600 / 9; if (at >= 300) { at = 300; run = false; } s.roll(at); } });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), A = { x: 0, y: 0, w: cv.w, h: cv.h * (cv.low ? 0.48 : 0.54) }, B = { x: 0, y: A.h, w: cv.w, h: cv.h - A.h }, q = N.pass(max, at), kHz = q.v / N.C * N.F * 1e6, k, cam = view(A), wide = 4.6 * A.w / A.h, lam = 1.05, mv = 0.42;
      function spot(z) { var u = z / 300, h = 6.1 - 1.9 * u * u; return [wide * u * Math.cos(14 * D), wide * u * Math.sin(14 * D), h]; }
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        var p = spot(at), el = Math.atan2(p[2] - 2, Math.hypot(p[0], p[1])) / D, st = N.station(at < 0 ? 194 : 14, el, 1.25); N.stand(ctx, A, cam, st, api, { pad: 1.7 });
        var c = cam.at(p) || [A.x + A.w / 2, A.y + 40], X = c[0], Y = c[1], foc = cam.at(st.focus) || cam.at([0, 0, 1.5]), foot = cam.at([0, 0, 0]), n = Math.ceil(A.w * 1.1 / cam.px(p, lam)), ph = (t * 1.6) % 1, gap = lam * mv * 300 / wide;
        ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, (foot ? foot[1] : A.y + A.h) - A.y); ctx.clip();
        for (k = 0; k < n; k++) { var a = k + ph, o = cam.at(spot(at - a * gap)); if (a < 0.15 || !o) continue; ctx.save(); ctx.globalAlpha = 0.85 * Math.pow(1 - a / n, 0.8); K.ring(ctx, o[0], o[1], cam.px(p, a * lam), C.a, 1.6); ctx.restore(); } ctx.restore();
        var v = q.v / 7, col = v > 0.05 ? '#7fd0ff' : v < -0.05 ? '#ff9a6a' : C.text; K.line(ctx, X, Y, foc[0], foc[1], 'rgba(255,255,255,0.4)', 1, [4, 5]);
        var m = cam.px(p, sm ? 3.6 : 2.6); N.keep(ctx, 'sat', { x: X - m, y: Y - m, w: 2 * m, h: 2 * m }, p.concat(cam.VP), function (pen) { S.draw(pen, { cam: cam, items: S.move(S.sat({ wing: 58 }), p, TO, sm ? 1.1 : 0.8), sun: [-0.4, -0.6, 0.62], shine: 0.4, amb: 0.45, shadow: 0 }); }); var to = cam.at(spot(at + 12)); if (to) { var ax = to[0] - X, ay = to[1] - Y, al = Math.hypot(ax, ay) || 1; K.arrow(ctx, X + ax / al * 28, Y + ay / al * 28, X + ax / al * 60, Y + ay / al * 60, C.you, 2.5); }
        L.pill(ctx, v > 0.05 ? 'מתקרב: הגלים צפופים' : v < -0.05 ? 'מתרחק: הגלים מרווחים' : 'לא מתקרב ולא מתרחק', A.x + A.w / 2, A.y + 16, col, { 'in': A }); if (heard === 2) L.pill(ctx, 'הצלילים כבויים. אפשר להדליק אותם בהגדרות.', A.x + A.w / 2, A.y + A.h - 14, C.b, { 'in': A });
      }); N.fade(ctx, A, sm ? 12 : 30);
      var P = L.graph(ctx, { x: B.x + (sm ? 0 : B.w * 0.02), y: B.y + (sm ? 4 : 26), w: B.w * (sm ? 1 : 0.6), h: B.h - (sm ? 6 : 26) }, { x: [-300, 300], y: [-200, 200], xt: [-300, -150, 0, 150, 300], yt: [-180, 0, 180], fy: function (x) { return (x > 0 ? '+' : x < 0 ? '\u2212' : '') + Math.abs(x); }, xn: sm ? null : 'שניות מהרגע הגבוה ביותר', xu: 'שניות', yn: 'השינוי בתדר, בקילו-הרץ', pad: sm ? [42, 26, 10, 22] : null }, C);
      K.line(ctx, P.x0, P.Y(0), P.x1, P.Y(0), 'rgba(255,255,255,0.35)', 1); L.curve(ctx, L.trace(P, function (x) { return N.pass(max, x).v / N.C * N.F * 1e6; }, -300, 300, 120), C.a, 2.6); K.line(ctx, P.X(at), P.y0, P.X(at), P.y1, 'rgba(255,255,255,0.3)', 1); K.dot(ctx, P.X(at), P.Y(kHz), 6, C.you);
      if (!sm) L.rows(ctx, B.x + B.w * 0.67, B.y + 42, B.w * 0.31, [['מתקרב בקצב', N.sgn(q.v, 1) + ' ק"מ בשנייה', C.text], ['השינוי בתדר', N.sgn(kHz, 0) + ' קילו-הרץ', C.you], ['המרחק', K.fmt(q.d, 0) + ' ק"מ', C.text]], C, 30);
      say((at < 0 ? K.fmt(-at, 0) + ' שניות לפני השיא' : at > 0 ? K.fmt(at, 0) + ' שניות אחרי השיא' : 'בשיא המעבר') + ': התדר שמגיע ' + (Math.abs(kHz) < 1 ? 'שווה למה ששודר' : (kHz > 0 ? 'גבוה' : 'נמוך') + ' ב-<b>' + K.fmt(Math.abs(kHz), 0) + ' קילו-הרץ</b> ממה ששודר') + '.');
    });
  });

  /* =====================================================================================
     4. Never out of sight: stations on the ground against relays high above.
     ===================================================================================== */
  var GEO = 42164 / 6371, WAYS = { mid: { p: [[20, 32]] }, north: { p: [[15.4, 78.2]] }, two: { p: [[15.4, 78.2], [2.5, -72]] }, geo: { r: [15, 135, -105] } };
  Campus.sim('t5-relay', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), way = 'mid', t = 0, memo = {};
    var c = api.choice({ label: 'מי מקשיב', options: [{ value: 'mid', label: 'קו רוחב 32' }, { value: 'north', label: 'סבאלברד' }, { value: 'two', label: 'שני קטבים' }, { value: 'geo', label: 'לווייני ממסר' }], value: 'mid', onChange: function (v) { way = v; } });
    var s = api.slider({ label: 'שעה', min: 0, max: 24, step: 0.05, value: 0, format: function (v) { return clock(v * 3600); }, onInput: function (v) { t = v * 3600; hold = 2.5; } }), hold = 0;
    var say = L.say(api), view = L.view(api, cv, { yaw: 24, pitch: 26, dist: 5, fov: 36, at: [0, 0, 0], upz: 1, min: -80, max: 88 });
    api.note('שלושה לווייני ממסר במסלול הגיאוסטציונרי, 35,786 ק"מ מעל קו המשווה. ההמתנה הממוצעת היא של פקודה דחופה שנולדה ברגע מקרי. הקצב לממסר חושב עם אותו משדר של 10 ואט, ועם צלחת של 5 מטר בממסר.');
    api.onState(function (q) { if (q.way) { way = q.way; c.set(way); } if (q.t != null) { t = q.t * 3600; s.set(q.t); hold = api.rec.own ? 0 : 6; } });      /* the hour of the text stays a while; where the reader starts the time by hand, it goes on at once */
    L.alive(api, function (dt) { if (!dt) return; if (hold > 0) { hold -= dt; return false; } t = (t + dt * 900) % 86400; s.roll(t / 3600); });
    function hits(g, i, w) { if (w.p) return N.far(w.p[i], g) < N.arc(10); var a = S.ll(g[0], g[1], 1.11), b = S.ll(w.r[i], 0, GEO), d = S.add(b, a, -1), l = S.len(d), u = S.scale(d, 1 / l), z = -S.dot(a, u); if (z < 0) return true; var m = S.add(a, u, z); return S.len(m) > 1.016; }
    function day(k) { if (memo[k]) return memo[k]; var w = WAYS[k], n = (w.p || w.r).length, on = [], tt, any = 0, gap = 0, long = 0, sq = 0; for (tt = 0; tt < 86400; tt += 20) { var g = spot(tt), y = false, i; for (i = 0; i < n; i++) y = y || hits(g, i, w); on.push(y); if (y) { any += 20; sq += gap * gap / 2; long = Math.max(long, gap); gap = 0; } else gap += 20; } sq += gap * gap / 2; long = Math.max(long, gap); if (w.p) any = N.day(w.p, 10, 0).any; return memo[k] = { on: on, any: any, long: long, mean: sq / 86400 }; }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.62), A = G[0], R = G[1], sm = L.small(cv), w = WAYS[way], geo = way === 'geo', cam = view(A, geo ? { dist: 27, pitch: 20 } : null), d = day(way), g = spot(t), sat = S.ll(g[0], g[1], 1.11), i, any = false, k;
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        S.stars(ctx, cam, { a: 0.5 }); N.globe(ctx, cam, [-10, 10], 0.34);
        if (geo) { var ring = []; for (k = 0; k <= 90; k++) ring.push(S.ll(k * 4, 0, GEO)); N.line(ctx, cam, ring, 'rgba(255,255,255,0.28)', 1.2, null, 'rgba(255,255,255,0.12)'); }
        var tail = []; for (k = 0; k <= 60; k++) { var z = spot(((t - k * 60) % 86400 + 86400) % 86400); tail.push(S.ll(z[0], z[1], 1.11)); } N.line(ctx, cam, tail, C.you, 2, null, 'rgba(255,211,107,0.3)');
        var b = cam.at(sat), vis = N.seen(cam, sat); (w.p || w.r).forEach(function (p, i) { var q3 = w.p ? S.ll(p[0], p[1]) : S.ll(p, 0, GEO), q = cam.at(q3), hit = hits(g, i, w), see = N.seen(cam, q3); any = any || hit; if (w.p) N.line(ctx, cam, N.circle(p[0], p[1], N.arc(10)), hit ? C.c : 'rgba(255,255,255,0.45)', hit ? 2.6 : 1.4); if (!q) return; if (hit && b && (vis || see)) K.line(ctx, q[0], q[1], b[0], b[1], C.c, 2.2, [5, 4]); if (see) { K.dot(ctx, q[0], q[1], geo ? 5 : 4.5, hit ? C.c : '#fff'); if (geo) K.ring(ctx, q[0], q[1], 9, hit ? C.c : 'rgba(255,255,255,0.5)', 1.6); } });
        if (b && vis) { K.dot(ctx, b[0], b[1], geo ? 6 : 10, 'rgba(255,211,107,0.3)'); K.dot(ctx, b[0], b[1], geo ? 3.4 : 5, C.you); }
        L.pill(ctx, clock(t) + (any ? ', יש קשר' : ', אין קשר'), A.x + A.w / 2, A.y + A.h - (sm ? 13 : 20), any ? C.c : C.d, { 'in': A });
      });
      var x = R.x + (sm ? 14 : 18), W = R.w - (sm ? 28 : 40), low = cv.low, all = !sm || low, y = R.y + (low ? 22 : sm ? 6 : 42), bh = low ? 14 : sm ? 13 : 24, rate = geo ? 20 : 400, per = d.any * rate / 1000, need = 3360; if (all) K.text(ctx, 'הקשר לאורך 24 שעות', x + W, y - (low ? 14 : 16), C.muted, K.SMALL, 'right', true);
      L.round(ctx, x, y, W, bh, 3, 'rgba(255,255,255,0.07)'); d.on.forEach(function (v, i) { if (v) L.rect(ctx, x + W * i / d.on.length, y, W / d.on.length + 0.6, bh, C.c); }); K.line(ctx, x + W * t / 86400, y - 4, x + W * t / 86400, y + bh + 4, C.you, 2); if (all) [0, 6, 12, 18, 24].forEach(function (k) { K.text(ctx, String(k), x + W * k / 24, y + bh + 13, C.muted, K.NUMS); });
      var rows = [['ביום', d.any > 80000 ? 'כמעט 24 שעות' : N.n(d.any / 60, 0) + ' דקות', C.text], [low ? 'פקודה דחופה מחכה' : sm ? 'המתנה: ממוצע, שיא' : 'פקודה דחופה מחכה, בממוצע', all ? wait(d.mean) : wait(d.mean) + ', ' + wait(d.long), d.mean > 1800 ? C.d : C.c]]; if (all) rows.push(['ובמקרה הגרוע', wait(d.long), d.long > 7200 ? C.d : C.c], ['קצב התמונות', '\u2066' + rate + '\u2069 מגה-ביט בשנייה', geo ? C.b : C.c]);
      var st = low ? 25 : sm ? 22 : 29, y2 = y + bh + (low ? 42 : sm ? 20 : 48); L.rows(ctx, x, y2, W, rows, C, st); if (all) L.meter(ctx, x, y2 + 4 * st + (low ? 2 : 6), W, 'תמונות שיורדות ביום', N.n(Math.min(999, per / need * 100), 0) + '%', per / need / 1.5, per >= need ? C.c : C.b, C, 1 / 1.5);
      say(({ mid: 'תחנה אחת בקו רוחב 32', north: 'תחנה אחת בסבאלברד', two: 'תחנה בכל קוטב', geo: 'שלושה לווייני ממסר' })[way] + (d.long < 60 ? ': פקודה דחופה <b>לא מחכה</b>.' : ': פקודה דחופה מחכה בממוצע <b>' + wait(d.mean) + '</b> ולכל היותר ' + wait(d.long) + '.') + ' הקשר מספיק ל-<b>' + N.n(per / need * 100, 0) + '%</b> מהתמונות של היום.');
    });
  });
})();
