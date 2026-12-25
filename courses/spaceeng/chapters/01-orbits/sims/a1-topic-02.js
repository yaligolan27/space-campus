/* Chapter 1, topic 1: the drawings of the glossary for forces and Newton's laws. The demonstrations of this topic are in c1-topic-01.js. */
(function () {
  'use strict';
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

  /* =====================================================================================
     Glossary visuals
     ===================================================================================== */
  Campus.gloss('g-net-force', function (host, api) {
    var C = api.colors, cv = api.canvas(0.62), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = [w * 0.42, h * 0.6], L = Math.min(w, h) * 0.34, ang = 1.05 + 0.75 * Math.sin(t * 0.8);
      var a = [L, 0], b = [L * Math.cos(ang), -L * Math.sin(ang)];
      ctx.clearRect(0, 0, w, h);
      arrow(ctx, o[0] + a[0], o[1] + a[1], o[0] + a[0] + b[0], o[1] + a[1] + b[1], C.b + '99', 2, [5, 4]);
      arrow(ctx, o[0], o[1], o[0] + a[0], o[1] + a[1], C.a, 3); arrow(ctx, o[0], o[1], o[0] + b[0], o[1] + b[1], C.b, 3);
      arrow(ctx, o[0], o[1], o[0] + (a[0] + b[0]) * 0.999, o[1] + (a[1] + b[1]) * 0.999, C.c, 4);
      dot(ctx, o[0], o[1], 7, C.you);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-inertia', function (host, api) {
    var C = api.colors, cv = api.canvas(0.4), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.6, x = 20 + ((t * 60) % (w + 40)) - 20, i;
      ctx.clearRect(0, 0, w, h);
      line(ctx, 10, y + 8, w - 10, y + 8, C.muted, 1.5);
      for (i = 20; i < x - 10; i += 36) dot(ctx, i, y, 3, C.you + '66');
      box(ctx, x - 12, y - 6, 24, 12, 5, C.you, null);
      arrow(ctx, x, y - 18, x + 40, y - 18, C.b, 3);
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
  Campus.gloss('g-action-reaction', function (host, api) {
    var C = api.colors, cv = api.canvas(0.45), t = 0;
    function draw() {
      var ctx = cv.ctx, w = cv.w, h = cv.h, y = h * 0.58, ph = t % 4, push = ph > 0.6 && ph < 1.2, tc = Math.max(0, ph - 0.9);
      var xa = w * 0.42 - tc * w * 0.035, xb = w * 0.42 + 34 + tc * w * 0.14;
      ctx.clearRect(0, 0, w, h);
      box(ctx, xa - 24, y - 24, 48, 48, 8, C.you, null); box(ctx, xb - 10, y - 10, 20, 20, 5, C.b, null);
      if (push) { arrow(ctx, xb, y - 30, xb + 46, y - 30, C.e, 3.5); arrow(ctx, xa, y - 40, xa - 46, y - 40, C.e, 3.5); }
    }
    api.onDraw(draw); api.loop(function (dt) { t += dt; draw(); });
  });
})();
