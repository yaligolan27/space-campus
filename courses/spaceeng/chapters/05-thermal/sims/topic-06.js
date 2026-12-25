/* Space engineering, chapter 5, topic 6: the tool box. A heat pipe against a metal bar, shutters that open by themselves, the five sheets
   of the Webb telescope, and a test in a chamber without air.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-heat.js (Heat) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat, D = L.D, BIG = '800 24px "Noto Sans Hebrew", sans-serif';

  /* =====================================================================================
     1. The same heat over the same distance: a bar, and a pipe with a drop of liquid.
     ===================================================================================== */
  Campus.sim('t6-pipe', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.56), t = 0;
    var q = api.slider({ label: 'חום שעובר', min: 5, max: 200, step: 5, value: 50, digits: 0, unit: 'ואט' });
    var l = api.slider({ label: 'המרחק', min: 0.2, max: 2, step: 0.1, value: 1, digits: 1, unit: 'מטר' });
    var say = L.say(api);
    api.note('המוט מאלומיניום, בשטח חתך של 4 סנטימטרים רבועים. צינור החום באותו עובי, עם מעט אמוניה. הקצה הקר מוחזק ב-10 מעלות. הציור אינו לפי המידה.');
    api.onState(function (s) { if (s.q) q.set(s.q); if (s.l) l.set(s.l); });
    function bar() { return q.value * l.value / (167 * 4e-4); } function pipe() { return 0.8 + q.value * 0.025; } function room() { return 260 / l.value; }      /* 260 watt-meters: more dries the wick */
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), W = cv.w, h = cv.h, dB = bar(), dP = pipe(), use = Math.round(q.value / room() * 100), dry = use > 100, k, x0 = sm ? 14 : 40, x1 = W - (sm ? 14 : 40), hb = h * 0.15, yb = h * 0.22, yp = h * 0.62, hp = h * (sm ? 0.25 : 0.24);
      ctx.clearRect(0, 0, W, h); if (dry) dP = pipe() + (q.value - room()) * 2.5;
      /* the bar, colored by the temperature along it */
      var g = ctx.createLinearGradient(x0, 0, x1, 0); for (k = 0; k <= 12; k++) g.addColorStop(k / 12, H.col(10 + dB * (1 - k / 12))); L.round(ctx, x0, yb, x1 - x0, hb, 6, g); K.text(ctx, 'מוט אלומיניום', x1, yb - 14, C.text, K.LABEL, 'right', true);
      for (k = 0; k < 16; k++) { var u = (t * 0.1 + k / 16) % 1; K.dot(ctx, x0 + (x1 - x0) * u, yb + hb * (0.25 + 0.5 * L.rnd(k, 1)), 2.6, 'rgba(255,255,255,0.55)'); }
      L.pill(ctx, H.deg(10 + dB), x0 + 34, yb + hb / 2, '#fff', { font: K.LABEL }); L.pill(ctx, H.deg(10), x1 - 26, yb + hb / 2, '#fff', { font: K.LABEL });
      /* the pipe, cut open */
      K.text(ctx, 'צינור חום', x1, yp - 14, C.text, K.LABEL, 'right', true); K.text(ctx, 'הפתיל מנוצל ב-' + use + '%', (x0 + x1) / 2, yp - 14, dry ? '#ff9c66' : '#9fd0ff', K.LABEL, 'center', true); L.round(ctx, x0, yp, x1 - x0, hp, 14, '#8f99a8'); L.round(ctx, x0 + 5, yp + 5, x1 - x0 - 10, hp - 10, 10, '#101722'); var wk = Math.max(9, hp * 0.17);
      g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, dry ? '#5a4a3a' : '#2f6fb5'); g.addColorStop(0.35, '#2f6fb5'); g.addColorStop(1, '#4f9fe8'); [yp + 5, yp + hp - 5 - wk].forEach(function (y) { L.rect(ctx, x0 + 10, y, x1 - x0 - 20, wk, g); for (k = 0; k < 40; k++) L.rect(ctx, x0 + 12 + (x1 - x0 - 26) * k / 40, y, 1, wk, 'rgba(255,255,255,0.13)'); });
      var n = Math.round(K.clamp(q.value / 5, 5, 34)), mid0 = yp + 5 + wk + 4, mid1 = yp + hp - 9 - wk; for (k = 0; k < n; k++) { u = (t * 0.42 + k / n) % 1; K.dot(ctx, x0 + 18 + (x1 - x0 - 36) * u, mid0 + (mid1 - mid0) * L.rnd(k, 2), 3, H.css(10 + dP * (1 - u) + 25, 0.95)); }
      for (k = 0; k < 12; k++) { u = (t * 0.13 + k / 12) % 1; if (dry && u > 0.68) continue; [yp + 5 + wk / 2, yp + hp - 5 - wk / 2].forEach(function (y) { K.dot(ctx, x1 - 14 - (x1 - x0 - 28) * u, y, 2.6, '#bfe3ff'); }); }
      if (!dry) L.pill(ctx, 'אדים אל הצד הקר', (x0 + x1) / 2, (mid0 + mid1) / 2, '#ffd9b0', { h: 19 }); else L.pill(ctx, 'הפתיל מתייבש, הנוזל לא חוזר', (x0 + x1) / 2, (mid0 + mid1) / 2, '#ff9c66', { h: 19 }); if (!sm) K.text(ctx, 'הנוזל חוזר לבד בפתיל, דרך הדפנות', (x0 + x1) / 2, yp + hp + 14, '#9fd0ff', K.SMALL, 'center', true);
      L.pill(ctx, H.deg(10 + dP), x0 + 34, yp + hp / 2, '#fff', { font: K.LABEL }); L.pill(ctx, H.deg(10), x1 - 26, yp + hp / 2, '#fff', { font: K.LABEL });
      for (k = -1; k <= 1; k++) { K.arrow(ctx, x0 + 14 + (k + 1) * 14, yp - 26, x0 + 14 + (k + 1) * 14, yp - 5, '#ff7a4a', 2.4); K.arrow(ctx, x0 + 14 + (k + 1) * 14, yb - 24, x0 + 14 + (k + 1) * 14, yb - 4, '#ff7a4a', 2.4); }
      say('כדי להעביר ' + K.fmt(q.value, 0) + ' ואט למרחק ' + K.fmt(l.value, 1) + ' מטר צריך מוט אלומיניום הפרש של <b>' + K.fmt(dB, 0) + ' מעלות</b>, וצינור חום <b>' + K.fmt(dP, 1) + '</b>.' + ' הפתיל מנוצל ב-<b>' + use + '%</b>' + (dry ? ', וזה כבר לא מספיק להחזיר את הנוזל.' : '.'));
    });
  });

  /* =====================================================================================
     2. Shutters over the radiator, opened by springs of two metals.
     ===================================================================================== */
  Campus.sim('t6-louver', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.58), t = 0;
    var q = api.slider({ label: 'חום מבפנים', min: 40, max: 200, step: 5, value: 125, digits: 0, unit: 'ואט' });
    var on = true, tg = api.toggle({ label: 'תריסים', value: true, onChange: function (v) { on = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: -58, pitch: 12, dist: 2.7, fov: 34, at: [0, 0, 0] });
    api.note('מקרן של 0.6 מטר רבוע. תריסים סגורים מורידים את הפליטה ל-0.14, ופתוחים מאפשרים 0.74. הקפיצים מתחילים לפתוח ב-10 מעלות ומסיימים ב-25.');
    api.onState(function (s) { if (s.q) q.set(s.q); if (s.on != null) { on = !!s.on; tg.set(on); } });
    function open(T) { return K.clamp((T - 10) / 15, 0, 1); }
    function solve(Q, sh) { if (!sh) return H.body(Q, 0.6); var a = -120, b = 200, k; for (k = 0; k < 50; k++) { var m = (a + b) / 2, e = 0.14 + 0.6 * open(m), out = (e * 0.6 + 0.122) * H.w(m) - 27 - 62 * e * 0.6; if (out < Q) a = m; else b = m; } return a; }
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.54), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), T = solve(q.value, on), u = on ? open(T) : 1, k, N = 9, items = [], e = on ? 0.14 + 0.6 * u : 0.8, w = e * 0.6 * H.w(T);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      items.push({ m: 'box', M: S.mat([0, 0.06, 0], null, [1.1, 0.1, 1.1]), sz: [1.1, 0.1, 1.1], c: '#f0ae38', k: 1, metal: 0.9, r: 0.27, rep: [2, 2] }); items.push({ m: 'box', M: S.mat([0, 0, 0], null, [0.92, 0.02, 0.92]), c: H.col(T), e: H.col(T), ek: 0.45, r: 0.5 });
      if (on) { for (k = 0; k < N; k++) items.push({ m: 'box', M: S.mat([0, -0.055, (k - 4) * 0.1], S.turn([1, 0, 0], u * 88), [0.9, 0.006, 0.098]), c: '#d5dbe5', metal: 0.92, r: 0.16 }); [-0.47, 0.47].forEach(function (x) { items.push({ m: 'box', M: S.mat([x, -0.05, 0], null, [0.03, 0.09, 0.98]), c: '#8f98a6', metal: 0.7, r: 0.4 }); }); }
      S.draw(ctx, { cam: cam, items: items, sun: [0.5, -0.5, -0.7], shine: 0.2, amb: 0.4, shadow: 1.2 });
      var n = Math.round(K.clamp(w / 14, 1, 14)); for (k = 0; k < n; k++) { var x = (L.rnd(k, 4) - 0.5) * 0.8, z = (Math.floor(L.rnd(k, 5) * 8) - 3.5) * 0.1; H.ray3(ctx, cam, [x, -0.1, z], [x * 1.15, -0.62 - 0.12 * L.rnd(k, 6), z * 1.2], H.css(T, 0.95), 2, t * 1.4 + L.rnd(k, 7)); }
      L.pill(ctx, on ? u < 0.03 ? 'התריסים סגורים' : u > 0.97 ? 'התריסים פתוחים לגמרי' : 'פתוחים ' + K.fmt(u * 100, 0) + '%' : 'מקרן גלוי', A.x + A.w / 2, A.y + 18, C.text, { 'in': A });
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 30), w: R.w - 12, h: sm ? R.h - 4 : R.h * 0.66 }, { x: [40, 200], y: [-70, 60], xt: [50, 100, 150, 200], yt: [-60, -30, 0, 30, 60], fy: H.deg, xn: sm ? null : 'חום מבפנים, ואט', yn: sm ? null : 'הטמפרטורה בלוויין', pad: [46, sm ? 8 : 26, 10, sm ? 22 : 36] }, C);
      ctx.save(); ctx.fillStyle = 'rgba(124,207,155,0.17)'; ctx.fillRect(P.x0, P.Y(30), P.x1 - P.x0, P.Y(10) - P.Y(30)); ctx.restore();
      [[true, 'עם תריסים'], [false, 'בלי תריסים']].forEach(function (c) { var f = function (v) { return solve(v, c[0]); }; L.curve(ctx, L.trace(P, f, 40, 200, 40), c[0] === on ? '#fff' : 'rgba(255,255,255,0.3)', c[0] === on ? 3 : 1.6, c[0] === on ? null : [5, 5]); K.text(ctx, c[1], P.X(c[0] ? 58 : 82), P.Y(f(c[0] ? 58 : 82)) + (c[0] ? -14 : 16), c[0] === on ? '#fff' : C.muted, K.SMALL, 'center', true); });
      K.dot(ctx, P.X(q.value), P.Y(T), 7, H.col(T)); K.ring(ctx, P.X(q.value), P.Y(T), 7, '#fff', 1.5); L.pill(ctx, H.deg(T), P.X(q.value), P.Y(T) - 20, H.col(T), { font: K.LABEL, 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } });
      if (!sm) { var y = R.y + R.h * 0.86, X = R.x + R.w - 18; K.text(ctx, 'המקרן פולט ' + K.fmt(w, 0) + ' ואט', X, y, C.muted, K.SMALL, 'right', true); }
      say((on ? 'עם תריסים' : 'בלי תריסים') + ' ו-' + K.fmt(q.value, 0) + ' ואט בפנים, הלוויין מתייצב על <b>' + H.say(T) + '</b>' + (on ? ', והתריסים פתוחים ב-<b>' + K.fmt(u * 100, 0) + '%</b>.' : '.'));
    });
  });

  /* =====================================================================================
     3. The five sheets of the Webb telescope.
     ===================================================================================== */
  Campus.sim('t6-webb', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = 0, wide = true;
    var n = api.slider({ label: 'מספר היריעות', min: 1, max: 5, step: 1, value: 5, digits: 0, unit: '' });
    var m = api.choice({ label: 'הרווח ביניהן', options: [{ value: 'open', label: 'פתוח לצדדים' }, { value: 'flat', label: 'מקבילות וצמודות' }], value: 'open', onChange: function (v) { wide = v === 'open'; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 28, pitch: -8, dist: 40, fov: 34, at: [0, 0, 1.2], upz: 1, min: -40, max: 40 });
    api.note('מידות היריעות כמו בטלסקופ ווב: 21 על 14 מטר. הטמפרטורות מקורבות, בממוצע על היריעה. במציאות הצד החם מגיע עד 110 מעלות, והצד הקר יורד עד מינוס 237.');
    api.onState(function (s) { if (s.n) n.set(s.n); if (s.open != null) { wide = !!s.open; m.set(wide ? 'open' : 'flat'); } });
    /* K: the hot sheet by the Sun; from sheet to sheet most of the heat escapes sideways if the gap opens outward */
    function temps() { var T = [356], k; for (k = 1; k < n.value; k++) T.push(wide ? T[k - 1] * Math.pow(0.165, 0.25) : 356 * Math.pow(1 - k / (n.value + 0.6), 0.25)); return T.map(function (v) { return v - 273.15; }); }
    S.shape('kite', function () { var o = [], P = [[-10.5, 0], [-6.5, -6.4], [0, -7.1], [6.5, -6.4], [10.5, 0], [6.5, 6.4], [0, 7.1], [-6.5, 6.4]], k; function put(a, nz) { o.push(a[0], a[1], 0, 0, 0, nz, 0, 0); } for (k = 1; k < P.length - 1; k++) { put(P[0], 1); put(P[k], 1); put(P[k + 1], 1); } return o; });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.64), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), T = temps(), N = n.value, it = [], k, j, gap = wide ? 0.62 : 0.24, top = -0.4 + (N - 1) * gap;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.8 });
      for (k = 0; k < N; k++) { var s = 1 - k * 0.022; it.push({ m: 'kite', M: S.mat([0, 0, -0.4 + k * gap], null, [s, s, 1]), c: H.col(T[k]), e: H.col(T[k]), ek: 0.3, metal: 0.35, r: 0.35, noShadow: true }); }
      /* the telescope on the cold side: eighteen mirrors and the small one on its arms */
      var mz = top + 3.4, hexa = [[0, 0]]; for (k = 0; k < 6; k++) { hexa.push([Math.cos(k * Math.PI / 3 + Math.PI / 6) * 1.15, Math.sin(k * Math.PI / 3 + Math.PI / 6) * 1.15]); hexa.push([Math.cos(k * Math.PI / 3) * 1.99, Math.sin(k * Math.PI / 3) * 1.99]); hexa.push([Math.cos(k * Math.PI / 3 + Math.PI / 6) * 2.3, Math.sin(k * Math.PI / 3 + Math.PI / 6) * 2.3]); }
      hexa.slice(1).forEach(function (p) { it.push({ m: 'hex6', M: S.mat([-0.9, p[0] * 1.0, mz + p[1] * 1.0], S.turn([0, 1, 0], 90), [0.62, 0.62, 0.12]), c: '#f3b93f', metal: 0.95, r: 0.12, noShadow: true }); }); it.push({ m: 'box', M: S.mat([-1.5, 0, mz - 0.4], null, [1.0, 2.2, 2.6]), c: '#2a2f38', r: 0.8, noShadow: true }); it.push({ m: 'rod', M: S.mat([-1.1, 0, top + 0.7], null, [0.25, 0.25, 1.4]), c: '#39414d', r: 0.6, noShadow: true });
      it.push({ m: 'rod', M: S.mat([4.6, 0, mz], S.turn([0, 1, 0], 90), [0.38, 0.38, 0.12]), c: '#f3b93f', metal: 0.9, r: 0.2, noShadow: true }); [[0, 2.7], [2.4, -1.5], [-2.4, -1.5]].forEach(function (p) { var a = [-0.7, p[0], mz + p[1]], b = [4.6, 0, mz], d = S.add(b, a, -1), c = S.add(a, d, 0.5); it.push({ m: 'rod', M: S.mat(c, S.toZ(d), [0.06, 0.06, S.len(d)]), c: '#20242c', r: 0.6, noShadow: true }); });
      it.push({ m: 'box', M: S.mat([-0.6, 0, -1.7], null, [2.4, 2.4, 1.6]), c: '#f0ae38', k: 1, metal: 0.85, r: 0.3, rep: [2, 2], noShadow: true });
      S.draw(ctx, { cam: cam, items: it, sun: [0.25, 0.1, -1], shine: 0, amb: 0.5, shadow: 0 });
      for (k = -2; k <= 2; k++) S.arrow(ctx, cam, [k * 4, 0, -7.4], [k * 4, 0, -1.6], C.you, 3); var z = cam.at([0, 0, -7.6]); L.pill(ctx, 'השמש', z[0], Math.min(z[1] + 4, A.y + A.h - 14), C.you, { 'in': A });
      if (wide) for (k = 0; k < N - 1; k++) for (j = -1; j <= 1; j += 2) { var a = [j * 9.6, 0, -0.4 + (k + 0.5) * gap], b = [j * 13.2, 0, -0.4 + (k + 0.5) * gap + 0.5 * (k - 1)]; H.ray3(ctx, cam, a, b, H.css(T[k], 0.95), 2, t * 1.4 + k * 0.2, { amp: 3, len: 12 }); }
      /* the sheets from cold to hot */
      var x = R.x + 16, W = R.w - 32, y = R.y + (sm ? 8 : R.h * 0.12), st = sm ? (R.h - 12) / 5 : R.h * 0.12;
      if (!sm) K.text(ctx, 'מהצד הקר אל הצד החם', x + W, R.y + 20, C.muted, K.SMALL, 'right', true);
      for (k = N - 1; k >= 0; k--) { var Y = y + (N - 1 - k) * st + (sm ? 4 : 14); L.round(ctx, x + W * 0.0, Y - st * 0.32, W * 0.5, st * 0.56, 5, H.col(T[k])); if (st < 26) K.text(ctx, H.deg(T[k]), x + W * 0.5 + 12, Y - st * 0.03, C.text, K.LABEL, 'left'); else K.text(ctx, H.deg(T[k]), x + W * 0.25, Y - st * 0.03, T[k] < -90 ? '#fff' : '#0b1220', K.LABEL); K.text(ctx, 'יריעה ' + (k + 1), x + W, Y, C.text, K.SMALL, 'right', true); }
      if (!sm) { y = R.y + R.h * 0.8; K.text(ctx, 'ההפרש בין שני הצדדים', x + W, y, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(T[0] - T[N - 1], 0) + '°', x + W, y + 28, C.you, BIG, 'right'); }
      say('עם <b>' + N + '</b> ' + (N === 1 ? 'יריעה' : 'יריעות') + (wide || N === 1 ? '' : ' צמודות') + ' הצד שמול הטלסקופ מגיע ל-<b>' + H.say(T[N - 1]) + '</b>.' + (T[N - 1] < -205 ? ' מספיק קר לטלסקופ.' : ' חם מדי לטלסקופ שמחפש חום חלש.'));
    });
  });
  S.shape('hex6', function () { return S.lathe([[0, 0.5], [1, 0.5], [1, 0.5], [1, -0.5], [1, -0.5], [0, -0.5]], 6); });

  /* =====================================================================================
     4. The chamber: does the satellite behave like its drawing?
     ===================================================================================== */
  Campus.sim('t6-test', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = 0, day = 'cold', bug = 'ok';
    var BUG = { ok: 'א', heater: 'ב', foil: 'ג', cover: 'ד' }, WHY = { ok: 'הכול כמו בחישוב', heater: 'המחמם של הסוללה לא נדלק', foil: 'שמיכת הבידוד נקרעה', cover: 'המקרן נשאר מכוסה' };
    var d = api.choice({ label: 'הניסוי', options: [{ value: 'cold', label: 'היום הקר' }, { value: 'hot', label: 'היום החם' }], value: 'cold', onChange: function (v) { day = v; show = false; } });
    var b = api.choice({ label: 'לוויין', options: Object.keys(BUG).map(function (k) { return { value: k, label: BUG[k] }; }), value: 'ok', onChange: function (v) { bug = v; show = false; } });
    var show = false; api.button('מה קרה כאן', function () { show = true; });
    var say = L.say(api), view = L.view(api, cv, { yaw: -52, pitch: 12, dist: 6.4, fov: 34, at: [0, -0.1, 0] });
    api.note('תא בלי אוויר, שדפנותיו מקוררות בחנקן נוזלי למינוס 180 מעלות. ארבעה לוויינים זהים לכאורה, ובשלושה מהם הוסתרה תקלה.');
    api.onState(function (s) { if (s.day) { day = s.day; d.set(day); } if (s.bug) { bug = s.bug; b.set(bug); } show = !!s.show; });
    function calc(bg) { var hot = day === 'hot', h = hot ? 0 : bg === 'heater' ? 25 : 37, body = H.body((hot ? 200 : 125) + h, bg === 'cover' ? 0.12 : 0.6, { leak: bg === 'foil' ? 0.09 : 0.02 }), bat = body + (hot ? 4 : bg === 'heater' ? -7 : 3); return [['הסוללה', bat], ['המחשב', body + 6], ['הגוף', body], ['המקרן', bg === 'cover' ? body - 2 : body - 1], ['מיכל הדלק', body - 1 + (bg === 'foil' ? -6 : 0)]]; }
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.54, 0.56), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), M = calc(bug), P0 = calc('ok'), k, bad = 0, val = {};
      ctx.clearRect(0, 0, cv.w, cv.h); M.forEach(function (q) { val[q[0]] = q[1]; });
      /* the chamber around: cold ribs */
      var ribs = []; for (k = 0; k < 9; k++) ribs.push({ m: 'ring', M: S.mat([(k - 4) * 0.72, 0, 0], S.turn([0, 1, 0], 90), [2.25, 2.25, 0.5]), c: '#33507e', e: '#2a4a86', ek: 0.25, metal: 0.4, r: 0.5, noShadow: true });
      S.draw(ctx, { cam: cam, items: ribs, sun: [0.4, -0.6, -0.6], shadow: 0, shine: 0, amb: 0.35 }); ctx.save(); ctx.fillStyle = 'rgba(6,10,18,0.45)'; ctx.fillRect(A.x, A.y, A.w, A.h); ctx.restore();
      var part = { battery: 'הסוללה', computer: 'המחשב', rad: 'המקרן', tank: 'מיכל הדלק', tube: 'הגוף', w1: 'הגוף', w2: 'הגוף', w3: 'הגוף', w4: 'הגוף', tx: 'המחשב', gyro: 'הגוף', rodx: 'הגוף', rody: 'הגוף', rodz: 'הגוף', camera: 'הגוף' };
      S.draw(ctx, { cam: cam, items: S.sat({ open: 1, wing: 0, hide: { wingL: 1, wingR: 1, plume: 1 }, heat: function (id) { return part[id] ? H.col(val[part[id]]) : null; } }).concat([{ id: 'rad', m: 'box', M: S.mat([0, -0.515, 0], null, [0.8, 0.02, 0.75]), c: H.col(val['המקרן']), e: H.col(val['המקרן']), ek: 0.4, r: 0.6 }]), sun: [0.3, -0.6, -0.7], shine: 0, amb: 0.42 });
      L.pill(ctx, day === 'hot' ? 'היום החם: 200 ואט בפנים' : 'היום הקר: 125 ואט ומחממים', A.x + A.w / 2, A.y + 18, C.text, { 'in': A });
      if (show) L.pill(ctx, WHY[bug], A.x + A.w / 2, A.y + A.h - 18, bug === 'ok' ? C.c : '#ff9c66', { font: K.LABEL, h: 26, 'in': A });
      /* measured against computed */
      var x = R.x + 16, W = R.w - 32, y = R.y + (sm ? 10 : R.h * 0.2), st = sm ? (R.h - 14) / 5 : R.h * 0.13, X = function (v) { return x + W * 0.72 * K.clamp((v + 40) / 130, 0, 1); };
      if (!sm) { K.text(ctx, 'החיישנים בתא', x + W, R.y + 24, C.text, K.LABEL, 'right', true); K.text(ctx, 'הקו הדק: מה שחושב מראש', x + W, R.y + 45, C.muted, K.SMALL, 'right', true); }
      M.forEach(function (q, i) { var Y = y + i * st + (sm ? 0 : 12), e = Math.abs(q[1] - P0[i][1]) > 5; if (e) bad++; L.round(ctx, x, Y - 5, W * 0.72, 10, 5, 'rgba(255,255,255,0.08)'); L.rect(ctx, X(10), Y - 5, X(30) - X(10), 10, 'rgba(124,207,155,0.28)'); K.dot(ctx, X(q[1]), Y, 7, H.col(q[1])); if (e) K.ring(ctx, X(q[1]), Y, 10, '#ff7a4a', 2); K.line(ctx, X(P0[i][1]), Y - 9, X(P0[i][1]), Y + 9, '#fff', 2); K.text(ctx, q[0], x + W, Y - (sm ? 0 : 8), C.muted, K.SMALL, 'right', true); if (!sm) K.text(ctx, H.deg(q[1]), x + W, Y + 9, e ? '#ff9c66' : C.text, K.LABEL, 'right'); });
      say(bad ? '<b>' + bad + '</b> ' + (bad === 1 ? 'חיישן רחוק' : 'חיישנים רחוקים') + ' מהחישוב ביותר מ-5 מעלות. ' + (show ? 'הסיבה: <b>' + WHY[bug] + '</b>.' : 'מה לדעתכם קרה?') : 'כל החיישנים <b>קרובים לחישוב</b>.' + (show ? ' ' + (bug === 'ok' ? 'הלוויין הזה תקין.' : 'אבל הסתתרה כאן תקלה: <b>' + WHY[bug] + '</b>. רק ביום השני רואים אותה.') : ''));
    });
  });
})();
