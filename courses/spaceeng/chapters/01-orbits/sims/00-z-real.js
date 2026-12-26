/* Real bodies for the demonstrations of topics 1 and 2 of this chapter: photographs, and pictures of true models that were lit and photographed in
   Blender (campus/assets/ground/, sources in credits.json there). A picture that lines have to lie on, such as the ice, was made with the camera
   that is written here, so a point of the scene falls on its place in the picture. Uses Sat3 and Lab. Nothing here registers a simulation. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, R = window.Real = {};

  /* The place of a whole picture (as = its width / its height) that fills the box r. u, v: the point of the picture that stays in the middle of the box, if it can. */
  R.cover = function (r, as, u, v) {
    var h = Math.max(r.h, r.w / as), w = h * as;
    return { x: K.clamp(r.x + r.w / 2 - (u == null ? 0.5 : u) * w, r.x + r.w - w, r.x), y: K.clamp(r.y + r.h / 2 - (v == null ? 0.5 : v) * h, r.y + r.h - h, r.y), w: w, h: h };
  };
  /* Everything that fn draws stays inside the box r, with round corners. The box ends with a whole pixel of the screen: at 125% or 150%, where a picture ended inside one, a shade over
     it did not cover its last line, and a thin light line stood there. */
  R.inside = function (ctx, r, fn, round) {
    var q = round == null ? 14 : round, t = ctx.getTransform ? ctx.getTransform() : null; ctx.save();
    if (t && t.a > 0 && t.d > 0 && !t.b && !t.c) {
      var x0 = Math.ceil(t.a * r.x + t.e - 0.02), y0 = Math.ceil(t.d * r.y + t.f - 0.02), x1 = Math.floor(t.a * (r.x + r.w) + t.e + 0.02), y1 = Math.floor(t.d * (r.y + r.h) + t.f + 0.02);
      r = { x: (x0 - t.e) / t.a, y: (y0 - t.f) / t.d, w: (x1 - x0) / t.a, h: (y1 - y0) / t.d };
    }
    ctx.beginPath(); ctx.moveTo(r.x + q, r.y); ctx.arcTo(r.x + r.w, r.y, r.x + r.w, r.y + r.h, q); ctx.arcTo(r.x + r.w, r.y + r.h, r.x, r.y + r.h, q);
    ctx.arcTo(r.x, r.y + r.h, r.x, r.y, q); ctx.arcTo(r.x, r.y, r.x + r.w, r.y, q); ctx.closePath(); ctx.clip(); ctx.imageSmoothingQuality = 'high'; fn(); ctx.restore();
  };
  /* A picture in its place; at = its part of the whole picture q: [x, y, width, height] in shares. */
  R.pic = function (ctx, name, q, api, at, al) {
    var im = S.shot(name, function () { api.redraw(); }); if (!im) return false;
    at = at || [0, 0, 1, 1]; ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.drawImage(im, q.x + at[0] * q.w, q.y + at[1] * q.h, at[2] * q.w, at[3] * q.h); ctx.restore(); return true;
  };

  /* Two parts of the figure, as Lab.split gives them, but side by side also in a small figure that is wider than high: a body gets more room that way. */
  R.split = function (cv, u, v) {
    if (cv.w / cv.h < 1.2) return [{ x: 0, y: 0, w: cv.w, h: cv.h * v }, { x: 0, y: cv.h * v, w: cv.w, h: cv.h * (1 - v) }, true];
    return [{ x: 0, y: 0, w: cv.w * u, h: cv.h }, { x: cv.w * u, y: 0, w: cv.w * (1 - u), h: cv.h }, false];
  };
  /* Forces that act along the same line would hide each other: how far to the side each of them is drawn (pixels). The net force stays in the middle. */
  R.lanes = function (vs, net) {
    function len(v) { return Math.hypot(v[0], v[1]); }
    function same(a, b) { return len(a) > 0.5 && len(b) > 0.5 && (a[0] * b[0] + a[1] * b[1]) / len(a) / len(b) > 0.9995; }
    return vs.map(function (v, i) {
      var before = vs.slice(0, i).filter(function (q) { return same(v, q); }).length, all = vs.filter(function (q) { return same(v, q); }).length;
      return same(v, net) ? [-10, 10, -20][before] : all > 1 ? [-5, 5, 15][before] : 0;
    });
  };

  /* ---- the ice: a granite stone that glides away, seen by a camera that travels with it (metres, x = the way it glides, z = up) ---- */
  R.ice = function (r) { var q = R.cover(r, 1.5, 0.45, 0.52); return { q: q, cam: S.camera({ x: q.x, y: q.y, w: q.w, h: q.h, eye: [-1.15, -1.55, 0.95], at: [0.30, 0.10, 0], fov: 25, up: [0, 0, 1] }) }; };
  R.STONE = [0.2825, 0.42875, 0.20833, 0.23875];      /* where the stone alone (rink-stone) stands in the picture of the ice */

  /* An arrow and a word that stand on a photograph: a dark rim keeps them clear of what is behind them. */
  R.arrow = function (ctx, x0, y0, x1, y1, col, w) {
    w = Math.min(w, Math.max(2.4, Math.hypot(x1 - x0, y1 - y0) * 0.2)); rim(ctx, 5, function () { K.arrow(ctx, x0, y0, x1, y1, col, w); });
  };
  R.word = function (ctx, s, x, y, col, font, rtl, align) { rim(ctx, 4, function () { K.text(ctx, s, x, y, col, font, align || 'center', rtl); }); };
  function rim(ctx, blur, fn) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = blur; fn(); fn(); ctx.restore(); fn(); }
  /* A number and a unit in Latin letters inside a line of Hebrew: 785 N, not N 785. */
  R.lr = function (s) { return '\u2066' + s + '\u2069'; };

  /* A glossy ball: what a small body looks like when a lamp lights it from the upper left. */
  R.ball = function (ctx, x, y, r, col, al) {
    var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.28, col); g.addColorStop(0.72, col); g.addColorStop(1, '#1b2330');
    ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  };

  /* The Sun, as the satellite SDO sees it (campus/assets/ground/sun-disk.webp), with its light around it. */
  R.sun = function (ctx, x, y, r, api, glow) {
    var g = ctx.createRadialGradient(x, y, r * 0.7, x, y, r * (glow || 2.6)), c = api.colors.you.slice(0, 7); g.addColorStop(0, c + 'aa'); g.addColorStop(0.4, c + '3a'); g.addColorStop(1, c + '00');
    ctx.save(); if (glow !== 0) { ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * (glow || 2.6), 0, 7); ctx.fill(); }
    ctx.imageSmoothingQuality = 'high'; if (!R.pic(ctx, 'sun-disk', { x: x - r, y: y - r, w: 2 * r, h: 2 * r }, api)) { ctx.canvas.waits = true; ctx.fillStyle = '#ffc93c'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.restore();
  };

  /* ---- a case of 80 kg on a scale, seen from the front (metres, x = to the right, z = up, 0 = the ground). The same camera took the four pictures weigh-… ---- */
  R.scale = function (r) { var q = R.cover(r, 1.3, 0.5, 0.64); return { q: q, cam: S.camera({ x: q.x, y: q.y, w: q.w, h: q.h, eye: [0, -4.15, 0.78], at: [0, 0, 0.545], fov: 21.5, up: [0, 0, 1] }) }; };
  R.GLASS = [0.37, 0.8021, 0.26, 0.075];      /* the glass of its display, in shares of the picture */

  /* ---- our satellite ---- */
  /* A camera straight above it: x to the right, the wings up and down, p pixels to a metre. */
  R.above = function (r, p) { var D = 60; return S.orbitCam({ x: r.x, y: r.y, w: r.w, h: r.h, yaw: 90, pitch: 89.9, dist: D, fov: 2 * Math.atan(Math.min(r.w, r.h) / 2 / p / D) / L.D }); };
})();
