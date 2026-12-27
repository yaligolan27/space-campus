/* Chapter 4, topic 2: geosynchronous and geostationary orbits. */
(function () {
  'use strict';
  var K = window.ApolloCh4, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var HOME = { lat: 31.5, lon: 35 };            // deg, the learner's station (Israel)
  var W_E = TAU / K.T_SID;                      // rad/s, Earth's rotation rate
  var LAT_LIMIT = Math.acos(K.RE / (K.RE + K.H_GEO)) * R2D;   // deg, 81.3: beyond it no geostationary satellite is above the horizon
  var RQ = K.RE_EQ;                             // km: the orbits of this topic lie over the equator, so altitudes are measured from the equatorial radius
  var STARS = [0.3, 0.9, 1.4, 2.2, 2.6, 3.3, 3.9, 4.4, 5.0, 5.5, 5.9];   // rad, directions of background stars (fixed in space)

  /* =====================================================================================
     1. Matching Earth's rotation: at one altitude the satellite stays above the station.
     ===================================================================================== */
  Campus.sim('t2-sync', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), ground = false, th = 0, sat = 0.5;      // th: elapsed hours; sat: satellite angle (rad)
    var alt = api.slider({ label: 'גובה הלוויין', min: 20000, max: 50000, step: 2, value: 20200, unit: 'ק"מ', format: function (v) { return fmt(v); } });
    api.button('קפצו ל-35,786', function () { alt.set(K.H_GEO); sat = W_E * th * 3600; });      // and place the satellite above the station
    var tg = api.toggle({ label: 'מבט מהקרקע', value: false, onChange: function (v) { ground = v; } });
    var out = api.readout();
    api.note('מבט מעל הקוטב הצפוני, בקנה מידה. שנייה אחת בהדגמה היא שעתיים. הכוכבים ברקע קבועים במרחב.');
    api.onState(function (s) { if (s.h != null) { alt.set(s.h); if (s.h === K.H_GEO) sat = W_E * th * 3600; } if (s.ground != null) tg.set(s.ground); });
    api.keeps(function () { return [th, sat]; }, function (v) { th = v[0]; sat = v[1]; }, true);
    function sk() { return (Math.min(cv.w, cv.h) / 2 - 18) / (RQ + 50000); }
    function vw() { return ground ? W_E * th * 3600 : 0; }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var k = sk(), r = (RQ + alt.value) * k; return [cv.w / 2 + r * Math.cos(sat - vw()), cv.h / 2 - r * Math.sin(sat - vw())]; },
      hit: function (x, y) { return Math.abs(Math.hypot(x - cv.w / 2, y - cv.h / 2) - (RQ + alt.value) * sk()); },
      set: function (x, y) { var v = Math.hypot(x - cv.w / 2, y - cv.h / 2) / sk() - RQ; alt.set(Math.abs(v - K.H_GEO) < 120 ? K.H_GEO : K.clamp(Math.round(v / 10) * 10, 20000, 50000)); } }],
      { hint: 'גררו את המסלול פנימה או החוצה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, k = (Math.min(w, h) / 2 - 18) / (RQ + 50000);
      var hs = alt.value, r = RQ + hs, T = K.period(r), n = TAU / T, earth = W_E * th * 3600, view = ground ? earth : 0, j;
      function P(a, rad) { return [cx + rad * k * Math.cos(a - view), cy - rad * k * Math.sin(a - view)]; }
      ctx.clearRect(0, 0, w, h);
      STARS.forEach(function (a, q) { var p = P(a, (RQ + 50000) * (0.93 + 0.08 * (q % 3))); K.dot(ctx, p[0], p[1], 1.5, 'rgba(255,255,255,0.55)'); });
      K.ring(ctx, cx, cy, K.R_GEO * k, C.muted, 1, [3, 5]);
      K.text(ctx, '35,786', cx, cy + K.R_GEO * k + 11, C.muted, K.NUMS);
      K.ring(ctx, cx, cy, r * k, C.b + '66', 1.5);
      var Re = RQ * k, st = P(earth, RQ), far = P(earth, RQ + 50000), ps = P(sat, r);
      K.line(ctx, st[0], st[1], far[0], far[1], C.you + '88', 1.5, [5, 5]);
      K.globe(ctx, cx, cy, Re, C, { lat0: 90, lon0: -(earth - view) * R2D - 90 }, { faint: true });
      /* trail: where the satellite was in the last hours, in the current view */
      var back = ground ? (n - W_E) * 6 * 3600 : n * 3 * 3600;
      ctx.save(); ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (j = 0; j < 24; j++) {
        var p1 = P(sat - back * j / 24, r), p2 = P(sat - back * (j + 1) / 24, r);
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.5 * (1 - j / 24)).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      }
      ctx.restore();
      K.dot(ctx, st[0], st[1], 5, C.you);
      K.sat(ctx, ps[0], ps[1], C, C.b, 6); hand.paint(ctx, C.b);
      var lab = P(earth, RQ + 9500), na = earth - view + Math.PI / 2;
      K.text(ctx, 'התחנה', lab[0] + 15 * Math.cos(na), lab[1] - 15 * Math.sin(na), C.you, K.SMALL, 'center', true);
      var d = 360 * (86400 / T - 86400 / K.T_SID);                                    // deg per day relative to the ground, positive = eastward
      var head = 'בגובה <b>' + fmt(hs) + ' ק"מ</b> הלוויין נע ב-<b>' + fmt(K.vcirc(r), 2) + ' ק"מ בשנייה</b> ומשלים הקפה ב-<b>' + K.dur(T) + '</b>';
      if (Math.abs(d) < 0.05) out.set(head + ', בדיוק יממה כוכבית. הוא מקיף בקצב שבו כדור הארץ מסתובב, ולכן נשאר מעל התחנה.');
      else if (d > 0) out.set(head + ', פחות מיממה כוכבית. הוא מקדים את כדור הארץ ונודד <b>' + fmt(d, d < 10 ? 1 : 0) + '°</b> מזרחה בכל יממה.');
      else out.set(head + ', יותר מיממה כוכבית. הוא מפגר אחרי כדור הארץ ונודד <b>' + fmt(-d, -d < 10 ? 1 : 0) + '°</b> מערבה בכל יממה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { var n = TAU / K.period(RQ + alt.value); th += dt * 2; sat += n * dt * 7200; draw(); });
  });

  /* =====================================================================================
     2. A one-day orbit that is tilted or elliptical draws a figure of eight on the ground.
     ===================================================================================== */
  /* The same simulation serves topic 3 (Tundra and QZSS presets), so it is built by a factory: opt = {inc, ecc, lon, mark, presets}. */
  K.fig8 = function (opt) { return function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), lon = opt.lon, mark = opt.mark, t = 0, cache = null, key = '';
    var inc = api.slider({ label: 'נטייה', min: 0, max: 65, step: 0.1, value: opt.inc, unit: '°', digits: 1 });
    var ecc = api.slider({ label: 'אקסצנטריות', min: 0, max: 0.4, step: 0.005, value: opt.ecc, digits: 3 });
    (opt.presets || []).forEach(function (q) { api.button(q.label, function () { lon = q.lon; mark = q.mark; inc.set(q.inc); ecc.set(q.ecc); }); });
    var out = api.readout();
    api.note('זמן המחזור קבוע: יממה כוכבית. כשהמסלול אליפטי, האפוגיאה בצפון. כל נקודה על העקבה היא שעה. שנייה אחת בהדגמה היא שעתיים.');
    var V = window.ApolloView.add(api, cv);
    api.onState(function (s) {
      if (s.preset != null && opt.presets) s = opt.presets[s.preset];
      if (s.mark) mark = s.mark; if (s.lon != null) lon = s.lon; if (s.inc != null) inc.set(s.inc); if (s.ecc != null) ecc.set(s.ecc);
    });
    api.keeps(function () { return [lon, mark]; }, function (v) { lon = v[0]; mark = v[1]; }); api.keeps(function () { return t; }, function (v) { t = v; }, true);
    function compute() {
      var kk = inc.value + '|' + ecc.value + '|' + lon; if (kk === key) return cache; key = kk;
      var o = { a: K.R_GEO, e: ecc.value, inc: inc.value, node: lon + 90, argp: 270, M0: 0 }, pts = K.track(o, 0, K.T_SID, 288), north = 0, maxLat = 0, ew = 0, i;
      for (i = 0; i < 288; i++) { if (pts[i][0] > 0.01) north++; maxLat = Math.max(maxLat, Math.abs(pts[i][0])); ew = Math.max(ew, Math.abs(K.wrap(pts[i][1] - lon))); }
      cache = { o: o, pts: pts, north: north / 12, maxLat: maxLat, ew: ew }; return cache;
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, c = compute(), s = h / 150, i, p;
      ctx.clearRect(0, 0, w, h);
      var Rg = V.region(K, ctx, 0, 0, w, h, C, { lon0: lon, lat0: 0, scale: s }, { lat0: 18, lon0: lon }), q;
      Rg.track(c.pts, C.b, 2.5);
      for (i = 0; i < 288; i += 12) Rg.dot(c.pts[i][0], c.pts[i][1], 2.5, C.text);
      if (mark) {
        q = Rg.xy(mark.lat, mark.lon);
        if (q.vis) { K.dot(ctx, q.x, q.y, 5, C.you); K.tag(ctx, mark.name, q.x + 12, q.y - 14, C.you, K.SMALL, 'left', true); }
      }
      if (ecc.value > 0.02 && inc.value > 8) {
        q = Rg.xy(inc.value, lon); if (q.vis) K.tag(ctx, 'אפוגיאה', q.x - 14, q.y - 2, C.b, K.SMALL, 'right', true);
        q = Rg.xy(-inc.value, lon); if (q.vis) K.tag(ctx, 'פריגיאה', q.x - 14, q.y + 2, C.b, K.SMALL, 'right', true);
      }
      p = K.sub(c.o, t % K.T_SID);
      Rg.sat(p[0], p[1], p[2] - K.RE, function (x, y, behind) { K.sat(ctx, x, y, C, behind ? C.b + '88' : C.b, 6); });
      if (Rg.is3d) Rg.parallel(0, 'rgba(255,255,255,0.35)', 1, [3, 4]);
      else K.text(ctx, 'קו המשווה', Rg.x + Rg.w - 8, Rg.Y(0) - 10, C.muted, K.SMALL, 'right', true);
      Rg.end();
      var i0 = inc.value, e0 = ecc.value;
      if (i0 < 0.05 && e0 < 0.0025) out.set('נטייה אפס ומסלול מעגלי: העקבה מתכווצת לנקודה אחת על קו המשווה. זה לוויין <b>גאוסטציונרי</b>.');
      else if (i0 < 0.05) out.set('נטייה אפס, אבל המסלול אליפטי: הלוויין נע הלוך ושוב לאורך קו המשווה, עד <b>' + fmt(c.ew, 1) + '°</b> לכל צד. הוא גאוסינכרוני, לא גאוסטציונרי.');
      else out.set('מסלול <b>גאוסינכרוני</b>: הלוויין חוזר לאותה נקודה פעם ביממה. בין לבין הוא מגיע עד קו רוחב <b>' + fmt(c.maxLat, 1) + '°</b> צפון ודרום, וסוטה עד <b>' + fmt(c.ew, 1) + '°</b> מזרחה ומערבה. הוא מבלה <b>' + fmt(c.north, 1) + ' שעות</b> ביממה מצפון לקו המשווה.' +
        (e0 > 0.02 ? ' אפוגיאה בגובה <b>' + fmt(K.R_GEO * (1 + e0) - RQ) + ' ק"מ</b>, פריגיאה בגובה <b>' + fmt(K.R_GEO * (1 - e0) - RQ) + ' ק"מ</b>.' : ''));
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt * 7200; if (inc.value || ecc.value) draw(); });                 // over the equator on a circle the satellite stands still
  }; };
  Campus.sim('t2-fig8', K.fig8({ inc: 0, ecc: 0, lon: HOME.lon, mark: { name: 'ישראל', lat: HOME.lat, lon: HOME.lon } }));

  /* =====================================================================================
     3. The view from the ground: the farther from the equator, the lower the satellite sits.
     ===================================================================================== */
  Campus.sim('t2-elev', function (host, api) {
    var C = api.colors, cv = api.canvas(0.46);
    var lat = api.slider({ label: 'קו הרוחב שלכם', min: 0, max: 90, step: 0.1, value: 32, unit: '°', digits: 1 });
    var out = api.readout();
    api.note('חתך דרך קו האורך של הלוויין, בקנה מידה. התחנה נמצאת באותו קו אורך; מקו אורך אחר הלוויין נראה נמוך עוד יותר. כדור הארץ מקורב לכדור.');
    api.onState(function (s) { if (s.lat != null) lat.set(s.lat); });
    function eg() { var r = K.RE + K.H_GEO, k = Math.min((cv.w - 46) / (K.RE + r), cv.h * 0.4 / K.RE), R = K.RE * k; return { R: R, cx: 16 + R, cy: cv.h * 0.57 }; }
    var hand = api.grab(cv, [{ at: function () { var e = eg(), g = lat.value * D2R; return [e.cx + e.R * Math.cos(g), e.cy - e.R * Math.sin(g)]; },
      set: function (x, y) { var e = eg(); lat.set(K.clamp(Math.round(Math.atan2(e.cy - y, x - e.cx) * R2D * 10) / 10, 0, 90)); } }], { hint: 'גררו את התחנה לאורך כדור הארץ' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, g = lat.value * D2R, r = K.RE + K.H_GEO, k = Math.min((w - 46) / (K.RE + r), h * 0.4 / K.RE);
      var R = K.RE * k, cx = 16 + R, cy = h * 0.57, sx = cx + r * k, px = cx + R * Math.cos(g), py = cy - R * Math.sin(g);
      var el = K.elev(K.H_GEO, g), d = K.range(K.H_GEO, g), lim = LAT_LIMIT * D2R, up = el >= 0;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, cx, cy, sx, cy, C.muted, 1, [3, 5]);
      K.line(ctx, sx, cy, cx + R * Math.cos(lim), cy - R * Math.sin(lim), C.b + '55', 1, [2, 4]);
      K.line(ctx, sx, cy, cx + R * Math.cos(lim), cy + R * Math.sin(lim), C.b + '55', 1, [2, 4]);
      K.earthDisc(ctx, cx, cy, R, C);
      K.line(ctx, cx, cy - R - 10, cx, cy + R + 10, C.muted, 1);
      K.text(ctx, 'הקוטב הצפוני', cx, cy - R - 20, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'קו המשווה', cx + R + (sx - cx - R) * 0.45, cy + 13, C.muted, K.SMALL, 'center', true);
      K.dot(ctx, cx + R * Math.cos(lim), cy - R * Math.sin(lim), 2.5, C.b);
      var lx = cx + R * Math.cos(lim), ly = cy - R * Math.sin(lim);
      K.text(ctx, 'גבול הראייה: ' + fmt(LAT_LIMIT, 1) + '°', lx + (sx - lx) * 0.4, ly + (cy - ly) * 0.4 - 13, C.b + 'cc', K.SMALL, 'center', true);
      /* local horizon at the station, and the line of sight */
      var tx = Math.sin(g), ty = Math.cos(g), L = Math.max(46, R * 0.75);
      K.line(ctx, px - tx * L * 0.5, py - ty * L * 0.5, px + tx * L, py + ty * L, C.text, 1.5);
      K.line(ctx, px, py, sx, cy, up ? C.b : C.d, 2, up ? null : [5, 5]);
      var a0 = Math.atan2(ty, tx), a1 = Math.atan2(cy - py, sx - px);
      if (up && el > 1) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 30, a0, a1, true); ctx.stroke(); ctx.restore(); }
      var am = (a0 + a1) / 2;
      if (!up) K.text(ctx, 'מתחת לאופק', px + 84, py - 15, C.d, K.SMALL, 'center', true);
      else if (el > 25) K.text(ctx, fmt(el, 1) + '°', px + 54 * Math.cos(am), py + 54 * Math.sin(am), C.you, K.NUM);
      else K.text(ctx, fmt(el, 1) + '°', px + tx * (L + 26) - ty * 9, py + ty * (L + 26) + tx * 9, C.you, K.NUM);
      K.dot(ctx, px, py, 5, C.you); hand.paint(ctx);
      K.sat(ctx, sx, cy, C, C.b, 6);
      K.text(ctx, 'לוויין גאוסטציונרי', sx + 6, cy + 22, C.b, K.SMALL, 'right', true);
      /* inset: the sky as seen from the station, looking along the meridian */
      if (w > 480) {
        var iw = 150, ix = w - iw - 10, iy = 12, ic = ix + iw / 2, ib = iy + 78, ir = 58, e = el * D2R;
        K.text(ctx, 'השמיים מעל התחנה', ic, iy + 4, C.muted, K.SMALL, 'center', true);
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ic, ib, ir, Math.PI, 0); ctx.stroke(); ctx.restore();
        K.line(ctx, ix, ib, ix + iw, ib, C.text, 1.5);
        K.text(ctx, 'דרום', ix + iw - 2, ib + 12, C.muted, K.SMALL, 'right', true);
        K.text(ctx, 'צפון', ix + 2, ib + 12, C.muted, K.SMALL, 'left', true);
        if (up) { K.line(ctx, ic, ib, ic + ir * Math.cos(e), ib - ir * Math.sin(e), C.b + '88', 1.5); K.sat(ctx, ic + ir * Math.cos(e), ib - ir * Math.sin(e), C, C.b, 5); }
        else K.dot(ctx, ic + ir * Math.cos(e), ib - ir * Math.sin(e) + 2, 4, C.d + '99');
        K.dot(ctx, ic, ib, 4, C.you);
      }
      if (up) out.set('מקו רוחב <b>' + fmt(lat.value, 1) + '°</b> הלוויין נראה בזווית הגבהה של <b>' + fmt(el, 1) + '°</b>, במרחק <b>' + fmt(d) + ' ק"מ</b>. ההשהיה לכיוון אחד: <b>' + fmt(d / K.C_LIGHT * 1000) + ' אלפיות שנייה</b>.' + (el < 10 ? ' בזווית נמוכה כזאת כל גבעה או בניין מסתירים אותו.' : ''));
      else out.set('מקו רוחב <b>' + fmt(lat.value, 1) + '°</b> הלוויין נמצא מתחת לאופק. מעבר לקו רוחב <b>' + fmt(LAT_LIMIT, 1) + '°</b> אי אפשר לראות אף לוויין גאוסטציונרי.');
    });
  });

  /* =====================================================================================
     4. How many geostationary satellites cover the world, and what stays uncovered.
     ===================================================================================== */
  Campus.sim('t2-three', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), min10 = false, cache = null, key = '';
    var num = api.slider({ label: 'מספר לוויינים', min: 1, max: 6, step: 1, value: 1, digits: 0 });
    var tg = api.toggle({ label: 'רק מעל 10°', value: false, onChange: function (v) { min10 = v; } });
    var out = api.readout();
    api.note('הלוויינים במרווחים שווים על קו המשווה, הראשון מעל קו אורך 0°. כיסוי: האזור שממנו לוויין אחד לפחות נראה מעל האופק (או מעל 10°).');
    var V = window.ApolloView.add(api, cv, { lat0: 30, lon0: 20 });
    api.onState(function (s) { if (s.min10 != null) tg.set(s.min10); if (s.n != null) num.set(s.n); });
    function compute() {
      var kk = num.value + '|' + min10; if (kk === key) return cache; key = kk;
      var lam = K.lam(K.H_GEO, min10 ? 10 : 0), cl = Math.cos(lam), N = num.value, holes = [], tot = 0, cov = 0, la, lo, q, wgt, ok, edge = 0;
      for (la = -89; la < 90; la += 2) {
        wgt = Math.cos(la * D2R);
        for (lo = -179; lo < 180; lo += 2) {
          ok = false;
          for (q = 0; q < N && !ok; q++) ok = wgt * Math.cos((lo - q * 360 / N) * D2R) >= cl;
          tot += wgt; if (ok) cov += wgt; else holes.push(la, lo);
        }
      }
      cache = { lam: lam, holes: holes, frac: cov / tot }; return cache;
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, c = compute(), mw = Math.min(w, h * 2), mh = mw / 2, x0 = (w - mw) / 2, y0 = (h - mh) / 2, N = num.value, q, i;
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, x0, y0, mw, mh, C);
      for (q = 0; q < N; q++) M.cap(0, K.wrap(q * 360 / N), c.lam, C.b + '1c', C.b, 1.5);
      ctx.save();
      for (i = 0; i < c.holes.length; i += 2) M.cell(c.holes[i] - 1, c.holes[i + 1] - 1, c.holes[i] + 1, c.holes[i + 1] + 1, C.d + '77');
      M.flush(); ctx.restore();
      for (q = 0; q < N; q++) M.sat(0, K.wrap(q * 360 / N), K.H_GEO, function (x, y, behind) { K.sat(ctx, x, y, C, behind ? C.b + '88' : C.b, 5); });
      var limit = Math.acos(Math.cos(c.lam)) * R2D;
      out.set((N === 1 ? 'לוויין גאוסטציונרי אחד מכסה' : '<b>' + N + ' לוויינים</b> גאוסטציונריים מכסים יחד') + ' <b>' + fmt(c.frac * 100, 1) + '%</b> מכדור הארץ. ' +
        (N >= 3 ? 'כל קווי האורך מכוסים, אבל האזורים הוורודים נשארים בלי כיסוי: מעבר לקו רוחב <b>' + fmt(limit, 0) + '°</b> אף לוויין לא נראה' + (min10 ? ' מעל 10°.' : '.') : 'האזור הוורוד נשאר בלי כיסוי.'));
    });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-geo', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, k = (Math.min(w, h) / 2 - 12) / K.R_GEO, a = t * 0.5, Re = K.RE * k;
      ctx.clearRect(0, 0, w, h);
      K.ring(ctx, cx, cy, K.R_GEO * k, C.b + '66', 1.5);
      K.line(ctx, cx + Re * Math.cos(a), cy - Re * Math.sin(a), cx + K.R_GEO * k * Math.cos(a), cy - K.R_GEO * k * Math.sin(a), C.you + '88', 1.5, [4, 4]);
      K.globe(ctx, cx, cy, Re, C, { lat0: 90, lon0: -a * R2D - 90 }, { faint: true });
      K.dot(ctx, cx + Re * Math.cos(a), cy - Re * Math.sin(a), 4, C.you);
      K.sat(ctx, cx + K.R_GEO * k * Math.cos(a), cy - K.R_GEO * k * Math.sin(a), C, C.b, 5);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-fig8', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 0, o = { a: K.R_GEO, e: 0, inc: 45, node: 90, argp: 270, M0: 0 }, pts = K.track(o, 0, K.T_SID, 120);
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2, s = (h / 2 - 12) / 50, i, p;
      ctx.clearRect(0, 0, w, h);
      K.line(ctx, 10, cy, w - 10, cy, C.muted, 1); K.line(ctx, cx, 8, cx, h - 8, C.line, 1, [3, 4]);
      K.text(ctx, 'קו המשווה', w - 12, cy - 10, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i < pts.length; i++) { if (i) ctx.lineTo(cx + pts[i][1] * s, cy - pts[i][0] * s); else ctx.moveTo(cx + pts[i][1] * s, cy - pts[i][0] * s); }
      ctx.stroke(); ctx.restore();
      p = K.sub(o, (t * 9000) % K.T_SID);
      K.sat(ctx, cx + p[1] * s, cy - p[0] * s, C, C.b, 5);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-elev', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, R = h * 0.34, cx = R + 12, cy = h * 0.56, g = (40 + 38 * Math.sin(t * 0.6)) * D2R, sx = cx + R * (K.RE + K.H_GEO) / K.RE;
      var px = cx + R * Math.cos(g), py = cy - R * Math.sin(g), tx = Math.sin(g), ty = Math.cos(g), el = K.elev(K.H_GEO, g);
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, R, C);
      K.line(ctx, px - tx * 20, py - ty * 20, px + tx * 46, py + ty * 46, C.text, 1.5);
      K.line(ctx, px, py, sx, cy, el >= 0 ? C.b : C.d, 2, el >= 0 ? null : [4, 4]);
      K.dot(ctx, px, py, 4, C.you);
      K.text(ctx, el >= 0 ? fmt(el, 0) + '°' : '', w - 12, 16, C.you, K.NUM, 'right');
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
