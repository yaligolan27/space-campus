/* A launcher made of real parts (campus/assets/ground/launcher-parts.webp, rendered by tools/figures3d/launcher.py): a demonstration makes every stage as high as it needs, looks into its tanks and lets it go.
   x = the axis of the launcher and y = down, both in pixels as on the canvas; k = pixels in a metre. The body is 3.66 m wide. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, S = window.Sat3, N = window.Nozzle, V = window.Launcher = { R: 1.83, WINDOW: 1.47 };
  /* where each part stands in the picture (pixels), and what it holds in its own metres: left, right, bottom, top (atlas.py prints this line) */
  var AT = { skin: [426, 312, 218, 168, -1.95, 1.95, 0.0, 3.0], open: [648, 312, 218, 168, -1.95, 1.95, 0.0, 3.0], dome: [666, 523, 179, 63, -1.6, 1.6, -0.02, 1.1], skirt: [222, 523, 218, 92, -1.95, 1.95, 0.0, 1.65], nine: [444, 523, 218, 76, -1.95, 1.95, -1.25, 0.1], inter: [0, 523, 218, 123, -1.95, 1.95, 0.0, 2.2], big: [271, 312, 151, 179, -1.35, 1.35, -2.65, 0.55], vac: [0, 312, 151, 207, -1.35, 1.35, -3.7, 0.0], nose: [0, 0, 246, 308, -2.2, 2.2, 0.0, 5.5], bay: [250, 0, 246, 308, -2.2, 2.2, 0.0, 5.5], sat: [155, 312, 112, 182, -1.0, 1.0, 0.0, 3.25], pad: [500, 0, 358, 258, -3.2, 3.2, -2.9, 1.7] };
  /* heights in metres: what stands under the tanks of the first stage, the ring between two stages, the nose; where the satellite stands in the nose */
  V.FOOT = 1.65; V.BELLS = 1.25; V.RING = 2.2; V.NOSE = 5.42; V.FLOOR = 1.05;
  V.sheet = function (api) { return S.shot('launcher-parts', function () { api.redraw(); }); };
  /* one part, its own zero at (x, y) */
  V.put = function (ctx, im, p, x, y, k) { var a = AT[p]; ctx.drawImage(im, a[0], a[1], a[2], a[3], x + a[4] * k, y - a[7] * k, (a[5] - a[4]) * k, (a[7] - a[6]) * k); };
  /* the body from yb up to yt, closed ('skin') or opened ('open'): the same piece again and again */
  V.body = function (ctx, im, p, x, yb, yt, k) {
    var y, a = AT[p], step = 3 * k; if (yb - yt < 0.5) return; ctx.save(); ctx.beginPath(); ctx.rect(x - 2 * k, yt, 4 * k, yb - yt); ctx.clip();
    for (y = yb; y > yt; y -= step) ctx.drawImage(im, a[0], a[1] + 1, a[2], a[3] - 2, x + a[4] * k, y - step - 0.4, (a[5] - a[4]) * k, step + 0.8); ctx.restore();
  };
  /* liquid behind the window of a tank, from yb up to y: a cylinder that light meets from the left */
  V.liquid = function (ctx, x, yb, y, k, col) {
    if (yb - y < 0.4) return; var r = V.WINDOW * k, g = ctx.createLinearGradient(x - r, 0, x + r, 0), c = hex(col);
    [[0, 0.46], [0.24, 1.0], [0.42, 1.12], [0.74, 0.74], [1, 0.40]].forEach(function (q) { g.addColorStop(q[0], 'rgba(' + c.map(function (v) { return Math.min(255, Math.round(v * q[1])); }).join(',') + ',0.90)'); });
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(x - r, y, 2 * r, yb - y); ctx.fillStyle = 'rgba(' + c.map(function (v) { return Math.round(v + (255 - v) * 0.6); }).join(',') + ',0.95)'; ctx.fillRect(x - r, y, 2 * r, Math.max(0.8, k * 0.09)); ctx.restore();
  };
  function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); }); }
  /* An opened stage from yb up to yt: below the fuel (the share `low` of the height), above it the oxygen. full = how full both are, 0 to 1. */
  V.tanks = function (ctx, im, x, yb, yt, k, full, low, cf, co) {
    var h = yb - yt, cap = 1.06 * k; V.body(ctx, im, 'open', x, yb, yt, k); if (h < 2) return;
    if (h < 3.4 * cap) { V.liquid(ctx, x, yb, yb - h * low * full, k, cf); V.liquid(ctx, x, yb - h * low, yb - h * (low + (1 - low) * full), k, co); return; }     // too low for the ends of the tanks
    var ym = yb - (h - cap) * low, top = yt + cap; ctx.save(); ctx.beginPath(); ctx.rect(x - V.WINDOW * k, yt - 1, 2 * V.WINDOW * k, h + 1); ctx.clip();
    V.liquid(ctx, x, yb, yb - (yb - ym) * full, k, cf); V.liquid(ctx, x, ym, ym - (ym - top) * full, k, co); V.put(ctx, im, 'dome', x, ym, k); V.put(ctx, im, 'dome', x, top, k); ctx.restore();
  };
  /* The part of the fuel in the mass that burns: kerosene and oxygen 1 : 2.6, methane 1 : 3.6, hydrogen 1 : 6, by the specific impulse that each of them gives. */
  V.low = function (isp) { return K.clamp(0.28 - (isp - 340) / 110 * 0.135, 0.145, 0.28); };
  /* fire that leaves an engine whose exit is `wide` pixels wide at (x, y), straight down (or turned by a); air = the pressure outside in Pa */
  var SH = null, FL = null;
  V.fire = function (ctx, x, y, wide, len, t, air, a, glow) {
    if (!SH) { SH = N.bell(16); FL = N.flow(SH); } var k = wide / 2 / SH.re, pe = Math.max(9000, 0.86 * air), thin = 1 - Math.min(1, air / 30000);     // in thin air the fire opens, up to 2.3 times the exit
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 2 + (a || 0)); ctx.translate(-SH.L * k, 0); N.gas(ctx, { k: k, sh: SH, fl: FL, pc: pe / FL.pe, pa: Math.max(air, 900), t: t, from: SH.L * k - 1, end: SH.L * k + len, tail: len, half: wide * (0.85 + 1.35 * thin), glow: glow == null ? 1 : glow }); ctx.restore();
  };
  /* A whole small launcher, len pixels long from the engines to the nose, turned by dir (0 = up): painted once for each size. It takes the place of the flat one of 00-kit.js. */
  var flat = H.rocket, small = {};
  /* A closed launcher that stands at (x, y), with tanks of a and b metres. Its engines are apart: nine of them, or one that tilts. */
  V.ship = function (ctx, im, x, y, k, a, b) {
    var u = y - V.FOOT * k; V.put(ctx, im, 'skirt', x, y, k); V.body(ctx, im, 'skin', x, u + 0.3, u - a * k, k); u -= a * k; V.put(ctx, im, 'inter', x, u, k); u -= V.RING * k; V.body(ctx, im, 'skin', x, u + 0.3, u - b * k, k); V.put(ctx, im, 'nose', x, u - b * k, k);
  };
  V.tall = function (a, b) { return V.FOOT + a + V.RING + b + V.NOSE; };
  V.LONG = V.BELLS + V.tall(9, 5);
  V.whole = function (ctx, im, x, y, k) { V.put(ctx, im, 'nine', x, y, k); V.ship(ctx, im, x, y, k, 9, 5); };
  H.rocket = function (ctx, x, y, len, C, dir, flame) {
    var im = S.shot('launcher-parts'); if (!im) return flat(ctx, x, y, len, C, dir, flame);
    var z = 4, n = Math.round(len), c = small[n], w = len * 4.6 / V.LONG, cx, q;
    if (!c) { c = small[n] = document.createElement('canvas'); c.width = Math.ceil(w * z * 2); c.height = Math.ceil(len * z * 2); cx = c.getContext('2d'); cx.imageSmoothingQuality = 'high'; q = len * z * 2 / V.LONG; V.whole(cx, im, c.width / 2, c.height - V.BELLS * q, q);
      var c2 = document.createElement('canvas'); c2.width = Math.ceil(w * z); c2.height = Math.ceil(len * z); cx = c2.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(c, 0, 0, c2.width, c2.height); c = small[n] = c2; }
    ctx.save(); ctx.translate(x, y); ctx.rotate(dir || 0);
    if (flame) { var fl = len * 0.62 * flame, g = ctx.createLinearGradient(0, len / 2, 0, len / 2 + fl), b = w * 0.34; g.addColorStop(0, '#FFF3D0'); g.addColorStop(0.25, '#FFC766'); g.addColorStop(0.6, 'rgba(240,120,40,0.75)'); g.addColorStop(1, 'rgba(200,60,16,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-b, len / 2 - 1); ctx.lineTo(b, len / 2 - 1); ctx.quadraticCurveTo(b * 1.15, len / 2 + fl * 0.5, 0, len / 2 + fl); ctx.quadraticCurveTo(-b * 1.15, len / 2 + fl * 0.5, -b, len / 2 - 1); ctx.fill(); }
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, -w / 2, -len / 2, w, len); ctx.restore();
  };
})();
