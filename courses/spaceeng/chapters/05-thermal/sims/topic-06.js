/* Space engineering, chapter 5, topic 6: the tool box. A heat pipe against a metal bar, shutters that open by themselves, the five sheets
   of the Webb telescope, and a test in a chamber without air.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-heat.js (Heat) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat, D = L.D, BIG = '800 24px "Noto Sans Hebrew", sans-serif';

  /* =====================================================================================
     1. The same heat over the same distance: a bar of aluminium, and a pipe with a little liquid. The transmitter stands at the right, the radiator at
     the left. Their colour is their temperature, their thickness is drawn larger than it is, and the way between them grows with the distance.
     The pictures (tools/figures3d/pipe.py) stand one under the other on one sheet: the bar, the pipe cut open, the same with a dry wick, and the two
     ends alone with a drop of metal between them. What lies between the ends does not change along the way, so it is drawn as long as is needed.
     ===================================================================================== */
  var CM = 70, HIGH = 455, TOP = 3.72, LOW = -2.02, CUT = [5.1, 9.8], WIDE = 14, MELT = 660;      /* pixels a centimetre; the height of one picture; the rows that are shown, in centimetres over the middle of the bar; where the middle part begins and ends; the width; aluminium melts at so many degrees */
  Campus.sim('t6-pipe', function (host, api) {
    var C = api.colors, cv = L.canvas(api, K.narrow() ? 0.9 : 0.62), F = 'px "Noto Sans Hebrew", sans-serif', t = 0, g = null, drop = document.createElement('canvas');
    var q = api.slider({ label: 'חום שעובר', min: 5, max: 200, step: 5, value: 50, digits: 0, unit: 'ואט' });
    var l = api.slider({ label: 'המרחק', min: 0.2, max: 2, step: 0.1, value: 1, digits: 1, unit: 'מטר' });
    var say = L.say(api);
    api.note('למוט ולצינור אותו שטח חתך, 4 סנטימטרים רבועים, והעובי שלהם מצויר גדול מהמידה. בצינור יש מעט אמוניה. המקרן מוחזק ב-10 מעלות. למוט חישבנו לאיזו טמפרטורה היה צריך להגיע הצד החם, גם מעל 660 מעלות, שם אלומיניום כבר נמס. בחלל אין משקל, ולכן מתכת נוזלית מתכנסת לכדורים.');
    api.onState(function (s) { if (s.q) q.set(s.q); if (s.l) l.set(s.l); });
    function bar() { return q.value * l.value / (167 * 4e-4); } function room() { return 260 / l.value; }      /* 260 watt-meters: more dries the wick */
    function far() { return K.fmt(l.value, Math.abs(l.value - Math.round(l.value)) < 0.01 ? 0 : 1); }
    function pipe() { return 0.8 + q.value * 0.025 + Math.max(0, q.value - room()) * 2.5; }
    /* Where everything stands. m: pixels a centimetre. full: how long the middle part is at the largest distance. In a wide place the names stand in a column at the right, else over their rows */
    function plan() {
      var w = cv.w, h = cv.h, f = K.clamp(Math.round(Math.min(w / 29, h / 24)), 12, 17), tall = TOP - LOW, ends = WIDE - CUT[1] + CUT[0], side = f * 7.4, ray = f * 2.6, foot = f * 1.9;
      function fit(c, r) { return Math.min((w - c - ray - 5) / (ends + 7), (h - foot - 2 * r) / 2 / tall); }
      var a = fit(side, 0), b = fit(0, f * 1.9), wide = a >= b, m = Math.min(wide ? a : b, 50), full = K.clamp((w - (wide ? side : 0) - ray - 5) / m - ends, 7, 13), r = m * tall, head = wide ? 0 : f * 1.9, free = Math.max(0, h - foot - 2 * (r + head)) / 4;
      var G = { f: f, m: m, r: r, wide: wide, x1: Math.round(w - (wide ? side : 5)), y: [free + head, h - free - r], mid: 0, dots: K.clamp(m * 0.62, 13, 26) }; G.mid = (G.y[0] + r + G.y[1] - head) / 2; G.full = full; G.gap = 2 + (full - 2) * (l.value - 0.2) / 1.8;
      G.B = Math.round(G.x1 - (13.8 - CUT[1]) * m); G.A = Math.round(G.B - G.gap * m); return G;
    }
    function X(u) { return u >= CUT[1] ? g.B + (u - CUT[1]) * g.m : u <= CUT[0] ? g.A + (u - CUT[0]) * g.m : g.A + (u - CUT[0]) / (CUT[1] - CUT[0]) * (g.B - g.A); }      /* u: centimetres on the picture, from its left side */
    function Y(row, v) { return g.y[row] + (TOP - v) * g.m; }
    /* picture n of the sheet in a row; ends: without its middle part. The middle goes a little under both ends: on a screen of 125% their edges fall between two pixels, and a thin line stood there */
    function strip(p, im, n, row, ends) {
      var sy = n * HIGH + (3.75 - TOP) * CM, sh = (TOP - LOW) * CM; [CUT, [0, CUT[0]], [CUT[1], WIDE]].forEach(function (c, k) { var o = k ? 0 : 1; if (o && ends) return; p.drawImage(im, c[0] * CM, sy, (c[1] - c[0]) * CM, sh, X(c[0]) - o, g.y[row], X(c[1]) - X(c[0]) + 2 * o, g.r); });
    }
    function box(row, u0, v1, u1, v0) { return [X(u0), Y(row, v1), X(u1) - X(u0), Y(row, v0) - Y(row, v1)]; }
    function tint(p, how, fill, r) { p.save(); p.globalCompositeOperation = how; p.fillStyle = fill; p.fillRect(r[0], r[1], r[2], r[3]); p.restore(); }
    function warm(T) { return 'rgb(' + S.mixHex('#ffffff', H.col(T), K.clamp((T + 5) / 130, 0.1, 0.95)).map(function (v) { return Math.round(255 * v); }).join() + ')'; }      /* metal looks like metal while it is cool */
    function hot(p, row, T) { if (T < 45) return; var r = box(row, 9.96, 3.52, 13.75, -1.78), a = K.clamp((T - 45) / 300, 0, 1); tint(p, 'color', H.css(T, 0.75 * a), r); tint(p, 'screen', H.css(T, 0.2 * a), r); }
    function whole(T) { return T > MELT ? X(9.957) - (X(9.957) - X(4.957)) * (T - MELT) / (T - 10) : 1e4; }      /* up to where the bar did not melt */
    function theBar(p, im, T) {
      var a = X(4.957), b = X(9.957), cut = whole(T), end = Math.min(cut, X(12.3)), c = p.createLinearGradient(a, 0, b, 0), k; for (k = 0; k <= 16; k++) c.addColorStop(k / 16, warm(10 + (T - 10) * k / 16));
      if (cut < 1e4) strip(p, im, 3, 0, true); p.save(); p.beginPath(); p.rect(0, 0, cut, cv.h); p.clip(); strip(p, im, 0, 0); p.restore();
      tint(p, 'multiply', c, [X(1.71), Y(0, 1.262), end - X(1.71), Y(0, -1.262) - Y(0, 1.262)]); hot(p, 0, T);
    }
    function thePipe(p, im, T, dry) {
      strip(p, im, 1, 1); var c = warm(T);
      if (dry) { c = p.createLinearGradient(edge(dry), 0, X(11.4), 0); [0, 0.25, 0.5, 0.75, 1].forEach(function (k) { c.addColorStop(k, warm(16 + (T - 16) * k)); }); }
      if (dry > 0) L.keep(p, 'dry', { x: 0, y: g.y[1], w: cv.w, h: g.r }, [dry, g.A], function (d) {
        d.save(); d.beginPath(); d.rect.apply(d, box(1, 2.6, 0.62, 11.42, -0.78)); d.clip(); strip(d, im, 2, 1); d.restore(); var e = edge(dry), s = d.createLinearGradient(e - 0.9 * g.m, 0, e + 0.9 * g.m, 0); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,1)'); tint(d, 'destination-in', s, [0, 0, cv.w, cv.h]);
      }, '');
      [[1.71, 1.262, 12.29, 0.5], [1.71, 0.5, 2.56, -1.262], [11.44, 0.5, 12.29, -1.262], [2.56, -0.75, 11.44, -0.93]].forEach(function (r) { tint(p, 'multiply', c, box(1, r[0], r[1], r[2], r[3])); }); hot(p, 1, T);
    }
    function edge(dry) { return X(11.4) - (X(11.4) - X(2.6)) * dry; }      /* where the dry part of the wick ends */
    function metal(im, T) { var k = Math.round(T / 40); if (drop.key !== k) { drop.key = k; drop.width = drop.height = 154; var p = drop.getContext('2d'); p.drawImage(im, 7.45 * CM - 77, 3 * HIGH + (HIGH - 154) / 2, 154, 154, 0, 0, 154, 154); tint(p, 'source-atop', H.css(T, 0.45), [0, 0, 154, 154]); } return drop; }
    /* what a thermometer shows on a body */
    function shows(ctx, row, u, T, color) { var s = H.deg(T), font = '800 ' + g.dots + F, w = Math.max(L.wide(ctx, s, font) + g.dots * 0.8, 2.7 * g.m), h = Math.max(g.dots * 1.34, 1.02 * g.m), x = X(u) - w / 2, y = Y(row, 2.06) - h / 2; S.onBox(ctx, x - 1, y - 1, w + 2, h + 2); L.round(ctx, x, y, w, h, 4, '#0a0f1a'); K.text(ctx, s, x + w / 2, y + h / 2 + 1, color, font, 'center'); }
    function names(ctx, row, name, state, color) {
      var f = g.f, w = cv.w, b = '700 ' + (f + 1) + F, y = g.y[row]; if (!g.wide) { K.text(ctx, name, w - 5, y - f * 0.85, C.text, b, 'right', true); K.text(ctx, state.join(' '), w - 5 - L.wide(ctx, name, b) - f, y - f * 0.85, color, '600 ' + f + F, 'right', true); return; }
      y = Y(row, 0) - f * 0.7 * state.length; K.text(ctx, name, w - 4, y, C.text, b, 'right', true); state.forEach(function (s, k) { K.text(ctx, s, w - 4, y + f * 1.45 * (k + 1), color, '600 ' + f + F, 'right', true); });
    }
    var hand = api.grab(cv, [{ at: function () { return g && [X(4.957), g.mid]; }, set: function (x) { l.set(K.clamp(0.2 + ((X(9.957) - x) / g.m - 0.3 - 2) * 1.8 / (g.full - 2), 0.2, 2)); }, r: 24 }], { hint: 'גררו את המקרן' });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, W = cv.w, im = S.shot('pipe-parts', api.redraw), TB = 10 + bar(), TP = 10 + pipe(), use = Math.round(q.value / room() * 100), dry = use > 100 ? K.clamp((use - 80) / 170, 0.12, 0.6) : 0, cut;
      ctx.clearRect(0, 0, W, cv.h); g = plan(); cut = whole(TB); cv.el.waits = !im; var key = [q.value, l.value, g.A, g.B, g.m];
      if (im) {
        L.keep(ctx, 'bar', { x: 0, y: g.y[0], w: W, h: g.r }, key, function (p) { theBar(p, im, TB); }, ''); L.keep(ctx, 'pipe', { x: 0, y: g.y[1], w: W, h: g.r }, key, function (p) { thePipe(p, im, TP, dry); }, '');
        if (cut < 1e4) melted(ctx, metal(im, 800), cut);
      }
      inside(ctx, dry);
      /* the heat that the radiators send out */
      [0, 1].forEach(function (row) { if (row === 0 && cut < 1e4) return; [2.3, 0.6, -1.1].forEach(function (v, k) { var x = X(0.36) - 4; H.ray(ctx, x, Y(row, v), Math.max(3, x - g.f * 3.4), Y(row, v), H.css(12, 0.95), 2, t * 1.1 + k * 0.3 + row * 0.4, { amp: 3, len: 11 }); }); });
      shows(ctx, 0, 11.86, TB, TB > 50 ? '#ff9a7c' : '#9fe6c4'); shows(ctx, 1, 11.86, TP, TP > 50 ? '#ff9a7c' : '#9fe6c4'); shows(ctx, 0, 2.65, 10, '#cfe0ff'); shows(ctx, 1, 2.65, 10, '#cfe0ff');
      names(ctx, 0, 'מוט אלומיניום', TB > MELT ? ['נמס כבר', 'ב-' + H.deg(MELT)] : TB > 50 ? ['חם מדי', 'למשדר'] : ['מתאים', 'למשדר'], TB > 50 ? C.bad : C.ok); names(ctx, 1, 'צינור חום', dry ? ['הפתיל', 'מתייבש'] : use > 49 ? ['הפתיל מנוצל', 'ב-' + use + '%'] : ['מתאים', 'למשדר'], dry ? C.bad : use > 49 ? C.you : C.ok);
      /* the distance */
      var a = X(4.957), b = X(9.957), y = g.mid, s = far() + ' מטר', font = '700 ' + g.f + F, w = L.wide(ctx, s, font) / 2 + 7, c = (a + b) / 2, inn = b - a > 2 * w + 24;
      K.line(ctx, b, y - 6, b, y + 6, C.muted, 1.5); if (inn) { K.line(ctx, a + 7, y, c - w, y, C.muted, 1.5); K.line(ctx, c + w, y, b, y, C.muted, 1.5); } else K.line(ctx, a + 7, y, b, y, C.muted, 1.5);
      K.text(ctx, s, inn ? c : b + 8 + w, y + 1, C.text, font, 'center', true); K.dot(ctx, a, y, 6, C.you); hand.paint(ctx, C.you); s = L.wide(ctx, 'המקרן', '600 ' + g.f + F) / 2;
      K.text(ctx, 'המקרן', Math.min(X(2.65), a - 24 - s), y + 1, C.muted, '600 ' + g.f + F, 'center', true); if (inn) K.text(ctx, 'המשדר', Math.max(X(11.86), b + 8 + s), y + 1, C.muted, '600 ' + g.f + F, 'center', true);
      say('המשדר מפזר ' + K.fmt(q.value, 0) + ' ואט, והמקרן במרחק ' + far() + ' מטר. עם מוט אלומיניום המשדר היה מגיע ל-<b>' + K.fmt(TB, 0) + ' מעלות</b>' + (TB > MELT ? ', והמוט נמס כבר ב-660' : '') + '. עם צינור חום, ל-<b>' + K.fmt(TP, 0) + '</b>. הפתיל מנוצל ב-<b>' + use + '%</b>' + (dry ? ', והנוזל כבר לא מספיק לחזור.' : '.'));
    });
    /* metal that melted: one drop hangs on the end that is left, the others float */
    function melted(ctx, im, cut) {
      var m = g.m, end = X(12.3), way = (end - cut) / m, n = K.clamp(Math.round(way / 1.15), 2, 11), k, r = 1.04 * m; ctx.drawImage(im, cut - r * 0.8, Y(0, -0.3) - r, 2 * r, 2 * r);
      for (k = 0; k < n; k++) { var u = cut + r + (end - cut - r) * (k + 0.3 + 0.5 * L.rnd(k, 1)) / n, d = m * (0.24 + 0.34 * L.rnd(k, 2)), v = -0.2 + (L.rnd(k, 3) - 0.5) * 2.1 + 0.12 * Math.sin(t * 0.7 + 6.3 * L.rnd(k, 4)); ctx.drawImage(im, u - d + 1.4 * Math.cos(t * 0.5 + 9 * L.rnd(k, 5)), Y(0, v) - d, 2 * d, 2 * d); }
    }
    /* in the pipe: vapour to the cold side, liquid back in the grooves */
    function inside(ctx, dry) {
      var r = box(1, 2.58, 0.62, 11.42, -0.78), m = g.m, a = X(2.9), b = X(11.1), e = dry ? edge(dry) : b, n = Math.round(K.clamp(q.value / 7, 3, 24)), k, u, x, d, al, s; S.onBox(ctx, r[0], r[1], r[2], r[3]); ctx.save(); ctx.beginPath(); ctx.rect(r[0], r[1], r[2], r[3]); ctx.clip();
      for (k = 0; k < 14; k++) { u = (t * 0.07 + k / 14 + 0.05 * L.rnd(k, 6)) % 1; x = a + (e - a) * u; al = Math.min(1, u * 8, (1 - u) * 8); s = ctx.createLinearGradient(x, 0, x + 0.8 * m, 0); s.addColorStop(0, 'rgba(214,240,255,0)'); s.addColorStop(1, 'rgba(236,248,255,' + (0.95 * al).toFixed(2) + ')'); ctx.fillStyle = s; ctx.fillRect(x, Y(1, [0.42, 0.16, -0.26, -0.62][k % 4]) - 0.03 * m, 0.8 * m, Math.max(1.3, 0.055 * m)); }
      for (k = 0; k < n; k++) {
        u = (t * 0.2 + k / n + 0.03 * L.rnd(k, 7)) % 1; x = e + (a - e) * u; al = Math.min(1, u * 7, (1 - u) * 7); d = m * (0.34 + 0.16 * L.rnd(k, 8)) * (0.5 + 0.5 * al); var y = Y(1, -0.06 + (L.rnd(k, 9) - 0.5) * 0.7 * al); s = ctx.createRadialGradient(x, y, 0, x, y, d);
        s.addColorStop(0, 'rgba(255,244,226,' + (0.85 * al).toFixed(2) + ')'); s.addColorStop(0.5, 'rgba(255,240,218,' + (0.42 * al).toFixed(2) + ')'); s.addColorStop(1, 'rgba(255,238,214,0)'); ctx.fillStyle = s; ctx.fillRect(x - d, y - d, 2 * d, 2 * d);
      }
      ctx.restore();
    }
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
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 30), w: R.w - 12, h: sm ? R.h - 4 : R.h * 0.66 }, { x: [40, 200], y: [-70, 60], xt: [50, 100, 150, 200], yt: [-60, -30, 0, 30, 60], fy: H.deg, xn: sm ? null : 'חום מבפנים, ואט', xu: 'ואט', yn: sm ? null : 'הטמפרטורה בלוויין', pad: [46, sm ? 8 : 26, 10, sm ? 22 : 36] }, C);
      ctx.save(); ctx.fillStyle = 'rgba(124,207,155,0.17)'; ctx.fillRect(P.x0, P.Y(30), P.x1 - P.x0, P.Y(10) - P.Y(30)); ctx.restore();
      var names = []; [[true, 'עם תריסים'], [false, 'בלי תריסים']].forEach(function (c) { var f = function (v) { return solve(v, c[0]); }; L.curve(ctx, L.trace(P, f, 40, 200, 40), c[0] === on ? '#fff' : 'rgba(255,255,255,0.3)', c[0] === on ? 3 : 1.6, c[0] === on ? null : [5, 5]); names.push([c, f]); });
      K.dot(ctx, P.X(q.value), P.Y(T), 7, H.col(T)); K.ring(ctx, P.X(q.value), P.Y(T), 7, '#fff', 1.5); var b = L.pill(ctx, H.deg(T), P.X(q.value), P.Y(T) - 20, H.col(T), { font: K.LABEL, 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } }), taken = [[b[0] - 3, b[1] - 2, b[0] + b[2] + 3, P.Y(T) + 9]];
      /* the names of the two lines, above the one and under the other, where the point and its temperature are not */
      names.forEach(function (n) { var c = n[0], at = K.spot(ctx, c[1], K.SMALL, taken, (c[0] ? [58, 92, 126] : [82, 120, 150]).map(function (v) { return [P.X(v), P.Y(n[1](v)) + (c[0] ? -14 : 16)]; })); K.text(ctx, c[1], at[0], at[1], c[0] === on ? '#fff' : C.muted, K.SMALL, 'center', true); });
      if (!sm) { var y = R.y + R.h * 0.86, X = R.x + R.w - 18; K.text(ctx, 'המקרן פולט ' + K.fmt(w, 0) + ' ואט', X, y, C.muted, K.SMALL, 'right', true); }
      say((on ? 'עם תריסים' : 'בלי תריסים') + ' ו-' + K.fmt(q.value, 0) + ' ואט בפנים, הלוויין מתייצב על <b>' + H.say(T) + '</b>' + (on ? ', והתריסים ' + (u < 0.03 ? '<b>סגורים</b>.' : u > 0.97 ? '<b>פתוחים לגמרי</b>.' : 'פתוחים ב-<b>' + K.fmt(u * 100, 0) + '%</b>.') : '.'));
    });
  });

  /* =====================================================================================
     3. The shield of the Webb telescope: what one more sheet is worth, and why the gaps open
     NASA's own model of the telescope, which can be turned by hand; the colour of each sheet is its temperature. Beside it the edge of the shield from
     close by, with its gaps drawn wider than they are, so that one sees where the heat goes: it bounces between two sheets and comes out at the side.
     ===================================================================================== */
  Campus.sim('t6-webb', function (host, api) {
    var C = api.colors, cv = L.canvas(api, K.narrow() ? 1 : 0.62), F = 'px "Noto Sans Hebrew", sans-serif', FAR = 70, t = 0, wide = true, now = null, g = null, WAY = {};
    var n = api.slider({ label: 'מספר היריעות', min: 1, max: 5, step: 1, value: 5, digits: 0, unit: '' });
    var m = api.choice({ label: 'הרווח ביניהן', options: [{ value: 'open', label: 'פתוח לצדדים' }, { value: 'flat', label: 'מקבילות וצמודות' }], value: 'open', onChange: function (v) { wide = v === 'open'; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 48, pitch: 9, dist: FAR, at: [-0.2, 0, 4.1], upz: 1, min: -35, max: 60 });
    api.note('הדגם של הטלסקופ הוא של נאס"א, והמגן בו הוא 21 על 14 מטר. הרווח בין היריעות הוא כמה סנטימטרים במרכז וכ-25 בקצה, ומקרוב הוא מצויר גדול פי כמה. הטמפרטורות מקורבות, בממוצע על היריעה. במציאות הצד החם מגיע עד 110 מעלות, והצד הקר יורד עד מינוס 237.');
    api.onState(function (s) { if (s.n) n.set(s.n); if (s.open != null) { wide = !!s.open; m.set(wide ? 'open' : 'flat'); } });
    /* The sheet by the Sun is at 356 kelvin. Through a gap that opens outward a sixth of the heat goes on to the next sheet; between parallel sheets nearly all of it does */
    function temps() { return [0, 1, 2, 3, 4].map(function (k) { return (wide ? 356 * Math.pow(0.165, k / 4) : 356 * Math.pow(1 - k / (Math.max(n.value, k + 1) + 0.6), 0.25)) - 273.15; }); }
    /* what is seen now, on its way to what was asked for: how open the gaps are, the temperatures, and which sheets are there */
    function step(u) {
      var T = temps(), N = n.value, o = wide ? 1 : 0; if (!now || L.STILL) { now = { open: o, T: T, on: T.map(function (v, k) { return k < N ? 1 : 0; }) }; return; }
      function to(a, b) { return Math.abs(b - a) < 0.003 ? b : a + (b - a) * u; } now.open = to(now.open, o); now.T = now.T.map(function (v, k) { return now.on[k] < 0.02 ? T[k] : to(v, T[k]); }); now.on = now.on.map(function (v, k) { return to(v, k < N ? 1 : 0); });
    }
    L.alive(api, function (dt) { t += dt; step(1 - Math.exp(-dt / 0.22)); });

    /* ---- the telescope ---- */
    /* what the gold mirrors: a dark room with a few soft lights. In space it would mirror black, and nobody would see that it is a mirror */
    S.skin('webb-room', 256, 256, function (x, w, h) {
      var b = x.createLinearGradient(0, 0, w * 0.3, h); b.addColorStop(0, '#fffaf0'); b.addColorStop(0.42, '#d8cfbd'); b.addColorStop(0.62, '#94897a'); b.addColorStop(1, '#4b453d'); x.fillStyle = b; x.fillRect(0, 0, w, h);
      [[44, 96, 40, 0.95], [150, 70, 60, 0.8], [104, 158, 40, 0.5], [214, 150, 44, 0.6]].forEach(function (p) { var q = x.createRadialGradient(p[0], p[1], 0, p[0], p[1], p[2]); q.addColorStop(0, 'rgba(255,250,238,' + p[3] + ')'); q.addColorStop(1, 'rgba(255,250,238,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    });
    /* the colour of a temperature on a sheet of silvered plastic. It stays a colour: one that is nearly grey would be drawn as ink on paper */
    function tint(T, u) { var c = H.rgb(T), d = Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]); u = Math.min(u, (d - 49) / (d - 15)); return '#' + S.mixHex(H.col(T), '#dfe6ee', u).map(function (v) { v = Math.round(255 * v); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
    /* open sheets are those of the model. Sheets that are pressed together are its first sheet five times, one close above the other; where the one turns into the other their edges stand in the same place */
    function sheet(k) {
      var o = now.open, own = o > 0.85, s = 1 - 0.02 * k, M = own ? S.mat([0, 0, -0.19 * k * (1 - o)]) : [s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1, 0, 0, 0, k * (0.06 + 0.2 * o), 1];
      return { m: 'webb-sheet' + (own ? k + 1 : 1), M: M, c: tint(now.T[k], 0.25), e: H.col(now.T[k]), ek: 0.22, metal: 0.7, r: 0.25, a: now.on[k] > 0.98 ? null : now.on[k] };
    }
    function model(ctx, cam) {
      var it = [], k, o = S.mat([0, 0, 0]);
      [[7.4, 2.2, 1.45], [3.7, 4.6, 1.6], [0, 6.5, 1.8], [-3.9, 4.6, 2.9], [-7.4, 2.7, 3.95]].forEach(function (p) { [1, -1].forEach(function (y) { if ((p[0] > 3 ? 0.53 : p[0] < -3 ? -0.5 : 0.03) * cam.eye[0] + 0.85 * y * cam.eye[1] > 8) S.arrow(ctx, cam, [p[0], p[1] * y, p[2] - 3.5], [p[0], p[1] * y, p[2] - 0.5], C.you, 2.6); }); });
      for (k = 0; k < 5; k++) if (now.on[k] > 0.02) it.push(sheet(k));
      it.push({ m: 'webb-gold', M: o, k: 12, pic: 'webb-room', pu: [0, 1, 0], pv: [0, 0, -1], c: '#ffc84a', tint: '#ffc34a', metal: 1, r: 0.12 }, { m: 'webb-frame', M: o, c: '#3b414d', metal: 0.25, r: 0.55 }, { m: 'webb-silver', M: o, c: '#c3c9d1', metal: 0.75, r: 0.35 }, { m: 'webb-bus', M: o, c: '#b7a9b2', metal: 0.5, r: 0.45 }, { m: 'webb-boom', M: o, c: '#97919c', metal: 0.5, r: 0.5 }, { m: 'webb-cells', M: o, c: '#26365e', metal: 0.4, r: 0.3 });
      S.draw(ctx, { cam: cam, items: it, sun: [0.6, 0.6, 0.3], amb: 0.45, earth: [1, 0, 0], shine: 0, shadow: 0 });
    }
    /* the place on the edge of the shield that is shown from close by: of its four long sides the one that faces us */
    function near(cam) {
      var best = null; [[5, 4, 0.53, 0.85], [5, -4, 0.53, -0.85], [-5, 4, -0.5, 0.86], [-5, -4, -0.5, -0.86]].forEach(function (q) { var e = q[2] * cam.eye[0] + q[3] * cam.eye[1]; if (!best || e > best[0]) best = [e, [q[0], q[1], q[0] > 0 ? 2.05 : 3.75]]; }); return cam.at(best[1]);
    }

    /* ---- the edge from close by ---- */
    /* xa: where the sheets come from, near the middle of the shield. xb: their edge. go, gi, gf: the gap at the edge, the gap by the middle, and the gap of sheets that are pressed together */
    function plan(r, f) {
      var a = r.y + f * 0.7, b = r.y + r.h - f * 2.9, go = K.clamp((b - a) / 4.2, 9, f * 3.1);
      return { f: f, xa: r.x + f * 4.6, xb: r.x + r.w - f * 3.4, y: (a + b) / 2, foot: (a + b) / 2 + go * 2.1 + f * 2.4, go: go, gi: go * 0.28, gf: go * 0.36, th: K.clamp(go * 0.17, 2.6, 6), id: [r.x, r.y, r.w, r.h].join() };
    }
    function lift(k, u, o) { return g.y - (k - 2) * (o * (g.gi + (g.go - g.gi) * Math.pow(K.clamp(u, 0, 1.3), 1.3)) + (1 - o) * g.gf); }      /* u: 0 by the middle, 1 at the edge */
    function X(u) { return g.xa + (g.xb - g.xa) * u; }
    /* one ray of heat in the gap above sheet k: it goes straight, and turns back from a sheet as light does from a mirror. Of those that start near u0 the one that leaves along the gap, close to the place aim (0: at the lower sheet, 1: at the upper one) */
    function way(k, u0, aim) {
      var id = [g.id, k, u0].join(), best = WAY[id], j; if (best) return best;
      for (j = 0; j < 12; j++) { var q = ray(k, u0 + j * 0.011), e = q[q.length - 1], a = lift(k, 1, 1), b = lift(k + 1, 1, 1); q.bad = Math.abs((e[1] - a - (b - a) * aim) / (a - b)) + 1.4 * Math.abs(q.dir[1] - (lift(k, 1.1, 1) + lift(k + 1, 1.1, 1) - a - b) / 0.2 / (g.xb - g.xa)); if (!best || q.bad < best.bad) best = q; }
      return (WAY[id] = best);
    }
    function ray(k, u0) {
      var p = [X(u0), lift(k, u0, 1) - g.th * 0.7], a = 48 * L.D, v = [Math.cos(a), -Math.sin(a)], out = [p], i, W = g.xb - g.xa;
      for (i = 0; i < 3000 && p[0] < g.xb; i++) {
        p = [p[0] + v[0] * 0.5, p[1] + v[1] * 0.5]; var up = v[1] < 0, s = up ? k + 1 : k, u = (p[0] - g.xa) / W, y = lift(s, u, 1) + (up ? 0.7 : -0.7) * g.th;
        if (up ? p[1] <= y : p[1] >= y) { var d = (lift(s, u + 2 / W, 1) - lift(s, u - 2 / W, 1)) / 4, l = Math.hypot(1, d), q = (-v[0] * d + v[1]) / l; v = [v[0] + 2 * q * d / l, v[1] - 2 * q / l]; p = [p[0], y]; out.push(p); }
      }
      out.push(p); out.dir = v; return out;
    }
    function heat(ctx, k, u0, aim, al) {
      var q = way(k, u0, aim), e = q[q.length - 1], w = [2.6, 2.1, 1.7, 1.4][k], c = tint(now.T[k], 0.3), l = g.f * 2.5; ctx.save(); ctx.lineJoin = ctx.lineCap = 'round'; ctx.strokeStyle = c; ctx.lineWidth = w;
      function line() { ctx.beginPath(); q.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.stroke(); }
      ctx.globalAlpha = al * 0.4; line(); ctx.globalAlpha = al; ctx.setLineDash([6, 12]); ctx.lineDashOffset = -t * 34; line(); ctx.setLineDash([]); H.ray(ctx, e[0], e[1], e[0] + q.dir[0] * l, e[1] + q.dir[1] * l, c, w, t * 1.3 + u0, { amp: 3 - 0.4 * k, len: 11 }); ctx.restore();
    }
    function close(ctx) {
      var f = g.f, N = 0, k, i, o = now.open, top, x, y; for (k = 0; k < 5; k++) if (now.on[k] > 0.5) N = k + 1; top = N - 1;
      var out = K.clamp((o - 0.75) * 4, 0, 1), rays = g.go > 27 ? [[0, 0.14, 0.3], [0, 0.52, 0.74], [1, 0.2, 0.3], [1, 0.58, 0.74], [2, 0.3, 0.5], [3, 0.38, 0.5]] : [[0, 0.3, 0.5], [1, 0.37, 0.5], [2, 0.44, 0.5], [3, 0.51, 0.5]];
      /* the Sun from below */
      for (i = 0; i < 4; i++) { x = X(0.44 + 0.17 * i); K.arrow(ctx, x, g.foot, x, lift(0, 0.44 + 0.17 * i, o) + g.th + 2, C.you, 2.4); }
      rays.forEach(function (q) { var al = out * now.on[q[0] + 1]; if (al > 0.01) heat(ctx, q[0], q[1], q[2], al); });
      /* the sheets, and the temperature of each */
      var gap = Math.max(f * 1.42, o * g.gi + (1 - o) * g.gf);
      for (k = 0; k < 5; k++) if (now.on[k] > 0.02) {
        ctx.save(); ctx.globalAlpha = now.on[k]; ctx.lineCap = 'round'; [[0, tint(now.T[k], 0.12), g.th], [-g.th * 0.22, tint(now.T[k], 0.45), g.th * 0.34]].forEach(function (q) { ctx.strokeStyle = q[1]; ctx.lineWidth = q[2]; ctx.beginPath(); for (i = 0; i <= 24; i++) ctx.lineTo(X(i / 24), lift(k, i / 24, o) + q[0]); ctx.stroke(); });
        y = g.y - (k - 2) * gap; K.line(ctx, g.xa - g.th, lift(k, 0, o), g.xa - f * 0.95, y, tint(now.T[k], 0.12), 1.5); K.text(ctx, H.deg(now.T[k]), g.xa - f * 1.2, y + 0.5, k < top ? C.text : now.T[k] < -205 ? C.ok : C.bad, (k < top ? '600 ' : '800 ') + (k < top ? f : f + 2) + F, 'right'); ctx.restore();
      }
      /* what is left of the heat on the side of the telescope. Between parallel sheets it has climbed through all of them */
      var up = Math.round(5 * Math.sqrt(Math.pow((now.T[top] + 273.15) / 356, 4))), low = o < 0.4 ? 0 : top; for (i = 0; i < up; i++) {
        var u = 0.66 + (i - (up - 1) / 2) * 0.14, y1 = lift(top, u, o) - g.th - 1; x = X(u); y = low === top ? y1 : lift(0, u, o) - g.th; var c = ctx.createLinearGradient(0, y, 0, y1 - f * 1.9); c.addColorStop(0, H.css(now.T[low])); c.addColorStop(1, H.css(now.T[top])); H.ray(ctx, x, y, x, y1 - f * 1.9, c, 2.6, t * 1.2 + i * 0.27, { amp: 3.2, len: 12 });
      }
      K.text(ctx, 'הטלסקופ', X(0.17), lift(4, 0.17, 1) - f * 1.2, C.muted, '600 ' + f + F, 'center', true); K.text(ctx, 'השמש', X(0.17), lift(0, 0.17, 1) + f * 1.5, C.you, '600 ' + f + F, 'center', true);
    }

    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.53), A = G[0], R = G[1], N = n.value, T = temps(), f = K.clamp(Math.round(Math.min(R.w / 21, R.h / 10.5)), 12, 18), k = Math.min(A.w / 18.6, A.h / 14.9), ready = S.model('webb', api.redraw), cam;
      ctx.clearRect(0, 0, cv.w, cv.h); if (!now || L.STILL) step(1); cv.el.waits = !ready; g = plan(R, f);
      cam = view(A, { fov: 2 * Math.atan(A.h / 2 / k / FAR) / L.D, fit: A.w / A.h, near: 30, far: 120 }); S.stars(ctx, cam, { a: 0.8 });
      /* from the edge of the shield to what is seen from close by */
      var e = near(cam), r = 1.05 * k, to = G[2] ? [[R.x + f, g.y - 2 * f * 1.42 - f], [g.xb, g.y - 2 * g.go - f * 0.8]] : [[R.x + f, g.y - 2 * f * 1.42 - f], [R.x + f, g.y + 2 * f * 1.42 + f]];
      to.forEach(function (q) { var a = Math.atan2(q[1] - e[1], q[0] - e[0]); K.line(ctx, e[0] + r * Math.cos(a), e[1] + r * Math.sin(a), q[0], q[1], C.line, 1.2); });
      if (ready) L.keep(ctx, 'webb', A, [view.rot.yaw, view.rot.pitch, now.open, now.T, now.on], function (p) { model(p, cam); }, '');
      K.ring(ctx, e[0], e[1], r, C.text, 1.6);
      close(ctx);
      say('עם ' + (N === 1 ? '<b>יריעה אחת</b>' : '<b>' + N + '</b> יריעות' + (wide ? '' : ' צמודות')) + ' הצד שמול הטלסקופ ' + (wide || N === 1 ? 'מגיע ל-' : 'נשאר ב-') + '<b>' + H.say(T[N - 1]) + '</b>' + (N === 1 ? '. הטלסקופ צריך פחות ממינוס 220.' : wide ? '. היריעה האחרונה לבדה קיררה ב-<b>' + K.fmt(Math.round(T[N - 2]) - Math.round(T[N - 1]), 0) + '</b> מעלות.' : ': החום עובר מיריעה ליריעה ולא יוצא.') + (wide && N === 5 ? ' זה כבר קרוב למינוס 220 שהטלסקופ צריך.' : ''));
    });
  });

  /* =====================================================================================
     4. The chamber: does the satellite behave like its drawing?
     ===================================================================================== */
  Campus.sim('t6-test', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), day = 'cold', bug = 'ok';
    var BUG = { ok: 'א', heater: 'ב', foil: 'ג', cover: 'ד' }, WHY = { ok: 'הכול כמו בחישוב', heater: 'המחמם של הסוללה לא נדלק', foil: 'שמיכת הבידוד נקרעה', cover: 'המקרן נשאר מכוסה' };
    var d = api.choice({ label: 'הניסוי', options: [{ value: 'cold', label: 'היום הקר' }, { value: 'hot', label: 'היום החם' }], value: 'cold', onChange: function (v) { day = v; show = false; } });
    var b = api.choice({ label: 'לוויין', options: Object.keys(BUG).map(function (k) { return { value: k, label: BUG[k] }; }), value: 'ok', onChange: function (v) { bug = v; show = false; } });
    var show = false; api.button('מה קרה כאן', function () { show = true; });
    var say = L.say(api), view = L.view(api, cv, { yaw: -52, pitch: 12, dist: 6.4, fov: 34, at: [0, -0.1, 0] });
    api.note('תא בלי אוויר, שדפנותיו מקוררות בחנקן נוזלי למינוס 180 מעלות. ארבעה לוויינים זהים לכאורה, ובשלושה מהם הוסתרה תקלה.');
    api.onState(function (s) { if (s.day) { day = s.day; d.set(day); } if (s.bug) { bug = s.bug; b.set(bug); } show = !!s.show; });
    function calc(bg) { var hot = day === 'hot', h = hot ? 0 : bg === 'heater' ? 25 : 37, body = H.body((hot ? 200 : 125) + h, bg === 'cover' ? 0.12 : 0.6, { leak: bg === 'foil' ? 0.09 : 0.02 }), bat = body + (hot ? 4 : bg === 'heater' ? -7 : 3); return [['הסוללה', bat], ['המחשב', body + 6], ['הגוף', body], ['המקרן', bg === 'cover' ? body - 2 : body - 1], ['מיכל הדלק', body - 1 + (bg === 'foil' ? -6 : 0)]]; }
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
      say(bad ? (bad === 1 ? '<b>חיישן אחד</b> רחוק' : '<b>' + bad + '</b> חיישנים רחוקים') + ' מהחישוב ביותר מ-5 מעלות. ' + (show ? 'הסיבה: <b>' + WHY[bug] + '</b>.' : 'מה לדעתכם קרה?') : 'כל החיישנים <b>קרובים לחישוב</b>.' + (show ? ' ' + (bug === 'ok' ? 'הלוויין הזה תקין.' : 'אבל הסתתרה כאן תקלה: <b>' + WHY[bug] + '</b>. רק ביום השני רואים אותה.') : ''));
    });
  });
})();
