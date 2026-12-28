/* Chapter 6, topic 3: reference frames (Cartesian basics, ECI, ECEF, the orbital frame, the body frame). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH06, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D;
  /* ---- constants ---- */
  var SITE = { lat: 32.08, lon: 34.78 };                    // Tel Aviv
  var GEO_LON = 34.78;                                       // deg east, a geostationary satellite on the site's meridian
  var RATE = 360 * 3600 / K.T_SID;                           // deg per hour, Earth's rotation: 15.041
  var PLANE = 115;                                           // deg, direction of the polar orbit plane in the inertial frame
  var A_DEMO = 2 * K.RE, E_DEMO = 0.4;                       // km, the demo orbit of t3-lvlh and the eccentricity of its elliptical variant
  var P_W = [4, 3];                                          // the fixed point of t3-origin

  function axis2(ctx, x, y, ang, len, col, name, w) {       // an arrow from (x, y) at math angle ang (rad), with a symbol at the tip
    var ex = x + Math.cos(ang) * len, ey = y - Math.sin(ang) * len;
    K.arrow(ctx, x, y, ex, ey, col, w || 2.5);
    if (name) K.text(ctx, name, ex + Math.cos(ang) * 12, ey - Math.sin(ang) * 12, col, K.SYM);
  }
  function arc(ctx, x, y, r, a0, a1, col, w, dash) {        // a0 -> a1 in math angles (rad), counter-clockwise when a1 > a0
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore();
  }

  /* =====================================================================================
     1. A Cartesian frame: the same point gets other numbers when the origin moves or the axes turn.
     ===================================================================================== */
  Campus.sim('t3-origin', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.8 : 0.5), O = [0, 0];
    var rot = api.slider({ label: 'סיבוב הצירים', min: -90, max: 90, step: 5, value: 0, unit: '°', digits: 0 });
    api.button('איפוס', function () { O = [0, 0]; rot.set(0); });
    var out = api.readout();
    api.note('גררו את הראשית כדי להזיז אותה, או את ציר X כדי לסובב את הצירים. הנקודה הצהובה והרשת האפורה קבועות: הן "המציאות", והצירים הם רק הדרך שלנו לתאר אותה.');
    api.onState(function (s) { if (s.ox != null) O[0] = s.ox; if (s.oy != null) O[1] = s.oy; if (s.rot != null) rot.set(s.rot); });
    api.keeps(function () { return O; }, function (v) { O = v; });
    function lay() { var w = cv.w, h = cv.h, u = Math.min(w / 12.4, h / 7.6); return { u: u, x0: (w - 12 * u) / 2, y1: h - (h - 7.5 * u) / 2 - 2 }; }
    function scr(g, p) { return [g.x0 + (p[0] + 3) * g.u, g.y1 - (p[1] + 1.5) * g.u]; }
    /* Two handles: the origin (snaps to half units), and the X axis (turns the axes in the slider's steps of 5 degrees). */
    var hand = api.grab(cv, [
      { r: 20, at: function () { return scr(lay(), O); },
        set: function (x, y) { var g = lay(); O = [K.clamp(Math.round((x - g.x0) / g.u * 2) / 2 - 3, -2.5, 8), K.clamp(Math.round((g.y1 - y) / g.u * 2) / 2 - 1.5, -1, 5.5)]; } },
      { color: C.b, at: function () {                                         // the farthest point of the X axis that is still on the canvas
          var g = lay(), a = rot.value * D2R, t, q;
          for (t = 5.5; t >= 1.5; t -= 0.25) { q = scr(g, [O[0] + Math.cos(a) * t, O[1] + Math.sin(a) * t]); if (q[0] > 14 && q[0] < cv.w - 14 && q[1] > 14 && q[1] < cv.h - 14) return q; }
          return q;
        },
        set: function (x, y) { var o = scr(lay(), O), d = Math.atan2(o[1] - y, x - o[0]) * R2D; rot.set(K.clamp(Math.round(d / 5) * 5, -90, 90)); } }
    ], { hint: 'גררו את הראשית או את ציר X' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = lay(), u = g.u, x0 = g.x0, y1 = g.y1, a = rot.value * D2R, i, j;
      function X(p) { return x0 + (p[0] + 3) * u; } function Y(p) { return y1 - (p[1] + 1.5) * u; }
      ctx.clearRect(0, 0, w, h);
      for (i = -3; i <= 9; i++) for (j = -1; j <= 6; j++) K.dot(ctx, X([i, 0]), Y([0, j]), 1.3, C.muted + '66');
      var ex = [Math.cos(a), Math.sin(a)], ey = [-Math.sin(a), Math.cos(a)], d = [P_W[0] - O[0], P_W[1] - O[1]], px = d[0] * ex[0] + d[1] * ex[1], py = d[0] * ey[0] + d[1] * ey[1];
      function along(e, t) { return [O[0] + e[0] * t, O[1] + e[1] * t]; }
      ctx.save(); ctx.beginPath(); ctx.rect(2, 2, w - 4, h - 4); ctx.clip();
      [[ex, C.b, 'X'], [ey, C.c, 'Y']].forEach(function (q) {
        var e = q[0], n0 = along(e, -14), n1 = along(e, 5.5), t, p, nx = -e[1], ny = e[0];
        K.line(ctx, X(n0), Y(n0), X(O), Y(O), q[1] + '55', 1.5, [4, 4]);
        K.arrow(ctx, X(O), Y(O), X(n1), Y(n1), q[1], 2.5);
        for (t = 1; t <= 5; t++) { p = along(e, t); K.line(ctx, X(p) - nx * 4, Y(p) + ny * 4, X(p) + nx * 4, Y(p) - ny * 4, q[1], 1.5); }
        p = along(e, 5.95); K.text(ctx, q[2], K.clamp(X(p), 12, w - 12), K.clamp(Y(p), 12, h - 12), q[1], K.SYM);
      });
      var fx = along(ex, px), fy = along(ey, py);
      K.line(ctx, X(P_W), Y(P_W), X(fx), Y(fx), C.c + 'aa', 1.5, [3, 4]); K.line(ctx, X(P_W), Y(P_W), X(fy), Y(fy), C.b + 'aa', 1.5, [3, 4]);
      K.line(ctx, X(O), Y(O), X(fx), Y(fx), C.b, 4); K.line(ctx, X(O), Y(O), X(fy), Y(fy), C.c, 4);
      ctx.restore();
      K.dot(ctx, X(O), Y(O), 6, C.text); K.ring(ctx, X(O), Y(O), 10, C.text + '77', 1.5);
      K.tag(ctx, 'הראשית', X(O), Y(O) + 22, C.text, K.SMALL, 'center', true);
      K.sat(ctx, X(P_W), Y(P_W), C, C.you, 6); K.tag(ctx, 'הנקודה', X(P_W), Y(P_W) - 20, C.you, K.SMALL, 'center', true);
      hand.paint(ctx);
      out.set('במערכת הצירים הזאת, המספרים של <span class=\'c-you\'>הנקודה</span> הם <b>' + H.sgn(px, 1) + '</b> לאורך <span class=\'c-b\'>X</span> ו-<b>' + H.sgn(py, 1) + '</b> לאורך <span class=\'c-c\'>Y</span>. המרחק שלה מהראשית: <b>' + fmt(Math.sqrt(px * px + py * py), 1) + '</b>. ' +
        (O[0] || O[1] ? 'הראשית הוזזה, ולכן גם המרחק ממנה השתנה.' : rot.value ? 'הצירים רק סובבו: המספרים השתנו, והמרחק מהראשית נשאר 5.' : 'זו נקודת ההתחלה.'));
    });
  });

  /* =====================================================================================
     2. ECI and ECEF, seen from above the north pole: who stands still and who moves.
     ===================================================================================== */
  function framesScene(ctx, w, h, C, hours, ecef, o) {
    o = o || {};
    var cx = o.cx || w / 2, cy = o.cy || h / 2, half = Math.min(w, h) / 2, r = o.small ? (half - 5) / 4 : Math.max(14, (half - 12) / (K.R_GEO / K.RE + 0.05)), rg = r * K.R_GEO / K.RE;
    var th = hours * RATE, off = ecef ? -th : 0;                         // screen angle of the inertial X axis
    var gA = (off + th) * D2R, iA = off * D2R, sA = (off + th + SITE.lon) * D2R, geoA = (off + th + GEO_LON) * D2R, pA = (off + PLANE) * D2R, rs = r * Math.cos(SITE.lat * D2R), G, p, big = !o.small;
    if (big) K.ring(ctx, cx, cy, rg, C.line, 1.5, [3, 5]);
    /* trails from the start of the experiment: whatever moved in this frame leaves one */
    var span = Math.min(th, 359.9) * D2R;
    if (th > 0.01) {
      if (ecef) { arc(ctx, cx, cy, r * 4.0, iA, iA + span, C.b + '77', 2); arc(ctx, cx, cy, r * 1.55, pA, pA + span, C.e + '66', 2); }
      else { if (big) arc(ctx, cx, cy, rg, geoA - span, geoA, C.you + '88', 2.5); arc(ctx, cx, cy, r * 2.6, gA - span, gA, C.a + '88', 2); }
    }
    /* the polar orbit plane, seen edge-on */
    K.line(ctx, cx - Math.cos(pA) * r * 1.55, cy + Math.sin(pA) * r * 1.55, cx + Math.cos(pA) * r * 1.55, cy - Math.sin(pA) * r * 1.55, C.e, 2.5);
    G = K.globe(ctx, cx, cy, r, C, { lat0: 90, lon0: -(off + th) - 90 }, { faint: true });
    /* axes: inertial in orange, Earth-fixed in blue */
    axis2(ctx, cx, cy, iA, r * 4.0, C.b, big ? 'X' : '', 2.5); axis2(ctx, cx, cy, iA + Math.PI / 2, r * 4.0, C.b, big ? 'Y' : '', 2.5);
    axis2(ctx, cx, cy, gA, r * 2.6, C.a, big ? 'X' : '', 2.5); axis2(ctx, cx, cy, gA + Math.PI / 2, r * 2.6, C.a, big ? 'Y' : '', 2.5);
    K.dot(ctx, cx, cy, 3.5, C.text);
    p = G.P(SITE.lat, SITE.lon); K.dot(ctx, p.x, p.y, 4, C.c); K.ring(ctx, p.x, p.y, 4, C.text, 1.2);
    if (big) K.sat(ctx, cx + Math.cos(geoA) * rg, cy - Math.sin(geoA) * rg, C, C.you, 5);
    if (big) {
      /* the two names keep away from the letters of the axes, from the satellite and from one another */
      var ix = cx + Math.cos(iA) * r * 4.0, iy = cy - Math.sin(iA) * r * 4.0, sx = cx + Math.cos(geoA) * rg, sy = cy - Math.sin(geoA) * rg, side = Math.cos(geoA) < 0 ? -1 : 1, up = Math.sin(geoA) > 0 ? 1 : -1, taken = [[sx - 9, sy - 9, sx + 9, sy + 9]];
      [[iA, 4.0], [iA + Math.PI / 2, 4.0], [gA, 2.6], [gA + Math.PI / 2, 2.6]].forEach(function (q) { var x = cx + Math.cos(q[0]) * (r * q[1] + 12), y = cy - Math.sin(q[0]) * (r * q[1] + 12); taken.push([x - 9, y - 9, x + 9, y + 9]); });
      function put(s, color, m, places) { var q = K.spot(ctx, s, K.SMALL, taken, places.map(function (z) { return [K.clamp(z[0], m, w - m), K.clamp(z[1], 10, h - 10)]; })); K.tag(ctx, s, q[0], q[1], color, K.SMALL, 'center', true); }
      put('נקודת האביב', C.b, 46, Math.sin(iA) > 0.5 ? [[ix, iy - 28], [ix - 52, iy], [ix + 52, iy], [ix, iy + 28]] : [[ix, iy + 28], [ix, iy - 28], [ix - 52, iy], [ix + 52, iy]]);
      /* the satellite's name stands outside the ring where there is room */
      put('לוויין גאוסטציונרי', C.you, 60, (w - 2 * rg > 280 ? [[sx + side * 70, sy]] : []).concat([[sx, sy + up * 18], [sx, sy - up * 18], [sx, sy + up * 32], [sx, sy - up * 32], [sx, sy + up * 46], [sx, sy - up * 46]]));
    }
    return { th: th, rs: rs };
  }
  Campus.sim('t3-frames', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.56);
    var time = api.slider({ label: 'זמן', min: 0, max: 24, step: 0.25, value: 2, unit: 'שעות', digits: 2 });
    var frame = api.choice({ label: 'נקודת מבט', value: 'eci', options: [{ value: 'eci', label: 'אינרציאלית' }, { value: 'ecef', label: 'ECEF' }] });
    var out = api.readout();
    api.note('מבט מעל הקוטב הצפוני, בקנה מידה נכון: הטבעת המקווקוות היא הגובה הגאוסטציונרי. בזמן אפס שתי המערכות מתלכדות, והציר השלישי של שתיהן, Z, יוצא מהמסך אליכם. אין כאן נקיפה ואין נדידת קטבים.');
    api.onState(function (s) { if (s.t != null) time.set(s.t); if (s.frame != null) frame.set(s.frame); });
    /* What moves in each view is what can be dragged: the geostationary satellite in the inertial view, the vernal equinox in ECEF.
       Its angle gives the time; past a full turn the time keeps going the same way. */
    function geo() { var half = Math.min(cv.w, cv.h) / 2, r = Math.max(14, (half - 12) / (K.R_GEO / K.RE + 0.05)); return { cx: cv.w / 2, cy: cv.h / 2, r: r, rg: r * K.R_GEO / K.RE }; }
    function toTime(th) {
      var t = ((th % 360) + 360) % 360 / RATE, full = 360 / RATE;
      if (t + full <= 24 && Math.abs(t + full - time.value) < Math.abs(t - time.value)) t += full;
      time.set(K.clamp(Math.round(t * 4) / 4, 0, 24));
    }
    var hand = api.grab(cv, [
      { color: C.you, off: function () { return frame.value === 'ecef'; },
        at: function () { var g = geo(), a = (time.value * RATE + GEO_LON) * D2R; return [g.cx + Math.cos(a) * g.rg, g.cy - Math.sin(a) * g.rg]; },
        set: function (x, y) { var g = geo(); toTime(Math.atan2(g.cy - y, x - g.cx) * R2D - GEO_LON); } },
      { color: C.b, off: function () { return frame.value !== 'ecef'; },
        at: function () { var g = geo(), a = -time.value * RATE * D2R; return [g.cx + Math.cos(a) * g.r * 4.0, g.cy - Math.sin(a) * g.r * 4.0]; },
        set: function (x, y) { var g = geo(); toTime(-Math.atan2(g.cy - y, x - g.cx) * R2D); } }
    ], { hint: 'גררו את הלוויין או את נקודת האביב' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, ecef = frame.value === 'ecef', t = time.value, th = t * RATE, lam, rr = K.RE * Math.cos(SITE.lat * D2R);
      ctx.clearRect(0, 0, w, h); framesScene(ctx, w, h, C, t, ecef); hand.paint(ctx);
      lam = (SITE.lon + (ecef ? 0 : th)) * D2R;
      var xyz = '<span class=\'ltr\'>(<b>' + H.sgn(rr * Math.cos(lam)) + '</b>, <b>' + H.sgn(rr * Math.sin(lam)) + '</b>, <b>' + H.sgn(K.RE * Math.sin(SITE.lat * D2R)) + '</b>)</span> ק"מ';   // (X, Y, Z), kept left to right
      if (ecef) out.set('אחרי <b>' + fmt(t, 2) + ' שעות</b>, במערכת <span class=\'c-a\'>ECEF</span>: <span class=\'c-c\'>תל אביב</span> וה<span class=\'c-you\'>לוויין הגאוסטציונרי</span> לא זזו כלל. הקואורדינטות של תל אביב נשארו ' + xyz + '. מי שזז הם <span class=\'c-b\'>נקודת האביב</span> ו<span class=\'c-e\'>מישור המסלול הקוטבי</span>: שניהם הסתובבו <b>' + fmt(th, 1) + '°</b> מערבה.');
      else out.set('אחרי <b>' + fmt(t, 2) + ' שעות</b>, במערכת <span class=\'c-b\'>האינרציאלית</span>: <span class=\'c-b\'>נקודת האביב</span> ו<span class=\'c-e\'>מישור המסלול הקוטבי</span> לא זזו. כדור הארץ הסתובב <b>' + fmt(th, 1) + '°</b>. <span class=\'c-c\'>תל אביב</span> נעה ב-<b>0.39 ק"מ בשנייה</b> והקואורדינטות שלה עכשיו ' + xyz + '. ה<span class=\'c-you\'>לוויין הגאוסטציונרי</span> טס ב-<b>3.07 ק"מ בשנייה</b>.');
    });
  });

  /* =====================================================================================
     3. The orbital frame (RF, LVLH): it rides with the satellite and turns once per orbit.
     ===================================================================================== */
  function lvlhScene(ctx, w, h, C, nu, ecc, o) {
    o = o || {};
    var e = ecc ? E_DEMO : 0, a = Math.min(w * 0.33, h * 0.33) * (o.s || 1), cx = (o.cx || w / 2) + e * a, cy = o.cy || h / 2, re = a * K.RE / A_DEMO, k, pts = [];
    function pos(v) { var rr = a * (1 - e * e) / (1 + e * Math.cos(v)); return [cx + rr * Math.cos(v), cy - rr * Math.sin(v), rr]; }
    for (k = 0; k <= 120; k++) pts.push(pos(k * 3 * D2R));
    ctx.save(); ctx.strokeStyle = C.b + '99'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore();
    K.earthDisc(ctx, cx, cy, re, C);
    var v = nu * D2R, p = pos(v), L = o.len || Math.min(w, h) * 0.13;
    var fpa = Math.atan2(e * Math.sin(v), 1 + e * Math.cos(v));                               // flight-path angle: velocity above the local horizontal
    var zA = v + Math.PI, xA = v + Math.PI / 2, velA = xA - fpa;                               // screen directions (math angles): nadir, forward horizontal, velocity
    if (!o.small) { var p0 = pos(0); axis2(ctx, p0[0], p0[1], Math.PI, L * 0.8, C.a + '55', '', 2); axis2(ctx, p0[0], p0[1], Math.PI / 2, L * 0.8, C.b + '55', '', 2); }
    if (ecc) axis2(ctx, p[0], p[1], velA, L * 1.25, C.you, '', 2);
    axis2(ctx, p[0], p[1], zA, L, C.a, 'Z', 3); axis2(ctx, p[0], p[1], xA, L, C.b, 'X', 3);
    K.sat(ctx, p[0], p[1], C, C.you, 6);
    K.ring(ctx, p[0], p[1], 9, C.c, 2); K.line(ctx, p[0] - 5, p[1] - 5, p[0] + 5, p[1] + 5, C.c, 2); K.line(ctx, p[0] - 5, p[1] + 5, p[0] + 5, p[1] - 5, C.c, 2);   // Y points into the screen
    if (!o.small) {
      K.text(ctx, 'Y', p[0] + Math.cos(v) * 22, p[1] - Math.sin(v) * 22, C.c, K.SYM);
      if (ecc) K.tag(ctx, 'מהירות', K.clamp(p[0] + Math.cos(velA) * (L * 1.25 + 26), 30, w - 30), K.clamp(p[1] - Math.sin(velA) * (L * 1.25 + 14), 10, h - 10), C.you, K.SMALL, 'center', true);
    }
    return { fpa: fpa * R2D, r: p[2] / a * A_DEMO };
  }
  Campus.sim('t3-lvlh', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.56);
    var u = api.slider({ label: 'מיקום במסלול', min: 0, max: 360, step: 5, value: 40, unit: '°', digits: 0 });
    var ell = api.toggle({ label: 'מסלול אליפטי', value: false });
    var out = api.readout();
    api.note('מבט מעל מישור המסלול, כשהלוויין נע נגד כיוון השעון. ציר Y, המסומן בעיגול ובתוכו איקס, פונה לתוך המסך. המסלול לדוגמה גבוה, 6,371 ק"מ, כדי שיהיה מקום לחצים; בגובה 500 ק"מ התמונה זהה וצמודה יותר לכדור הארץ.');
    api.onState(function (s) { if (s.u != null) u.set(s.u); if (s.ell != null) ell.set(s.ell); });
    /* The satellite: its angle seen from the Earth is the position on the orbit. */
    function geo() { var e = ell.value ? E_DEMO : 0, a = Math.min(cv.w * 0.33, cv.h * 0.33); return { e: e, a: a, cx: cv.w / 2 + e * a, cy: cv.h / 2 }; }
    var hand = api.grab(cv, [{ at: function () { var g = geo(), v = u.value * D2R, rr = g.a * (1 - g.e * g.e) / (1 + g.e * Math.cos(v)); return [g.cx + rr * Math.cos(v), g.cy - rr * Math.sin(v)]; },
      set: function (x, y) { var g = geo(); u.set((Math.round(Math.atan2(g.cy - y, x - g.cx) * R2D / 5) * 5 + 360) % 360); } }],
      { hint: 'גררו את הלוויין לאורך המסלול' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h);
      var r = lvlhScene(ctx, w, h, C, u.value, ell.value); hand.paint(ctx);
      out.set('הלוויין נמצא <b>' + fmt(u.value) + '°</b> מתחילת ההקפה. <span class=\'c-a\'>ציר Z</span> פונה אל מרכז כדור הארץ, ו<span class=\'c-b\'>ציר X</span> ניצב לו, קדימה במישור המסלול. מאז תחילת ההקפה המערכת כולה הסתובבה <b>' + fmt(u.value) + '°</b> ביחס לכוכבים. ' +
        (ell.value ? (Math.abs(r.fpa) < 0.5 ? 'בנקודה הזאת <span class=\'c-you\'>המהירות</span> מתלכדת עם ציר X.' : '<span class=\'c-you\'>המהירות</span> נוטה <b>' + fmt(Math.abs(r.fpa), 1) + '°</b> מציר X, ' + (r.fpa > 0 ? 'כלפי מעלה: הלוויין מטפס.' : 'כלפי מטה: הלוויין יורד.')) : 'במסלול מעגלי ציר X הוא גם כיוון המהירות, לאורך כל ההקפה.'));
    });
  });

  /* =====================================================================================
     4. The body frame (BF) against the orbital frame (RF).
     ===================================================================================== */
  function bodyScene(ctx, api, w, h, C, R, o) {
    o = o || {};
    var s = o.scale || Math.min(w * 0.16, h * 0.17), view = { scale: s, cx: o.cx || w / 2, cy: o.cy || h * 0.36, rot: o.rot }, P = H.proj(api, view), depth = o.depth || 2.5, z, g, a, b;
    if (!o.small) H.ground(ctx, P, C, depth, 2.4, 0.8);
    z = H.app(R, [0, 0, 1]);                                                                   // the payload axis in the orbital frame
    if (!o.small && z[2] > 0.05) {
      g = [z[0] / z[2] * depth, z[1] / z[2] * depth, depth];
      if (Math.abs(g[0]) < 6 && Math.abs(g[1]) < 6) { a = P([0, 0, 0]); b = P(g); K.line(ctx, a.x, a.y, b.x, b.y, C.you + 'aa', 1.5, [4, 4]); K.dot(ctx, b.x, b.y, 5, C.you); K.ring(ctx, b.x, b.y, 9, C.you + '88', 1.5); }
      a = P([0, 0, depth]); K.dot(ctx, a.x, a.y, 3, C.muted);
    }
    H.triad(ctx, P, null, { C: C, len: o.small ? 1.5 : 1.75, dash: [5, 4], alpha: 'aa', w: 2, names: o.small ? ['', '', ''] : ['X', 'Y', 'Z'] });
    H.satModel(ctx, P, R, C, { size: o.small ? 0.9 : 1, viewDir: H.viewDir(null, null, o.rot) });
    H.triad(ctx, P, R, { C: C, len: o.small ? 1.1 : 1.3, w: 3, names: ['', '', ''] });
    return P;
  }
  Campus.sim('t3-body', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.95 : 0.56), rot = H.orbit3d(api, cv);
    var roll = api.slider({ label: 'הטיית הגוף', min: -45, max: 45, step: 5, value: 0, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('הציור אינו בקנה מידה: הלוויין בגובה 500 ק"מ, והקרקע צוירה קרוב אליו. המרחק על הקרקע מחושב לכדור הארץ העגול. הקו המקווקו על הקרקע הוא העקבה.');
    api.onState(function (s) { if (s.roll != null) roll.set(s.roll); });
    /* The yellow point on the ground (where the payload looks): dragging it across the track sets the tilt. A press anywhere else turns the view. */
    var P = null;
    function look(a) { return P([0, -Math.tan(a * D2R) * 2.5, 2.5]); }                         // the payload axis meets the ground plane (depth 2.5)
    var hand = api.grab(cv, [{ color: C.you, at: function () { if (!P) return null; var q = look(roll.value); return [q.x, q.y]; },
      set: function (x, y) { if (P) roll.set(K.clamp(Math.round(api.nearest(look, -45, 45, 90, x, y) / 5) * 5, -45, 45)); } }],
      { hint: 'גררו את הנקודה הצהובה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, a = roll.value; ctx.clearRect(0, 0, w, h);
      P = bodyScene(ctx, api, w, h, C, H.Rx(a), { rot: rot }); hand.paint(ctx);
      var d = H.offNadir(H.H_IMG, Math.abs(a));
      out.set(!a ? 'הגוף לא מוטה: <b>מערכת הגוף</b> (חצים מלאים) מתלכדת עם <b>המערכת המסלולית</b> (חצים מקווקווים), והמטע"ד מביט ישר למטה, אל הנדיר.' :
        'הגוף מוטה <b>' + fmt(Math.abs(a)) + '°</b> סביב <span class=\'c-b\'>ציר X</span>. מערכת הגוף (חצים מלאים) הסתובבה איתו; המערכת המסלולית (חצים מקווקווים) נשארה במקומה. המטע"ד, שעל <span class=\'c-a\'>ציר Z</span> של הגוף, מביט עכשיו אל נקודה במרחק <b>' + fmt(d) + ' ק"מ</b> ' + (a > 0 ? 'משמאל' : 'מימין') + ' לעקבה.');
    });
  });

  /* ---------- glossary visuals ---------- */
  Campus.gloss('g-eci', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 2;
    function draw() { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); framesScene(ctx, cv.w, cv.h, C, t, false, { small: true }); }
    api.onDraw(draw); api.loop(function (dt) { t = ((t + dt * 1.5) % 24 + 24) % 24; draw(); });
  });
  Campus.gloss('g-ecef', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 2;
    function draw() { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); framesScene(ctx, cv.w, cv.h, C, t, true, { small: true }); }
    api.onDraw(draw); api.loop(function (dt) { t = ((t + dt * 1.5) % 24 + 24) % 24; draw(); });
  });
  Campus.gloss('g-lvlh', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), nu = 0;
    function draw() { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); lvlhScene(ctx, cv.w, cv.h, C, nu, false, { small: true, len: 34 }); }
    api.onDraw(draw); api.loop(function (dt) { nu = ((nu + dt * 30) % 360 + 360) % 360; draw(); });
  });
  Campus.gloss('g-body', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), rot = H.orbit3d(api, cv);
    api.onDraw(function () { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); bodyScene(ctx, api, cv.w, cv.h, C, H.Rx(-20), { small: true, cy: cv.h * 0.5, scale: Math.min(cv.w * 0.17, cv.h * 0.25), rot: rot }); });
  });
  window.CH06.bodyScene = bodyScene;
})();
