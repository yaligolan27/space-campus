/* Chapter 6, topic 2: Earth's rotation, the seasons, the ecliptic and the vernal equinox. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH06, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var STEP = 360 * K.T_SID / (K.YEAR * K.T_SOL);          // deg, Earth's motion around the Sun during one 360-degree turn: 0.983
  var AU = 149.6;                                          // million km, mean distance to the Sun
  var EPS = H.OBL * D2R;
  var SITES = [{ value: 0, label: 'קו המשווה', at: 'על קו המשווה' }, { value: 32.08, label: 'תל אביב', at: 'בתל אביב' }, { value: 51.5, label: 'לונדון', at: 'בלונדון' }, { value: 69.65, label: 'טרומסה', at: 'בטרומסה, מצפון לחוג הקוטב' }];
  var MARKS = [[3, 20, 'מרץ'], [6, 21, 'יוני'], [9, 23, 'ספטמבר'], [12, 22, 'דצמבר']];   // equinoxes and solstices of 2027

  function sunDisc(ctx, x, y, r, C) { K.dot(ctx, x, y, r * 1.9, C.you + '22'); K.dot(ctx, x, y, r, C.you); }
  function night(ctx, x, y, r, dir) {                      // dark half of a disc; dir = math angle (rad) of the direction away from the Sun
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.58)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -dir - Math.PI / 2, -dir + Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function minSec(sec) { var m = Math.floor(sec / 60), s = Math.round(sec - m * 60); if (s === 60) { m++; s = 0; } return m + ' דקות ו-' + s + ' שניות'; }

  /* =====================================================================================
     1. A 360-degree turn is not a day: the solar day and the sidereal day.
     ===================================================================================== */
  function dayOrbit(w, h, stacked) {                       // the orbit view: centre (the Sun) and radius
    return { ox: stacked ? w / 2 : w * 0.25, oy: stacked ? h * 0.3 : h / 2, Ro: Math.min(stacked ? w * 0.36 : w * 0.19, (stacked ? h * 0.52 : h) / 2 - 26) };
  }
  function dayScene(ctx, w, h, C, n, o) {
    o = o || {};
    var th = n * STEP * D2R, stacked = o.stacked, big = !o.small, g = dayOrbit(w, h, stacked);
    var ox = g.ox, oy = g.oy, Ro = g.Ro, re = Math.max(7, Ro * 0.1);
    var ex = ox + Ro * Math.cos(th), ey = oy - Ro * Math.sin(th);
    /* orbit view */
    K.ring(ctx, ox, oy, Ro, C.line, 1.5, [3, 5]); sunDisc(ctx, ox, oy, Math.max(7, Ro * 0.09), C);
    K.ring(ctx, ox + Ro, oy, re, C.muted + '99', 1, [2, 3]);                                 // where Earth started
    K.line(ctx, ex, ey, ox, oy, C.you + '88', 1.5);                                          // towards the Sun
    K.line(ctx, ex - re, ey, Math.max(6, ex - re - Ro * 0.8), ey, C.e, 1.5, [5, 4]);         // towards the distant star: always the same direction
    K.earthDisc(ctx, ex, ey, re, C, { lat0: 90, lon0: 125 }); night(ctx, ex, ey, re, th); K.dot(ctx, ex - re, ey, 3, C.c);
    if (big) K.text(ctx, 'המסלול סביב השמש', ox, stacked ? oy - Ro - re - 8 : oy + Ro + 14, C.muted, K.SMALL, 'center', true);      // above it where the close-up stands under it
    /* close-up of Earth, seen from above the north pole */
    var zx = stacked ? w * 0.6 : w * 0.8, zy = stacked ? h * 0.78 : h / 2, rz = stacked ? Math.min(w * 0.16, h * 0.12) : Math.min(w * 0.09, h * 0.22), L = rz * 1.5;
    if (o.small) return;
    K.earthDisc(ctx, zx, zy, rz, C, { lat0: 90, lon0: 125 }); night(ctx, zx, zy, rz, th);
    K.arrow(ctx, zx - rz, zy, zx - rz - L * 0.8, zy, C.e, 2, [5, 4]);
    K.tag(ctx, 'אל כוכב רחוק', zx - rz - L * 0.4, zy + 18, C.e, K.SMALL, 'center', true);
    var sa = Math.PI + th, sxE = zx + Math.cos(sa) * (rz + L * 0.8), syE = zy - Math.sin(sa) * (rz + L * 0.8);
    K.arrow(ctx, zx + Math.cos(sa) * rz, zy - Math.sin(sa) * rz, sxE, syE, C.you, 2.5);
    K.tag(ctx, 'אל השמש', K.clamp(sxE, 40, w - 40), K.clamp(syE + (Math.sin(sa) < -0.3 ? 14 : -14), 12, h - 10), C.you, K.SMALL, 'center', true);
    var gap = (n * STEP) % 360;
    if (gap > 0.01) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(zx, zy, rz + 9, -Math.PI, -Math.PI - gap * D2R, true); ctx.stroke(); ctx.restore(); }
    K.dot(ctx, zx - rz, zy, 5, C.c); K.ring(ctx, zx - rz, zy, 5, C.text, 1.5);
    K.tag(ctx, 'הצופה', zx - rz + 10, zy - 16, C.c, K.SMALL, 'left', true);
  }
  Campus.sim('t2-day', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.3 : 0.48);
    var turns = api.slider({ label: 'סיבובים שלמים', min: 0, max: 366, step: 1, value: 1, digits: 0 });
    var out = api.readout();
    api.note('המסלול מעגלי והציר לא נוטה. במציאות אורך היממה השמשית משתנה לאורך השנה בעד חצי דקה לכל כיוון, ו-24 שעות הן הממוצע.');
    api.onState(function (s) { if (s.n != null) turns.set(s.n); });
    /* Earth on its orbit: dragging it round sets the number of whole turns that brings it there (no jump back past the start). */
    var hand = api.grab(cv, [{ at: function () { var g = dayOrbit(cv.w, cv.h, cv.w < 480), th = turns.value * STEP * D2R; return [g.ox + g.Ro * Math.cos(th), g.oy - g.Ro * Math.sin(th)]; },
      set: function (x, y) {
        var g = dayOrbit(cv.w, cv.h, cv.w < 480), a = (Math.atan2(g.oy - y, x - g.ox) * R2D + 360) % 360, now = turns.value * STEP;
        if (a - now > 180) a -= 360; else if (now - a > 180) a += 360;
        turns.set(K.clamp(Math.round(a / STEP), 0, 366));
      } }], { hint: 'גררו את כדור הארץ במסלולו' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, n = turns.value, ang = n * STEP, gap = ang % 360, sec = gap / 360 * K.T_SOL, days = n * K.T_SID / K.T_SOL;
      ctx.clearRect(0, 0, w, h); dayScene(ctx, w, h, C, n, { stacked: w < 480 }); hand.paint(ctx);
      if (!n) { out.set('נקודת ההתחלה: <span class=\'c-c\'>הצופה</span> עומד בדיוק מתחת לשמש, והשעה אצלו 12:00. הכוכב הרחוק נמצא באותו כיוון, הרחק מאחורי השמש.'); return; }
      out.set('אחרי <b>' + n + '</b> ' + (n === 1 ? 'סיבוב שלם' : 'סיבובים שלמים') + ' של 360° <span class=\'c-c\'>הצופה</span> שוב מול אותו כוכב. בינתיים כדור הארץ התקדם <b>' + fmt(ang, ang < 10 ? 2 : 0) + '°</b> סביב השמש, ולכן ' +
        (gap < 0.5 || gap > 359.5 ? 'השמש שוב כמעט בדיוק מעליו.' : 'כדי לחזור אל מתחת לשמש חסרות לו <b>' + fmt(gap, gap < 10 ? 2 : 0) + '°</b> (<span class=\'c-d\'>הקשת הוורודה</span>), שהן <b>' + (sec < 3600 ? minSec(sec) : fmt(sec / 3600, 1) + ' שעות') + '</b> של סיבוב.') +
        ' השעה אצלו לפי השמש: <b>' + K.hm(12 - gap / 15) + '</b>. עברו <b>' + fmt(days, 2) + '</b> יממות של 24 שעות.');
    });
  });

  /* =====================================================================================
     2. The tilted axis and the seasons.
     ===================================================================================== */
  /* Earth seen from a point in the plane of its orbit, with the Sun on the left and the pole of the orbit up. L = the Sun's ecliptic longitude (deg). */
  function seasonGlobe(ctx, cx, cy, R, C, L, lat, lon0, o) {
    o = o || {};
    var sL = Math.sin(L * D2R), cL = Math.cos(L * D2R), lat0 = Math.asin(Math.sin(EPS) * cL), tau = Math.atan2(Math.sin(EPS) * sL, Math.cos(EPS)), ct = Math.cos(tau), st = Math.sin(tau), k, G;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-tau); ctx.translate(-cx, -cy);
    G = K.globe(ctx, cx, cy, R, C, { lat0: lat0 * R2D, lon0: lon0 }, { faint: true });
    ctx.restore();
    function S(la, lo) { var v = G.V(la, lo), xs = v[0] * ct - v[1] * st, ys = v[0] * st + v[1] * ct; return { x: cx + R * xs, y: cy - R * ys, z: v[2], lit: xs < 0 }; }
    function circle(la, colDay, colNight, wd) {
      var a, b;
      for (k = 0; k < 120; k++) {
        a = S(la, k * 3); b = S(la, k * 3 + 3);
        if (a.z >= 0 && b.z >= 0) K.line(ctx, a.x, a.y, b.x, b.y, (a.lit && b.lit) ? colDay : colNight, wd);
      }
    }
    night(ctx, cx, cy, R, 0);
    circle(0, C.muted, C.muted + '88', 1.2);
    if (lat != null) circle(lat, C.you, C.e, 3);
    /* the axis: drawn outside the disc only */
    var c0 = Math.cos(lat0), ax = -c0 * st, ay = c0 * ct, len = Math.sqrt(ax * ax + ay * ay), ux = ax / len, uy = ay / len;
    var nIn = lat0 >= 0 ? len : 1, sIn = lat0 <= 0 ? len : 1, ext = o.small ? 1.22 : 1.3;
    K.line(ctx, cx + ux * R * nIn, cy - uy * R * nIn, cx + ux * R * ext, cy - uy * R * ext, C.text, 2);
    K.line(ctx, cx - ux * R * sIn, cy + uy * R * sIn, cx - ux * R * ext, cy + uy * R * ext, C.text, 2);
    if (!o.small) K.text(ctx, 'צפון', cx + ux * R * (ext + 0.13), cy - uy * R * (ext + 0.13), C.text, K.SMALL, 'center', true);
    K.line(ctx, cx, cy - R, cx, cy + R, C.text + '55', 1, [3, 4]);                             // the day-night line, seen edge-on
    if (lat != null && o.site != null) { var p = S(lat, o.site); if (p.z >= 0) { K.dot(ctx, p.x, p.y, 4.5, C.c); K.ring(ctx, p.x, p.y, 4.5, C.text, 1.5); } }
    for (k = -2; k <= 2; k++) K.arrow(ctx, cx - R * (o.small ? 1.75 : 1.9), cy + k * R * 0.42, cx - R * 1.18, cy + k * R * 0.42, C.you + '99', 1.5);
  }
  /* The orbit from above: the axis keeps its direction while Earth goes round. */
  function orbitInset(ctx, ix, iy, ri, C, L, small) {
    var k, a, ex = ix - ri * Math.cos(L * D2R), ey = iy + ri * Math.sin(L * D2R);
    K.ring(ctx, ix, iy, ri, C.line, 1.5, [3, 5]); sunDisc(ctx, ix, iy, small ? 5 : 7, C);
    for (k = 0; k < 4; k++) {
      a = k * 90 * D2R;                                                                        // the Sun's longitude at the mark: 0, 90, 180, 270
      K.dot(ctx, ix - ri * Math.cos(a), iy + ri * Math.sin(a), 2.5, C.muted);
      if (small) continue;
      ctx.font = K.SMALL; var far = 18 + ctx.measureText(MARKS[k][2]).width / 2;                // the Earth that passes, with its ring and its axis, does not come on a name: June and December stand under their dots, March and September beside them (outside a small ring)
      if (k % 2) K.text(ctx, MARKS[k][2], ix, iy + ri * Math.sin(a) + 23, C.muted, K.SMALL, 'center', true);
      else K.text(ctx, MARKS[k][2], ix - (ri < 80 ? ri + far : ri - far) * Math.cos(a), iy, C.muted, K.SMALL, 'center', true);
    }
    K.earthDisc(ctx, ex, ey, small ? 5 : 7, C);
    K.arrow(ctx, ex, ey, ex, ey - (small ? 16 : 22), C.text, 2);                               // the axis, projected on the orbit plane
  }
  Campus.sim('t2-seasons', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.28 : 0.52), rot = 20;
    var day = api.slider({ label: 'תאריך', min: 1, max: 365, step: 1, value: H.doy(6, 21), format: function (v) { return H.dayStr(H.MJD_2027 + v - 1); } });
    var site = api.choice({ label: 'קו רוחב', value: 32.08, options: SITES });
    var spin = api.toggle({ label: 'סיבוב', value: true });
    var out = api.readout();
    api.note('המבט הגדול הוא ממישור המסלול, כשהשמש תמיד משמאל וקרניה מקבילות. אורך היום גיאומטרי: בלי האטמוספרה, שמכופפת את האור ומוסיפה כמה דקות בזריחה ובשקיעה.');
    api.onState(function (s) { if (s.day != null) day.set(s.day); if (s.lat != null) site.set(s.lat); if (s.spin != null) spin.set(s.spin); });
    function tall() { return cv.w < 480 && cv.h > cv.w * 0.7; }                                       // the Sun's view over the orbit, and not beside it
    function inset() { var w = cv.w, h = cv.h, nar = tall(); var ri = nar ? Math.min(w * 0.24, h * 0.14) : Math.min(h * 0.36, w * 0.14); return { ri: ri, ix: nar ? w / 2 : Math.min(w * 0.82, ri < 80 ? w - ri - 66 : w), iy: nar ? h * 0.82 : h * 0.5 }; }
    function earthAt(g, n) { var L = H.sun(H.D2027(n, 12)).L * D2R; return [g.ix - g.ri * Math.cos(L), g.iy + g.ri * Math.sin(L)]; }
    /* Earth in the small orbit view: dragging it round the Sun sets the date. */
    var hand = api.grab(cv, [{ at: function () { return earthAt(inset(), day.value); },
      set: function (x, y) { var g = inset(); day.set(Math.round(api.nearest(function (n) { return earthAt(g, n); }, 1, 365, 182, x, y))); } }],
      { hint: 'גררו את כדור הארץ' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, nar = tall(), sun = H.sun(H.D2027(day.value, 12)), lat = site.value, g = inset(), near = !nar && g.ri < 80;      // near: the names stand outside the ring, and take the room beside the globe
      var R = nar ? Math.min(w * 0.27, h * 0.24) : Math.min(h * 0.33, w * (near ? 0.16 : 0.17)), cx = nar ? w * 0.56 : near ? R * 1.9 + 14 : w * 0.4, cy = nar ? h * 0.36 : h * 0.5;
      ctx.clearRect(0, 0, w, h);
      seasonGlobe(ctx, cx, cy, R, C, sun.L, lat, -rot, { site: 35 });
      K.text(ctx, 'יום', cx - R * 0.95, cy + R + 16, C.you, K.SMALL, 'center', true); K.text(ctx, 'לילה', cx + R * 0.95, cy + R + 16, C.e, K.SMALL, 'center', true);
      orbitInset(ctx, g.ix, g.iy, g.ri, C, sun.L); hand.paint(ctx);
      return sun;
    }
    api.onDraw(function () {
      var sun = draw(), lat = site.value, len = H.dayLen(lat, sun.dec), el = 90 - Math.abs(lat - sun.dec), s = SITES.filter(function (q) { return q.value === lat; })[0];
      out.set('<b>' + H.dayStr(H.MJD_2027 + day.value - 1) + '</b>: השמש נמצאת בדיוק מעל קו רוחב <b>' + fmt(Math.abs(sun.dec), 1) + '° ' + (sun.dec >= 0 ? 'צפון' : 'דרום') + '</b>. ' + s.at + ' ' +
        (len >= 24 ? '<b>השמש לא שוקעת</b> כל היממה' : len <= 0 ? '<b>השמש לא זורחת</b> כל היממה' : 'היום נמשך <b>' + fmt(len, 1) + ' שעות</b>, והשמש מגיעה בצהריים לגובה <b>' + fmt(el, 1) + '°</b> מעל האופק') +
        '. המרחק מהשמש: <b>' + fmt(sun.R * AU, 1) + ' מיליון ק"מ</b>.');
    });
    api.loop(function (dt) { if (!spin.value) return; rot = (rot + dt * 30) % 360; draw(); });
  });

  /* =====================================================================================
     3. The ecliptic meets the equator: the vernal equinox as a direction.
     ===================================================================================== */
  function skyView(w, h, o) {
    var rt = o.rot || { yaw: 0, pitch: 0 };
    return { yaw: ((o.yaw == null ? 62 : o.yaw) + rt.yaw) * D2R, pitch: 0.36 + rt.pitch * D2R, scale: o.R || Math.min(w * 0.4, h * 0.56), cx: o.cx || w / 2, cy: o.cy || h * 0.52 };
  }
  function ecl(t) { return [Math.cos(t), Math.sin(t) * Math.cos(EPS), Math.sin(t) * Math.sin(EPS)]; }   // a point of the ecliptic, t = longitude (rad)
  function skyScene(ctx, api, w, h, C, D, o) {
    o = o || {};
    var view = skyView(w, h, o), R = view.scale, k, a, b, t;
    function P(v) { return api.project(v, view); }
    function ring(f, col, wd) {
      for (k = 0; k < 120; k++) {
        a = P(f(k * 3 * D2R)); b = P(f((k * 3 + 3) * D2R));
        K.line(ctx, a.x, a.y, b.x, b.y, (a.d + b.d) / 2 > 0 ? col + '55' : col, (a.d + b.d) / 2 > 0 ? wd * 0.7 : wd);
      }
    }
    function eq(t) { return [Math.cos(t), Math.sin(t), 0]; }
    var ec = ecl;
    var c = P([0, 0, 0]), np = P([0, 0, 0.74]), sp = P([0, 0, -0.74]), ve = P([1.2, 0, 0]), au = P([-1, 0, 0]);
    K.line(ctx, sp.x, sp.y, np.x, np.y, C.a + '77', 1.5, [4, 4]);
    ring(eq, C.a, 2.5); ring(ec, C.e, 2.5);
    K.line(ctx, au.x, au.y, c.x, c.y, C.b + '66', 1.5, [4, 4]);
    K.arrow(ctx, c.x, c.y, ve.x, ve.y, C.b, 2.5);
    K.earthDisc(ctx, c.x, c.y, Math.max(6, R * 0.07), C);
    if (!o.small) {
      K.tag(ctx, 'נקודת האביב', Math.min(ve.x, w - 48), ve.y - 15, C.b, K.SMALL, 'center', true);
      t = P(eq(200 * D2R)); K.tag(ctx, 'המשווה השמימי', t.x, t.y + 14, C.a, K.SMALL, 'center', true);
      t = P(ec(118 * D2R)); K.tag(ctx, 'המילקה', t.x, t.y - 14, C.e, K.SMALL, 'center', true);
      K.text(ctx, 'צפון', np.x, np.y - 10, C.a, K.SMALL, 'center', true);
      for (k = 0; k < 4; k++) { t = P(ec(k * 90 * D2R)); K.dot(ctx, t.x, t.y, 3, C.text); }
    }
    if (D != null) {
      var sun = H.sun(D), s = P(ec(sun.L * D2R)), foot = P([Math.cos(sun.ra * D2R), Math.sin(sun.ra * D2R), 0]);
      if (!o.small && Math.abs(sun.dec) > 1) K.line(ctx, s.x, s.y, foot.x, foot.y, C.you + 'aa', 1.5, [3, 3]);
      K.line(ctx, c.x, c.y, s.x, s.y, C.you + '77', 1.5);
      sunDisc(ctx, s.x, s.y, o.small ? 5 : 8, C);
      return sun;
    }
    return null;
  }
  Campus.sim('t2-ecliptic', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.86 : 0.5), rot = api.orbit(cv, { min: -50, max: 60 });
    var day = api.slider({ label: 'תאריך', min: 1, max: 365, step: 1, value: H.doy(5, 5), format: function (v) { return H.dayStr(H.MJD_2027 + v - 1); } });
    var out = api.readout();
    api.note('כדור השמיים הוא ציור עזר, ואין לו גודל: הוא מראה רק כיוונים, כפי שהם נראים ממרכז כדור הארץ. השמש עצמה רחוקה כ-150 מיליון ק"מ.');
    api.onState(function (s) { if (s.day != null) day.set(s.day); });
    /* The Sun on the ecliptic: dragging it along the circle sets the date. A press anywhere else turns the sky. */
    function sunAt(v, n) { return api.project(ecl(H.sun(H.D2027(n, 12)).L * D2R), v); }
    var hand = api.grab(cv, [{ at: function () { var q = sunAt(skyView(cv.w, cv.h, { rot: rot }), day.value); return [q.x, q.y]; },
      set: function (x, y) { var v = skyView(cv.w, cv.h, { rot: rot }); day.set(Math.round(api.nearest(function (n) { return sunAt(v, n); }, 1, 365, 182, x, y))); } }],
      { hint: 'גררו את השמש לאורך המילקה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h);
      var sun = skyScene(ctx, api, w, h, C, H.D2027(day.value, 12), { rot: rot }), dec = sun.dec, near = Math.abs(dec) < 0.25;
      hand.paint(ctx);
      out.set('<b>' + H.dayStr(H.MJD_2027 + day.value - 1) + '</b>: השמש עברה <b>' + fmt(sun.L, 0) + '°</b> לאורך <span class=\'c-e\'>המילקה</span>, מאז שחלפה ב<span class=\'c-b\'>נקודת האביב</span>. ' +
        (near ? 'היא נמצאת <b>בדיוק על המשווה השמימי</b>: זה יום שוויון.' : 'היא נמצאת <b>' + fmt(Math.abs(dec), 1) + '°</b> ' + (dec > 0 ? 'מצפון' : 'מדרום') + ' ל<span class=\'c-a\'>משווה השמימי</span>' + (Math.abs(dec) > 23.42 ? ', הרחוק ביותר שאפשר: זה יום היפוך.' : '.')));
    });
  });

  /* =====================================================================================
     4. Sidereal time: the angle from the vernal equinox to the Greenwich meridian.
     ===================================================================================== */
  function gmstScene(ctx, w, h, C, D, o) {
    o = o || {};
    var cx = o.cx || w / 2, cy = o.cy || h / 2, R = o.R || Math.min(w * 0.24, h * 0.3), g = H.gmst(D), sun = H.sun(D), ga = g * D2R, sa = sun.ra * D2R, G, p, q;
    G = K.globe(ctx, cx, cy, R, C, { lat0: 90, lon0: -g - 90 }, { faint: !!o.small });
    night(ctx, cx, cy, R, sa + Math.PI);
    K.arrow(ctx, cx + R * 1.06, cy, cx + R * (o.small ? 1.5 : 1.75), cy, C.b, 2.5);                                    // the vernal equinox: fixed, to the right
    K.line(ctx, cx, cy, cx + R, cy, C.b + '88', 1.5, [4, 4]);
    K.line(ctx, cx, cy, cx + Math.cos(ga) * R * 1.32, cy - Math.sin(ga) * R * 1.32, C.d, 2.5);                         // the Greenwich meridian
    ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, R * 1.14, 0, -ga, true); ctx.stroke(); ctx.restore();
    p = { x: cx + Math.cos(sa) * R * 1.35, y: cy - Math.sin(sa) * R * 1.35 };
    K.line(ctx, cx + Math.cos(sa) * R * 1.05, cy - Math.sin(sa) * R * 1.05, p.x, p.y, C.you + '99', 1.5, [3, 4]); sunDisc(ctx, p.x, p.y, o.small ? 4 : 6, C);
    q = G.P(32.08, 34.78); K.dot(ctx, q.x, q.y, 3, C.c);
    K.dot(ctx, cx, cy, 2.5, C.text);
    if (!o.small) {
      /* the equinox keeps its place; the Sun has its name above or under it, and Greenwich at the end of its line, or beside the end where one of the two stands there */
      var ex = cx + R * 1.75 + 4, gx = Math.cos(ga), gy = -Math.sin(ga), off = 16 + Math.abs(gy) * 22, up = Math.sin(sa) >= 0 ? -16 : 16, taken = [[ex - 74, cy + 6, ex + 6, cy + 26]];
      function put(s, color, places) { var z = K.spot(ctx, s, K.SMALL, taken, places); K.tag(ctx, s, z[0], z[1], color, K.SMALL, 'center', true); }
      K.tag(ctx, 'נקודת האביב', ex, cy + 16, C.b, K.SMALL, 'right', true);
      put('השמש', C.you, [up, -up].map(function (y) { return [K.clamp(p.x, 30, w - 30), K.clamp(p.y + y, 10, h - 10)]; })); taken.push([p.x - 9, p.y - 9, p.x + 9, p.y + 9], [cx + R, cy - 5, ex, cy + 6]);
      put('גריניץ\'', C.d, [[cx + gx * R * 1.47, cy + gy * R * 1.47]].concat([off, -off, off + 20, -off - 20].map(function (z) { return [cx + gx * R * 1.3 - gy * z, cy + gy * R * 1.3 + gx * z]; })));
    }
    return { g: g, sun: sun };
  }
  Campus.sim('t2-gmst', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 0.92 : 0.5);
    var day = api.slider({ label: 'תאריך', min: 1, max: 365, step: 1, value: H.doy(12, 7), format: function (v) { return H.dayStr(H.MJD_2027 + v - 1); } });
    var hour = api.slider({ label: 'שעה (UTC)', min: 0, max: 24, step: 0.25, value: 10.5, format: function (v) { return K.hm(v) === '00:00' && v > 12 ? '24:00' : K.hm(v); } });
    var out = api.readout();
    api.note('מבט מעל הקוטב הצפוני. הזווית מחושבת בנוסחה מקורבת, שמדויקת לחלקי מעלה; הנקודה הירוקה היא תל אביב, וחצי הכדור החשוך מצויר כמו ביום שוויון. ההבדל בין UTC ל-UT1, פחות משנייה, אינו נראה כאן.');
    api.onState(function (s) { if (s.day != null) day.set(s.day); if (s.h != null) hour.set(s.h); });
    /* Two handles. The Greenwich line turns with the hour; the Sun's direction moves with the date (about a degree a day). */
    var RATE_H = 360.98564736629 / 24;                                            // deg per hour of UT: the rate in H.gmst
    function geo() { return { cx: cv.w * 0.46, cy: cv.h / 2, R: Math.min(cv.w * 0.24, cv.h * 0.3) }; }
    function sunAt(g, n) { var a = H.sun(H.D2027(n, hour.value)).ra * D2R; return [g.cx + Math.cos(a) * g.R * 1.35, g.cy - Math.sin(a) * g.R * 1.35]; }
    var hand = api.grab(cv, [
      { color: C.you, at: function () { return sunAt(geo(), day.value); },
        set: function (x, y) { var g = geo(); day.set(Math.round(api.nearest(function (n) { return sunAt(g, n); }, 1, 365, 182, x, y))); } },
      { color: C.d, at: function () { var g = geo(), a = H.gmst(H.D2027(day.value, hour.value)) * D2R; return [g.cx + Math.cos(a) * g.R * 1.32, g.cy - Math.sin(a) * g.R * 1.32]; },
        hit: function (x, y) {                                                  // anywhere along the outer part of the line
          var g = geo(), a = H.gmst(H.D2027(day.value, hour.value)) * D2R, u = [Math.cos(a), -Math.sin(a)], t = (x - g.cx) * u[0] + (y - g.cy) * u[1];
          return t < g.R * 0.5 || t > g.R * 1.45 ? 1e9 : Math.abs((x - g.cx) * u[1] - (y - g.cy) * u[0]);
        },
        set: function (x, y) {
          var g = geo(), phi = Math.atan2(g.cy - y, x - g.cx) * R2D, base = (((phi - H.gmst(H.D2027(day.value, 0))) % 360) + 360) % 360 / RATE_H;
          var best = base; if (base + 360 / RATE_H <= 24 && Math.abs(base + 360 / RATE_H - hour.value) < Math.abs(base - hour.value)) best = base + 360 / RATE_H;   // past midnight: keep going the same way
          hour.set(K.clamp(Math.round(best * 4) / 4, 0, 24));
        } }
    ], { hint: 'גררו את קו גריניץ\' או את השמש' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h);
      var r = gmstScene(ctx, w, h, C, H.D2027(day.value, hour.value), { cx: w * 0.46 }); hand.paint(ctx);
      out.set('<b>' + H.dayStr(H.MJD_2027 + day.value - 1) + '</b> בשעה <b>' + K.hm(hour.value) + '</b>: <span class=\'c-d\'>קו גריניץ\'</span> נמצא <b>' + fmt(r.g, 1) + '°</b> מזרחה מ<span class=\'c-b\'>נקודת האביב</span>. זה הזמן הכוכבי של גריניץ\': <b>' + K.hm(r.g / 15) + '</b> בשעות כוכביות. ' +
        'בתוך שעה אחת של שעון הזווית גדלה ב-<b>15.04°</b>, ובתוך יממה ב-<b>360.99°</b>.');
    });
  });

  /* ---------- glossary visuals ---------- */
  Campus.gloss('g-day', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6);
    api.onDraw(function () { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); dayScene(ctx, cv.w * 1.5, cv.h, C, 40, { small: true }); K.text(ctx, '360° אינם יממה', cv.w - 10, 14, C.muted, K.SMALL, 'right', true); });
  });
  Campus.gloss('g-tilt', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    api.onDraw(function () { var ctx = cv.ctx, w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h); seasonGlobe(ctx, w * 0.6, h / 2, Math.min(h * 0.32, w * 0.22), C, 90, null, 20, { small: true }); K.text(ctx, '23.44°', w - 10, 14, C.text, K.NUMS, 'right'); });
  });
  Campus.gloss('g-ecliptic', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), rot = api.orbit(cv, { min: -50, max: 60 });
    api.onDraw(function () { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); skyScene(ctx, api, cv.w, cv.h, C, H.D2027(H.doy(5, 5), 12), { small: true, R: Math.min(cv.w * 0.34, cv.h * 0.42), rot: rot }); });
  });
  Campus.gloss('g-gmst', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62);
    api.onDraw(function () { var ctx = cv.ctx; ctx.clearRect(0, 0, cv.w, cv.h); gmstScene(ctx, cv.w, cv.h, C, H.D2027(H.doy(12, 7), 10.5), { small: true, cx: cv.w * 0.44, R: Math.min(cv.w * 0.22, cv.h * 0.34) }); });
  });
})();
