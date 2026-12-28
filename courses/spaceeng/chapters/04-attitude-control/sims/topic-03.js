/* Space engineering, chapter 4, topic 3: the sensors. One direction is not enough, a slit that turns an angle into a place, the star camera
   over the real sky, a gyroscope that drifts, and what each sensor is worth on the ground.
   Needs sims/00-scene.js (window.Sat3), sims/00-sky.js (window.LabSky), sims/00-tools.js (window.Lab) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, D = L.D;

  /* =====================================================================================
     1. The Sun alone leaves a whole circle of possible attitudes.
     ===================================================================================== */
  Campus.sim('t3-one', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), two = false, SUN = S.unit([0.55, -0.5, -0.67]);
    var a = api.slider({ label: 'סיבוב סביב קו השמש', min: -180, max: 180, step: 2, value: 110, digits: 0, unit: '°' });
    var mc = api.choice({ label: 'מה מודדים', options: [{ value: 'sun', label: 'רק את השמש' }, { value: 'two', label: 'שמש וכדור הארץ' }], value: 'sun', onChange: function (v) { two = v === 'two'; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 118, pitch: 14, dist: 8.6, fov: 34, at: [0, 0, 0.1] });
    api.note('החישוב מדויק: סיבוב סביב הקו אל השמש לא משנה את הזווית שבה השמש פוגעת בחיישן. חיישן הארץ מודד את הזווית בין המצלמה לבין מרכז כדור הארץ.');
    api.onState(function (s) { if (s.a != null) a.set(s.a); if (s.two != null) { two = !!s.two; mc.set(two ? 'two' : 'sun'); } });
    function cam3(v) { return S.apply(S.turn(SUN, v), [0, 0, 1]); }
    function off(v) { return Math.acos(K.clamp(cam3(v)[2], -1, 1)) / D; }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.64, 0.68), A = G[0], R = G[1], cam = view(A), q = S.turn(SUN, a.value), k, o = off(a.value), ok = o < 3, taken = [];
      function keep(b) { taken.push([b[0] - 4, b[1] - 3, b[0] + b[2] + 4, b[1] + b[3] + 3]); }
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      var cone = []; for (k = 0; k <= 60; k++) cone.push(cam3(k * 6).map(function (x) { return x * 2.1; }));
      S.path(ctx, cam, [[0, 0, 0], S.scale(SUN, 2.9)], C.you, 2.5); S.arrow(ctx, cam, S.scale(SUN, 2.6), S.scale(SUN, 3), C.you, 3);
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 0, glow: two ? { suns: '#ffd36b', earth: '#7ec8ff' } : { suns: '#ffd36b' } }), [0, 0, 0], q), sun: SUN, shine: 0.4, amb: 0.2 });
      if (!two) for (k = 0; k < 12; k++) S.path(ctx, cam, [S.scale(cam3(k * 30), 1.0), S.scale(cam3(k * 30), 2.1)], 'rgba(110,170,235,0.35)', 1.5);
      S.path(ctx, cam, cone, two ? 'rgba(110,170,235,0.35)' : C.a, two ? 1.5 : 2.5, two ? [4, 4] : null);
      S.arrow(ctx, cam, S.scale(cam3(a.value), 0.75), S.scale(cam3(a.value), 2.1), C.a, 4);
      if (two) { S.arrow(ctx, cam, [0, 0, 1.0], [0, 0, 2.5], C.c, 3, [5, 5]); var e = cam.at([0, 0, 2.5]); keep(L.pill(ctx, 'אל כדור הארץ', e[0], e[1] + 14, C.c, { 'in': A })); }
      var s = cam.at(S.scale(SUN, 3)); keep(L.pill(ctx, 'אל השמש', s[0], s[1] - 14, C.you, { 'in': A }));
      /* the name of the camera is at the tip of its arrow, or beside it when another name is there */
      var m = cam.at(S.scale(cam3(a.value), 2.1)), v = m[1] > A.y + A.h / 2 ? 14 : -14, d = (L.wide(ctx, 'המצלמה', K.SMALL) / 2 + 16) * (m[0] < cam.at([0, 0, 0])[0] ? -1 : 1), at = K.spot(ctx, 'המצלמה', K.SMALL, taken, [[m[0], m[1] + v], [m[0] + d, m[1] - v], [m[0] - d, m[1] - v]]);
      L.pill(ctx, 'המצלמה', at[0], at[1], C.a, { 'in': A });
      var x = R.x + 18, W = R.w - 36, y = R.y + (G[2] ? 16 : R.h * 0.2), st = G[2] ? 34 : R.h * 0.27, sa = Math.acos(SUN[2] * -1) / D;
      gauge(x, y, 'חיישן השמש', sa, sa, C.you); if (two) gauge(x, y + st, 'חיישן הארץ', o, 0, C.c);
      else { K.text(ctx, 'כל כיוון על הטבעת הכחולה', x + W, y + st, C.muted, K.SMALL, 'right', true); K.text(ctx, 'נותן בדיוק אותה קריאה', x + W, y + st + 18, C.muted, K.SMALL, 'right', true); }
      function gauge(x, y, name, v, want, color) {
        var good = Math.abs(v - want) < 3; K.text(ctx, name, x + W, y, C.text, K.LABEL, 'right', true); K.text(ctx, good ? 'מתאים' : 'לא מתאים', x, y, good ? C.c : C.d, K.LABEL, 'left', true);
        if (!G[2]) { K.text(ctx, 'נמדד ' + K.fmt(v, 0) + '°, צריך להיות ' + K.fmt(want, 0) + '°', x + W, y + 24, C.muted, K.SMALL, 'right', true); } else K.text(ctx, 'נמדד ' + K.fmt(v, 0) + '°, צריך ' + K.fmt(want, 0) + '°', x + W, y + 16, C.muted, K.SMALL, 'right', true);
      }
      say(!two ? 'חיישן השמש מראה <b>אותה קריאה בכל זווית</b>. הלוויין יודע איפה השמש, ולא לאן המצלמה מביטה.' : ok ? 'שני החיישנים מתאימים. נשאר <b>כיוון אחד בלבד</b> שמתאים לשניהם.' : 'חיישן השמש מרוצה, אבל המצלמה סוטה מכדור הארץ ב-<b>' + K.fmt(o, 0) + '°</b>.');
    });
  });

  /* =====================================================================================
     2. A slit over a row of light cells: the angle becomes a place.
     ===================================================================================== */
  Campus.sim('t3-slit', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.56), HALF = 6, PIX = 0.02;      /* half the row of cells and one cell, mm */
    var a = api.slider({ label: 'זווית השמש', min: -70, max: 70, step: 1, value: 25, digits: 0, unit: '°' });
    var h = api.slider({ label: 'גובה החריץ', min: 2, max: 14, step: 0.5, value: 5, digits: 1, unit: 'מ"מ' });
    var say = L.say(api), geo = null;
    api.note('חיישן שמש דיגיטלי שהדופן הקדמית שלו הוסרה. שורת התאים באורך 12 מילימטר, וכל תא ברוחב 20 אלפיות המילימטר. בציור התאים והחריץ רחבים יותר.');
    api.onState(function (s) { if (s.a != null) a.set(s.a); if (s.h) h.set(s.h); });
    api.grab(cv, [
      { at: function () { return geo && geo.sun; }, set: function (x, y) { if (geo) a.set(K.clamp(Math.round(Math.atan2(geo.slit[0] - x, Math.max(1, geo.slit[1] - y) / geo.cos) / D), -70, 70)); }, r: 30 },
      { at: function () { return geo && geo.lid; }, set: function (x, y) { if (geo) h.set(K.clamp((geo.zero - y) / geo.up, 2, 14)); }, r: 24 }
    ], { hint: 'גררו את השמש או את המכסה' });
    function field() { return Math.atan(HALF / h.value) / D; }
    function fine() { return Math.atan(PIX / h.value) / D; }
    api.onDraw(function () {
      var ctx = cv.ctx, near = L.small(cv) && cv.w > cv.h * 1.2 && !cv.low, G = near ? [{ x: 0, y: 0, w: cv.w * 0.6, h: cv.h }, { x: cv.w * 0.6, y: 0, w: cv.w * 0.4, h: cv.h }, false] : L.split(cv, 0.66, 0.76), A = G[0], R = G[1];
      var H = h.value, t = Math.tan(a.value * D), x = H * t, seen = Math.abs(x) <= HALF, wall = Math.abs(x) > 8.7, PI = 17 * D, u = Math.min(A.w / 21, (A.h - 34) / 22), foot = 34 + Math.max(0, A.h - 34 - 22 * u) * 0.4, far = 170, cos = Math.cos(PI), y0 = -3.4, span = A.h / u, az = (span / 2 - foot / u + y0 * Math.sin(PI)) / cos - 2.2, yaw = 9 * D;
      var cam = S.camera({ x: A.x, y: A.y, w: A.w, h: A.h, eye: [far * Math.sin(yaw) * cos, -far * Math.cos(yaw) * cos, az + far * Math.sin(PI)], at: [0, 0, az], up: [0, 0, 1], fov: 2 * Math.atan(span / 2 / far) / D, fit: A.w / A.h, near: 100, far: 260 });
      ctx.clearRect(0, 0, cv.w, cv.h);
      function P(X, z, y) { return cam.at([X, y == null ? y0 : y, z]); }
      function shape(list, color) { ctx.fillStyle = color; ctx.beginPath(); list.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); }
      var top = H + 0.1, s = P(0, top), sn = Math.sin(a.value * D), cs = Math.cos(a.value * D), f = field() * D, k, list = [], bx = K.clamp(x, -8.64, 8.64), bz = seen || !wall ? 0.02 : H - Math.abs(bx / t), from = P(-sn * 5.4, top + cs * 5.4);
      S.draw(ctx, { cam: cam, items: body(H, seen ? x : null, [bx, bz, wall]), sun: [-sn, 0, cs], shadow: 12, around: [0, 0, H / 2], amb: 0.27, shine: 0.25, earth: [0.3, -0.8, 0.5] });
      /* the directions that it sees, and the light that comes down on the lid */
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      list.push(s); for (k = -20; k <= 20; k++) list.push(P(4.5 * Math.sin(f * k / 20), top + 4.5 * Math.cos(f * k / 20))); shape(list, C.a + '2e');
      K.line(ctx, s[0], s[1], list[1][0], list[1][1], C.a, 1.5); K.line(ctx, s[0], s[1], list[41][0], list[41][1], C.a, 1.5);
      for (k = -5; k <= 5; k++) if (k) { var z0 = H + (Math.abs(k) > 1 ? 0.7 : 0.1), b0 = P(k * 1.6, z0, 0.6), b1 = P(k * 1.6 - sn * 5, z0 + cs * 5, 0.6), g = ctx.createLinearGradient(b0[0], b0[1], b1[0], b1[1]); g.addColorStop(0, 'rgba(255,211,107,0.55)'); g.addColorStop(1, 'rgba(255,211,107,0)'); K.line(ctx, b0[0], b0[1], b1[0], b1[1], g, 1.5); }
      ctx.restore();
      /* the sheet of light that gets in */
      var q0 = P(0, H), q1 = P(0, H, 1.6), e0 = P(bx, bz), e1 = P(bx, bz, 1.6);
      shape([q0, q1, e1, e0], 'rgba(255,211,107,0.3)');
      var in0 = P(-8.6, H), in1 = P(8.6, 0); S.onBox(ctx, in0[0], in0[1], in1[0] - in0[0], in1[1] - in0[1]); K.line(ctx, q0[0], q0[1], P(0, 0)[0], P(0, 0)[1], 'rgba(255,255,255,0.45)', 1, [3, 4]);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(s[0], s[1]); ctx.lineTo(e0[0], e0[1]); ctx.stroke(); ctx.restore(); K.dot(ctx, from[0], from[1], 7, C.you);
      /* how far from the middle it falls, under the body */
      var lid = P(9.3, H + 0.3), low = P(0, -2.2)[1] + 9; geo = { sun: from, slit: s, cos: cos, lid: lid, zero: P(9.3, 0.3)[1], up: (P(9.3, 0.3)[1] - lid[1]) / H }; K.dot(ctx, lid[0], lid[1], 5, C.a);
      if (seen) { if (Math.abs(x) > 0.05) { K.line(ctx, P(0, 0)[0], P(0, 0)[1] + 4, P(0, 0)[0], low + 4, C.c + '88', 1); K.line(ctx, e0[0], e0[1] + 4, e0[0], low + 4, C.c + '88', 1); K.line(ctx, P(0, 0)[0], low, e0[0], low, C.c, 3); } L.pill(ctx, K.fmt(Math.abs(x), 1) + ' מ"מ', (P(0, 0)[0] + e0[0]) / 2, low + 15, C.c, { 'in': A, h: 20 }); }
      else L.pill(ctx, wall ? 'האור פוגע בדופן' : 'האור נופל ליד השורה', P(0, 0)[0], low + 13, C.d, { 'in': A, h: 20 });
      L.pill(ctx, K.fmt(Math.abs(a.value), 0) + '°', from[0] + (a.value > 0 ? -1 : 1) * 30, from[1] + 2, C.you, { 'in': A, h: 20 });
      var m = near ? 10 : 18, x0 = R.x + m, W = R.w - 2 * m, y = R.y + (G[2] ? 14 : R.h * (near ? 0.3 : 0.22)), st = G[2] ? 32 : R.h * 0.28;
      L.meter(ctx, x0, y, W, 'ההבדל הקטן ביותר', L.num(fine()) + '°', fine() / 0.6, C.c, C); L.meter(ctx, x0, y + st, W, 'שדה הראייה לכל צד', K.fmt(field(), 0) + '°', field() / 75, C.a, C);
      say(seen ? 'קו האור נופל <b>' + K.fmt(Math.abs(x), 1) + ' מ"מ</b> מהמרכז. תא אחד הוא ' + L.num(fine()) + ' מעלות, ושדה הראייה ' + K.fmt(field(), 0) + ' מעלות לכל צד.' : 'השמש מחוץ לשדה הראייה, והחיישן <b>לא רואה כלום</b>. שדה הראייה עכשיו ' + K.fmt(field(), 0) + ' מעלות לכל צד, ותא אחד הוא ' + L.num(fine()) + ' מעלות.');
    });
  });
  /* The sensor without its front wall, in millimetres: x along the row of cells, y away from us, z up from the cells. H: how high the slit stands, on: where the light falls on the row,
     spot: [x, z, is it on the wall] = where the line of light stands. */
  function body(H, on, spot) {
    var o = [], W = 9.3, F = -3.4, B = 3.4, METAL = { c: '#aab3c1', metal: 0.4, r: 0.46 }, DARK = { c: '#14171d', r: 0.9 }, GOLD = { c: '#e3b355', metal: 0.9, r: 0.28 }, k;
    function box(x0, x1, y0, y1, z0, z1, look) { o.push(Object.assign({ m: 'box', M: S.mat([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], null, [x1 - x0, y1 - y0, z1 - z0]) }, look)); }
    if (!body.made) {
      body.made = true; var P = [], Q = [], i; for (i = 0; i < 24; i++) {
        var X = (i + 0.5) * 0.5 - 6, p = [X * 1.16, 0.75, -0.25], q = [X, -0.75, 0], m = [X * 1.08, 0, 0.5]; P.push({ m: 'box', M: S.mat(p, null, [0.34, 0.8, 0.1]) });
        [[p, m], [m, q]].forEach(function (g) { var d = S.add(g[1], g[0], -1); Q.push({ m: 'box', M: S.mat(S.scale(S.add(g[0], g[1]), 0.5), S.toZ(d), [0.07, 0.07, S.len(d)]) }); });
      }
      S.join('slit-pads', P); S.join('slit-wires', Q);
      S.skin('slit-cells', 1024, 256, function (x, w, h) { x.fillStyle = '#17223e'; x.fillRect(0, 0, w, h); for (var k = 0; k < 24; k++) { x.fillStyle = k % 2 ? '#4a76c2' : '#4068b0'; x.fillRect(k * w / 24 + 3, 0, w / 24 - 6, h * 0.84); x.fillStyle = '#c9a45a'; x.fillRect(k * w / 24 + w / 48 - 3, h * 0.84, 6, h * 0.16); } });
    }
    box(-W, W, F, B, -2.2, -1, METAL); box(-7.6, 7.6, F, 2, -1, -0.3, { c: '#e9e5da', r: 0.6 }); box(-6.6, 6.6, F, -0.5, -0.3, 0, { c: '#22335a', metal: 0.5, r: 0.25 });
    o.push({ m: 'plate', k: 9, pic: 'slit-cells', c: '#3a5f9f', metal: 0.3, r: 0.3, M: S.mat([0, (F - 1) / 2, 0.01], null, [12, -1 - F, 1]) }, Object.assign({ m: 'slit-pads', M: S.mat([0, 0, 0]) }, GOLD), Object.assign({ m: 'slit-wires', M: S.mat([0, 0, 0]) }, GOLD));
    if (on != null) for (k = -12; k < 12; k++) if (Math.abs((k + 0.5) * 0.5 - on) < 0.3) box(k * 0.5 + 0.03, k * 0.5 + 0.47, F - 0.02, -1.4, 0, 0.06, { c: '#ffd36b', e: '#ffd36b', ek: 1.1, noShadow: true });
    box(spot[0] - (spot[2] ? 0.05 : 0.11), spot[0] + (spot[2] ? 0.05 : 0.11), F - 0.03, 1.6, spot[1] - (spot[2] ? 0.14 : 0), spot[1] + (spot[2] ? 0.14 : 0.1), { c: '#fff1c9', e: '#fff1c9', ek: 1.6, noShadow: true });
    [-1, 1].forEach(function (s) { box(s > 0 ? W - 0.6 : -W, s > 0 ? W : 0.6 - W, F, B, -1, H, METAL); box(s > 0 ? W - 0.66 : 0.6 - W, s > 0 ? W - 0.6 : 0.66 - W, F + 0.02, B - 0.6, -1, H, DARK);
      box(s > 0 ? 2.6 : -W, s > 0 ? W : -2.6, F, B, H, H + 0.7, METAL); box(s > 0 ? 0.25 : -2.6, s > 0 ? 2.6 : -0.25, F, B, H, H + 0.1, METAL); o.push(Object.assign({ m: 'rod', M: S.mat([s * 7.9, 2.2, H + 0.8], null, [0.62, 0.62, 0.3]) }, GOLD)); });
    box(-W, W, B - 0.6, B, -1, H, METAL); box(0.6 - W, W - 0.6, B - 0.66, B - 0.6, -1, H, DARK); box(-0.25, 0.25, 1.6, B, H, H + 0.1, METAL); return o;
  }

  /* =====================================================================================
     3. The star camera, over the real sky.
     ===================================================================================== */
  var NAMES = [[101.3, -16.7, 'סיריוס'], [88.8, 7.4, 'ביטלג׳וז'], [78.6, -8.2, 'ריג׳ל'], [279.2, 38.8, 'וגה'], [213.9, 19.2, 'ארקטורוס'], [79.2, 46, 'קפלה'], [69, 16.5, 'אלדברן'], [247.4, -26.4, 'אנטארס'], [201.3, -11.2, 'ספיקה'], [297.7, 8.9, 'אלטאיר'], [310.4, 45.3, 'דנב'], [152.1, 12, 'רגולוס'], [114.8, 5.2, 'פרוקיון'], [113.6, 31.9, 'קסטור'], [116.3, 28, 'פולוקס'], [344.4, -29.6, 'פומלהוט']];
  function near(st) { for (var i = 0; i < NAMES.length; i++) if (Math.abs(NAMES[i][0] - st[5]) < 0.5 && Math.abs(NAMES[i][1] - st[6]) < 0.5) return NAMES[i][2]; return null; }
  Campus.sim('t3-stars', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), FOV = 24, mark = true, PX = 0.024, EXP = 0.25;     /* degrees in the field, degrees in a pixel, seconds */
    var v = api.slider({ label: 'לאן המצלמה מביטה', min: 0, max: 360, step: 1, value: 84, digits: 0, unit: '°' });
    var w = api.slider({ label: 'קצב הסיבוב', min: 0, max: 4, step: 0.05, value: 0, digits: 2, format: function (x) { return K.fmt(x, 2) + '°'; }, unit: 'לשנייה' });
    var mt = api.toggle({ label: 'לסמן את הזיהוי', value: true, onChange: function (x) { mark = x; } });
    var say = L.say(api), sky = window.LabSky.stars();
    api.note('השמיים אמיתיים: כל הכוכבים עד בהירות 5.6 מקטלוג הכוכבים הבהירים של ייל. שדה הראייה 24 מעלות, והחשיפה רבע שנייה.');
    api.onState(function (s) { if (s.v != null) v.set(s.v); if (s.w != null) w.set(s.w); if (s.mark != null) { mark = s.mark; mt.set(mark); } });
    api.scrub(cv, v, { per: 3.2, axis: 'x', wrap: true, hint: 'גררו את השמיים' });
    function dec(ra) { return 22 * Math.sin((ra - 84) * 2 * D) + 2 * Math.cos((ra - 84) * D); }
    function limit() { var n = Math.max(1, w.value * EXP / PX / 2.2); return 5.6 - 2.5 * Math.log(n) / Math.LN10; }
    function seen() {
      var a = v.value * D, d = dec(v.value) * D, f = [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)], r = [Math.sin(a), -Math.cos(a), 0], u = S.cross(r, f), lim = Math.min(5.6, limit() + 1.8), T = Math.tan(FOV / 2 * D), out = [], i;
      for (i = 0; i < sky.length; i++) { var s = sky[i]; if (s[3] > lim) break; var z = s[0] * f[0] + s[1] * f[1] + s[2] * f[2]; if (z < 0.9) continue; var x = (s[0] * r[0] + s[1] * r[1]) / z / T, y = (s[0] * u[0] + s[1] * u[1] + s[2] * u[2]) / z / T; if (Math.abs(x) <= 1.02 && Math.abs(y) <= 1.02) out.push([x, y, s]); }
      return out;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.72), A = G[0], R = G[1], sm = L.small(cv), q = Math.min(A.w, A.h) - (sm ? 6 : 24), bx = A.x + (A.w - q) / 2, by = A.y + (A.h - q) / 2, list = seen(), lim = limit(), n = list.filter(function (s) { return Math.abs(s[0]) < 0.98 && Math.abs(s[1]) < 0.98 && s[2][3] <= lim; }), found = n.length >= 4, trail = w.value * EXP / FOV * q, i;
      ctx.clearRect(0, 0, cv.w, cv.h); ctx.save(); ctx.beginPath(); ctx.rect(bx, by, q, q); ctx.clip(); ctx.fillStyle = '#04070d'; ctx.fillRect(bx, by, q, q);
      ctx.fillStyle = 'rgba(160,180,220,0.10)'; for (i = 0; i < 420; i++) ctx.fillRect(bx + L.rnd(i, 3) * q, by + L.rnd(i, 4) * q, 1.4, 1.4);
      var col = ['#cfe0ff', '#fff6e6', '#ffcf9e'];
      list.forEach(function (s) {
        var X = bx + q / 2 + s[0] * q / 2, Y = by + q / 2 - s[1] * q / 2, m = s[2][3], r = K.clamp(3.9 - m * 0.55, 0.9, 5.4) * (sm ? 0.75 : 1), al = K.clamp(1.15 - Math.max(0, m - 1) * 0.15, 0.25, 1) / Math.sqrt(Math.max(1, trail / 9)) * (m > lim ? 0.35 : 1);
        ctx.globalAlpha = al; ctx.strokeStyle = ctx.fillStyle = col[s[2][4]]; ctx.lineCap = 'round';
        if (trail > 1.5) { ctx.lineWidth = r * 1.5; ctx.beginPath(); ctx.moveTo(X - trail / 2, Y); ctx.lineTo(X + trail / 2, Y); ctx.stroke(); }
        else { var g = ctx.createRadialGradient(X, Y, 0, X, Y, r * 2.6); g.addColorStop(0, col[s[2][4]]); g.addColorStop(0.4, col[s[2][4]]); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, Y, r * 2.6, 0, 7); ctx.fill(); }
      });
      ctx.globalAlpha = 1;
      if (mark && found) {
        var top = n.slice(0, 6), P = top.map(function (s) { return [bx + q / 2 + s[0] * q / 2, by + q / 2 - s[1] * q / 2, s[2]]; });
        ctx.strokeStyle = C.c; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.75; for (i = 1; i < P.length; i++) { ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.lineTo(P[i][0], P[i][1]); ctx.stroke(); if (i > 1) { ctx.beginPath(); ctx.moveTo(P[i - 1][0], P[i - 1][1]); ctx.lineTo(P[i][0], P[i][1]); ctx.stroke(); } } ctx.globalAlpha = 1;
        P.forEach(function (p) { ctx.strokeStyle = C.c; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.stroke(); var nm = near(p[2]); if (nm) L.pill(ctx, nm, p[0], p[1] - 20, C.c, { 'in': { x: bx, y: by, w: q, h: q }, h: 20 }); });
      }
      ctx.restore(); L.round(ctx, bx, by, q, q, 4, null, found ? C.c + '99' : C.d, 1.5);
      if (!found) L.pill(ctx, 'אין מספיק כוכבים לזיהוי', bx + q / 2, by + q / 2, C.d, { font: K.LABEL, h: 28 });
      /* the whole sky, and where we are in it */
      var mw = Math.min(R.w - 28, 330), mh = mw / 2, mx = R.x + (R.w - mw) / 2, my = G[2] ? R.y + 4 : R.y + R.h * 0.3 - mh / 2 + 10; if (G[2]) { mh = R.h - 10; mw = mh * 2; mx = R.x + 6; }
      L.round(ctx, mx, my, mw, mh, 4, 'rgba(255,255,255,0.04)', 'rgba(255,255,255,0.14)', 1); for (i = 0; i < 620; i++) { var s = sky[i], X = mx + mw * (1 - s[5] / 360), Y = my + mh * (0.5 - s[6] / 180), r = K.clamp(1.5 - s[3] * 0.22, 0.5, 1.9); ctx.fillStyle = 'rgba(220,230,255,0.75)'; ctx.fillRect(X - r / 2, Y - r / 2, r, r); }
      if (found) { var X0 = mx + mw * (1 - v.value / 360), Y0 = my + mh * (0.5 - dec(v.value) / 180), W0 = mw * FOV / 360; L.rect(ctx, X0 - W0 / 2, Y0 - W0 / 2, W0, W0, C.c + '33', C.c); }
      if (!G[2]) {
        K.text(ctx, 'כל השמיים, מהקטלוג', mx + mw, my - 14, C.muted, K.SMALL, 'right', true); L.rows(ctx, mx, my + mh + 34, mw, [['כוכבים שנראים', K.fmt(n.length), found ? C.c : C.d], ['מריחה בפיקסלים', K.fmt(w.value * EXP / PX, 1), C.text], ['זוהה', found ? 'כן' : 'לא', found ? C.c : C.d]], C, 26);
      } else { var rx = mx + mw + 12, rw = cv.w - rx - 8; L.rows(ctx, rx, R.y + 16, rw, [['כוכבים', K.fmt(n.length), found ? C.c : C.d], ['זוהה', found ? 'כן' : 'לא', found ? C.c : C.d]], C, 24); }
      say(found ? 'המצלמה רואה <b>' + K.fmt(n.length) + ' כוכבים</b>, והדגם שלהם נמצא רק במקום אחד בשמיים. הכיוון ידוע.' : 'הכוכבים נמרחו לקווים ורק <b>' + K.fmt(n.length) + '</b> נשארו בהירים מספיק. המצלמה לא יודעת לאן היא מביטה.');
    });
  });

  /* =====================================================================================
     4. The gyroscope drifts, the stars put it right. The ground and the graph beside it have one scale: the ring stands as high over the farm as the dot on the curve.
     Without the stars the camera always runs away to the same side and at the same rate, and that is why the drift can be learned.
     ===================================================================================== */
  Campus.sim('t3-fuse', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), learn = false, SPAN = 60, NEED = 12, FIX = 0.0006, WALK = 0.004, N = 24, WAY = [Math.sin(9 * D), Math.cos(9 * D)], T = 0, back = 1, now = null, late = 0, still = 0, tab = null;
    function again() { T = L.STILL ? g.value * 0.999 : 0; back = 1; late = 0.45; if (L.STILL) now = null; }
    var g = api.slider({ label: 'דקות בין מבט למבט', min: 1, max: 60, step: 1, value: 20, digits: 0, unit: '', onInput: function () { again(); } });
    var d = L.log(api, { label: 'סחיפת הג׳ירוסקופ', min: 0.01, max: 30, value: 0.15, unit: 'לשעה', format: function (v) { return L.num(v) + '°'; }, onInput: function () { again(); } });
    var lt = api.toggle({ label: 'הכוכבים מכיילים את הג׳ירוסקופ', value: false, onChange: function (v) { learn = v; again(); } });
    var say = L.say(api); again();
    api.note('סחיפה קבועה ועליה רעש אקראי: 0.004 מעלות לשורש שעה בג\'ירוסקופ שלנו, ויותר בג\'ירוסקופ זול ממנו. ממוצע של כמה תמונות של הכוכבים מחזיר את הטעות לכחצי אלפית המעלה. אחרי הכיול נשארים שני אחוזים מהסחיפה. הצילומים אמיתיים: חווה בקנזס, מהלוויין Sentinel-2, ממטוס צילום ומלווייני נאס"א.');
    api.onState(function (s) { if (s.g) g.set(s.g); if (s.d) d.set(s.d); if (s.learn != null) { learn = s.learn; lt.set(learn); } again(); });
    api.keeps(function () { return [T, back]; }, function (v) { T = v[0]; back = v[1]; }, true);

    /* the whole hour, worked out once for every choice of the reader: one row for each stretch between two looks, its points in metres east, north and away from the farm */
    function hour() {
      var key = [g.value, d.value, learn].join(); if (tab && tab.key === key) return tab;
      var h = g.value / 60, rate = d.value * (learn ? 0.02 : 1), s = WALK * Math.sqrt(d.value / 0.15 * h / N) * 3.46, i, k; tab = { key: key, n: Math.ceil(SPAN / g.value - 1e-9), rows: [], far: 0 };
      for (i = 0; i <= tab.n; i++) {
        var f = FIX * (0.7 + 0.5 * L.rnd(i, 5)), a = 6.28 * L.rnd(i, 6), x = f * Math.cos(a), y = f * Math.sin(a), row = [];
        for (k = 0; k <= N; k++) { var e = x + rate * h * k / N * WAY[0], n = y + rate * h * k / N * WAY[1], q = Math.hypot(e, n), m = L.onGround(q); row.push([e / q * m, n / q * m, m]); x += (L.rnd(i * 37 + k, 20) - 0.5) * s; y += (L.rnd(i * 37 + k, 26) - 0.5) * s; if (i < tab.n && (i + k / N) * g.value <= SPAN + 1e-6) tab.far = Math.max(tab.far, m); }
        tab.rows.push(row);
      }
      return tab;
    }
    function mix(p, q, u) { return p.map(function (v, i) { return v + (q[i] - v) * u; }); }
    function on(i, u) { var r = hour().rows[i], k = Math.min(N - 1, Math.floor(u * N)); return mix(r[k], r[k + 1], u * N - k); }      /* the place in stretch i after the part u of it */
    function part(t) { var H = hour(), i = Math.min(H.n - 1, Math.floor(t / g.value + 1e-9)); return [i, K.clamp(t / g.value - i, 0, 1)]; }
    function place() { var p = part(T); if (back < 1 && p[0] > 0) { var u = back * back * (3 - 2 * back); return mix(on(p[0] - 1, 1), on(p[0], 0), u); } return on(p[0], p[1]); }
    function reach() { return Math.log(Math.max(150, hour().far * 1.13)); }      /* metres from the farm to the top of the graph */

    var hand = api.grab(cv, [{ at: function () { return cv.dot; }, r: 24, start: function () { back = 1; }, set: function (x) { if (cv.P) T = K.clamp(cv.P.XI(x), 0, SPAN - 1e-3); }, end: function () { still = 1.2; } }], {});
    L.alive(api, function (dt) {
      var to = reach(), go = false;
      if (now == null || L.STILL) { go = now !== to; now = to; } else if (late > 0) late -= dt; else if (now !== to) { now = Math.abs(to - now) < 0.003 ? to : now + (to - now) * (1 - Math.exp(-dt * 4.5)); go = true; }
      if (L.STILL || hand.held) return go; if (still > 0) { still -= dt; return go; }
      if (back < 1) { back = Math.min(1, back + dt / 0.45); return; }
      var i = part(T)[0]; T += dt * g.value / K.clamp(g.value / 4, 1.5, 7); if (T >= SPAN) { T = 0; back = 1; still = 0.6; return; } if (part(T)[0] > i) { T = (i + 1) * g.value; back = 0; }
    });

    api.onDraw(function () {
      var ctx = cv.ctx, low = cv.h < 290, sm = cv.w < 480, pw = Math.round(Math.min(cv.w * (cv.w < 400 ? 0.4 : 0.42), 360)), A = { x: 0, y: 0, w: pw, h: cv.h }, H = hour(), top, i, k; if (now == null) now = reach(); top = Math.exp(now);
      var P = cv.P = L.graph(null, { x: pw, y: 0, w: cv.w - pw, h: cv.h }, { x: [0, SPAN], y: [0, top], pad: [sm ? 58 : 66, low ? 46 : 62, 14, low ? 34 : 42] }, C), mpp = top / (P.y1 - P.y0), X0 = pw * 0.44, Y0 = P.y1, Q = place(), p = part(T), m = Q[2];
      function gx(e) { return X0 + e / mpp; } function gy(n) { return Y0 - n / mpp; }
      ctx.clearRect(0, 0, cv.w, cv.h);
      /* the ground. It is painted again only while the scale changes */
      var have = L.FARM.pics.concat(top > 12000 ? L.FARM.far : []).map(function (q) { return S.shot(q[0], function () { api.redraw(); }) ? 1 : 0; }).join('');
      L.keep(ctx, 'ground', A, [top, have], function (x) { L.ground(x, A, (A.w / 2 - X0) * mpp, (Y0 - A.h / 2) * mpp, mpp, function () { api.redraw(); }, true); L.fade(x, A, 0, 0); }, 'map');
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      for (i = 0; i <= p[0]; i++) { var part1 = i === p[0], pts = H.rows[i].filter(function (q, j) { return !part1 || (back === 1 && j / N < p[1]); }).map(function (q) { return [gx(q[0]), gy(q[1])]; }); if (part1 && back === 1) pts.push([gx(Q[0]), gy(Q[1])]); L.curve(ctx, pts, part1 || (back < 1 && i === p[0] - 1) ? C.you : C.you + '59', part1 ? 3 : 1.6); }
      K.ring(ctx, X0, Y0, Math.max(1, NEED / mpp), C.c, 1.8); if (m / mpp > 16) { ctx.save(); ctx.globalAlpha = 0.55; K.ring(ctx, X0, Y0, m / mpp, C.you, 1.2); ctx.restore(); }
      ctx.restore();
      K.dot(ctx, X0, Y0, 3, '#ffffff'); if (NEED / mpp < 8) K.ring(ctx, X0, Y0, 9, '#ffffff', 2);
      /* the graph: how far the camera has run away, minute by minute */
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fillRect(P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0); ctx.restore();
      [0, 15, 30, 45, 60].forEach(function (v) { K.line(ctx, P.X(v), P.y0, P.X(v), P.y1, 'rgba(255,255,255,0.07)', 1); K.text(ctx, K.fmt(v), P.X(v), P.y1 + 12, C.muted, K.NUMS); }); K.text(ctx, 'דקות', (P.x0 + P.x1) / 2, P.y1 + (low ? 25 : 29), C.muted, K.SMALL, 'center', true);
      var km = top > 2500, words = function (v) { return km ? K.fmt(v / 1000, v < 9950 && v % 1000 ? 1 : 0) + ' ק"מ' : K.fmt(v) + ' מ׳'; }, st = Math.pow(10, Math.floor(Math.log(top / 2.9) / Math.LN10)), sp = top / 2.9 / st >= 5 ? 5 * st : top / 2.9 / st >= 2 ? 2 * st : st, y12 = P.Y(NEED), yf = P.Y(H.far), v;
      for (v = sp; v < top; v += sp) { var y = P.Y(v); K.line(ctx, P.x0, y, P.x1, y, 'rgba(255,255,255,0.07)', 1); if (Math.abs(y - y12) > 15 && Math.abs(y - yf) > 15 && y > P.y0 + 4) K.text(ctx, words(v), P.x0 - 7, y, C.muted, K.SMALL, 'right', true); }
      L.rect(ctx, P.x0, y12, P.x1 - P.x0, P.y1 - y12, C.c + '22'); K.line(ctx, P.x0, y12, P.x1, y12, C.c, 1.5, [5, 5]); if (Math.abs(yf - y12) > 14) K.text(ctx, '12 מ׳', P.x0 - 7, Math.min(y12, P.y1 - 3), C.c, K.SMALL, 'right', true);
      for (k = 0; k * g.value <= SPAN + 1e-6; k++) { var x = P.X(k * g.value), hit = back < 1 && k === p[0] ? Math.sin(Math.PI * back) : 0; K.line(ctx, x, P.y0, x, P.y1, C.a + (hit ? 'cc' : g.value > 4 ? '4d' : '1f'), 1 + hit); if (k % Math.ceil(5 / g.value) === 0 || hit) star(ctx, x, P.y0 - 9, (sm ? 4.5 : 6) * (1 + 0.9 * hit)); }
      var all = [], did = []; H.rows.forEach(function (row, i) { row.forEach(function (q, j) { var t = (i + j / N) * g.value, w; if (t > SPAN + 1e-6 || i >= H.n) return; w = P.at(t, q[2]); all.push(w); if (t <= T && !(back < 1 && i === p[0])) did.push(w); }); });
      var dot = cv.dot = [P.X(T), P.Y(m)]; did.push(dot); L.curve(ctx, all, C.you + '66', 1.8); L.area(ctx, did, P.y1, C.you + '24'); L.curve(ctx, did, C.you, 2.6);
      K.line(ctx, P.x0, P.y1, P.x1, P.y1, C.muted, 1); K.line(ctx, P.x0, yf, P.x1, yf, C.you + '80', 1.2, [3, 5]); K.text(ctx, words(two(H.far)), P.x0 - 7, yf, C.you, sm ? K.SMALL : K.LABEL, 'right', true);
      /* one height, on the ground and in the graph */
      if (m / mpp > 16) { K.line(ctx, gx(0), dot[1], A.w, dot[1], C.you, 1.5, [2, 4]); if (dot[0] - P.x0 > 12) K.line(ctx, P.x0, dot[1], dot[0] - 9, dot[1], C.you, 1.5, [2, 4]); }
      var hot = hand.held || hand.hover; K.dot(ctx, dot[0], dot[1], hot ? 8 : 6, C.you); K.ring(ctx, dot[0], dot[1], hot ? 13 : 10, C.you + (hot ? 'cc' : '59'), 1.5);
      var rx = gx(Q[0]), ry = gy(Q[1]); if (back < 1) K.ring(ctx, rx, ry, 11 + 14 * back, C.a, 2.5); K.ring(ctx, rx, ry, 10, C.you, 3); K.dot(ctx, rx, ry, 2.5, C.you);
      L.pill(ctx, 'לשם כיוונו', X0, Y0 + (low ? 21 : 25), '#ffffff', { 'in': A, h: 20 }); L.pill(ctx, 'לשם המצלמה פונה', rx, ry - 25, C.you, { 'in': { x: 4, y: 4, w: A.w - 8, h: Y0 - 18 }, h: 21 });
      var ty = low ? 14 : 20, tw = L.wide(ctx, 'מבט לכוכבים', K.SMALL); K.text(ctx, 'מבט לכוכבים', P.x1, ty, C.a, K.SMALL, 'right', true); star(ctx, P.x1 - tw - 11, ty, 5);
      if (P.x1 - P.x0 > 270) K.text(ctx, 'המרחק מהמטרה', P.x0, ty, C.muted, K.SMALL, 'left', true);
      say('בין מבט למבט עוברות ' + K.fmt(g.value) + ' דקות, והטעות מגיעה עד <b>' + L.metres(H.far) + '</b>. ' + (learn ? 'הסחיפה שנשארה אחרי הכיול: ' + L.num(d.value * 0.02) + ' מעלות לשעה.' : 'הסחיפה: ' + L.num(d.value) + ' מעלות לשעה.'));
    });
    function two(v) { var z = Math.pow(10, Math.floor(Math.log(v) / Math.LN10) - 1); return v < 100 ? Math.round(v) : Math.round(v / z) * z; }
    function star(ctx, x, y, r) { ctx.save(); ctx.fillStyle = C.a; ctx.beginPath(); for (var i = 0; i < 10; i++) { var q = i % 2 ? r * 0.42 : r, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  });

  /* =====================================================================================
     5. What each sensor is worth, in metres on the ground.
     ===================================================================================== */
  var SENS = { mag: { n: 'מגנטומטר', e: 1, c: '#e97a9b' }, earth: { n: 'חיישן ארץ', e: 0.25, c: '#7ccf9b' }, sun: { n: 'חיישן שמש', e: 0.1, c: '#ffcf6b' }, star: { n: 'מצלמת כוכבים', e: 0.002, c: '#7ec8ff', she: true } };
  var CASE = { ok: { n: 'שמש, ועומדים יציב', off: [] }, spin: { n: 'מסתחררים', off: ['star'] }, dark: { n: 'בצל כדור הארץ', off: ['sun'] } };
  Campus.sim('t3-ruler', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), pick = 'sun', when = 'ok', z = null;
    var pc = api.choice({ label: 'החיישן', options: Object.keys(SENS).map(function (k) { return { value: k, label: SENS[k].n }; }), value: pick, onChange: function (v) { pick = v; } });
    var wc = api.choice({ label: 'המצב', options: Object.keys(CASE).map(function (k) { return { value: k, label: CASE[k].n }; }), value: when, onChange: function (v) { when = v; } });
    var say = L.say(api);
    api.note('העיגול הוא האזור שבו מרכז התמונה עלול להיות, לפי דיוק אופייני של כל חיישן ומגובה 700 ק"מ. הדיוקים: סקירת הטכנולוגיה של נאס"א ללוויינים קטנים.');
    api.onState(function (s) { if (s.p) { pick = s.p; pc.set(pick); } if (s.w) { when = s.w; wc.set(when); } if (L.STILL) z = null; });
    function want() { return Math.max(12, L.onGround(SENS[pick].e)); }
    L.alive(api, function (dt) { var t = Math.log(want()); if (z == null) { z = t; return; } if (Math.abs(z - t) < 0.002) { if (z === t) return false; z = t; return; } z += (t - z) * Math.min(1, dt * 4); });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.6, 0, 156), A = G[0], R = G[1], r0 = Math.exp(z == null ? Math.log(want()) : z), s = SENS[pick], off = CASE[when].off.indexOf(pick) >= 0, rp = Math.min(A.w, A.h) * 0.36, mpp = Math.min(r0 / rp, 60000 / A.w, 40000 / A.h), cx = A.x + A.w / 2, cy = A.y + A.h / 2, k;
      ctx.clearRect(0, 0, cv.w, cv.h); L.ground(ctx, A, 0, 0, mpp, function () { api.redraw(); });
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); ctx.fillStyle = 'rgba(4,8,16,0.5)'; ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); if (!off) { ctx.moveTo(cx + r0 / mpp, cy); ctx.arc(cx, cy, r0 / mpp, 0, Math.PI * 2, true); } ctx.fill('evenodd'); ctx.restore();
      if (!off) { ctx.save(); ctx.strokeStyle = s.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r0 / mpp, 0, 7); ctx.stroke(); ctx.restore(); L.pill(ctx, 'אי שם בתוך ' + L.metres(want()) + ' מהמטרה', cx, A.y + A.h - 18, s.c, { font: K.LABEL, h: 26, 'in': A }); }
      else L.pill(ctx, s.n + ' לא רואה כלום', cx, cy, C.d, { font: K.LABEL, h: 28, 'in': A });
      L.bar(ctx, A.x + 12, A.y + A.h - (G[2] ? 40 : 46), mpp, 80, '#fff');
      /* the ruler */
      var low = cv.low, x = R.x + 16, W = R.w - 32, y0 = R.y + (low ? 32 : G[2] ? 26 : 56), st = low ? (R.h - 62) / 4 : G[2] ? (R.h - 40) / 4 : (R.h - 130) / 4, X = function (e) { return x + W * (1 - K.clamp(Math.log(e / 0.0006) / Math.log(2 / 0.0006), 0, 1)); };
      [[0.05, 'לכוון: 611 מטר', C.b], [0.001, 'לדעת: 12 מטר', C.c]].forEach(function (q) { [0, 1, 2, 3].forEach(function (i) { var y = y0 + (i + 0.35) * st; K.line(ctx, X(q[0]), y + 7, X(q[0]), y + 22, q[2], 2.5); }); L.pill(ctx, q[1], X(q[0]), low && q[0] > 0.01 ? y0 + st * 4 + 4 : y0 - (low ? 18 : G[2] ? 14 : 24), q[2], { 'in': R, h: 20 }); });
      Object.keys(SENS).forEach(function (n, i) { var q = SENS[n], dim = CASE[when].off.indexOf(n) >= 0, y = y0 + i * st + st * 0.35, on = n === pick; ctx.save(); ctx.globalAlpha = dim ? 0.3 : on ? 1 : 0.65; K.text(ctx, q.n, x + W, y, on ? q.c : C.text, on ? K.LABEL : K.SMALL, 'right', true); K.text(ctx, dim ? (q.she ? 'לא עובדת' : 'לא עובד') : L.metres(L.onGround(q.e)), x, y, q.c, K.SMALL, 'left', true); L.round(ctx, x, y + 11, W, 7, 3.5, 'rgba(255,255,255,0.1)'); if (!dim) L.round(ctx, X(q.e), y + 11, x + W - X(q.e), 7, 3.5, q.c); ctx.restore(); });
      if (!G[2] && !low) K.text(ctx, 'פס ארוך הוא טעות גדולה. הסרגל קופץ פי עשרה.', x + W, R.y + R.h - 24, C.muted, K.SMALL, 'right', true);
      say(off ? s.n + ' <b>' + (s.she ? 'לא עובדת' : 'לא עובד') + ' במצב הזה</b>. לכן בלוויין יש כמה סוגים של חיישנים.' : 'עם ' + s.n + ' בלבד, מרכז התמונה נמצא אי שם בתוך <b>' + L.metres(want()) + '</b> מהמטרה (' + L.num(s.e) + '°).');
    });
  });
})();
