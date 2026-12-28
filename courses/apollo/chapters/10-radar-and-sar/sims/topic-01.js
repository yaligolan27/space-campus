/* Chapter 10, topic 1: the radar principle. Echo and range from time, directivity and lobes, scanning. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH10, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var R_MAX = 150;               // km, the farthest target in t1-echo
  var SLOW = 2500;               // t1-echo plays this many times slower than real life: 1 microsecond of flight = 2.5 ms on screen
  var SCAN_PERIOD = 4.8;         // s, one turn of an airport surveillance radar (12.5 turns a minute) [f14]
  var SCAN_RANGE = 110;          // km, the range scale of the airport radar display (60 nautical miles) [f14]

  /* =====================================================================================
     1. Echo: a pulse goes out at the speed of light, bounces off the target and comes back. Range = c t / 2.
     ===================================================================================== */
  Campus.sim('t1-echo', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.46);
    var rng = api.slider({ label: 'טווח המטרה', min: 1, max: R_MAX, step: 0.5, value: 75, unit: 'ק"מ', digits: 1 });
    var clock = 0, paused = 0;                     // clock: microseconds since the pulse left; paused: seconds left of the pause between pulses
    api.button('שדרו פולס', function () { clock = 0; paused = 0; });
    var out = api.readout();
    api.note('ההנפשה מואטה פי 2,500: במציאות הפולס חוזר ממטרה ב-150 ק"מ תוך אלפית שנייה. המטרה נקודתית, וההד לא נחלש בדרך (על כך בנושא 2).');
    api.onState(function (s) { if (s.R != null) { rng.set(s.R); clock = 0; paused = 0; } });
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      if (cv.low) return { x0: 70, x1: w - 40, gy: 82, ty: 46, t: { x0: 70, x1: w - 40, y: h - 42 } };
      return { x0: nar ? 40 : 70, x1: w - (nar ? 26 : 40), gy: h * (nar ? 0.4 : 0.44), ty: h * (nar ? 0.4 : 0.44) - (nar ? 34 : 40),
        t: { x0: nar ? 40 : 70, x1: w - (nar ? 26 : 40), y: h - (nar ? 76 : 44) } };
    }
    function xOfR(L, R) { return L.x0 + (L.x1 - L.x0) * R / R_MAX; }
    var T_MAX = H.timeOf(R_MAX * 1000) * 1e6;      // microseconds, round trip to the farthest target (1,000.7)
    function xOfT(L, us) { return L.t.x0 + (L.t.x1 - L.t.x0) * us / T_MAX; }
    /* Handles: the target itself, and the echo's mark on the time line. Both set the range. */
    var hand = api.grab(cv, [
      { at: function () { var L = lay(); return [xOfR(L, rng.value), L.ty]; }, r: 22,
        set: function (x) { var L = lay(); rng.set(H.step((x - L.x0) / (L.x1 - L.x0) * R_MAX, 0.5, 1, R_MAX)); clock = 0; paused = 0; } },
      { color: C.b, at: function () { var L = lay(); return [xOfT(L, H.timeOf(rng.value * 1000) * 1e6), L.t.y]; },
        set: function (x) { var L = lay(), us = (x - L.t.x0) / (L.t.x1 - L.t.x0) * T_MAX; rng.set(H.step(H.rangeOf(us * 1e-6) / 1000, 0.5, 1, R_MAX)); clock = 0; paused = 0; } }
    ], { hint: 'גררו את המטרה, או את ההד על ציר הזמן' });
    api.loop(function (dt) {
      var trip = H.timeOf(rng.value * 1000) * 1e6;
      if (paused > 0) { paused -= dt; if (paused <= 0) clock = 0; }
      else { clock += dt * 1e6 / SLOW; if (clock >= trip) { clock = trip; paused = 1.0; } }
      api.redraw();
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, L = lay(), R = rng.value, trip = H.timeOf(R * 1000) * 1e6, half = trip / 2, k;
      ctx.clearRect(0, 0, w, h);
      /* the scene: ground, radar, target */
      K.line(ctx, 10, L.gy + 18, w - 10, L.gy + 18, C.line, 1);
      H.dish(ctx, L.x0 - 18, L.ty, 0, C, nar ? 0.8 : 1);
      var tx = xOfR(L, R);
      H.plane(ctx, tx, L.ty, C.c, nar ? 0.85 : 1);
      for (k = 0; k <= R_MAX; k += 25) { K.line(ctx, xOfR(L, k), L.gy + 14, xOfR(L, k), L.gy + 22, C.muted, 1); if (!nar || k % 50 === 0) K.text(ctx, String(k), xOfR(L, k), L.gy + 34, C.muted, K.NUMS); }
      K.text(ctx, 'טווח, ק"מ', (L.x0 + L.x1) / 2, L.gy + 52, C.muted, K.SMALL, 'center', true);
      /* the pulse (blue) on its way out, the echo (orange) on its way back */
      var plen = Math.max(14, (L.x1 - L.x0) * 0.05), px;
      if (paused <= 0) {
        if (clock < half) { px = L.x0 + (tx - L.x0) * clock / half; H.packet(ctx, Math.max(L.x0, px - plen), L.ty, px, L.ty, 3, 9, C.a, 2.2); }
        else { px = tx - (tx - L.x0) * (clock - half) / half; H.packet(ctx, px, L.ty, Math.min(tx, px + plen), L.ty, 3, 6, C.b, 2.2); }
      }
      K.tag(ctx, 'מכ"ם', L.x0 - 18, L.ty - 26, C.text, K.SMALL, 'center', true);
      /* the time line: transmit at 0, the echo at 2R/c, and the clock */
      var t = L.t;
      K.line(ctx, t.x0, t.y, t.x1, t.y, C.muted, 1.5);
      for (k = 0; k <= 1000; k += 100) { K.line(ctx, xOfT(L, k), t.y - 4, xOfT(L, k), t.y + 4, C.muted, 1); if (!nar || k % 200 === 0) K.text(ctx, String(k), xOfT(L, k), t.y + 16, C.muted, K.NUMS); }
      K.text(ctx, 'זמן מהשידור, מיקרו-שניות', (t.x0 + t.x1) / 2, t.y + 34, C.muted, K.SMALL, 'center', true);
      ctx.save(); ctx.fillStyle = C.a; ctx.fillRect(xOfT(L, 0) - 2, t.y - 16, 4, 16); ctx.restore();
      K.text(ctx, 'שידור', xOfT(L, 0) + (nar ? 4 : 0), t.y - 26, C.a, K.SMALL, nar ? 'left' : 'center', true);
      var ex = xOfT(L, trip);
      ctx.save(); ctx.fillStyle = C.b; ctx.fillRect(ex - 2, t.y - 16, 4, 16); ctx.restore();
      ctx.save(); ctx.font = K.SMALL; var sent = ctx.measureText('שידור').width, back = ctx.measureText('הד').width; ctx.restore();
      K.text(ctx, 'הד', Math.max(ex, xOfT(L, 0) + (nar ? 4 + sent : sent / 2) + 7 + back / 2), t.y - 26, C.b, K.SMALL, 'center', true);      // a near target: the echo comes back at once, and its name stands beside the first one
      if (paused <= 0) { var cx = xOfT(L, clock); K.line(ctx, cx, t.y - 10, cx, t.y + 6, C.text, 1.5); }
      /* the two legs of the trip, under the scene */
      var my = L.gy - 4;
      K.arrow(ctx, L.x0, my - 6, tx - 18, my - 6, C.a + 'aa', 1.4);
      K.arrow(ctx, tx - 18, my + 2, L.x0, my + 2, C.b + 'aa', 1.4);
      hand.paint(ctx);
      out.set('המטרה במרחק <b>' + fmt(R, R % 1 ? 1 : 0) + ' ק"מ</b>. הפולס עובר ' + fmt(R, R % 1 ? 1 : 0) + ' ק"מ הלוך ועוד ' + fmt(R, R % 1 ? 1 : 0) +
        ' ק"מ חזור, <b>' + fmt(2 * R, (2 * R) % 1 ? 1 : 0) + ' ק"מ</b> בסך הכול, במהירות האור. ההד חוזר אחרי <b>' + fmt(trip, 1) + ' מיקרו-שניות</b>.' +
        ' הפוך: הטווח הוא מהירות האור כפול הזמן, חלקי 2. כל מיקרו-שנייה של המתנה היא <b>150 מטר</b>.');
    });
  });

  /* =====================================================================================
     2. Directivity: the power pattern of a uniformly lit antenna D wavelengths long, in decibels, around a half circle.
     ===================================================================================== */
  Campus.sim('t1-lobes', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.9 : 0.52);
    var dl = api.slider({ label: 'גודל האנטנה', min: 1, max: 100, step: 1, value: 4, unit: 'אורכי גל', digits: 0 });
    var th = api.slider({ label: 'כיוון המטרה', min: -90, max: 90, step: 1, value: 20, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('אנטנה ישרה שכל חלקיה משדרים באותה עוצמה ובאותה פאזה. העוצמה מצוירת בדציבלים (פרק 9): המעגל החיצוני הוא העוצמה המרבית, וכל טבעת פנימה חלשה פי 10. רוחב האלומה נמדד בין שתי הנקודות שבהן העוצמה יורדת לחצי.');
    api.onState(function (s) { if (s.D != null) dl.set(s.D); if (s.th != null) th.set(s.th); });
    var FLOOR = -40;
    function lay() { var w = cv.w, h = cv.h, nar = w < 480, R = Math.min(w / 2 - (nar ? 18 : 40), h - (nar ? 96 : 60)); return { cx: w / 2, cy: h - (nar ? 62 : 34), R: R }; }
    function rOf(L, p) { var d = H.db(p); return L.R * Math.max(0, 1 - d / FLOOR); }
    function pt(L, ang, r) { return [L.cx + r * Math.sin(ang), L.cy - r * Math.cos(ang)]; }
    /* The target sits on the outer arc; dragging it round sets the direction. */
    var hand = api.grab(cv, [{ at: function () { var L = lay(); return pt(L, th.value * D2R, L.R * 1.02); },
      set: function (x, y) { var L = lay(), a = Math.atan2(x - L.cx, L.cy - y) * R2D; th.set(H.step(a, 1, -90, 90)); } }], { hint: 'גררו את המטרה סביב האנטנה' });
    function hpbw(D) {                                       // full width (deg) between the half-power points, found numerically
      var lo = 0, hi = Math.min(Math.PI / 2, Math.asin(Math.min(1, 1 / D))), k, m;
      if (H.pattern(Math.PI / 2, D, 1) >= 0.5) return 180;
      for (k = 0; k < 40; k++) { m = (lo + hi) / 2; if (H.pattern(m, D, 1) > 0.5) lo = m; else hi = m; }
      return 2 * lo * R2D;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, L = lay(), D = dl.value, k, a, p, pts = [], q;
      ctx.clearRect(0, 0, w, h);
      /* rings every 10 dB and spokes every 30 degrees */
      for (k = 0; k >= FLOOR + 10; k -= 10) {
        q = L.R * (1 - k / FLOOR);
        ctx.save(); ctx.strokeStyle = k === 0 ? C.line : 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(L.cx, L.cy, q, Math.PI, TAU); ctx.stroke(); ctx.restore();
        if (!nar || k === -20) K.text(ctx, k === 0 ? 'מרבי' : (k / 10 === -1 ? 'פי 10' : 'פי ' + fmt(Math.pow(10, -k / 10))), L.cx - q - 2, L.cy + 12, C.muted, K.NUMS, 'center', true);
      }
      for (a = -90; a <= 90; a += 30) { p = pt(L, a * D2R, L.R); K.line(ctx, L.cx, L.cy, p[0], p[1], 'rgba(255,255,255,0.06)', 1); if (!nar || Math.abs(a) < 90) { q = pt(L, a * D2R, L.R + 14); K.text(ctx, Math.abs(a) + '°', q[0], q[1], C.muted, K.NUMS); } }
      /* the pattern */
      var N = Math.min(2400, 360 + D * 24);
      for (k = 0; k <= N; k++) { a = -Math.PI / 2 + Math.PI * k / N; p = H.pattern(a, D, 1); pts.push(pt(L, a, rOf(L, p))); }
      pts.push([L.cx, L.cy]);
      H.fill(ctx, pts, C.a + '30'); pts.pop(); H.curve(ctx, pts, C.a, 2);
      /* the antenna */
      ctx.save(); ctx.fillStyle = C.text; ctx.fillRect(L.cx - 26, L.cy, 52, 5); ctx.restore();
      K.text(ctx, 'אנטנה', L.cx, L.cy + 20, C.text, K.SMALL, 'center', true);
      /* the target and what the antenna hears from it */
      var t = th.value * D2R, pT = H.pattern(t, D, 1), tip = pt(L, t, L.R * 1.02), on = pt(L, t, rOf(L, pT));
      K.line(ctx, L.cx, L.cy, tip[0], tip[1], C.you + '88', 1.2, [4, 4]);
      K.dot(ctx, on[0], on[1], 5, C.b);
      H.plane(ctx, tip[0], tip[1], C.c, nar ? 0.7 : 0.85);
      var bw = hpbw(D), b1 = pt(L, -bw / 2 * D2R, L.R * 0.55), b2 = pt(L, bw / 2 * D2R, L.R * 0.55);
      if (bw < 170) { K.line(ctx, L.cx, L.cy, b1[0], b1[1], C.you, 1.2, [2, 3]); K.line(ctx, L.cx, L.cy, b2[0], b2[1], C.you, 1.2, [2, 3]); }
      hand.paint(ctx);
      /* which lobe is the target on? */
      var u = D * Math.sin(Math.abs(t)), where;
      if (u < 1) where = Math.abs(H.db(pT)) <= 3.01 ? 'בתוך האלומה הראשית' : 'בשולי האונה הראשית';
      else if (Math.abs(u - Math.round(u)) < 0.04) where = 'כמעט בדיוק על אפס, בין שתי אונות';
      else where = 'על אונת הצד ' + (['', 'הראשונה', 'השנייה', 'השלישית', 'הרביעית', 'החמישית'][Math.floor(u)] || 'ה-' + Math.floor(u));
      var dbv = H.db(pT);
      out.set('אנטנה באורך <b>' + fmt(D) + ' אורכי גל</b>: רוחב האלומה כ-<b>' + fmt(bw, bw < 10 ? 2 : 1) + '°</b> (<span class=\'c-a\'>λ/D</span> נותן <b>' + fmt(Math.min(180, R2D / D), D > 10 ? 2 : 1) + '°</b>). ' +
        'מטרה ב-<b>' + Math.abs(th.value) + '°</b> מהציר נמצאת ' + where + ': האנטנה שומעת אותה ' + (dbv > -0.05 ? '<b>בעוצמה המרבית</b>' : dbv < -40 ? 'חלשה <b>יותר מפי 10,000</b>' : 'חלשה <b>' + H.times(Math.pow(10, -dbv / 10)) + '</b> (<span dir="ltr">' + fmt(dbv, 1) + ' dB</span>)') + ' לעומת מטרה מול האלומה.');
    });
  });

  /* =====================================================================================
     3. Scanning: a narrow beam turning once every 4.8 s paints each target as a short arc; without directivity, a ring.
     ===================================================================================== */
  Campus.sim('t1-scan', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.02 : 0.6);
    var bw = api.slider({ label: 'רוחב האלומה', min: 0.5, max: 30, step: 0.5, value: 1.5, unit: '°', digits: 1 });
    var omni = api.toggle({ label: 'אנטנה לא כיוונית', value: false, onChange: function () { lit = [0, 0, 0]; } });
    var out = api.readout();
    api.note('מכ"ם מעקב של שדה תעופה: האנטנה מסתובבת פעם ב-4.8 שניות, והתצוגה מגיעה עד 110 ק"מ (60 מייל ימי). המסך "זוכר" כל הד לאורך סיבוב אחד ואז הוא דוהה. המטרות עומדות במקום.');
    var tg = [[42, 55], [78, 200], [30, 300]];               // [range km, azimuth deg] of the three targets
    var lit = [0, 0, 0], ang = 0;                           // lit: time (s) since each target was last painted
    api.onState(function (s) { if (s.bw != null) bw.set(s.bw); if (s.omni != null) omni.set(!!s.omni); });
    api.keeps(function () { return tg; }, function (v) { tg = v; }); api.keeps(function () { return [lit, ang]; }, function (v) { lit = v[0]; ang = v[1]; }, true);
    function lay() { var w = cv.w, h = cv.h, nar = w < 480, R = Math.min(w * (nar ? 0.44 : 0.34), h / 2 - 22); return { cx: nar ? w / 2 : w * 0.4, cy: h / 2 + (nar ? 8 : 0), R: R }; }
    function xy(L, r, az) { return [L.cx + L.R * r / SCAN_RANGE * Math.sin(az * D2R), L.cy - L.R * r / SCAN_RANGE * Math.cos(az * D2R)]; }
    var hand = api.grab(cv, tg.map(function (t, i) {
      return { color: C.c, at: function () { var L = lay(); return xy(L, tg[i][0], tg[i][1]); },
        set: function (x, y) { var L = lay(), r = Math.hypot(x - L.cx, y - L.cy) / L.R * SCAN_RANGE, az = Math.atan2(x - L.cx, L.cy - y) * R2D;
          tg[i] = [K.clamp(Math.round(r), 5, SCAN_RANGE - 4), (Math.round(az) + 360) % 360]; lit[i] = 99; } };
    }), { hint: 'גררו מטרה' });
    api.loop(function (dt) {
      if (omni.value) { lit = [0, 0, 0]; return; }                 // no beam goes round, and every ring stands
      var step = 360 * dt / SCAN_PERIOD;
      tg.forEach(function (t, i) {
        lit[i] += dt;
        var d = ((t[1] - ang) % 360 + 360) % 360;            // how far ahead of the beam's centre the target is
        if (d <= step + bw.value / 2 || d >= 360 - bw.value / 2) lit[i] = 0;   // the beam swept over it during this frame
      });
      ang = (ang + step) % 360;
      api.redraw();
    });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, L = lay(), k, r, a;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(L.cx, L.cy, L.R, 0, TAU); ctx.fill(); ctx.restore();
      for (r = 20; r <= 100; r += 20) { K.ring(ctx, L.cx, L.cy, L.R * r / SCAN_RANGE, 'rgba(255,255,255,0.09)', 1); if (!nar || r % 40 === 0) K.text(ctx, r + '', L.cx + 3, L.cy - L.R * r / SCAN_RANGE - 7, C.muted, K.NUMS, 'left'); }
      K.ring(ctx, L.cx, L.cy, L.R, C.line, 1.2);
      K.text(ctx, 'צפון', L.cx, L.cy - L.R - 12, C.muted, K.SMALL, 'center', true);
      /* the beam */
      var b = omni.value ? 360 : bw.value;
      if (!omni.value) {
        ctx.save(); ctx.fillStyle = C.a + '40'; ctx.beginPath(); ctx.moveTo(L.cx, L.cy);
        ctx.arc(L.cx, L.cy, L.R, (ang - b / 2 - 90) * D2R, (ang + b / 2 - 90) * D2R); ctx.closePath(); ctx.fill();
        for (k = 1; k <= 24; k++) { ctx.globalAlpha = 0.18 * (1 - k / 24); ctx.beginPath(); ctx.moveTo(L.cx, L.cy); ctx.arc(L.cx, L.cy, L.R, (ang - b / 2 - 90 - k * 2) * D2R, (ang - b / 2 - 90 - k * 2 + 2) * D2R); ctx.closePath(); ctx.fill(); }
        ctx.restore();
      } else { ctx.save(); ctx.fillStyle = C.a + '1c'; ctx.beginPath(); ctx.arc(L.cx, L.cy, L.R, 0, TAU); ctx.fill(); ctx.restore(); }
      /* the true positions (hollow), under the echoes */
      tg.forEach(function (t) { var p = xy(L, t[0], t[1]); K.ring(ctx, p[0], p[1], 3, C.c, 1.2); });
      /* the echoes, painted where the radar thinks they are: at their range, across the width of the beam */
      tg.forEach(function (t, i) {
        var fade = omni.value ? 1 : Math.max(0, 1 - lit[i] / SCAN_PERIOD), rr = L.R * t[0] / SCAN_RANGE;
        if (fade <= 0) return;
        ctx.save(); ctx.strokeStyle = C.b; ctx.globalAlpha = 0.25 + 0.75 * fade; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
        if (omni.value) ctx.arc(L.cx, L.cy, rr, 0, TAU); else ctx.arc(L.cx, L.cy, rr, (t[1] - b / 2 - 90) * D2R, (t[1] + b / 2 - 90) * D2R);
        ctx.stroke(); ctx.restore();
      });
      K.dot(ctx, L.cx, L.cy, 4, C.text);
      if (!nar) K.legend(ctx, [[C.b, 'ההד על המסך'], [C.c, 'המקום האמיתי'], [C.a, 'האלומה']], w - 14, 20, C);
      else K.legend(ctx, [[C.b, 'הד'], [C.c, 'מטרה']], w - 6, 14, C);
      hand.paint(ctx);
      var t0 = tg.reduce(function (a, t) { return t[0] < a[0] ? t : a; }), arc = t0[0] * 1000 * b * D2R;
      var rs = tg.map(function (t) { return t[0]; }).sort(function (p, q) { return p - q; });
      var where = 'שלוש המטרות נמצאות ב-<b>' + rs[0] + ' ק"מ</b>, ב-<b>' + rs[1] + ' ק"מ</b> וב-<b>' + rs[2] + ' ק"מ</b>. ';   // follows every drag
      out.set(omni.value ?
        where + 'בלי כיווניות כל פולס חוזר מכל הכיוונים, וכל מטרה מופיעה כ<b>טבעת שלמה</b> ברדיוס הטווח שלה. יודעים כמה רחוק, לא באיזה כיוון.' :
        where + 'האלומה ברוחב <b>' + fmt(b, b % 1 ? 1 : 0) + '°</b> מסתובבת פעם ב-<b>4.8 שניות</b>. כל מטרה מופיעה כקשת ברוחב האלומה: הקרובה נמרחת על <b>' + H.len(arc) + '</b> לרוחב. הטווח בא מזמן ההד, והכיוון מהמקום שאליו פנתה האלומה באותו רגע.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Echo: a pulse out and back; the time doubles the distance. */
  Campus.gloss('g-echo', function (host, api) {
    var C = api.colors, cv = api.canvas(0.42), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 40, x1 = w - 34, y = h * 0.42, u = t % 2.6, half = 1.0, px;
      ctx.clearRect(0, 0, w, h);
      H.dish(ctx, x0 - 14, y, 0, C, 0.8);
      H.plane(ctx, x1, y, C.c, 0.8);
      if (u < half) { px = x0 + (x1 - 20 - x0) * u / half; H.packet(ctx, Math.max(x0, px - 26), y, px, y, 3, 8, C.a, 2); }
      else if (u < 2 * half) { px = x1 - 20 - (x1 - 20 - x0) * (u - half) / half; H.packet(ctx, px, y, Math.min(x1 - 20, px + 26), y, 3, 5, C.b, 2); }
      K.arrow(ctx, x0, h * 0.72, x1 - 20, h * 0.72, C.a + 'aa', 1.3); K.arrow(ctx, x1 - 20, h * 0.82, x0, h * 0.82, C.b + 'aa', 1.3);
      K.text(ctx, 'R = c·t / 2', w / 2, h * 0.14, C.text, K.SYM);
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });
  /* Lobes: the pattern of an antenna D wavelengths long, main lobe and side lobes. */
  Campus.gloss('g-lobes', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var dl = api.slider({ label: 'אנטנה', min: 2, max: 20, step: 1, value: 6, unit: 'אורכי גל', digits: 0 });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h - 18, R = Math.min(w / 2 - 12, h - 34), k, a, p, pts = [];
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k <= 900; k++) { a = -Math.PI / 2 + Math.PI * k / 900; p = H.pattern(a, dl.value, 1); var r = R * Math.max(0, 1 + H.db(p) / 35); pts.push([cx + r * Math.sin(a), cy - r * Math.cos(a)]); }
      pts.push([cx, cy]); H.fill(ctx, pts, C.a + '30'); pts.pop(); H.curve(ctx, pts, C.a, 1.8);
      ctx.save(); ctx.fillStyle = C.text; ctx.fillRect(cx - 18, cy, 36, 4); ctx.restore();
      /* the names stand beside the lobes: the main one's at its right, the side lobes' at the left of the first of them */
      var my = cy - R * 0.78, edge = pts.reduce(function (m, q) { return Math.abs(q[1] - my) < 8 ? Math.max(m, q[0]) : m; }, cx);
      K.text(ctx, 'אונה ראשית', edge + 8, my, C.text, K.SMALL, 'left', true);
      var s1 = Math.asin(Math.min(1, 1.5 / dl.value)), r1 = R * Math.max(0, 1 + H.db(H.pattern(s1, dl.value, 1)) / 35);
      K.text(ctx, 'אונות צד', Math.max(54, cx - r1 * Math.sin(s1) - 8), cy - r1 * Math.cos(s1) - 12, C.muted, K.SMALL, 'right', true);
    });
  });
})();
