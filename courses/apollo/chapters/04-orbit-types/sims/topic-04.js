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
  Campus.sim('t4-polar', function (host, api) {
    var C = api.colors, cv = api.canvas(0.68), t = 0, t0 = 0;
    var A = K.RE + H_POLAR, T = K.period(A), NODE = -50;
    var inc = api.slider({ label: 'נטייה', min: 0, max: 180, step: 0.5, value: 30, unit: '°', digits: 1, onInput: function () { t0 = t; } });
    var out = api.readout();
    api.note('בקנה מידה: מסלול מעגלי בגובה 800 ק"מ. הטבעת הכתומה קבועה במרחב, וכדור הארץ מסתובב מתחתיה. הקו הצהוב הוא העקבה שהלוויין השאיר ביממה האחרונה. שנייה בהדגמה היא 40 דקות.');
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
      if (p.z > 0.05) { K.dot(ctx, p.x, p.y, 4, C.text); K.tag(ctx, 'ישראל', p.x - 9, p.y - 12, C.text, K.SMALL, 'right', true); }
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
        (Math.abs(i - 90) < 2.6 ? ' זה <b>מסלול קוטבי</b>: כל כדור הארץ מסתובב מתחתיו, רצועה אחר רצועה.' : i > 90 ? ' זה מסלול נסוג: הלוויין נע נגד כיוון הסיבוב של כדור הארץ.' : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt * 2400; draw(); });
  });

  /* =====================================================================================
     2. A year seen from above: a plane fixed in space meets the Sun at a changing angle.
     ===================================================================================== */
  Campus.sim('t4-sun', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    var day = api.slider({ label: 'יום בשנה', min: 0, max: 365, step: 1, value: 0, digits: 0 });
    var sso = api.toggle({ label: 'המישור מסתובב עם השמש', value: false });
    var out = api.readout();
    api.note('מבט מעל הקוטב הצפוני, לא בקנה מידה. הקו הכתום הוא מישור של מסלול קוטבי, שנראה מלמעלה כקו. הנקודה היא המקום שבו הלוויין חוצה את קו המשווה. ציר הסיבוב של כדור הארץ מוצג בלי נטייה, והמסלול שלו סביב השמש מעגלי.');
    api.onState(function (s) { if (s.day != null) day.set(s.day); if (s.sso != null) sso.set(s.sso); });
    function D0() { return Math.min(cv.w * 0.36, cv.h * 0.37); }
    var hand = api.grab(cv, [{ r: 26, at: function () { var lam = TAU * day.value / K.YEAR; return [cv.w / 2 + D0() * Math.cos(lam), cv.h / 2 - D0() * Math.sin(lam)]; },
      set: function (x, y) { var lam = Math.atan2(cv.h / 2 - y, x - cv.w / 2), d = Math.round(((lam / TAU) % 1 + 1) % 1 * K.YEAR); if (day.value > 300 && d < 60) d = 365; else if (day.value < 60 && d > 300) d = 0; day.set(Math.min(365, d)); } }],
      { hint: 'גררו את כדור הארץ סביב השמש' });
    function turn(d) { return sso.value ? 360 * d / K.YEAR : 0; }                       // deg, rotation of the plane since day 0
    function localTime(d) { return ((LT0 + (turn(d) - 360 * d / K.YEAR) / 15) % 24 + 24) % 24; }
    function earth(ctx, cx, cy, D, d, r, strong) {
      var lam = TAU * d / K.YEAR, ex = cx + D * Math.cos(lam), ey = cy - D * Math.sin(lam), sun = lam + Math.PI;
      var nd = Math.PI + (LT0 - 12) * 15 * D2R + turn(d) * D2R, L = r + (strong ? 16 : 9);
      ctx.save();
      ctx.fillStyle = strong ? '#10203c' : '#0b1526'; ctx.beginPath(); ctx.arc(ex, ey, r, 0, TAU); ctx.fill();
      ctx.fillStyle = C.a + (strong ? 'ee' : '66'); ctx.beginPath(); ctx.arc(ex, ey, r, -sun - Math.PI / 2, -sun + Math.PI / 2); ctx.closePath(); ctx.fill();
      ctx.restore();
      K.line(ctx, ex - L * Math.cos(nd), ey + L * Math.sin(nd), ex + L * Math.cos(nd), ey - L * Math.sin(nd), C.b + (strong ? '' : '88'), strong ? 3 : 2);
      K.dot(ctx, ex + r * Math.cos(nd), ey - r * Math.sin(nd), strong ? 4.5 : 2.5, strong ? C.you : C.b + 'aa');
      return { x: ex, y: ey, nd: nd, sun: sun };
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = day.value, cx = w / 2, cy = h / 2, D = Math.min(w * 0.36, h * 0.37), k, e;
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, D, C.muted + '66', 1, [3, 6]);
      K.dot(ctx, cx, cy, 26, C.you + '22'); K.dot(ctx, cx, cy, 13, C.you);
      for (k = 0; k < 12; k++) earth(ctx, cx, cy, D, k * K.YEAR / 12, 9, false);
      e = earth(ctx, cx, cy, D, d, 21, true); hand.paint(ctx);
      K.line(ctx, e.x + 24 * Math.cos(e.sun), e.y - 24 * Math.sin(e.sun), cx - 20 * Math.cos(e.sun), cy + 20 * Math.sin(e.sun), C.you + '55', 1, [2, 5]);
      var lt = localTime(d), tx = K.clamp(e.x + 62 * Math.cos(e.nd), 30, w - 30), ty = K.clamp(e.y - 62 * Math.sin(e.nd), 14, h - 14);
      K.text(ctx, 'השמש', cx, cy + (Math.abs(tx - cx) < 50 && Math.abs(ty - cy - 38) < 20 ? -38 : 38), C.you, K.SMALL, 'center', true);      // above the Sun while the hour passes under it
      K.tag(ctx, K.hm(lt), tx, ty, C.you, K.NUM);
      K.text(ctx, 'יום ' + d, 14, 18, C.text, K.LABEL, 'left', true);
      K.legend(ctx, [[C.a, 'צד היום'], [C.b, 'מישור המסלול']], w - 12, 16, C);
      if (sso.value) out.set('יום <b>' + d + '</b>: המישור הסתובב <b>' + fmt(turn(d) % 360) + '°</b> מזרחה מאז יום 0, בדיוק כמו הכיוון אל השמש. הלוויין חוצה את קו המשווה בשעה מקומית <b>' + K.hm(lt) + '</b>, כמו בכל יום אחר בשנה.');
      else out.set('יום <b>' + d + '</b>: המישור שומר על הכיוון שלו במרחב' + (d ? ', אבל השמש נמצאת עכשיו בכיוון אחר' : '') + '. הלוויין חוצה את קו המשווה בשעה מקומית <b>' + K.hm(lt) + '</b>' +
        (d ? ', <b>' + fmt(d * 24 / K.YEAR, 1) + ' שעות</b> מוקדם יותר מביום 0.' : '.') + (lt < 6 || lt > 18 ? ' החצייה הזאת נמצאת עכשיו בצד הלילה.' : ''));
    });
  });

  /* =====================================================================================
     3. How fast the plane turns, against inclination: where the curve meets the Sun's rate.
     ===================================================================================== */
  Campus.sim('t4-rate', function (host, api) {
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
      K.text(ctx, 'מסלול ישר', X(45), y1 + 31, C.a, K.SMALL, 'center', true);
      K.text(ctx, 'מסלול נסוג', X(135), y1 + 31, C.e, K.SMALL, 'center', true);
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
  Campus.sim('t4-ltan', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), t = 0, rho = (K.RE + H_SSO) / K.RE, T = K.period(K.RE + H_SSO);
    var lt = api.slider({ label: 'שעה מקומית', min: 6, max: 18, step: 0.25, value: 10.5, format: function (v) { return K.hm(v); } });
    var out = api.readout();
    api.note('מסלול הליוסינכרוני בגובה 786 ק"מ, בקנה מידה. הקטע המקווקו האפור: הלוויין בצל כדור הארץ. גובה השמש והצל מחושבים לרגע החצייה של קו המשווה, ביום השוויון. בשאר השנה המספרים משתנים מעט, כי ציר כדור הארץ נטוי.');
    api.onState(function (s) { if (s.lt != null) lt.set(s.lt); });
    var lastS = null;
    function crossAt(v) { var p = lastS.P(0, SUN_VIEW + (v - 12) * 15, 1); return [p.x, p.y]; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { if (!lastS) return null; var p = lastS.P(0, SUN_VIEW + (lt.value - 12) * 15, 1); return p.z > 0 ? [p.x, p.y] : null; },
      set: function (x, y) { lt.set(Math.round(api.nearest(crossAt, 6, 18, 96, x, y) * 4) / 4); } }], { hint: 'גררו את נקודת החצייה לאורך קו המשווה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = Math.min(w * 0.26, h * 0.37), cx = w * 0.46, cy = h * 0.52, v = lt.value, k, p;
      ctx.clearRect(0, 0, w, h);
      var S = sunScene(ctx, cx, cy, R, C, t, 18), cross = SUN_VIEW + (v - 12) * 15, node = cross + 180, ring = K.ring3(I_SSO, node, 180);
      [[6, '6:00'], [9, '9:00'], [12, '12:00']].forEach(function (m) {
        p = S.P(0, SUN_VIEW + (m[0] - 12) * 15, 1);
        K.line(ctx, p.x, p.y - 4, p.x, p.y + 4, C.text + 'aa', 1.5); K.text(ctx, m[1], p.x, p.y + 15, C.text + 'cc', K.NUMS);
      });
      litRing(S, ring, rho, C, 2.5);
      p = S.P(0, cross, 1); if (p.z > 0) { K.dot(ctx, p.x, p.y, 4, C.you); K.ring(ctx, p.x, p.y, 8, C.you, 1.5); }
      lastS = S; hand.paint(ctx);
      var u = TAU * t / T, i = I_SSO * D2R, la = Math.asin(Math.sin(i) * Math.sin(u)) * R2D, lo = node + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) * R2D;
      p = S.P(la, lo, rho); if (!p.hid) K.sat(ctx, p.x, p.y, C, inShadow(la, lo, rho) ? C.muted : C.b, 5);
      /* sunlight arrows, along the screen projection of the direction to the Sun */
      var sv = S.V(0, SUN_VIEW), sl = Math.sqrt(sv[0] * sv[0] + sv[1] * sv[1]), ux = sv[0] / sl, uy = -sv[1] / sl;
      for (k = -1; k <= 1; k++) K.arrow(ctx, cx + ux * R * 2.25 - uy * k * R * 0.5, cy + uy * R * 2.25 + ux * k * R * 0.5, cx + ux * R * 1.72 - uy * k * R * 0.5, cy + uy * R * 1.72 + ux * k * R * 0.5, C.you + 'cc', 2);
      K.text(ctx, 'אור השמש', cx + ux * R * 2.0, cy + uy * R * 2.0 - R * 0.78, C.you, K.SMALL, 'center', true);
      K.text(ctx, 'לילה', cx - R * 1.32, cy - R * 0.72, C.muted, K.SMALL, 'center', true);
      var el = 90 - Math.abs(v - 12) * 15, beta = Math.asin(Math.sin(i) * Math.abs(Math.sin((node - SUN_VIEW) * D2R))) * R2D, f = K.eclipse(H_SSO, beta);
      var dark = f > 0 ? 'הלוויין נמצא בצל כדור הארץ <b>' + fmt(f * 100) + '%</b> מכל הקפה, <b>' + fmt(f * T / 60) + ' דקות</b>.' : 'הלוויין נמצא באור השמש <b>לאורך כל ההקפה</b>.';
      if (el < 1) out.set('חצייה בשעה <b>' + K.hm(v) + '</b>: זה <b>מסלול דמדומים</b>. הלוויין טס מעל הקו שמפריד בין יום ללילה, והשמש שמתחתיו נמצאת על האופק. ' + dark);
      else out.set('חצייה בשעה <b>' + K.hm(v) + '</b>: מתחת ללוויין השמש בגובה <b>' + fmt(el, 1) + '°</b> מעל האופק, ובניין בגובה ' + HOUSE + ' מטרים מטיל צל של <b>' + fmt(HOUSE / Math.tan(el * D2R), 1) + ' מטרים</b>' + (el > 88 ? ', כלומר כמעט בלי צל' : '') + '. ' + dark);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt * 600; draw(); });
  });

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
  Campus.gloss('g-dawn', function (host, api) {
    var C = api.colors, cv = api.canvas(0.9), t = 0, rot = api.orbit(cv, { min: -108, max: 72 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = Math.min(w, h) * 0.32, cx = w / 2, cy = h / 2, rho = 1.13, node = SUN_VIEW + 90, u = t * 0.8, i = I_SSO * D2R;
      ctx.clearRect(0, 0, w, h);
      var S = sunScene(ctx, cx, cy, R, C, t * 400, 18 + rot.pitch, -rot.yaw);
      litRing(S, K.ring3(I_SSO, node, 120), rho, C, 2);
      var la = Math.asin(Math.sin(i) * Math.sin(u)) * R2D, lo = node + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) * R2D, p = S.P(la, lo, rho);
      if (!p.hid) K.sat(ctx, p.x, p.y, C, C.b, 4);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
