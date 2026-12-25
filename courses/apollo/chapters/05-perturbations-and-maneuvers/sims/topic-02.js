/* Chapter 5, topic 2: rotation of the line of apsides, the critical inclination, and the other gravity perturbations. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH05, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var ROS_A = 12000, ROS_E = 0.4;     // km and eccentricity of the orbit integrated in t2-rosette (perigee 829 km, apogee 10,429 km above the ground)
  var ROS_K = 30;                     // the oblateness is multiplied by this in t2-rosette, so five revolutions show the rotation
  var ROS_REVS = 5;
  var I_CRIT = Math.asin(Math.sqrt(0.8)) * R2D;       // 63.435 deg, where 4 - 5 sin^2 i = 0
  var ORBITS = {                      // the orbits offered in t2-rates: name, semi-major axis km, eccentricity
    leo: ['מסלול נמוך בגובה 500 ק"מ', K.RE_EQ + 500, 0],
    mol: ['מסלול מולניה', 26554, 0.737],
    gps: ['מסלול של לווייני GPS', K.RE_EQ + 20200, 0]
  };
  var AM = 0.01;                      // m^2/kg, area-to-mass ratio of the typical satellite in t2-who
  var CR = 1.3;                       // reflectivity coefficient of that satellite (1 = absorbs all light, 2 = perfect mirror)

  function big(x) {                   // "700", "7.4 מיליון", "4.5 מיליארד"
    if (x < 1e4) return fmt(x < 100 ? Math.round(x) : Math.round(x / 10) * 10);
    if (x < 1e6) return fmt(Math.round(x / 1000)) + ' אלף';
    if (x < 1e9) return fmt(x / 1e6, x < 1e7 ? 1 : 0) + ' מיליון';
    if (x < 1e12) return fmt(x / 1e9, x < 1e10 ? 1 : 0) + ' מיליארד';
    return 'יותר מאלף מיליארד';
  }
  function pow10(e) { var sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', t = String(Math.abs(e)), s = '', k; for (k = 0; k < t.length; k++) s += sup[+t[k]]; return '10' + (e < 0 ? '⁻' : '') + s; }

  /* =====================================================================================
     1. The ellipse turns inside its plane: five revolutions around an Earth whose oblateness
        is exaggerated 30 times, integrated numerically and drawn in the plane of the orbit.
     ===================================================================================== */
  Campus.sim('t2-rosette', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.62), clock = 0, cache = null;
    var rp = ROS_A * (1 - ROS_E), ra = ROS_A * (1 + ROS_E), vp = K.vis(rp, ROS_A), T0 = K.period(ROS_A);
    var inc = api.slider({ label: 'נטייה', min: 0, max: 180, step: 0.1, value: 30, unit: '°', digits: 1 });
    var out = api.readout();
    api.note('הפחיסות מוגזמת פי 30, כדי שהסיבוב ייראה כבר בחמש הקפות. המסלול מחושב צעד אחרי צעד מהכוחות, ומצויר במישור שלו, כשקו הצמתים מוחזק במקומו. האליפסה גם "רועדת" מעט בתוך כל הקפה: זו תנודה קצרה שחוזרת על עצמה, ולא מצטברת.');
    api.onState(function (s) { if (s.inc != null) inc.set(s.inc); });
    function compute() {
      if (cache && cache.inc === inc.value) return cache;
      var i0 = K.clamp(inc.value, 0.05, 179.95);                              // at exactly 0 or 180 there is no node to measure from
      var S = H.integrate(H.nodeState(rp, vp, i0), T0 * (ROS_REVS + 0.06), ROS_REVS * 300, ROS_K), pts = [], peri = [], k, s, r, hx, hy, hz, hn, nx, ny, cx, cy, cz, u;
      for (k = 0; k < S.length; k++) {
        s = S[k]; r = Math.sqrt(s[0] * s[0] + s[1] * s[1] + s[2] * s[2]);
        hx = s[1] * s[5] - s[2] * s[4]; hy = s[2] * s[3] - s[0] * s[5]; hz = s[0] * s[4] - s[1] * s[3]; hn = Math.sqrt(hx * hx + hy * hy + hz * hz);
        nx = -hy; ny = hx;                                                    // toward the ascending node
        cx = ny * s[2]; cy = -nx * s[2]; cz = nx * s[1] - ny * s[0];
        u = Math.atan2((cx * hx + cy * hy + cz * hz) / hn, nx * s[0] + ny * s[1]);   // angle from the node, in the plane, in the direction of motion
        pts.push([r, u]);
      }
      for (k = 1; k < pts.length - 1; k++) {
        if (pts[k][0] < pts[k - 1][0] && pts[k][0] <= pts[k + 1][0]) peri.push(pts[k][1] * R2D);
      }
      var un = [0], d;                                                       // unwrap, starting from the perigee the orbit was launched at
      for (k = 0; k < peri.length; k++) { d = K.wrap(peri[k] - un[un.length - 1]); un.push(un[un.length - 1] + d); }
      cache = { inc: inc.value, pts: pts, peri: un, rate: un.length > 1 ? un[un.length - 1] / (un.length - 1) : 0 };
      return cache;
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, Q = compute(), top = nar ? 74 : 12;
      var sc = Math.min((w - 24) / 2, (h - top - 12) / 2) / (ra * 1.02), cx = w / 2, cy = top + (h - top - 12) / 2, k, p, a, b, pts = [];
      ctx.clearRect(0, 0, w, h);
      function XY(r, u) { return [cx + r * sc * Math.cos(u), cy - r * sc * Math.sin(u)]; }
      for (k = 0; k <= 120; k++) { a = TAU * k / 120; pts.push(XY(ROS_A * (1 - ROS_E * ROS_E) / (1 + ROS_E * Math.cos(a)), a)); }
      H.curve(ctx, pts, C.muted, 1.2, [4, 5]);
      K.earthDisc(ctx, cx, cy, K.RE * sc, C);
      pts = Q.pts.map(function (q) { return XY(q[0], q[1]); });
      H.curve(ctx, pts, C.you, 1.8);
      var last = Q.peri[Q.peri.length - 1] * D2R;
      a = XY(rp, last); b = XY(ra, last + Math.PI);
      K.line(ctx, a[0], a[1], b[0], b[1], C.d, 1.5, [6, 4]);
      a = XY(rp, 0); b = XY(ra, Math.PI);
      K.line(ctx, a[0], a[1], b[0], b[1], C.muted + 'aa', 1.2, [2, 4]);
      for (k = 0; k < Q.peri.length; k++) { p = XY(rp, Q.peri[k] * D2R); K.dot(ctx, p[0], p[1], 4.5, k ? C.d : C.text); }
      var n = Math.floor((clock * 0.07) % 1 * (Q.pts.length - 1)), s = Q.pts[n]; p = XY(s[0], s[1]);
      K.sat(ctx, p[0], p[1], C);
      K.legend(ctx, [[C.you, 'המסלול בפועל'], [C.d, 'הפריגיאה, הקפה אחרי הקפה'], [C.muted, 'המסלול סביב כדור מושלם']], w - 10, 16, C);
      var real = K.apsRate(ROS_A, ROS_E, inc.value), fwd = Q.rate > 0;
      if (Math.abs(Q.rate) < 1.2) out.set('בנטייה של <b>' + fmt(inc.value, 1) + '°</b> הפריגיאה נשארת במקומה: האליפסה <b>לא מסתובבת</b>. זו הנטייה הקריטית.');
      else out.set('בנטייה של <b>' + fmt(inc.value, 1) + '°</b> הפריגיאה זזה בכל הקפה כ-<b>' + fmt(Math.abs(Q.rate), 0) + '°</b> ' + (fwd ? '<b>קדימה</b>, בכיוון התנועה של הלוויין' : '<b>אחורה</b>, נגד כיוון התנועה של הלוויין') + '. האליפסה שומרת על הצורה ועל הגודל שלה, ומסתובבת בתוך המישור. במציאות, בלי ההגזמה: <b>' + fmt(Math.abs(real), 2) + '° ביום</b>.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { clock += dt; draw(); });
  });

  /* =====================================================================================
     2. Both rates of the book against inclination: where each one vanishes.
     ===================================================================================== */
  Campus.sim('t2-rates', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.52), orbit = 'leo';
    var inc = api.slider({ label: 'נטייה', min: 0, max: 180, step: 0.1, value: 51.6, unit: '°', digits: 1 });
    var pick = api.choice({ label: 'מסלול', options: [{ value: 'leo', label: 'נמוך, 500 ק"מ' }, { value: 'mol', label: 'מולניה' }, { value: 'gps', label: 'GPS' }], value: 'leo', onChange: function (v) { orbit = v; } });
    var out = api.readout();
    api.note('שתי נוסחאות הספר, לאותו גובה ולאותה אקסצנטריות, בכל הנטיות. שימו לב שהסקאלה של הציר האנכי מתחלפת עם המסלול. במסלול מעגלי אין פריגיאה של ממש, והקצב הכחול מתאר מה יקרה לאליפסה ברגע שהמסלול יתארך מעט.');
    api.onState(function (s) { if (s.orbit != null && ORBITS[s.orbit]) { orbit = s.orbit; pick.set(s.orbit); } if (s.inc != null) inc.set(s.inc); });
    function box() { var O = ORBITS[orbit], u = Math.abs(K.nodeRate(O[1], O[2], 0)); return { x0: 50, y0: cv.w < 480 ? 62 : 16, x1: cv.w - 14, y1: cv.h - 40, xmin: 0, xmax: 180, ymin: -1.3 * u, ymax: 2.2 * u }; }
    /* Both points are handles: dragging either one sideways sets the inclination. Near the dashed lines (63.4°, 90°, 116.6°) it snaps onto them. */
    function setInc(x) {
      var P = H.plot(box()), v = H.step(P.XI(x), 0.1, 0, 180);
      [I_CRIT, 90, 180 - I_CRIT].forEach(function (q) { if (Math.abs(x - P.X(q)) < 6) v = H.step(q, 0.1, 0, 180); });
      inc.set(v);
    }
    function pt(fn) { var O = ORBITS[orbit], P = H.plot(box()); return [P.X(inc.value), P.Y(fn(O[1], O[2], inc.value))]; }
    var hand = api.grab(cv, [{ color: C.b, at: function () { return pt(K.nodeRate); }, set: setInc }, { color: C.a, at: function () { return pt(K.apsRate); }, set: setInc }],
      { hint: 'גררו את הנקודות ימינה או שמאלה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, O = ORBITS[orbit], u = Math.abs(K.nodeRate(O[1], O[2], 0));
      var o = box(), P = H.plot(o), k, v, pts;
      var steps = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 4, 5, 10], st = steps[0];
      for (k = 0; k < steps.length; k++) { st = steps[k]; if (3.5 * u / st <= 7) break; }
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      for (v = Math.ceil(o.ymin / st) * st; v <= o.ymax + 1e-9; v += st) {
        K.line(ctx, o.x0, P.Y(v), o.x1, P.Y(v), Math.abs(v) < 1e-9 ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.07)', 1);
        K.text(ctx, (v > 1e-9 ? '+' : '') + fmt(Math.abs(v) < 1e-9 ? 0 : v, st < 0.1 ? 2 : st < 1 ? 1 : 0) + '°', o.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right');
      }
      [0, 30, 60, 90, 120, 150, 180].forEach(function (q) {
        K.line(ctx, P.X(q), o.y1, P.X(q), o.y1 + 4, C.muted, 1);
        K.text(ctx, q + '°', q === 180 ? o.x1 + 10 : P.X(q), o.y1 + 14, C.muted, K.NUMS, q === 180 ? 'right' : 'center');
      });
      K.text(ctx, 'נטיית המסלול', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      [[I_CRIT, C.a], [90, C.b], [180 - I_CRIT, C.a]].forEach(function (q) {
        K.line(ctx, P.X(q[0]), o.y0, P.X(q[0]), o.y1, q[1] + '66', 1, [3, 4]);
        K.text(ctx, fmt(q[0], q[0] === 90 ? 0 : 1) + '°', P.X(q[0]), o.y0 + 9, q[1], K.NUMS);
      });
      pts = []; for (k = 0; k <= 90; k++) pts.push([P.X(k * 2), P.Y(K.nodeRate(O[1], O[2], k * 2))]);
      H.curve(ctx, pts, C.b, 2.5);
      pts = []; for (k = 0; k <= 90; k++) pts.push([P.X(k * 2), P.Y(K.apsRate(O[1], O[2], k * 2))]);
      H.curve(ctx, pts, C.a, 2.5);
      var dn = K.nodeRate(O[1], O[2], inc.value), da = K.apsRate(O[1], O[2], inc.value), x = P.X(inc.value);
      K.line(ctx, x, o.y0, x, o.y1, C.text + '66', 1, [2, 4]);
      K.dot(ctx, x, P.Y(dn), 5.5, C.b); K.ring(ctx, x, P.Y(dn), 5.5, C.text, 1.5);
      K.dot(ctx, x, P.Y(da), 5.5, C.a); K.ring(ctx, x, P.Y(da), 5.5, C.text, 1.5);
      K.legend(ctx, [[C.b, 'סיבוב מישור המסלול (Ω), מעלות ביום'], [C.a, 'סיבוב האליפסה במישור (ω), מעלות ביום']], nar ? w - 10 : o.x1 - 10, nar ? 16 : o.y0 + 34, C);
      hand.paint(ctx);
      var dg = u < 1 ? 3 : 2, zn = Math.abs(dn) < u * 0.004, za = Math.abs(da) < u * 0.006;
      out.set('ב' + O[0] + ', בנטייה של <b>' + fmt(inc.value, 1) + '°</b>: מישור המסלול ' +
        (zn ? '<b>לא מסתובב</b>' : 'מסתובב <b>' + fmt(Math.abs(dn), dg) + '° ביום ' + (dn < 0 ? 'מערבה' : 'מזרחה') + '</b>') + ', והאליפסה ' +
        (za ? '<b>לא מסתובבת</b> בתוך המישור. זו הנטייה הקריטית.' : 'מסתובבת בתוך המישור <b>' + fmt(Math.abs(da), dg) + '° ביום ' + (da > 0 ? 'קדימה' : 'אחורה') + '</b>.'));
    });
  });

  /* =====================================================================================
     3. Who rules where: the size of each perturbing acceleration against altitude.
     ===================================================================================== */
  function accels(hkm, f) {          // m/s^2
    var r = K.RE + hkm, v = K.vcirc(r);
    return {
      g: K.MU / (r * r) * 1000,
      j2: H.bulgePull(r, 45).side,
      moon: 2 * H.GM_MOON * r / Math.pow(H.D_MOON, 3) * 1000,
      sun: 2 * H.GM_SUN * r / Math.pow(H.AU, 3) * 1000,
      drag: 0.5 * H.rho(hkm, f) * v * v * 1e6 * H.CD * AM,
      srp: H.P_SUN * CR * AM
    };
  }
  Campus.sim('t2-who', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.05 : 0.68), f = H.F_MID;
    var alt = K.altSlider(api, { min: 200, max: 40000, value: 420, label: 'גובה' });
    var act = api.choice({ label: 'פעילות השמש', options: [{ value: 'low', label: 'שקטה' }, { value: 'mid', label: 'בינונית' }, { value: 'high', label: 'סוערת' }], value: 'mid', onChange: function (v) { f = v === 'low' ? H.F_LOW : v === 'high' ? H.F_HIGH : H.F_MID; } });
    var out = api.readout();
    api.note('הערך הגדול ביותר של כל תאוצה, ללוויין טיפוסי: מטר רבוע אחד של שטח לכל 100 ק"ג. שני הצירים לוגריתמיים: כל שנתה בציר האנכי היא פי 100. גודל התאוצה אינו כל הסיפור: חשוב גם אם ההשפעה מצטברת או מתבטלת, ועל כך בטקסט.');
    api.onState(function (s) {
      if (s.h != null) alt.set(s.h);
      if (s.f != null) { act.set(s.f); f = s.f === 'low' ? H.F_LOW : s.f === 'high' ? H.F_HIGH : H.F_MID; }
    });
    var ROWS = [['g', 'הכבידה של כדור הארץ', 'text'], ['j2', 'הפחיסות', 'b'], ['moon', 'הירח', 'e'], ['sun', 'השמש', 'you'], ['srp', 'לחץ קרינת השמש', 'd'], ['drag', 'הגרר', 'c']];
    function box() { return { x0: 50, y0: cv.w < 480 ? 122 : 70, x1: cv.w - 14, y1: cv.h - 40, xmin: 200, xmax: 40000, xlog: true, ymin: 1e-10, ymax: 30, ylog: true }; }
    /* The dashed altitude line is a handle along its whole height (the ring sits on the oblateness point): dragging it sideways sets the
       altitude, and it snaps onto the altitudes the text visits. */
    var SNAP = [420, 800, 20200, 35786];
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(alt.h), P.Y(accels(alt.h, f).j2)]; },
      hit: function (x, y) { var o = box(); return y < o.y0 || y > o.y1 ? Infinity : Math.abs(x - H.plot(o).X(alt.h)); },
      set: function (x) { var P = H.plot(box()), v = H.tidyAlt(P.XI(x)); SNAP.forEach(function (q) { if (Math.abs(x - P.X(q)) < 6) v = q; }); alt.set(K.clamp(v, 200, 40000)); } }],
      { hint: 'גררו את קו הגובה ימינה או שמאלה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, o = box(), P = H.plot(o), k, e, pts, x;
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, o, C);
      for (e = -10; e <= 0; e += 2) { K.line(ctx, o.x0, P.Y(Math.pow(10, e)), o.x1, P.Y(Math.pow(10, e)), 'rgba(255,255,255,0.07)', 1); K.text(ctx, e === 0 ? '1' : pow10(e), o.x0 - 6, P.Y(Math.pow(10, e)), C.muted, K.NUMS, 'right'); }
      [200, 500, 1000, 2000, 5000, 10000, 20000, 40000].forEach(function (q) {
        K.line(ctx, P.X(q), o.y1, P.X(q), o.y1 + 4, C.muted, 1);
        if (q === 40000) K.text(ctx, fmt(q), o.x1 + 10, o.y1 + 14, C.muted, K.NUMS, 'right');
        else if (q === 20000 && o.x1 - P.X(q) < 72) return;                                     // its number would touch the last one
        else if (!nar || q === 200 || q === 1000 || q === 10000) K.text(ctx, fmt(q), P.X(q), o.y1 + 14, C.muted, K.NUMS);
      });
      K.text(ctx, 'גובה המסלול, ק"מ', (o.x0 + o.x1) / 2, o.y1 + 31, C.muted, K.SMALL, 'center', true);
      K.tag(ctx, 'תאוצה, מ/ש²', o.x0 + 8, o.y1 - 12, C.muted, K.SMALL, 'left', true);
      ROWS.forEach(function (row) {
        pts = [];
        for (k = 0; k <= 100; k++) { x = 200 * Math.pow(200, k / 100); e = accels(x, f)[row[0]]; if (e >= o.ymin) pts.push([P.X(x), P.Y(e)]); }
        H.curve(ctx, pts, C[row[2]], row[0] === 'g' ? 1.6 : 2.4, row[0] === 'g' ? [5, 4] : null);
      });
      var A = accels(alt.h, f), xs = P.X(alt.h);
      K.line(ctx, xs, o.y0, xs, o.y1, C.text + '66', 1, [2, 4]);
      ROWS.forEach(function (row) { if (A[row[0]] >= o.ymin) { K.dot(ctx, xs, P.Y(A[row[0]]), 4.5, C[row[2]]); K.ring(ctx, xs, P.Y(A[row[0]]), 4.5, C.text, 1.2); } });
      var LEG = ROWS.map(function (row) { return [C[row[2]], row[1]]; });
      if (nar) K.legend(ctx, LEG, w - 10, 14, C);
      else { K.legend(ctx, LEG.slice(0, 3), o.x1 - 10, 14, C); K.legend(ctx, LEG.slice(3), o.x1 - 230, 14, C); }   // above the plot, in two columns, so no curve runs through it
      hand.paint(ctx);
      var list = ROWS.slice(1).map(function (row) { return [row[1], A[row[0]]]; }).sort(function (p, q) { return q[1] - p[1]; });
      out.set('בגובה <b>' + fmt(alt.h) + ' ק"מ</b> ההפרעה הגדולה ביותר היא <b>' + list[0][0] + '</b>, חלשה מהכבידה פי <b>' + big(A.g / list[0][1]) + '</b>. אחריה, לפי הסדר: ' +
        list.slice(1).map(function (p) { return A.g / p[1] > 1e12 ? p[0] + ' (זניח לגמרי)' : p[0] + ' (פי <b>' + big(A.g / p[1]) + '</b>)'; }).join(', ') + '.');
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  /* Line of apsides: the ellipse turns slowly in its plane; the inclination sets direction and pace. */
  Campus.gloss('g-apsides', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), ang = 0.5;
    var inc = api.slider({ label: 'נטייה', min: 0, max: 180, step: 1, value: 30, unit: '°', digits: 0 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2 + 16, a = Math.min(w, h - 40) * 0.36, e = 0.55, b = a * Math.sqrt(1 - e * e), k, t, pts = [], c = Math.cos(ang), s = Math.sin(ang);
      ctx.clearRect(0, 0, w, h);
      function XY(x, y) { return [cx + x * c - y * s, cy - (x * s + y * c)]; }
      for (k = 0; k <= 80; k++) { t = TAU * k / 80; pts.push(XY(a * Math.cos(t) - a * e, b * Math.sin(t))); }
      var p1 = XY(a * (1 - e), 0), p2 = XY(-a * (1 + e), 0);
      K.line(ctx, p1[0], p1[1], p2[0], p2[1], C.d, 1.8, [5, 4]);
      H.curve(ctx, pts, C.you, 2.2);
      K.earthDisc(ctx, cx, cy, a * 0.2, C);
      K.dot(ctx, p1[0], p1[1], 4.5, C.d); K.dot(ctx, p2[0], p2[1], 4.5, C.d);
      K.dot(ctx, p1[0], p1[1], 4.5, C.c);
      K.legend(ctx, [[C.c, 'פריגיאה'], [C.d, 'אפוגיאה']], w - 4, 10, C);
    }
    api.onDraw(draw);
    api.loop(function (dt) { var s = Math.sin(inc.value * D2R); ang += dt * 0.12 * (4 - 5 * s * s); draw(); });
  });
  /* Critical inclination: the sign of the rotation of the ellipse against inclination. */
  Campus.gloss('g-crit', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    var inc = api.slider({ label: 'נטייה', min: 0, max: 180, step: 0.1, value: 63.4, unit: '°', digits: 1 });
    function box() { return { x0: 14, y0: 26, x1: cv.w - 14, y1: cv.h - 26, xmin: 0, xmax: 180, ymin: -1.6, ymax: 4.4 }; }
    /* The point slides along the curve (inclination); it snaps onto the two critical inclinations. */
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()), q = Math.sin(inc.value * D2R); return [P.X(inc.value), P.Y(4 - 5 * q * q)]; },
      set: function (x) {
        var P = H.plot(box()), v = H.step(P.XI(x), 0.1, 0, 180);
        [I_CRIT, 180 - I_CRIT].forEach(function (q) { if (Math.abs(x - P.X(q)) < 6) v = H.step(q, 0.1, 0, 180); });
        inc.set(v);
      } }], { hint: 'גררו את הנקודה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), pts = [], k, s, v;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, o.x0, P.Y(0), o.x1, P.Y(0), 'rgba(255,255,255,0.35)', 1);
      for (k = 0; k <= 90; k++) { s = Math.sin(k * 2 * D2R); pts.push([P.X(k * 2), P.Y(4 - 5 * s * s)]); }
      H.curve(ctx, pts, C.a, 2.5);
      [I_CRIT, 180 - I_CRIT].forEach(function (q) { K.line(ctx, P.X(q), o.y0, P.X(q), o.y1, C.d + '88', 1, [3, 4]); K.text(ctx, fmt(q, 1) + '°', P.X(q), o.y1 + 12, C.d, K.NUMS); });
      s = Math.sin(inc.value * D2R); v = 4 - 5 * s * s;
      K.dot(ctx, P.X(inc.value), P.Y(v), 6, C.you);
      K.text(ctx, Math.abs(v) < 0.02 ? 'האליפסה לא מסתובבת' : v > 0 ? 'הפריגיאה נעה קדימה' : 'הפריגיאה נעה אחורה', w / 2, 12, Math.abs(v) < 0.02 ? C.d : C.text, K.SMALL, 'center', true);
      hand.paint(ctx);
    });
  });
  /* Third body: the difference between the Moon's pull on the satellite and its pull on Earth stretches the orbit along the Moon's line. */
  Campus.gloss('g-third', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66);
    var dir = api.slider({ label: 'כיוון הירח', min: 0, max: 360, step: 5, value: 30, unit: '°', digits: 0 });
    /* The Moon is a handle: drag it round the Earth. */
    var hand = api.grab(cv, [{ color: C.e, at: function () { var R = Math.min(cv.w, cv.h) * 0.3, m = dir.value * D2R; return [cv.w / 2 + Math.cos(m) * R * 1.62, cv.h / 2 - Math.sin(m) * R * 1.62]; },
      set: function (x, y) { var a = Math.atan2(cv.h / 2 - y, x - cv.w / 2) * R2D; dir.set(H.step((a + 360) % 360, 5, 0, 360)); } }], { hint: 'גררו את הירח' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.3, m = dir.value * D2R, mx = Math.cos(m), my = -Math.sin(m), k, t, px, py, d, L = R * 0.36;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, cx - mx * R * 1.55, cy - my * R * 1.55, cx + mx * R * 1.55, cy + my * R * 1.55, C.e + '66', 1, [3, 5]);
      K.earthDisc(ctx, cx, cy, R * 0.34, C);
      K.ring(ctx, cx, cy, R, C.you, 1.8);
      for (k = 0; k < 8; k++) {
        t = TAU * k / 8; px = Math.cos(t); py = -Math.sin(t); d = px * mx + py * my;      // tidal field: 3 (r.m) m - r, in units of GM r / d^3
        K.arrow(ctx, cx + px * R, cy + py * R, cx + px * R + (3 * d * mx - px) * L * 0.5, cy + py * R + (3 * d * my - py) * L * 0.5, C.e, 2.2);
      }
      K.dot(ctx, cx + mx * R * 1.62, cy + my * R * 1.62, 7, C.e);
      K.text(ctx, 'אל הירח', cx + mx * R * 1.62, cy + my * R * 1.62 + (my > 0 ? -15 : 15), C.e, K.SMALL, 'center', true);
      hand.paint(ctx);
    });
  });
})();
