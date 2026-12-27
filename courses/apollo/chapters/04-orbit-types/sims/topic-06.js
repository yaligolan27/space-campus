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
  Campus.sim('t6-passes', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.02 : 0.7), t = 0, curve = [], stat = {}, trk = null, trkKey = -1, PMAX = 8;
    var inc = api.slider({ label: 'נטייה', min: 0, max: 100, step: 1, value: 97, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('לוויין אחד במסלול מעגלי בגובה 550 ק"מ. חליפה נספרת כשהלוויין גבוה מ-10° מעל האופק של האתר. המספרים הם ממוצע של 60 ימים. העמודות מימין למפה: החלק מהזמן שהלוויין מבלה בכל קו רוחב.');
    api.onState(function (s) { if (s.inc != null) inc.set(s.inc); });
    function current() { var i = inc.value; if (!stat[i]) stat[i] = passStats(i); return stat[i]; }
    var V = window.ApolloView.add(api, cv, { lat0: 30, lon0: SITE.lon });
    function draw() {
      /* in a low place the map stands under the 2D/3D switch, and the graph beside it */
      var ctx = cv.ctx, w = cv.w, h = cv.h, i = inc.value, low = cv.low, slim = low || w < 520, hw = low ? 46 : slim ? 64 : 118, mw = low ? w * 0.42 : Math.min(w - hw - 10, (h - 176) * 2), mh = mw / 2,
        x0 = low ? 4 : Math.max(0, (w - mw - hw - 10) / 2), y0 = low ? 64 : 0, hx = x0 + mw + 8, k, p;
      var im = Math.max(i <= 90 ? i : 180 - i, 0.01), st = current(), a = K.RE + H_LEO, lam = K.lam(H_LEO, EL_PASS);
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, x0, y0, mw, low && V.is3d ? h - 68 : mh, C, { dim: true }), o = { a: a, e: 0, inc: i, node: 10, M0: 0 }, sp;
      if (trkKey !== i) { trk = K.track(o, 0, K.T_SID, 15 * 60); trkKey = i; }
      M.track(trk, C.a + '99', 1.1);
      M.cap(SITE.lat, SITE.lon, lam, C.you + '26', C.you, 1.5);
      M.dot(SITE.lat, SITE.lon, 4, C.you); sp = M.xy(SITE.lat, SITE.lon);
      p = K.sub(o, t % K.T_SID);
      var seen = K.central(p[0], p[1], SITE.lat, SITE.lon) <= lam;
      M.sat(p[0], p[1], H_LEO, function (x, y, behind) {
        if (seen && sp.vis) K.line(ctx, sp.x, sp.y, x, y, C.you, 2);
        K.sat(ctx, x, y, C, behind ? C.b + '88' : C.b, 4.5);
      });
      /* time spent in each 5-degree band of latitude */
      function LY(la) { return y0 + (90 - la) / 180 * mh; }                                        // the map's latitude scale (also in 3D, for the bars)
      function F(la) { return 0.5 + Math.asin(K.clamp(Math.sin(la * D2R) / Math.sin(im * D2R), -1, 1)) / Math.PI; }
      var fr = [], fmax = 0;
      for (k = -90; k < 90; k += 5) { fr.push(F(k + 5) - F(k)); fmax = Math.max(fmax, fr[fr.length - 1]); }
      for (k = 0; k < 36; k++) if (fr[k] > 0) {
        var la = -90 + k * 5, mine = SITE.lat >= la && SITE.lat < la + 5;
        ctx.save(); ctx.fillStyle = mine ? C.you : C.b + 'cc'; ctx.fillRect(hx, LY(la + 5) + 1, Math.max(2, fr[k] / Math.max(fmax, 0.12) * (hw - 8)), LY(la) - LY(la + 5) - 2); ctx.restore();
      }
      if (!M.is3d) K.line(ctx, x0, LY(SITE.lat), hx + hw, LY(SITE.lat), C.you + '88', 1, [4, 4]); else K.line(ctx, hx - 4, LY(SITE.lat), hx + hw, LY(SITE.lat), C.you + '88', 1, [4, 4]);
      K.text(ctx, 'הזמן בכל קו רוחב', slim ? hx + hw : hx + hw / 2, y0 + mh + (low ? 16 : 12), C.muted, K.SMALL, slim ? 'right' : 'center', true);
      /* passes per day against inclination */
      var gx0 = low ? hx + hw + 34 : 46, gx1 = w - 14, gy0 = low ? 28 : mh + 38, gy1 = h - 32;
      function X(q) { return gx0 + q / 100 * (gx1 - gx0); } function Y(q) { return gy1 - Math.min(q, PMAX) / PMAX * (gy1 - gy0); }
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(gx0 + 0.5, gy0 + 0.5, gx1 - gx0, gy1 - gy0); ctx.restore();
      for (k = 0; k <= PMAX; k += 2) { K.line(ctx, gx0, Y(k), gx1, Y(k), 'rgba(255,255,255,0.07)', 1); K.text(ctx, k + '', gx0 - 6, Y(k), C.muted, K.NUMS, 'right'); }
      for (k = 0; k <= 100; k += 20) { K.line(ctx, X(k), gy1, X(k), gy1 + 4, C.muted, 1); K.text(ctx, k + '°', X(k), gy1 + 14, C.muted, K.NUMS); }
      K.text(ctx, 'נטייה', (gx0 + gx1) / 2 + (low ? 0 : 30), gy1 + 26, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'חליפות ביממה מעל האתר', low ? gx1 : gx1 - 8, low ? gy0 - 14 : gy0 + 12, C.muted, K.SMALL, 'right', true);
      K.line(ctx, X(SITE.lat), gy0, X(SITE.lat), gy1, C.you + '88', 1, [4, 4]);
      K.text(ctx, 'קו הרוחב של האתר', X(SITE.lat) + (low ? 6 : -6), low ? gy1 - 12 : gy0 + 12, C.you, K.SMALL, low ? 'left' : 'right', true);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.beginPath();
      for (k = 0; k < curve.length; k++) { if (k) ctx.lineTo(X(k * 2), Y(curve[k])); else ctx.moveTo(X(0), Y(curve[0])); }
      ctx.stroke(); ctx.restore();
      K.dot(ctx, X(i), Y(st.passes), 6, C.b); K.ring(ctx, X(i), Y(st.passes), 6, C.text, 1.5);
      if (st.passes < 0.01) out.set('בנטייה של <b>' + i + '°</b> הלוויין לא מגיע מספיק צפונה: האתר, בקו רוחב ' + SITE.lat + '°, לא רואה אותו אף פעם.');
      else out.set('בנטייה של <b>' + i + '°</b> הלוויין חולף מעל האתר <b>' + fmt(st.passes, 1) + ' פעמים</b> ביממה בממוצע, ונראה ממנו <b>' + fmt(st.minutes) + ' דקות</b> ביממה.' +
        (i > 89 ? ' הוא עובר מעל כל כדור הארץ, ולכן מקדיש לכל קו רוחב רק חלק קטן מזמנו.' : ''));
    }
    /* the curve is filled in, one point with every picture. Where motion is turned off it is there at once */
    function more() { if (curve.length <= 50) curve.push(passStats(curve.length * 2).passes); return curve.length <= 50; }
    api.onDraw(function () { if (Campus.still && Campus.still()) while (more()); draw(); });
    api.loop(function (dt) { if (dt) { t += dt * 900; more(); } draw(); });
  });

  /* =====================================================================================
     2. Light and dark periods: the local time of the passes drifts; a second plane fills the gap.
     ===================================================================================== */
  Campus.sim('t6-light', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1.0 : 0.58), DAYS = 120;
    var gap = api.slider({ label: 'הפרש מישורים', min: 0, max: 180, step: 5, value: 0, unit: '°', digits: 0 });
    var out = api.readout();
    api.note('שני לוויינים בגובה 500 ק"מ ובנטייה של 51.6°, ואתר בקו רוחב 32° צפון. כל נקודה היא החליפה המרכזית של סדרה ביום אחד: בכל יום יש לכל לוויין שתי סדרות, אחת בדרך צפונה ואחת בדרך דרומה. "אור" כאן הוא שעה מקומית בין 6:00 ל-18:00.');
    api.onState(function (s) { if (s.gap != null) gap.set(s.gap); });
    var a = K.RE + H_LIGHT, drift = (K.nodeRate(a, 0, I_LIGHT) - K.SUN_RATE) / 15;         // hours of local time per day; negative = earlier every day
    var u1 = Math.asin(Math.sin(SITE.lat * D2R) / Math.sin(I_LIGHT * D2R)), d1 = Math.atan2(Math.cos(I_LIGHT * D2R) * Math.sin(u1), Math.cos(u1)) * R2D / 15;
    var SER = [d1, 12 - d1], BASE = 9 - d1;                                               // hours after the node's local time: northbound and southbound series
    function lt(day, sat, ser) { return (((BASE + SER[ser] + drift * day + (sat ? gap.value / 15 : 0)) % 24) + 24) % 24; }
    function lit(x) { return x >= 6 && x <= 18; }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 50, x1 = w - 14, y0 = 14, yb = h - 136, d, s, r, v, dark = [0, 0, 0];
      function X(q) { return x0 + q / DAYS * (x1 - x0); } function Y(q) { return y0 + (24 - q) / 24 * (yb - y0); }
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.fillStyle = C.you + '24'; ctx.fillRect(x0, Y(18), x1 - x0, Y(6) - Y(18)); ctx.strokeStyle = C.line; ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, yb - y0); ctx.restore();
      for (v = 0; v <= 24; v += 6) K.text(ctx, K.hm(v === 24 ? 0 : v), x0 - 6, Y(v), C.muted, K.NUMS, 'right');
      for (d = 0; d <= DAYS; d += 30) { K.line(ctx, X(d), yb, X(d), yb + 4, C.muted, 1); K.text(ctx, d + '', X(d), yb + 14, C.muted, K.NUMS); }
      K.text(ctx, 'ימים', (x0 + x1) / 2 + 28, yb + 14, C.muted, K.SMALL, 'center', true);
      for (s = 1; s >= 0; s--) for (r = 0; r < 2; r++) for (d = 0; d < DAYS; d++) { v = lt(d, s, r); K.dot(ctx, X(d + 0.5), Y(v), 2.3, (s ? C.b : C.a) + (lit(v) ? '' : '55')); }
      K.tag(ctx, 'שעות האור', x1 - 10, Y(12), C.you, K.SMALL, 'right', true);
      K.tag(ctx, 'לילה', x1 - 10, Y(21), C.muted, K.SMALL, 'right', true); K.tag(ctx, 'לילה', x1 - 10, Y(3), C.muted, K.SMALL, 'right', true);
      var rows = ['לוויין 1', 'לוויין 2', 'שניהם'], by = yb + 30, cw = (x1 - x0) / DAYS;
      for (d = 0; d < DAYS; d++) {
        var ok = [lit(lt(d, 0, 0)) || lit(lt(d, 0, 1)), lit(lt(d, 1, 0)) || lit(lt(d, 1, 1))]; ok[2] = ok[0] || ok[1];
        for (r = 0; r < 3; r++) { if (!ok[r]) dark[r]++; ctx.fillStyle = ok[r] ? C.c + (r === 2 ? 'ee' : '88') : C.d + 'cc'; ctx.fillRect(X(d), by + r * 20, cw + 0.5, 14); }
      }
      for (r = 0; r < 3; r++) K.text(ctx, rows[r], x0 - 6, by + r * 20 + 7, r === 2 ? C.text : C.muted, K.SMALL, 'right', true);
      K.legend(ctx, [[C.c, 'סדרה באור'], [C.d, 'שתי הסדרות בלילה']], x1 - 2, by + 68, C);
      out.set('לוויין אחד: ב-<b>' + dark[0] + '</b> מתוך ' + DAYS + ' הימים שתי הסדרות שלו מעל האתר הן בלילה. ' +
        (gap.value === 0 ? 'הלוויין השני נמצא באותו מישור, ולכן הוא חשוך בדיוק באותם ימים.' : 'עם לוויין שני, במישור שמוסט ב-<b>' + gap.value + '°</b>, נשארים <b>' + dark[2] + ' ימים</b> בלי אף סדרה באור.' + (dark[2] === 0 ? ' שני המישורים משלימים זה את זה.' : '')));
    });
  });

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
  Campus.sim('t6-walker', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), t = 0, key = '', W = null, sats = null;
    var planes = api.slider({ label: 'מישורים', min: 1, max: 8, step: 1, value: 1, digits: 0 });
    var per = api.slider({ label: 'לוויינים במישור', min: 1, max: 12, step: 1, value: 11, digits: 0 });
    var alt = K.altSlider(api, { min: 400, max: 25000, value: 780, label: 'גובה' });
    var star = api.toggle({ label: 'מישורים קוטביים', value: true });
    var out = api.readout();
    api.note('ירוק: מקומות שרואים עכשיו לפחות לוויין אחד גבוה מ-8° מעל האופק. ורוד: מקומות שלא רואים אף לוויין. מישורים קוטביים: נטייה של 86.4°. כשהמתג כבוי: מישורים בנטייה של 55°, מפוזרים סביב קו המשווה. שנייה בהדגמה היא חמש דקות.');
    var V = window.ApolloView.add(api, cv, { lat0: 25, lon0: 20 });
    api.onState(function (s) { if (s.planes != null) planes.set(s.planes); if (s.per != null) per.set(s.per); if (s.h != null) alt.set(s.h); if (s.polar != null) star.set(s.polar); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, mw = Math.min(w, h * 2), mh = mw / 2, x0 = (w - mw) / 2, P = planes.value, S = per.value, H = alt.h, k, kk = P + '|' + S + '|' + H + '|' + star.value;
      if (kk !== key) { key = kk; sats = walker(P, S, H, star.value); W = worst(P, S, H, star.value); }
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, x0, 0, mw, mh, C, { dim: true }), G = cells(), c = coverage(sats, H, t), SH = ['', '2e', '48', '60', '78'];
      ctx.save();
      for (k = 0; k < c.n.length; k++) M.cell(G.la[k] - 3, G.lo[k] - 3, G.la[k] + 3, G.lo[k] + 3, c.n[k] ? C.c + SH[Math.min(c.n[k], 4)] : C.d + '70');
      M.flush(); ctx.restore();
      for (k = 0; k < sats.length; k++) (function (col) {
        M.sat(c.pos[k][3], c.pos[k][4], H, function (x, y, behind) { K.dot(ctx, x, y, sats.length > 40 ? 2.5 : 3.5, behind ? col + '66' : col); });
      })(C[PLANE_COLORS[sats[k].plane % 8]]);
      var head = '<b>' + (P === 1 ? 'מישור אחד' : P + ' מישורים') + '</b>, <b>' + (S === 1 ? 'לוויין אחד' : S + ' לוויינים') + '</b> ' + (P === 1 ? 'בו' : 'בכל אחד') + ': <b>' + (P * S === 1 ? 'לוויין אחד' : P * S + ' לוויינים') + '</b> בגובה <b>' + fmt(H) + ' ק"מ</b>. כל לוויין רואה <b>' + fmt(K.capFrac(H, EL_NET) * 100, 1) + '%</b> מכדור הארץ. ';
      if (W.frac > 0.9995) out.set(head + 'הכיסוי <b>רציף ומלא</b>: בכל רגע, כל מקום רואה לפחות <b>' + (W.kmin === 1 ? 'לוויין אחד' : W.kmin + ' לוויינים') + '</b>.');
      else out.set(head + 'עכשיו <b>' + fmt(c.frac * 100) + '%</b> מכדור הארץ רואים לוויין, וברגע הגרוע ביותר רק <b>' + fmt(W.frac * 100) + '%</b>. בכיסוי יש חורים.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt * 300; draw(); });
  });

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
    { name: 'תקשורת לתחנות מחקר בצפון הרחוק', win: 'זה מסלול ממשפחת מולניה וטונדרה.', need: [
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
  Campus.sim('t6-mission', function (host, api) {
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
  Campus.gloss('g-const', function (host, api) {
    var C = api.colors, cv = api.canvas(0.9), t = 0, rot = api.orbit(cv, { min: -112, max: 68 });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = Math.min(w, h) * 0.3, cx = w / 2, cy = h / 2, rho = 1.22, k, j, u, la, lo, p, i = 60 * D2R;
      ctx.clearRect(0, 0, w, h);
      K.globe(ctx, cx, cy, R, C, { lat0: 22 + rot.pitch, lon0: -t * 5 - rot.yaw }, { faint: true });
      var GI = K.globe(ctx, cx, cy, R, C, { lat0: 22 + rot.pitch, lon0: -rot.yaw }, { bare: true });
      for (k = 0; k < 3; k++) {
        GI.path(K.ring3(60, k * 120, 90), C[PLANE_COLORS[k]] + 'aa', 1.5, { rho: rho, back: C[PLANE_COLORS[k]] + '44' });
        for (j = 0; j < 4; j++) {
          u = t * 0.6 + TAU * j / 4 + k * TAU / 12; la = Math.asin(Math.sin(i) * Math.sin(u)) * R2D; lo = k * 120 + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) * R2D;
          p = GI.P(la, lo, rho); if (!p.hid) K.dot(ctx, p.x, p.y, 3.5, C[PLANE_COLORS[k]]);
        }
      }
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
