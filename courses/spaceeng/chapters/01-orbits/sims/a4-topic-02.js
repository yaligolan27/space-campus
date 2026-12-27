/* Chapter 4, topic 2: geosynchronous and geostationary orbits. */
(function () {
  'use strict';
  var K = window.ApolloCh4, fmt = K.fmt, D2R = K.D2R, R2D = K.R2D, TAU = 2 * Math.PI;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var HOME = { lat: 31.5, lon: 35 };            // deg, the learner's station (Israel)
  var RQ = K.RE_EQ;                             // km: the orbits of this topic lie over the equator, so altitudes are measured from the equatorial radius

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
    api.note('זמן המחזור קבוע: יממה כוכבית. כשהמסלול אליפטי, האפוגיאה בצפון. כל נקודה על העקבה היא שעה. שנייה אחת בסימולציה היא שעתיים.');
    var V = window.ApolloView.add(api, cv);
    api.onState(function (s) {
      if (s.preset != null && opt.presets) s = opt.presets[s.preset];
      if (s.mark) mark = s.mark; if (s.lon != null) lon = s.lon; if (s.inc != null) inc.set(s.inc); if (s.ecc != null) ecc.set(s.ecc);
    });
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
  Campus.sim('t6-fig8', K.fig8({ inc: 0, ecc: 0, lon: HOME.lon, mark: { name: 'ישראל', lat: HOME.lat, lon: HOME.lon } }));

  /* =====================================================================================
     3. The view from the ground: the farther from the equator, the lower the satellite sits.
     ===================================================================================== */

  /* =====================================================================================
     4. How many geostationary satellites cover the world, and what stays uncovered.
     ===================================================================================== */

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
})();
