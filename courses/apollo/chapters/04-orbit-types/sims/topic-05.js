/* Chapter 4, topic 5: repeating ("locked") ground tracks and frozen orbits. */
(function () {
  'use strict';
  var K = window.ApolloCh4, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var EQ_KM = TAU * K.RE_EQ;               // km, length of the equator (40,075)
  var MAX_DAYS = 16;                       // days, longest repeat cycle the simulations look for
  var LOCK_TOL = 1.5;                      // km, a track that returns closer than this counts as locked
  var Q_FAMILY = 14.3;                     // revolutions per day of the orbit family used in t5-grid (about 786 km)
  var H_FROZEN = 786, I_FROZEN = 98.6;     // km, deg: the orbit of t5-frozen
  var E_FROZEN = 0.00115;                  // frozen eccentricity of that orbit (perigee over the northernmost point)
  var SITE_LAT = 32;                       // deg, latitude at which t5-frozen reports the altitude

  /* A circular sun-synchronous orbit at altitude h (km above the equatorial radius). Q = revolutions per solar day:
     the plane follows the Sun, so Earth turns once under it in exactly one solar day. */
  function sso(h) {
    var a = K.RE_EQ + h, inc = K.ssoInc(h), Tn = K.nodalPeriod(a, inc);
    return { a: a, inc: inc, Tn: Tn, Q: K.T_SOL / Tn };
  }
  function lockAlt(target, h0) {                                                         // altitude at which Q equals target, by bisection around h0
    var lo = h0 - 80, hi = h0 + 80, k, m;
    for (k = 0; k < 48; k++) { m = (lo + hi) / 2; if (sso(m).Q > target) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  /* Where the track falls on each day, relative to the first track: revolution count n and miss distance at the equator (km, positive = east). */
  function returns(Q) {
    var out = [], d, n;
    for (d = 1; d <= MAX_DAYS; d++) { n = Math.round(Q * d); out.push({ d: d, n: n, miss: (d - n / Q) * EQ_KM }); }
    return out;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  /* =====================================================================================
     1. A locked orbit: after a whole number of days and revolutions the track falls on itself.
     ===================================================================================== */
  Campus.sim('t5-repeat', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.635), cache = null, key = -1, t = 0;
    var alt = api.slider({ label: 'גובה', min: 540, max: 900, step: 0.01, value: 770, unit: 'ק"מ', digits: 1 });
    api.button('כוונון עדין לנעילה', function () {
      var Q = sso(alt.value).Q, best = null, d, r, h;
      for (d = 1; d <= MAX_DAYS; d++) { r = Math.round(Q * d); if (gcd(r, d) > 1) continue; h = lockAlt(r / d, alt.value); if (best === null || Math.abs(h - alt.value) < Math.abs(best - alt.value)) best = h; }
      if (best !== null) alt.set(Math.round(best * 100) / 100);
    });
    var out = api.readout();
    api.note('מסלול הליוסינכרוני מעגלי; הנטייה מותאמת לגובה. במפה: העקבות של היממה הראשונה ושל היממה השנייה. בסרגל: איפה חוצה הלוויין את קו המשווה בכל יום, ביחס לעקבה הראשונה. מודל מסדר ראשון: במציאות גובה הנעילה שונה בכמה קילומטרים.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); });
    var V = window.ApolloView.add(api, cv, { lat0: 25, lon0: 20 });
    function compute() {
      if (key === alt.value) return cache; key = alt.value;
      var S = sso(alt.value), aEff = Math.pow(K.MU * Math.pow(S.Tn / TAU, 2), 1 / 3);   // semi-major axis whose Kepler period equals the nodal period
      var o = { a: aEff, e: 0, inc: S.inc, node: 20, M0: 0, rot: 360 / K.T_SOL }, day = Math.round(S.Q) * S.Tn;
      var ret = returns(S.Q), lock = null, near = ret[0], k;
      for (k = 0; k < ret.length; k++) { if (!lock && Math.abs(ret[k].miss) < LOCK_TOL) lock = ret[k]; if (Math.abs(ret[k].miss) < Math.abs(near.miss)) near = ret[k]; }
      cache = { S: S, o: o, d1: K.track(o, 0, day, Math.round(S.Q) * 40), d2: K.track(o, day, 2 * day, Math.round(S.Q) * 40), first: K.track(o, 0, S.Tn, 60), ret: ret, lock: lock, near: near };
      return cache;
    }
    function draw() {
      /* in a low place the map stands under the 2D/3D switch, and the ruler beside it */
      var ctx = cv.ctx, w = cv.w, h = cv.h, low = cv.low, slim = low || w < 520, c = compute(), mw = low ? w * 0.47 : Math.min(w, (h - (slim ? 130 : 92)) * 2), mh = mw / 2, x0 = low ? 4 : (w - mw) / 2, k, r, p,
        my = low ? V.is3d ? 58 : 72 : 0, ly = low ? h - 14 : mh + 13;
      var LEG = [[C.you, 'ההקפה הראשונה'], [C.a, 'יום 1'], [C.c, 'יום 2']];
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, x0, my, mw, low && V.is3d ? h - 86 : mh, C, { dim: true });
      M.track(c.d2, C.c + '77', 1); M.track(c.d1, C.a + 'bb', 1.2); M.track(c.first, C.you, 2.5);
      p = K.sub(c.o, (t % 1) * c.S.Tn); M.sat(p[0], p[1], alt.value, function (x, y, behind) { K.sat(ctx, x, y, C, behind ? C.you + '88' : C.you, 4); });
      if (slim) {                                                                          // a narrow screen: the legend goes under the map, in one row
        var lx = x0 + mw - 2;
        LEG.forEach(function (q) {
          ctx.save(); ctx.fillStyle = q[0]; ctx.fillRect(lx - 10, ly - 5, 10, 10); ctx.font = K.SMALL; var tw = ctx.measureText(q[1]).width; ctx.restore();
          K.text(ctx, q[1], lx - 15, ly, C.muted, K.SMALL, 'right', true); lx -= tw + 30;
        });
      } else {
        if (!V.is3d) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(x0 + mw - 132, mh - 64, 128, 60); ctx.restore(); }      // it stands on the map. The globe leaves the corner free
        K.legend(ctx, LEG, x0 + mw - 10, mh - 52, C, K.SMALL);
      }
      /* the ruler: daily returns relative to the first track */
      var by = low ? h * 0.52 : mh + (slim ? 82 : 44), bx = low ? x0 + mw + 28 : x0 + 30, bw = low ? w - bx - 16 : mw - 60, HALF = 1500, last = c.lock ? c.lock.d : MAX_DAYS, LEVELS = slim ? 3 : 2;
      function X(km) { return bx + bw / 2 + km / HALF * bw / 2; }
      K.line(ctx, bx, by, bx + bw, by, C.line, 1.5);
      for (k = -1500; k <= 1500; k += 500) { K.line(ctx, X(k), by, X(k), by + 5, C.muted, 1); if (!slim || k % 1000 === 0) K.text(ctx, (k > 0 ? '+' : '') + fmt(k), X(k), by + 16, C.muted, K.NUMS); }
      K.text(ctx, slim ? 'כל קו הוא יום. המרחק מהעקבה הראשונה, בק"מ' : 'כל קו הוא יום. המרחק מהעקבה הראשונה לאורך קו המשווה, בק"מ', bx + bw / 2, by + 34, C.muted, K.SMALL, 'center', true);
      K.line(ctx, X(0), by - 30, X(0), by + 5, C.you, 2.5);
      var shown = c.ret.slice(0, last).filter(function (q) { return Math.abs(q.miss) <= HALF; }).sort(function (q1, q2) { return q1.miss - q2.miss; });
      /* Neighbours on the ruler have their numbers at different heights. Where many days stand together the first ones keep their numbers, and the others only their line */
      var order = shown.map(function (q) { return q.d; }), seats = [];
      function seat(n, x, y) {
        var half = n.length * 3.7 + 2; if (seats.some(function (s) { return Math.abs(s[0] - x) < s[2] + half && Math.abs(s[1] - y) < 12; })) return false;
        return seats.push([x, y, half]);
      }
      shown.sort(function (q1, q2) { return c.lock && q1.d === c.lock.d ? -1 : c.lock && q2.d === c.lock.d ? 1 : q1.d - q2.d; }).forEach(function (q) {
        var isLock = c.lock && q.d === c.lock.d, col = isLock ? C.c : C.a, x = X(q.miss), lev = order.indexOf(q.d) % LEVELS, i;
        K.line(ctx, x, by - (isLock ? 30 : 8), x, by, col, isLock ? 3 : 2);
        if (isLock) { seat(q.d + '', x + 9, by - (slim ? 50 : 36)); K.text(ctx, q.d + '', x + 9, by - (slim ? 50 : 36), col, K.NUMS); return; }
        for (i = 0; i < LEVELS && !seat(q.d + '', x, by - 16 - lev * 13); i++) lev = (lev + 1) % LEVELS;
        if (i === LEVELS) return;
        if (lev) K.line(ctx, x, by - 9 - lev * 13, x, by - 8, col + '55', 1);
        K.text(ctx, q.d + '', x, by - 16 - lev * 13, col, K.NUMS);
      });
      var head = 'בגובה <b>' + fmt(alt.value, 1) + ' ק"מ</b> (נטייה ' + fmt(c.S.inc, 2) + '°) הלוויין משלים <b>' + fmt(c.S.Q, 3) + ' הקפות</b> ביממה. ';
      if (c.lock) out.set(head + 'אחרי <b>' + (c.lock.d === 1 ? 'יממה אחת' : c.lock.d + ' ימים') + '</b> ו-<b>' + c.lock.n + ' הקפות</b> העקבה חוזרת בדיוק על עצמה: המסלול <b>נעול</b>. המרווח בין עקבות סמוכות בקו המשווה: <b>' + fmt(EQ_KM / c.lock.n) + ' ק"מ</b>.');
      else out.set(head + 'ב-' + MAX_DAYS + ' הימים הראשונים העקבה לא חוזרת על עצמה. הכי קרוב: אחרי <b>' + (c.near.d === 1 ? 'יממה אחת' : c.near.d + ' ימים') + '</b> היא מחטיאה את העקבה הראשונה ב-<b>' + fmt(Math.abs(c.near.miss)) + ' ק"מ</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt / 6; draw(); });
  });

  /* =====================================================================================
     2. The grid of tracks along the equator: a short cycle leaves holes between the swaths.
     ===================================================================================== */
  function familyRevs(d) {                                                               // whole revolutions in a d-day cycle of the family, coprime with d
    var r = Math.round(Q_FAMILY * d), k;
    for (k = 0; k < 6; k++) { if (gcd(r + k, d) === 1) return r + k; if (gcd(r - k, d) === 1) return r - k; }
    return r;
  }
  Campus.sim('t5-grid', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.62 : 0.42);
    var days = api.slider({ label: 'ימים במחזור', min: 1, max: MAX_DAYS, step: 1, value: 3, digits: 0 });
    var sw = K.altSlider(api, { min: 10, max: 3000, value: 290, label: 'רוחב פס' });
    var out = api.readout();
    api.note('קטע של קו המשווה, בין שתי עקבות של אותה יממה, במבט מלמעלה. מסלולים הליוסינכרוניים בגובה של כ-700 עד 900 ק"מ. בקווי רוחב גבוהים העקבות מתקרבות זו לזו, והחורים קטנים.');
    api.onState(function (s) { if (s.days != null) days.set(s.days); if (s.swath != null) sw.set(s.swath); });
    function gx() { var D = days.value, sp = EQ_KM / familyRevs(D); return { span: sp * D, x0: 24, pw: cv.w - 48, y: (44 + cv.h - 50) / 2 }; }
    var hand = api.grab(cv, [{ color: C.c, at: function () { var g = gx(); return [g.x0 + sw.h / 2 / g.span * g.pw, g.y]; },
      set: function (x) { var g = gx(), v = K.clamp(2 * (x - g.x0) / g.pw * g.span, 10, 3000); sw.set(v < 100 ? Math.round(v) : Math.round(v / 5) * 5); } }],
      { hint: 'גררו את קצה הפס כדי לשנות את הרוחב שלו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, D = days.value, R = familyRevs(D), sp = EQ_KM / R, W = sw.h, span = sp * D, x0 = 24, pw = w - 48, y0 = 44, y1 = h - 50, n, j, x;
      function X(km) { return x0 + km / span * pw; }
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = W < sp ? C.d + '66' : C.c + '14'; ctx.fillRect(x0, y0, pw, y1 - y0); ctx.restore();
      var dayAt = [];
      for (n = 0; n < R; n++) { j = (n * D) % R; if (j < D) dayAt[j] = Math.floor(n * D / R) + 1; }
      dayAt[D] = 1;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, pw, y1 - y0); ctx.clip();
      for (j = 0; j <= D; j++) { ctx.fillStyle = W < sp ? '#1f5a48' : C.c + '3c'; ctx.fillRect(X(j * sp - W / 2), y0, X(W) - X(0), y1 - y0); }
      ctx.restore();
      for (j = 0; j <= D; j++) {
        x = X(j * sp);
        K.line(ctx, x, y0, x, y1, dayAt[j] === 1 ? C.you : C.text + 'cc', dayAt[j] === 1 ? 2.5 : 1.5);
        if (D <= 16) K.text(ctx, dayAt[j] + '', x, y0 - 12, dayAt[j] === 1 ? C.you : C.text, K.NUMS);
      }
      K.text(ctx, 'היום במחזור שבו נטוסה כל עקבה', w / 2, 9, C.muted, K.SMALL, 'center', true);
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(x0 + 0.5, y0 + 0.5, pw, y1 - y0); ctx.restore(); hand.paint(ctx, C.c);
      K.line(ctx, x0, y1 + 12, x0 + pw, y1 + 12, C.muted, 1); K.line(ctx, x0, y1 + 8, x0, y1 + 16, C.muted, 1); K.line(ctx, x0 + pw, y1 + 8, x0 + pw, y1 + 16, C.muted, 1);
      K.tag(ctx, fmt(span) + ' ק"מ לאורך קו המשווה', w / 2, y1 + 13, C.muted, K.SMALL, 'center', true);
      /* what the colours say, in one row under the strip: on the colours themselves the words are hard to read */
      x = x0 + pw;
      (W < sp ? [['#2f8a6c', 'פס הצילום'], [C.d + 'aa', 'לא מצולם']] : [[C.c + 'aa', 'פס הצילום']]).forEach(function (q) {
        ctx.save(); ctx.fillStyle = q[0]; ctx.fillRect(x - 10, h - 17, 10, 10); ctx.font = K.SMALL; var tw = ctx.measureText(q[1]).width; ctx.restore();
        K.text(ctx, q[1], x - 15, h - 12, C.muted, K.SMALL, 'right', true); x -= tw + 30;
      });
      var head = 'מחזור של <b>' + (D === 1 ? 'יממה אחת' : D + ' ימים') + '</b>, <b>' + R + ' הקפות</b>: עקבות סמוכות רחוקות <b>' + fmt(sp) + ' ק"מ</b> זו מזו בקו המשווה. פס צילום ברוחב <b>' + fmt(W) + ' ק"מ</b> ';
      if (W >= sp) out.set(head + 'מכסה את <b>כל</b> קו המשווה, עם חפיפה של ' + fmt(W - sp) + ' ק"מ בין פסים סמוכים. כל מקום מצולם לפחות פעם ב-' + (D === 1 ? 'יממה' : D + ' ימים') + '.');
      else out.set(head + 'מכסה רק <b>' + fmt(W / sp * 100) + '%</b> ממנו. בין הפסים נשארים חורים של <b>' + fmt(sp - W) + ' ק"מ</b>, שהלוויין לא יצלם לעולם במבט ישר מלמעלה.');
    });
  });

  /* =====================================================================================
     3. A frozen orbit: the altitude over a given latitude stops wandering.
     ===================================================================================== */
  Campus.sim('t5-frozen', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.2 : 0.5), t = 0, SPAN = 240;                         // days shown on the time axis
    var A = K.RE_EQ + H_FROZEN, RATE = Math.abs(K.apsRate(A, 0, I_FROZEN)), CYCLE = 360 / RATE;   // deg/day, days
    var U = Math.asin(Math.sin(SITE_LAT * D2R) / Math.sin(I_FROZEN * D2R));              // rad, argument of latitude over the site (northbound pass)
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0, max: 0.004, step: 0.00005, value: 0.003, digits: 4 });
    api.button('הקפיאו את המסלול', function () { ecc.set(E_FROZEN); });
    var out = api.readout();
    api.note('גובה ממוצע של 786 ק"מ. ביום 0 הפריגיאה נמצאת בנקודה הצפונית ביותר של המסלול. הגובה נמדד מעל כדור מושלם; הפחיסות של כדור הארץ מוסיפה שינוי קבוע עם קו הרוחב. תנועת הפריגיאה מקורבת לסיבוב אחיד סביב נקודת הקיפאון.');
    api.onState(function (s) { if (s.e0 != null) ecc.set(s.e0); });
    function vec(day) { var d = ecc.value - E_FROZEN, th = RATE * day * D2R; return [d * Math.sin(th), E_FROZEN + d * Math.cos(th)]; }   // (e cos w, e sin w)
    function altAt(day) { var v = vec(day); return H_FROZEN - A * (v[0] * Math.cos(U) + v[1] * Math.sin(U)); }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, stack = w < 520, gw = stack ? w : w * 0.66, x0 = stack ? 44 : 52, x1 = gw - 10, y0 = 22, y1 = stack ? Math.round(h * 0.5) : h - 36, k, v, day = t % SPAN, YH = 34;
      var bx0 = stack ? 0 : gw, by0 = stack ? y1 + 50 : y0, by1 = stack ? h - 6 : y1;   // the box of the eccentricity plot: beside the graph, or under it on a narrow screen   // km, half-range of the altitude axis
      function X(d) { return x0 + d / SPAN * (x1 - x0); } function Y(a) { return (y0 + y1) / 2 - (a - H_FROZEN) / YH * (y1 - y0) / 2; }
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, y1 - y0); ctx.restore();
      for (k = -30; k <= 30; k += 15) { K.line(ctx, x0, Y(H_FROZEN + k), x1, Y(H_FROZEN + k), 'rgba(255,255,255,0.07)', 1); K.text(ctx, fmt(H_FROZEN + k), x0 - 6, Y(H_FROZEN + k), C.muted, K.NUMS, 'right'); }
      for (k = 0; k <= SPAN; k += 60) { K.line(ctx, X(k), y1, X(k), y1 + 4, C.muted, 1); K.text(ctx, k + '', X(k), y1 + 14, C.muted, K.NUMS); }
      K.text(ctx, 'ימים', (x0 + x1) / 2 + 28, y1 + 28, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'הגובה מעל קו רוחב ' + SITE_LAT + '° צפון, בק"מ', x1 - 6, y0 + 12, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.beginPath();
      for (k = 0; k <= SPAN; k += 2) { if (k) ctx.lineTo(X(k), Y(altAt(k))); else ctx.moveTo(X(k), Y(altAt(k))); }
      ctx.stroke(); ctx.restore();
      K.line(ctx, X(day), y0, X(day), y1, C.text + '55', 1, [2, 4]); K.dot(ctx, X(day), Y(altAt(day)), 5, C.you);
      /* the eccentricity vector: a circle around the frozen point */
      var px = (bx0 + w) / 2, py = (by0 + by1) / 2 + 6, sc = Math.min((w - bx0) / 2 - 18, (by1 - by0) / 2 - 16) / 0.0042, d = Math.abs(ecc.value - E_FROZEN);
      K.line(ctx, px - 0.0042 * sc, py, px + 0.0042 * sc, py, C.line, 1); K.line(ctx, px, py - 0.0042 * sc, px, py + 0.0042 * sc, C.line, 1);
      if (d * sc > 1.5) K.ring(ctx, px, py - E_FROZEN * sc, d * sc, C.b + 'aa', 1.5, [3, 4]);
      K.ring(ctx, px, py - E_FROZEN * sc, 5, C.c, 2);
      v = vec(day); K.line(ctx, px, py, px + v[0] * sc, py - v[1] * sc, C.you, 2); K.dot(ctx, px + v[0] * sc, py - v[1] * sc, 4.5, C.you);
      K.text(ctx, 'כיוון הפריגיאה', px, by0 + 2, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'צפון', px + 6, py - 0.0042 * sc + 8, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'נקודת הקיפאון', px - 10, py - E_FROZEN * sc, C.c, K.SMALL, 'right', true);
      var lo = H_FROZEN - A * E_FROZEN * Math.sin(U) - A * d, hi = lo + 2 * A * d;
      if (d < 0.00003) out.set('אקסצנטריות של <b>' + fmt(ecc.value, 5) + '</b>, והפריגיאה מעל הנקודה הצפונית של המסלול: הפריגיאה לא נודדת. הלוויין עובר מעל קו רוחב ' + SITE_LAT + '° צפון תמיד בגובה <b>' + fmt(lo, 1) + ' ק"מ</b>. זה <b>מסלול קפוא</b>.');
      else out.set('אקסצנטריות התחלתית של <b>' + fmt(ecc.value, 5) + '</b>: הפריגיאה נודדת סביב המסלול, סיבוב שלם ב-<b>' + fmt(CYCLE) + ' ימים</b>. הגובה מעל קו רוחב ' + SITE_LAT + '° צפון נע בין <b>' + fmt(lo, 1) + '</b> ל-<b>' + fmt(hi, 1) + ' ק"מ</b>: הפרש של <b>' + fmt(hi - lo, 1) + ' ק"מ</b> בין תמונה לתמונה של אותו מקום.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt * 12; draw(); });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-repeat', function (host, api) {
    var C = api.colors, cv = api.canvas(0.56), t = 0, trk = null, o = null, V = window.ApolloView.add(api, cv, { lat0: 25, lon0: 20 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, mw = Math.min(w, h * 2), mh = mw / 2, x0 = (w - mw) / 2, y0 = (h - mh) / 2, p;
      if (!trk) {
        var S = sso(lockAlt(15, 561)), aEff = Math.pow(K.MU * Math.pow(S.Tn / TAU, 2), 1 / 3);
        o = { a: aEff, e: 0, inc: S.inc, node: 20, M0: 0, rot: 360 / K.T_SOL, T: S.Tn }; trk = K.track(o, 0, K.T_SOL, 600);
      }
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, x0, y0, mw, mh, C, { plain: true, dim: true });
      M.track(trk, C.b + 'cc', 1.2);
      p = K.sub(o, (t * 900) % K.T_SOL); M.sat(p[0], p[1], 561, function (x, y, behind) { K.sat(ctx, x, y, C, behind ? C.you + '88' : C.you, 3.5); });
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-frozen', function (host, api) {
    var C = api.colors, cv = api.canvas(0.9), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.26, a = R * 1.38, e = 0.16, j, E, x, y;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, R, C);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath();
      for (j = 0; j <= 80; j++) { E = TAU * j / 80; x = cx + a * Math.sqrt(1 - e * e) * Math.sin(E); y = cy - a * (Math.cos(E) - e); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore();
      K.ring(ctx, cx, cy, a, C.muted + '88', 1, [3, 5]);
      E = K.kepler(t * 0.8, e); K.sat(ctx, cx + a * Math.sqrt(1 - e * e) * Math.sin(E), cy - a * (Math.cos(E) - e), C, C.you, 4);
      K.dot(ctx, cx, cy - a * (1 - e), 3.5, C.c);
      K.text(ctx, 'פריגיאה', cx + 10, cy - a * (1 - e) - 10, C.c, K.SMALL, 'left', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
