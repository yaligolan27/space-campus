/* Chapter 6, topic 5: the three Sun angles (beta, alpha, gamma) and attitude modes. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH06, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D;
  /* ---- constants (fact log: plan/01-sources.md, f53-f58) ---- */
  var H_IMG = H.H_IMG;                                                    // km, the imaging satellite of the chapter
  var ORBITS = {
    iss: { label: 'תחנת החלל', name: 'תחנת החלל', h: 420, inc: 51.64, node0: 40 },                        // node0: an arbitrary start, the real value changes daily
    sso: { label: 'הליוסינכרוני 10:30', name: 'לוויין הליוסינכרוני שחוצה את קו המשווה ב-10:30', h: 786, ltan: 22.5 },   // descending node at 10:30
    dd: { label: 'מסלול דמדומים', name: 'לוויין במסלול דמדומים', h: 693, ltan: 18 }
  };
  var SITES = [{ value: 32.08, label: 'תל אביב', at: 'בתל אביב' }, { value: 0, label: 'קו המשווה', at: 'על קו המשווה' }, { value: 51.5, label: 'לונדון', at: 'בלונדון' }];
  var BUILDING = 10;                                                      // m, height of the example building
  var MODES = [{ value: 'nadir', label: 'צילום' }, { value: 'sun', label: 'מקסימום שמש' }, { value: 'drag', label: 'מינימום גרר' }, { value: 'cruise', label: 'שיוט' }];

  function frame(ctx, x0, y0, x1, y1, C) { ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, y1 - y0); ctx.restore(); }
  function sunDisc(ctx, x, y, r, C) { K.dot(ctx, x, y, r * 1.9, C.you + '22'); K.dot(ctx, x, y, r, C.you); }

  /* beta (deg) of an orbit on day n of 2027 */
  function betaOf(o, n) {
    var sun = H.sun(H.D2027(n, 12)), inc = o.inc != null ? o.inc : K.ssoInc(o.h), a = K.RE + o.h;
    var node = (o.ltan != null ? sun.q + (o.ltan - 12) * 15 : o.node0 + K.nodeRate(a, 0, inc) * (n - 1)) * D2R, i = inc * D2R, ra = sun.ra * D2R, de = sun.dec * D2R;
    var s = [Math.cos(de) * Math.cos(ra), Math.cos(de) * Math.sin(ra), Math.sin(de)], hv = [Math.sin(i) * Math.sin(node), -Math.sin(i) * Math.cos(node), Math.cos(i)];
    return Math.asin(K.clamp(H.dot(s, hv), -1, 1)) * R2D;
  }
  /* In eclipse? Orbit-plane coordinates: the Sun is at (cos b, 0, sin b), the satellite at angle u from local noon. Cylindrical shadow. */
  function dark(u, b, h) { var c = Math.cos(u * D2R) * Math.cos(b * D2R), r = K.RE + h; return c < 0 && r * Math.sqrt(1 - c * c) < K.RE; }
  /* Body axes along one orbit, in orbit-plane coordinates (radial, along-track, normal mixed into x, y, z). Returns the panel normal x and the payload axis z. */
  function attitude(mode, u, b, yaw, h) {
    var cu = Math.cos(u * D2R), su = Math.sin(u * D2R), r = [cu, su, 0], v = [-su, cu, 0], s = [Math.cos(b * D2R), 0, Math.sin(b * D2R)], m = mode, x, z, d, l;
    if (m === 'cruise') m = dark(u, b, h) ? 'drag' : 'sun';
    if (m === 'sun') {
      x = s; d = -H.dot(r, s); z = [-r[0] - d * s[0], -r[1] - d * s[1], -r[2] - d * s[2]]; l = Math.sqrt(H.dot(z, z));
      z = l > 1e-6 ? [z[0] / l, z[1] / l, z[2] / l] : [v[0], v[1], v[2]];
    } else if (m === 'drag') { x = [0, 0, b >= 0 ? 1 : -1]; z = [-r[0], -r[1], 0]; }
    else { var cy = Math.cos((yaw || 0) * D2R), sy = Math.sin((yaw || 0) * D2R); x = [cy * v[0], cy * v[1], -sy]; z = [-r[0], -r[1], 0]; }
    var lit = !dark(u, b, h);
    return { x: x, z: z, lit: lit, power: lit ? Math.max(0, H.dot(x, s)) : 0, alpha: Math.acos(K.clamp(H.dot(x, s), -1, 1)) * R2D, drag: Math.abs(H.dot(x, v)), nadir: -H.dot(z, r) > 0.999 };
  }
  /* The orbit seen from above its plane, with the Sun on the right: little satellites show where the panels face. */
  function orbitView(ctx, cx, cy, R, C, b, h, att, mark) {
    var re = R * K.RE / (K.RE + h) * 0.86, k, u, a, px, py, n, m, L = Math.max(9, R * 0.17), tx, ty;
    for (k = -2; k <= 2; k++) K.arrow(ctx, cx + R * 1.75, cy + k * R * 0.36, cx + R * 1.36, cy + k * R * 0.36, C.you + '99', 1.5);
    ctx.save(); ctx.fillStyle = C.e + '2a'; ctx.fillRect(cx - R * 1.3, cy - re, R * 1.3, 2 * re); ctx.restore();     // Earth's shadow
    K.ring(ctx, cx, cy, R, C.b + '99', 1.5, [4, 4]); K.earthDisc(ctx, cx, cy, re, C);
    for (k = 0; k < 12; k++) {
      u = k * 30; if (mark != null && Math.abs(((u - mark + 540) % 360) - 180) < 12) continue;
      glyph(u, false);
    }
    if (mark != null) glyph(mark, true);
    function glyph(uu, big) {
      a = att(uu); px = cx + R * Math.cos(uu * D2R); py = cy - R * Math.sin(uu * D2R); n = a.x; m = Math.sqrt(n[0] * n[0] + n[1] * n[1]);
      var col = a.lit ? C.a : C.a + '66', len = L * (big ? 1.25 : 1), th = Math.max(2.5, len * Math.sqrt(Math.max(0, 1 - m * m)));
      if (m > 0.05) { tx = -n[1] / m; ty = n[0] / m; } else { tx = 1; ty = 0; }
      ctx.save(); ctx.translate(px, py); ctx.rotate(-Math.atan2(ty, tx)); ctx.fillStyle = C.bg; ctx.fillRect(-len / 2, -th / 2, len, th); ctx.fillStyle = col; ctx.fillRect(-len / 2, -th / 2, len, th); ctx.restore();
      if (m > 0.05) K.arrow(ctx, px, py, px + n[0] * len * 0.95, py - n[1] * len * 0.95, a.power > 0.01 ? C.you : C.muted, big ? 2.5 : 1.5);
      K.line(ctx, px, py, px + a.z[0] * len * 0.55, py - a.z[1] * len * 0.55, C.c, big ? 3 : 2);
      if (big) K.ring(ctx, px, py, len * 0.95, C.text + '99', 1.5);
    }
  }

  /* =====================================================================================
     1. Beta through the year: set by the orbit and the date, not by the attitude.
     ===================================================================================== */
  function betaSide(ctx, cx, cy, R, C, b, small) {            // the orbit seen edge-on, sunlight arriving at the angle beta
    var a = b * D2R, k, x, y, re = R * 0.62, la;
    for (k = -1; k <= 1; k++) { x = cx + Math.cos(a) * R * 2.2 - Math.sin(a) * k * R * 0.35; y = cy - Math.sin(a) * R * 2.2 - Math.cos(a) * k * R * 0.35; K.arrow(ctx, x, y, x - Math.cos(a) * R * 0.5, y + Math.sin(a) * R * 0.5, C.you, 1.5); }
    K.earthDisc(ctx, cx, cy, re, C);
    K.line(ctx, cx - R, cy, cx + R, cy, C.b, 3); K.line(ctx, cx + R, cy, cx + R * 1.25, cy, C.b + '66', 1, [3, 3]);
    if (Math.abs(b) <= 2) return;
    ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R * 1.2, 0, -a, b > 0); ctx.stroke(); ctx.restore();
    la = Math.abs(b) >= 14 ? a / 2 : a + (b > 0 ? 8 : -8) * D2R;
    if (!small) K.text(ctx, 'β', cx + Math.cos(la) * R * 1.45, cy - Math.sin(la) * R * 1.45, C.you, K.SYM, 'center');
  }
  Campus.sim('t5-betayear', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.15 : 0.48);
    var day = api.slider({ label: 'תאריך', min: 1, max: 365, step: 1, value: H.doy(3, 20), format: function (v) { return H.dayStr(H.MJD_2027 + v - 1); } });
    var orb = api.choice({ label: 'המסלול', value: 'iss', options: ['iss', 'sso', 'dd'].map(function (k) { return { value: k, label: ORBITS[k].label }; }) });
    var out = api.readout();
    api.note('מסלולים מעגליים, שהמישור שלהם מסתובב רק בגלל הפחיסות של כדור הארץ. למישור של תחנת החלל נבחר כיוון התחלתי שרירותי ב-1 בינואר: צורת הגרף נכונה, והתאריכים של השיאים אינם תחזית. הצל גלילי, בלי חצי-צל.');
    api.onState(function (s) { if (s.day != null) day.set(s.day); if (s.orbit != null) orb.set(s.orbit); });
    /* The date line on the graph: picked up anywhere along its height, it slides through the year. */
    function box() { var nar = cv.w < 480; return { x0: 40, x1: nar ? cv.w - 12 : cv.w * 0.66, y0: 14, y1: nar ? cv.h * 0.52 : cv.h - 30 }; }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var g = box(); return [g.x0 + (day.value - 1) / 364 * (g.x1 - g.x0), (g.y0 + g.y1) / 2 - betaOf(ORBITS[orb.value], day.value) / 90 * (g.y1 - g.y0) / 2]; },
      hit: function (x, y) { var g = box(); return y < g.y0 - 6 || y > g.y1 + 6 ? 1e9 : Math.abs(x - (g.x0 + (day.value - 1) / 364 * (g.x1 - g.x0))); },
      set: function (x) { var g = box(); day.set(K.clamp(Math.round(1 + (x - g.x0) / (g.x1 - g.x0) * 364), 1, 365)); } }],
      { hint: 'גררו את הקו לאורך השנה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, o = ORBITS[orb.value], x0 = 40, x1 = nar ? w - 12 : w * 0.66, y0 = 14, y1 = nar ? h * 0.52 : h - 30, n, k, b, lim = Math.asin(K.RE / (K.RE + o.h)) * R2D, first = true;
      function X(d) { return x0 + (d - 1) / 364 * (x1 - x0); } function Y(v) { return (y0 + y1) / 2 - v / 90 * (y1 - y0) / 2; }
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.you + '14'; ctx.fillRect(x0, Y(90), x1 - x0, Y(lim) - Y(90)); ctx.fillRect(x0, Y(-lim), x1 - x0, Y(-90) - Y(-lim)); ctx.restore();
      frame(ctx, x0, y0, x1, y1, C);
      for (k = -90; k <= 90; k += 30) { K.line(ctx, x0, Y(k), x1, Y(k), k ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.3)', 1); K.text(ctx, H.sgn(k) + '°', x0 - 5, Y(k), C.muted, K.NUMS, 'right'); }
      for (k = 0; k < 12; k += (nar ? 3 : 2)) K.text(ctx, H.MONTHS[k].slice(0, 3), X(H.mjd(2027, k + 1, 15) - H.MJD_2027 + 1), y1 + 13, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'בלי ליקוי', x1 - 6, Y(90) + 11, C.you, K.SMALL, 'right', true);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
      for (n = 1; n <= 365; n++) { b = betaOf(o, n); if (first) { ctx.moveTo(X(n), Y(b)); first = false; } else ctx.lineTo(X(n), Y(b)); }
      ctx.stroke(); ctx.restore();
      b = betaOf(o, day.value);
      K.line(ctx, X(day.value), y0, X(day.value), y1, C.you + '99', 1.5); K.dot(ctx, X(day.value), Y(b), 5.5, C.b); K.ring(ctx, X(day.value), Y(b), 5.5, C.text, 1.5); hand.paint(ctx);
      var R = nar ? Math.min(w * 0.15, h * 0.09) : Math.min(w * 0.075, h * 0.2);
      betaSide(ctx, nar ? w * 0.42 : w * 0.82, nar ? h * 0.79 : h * 0.52, R, C, b);
      var f = K.eclipse(o.h, b), T = K.period(K.RE + o.h) / 60;
      out.set('<b>' + H.dayStr(H.MJD_2027 + day.value - 1) + '</b>, ' + o.name + ': השמש נמצאת <b>' + fmt(Math.abs(b), 1) + '°</b> מחוץ ל<span class=\'c-b\'>מישור המסלול</span>' + (Math.abs(b) < 0.05 ? '' : ' (<b>β = ' + H.sgn(b, 1) + '°</b>: הסימן אומר באיזה צד שלו)') + '. ' +
        (f > 0 ? 'הלוויין נמצא בצל כדור הארץ <b>' + fmt(f * 100) + '%</b> מההקפה, <b>' + fmt(f * T) + ' דקות</b> מתוך ' + fmt(T) + '.' : '<b>אין ליקוי כלל</b>: הלוויין מואר לאורך כל ההקפה.') +
        ' מעל <b>' + fmt(lim, 1) + '°</b> אין ליקוי בגובה הזה.');
    });
  });

  /* =====================================================================================
     2. Alpha along one orbit: the panel's power follows the cosine.
     ===================================================================================== */
  function powerGraph(ctx, x0, y0, x1, y1, C, b, h, att, mark, rows) {
    var u, a, k, X = function (q) { return x0 + q / 360 * (x1 - x0); }, Y = function (p) { return y1 - p * (y1 - y0); }, first, inDark = null;
    for (u = 0; u <= 360; u += 1) { if (dark(u, b, h)) { if (inDark == null) inDark = u; } else if (inDark != null) { ctx.save(); ctx.fillStyle = C.e + '2a'; ctx.fillRect(X(inDark), y0, X(u) - X(inDark), y1 - y0); ctx.restore(); K.text(ctx, 'ליקוי', (X(inDark) + X(u)) / 2, y0 + 12, C.e, K.SMALL, 'center', true); inDark = null; } }
    frame(ctx, x0, y0, x1, y1, C);
    for (k = 0; k <= 4; k++) { K.line(ctx, x0, Y(k / 4), x1, Y(k / 4), 'rgba(255,255,255,0.07)', 1); K.text(ctx, (k * 25) + '%', x0 - 5, Y(k / 4), C.muted, K.NUMS, 'right'); }
    [['צהריים', 0, 'left'], ['שקיעה', 90, 'center'], ['חצות', 180, 'center'], ['זריחה', 270, 'center'], ['צהריים', 360, 'right']].forEach(function (e) { K.text(ctx, e[0], X(e[1]), y1 + 13, C.muted, K.SMALL, e[2], true); });
    rows.forEach(function (rw) {
      ctx.save(); ctx.strokeStyle = rw[1]; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; if (rw[2]) ctx.setLineDash(rw[2]); ctx.beginPath(); first = true;
      for (u = 0; u <= 360; u += 1) { a = att(u); if (first) { ctx.moveTo(X(u), Y(a[rw[0]])); first = false; } else ctx.lineTo(X(u), Y(a[rw[0]])); }
      ctx.stroke(); ctx.restore();
    });
    if (mark != null) { K.line(ctx, X(mark), y0, X(mark), y1, C.text + '88', 1.5); rows.forEach(function (rw) { K.dot(ctx, X(mark), Y(att(mark)[rw[0]]), 5, rw[1]); }); }
  }
  function averages(att) { var u, p = 0, d = 0, n = 0, a, amin = 180; for (u = 0; u < 360; u += 1) { a = att(u); p += a.power; d += a.drag; n += a.nadir ? 1 : 0; if (a.lit) amin = Math.min(amin, a.alpha); } return { power: p / 360, drag: d / 360, nadir: n / 360, amin: amin }; }

  Campus.sim('t5-alpha', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.12 : 0.48);
    var beta = api.slider({ label: 'זווית β', min: 0, max: 90, step: 5, value: 0, unit: '°', digits: 0 });
    var yaw = api.slider({ label: 'סבסוב', min: 0, max: 360, step: 15, value: 0, unit: '°', digits: 0 });
    var pos = api.slider({ label: 'מיקום בהקפה', min: 0, max: 360, step: 5, value: 315, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('לוויין בגובה 500 ק"מ שהמטע"ד שלו מביט כל הזמן אל הנדיר, עם פאנלים קבועים לגוף. במבט מעל מישור המסלול השמש מימין; החץ הקטן הוא הצד הרגיש של הפאנל, והקו הירוק הוא המטע"ד. ההספק יחסי לקוסינוס של α, ובליקוי הוא אפס.');
    api.onState(function (s) { if (s.beta != null) beta.set(s.beta); if (s.yaw != null) yaw.set(s.yaw); if (s.u != null) pos.set(s.u); });
    /* Two handles for the place on the orbit: the satellite in the orbit view, and the marker line on the graph. */
    function lay() {
      var w = cv.w, h = cv.h, nar = w < 480;
      return { x0: 44, x1: nar ? w - 12 : w * 0.6, y0: 14, y1: nar ? h * 0.46 : h - 30, R: nar ? Math.min(w * 0.24, h * 0.16) : Math.min(w * 0.1, h * 0.3), cx: nar ? w * 0.42 : w * 0.79, cy: nar ? h * 0.77 : h * 0.5 };
    }
    function snapU(d) { return (Math.round(d / 5) * 5 + 360) % 360; }
    var hand = api.grab(cv, [
      { at: function () { var g = lay(), v = pos.value * D2R; return [g.cx + g.R * Math.cos(v), g.cy - g.R * Math.sin(v)]; },
        set: function (x, y) { var g = lay(); pos.set(snapU(Math.atan2(g.cy - y, x - g.cx) * R2D)); } },
      { at: function () { var g = lay(), p = attitude('nadir', pos.value, beta.value, yaw.value, H_IMG).power; return [g.x0 + pos.value / 360 * (g.x1 - g.x0), g.y1 - p * (g.y1 - g.y0)]; },
        hit: function (x, y) { var g = lay(); return y < g.y0 - 6 || y > g.y1 + 6 ? 1e9 : Math.abs(x - (g.x0 + pos.value / 360 * (g.x1 - g.x0))); },
        set: function (x) { var g = lay(); pos.set(K.clamp(Math.round((x - g.x0) / (g.x1 - g.x0) * 72) * 5, 0, 360)); } }
    ], { hint: 'גררו את הלוויין או את הקו בגרף' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, b = beta.value, att = function (u) { return attitude('nadir', u, b, yaw.value, H_IMG); }, a = att(pos.value), av = averages(att), g = lay();
      ctx.clearRect(0, 0, w, h);
      powerGraph(ctx, g.x0, g.y0, g.x1, g.y1, C, b, H_IMG, att, pos.value, [['power', C.you]]);
      orbitView(ctx, g.cx, g.cy, g.R, C, b, H_IMG, att, pos.value); hand.paint(ctx);
      out.set('בנקודה שנבחרה ' + (a.lit ? 'השמש פוגעת בפאנל בזווית <b>α = ' + fmt(a.alpha) + '°</b>' + (a.alpha > 90.5 ? ', כלומר מאחור: <b>אין חשמל</b>.' : a.alpha >= 89.5 ? ', כלומר בדיוק מהצד: <b>אין חשמל</b>.' : ', והוא נותן <b>' + fmt(a.power * 100) + '%</b> מההספק המרבי.') : 'הלוויין <b>בליקוי</b>, ואין חשמל בכל הכוון.') +
        ' בהקפה שלמה, עם <span class=\'c-you\'>β</span> של <b>' + b + '°</b> וסבסוב של <b>' + yaw.value + '°</b>: ההספק הממוצע הוא <b>' + fmt(av.power * 100) + '%</b> מהמרבי' + (av.amin < 179 ? ', והזווית הטובה ביותר היא <b>' + fmt(av.amin) + '°</b>.' : '.'));
    });
  });

  /* =====================================================================================
     3. Gamma through one day at a ground site.
     ===================================================================================== */
  function gammaOf(lat, dec, t) { var c = Math.sin(lat * D2R) * Math.sin(dec * D2R) + Math.cos(lat * D2R) * Math.cos(dec * D2R) * Math.cos((t - 12) * 15 * D2R); return Math.acos(K.clamp(c, -1, 1)) * R2D; }
  function shadowScene(ctx, cx, gy, s, C, g, small) {         // a building of 10 m and its shadow; g = gamma in degrees, the Sun to the left
    var a = g * D2R, bh = BUILDING * s, bw = bh * 0.45, sh = g < 89.5 ? Math.min(BUILDING * Math.tan(a), 400) * s : 9999;
    K.line(ctx, cx - bh * 2.6, gy, cx + bh * 3.4, gy, C.muted, 1.5);
    if (g < 90) { K.line(ctx, cx + bw / 2, gy, Math.min(cx + bw / 2 + sh, cx + bh * 3.4), gy, C.e, 5); K.line(ctx, cx + bw / 2, gy - bh, Math.min(cx + bw / 2 + sh, cx + bh * 3.4), gy - bh + (Math.min(sh, bh * 3.4 - bw / 2) / Math.max(sh, 1e-6)) * bh, C.you + '77', 1, [3, 4]); }
    ctx.save(); ctx.fillStyle = C.bg; ctx.fillRect(cx - bw / 2, gy - bh, bw, bh); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(cx - bw / 2, gy - bh, bw, bh); ctx.restore();
    K.line(ctx, cx - bw / 2 - 8, gy, cx - bw / 2 - 8, gy - bh * 2.1, C.text + '77', 1, [3, 3]);                 // the local vertical
    if (g < 90) {
      var sx = cx - bw / 2 - 8 - Math.sin(a) * bh * 1.9, sy = gy - Math.cos(a) * bh * 1.9;
      K.line(ctx, cx - bw / 2 - 8, gy, sx, sy, C.you + 'aa', 1.5); sunDisc(ctx, sx, sy, small ? 5 : 7, C);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx - bw / 2 - 8, gy, bh * 0.95, -Math.PI / 2, -Math.PI / 2 - a, true); ctx.stroke(); ctx.restore();
      if (!small) K.text(ctx, 'γ', cx - bw / 2 - 8 - Math.sin(a / 2) * bh * 1.2, gy - Math.cos(a / 2) * bh * 1.2, C.you, K.SYM);
    }
  }
  Campus.sim('t5-gamma', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.08 : 0.48);
    var day = api.slider({ label: 'תאריך', min: 1, max: 365, step: 1, value: H.doy(6, 21), format: function (v) { return H.dayStr(H.MJD_2027 + v - 1); } });
    var hour = api.slider({ label: 'שעה מקומית', min: 4, max: 20, step: 0.25, value: 10.5, format: function (v) { return K.hm(v); } });
    var site = api.choice({ label: 'האתר', value: 32.08, options: SITES });
    var out = api.readout();
    api.note('השעה היא שעה מקומית לפי השמש, כמו בפרק 4: ב-12:00 השמש בשיא גובהה. בלי האטמוספרה, שמכופפת את האור ליד האופק, ובלי התיקון הקטן שנקרא משוואת הזמן. הבניין בציור בגובה 10 מטרים.');
    api.onState(function (s) { if (s.day != null) day.set(s.day); if (s.h != null) hour.set(s.h); if (s.lat != null) site.set(s.lat); });
    /* The hour line on the graph: picked up anywhere along its height, it slides through the day. */
    function box() { var nar = cv.w < 480; return { x0: 44, x1: nar ? cv.w - 12 : cv.w * 0.6, y0: 14, y1: nar ? cv.h * 0.48 : cv.h - 30 }; }
    function XH(g, q) { return g.x0 + (q - 4) / 16 * (g.x1 - g.x0); }
    var hand = api.grab(cv, [{ color: C.you, at: function () { var g = box(), gm = Math.min(90, gammaOf(site.value, H.sun(H.D2027(day.value, 12)).dec, hour.value)); return [XH(g, hour.value), g.y0 + gm / 90 * (g.y1 - g.y0)]; },
      hit: function (x, y) { var g = box(); return y < g.y0 - 6 || y > g.y1 + 6 ? 1e9 : Math.abs(x - XH(g, hour.value)); },
      set: function (x) { var g = box(); hour.set(K.clamp(Math.round((4 + (x - g.x0) / (g.x1 - g.x0) * 16) * 4) / 4, 4, 20)); } }],
      { hint: 'גררו את הקו לאורך היום' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, lat = site.value, dec = H.sun(H.D2027(day.value, 12)).dec, x0 = 44, x1 = nar ? w - 12 : w * 0.6, y0 = 14, y1 = nar ? h * 0.48 : h - 30, t, g, k, first = true;
      function X(q) { return x0 + (q - 4) / 16 * (x1 - x0); } function Y(v) { return y0 + v / 90 * (y1 - y0); }
      ctx.clearRect(0, 0, w, h); frame(ctx, x0, y0, x1, y1, C);
      for (k = 0; k <= 90; k += 30) { K.line(ctx, x0, Y(k), x1, Y(k), 'rgba(255,255,255,0.07)', 1); K.text(ctx, k + '°', x0 - 5, Y(k), C.muted, K.NUMS, 'right'); }
      for (k = 6; k <= 18; k += (nar ? 6 : 3)) K.text(ctx, K.hm(k), X(k), y1 + 13, C.muted, K.NUMS);
      K.text(ctx, 'האופק', X(hour.value < 12 ? 14 : 10), Y(90) - 10, C.muted, K.SMALL, 'center', true); K.text(ctx, 'מעל הראש', x1 - 6, Y(0) + 12, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
      for (t = 4; t <= 20.001; t += 0.1) { g = gammaOf(lat, dec, t); if (first) { ctx.moveTo(X(t), Y(g)); first = false; } else ctx.lineTo(X(t), Y(g)); }
      ctx.stroke(); ctx.restore();
      g = gammaOf(lat, dec, hour.value);
      K.line(ctx, X(hour.value), y0, X(hour.value), y1, C.text + '88', 1.5); if (g <= 90) K.dot(ctx, X(hour.value), Y(g), 5.5, C.you);
      hand.paint(ctx);
      var s = nar ? Math.min(w * 0.014, h * 0.011) : Math.min(w * 0.0055, h * 0.016);
      shadowScene(ctx, nar ? w * 0.45 : w * 0.78, nar ? h * 0.93 : h * 0.72, s * 10 / BUILDING, C, Math.min(g, 90));
      var noon = Math.abs(lat - dec), st = SITES.filter(function (q) { return q.value === lat; })[0];
      out.set('<b>' + H.dayStr(H.MJD_2027 + day.value - 1) + '</b>, ' + st.at + ', בשעה <b>' + K.hm(hour.value) + '</b>: ' +
        (g >= 90 ? 'השמש <b>מתחת לאופק</b>, והמטרה בחושך.' : 'השמש נמצאת <b>γ = ' + fmt(g, 1) + '°</b> מהאנך, והצל של בניין בגובה 10 מטרים הוא <b>' + (BUILDING * Math.tan(g * D2R) > 200 ? 'יותר מ-200' : fmt(BUILDING * Math.tan(g * D2R), 1)) + ' מטרים</b>.') +
        ' בצהריים של היום הזה γ יורדת עד <b>' + fmt(noon, 1) + '°</b>' + (noon < 0.3 ? ': השמש בדיוק מעל הראש.' : ', ולא עד אפס.'));
    });
  });

  /* =====================================================================================
     4. Attitude modes: power, drag and where the payload looks.
     ===================================================================================== */
  Campus.sim('t5-modes', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.12 : 0.48);
    var mode = api.choice({ label: 'מצב ההכוון', value: 'nadir', options: MODES });
    var beta = api.slider({ label: 'זווית β', min: 0, max: 75, step: 5, value: 20, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('לוויין בגובה 500 ק"מ עם פאנלים קבועים לגוף. הגרר מחושב רק מהשטח שהפאנלים מפנים אל כיוון התנועה, ביחס לשטחם המלא. "שיוט" כאן: מקסימום שמש באור ומינימום גרר בליקוי. במבט מעל מישור המסלול השמש מימין.');
    api.onState(function (s) { if (s.mode != null) mode.set(s.mode); if (s.beta != null) beta.set(s.beta); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = w < 480, b = beta.value, m = mode.value, att = function (u) { return attitude(m, u, b, 0, H_IMG); }, av = averages(att);
      ctx.clearRect(0, 0, w, h);
      var gx1 = nar ? w - 12 : w * 0.6, gy1 = nar ? h * 0.44 : h - 30;
      powerGraph(ctx, 44, 14, gx1, gy1, C, b, H_IMG, att, null, [['drag', C.d, [6, 4]], ['power', C.you]]);
      if (!nar) K.legend(ctx, [[C.you, 'חשמל'], [C.d, 'גרר']], w - 10, 16, C);
      var R = nar ? Math.min(w * 0.24, h * 0.16) : Math.min(w * 0.1, h * 0.3);
      orbitView(ctx, nar ? w * 0.42 : w * 0.79, nar ? h * 0.76 : h * 0.5, R, C, b, H_IMG, att, null);
      var words = { nadir: 'המטע"ד מביט אל הנדיר והפאנלים פונים קדימה, אל כיוון התנועה.', sun: 'הפאנלים פונים אל השמש לאורך כל ההקפה, והמטע"ד מביט אל הנדיר רק לזמן קצר, פעמיים בהקפה.', drag: 'הפאנלים מקבילים לכיוון התנועה, והמטע"ד מביט אל הנדיר.', cruise: 'באור הפאנלים פונים אל השמש; בליקוי הם מקבילים לכיוון התנועה.' };
      out.set(words[m] + ' בממוצע על הקפה: <span class=\'c-you\'>חשמל</span> <b>' + fmt(av.power * 100) + '%</b> מהמרבי, <span class=\'c-d\'>גרר של הפאנלים</span> <b>' + fmt(av.drag * 100) + '%</b> מהמרבי, ו<span class=\'c-c\'>המטע"ד</span> מביט אל הנדיר <b>' + (av.nadir > 0.99 ? 'כל הזמן' : av.nadir < 0.01 ? 'אף פעם' : fmt(av.nadir * 100) + '% מהזמן') + '</b>.');
    });
  });

  /* ---------- glossary visuals ---------- */
  Campus.gloss('g-beta-angle', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    api.onDraw(function () { var ctx = cv.ctx, w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h); betaSide(ctx, w * 0.42, h * 0.6, Math.min(w * 0.2, h * 0.3), C, 35); });
  });
  Campus.gloss('g-alpha', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w * 0.42, cy = h * 0.72, L = Math.min(w * 0.3, h * 0.5), a = 40 * D2R;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.a; ctx.fillRect(cx - L * 0.7, cy - 5, L * 1.4, 10); ctx.restore();
      K.arrow(ctx, cx, cy - 5, cx, cy - 5 - L, C.text, 2);
      var sx = cx + Math.sin(a) * L * 1.15, sy = cy - 5 - Math.cos(a) * L * 1.15;
      K.line(ctx, cx, cy - 5, sx, sy, C.you, 2, [5, 4]); sunDisc(ctx, sx, sy, 7, C);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy - 5, L * 0.5, -Math.PI / 2, -Math.PI / 2 + a); ctx.stroke(); ctx.restore();
      K.text(ctx, 'α', cx + Math.sin(a / 2) * L * 0.64, cy - 5 - Math.cos(a / 2) * L * 0.64, C.you, K.SYM);
    });
  });
  Campus.gloss('g-gamma', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    api.onDraw(function () { var ctx = cv.ctx, w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h); shadowScene(ctx, w * 0.5, h * 0.82, Math.min(w * 0.016, h * 0.03), C, 35); });
  });
})();
