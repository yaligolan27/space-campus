/* Chapter 4, topic 6: inclined orbits, constellations, and the mission sandbox of the summary. */
(function () {
  'use strict';
  var K = window.ApolloCh4, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var SITE = { lat: 32, lon: 35 };         // deg, the site served in t6-passes and t6-light
  var H_LEO = 550, EL_PASS = 10;           // km, deg: orbit altitude and minimum elevation of a useful pass in t6-passes
  var H_LIGHT = 500, I_LIGHT = 51.6;       // km, deg: the inclined orbit of t6-light
  var EL_NET = 8.2;                        // deg, minimum elevation in t6-walker (the design value of Iridium)
  var I_STAR = 86.4, I_DELTA = 55;         // deg, inclination of the near-polar and of the inclined pattern
  var STAR_SPREAD = 189.6;                 // deg, planes of the near-polar pattern: 31.6 deg apart, which leaves a 22 deg seam (Iridium)
  var PLANE_COLORS = ['a', 'b', 'c', 'e', 'you', 'd', 'text', 'muted'];

  /* Mean number of passes per day, and minutes in view per day, of one satellite over SITE (circular orbit, H_LEO, 60 days).
     Averaged over three sites on the same latitude, 8 deg of longitude apart: at a few inclinations the track nearly repeats
     every day (15 revolutions), and a single site would then see a few more or a few less passes than the long-term mean. */
  function passStats(inc) {
    var a = K.RE + H_LEO, n = Math.sqrt(K.MU / (a * a * a)), cl = Math.cos(K.lam(H_LEO, EL_PASS)), DAYS = 60, STEP = 30, SITES = 3, GAP = 8 * D2R;
    var ci = Math.cos(inc * D2R), si = Math.sin(inc * D2R), w = (K.ROT - K.nodeRate(a, 0, inc) / 86400) * D2R;   // rad/s, Earth's rotation relative to the orbit plane
    var cs = Math.cos(SITE.lat * D2R), y = ci * cs, z = si * Math.sin(SITE.lat * D2R), N = DAYS * 86400 / STEP, k, j, x, cu, su, ct, st, on, now, count = 0, inView = 0;
    /* both angles grow by the same small angle in every step, so each of them is turned on, without a sine: 172,800 steps take a sixth of the time, and the numbers are the same */
    var a1 = Math.cos(n * STEP), b1 = Math.sin(n * STEP), a2 = Math.cos(w * STEP), b2 = Math.sin(w * STEP);
    for (k = 0; k < SITES; k++) {                                                                       // each site GAP further east
      cu = 1; su = 0; ct = Math.cos(1 + k * GAP); st = Math.sin(1 + k * GAP); on = false;
      for (j = 0; j < N; j++) {
        now = cu * cs * ct + su * (y * st + z) >= cl;
        if (now) { inView++; if (!on) count++; }
        on = now;
        x = cu * a1 - su * b1; su = su * a1 + cu * b1; cu = x; x = ct * a2 - st * b2; st = st * a2 + ct * b2; ct = x;
      }
    }
    return { passes: count / DAYS / SITES, minutes: inView * STEP / 60 / DAYS / SITES };
  }
  K.passStats = passStats;

  /* =====================================================================================
     1. Inclination against passes: the satellite lingers near its highest latitude.
     ===================================================================================== */

  /* =====================================================================================
     2. Light and dark periods: the local time of the passes drifts; a second plane fills the gap.
     ===================================================================================== */

  /* =====================================================================================
     3. A constellation for continuous coverage: planes, satellites per plane, altitude.
     ===================================================================================== */
  var CELLS = null;
  function cells() {                                                                     // 6-degree grid: unit vectors and area weights
    if (CELLS) return CELLS;
    var la, lo, c; CELLS = { v: [], w: [], la: [], lo: [], sum: 0 };
    for (la = -87; la <= 87; la += 6) for (lo = -177; lo <= 177; lo += 6) {
      c = Math.cos(la * D2R); CELLS.v.push([c * Math.cos(lo * D2R), c * Math.sin(lo * D2R), Math.sin(la * D2R)]); CELLS.w.push(c); CELLS.la.push(la); CELLS.lo.push(lo); CELLS.sum += c;
    }
    return CELLS;
  }
  function walker(P, S, h, star) {
    var sats = [], k, j;
    for (k = 0; k < P; k++) for (j = 0; j < S; j++) sats.push({ a: K.RE + h, e: 0, inc: star ? I_STAR : I_DELTA, plane: k,
      node: star ? k * STAR_SPREAD / P : 360 * k / P, M0: 360 * j / S + (star ? (k % 2 ? 180 / S : 0) : 360 * k / (P * S)) });
    return sats;
  }
  /* Number of satellites in view of every grid cell at time t; returns { n: counts, frac: covered share of the surface, kmin, pos } */
  function coverage(sats, h, t) {
    var G = cells(), cl = Math.cos(K.lam(h, EL_NET)), pos = [], n = [], k, j, p, c, v, covered = 0, kmin = 1e9;
    for (j = 0; j < sats.length; j++) { p = K.sub(sats[j], t); c = Math.cos(p[0] * D2R); pos.push([c * Math.cos(p[1] * D2R), c * Math.sin(p[1] * D2R), Math.sin(p[0] * D2R), p[0], p[1]]); }
    for (k = 0; k < G.v.length; k++) {
      v = G.v[k]; c = 0;
      for (j = 0; j < pos.length; j++) if (v[0] * pos[j][0] + v[1] * pos[j][1] + v[2] * pos[j][2] >= cl) c++;
      n.push(c); if (c) covered += G.w[k]; if (c < kmin) kmin = c;
    }
    return { n: n, frac: covered / G.sum, kmin: kmin, pos: pos };
  }
  /* The worst moment of one slot period: smallest covered share and smallest number of satellites in view. */
  function worst(P, S, h, star) {
    var sats = walker(P, S, h, star), T = K.period(K.RE + h) / S, k, c, frac = 1, kmin = 1e9;
    for (k = 0; k < 12; k++) { c = coverage(sats, h, T * k / 12); frac = Math.min(frac, c.frac); kmin = Math.min(kmin, c.kmin); }
    return { frac: frac, kmin: kmin };
  }
  K.walkerWorst = worst;

  /* =====================================================================================
     Capstone sandbox (placed in the summary): pick an orbit and see which mission requirements it meets.
     ===================================================================================== */
  var MISSIONS = [
    { name: 'צילום שדות חקלאיים בכל העולם', win: 'זה מסלול הליוסינכרוני נמוך, כמו של Sentinel-2.', need: [
      ['פירוט: גובה של 400 עד 900 ק"מ', function (o) { return o.rp >= 400 && o.ra <= 900; }],
      ['כיסוי: המסלול מגיע לפחות עד קו רוחב 80°', function (o) { return o.maxLat >= 80; }],
      ['שעה מקומית קבועה: המישור מסתובב עם השמש', function (o) { return Math.abs(o.node - K.SUN_RATE) <= 0.03; }],
      ['גובה אחיד: מסלול כמעט מעגלי', function (o) { return o.e <= 0.005; }]] },
    { name: 'שידור טלוויזיה לצלחות קבועות', win: 'זה מסלול גאוסטציונרי.', need: [
      ['נשאר מעל אותו קו אורך: זמן מחזור של יממה כוכבית', function (o) { return Math.abs(o.T - K.T_SID) <= 600; }],
      ['לא נודד צפונה ודרומה: נטייה אפס', function (o) { return o.inc <= 0.5; }],
      ['לא מתנדנד מזרחה ומערבה: מסלול מעגלי', function (o) { return o.e <= 0.005; }]] },
    { name: 'תקשורת לתחנות מחקר בצפון הרחוק', win: 'זה מסלול מולניה.', need: [
      ['שהייה ארוכה: אקסצנטריות של 0.25 לפחות, ואפוגיאה מעל 35,000 ק"מ', function (o) { return o.e >= 0.25 && o.ra >= 35000; }],
      ['האפוגיאה נשארת בצפון: נטייה קריטית, 63.4°', function (o) { return Math.abs(o.inc - 63.4) <= 0.5; }],
      ['חוזר מעל אותו אזור בכל יום: זמן מחזור של יממה או של חצי יממה', function (o) { return Math.abs(o.T - K.T_SID) <= 600 || Math.abs(o.T - K.T_SID / 2) <= 600; }],
      ['לא נשרף באטמוספרה: פריגיאה מעל 400 ק"מ', function (o) { return o.rp >= 400; }]] },
    { name: 'אינטרנט מהיר עם השהיה קצרה', win: 'זה מסלול LEO נטוי. בגובה כזה כל לוויין רואה חלק קטן מכדור הארץ, ולכן לשירות רציף דרושים מאות או אלפי לוויינים.', need: [
      ['השהיה קצרה: גובה של עד 1,500 ק"מ', function (o) { return o.ra <= 1500; }],
      ['לא נופל בתוך חודשים: גובה של 400 ק"מ לפחות', function (o) { return o.rp >= 400; }],
      ['מכסה את רוב האזורים המיושבים: מגיע לפחות עד קו רוחב 50°', function (o) { return o.maxLat >= 50; }],
      ['מרחק קבוע מהקרקע: מסלול כמעט מעגלי', function (o) { return o.e <= 0.005; }]] }
  ];
  Campus.sim('sum-mission', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), t = 0, m = 0;
    var alt = K.altSlider(api, { min: 300, max: 40000, value: 420, label: 'גובה ממוצע' });
    var inc = api.slider({ label: 'נטייה', min: 0, max: 120, step: 0.1, value: 51.6, unit: '°', digits: 1 });
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0, max: 0.8, step: 0.001, value: 0, digits: 3 });
    api.button('המשימה הבאה', function () { m = (m + 1) % MISSIONS.length; });
    var out = api.readout();
    api.note('המסלול מוצג בקנה מידה, וגודל התמונה מתאים את עצמו למסלול. כשהמסלול אליפטי, האפוגיאה בצפון. קצב הסיבוב של המישור מחושב בקירוב מסדר ראשון. המספרים בדרישות מעוגלים.');
    api.onState(function (s) { if (s.mission != null) m = s.mission % MISSIONS.length; if (s.h != null) alt.set(s.h); if (s.inc != null) inc.set(s.inc); if (s.ecc != null) ecc.set(s.ecc); });
    function orbit() {
      var a = K.RE_EQ + alt.h, e = ecc.value, i = inc.value;
      return { a: a, e: e, inc: i, T: K.period(a), rp: a * (1 - e) - K.RE_EQ, ra: a * (1 + e) - K.RE_EQ, maxLat: i <= 90 ? i : 180 - i, node: K.nodeRate(a, e, i) };
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = orbit(), k, nu, r, u, ring = [], R, cx, cy;
      ctx.clearRect(0, 0, w, h);
      var i = o.inc * D2R, p = o.a * (1 - o.e * o.e);
      function at(v) { r = p / (1 + o.e * Math.cos(v)); u = 1.5 * Math.PI + v; return [Math.asin(K.clamp(Math.sin(i) * Math.sin(u), -1, 1)) * R2D, -40 + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) * R2D, r / K.RE_EQ]; }
      for (k = 0; k <= 180; k++) ring.push(at(TAU * k / 180));
      /* fit Earth and the whole orbit inside the canvas */
      var U = K.globe(ctx, 0, 0, 1, C, { lat0: 20, lon0: 0 }, { bare: true }), bx0 = -1, bx1 = 1, by0 = -1, by1 = 1;
      ring.forEach(function (g) { var s0 = U.P(g[0], g[1], g[2]); bx0 = Math.min(bx0, s0.x); bx1 = Math.max(bx1, s0.x); by0 = Math.min(by0, s0.y); by1 = Math.max(by1, s0.y); });
      R = Math.min((w - 48) / (bx1 - bx0), (h - 64) / (by1 - by0), h * 0.3);
      cx = w / 2 - R * (bx0 + bx1) / 2; cy = (h + 20) / 2 - R * (by0 + by1) / 2;
      K.globe(ctx, cx, cy, R, C, { lat0: 20, lon0: -t * 4 }, { faint: true });
      var GI = K.globe(ctx, cx, cy, R, C, { lat0: 20, lon0: 0 }, { bare: true });
      GI.path(ring, C.b, 2.5, { vary: true, back: C.b + '55' });
      var E = K.kepler(t * 0.7, o.e); nu = 2 * Math.atan2(Math.sqrt(1 + o.e) * Math.sin(E / 2), Math.sqrt(1 - o.e) * Math.cos(E / 2));
      var q = at(nu), s = GI.P(q[0], q[1], q[2]); if (!s.hid) K.sat(ctx, s.x, s.y, C, C.you, 5);
      K.text(ctx, 'המשימה: ' + MISSIONS[m].name, w - 14, 18, C.you, K.LABEL, 'right', true);
      var M = MISSIONS[m], ok = 0, lines = M.need.map(function (n) { var good = o.rp >= 120 && n[1](o); if (good) ok++; return (good ? '<b>✓</b> ' : '✗ ') + n[0]; });
      var facts = 'זמן מחזור <b>' + K.dur(o.T) + '</b>. ' + (o.e > 0.0005 ? 'פריגיאה בגובה <b>' + fmt(o.rp) + ' ק"מ</b>, אפוגיאה בגובה <b>' + fmt(o.ra) + ' ק"מ</b>. ' : 'גובה <b>' + fmt(o.rp) + ' ק"מ</b>. ') +
        'המישור מסתובב <b>' + fmt(Math.abs(o.node), 2) + '° ביום</b>' + (Math.abs(o.node) < 0.005 ? '' : o.node > 0 ? ' מזרחה' : ' מערבה') + '.';
      out.set((o.rp < 120 ? 'הפריגיאה נמוכה מדי: הלוויין נכנס לאטמוספרה. ' : '') + facts + '<br>' + lines.join('<br>') + '<br>' +
        (ok === M.need.length ? '<b>המסלול מתאים למשימה.</b> ' + M.win : 'המסלול ממלא <b>' + ok + ' מתוך ' + M.need.length + '</b> דרישות.'));
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; draw(); });
  });

  /* ---- glossary visual ---- */
})();
