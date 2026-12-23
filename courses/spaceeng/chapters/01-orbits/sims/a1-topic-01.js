/* Chapter 1, topic 1: physical quantities, vectors and kinematics. */
(function () {
  'use strict';
  /* ---- constants (fact log: plan/01-sources.md) ---- */
  var MU = 398600.4418;          // km^3/s^2, Earth's gravitational parameter GM
  var R_EARTH = 6371;            // km, mean radius
  var H_ISS = 420;               // km, typical ISS altitude
  var R_ISS = R_EARTH + H_ISS;   // km
  var V_ISS = Math.sqrt(MU / R_ISS);            // km/s, about 7.66
  var T_ISS = 2 * Math.PI * R_ISS / V_ISS;      // s, about 5,570 (92.8 min)
  var LABEL = '600 14px "Noto Sans Hebrew", sans-serif', NUM = '700 17px "Handjet", monospace', SYM = 'italic 600 19px "STIX Two Text", "STIX Two Math", serif';   // same strings as api.fonts

  /* ---- drawing helpers ---- */
  function arrow(ctx, x1, y1, x2, y2, color, w, dash) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    if (len < 1) { ctx.beginPath(); ctx.arc(x1, y1, 2, 0, 7); ctx.fill(); ctx.restore(); return; }
    var ux = dx / len, uy = dy / len, head = Math.min(12, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function text(ctx, s, x, y, color, font, align, rtl) {
    ctx.save(); ctx.font = font || LABEL; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function earth(ctx, cx, cy, R, C) {
    if (window.Campus && Campus.earth && Campus.earth(ctx, cx, cy, R)) return;      /* the photograph, in a lesson */
    var g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, C.a + 'cc'); g.addColorStop(1, C.a + '33');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.a + '88'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  function dot(ctx, x, y, r, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
  function fmt(n, d) { return n.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }

  /* =====================================================================================
     1. Scalar or vector: is a distance enough to find the station?
     ===================================================================================== */

  /* =====================================================================================
     2. Adding and subtracting vectors (plane and wind). Drag the arrow heads.
     ===================================================================================== */

  /* =====================================================================================
     3. One vector, many descriptions: rotate the axes and watch the components change.
     ===================================================================================== */

  /* =====================================================================================
     4. The right-hand rule on an orbit: r, v and the direction the orbit plane "faces".
     ===================================================================================== */

  /* =====================================================================================
     5. Velocity = displacement / time. Shrink the time window and the average becomes the instantaneous velocity.
     ===================================================================================== */
  function orbitScene(cv, C) {
    var w = cv.w, h = cv.h, cx = w / 2, cy = h * 0.54, Ro = Math.min(w, h) * 0.36, Re = Ro / 1.32;   // drawn orbit radius is exaggerated
    cv.ctx.clearRect(0, 0, w, h); earth(cv.ctx, cx, cy, Re, C);
    cv.ctx.save(); cv.ctx.strokeStyle = C.muted + '88'; cv.ctx.lineWidth = 1.5; cv.ctx.setLineDash([4, 5]); cv.ctx.beginPath(); cv.ctx.arc(cx, cy, Ro, 0, 7); cv.ctx.stroke(); cv.ctx.restore();
    return { cx: cx, cy: cy, Ro: Ro, at: function (th) { return [cx + Ro * Math.sin(th), cy - Ro * Math.cos(th)]; }, tan: function (th) { return [Math.cos(th), Math.sin(th)]; } };
  }
  /* The second point on the orbit is a handle: dragging it along the circle sets the time window (slider sl, in minutes). */
  function arcHandle(api, cv, sl, th0, lo, hi, hint) {
    function geo() { var w = cv.w, h = cv.h; return { cx: w / 2, cy: h * 0.54, Ro: Math.min(w, h) * 0.36 }; }
    return api.grab(cv, [{
      at: function () { var g = geo(), th = th0() + 2 * Math.PI * sl.value * 60 / T_ISS; return [g.cx + g.Ro * Math.sin(th), g.cy - g.Ro * Math.cos(th)]; },
      set: function (x, y) {
        var g = geo(), a = Math.atan2(x - g.cx, g.cy - y) - th0();
        a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        if (a > Math.PI * 1.6) a = 0;                     // dragged back past the first point: stop at the low end
        sl.set(Math.max(lo, Math.min(hi, a * T_ISS / 120 / Math.PI)));
      }
    }], { hint: hint });
  }

  /* =====================================================================================
     6. Acceleration = change of velocity / time. On a circle at constant speed it points to the centre.
     ===================================================================================== */

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-vec-sum', function (host, api) {
    var C = api.colors, cv = api.canvas(0.6), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = [w * 0.2, h * 0.8], a = [w * 0.34, -h * 0.5], b = [w * 0.3, h * 0.14];
      var s = Math.min(1, (t % 4) / 2), bx = o[0] + a[0] * s, by = o[1] + a[1] * s;
      ctx.clearRect(0, 0, w, h);
      arrow(ctx, o[0], o[1], o[0] + a[0], o[1] + a[1], C.a, 3);
      arrow(ctx, bx, by, bx + b[0], by + b[1], C.b, 3, s < 1 ? [5, 4] : null);
      if (s >= 1) arrow(ctx, o[0], o[1], o[0] + a[0] + b[0], o[1] + a[1] + b[1], C.c, 4);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-accel-in', function (host, api) {
    var C = api.colors, cv = api.canvas(0.8), th = 0;
    function draw() {
      var ctx = cv.ctx, g = orbitScene(cv, C), p = g.at(th), tn = g.tan(th), ux = g.cx - p[0], uy = g.cy - p[1], ul = Math.hypot(ux, uy);
      arrow(ctx, p[0], p[1], p[0] + tn[0] * 44, p[1] + tn[1] * 44, C.b, 3);
      arrow(ctx, p[0], p[1], p[0] + ux / ul * 34, p[1] + uy / ul * 34, C.d, 3);
      dot(ctx, p[0], p[1], 5, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { th += dt * 0.6; draw(); });
  });
})();
