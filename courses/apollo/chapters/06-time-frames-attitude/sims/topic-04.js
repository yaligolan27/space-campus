/* Chapter 6, topic 4: attitude. Euler angles, rotation order, sensors, reaction wheels, saturation and momentum dumping. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH06, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D;
  /* ---- constants (fact log: plan/01-sources.md, f41-f50) ---- */
  var H_IMG = H.H_IMG;                                      // km
  var T_ORB = K.period(K.RE + H_IMG) / 60;                  // min, one orbit at 500 km: 94.5
  var KM_PER_DEG = H.offNadir(H_IMG, 1);                    // km on the ground per degree of pointing error near nadir: 8.7
  var STAR_ERR = 8 / 3600;                                  // deg, star tracker of a small satellite: 8 arcseconds
  var GYROS = [{ value: 0.15, label: 'לוויין קטן' }, { value: 0.003, label: 'מדויק' }];   // deg per hour of drift
  var I_SAT = 60, I_WHEEL = 0.01;                           // kg m^2: a satellite of a few hundred kg, and its reaction wheel
  var RPM_MAX = 6000;                                       // wheel speed limit; stored momentum at the limit: 6.28 N m s
  var H_MAX = I_WHEEL * RPM_MAX * 2 * Math.PI / 60;         // N m s
  var MTQ = 300;                                            // micro N m, torque of the magnetic rods in the demo (10 A m^2 across 30 microtesla)
  var SUN = (function () { var v = [0.45, -0.55, -0.7], l = Math.sqrt(H.dot(v, v)); return [v[0] / l, v[1] / l, v[2] / l]; })();   // the Sun, in the orbital frame

  function frame(ctx, x0, y0, x1, y1, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, y1 - y0); ctx.restore(); }
  function miniSat(ctx, api, cx, cy, s, C, R, names, rot) {
    var P = H.proj(api, { scale: s, cx: cx, cy: cy, rot: rot });
    H.triad(ctx, P, null, { C: C, len: 1.7, dash: [5, 4], alpha: 'aa', w: 2, names: names || ['X', 'Y', 'Z'] });
    H.satModel(ctx, P, R, C, { viewDir: H.viewDir(null, null, rot) });
    H.triad(ctx, P, R, { C: C, len: 1.25, w: 3, names: ['', '', ''] });
    return P;
  }

  /* =====================================================================================
     1. Roll, pitch and yaw: three angles between the body frame and the orbital frame.
     ===================================================================================== */
  Campus.sim('t4-euler', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.56), rot = H.orbit3d(api, cv);
    var roll = api.slider({ label: 'גלגול', min: -45, max: 45, step: 5, value: 0, unit: '°', digits: 0 });
    var pitch = api.slider({ label: 'עלרוד', min: -45, max: 45, step: 5, value: 0, unit: '°', digits: 0 });
    var yaw = api.slider({ label: 'סבסוב', min: 0, max: 360, step: 5, value: 0, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('הסיבובים מבוצעים בסדר סבסוב, עלרוד, גלגול, כל אחד סביב הציר של הגוף במצבו באותו רגע. הציור אינו בקנה מידה; המרחק על הקרקע מחושב מגובה 500 ק"מ לכדור הארץ העגול.');
    api.onState(function (s) { if (s.roll != null) roll.set(s.roll); if (s.pitch != null) pitch.set(s.pitch); if (s.yaw != null) yaw.set(s.yaw); });
    /* Two handles. The yellow point where the payload looks: moving it on the ground sets roll and pitch (for the current yaw).
       The tip of the body's X axis: turning it about the payload axis sets yaw. A press anywhere else turns the view. */
    var P = null, DEPTH = 2.5;
    function snap(v) { return K.clamp(Math.round(v / 5) * 5, -45, 45); }
    function xTip(yw) { return P(H.app(H.att(roll.value, pitch.value, yw), [1.3, 0, 0])); }
    var hand = api.grab(cv, [
      { color: C.you, at: function () { if (!P) return null; var z = H.app(H.att(roll.value, pitch.value, yaw.value), [0, 0, 1]), q = P([z[0] / z[2] * DEPTH, z[1] / z[2] * DEPTH, DEPTH]); return [q.x, q.y]; },
        set: function (x, y) {
          if (!P) return;
          var o = P([0, 0, DEPTH]), a = P([1, 0, DEPTH]), b = P([0, 1, DEPTH]), ax = a.x - o.x, ay = a.y - o.y, bx = b.x - o.x, by = b.y - o.y, det = ax * by - ay * bx;
          if (Math.abs(det) < 1e-6) return;                                                      // the ground is seen edge-on
          var gx = ((x - o.x) * by - (y - o.y) * bx) / det, gy = (ax * (y - o.y) - ay * (x - o.x)) / det;   // the point on the ground under the pointer
          var v = H.app(H.Rz(-yaw.value), [gx, gy, DEPTH]), n = Math.sqrt(H.dot(v, v));      // the payload axis without the yaw: (sin p cos r, -sin r, cos p cos r)
          roll.set(snap(Math.asin(K.clamp(-v[1] / n, -1, 1)) * R2D)); pitch.set(snap(Math.atan2(v[0], v[2]) * R2D));
        } },
      { color: C.b, at: function () { if (!P) return null; var q = xTip(yaw.value); return [q.x, q.y]; },
        set: function (x, y) { if (P) yaw.set((Math.round(api.nearest(xTip, 0, 360, 72, x, y) / 5) * 5) % 360); } }
    ], { hint: 'גררו את הנקודה או את ציר X' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = H.att(roll.value, pitch.value, yaw.value); ctx.clearRect(0, 0, w, h);
      P = H.bodyScene(ctx, api, w, h, C, R, { rot: rot }); hand.paint(ctx);
      var z = H.app(R, [0, 0, 1]), x = H.app(R, [1, 0, 0]), eta = Math.acos(K.clamp(z[2], -1, 1)) * R2D, d = H.offNadir(H_IMG, eta), dir = [];
      if (Math.abs(z[0]) > 0.02) dir.push(z[0] > 0 ? 'קדימה' : 'אחורה'); if (Math.abs(z[1]) > 0.02) dir.push(z[1] > 0 ? 'ימינה' : 'שמאלה');
      var face = Math.abs(x[2]) > 0.8 ? (x[2] > 0 ? 'אל כדור הארץ' : 'אל השמיים') : Math.abs(x[0]) >= Math.abs(x[1]) ? (x[0] > 0 ? 'קדימה, בכיוון התנועה' : 'אחורה') : (x[1] > 0 ? 'ימינה' : 'שמאלה');
      out.set('ההכוון: גלגול <b>' + H.sgn(roll.value) + '°</b>, עלרוד <b>' + H.sgn(pitch.value) + '°</b>, סבסוב <b>' + fmt(yaw.value) + '°</b>. ' +
        (eta < 0.5 ? 'המטע"ד מביט <b>ישר אל הנדיר</b>.' : 'המטע"ד מביט <b>' + fmt(eta, 1) + '°</b> מהנדיר, ' + dir.join(' ו') + ', ' + (d == null ? 'ו<b>מחטיא את כדור הארץ</b>.' : 'אל נקודה במרחק <b>' + fmt(d) + ' ק"מ</b> מנקודת תת-הלוויין.')) +
        ' הצד הרגיש של הפאנלים פונה <b>' + face + '</b>.');
    });
  });

  /* =====================================================================================
     2. The order of rotations matters.
     ===================================================================================== */
  var PAIRS = { rp: { a: 'גלגול', b: 'עלרוד', A: H.Rx, B: H.Ry }, ry: { a: 'גלגול', b: 'סבסוב', A: H.Rx, B: H.Rz }, py: { a: 'עלרוד', b: 'סבסוב', A: H.Ry, B: H.Rz } };
  Campus.sim('t4-order', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.3 : 0.5), rot = H.orbit3d(api, cv);
    var ang = api.slider({ label: 'זווית הסיבוב', min: 0, max: 90, step: 5, value: 90, unit: '°', digits: 0 });
    var pair = api.choice({ label: 'הסיבובים', value: 'rp', options: [{ value: 'rp', label: 'גלגול ועלרוד' }, { value: 'ry', label: 'גלגול וסבסוב' }, { value: 'py', label: 'עלרוד וסבסוב' }] });
    var out = api.readout();
    api.note('כל סיבוב מבוצע סביב הציר של הגוף במצבו באותו רגע. החצים המקווקווים הם המערכת המסלולית, זהה בשני הלוויינים.');
    api.onState(function (s) { if (s.a != null) ang.set(s.a); if (s.pair != null) pair.set(s.pair); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, p = PAIRS[pair.value], a = ang.value, R1 = H.mul(p.A(a), p.B(a)), R2 = H.mul(p.B(a), p.A(a));
      var s = nar ? Math.min(w * 0.17, h * 0.085) : Math.min(w * 0.085, h * 0.17), diff = H.angleOf(H.mul(H.tr(R1), R2));
      ctx.clearRect(0, 0, w, h);
      var c1 = nar ? [w / 2, h * 0.23] : [w * 0.27, h * 0.47], c2 = nar ? [w / 2, h * 0.73] : [w * 0.75, h * 0.47];
      miniSat(ctx, api, c1[0], c1[1], s, C, R1, null, rot); miniSat(ctx, api, c2[0], c2[1], s, C, R2, null, rot);
      K.tag(ctx, 'קודם ' + p.a + ', אחר כך ' + p.b, c1[0], nar ? 14 : 16, C.text, K.SMALL, 'center', true);
      K.tag(ctx, 'קודם ' + p.b + ', אחר כך ' + p.a, c2[0], nar ? h * 0.5 + 14 : 16, C.text, K.SMALL, 'center', true);
      if (nar) K.line(ctx, 16, h * 0.5, w - 16, h * 0.5, C.line, 1); else K.line(ctx, w * 0.5, 14, w * 0.5, h - 14, C.line, 1);
      out.set(!a ? 'בלי סיבוב שני הלוויינים זהים.' : 'שני הלוויינים ביצעו <b>' + p.a + ' של ' + a + '°</b> ו<b>' + p.b + ' של ' + a + '°</b>, בסדר הפוך. בסוף ההכוון שלהם שונה ב-<b>' + fmt(diff, diff < 10 ? 1 : 0) + '°</b>. ' +
        (diff < 3 ? 'בזוויות קטנות הסדר כמעט לא משנה.' : diff > 60 ? 'אלה שני הכוונים שונים לגמרי.' : 'ככל שהזוויות גדלות, ההבדל גדל.'));
    });
  });

  /* =====================================================================================
     3. One direction is not enough: a turn about the Sun line is invisible to a Sun sensor.
     ===================================================================================== */
  function dial(ctx, x, y, r, C, col, u, v, behind, title) {
    K.ring(ctx, x, y, r, C.line, 1.5); K.line(ctx, x - r, y, x + r, y, C.line, 1); K.line(ctx, x, y - r, x, y + r, C.line, 1);
    if (behind) K.ring(ctx, x + u * r, y + v * r, 5, col, 2); else { K.dot(ctx, x + u * r, y + v * r, 9, col + '33'); K.dot(ctx, x + u * r, y + v * r, 5, col); }
    K.text(ctx, title, x, y + r + 14, col, K.SMALL, 'center', true);
  }
  Campus.sim('t4-onevec', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.22 : 0.52), rot = H.orbit3d(api, cv);
    var turn = api.slider({ label: 'סיבוב סביב השמש', min: 0, max: 360, step: 5, value: 0, unit: '°', digits: 0 });
    var second = api.toggle({ label: 'חיישן אופק', value: false });
    var out = api.readout();
    api.note('כל חוגה מראה את מה שהחיישן רואה: היכן השמש, או מרכז כדור הארץ, ביחס לציר החיישן. עיגול ריק פירושו שהעצם נמצא מאחורי החיישן. חיישן השמש מותקן על ציר X של הגוף, וחיישן האופק על ציר Z.');
    api.onState(function (s) { if (s.a != null) turn.set(s.a); if (s.second != null) second.set(s.second); });
    /* The tip of the body's X axis: dragging it round the Sun line turns the satellite. A press anywhere else turns the view. */
    function proj() { var w = cv.w, h = cv.h, nar = w < 480; return H.proj(api, { scale: nar ? Math.min(w * 0.15, h * 0.11) : Math.min(w * 0.1, h * 0.17), cx: nar ? w * 0.5 : w * 0.33, cy: nar ? h * 0.36 : h * 0.56, rot: rot }); }
    function xTip(P, a) { return P(H.app(H.rotAxis(SUN, a), [1.3, 0, 0])); }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var q = xTip(proj(), turn.value); return [q.x, q.y]; },
      set: function (x, y) { var P = proj(); turn.set((Math.round(api.nearest(function (a) { return xTip(P, a); }, 0, 360, 72, x, y) / 5) * 5) % 360); } }],
      { hint: 'גררו את קצה ציר X' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, a = turn.value, R = H.rotAxis(SUN, a), Rt = H.tr(R), sb = H.app(Rt, SUN), nb = H.app(Rt, [0, 0, 1]);
      var P = proj(), o = P([0, 0, 0]), e, r;
      ctx.clearRect(0, 0, w, h);
      if (second.value) { e = P([0, 0, 2.3]); K.arrow(ctx, o.x, o.y, e.x, e.y, C.a, 2.5); K.tag(ctx, 'אל כדור הארץ', e.x, e.y + 14, C.a, K.SMALL, 'center', true); }
      e = P([SUN[0] * 2.9, SUN[1] * 2.9, SUN[2] * 2.9]);
      K.line(ctx, o.x, o.y, e.x, e.y, C.you, 2, [6, 4]); K.dot(ctx, e.x, e.y, 16, C.you + '22'); K.dot(ctx, e.x, e.y, 9, C.you);
      H.satModel(ctx, P, R, C, { viewDir: H.viewDir(null, null, rot) }); H.triad(ctx, P, R, { C: C, len: 1.3, w: 2.5, names: ['X', 'Y', 'Z'] }); hand.paint(ctx);
      r = nar ? Math.min(w * 0.15, 46) : Math.min(h * 0.19, 56);
      var d1 = nar ? [w * 0.27, h * 0.75] : [w * 0.76, h * 0.26], d2 = nar ? [w * 0.73, h * 0.75] : [w * 0.76, h * 0.72];   // narrow: above the drag hint
      dial(ctx, d1[0], d1[1], r, C, C.you, sb[1], sb[2], sb[0] < 0, 'חיישן השמש');
      if (second.value) dial(ctx, d2[0], d2[1], r, C, C.a, nb[1], -nb[0], nb[2] < 0, 'חיישן האופק');
      out.set((!a ? 'נקודת ההתחלה. ' : 'הלוויין הסתובב <b>' + a + '°</b> סביב הקו אל השמש. ') + '<span class=\'c-you\'>חיישן השמש</span> רואה את השמש <b>בדיוק באותו מקום</b>' + (a ? ': מבחינתו לא קרה דבר. אינסוף הכוונים נותנים אותה קריאה.' : '.') +
        (second.value ? ' <span class=\'c-a\'>חיישן האופק</span> ' + (a ? 'רואה את כדור הארץ <b>במקום אחר</b>' : 'מוסיף כיוון שני') + ': שני כיוונים יחד קובעים את ההכוון במלואו.' : ''));
    });
  });

  /* =====================================================================================
     4. A gyroscope measures rate, and its error accumulates between star-tracker fixes.
     ===================================================================================== */
  Campus.sim('t4-gyro', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.72 : 0.44), T = 300;
    var gap = api.slider({ label: 'מרווח בין תיקונים', min: 5, max: 300, step: 5, value: 95, unit: 'דקות', digits: 0 });
    var gyro = api.choice({ label: 'ג\'ירוסקופ', value: 0.15, options: GYROS });
    var out = api.readout();
    api.note('הסחיפה כאן קבועה, ועוקב הכוכבים מדויק ל-8 שניות קשת. במציאות הסחיפה משתנה עם הטמפרטורה, והמחשב משערך אותה ומחסר אותה תוך כדי פעולה.');
    api.onState(function (s) { if (s.gap != null) gap.set(s.gap); if (s.gyro != null) gyro.set(s.gyro); });
    function topOf(peak) { var top = Math.pow(10, Math.ceil(Math.log(Math.max(peak, 0.01)) / Math.LN10)); if (peak < top / 2) top /= 2; if (peak < top / 2.5) top /= 2.5; return top; }
    /* The first correction (the first tooth's dashed drop): dragging it sideways sets the interval between corrections. */
    function tooth() {
      var x0 = 52, x1 = cv.w - 14, y0 = 14, y1 = cv.h - 34, g = gap.value, peak = STAR_ERR + gyro.value / 60 * Math.min(g, T), top = topOf(peak);
      return { x0: x0, x1: x1, x: x0 + g / T * (x1 - x0), ya: y1 - peak / top * (y1 - y0), yb: y1 - STAR_ERR / top * (y1 - y0) };
    }
    var hand = api.grab(cv, [{ color: C.c, at: function () { var q = tooth(); return [q.x, q.ya]; },
      hit: function (x, y) { var q = tooth(); return Math.abs(x - q.x) + Math.max(0, q.ya - 10 - y, y - q.yb - 10); },
      set: function (x) { var q = tooth(); gap.set(K.clamp(Math.round((x - q.x0) / (q.x1 - q.x0) * T / 5) * 5, 5, 300)); } }],
      { hint: 'גררו את התיקון הראשון הצידה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 52, x1 = w - 14, y0 = 14, y1 = h - 34, g = gap.value, rate = gyro.value / 60, peak = STAR_ERR + rate * Math.min(g, T), top, t, k, n;
      top = topOf(peak);
      function X(m) { return x0 + m / T * (x1 - x0); } function Y(v) { return y1 - v / top * (y1 - y0); }
      ctx.clearRect(0, 0, w, h); frame(ctx, x0, y0, x1, y1, C);
      var nd = top.toPrecision(1).replace(/[^1-9]/g, '') === '2' ? 4 : 5;                     // round ticks: 0.1 steps under 0.5, 0.05 steps under 0.2
      for (k = 0; k <= nd; k++) { K.line(ctx, x0, Y(top * k / nd), x1, Y(top * k / nd), 'rgba(255,255,255,0.07)', 1); K.text(ctx, fmt(top * k / nd, top < 0.1 ? 3 : top < 1 ? 2 : 1) + '°', x0 - 6, Y(top * k / nd), C.muted, K.NUMS, 'right'); }
      for (t = 0; t <= T; t += 60) K.text(ctx, String(t), X(t), y1 + 13, C.muted, K.NUMS);
      K.text(ctx, 'דקות', (x0 + x1) / 2, y1 + 27, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'שגיאת ההכוון', x1 - 8, y0 + 13, C.d, K.SMALL, 'right', true);
      for (t = T_ORB; t < T; t += T_ORB) K.line(ctx, X(t), y0, X(t), y1, C.b + '55', 1, [2, 5]);
      n = Math.ceil(T / g);
      for (k = 0; k < n; k++) {
        var a = k * g, b = Math.min(T, a + g);
        K.line(ctx, X(a), Y(STAR_ERR), X(b), Y(STAR_ERR + rate * (b - a)), C.d, 2.5);
        if (b < T || a + g === T) K.line(ctx, X(b), Y(STAR_ERR + rate * (b - a)), X(b), Y(STAR_ERR), C.c + '99', 1.5, [3, 3]);
        K.dot(ctx, X(a), Y(STAR_ERR), 4, C.c);
      }
      hand.paint(ctx);
      var km = peak * KM_PER_DEG;
      out.set('ג\'ירוסקופ שסוחף <b>' + fmt(gyro.value, gyro.value < 0.01 ? 3 : 2) + '° בשעה</b>, ו<span class=\'c-c\'>תיקון מעוקב הכוכבים</span> כל <b>' + g + ' דקות</b>: ' + '<span class=\'c-d\'>שגיאת ההכוון</span> מגיעה עד <b>' + fmt(peak, peak < 0.1 ? 3 : 2) + '°</b>, שהם <b>' + (km < 1 ? fmt(km * 1000) + ' מטרים' : fmt(km, 1) + ' ק"מ') + '</b> על הקרקע מגובה 500 ק"מ.' +
        (Math.abs(g - 95) < 3 ? ' המרווח הזה הוא בערך הקפה אחת.' : ''));
    });
  });

  /* =====================================================================================
     5. A reaction wheel: speed the wheel up one way and the satellite turns the other way.
     ===================================================================================== */
  function wheelScene(ctx, cx, cy, s, C, satA, wheelA) {      // satA, wheelA in degrees, counter-clockwise on screen
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-satA * D2R);
    ctx.fillStyle = C.a + 'bb'; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1;
    ctx.fillRect(-2.5 * s, -0.32 * s, 1.45 * s, 0.64 * s); ctx.strokeRect(-2.5 * s, -0.32 * s, 1.45 * s, 0.64 * s); ctx.fillRect(1.05 * s, -0.32 * s, 1.45 * s, 0.64 * s); ctx.strokeRect(1.05 * s, -0.32 * s, 1.45 * s, 0.64 * s);
    ctx.fillStyle = '#000'; ctx.fillRect(-s, -s, 2 * s, 2 * s); ctx.fillStyle = 'rgba(255,255,255,0.42)'; ctx.fillRect(-s, -s, 2 * s, 2 * s); ctx.strokeRect(-s, -s, 2 * s, 2 * s);
    ctx.fillStyle = C.you; ctx.fillRect(-0.16 * s, -1.3 * s, 0.32 * s, 0.3 * s);                                      // a mark on one face, to make the turn visible
    ctx.rotate(-(wheelA - satA) * D2R);
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(0, 0, 0.62 * s, 0, 7); ctx.fill(); ctx.strokeStyle = C.b; ctx.lineWidth = 3; ctx.stroke();
    ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-0.62 * s, 0); ctx.lineTo(0.62 * s, 0); ctx.moveTo(0, -0.62 * s); ctx.lineTo(0, 0.62 * s); ctx.stroke();
    ctx.fillStyle = C.b; ctx.beginPath(); ctx.arc(0.62 * s, 0, 4, 0, 7); ctx.fill();
    ctx.restore();
  }
  Campus.sim('t4-wheel', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.46), satA = 0, wheelA = 0;
    var rpm = api.slider({ label: 'מהירות הגלגל', min: -RPM_MAX, max: RPM_MAX, step: 500, value: 0, unit: 'סל"ד', digits: 0 });
    api.button('איפוס', function () { satA = 0; wheelA = 0; rpm.set(0); });
    var out = api.readout();
    api.note('ציר אחד, לוויין קשיח, גלגל אחד, בלי חיכוך ובלי הפרעות מבחוץ. מומנט ההתמדה של הלוויין גדול פי 6,000 משל הגלגל. הגלגל מצויר מסתובב לאט פי 200 מהאמת, אחרת לא היה אפשר לראות אותו.');
    api.onState(function (s) { if (s.rpm != null) rpm.set(s.rpm); });
    /* The end of the wheel's momentum bar: its length is the wheel's speed (up or right = counter-clockwise). */
    function bar() { var w = cv.w, h = cv.h, nar = w < 480; return nar ? { nar: true, x: w * 0.5, y: h * 0.84 - 9, L: w * 0.36 } : { nar: false, x: w * 0.8 - 12, y: h * 0.5, L: h * 0.36 }; }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var b = bar(), l = b.L * rpm.value / RPM_MAX; return b.nar ? [b.x + l, b.y] : [b.x, b.y - l]; },
      set: function (x, y) { var b = bar(), f = b.nar ? (x - b.x) / b.L : (b.y - y) / b.L; rpm.set(K.clamp(Math.round(f * RPM_MAX / 500) * 500, -RPM_MAX, RPM_MAX)); } }],
      { hint: 'גררו את הפס של הגלגל' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, s = nar ? Math.min(w * 0.13, h * 0.17) : Math.min(w * 0.075, h * 0.22), cx = nar ? w * 0.5 : w * 0.36, cy = nar ? h * 0.4 : h * 0.5;
      var hw = I_WHEEL * rpm.value * 2 * Math.PI / 60, bx = nar ? w * 0.5 : w * 0.8, by = nar ? h * 0.84 : h * 0.5, L = (nar ? w * 0.36 : h * 0.36) * hw / H_MAX;
      ctx.clearRect(0, 0, w, h); wheelScene(ctx, cx, cy, s, C, satA, wheelA);
      K.text(ctx, fmt(((satA % 360) + 360) % 360) + '°', cx, cy + (nar ? s * 2.4 : s * 2.0), C.text, K.NUM, 'center');
      /* the two angular momenta: equal and opposite */
      if (nar) { K.line(ctx, bx, by - 22, bx, by + 22, C.muted, 1); if (Math.abs(L) > 1) { K.line(ctx, bx, by - 9, bx + L, by - 9, C.b, 8); K.line(ctx, bx, by + 9, bx - L, by + 9, C.c, 8); } K.text(ctx, 'הגלגל', w - 12, by - 9, C.b, K.SMALL, 'right', true); K.text(ctx, 'הלוויין', w - 12, by + 9, C.c, K.SMALL, 'right', true); }
      else { K.line(ctx, bx - 30, by, bx + 30, by, C.muted, 1); if (Math.abs(L) > 1) { K.line(ctx, bx - 12, by, bx - 12, by - L, C.b, 10); K.line(ctx, bx + 12, by, bx + 12, by + L, C.c, 10); } K.text(ctx, 'הגלגל', bx - 12, by + (L >= 0 ? 14 : -14), C.b, K.SMALL, 'center', true); K.text(ctx, 'הלוויין', bx + 12, by + (L >= 0 ? -14 : 14), C.c, K.SMALL, 'center', true); K.text(ctx, 'תנע זוויתי', bx, h - 14, C.muted, K.SMALL, 'center', true); }
      hand.paint(ctx);
    }
    api.onDraw(function () {
      draw();
      var v = rpm.value, ws = -v * 6 * I_WHEEL / I_SAT, hw = I_WHEEL * Math.abs(v) * 2 * Math.PI / 60;
      out.set(!v ? 'הגלגל עומד, והלוויין לא מסתובב. אם הוא כבר הסתובב קודם, הוא נשאר בזווית שאליה הגיע.' :
        '<span class=\'c-b\'>הגלגל</span> מסתובב ב-<b>' + fmt(Math.abs(v)) + ' סיבובים בדקה</b> ' + (v > 0 ? 'נגד' : 'עם') + ' כיוון השעון. <span class=\'c-c\'>הלוויין</span> מסתובב ' + (v > 0 ? 'עם' : 'נגד') + ' כיוון השעון ב-<b>' + fmt(Math.abs(ws), 1) + '° בשנייה</b>, לאט פי 6,000. לכל אחד מהם תנע זוויתי של <b>' + fmt(hw, 2) + ' ניוטון·מטר·שנייה</b>, בכיוונים הפוכים, והסכום אפס.' + (Math.abs(v) >= RPM_MAX ? ' הגלגל במהירות המרבית שלו.' : ''));
    });
    api.loop(function (dt) { var v = rpm.value; if (!v) return; satA -= v * 6 * I_WHEEL / I_SAT * dt; wheelA += v * 6 / 200 * dt; draw(); });
  });

  /* =====================================================================================
     6. Saturation and momentum dumping.
     ===================================================================================== */
  Campus.sim('t4-desat', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.72 : 0.44), T = 48;                 // hours on the time axis
    var tq = api.slider({ label: 'מומנט ההפרעה', min: 20, max: 500, step: 10, value: 100, unit: 'מיליוניות נ·מ', digits: 0 });
    var dump = api.toggle({ label: 'פריקה במוטות מגנטיים', value: false });
    var out = api.readout();
    api.note('ההפרעה כאן קבועה בגודלה ובכיוונה. במציאות חלק ממנה מתהפך במהלך ההקפה ומתבטל, ורק החלק הקבוע מצטבר. המוטות המגנטיים מפעילים 300 מיליוניות ניוטון·מטר, כשהגלגל עובר חצי מהמהירות המרבית.');
    api.onState(function (s) { if (s.tq != null) tq.set(s.tq); if (s.dump != null) dump.set(s.dump); });
    /* The saturation point: dragging it along the saturation line finds the disturbance that saturates the wheel at that hour.
       Same integration as the drawing below; shown only when the wheel saturates within the 48 hours. */
    var memo = {};
    function satAt(q, on) {
      var key = q + '|' + on; if (key in memo) return memo[key];
      var up = q * 1e-6 / I_WHEEL * 3600 * 60 / (2 * Math.PI), down = MTQ * 1e-6 / I_WHEEL * 3600 * 60 / (2 * Math.PI), dt = 0.02, r = 0, dm = false, t;
      for (t = dt; t <= T + 1e-9; t += dt) {
        if (on) { if (r >= RPM_MAX / 2) dm = true; if (r <= RPM_MAX / 12) dm = false; }
        r = K.clamp(r + (up - (dm ? down : 0)) * dt, 0, RPM_MAX);
        if (r >= RPM_MAX) return (memo[key] = t);
      }
      return (memo[key] = null);
    }
    function satPt(q) { var s = satAt(q, dump.value), x0 = 52, x1 = cv.w - 14, y0 = 14, y1 = cv.h - 34; return [s == null ? 1e5 : x0 + s / T * (x1 - x0), y1 - RPM_MAX / 7000 * (y1 - y0)]; }
    var hand = api.grab(cv, [{ color: C.d, off: function () { return satAt(tq.value, dump.value) == null; }, at: function () { return satPt(tq.value); },
      set: function (x, y) { tq.set(K.clamp(Math.round(api.nearest(function (q) { return satPt(Math.round(q / 10) * 10); }, 20, 500, 48, x, y) / 10) * 10, 20, 500)); } }],
      { hint: 'גררו את נקודת הרוויה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 52, x1 = w - 14, y0 = 14, y1 = h - 34, k, v;
      function X(t) { return x0 + t / T * (x1 - x0); } function Y(r) { return y1 - r / 7000 * (y1 - y0); }
      ctx.clearRect(0, 0, w, h); frame(ctx, x0, y0, x1, y1, C);
      for (v = 0; v <= 6000; v += 2000) { K.line(ctx, x0, Y(v), x1, Y(v), 'rgba(255,255,255,0.07)', 1); K.text(ctx, fmt(v), x0 - 6, Y(v), C.muted, K.NUMS, 'right'); }
      for (v = 0; v <= T; v += 12) K.text(ctx, String(v), X(v), y1 + 13, C.muted, K.NUMS);
      K.text(ctx, 'שעות', (x0 + x1) / 2, y1 + 27, C.muted, K.SMALL, 'center', true);
      K.line(ctx, x0, Y(RPM_MAX), x1, Y(RPM_MAX), C.d, 2, [6, 4]); K.text(ctx, 'רוויה', x1 - 8, Y(RPM_MAX) - 11, C.d, K.SMALL, 'right', true);
      K.text(ctx, 'מהירות הגלגל, סל"ד', x0 + 8, y0 + 13, C.b, K.SMALL, 'left', true);
      /* integrate the wheel speed: rpm per hour = torque / I_wheel, converted */
      var up = tq.value * 1e-6 / I_WHEEL * 3600 * 60 / (2 * Math.PI), down = MTQ * 1e-6 / I_WHEEL * 3600 * 60 / (2 * Math.PI), dt = 0.02, r = 0, on = false, sat = null, t, pr = 0, pt = 0;
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(X(0), Y(0));
      for (t = dt; t <= T + 1e-9; t += dt) {
        if (dump.value) { if (r >= RPM_MAX / 2) on = true; if (r <= RPM_MAX / 12) on = false; }
        r = K.clamp(r + (up - (on ? down : 0)) * dt, 0, RPM_MAX);
        if (r >= RPM_MAX && sat == null) sat = t;
        ctx.lineTo(X(t), Y(r));
      }
      ctx.stroke(); ctx.restore();
      if (sat != null) { K.dot(ctx, X(sat), Y(RPM_MAX), 5, C.d); K.line(ctx, X(sat), Y(RPM_MAX), X(sat), y1, C.d + '88', 1, [3, 4]); }
      hand.paint(ctx);
      var hrs = RPM_MAX / up, orbits = hrs * 60 / T_ORB;
      out.set('הפרעה של <b>' + fmt(tq.value) + ' מיליוניות ניוטון·מטר</b> דוחפת את הלוויין בלי הפסקה, ו<span class=\'c-b\'>הגלגל</span> מאיץ כדי לבלום אותה. ' +
        (!dump.value ? 'אחרי <b>' + fmt(hrs, 1) + ' שעות</b>, כ-' + fmt(orbits) + ' הקפות, הוא מגיע ל<span class=\'c-d\'>רוויה</span>: אין לו לאן להאיץ, והלוויין מתחיל להסתובב.' :
          sat == null ? 'המוטות המגנטיים פורקים את התנע ' + (tq.value < MTQ ? 'מהר יותר משהוא נצבר' : 'באותו קצב שבו הוא נצבר') + ', והגלגל לא מגיע לרוויה. בלי טיפת דלק.' :
          'ההפרעה חזקה מהמוטות המגנטיים: גם איתם הגלגל מגיע לרוויה, אחרי <b>' + fmt(sat, 1) + ' שעות</b>. במצב כזה פורקים במנועי הכוון.'));
    });
  });

  /* ---------- glossary visuals ---------- */
  Campus.gloss('g-rpy', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), rot = H.orbit3d(api, cv);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h);
      var P = H.proj(api, { scale: Math.min(w * 0.14, h * 0.2), cx: w * 0.5, cy: h * 0.42, rot: rot });
      H.satModel(ctx, P, null, C, { viewDir: H.viewDir(null, null, rot) }); H.triad(ctx, P, null, { C: C, len: 2.0, w: 2.5, names: ['φ', 'θ', 'ψ'] });
    });
  });
  Campus.gloss('g-star', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), ST = [[0.12, 0.3, 2], [0.22, 0.72, 1.4], [0.33, 0.18, 1.2], [0.42, 0.55, 2.4], [0.5, 0.3, 1.5], [0.58, 0.75, 1.8], [0.66, 0.42, 2.2], [0.74, 0.2, 1.3], [0.82, 0.62, 1.6], [0.9, 0.35, 1.2], [0.47, 0.82, 1.1], [0.28, 0.45, 1.6]];
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k, a, b, box = [w * 0.36, h * 0.16, w * 0.4, h * 0.68], inb = [];
      ctx.clearRect(0, 0, w, h);
      ST.forEach(function (s) { var x = s[0] * w, y = s[1] * h, inside = x > box[0] && x < box[0] + box[2] && y > box[1] && y < box[1] + box[3]; K.dot(ctx, x, y, s[2], inside ? C.text : C.muted); if (inside) inb.push([x, y]); });
      for (k = 1; k < inb.length; k++) { a = inb[k - 1]; b = inb[k]; K.line(ctx, a[0], a[1], b[0], b[1], C.c + 'aa', 1.2); }
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(box[0], box[1], box[2], box[3]); ctx.restore();
    });
  });
  Campus.gloss('g-wheel', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), sa = 0, wa = 0;
    function draw() { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); wheelScene(ctx, cv.w / 2, cv.h / 2, Math.min(cv.w * 0.11, cv.h * 0.2), C, sa, wa); }
    api.onDraw(draw); api.loop(function (dt) { sa -= 12 * dt; wa += 150 * dt; draw(); });
  });
  Campus.gloss('g-mtq', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k, cx = w / 2, cy = h / 2, L = Math.min(w * 0.2, h * 0.34), a = 35 * D2R;
      ctx.clearRect(0, 0, w, h);
      for (k = 0; k < 5; k++) K.arrow(ctx, w * 0.08, h * (0.14 + 0.18 * k), w * 0.92, h * (0.14 + 0.18 * k), C.e + '77', 1.5);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-a); ctx.fillStyle = '#000'; ctx.fillRect(-L, -7, 2 * L, 14); ctx.fillStyle = C.b; ctx.fillRect(0, -7, L, 14); ctx.fillStyle = C.a; ctx.fillRect(-L, -7, L, 14); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, L * 1.25, -a + 0.15, -0.12); ctx.stroke(); ctx.restore();
      K.arrow(ctx, cx + L * 1.25 * Math.cos(0.2), cy - L * 1.25 * Math.sin(0.2), cx + L * 1.25, cy - 2, C.c, 2.5);
    });
  });
})();
