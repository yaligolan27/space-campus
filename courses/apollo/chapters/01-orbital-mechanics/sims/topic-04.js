/* Chapter 1, topic 4: uniform circular motion and the motion of a satellite. */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var MU = 398600.4418;           // km^3/s^2, G times the mass of the Earth
  var R_E = 6371;                 // km, mean radius of the Earth
  var DAY_SID = 86164.0905;       // s, one rotation of the Earth (sidereal day)
  var H_ISS = 420, H_GPS = 20200, H_GEO = 35786;   // km, altitudes above the ground
  var R_GEO = 42164;              // km, geostationary radius: 35,786 km is quoted above the equatorial radius (conventions, section 7)
  var R0 = R_E + H_ISS;           // km, radius of the space station's orbit
  var VC = Math.sqrt(MU / R0);    // km/s, circular speed at 420 km (7.66)
  var M_STONE = 0.2;              // kg, the stone on the string (illustrative)
  var PUSH_V0 = 5, PUSH_A = 5;    // m/s and m/s^2, start speed and acceleration in the force-angle demo (illustrative)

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
  function ring(ctx, x, y, r, color, w, dash) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); }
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
  function vCirc(r) { return Math.sqrt(MU / r); }                               // km/s
  function period(r) { return 2 * Math.PI * Math.sqrt(r * r * r / MU); }        // s
  /* a period in words: minutes below two hours, hours and minutes above, days above two days */
  function perText(T) {
    if (T < 7200) return (T / 60).toFixed(1) + ' דקות';
    if (T > 172800) return (T / 86400).toFixed(1) + ' ימים';
    var hh = Math.floor(T / 3600), mm = Math.round((T - hh * 3600) / 60);
    if (mm === 60) { hh += 1; mm = 0; }
    return hh + ' שעות' + (mm ? ' ו-' + mm + ' דקות' : '');
  }
  /* a slider that is finer at low altitudes: h = lo + (hi - lo) * s^2, snapping to named altitudes */
  function altScale(lo, hi, presets) {
    return {
      h: function (s) {
        var raw = lo + (hi - lo) * s * s, i;
        for (i = 0; i < presets.length; i++) if (Math.abs(raw - presets[i]) <= Math.max(8, presets[i] * 0.005)) return presets[i];
        return Math.min(hi, raw < 2000 ? Math.round(raw / 10) * 10 : Math.round(raw / 100) * 100);
      },
      s: function (hKm) { return Math.sqrt(Math.max(0, Math.min(hi, hKm) - lo) / (hi - lo)); }
    };
  }

  /* =====================================================================================
     1. A stone on a string, seen from above. Cut the string: where does the stone go?
     ===================================================================================== */
  Campus.sim('t4-string', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.64), th = 0.6, cut = null, tc = 0;
    var v = api.slider({ label: 'מהירות', min: 2, max: 5, step: 0.1, value: 4, unit: 'מ\'/ש', digits: 1 });
    var r = api.slider({ label: 'אורך החוט', min: 0.6, max: 1.4, step: 0.05, value: 1, unit: 'מ\'', digits: 2 });
    function doCut() { if (!cut) { cut = { x: r.value * Math.cos(th), y: r.value * Math.sin(th), ux: -Math.sin(th), uy: Math.cos(th), v: v.value }; tc = 0; } }
    api.button('חתכו את החוט', doCut);
    api.button('חברו מחדש', function () { cut = null; });
    var out = api.readout();
    api.note('מבט מלמעלה: אבן של 200 גרם מחליקה על משטח קרח חלק, קשורה בחוט לנקודה קבועה. אין חיכוך.');
    api.onState(function (s) { if (s.v != null) v.set(s.v); if (s.r != null) r.set(s.r); if (s.cut === true) doCut(); if (s.cut === false) cut = null; });
    function kk() { return Math.min(cv.w, cv.h) * 0.42 / 1.4; }
    var hand = api.grab(cv, [{ r: 20, off: function () { return !!cut; }, at: function () { var k = kk(); return [cv.w / 2 + r.value * Math.cos(th) * k, cv.h / 2 - r.value * Math.sin(th) * k]; },
      set: function (x, y) { th = Math.atan2(cv.h / 2 - y, x - cv.w / 2); r.set(Math.max(0.6, Math.min(1.4, Math.round(Math.hypot(x - cv.w / 2, y - cv.h / 2) / kk() * 20) / 20))); } }], { hint: 'גררו את האבן פנימה או החוצה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, xc = w / 2, yc = h / 2, k = Math.min(w, h) * 0.42 / 1.4, a = v.value * v.value / r.value, x, y, ux, uy;
      ctx.clearRect(0, 0, w, h);
      ring(ctx, xc, yc, r.value * k, C.line, 1.5, [4, 5]);
      dot(ctx, xc, yc, 4, C.muted);
      if (!cut) {
        x = r.value * Math.cos(th); y = r.value * Math.sin(th); ux = -Math.sin(th); uy = Math.cos(th);
        var sx = xc + x * k, sy = yc - y * k;
        line(ctx, xc, yc, sx, sy, C.text, 2);
        arrow(ctx, sx, sy, sx - x / r.value * a * 2, sy + y / r.value * a * 2, C.d, 3.5);
        arrow(ctx, sx, sy, sx + ux * v.value * 14, sy - uy * v.value * 14, C.b, 3.5);
        text(ctx, 'v', sx + ux * (v.value * 14 + 12), sy - uy * (v.value * 14 + 12), C.b, F.sym);
        if (a * 2 > 16) text(ctx, 'a', sx - x / r.value * a - ux * 12, sy + y / r.value * a + uy * 12, C.d, F.sym);
        dot(ctx, sx, sy, 8, C.you); hand.paint(ctx);
        out.set('האבן נעה ב-<b>' + v.value.toFixed(1) + ' מ\'/ש</b> במעגל שהרדיוס שלו <b>' + r.value.toFixed(2) + ' מ\'</b>. התאוצה שלה פונה אל המרכז וגודלה <b>' + a.toFixed(1) +
          ' מ\'/ש²</b>. כדי לתת אותה, החוט מושך את האבן בכוח של <b>' + (M_STONE * a).toFixed(1) + ' N</b>.');
      } else {
        var cx0 = xc + cut.x * k, cy0 = yc - cut.y * k, px = cut.x + cut.ux * cut.v * tc, py = cut.y + cut.uy * cut.v * tc, sx2 = xc + px * k, sy2 = yc - py * k;
        line(ctx, cx0, cy0, sx2, sy2, C.you + '88', 2, [5, 5]);
        line(ctx, xc, yc, xc + cut.x * k * 0.45, yc - cut.y * k * 0.45, C.muted, 2);
        line(ctx, cx0 - 5, cy0 - 5, cx0 + 5, cy0 + 5, C.bad, 2); line(ctx, cx0 - 5, cy0 + 5, cx0 + 5, cy0 - 5, C.bad, 2);
        arrow(ctx, sx2, sy2, sx2 + cut.ux * cut.v * 14, sy2 - cut.uy * cut.v * 14, C.b, 3.5);
        dot(ctx, sx2, sy2, 8, C.you);
        out.set('החוט נחתך, ושום כוח לא פועל עוד על האבן. היא ממשיכה בקו ישר לאורך המשיק, במהירות קבועה של <b>' + cut.v.toFixed(1) + ' מ\'/ש</b>. היא לא נזרקת החוצה מהמרכז, ולא ממשיכה להסתובב.');
        if (Math.abs(sx2 - xc) > w / 2 + 30 || Math.abs(sy2 - yc) > h / 2 + 30) { if (tc > 0 && !cut.gone) cut.gone = tc; if (tc - cut.gone > 1.2) cut = null; }
      }
    }
    api.onDraw(draw);
    api.loop(function (dt) { dt = Math.min(dt, 0.05); if (cut) tc += dt; else if (!hand.held) th += v.value / r.value * dt; draw(); });      // the stone waits in the hand that holds it
  });

  /* =====================================================================================
     2. The angle between force and velocity: 90 degrees turns, anything else also changes the speed.
     ===================================================================================== */
  Campus.sim('t4-force-angle', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.62), st, trail, hold, was;
    function reset() { if (!hand || !hand.held) begin(); }                  // while the hand turns the arrow the body waits where it is: only so the arrow stays in the hand
    function begin() { st = { x: 5, y: 0, s: PUSH_V0, phi: Math.PI / 2 }; trail = []; hold = 0; if (still()) for (var i = 0; i < 50; i++) step(0.05); }      // a picture that stands: after two and a half seconds
    var ang = api.slider({ label: 'זווית הכוח', min: 75, max: 105, step: 1, value: 90, unit: '°', digits: 0, onInput: reset });
    api.button('התחילו מחדש', reset);
    var out = api.readout();
    api.note('כוח בגודל קבוע, שהזווית בינו לבין המהירות נשמרת כל הזמן. המעגל המקווקו הוא המסלול בזווית של 90°. המספרים להמחשה בלבד.');
    api.onState(function (s) { if (s.ang != null) ang.set(s.ang); });
    function scale() { return Math.min(cv.w, cv.h) / 28; }                 // px in a metre: the circle is a third of the lower side
    function fTip() {
      var k = scale(), bx = cv.w / 2 + st.x * k, by = cv.h / 2 - st.y * k, th = ang.value * Math.PI / 180, ux = Math.cos(st.phi), uy = Math.sin(st.phi);
      return [bx + (-uy * Math.sin(th) + ux * Math.cos(th)) * 62, by - (ux * Math.sin(th) + uy * Math.cos(th)) * 62, bx, by];
    }
    var hand = api.grab(cv, [{ color: C.e, at: function () { return fTip(); }, set: function (x, y) {
      var p = fTip(), a = Math.atan2(p[3] - y, x - p[2]) - st.phi, d = Math.round(((a * 180 / Math.PI) % 360 + 540) % 360 - 180);
      if (Math.abs(d - ang.value) > 0) ang.set(Math.max(75, Math.min(105, d)));
    }, start: function () { was = ang.value; }, end: function () { if (ang.value !== was) begin(); } }], { hint: 'גררו את החץ F כדי לשנות את הזווית' });
    reset();
    function step(dt) {
      var th = ang.value * Math.PI / 180, n = 8, i, h = dt / n, dphi;
      for (i = 0; i < n; i++) {
        dphi = PUSH_A * Math.sin(th) / st.s * h;
        st.x += st.s * Math.cos(st.phi + dphi / 2) * h; st.y += st.s * Math.sin(st.phi + dphi / 2) * h;
        st.phi += dphi; st.s = Math.max(0.3, st.s + PUSH_A * Math.cos(th) * h);
      }
      trail.push([st.x, st.y]); if (trail.length > 520) trail.shift();
    }
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k = scale(), xc = w / 2, yc = h / 2, i, th = ang.value * Math.PI / 180;
      ctx.clearRect(0, 0, w, h);
      ring(ctx, xc, yc, 5 * k, C.line, 1.5, [4, 5]);
      ctx.save(); ctx.strokeStyle = C.you + '99'; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i < trail.length; i++) { if (i) ctx.lineTo(xc + trail[i][0] * k, yc - trail[i][1] * k); else ctx.moveTo(xc + trail[i][0] * k, yc - trail[i][1] * k); }
      ctx.stroke(); ctx.restore();
      var bx = xc + st.x * k, by = yc - st.y * k, ux = Math.cos(st.phi), uy = Math.sin(st.phi), nx = -uy, ny = ux, L = 62, fc = L * Math.cos(th), fs = L * Math.sin(th);
      arrow(ctx, bx, by, bx + ux * st.s * 10, by - uy * st.s * 10, C.b, 3.5); text(ctx, 'v', bx + ux * (st.s * 10 + 12), by - uy * (st.s * 10 + 12), C.b, F.sym);
      if (Math.abs(fc) > 3) { arrow(ctx, bx, by, bx + nx * fs, by - ny * fs, C.a, 2.5); arrow(ctx, bx + nx * fs, by - ny * fs, bx + nx * fs + ux * fc, by - ny * fs - uy * fc, C.c, 2.5); }
      arrow(ctx, bx, by, bx + nx * fs + ux * fc, by - ny * fs - uy * fc, C.e, 4); text(ctx, 'F', bx + (nx * fs + ux * fc) * 1.2, by - (ny * fs + uy * fc) * 1.2, C.e, F.sym);
      dot(ctx, bx, by, 7, C.you); hand.paint(ctx);
      /* speed gauge */
      var bw = fitBar(ctx, F, Math.min(170, w * 0.3), 'גודל המהירות', '10.0 m/s'), gx = w - 16 - bw;
      text(ctx, 'גודל המהירות', w - 16, 16, C.b, F.label, 'right', true); text(ctx, st.s.toFixed(1) + ' m/s', gx, 16, C.b, F.num, 'left');
      box(ctx, gx, 28, bw, 9, 4, C.line, null); box(ctx, gx, 28, Math.max(9, bw * Math.min(1, st.s / 10)), 9, 4, C.b, null);
      line(ctx, gx + bw / 2, 24, gx + bw / 2, 41, C.text, 1.5);
      if (ang.value === 90) out.set('ב-<b>90°</b> הכוח מאונך למהירות בכל רגע. הוא משנה רק את כיוון המהירות: גודלה נשאר <b>' + PUSH_V0.toFixed(1) + ' מ\'/ש</b>, והגוף נע במעגל.');
      else if (ang.value < 90) out.set('ב-<b>' + ang.value.toFixed(0) + '°</b> לכוח יש <span class="c-c">רכיב בכיוון התנועה</span>. הרכיב הזה מגדיל את גודל המהירות, והמעגל נפתח לספירלה. <span class="c-a">הרכיב המאונך</span> ממשיך לסובב את הכיוון.');
      else out.set('ב-<b>' + ang.value.toFixed(0) + '°</b> לכוח יש <span class="c-c">רכיב נגד כיוון התנועה</span>. הרכיב הזה מקטין את גודל המהירות, והגוף נע בספירלה פנימה. <span class="c-a">הרכיב המאונך</span> ממשיך לסובב את הכיוון.');
    }
    api.onDraw(draw);
    api.loop(function (dt) {
      dt = Math.min(dt, 0.05);
      if (hold > 0) { hold -= dt; if (hold <= 0) reset(); }
      else if (!hand.held) { step(dt); if (st.s <= 0.45 || Math.abs(st.x) * scale() > cv.w / 2 - 12 || Math.abs(st.y) * scale() > cv.h / 2 - 12) hold = 0.9; }                 // it stops, or comes to the edge of the picture
      draw();
    });
  });

  /* integrate a flight that starts horizontally at the station's height (RK4, 2 s step), up to an angle or the ground */
  function fly(v, maxAng) {
    var DT = 2, x = 0, y = R0, vx = v, vy = 0, P = [[0, R0]], n = 0, r;
    function acc(px, py) { var rr = Math.sqrt(px * px + py * py), c = -MU / (rr * rr * rr); return [c * px, c * py]; }
    while (n++ < 2500) {
      var a1 = acc(x, y), a2 = acc(x + vx * DT / 2, y + vy * DT / 2);
      var k2x = vx + a1[0] * DT / 2, k2y = vy + a1[1] * DT / 2, a3 = acc(x + k2x * DT / 2, y + k2y * DT / 2);
      var k3x = vx + a2[0] * DT / 2, k3y = vy + a2[1] * DT / 2, a4 = acc(x + k3x * DT, y + k3y * DT);
      var k4x = vx + a3[0] * DT, k4y = vy + a3[1] * DT;
      x += DT / 6 * (vx + 2 * k2x + 2 * k3x + k4x); y += DT / 6 * (vy + 2 * k2y + 2 * k3y + k4y);
      vx += DT / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]); vy += DT / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]);
      r = Math.sqrt(x * x + y * y); P.push([x, y]);
      if (r <= R_E || Math.atan2(x, y) >= maxAng) break;
    }
    return { P: P, dt: DT, hit: r <= R_E };
  }

  /* =====================================================================================
     3. What the circle needs against what gravity gives, at the station's height. To scale.
     ===================================================================================== */
  Campus.sim('t4-balance', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.62), t = 0, path = null, G_HERE = MU / (R0 * R0) * 1000;
    function speed() { return Math.abs(sl.value - VC) < 0.025 ? VC : sl.value; }
    function shoot() { path = fly(speed(), 1.3); t = still() ? 2.9 : 0; }                 // a picture that stands: on its way, with the way behind it
    var sl = api.slider({ label: 'מהירות הלוויין', min: 7.2, max: 8.2, step: 0.01, value: 7.4, unit: 'ק"מ/ש\'', digits: 2, onInput: shoot });
    api.button('מהירות מעגלית', function () { sl.set(7.66); });
    var out = api.readout();
    api.note('קנה מידה אמיתי: מבט מוגדל על חלק ממסלול בגובה 420 ק"מ. הקו המקווקו הוא המעגל. בלי אוויר.');
    api.onState(function (s) { if (s.v != null) sl.set(s.v); });
    shoot();
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, k = Math.min(w / 7600, (h - 20) / 5400), ox = (w - 7500 * k) / 2 + 900 * k, oy = 14 + (R0 + 1700) * k, i, P = path.P;
      function X(x) { return ox + x * k; } function Y(y) { return oy - y * k; }
      var v = speed(), need = v * v / R0 * 1000;
      ctx.clearRect(0, 0, w, h);
      earth(ctx, X(0), Y(0), R_E * k, C);
      ring(ctx, X(0), Y(0), R0 * k, C.muted, 1.5, [5, 5]);
      var u = Math.min(1, t / 4) * (P.length - 1), i0 = Math.min(P.length - 2, Math.floor(u)), f = u - i0;
      var bx = P[i0][0] + (P[i0 + 1][0] - P[i0][0]) * f, by = P[i0][1] + (P[i0 + 1][1] - P[i0][1]) * f, dx = P[i0 + 1][0] - P[i0][0], dy = P[i0 + 1][1] - P[i0][1], dl = Math.sqrt(dx * dx + dy * dy) || 1;
      ctx.save(); ctx.strokeStyle = C.you + '55'; ctx.lineWidth = 1.5; ctx.beginPath();
      for (i = 0; i < P.length; i++) { if (i) ctx.lineTo(X(P[i][0]), Y(P[i][1])); else ctx.moveTo(X(P[i][0]), Y(P[i][1])); }
      ctx.stroke(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i <= i0; i++) { if (i) ctx.lineTo(X(P[i][0]), Y(P[i][1])); else ctx.moveTo(X(P[i][0]), Y(P[i][1])); }
      ctx.lineTo(X(bx), Y(by)); ctx.stroke(); ctx.restore();
      var rr = Math.sqrt(bx * bx + by * by), sp = dl / path.dt;
      if (t < 4) {
        arrow(ctx, X(bx), Y(by), X(bx) - bx / rr * 40, Y(by) + by / rr * 40, C.d, 3.5);
        arrow(ctx, X(bx), Y(by), X(bx) + dx / dl * sp * 7, Y(by) - dy / dl * sp * 7, C.b, 3.5);
      }
      dot(ctx, X(bx), Y(by), 6, C.you);
      /* the two accounts, side by side */
      var bw = fitBar(ctx, F, Math.min(210, w * 0.3), 'הכבידה נותנת', '9.90 m/s²'), gx = w - 14 - bw, top = 14;
      text(ctx, 'הכבידה נותנת', w - 14, top + 6, C.d, F.label, 'right', true); text(ctx, G_HERE.toFixed(2) + ' m/s²', gx, top + 6, C.d, F.num, 'left');
      box(ctx, gx, top + 18, bw, 9, 4, C.line, null); box(ctx, gx, top + 18, bw * G_HERE / 11, 9, 4, C.d, null);
      text(ctx, 'המעגל דורש', w - 14, top + 46, C.b, F.label, 'right', true); text(ctx, need.toFixed(2) + ' m/s²', gx, top + 46, C.b, F.num, 'left');
      box(ctx, gx, top + 58, bw, 9, 4, C.line, null); box(ctx, gx, top + 58, bw * need / 11, 9, 4, C.b, null);
      var vs = '<b>' + v.toFixed(2) + ' ק"מ/ש\'</b>', ns = '<b>' + need.toFixed(2) + ' מ\'/ש²</b>', gs = '<b>' + G_HERE.toFixed(2) + ' מ\'/ש²</b>';
      if (v === VC) out.set('במהירות ' + vs + ' המעגל דורש תאוצה של ' + ns + ' אל המרכז, בדיוק מה שהכבידה נותנת בגובה הזה. הלוויין נשאר על המעגל.');
      else if (v < VC) out.set('במהירות ' + vs + ' המעגל דורש רק ' + ns + ', והכבידה נותנת ' + gs + '. הכבידה מעקמת את הדרך יותר ממה שהמעגל דורש, והלוויין יורד.');
      else out.set('במהירות ' + vs + ' המעגל דורש ' + ns + ', יותר מ-' + gs + ' שהכבידה נותנת. הכבידה לא מספיקה כדי לעקם את הדרך למעגל, והלוויין מתרחק.');
    }
    api.onDraw(draw);
    api.loop(function (dt) { t += Math.min(dt, 0.05); if (t > 5.2) t = 0; draw(); });
  });

  /* =====================================================================================
     4. Two satellites: the lower one is faster and its lap is shorter. To scale.
     ===================================================================================== */
  Campus.sim('t4-two-sats', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.8), aI = 0, aS = 0, TS = period(R0) / 6, sc = altScale(200, H_GPS, [H_ISS, H_GPS]);
    var sl = api.slider({ label: 'גובה הלוויין', min: 0, max: 1, value: sc.s(3000), unit: 'ק"מ', format: function (v) { return fmt(sc.h(v)); }, onInput: lap });
    api.button('אפסו את ההקפות', function () { aI = 0; aS = 0; lap(); });
    function lap() { if (still()) { aI = 2 * Math.PI; aS = aI * Math.pow(R0 / (R_E + sc.h(sl.value)), 1.5); } }                 // a picture that stands: the moment the station closes a lap
    var out = api.readout();
    api.note('קנה המידה אמיתי, והתצוגה מתרחקת ככל שהלוויין עולה. הזמן מואץ: הקפה של תחנת החלל, 92.8 דקות, נמשכת כאן 6 שניות.');
    api.onState(function (s) { if (s.h != null) sl.set(sc.s(s.h)); });
    var drag0 = null;                 // the zoom is frozen while dragging, so the ring follows the finger
    function kOf(r) { return (Math.min(cv.w, cv.h) / 2 - 18) / (Math.max(r, 9000) * 1.06); }
    var hand = api.grab(cv, [{ at: function () { var r = R_E + sc.h(sl.value), k = drag0 || kOf(r), a = aS + Math.PI / 2; return [cv.w / 2 + Math.cos(a) * r * k, cv.h / 2 - Math.sin(a) * r * k]; },
      hit: function (x, y) { var r = R_E + sc.h(sl.value); return Math.abs(Math.hypot(x - cv.w / 2, y - cv.h / 2) - r * kOf(r)); },
      start: function () { drag0 = kOf(R_E + sc.h(sl.value)); }, end: function () { drag0 = null; },
      set: function (x, y) { sl.set(sc.s(Math.hypot(x - cv.w / 2, y - cv.h / 2) / drag0 - R_E)); } }], { hint: 'גררו את המסלול של הלוויין' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, alt = sc.h(sl.value), r = R_E + alt, k = drag0 || kOf(r), xc = w / 2, yc = h / 2;
      var vI = VC, vS = vCirc(r);
      ctx.clearRect(0, 0, w, h);
      earth(ctx, xc, yc, R_E * k, C);
      ring(ctx, xc, yc, R0 * k, C.a + '66', 1.5); ring(ctx, xc, yc, r * k, C.you + '66', 1.5);
      function sat(a, rad, v, color) {
        var x = xc + Math.cos(a) * rad * k, y = yc - Math.sin(a) * rad * k;
        arrow(ctx, x, y, x - Math.sin(a) * v * 6, y - Math.cos(a) * v * 6, C.b, 3); dot(ctx, x, y, 6, color);
      }
      sat(aS + Math.PI / 2, r, vS, C.you); sat(aI + Math.PI / 2, R0, vI, C.a); hand.paint(ctx);
      text(ctx, 'תחנת החלל: ' + (aI / (2 * Math.PI)).toFixed(1) + ' הקפות', w - 14, 16, C.a, F.label, 'right', true);
      text(ctx, 'הלוויין: ' + (aS / (2 * Math.PI)).toFixed(1) + ' הקפות', w - 14, 38, C.you, F.label, 'right', true);
      var cmp = alt > H_ISS ? 'הלוויין הגבוה איטי יותר, וגם הדרך שלו ארוכה יותר.' : alt < H_ISS ? 'הלוויין נמוך מהתחנה, ולכן הוא המהיר מבין השניים.' : 'אותו גובה: אותה מהירות ואותו זמן מחזור, בלי קשר למסה.';
      out.set('<span class="c-you">הלוויין</span> בגובה <b>' + fmt(alt) + ' ק"מ</b>: מהירות <b>' + vS.toFixed(2) + ' ק"מ/ש\'</b>, הקפה ב-<b>' + perText(period(r)) + '</b>. <span class="c-a">תחנת החלל</span> בגובה <b>420 ק"מ</b>: <b>' +
        vI.toFixed(2) + ' ק"מ/ש\'</b>, הקפה ב-<b>' + perText(period(R0)) + '</b>. ' + cmp);
    }
    lap(); api.onDraw(draw);
    api.loop(function (dt) {
      dt = Math.min(dt, 0.05); var r = R_E + sc.h(sl.value);
      aI += Math.sqrt(MU / (R0 * R0 * R0)) * TS * dt; aS += Math.sqrt(MU / (r * r * r)) * TS * dt; draw();
    });
  });

  /* =====================================================================================
     5. Looking for the altitude where one lap takes exactly one rotation of the Earth. To scale.
     ===================================================================================== */
  Campus.sim('t4-geo', function (host, api) {
    var C = api.colors, F = api.fonts, cv = api.canvas(0.8), aE = 0, aS = 0, days = 0, TS = DAY_SID / 16, sc = altScale(300, 45000, [H_ISS, H_GPS, H_GEO]);
    /* a picture that stands: from one line, a fifth of a turn of the Earth later */
    function align() { if (still()) aE = 0; aS = aE; days = 0; if (still()) go(DAY_SID / 5); }
    function go(s) {
      var r = rOf(sc.h(sl.value)), wE = 2 * Math.PI / DAY_SID, wS = Math.sqrt(MU / (r * r * r));
      if (Math.abs(period(r) - DAY_SID) < 90) wS = wE;   /* at r = 42,164 km the period is within a second of a sidereal day: keep the pair locked against drift */
      aE += wE * s; aS += wS * s; days += s / DAY_SID;
    }
    var sl = api.slider({ label: 'גובה הלוויין', min: 0, max: 1, value: sc.s(H_GPS), unit: 'ק"מ', format: function (v) { return fmt(sc.h(v)); }, onInput: align });
    api.button('תחנת החלל', function () { sl.set(sc.s(H_ISS)); });
    api.button('GPS', function () { sl.set(sc.s(H_GPS)); });
    api.button('35,786 ק"מ', function () { sl.set(sc.s(H_GEO)); });
    var out = api.readout();
    api.note('מבט מעל הקוטב הצפוני, בקנה מידה אמיתי. הזמן מואץ: סיבוב אחד של כדור הארץ, 23 שעות ו-56 דקות, נמשך כאן 16 שניות.');
    api.onState(function (s) { if (s.h != null) sl.set(sc.s(s.h)); });
    function kG() { return (Math.min(cv.w, cv.h) / 2 - 18) / (R_E + 45000); }
    var hand = api.grab(cv, [{ at: function () { var r = rOf(sc.h(sl.value)), k = kG(); return [cv.w / 2 + Math.cos(aS) * r * k, cv.h / 2 - Math.sin(aS) * r * k]; },
      hit: function (x, y) { return Math.abs(Math.hypot(x - cv.w / 2, y - cv.h / 2) - rOf(sc.h(sl.value)) * kG()); },
      set: function (x, y) { sl.set(sc.s(Math.hypot(x - cv.w / 2, y - cv.h / 2) / kG() - R_E)); } }], { hint: 'גררו את המסלול פנימה או החוצה' });
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, alt = sc.h(sl.value), r = rOf(alt), k = (Math.min(w, h) / 2 - 18) / (R_E + 45000), xc = w / 2, yc = h / 2, Rp = R_E * k, i, a;
      var T = period(r), v = vCirc(r), laps = DAY_SID / T;
      ctx.clearRect(0, 0, w, h);
      ring(ctx, xc, yc, r * k, C.you + '55', 1.5);
      earth(ctx, xc, yc, Rp, C);
      for (i = 1; i < 3; i++) { a = aE + i * 2 * Math.PI / 3; line(ctx, xc, yc, xc + Math.cos(a) * Rp, yc - Math.sin(a) * Rp, C.a + '77', 1.5); }
      /* the green point on the equator, and the place in the sky straight above it */
      var gx = Math.cos(aE), gy = Math.sin(aE);
      line(ctx, xc, yc, xc + gx * Rp, yc - gy * Rp, C.c, 2);
      line(ctx, xc + gx * Rp, yc - gy * Rp, xc + gx * r * k, yc - gy * r * k, C.c + '99', 1.5, [4, 5]);
      dot(ctx, xc + gx * Rp, yc - gy * Rp, 4.5, C.c); ring(ctx, xc + gx * r * k, yc - gy * r * k, 9, C.c, 1.5);
      var sx = xc + Math.cos(aS) * r * k, sy = yc - Math.sin(aS) * r * k;
      arrow(ctx, sx, sy, sx - Math.sin(aS) * v * 7, sy - Math.cos(aS) * v * 7, C.b, 3); dot(ctx, sx, sy, 6, C.you); hand.paint(ctx);
      text(ctx, 'סיבובים של כדור הארץ: ' + days.toFixed(1), w - 14, 16, C.c, F.label, 'right', true);
      var base = 'בגובה <b>' + fmt(alt) + ' ק"מ</b> הלוויין נע ב-<b>' + v.toFixed(2) + ' ק"מ/ש\'</b> ומשלים הקפה ב-<b>' + perText(T) + '</b>. ';
      if (Math.abs(T - DAY_SID) < 90) out.set(base + 'זה בדיוק הזמן שבו כדור הארץ משלים סיבוב אחד, ולכן הלוויין נשאר מעל <span class="c-c">אותה נקודה</span> על קו המשווה.');
      else if (T < DAY_SID) out.set(base + 'כדור הארץ מסתובב לאט מזה, והלוויין מקדים את <span class="c-c">הנקודה שעל הקרקע</span>: <b>' + laps.toFixed(1) + ' הקפות</b> בכל סיבוב של כדור הארץ.');
      else out.set(base + 'כדור הארץ מסתובב מהר מזה, והלוויין מפגר אחרי <span class="c-c">הנקודה שעל הקרקע</span>: רק <b>' + laps.toFixed(2) + ' הקפות</b> בכל סיבוב של כדור הארץ.');
    }
    align(); api.onDraw(draw);
    api.loop(function (dt) { go(TS * Math.min(dt, 0.05)); draw(); });
  });

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-two-orbits', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, xc = w / 2, yc = h / 2, m = Math.min(w, h), r1 = m * 0.24, r2 = m * 0.43, a1 = t * 1.6, a2 = t * 1.6 * Math.pow(r1 / r2, 1.5);
      ctx.clearRect(0, 0, w, h);
      earth(ctx, xc, yc, m * 0.15, C); ring(ctx, xc, yc, r1, C.a + '66', 1.5); ring(ctx, xc, yc, r2, C.you + '66', 1.5);
      arrow(ctx, xc + Math.cos(a1) * r1, yc - Math.sin(a1) * r1, xc + Math.cos(a1) * r1 - Math.sin(a1) * 30, yc - Math.sin(a1) * r1 - Math.cos(a1) * 30, C.b, 2.5);
      arrow(ctx, xc + Math.cos(a2) * r2, yc - Math.sin(a2) * r2, xc + Math.cos(a2) * r2 - Math.sin(a2) * 30 * Math.sqrt(r1 / r2), yc - Math.sin(a2) * r2 - Math.cos(a2) * 30 * Math.sqrt(r1 / r2), C.b, 2.5);
      dot(ctx, xc + Math.cos(a1) * r1, yc - Math.sin(a1) * r1, 5.5, C.a); dot(ctx, xc + Math.cos(a2) * r2, yc - Math.sin(a2) * r2, 5.5, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-geo', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, xc = w / 2, yc = h / 2, m = Math.min(w, h), Rp = m * 0.13, ro = m * 0.42, a = t * 0.7, i, b;
      ctx.clearRect(0, 0, w, h);
      ring(ctx, xc, yc, ro, C.you + '55', 1.5); earth(ctx, xc, yc, Rp, C);
      for (i = 1; i < 3; i++) { b = a + i * 2 * Math.PI / 3; line(ctx, xc, yc, xc + Math.cos(b) * Rp, yc - Math.sin(b) * Rp, C.a + '77', 1.5); }
      line(ctx, xc, yc, xc + Math.cos(a) * Rp, yc - Math.sin(a) * Rp, C.c, 2);
      line(ctx, xc + Math.cos(a) * Rp, yc - Math.sin(a) * Rp, xc + Math.cos(a) * ro, yc - Math.sin(a) * ro, C.c + '99', 1.5, [4, 5]);
      dot(ctx, xc + Math.cos(a) * Rp, yc - Math.sin(a) * Rp, 4, C.c); dot(ctx, xc + Math.cos(a) * ro, yc - Math.sin(a) * ro, 6, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
