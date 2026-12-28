/* Space engineering, chapter 5, topic 4: a color that cools. The map of coatings, the two spectra that make it possible, how a radiator
   ages in the sunlight, and a spacecraft that turns like a roast.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-heat.js (Heat) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat, D = L.D, BIG = '800 24px "Noto Sans Hebrew", sans-serif';
  /* share of the sunlight taken in, share of a black body's heat sent out */
  var MAT = { black: ['צבע שחור', 0.95, 0.87, '#15171b', 0.05, 0.8], white: ['צבע לבן', 0.2, 0.9, '#f2f4f7', 0, 0.75], osr: ['אריחי מראה', 0.08, 0.8, '#dfe8f2', 0.9, 0.08], al: ['אלומיניום מבריק', 0.15, 0.05, '#c4cbd6', 0.95, 0.2], gold: ['זהב מבריק', 0.25, 0.03, '#f0ae38', 0.95, 0.2], cell: ['תאי שמש', 0.75, 0.85, '#1c3f7c', 0.5, 0.25], kap: ['ציפוי הזהוב של הלוויין', 0.4, 0.75, '#d99a2b', 0.8, 0.3] };
  function ballT(a, e) { return Math.pow(a * H.SUN / (4 * e * H.SB), 0.25) - 273.15; }

  /* =====================================================================================
     1. The map of coatings: a ball in the Sun, near the Earth's distance.
     ===================================================================================== */
  Campus.sim('t4-map', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = 0, bg = null, bw = 0;
    var a = api.slider({ label: 'כמה אור שמש נקלט', min: 0.05, max: 1, step: 0.01, value: 0.95, digits: 2, unit: '' });
    var e = api.slider({ label: 'כמה חום נפלט', min: 0.02, max: 1, step: 0.01, value: 0.87, digits: 2, unit: '' });
    var say = L.say(api), box = null;
    api.note('כדור בשמש, רחוק מכל כוכב לכת. 1 הוא גוף שחור. ערכים אופייניים לציפוי חדש. אפשר לגרור את הנקודה במפה, או לגעת בחומר.');
    api.onState(function (s) { if (s.m) { a.set(MAT[s.m][1]); e.set(MAT[s.m][2]); } if (s.a) a.set(s.a); if (s.e) e.set(s.e); });
    function near() { var k, b = null, m = 0.045; for (k in MAT) { var q = Math.hypot(MAT[k][1] - a.value, MAT[k][2] - e.value); if (q < m) { m = q; b = k; } } return b; }
    api.grab(cv, [{ at: function () { return box ? [box.X(e.value), box.Y(a.value)] : [0, 0]; }, set: function (x, y) { if (!box) return; var E = K.clamp(box.XI(x), 0.02, 1), A = K.clamp(box.YI(y), 0.05, 1), k; for (k in MAT) if (Math.hypot(box.X(MAT[k][2]) - x, box.Y(MAT[k][1]) - y) < 12) { E = MAT[k][2]; A = MAT[k][1]; } a.set(+A.toFixed(2)); e.set(+E.toFixed(2)); api.redraw(); }, r: 30 }], { hint: 'גררו את הנקודה' });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.7), A = G[0], R = G[1], sm = L.small(cv), T = ballT(a.value, e.value), k, m = near(), col = m ? MAT[m] : null;
      ctx.clearRect(0, 0, cv.w, cv.h); var P = box = L.graph(null, { x: A.x + 4, y: A.y + (sm ? 0 : 4), w: A.w - 10, h: A.h - 4 }, { x: [0, 1], y: [0, 1], pad: [40, 26, 38, 40] }, C), w = Math.round(P.x1 - P.x0), h = Math.round(P.y1 - P.y0);
      /* the background: the temperature of every pair */
      if (!bg || bw !== w) { bg = document.createElement('canvas'); bg.width = 80; bg.height = 60; bw = w; var x = bg.getContext('2d'), im = x.createImageData(80, 60), i, j; for (j = 0; j < 60; j++) for (i = 0; i < 80; i++) { var c = H.rgb(ballT(Math.max(0.01, 1 - (j + 0.5) / 60), Math.max(0.008, (i + 0.5) / 80))), o = (j * 80 + i) * 4; im.data[o] = c[0]; im.data[o + 1] = c[1]; im.data[o + 2] = c[2]; im.data[o + 3] = 255; } x.putImageData(im, 0, 0); }
      ctx.save(); ctx.globalAlpha = 0.66; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bg, P.x0, P.y0, w, h); ctx.restore(); L.rect(ctx, P.x0, P.y0, w, h, null, 'rgba(255,255,255,0.2)');
      [-100, -50, 0, 50, 100, 200].forEach(function (v) { var r = 4 * H.SB * Math.pow(v + 273.15, 4) / H.SUN, xe = Math.min(1, 1 / r), X = P.X(xe), Y = P.Y(Math.min(1, r * xe)); K.line(ctx, P.x0, P.y1, X, Y, 'rgba(6,11,20,0.45)', 1.2); if (xe < 1) K.text(ctx, H.deg(v), X, Y + 10, C.text, K.NUMS); else K.text(ctx, H.deg(v), X + 5, Y, C.muted, K.NUMS, 'left'); });
      [0, 0.5, 1].forEach(function (v) { K.text(ctx, String(v), P.X(v), P.y1 + 12, C.muted, K.NUMS); K.text(ctx, String(v), P.x0 - 8, P.Y(v), C.muted, K.NUMS, 'right'); }); K.text(ctx, 'כמה חום נפלט', (P.x0 + P.x1) / 2, P.y1 + 28, C.muted, K.SMALL, 'center', true); K.text(ctx, 'כמה אור שמש נקלט', P.x0 + 2, P.y0 - 12, C.muted, K.SMALL, 'left', true);
      for (k in MAT) { var X2 = P.X(MAT[k][2]), Y2 = P.Y(MAT[k][1]), right = MAT[k][2] < 0.5; K.dot(ctx, X2, Y2, 6, MAT[k][3]); K.ring(ctx, X2, Y2, 6, '#0b1220', 1.5); if (!sm || k !== 'kap') K.text(ctx, k === 'kap' ? 'הציפוי הזהוב' : MAT[k][0], X2 + (right ? 11 : sm && k === 'black' ? -15 : -11), Y2 + (k === 'osr' ? 3 : sm && k === 'black' ? 12 : sm && k === 'gold' ? -7 : sm && k === 'al' ? 7 : 0), C.text, K.SMALL, right ? 'left' : 'right', true); }
      K.ring(ctx, P.X(e.value), P.Y(a.value), 12, '#fff', 3);
      /* the ball itself */
      var cam = S.orbitCam({ x: R.x, y: R.y, w: R.w, h: sm ? R.h : R.h * 0.62, yaw: 60, pitch: 10, dist: 4.6, fov: 34, at: [0, 0, 0] }), sun = S.unit([0.35, 0.75, -0.45]); S.stars(ctx, cam, { a: 0.6 });
      S.draw(ctx, { cam: cam, items: [{ m: 'ball', M: S.mat([0, 0, 0], null, [0.72, 0.72, 0.72]), c: col ? col[3] : S.mixHex('#f2f4f7', '#15171b', a.value), metal: col ? col[4] : 1 - e.value, r: col ? col[5] : 0.3 + 0.5 * e.value }], sun: sun, shine: 0, amb: 0.3, shadow: 0 });
      var o = cam.at([0, 0, 0]), pr = cam.px([0, 0, 0], 0.72), n = Math.round(e.value * 12); for (k = 0; k < n; k++) { var an = 2 * Math.PI * k / n; H.ray(ctx, o[0] + (pr + 5) * Math.cos(an), o[1] + (pr + 5) * Math.sin(an), o[0] + (pr + (sm ? 20 : 30)) * Math.cos(an), o[1] + (pr + (sm ? 20 : 30)) * Math.sin(an), H.col(T), 2, t * 1.4); }
      if (sm) L.pill(ctx, H.deg(T), o[0], o[1], '#fff', { font: K.LABEL });
      else { var X = R.x + R.w / 2, y = R.y + R.h * 0.72; K.text(ctx, m ? MAT[m][0] : 'ציפוי משלכם', X, y, C.text, K.LABEL, 'center', true); K.text(ctx, H.deg(T), X, y + 34, H.col(T), '800 34px "Noto Sans Hebrew", sans-serif'); }
      say((m ? 'כדור עם <b>' + MAT[m][0] + '</b>' : 'כדור עם הציפוי הזה') + ' מתייצב בשמש על <b>' + H.say(T) + '</b>. הוא קולט ' + K.fmt(a.value * 100, 0) + '% מהאור ופולט ' + K.fmt(e.value * 100, 0) + '% ממה שגוף שחור פולט.');
    });
  });

  /* =====================================================================================
     2. Two kinds of waves: sunlight comes in short, heat leaves long.
     ===================================================================================== */
  /* how much of each wavelength the surface takes in (and so sends out), in rough steps */
  var CUR = { white: function (u) { return u < 0.36 ? 0.9 : u < 0.4 ? 0.9 - (u - 0.36) * 20 : u < 2.2 ? 0.08 + 0.04 * u : u < 3.2 ? 0.168 + (u - 2.2) * 0.752 : 0.92; }, black: function () { return 0.94; }, metal: function (u) { return K.clamp(0.19 - 0.055 * Math.log(u / 0.3), 0.035, 0.22); }, sel: function (u) { return u < 1.6 ? 0.94 : u < 2.6 ? 0.94 - (u - 1.6) * 0.86 : 0.08; } }, CN = { white: 'צבע לבן', black: 'צבע שחור', metal: 'מתכת מבריקה', sel: 'ציפוי לדוד שמש' };
  function planck(um, T) { return 1 / (Math.pow(um, 5) * (Math.exp(Math.min(700, 14387.8 / (um * T))) - 1)); }
  function share(fn, T) { var a = 0, b = 0, k; for (k = 0; k < 240; k++) { var u = 0.2 * Math.pow(400, k / 239), w = planck(u, T) * u; a += w * fn(u); b += w; } return a / b; }
  Campus.sim('t4-two', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.58), m = 'white';
    var c = api.choice({ label: 'הציפוי', options: Object.keys(CN).map(function (k) { return { value: k, label: CN[k] }; }), value: 'white', onChange: function (v) { m = v; } });
    var T = api.slider({ label: 'טמפרטורת הלוח', min: -80, max: 200, step: 10, value: 20, digits: 0, unit: '°', format: function (v) { return (v < 0 ? '\u2212' : '') + Math.abs(v); } });
    var say = L.say(api);
    api.note('שני הספקטרומים מצוירים באותו גובה, כדי להשוות את מקומם. הקו העבה הוא חלק האור שהציפוי קולט בכל אורך גל, בקירוב.');
    api.onState(function (s) { if (s.m) { m = s.m; c.set(m); } if (s.T != null) T.set(s.T); });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), fn = CUR[m], tk = T.value + 273.15, al = share(fn, 5772), ep = share(fn, tk), k, P, a = [], b = [], a2 = [], b2 = [], f = [];
      ctx.clearRect(0, 0, cv.w, cv.h); var gh = cv.h * (sm ? 0.68 : 0.72); P = L.graph(ctx, { x: 4, y: 0, w: cv.w - 12, h: gh }, { x: [0.2, 60], xlog: 1, y: [0, 1.15], xt: [0.2, 0.5, 1, 3, 10, 30], yt: [0, 0.5, 1], fx: String, fy: function (v) { return K.fmt(v * 100) + '%'; }, xn: 'אורך הגל, אלפיות המילימטר', pad: [48, 30, 10, 38] }, C);
      var ms = planck(2898 / 5772, 5772), mb = planck(2898 / tk, tk); for (k = 0; k <= 200; k++) { var u = 0.2 * Math.pow(300, k / 200), X = P.X(u), s = planck(u, 5772) / ms, h = planck(u, tk) / mb, q = fn(u); a.push([X, P.Y(s)]); b.push([X, P.Y(h)]); a2.push([X, P.Y(s * q)]); b2.push([X, P.Y(h * q)]); f.push([X, P.Y(q)]); }
      var hc = H.col(Math.max(30, T.value)); L.area(ctx, a, P.y1, 'rgba(255,211,107,0.12)'); L.area(ctx, b, P.y1, H.css(Math.max(30, T.value), 0.12)); L.area(ctx, a2, P.y1, 'rgba(255,211,107,0.62)'); L.area(ctx, b2, P.y1, H.css(Math.max(30, T.value), 0.62)); L.curve(ctx, a, 'rgba(255,211,107,0.7)', 1.6); L.curve(ctx, b, H.css(Math.max(30, T.value), 0.8), 1.6); L.curve(ctx, f, '#fff', 2.6);
      K.text(ctx, 'אור השמש', P.X(0.52), P.y0 - 14, C.you, K.LABEL, 'center', true); K.text(ctx, 'החום של הלוח', P.X(2898 / tk), P.y0 - 14, hc, K.LABEL, 'center', true);
      var y = gh + (sm ? 14 : 26), W = (cv.w - 60) / 2; L.meter(ctx, 20 + W + 20, y, W, sm ? 'נקלט מהשמש' : 'חלק האור שנקלט', K.fmt(al * 100, 0) + '%', al, C.you, C); L.meter(ctx, 20, y, W, sm ? 'נפלט כחום' : 'חלק החום שנפלט', K.fmt(ep * 100, 0) + '%', ep, hc, C);
      var bt = ballT(al, ep); if (!sm) K.text(ctx, 'כדור עם הציפוי הזה, בשמש: ' + H.deg(bt), cv.w / 2, y + 44, C.text, K.LABEL, 'center', true);
      say('<b>' + CN[m] + '</b> ' + (m === 'metal' ? 'קולטת' : 'קולט') + ' <b>' + K.fmt(al * 100, 0) + '%</b> מאור השמש, ו' + (m === 'metal' ? 'פולטת' : 'פולט') + ' <b>' + K.fmt(ep * 100, 0) + '%</b> ממה שגוף שחור פולט ב-' + H.say(T.value) + '. ' + (al < ep * 0.6 ? 'ציפוי כזה מקרר.' : al > ep * 1.7 ? 'ציפוי כזה מחמם.' : 'הוא מתנהג כמעט כמו גוף שחור.'));
    });
  });

  /* =====================================================================================
     3. Years in the sunlight: the white turns yellow.
     ===================================================================================== */
  Campus.sim('t4-age', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.58), m = 'white', FL = [0, 0];
    var c = api.choice({ label: 'ציפוי המקרן', options: [{ value: 'white', label: 'צבע לבן' }, { value: 'osr', label: 'אריחי מראה' }], value: 'white', onChange: function (v) { m = v; } });
    var y = api.slider({ label: 'שנים בחלל', min: 0, max: 15, step: 0.5, value: 0, digits: 1, unit: 'שנים', format: function (v) { return K.fmt(v, v % 1 ? 1 : 0); } });
    var g = api.slider({ label: 'זווית השמש מעל המקרן', min: 0, max: 40, step: 2, value: 20, digits: 0, unit: '°' });
    var say = L.say(api), view = L.view(api, cv, { yaw: -50, pitch: 14, dist: 5.2, fov: 34, at: [0, 0, 0] });
    api.note('לוויין לדוגמה עם 200 ואט בפנים ומקרן של 0.8 מטר רבוע, שהשמש פוגעת בו בזווית קבועה. קצב ההזדקנות אופייני למסלול גבוה.');
    api.onState(function (s) { if (s.m) { m = s.m; c.set(m); } if (s.y != null) y.set(s.y); if (s.g != null) g.set(s.g); });
    function alpha(k, v) { return k === 'white' ? 0.2 + 0.35 * (1 - Math.exp(-v / 4)) : 0.08 + 0.09 * (1 - Math.exp(-v / 6)); }
    function temp(k, v) { return H.body(200, 0.8, { eps: MAT[k][2], earth: 0, sun: alpha(k, v) * H.SUN * Math.sin(g.value * D) }); }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.44, 0.48), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), al = alpha(m, y.value), T = temp(m, y.value), k, sd = S.unit([0.25, -Math.sin(g.value * D), -Math.cos(g.value * D)]);
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      var yel = K.clamp((al - (m === 'white' ? 0.2 : 0.08)) / 0.35, 0, 1), rc = S.mixHex(m === 'white' ? '#f6f8fb' : '#dfe8f2', '#a5762f', yel);
      S.draw(ctx, { cam: cam, items: S.sat({ wing: 0, rad: 0.8 }).map(function (i) { return i.id === 'rad' ? Object.assign(i, { c: rc, k: m === 'osr' ? 4 : 0, metal: m === 'osr' ? 0.35 : 0, r: m === 'osr' ? 0.16 : 0.8, e: rc, ek: 0.12 }) : i; }), sun: sd, shine: 0.3, amb: 0.26 });
      if (g.value) S.arrow(ctx, cam, S.add([0, -0.5, 0], sd, 1.7), S.add([0, -0.52, 0], sd, 0.12), C.you, 3.5); L.pill(ctx, 'המקרן קולט ' + K.fmt(al * 100, 0) + '% מהאור', A.x + A.w / 2, A.y + A.h - 16, C.text, { 'in': A });
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 2 : 30), w: R.w - 12, h: sm ? R.h - 4 : R.h * 0.72 }, { x: [0, 15], y: [-20, 64], xt: [0, 5, 10, 15], yt: [-20, 0, 20, 40, 60], fy: H.deg, xn: sm ? null : 'שנים בחלל', xu: 'שנים', yn: sm ? null : 'הטמפרטורה בתוך הלוויין', pad: [46, sm ? 8 : 26, 10, sm ? 22 : 36] }, C);
      ctx.save(); ctx.fillStyle = 'rgba(124,207,155,0.16)'; ctx.fillRect(P.x0, P.Y(30), P.x1 - P.x0, P.Y(10) - P.Y(30)); ctx.restore(); K.text(ctx, 'התחום המותר', P.x1 - 6, P.Y(20), C.c, K.SMALL, 'right', true);
      ['white', 'osr'].forEach(function (q) { L.curve(ctx, L.trace(P, function (v) { return temp(q, v); }, 0, 15, 40), q === m ? '#fff' : 'rgba(255,255,255,0.28)', q === m ? 3 : 1.6, q === m ? null : [5, 5]); }); K.dot(ctx, P.X(y.value), P.Y(T), 7, H.col(T)); K.ring(ctx, P.X(y.value), P.Y(T), 7, '#fff', 1.6);
      L.pill(ctx, H.deg(T), P.X(y.value), P.Y(T) + (T < 20 ? 20 : -20), H.col(T), { font: K.LABEL, 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } });
      say((y.value ? 'אחרי ' + K.fmt(y.value, y.value % 1 ? 1 : 0) + ' שנים קולט המקרן' : 'מקרן חדש קולט') + ' <b>' + K.fmt(al * 100, 0) + '%</b> מאור השמש, והלוויין מתייצב על <b>' + H.say(T) + '</b>' + (T > 30 ? ', מעל המותר.' : T < 10 ? ', מתחת למותר.' : ', בתחום המותר.'));
    });
  });

  /* =====================================================================================
     4. Turning like a roast.
     ===================================================================================== */
  Campus.sim('t4-roll', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), N = 36, T = [], ang = 0, clock = 0, fast = 0, k, memo = {};
    var per = api.slider({ label: 'סיבובים בשעה', min: 0, max: 6, step: 0.5, value: 0, digits: 1, unit: '', onInput: function () { go(); } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 40, pitch: 10, dist: 9.2, fov: 34, at: [0, 0, 0] });
    api.note('דופן דקה של חללית גלילית, 6 קילוגרם לכל מטר רבוע, עם ציפוי של 0.4 ו-0.6. השמש מהצד, ואין לידה כוכב לכת. הזמן מואץ פי 600.');
    api.button('מההתחלה', function () { go(1); }); api.onState(function (s) { if (s.n != null) per.set(s.n); go(1); });
    function step(dt) { ang = (ang + per.value * 360 / 3600 * dt) % 360; fast = 0; for (var i = 0; i < N; i++) { var a = (i * 360 / N + ang) * D, sun = Math.max(0, Math.cos(a)) * 0.4 * H.SUN, tk = T[i] + 273.15, l = T[(i + N - 1) % N], r = T[(i + 1) % N]; var q = (sun + 14 - 0.6 * H.SB * tk * tk * tk * tk + 0.9 * (l + r - 2 * T[i])) / (6 * 900); T[i] += q * dt; fast = Math.max(fast, Math.abs(q)); } clock += dt; }
    function go(reset) { if (reset || !T.length) { T = []; for (k = 0; k < N; k++) T.push(20); ang = 0; } clock = 0; if (L.STILL) for (k = 0; k < 2400; k++) step(15); }
    go(1); L.alive(api, function (dt) { var s = Math.min(0.1, dt) * 600, m = Math.ceil(s / 12); for (var j = 0; j < m; j++) step(s / m); if (!m) step(0); return per.value > 0 || fast > 2e-5; });      /* one that does not turn comes to rest */
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.58, 0.58), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), it = [], lo = Math.min.apply(null, T), hi = Math.max.apply(null, T), i, cx, cy;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      for (i = 0; i < N; i++) { var a = (i + 0.5) * 360 / N + ang, q = S.mul(S.turn([1, 0, 0], a), S.turn([0, 1, 0], 0)), n = S.apply(q, [0, 1, 0]), c = H.col(T[i]); it.push({ m: 'box', M: S.mat(S.scale(n, 0.98), S.mul(S.turn([1, 0, 0], a), [1, 0, 0, 0]), [2.6, 0.04, 0.174]), sz: [2.6, 0.04, 0.174], c: c, r: 0.7, metal: 0.1, e: c, ek: 0.32 }); }
      it.push({ m: 'cone', M: S.mat([1.95, 0, 0], S.turn([0, 1, 0], -90), [0.98, 0.98, 1.2]), c: '#aeb6c2', metal: 0.6, r: 0.35 }); it.push({ m: 'bell', M: S.mat([-1.75, 0, 0], S.turn([0, 1, 0], -90), [0.62, 0.62, 0.9]), c: '#8d7f74', metal: 0.8, r: 0.35 }); it.push({ m: 'rod', M: S.mat([-1.32, 0, 0], S.turn([0, 1, 0], 90), [0.96, 0.96, 0.05]), c: '#39414d', r: 0.6 });
      S.draw(ctx, { cam: cam, items: it, sun: [0, 1, 0], shine: 0, amb: 0.55, shadow: 0 });
      for (i = -1; i <= 1; i++) S.arrow(ctx, cam, [i * 0.9, 3.1, 0], [i * 0.9, 1.25, 0], C.you, 3); var z = cam.at([0, 3.1, 0]); if (z) L.pill(ctx, 'השמש', z[0], z[1] - 14, C.you, { 'in': A });
      if (per.value) L.ring3(ctx, cam, [1.35, 0, 0], [1, 0, 0], 1.3, 200, 330, C.c, 3, 1);
      /* the wall around, seen from its end */
      cx = R.x + R.w / 2; cy = R.y + (sm ? R.h * 0.52 : R.h * 0.4); var r1 = Math.min(R.w * 0.3, R.h * (sm ? 0.42 : 0.27)), r0 = r1 * 0.74; for (i = 0; i < N; i++) { var b = -(i * 360 / N + ang + 0) * D, b2 = b - 360 / N * D * 1.04; ctx.save(); ctx.fillStyle = H.col(T[i]); ctx.beginPath(); ctx.arc(cx, cy, r1, b, b2, true); ctx.arc(cx, cy, r0, b2, b); ctx.closePath(); ctx.fill(); ctx.restore(); }
      for (i = -1; i <= 1; i++) K.arrow(ctx, Math.min(cx + r1 + 52, R.x + R.w - 4), cy + i * r1 * 0.5, cx + r1 + 8, cy + i * r1 * 0.5, C.you, 2.2);
      K.text(ctx, H.deg(hi), cx, cy - 11, H.col(hi), K.LABEL); K.text(ctx, H.deg(lo), cx, cy + 11, H.col(lo), K.LABEL);
      if (!sm) { var X = R.x + R.w - 20, y = R.y + R.h * 0.8; K.text(ctx, 'ההפרש בין הצד החם לקר', X, y, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(hi - lo, 0) + '°', X, y + 28, hi - lo > 60 ? '#ff7a4a' : C.c, BIG, 'right'); }
      var e = steady(); say((!per.value ? 'בלי סיבוב' : per.value === 1 ? 'בסיבוב אחד בשעה' : per.value < 1 ? 'בחצי סיבוב בשעה' : 'ב-' + K.fmt(per.value, per.value % 1 ? 1 : 0) + ' סיבובים בשעה') + ' ההפרש בין הצד החם לצד הקר מתייצב על <b>' + K.fmt(e, 0) + ' מעלות</b>.');
    });
    /* the difference after a long time, computed at once */
    function steady() { var v = per.value; if (memo[v] != null) return memo[v]; var t0 = T.slice(), a0 = ang, c0 = clock, m, hi = 0; T = T.map(function () { return 0; }); for (m = 0; m < 5200; m++) step(20); hi = 0; var lo2 = Math.min.apply(null, T), hi2 = Math.max.apply(null, T); hi = hi2 - lo2; T = t0; ang = a0; clock = c0; return (memo[v] = hi); }
  });
})();
