/* Chapter 1, topic 3: gravity and free fall. */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var G = 6.674e-11;              // N m^2/kg^2, gravitational constant
  var MU = 398600.4418;           // km^3/s^2, G times the mass of the Earth
  var R_E = 6371;                 // km, mean radius of the Earth
  var G0 = 9.80665;               // m/s^2, standard gravity (shown as 9.81)
  var H_ISS = 420, H_GPS = 20200, H_GEO = 35786;   // km, altitudes above the ground
  var R_GEO = 42164;              // km, geostationary radius: 35,786 km is quoted above the equatorial radius (conventions, section 7)
  var W_GROUND = 785;             // N, weight of an 80 kg person on the ground (as in topic 2)
  var DROP_H = 5;                 // m, height of the drop in the hammer and feather experiment
  var FEATHER_VT = 1;             // m/s, terminal speed of the feather in air (illustrative estimate)
  var TOWER_H = 20;               // m, height of the tower in the horizontal throw
  var M_LIFT = 80;                // kg, the person in the elevator (same person as in topic 2)
  var V_MAX = 8;                  // km/s, fastest shot of Newton's cannon in this simulation
  var R0 = R_E + H_ISS;           // km, the cannon's distance from the centre of the Earth
  var VC = Math.sqrt(MU / R0);    // km/s, circular speed at the cannon's height (7.66)

  /* true while nothing moves by itself: the device asks for less motion, and the drawing was not started */
  function still() { return !!(Campus.still && Campus.still()); }
  /* ---- drawing helpers ---- */
  function arrow(ctx, x1, y1, x2, y2, color, w, dash) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    if (len < 1.5) { ctx.restore(); return; }
    var ux = dx / len, uy = dy / len, head = Math.min(12, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function text(ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function dot(ctx, x, y, r, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
  function box(ctx, x, y, w, h, r, fill, stroke) {
    ctx.save(); ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
  }
  function line(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 1; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function earth(ctx, cx, cy, R, C) {
    if (window.Campus && Campus.earth && Campus.earth(ctx, cx, cy, R)) return;      /* the photograph, in a lesson */
    var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  function fmt(n, d) { return Campus.number(n, d); }
  /* the width a labelled bar needs so that its label (right) and its value (left) never collide */
  function fitBar(ctx, F, bw, label, widest) {
    ctx.save(); ctx.font = F.label; var n = ctx.measureText(label).width; ctx.font = F.num; n += ctx.measureText(widest).width + 14; ctx.restore();
    return Math.max(bw, n);
  }
  function rOf(hKm) { return hKm === H_GEO ? R_GEO : R_E + hKm; }        // km from the centre of the Earth
  function gAt(hKm) { return MU / (rOf(hKm) * rOf(hKm)) * 1000; }      // m/s^2 at an altitude in km
  /* a standing person, feet at (x, yFeet) */
  function person(ctx, x, yFeet, hgt, color) {
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var head = hgt * 0.11, hip = yFeet - hgt * 0.45, neck = yFeet - hgt * 0.78;
    ctx.beginPath(); ctx.arc(x, neck - head, head, 0, 7); ctx.fill();
    ctx.lineWidth = hgt * 0.13; ctx.beginPath(); ctx.moveTo(x, neck + hgt * 0.04); ctx.lineTo(x, hip); ctx.stroke();
    ctx.lineWidth = hgt * 0.075;
    ctx.beginPath(); ctx.moveTo(x - hgt * 0.02, hip); ctx.lineTo(x - hgt * 0.07, yFeet - 2); ctx.moveTo(x + hgt * 0.02, hip); ctx.lineTo(x + hgt * 0.07, yFeet - 2); ctx.stroke();
    ctx.lineWidth = hgt * 0.06;
    ctx.beginPath(); ctx.moveTo(x - hgt * 0.07, neck + hgt * 0.07); ctx.lineTo(x - hgt * 0.14, hip - hgt * 0.02); ctx.moveTo(x + hgt * 0.07, neck + hgt * 0.07); ctx.lineTo(x + hgt * 0.14, hip - hgt * 0.02); ctx.stroke();
    ctx.restore();
  }
  /* a hammer and a feather, lowest point at (x, y) */
  function hammer(ctx, x, y, color) { box(ctx, x - 2.5, y - 26, 5, 26, 2, color, null); box(ctx, x - 11, y - 30, 22, 10, 3, color, null); }
  function feather(ctx, x, y, color) {
    ctx.save(); ctx.fillStyle = color + 'aa'; ctx.strokeStyle = color; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(x, y - 16, 6, 13, 0.25, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y - 29); ctx.stroke(); ctx.restore();
  }

  /* =====================================================================================
     1. The hammer and the feather: with air and without it.
     ===================================================================================== */
  Campus.sim('t3-drop', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.62), t, vac = false, WAIT = 1.6;
    var T_H = Math.sqrt(2 * DROP_H / G0);                                              // hammer: 1.01 s
    var T_F = (DROP_H + FEATHER_VT * FEATHER_VT / G0 * Math.LN2) / FEATHER_VT;        // feather in air: 5.07 s
    var tg = api.toggle({ label: 'בלי אוויר', value: false, onChange: function (v) { vac = v; again(); } });
    api.button('שחררו שוב', again);
    function again() { t = still() ? (vac ? T_H : T_F) + WAIT : 0; }                 // a picture that stands: both on the ground, and where they were on the way
    again();
    var out = api.readout();
    api.note('גובה הנפילה 5 מ\'. סימון כל 0.2 שניות. התנגדות האוויר על הפטיש זניחה ולא מחושבת. לנוצה נקבעה מהירות סופית של 1 מ\'/ש, הערכה לצורך ההמחשה.');
    api.onState(function (s) { if (s.vac != null) tg.set(!!s.vac); });
    function fallH(time) { return Math.min(DROP_H, 0.5 * G0 * time * time); }
    function fallF(time) {
      if (vac) return fallH(time);
      return Math.min(DROP_H, FEATHER_VT * FEATHER_VT / G0 * Math.log(Math.cosh(G0 * time / FEATHER_VT)));
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, yTop = Math.max(h * 0.16, 52), yG = h * 0.9, kk = (yG - yTop) / DROP_H, i, y;
      var xh = w * 0.4, xf = w * 0.62, rx = Math.max(46, w * 0.14);
      ctx.clearRect(0, 0, w, h);
      line(ctx, 16, yG, w - 16, yG, C.muted, 2);
      line(ctx, rx, yTop, rx, yG, C.muted, 1.5);
      for (i = 0; i <= DROP_H; i++) { y = yG - i * kk; line(ctx, rx - 6, y, rx, y, C.muted, 1.5); text(ctx, String(i), rx - 18, y, C.muted, F.num); }
      text(ctx, 'מטרים', rx + 8, yTop - 22, C.muted, F.label, 'right', true);
      text(ctx, vac ? 'בלי אוויר' : 'עם אוויר', w - 20, yTop - 22, vac ? C.c : C.muted, F.label, 'right', true);
      /* strobe marks */
      for (i = 0; i * 0.2 <= t; i++) {
        if (i * 0.2 <= T_H) dot(ctx, xh, yTop + fallH(i * 0.2) * kk - 15, 3, C.a + '77');
        if (i * 0.2 <= (vac ? T_H : T_F)) dot(ctx, xf, yTop + fallF(i * 0.2) * kk - 15, 3, C.you + '77');
      }
      var yh = yTop + fallH(t) * kk, yf = yTop + fallF(t) * kk;
      hammer(ctx, xh, yh, C.a); feather(ctx, xf, yf, C.you);
      /* acceleration of each object right now */
      var aH = t < T_H ? G0 : 0, u = G0 * t / FEATHER_VT;
      var aF = vac ? aH : (t < T_F ? G0 / Math.pow(Math.cosh(Math.min(u, 20)), 2) : 0);
      if (aH > 0) { arrow(ctx, xh - 26, yh - 30, xh - 26, yh - 30 + 34, C.d, 3.5); text(ctx, 'a', xh - 40, yh - 14, C.d, F.sym); }
      if (aF / G0 * 34 > 2) { arrow(ctx, xf + 26, yf - 30, xf + 26, yf - 30 + aF / G0 * 34, C.d, 3.5); text(ctx, 'a', xf + 40, yf - 14, C.d, F.sym); }
      if (vac) out.set('בלי אוויר הפטיש והנוצה נופלים צמודים ופוגעים בקרקע באותו רגע: אחרי <b>' + T_H.toFixed(2) + ' ש\'</b>, במהירות <b>' + (G0 * T_H).toFixed(1) + ' מ\'/ש</b>. התאוצה של שניהם זהה לאורך כל הדרך: <b>9.81 מ\'/ש²</b>.');
      else out.set('עם אוויר הפטיש פוגע בקרקע אחרי <b>' + T_H.toFixed(2) + ' ש\'</b>. הנוצה מפסיקה להאיץ כמעט מיד, צונחת במהירות קבועה ומגיעה רק אחרי <b>' + T_F.toFixed(1) + ' ש\'</b>. מה שמעכב אותה הוא האוויר, לא המסה הקטנה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; if (t > (vac ? T_H : T_F) + WAIT) t = 0; draw(); });
  });

  /* =====================================================================================
     2. The law of gravitation: two satellites, their masses and the distance between them.
     ===================================================================================== */
  Campus.sim('t3-inverse-square', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.42);
    var m1 = api.slider({ label: 'מסה 1', min: 1, max: 3, step: 0.5, value: 1, unit: 'טון', digits: 1 });
    var m2 = api.slider({ label: 'מסה 2', min: 1, max: 3, step: 0.5, value: 1, unit: 'טון', digits: 1 });
    var d = api.slider({ label: 'מרחק', min: 10, max: 30, step: 1, value: 10, unit: 'מ\'', digits: 0 });
    var out = api.readout();
    api.note('אורך החצים יחסי לגודל הכוח. המרחק נמדד בין מרכזי הלוויינים. לא בקנה מידה: הלוויינים מצוירים גדולים מכפי שהם.');
    api.onState(function (s) { if (s.m1 != null) m1.set(s.m1); if (s.m2 != null) m2.set(s.m2); if (s.d != null) d.set(s.d); });
    function spread(x, side) { var k = cv.w * 0.6 / 30; d.set(Math.max(10, Math.min(30, Math.round(2 * side * (x - cv.w / 2) / k)))); }
    var hand = api.grab(cv, [
      { r: 24, color: C.a, at: function () { return [cv.w / 2 - d.value * cv.w * 0.01, cv.h * 0.5]; }, set: function (x) { spread(x, -1); } },
      { r: 24, color: C.you, at: function () { return [cv.w / 2 + d.value * cv.w * 0.01, cv.h * 0.5]; }, set: function (x) { spread(x, 1); } }
    ], { hint: 'גררו לוויין כדי לשנות את המרחק' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, k = w * 0.6 / 30, xa = w / 2 - d.value * k / 2, xb = w / 2 + d.value * k / 2;
      var f = G * m1.value * 1000 * m2.value * 1000 / (d.value * d.value), f0 = G * 1e6 / 100, L = f / f0 * w * 0.055;
      var sa = 13 * Math.pow(m1.value, 1 / 3), sb = 13 * Math.pow(m2.value, 1 / 3);
      ctx.clearRect(0, 0, w, h);
      line(ctx, xa, y, xb, y, C.line, 1.5, [4, 5]);
      box(ctx, xa - sa, y - sa, 2 * sa, 2 * sa, 4, C.a, null); box(ctx, xb - sb, y - sb, 2 * sb, 2 * sb, 4, C.you, null);
      hand.paint(ctx);
      arrow(ctx, xa, y - sa - 14, xa + L, y - sa - 14, C.e, 4); text(ctx, 'F', xa - 12, y - sa - 15, C.e, F.sym);
      arrow(ctx, xb, y + sb + 14, xb - L, y + sb + 14, C.e, 4); text(ctx, 'F', xb + 12, y + sb + 13, C.e, F.sym);
      /* the distance */
      var yd = Math.min(h - 26, y + Math.max(sa, sb) + 44);
      line(ctx, xa, yd - 6, xa, yd + 6, C.muted, 1.5); line(ctx, xb, yd - 6, xb, yd + 6, C.muted, 1.5); line(ctx, xa, yd, xb, yd, C.muted, 1.5);
      text(ctx, d.value.toFixed(0) + ' m', (xa + xb) / 2, yd + 14, C.muted, F.num);
      var ratio = f / f0, rs = ratio >= 0.995 ? fmt(ratio, ratio % 1 < 0.005 || ratio % 1 > 0.995 ? 0 : 2) : ratio.toFixed(2);
      out.set('כל לוויין מושך את האחר בכוח של <b>' + (f * 1e6).toFixed(2) + ' מיליוניות ניוטון</b>. שני החצים שווים תמיד, גם כשהמסות שונות. ' +
        (Math.abs(ratio - 1) < 0.005 ? 'זו נקודת ההתחלה: טון, טון ו-10 מטרים.' : 'זה <b>פי ' + rs + '</b> מהכוח בנקודת ההתחלה (טון, טון ו-10 מטרים).'));
    });
  });

  /* =====================================================================================
     3. How strong is gravity at a satellite's height? Everything is drawn to scale.
     ===================================================================================== */
  Campus.sim('t3-g-altitude', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.55), HMAX = 40000, AXIS = 47000, PRE = [H_ISS, H_GPS, H_GEO], NAMES = ['ISS', 'GPS', 'GEO'];
    function hOf(s) {
      var raw = HMAX * s * s, i;
      for (i = 0; i < PRE.length; i++) if (Math.abs(raw - PRE[i]) <= Math.max(6, PRE[i] * 0.004)) return PRE[i];
      return raw < 2000 ? Math.round(raw / 10) * 10 : Math.round(raw / 100) * 100;
    }
    function sOf(hKm) { return Math.sqrt(Math.max(0, Math.min(HMAX, hKm)) / HMAX); }
    var sl = api.slider({ label: 'גובה', min: 0, max: 1, value: sOf(H_ISS), unit: 'ק"מ', format: function (v) { return fmt(hOf(v)); } });
    api.button('תחנת החלל', function () { sl.set(sOf(H_ISS)); });
    api.button('לווייני GPS', function () { sl.set(sOf(H_GPS)); });
    api.button('לוויין תקשורת', function () { sl.set(sOf(H_GEO)); });
    var out = api.readout();
    api.note('קנה המידה אמיתי: כדור הארץ, המרחקים והעקומה. החישוב מניח כדור אחיד, ולכן על הקרקע מתקבל 9.82 ולא 9.81 מ\'/ש².');
    api.onState(function (s) { if (s.h != null) sl.set(sOf(s.h)); });
    function axisK() { var m = 16, k = (cv.w - 2 * m) / (R_E + AXIS); return { k: k, x0: m + R_E * k, y0: cv.h * 0.68, yT: Math.max(40, cv.h * 0.1) }; }
    function setX(x) { var g = axisK(), alt = (x - g.x0) / g.k - R_E; sl.set(sOf(alt)); }
    var hand = api.grab(cv, [
      { r: 20, at: function () { var g = axisK(), alt = hOf(sl.value); return [g.x0 + rOf(alt) * g.k, g.y0]; }, set: setX },
      { r: 16, at: function () { var g = axisK(), alt = hOf(sl.value); return [g.x0 + rOf(alt) * g.k, g.y0 - gAt(alt) / gAt(0) * (g.y0 - g.yT)]; }, set: setX, color: C.d }
    ], { hint: 'גררו את הלוויין לאורך הציר' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, m = 16, k = (w - 2 * m) / (R_E + AXIS), Rp = R_E * k, x0 = m + Rp, y0 = h * 0.68, yT = Math.max(40, h * 0.1), i, r, x, y;
      var alt = hOf(sl.value), g = gAt(alt), frac = g / gAt(0);
      ctx.clearRect(0, 0, w, h);
      /* percent grid and the curve g(r) */
      [1, 0.5, 0.25].forEach(function (p) {
        var yy = y0 - p * (y0 - yT); line(ctx, x0 + Rp, yy, w - m, yy, C.line, 1); text(ctx, (p * 100) + '%', w - m, yy - 9, C.muted, F.num, 'right');
      });
      text(ctx, 'תאוצת הכובד, באחוזים מהערך על הקרקע', w - m, 14, C.d, F.label, 'right', true);
      ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i <= 200; i++) { r = R_E + (AXIS - R_E) * i / 200; x = x0 + r * k; y = y0 - (R_E * R_E / (r * r)) * (y0 - yT); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore();
      /* the distance axis, measured from the centre of the Earth */
      earth(ctx, x0, y0, Rp, C);
      line(ctx, x0, y0, w - m, y0, C.muted, 1.5); dot(ctx, x0, y0, 2.5, C.muted);
      for (i = 10000; i <= AXIS; i += 10000) {
        line(ctx, x0 + i * k, y0, x0 + i * k, y0 + 5, C.muted, 1.5);
        if (w >= 520 || i % 20000 === 0) text(ctx, fmt(i), x0 + i * k, y0 + 15, C.muted, F.num);
      }
      for (i = 0; i < PRE.length; i++) {
        x = x0 + rOf(PRE[i]) * k; line(ctx, x, y0 - 5, x, y0 + 22, C.a, 1.5);
        text(ctx, NAMES[i], i === 0 ? x + 5 : x, y0 + 32, C.a, F.num, i === 0 ? 'left' : 'center');
      }
      text(ctx, 'מרחק ממרכז כדור הארץ, ק"מ', w - m, y0 + 52, C.muted, F.label, 'right', true);
      /* the satellite, its acceleration and its point on the curve */
      x = x0 + rOf(alt) * k; y = y0 - frac * (y0 - yT);
      line(ctx, x, y0, x, y, C.you + '99', 1.5, [3, 3]);
      arrow(ctx, x, y0, x - frac * Rp * 0.8, y0, C.d, 4);
      dot(ctx, x, y0, 6, C.you); dot(ctx, x, y, 5, C.d);
      hand.paint(ctx);
      text(ctx, (frac * 100).toFixed(frac < 0.1 ? 1 : 0) + '%', x > w - 80 ? x - 10 : x + 10, y - 10, C.d, F.num, x > w - 80 ? 'right' : 'left');
      out.set('בגובה <b>' + fmt(alt) + ' ק"מ</b> המרחק ממרכז כדור הארץ הוא <b>' + fmt(rOf(alt)) + ' ק"מ</b>. תאוצת הכובד שם: <b>' + g.toFixed(2) + ' מ\'/ש²</b>, שהם <b>' +
        (frac * 100).toFixed(frac < 0.1 ? 1 : 0) + '%</b> מהערך על הקרקע. אדם ששוקל על הקרקע <b>785 N</b> שוקל שם <b>' + fmt(W_GROUND * frac) + ' N</b>.');
    });
  });

  /* =====================================================================================
     4. Horizontal throw: the sideways speed does not change the fall.
     ===================================================================================== */
  Campus.sim('t3-projectile', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.48), TF = Math.sqrt(2 * TOWER_H / G0), WAIT = 1.5, t;
    var vx = api.slider({ label: 'מהירות אופקית', min: 0, max: 25, step: 1, value: 12, unit: 'מ\'/ש', digits: 0, onInput: again });
    api.button('זרקו שוב', again);
    function again() { t = still() ? TF + WAIT : 0; }                 // a picture that stands: both on the ground, and where they were on the way
    again();
    var out = api.readout();
    api.note('מגדל בגובה 20 מ\'. סימון כל רבע שנייה. בלי התנגדות אוויר. אותו קנה מידה בשני הצירים.');
    api.onState(function (s) { if (s.v != null) vx.set(s.v); });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, yG = h - 32, k = Math.min((w - 84) / 56, (yG - 34) / 22), xT = 46, x0 = xT + 12, i, tt, fall, yb;
      var tc = Math.min(t, TF), vy = G0 * tc, sv = Math.min(2.2, k * 0.2);
      ctx.clearRect(0, 0, w, h);
      line(ctx, 10, yG, w - 10, yG, C.muted, 2);
      box(ctx, xT - 20, yG - TOWER_H * k, 22, TOWER_H * k, 3, C.panel, C.muted);
      for (i = 10; x0 + i * k < w - 16; i += 10) { line(ctx, x0 + i * k, yG, x0 + i * k, yG + 5, C.muted, 1.5); text(ctx, String(i), x0 + i * k, yG + 16, C.muted, F.num); }
      text(ctx, 'מטרים', w - 12, yG - 12, C.muted, F.label, 'right', true);
      /* strobe: both balls are at the same height at every flash */
      for (i = 0; i * 0.25 <= tc + 1e-6; i++) {
        tt = i * 0.25; fall = 0.5 * G0 * tt * tt; yb = yG - (TOWER_H - fall) * k - 7;
        if (vx.value > 0) line(ctx, x0, yb, x0 + vx.value * tt * k, yb, C.line, 1, [3, 4]);
        dot(ctx, x0, yb, 3, C.a + '77'); dot(ctx, x0 + vx.value * tt * k, yb, 3, C.you + '77');
      }
      fall = 0.5 * G0 * tc * tc; yb = yG - (TOWER_H - fall) * k - 7;
      var xb = x0 + vx.value * tc * k;
      if (t < TF) {
        arrow(ctx, x0, yb, x0, yb + vy * sv, C.b, 3);
        if (vx.value > 0) {
          arrow(ctx, xb, yb, xb + vx.value * sv, yb, C.b + '88', 2); arrow(ctx, xb, yb, xb, yb + vy * sv, C.b + '88', 2);
          arrow(ctx, xb, yb, xb + vx.value * sv, yb + vy * sv, C.b, 3);
        }
      }
      dot(ctx, x0, yb, 7, C.a); dot(ctx, xb, yb, 7, C.you);
      if (vx.value === 0) out.set('בלי מהירות אופקית שני הכדורים נופלים זה לצד זה ופוגעים בקרקע אחרי <b>' + TF.toFixed(2) + ' ש\'</b>.');
      else out.set('שני הכדורים פוגעים בקרקע באותו רגע, אחרי <b>' + TF.toFixed(2) + ' ש\'</b>. הכדור שנזרק ב-<b>' + vx.value.toFixed(0) + ' מ\'/ש</b> נוחת <b>' + (vx.value * TF).toFixed(1) +
        ' מ\'</b> מהמגדל. המהירות האופקית שלו לא משתנה בדרך, והאנכית גדלה בדיוק כמו אצל הכדור שנשמט: <b>' + (G0 * TF).toFixed(1) + ' מ\'/ש</b> ברגע הפגיעה.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; if (t > TF + WAIT) t = 0; draw(); });
  });

  /* =====================================================================================
     5. Newton's cannon: a fall that misses the Earth. Drawn to scale, no air.
     ===================================================================================== */
  Campus.sim('t3-newton-cannon', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.8), t = 0, shot = null, marks = [], marked = false, DT = 2, WAIT = 1.3;
    var R_FAR = R0 * (V_MAX * V_MAX / (VC * VC)) / (2 - V_MAX * V_MAX / (VC * VC));   // farthest point of the fastest shot
    function speed() { return Math.abs(sl.value - VC) < 0.025 ? VC : sl.value; }
    function begin() { return !still() ? 0 : shot.hit ? shot.dur + WAIT : shot.dur * 0.32; }                 // a picture that stands: where the ball comes down, or part of its lap
    /* integrate the flight with a fixed step (RK4) until it hits the ground or closes one lap */
    function fire() {
      var v = speed(), x = 0, y = R0, vx = v, vy = 0, tt = 0, P = [[0, R0]], ang = 0, prev = 0, a, da, r, hit = null, p, rp, f;
      function acc(px, py) { var rr = Math.sqrt(px * px + py * py), c = -MU / (rr * rr * rr); return [c * px, c * py]; }
      while (tt < 9000) {
        var a1 = acc(x, y), a2 = acc(x + vx * DT / 2, y + vy * DT / 2);
        var k2x = vx + a1[0] * DT / 2, k2y = vy + a1[1] * DT / 2, a3 = acc(x + k2x * DT / 2, y + k2y * DT / 2);
        var k3x = vx + a2[0] * DT / 2, k3y = vy + a2[1] * DT / 2, a4 = acc(x + k3x * DT, y + k3y * DT);
        var k4x = vx + a3[0] * DT, k4y = vy + a3[1] * DT;
        x += DT / 6 * (vx + 2 * k2x + 2 * k3x + k4x); y += DT / 6 * (vy + 2 * k2y + 2 * k3y + k4y);
        vx += DT / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]); vy += DT / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]);
        tt += DT; r = Math.sqrt(x * x + y * y);
        a = Math.atan2(x, y); da = a - prev; if (da < -Math.PI) da += 2 * Math.PI; if (da > Math.PI) da -= 2 * Math.PI; ang += da; prev = a;
        if (r <= R_E) {
          p = P[P.length - 1]; rp = Math.sqrt(p[0] * p[0] + p[1] * p[1]); f = (rp - R_E) / (rp - r);
          x = p[0] + (x - p[0]) * f; y = p[1] + (y - p[1]) * f; tt = tt - DT + DT * f; ang -= da * (1 - f);
          P.push([x, y]); hit = { t: tt, ang: ang }; break;
        }
        P.push([x, y]);
        if (ang >= 2 * Math.PI) break;
      }
      var q = v * v / (VC * VC), rOther = q < 2 ? R0 * q / (2 - q) : R0, aa = (R0 + rOther) / 2;
      shot = { v: v, P: P, hit: hit, T: hit ? hit.t : 2 * Math.PI * Math.sqrt(aa * aa * aa / MU), rOther: rOther, dur: 0 };
      shot.dur = Math.max(2.5, Math.min(9, shot.T / 600)); t = begin(); marked = false;
    }
    var sl = api.slider({ label: 'מהירות הירי', min: 0, max: V_MAX, step: 0.01, value: 5, unit: 'ק"מ/ש\'', digits: 2, onInput: fire });
    api.button('מהירות מעגלית', function () { sl.set(7.66); });
    api.button('ירו שוב', function () { t = begin(); });
    var out = api.readout();
    api.note('קנה המידה אמיתי: ההר בגובה 420 ק"מ, כגובה תחנת החלל. אין הר כזה במציאות, ובהדמיה אין אוויר. הנקודות על הקרקע מסמנות נחיתות קודמות.');
    api.onState(function (s) { if (s.v != null) sl.set(s.v); });
    function muzzle() { var w = cv.w, h = cv.h, k = Math.min((h - 44) / (R0 + R_FAR), (w - 24) / (2 * R_FAR)); return { x: w / 2, y: 28, L: R_E * k * 0.07 }; }   // L: pixels per km/s
    var hand = api.grab(cv, [{ color: C.b, at: function () { var m = muzzle(); return [m.x + sl.value * m.L, m.y]; }, set: function (x) { var m = muzzle(), v = Math.max(0, Math.min(V_MAX, (x - m.x) / m.L)); sl.set(Math.abs(v - 7.66) < 0.06 ? 7.66 : Math.round(v * 20) / 20); } }], { hint: 'גררו את חץ המהירות שעל ההר' });
    fire();
    function at(frac) {
      var P = shot.P, u = Math.max(0, Math.min(1, frac)) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(u)), f = u - i;
      return { x: P[i][0] + (P[i + 1][0] - P[i][0]) * f, y: P[i][1] + (P[i + 1][1] - P[i][1]) * f, dx: P[i + 1][0] - P[i][0], dy: P[i + 1][1] - P[i][1], n: u };
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k = Math.min((h - 44) / (R0 + R_FAR), (w - 24) / (2 * R_FAR)), xc = w / 2, yc = 28 + R0 * k, Rp = R_E * k, i, P = shot.P;
      function X(p) { return xc + p[0] * k; } function Y(p) { return yc - p[1] * k; }
      ctx.clearRect(0, 0, w, h);
      earth(ctx, xc, yc, Rp, C);
      /* the mountain and its height */
      ctx.save(); ctx.fillStyle = C.muted; ctx.beginPath(); ctx.moveTo(xc, yc - R0 * k); ctx.lineTo(xc - Rp * 0.045, yc - Rp * 0.995); ctx.lineTo(xc + Rp * 0.045, yc - Rp * 0.995); ctx.closePath(); ctx.fill(); ctx.restore();
      text(ctx, '420 ק"מ', xc - Rp * 0.07, yc - R0 * k + 2, C.muted, F.label, 'right', true);
      for (i = 0; i < marks.length; i++) dot(ctx, xc + Math.sin(marks[i]) * Rp, yc - Math.cos(marks[i]) * Rp, 3.5, C.you + '88');
      var mz = muzzle(); if (sl.value > 0.05) arrow(ctx, mz.x, mz.y, mz.x + sl.value * mz.L, mz.y, C.b, 3); hand.paint(ctx);
      /* the whole path, faint, and the part already flown */
      var frac = shot.hit ? Math.min(1, t / shot.dur) : (t / shot.dur) % 1, b = at(frac);
      ctx.save(); ctx.strokeStyle = C.you + '55'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath();
      for (i = 0; i < P.length; i++) { if (i) ctx.lineTo(X(P[i]), Y(P[i])); else ctx.moveTo(X(P[i]), Y(P[i])); }
      ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i <= Math.floor(b.n); i++) { if (i) ctx.lineTo(X(P[i]), Y(P[i])); else ctx.moveTo(X(P[i]), Y(P[i])); }
      ctx.lineTo(xc + b.x * k, yc - b.y * k); ctx.stroke(); ctx.restore();
      var bx = xc + b.x * k, by = yc - b.y * k, r = Math.sqrt(b.x * b.x + b.y * b.y), flying = !(shot.hit && frac >= 1);
      if (flying) {
        var gl = 34 * (R_E * R_E) / (r * r);
        arrow(ctx, bx, by, bx - b.x / r * gl, by + b.y / r * gl, C.d, 3.5);
        var sp = Math.sqrt(b.dx * b.dx + b.dy * b.dy) / DT, dl = Math.sqrt(b.dx * b.dx + b.dy * b.dy) || 1;
        if (sp > 0.05) arrow(ctx, bx, by, bx + b.dx / dl * sp * 6, by - b.dy / dl * sp * 6, C.b, 3);
      }
      dot(ctx, bx, by, 5.5, C.you);
      var v = shot.v, vs = '<b>' + v.toFixed(2) + ' ק"מ/ש\'</b>';
      if (v < 0.005) out.set('בלי מהירות אופקית הכדור נופל ישר למטה ופוגע בקרקע אחרי <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>.');
      else if (shot.hit) out.set('במהירות ' + vs + ' הכדור נופל בקשת ופוגע בקרקע אחרי <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>, במרחק <b>' + fmt(shot.hit.ang * R_E < 100 ? Math.round(shot.hit.ang * R_E) : Math.round(shot.hit.ang * R_E / 10) * 10) + ' ק"מ</b> מההר, לאורך פני השטח.');
      else if (v === VC) out.set('במהירות ' + vs + ' הכדור עדיין נופל כל הזמן, אבל הקרקע מתעקלת מתחתיו באותו קצב. הגובה נשאר <b>420 ק"מ</b>, והקפה שלמה נמשכת <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>. אלה המספרים של תחנת החלל.');
      else if (v < VC) out.set('במהירות ' + vs + ' הכדור כבר מחטיא את כדור הארץ. המסלול סגור אבל לא מעגלי: בצד השני הוא יורד עד גובה <b>' + fmt(shot.rOther - R_E) + ' ק"מ</b>, וחוזר להר אחרי <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>.');
      else out.set('במהירות ' + vs + ' הכדור מהיר מדי למעגל. הוא מתרחק עד גובה <b>' + fmt(shot.rOther - R_E) + ' ק"מ</b> בצד השני, מאט שם, וחוזר להר אחרי <b>' + (shot.T / 60).toFixed(1) + ' דקות</b>. צורת המסלול הזה היא נושא הפרק הבא.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      t += dt;
      if (shot.hit) {
        if (t >= shot.dur && !marked) {
          marked = true;
          if (!marks.some(function (m) { return Math.abs(m - shot.hit.ang) < 0.01; })) { marks.push(shot.hit.ang); if (marks.length > 10) marks.shift(); }
        }
        if (t > shot.dur + WAIT) { t = 0; marked = false; }
      }
      draw();
    });
  });

  /* =====================================================================================
     6. The elevator: what the scale shows when the floor accelerates, and when it falls.
     ===================================================================================== */
  Campus.sim('t3-elevator', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.6), t = 0, W = M_LIFT * 9.81;
    var a = api.slider({ label: 'תאוצת המעלית', min: -9.81, max: 5, step: 0.01, value: 0, unit: 'מ\'/ש²', digits: 2 });
    api.button('קרעו את הכבל', function () { a.set(-9.81); });
    api.button('עצרו', function () { a.set(0); });
    var out = api.readout();
    api.note('ערך חיובי: המעלית מאיצה כלפי מעלה. ערך שלילי: כלפי מטה. אדם של 80 ק"ג. אורך החצים יחסי לגודל הכוח.');
    api.onState(function (s) { if (s.a != null) a.set(s.a); });
    function aGeo() { var w = cv.w, h = cv.h, top = h * 0.13, bot = h * 0.9, cw = Math.min(190, w * 0.36), x = w * 0.34, narrow = w < 520; return { ax: narrow ? x - cw / 2 - 20 : x + cw / 2 + 26, ay: (top + bot) / 2, k: (bot - top) * 0.3 / 9.81 }; }
    var hand = api.grab(cv, [{ color: C.d, at: function () { var g = aGeo(); return [g.ax, g.ay - a.value * g.k]; }, set: function (x, y) { var g = aGeo(), v = (g.ay - y) / g.k; a.set(v < -9.6 ? -9.81 : Math.max(-9.81, Math.min(5, Math.round(v * 10) / 10))); } }], { hint: 'גררו את החץ a למעלה או למטה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, free = a.value <= -9.805, N = free ? 0 : M_LIFT * (9.81 + a.value), x = w * 0.34, top = h * 0.13, bot = h * 0.9, cw = Math.min(190, w * 0.36);
      var ph = (bot - top) * 0.6, lift = free ? 9 + 3 * Math.sin(t * 2) : 0, sc = (bot - top) * 0.3 / (M_LIFT * 14.81);
      ctx.clearRect(0, 0, w, h);
      /* the cable and the cabin */
      if (free) { line(ctx, x, 0, x - 5, top * 0.38, C.muted, 2); line(ctx, x + 4, top * 0.62, x, top, C.muted, 2); } else line(ctx, x, 0, x, top, C.muted, 2);
      box(ctx, x - cw / 2, top, cw, bot - top, 8, C.panel, C.muted);
      box(ctx, x - 46, bot - 26, 92, 20, 5, C.bg, C.a);
      text(ctx, fmt(N) + ' N', x, bot - 15.5, C.a, F.num);
      person(ctx, x, bot - 32 - lift, ph, C.you);
      var yc = bot - 32 - lift - ph * 0.55;
      arrow(ctx, x + 40, yc, x + 40, yc + W * sc, C.e, 4.5); text(ctx, 'W', x + 58, yc + W * sc / 2, C.e, F.sym);
      if (N > 3) { arrow(ctx, x - 40, bot - 28, x - 40, bot - 28 - N * sc, C.a, 4.5); text(ctx, 'N', x - 58, bot - 28 - N * sc / 2, C.a, F.sym); }
      /* the cabin's acceleration */
      var narrow = w < 520, ax = narrow ? x - cw / 2 - 20 : x + cw / 2 + 26, ay = (top + bot) / 2, al = a.value / 9.81 * (bot - top) * 0.3;
      if (Math.abs(al) > 2) { arrow(ctx, ax, ay, ax, ay - al, C.d, 4); text(ctx, 'a', ax + (narrow ? -14 : 16), ay - al / 2, C.d, F.sym); }
      hand.paint(ctx);
      /* gauges */
      var bw = fitBar(ctx, F, Math.min(170, w * 0.26), 'המאזניים', '1,185 N'), gx = narrow ? w - 12 - bw : w * 0.66;
      text(ctx, 'המשקל', gx + bw, h * 0.26, C.e, F.label, 'right', true); text(ctx, fmt(W) + ' N', gx, h * 0.26, C.e, F.num, 'left');
      box(ctx, gx, h * 0.32, bw, 10, 5, C.line, null); box(ctx, gx, h * 0.32, bw * W / (M_LIFT * 14.81), 10, 5, C.e, null);
      text(ctx, 'המאזניים', gx + bw, h * 0.52, C.a, F.label, 'right', true); text(ctx, fmt(N) + ' N', gx, h * 0.52, C.a, F.num, 'left');
      box(ctx, gx, h * 0.58, bw, 10, 5, C.line, null); if (N > 3) box(ctx, gx, h * 0.58, Math.max(10, bw * N / (M_LIFT * 14.81)), 10, 5, C.a, null);
      if (free) text(ctx, 'נפילה חופשית', gx + bw, h * 0.76, C.you, F.label, 'right', true);
      var ws = '<b>' + fmt(W) + ' N</b>', ns = '<b>' + fmt(N) + ' N</b>';
      if (free) out.set('הכבל נקרע והמעלית בנפילה חופשית. המאזניים מראים <b>0 N</b>, והאדם מרחף בתא. כוח הכבידה עליו לא השתנה: ' + ws + '. הרצפה פשוט נופלת יחד איתו, ואין מה שידחוף אותו. זה חוסר משקל.');
      else if (Math.abs(a.value) < 0.005) out.set('המעלית עומדת או נעה במהירות קבועה. המאזניים דוחפים את האדם ב-' + ns + ', בדיוק כגודל המשקל שלו.');
      else if (a.value > 0) out.set('המעלית מאיצה כלפי מעלה ב-<b>' + a.value.toFixed(2) + ' מ\'/ש²</b>. המאזניים דוחפים ב-' + ns + ', והאדם מרגיש כבד. המשקל עצמו לא השתנה: ' + ws + '.');
      else out.set('המעלית מאיצה כלפי מטה ב-<b>' + (-a.value).toFixed(2) + ' מ\'/ש²</b>. המאזניים דוחפים רק ב-' + ns + ', והאדם מרגיש קל. המשקל עצמו לא השתנה: ' + ws + '.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += dt; if (a.value <= -9.805) draw(); });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-inverse-square', function (host, api) {
    var C = api.colors, cv = api.canvas(0.4), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.5, d = 1.5 + 0.5 * Math.sin(t * 0.9), half = d * w * 0.18, L = w * 0.16 / (d * d);
      ctx.clearRect(0, 0, w, h);
      line(ctx, w / 2 - half, y, w / 2 + half, y, C.line, 1.5, [4, 5]);
      dot(ctx, w / 2 - half, y, 11, C.a); dot(ctx, w / 2 + half, y, 11, C.you);
      arrow(ctx, w / 2 - half, y - 20, w / 2 - half + L, y - 20, C.e, 3.5); arrow(ctx, w / 2 + half, y + 20, w / 2 + half - L, y + 20, C.e, 3.5);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-free-fall', function (host, api) {
    var C = api.colors, cv = api.canvas(0.7), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, yT = 18, yG = h - 14, T = 1.2, tc = Math.min(t % 2, T), i, y;
      ctx.clearRect(0, 0, w, h);
      line(ctx, w * 0.2, yG, w * 0.8, yG, C.muted, 1.5);
      for (i = 0; i * 0.2 <= tc + 1e-6; i++) dot(ctx, w / 2, yT + (yG - yT - 9) * Math.pow(i * 0.2 / T, 2), 3, C.you + '66');
      y = yT + (yG - yT - 9) * Math.pow(tc / T, 2);
      if (tc < T) arrow(ctx, w / 2 + 22, y, w / 2 + 22, y + 30, C.d, 3);
      dot(ctx, w / 2, y, 8, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
