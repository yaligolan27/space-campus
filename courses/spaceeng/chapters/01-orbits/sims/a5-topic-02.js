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

  /* =====================================================================================
     2. Both rates of the book against inclination: where each one vanishes.
     ===================================================================================== */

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
  Campus.sim('t8-who', function (host, api) {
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
      K.tag(ctx, 'תאוצה, מ/ש²', nar ? 14 : o.x0 + 8, nar ? o.y0 - 16 : o.y1 - 12, C.muted, K.SMALL, 'left', true);   // phone: above the axis, clear of the drag curve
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
  /* Critical inclination: the sign of the rotation of the ellipse against inclination. */
  /* Third body: the difference between the Moon's pull on the satellite and its pull on Earth stretches the orbit along the Moon's line. */
  Campus.gloss('g-third-b', function (host, api) {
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
