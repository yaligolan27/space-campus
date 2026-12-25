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
      var ctx = cv.ctx, G = L.split(cv, 0.64, 0.68), A = G[0], R = G[1], cam = view(A), q = S.turn(SUN, a.value), k, o = off(a.value), ok = o < 3;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      var cone = []; for (k = 0; k <= 60; k++) cone.push(cam3(k * 6).map(function (x) { return x * 2.1; }));
      S.path(ctx, cam, [[0, 0, 0], S.scale(SUN, 2.9)], C.you, 2.5); S.arrow(ctx, cam, S.scale(SUN, 2.6), S.scale(SUN, 3), C.you, 3);
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 0, glow: two ? { suns: '#ffd36b', earth: '#7ec8ff' } : { suns: '#ffd36b' } }), [0, 0, 0], q), sun: SUN, shine: 0.4, amb: 0.2 });
      if (!two) for (k = 0; k < 12; k++) S.path(ctx, cam, [S.scale(cam3(k * 30), 1.0), S.scale(cam3(k * 30), 2.1)], 'rgba(110,170,235,0.35)', 1.5);
      S.path(ctx, cam, cone, two ? 'rgba(110,170,235,0.35)' : C.a, two ? 1.5 : 2.5, two ? [4, 4] : null);
      S.arrow(ctx, cam, S.scale(cam3(a.value), 0.75), S.scale(cam3(a.value), 2.1), C.a, 4);
      if (two) { S.arrow(ctx, cam, [0, 0, 1.0], [0, 0, 2.5], C.c, 3, [5, 5]); var e = cam.at([0, 0, 2.5]); L.pill(ctx, 'אל כדור הארץ', e[0], e[1] + 14, C.c, { 'in': A }); }
      var s = cam.at(S.scale(SUN, 3)); L.pill(ctx, 'אל השמש', s[0], s[1] - 14, C.you, { 'in': A }); var m = cam.at(S.scale(cam3(a.value), 2.1)); L.pill(ctx, 'המצלמה', m[0], m[1] + (m[1] > A.y + A.h / 2 ? 14 : -14), C.a, { 'in': A });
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
    var say = L.say(api);
    api.note('חתך דרך חיישן שמש דיגיטלי. שורת התאים באורך 12 מילימטר, וכל תא ברוחב 20 אלפיות המילימטר. בציור התאים גדולים יותר.');
    api.onState(function (s) { if (s.a != null) a.set(s.a); if (s.h) h.set(s.h); });
    function field() { return Math.atan(HALF / h.value) / D; }
    function fine() { return Math.atan(PIX / h.value) / D; }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.66, 0.7), A = G[0], R = G[1], sm = L.small(cv), u = Math.min(A.w / 19, A.h / 21), cx = A.x + A.w / 2, base = A.y + A.h - (sm ? 34 : 54), t = Math.tan(a.value * D), x = h.value * t, seen = Math.abs(x) <= HALF, k;
      ctx.clearRect(0, 0, cv.w, cv.h); var hy = base - h.value * u;
      /* light coming down at this angle */
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, hy - A.y); ctx.clip(); for (k = -9; k <= 9; k++) { var X = cx + k * u * 1.7, L0 = hy - A.y + 10; K.line(ctx, X - t * L0, hy - L0, X, hy, 'rgba(255,211,107,0.22)', 2); } ctx.restore();
      /* the lid with its slit */
      L.rect(ctx, cx - 9 * u, hy - 5, 9 * u - 3, 8, '#8f99a8'); L.rect(ctx, cx + 3, hy - 5, 9 * u - 3, 8, '#8f99a8'); L.rect(ctx, cx - 9 * u, hy - 5, 5, base - hy + 22, '#5b6473'); L.rect(ctx, cx + 9 * u - 5, hy - 5, 5, base - hy + 22, '#5b6473');
      /* the ray that gets in */
      var bx = cx + K.clamp(x, -8.7, 8.7) * u, by = seen ? base : hy + (Math.min(8.7, Math.abs(x)) / Math.abs(x)) * (base - hy);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - t * (hy - A.y), A.y); ctx.lineTo(cx, hy); ctx.lineTo(bx, by); ctx.stroke(); ctx.restore();
      /* the cells */
      for (k = -12; k < 12; k++) { var on = seen && Math.abs((k + 0.5) * 0.5 - x) < 0.3; L.rect(ctx, cx + k * 0.5 * u + 0.7, base, 0.5 * u - 1.4, 12, on ? C.you : '#2b3f63'); }
      K.line(ctx, cx, hy, cx, base, C.muted, 1, [3, 4]); if (Math.abs(a.value) > 3 && seen) { ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, hy, Math.min(34, (base - hy) * 0.6), Math.PI / 2, Math.PI / 2 - a.value * D, a.value > 0); ctx.stroke(); ctx.restore(); }
      if (seen) { K.line(ctx, cx, base + 22, bx, base + 22, C.c, 3); L.pill(ctx, K.fmt(Math.abs(x), 1) + ' מ"מ', (cx + bx) / 2, base + (sm ? 24 : 36), C.c, { 'in': A }); }
      L.pill(ctx, 'חריץ', cx + (a.value > 0 ? 34 : -34), hy - 18, C.text, { 'in': A }); if (!seen) L.pill(ctx, 'האור פוגע בדופן', cx, base - 14, C.d, { 'in': A });
      var x0 = R.x + 18, W = R.w - 36, y = R.y + (G[2] ? 14 : R.h * 0.22), st = G[2] ? 34 : R.h * 0.28;
      L.meter(ctx, x0, y, W, 'ההבדל הקטן ביותר', L.num(fine()) + '°', fine() / 0.6, C.a, C); L.meter(ctx, x0, y + st, W, 'שדה הראייה לכל צד', K.fmt(field(), 0) + '°', field() / 75, C.b, C);
      say(seen ? 'קו האור נופל <b>' + K.fmt(Math.abs(x), 1) + ' מ"מ</b> מהמרכז. תא אחד הוא ' + L.num(fine()) + ' מעלות, ושדה הראייה ' + K.fmt(field(), 0) + ' מעלות לכל צד.' : 'השמש מחוץ לשדה הראייה, והחיישן <b>לא רואה כלום</b>. שדה הראייה עכשיו ' + K.fmt(field(), 0) + ' מעלות לכל צד, ותא אחד הוא ' + L.num(fine()) + ' מעלות.');
    });
  });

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
     4. The gyroscope drifts, the stars put it right.
     ===================================================================================== */
  Campus.sim('t3-fuse', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.56), learn = false, SPAN = 60, NOISE = 0.0011;
    var g = api.slider({ label: 'דקות בין מבט למבט', min: 1, max: 60, step: 1, value: 20, digits: 0, unit: '' });
    var d = L.log(api, { label: 'סחיפת הג׳ירוסקופ', min: 0.01, max: 30, value: 0.15, unit: 'לשעה', format: function (v) { return L.num(v) + '°'; } });
    var lt = api.toggle({ label: 'הכוכבים מכיילים את הג׳ירוסקופ', value: false, onChange: function (v) { learn = v; } });
    var say = L.say(api);
    api.note('סחיפה קבועה ועליה רעש אקראי של 0.004 מעלות לשורש שעה. מבט לכוכבים מחזיר את הטעות לאלפית המעלה. בכיול נשארים שני אחוזים מהסחיפה.');
    api.onState(function (s) { if (s.g) g.set(s.g); if (s.d) d.set(s.d); if (s.learn != null) { learn = s.learn; lt.set(learn); } });
    function rate() { return d.value * (learn ? 0.02 : 1); }      /* degrees an hour */
    function err(T) {
      var i = Math.floor(T / g.value + 1e-9), x = (T - i * g.value) / 60, w = 0, k, n = 24; for (k = 1; k <= n; k++) w += (L.rnd(i * 37 + k, 7) - 0.5) * Math.sqrt(x / n) * K.clamp((x * 60 / g.value * n - k + 1), 0, 1);
      return Math.abs(rate() * x + w * 0.004 * 3.4) + NOISE * (0.7 + 0.5 * L.rnd(i, 5));
    }
    function worst() { var m = 0, k; for (k = 0; k <= 480; k++) m = Math.max(m, err(SPAN * k / 480)); return m; }
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), O = { x: [0, SPAN], y: [1, 1e5], ylog: true, xt: [0, 15, 30, 45, 60], yt: [1, 10, 100, 1000, 10000, 100000], fy: function (v) { return v >= 1000 ? K.fmt(v / 1000) + ' ק"מ' : K.fmt(v) + ' מ׳'; }, xn: 'דקות', yn: 'הטעות על הקרקע', pad: [58, 28, 14, 40] }, P, pts = [], k, W = L.onGround(worst());
      ctx.clearRect(0, 0, cv.w, cv.h); P = L.graph(ctx, L.all(cv), O, C);
      var y12 = P.Y(12); L.rect(ctx, P.x0, y12, P.x1 - P.x0, P.y1 - y12, C.c + '18'); K.line(ctx, P.x0, y12, P.x1, y12, C.c, 1.5, [5, 5]); L.pill(ctx, 'הדרישה שלנו: 12 מטר', P.x0 + 8, y12 + 15, C.c, { align: 'left', 'in': { x: P.x0, y: P.y0, w: P.x1 - P.x0, h: P.y1 - P.y0 } });
      for (k = 0; k <= 480; k++) { var T = SPAN * k / 480; pts.push(P.at(T, Math.max(1, L.onGround(err(T))))); }
      L.area(ctx, pts, P.y1, C.b + '22'); L.curve(ctx, pts, C.b, 2.5);
      for (k = 0; k * g.value <= SPAN; k++) { var X = P.X(k * g.value); K.line(ctx, X, P.y0, X, P.y1, 'rgba(126,200,255,0.35)', 1); if (g.value > 2 || k % 3 === 0) star(ctx, X, P.y0 + 9, sm ? 4 : 5.5); }
      L.pill(ctx, 'מבט לכוכבים', P.x1 - 6, P.y0 + 28, C.a, { align: 'right' }); var yw = P.Y(W); K.line(ctx, P.x0, yw, P.x1, yw, C.d, 1.2, [3, 5]); L.pill(ctx, 'הכי גרוע: ' + L.metres(W), P.x1 - 6, yw - 15, C.d, { align: 'right', font: K.LABEL, h: 24, 'in': { x: P.x0, y: P.y0 + 40, w: P.x1 - P.x0, h: P.y1 - P.y0 - 40 } });
      say('בין מבט למבט עוברות ' + K.fmt(g.value) + ' דקות, והטעות מגיעה עד <b>' + L.metres(W) + '</b>. ' + (learn ? 'הסחיפה שנשארה אחרי הכיול: ' + L.num(rate()) + ' מעלות לשעה.' : 'הסחיפה: ' + L.num(d.value) + ' מעלות לשעה.'));
    });
    function star(ctx, x, y, r) { ctx.save(); ctx.fillStyle = C.a; ctx.beginPath(); for (var i = 0; i < 10; i++) { var q = i % 2 ? r * 0.42 : r, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  });

  /* =====================================================================================
     5. What each sensor is worth, in metres on the ground.
     ===================================================================================== */
  var SENS = { mag: { n: 'מגנטומטר', e: 1, c: '#e97a9b' }, earth: { n: 'חיישן ארץ', e: 0.25, c: '#7ccf9b' }, sun: { n: 'חיישן שמש', e: 0.1, c: '#ffcf6b' }, star: { n: 'מצלמת כוכבים', e: 0.002, c: '#7ec8ff' } };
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
      Object.keys(SENS).forEach(function (n, i) { var q = SENS[n], dim = CASE[when].off.indexOf(n) >= 0, y = y0 + i * st + st * 0.35, on = n === pick; ctx.save(); ctx.globalAlpha = dim ? 0.3 : on ? 1 : 0.65; K.text(ctx, q.n, x + W, y, on ? q.c : C.text, on ? K.LABEL : K.SMALL, 'right', true); K.text(ctx, dim ? 'לא עובד' : L.metres(L.onGround(q.e)), x, y, q.c, K.SMALL, 'left', true); L.round(ctx, x, y + 11, W, 7, 3.5, 'rgba(255,255,255,0.1)'); if (!dim) L.round(ctx, X(q.e), y + 11, x + W - X(q.e), 7, 3.5, q.c); ctx.restore(); });
      if (!G[2] && !low) K.text(ctx, 'פס ארוך הוא טעות גדולה. הסרגל קופץ פי עשרה.', x + W, R.y + R.h - 24, C.muted, K.SMALL, 'right', true);
      say(off ? s.n + ' <b>לא עובד במצב הזה</b>. לכן בלוויין יש כמה סוגים של חיישנים.' : 'עם ' + s.n + ' בלבד, מרכז התמונה נמצא אי שם בתוך <b>' + L.metres(want()) + '</b> מהמטרה (' + L.num(s.e) + '°).');
    });
  });
})();
