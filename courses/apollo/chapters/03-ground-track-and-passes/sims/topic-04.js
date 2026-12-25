/* Chapter 3, topic 4: pass, silence, imaging run and series of passes. Uses 00-shared.js (window.ApolloCh3). */
(function () {
  'use strict';
  var K = window.ApolloCh3, D2R = K.D2R, R2D = K.R2D, F = K.F;
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var H_ISS = 420, INC_ISS = 51.6;      // km, deg: the International Space Station
  var MASK = 5;                         // deg, the working minimum elevation of the chapter (topic 3)
  var OFF_NADIR_MAX = 30;               // deg, how far from the nadir the imaging satellite of the first figure may look
  var STATION = { lat: 32, lon: 35 };   // a generic mid-latitude ground station
  var WHITE = 'rgba(255,255,255,0.6)', WHITE_DIM = 'rgba(255,255,255,0.22)';

  function ns(v) { return v === 0 ? '0°' : K.fmt(Math.abs(v), 0) + '° ' + (v > 0 ? 'צפון' : 'דרום'); }
  function signed(v) { return (v > 0 ? '+' : '') + v.toFixed(1); }
  /* Time (s) a circular orbit of period T spends within Earth central angle lam of a station, when its track passes at angle delta from it.
     The Earth is taken as standing still during the pass. */
  function passTime(T, lam, delta) { return delta >= lam ? 0 : T / Math.PI * Math.acos(K.clamp(Math.cos(lam) / Math.cos(delta), -1, 1)); }
  /* Earth central angle (rad) from the sub-satellite point at which a camera looking eta degrees off the nadir meets the ground. */
  function offNadirReach(h, eta) {
    var rho = Math.asin(K.RE / (K.RE + h)), e = eta * D2R;
    return Math.PI / 2 - e - Math.acos(K.clamp(Math.sin(e) / Math.sin(rho), -1, 1));
  }
  var scan = K.scan;      // all the passes over a station in a time span (00-shared.js)
  /* The sky of a station as a disc: zenith in the middle, horizon on the rim, north up and east to the right (as on a map). */
  function skyDisc(ctx, cx, cy, r, C, maskDeg, small) {
    var rm = r * (90 - maskDeg) / 90;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.moveTo(cx + rm, cy); ctx.arc(cx, cy, rm, 0, 2 * Math.PI, true); ctx.fillStyle = C.d + '30'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, rm, 0, 2 * Math.PI); ctx.fillStyle = C.c + '14'; ctx.fill();
    ctx.strokeStyle = WHITE_DIM; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, r * 2 / 3, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r / 3, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
    ctx.strokeStyle = C.d; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(cx, cy, rm, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = C.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
    ctx.restore();
    K.dot(ctx, cx, cy, 3, C.c);
    if (!small) {
      K.text(ctx, 'צפון', cx, cy - r - 11, C.muted, F.sm, 'center', true); K.text(ctx, 'דרום', cx, cy + r + 12, C.muted, F.sm, 'center', true);
      K.text(ctx, 'מזרח', cx + r + 6, cy, C.muted, F.sm, 'left', true); K.text(ctx, 'מערב', cx - r - 6, cy, C.muted, F.sm, 'right', true);
      K.text(ctx, '30°', cx + 4, cy - r * 2 / 3 - 8, C.muted, '600 11px "Handjet", monospace', 'left');
      K.text(ctx, '60°', cx + 4, cy - r / 3 - 8, C.muted, '600 11px "Handjet", monospace', 'left');
    }
  }
  /* Path of one pass across the sky disc. delta: Earth central angle of closest approach, to the east of the station; the satellite heads north.
     Returns the function that places a point of the pass (s = angle along the track from closest approach, rad). */
  function skyPass(ctx, cx, cy, r, C, h, delta, lamH, maskDeg) {
    function at(s) {
      var g = Math.acos(K.clamp(Math.cos(delta) * Math.cos(s), -1, 1)), el = K.elev(h, g), az = Math.atan2(Math.sin(delta) * Math.cos(s), Math.sin(s)), rr = r * (90 - el) / 90;
      return { x: cx + rr * Math.sin(az), y: cy - rr * Math.cos(az), el: el, g: g };
    }
    if (delta < lamH) {
      var sH = Math.acos(K.clamp(Math.cos(lamH) / Math.cos(delta), -1, 1)), n, a, b;
      for (n = -40; n < 40; n++) {
        a = at(sH * n / 40); b = at(sH * (n + 1) / 40);
        K.line(ctx, a.x, a.y, b.x, b.y, (a.el + b.el) / 2 >= maskDeg ? C.b : C.d, 3);
      }
    }
    return at;
  }

  /* =====================================================================================
     1. One revolution seen edge-on: the short pass, the long silence, and the imaging run somewhere else
     ===================================================================================== */
  Campus.sim('t4-rev-ring', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), run = true, yaaf = false, th = 5.6, TARGET = 2.25;      // rad, measured from the station, the way the satellite travels
    var alt = K.altSlider(api, { min: 200, max: 2000, value: H_ISS });
    var mask = api.slider({ label: 'הגבהה מינימלית', min: 0, max: 20, step: 1, value: MASK, unit: '°', digits: 0 });
    var tgRun = api.toggle({ label: 'הלוויין נע', value: true, onChange: function (v) { run = v; } });
    var tgY = api.toggle({ label: 'הציגו יעף', value: false, onChange: function (v) { yaaf = v; } });
    var out = api.readout();
    api.note('בקנה מידה, למסלול שעובר בדיוק מעל התחנה. כדור הארץ מצויר עומד במקום: בעשר דקות של חליפה הוא מסתובב רק 2.5°. היעף מצויר לצילום עד 30° מהנדיר.');
    api.onState(function (s) { if (s.h != null) alt.set(s.h); if (s.el != null) mask.set(s.el); if (s.yaaf != null) tgY.set(s.yaaf); if (s.run != null) tgRun.set(s.run); if (s.th != null) th = s.th * D2R; });
    api.loop(function (dt) { if (run) { th = (th + dt * 2 * Math.PI / 16) % (2 * Math.PI); api.redraw(); } });
    function rg() { var H = alt.h, k = (Math.min(cv.w, cv.h) / 2 - 36) / (K.RE + H); return { cx: cv.w / 2, cy: cv.h / 2 + 4, rk: (K.RE + H) * k }; }
    var hand = api.grab(cv, [{ r: 22, at: function () { var g = rg(); return [g.cx + g.rk * Math.sin(th), g.cy - g.rk * Math.cos(th)]; }, start: function () { if (run) tgRun.set(false); },
      set: function (x, y) { var g = rg(); th = (Math.atan2(x - g.cx, g.cy - y) + 2 * Math.PI) % (2 * Math.PI); } }], { hint: 'גררו את הלוויין סביב כדור הארץ' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, H = alt.h, T = K.period(H), lm = K.lam(H, mask.value), ly = offNadirReach(H, OFF_NADIR_MAX), sgn;
      var k = (Math.min(w, h) / 2 - 36) / (K.RE + H), cx = w / 2, cy = h / 2 + 4, Rk = K.RE * k, rk = (K.RE + H) * k, top = -Math.PI / 2;
      var px = cx + rk * Math.sin(th), py = cy - rk * Math.cos(th), fromSt = Math.min(th, 2 * Math.PI - th), inPass = fromSt <= lm, inYaaf = yaaf && Math.abs(th - TARGET) <= ly;
      var tx = cx + Rk * Math.sin(TARGET), ty = cy - Rk * Math.cos(TARGET);
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, Rk, C);
      ctx.save(); ctx.lineCap = 'butt';
      ctx.strokeStyle = C.d; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, rk, top + lm, top - lm + 2 * Math.PI); ctx.stroke();
      ctx.strokeStyle = C.c; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, rk, top - lm, top + lm); ctx.stroke();
      if (yaaf) { ctx.strokeStyle = C.b; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, rk, top + TARGET - ly, top + TARGET + ly); ctx.stroke(); }
      ctx.restore();
      for (sgn = -1; sgn <= 1; sgn += 2) K.line(ctx, cx, cy - Rk, cx + sgn * rk * Math.sin(lm), cy - rk * Math.cos(lm), C.c + 'aa', 1.3, [4, 4]);
      if (yaaf) {
        for (sgn = -1; sgn <= 1; sgn += 2) K.line(ctx, tx, ty, cx + rk * Math.sin(TARGET + sgn * ly), cy - rk * Math.cos(TARGET + sgn * ly), C.b + 'aa', 1.3, [4, 4]);
        K.dot(ctx, tx, ty, 5, C.b);
        K.tag(ctx, 'מטרה', tx - 12, ty - 10, C.b, 'right', w);
        K.tag(ctx, 'יעף', cx + (rk + 22) * Math.sin(TARGET), cy - (rk + 22) * Math.cos(TARGET), C.b, 'left', w);
      }
      if (inPass) K.line(ctx, cx, cy - Rk, px, py, C.c, 2);
      if (inYaaf) K.line(ctx, tx, ty, px, py, C.b, 2);
      K.dot(ctx, cx, cy - Rk, 5, C.c);
      K.tag(ctx, 'תחנת קרקע', cx, cy - Rk + 18, C.c, 'center', w);
      K.tag(ctx, 'חליפה', cx, cy - rk - 16, C.c, 'center', w);
      K.tag(ctx, 'דממה', cx, cy + rk + 16, C.d, 'center', w);
      K.sat(ctx, px, py, C); hand.paint(ctx);
      var tp = T * lm / Math.PI;
      out.set('הקפה <b>' + K.fmt(T / 60, 1) + ' דקות</b> · <span class="c-c">חליפה</span> <b>' + K.fmt(tp / 60, 1) + ' דקות</b>, שהן <b>' + K.fmt(lm / Math.PI * 100, 1) +
        '%</b> מההקפה · <span class="c-d">דממה</span> <b>' + K.fmt((T - tp) / 60, 1) + ' דקות</b>' +
        (yaaf ? ' · <span class="c-b">יעף</span> <b>' + K.fmt(T * ly / Math.PI / 60, 1) + ' דקות</b>' : '') +
        ' · עכשיו: ' + (inPass ? '<span class="c-c">חליפה</span>' : inYaaf ? '<span class="c-b">יעף</span>' : '<span class="c-d">דממה</span>'));
    });
  });

  /* =====================================================================================
     2. One pass, seen from above the station and on the station's sky
     ===================================================================================== */
  Campus.sim('t4-pass-map', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), run = false, H = H_ISS, T = K.period(H), L0 = K.lam(H, 0), LM = K.lam(H, MASK), RATE = 2 * Math.PI / T;
    var dist = api.slider({ label: 'מרחק העקבה', min: 0, max: 2200, step: 10, value: 600, unit: 'ק"מ', format: function (v) { return K.fmt(v); } });
    var time = api.slider({ label: 'זמן', min: -6, max: 6, step: 0.1, value: -2, unit: 'דקות', format: signed });
    var step = K.stepper(time, 14, 6, 0.1);
    var tg = api.toggle({ label: 'הריצו', value: false, onChange: function (v) { run = v; } });
    var out = api.readout();
    api.note('לוויין בגובה 420 ק"מ. הזמן נמדד מהרגע שבו הלוויין הכי קרוב לתחנה. כדור הארץ מצויר עומד במקום במשך החליפה, וההגבהה המינימלית היא 5°.');
    api.onState(function (s) { if (s.run != null) tg.set(s.run); if (s.d != null) dist.set(s.d); if (s.t != null) time.set(s.t); });
    api.loop(function (dt) { if (run) step(dt); });
    function mid() { return cv.w * (cv.w < 520 ? 0.245 : 0.26); }      /* the middle of the ground: on a narrow picture a little aside, so that the west of the sky has room for its name */
    function gnd(dl, q) { var lx = mid(), ly = cv.h * 0.53, Rg = Math.min(cv.w * 0.23, cv.h * 0.42) / Math.sin(L0); return [lx + Rg * Math.sin(dl) * Math.cos(q), ly - Rg * Math.sin(q)]; }
    var hand = api.grab(cv, [
      { at: function () { return gnd(dist.value / K.RE, RATE * time.value * 60); }, start: function () { if (run) tg.set(false); },
        set: function (x, y) { var dl = dist.value / K.RE; time.set(Math.round(api.nearest(function (m) { return gnd(dl, RATE * m * 60); }, -6, 6, 120, x, y) * 10) / 10); } },
      { color: C.b, at: function () { return gnd(dist.value / K.RE, 18 * D2R); },
        set: function (x, y) { dist.set(K.clamp(Math.round(api.nearest(function (dk) { return gnd(dk / K.RE, 18 * D2R); }, 0, 2200, 110, x, y) / 10) * 10, 0, 2200)); } }
    ], { hint: 'גררו את הלוויין, או את העקבה הצידה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, delta = dist.value / K.RE, s = RATE * time.value * 60, n;
      var lx = mid(), ly = h * 0.53, rH = Math.min(w * 0.23, h * 0.42), Rg = rH / Math.sin(L0);
      var rx = w * (w < 520 ? 0.752 : 0.76), ry = h * 0.53, rs = Math.min(w * (w < 520 ? 0.155 : 0.19), h * 0.38);
      ctx.clearRect(0, 0, w, h);
      K.text(ctx, 'מבט מלמעלה על התחנה', lx, 12, C.muted, F.sm, 'center', true);
      K.text(ctx, 'השמיים של התחנה', rx, 12, C.muted, F.sm, 'center', true);
      /* left: the ground around the station */
      ctx.save(); ctx.beginPath(); ctx.rect(0, 24, w * (w < 520 ? 0.49 : 0.52), h - 24); ctx.clip();
      K.globe(ctx, lx, ly, Rg, C, { lat0: STATION.lat, lon0: STATION.lon });
      ctx.beginPath(); ctx.arc(lx, ly, rH, 0, 2 * Math.PI); ctx.moveTo(lx + Rg * Math.sin(LM), ly); ctx.arc(lx, ly, Rg * Math.sin(LM), 0, 2 * Math.PI, true); ctx.fillStyle = C.d + '30'; ctx.fill();
      ctx.beginPath(); ctx.arc(lx, ly, Rg * Math.sin(LM), 0, 7); ctx.fillStyle = C.c + '26'; ctx.fill(); ctx.strokeStyle = C.c; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(lx, ly, rH, 0, 7); ctx.strokeStyle = C.d; ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
      function ground(q) { return [lx + Rg * Math.sin(delta) * Math.cos(q), ly - Rg * Math.sin(q)]; }
      var a, b, g;
      for (n = -45; n < 45; n++) {
        a = ground(n * D2R); b = ground((n + 1) * D2R); g = Math.acos(Math.cos(delta) * Math.cos((n + 0.5) * D2R));
        K.line(ctx, a[0], a[1], b[0], b[1], g <= LM ? C.b : g <= L0 ? C.d : C.b + '55', g <= L0 ? 3.5 : 2);
      }
      a = ground(30 * D2R); b = ground(33 * D2R);
      K.head(ctx, b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]), C.b, 8);
      var p = ground(s);
      K.line(ctx, lx, ly, p[0], p[1], WHITE, 1.2, [3, 4]);
      K.dot(ctx, lx, ly, 5, C.c);
      K.dot(ctx, p[0], p[1], 10, C.you + '40'); K.dot(ctx, p[0], p[1], 5, C.you);
      ctx.restore(); hand.paint(ctx);
      K.tag(ctx, 'תחנה', lx - 8, ly + 15, C.c, 'right', w);
      /* right: the same pass across the sky */
      skyDisc(ctx, rx, ry, rs, C, MASK);
      var at = skyPass(ctx, rx, ry, rs, C, H, delta, L0, MASK), now = at(s), peak = at(0);
      if (now.el >= 0) { K.dot(ctx, now.x, now.y, 10, C.you + '40'); K.dot(ctx, now.x, now.y, 5, C.you); }
      var t0 = passTime(T, L0, delta), tm = passTime(T, LM, delta);
      out.set('<span class="c-b">העקבה</span> עוברת <b>' + K.fmt(dist.value) + ' ק"מ</b> מהתחנה · גובה שיא <b>' + K.fmt(peak.el, 1) + '°</b> · מעל האופק <b>' + K.fmt(t0 / 60, 1) +
        ' דקות</b>, מעל 5° <b>' + K.fmt(tm / 60, 1) + ' דקות</b> · עכשיו: ' + (now.el >= 0
          ? 'הגבהה <b>' + K.fmt(now.el, 1) + '°</b>, טווח <b>' + K.fmt(K.range(H, now.g)) + ' ק"מ</b>' : '<span class="c-d">מתחת לאופק</span>'));
    });
  });

  /* =====================================================================================
     3. Elevation and range through a pass, against time
     ===================================================================================== */
  Campus.sim('t4-pass-time', function (host, api) {
    var C = api.colors, cv = api.canvas(0.5), H = H_ISS, T = K.period(H), L0 = K.lam(H, 0), LM = K.lam(H, MASK), RATE = 2 * Math.PI / T, SPAN = 6, RMAX = 2500;
    var peak = api.slider({ label: 'גובה שיא', min: 5, max: 90, step: 1, value: 30, unit: '°', digits: 0 });
    var time = api.slider({ label: 'זמן', min: -SPAN, max: SPAN, step: 0.1, value: 0, unit: 'דקות', format: signed });
    var out = api.readout();
    api.note('לוויין בגובה 420 ק"מ. הקו המקווקו הוא חליפת זניט, להשוואה. הרצועה הוורודה היא מה שמתחת להגבהה מינימלית של 5°. כדור הארץ עומד במקום במשך החליפה.');
    api.onState(function (s) { if (s.e != null) peak.set(s.e); if (s.t != null) time.set(s.t); });
    function fr() { return { x0: 50, x1: cv.w - 14, ya: 20, yb: cv.h * 0.5 }; }
    var hand = api.grab(cv, [{ color: C.b, at: function () { var f = fr(); return [f.x0 + (f.x1 - f.x0) / 2, f.yb - peak.value / 90 * (f.yb - f.ya)]; },
      set: function (x, y) { var f = fr(); peak.set(K.clamp(Math.round((f.yb - y) / (f.yb - f.ya) * 90), 5, 90)); } }], { hint: 'גררו את השיא למעלה או למטה' });
    api.scrub(cv, time, { per: 2 * SPAN / Math.max(100, (cv.w - 64)), min: -SPAN, max: SPAN, hint: 'גררו הצידה כדי להזיז את הזמן' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, delta = K.lam(H, peak.value), x0 = 50, x1 = w - 14, ya = 20, yb = h * 0.5, yc = h * 0.6, yd = h - 26, n, v;
      function X(m) { return x0 + (m + SPAN) / (2 * SPAN) * (x1 - x0); }
      function YE(e) { return yb - e / 90 * (yb - ya); }
      function YR(r) { return yd - r / RMAX * (yd - yc); }
      function gam(d, m) { return Math.acos(K.clamp(Math.cos(d) * Math.cos(RATE * m * 60), -1, 1)); }
      function curve(d, fy, fv, color, lw, dash) {
        var half = passTime(T, L0, d) / 120, m;
        ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
        ctx.beginPath();
        for (n = 0; n <= 80; n++) { m = -half + 2 * half * n / 80; if (n) ctx.lineTo(X(m), fy(fv(gam(d, m)))); else ctx.moveTo(X(m), fy(fv(gam(d, m)))); }
        ctx.stroke(); ctx.restore();
      }
      function elv(g) { return Math.max(0, K.elev(H, g)); }
      function rng(g) { return K.range(H, g); }
      ctx.clearRect(0, 0, w, h);
      /* frames, grid and axis numbers */
      ctx.fillStyle = C.d + '2c'; ctx.fillRect(x0, YE(MASK), x1 - x0, yb - YE(MASK));
      ctx.save(); ctx.strokeStyle = WHITE_DIM; ctx.lineWidth = 1;
      for (v = -SPAN; v <= SPAN; v += 2) { ctx.beginPath(); ctx.moveTo(X(v) + 0.5, ya); ctx.lineTo(X(v) + 0.5, yb); ctx.moveTo(X(v) + 0.5, yc); ctx.lineTo(X(v) + 0.5, yd); ctx.stroke(); }
      for (v = 0; v <= 90; v += 30) { ctx.beginPath(); ctx.moveTo(x0, YE(v) + 0.5); ctx.lineTo(x1, YE(v) + 0.5); ctx.stroke(); }
      for (v = 0; v <= RMAX; v += 1000) { ctx.beginPath(); ctx.moveTo(x0, YR(v) + 0.5); ctx.lineTo(x1, YR(v) + 0.5); ctx.stroke(); }
      ctx.restore();
      for (v = 0; v <= 90; v += 30) K.text(ctx, v + '°', x0 - 6, YE(v), C.muted, '600 12px "Handjet", monospace', 'right');
      for (v = 0; v <= RMAX; v += 1000) K.text(ctx, K.fmt(v), x0 - 6, YR(v), C.muted, '600 12px "Handjet", monospace', 'right');
      for (v = -SPAN; v <= SPAN; v += 2) K.text(ctx, (v > 0 ? '+' : '') + v, X(v), yd + 12, C.muted, '600 12px "Handjet", monospace', 'center');
      K.tag(ctx, 'זווית הגבהה', x1 - 4, ya + 11, C.text, 'right', w);
      K.tag(ctx, 'טווח, ק"מ', x1 - 4, yd - 11, C.text, 'right', w);      /* the range grows towards both ends: the free corner is the lower one */
      K.text(ctx, 'דקות', X(0) - 8, yd + 12, C.muted, F.sm, 'right', true);      /* the unit is read with the zero: "0 דקות" */
      /* the zenith pass for comparison, then the chosen pass */
      curve(0, YE, elv, WHITE, 1.5, [5, 4]); curve(0, YR, rng, WHITE, 1.5, [5, 4]);
      curve(delta, YE, elv, C.b, 3); curve(delta, YR, rng, C.b, 3);
      /* the time marker */
      var m = time.value, g = gam(delta, m), e = K.elev(H, g), up = e >= 0;
      K.line(ctx, X(m), ya, X(m), yd, C.you + 'aa', 1.5);
      if (up) { K.dot(ctx, X(m), YE(e), 5, C.you); K.dot(ctx, X(m), YR(rng(g)), 5, C.you); }
      hand.paint(ctx);
      var t0 = passTime(T, L0, delta), tm = passTime(T, LM, delta);
      out.set('גובה שיא <b>' + peak.value + '°</b> · מעל האופק <b>' + K.fmt(t0 / 60, 1) + ' דקות</b>, מעל 5° <b>' + K.fmt(tm / 60, 1) + ' דקות</b> · הטווח הקצר ביותר <b>' +
        K.fmt(K.range(H, delta)) + ' ק"מ</b> · עכשיו: ' + (up ? 'הגבהה <b>' + K.fmt(e, 1) + '°</b>, טווח <b>' + K.fmt(rng(g)) + ' ק"מ</b>' : '<span class="c-d">מתחת לאופק</span>'));
    });
  });

  /* =====================================================================================
     4. A whole day over one station: passes come in series
     ===================================================================================== */
  Campus.sim('t4-series', function (host, api) {
    var C = api.colors, cv = api.canvas(0.66), DAY = K.T_SOL, LON0 = -28, memo = null;
    var inc = api.slider({ label: 'נטיית המסלול', min: 0, max: 180, step: 0.2, value: INC_ISS, unit: '°', digits: 1 });
    var alt = api.slider({ label: 'גובה המסלול', min: 300, max: 1500, step: 2, value: H_ISS, unit: 'ק"מ', format: function (v) { return K.fmt(v); } });
    var lat = api.slider({ label: 'קו רוחב התחנה', min: 0, max: 85, step: 1, value: STATION.lat, format: ns });
    var out = api.readout();
    api.note('יממה אחת, מסלול מעגלי, הגבהה מינימלית של 5°. גובה כל עמודה בציר הזמן מראה כמה גבוה הלוויין מטפס באותה חליפה. הממוצע מחושב על פני 16 ימים.');
    var V = window.ApolloView.add(api, cv);
    api.onState(function (s) { if (s.i != null) inc.set(s.i); if (s.h != null) alt.set(s.h); if (s.lat != null) lat.set(s.lat); });
    /* heavy part: runs once per control change, never per frame */
    function compute() {
      var key = inc.value + '|' + alt.value + '|' + lat.value;
      if (memo && memo.key === key) return memo;
      var H = alt.value, T = K.period(H), lam = K.lam(H, MASK), o = { T: T, inc: inc.value, lon0: LON0 };
      var day = scan(o, lat.value, STATION.lon, lam, DAY, 20);
      var n = scan(o, lat.value, STATION.lon, lam, 16 * DAY, 30).length;        // one continuous run, so no starting position is favoured
      var track = [], t; for (t = 0; t <= DAY; t += 60) track.push(K.sub(o, t));
      var series = [], contact = 0, gap = 0, prev = 0;
      day.forEach(function (p, j) {
        contact += p.t1 - p.t0;
        if (p.t0 - prev > gap) gap = p.t0 - prev;
        prev = p.t1;
        if (j && p.t0 - day[j - 1].t0 <= 1.3 * T) series[series.length - 1].push(p); else series.push([p]);
        p.el = K.elev(H, Math.acos(K.clamp(p.c, -1, 1)));
        p.pts = []; for (t = p.t0; t <= p.t1; t += 20) p.pts.push(K.sub(o, t));
      });
      if (DAY - prev > gap) gap = DAY - prev;
      memo = { key: key, H: H, T: T, lam: lam, day: day, track: track, series: series, contact: contact, gap: gap, mean: n / 16 };
      return memo;
    }
    /* where the map (m…) and the day under it (s…) stand. In a low place they stand side by side: the map at the right, the day under the 2D/3D switch */
    function mg() {
      var w = cv.w, h = cv.h, sh = Math.max(44, h * 0.13), mw = Math.min(w - 8, (h - sh - 40) * 2);
      if (cv.low) { mw = Math.min(w * 0.6, (h - 16) * 2); return { mw: mw, mh: mw / 2, mx: w - mw - 4, my: (h - mw / 2) / 2, sx: 12, sy: 62, sw: w - mw - 40, sh: h - 102 }; }
      return { mw: mw, mh: mw / 2, mx: (w - mw) / 2, my: 4, sx: (w - mw) / 2, sy: mw / 2 + 14, sw: mw, sh: sh };
    }
    var hand = api.grab(cv, [{ color: C.c, off: function () { return V.is3d; },
      at: function () { var g = mg(); return [g.mx + (STATION.lon + 180) / 360 * g.mw, g.my + (90 - lat.value) / 180 * g.mh]; },
      set: function (x, y) { var g = mg(); lat.set(K.clamp(Math.round(90 - (y - g.my) / g.mh * 180), 0, 85)); } }], { hint: 'גררו את התחנה צפונה או דרומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, m = compute(), g = mg(), up = cv.low && V.is3d, v;
      ctx.clearRect(0, 0, w, h);
      var M = V.map(K, ctx, g.mx, up ? 4 : g.my, g.mw, up ? h - 8 : g.mh, C, null, { lat0: Math.min(60, lat.value), lon0: STATION.lon });
      M.track(m.track, C.b + '70', 1.3);
      M.cap(lat.value, STATION.lon, m.lam, C.c + '30', C.c, 2);
      m.day.forEach(function (p) { M.track(p.pts, C.c, 4); });
      M.dot(lat.value, STATION.lon, 4.5, C.c); if (!V.is3d) hand.paint(ctx, C.c);
      /* the day as a strip: green columns are passes, the rest is silence */
      var sy = g.sy, sx = g.sx, sw = g.sw, stripH = g.sh, base = sy + stripH, few = sw < 400;
      function X(t) { return sx + t / DAY * sw; }
      ctx.fillStyle = C.d + '26'; ctx.fillRect(sx, sy, sw, stripH);
      ctx.save(); ctx.strokeStyle = WHITE_DIM; ctx.lineWidth = 1;
      for (v = 0; v <= 24; v += 3) { ctx.beginPath(); ctx.moveTo(Math.round(X(v * 3600)) + 0.5, sy); ctx.lineTo(Math.round(X(v * 3600)) + 0.5, base + 4); ctx.stroke(); }
      ctx.restore();
      for (v = 0; v <= 24; v += few ? 6 : 3) K.text(ctx, String(v), X(v * 3600), base + 14, C.muted, '600 12px "Handjet", monospace', 'center');
      K.text(ctx, 'שעות', few ? sx + sw / 2 : sx + sw / 2 + sw / 16, base + (few ? 29 : 14), C.muted, F.sm, 'center', true);
      m.day.forEach(function (p) {
        var bw = Math.max(3.5, (p.t1 - p.t0) / DAY * sw), bh = Math.max(7, (stripH - 4) * Math.min(1, p.el / 90));
        ctx.fillStyle = C.c; ctx.fillRect(X((p.t0 + p.t1) / 2) - bw / 2, base - bh, bw, bh);
      });
      m.series.forEach(function (q) {
        if (q.length < 2) return;
        var a = X(q[0].t0) - 4, b = X(q[q.length - 1].t1) + 4;
        ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(a, sy + 6); ctx.lineTo(a, sy + 2); ctx.lineTo(b, sy + 2); ctx.lineTo(b, sy + 6); ctx.stroke(); ctx.restore();
      });
      var nP = m.day.length, nS = m.series.length;
      out.set(nP
        ? 'ביממה הזאת <b>' + nP + '</b> <span class="c-c">חליפות</span> ב-<b>' + nS + '</b> סדרות · זמן קשר כולל <b>' + K.fmt(m.contact / 60) + ' דקות</b> · <span class="c-d">הדממה</span> הארוכה ביותר <b>' +
          K.fmt(m.gap / 3600, 1) + ' שעות</b> · בממוצע <b>' + K.fmt(m.mean, 1) + '</b> חליפות ביממה'
        : (m.mean > 0 ? 'ביממה הזאת אין אף חליפה · בממוצע <b>' + K.fmt(m.mean, 1) + '</b> חליפות ביממה'
          : '<span class="c-d">אין אף חליפה</span>: <span class="c-b">העקבה</span> לא מגיעה אל <span class="c-c">תחום התקשורת</span> של התחנה'));
    });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-pass', function (host, api) {
    var C = api.colors, cv = api.canvas(0.86), t = 0, H = 1200, LAM = K.lam(H, MASK);        // altitude raised so the ring is clear of the globe
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, cx = w / 2, cy = h / 2 + 4, rk = Math.min(w, h) / 2 - 20, Rk = rk * K.RE / (K.RE + H), top = -Math.PI / 2;
      var th = (t * 0.7) % (2 * Math.PI), px = cx + rk * Math.sin(th), py = cy - rk * Math.cos(th), inPass = Math.min(th, 2 * Math.PI - th) <= LAM;
      ctx.clearRect(0, 0, w, h);
      K.earthDisc(ctx, cx, cy, Rk, C);
      ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, rk, top + LAM, top - LAM + 2 * Math.PI); ctx.stroke();
      ctx.strokeStyle = C.c; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, rk, top - LAM, top + LAM); ctx.stroke(); ctx.restore();
      if (inPass) K.line(ctx, cx, cy - Rk, px, py, C.c, 2);
      K.dot(ctx, cx, cy - Rk, 4, C.c); K.sat(ctx, px, py, C);
      K.text(ctx, 'חליפה', cx, cy - Rk + 20, C.c, F.sm, 'center', true);
      K.text(ctx, 'דממה', cx, cy + Rk - 14, C.d, F.sm, 'center', true);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-skyplot', function (host, api) {
    var C = api.colors, cv = api.canvas(0.9), t = 0, L0 = K.lam(H_ISS, 0), DELTA = K.lam(H_ISS, 45);
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, r = Math.min(w, h) / 2 - 16, sH = Math.acos(Math.cos(L0) / Math.cos(DELTA));
      ctx.clearRect(0, 0, w, h);
      skyDisc(ctx, w / 2, h / 2, r, C, MASK, true);
      var at = skyPass(ctx, w / 2, h / 2, r, C, H_ISS, DELTA, L0, MASK), p = at(sH * (((t * 0.35) % 2) - 1));
      K.sat(ctx, p.x, p.y, C);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-series', function (host, api) {
    var C = api.colors, cv = api.canvas(0.34), t = 0, T = K.period(H_ISS), DAY = K.T_SOL;
    var P = scan({ T: T, inc: INC_ISS, lon0: -28 }, STATION.lat, STATION.lon, K.lam(H_ISS, MASK), DAY, 30);
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, x0 = 8, sw = w - 16, y0 = 10, sh = h - 34, now = (t * 3600 * 2.4) % DAY, v;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.d + '26'; ctx.fillRect(x0, y0, sw, sh);
      P.forEach(function (p) {
        var x = x0 + (p.t0 + p.t1) / 2 / DAY * sw, bh = Math.max(7, (sh - 4) * Math.min(1, K.elev(H_ISS, Math.acos(K.clamp(p.c, -1, 1))) / 90));
        ctx.fillStyle = C.c; ctx.fillRect(x - 2, y0 + sh - bh, 4, bh);
      });
      K.line(ctx, x0 + now / DAY * sw, y0, x0 + now / DAY * sw, y0 + sh, C.you, 1.5);
      for (v = 0; v <= 24; v += 6) K.text(ctx, String(v), x0 + v / 24 * sw, y0 + sh + 12, C.muted, '600 11px "Handjet", monospace', 'center');
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
