/* Space engineering, chapter 2, topic 5: launchers. The gravity loss and the launch site; the stages, the way up and the steering are in c5-topic-05.js.
   Needs sims/00-kit.js (window.HN02) and the course kit (window.ApolloKit). Fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, D2R = Math.PI / 180;

  /* =====================================================================================
     1. The gravity loss: a stage that climbs straight up, at different thrust-to-weight ratios.
     ===================================================================================== */
  Campus.sim('t5-gravity', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.48), CEX = 3000, RAT = 4, p = 1, run = false, mode = 'f';
    var tw = api.slider({ label: 'יחס דחף למשקל בהמראה', min: 1, max: 4, step: 0.05, value: 1.3, digits: 2, onInput: function () { start(); } });
    var mc = api.choice({ label: 'איך המנוע דוחף', options: [{ value: 'f', label: 'דחף קבוע' }, { value: 'hover', label: 'ריחוף במקום' }], value: 'f', onChange: function (v) { mode = v; start(); } });
    api.button('הדלקה', function () { start(); });
    var out = api.readout();
    api.note('שלב שמהירות הפליטה שלו 3,000 מטר בשנייה, ו-75% מהמסה שלו דלק, עולה ישר למעלה. הקו המקווקו: המהירות שהדלק היה נותן בלי כבידה. הקו המלא: המהירות שיש לו באמת. בלי אוויר.');
    api.onState(function (s) { if (s.tw) tw.set(s.tw); if (s.mode) { mode = s.mode; mc.set(s.mode); } start(); });
    function start() { p = H.STILL ? 1 : 0; run = !H.STILL; api.redraw(); }
    api.loop(function (dt) { if (!run) return; p += dt / 2.5; if (p >= 1) { p = 1; run = false; } api.redraw(); });
    function model() {
      var f = 1 - 1 / RAT, ideal = CEX * Math.log(RAT), g = H.G0;
      if (mode === 'hover') { var tb = CEX / g * Math.log(RAT); return { tb: tb, ideal: ideal, vid: function (t) { return g * t; }, v: function () { return 0; } }; }
      var T = tw.value * g, tb2 = f * CEX / T;                       // T: thrust per unit of starting mass
      return { tb: tb2, ideal: ideal, vid: function (t) { return -CEX * Math.log(1 - T * t / CEX); }, v: function (t) { return -CEX * Math.log(1 - T * t / CEX) - g * t; } };
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, M = model();
      ctx.clearRect(0, 0, w, h);
      var o = { x0: nar ? 44 : 60, x1: w - 14, y0: 18, y1: h - 40, xmin: 0, xmax: 450, ymin: 0, ymax: 4500, xt: [0, 100, 200, 300, 400], yt: [0, 1000, 2000, 3000, 4000] }, P = H.plot(o);
      H.grid(ctx, o, C); H.frame(ctx, o, C);
      H.ticks(ctx, o, C, function (v) { return K.fmt(v); }, function (v) { return K.fmt(v / 1000); });
      K.text(ctx, 'מהירות (ק"מ/ש)', 8, 8, C.muted, K.SMALL, 'left', true);
      K.text(ctx, 'זמן מההמראה (שניות)', (o.x0 + o.x1) / 2, o.y1 + 30, C.muted, K.SMALL, 'center', true);
      var tn = M.tb * p, n = 80, k, A = [], B = [];
      for (k = 0; k <= n; k++) { var t = tn * k / n; A.push([P.X(t), P.Y(M.vid(t))]); B.push([P.X(t), P.Y(Math.max(0, M.v(t)))]); }
      ctx.save(); ctx.fillStyle = (C.bad || C.d) + '33'; ctx.beginPath(); ctx.moveTo(A[0][0], A[0][1]);
      A.forEach(function (q) { ctx.lineTo(q[0], q[1]); }); for (k = B.length - 1; k >= 0; k--) ctx.lineTo(B[k][0], B[k][1]); ctx.closePath(); ctx.fill(); ctx.restore();
      H.curve(ctx, A, C.c, 2.5, [7, 5]); H.curve(ctx, B, C.you, 3.5);
      var last = M.tb * p, vl = M.v(last), vi = M.vid(last);
      K.dot(ctx, P.X(last), P.Y(vl), 5, C.you);
      if (vi - vl > 500) K.text(ctx, 'הפסד הכבידה', P.X(last) - 8, P.Y((vi + vl) / 2), C.bad || C.d, K.SMALL, 'right', true);
      K.text(ctx, 'בלי כבידה', P.X(last) - 8, P.Y(vi) - 12, C.c, K.SMALL, 'right', true);
      var loss = M.ideal - M.v(M.tb);
      if (p < 1) { out.set('המנוע בוער... ' + H.span(last)); return; }
      out.set(mode === 'hover'
        ? 'השלב מרחף במקום ' + H.span(M.tb) + '. הדלק נתן ' + K.fmt(M.ideal, 0) + ' מטר בשנייה, <b>וכולם הלכו על הכבידה</b>: הוא נשאר בלי מהירות בכלל.'
        : 'המנוע בער ' + H.span(M.tb) + '. הדלק נתן ' + K.fmt(M.ideal, 0) + ' מטר בשנייה, והשלב נשאר עם ' + K.fmt(M.v(M.tb), 0) + '. הכבידה לקחה <b>' + K.fmt(loss, 0) + '</b> (' + K.fmt(loss / M.ideal * 100, 0) + '%): תאוצת הכבידה כפול זמן הבעירה.');
    });
  });

  /* =====================================================================================
     2. The launch site: what Earth's rotation gives in the launch direction, and the inclination you get.
     ===================================================================================== */
  var SITES = [   // [name, latitude, longitude]
    ['קורו, גיאנה הצרפתית', 5.2, -52.8],
    ['ונצ\u05f3אנג, סין', 19.6, 110.9],
    ['כף קנוורל, פלורידה', 28.5, -80.6],
    ['ונדנברג, קליפורניה', 34.7, -120.6],
    ['בייקונור, קזחסטן', 45.6, 63.3]
  ];
  /* A point at angular distance d (deg) from (lat, lon) along the azimuth az (deg from north, clockwise). */
  function along(lat, lon, az, d) {
    var p = lat * D2R, a = az * D2R, s = d * D2R;
    var p2 = Math.asin(Math.sin(p) * Math.cos(s) + Math.cos(p) * Math.sin(s) * Math.cos(a));
    var l2 = lon + Math.atan2(Math.sin(a) * Math.sin(s) * Math.cos(p), Math.cos(s) - Math.sin(p) * Math.sin(p2)) / D2R;
    return [p2 / D2R, l2];
  }
  Campus.sim('t5-site', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.1 : 0.5), si = 2;
    var sc = api.choice({ label: 'אתר השיגור', options: SITES.map(function (s, k) { return { value: k, label: s[0].split(',')[0] }; }), value: 2, onChange: function (v) { si = +v; } });
    var sa = api.slider({ label: 'כיוון השיגור, מהצפון', min: 0, max: 359, step: 1, value: 90, unit: 'מעלות', digits: 0 });
    var out = api.readout();
    api.note('90 מעלות הם מזרח, 180 דרום ו-270 מערב. הקו הזהב: המישור של המסלול שמתקבל, כפי שהוא עובר מעל כדור הארץ. החץ הכתום: המהירות שהקרקע כבר נותנת למשגר, מזרחה.');
    api.onState(function (s) { if (s.site != null) { si = s.site; sc.set(s.site); } if (s.az != null) sa.set(s.az); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 520, S = SITES[si], lat = S[1], lon = S[2], az = sa.value;
      ctx.clearRect(0, 0, w, h);
      var R = nar ? Math.min(w * 0.42, h * 0.3, Math.max(50, (h - 176) / 2)) : Math.min(h * 0.44, w * 0.24), gx = nar ? w / 2 : w * 0.3, gy = nar ? R + 14 : h / 2;
      var G = K.globe(ctx, gx, gy, R, C, { lat0: lat * 0.6, lon0: lon + 15 });
      var eq = [], k; for (k = -180; k <= 180; k += 3) eq.push([0, k]);
      G.path(eq, C.c + 'aa', 1.5, { dash: [4, 4] });
      var orb = []; for (k = -180; k <= 180; k += 2) orb.push(along(lat, lon, az, k));
      G.path(orb, C.you, 2.5, { back: C.you + '40' });
      var s0 = G.P(lat, lon), sE = G.P.apply(null, along(lat, lon, 90, 16 * Math.cos(lat * D2R))), dir = G.P.apply(null, along(lat, lon, az, 16));
      K.arrow(ctx, s0.x, s0.y, sE.x, sE.y, C.a, 3);
      K.arrow(ctx, s0.x, s0.y, dir.x, dir.y, C.you, 3);
      K.dot(ctx, s0.x, s0.y, 6, C.text); K.dot(ctx, s0.x, s0.y, 3.5, C.b);
      var inc = Math.acos(K.clamp(Math.cos(lat * D2R) * Math.sin(az * D2R), -1, 1)) / D2R;
      var vr = H.V_EQ * Math.cos(lat * D2R), help = vr * Math.sin(az * D2R);
      /* the help from the ground, as a bar from -465 to +465 */
      var bx = nar ? 24 : w * 0.6, bw = nar ? w - 48 : w * 0.36, by = nar ? gy + R + 40 : h * 0.3, mid = bx + bw / 2, X = function (v) { return mid + v / H.V_EQ * bw / 2; };
      K.text(ctx, 'המהירות שהקרקע נותנת בכיוון השיגור', bx + bw, by - 18, C.muted, K.SMALL, 'right', true);
      H.rect(ctx, bx, by, bw, 14, C.line + '44');
      H.rect(ctx, Math.min(mid, X(help)), by, Math.abs(X(help) - mid), 14, help >= 0 ? C.a : (C.bad || C.d));
      K.line(ctx, mid, by - 4, mid, by + 18, C.muted, 1);
      K.text(ctx, '+465', bx + bw, by + 30, C.muted, K.NUMS, 'right'); K.text(ctx, '0', mid, by + 30, C.muted, K.NUMS, 'center'); K.text(ctx, '−465', bx, by + 30, C.muted, K.NUMS, 'left');
      K.text(ctx, (help >= 0 ? '+' : '') + K.fmt(help, 0) + ' מ/ש', K.clamp(X(help), bx + 40, bx + bw - 40), by + 50, help >= 0 ? C.a : (C.bad || C.d), K.LABEL, 'center', true);
      var iy = by + 88;
      K.text(ctx, 'הנטייה של המסלול: ' + K.fmt(inc, 1) + '°', bx + bw, iy, C.you, K.LABEL, 'right', true);
      K.text(ctx, 'הנטייה הקטנה ביותר מכאן: ' + K.fmt(lat, 1) + '°', bx + bw, iy + 22, C.muted, K.SMALL, 'right', true);
      var txt = 'מ' + S[0] + ', קו רוחב ' + K.fmt(lat, 1) + '°, הקרקע נעה מזרחה ב-' + K.fmt(vr, 0) + ' מטר בשנייה. ';
      if (help > 5) txt += 'בכיוון הזה המשגר מקבל ממנה <b>' + K.fmt(help, 0) + '</b> מטר בשנייה במתנה, ומגיע לנטייה של ' + K.fmt(inc, 1) + '°.';
      else if (help < -5) txt += 'בכיוון הזה הוא צריך קודם לבטל אותה: <b>' + K.fmt(-help, 0) + '</b> מטר בשנייה נוספים, למסלול בנטייה של ' + K.fmt(inc, 1) + '°.';
      else txt += 'בכיוון הזה הסיבוב כמעט לא עוזר ולא מפריע: מסלול קוטבי, בנטייה של ' + K.fmt(inc, 1) + '°.';
      out.set(txt);
    });
  });
})();
