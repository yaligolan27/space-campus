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
     5. One year of shadows: many short ones low, few long ones high, and the battery that each orbit needs.
     Both batteries stand before the same camera, and a cylinder is 50 watt-hours in both, as in t4-size.
     ===================================================================================== */
  Campus.sim('t4-year', function (host, api) {
    var V = window.Sat3, L = window.Lab, C = api.colors, cv = L.canvas(api, K.narrow() ? 1.05 : 0.56), t = 0, day = 0, YR = 365, PER = 1440 / S.T, geo = [], total = 0, k, still = H.still(cv, C), ONE = 50;
    /* minutes of shadow on every day of the year in the geostationary orbit: the Sun's height over the equator, day 0 = 1 January */
    for (k = 0; k < YR; k++) { var dec = 23.44 * Math.sin(2 * Math.PI * (k - 79) / 365.25), mn = K.eclipse(K.H_GEO, Math.abs(dec)) * 1436; geo.push(mn); if (mn > 0) total++; }
    var ROW = [['מסלול נמוך', S.te, function (d) { return d * PER; }, YR * PER, 'you'], ['גאוסטציונרי', 70, function (d) { var n = 0, i; for (i = 0; i < d; i++) if (geo[i] > 0) n++; return n; }, 90, 'a']];
    var lo = api.slider({ label: 'פריקה, מסלול נמוך', min: 10, max: 80, step: 1, value: 80, digits: 0, unit: '%' });
    var hi = api.slider({ label: 'פריקה, גאוסטציונרי', min: 10, max: 80, step: 1, value: 80, digits: 0, unit: '%' });
    var say = H.say(api.readout());
    api.note('אותו לוויין בשני המסלולים: 240 ואט בצל, סוללת ליתיום-יון. כל גליל הוא 50 ואט-שעה, ובצהוב מה שצל אחד מרוקן. כל קו בגרף הוא צל אחד, והגובה שלו הוא אורך הצל. במסלול הנמוך יש כל כך הרבה צללים שהקווים מתחברים.');
    api.onState(function (s) { if (s.lo) lo.set(s.lo); if (s.geo) hi.set(s.geo); });
    H.alive(api, function (dt) { t += dt; day = (day + dt * YR / 16) % (YR + 40); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = L.small(cv) && !cv.low, d = Math.min(YR, day), res = [], bat = [];
      ctx.clearRect(0, 0, w, h);
      ROW.forEach(function (R, i) {
        var y0 = i ? h * 0.52 : 6, hh = h * 0.44, D = (i ? hi : lo).value / 100, E = S.plan * R[1] / 60 / 0.9, cap = E / D, yrs = H.cycles(D) / R[3], goal = i ? 15 : S.years, ok = yrs >= goal * 0.985, col = C[R[4]];
        res.push([cap, yrs, ok]);
        /* the year */
        var o = { x0: nar ? 30 : 36, x1: w * 0.6, y0: y0 + 24, y1: y0 + hh - 20, xmin: 0, xmax: YR, ymin: 0, ymax: 80 }, P = H.plot(o), x;
        K.text(ctx, R[0], o.x1, y0 + 9, col, K.LABEL, 'right', true); K.text(ctx, K.fmt(Math.round(R[2](Math.floor(d)))) + ' צללים', o.x0, y0 + 9, C.text, '700 14px "Noto Sans Hebrew", sans-serif', 'left', true);
        o.yt = [0, 35, 70]; H.frame(ctx, o, C); H.ticks(ctx, o, C, null, function (v) { return String(v); }); K.line(ctx, o.x0, P.Y(35), o.x1, P.Y(35), 'rgba(255,255,255,0.07)', 1);
        if (!i) { H.rect(ctx, o.x0 + 1, P.Y(S.te), o.x1 - o.x0 - 2, o.y1 - P.Y(S.te), col + '26'); H.rect(ctx, o.x0 + 1, P.Y(S.te), P.X(d) - o.x0 - 1, o.y1 - P.Y(S.te), col + 'aa'); for (x = o.x0 + 3; x < P.X(d); x += 3) K.line(ctx, x, P.Y(S.te), x, o.y1, 'rgba(0,0,0,0.28)', 1); }
        else for (k = 0; k < YR; k++) if (geo[k] > 0) K.line(ctx, P.X(k + 0.5), o.y1, P.X(k + 0.5), P.Y(geo[k]), k < d ? col : col + '44', Math.max(0.8, (o.x1 - o.x0) / YR * 0.62));
        if (d < YR) K.line(ctx, P.X(d), o.y0, P.X(d), o.y1, C.text, 1.4);
        if (i) [['ינואר', 0.03], ['מרץ', 0.215], ['יוני', 0.46], ['ספטמבר', 0.725], ['דצמבר', 0.955]].forEach(function (q) { if (nar && q[1] !== 0.215 && q[1] !== 0.725) return; K.text(ctx, q[0], o.x0 + (o.x1 - o.x0) * q[1], o.y1 + 12, C.muted, K.SMALL, 'center', true); });
        /* the battery: as many cells as the depth of discharge asks for. The yellow part is what one shadow empties and the light fills again */
        var bx = w * (nar ? 0.62 : 0.615), bw = nar ? w - bx - 2 : w * 0.175, bh = nar ? hh - 52 : hh, ph = !i || geo[Math.floor(d) % YR] > 0 ? H.breath(t, i ? 3.2 : 1.6) : 0;
        bat.push({ q: { x: bx, y: y0, w: bw, h: bh }, N: K.clamp(Math.round(cap / ONE), 1, 64), D: D, fill: Math.round((1 - ph) * 10) / 10, col: ok ? C.c : C.b });
        var tx = nar ? bx + bw / 2 : w - 10, al = nar ? 'center' : 'right', ty = nar ? y0 + bh + 10 : y0 + hh / 2 - 10;
        K.text(ctx, K.fmt(H.tidy2(cap)) + (nar ? '' : ' ואט-שעה'), tx, ty, C.text, '700 ' + (nar ? 14 : 15) + 'px "Noto Sans Hebrew", sans-serif', al, true); if (nar) K.text(ctx, 'ואט-שעה', tx, ty + 15, C.text, K.SMALL, al, true);
        K.text(ctx, yr(yrs), tx, ty + (nar ? 31 : 21), ok ? C.c : C.b, K.SMALL, al, true);
      });
      still(bat.map(function (b) { return [b.N, b.D, b.fill, b.col].join(); }).join('/'), function (g) {
        bat.forEach(function (b) {
          var m = Math.max(2, Math.round(Math.sqrt(b.N / 2.4))), a = Math.ceil(b.N / m), c = H.eye(b.q, [0.9, -4.2, 1.9], [0, 0, 0.1], [[-0.46, -0.16, 0], [0.46, -0.16, 0], [-0.46, 0.16, 0.33], [0.46, 0.16, 0.33]], 0.02, true);
          V.draw(g, { cam: c, items: H.cells([0, 0, 0.012], 1, 1 - b.D, b.col, { n: a, m: m, count: b.N, used: b.D * b.fill, usedColor: C.you }), sun: [-0.45, -0.6, 0.85], shine: 0.35, amb: 0.36, shadow: 0 });
        });
      });
      function yr(v) { return v > 30 ? 'יותר מ-30 שנה' : v < 1 ? K.fmt(v * 12) + ' חודשים' : K.fmt(v, v < 10 ? 1 : 0) + ' שנים'; }
      say(!res[0][2] ? 'במסלול הנמוך הסוללה <b>נשחקת אחרי ' + yr(res[0][1]) + '</b>, והמשימה נמשכת 7 שנים. צריך לרוקן אותה פחות.' : !res[1][2] ? 'בגאוסטציונרי הסוללה מחזיקה רק ' + yr(res[1][1]) + ', והמשימה שם נמשכת 15.'
        : 'שתי הסוללות שורדות את המשימה: <b>' + K.fmt(H.tidy2(res[0][0])) + ' ואט-שעה</b> במסלול הנמוך, <b>' + K.fmt(H.tidy2(res[1][0])) + '</b> בגאוסטציונרי.');
    });
  });
})();
