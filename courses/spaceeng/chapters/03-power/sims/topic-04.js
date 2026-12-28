/* Space engineering, chapter 3, topic 4: batteries. The energy balance orbit after orbit, and the shadows of a whole year. Needs sims/00-kit.js (window.HN03) and the course kit. Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN03, S = H.SAT;

  /* =====================================================================================
     4. The balance has to close on every orbit: our satellite goes round the Earth, beside it stands its battery, and under them is the charge along
     fifteen orbits. Gold is light and violet is shadow, on the orbit and in the graph alike.
     ===================================================================================== */
  Campus.sim('t4-orbit', function (host, api) {
    var V = window.Sat3, L = window.Lab, C = api.colors, cv = L.canvas(api, K.narrow() ? 1.05 : 0.56), D = Math.PI / 180, TAU = 2 * Math.PI, N = 15, DAY = S.td / (S.te + S.td), ONE = 50, CELLS = S.wh / ONE, r = 1 + S.h / K.RE;
    var u = 0, turn = 0, wait = 0, way = {}, SUN = [-Math.cos(22.5 * D), -Math.sin(22.5 * D), 0], OUT = 180 + 180 * (1 - DAY), GLOBE = V.mul(V.turn([0, 1, 0], -8.2), V.turn([0, 0, 1], -118));
    var p = api.slider({ label: 'הלוויין צורך', min: 160, max: 320, step: 5, value: 240, digits: 0, unit: 'ואט', onInput: again });
    var pa = api.slider({ label: 'הלוחות נותנים באור', min: 300, max: 700, step: 1, value: 487, digits: 0, unit: 'ואט', onInput: again });
    var say = L.say(api);
    api.note('הסוללה של הלוויין שלנו: 800 ואט-שעה, וכל גליל הוא ' + ONE + '. 15 הקפות נמשכות קצת יותר מיממה. הקו המקווקו: 80%, עד לשם תכננו לרוקן אותה. הלוויין מוגדל מאוד, והתנועה שלו מהירה מאוד.');
    api.onState(function (s) { if (s.pa) pa.set(s.pa); if (s.p) p.set(s.p); again(); });
    api.keeps(function () { return u; }, function (v) { u = v; }, true);

    /* the charge in time, as a line of points [orbits, share]: up in the light, not above a full battery, and down in the shadow */
    function again() { u = L.STILL ? N : u % 1; wait = 0; }
    function plan() {
      var key = p.value + '|' + pa.value; if (way.key === key) return way;
      var net = pa.value - p.value / H.PATH_D, up = (net > 0 ? net * H.PATH_E : net * H.PATH_D) / 0.9 * S.td / 60, down = p.value / 0.9 * S.te / 60, ok = up >= down - 0.6, a = (ok ? Math.max(up, down) : up) / S.wh, b = down / S.wh, e = 1, k, pts = [[0, 1]], dead = null;
      for (k = 0; k < 4000 && dead == null; k++) {
        if (e + a > 1) { if (e < 1) pts.push([k + DAY * (1 - e) / a, 1]); e = 1; } else if (e + a <= 0) { dead = k - DAY * e / a; break; } else e += a;
        pts.push([k + DAY, e]); if (e <= b) { dead = k + DAY + (1 - DAY) * e / b; break; }
        e -= b; pts.push([k + 1, e]); if (ok && k > N) break;
      }
      if (dead != null) pts.push([dead, 0]);
      return way = { key: key, pts: pts, dead: dead, up: up, down: down, ok: ok, end: dead != null && dead < N ? dead : N };
    }
    function level(w, t) { var k = 1, P = w.pts; if (w.dead != null && t >= w.dead) return 0; while (k < P.length - 1 && P[k][0] < t) k++; var a = P[k - 1], b = P[k]; return a[1] + (b[1] - a[1]) * K.clamp((t - a[0]) / (b[0] - a[0] || 1), 0, 1); }

    /* the three parts: the Earth, the battery beside it or under it, and the graph */
    function boxes() {
      var B = L.split(cv, 0.56, 0.55, 0, 150), a = B[0], tall = a.w / a.h < 1.1;
      return tall ? { e: { x: a.x, y: a.y, w: a.w, h: a.h * 0.56 }, b: { x: a.x, y: a.y + a.h * 0.56, w: a.w, h: a.h * 0.44 }, g: B[1] } : { e: { x: a.x, y: a.y, w: a.w * 0.66, h: a.h }, b: { x: a.x + a.w * 0.66, y: a.y, w: a.w * 0.34, h: a.h }, g: B[1] };
    }
    function graph(ctx) { return L.graph(ctx, boxes().g, { x: [0, N], y: [0, 1], xt: [0, 3, 6, 9, 12, 15], yt: [0, 0.4, 0.8, 1], fy: function (v) { return K.fmt(v * 100) + '%'; }, yn: 'כמה טעונה הסוללה', xn: 'הקפות' }, C); }
    function now(w) { return Math.min(u, L.STILL && w.ok ? N - 0.6 : w.end); }       /* the moment that is shown, in orbits */
    var hand = api.grab(cv, [{ r: 20, at: function () { var P = graph(null), w = plan(); return [P.X(now(w)), P.Y(level(w, now(w)))]; }, set: function (x) { u = K.clamp(graph(null).XI(x), 0, plan().end); wait = 1.5; } }], { hint: 'גררו את הנקודה לאורך ההקפות' });

    V.onPhotos(function () { api.redraw(); });
    again();
    L.alive(api, function (dt) {
      if (L.STILL) return false; var w = plan(); turn += dt; if (wait > 0) { wait -= dt; if (u < w.end || w.ok) return true; }
      if (u < w.end) { u = Math.min(w.end, u + dt / 2.4); if (u >= w.end && !w.ok) wait = 3; }
      else if (w.ok) u -= 1; else if (w.dead == null || w.dead > N) u = 0;
      return true;
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = plan(), q = boxes(), t = now(w), off = w.dead != null && t >= w.dead, e = level(w, t), f = t % 1, lit = f < DAY && (t < N || !w.ok), k;
      ctx.clearRect(0, 0, cv.w, cv.h);

      /* the camera looks at the whole orbit, a little from the side, so that the Earth never hides the satellite */
      var E = q.e, R0 = Math.min(E.h / 2 - 15, (E.w - 46) / 2 - 12) / r, d = Math.hypot(1, Math.min(E.w, E.h) / 2 / Math.tan(13 * D) / R0), c = V.orbitCam({ x: E.x, y: E.y, w: E.w, h: E.h, yaw: -76, pitch: 12, dist: d, fov: 26, upz: 1, shift: [17 / E.w, 0], near: 0.3, far: 90 });
      function at(a) { return [-r * Math.cos(a * D), 0, -r * Math.sin(a * D)]; }
      function arc(a, b) { var o = [], i; for (i = 0; i <= 80; i++) o.push(at(a + (b - a) * i / 80)); return o; }
      var mid = c.at([0, 0, 0]);
      H.sun(ctx, E.x + 15, mid[1], 9, C); [-0.5, 0, 0.5].forEach(function (y) { K.arrow(ctx, E.x + 32, mid[1] + y * R0, Math.max(E.x + 46, mid[0] - R0 * (r + 0.06 - Math.abs(y) * 0.24) - 7), mid[1] + y * R0, C.you + 'cc', 2); });
      V.path(ctx, c, arc(OUT, OUT + 360 * DAY), C.you, 3); V.path(ctx, c, arc(OUT + 360 * DAY, OUT + 360), C.e, 4.5);
      L.keep(ctx, 'earth', E, [V.ready], function (x) { V.draw(x, { cam: c, items: [V.earthBall([0, 0, 0], 1, GLOBE)], sun: SUN, shadow: 0, amb: 0.09, shine: 0.3 }); });
      /* the satellite: its camera to the Earth, and as long as it works its wings follow the Sun */
      var a = OUT + 360 * f, at0 = at(a), body = V.mul(V.turn([0, 1, 0], 90 - a), V.turn([0, 0, 1], 52)), s = V.apply(V.back(body), SUN), items = V.sat({ wing: off ? 40 : Math.atan2(-s[0], -s[2]) / D });
      items.forEach(function (i) { if (i.k === 2 && lit && !off) { i.e = '#2f7bf0'; i.ek = 0.55; } });
      /* only the small place around the satellite is painted: the same camera, through a smaller window */
      var o = c.at(at0), m = Math.ceil(R0 * 1.15), mx = Math.round(o[0] - m / 2), my = Math.round(o[1] - m / 2);
      var c1 = V.orbitCam({ x: mx, y: my, w: m, h: m, yaw: -76, pitch: 12, dist: d, fov: 2 * Math.atan(Math.tan(13 * D) * m / Math.min(E.w, E.h)) / D, upz: 1, shift: [(E.x + E.w / 2 + 17 - mx) / m - 0.5, (E.y + E.h / 2 - my) / m - 0.5], near: 0.3, far: 90 });
      V.draw(ctx, { cam: c1, items: V.move(items, at0, off ? V.mul(body, V.turn(V.unit([1, 0.4, 0.6]), turn * 50)) : body, 0.21), sun: lit ? SUN : c.f, shadow: 0, amb: off ? 0.1 : lit ? 0.2 : 0.14, shine: lit ? 0.45 : 0.08, earth: V.scale(at0, -1) });

      /* the battery, as full as it is now */
      var Q = q.b, col = e > 0.5 ? C.c : C.b, low = Q.w / Q.h > 1.5, z = low ? { x: Q.x + Q.w * 0.42, y: Q.y + 6, w: Q.w * 0.5, h: Q.h - 14 } : { x: Q.x + 2, y: Q.y + 50, w: Q.w - 8, h: Q.h - 62 }, eye = H.eye(z, [0.9, -4.2, 1.7], [0, 0, 0.1], [[-0.22, -0.12, -0.02], [0.22, -0.12, -0.02], [-0.22, 0.12, 0.34], [0.22, 0.12, 0.34]], 0.02, true);
      L.keep(ctx, 'cells', z, [Math.round(e * 100), col], function (x) { V.draw(x, { cam: eye, items: H.cells([0, 0, 0], 1, Math.round(e * 100) / 100, col, { n: 6, m: 3, count: CELLS }), sun: [-0.45, -0.6, 0.85], shine: 0.35, amb: 0.36, shadow: 0 }); });
      var top = eye.at([0, 0, 0.36]), tx = low ? Q.x + Q.w * 0.26 : top[0], ty = low ? Q.y + Q.h / 2 - 9 : Math.max(Q.y + 14, top[1] - 44);
      K.text(ctx, K.fmt(e * 100) + '%', tx, ty, off ? C.b : C.text, '700 22px "Noto Sans Hebrew", sans-serif', 'center'); K.text(ctx, off ? 'הלוויין נכבה' : lit ? (e >= 0.9995 ? 'באור: מלאה' : 'באור: מתמלאת') : 'בצל: מתרוקנת', tx, ty + 21, off ? C.b : lit ? C.you : C.e, K.LABEL, 'center', true);

      /* its charge along the orbits: what was, and paler what will be */
      var P = graph(ctx), i; for (k = 0; k < N; k++) L.rect(ctx, P.X(k + DAY), P.y0, P.X(k + 1) - P.X(k + DAY), P.y1 - P.y0, C.e + '24');
      K.line(ctx, P.x0, P.Y(0.8), P.x1, P.Y(0.8), C.muted, 1.5, [6, 5]);
      function line(from, to, wide, pale) {
        for (i = 1; i < w.pts.length; i++) {
          var A = w.pts[i - 1], B = w.pts[i], x0 = Math.max(from, A[0]), x1 = Math.min(to, B[0]); if (x1 <= x0) continue;
          L.curve(ctx, [[P.X(x0), P.Y(level(w, x0))], [P.X(x1), P.Y(level(w, x1))]], (A[0] % 1 >= DAY - 1e-6 ? C.e : C.you) + pale, wide);
        }
      }
      line(t, w.end, 2, '80'); line(0, t, 3, '');
      if (!w.ok && w.dead > N) K.text(ctx, 'ריקה אחרי ' + H.span(w.dead * S.T / 60), P.x1 - 6, P.y1 - 12, C.b, K.SMALL, 'right', true);
      if (w.dead != null && w.dead < N) { K.dot(ctx, P.X(w.dead), P.y1, 5, C.b); if (!off) K.text(ctx, 'כאן הוא נכבה', P.X(w.dead) + 9, P.y1 - 12, C.b, K.SMALL, 'left', true); }
      K.dot(ctx, P.X(t), P.Y(e), 6.5, C.text); hand.paint(ctx, C.text);

      var gap = w.down - w.up, hours = w.dead == null ? null : w.dead * S.T / 60;
      say('בצל יוצאים מהסוללה ' + K.fmt(w.down) + ' ואט-שעה, ובאור אפשר להחזיר ' + K.fmt(Math.max(0, w.ok ? Math.max(w.up, w.down) : w.up)) + '. ' + (w.ok ? '<b>המאזן נסגר</b>, והסוללה מתמלאת בכל הקפה.' : '<b>המאזן לא נסגר:</b> חסרים ' + K.fmt(gap) + ' ואט-שעה בכל הקפה' + (hours == null ? '.' : ', והסוללה מתרוקנת אחרי ' + H.span(hours) + '.') + ' הלוחות היו צריכים לתת ' + K.fmt(H.pArray(p.value, S.te, S.td)) + ' ואט.'));
    });
  });

  /* =====================================================================================
     5. A year of shadows. The Earth, the orbit of our satellite, the geostationary orbit and the shadow stand here at one scale, seen from the side of the
     equator with the north above. The Sun climbs and sinks through the year, and the shadow swings the other way: close to the Earth it always covers the
     low satellite, and far away it meets the high one only around March and September. Under each satellite stand its shadows and its battery.
     Both batteries stand before the same camera, and a cylinder is 50 watt-hours in both, as in t4-size.
     ===================================================================================== */
  Campus.sim('t4-year', function (host, api) {
    var V = window.Sat3, L = window.Lab, C = api.colors, cv = L.canvas(api, 0.78), D = Math.PI / 180, TAU = 2 * Math.PI, YR = 365, ONE = 50, PER = 1440 / S.T, GEO = K.R_GEO / K.RE, LEO = 1 + S.h / K.RE, SIDE = 22.5 * D, UP = 12.5 * D;
    var day = L.STILL ? YR : 0, wait = 0, stay = false, lap = 0, t = 0, long = [], night = [], n = 0, k, cells = {}, MONTH = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'], FIRST = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365];
    /* the Sun's height over the equator on every day of the year (day 0 is 1 January; the Earth is nearest to the Sun on the 4th and moves a little faster then), and with it how many minutes of shadow there are that night in the geostationary orbit */
    function dec(d) { return Math.asin(0.3978 * Math.sin(TAU * (d - 78.6) / 365.25 + 0.0334 * (Math.sin(TAU * (d - 3) / 365.25) - 0.965))) / D; }
    for (k = 0; k <= YR; k++) { var mn = k < YR ? K.eclipse(K.H_GEO, Math.abs(dec(k))) * 1436 : 0; long.push(mn); night.push(n); if (mn > 0) n++; }
    var lo = api.slider({ label: 'פריקה, מסלול נמוך', min: 10, max: 80, step: 1, value: 80, digits: 0, unit: '%' });
    var hi = api.slider({ label: 'פריקה, גאוסטציונרי', min: 10, max: 80, step: 1, value: 80, digits: 0, unit: '%' });
    var when = api.slider({ label: 'התאריך', min: 0, max: YR, step: 1, value: day, format: date, onInput: function (v) { day = v; wait = 12; } });
    var say = L.say(api);
    api.note('כדור הארץ, שני המסלולים והצל באותו קנה מידה, והצל מפושט לגליל. הלוויינים מוגדלים מאוד. הלוויין הגבוה מצויר בכל לילה ברגע שהוא מול השמש. אותו לוויין בשני המסלולים: 240 ואט בצל, סוללת ליתיום-יון. כל גליל הוא 50 ואט-שעה.');
    api.onState(function (s) { if (s.lo) lo.set(s.lo); if (s.geo) hi.set(s.geo); stay = s.day != null; if (stay || L.STILL) when.set(stay ? s.day : YR); wait = 0; });
    api.keeps(function () { return [Math.round(day), stay]; }, function (v) { day = v[0]; stay = v[1]; when.roll(day); }, true);
    function date(v) { v = Math.min(YR - 1, Math.floor(v)); var m = 0; while (v >= FIRST[m + 1]) m++; return (v - FIRST[m] + 1) + ' ב' + MONTH[m]; }
    function years(v) { return v > 30 ? 'יותר מ-30 שנה' : v < 1 ? K.fmt(v * 12) + ' חודשים' : K.fmt(v, v < 10 ? 1 : 0) + ' שנים'; }

    /* the picture above, and under it a half for each orbit */
    function geo() {
      var w = cv.w, h = cv.h, top = Math.round(h * 0.54), R = Math.min(w / 9.2, top / 3.3), all = (w - 66) / 2 / GEO; if (R > all && R * 0.8 < all) R = all; var x = w - GEO * R - Math.max(26, R * 0.62);
      return { w: w, h: h, top: top, R: R, x: x, y: top * 0.5, half: [{ x: 4, w: w / 2 - 14 }, { x: w / 2 + 10, w: w / 2 - 14 }] };
    }
    /* a point of the scene (x away from the Sun, y away from us, z to the north, in radii of the Earth) on the picture. We look from far away, a little from above */
    function at(G, x, y, z) { return [G.x + G.R * x, G.y - G.R * (z * Math.cos(UP) + y * Math.sin(UP))]; }
    var hand = api.grab(cv, [{ r: 14, at: function () { var q = geo().half[1]; return [q.x + q.w * day / YR, geo().top + 29]; }, hit: function (x, y) { var G = geo(), q = G.half[x > G.w / 2 ? 1 : 0]; return Math.abs(y - G.top - 29) < 22 && x > q.x - 10 && x < q.x + q.w + 10 ? Math.abs(y - G.top - 29) : Infinity; },
      set: function (x) { var G = geo(), q = G.half[x > G.w / 2 ? 1 : 0]; when.set(Math.round(K.clamp((x - q.x) / q.w, 0, 1) * YR)); } }], { hint: 'גררו את התאריך' });
    V.onPhotos(function () { api.redraw(); });
    L.alive(api, function (dt) {
      if (!dt) return; t += dt; lap = (lap + dt / 2.6) % 1; if (hand.held) return; if (wait > 0) { wait -= dt; stay = false; return; } if (stay) return;
      if (day >= YR) day = 0; else { day = Math.min(YR, day + dt * YR / 26); if (day >= YR) wait = 3; } when.roll(Math.round(day));
    });

    api.onDraw(function () {
      var ctx = cv.ctx, G = geo(), w = G.w, h = G.h, R = G.R, d = dec(day) * D, i = Math.min(YR, Math.floor(day)), dark = long[i] > 0, q, p, a;
      ctx.clearRect(0, 0, w, h);
      /* the shadow: as wide as the Earth, and away from the Sun */
      var ux = Math.cos(d), uy = Math.sin(d) * Math.cos(UP), l = Math.hypot(ux, uy), far = (w - G.x) / R + 2; ux /= l; uy /= l;
      function beam(s, v) { return [G.x + R * (ux * s - uy * v), G.y + R * (uy * s + ux * v)]; }
      var off = Math.min((G.x - 13) / ux, (G.y - 10) / Math.max(1e-6, Math.abs(uy))); H.sun(ctx, G.x - ux * off, G.y - uy * off, 7, C);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, G.top); ctx.clip();
      var g = ctx.createLinearGradient(G.x, G.y, beam(far, 0)[0], beam(far, 0)[1]); g.addColorStop(0, C.e + 'e0'); g.addColorStop(0.72, C.e + '66'); g.addColorStop(1, C.e + '18');
      ctx.globalAlpha = 0.5; ctx.fillStyle = g; ctx.beginPath(); [[0, -1], [far, -1], [far, 1], [0, 1]].forEach(function (v) { p = beam(v[0], v[1]); ctx.lineTo(p[0], p[1]); }); ctx.fill(); ctx.globalAlpha = 1;
      /* the light that just passes the Earth: gold up to there, and then the edge of the shadow */
      [-1, 1].forEach(function (v) { a = beam(-9, v); p = beam(0, v); q = beam(far, v); K.line(ctx, a[0], a[1], p[0], p[1], C.you + '88', 1.3); K.line(ctx, p[0], p[1], q[0], q[1], C.e, 1.3); });

      /* the geostationary orbit: its far half behind the Earth, its near half before it */
      function ring(a0, a1, color, wide) { var cut = G.x - GEO * R < 0 ? ctx.createLinearGradient(0, 0, G.x, 0) : null; if (cut) { cut.addColorStop(0, color.slice(0, 7) + '00'); cut.addColorStop(1, color); } ctx.save(); ctx.strokeStyle = cut || color; ctx.lineWidth = wide; ctx.beginPath(); for (k = 0; k <= 60; k++) { a = a0 + (a1 - a0) * k / 60; p = at(G, GEO * Math.cos(a), GEO * Math.sin(a), 0); ctx.lineTo(p[0], p[1]); } ctx.stroke(); ctx.restore(); }
      ring(0, Math.PI, C.you + 'aa', 1.6);
      var E = { x: Math.floor(G.x - 1.25 * R), y: Math.floor(G.y - 1.25 * R), w: Math.ceil(2.5 * R) + 1, h: Math.ceil(2.5 * R) + 1 }, step = 2 * Math.round(d / D / 2);
      L.keep(ctx, 'earth', E, [V.ready, step], function (x) {
        var e = [0, -Math.cos(UP) * 60, Math.sin(UP) * 60];
        V.draw(x, { cam: V.camera({ x: E.x, y: E.y, w: E.w, h: E.h, eye: e, at: [0, 0, 0], up: [0, 0, 1], fov: 2 * Math.atan(E.h / 2 / R / 60) / D, near: 58, far: 62, shift: [(G.x - E.x) / E.w - 0.5, (G.y - E.y) / E.h - 0.5] }), items: [V.earthBall([0, 0, 0], 1, V.turn([0, 0, 1], -152))], sun: [-Math.cos(step * D), 0, Math.sin(step * D)], shadow: 0, amb: 0.1, shine: 0.3 });
      });
      ring(Math.PI, TAU, C.you + 'dd', 2.2);
      if (dark) { a = Math.asin(Math.sqrt(Math.max(0, 1 - Math.pow(GEO * Math.sin(d), 2))) / GEO); ring(-a, a, C.e, 5); }

      /* the low orbit goes over the poles, 22.5 degrees from the line to the Sun */
      function low(b) { return at(G, LEO * Math.cos(b) * Math.cos(SIDE), LEO * Math.cos(b) * Math.sin(SIDE), LEO * Math.sin(b)); }
      function arc(b0, b1, color, wide) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = wide; ctx.beginPath(); for (k = 0; k <= 60; k++) { p = low(b0 + (b1 - b0) * k / 60); ctx.lineTo(p[0], p[1]); } ctx.stroke(); ctx.restore(); }
      var mid = -Math.atan2(Math.sin(d), Math.cos(d) * Math.cos(SIDE)), c = Math.hypot(Math.cos(d) * Math.cos(SIDE), Math.sin(d)), hf = Math.acos(K.clamp(Math.sqrt(1 - 1 / LEO / LEO) / c, -1, 1));
      arc(mid + hf, mid + TAU - hf, C.you, 2.6); arc(mid - hf, mid + hf, C.e, 4);
      ctx.restore();

      /* the satellites: one picture for each light, and laid down where it is needed */
      var z = Math.max(9.5, R * 0.2), all = ctx.canvas.sats || (ctx.canvas.sats = {}), side = Math.ceil(z * 5);
      function body(name, light) {
        var u = Math.min(2.5, Math.max(1, ctx.getTransform().a)), o = all[name + light] || (all[name + light] = document.createElement('canvas')), key = [side, u, V.ready].join(), x; if (o.key === key) return o;
        o.key = key; o.width = o.height = Math.ceil(side * u); o.ground = 'ball'; x = o.getContext('2d'); x.setTransform(u, 0, 0, u, 0, 0);
        V.draw(x, { cam: V.orbitCam({ x: 0, y: 0, w: side, h: side, yaw: 118, pitch: 24, dist: 60, at: [0, 0, 0.1], fov: 2 * Math.atan(side / z / 2 / 60) / D, near: 40, far: 80 }), items: V.sat({ wing: 28 }), sun: V.unit([-0.35, 0.8, -0.6]), shine: light ? 0.5 : 0.1, amb: light ? 0.3 : 0.1, shadow: 2.4 });
        if (!light) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.5; x.fillStyle = '#0b0a1c'; x.fillRect(0, 0, side, side); }
        return o;
      }
      var b = mid + hf + lap * TAU, inD = lap > 1 - hf / Math.PI; if (L.STILL) { b = mid; inD = true; }
      [[low(b), !inD], [at(G, GEO, 0, 0), !dark]].forEach(function (o) { ctx.drawImage(body('s', o[1]), o[0][0] - side / 2, o[0][1] - side / 2, side, side); });

      L.pill(ctx, date(day), w - 2, 11, C.text, { align: 'right', font: K.LABEL, bg: C.bg, h: 20 });
      /* its name: farther from the Earth when the shadow lies flat, and nearer when it is steep, so that no line of the orbit passes through the words */
      K.text(ctx, 'הצל של כדור הארץ', G.x + R * (3.7 - 5 * Math.max(0, Math.abs(uy) - 0.17)), G.y + R * 2.3 * uy, C.text, K.SMALL, 'center', true);

      /* under each satellite: its shadows since January, and its battery. Yellow is what one shadow takes out */
      var res = [], bat = [];
      [[lo, 35, Math.floor(day * PER), YR * PER, 7, 'מסלול נמוך'], [hi, 70, night[i], n, 15, 'גאוסטציונרי']].forEach(function (o, j) {
        var B = G.half[j], y = G.top, x1 = B.x + B.w, dod = o[0].value / 100, cap = S.plan * o[1] / 60 / 0.9 / dod, yrs = H.cycles(dod) / o[3], ok = yrs >= o[4] * 0.985, col = ok ? C.c : C.b, m = B.x + B.w * day / YR;
        res.push([cap, yrs, ok]);
        K.text(ctx, o[5], x1, y + 8, C.text, K.LABEL, 'right', true); K.text(ctx, Campus.one(K.fmt(o[2]) + ' צללים'), B.x, y + 8, C.e, '700 14px "Noto Sans Hebrew", sans-serif', 'left', true);
        L.rect(ctx, B.x, y + 24, B.w, 10, C.e + '1f');
        if (!j) { L.rect(ctx, B.x, y + 24, B.w, 10, C.e + '3a'); L.rect(ctx, B.x, y + 24, m - B.x, 10, C.e); }
        else for (k = 0; k < YR; k++) if (long[k] > 0) L.rect(ctx, B.x + B.w * k / YR, y + 24, B.w / YR + 0.4, 10, k < day ? C.e : C.e + '66');
        K.line(ctx, m, y + 21, m, y + 37, C.text, 2);
        var by = y + 40, bh = h - by - 4, bw = Math.min(B.w * 0.46, bh * 1.15), pulse = L.STILL ? 0 : !j ? (inD ? (lap - 1 + hf / Math.PI) / (hf / Math.PI) : 1 - Math.min(1, lap / (1 - hf / Math.PI) * 1.25)) : dark ? H.breath(t, 1.5) : 0;
        bat.push({ q: { x: B.x, y: by, w: bw, h: bh }, N: K.clamp(Math.round(cap / ONE), 1, 64), D: dod, fill: Math.round((1 - pulse) * 10) / 10 });
        var tx = x1, ty = by + bh / 2 - 18;
        K.text(ctx, K.fmt(H.tidy2(cap)) + ' ואט-שעה', tx, ty, C.text, '700 15px "Noto Sans Hebrew", sans-serif', 'right', true); K.text(ctx, (yrs > 30 ? '' : 'מחזיקה ') + years(yrs), tx, ty + 20, col, K.SMALL, 'right', true); K.text(ctx, j ? 'צל: עד 70 דקות' : 'צל: 35 דקות', tx, ty + 39, C.muted, K.SMALL, 'right', true);
      });
      /* one scale for both: near enough for a battery of 18 cylinders, and farther for a larger one */
      function rows(N) { return Math.max(2, Math.round(Math.sqrt(N / 2.4))); }
      var wide = Math.max.apply(null, [0.25].concat(bat.map(function (o) { return Math.ceil(o.N / rows(o.N)) * H.STEP / 2 + 0.02; })));
      bat.forEach(function (o) {
        var m = rows(o.N), u = Math.min(2.5, Math.max(1, ctx.getTransform().a)), q = o.q, W = Math.ceil(q.w) + 8, H1 = Math.ceil(q.h) + 6, key = [o.N, o.D, o.fill, wide, W, H1, u, C.text].join(), pic = cells[key], x;
        if (!pic) {
          if (Object.keys(cells).length > 40) cells = {};
          pic = cells[key] = document.createElement('canvas'); pic.width = Math.ceil(W * u); pic.height = Math.ceil(H1 * u); pic.ground = ''; x = pic.getContext('2d'); x.setTransform(u, 0, 0, u, 0, 0);
          V.draw(x, { cam: H.eye({ x: 4, y: 2, w: q.w, h: q.h }, [0.9, -4.2, 1.9], [0, 0, 0.1], [[-wide, -0.12, 0], [wide, -0.12, 0], [-wide, 0.12, 0.33], [wide, 0.12, 0.33]], 0.02, true), items: H.cells([0, 0, 0.012], 1, 1 - o.D, C.c, { n: Math.ceil(o.N / m), m: m, count: o.N, used: o.D * o.fill, usedColor: C.you }), sun: [-0.45, -0.6, 0.85], shine: 0.35, amb: 0.36, shadow: 0 });
        }
        ctx.drawImage(pic, q.x - 4, q.y - 2, W, H1);
      });
      hand.paint(ctx, C.text);
      say(!res[0][2] ? 'במסלול הנמוך הסוללה <b>נשחקת אחרי ' + years(res[0][1]) + '</b>, והמשימה נמשכת 7 שנים. צריך לרוקן אותה פחות.' : !res[1][2] ? 'בגאוסטציונרי הסוללה מחזיקה רק ' + years(res[1][1]) + ', והמשימה שם נמשכת 15.'
        : 'שתי הסוללות שורדות את המשימה: <b>' + K.fmt(H.tidy2(res[0][0])) + ' ואט-שעה</b> במסלול הנמוך, <b>' + K.fmt(H.tidy2(res[1][0])) + '</b> בגאוסטציונרי.');
    });
  });
})();
