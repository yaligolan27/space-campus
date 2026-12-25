/* Chapter 4, topic 4: polar and sun-synchronous orbits. */
(function () {
  'use strict';
  var K = window.ApolloCh4, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H_POLAR = 800;                       // km, altitude of the demonstration orbit in t4-polar
  var HOME = { lat: 31.5, lon: 35 };       // deg, Israel
  var H_SSO = 786, I_SSO = 98.6;           // km, deg: a Sentinel-2 class sun-synchronous orbit
  var LT0 = 10.5;                          // h, local time of the day-side equator crossing on day 0 of t4-sun
  var SUN_VIEW = 55;                       // deg, longitude of the sub-solar point in the fixed view of t4-ltan
  var HOUSE = 10;                          // m, height of the building whose shadow is reported

  function parallel(lat) { var p = [], lo; for (lo = -180; lo <= 180; lo += 5) p.push([lat, lo]); return p; }

  /* =====================================================================================
     1. Inclination and coverage: Earth turns under an orbit plane that stays put.
     ===================================================================================== */
  Campus.sim('t6-polar', function (host, api) {
    var C = api.colors, cv = api.canvas(0.68), t = 0, t0 = 0;
    var A = K.RE + H_POLAR, T = K.period(A), NODE = -50;
    var inc = api.slider({ label: 'נטייה', min: 0, max: 180, step: 0.5, value: 30, unit: '°', digits: 1, onInput: function () { t0 = t; } });
    var out = api.readout();
    api.note('בקנה מידה: מסלול מעגלי בגובה 800 ק"מ. הטבעת הכתומה קבועה במרחב, וכדור הארץ מסתובב מתחתיה. הקו הצהוב הוא העקבה שהלוויין השאיר ביממה האחרונה. שנייה בסימולציה היא 40 דקות.');
    api.onState(function (s) { if (s.inc != null) inc.set(s.inc); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, i = inc.value, R = Math.min(w * 0.3, h * 0.4), cx = w / 2, cy = h / 2, lm = i <= 90 ? i : 180 - i, p;
      ctx.clearRect(0, 0, w, h);
      var G = K.globe(ctx, cx, cy, R, C, { lat0: 22, lon0: -K.ROT * t });
      if (lm > 0.3) {
        G.band(-lm, lm, C.c + '24');
        G.path(parallel(lm), C.c + 'cc', 1.5, { dash: [5, 4] }); G.path(parallel(-lm), C.c + 'cc', 1.5, { dash: [5, 4] });
      }
      var o = { a: A, e: 0, inc: i, node: NODE, M0: 0 }, span = Math.min(t - t0, K.T_SID);
      if (span > 120) G.path(K.track(o, t - span, t, Math.ceil(span / T * 48)), C.you + 'cc', 1.5);
      p = G.P(HOME.lat, HOME.lon);
      if (p.z > 0.05) { K.dot(ctx, p.x, p.y, 4, C.text); K.tag(ctx, 'ישראל', p.x + 9, p.y - 12, C.text, K.SMALL, 'left', true); }
      var GI = K.globe(ctx, cx, cy, R, C, { lat0: 22, lon0: 0 }, { bare: true }), rho = A / K.RE;
      GI.path(K.ring3(i, NODE, 120), C.b, 2.5, { rho: rho, back: C.b + '55' });
      var s = K.sub(o, t), g = G.P(s[0], s[1], 1), q = G.P(s[0], s[1], rho);
      if (g.z > 0) K.dot(ctx, g.x, g.y, 3, C.you);
      if (!q.hid) K.sat(ctx, q.x, q.y, C, C.b, 5);
      if (lm > 4) {
        p = G.P(lm, -K.ROT * t, 1);
        if (p.z > 0) K.tag(ctx, fmt(lm, 1) + '° צפון', cx + R + 14, p.y, C.c, K.SMALL, 'left', true);
      }
      var pct = Math.sin(lm * D2R) * 100;
      if (lm < 0.3) out.set('נטייה של <b>' + fmt(i, 1) + '°</b>: הלוויין נשאר מעל קו המשווה, ולא עובר מעל שום מקום אחר.');
      else out.set('בנטייה של <b>' + fmt(i, 1) + '°</b> הלוויין עובר מעל קווי הרוחב שבין <b>' + fmt(lm, 1) + '° צפון</b> ל-<b>' + fmt(lm, 1) + '° דרום</b>: <b>' + fmt(pct) + '%</b> משטח כדור הארץ.' +
        (lm < HOME.lat ? ' הוא אף פעם לא עובר מעל ישראל.' : '') +
        (Math.abs(i - 90) < 2.6 ? ' זה <b>מסלול קוטבי</b>: עם הימים כל כדור הארץ עובר מתחתיו.' : i > 90 ? ' זה מסלול רטרוגרדי: הלוויין נע נגד כיוון הסיבוב של כדור הארץ.' : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt * 2400; draw(); });
  });

  /* =====================================================================================
     2. A year seen from above: a plane fixed in space meets the Sun at a changing angle. Beside the year, the Earth of that day from close by,
     as the face of a clock: the Sun is always at 12, and the plane of the orbit is its hand.
     ===================================================================================== */
  Campus.sim('t6-sun', function (host, api) {
    var S = window.Sat3, R = window.Real, C = api.colors, cv = api.canvas(0.62), kept = {}, NOON = 35;      /* the picture of the Earth is lit with the Sun above this longitude */
    var day = api.slider({ label: 'יום בשנה', min: 0, max: 365, step: 1, value: 0, digits: 0 });
    var sso = api.toggle({ label: 'המישור מסתובב עם השמש', value: false });
    var out = api.readout();
    api.note('מבט מעל הקוטב הצפוני, לא בקנה מידה. הקו הכתום הוא מישור של מסלול קוטבי, שנראה מלמעלה כקו. הנקודה הצהובה היא המקום שבו הלוויין חוצה את קו המשווה. המספרים 0, 6, 12 ו-18 הם השעה המקומית. ציר הסיבוב של כדור הארץ מוצג בלי נטייה, והמסלול שלו סביב השמש מעגלי.');
    api.onState(function (s) { if (s.day != null) day.set(s.day); if (s.sso != null) sso.set(s.sso); });
    S.onPhotos(function () { kept = {}; api.redraw(); });
    function place() {
      var P = R.split(cv, cv.w < 480 ? 0.46 : 0.5, 0.49), A = P[0], B = P[1], D = (Math.min(A.w, A.h) / 2 - 8) / 1.27, head = 18, r = Math.min(B.w / 2 - 47, (B.h - head) / 2 - 28);
      return { x: A.x + A.w / 2, y: A.y + A.h / 2, D: D, small: K.clamp(D * 0.1, 6, 15), big: K.clamp(D * 0.17, 11, 26), sun: K.clamp(D * 0.17, 11, 27),
        bx: B.x + B.w / 2, by: B.y + head + (B.h - head) / 2, R: r, top: B.y + (B.h + head) / 2 - r - 28 - head / 2, len: Math.min(r * 1.34, B.w / 2 - 3) };
    }
    var hand = api.grab(cv, [{ r: 26, at: function () { var g = place(), lam = TAU * day.value / K.YEAR; return [g.x + g.D * Math.cos(lam), g.y - g.D * Math.sin(lam)]; },
      set: function (x, y) { var g = place(), lam = Math.atan2(g.y - y, x - g.x), d = Math.round(((lam / TAU) % 1 + 1) % 1 * K.YEAR); if (day.value > 300 && d < 60) d = 365; else if (day.value < 60 && d > 300) d = 0; day.set(Math.min(365, d)); } }],
      { hint: 'גררו את כדור הארץ סביב השמש' });
    function turn(d) { return sso.value ? 360 * d / K.YEAR : 0; }                       // deg, rotation of the plane since day 0
    function localTime(d) { return ((LT0 + (turn(d) - 360 * d / K.YEAR) / 15) % 24 + 24) % 24; }
    /* The Earth from above the north pole with the Sun on its right, r pixels in radius: painted once, and turned with the Sun after that. */
    function ball(r) {
      var k = Math.round(r * 10), z = Math.min(2, window.devicePixelRatio || 1), c = kept[k], x, g, n = r + 2; if (c) return c;
      c = document.createElement('canvas'); c.width = c.height = Math.ceil(2 * n * z); x = c.getContext('2d'); x.setTransform(z, 0, 0, z, 0, 0);
      S.draw(x, { cam: S.camera({ x: 0, y: 0, w: 2 * n, h: 2 * n, eye: [0, 0, 60], at: [0, 0, 0], up: [0, 1, 0], fov: 2 * Math.atan(n / r / 60) / D2R }), items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], -NOON))], sun: [0.5, 0, 0.87], shadow: 0, amb: 0.2, shine: 0, cover: 0.3, night: 0 });
      g = x.createLinearGradient(n - r * 0.16, 0, n + r * 0.16, 0); g.addColorStop(0, 'rgba(2,6,16,0.84)'); g.addColorStop(1, 'rgba(2,6,16,0)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, 2 * n, 2 * n);      /* the half that is turned away from the Sun */
      c.ground = 'ball'; return kept[k] = c;
    }
    /* One Earth: where the Sun stands (sun) and which way the orbit crosses the equator (nd), both as angles on the figure. */
    function earth(ctx, x, y, r, sun, nd, strong, len) {
      var p = ball(r), n = r + 2, L = len || r * (strong ? 1.34 : 1.6); ctx.save(); ctx.translate(x, y); ctx.rotate(-sun); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(p, -n, -n, 2 * n, 2 * n); ctx.restore();
      var M = len ? r + 9 : L; K.line(ctx, x - L * Math.cos(nd), y + L * Math.sin(nd), x + M * Math.cos(nd), y - M * Math.sin(nd), C.b, strong ? 3 : 2);
      K.dot(ctx, x + r * Math.cos(nd), y - r * Math.sin(nd), strong || 2.6, C.you);
    }
    api.onDraw(function () {
      var ctx = cv.ctx, d = day.value, g = place(), lt = localTime(d), i, k, a, lam, nd, r = g.R, ex, ey;
      function at(q, l) { return [g.bx + l * Math.cos(q), g.by - l * Math.sin(q)]; }
      ctx.clearRect(0, 0, cv.w, cv.h); if (S.hasGL() && !S.ready) ctx.canvas.waits = true;
      /* the whole year */
      function node(t) { return Math.PI + (LT0 - 12) * 15 * D2R + turn(t) * D2R; }
      K.ring(ctx, g.x, g.y, g.D, C.muted + '66', 1, [3, 6]); lam = TAU * d / K.YEAR; ex = g.x + g.D * Math.cos(lam); ey = g.y - g.D * Math.sin(lam); nd = node(d);
      K.line(ctx, g.x + (g.sun + 5) * Math.cos(lam), g.y - (g.sun + 5) * Math.sin(lam), ex - (g.big + 4) * Math.cos(lam), ey + (g.big + 4) * Math.sin(lam), C.you + '88', 1.4, [3, 5]);
      R.sun(ctx, g.x, g.y, g.sun, api, 2.2);
      for (k = 0; k < 12; k++) { a = TAU * k / 12; i = [g.x + g.D * Math.cos(a), g.y - g.D * Math.sin(a)]; if (Math.hypot(i[0] - ex, i[1] - ey) > (g.small + g.big) * 1.25) earth(ctx, i[0], i[1], g.small, a + Math.PI, node(k * K.YEAR / 12)); }
      earth(ctx, ex, ey, g.big, lam + Math.PI, nd, 3.6); hand.paint(ctx);
      /* the Earth of that day, from close by: a clock whose 12 looks at the Sun */
      var sun = lam + Math.PI, off = nd - sun, q; K.ring(ctx, g.bx, g.by, r + 5, C.line, 1);
      for (k = 0; k < 24; k++) { a = sun + k * 15 * D2R; i = at(a, r + 5); q = at(a, r + (k % 6 ? 8 : 11)); K.line(ctx, i[0], i[1], q[0], q[1], k ? C.muted : C.you, k % 6 ? 1 : 2); }
      earth(ctx, g.bx, g.by, r, sun, nd, 6, g.len);
      for (k = 0; k < 4; k++) { i = at(sun + k * Math.PI / 2, r * 0.8); R.word(ctx, '' + (12 + 6 * k) % 24, i[0], i[1], k ? C.text : C.you, r > 110 ? K.LABEL : K.NUM); }
      i = at(sun, r + 21); R.sun(ctx, i[0], i[1], 7.5, api, 1.9);
      off = Math.atan2(Math.sin(off), Math.cos(off)); q = Math.min(1.2, 40 / (r + 24)); a = Math.abs(off) < q ? sun + (off < 0 ? -q : q) : nd; i = at(a, r + 13 + 17 * Math.abs(Math.cos(a)) + 6 * Math.abs(Math.sin(a)));
      K.text(ctx, K.hm(lt), i[0], i[1], C.you, K.NUM, 'center');
      K.text(ctx, 'כדור הארץ ביום ' + d, g.bx, g.top, C.text, K.LABEL, 'center', true);
      if (sso.value) out.set('יום <b>' + d + '</b>: המישור הסתובב <b>' + fmt(turn(d) % 360) + '°</b> מזרחה מאז יום 0, בדיוק כמו הכיוון אל השמש. הלוויין חוצה את קו המשווה בשעה מקומית <b>' + K.hm(lt) + '</b>, כמו בכל יום אחר בשנה.');
      else out.set('יום <b>' + d + '</b>: המישור שומר על הכיוון שלו במרחב' + (d ? ', אבל השמש נמצאת עכשיו בכיוון אחר' : '') + '. הלוויין חוצה את קו המשווה בשעה מקומית <b>' + K.hm(lt) + '</b>' +
        (d ? ', <b>' + fmt(d * 24 / K.YEAR, 1) + ' שעות</b> מוקדם יותר מביום 0.' : '.') + (lt < 6 || lt > 18 ? ' החצייה הזאת נמצאת עכשיו בצד הלילה.' : ''));
    });
  });

  /* =====================================================================================
     3. How fast the plane turns, against inclination: where the curve meets the Sun's rate.
     ===================================================================================== */
  Campus.sim('t6-rate', function (host, api) {
    var C = api.colors, cv = api.canvas(0.56), YMAX = 9;                                 // deg/day, half-range of the vertical axis
    var inc = api.slider({ label: 'נטייה', min: 0, max: 180, step: 0.01, value: 51.6, unit: '°', digits: 1 });
    var alt = api.slider({ label: 'גובה', min: 300, max: 1500, step: 1, value: 700, unit: 'ק"מ', digits: 0 });
    api.button('קפצו לנטייה ההליוסינכרונית', function () { inc.set(Math.round(K.ssoInc(alt.value) * 100) / 100); });
    var out = api.readout();
    api.note('מסלול מעגלי. מוצגת רק ההשפעה של הפחיסות של כדור הארץ, בקירוב מסדר ראשון. המנגנון שמאחורי העקומה הוא הנושא של פרק 5.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.inc != null) inc.set(s.inc); });
    var hand = api.grab(cv, [{ color: C.b, at: function () { var x0 = 46, pw = cv.w - 14 - x0, y0 = 16, ph = cv.h - 42 - y0, r = K.nodeRate(K.RE_EQ + alt.value, 0, inc.value);
        return [x0 + inc.value / 180 * pw, (y0 + y0 + ph) / 2 - K.clamp(r, -YMAX, YMAX) / YMAX * ph / 2]; },
      set: function (x) { var v = (x - 46) / (cv.w - 60) * 180, is = K.ssoInc(alt.value); inc.set(Math.abs(v - is) < 0.6 ? Math.round(is * 100) / 100 : K.clamp(Math.round(v * 10) / 10, 0, 180)); } }],
      { hint: 'גררו את הנקודה לאורך העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 46, x1 = w - 14, y0 = 16, y1 = h - 42, pw = x1 - x0, ph = y1 - y0, a = K.RE_EQ + alt.value, i = inc.value, v, k;
      function X(q) { return x0 + q / 180 * pw; } function Y(q) { return (y0 + y1) / 2 - K.clamp(q, -YMAX, YMAX) / YMAX * ph / 2; }
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a + '0c'; ctx.fillRect(x0, y0, pw / 2, ph); ctx.fillStyle = C.e + '0e'; ctx.fillRect(x0 + pw / 2, y0, pw / 2, ph);
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, pw, ph); ctx.restore();
      for (v = -8; v <= 8; v += 4) { K.line(ctx, x0, Y(v), x1, Y(v), v ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.3)', 1); K.text(ctx, (v > 0 ? '+' : '') + v + '°', x0 - 6, Y(v), C.muted, K.NUMS, 'right'); }
      for (v = 0; v <= 180; v += 30) { K.line(ctx, X(v), y1, X(v), y1 + 4, C.muted, 1); K.text(ctx, v + '°', X(v), y1 + 14, C.muted, K.NUMS); }
      K.text(ctx, 'מסלול פרוגרדי', X(45), y1 + 31, C.a, K.SMALL, 'center', true);
      K.text(ctx, 'מסלול רטרוגרדי', X(135), y1 + 31, C.e, K.SMALL, 'center', true);
      K.text(ctx, 'נטייה', X(90), y1 + 31, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'המישור מסתובב מזרחה', x1 - 8, y0 + 13, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'המישור מסתובב מערבה', x1 - 8, y1 - 12, C.muted, K.SMALL, 'right', true);
      K.line(ctx, x0, Y(K.SUN_RATE), x1, Y(K.SUN_RATE), C.you, 1.5, [6, 5]);
      K.text(ctx, 'קצב השמש: 0.986° ביום', x0 + 8, Y(K.SUN_RATE) - 11, C.you, K.SMALL, 'left', true);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.beginPath();
      for (k = 0; k <= 180; k += 2) { if (k) ctx.lineTo(X(k), Y(K.nodeRate(a, 0, k))); else ctx.moveTo(X(k), Y(K.nodeRate(a, 0, k))); }
      ctx.stroke(); ctx.restore();
      var rate = K.nodeRate(a, 0, i), is = K.ssoInc(alt.value);
      K.ring(ctx, X(is), Y(K.SUN_RATE), 7, C.you, 2);
      K.line(ctx, X(i), y0, X(i), y1, C.text + '66', 1, [2, 4]);
      K.dot(ctx, X(i), Y(rate), 6, C.b); K.ring(ctx, X(i), Y(rate), 6, C.text, 1.5); hand.paint(ctx, C.b);
      var east = rate > 0, hit = Math.abs(rate - K.SUN_RATE) < 0.004;
      out.set('בגובה <b>' + fmt(alt.value) + ' ק"מ</b> ובנטייה של <b>' + fmt(i, 2) + '°</b> ' +
        (Math.abs(rate) < 0.004 ? 'מישור המסלול <b>לא מסתובב</b>: הוא קבוע במרחב.' : 'מישור המסלול מסתובב <b>' + fmt(Math.abs(rate), 2) + '° ביום ' + (east ? 'מזרחה' : 'מערבה') + '</b>, סיבוב שלם ב-<b>' + fmt(360 / Math.abs(rate)) + ' ימים</b>.') +
        (hit ? ' זה בדיוק קצב השמש: המסלול <b>הליוסינכרוני</b>.' : ' כדי להגיע לקצב השמש, 0.986° ביום מזרחה, דרושה בגובה הזה נטייה של <b>' + fmt(is, 2) + '°</b>.'));
    });
  });

  /* =====================================================================================
     4. Which local time: sun angle on the ground, and how long the satellite is in shadow.
     ===================================================================================== */
  function sunFrame(lat, lon, rho) {                                                     // vector with x towards the Sun, in Earth radii
    var la = lat * D2R, dl = (lon - SUN_VIEW) * D2R;
    return [Math.cos(la) * Math.cos(dl) * rho, Math.cos(la) * Math.sin(dl) * rho, Math.sin(la) * rho];
  }
  function inShadow(lat, lon, rho) { var v = sunFrame(lat, lon, rho); return v[0] < 0 && v[1] * v[1] + v[2] * v[2] < 1; }
  /* Draws the orbit ring in the Sun-fixed view: sunlit part in colour, eclipsed part dashed and grey. */
  function litRing(S, ring, rho, C, width) {
    var run = [ring[0]], dark = inShadow(ring[0][0], ring[0][1], rho), k, d;
    function flush() { if (run.length > 1) S.path(run, dark ? C.muted : C.b, width, { rho: rho, back: (dark ? C.muted : C.b) + '55', dash: dark ? [3, 4] : null }); }
    for (k = 1; k < ring.length; k++) {
      d = inShadow(ring[k][0], ring[k][1], rho);
      run.push(ring[k]);
      if (d !== dark) { flush(); run = [ring[k]]; dark = d; }
    }
    flush();
  }
  function sunScene(ctx, cx, cy, R, C, t, lat0, lon0) {           // lon0: view longitude offset (the dictionary picture can be turned)
    lon0 = lon0 || 0;
    K.globe(ctx, cx, cy, R, C, { lat0: lat0, lon0: lon0 - K.ROT * t }, { faint: true });
    var S = K.globe(ctx, cx, cy, R, C, { lat0: lat0, lon0: lon0 }, { bare: true });
    S.cap(0, SUN_VIEW + 180, 90, 'rgba(0,0,6,0.66)');
    S.cap(0, SUN_VIEW, 90, null, C.you + '66', 1.2);
    return S;
  }

  /* ---- glossary visuals ---- */
  Campus.gloss('g-polar', function (host, api) {
    var C = api.colors, cv = api.canvas(0.9), t = 0, rot = api.orbit(cv, { min: -110, max: 70 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = Math.min(w, h) * 0.33, cx = w / 2, cy = h / 2, rho = 1.13, u = t * 0.9, lo = -30 + (Math.cos(u) < 0 ? 180 : 0), la = Math.asin(Math.sin(u)) * R2D;
      ctx.clearRect(0, 0, w, h);
      K.globe(ctx, cx, cy, R, C, { lat0: 20 + rot.pitch, lon0: -t * 6 - rot.yaw }, { faint: true });
      var GI = K.globe(ctx, cx, cy, R, C, { lat0: 20 + rot.pitch, lon0: -rot.yaw }, { bare: true });
      GI.path(K.ring3(90, -30, 90), C.b, 2, { rho: rho, back: C.b + '55' });
      var p = GI.P(la, lo, rho); if (!p.hid) K.sat(ctx, p.x, p.y, C, C.b, 4);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-sso', function (host, api) {
    var C = api.colors, cv = api.canvas(0.9), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, D = Math.min(w, h) * 0.34, k;
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, D, C.muted + '66', 1, [3, 6]); K.dot(ctx, cx, cy, 16, C.you + '22'); K.dot(ctx, cx, cy, 8, C.you);
      for (k = 0; k < 5; k++) {
        var strong = k === 4, lam = strong ? t * 0.5 : TAU * k / 4, ex = cx + D * Math.cos(lam), ey = cy - D * Math.sin(lam), sun = lam + Math.PI, nd = sun - 22.5 * D2R, r = strong ? 12 : 7, L = r + 8;
        ctx.save(); ctx.fillStyle = '#10203c'; ctx.beginPath(); ctx.arc(ex, ey, r, 0, TAU); ctx.fill();
        ctx.fillStyle = C.a + (strong ? 'ee' : '55'); ctx.beginPath(); ctx.arc(ex, ey, r, -sun - Math.PI / 2, -sun + Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();
        K.line(ctx, ex - L * Math.cos(nd), ey + L * Math.sin(nd), ex + L * Math.cos(nd), ey - L * Math.sin(nd), C.b + (strong ? '' : '77'), strong ? 2.5 : 1.5);
      }
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
