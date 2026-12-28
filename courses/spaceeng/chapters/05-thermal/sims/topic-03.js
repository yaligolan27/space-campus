/* Space engineering, chapter 5, topic 3: the black body. What glows at every temperature, the fourth power, the temperature that a ball
   settles on at any distance from the Sun, and the time it takes a thin or a heavy thing to change.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-heat.js (Heat) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat, D = L.D, BIG = '800 24px "Noto Sans Hebrew", sans-serif';

  /* what the eye sees of a glowing body: Planck's law summed over the three colors of the eye, and how bright it looks */
  function planck(um, T) { return 1 / (Math.pow(um, 5) * (Math.exp(Math.min(700, 14387.8 / (um * T))) - 1)); }
  function eye(T) {
    var a = [[0.61, 1], [0.55, 1.03], [0.465, 1.25]].map(function (q) { return planck(q[0], T) * q[1] / planck(q[0], 5800); }), m = Math.max(a[0], a[1], a[2]) || 1e-30, lum = K.clamp((Math.log(m) / Math.LN10 + 11.6) / 7, 0, 1);
    return { c: a.map(function (v) { return Math.round(255 * Math.pow(v / m, 1 / 2.4)); }), lum: lum };
  }

  /* =====================================================================================
     1. Everything glows. The color and the amount follow the temperature.
     ===================================================================================== */
  Campus.sim('t3-glow', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), t = 0;
    var T = L.log(api, { label: 'הטמפרטורה', min: 80, max: 6500, value: 310, unit: '°', format: function (v) { var c = deg(v); return (c < 0 ? '\u2212' : '') + K.fmt(Math.abs(c), 0); } });
    function deg(v) { var c = v - 273; return c > 1000 ? Math.round(c / 10) * 10 : c; }      /* the face of the Sun: 5,500 degrees, and not 5,499 */
    var say = L.say(api);
    api.note('הפס הצבעוני הוא האור שהעין רואה. בעקומה, גובה השיא קבוע תמיד, כדי שיראו היכן הוא עומד. את העוצמה מראה המספר שליד הכדור.');
    api.onState(function (s) { if (s.T) T.set(s.T); });
    var KNOWN = [[90, 'צד הלילה של הירח'], [293, 'לוויין'], [310, 'גוף האדם'], [470, 'תנור'], [1400, 'לבה'], [2800, 'נורת להט'], [5772, 'השמש']];
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.42, 0.48), A = G[0], R = G[1], sm = L.small(cv), v = T.value, e = eye(v), peak = 2898 / v, w = H.SB * Math.pow(v, 4), low = cv.low, by = sm && !low, cx = A.x + A.w * (by ? 0.3 : 0.5), cy = A.y + A.h * (low ? 0.38 : sm ? 0.5 : 0.42), r = Math.min(A.w, A.h) * (low ? 0.2 : sm ? 0.3 : 0.25), k, vis = e.lum > 0.03;
      ctx.clearRect(0, 0, cv.w, cv.h);
      /* a body that glows is seen only in the dark: on a light page it gets a piece of night of its own */
      if (document.documentElement.classList.contains('day')) { var sky = ctx.createLinearGradient(0, A.y, 0, A.y + A.h); sky.addColorStop(0, '#0b1018'); sky.addColorStop(1, '#060a10'); ctx.fillStyle = sky; ctx.fillRect(A.x, A.y, A.w, A.h); }
      /* the body itself, as the eye sees it, and its waves of heat */
      var n = Math.round(K.clamp(3 + 5 * Math.log(v / 80) / Math.LN10 * 2, 3, 18)), heat = vis ? 'rgb(' + e.c.join(',') + ')' : '#b0506e'; for (k = 0; k < n; k++) { var a = 2 * Math.PI * k / n + 0.2, l = sm ? 18 : 34; H.ray(ctx, cx + (r + 7) * Math.cos(a), cy + (r + 7) * Math.sin(a), cx + (r + 7 + l) * Math.cos(a), cy + (r + 7 + l) * Math.sin(a), heat, 1.8, t * 1.5, { len: K.clamp(peak * 1.4, 4, 18), amp: 3 }); }
      if (vis) { var o = Math.max(r * 1.3, Math.min(r * 2.3, cx, cy)), g = ctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, o); g.addColorStop(0, 'rgba(' + e.c.join(',') + ',' + 0.55 * e.lum + ')'); g.addColorStop(1, 'rgba(' + e.c.join(',') + ',0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, o, 0, 7); ctx.fill(); }
      var b = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r), base = [44, 47, 54]; [0, 1].forEach(function (u) { var c = base.map(function (q, i) { return Math.round((q * (1 - u * 0.7)) * (1 - e.lum) + e.c[i] * e.lum * (1 - u * 0.22)); }); b.addColorStop(u, 'rgb(' + c.join(',') + ')'); }); ctx.fillStyle = b; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
      var near = KNOWN.reduce(function (q, x) { return Math.abs(Math.log(x[0] / v)) < Math.abs(Math.log(q[0] / v)) ? x : q; }), tx = by ? A.x + A.w - 14 : cx, ty = A.y + A.h * (low ? 0.76 : sm ? 0.24 : 0.8), al = by ? 'right' : 'center';
      if (Math.abs(Math.log(near[0] / v)) < 0.09) L.pill(ctx, near[1], cx, cy - r - (sm ? 22 : 48), C.text, { 'in': A });
      K.text(ctx, w > 1e6 ? K.fmt(w / 1e6, 1) + ' מיליון ואט' : K.fmt(w, w < 10 ? 1 : 0) + ' ואט', tx, ty, C.you, sm ? K.LABEL : BIG, al, true); K.text(ctx, 'מכל מטר רבוע', tx, ty + (sm ? 18 : 26), C.muted, K.SMALL, al, true); K.text(ctx, vis ? e.lum > 0.5 ? 'זוהר בבירור' : 'מתחיל לזהור' : 'לעין הוא חשוך', tx, ty + (low ? 38 : sm ? 44 : 50), vis ? heat : C.muted, K.SMALL, al, true);
      /* the spectrum */
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 0 : 24), w: R.w - 12, h: R.h - (sm ? 2 : 34) }, { x: [0.15, 100], xlog: 1, y: [0, 1.12], xt: [0.2, 0.5, 1, 2, 5, 10, 20, 50], fx: function (x) { return String(x); }, xn: 'אורך הגל, אלפיות המילימטר', pad: [12, 26, 10, 38] }, C), x0 = P.X(0.38), x1 = P.X(0.75);
      ['#6a3df0', '#2f6bff', '#19c3d8', '#33d06a', '#ffe14a', '#ff8a2a', '#e8302a'].forEach(function (c, i) { ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = c; ctx.fillRect(x0 + (x1 - x0) * i / 7, P.y0, (x1 - x0) / 7 + 0.5, P.y1 - P.y0); ctx.restore(); });
      K.text(ctx, 'אור נראה', (x0 + x1) / 2, P.y0 - 11, C.text, K.SMALL, 'center', true); K.text(ctx, 'תת-אדום (חום)', (x1 + P.x1) / 2 + 10, P.y0 - 11, C.muted, K.SMALL, 'center', true);
      var mx = planck(peak, v), pts = L.trace(P, function (q) { return planck(q, v) / mx; }, 0, 1, 1); pts = []; for (k = 0; k <= 160; k++) { var q = 0.15 * Math.pow(100 / 0.15, k / 160); pts.push([P.X(q), P.Y(planck(q, v) / mx)]); }
      L.area(ctx, pts, P.y1, vis ? 'rgba(' + e.c.join(',') + ',0.16)' : 'rgba(224,100,130,0.16)'); L.curve(ctx, pts, vis ? 'rgb(' + e.c.join(',') + ')' : '#e0648a', 3);
      K.line(ctx, P.X(peak), P.Y(1), P.X(peak), P.y1, '#fff', 1.3, [4, 4]); L.pill(ctx, 'השיא: ' + K.fmt(peak, peak < 3 ? 2 : 1), P.X(peak), P.Y(1) + 16, '#fff', { 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } });
      say('ב-' + H.say(deg(v)) + ' השיא באורך גל של <b>' + K.fmt(peak, peak < 3 ? 2 : 1) + '</b> אלפיות המילימטר, ומכל מטר רבוע יוצאים <b>' + (w > 1e6 ? K.fmt(w / 1e6, 1) + ' מיליון' : K.fmt(w, w < 10 ? 1 : 0)) + '</b> ואט.');
    });
  });

  /* =====================================================================================
     2. The radiator and the fourth power.
     ===================================================================================== */
  Campus.sim('t3-four', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.58), t = 0;
    var T = api.slider({ label: 'טמפרטורת המקרן', min: -80, max: 100, step: 5, value: 20, digits: 0, format: function (v) { return (v < 0 ? '\u2212' : '') + Math.abs(v); }, unit: '°' });
    var A0 = api.slider({ label: 'שטח המקרן', min: 0.2, max: 1.2, step: 0.1, value: 0.6, digits: 1, unit: 'מ"ר' });
    var say = L.say(api), view = L.view(api, cv, { yaw: -52, pitch: 12, dist: 5.0, fov: 34, at: [0, -0.1, 0] });
    api.note('מקרן באיכות 0.8 לעומת גוף שחור, שלא רואה את השמש ולא את כדור הארץ. הקו המקווקו הוא מה שהיה יוצא אילו החום גדל ביחס ישר לטמפרטורה.');
    api.onState(function (s) { if (s.T != null) T.set(s.T); if (s.A) A0.set(s.A); });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.48, 0.52), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), a = A0.value, w = H.w(T.value, 0.8) * a, ref = H.w(20, 0.8) * a, k, h = a / 0.8;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      S.draw(ctx, { cam: cam, items: S.sat({ wing: 0, rad: a, dim: 0.35, hide: { wingR: 1 }, heat: function (id) { return id === 'rad' ? H.col(T.value) : null; } }), sun: [0.3, 0.8, -0.6], shine: 0.35, amb: 0.3 });
      var n = Math.round(K.clamp(w / 22, 2, 26)), c = H.css(T.value, 0.95); for (k = 0; k < n; k++) { var x = (L.rnd(k, 4) - 0.5) * 0.7, z = (L.rnd(k, 5) - 0.5) * h * 0.85; H.ray3(ctx, cam, [x, -0.54, z], [x * 1.2, -1.25 - 0.25 * L.rnd(k, 6), z * 1.2], c, 2, t * 1.5 + L.rnd(k, 7)); }
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 34), w: R.w - 12, h: sm ? R.h - 6 : R.h * 0.62 }, { x: [-80, 100], y: [0, 1080], xt: [-80, -40, 0, 20, 60, 100].filter(function (v) { return !sm || v !== 0; }), yt: [0, 300, 600, 900], fx: H.deg, yn: sm ? null : 'ואט שיוצאים מכל המקרן', pad: [40, sm ? 8 : 26, 12, 24] }, C);
      function f(v) { return H.w(v, 0.8) * a; } function lin(v) { return ref * (v + 273.15) / 293.15; }
      L.curve(ctx, L.trace(P, lin, -80, 100, 20), 'rgba(255,255,255,0.35)', 1.5, [5, 5]); L.curve(ctx, L.trace(P, f, -80, 100, 80), '#ff9447', 3); K.dot(ctx, P.X(T.value), P.Y(w), 7, H.col(T.value)); K.ring(ctx, P.X(T.value), P.Y(w), 7, '#fff', 1.5);
      L.pill(ctx, K.fmt(w, 0) + ' ואט', P.X(T.value), P.Y(w) - 20, '#fff', { font: K.LABEL, 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } });
      if (!sm) { var y = R.y + R.h * 0.8, X = R.x + R.w - 18; K.text(ctx, 'לעומת אותו מקרן ב-20 מעלות', X, y, C.muted, K.SMALL, 'right', true); K.text(ctx, w / ref < 0.995 ? K.fmt(w / ref * 100, 0) + '%' : 'פי ' + K.fmt(w / ref, Math.abs(w / ref - 1) < 0.005 ? 0 : 2), X, y + 28, C.you, BIG, 'right', true); }
      say('מקרן של ' + K.fmt(a, 1) + ' מטר רבוע ב-' + H.say(T.value) + ' פולט <b>' + K.fmt(w, 0) + ' ואט</b>' + (T.value === 20 ? '.' : ', ' + (w < ref ? 'רק ' + K.fmt(w / ref * 100, 0) + '%' : 'פי ' + K.fmt(w / ref, 2)) + ' ממה שהוא פולט ב-20 מעלות.'));
    });
  });

  /* =====================================================================================
     3. The temperature that a body settles on, at any distance from the Sun. The body is itself the point of the graph: it hangs over its
        distance and as high as its temperature, and it rises or sinks until as much heat leaves it as light comes in.
     ===================================================================================== */
  Campus.sim('t3-ball', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.7), t = 0, kind = 'ball', now = null, KIND = { ball: ['כדור', 4], two: ['לוח מול השמש', 2], back: ['לוח עם גב מבודד', 1] };
    /* the planets in the order of their picture (campus/assets/ground/planets.webp): name, distance, size in the row (not to scale) */
    var PL = [['כוכב חמה', 0.387, 0.78], ['נוגה', 0.723, 0.94], ['כדור הארץ', 1, 0.98], ['מאדים', 1.524, 0.82], ['צדק', 5.2, 1.4], ['שבתאי', 9.58, 2], ['אורנוס', 19.2, 1.12], ['נפטון', 30.1, 1.12]], FIRST = [2, 4, 0, 7, 5, 3, 1, 6], LIGHT = S.unit([-0.87, -0.48, 0.14]);
    function far(v) { return v < 0.995 ? K.fmt(v * 100, 0) + '%' : v < 1.005 ? '' : 'פי ' + K.fmt(v, v < 9.95 ? 1 : 0); }      // next to the distance of the Earth from the Sun
    var r = L.log(api, { label: 'המרחק מהשמש', min: 0.25, max: 40, value: 1, unit: '', format: function (v) { return far(v) ? far(v) + ' משלנו' : 'כמו שלנו'; } });
    var m = api.choice({ label: 'הצורה', options: Object.keys(KIND).map(function (k) { return { value: k, label: KIND[k][0] }; }), value: 'ball', onChange: function (v) { kind = v; } });
    var say = L.say(api);
    api.note('המרחק שלנו מהשמש הוא 150 מיליון קילומטר. ימינה המרחקים גדלים פי כמה, ולכן נכנסת כל מערכת השמש. הגוף שחור, החזית שלו מטר רבוע אחד, ואין לידו כוכב לכת. הקווים הדקים הם שתי הצורות האחרות. הגדלים אינם בקנה מידה, והזמן מואץ. הצילומים: NASA (SDO, MESSENGER, Mariner 10, DSCOVR, Hubble, Cassini, Voyager 2).');
    api.onState(function (s) { if (s.r) r.set(s.r); if (s.kind) { kind = s.kind; m.set(kind); } });
    function temp(d, k) { return Math.pow(H.SUN / (d * d) / (KIND[k][1] * H.SB), 0.25) - 273.15; }
    /* where everything stands: s = how much of the Sun is seen, R = half of the body, P = distance across and temperature upward */
    function plan() {
      var w = cv.w, h = cv.h, s = K.clamp(h * 0.15, 34, w * 0.15), R = K.clamp(Math.min(h * 0.082, w * 0.068), 15, 58), z = K.clamp(R * 0.62, 14, 34), foot = z * 0.7 + 30, out = K.clamp(R * 0.95, 17, 44);
      return { s: s, R: R, z: z, out: out, row: h - foot + z * 0.7, P: L.graph(null, { x: 0, y: 0, w: w, h: h }, { x: [0.25, 40], xlog: 1, y: [-345, 530], pad: [s + R + 8, R + out * 0.8 + 6, R + 10, foot] }, C) };
    }
    function sunEdge(p, y) { var q = cv.h * 1.1, a = y - cv.h / 2; return p.s - q + Math.sqrt(Math.max(0, q * q - a * a)); }
    api.grab(cv, [{ at: function () { var p = plan(); return [p.P.X(r.value), p.P.Y(now == null ? temp(r.value, kind) : now)]; }, set: function (x) { r.set(plan().P.XI(x)); }, r: 34 }], { hint: 'גררו את הגוף' });
    api.drag(cv, { low: true, start: function (x, y) { var p = plan(), hit = PL.filter(function (q) { return Math.abs(p.P.X(q[1]) - x) < Math.max(9, p.z * 0.5 * q[2]) && Math.abs(p.row - y) < 26; })[0]; if (hit) r.set(hit[1]); return false; } });
    S.onPhotos(function () { api.redraw(); });
    L.alive(api, function (dt) { t += dt; var to = temp(r.value, kind); if (now != null) now = Math.abs(to - now) < 0.4 ? to : to + (now - to) * Math.exp(-dt / 0.42); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, sm = L.small(cv), d = r.value, to = temp(d, kind), p = plan(), P = p.P, R = p.R, k, x, y;
      if (now == null || L.STILL) now = to; ctx.clearRect(0, 0, w, h);
      var T = now, col = H.col(T), cx = P.X(d), cy = P.Y(T), inn = H.SUN / (d * d), out = KIND[kind][1] * H.w(T);
      var sun = S.shot('sun-limb', api.redraw), row = S.shot('planets', api.redraw), here = PL.reduce(function (b, q, i) { return Math.abs(Math.log(d / q[1])) < 0.05 ? i : b; }, -1), marks = sm && h < 260 ? [200, 0, -200] : [400, 200, 0, -200]; if (!sun || !row) ctx.canvas.waits = true;
      marks.concat(null).forEach(function (v) { y = v == null ? p.row : P.Y(v); K.line(ctx, sunEdge(p, y) + 5, y, v == null ? w : w - 42, y, 'rgba(255,255,255,' + (v ? 0.09 : 0.17) + ')', 1); });      /* the scale of temperatures, and the line of the planets */
      /* the pictures, which stand still: the edge of the Sun, its light, and the planets */
      L.keep(ctx, 'still', { x: 0, y: 0, w: w, h: h }, [!!sun, !!row], function (x2) {
        S.stars(x2, S.camera({ x: 0, y: 0, w: w, h: h, eye: [0, 0, 0], at: [0, 1, 0], up: [0, 0, 1], fov: 50 }), { a: 0.55 });
        var q = h * 1.1, g = x2.createRadialGradient(p.s - q, h / 2, q * 0.985, p.s - q, h / 2, q + w * 0.34); g.addColorStop(0, 'rgba(255,205,110,0.62)'); g.addColorStop(0.12, 'rgba(255,186,80,0.3)'); g.addColorStop(0.4, 'rgba(255,170,60,0.09)'); g.addColorStop(1, 'rgba(255,160,50,0)'); x2.fillStyle = g; x2.fillRect(0, 0, w, h);
        x2.imageSmoothingQuality = 'high'; if (sun) x2.drawImage(sun, p.s - 0.22 * h, 0, h * sun.width / sun.height, h);
        if (Campus.free() || cv.el.parentNode.clientWidth - cv.el.clientWidth > 8) L.fade(x2, { x: 0, y: 0, w: w, h: h }, p.s * 0.8);      /* on a page that is read, and in a low and wide place that the drawing does not fill, the Sun is cut inside the page: no hard edge */
        PL.forEach(function (q, i) { var z = p.z * q[2], X = P.X(q[1]); if (row) x2.drawImage(row, i * row.height, 0, row.height, row.height, X - z / 2, p.row - z / 2, z, z); });
      });
      /* its temperature stands beside it, where the line has already gone down */
      var a0 = R + 4, a1 = R + p.out, font = '800 ' + (sm ? 19 : 26) + 'px "Noto Sans Hebrew", sans-serif', tw = L.wide(ctx, H.deg(T), font), side = kind === 'ball' ? a1 * 0.72 : R * 0.7 + 5, right = cx + side + tw + 8 < w, tx = right ? cx + side : cx - side - tw, ty = Math.max(13, cy - (kind === 'ball' ? a1 * 0.86 : R + 8));
      /* the numbers of the scale */
      marks.forEach(function (v) {
        y = P.Y(v) - 8; if ((cx + R + 24 < w - 44 || Math.abs(cy - y) > R + 10) && (tx + tw < w - 48 || Math.abs(ty - y) > 20)) K.text(ctx, H.deg(v), w - 8, y, C.muted, K.NUMS, 'right');
      });
      /* where each of the three shapes settles, at every distance; the one that was chosen has the colours of its temperatures */
      function line(k) { var o = [], i, a; for (i = 0; i <= 48; i++) { a = 0.25 * Math.pow(160, i / 48); o.push([P.X(a), P.Y(temp(a, k)), a]); } return o; }
      Object.keys(KIND).forEach(function (k) { if (k !== kind) L.curve(ctx, line(k), 'rgba(255,255,255,0.22)', 1.2); }); line(kind).forEach(function (q, i, all) { if (i) K.line(ctx, all[i - 1][0], all[i - 1][1], q[0] + 0.4, q[1], hue(temp(q[2], kind)), 3.5); });
      /* the names of the planets, as many as have room: the one where the body hangs comes first, and a name may slide sideways as long as it stays under its planet */
      var put = []; (here < 0 ? FIRST : [here].concat(FIRST)).forEach(function (i, j) {
        if (j && i === here) return; var n = L.wide(ctx, PL[i][0], K.SMALL) / 2 + 4, a = P.X(PL[i][1]), at = [0, 11 - n, n - 11].map(function (q) { return K.clamp(a + q, n, w - n); }).filter(function (q) { return !put.some(function (b) { return q - n < b[1] && q + n > b[0]; }); })[0];
        if (at != null) { put.push([at - n, at + n]); K.text(ctx, PL[i][0], at, h - 11, i === here ? C.text : C.muted, K.SMALL, 'center', true); }
      });
      K.line(ctx, cx, cy + R, cx, p.row - 4, 'rgba(255,255,255,0.32)', 1, [3, 4]);
      /* the light that hits the body: the nearer the Sun, the more */
      var hit = kind === 'ball' ? R * 0.94 : R * 0.86, n = Math.min(Math.round(K.clamp(9 / Math.pow(d, 0.6), 1, 13)), Math.floor(hit / 2.1) + 1), gold = C.you.slice(0, 7), way = 40;
      for (k = 0; k < n; k++) {
        var v = n === 1 ? 0 : (k / (n - 1) - 0.5) * 2 * hit * 0.92, xe = cx - (kind === 'ball' ? Math.sqrt(Math.max(0, R * R - v * v)) : R * 0.36) - 2, xs = sunEdge(p, cy + v) + 4; y = cy + v; if (xe - xs < 4) continue;
        K.line(ctx, xs, y, xe, y, gold + '70', 1.2); for (x = xs + (t * 90 + 40 * L.rnd(k, 3)) % way; x < xe - 2; x += way) K.dot(ctx, x, y, sm ? 1.5 : 2, C.you);
      }
      /* the heat that leaves it: a ball sends it out on every side, a plate from its two faces, an insulated back lets nothing through */
      var W = out / KIND[kind][1], th = K.clamp(1.1 + Math.log(W / 0.2) / Math.LN10 * 0.32, 1, 2.6), wave = { amp: sm ? 2.4 : 4, len: sm ? 9 : 15 }, hot = hue(T);
      if (kind === 'ball') for (k = 0; k < 12; k++) { var a = 2 * Math.PI * k / 12; H.ray(ctx, cx + a0 * Math.cos(a), cy + a0 * Math.sin(a), cx + a1 * Math.cos(a), cy + a1 * Math.sin(a), hot, th, t * 1.4, wave); }
      else for (k = 0; k < 4; k++) { y = cy + (k - 1.5) * R * 0.46; H.ray(ctx, cx - R * 0.52, y + 3, cx - R * 0.52 - p.out, y + 3, hot, th, t * 1.4, wave); if (kind === 'two') H.ray(ctx, cx + R * 0.6, y, cx + R * 0.6 + p.out, y, hot, th, t * 1.4, wave); }
      body(ctx, cx, cy, R, T);
      if (kind === 'back' && !sm) K.text(ctx, 'בידוד', cx + R * 0.92 + 7, cy + R * 0.5, C.muted, K.SMALL, 'left', true);
      K.text(ctx, H.deg(T), tx, ty, C.text, font, 'left');
      /* the account: what comes in and what goes out */
      var b = sm ? Math.min(184, w * 0.5) : 240, areas = KIND[kind][1]; L.rows(ctx, w - b - 8, sm ? 14 : 20, b, [['אור נכנס על מ"ר אחד', watts(inn), C.you], ['חום יוצא מ' + (areas === 1 ? 'מ"ר אחד' : '-' + areas + ' מ"ר'), watts(out), C.text]], C, sm ? 18 : 24);
      say(KIND[kind][0] + (!far(d) ? ' במרחק שלנו מהשמש' : d < 1 ? ' ב-' + far(d) + ' מהמרחק שלנו מהשמש' : ' שרחוק מהשמש ' + far(d) + ' מאיתנו') + ' מתייצב על <b>' + H.say(to) + '</b>.');
    });
    function watts(v) { return K.fmt(v, v < 10 ? 1 : 0) + ' ואט'; }
    function hue(T) { return 'rgb(' + S.mixHex(H.col(T), '#ffffff', 0.22 * K.clamp((-20 - T) / 80, 0, 1)).map(function (v) { return Math.round(v * 255); }).join(',') + ')'; }
    /* the body, lit by the Sun on its left: black paint that has the colour of its temperature */
    function body(ctx, x, y, R, T) {
      var z = R * 1.6, cam = S.camera({ x: x - z, y: y - z, w: 2 * z, h: 2 * z, eye: [0, -9, 0.9], at: [0, 0, 0], up: [0, 0, 1], fov: 2 * Math.atan(1.6 / 9.05) / D }), c = S.mixHex('#1a1c21', H.col(T), 0.62), q = S.turn([0, 0, 1], 29), items;
      if (kind === 'ball') items = [{ m: 'ball', M: S.mat([0, 0, 0]), c: c, r: 0.62, rim: H.col(T) }];
      else { items = [{ m: 'box', M: S.mat([0, 0, 0], q, [0.1, 1.9, 1.9]), c: c, r: 0.7, rim: H.col(T) }]; if (kind === 'back') items.push({ m: 'box', M: S.mat(S.apply(q, [0.27, 0, 0]), q, [0.42, 1.98, 1.98]), k: 1, c: '#d8a24a', metal: 0.8, r: 0.35 }); }
      S.draw(ctx, { cam: cam, items: items, sun: LIGHT, shine: 0, amb: 0.34, shadow: 2.4 });
    }
  });

  /* =====================================================================================
     4. Thin things swing, heavy things hardly notice.
     ===================================================================================== */
  Campus.sim('t3-mass', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), PER = 98.6 * 60, w = 0, run = true;
    var d = L.log(api, { label: 'עובי הלוח', min: 0.03, max: 100, value: 1, unit: 'מ"מ', format: function (v) { return v < 1 ? K.fmt(v, 2) : v < 10 ? K.fmt(v, 1) : K.fmt(v, 0); }, onInput: function () { cache = null; } });
    var s = api.slider({ label: 'מקום במסלול', min: 0, max: 360, step: 2, value: 0, digits: 0, unit: '°', onInput: function (v) { w = v; run = false; } });
    var say = L.say(api), cache = null, ghost = [];
    api.note('לוח אלומיניום צבוע שחור שפונה תמיד אל השמש, במסלול של הלוויין שלנו. החישוב רץ כמה הקפות עד שהמחזור חוזר על עצמו.');
    api.onState(function (q) { if (q.d) { d.set(q.d); cache = null; } if (q.w != null) { w = q.w; s.set(w); run = false; } });
    api.keeps(function () { return run; }, function (v) { run = v; });      /* opened on the whole screen it goes on running, or goes on standing */
    /* the temperature along one orbit, after it repeats itself */
    function orbit(mm) {
      var cap = mm / 1000 * 2700 * 900, A = 0.92 * H.SUN, B = 120, T = Math.pow((A * 0.655 + B) / (2 * 0.88 * H.SB), 0.25), out = [], n, k, N = 360, sub = Math.max(1, Math.ceil(PER / N / Math.max(0.5, cap / 30)));
      for (n = 0; n < (mm > 20 ? 14 : 5); n++) { out = []; for (k = 0; k < N; k++) { out.push(T - 273.15); var lit = H.sunAt(k).lit; for (var j = 0; j < sub; j++) T += ((lit ? A : 0) + B - 2 * 0.88 * H.SB * T * T * T * T) * PER / N / sub / cap; } } return out;
    }
    L.alive(api, function (dt) { if (!run) return false; w = (w + dt * 30) % 360; s.roll(w); });
    api.onDraw(function () {
      if (!cache) cache = orbit(d.value); var ctx = cv.ctx, G = L.split(cv, 0.44, 0.52), A = G[0], R = G[1], sm = L.small(cv), T = cache[Math.floor(w) % 360], lo = Math.min.apply(null, cache), hi = Math.max.apply(null, cache), k;
      ctx.clearRect(0, 0, cv.w, cv.h); var o = { x: A.x + 4, y: A.y + 2, w: A.w - 8, h: A.h - 4 }, cam = H.orbit(ctx, o, w, { sat: 0 }, C), p = cam.place(w), lit = H.sunAt(w).lit;
      ctx.save(); ctx.shadowColor = H.col(T); ctx.shadowBlur = 16; L.round(ctx, p[0] - 15, p[1] - 3.5, 30, 7, 3, H.col(T), '#fff', 1); ctx.restore(); L.pill(ctx, H.deg(T), p[0], p[1] + (p[1] > o.y + o.h / 2 ? 18 : -18), H.col(T), { font: K.LABEL, 'in': A });
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 20), w: R.w - 12, h: sm ? R.h - 4 : R.h * 0.72 }, { x: [0, 360], y: [-200, 100], xt: [0, 90, 180, 270, 360], yt: [-200, -100, 0, 100], fx: function (v) { return v + '°'; }, fy: H.deg, xn: sm ? null : 'מקום במסלול', pad: [48, 8, 10, sm ? 22 : 36] }, C);
      ctx.save(); ctx.fillStyle = 'rgba(80,110,190,0.20)'; ctx.fillRect(P.X(118), P.y0, P.X(242) - P.X(118), P.y1 - P.y0); ctx.restore(); K.text(ctx, 'צל', P.X(180), P.y0 + 12, '#9db8e8', K.SMALL, 'center', true);
      [[0.05, 'יריעת ציפוי'], [50, 'לוח כבד']].forEach(function (g, i) { if (!ghost[i]) ghost[i] = orbit(g[0]); L.curve(ctx, ghost[i].map(function (v, x) { return [P.X(x), P.Y(v)]; }), 'rgba(255,255,255,0.22)', 1.5); });
      for (k = 1; k < 360; k += 1) K.line(ctx, P.X(k - 1), P.Y(cache[k - 1]), P.X(k), P.Y(cache[k]), H.col(cache[k]), 3.2); K.dot(ctx, P.X(w), P.Y(T), 6, '#fff');
      if (!sm) { var y = R.y + R.h * 0.86, X = R.x + R.w - 18; K.text(ctx, 'ההפרש בין החם לקר בכל הקפה', X, y, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(hi - lo, hi - lo < 10 ? 1 : 0) + '°', X, y + 28, C.you, BIG, 'right'); }
      say('לוח בעובי ' + (d.value < 1 ? K.fmt(d.value, 2) : K.fmt(d.value, d.value < 10 ? 1 : 0)) + ' מילימטר נע בכל הקפה בין ' + H.say(lo) + ' ל-' + H.say(hi) + ', הפרש של <b>' + K.fmt(hi - lo, hi - lo < 10 ? 1 : 0) + ' מעלות</b>.');
    });
  });
})();
