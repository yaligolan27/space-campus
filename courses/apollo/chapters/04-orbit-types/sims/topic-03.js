/* Chapter 4, topic 3: highly elliptical orbits (Molniya, Tundra, QZSS). */
(function () {
  'use strict';
  var K = window.ApolloCh4, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var A_MOL = Math.pow(K.MU * Math.pow(K.T_SID / 2 / TAU, 2), 1 / 3);   // km, semi-major axis for half a sidereal day (26,562)
  var T_MOL = K.T_SID / 2;                                              // s, 11 h 58 min
  var E_MOL = 0.737, I_MOL = 63.4;                                      // eccentricity and inclination (deg) of a Molniya orbit
  var SITE = { lat: 65, lon: 90 };                                      // deg, a station in the far north, under one of the apogees
  var EL_MIN = 40;                                                      // deg, "high in the sky" threshold used for the service bar

  function ellipsePoint(a, e, E) { return [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)]; }   // km, focus at the origin, perigee on +x

  /* =====================================================================================
     1. Dwell: on a stretched ellipse the satellite spends most of its time near apogee.
     ===================================================================================== */
  Campus.sim('t3-dwell', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), t = 0;
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0, max: 0.75, step: 0.001, value: 0, digits: 3 });
    var out = api.readout();
    api.note('בקנה מידה. זמן המחזור קבוע: 11 שעות ו-58 דקות. המרווח בין נקודה לנקודה הוא חצי שעה. המשולש הצהוב הוא השטח שהקו מכדור הארץ ללוויין כיסה בשעה האחרונה.');
    api.onState(function (s) { if (s.e != null) ecc.set(s.e); });
    /* the names of the two halves stand over the ring, so it begins 27 px from the top and ends 13 px over the foot */
    function dk() { return Math.min((cv.h - 40) / (2 * A_MOL), (cv.w - 108) / (2 * A_MOL)); }
    function mid() { return cv.h / 2 + 7; }
    var hand = api.grab(cv, [{ r: 20, at: function () { return [cv.w / 2 - A_MOL * ecc.value * dk(), mid()]; },
      set: function (x) { ecc.set(K.clamp(Math.round((cv.w / 2 - x) / (A_MOL * dk()) * 1000) / 1000, 0, 0.75)); } }], { hint: 'גררו את כדור הארץ הצידה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = ecc.value, a = A_MOL, k = dk(), cx = w / 2, cy = mid(), j, p, E;
      var fx = cx - a * e * k;                                                       // Earth's centre (the focus); perigee to the left, apogee to the right
      function S(q) { return [fx - q[0] * k, cy - q[1] * k]; }
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, cx, 6, cx, cy + a * k + 8, C.muted, 1, [4, 5]);
      ctx.save(); ctx.lineWidth = 2;
      [[C.a, -Math.PI / 2, Math.PI / 2], [C.b, Math.PI / 2, 3 * Math.PI / 2]].forEach(function (g) {
        ctx.strokeStyle = g[0] + 'aa'; ctx.beginPath();
        for (j = 0; j <= 60; j++) { p = S(ellipsePoint(a, e, g[1] + (g[2] - g[1]) * j / 60)); if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
        ctx.stroke();
      });
      ctx.restore();
      /* the area swept during the last hour (Kepler's second law) */
      var tm = t % T_MOL;
      ctx.save(); ctx.fillStyle = C.you + '33'; ctx.beginPath(); ctx.moveTo(fx, cy);
      for (j = 0; j <= 16; j++) { E = K.kepler(TAU * (tm - 3600 * (1 - j / 16)) / T_MOL, e); p = S(ellipsePoint(a, e, E)); ctx.lineTo(p[0], p[1]); }
      ctx.closePath(); ctx.fill(); ctx.restore();
      K.earthDisc(ctx, fx, cy, K.RE * k, C); hand.paint(ctx);
      var far = 0;
      for (j = 0; j < 24; j++) {
        E = K.kepler(TAU * (j + 0.5) / 24, e); p = S(ellipsePoint(a, e, E));
        var isFar = Math.cos(E) < -1e-9; if (isFar) far++;
        K.dot(ctx, p[0], p[1], 3.5, isFar ? C.b : C.a);
      }
      E = K.kepler(TAU * tm / T_MOL, e); p = S(ellipsePoint(a, e, E));
      K.sat(ctx, p[0], p[1], C);
      K.text(ctx, 'החצי הקרוב', cx - 10, 12, C.a, K.SMALL, 'right', true);
      K.text(ctx, 'החצי הרחוק', cx + 10, 12, C.b, K.SMALL, 'left', true);
      var rp = a * (1 - e), ra = a * (1 + e), frac = 0.5 + e / Math.PI;
      if (e > 0.05) {
        K.text(ctx, 'אפוגיאה', fx + ra * k + 8, cy - 10, C.b, K.SMALL, 'left', true);
        K.text(ctx, fmt(ra - K.RE), fx + ra * k + 8, cy + 9, C.b, K.NUMS, 'left');
        K.text(ctx, 'פריגיאה', fx - rp * k - 8, cy - 10, C.a, K.SMALL, 'right', true);
        K.text(ctx, fmt(rp - K.RE), fx - rp * k - 8, cy + 9, C.a, K.NUMS, 'right');
      }
      if (e < 0.0005) out.set('מסלול מעגלי בגובה <b>' + fmt(a - K.RE) + ' ק"מ</b>: הלוויין נע בקצב אחיד, <b>' + fmt(K.vcirc(a), 2) + ' ק"מ בשנייה</b>, ומבלה בדיוק חצי מהזמן בכל חצי של המסלול.');
      else out.set('פריגיאה בגובה <b>' + fmt(rp - K.RE) + ' ק"מ</b>, שם הלוויין נע ב-<b>' + fmt(K.vis(rp, a), 1) + ' ק"מ בשנייה</b>. אפוגיאה בגובה <b>' + fmt(ra - K.RE) + ' ק"מ</b>, שם הוא נע ב-<b>' + fmt(K.vis(ra, a), 1) + ' ק"מ בשנייה</b>. בחצי הרחוק הוא מבלה <b>' + fmt(frac * T_MOL / 3600, 1) + ' שעות</b> מתוך 12: <b>' + fmt(frac * 100) + '%</b> מהזמן.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt * T_MOL / 10; draw(); });
  });

  /* =====================================================================================
     2. The Molniya ground track, and how many satellites give continuous service to the north.
     ===================================================================================== */
  Campus.sim('t3-track', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0, cache = {}, trk = null;
    var COL = [C.b, C.a, C.c, C.e];
    var num = api.slider({ label: 'מספר לוויינים', min: 1, max: 4, step: 1, value: 1, digits: 0 });
    var out = api.readout();
    api.note('כל הלוויינים על אותה עקבה, במרווחי זמן שווים. הפס התחתון: השעות ביממה שבהן לוויין נראה מהתחנה גבוה מ-40° מעל האופק. שנייה בהדגמה היא שעה וחצי. נדידת המסלול לא מוצגת. ב-3D הלוויינים מצוירים בגובה שלהם (מוקטן): גבוה ליד האפוגיאה, נמוך ליד הפריגיאה.');
    var V = window.ApolloView.add(api, cv, { lat0: 45, lon0: 60 });
    api.onState(function (s) { if (s.n != null) num.set(s.n); });
    var ORB = { a: A_MOL, e: E_MOL, inc: I_MOL, node: 0, argp: 270, M0: 180 };          // apogee over 90 E at t = 0, and over 90 W half a day later
    function elevOf(p) { return K.elev(p[2] - K.RE, K.central(p[0], p[1], SITE.lat, SITE.lon)); }
    function compute(N) {
      if (cache[N]) return cache[N];
      var bar = [], hours = 0, k, j, who;
      for (k = 0; k < 288; k++) {
        who = -1;
        for (j = 0; j < N && who < 0; j++) if (elevOf(K.sub(ORB, k * K.T_SID / 288 - j * K.T_SID / N)) >= EL_MIN) who = j;
        bar.push(who); if (who >= 0) hours += 1 / 12;
      }
      cache[N] = { bar: bar, hours: hours }; return cache[N];
    }
    function draw() {
      /* a low place (a phone): the map stands at the right, and the 2D/3D switch beside it and not on one of the two loops */
      var ctx = cv.ctx, w = cv.w, h = cv.h, N = num.value, c = compute(N), side = cv.low ? 90 * cv.z : 0, mw = Math.min(side ? w - side - 4 : w, (h - 46) * 2), mh = mw / 2, x0 = side ? w - mw - 4 : (w - mw) / 2, j, k, p;
      if (!trk) trk = K.track(ORB, 0, K.T_SID, 480);
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, x0, 0, mw, mh, C), td = t % K.T_SID;
      M.track(trk, C.text + '66', 1.5);
      for (k = 0; k < 48; k++) { p = trk[k * 10]; M.dot(p[0], p[1], 2, C.text + 'aa'); }
      var st = M.xy(SITE.lat, SITE.lon);
      for (j = 0; j < N; j++) {
        p = K.sub(ORB, td - j * K.T_SID / N);
        (function (col, up) {
          M.sat(p[0], p[1], p[2] - K.RE, function (px, py, behind) {
            if (up && st.vis) K.line(ctx, st.x, st.y, px, py, col, 2);
            K.sat(ctx, px, py, C, behind ? col + '88' : col, up ? 6 : 4);
          });
        })(COL[j], elevOf(p) >= EL_MIN);
      }
      if (st.vis) {
        K.dot(ctx, st.x, st.y, 5, C.you);
        var tight = st.x > w - 150;                      // a narrow map: no room to the right of the station, so the name goes to its left
        K.tag(ctx, 'התחנה, 65° צפון', tight ? st.x - 12 : st.x + 22, Math.max(12, st.y - 16), C.you, K.SMALL, tight ? 'right' : 'left', true);
      }
      /* 24-hour service bar */
      var by = mh + 16, bh = 14, bw = mw - 20, bx = x0 + 10;
      ctx.save(); ctx.fillStyle = C.d + '99'; ctx.fillRect(bx, by, bw, bh);
      for (k = 0; k < 288; k++) if (c.bar[k] >= 0) { ctx.fillStyle = COL[c.bar[k]]; ctx.fillRect(bx + bw * k / 288, by, bw / 288 + 0.6, bh); }
      ctx.restore();
      for (k = 0; k <= 24; k += 6) K.text(ctx, k + '', bx + bw * k / 24, by + bh + 10, C.muted, K.NUMS);
      K.text(ctx, 'שעות', bx + bw * 0.125, by + bh + 10, C.muted, K.SMALL, 'center', true);
      var tx = bx + bw * td / K.T_SID; K.line(ctx, tx, by - 4, tx, by + bh + 4, C.text, 2);
      out.set((N === 1 ? 'לוויין אחד' : '<b>' + N + ' לוויינים</b>') + ' על אותה עקבה: התחנה רואה לוויין גבוה מ-40° מעל האופק במשך <b>' + fmt(c.hours, 1) + ' שעות</b> ביממה' +
        (c.hours > 23.95 ? '. הכיסוי רציף: כשלוויין אחד יורד, הבא אחריו כבר גבוה בשמיים.' : ', ובשאר הזמן (הקטעים הוורודים בפס) אין לה לוויין גבוה.'));
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt * 5400; draw(); });
  });

  /* =====================================================================================
     3. Why 63.4 degrees: at any other inclination the apogee wanders away from the north.
     ===================================================================================== */
  Campus.sim('t3-critical', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), yr, hold, SPAN = 6;
    var inc = api.slider({ label: 'נטייה', min: 40, max: 90, step: 0.1, value: 50, unit: '°', digits: 1, onInput: again });
    function again() { yr = Campus.still && Campus.still() ? 1 : 0; hold = 0; }                 // where nothing moves by itself: after one year
    again();
    var out = api.readout();
    api.note('מבט ניצב על מישור המסלול, בקנה מידה. צורת האליפסה קבועה (מסלול מולניה), ורק הנטייה משתנה. שנייה בהדגמה היא חצי שנה. מוצגת רק ההשפעה של הפחיסות של כדור הארץ.');
    api.onState(function (s) { if (s.inc != null) inc.set(s.inc); });
    function ell(ctx, cx, cy, k, rot, color, wd, dash) {
      var j, q, c = Math.cos(rot), s = Math.sin(rot);
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = wd; if (dash) ctx.setLineDash(dash); ctx.beginPath();
      for (j = 0; j <= 90; j++) {
        q = ellipsePoint(A_MOL, E_MOL, TAU * j / 90);                                  // perigee on +x before rotation
        var X = -(q[0] * c - q[1] * s), Y = -(q[0] * s + q[1] * c);                    // flip: apogee along the direction 'rot'
        if (j) ctx.lineTo(cx + X * k, cy - Y * k); else ctx.moveTo(cx + X * k, cy - Y * k);
      }
      ctx.closePath(); ctx.stroke(); ctx.restore();
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, i = inc.value, rate = K.apsRate(A_MOL, E_MOL, i), ra = A_MOL * (1 + E_MOL);
      var k = (Math.min(w, h) / 2 - 14) / ra, cx = w / 2, cy = h / 2, dl = rate * 365.25 * yr, ang = (90 + dl) * D2R;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a + '0d'; ctx.fillRect(0, 0, w, cy); ctx.restore();
      K.line(ctx, 8, cy, w - 8, cy, C.muted, 1, [4, 5]);
      /* the names of the two halves stand on the side where the apogee is not */
      var over = K.clamp((Math.cos(ang) - 0.2) / 0.3, 0, 1);
      [[w - 12, 'right', 1 - over], [12, 'left', over]].forEach(function (q) {
        if (!q[2]) return; ctx.save(); ctx.globalAlpha = q[2];
        K.text(ctx, 'מצפון לקו המשווה', q[0], cy - 12, C.muted, K.SMALL, q[1], true); K.text(ctx, 'מדרום לקו המשווה', q[0], cy + 13, C.muted, K.SMALL, q[1], true); ctx.restore();
      });
      ell(ctx, cx, cy, k, Math.PI / 2, C.muted, 1, [3, 5]);
      ell(ctx, cx, cy, k, ang, C.b, 2.5);
      K.earthDisc(ctx, cx, cy, K.RE * k, C, { lat0: 0, lon0: 30 });
      var ax = cx + ra * k * Math.cos(ang), ay = cy - ra * k * Math.sin(ang), lat = Math.asin(Math.sin(i * D2R) * Math.sin(ang)) * R2D;
      K.sat(ctx, ax, ay, C, C.b, 5);
      K.tag(ctx, 'אפוגיאה: ' + fmt(Math.abs(lat)) + '° ' + (lat >= 0 ? 'צפון' : 'דרום'), ax + (Math.cos(ang) > 0.3 ? -14 : 14), ay + (Math.sin(ang) > 0 ? 20 : -20), C.b, K.SMALL, Math.cos(ang) > 0.3 ? 'right' : 'left', true);
      K.text(ctx, yr === 1 ? 'אחרי שנה' : 'אחרי ' + fmt(yr, 1) + ' שנים', 14, 18, C.text, K.LABEL, 'left', true);
      var perYear = rate * 365.25, lat1 = Math.asin(Math.sin(i * D2R) * Math.cos(perYear * D2R)) * R2D;
      if (Math.abs(rate) < 0.002) out.set('בנטייה של <b>' + fmt(i, 1) + '°</b> האליפסה לא מסתובבת בתוך המישור: האפוגיאה נשארת מעל קו רוחב <b>' + fmt(i, 1) + '° צפון</b>, שנה אחרי שנה. זו הנטייה הקריטית.');
      else out.set('בנטייה של <b>' + fmt(i, 1) + '°</b> האליפסה מסתובבת בתוך המישור <b>' + fmt(Math.abs(rate), 3) + '°</b> ביום, ' + (rate > 0 ? 'בכיוון התנועה של הלוויין' : 'נגד כיוון התנועה של הלוויין') + ': <b>' + fmt(Math.abs(perYear)) + '°</b> בשנה. אחרי שנה אחת האפוגיאה כבר מעל קו רוחב <b>' + fmt(Math.abs(lat1)) + '° ' + (lat1 >= 0 ? 'צפון' : 'דרום') + '</b>, במקום ' + fmt(i, 1) + '° צפון.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      if (yr >= SPAN) { hold += dt; if (hold > 1.5) { yr = 0; hold = 0; } } else yr = Math.min(SPAN, yr + dt * 0.5);
      draw();
    });
  });

  /* =====================================================================================
     4. The one-day cousins, Tundra and QZSS: the figure-of-eight simulation of topic 2 with two presets.
     ===================================================================================== */
  var TUNDRA = { label: 'טונדרה', inc: 63.4, ecc: 0.27, lon: -96, mark: { name: 'שיקגו', lat: 41.9, lon: -87.6 } };   // deg; Sirius-like orbit over North America
  var QZSS = { label: 'QZSS', inc: 43, ecc: 0.075, lon: 135, mark: { name: 'טוקיו', lat: 35.7, lon: 139.7 } };        // deg; approximate values
  Campus.sim('t3-family', K.fig8({ inc: TUNDRA.inc, ecc: TUNDRA.ecc, lon: TUNDRA.lon, mark: TUNDRA.mark, presets: [TUNDRA, QZSS] }));

  /* ---- glossary visuals ---- */
  Campus.gloss('g-heo', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, e = 0.7, a = A_MOL, k = Math.min((w - 24) / (2 * a), (h - 16) / (2 * a * Math.sqrt(1 - e * e))), cx = w / 2, cy = h / 2, fx = cx - a * e * k, j, p, E;
      function S(q) { return [fx - q[0] * k, cy - q[1] * k]; }
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.strokeStyle = C.e + 'aa'; ctx.lineWidth = 2; ctx.beginPath();
      for (j = 0; j <= 80; j++) { p = S(ellipsePoint(a, e, TAU * j / 80)); if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
      ctx.stroke(); ctx.restore();
      K.earthDisc(ctx, fx, cy, K.RE * k, C);
      for (j = 0; j < 24; j++) { E = K.kepler(TAU * (j + 0.5) / 24, e); p = S(ellipsePoint(a, e, E)); K.dot(ctx, p[0], p[1], 2.5, Math.cos(E) < 0 ? C.b : C.a); }
      E = K.kepler(TAU * (t / 8), e); p = S(ellipsePoint(a, e, E)); K.sat(ctx, p[0], p[1], C, null, 4);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-molniya', function (host, api) {
    var C = api.colors, cv = api.canvas(0.9), t = 0, ring = null, mix = 0, rot = api.orbit(cv, { min: -102, max: 78 });
    function at(nu) {
      var r = A_MOL * (1 - E_MOL * E_MOL) / (1 + E_MOL * Math.cos(nu)), u = 270 * D2R + nu, i = I_MOL * D2R;
      return [Math.asin(Math.sin(i) * Math.sin(u)) * R2D, 20 + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) * R2D, r / K.RE];
    }
    function draw() {
      mix += ((rot.touched ? 1 : 0) - mix) * 0.15;                    // once turned by hand, glide the Earth to the middle so the orbit stays in view
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = Math.min(w, h) * (0.085 - 0.02 * mix), cx = w * 0.5, cy = h * (0.8 - 0.3 * mix), j;
      if (!ring) { ring = []; for (j = 0; j <= 120; j++) ring.push(at(TAU * j / 120)); }
      ctx.clearRect(0, 0, w, h);
      var G = K.globe(ctx, cx, cy, R, C, { lat0: 12 + rot.pitch, lon0: -t * 8 - rot.yaw }, { faint: true }), GI = K.globe(ctx, cx, cy, R, C, { lat0: 12 + rot.pitch, lon0: -rot.yaw }, { bare: true });
      GI.path(ring, C.b, 2, { vary: true, back: C.b + '55' });
      var E = K.kepler(TAU * t / 9, E_MOL), nu = 2 * Math.atan2(Math.sqrt(1 + E_MOL) * Math.sin(E / 2), Math.sqrt(1 - E_MOL) * Math.cos(E / 2)), q = at(nu), p = GI.P(q[0], q[1], q[2]);
      if (!p.hid) K.sat(ctx, p.x, p.y, C, null, 4);
      K.text(ctx, '63.4°', w - 10, 14, C.b, K.NUMS, 'right');
      void G;
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
