/* Chapter 3, topic 2: Earth's rotation and the westward shift of the ground track. Uses 00-shared.js (window.ApolloCh3). */
(function () {
  'use strict';
  var K = window.ApolloCh3, F = K.F;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H_ISS = 420, INC_ISS = 51.6;              // km, deg: the International Space Station
  var KM_PER_DEG = 2 * Math.PI * K.RE / 360;    // km per degree of longitude on the equator (about 111.2)
  var RING = 1.13;                              // orbit radius in the globe figure, in Earth radii (exaggerated; stated in the note)
  var WHITE = 'rgba(255,255,255,0.6)', WHITE_DIM = 'rgba(255,255,255,0.2)', INK = '#0b1020';
  var BADGE = '700 14px "Handjet", monospace';

  /* A numbered disc: marks the n-th northbound equator crossing. */
  function badge(ctx, x, y, n, color) { K.dot(ctx, x, y, 9, color); K.text(ctx, String(n), x, y + 1, INK, BADGE); }
  /* Ground-track points from t0 to t1 (seconds), every dt seconds. */
  function trackPts(o, t0, t1, dt) {
    var p = [], t;
    for (t = t0; t < t1; t += dt) p.push(K.sub(o, t));
    p.push(K.sub(o, t1));
    return p;
  }
  /* The largest 2:1 map that fits the canvas: flat, or a globe when the figure's 2D/3D switch (V) is on 3D. */
  function fullMap(ctx, cv, C, o, V, center) {
    var mw = Math.min(cv.w - 8, (cv.h - 8) * 2);
    return V.map(K, ctx, (cv.w - mw) / 2, (cv.h - mw / 2) / 2, mw, mw / 2, C, o, center);
  }
  /* An arrow between two projected points, pulled in by a pixels at the start and b at the end (skipped if either is hidden). */
  function arrowPts(ctx, p, q, a, b, color, w) {
    if (!p.vis || !q.vis) return;
    var dx = q.x - p.x, dy = q.y - p.y, l = Math.sqrt(dx * dx + dy * dy) || 1;
    if (l < a + b + 4) return;
    K.arrow(ctx, p.x + dx / l * a, p.y + dy / l * a, q.x - dx / l * b, q.y - dy / l * b, color, w);
  }

  /* =====================================================================================
     1. The orbit stays put in space; the Earth turns underneath it
     ===================================================================================== */
  Campus.sim('t2-rotate', function (host, api) {
    var C = api.colors, cv = api.canvas(K.duoAspect()), spin = true, run = false;
    var T = K.period(H_ISS), CAM = 10, NODE0 = -30;      // same starting picture as the last figure of topic 1
    var time = api.slider({ label: 'זמן', min: 0, max: 300, step: 1, value: 70, unit: 'דקות', digits: 0 });
    var step = K.stepper(time, 14, 300);
    var tgSpin = api.toggle({ label: 'כדור הארץ מסתובב', value: true, onChange: function (v) { spin = v; } });
    var tgRun = api.toggle({ label: 'הרץ', value: false, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('גובה המסלול מוגזם בציור. מישור המסלול מצויר קבוע במרחב; בפועל הוא נודד מעט, ונגיע לכך בהמשך הנושא.');
    var V = window.ApolloView.add(api, cv);
    api.onState(function (s) { if (s.spin != null) tgSpin.set(s.spin); if (s.run != null) tgRun.set(s.run); if (s.t != null) time.set(s.t); });
    api.loop(function (dt) { if (run) step(dt); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, d = K.duoV(cv, V), t = time.value * 60, rot = spin ? K.ROT : 0, n = Math.floor(t / T), q;
      var o = { T: T, inc: INC_ISS, lon0: NODE0, rot: rot }, all = trackPts(o, 0, t, 30), cur = trackPts(o, n * T, t, 30), s = K.sub(o, t);
      ctx.clearRect(0, 0, w, h);
      if (d.my >= 20) {
        K.text(ctx, 'במרחב: המסלול קבוע', d.gx, d.my / 2 + 1, C.muted, F.sm, 'center', true);
        K.text(ctx, 'על המפה: העקבה', d.mx + d.mw / 2, d.my / 2 + 1, C.muted, F.sm, 'center', true);
      }
      if (!d.full) {
      var M = K.map(ctx, d.mx, d.my, d.mw, d.mh, C);
      M.track(all, C.b + '77', 2);
      M.track(cur, C.b, 3.5);
      for (q = 0; q <= (spin ? n : 0); q++) badge(ctx, M.X(K.wrap(NODE0 - rot * q * T)), M.Y(0), q + 1, q === n ? C.b : C.text);
      M.dot(s[0], s[1], 10, C.you + '40'); M.dot(s[0], s[1], 5, C.you);
      }
      /* the globe is seen from a direction fixed among the stars, so the ring stands still and the ground slides east */
      var G = K.globe(ctx, d.gx, d.gy, d.gr * 0.86, C, V.view({ lat0: 20, lon0: CAM - rot * t }));
      G.path(all, C.b + '88', 2);
      G.path(cur, C.b, 3);
      var ringO = { T: 360, inc: INC_ISS, lon0: NODE0 - rot * t, rot: 0 }, ring = [];
      for (q = 0; q <= 360; q += 3) ring.push(K.sub(ringO, q));
      G.path(ring, WHITE, 1.5, { rho: RING, back: WHITE_DIM });
      var P = G.P(s[0], s[1], RING), Q = G.P(s[0], s[1], 1);
      if (!P.hid) {
        if (Q.z >= 0) { K.line(ctx, P.x, P.y, Q.x, Q.y, C.a, 2); K.dot(ctx, Q.x, Q.y, 4, C.you); }
        K.sat(ctx, P.x, P.y, C, P.z < 0);
      }
      out.set('עברו <b>' + time.value + ' דקות</b> · הלוויין בהקפה מספר <b>' + (n + 1) + '</b> · ' + (spin
        ? 'כדור הארץ הסתובב מאז ההתחלה <b>' + K.fmt(rot * t, 1) + '°</b> מזרחה' + (n ? ', וההקפה הזאת התחילה <b>' + K.fmt(rot * T, 1) + '°</b> מערבה מקודמתה' : '')
        : 'כדור הארץ עומד במקום, והעקבה חוזרת על עצמה'));
    });
  });

  /* =====================================================================================
     2. How big is the shift? Three consecutive revolutions at a chosen altitude
     ===================================================================================== */
  Campus.sim('t2-shift', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), LON1 = 60;
    var alt = api.slider({ label: 'גובה המסלול', min: 200, max: 2000, step: 2, value: H_ISS, unit: 'ק"מ', format: function (v) { return K.fmt(v); } });
    var out = api.readout();
    api.note('הנטייה כאן 51.6°, כמו של תחנת החלל; ההזזה עצמה לא תלויה בנטייה. החישוב בלי הנדידה האיטית של מישור המסלול.');
    var V = window.ApolloView.add(api, cv, { lat0: 22, lon0: 38 });
    api.onState(function (s) { if (s.h != null) alt.set(s.h); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, T = K.period(alt.value), shift = K.ROT * T, o = { T: T, inc: INC_ISS, lon0: LON1 }, n, p, q;
      var shade = [C.b, C.b + 'aa', C.b + '66'];
      ctx.clearRect(0, 0, w, h);
      var M = fullMap(ctx, cv, C, null, V);
      function eq(lon) { return M.xy(0, lon); }
      for (n = 2; n >= 0; n--) M.track(trackPts(o, n * T, (n + 1) * T, 30), shade[n], n ? 2 : 3);
      for (n = 0; n < 2; n++) arrowPts(ctx, eq(LON1 - shift * n), eq(LON1 - shift * (n + 1)), 9, 11, C.text, 3);
      for (n = 0; n < 3; n++) { p = eq(LON1 - shift * n); if (p.vis) badge(ctx, p.x, p.y, n + 1, n ? C.text : C.b); }
      p = eq(LON1); q = eq(LON1 - shift);
      if (p.vis && q.vis) K.tag(ctx, K.fmt(shift, 1) + '°', (p.x + q.x) / 2, (p.y + q.y) / 2 - 17, C.text, 'center', w, F.num);
      out.set('זמן מחזור <b>' + K.fmt(T / 60, 1) + ' דקות</b> · <span class="c-b">העקבה</span> זזה מערבה <b>' + K.fmt(shift, 1) + '°</b> בכל הקפה, שהם <b>' +
        K.fmt(shift * KM_PER_DEG) + ' ק"מ</b> על קו המשווה · <b>' + K.fmt(K.T_SOL / T, 1) + '</b> הקפות ביממה');
    });
  });

  /* =====================================================================================
     3. A whole day of ground track, for four very different orbits
     ===================================================================================== */
  Campus.sim('t2-day', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), key = 'iss', run = false, btn = {};
    var time = api.slider({ label: 'זמן שעבר', min: 0, max: 1440, step: 1, value: 280, unit: 'שעות', format: function (v) { return (v / 60).toFixed(1); } });
    var step = K.stepper(time, 70, 1440);
    function pick(k) { if (!K.SATS[k]) return; key = k; for (var n in btn) btn[n].setAttribute('aria-pressed', String(n === k)); }
    ['iss', 's2', 'gps', 'geo'].forEach(function (k) { btn[k] = api.button(K.SATS[k].name, function () { pick(k); }); });
    pick(key);
    var tg = api.toggle({ label: 'הרץ', value: false, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('מסלולים מעגליים על כדור מושלם, בלי הנדידה האיטית של מישור המסלול. כל העקבות מתחילות מעל קו המשווה, בקו האורך של גריניץ\'. ב-3D הלוויין מצויר מעל העקבה שלו (הגובה מוקטן).');
    var V = window.ApolloView.add(api, cv, { lat0: 22, lon0: 0 });
    api.onState(function (s) { if (s.sat) pick(s.sat); if (s.run != null) tg.set(s.run); if (s.t != null) time.set(s.t * 60); });
    api.loop(function (dt) { if (run) step(dt); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, S = K.SATS[key], T = K.satT(S), t = time.value * 60, o = { T: T, inc: S.inc, lon0: 0 };
      var dt = T > 20000 ? 240 : 30, revs = t / T, s = K.sub(o, t);
      ctx.clearRect(0, 0, w, h);
      var M = fullMap(ctx, cv, C, null, V);
      M.track(trackPts(o, 0, t, dt), C.b + '88', 1.6);
      M.track(trackPts(o, Math.max(0, t - T), t, dt), C.b, 3);
      M.sat(s[0], s[1], S.h, function (x, y, behind) {
        if (key === 'geo') K.ring(ctx, x, y, 13, C.b, 2);
        K.dot(ctx, x, y, 10, C.you + '40'); K.dot(ctx, x, y, 5, behind ? C.you + '88' : C.you);
      });
      var tail = key === 'geo' ? 'הלוויין מסתובב יחד עם כדור הארץ, והעקבה כולה היא נקודה אחת'
        : key === 'gps' ? '<span class="c-b">העקבה</span> זזה <b>180°</b> בכל הקפה, ואחרי שתי הקפות היא נסגרת על עצמה'
        : '<span class="c-b">העקבה</span> זזה מערבה <b>' + K.fmt(K.ROT * T, 1) + '°</b> בכל הקפה';
      out.set('<b>' + S.name + '</b> · גובה <b>' + K.fmt(S.h) + ' ק"מ</b> · זמן מחזור <b>' + K.dur(T) + '</b> · עד עכשיו <b>' + K.fmt(revs, 1) + '</b> הקפות · ' + tail);
    });
  });

  /* =====================================================================================
     Glossary visual: each revolution crosses the equator west of the one before
     ===================================================================================== */
  Campus.gloss('g-shift', function (host, api) {
    var C = api.colors, cv = api.canvas(0.52), t = 0, T = K.period(H_ISS), o = { T: T, inc: INC_ISS, lon0: 60 }, shift = K.ROT * T;
    var REV = [trackPts(o, 0, T, 60), trackPts(o, T, 2 * T, 60), trackPts(o, 2 * T, 3 * T, 60)], V = window.ApolloView.add(api, cv, { lat0: 22, lon0: 38 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, phase = Math.floor(t / 1.3) % 4, n;
      ctx.clearRect(0, 0, w, h);
      var M = fullMap(ctx, cv, C, { plain: true }, V);
      for (n = 0; n < 3 && n <= phase; n++) M.track(REV[n], n === Math.min(phase, 2) ? C.b : C.b + '66', 2);
      for (n = 0; n < 2 && n < phase; n++) arrowPts(ctx, M.xy(0, 60 - shift * n), M.xy(0, 60 - shift * (n + 1)), 4, 5, C.text, 2.5);
      for (n = 0; n < 3 && n <= phase; n++) M.dot(0, 60 - shift * n, 4, C.text);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
