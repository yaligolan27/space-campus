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
    var T = L.log(api, { label: 'הטמפרטורה', min: 80, max: 6500, value: 310, unit: '°', format: function (v) { var c = v - 273; return (c < 0 ? '\u2212' : '') + K.fmt(Math.abs(c), 0); } });
    var say = L.say(api);
    api.note('הפס הצבעוני הוא האור שהעין רואה. בעקומה, גובה השיא קבוע תמיד, כדי שיראו היכן הוא עומד. את העוצמה מראה המספר שליד הכדור.');
    api.onState(function (s) { if (s.T) T.set(s.T); });
    var KNOWN = [[90, 'צד הלילה של הירח'], [293, 'לוויין'], [310, 'גוף האדם'], [470, 'תנור'], [1400, 'לבה'], [2800, 'נורת להט'], [5772, 'השמש']];
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.42, 0.48), A = G[0], R = G[1], sm = L.small(cv), v = T.value, e = eye(v), peak = 2898 / v, w = H.SB * Math.pow(v, 4), low = cv.low, by = sm && !low, cx = A.x + A.w * (by ? 0.3 : 0.5), cy = A.y + A.h * (low ? 0.38 : sm ? 0.5 : 0.42), r = Math.min(A.w, A.h) * (low ? 0.2 : sm ? 0.3 : 0.25), k, vis = e.lum > 0.03;
      ctx.clearRect(0, 0, cv.w, cv.h);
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
      say('ב-' + H.say(v - 273) + ' השיא באורך גל של <b>' + K.fmt(peak, peak < 3 ? 2 : 1) + '</b> אלפיות המילימטר, ומכל מטר רבוע יוצאים <b>' + (w > 1e6 ? K.fmt(w / 1e6, 1) + ' מיליון' : K.fmt(w, w < 10 ? 1 : 0)) + '</b> ואט.');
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
      if (!sm) { var y = R.y + R.h * 0.8, X = R.x + R.w - 18; K.text(ctx, 'לעומת אותו מקרן ב-20 מעלות', X, y, C.muted, K.SMALL, 'right', true); K.text(ctx, 'פי ' + K.fmt(w / ref, Math.abs(w / ref - 1) < 0.005 ? 0 : 2), X, y + 28, C.you, BIG, 'right', true); }
      say('מקרן של ' + K.fmt(a, 1) + ' מטר רבוע ב-' + H.say(T.value) + ' פולט <b>' + K.fmt(w, 0) + ' ואט</b>' + (T.value === 20 ? '.' : ', פי ' + K.fmt(w / ref, 2) + ' ממה שהוא פולט ב-20 מעלות.'));
    });
  });

  /* =====================================================================================
     3. The temperature that a body settles on, at any distance from the Sun.
     ===================================================================================== */
  Campus.sim('t3-ball', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = 0, kind = 'ball', KIND = { ball: ['כדור', 4], two: ['לוח מול השמש', 2], back: ['לוח עם גב מבודד', 1] };
    var PL = [['חמה', 0.39], ['נוגה', 0.72], ['ארץ', 1], ['מאדים', 1.52], ['צדק', 5.2], ['שבתאי', 9.6], ['אורנוס', 19.2], ['נפטון', 30.1]];
    var r = L.log(api, { label: 'המרחק מהשמש', min: 0.25, max: 40, value: 1, unit: 'יחידות', format: function (v) { return K.fmt(v, v < 10 ? 2 : 1); } });
    var m = api.choice({ label: 'הצורה', options: Object.keys(KIND).map(function (k) { return { value: k, label: KIND[k][0] }; }), value: 'ball', onChange: function (v) { kind = v; } });
    var say = L.say(api);
    api.note('יחידה אחת היא המרחק של כדור הארץ מהשמש, 150 מיליון קילומטר. הגוף שחור, ואין לידו כוכב לכת. גודל השמש מצויר כפי שנראה משם, מוגדל.');
    api.onState(function (s) { if (s.r) r.set(s.r); if (s.kind) { kind = s.kind; m.set(kind); } });
    function temp(d, k) { return Math.pow(H.SUN / (d * d) / (KIND[k][1] * H.SB), 0.25) - 273.15; }
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), h1 = cv.h * (sm ? 0.52 : 0.56), A = { x: 0, y: 0, w: cv.w, h: h1 }, B = { x: 0, y: h1, w: cv.w, h: cv.h - h1 }, d = r.value, T = temp(d, kind), col = H.col(T), k, cx = A.w * 0.6, cy = A.h * 0.54, R = Math.min(A.h * 0.24, 62);
      ctx.clearRect(0, 0, cv.w, cv.h); for (k = 0; k < 70; k++) K.dot(ctx, L.rnd(k, 1) * A.w, L.rnd(k, 2) * A.h, 0.5 + L.rnd(k, 3) * 0.8, 'rgba(220,232,255,0.45)');
      var sr = K.clamp((sm ? 26 : 40) / Math.pow(d, 0.55), 2.5, 90), disc = sr * 1.14 + 3, sx = Math.max(sm ? 34 : 70, disc + (sm ? 14 : 24)), o = Math.max(disc + 6, Math.min(sr * 2.1 + 10, sx, cy, A.h - cy)), f = (disc - sr * 0.4) / (o - sr * 0.4), g = ctx.createRadialGradient(sx, cy, sr * 0.4, sx, cy, o);
      /* the Sun, whole, and its light, which ends inside the picture */
      g.addColorStop(0, '#fffbe8'); g.addColorStop(f * 0.84, '#ffe08a'); g.addColorStop(f, 'rgba(255,190,70,0.5)'); g.addColorStop(1, 'rgba(255,160,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, cy, o, 0, 7); ctx.fill();
      /* sunlight that arrives: the closer, the denser */
      var n = Math.round(K.clamp(9 / Math.pow(d, 0.6), 1, 15)), hit = kind === 'ball' ? R : R * 1.1; for (k = 0; k < n; k++) { var y = cy + (n === 1 ? 0 : (k / (n - 1) - 0.5) * 2 * hit * 0.92), xe = kind === 'ball' ? cx - Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy))) - 5 : cx - 12; K.arrow(ctx, Math.max(sx + sr + 12, xe - (sm ? 90 : 190)), y, xe, y, 'rgba(255,211,107,0.85)', 2); }
      /* heat that leaves */
      var W = H.SUN / (d * d) / KIND[kind][1], q = K.clamp(1 + Math.log(W / 0.2) / Math.LN10 * 0.55, 0.9, 3.2);
      if (kind === 'ball') { for (k = 0; k < 12; k++) { var a = 2 * Math.PI * k / 12 + 0.26; H.ray(ctx, cx + (R + 5) * Math.cos(a), cy + (R + 5) * Math.sin(a), cx + (R + (sm ? 26 : 46)) * Math.cos(a), cy + (R + (sm ? 26 : 46)) * Math.sin(a), col, q, t * 1.4); }
        var b = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.3, R * 0.1, cx, cy, R); b.addColorStop(0, S.mixHex('#ffffff', col, 0.65).reduce(function (s, v, i) { return s + (i ? ',' : '') + Math.round(v * 255); }, 'rgb(') + ')'); b.addColorStop(1, col); ctx.fillStyle = b; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); }
      else { for (k = 0; k < 6; k++) { var yy = cy + (k - 2.5) * R * 0.38; if (kind === 'two') H.ray(ctx, cx + 10, yy, cx + (sm ? 56 : 92), yy, col, q, t * 1.4); H.ray(ctx, cx - 10, yy + 6, cx - (sm ? 46 : 80), yy + 6, col, q, t * 1.4); } L.round(ctx, cx - 6, cy - R * 1.15, 12, R * 2.3, 4, col); if (kind === 'back') { L.round(ctx, cx + 6, cy - R * 1.15, 14, R * 2.3, 4, '#5b6473'); K.text(ctx, 'בידוד', cx + 28, cy, C.muted, K.SMALL, 'left', true); } }
      var tx = A.w - 14; L.pill(ctx, H.deg(T), kind === 'ball' ? cx : cx, cy + (kind === 'ball' ? 0 : -R * 1.15 - 16), '#fff', { font: K.LABEL, bg: 'rgba(6,11,20,0.62)' }); K.text(ctx, 'נכנס: ' + K.fmt(H.SUN / d / d, H.SUN / d / d < 10 ? 1 : 0), tx, A.y + 18, C.you, K.SMALL, 'right', true); K.text(ctx, 'ואט לכל מטר רבוע', tx, A.y + 35, C.muted, K.SMALL, 'right', true);
      /* temperature against distance, with the planets */
      var P = L.graph(ctx, { x: B.x + 4, y: B.y, w: B.w - 12, h: B.h }, { x: [0.25, 40], xlog: 1, y: [-270, 530], xt: [], yt: sm ? [-200, 0, 200] : [-200, -100, 0, 100, 200, 400], fy: H.deg, pad: [48, 6, 10, sm ? 26 : 30] }, C), c2 = [];
      for (k = 0; k <= 80; k++) { var x = 0.25 * Math.pow(160, k / 80); c2.push([x, temp(x, kind)]); } for (k = 1; k < c2.length; k++) K.line(ctx, P.X(c2[k - 1][0]), P.Y(c2[k - 1][1]), P.X(c2[k][0]), P.Y(c2[k][1]), H.col(c2[k][1]), 3.5);
      PL.forEach(function (p, i) { var X = P.X(p[1]); K.line(ctx, X, P.y0, X, P.y1, 'rgba(255,255,255,0.09)', 1); if (!sm || i % 2 === 0 || i > 5 && 0) K.text(ctx, p[0], X, P.y1 + 13, p[0] === 'ארץ' ? C.text : C.muted, K.SMALL, 'center', true); K.dot(ctx, X, P.Y(temp(p[1], kind)), 3, '#fff'); });
      K.line(ctx, P.X(d), P.y0, P.X(d), P.y1, 'rgba(255,255,255,0.35)', 1); K.dot(ctx, P.X(d), P.Y(T), 7, col); K.ring(ctx, P.X(d), P.Y(T), 7, '#fff', 1.6);
      say(KIND[kind][0] + ' במרחק של ' + K.fmt(d, d < 10 ? 2 : 1) + ' יחידות מהשמש מתייצב על <b>' + H.say(T) + '</b>.');
    });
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
