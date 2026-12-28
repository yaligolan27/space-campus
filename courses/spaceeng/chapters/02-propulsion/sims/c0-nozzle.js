/* Rocket engines for the drawings of this chapter, painted point by point: the true contour of a bell, the gas that runs through it, the fire behind it, and the sky
   around it. Everything hangs on window.Nozzle; nothing here registers a simulation. The lengths of a shape are in throat radii: x = 0 is the throat, and the gas flows
   to +x. The gas is the ideal one of 00-kit.js (H.areaRatio, H.machOf): one ratio of specific heats along the whole nozzle, no friction. The colours of the fire are a
   picture: hot is pale yellow, cooler is orange and red, and in thin air the plume turns pale. */
(function () {
  'use strict';
  var S = window.Sat3, K = window.ApolloKit, H = window.HN02, R = window.Real, L = window.Lab, N = window.Nozzle = {}, D = Math.PI / 180;
  N.G = 1.2;

  function sm(u) { u = u < 0 ? 0 : u > 1 ? 1 : u; return u * u * (3 - 2 * u); }
  N.smooth = sm;

  /* ---- shapes ---- */
  /* What stands before the throat is the same in every shape: a straight chamber, and a part that narrows. */
  function front(o) {
    var rc = o.rc || 1.75, xc = 1.9 * (rc - 1) + 0.2, lc = o.lc || 3.6;
    return { lc: lc, rc: rc, r: function (x) { return x < -xc ? rc : 1 + (rc - 1) * (0.5 - 0.5 * Math.cos(Math.PI * x / xc)); } };
  }
  /* A bell of 80% of the length of a cone of 15 degrees, with the usual contour: a short arc behind the throat, then a parabola that straightens the gas. */
  N.bell = function (eps, o) {
    o = o || {};
    var f = front(o), re = Math.sqrt(eps), L = (o.len || 0.8) * (re - 1) / Math.tan(15 * D), lg = Math.log(eps) / Math.LN10, mean = Math.atan2(re - 1, L);
    var a1 = Math.max((17 + 8.3 * lg) * D, mean + 3 * D), a2 = Math.min((18 - 5.6 * lg) * D, mean - 2 * D), nx = Math.min(0.382 * Math.sin(a1), L * 0.3), ny = 1 + 0.382 - Math.sqrt(0.382 * 0.382 - nx * nx);
    var m1 = Math.tan(a1), m2 = Math.tan(a2), qx = (re - m2 * L - ny + m1 * nx) / (m1 - m2), qy = ny + m1 * (qx - nx), A = nx - 2 * qx + L, B = 2 * (qx - nx);
    return { L: L, re: re, lc: f.lc, rc: f.rc, eps: eps, r: function (x) {
      if (x <= 0) return f.r(x);
      if (x < nx) return 1 + 0.382 - Math.sqrt(0.382 * 0.382 - x * x);
      var c = nx - Math.min(x, L), t = Math.abs(A) < 1e-6 ? -c / B : (-B + Math.sqrt(Math.max(0, B * B - 4 * A * c))) / (2 * A);
      return (1 - t) * (1 - t) * ny + 2 * (1 - t) * t * qy + t * t * re;
    } };
  };
  /* A cone with half angle a (degrees). */
  N.cone = function (eps, a, o) {
    var f = front(o || {}), re = Math.sqrt(eps), L = (re - 1) / Math.tan(a * D);
    return { L: L, re: re, lc: f.lc, rc: f.rc, eps: eps, r: function (x) { return x <= 0 ? f.r(x) : 1 + (re - 1) * Math.min(1, x / L); } };
  };
  /* The gas along a shape: Mach number, and pressure and temperature as parts of those in the chamber. */
  N.flow = function (sh) {
    var n = 180, x0 = -sh.lc, dx = (sh.L + sh.lc) / n, q = { m: [], p: [], T: [] }, i, x, r, m;
    for (i = 0; i <= n; i++) { x = x0 + i * dx; r = sh.r(x); m = H.machOf(r * r, N.G, x > 0); q.m.push(m); q.p.push(H.pRatio(m, N.G)); q.T.push(H.tRatio(m, N.G)); }
    q.at = function (x, key) { var u = K.clamp((x - x0) / dx, 0, n - 1e-6), k = Math.floor(u); return q[key][k] + (q[key][k + 1] - q[key][k]) * (u - k); };
    /* where the pressure of the gas has fallen to the share v of that in the chamber */
    q.where = function (v) { for (var j = 0; j <= n; j++) if (q.p[j] < v) return x0 + j * dx; return sh.L; };
    q.pe = q.p[n];
    return q;
  };

  /* The place of a drawing: how high it is for its width where the page gives it a high place, a low one, and a wide one. Lab.canvas knows more about low places, when it is there. */
  N.sheet = function (api, high, low, wide) { var a = !K.narrow() ? wide : window.innerHeight < window.innerWidth ? low : high; return L.canvas ? L.canvas(api, a) : api.canvas(a); };
  /* About 30 pictures a second are enough for a fire, and half the work for a phone. fn returns false when nothing burns (as in Lab.alive). */
  N.beat = function (api, fn) { var acc = 0; api.loop(function (dt) { acc += Math.min(dt, 0.05); if (dt && acc < 0.03) return; var d = dt && acc; acc -= d; if (fn(d) !== false) api.redraw(); }); };

  /* ---- a round tank of glass on a small engine (campus/assets/ground/tank-engine.webp, rendered by tools/figures3d/tank.py) ---- */
  /* metres in the picture: its axis from the left edge, its size, the middle of the ball, its radius, the sine of the look from above, the exit; cut = the height without the engine */
  var TANK = N.TANK = { left: 0.3271, w: 0.6541, h: 1.4757, mid: 0.4141, r: 0.29, tilt: 0.1219, exit: 1.4513, re: 0.15, cut: 0.8344 };
  /* the height of the liquid in a ball (0 to 1 of its diameter) when the share f of its volume is full */
  N.level = function (f) { var a = 0, b = 1, i, m; for (i = 0; i < 24; i++) { m = (a + b) / 2; if (m * m * (3 - 2 * m) < f) a = m; else b = m; } return (a + b) / 2; };
  /* liquid in a ball of radius r around (cx, cy), full to the share f. thick = nothing is seen through it; under = another liquid lies on it, so it has no free surface. */
  N.liquid = function (ctx, cx, cy, r, f, col, thick, under) {
    if (f <= 0) return;
    var u = N.level(f) * 2 - 1, y = cy - u * r, q = r * Math.sqrt(Math.max(0, 1 - u * u)), g = ctx.createLinearGradient(cx - r, 0, cx + r, 0), c = [1, 3, 5].map(function (i) { return parseInt(col.slice(i, i + 2), 16); });
    [[0, 'aa', 0.62], [0.3, 'e6', 1.06], [0.62, 'c4', 0.84], [1, '80', 0.46]].forEach(function (s) { g.addColorStop(s[0], thick ? 'rgb(' + c.map(function (v) { return Math.min(255, Math.round(v * s[2])); }).join(',') + ')' : col + s[1]); });
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.clip(); ctx.beginPath(); ctx.moveTo(cx - q, y); ctx.ellipse(cx, y, q, q * TANK.tilt, 0, Math.PI, 0, true); ctx.lineTo(cx + r, y + 2); ctx.lineTo(cx + r, cy + r); ctx.lineTo(cx - r, cy + r); ctx.lineTo(cx - r, y + 2); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
    if (!under) { ctx.beginPath(); ctx.ellipse(cx, y, q, q * TANK.tilt, 0, 0, 2 * Math.PI); ctx.fillStyle = col; ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(); } ctx.restore();
  };

  /* ---- the fire ---- */
  var NO = 128, noise = null, waves = null;      // fine grain, and slow waves for the edge of the plume
  function makeNoise() { noise = field([[8, 0.46], [16, 0.28], [32, 0.17], [64, 0.09]]); waves = field([[4, 0.55], [8, 0.45]]); }
  function field(parts) {
    var a = new Float32Array(NO * NO);
    parts.forEach(function (f) {
      var n = f[0], g = [], k, x, y; for (k = 0; k < n * n; k++) { var v = Math.sin((k + 1) * 12.9898 + n * 78.233) * 43758.5453; g.push(v - Math.floor(v)); }
      for (y = 0; y < NO; y++) for (x = 0; x < NO; x++) {
        var u = x * n / NO, w = y * n / NO, i = Math.floor(u), j = Math.floor(w), p = sm(u - i), q = sm(w - j), i1 = (i + 1) % n, j1 = (j + 1) % n;
        a[y * NO + x] += f[1] * ((g[j * n + i] * (1 - p) + g[j * n + i1] * p) * (1 - q) + (g[j1 * n + i] * (1 - p) + g[j1 * n + i1] * p) * q);
      }
    });
    return a;
  }
  /* 256 colours from cool to hot */
  function ramp(st) {
    var a = [], k, i, u; for (k = 0; k < 256; k++) { u = k / 255 * 1.25; for (i = 0; i < st.length - 2 && u > st[i + 1][0]; i++); u = K.clamp((u - st[i][0]) / (st[i + 1][0] - st[i][0]), 0, 1); a.push([1, 2, 3].map(function (c) { return st[i][c] + (st[i + 1][c] - st[i][c]) * u; })); }
    return a;
  }
  var FIRE = ramp([[0, 70, 14, 6], [0.15, 132, 30, 10], [0.3, 200, 62, 16], [0.45, 240, 112, 28], [0.62, 255, 168, 62], [0.8, 255, 213, 122], [1, 255, 241, 204], [1.25, 255, 252, 244]]);
  var THIN = ramp([[0, 62, 84, 150], [0.3, 104, 128, 196], [0.5, 164, 166, 210], [0.72, 232, 190, 168], [1, 255, 232, 206], [1.25, 255, 252, 244]]);
  var buf = document.createElement('canvas'), pix = null;

  /* What the gas does behind the exit, by the pressures: ratio = exit pressure / air pressure. Under 0.35 it lets go of the wall inside the bell. */
  N.LET_GO = 0.35;
  N.state = function (ratio) { return ratio < N.LET_GO ? 'free' : ratio < 0.9 ? 'over' : ratio > 1.15 ? 'under' : 'even'; };
  /* A pressure (Pa) in the unit that the text speaks of, the air around us. On a picture in short, in a sentence in a whole word. */
  N.atm = function (pa, short) {
    var q = pa / H.P0, d = q < 0.1 ? 3 : q < 1 ? 2 : q < 10 ? 1 : 0, v = +q.toFixed(d);
    if (v < 0.001) return 'כמעט 0';
    if (v === 1) return short ? '1 אטמ\'' : 'אטמוספרה אחת';
    return K.fmt(q, d) + (short ? ' אטמ\'' : v < 1 ? ' אטמוספרה' : ' אטמוספרות');
  };
  /* how wide the plume is, s exit radii behind the exit (1 = like the exit) */
  N.wide = function (ratio, s, air) {
    var lr = Math.log(ratio), w = 1 + 0.03 * s * air;
    if (lr > 0) return w + (0.5 * lr + 0.022 * lr * lr) * (1 - Math.exp(-s / 2.2));
    return w - 0.34 * Math.min(1, -lr) * (1 - Math.cos(2 * Math.PI * s / 2.7)) / 2 * Math.exp(-s / 7);
  };

  /* Paints the gas. o: { k (pixels in a throat radius), sh, fl, pc, pa (pascal), t (seconds), end, half (how far the picture goes behind the throat and to each side, in pixels),
     plume (false: only what is inside), tail (the plume fades away within so many pixels), glow (0 to 1: how much of the fire there is), hot (the heat of the chamber, 1 = 3,600 kelvin), cool (true: behind the exit the gas keeps the colour it had there) }. The gas flows to the right of the point 0, 0. */
  N.gas = function (ctx, o) {
    if (!noise) makeNoise();
    var k = o.k, sh = o.sh, fl = o.fl, t = o.t || 0, s0 = o.from != null ? o.from : -sh.lc * k, s1 = o.plume === false ? sh.L * k + 1 : o.end, half = o.half, q = (s1 - s0) * half * 2 > 90000 ? 0.5 : 0.75;
    var W = Math.max(2, Math.ceil((s1 - s0) * q)), Q = Math.max(2, Math.ceil(half * 2 * q)), ratio = fl.pe * o.pc / Math.max(o.pa, 0.5), st = o.plume === false ? 'even' : N.state(ratio), air = K.clamp(o.pa / H.P0, 0, 1), thick = Math.pow(air, 0.4);
    if (buf.width !== W || buf.height !== Q) { buf.width = W; buf.height = Q; pix = null; }
    var bx = buf.getContext('2d'); if (!pix) pix = bx.createImageData(W, Q);
    var d = pix.data, xs = st === 'free' ? Math.max(0.4, Math.min(sh.L * 0.94, fl.where(0.38 * o.pa / o.pc))) : sh.L, J0 = sh.r(xs) * k * (st === 'free' ? 1.06 : 1), rr = st === 'free' ? 0.62 : ratio, lr = Math.log(rr);
    var amp = K.clamp(Math.abs(lr) * 1.5, 0, 1) * sm(thick / 0.45) * (lr > 0 ? 0.6 : 1), cell = 2.7 + (lr > 0 ? 0.9 * lr : 0), first = cell * 0.5 * (lr < 0 ? 0.62 + 0.38 * rr : 1), heat = function (T) { return (T * (o.hot || 1) - 0.12) / 0.79; }, he = heat(fl.at(xs, 'T'));
    var i, j, s, x, lut = [], c;
    for (i = 0; i < 256; i++) lut.push([0, 1, 2].map(function (z) { return THIN[i][z] + (FIRE[i][z] - THIN[i][z]) * (o.cool ? 1 : Math.min(1, thick * 1.25)); }));
    for (i = 0; i < W; i++) {
      s = s0 + (i + 0.5) / q; x = s / k;
      var inner = x <= sh.L, f = st === 'free' && x > xs ? (x - xs) / Math.max(0.5, sh.L - xs) : 0, sx = Math.max(0, (s - xs * k) / J0), J, sway = 0, h0, dens = 1, soft, fade = 1, dz = 0, kk = 0, dd = 0, g = 0, tail = 0, next = 0, shock = 0, wob = 0, pic = inner && f === 0 ? FIRE : lut;
      if (inner && f === 0) { J = sh.r(x) * k + 0.8; h0 = heat(fl.at(x, 'T')); soft = 0.02; if (x < -sh.lc + 0.9) h0 -= 0.34 * (1 - (x + sh.lc) / 0.9); }
      else {
        var w = N.wide(rr, sx, air); J = J0 * w; dens = Math.pow(w, -0.8); fade = Math.exp(-sx / (st === 'free' ? 6 : 9)); soft = 0.09 + 0.03 * sx * air + 0.55 * (1 - thick); wob = (0.22 * Math.sqrt(sx) + (st === 'free' ? 0.35 : 0)) * thick;
        if (st === 'free') sway = J0 * (0.20 * Math.sin(t * 6.1) + 0.12 * Math.sin(t * 9.7 + 1.3)) * Math.min(1, sx / 3);
        h0 = o.cool ? he + 0.17 * sm(sx / 1.3) : he + (0.56 - he) * 0.65 * thick + 0.24 * (1 - thick); dz = (sx - first) / cell; kk = Math.max(0, Math.floor(dz)); dd = dz - kk; g = amp * Math.exp(-kk / 2.4);
        tail = dd < 0 ? Math.exp(-dd * dd / 0.004) : Math.exp(-dd / 0.2); next = dd > 0.6 ? Math.exp(-(1 - dd) * (1 - dd) / 0.004) * 0.66 : 0; shock = sx < first ? 1 - sx / first : 1 - Math.abs(1 - 2 * dd);
      }
      var a1 = Math.floor(s * 0.8 - t * 230) & 127, a2 = Math.floor(s * 2.1 - t * 420) & 127, a3 = Math.floor(s * 0.9 - t * 190) & 127, shown = (o.glow == null ? 1 : o.glow) * (o.tail && s > sh.L * k ? 1 - sm((s - sh.L * k) / o.tail) : 1), bl = inner && f === 0 ? 0 : 1 - sm(sx / 0.7);
      for (j = 0; j < Q; j++) {
        var y = (j + 0.5) / q - half - sway, u = Math.abs(y) / J, p = (j * W + i) * 4;
        if (u > 1 + soft + wob) { d[p + 3] = 0; continue; }
        var yi = Math.floor(y * (3 - 2 * thick) + 640), n = noise[((yi & 127) * NO) + a1] * 0.65 + noise[(((yi * 2) & 127) * NO) + a2] * 0.35, h, al;
        if (inner && f === 0) { h = h0 + 0.16 * (n - 0.5) - 0.14 * u * u * u * u; al = u > 1 ? 0 : K.clamp(0.42 + 0.85 * h, 0, 1); }
        else {
          var wv = waves[((yi & 127) * NO) + a3] - 0.5, uu = u * (1 + wob * wv * 2.4), us = u * (1 + wob * wv * 0.8), body = uu < 1 - soft ? 1 : 1 - sm((uu - 1 + soft) / (2 * soft)), core = Math.exp(-uu * uu * 2.2);
          var dia = g * (tail * Math.exp(-uu * uu / Math.pow(0.36 * (1 - 0.5 * Math.max(0, dd)), 2)) + next * Math.exp(-uu * uu / 0.1)), line = g * 0.34 * body * Math.exp(-Math.pow((us - shock * 0.92) / 0.075, 2));
          h = h0 + (core - 0.45) * 0.28 + (n - 0.5) * 0.3 * thick + dia * 0.8 + line * 0.55; al = Math.min(1, body * (0.34 + 0.72 * core) * dens * (0.35 + 0.65 * fade) * (0.9 + 0.2 * thick) * (0.78 + 0.44 * n) + dia * 0.8 + line * 0.35);
          if (bl > 0) { h += (he + 0.16 * (n - 0.5) - h) * bl; al += (body * Math.min(1, 0.42 + 0.85 * he) - al) * bl; }
        }
        var ci = h <= 0 ? 0 : h >= 1.25 ? 255 : Math.floor(h * 204); c = pic[ci];
        if (bl > 0) { var c2 = FIRE[ci]; d[p] = c[0] + (c2[0] - c[0]) * bl; d[p + 1] = c[1] + (c2[1] - c[1]) * bl; d[p + 2] = c[2] + (c2[2] - c[2]) * bl; } else { d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; }
        d[p + 3] = al * shown * 255;
      }
    }
    bx.putImageData(pix, 0, 0); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(buf, s0, -half, W / q, Q / q); ctx.restore();
    return { state: st, ratio: ratio, xs: xs };
  };

  /* ---- an engine that was cut along its axis: the back of the chamber and of the bell, the gas, and the cut walls ----
     o: as in N.gas, and x, y (the middle of the throat on the canvas), down (true: the gas flows down, else to the right), wall (pixels), feed (length of the pipes before it, pixels), pipes (1: one pipe, for a gas that comes alone) */
  N.cut = function (ctx, o) {
    var sh = o.sh, k = o.k, th = o.wall || K.clamp(k * 0.32, 4, 8), top = [], out = [], n = 90, i, x, res;
    for (i = 0; i <= n; i++) {
      x = -sh.lc + (sh.L + sh.lc) * i / n; var r = sh.r(x) * k, r2 = sh.r(x + 0.02) * k, sl = Math.atan2(r2 - r, 0.02 * k), w = th * (x < 0 ? 1 : 1 - 0.4 * x / sh.L);
      top.push([x * k, r]); out.push([x * k - Math.sin(sl) * w, r + Math.cos(sl) * w]);
    }
    function path(pts, side, on) { pts.forEach(function (p, j) { if (j || on) ctx.lineTo(p[0], p[1] * side); else ctx.moveTo(p[0], p[1] * side); }); }
    ctx.save(); ctx.translate(o.x, o.y); if (o.down) ctx.rotate(Math.PI / 2);
    /* the inner side of the wall behind the gas */
    var re = sh.re * k, g = ctx.createLinearGradient(0, -re, 0, re); g.addColorStop(0, '#0B0E13'); g.addColorStop(0.3, '#2B323D'); g.addColorStop(0.62, '#4A5462'); g.addColorStop(0.85, '#262C36'); g.addColorStop(1, '#0B0E13');
    ctx.fillStyle = g; ctx.beginPath(); path(top, 1); path(top.slice().reverse(), -1, true); ctx.closePath(); ctx.fill();
    res = N.gas(ctx, o);
    /* pipes and the plate of the injector */
    var x0 = -sh.lc * k, rc = sh.rc * k + th, pl = Math.max(5, th * 1.25), fd = o.feed || 0;
    if (fd > 0) (o.pipes === 1 ? [[0, '#7C93AE', '#DCEBFA']] : [[-0.52, '#B9864F', '#F0C68C'], [0.52, '#7C93AE', '#DCEBFA']]).forEach(function (p) {
      var y = p[0] * rc, b = Math.max(4, rc * 0.24), q = ctx.createLinearGradient(0, y - b, 0, y + b); q.addColorStop(0, '#20252D'); q.addColorStop(0.35, p[2]); q.addColorStop(0.6, p[1]); q.addColorStop(1, '#1A1E25'); ctx.fillStyle = q; ctx.fillRect(x0 - pl - fd, y - b, fd + 1, 2 * b);
      ctx.fillStyle = '#8D98A8'; ctx.fillRect(x0 - pl - 4, y - b - 2, 4, 2 * b + 4);
    });
    [1, -1].forEach(function (side) {
      ctx.beginPath(); path(top, side); path(out.slice().reverse(), side, true); ctx.closePath(); ctx.fillStyle = '#AEB8C6'; ctx.fill(); ctx.strokeStyle = '#4C5665'; ctx.lineWidth = 0.8; ctx.stroke();
      ctx.beginPath(); path(top, side); ctx.strokeStyle = '#C98A55'; ctx.lineWidth = Math.max(1.4, th * 0.3); ctx.stroke();
      for (i = 1; i <= 3; i++) { x = sh.L * (0.22 + 0.36 * (i - 1)); var a = Math.round((x + sh.lc) / (sh.L + sh.lc) * n), z = out[a]; if (sh.L * k > 34) { ctx.fillStyle = '#8D98A8'; ctx.fillRect(z[0] - 1.6, side > 0 ? z[1] - 0.5 : -z[1] - 2.5, 3.2, 3); } }
    });
    ctx.fillStyle = '#8D98A8'; ctx.fillRect(x0 - pl, -rc, pl, 2 * rc); ctx.strokeStyle = '#4C5665'; ctx.strokeRect(x0 - pl, -rc, pl, 2 * rc);
    ctx.fillStyle = '#3A424E'; for (i = -3; i <= 3; i++) ctx.fillRect(x0 - pl * 0.62, i * rc / 4.4 - 0.7, pl * 0.62, 1.4);
    ctx.restore();
    return res;
  };

  /* A wall of steel that was cut through, as a polygon. */
  N.wall = function (ctx, pts, C) {
    ctx.save(); ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = C || '#AEB8C6'; ctx.fill(); ctx.strokeStyle = '#4C5665'; ctx.lineWidth = 0.8; ctx.stroke(); ctx.restore();
  };
  /* Balls of the atoms, painted once: [colour, radius beside an atom of oxygen] */
  var ATOM = { O: ['#E4523F', 1], C: ['#59636F', 1.08], N: ['#4C7DF0', 1.02], H: ['#EDF2F8', 0.66], x: ['#9FB2CC', 1], hot: ['#FFD98A', 1] }, balls = {};
  function ball(a) {
    if (balls[a]) return balls[a];
    var c = document.createElement('canvas'), x, g; c.width = c.height = 48; x = c.getContext('2d'); g = x.createRadialGradient(16, 14, 1, 24, 24, 23); g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.32, ATOM[a][0]); g.addColorStop(0.74, ATOM[a][0]); g.addColorStop(1, '#10161F');
    x.fillStyle = g; x.beginPath(); x.arc(24, 24, 23, 0, 7); x.fill(); return (balls[a] = c);
  }
  N.atom = function (ctx, a, x, y, r) { r *= ATOM[a][1]; ctx.drawImage(ball(a), x - r, y - r, 2 * r, 2 * r); };
  /* A molecule: kind, its middle, the radius of an atom of oxygen, how far it has turned */
  var MOLS = { h2o: [['O', 0, 0], ['H', 0.95, 52], ['H', 0.95, -52]], co2: [['O', 1.18, 0], ['O', 1.18, 180], ['C', 0, 0]], co: [['C', 0.58, 180], ['O', 0.58, 0]], n2: [['N', 0.56, 180], ['N', 0.56, 0]], h2: [['H', 0.38, 180], ['H', 0.38, 0]], nh3: [['N', 0, 0], ['H', 0.98, 0], ['H', 0.98, 120], ['H', 0.98, 240]], x: [['x', 0, 0]] };
  N.molWide = { h2o: 2.7, co2: 4.4, co: 3.2, n2: 3.2, h2: 2.1, nh3: 3.2, x: 2 };      // how wide each one is, in radii of an atom of oxygen
  N.molecule = function (ctx, kind, x, y, r, turn) { MOLS[kind].forEach(function (a) { var q = a[2] * D + turn; N.atom(ctx, a[0], x + Math.cos(q) * a[1] * r, y + Math.sin(q) * a[1] * r, r); }); };

  /* ---- the sky at a height (km): a real sky above hills, that sinks and darkens, and from about 25 km the edge of the Earth under black space ---- */
  var air = document.createElement('canvas');
  N.sky = function (ctx, r, hk, api, seen) {      // seen: how much of the photograph of the edge stands above the foot of the picture (its edge is at 0.62 of it)
    var up = sm((hk - 8) / 20), ph = Math.max(r.h * 0.9, r.w / 2.2), z = 1.5;
    if (up > 0) {       // the photograph begins with the same black
      ctx.fillStyle = '#000102'; ctx.fillRect(r.x, r.y, r.w, r.h); R.pic(ctx, 'cart-edge', { x: r.x + r.w / 2 - ph * 1.15, y: r.y + r.h - ph * (seen || 0.72), w: ph * 1700 / 707, h: ph }, api);
    }
    if (up <= 0) return low(ctx, r, hk, api);
    if (up >= 1) return;
    air.width = Math.ceil(r.w * z); air.height = Math.ceil(r.h * z); var c = air.getContext('2d'); c.scale(z, z); low(c, { x: 0, y: 0, w: r.w, h: r.h }, hk, api);
    ctx.save(); ctx.globalAlpha = 1 - up; ctx.drawImage(air, r.x, r.y, air.width / z, air.height / z); ctx.restore();
  };
  /* The same for a sky that stays: painted once for its size, then only copied. Below 8 km. */
  var kept = {};
  N.stay = function (ctx, r, hk, api) {
    var z = ctx.getTransform().a, im = S.shot('sky-low', function () { api.redraw(); }), key = [r.w, r.h, hk, z].join(); if (!im) return low(ctx, r, hk, api);
    if (kept.key !== key) { var c = document.createElement('canvas'), q; c.width = Math.ceil(r.w * z); c.height = Math.ceil(r.h * z); q = c.getContext('2d'); q.scale(z, z); low(q, { x: 0, y: 0, w: r.w, h: r.h }, hk, api); kept = { key: key, c: c }; }
    ctx.drawImage(kept.c, r.x, r.y, kept.c.width / z, kept.c.height / z);
  };
  function low(ctx, r, hk, api) {
    var dark = 1 - Math.exp(-hk / 11), ph = Math.max(r.h * 1.7, r.w * 851 / 760), g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h); g.addColorStop(0, '#8DB6E8'); g.addColorStop(1, '#D3E3F4'); ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h);
    R.pic(ctx, 'sky-low', { x: r.x + r.w / 2 - ph * 760 / 851 * 0.5, y: r.y + r.h * (0.82 + 0.055 * Math.min(hk, 8)) - ph * 0.77, w: ph * 760 / 851, h: ph }, api);
    /* the higher, the less air above: the blue turns deep */
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h); g.addColorStop(0, mix([255, 255, 255], [10, 34, 96], dark)); g.addColorStop(1, mix([255, 255, 255], [52, 108, 196], dark)); ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h); ctx.restore();
  }
  function mix(a, b, u) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * u); }).join(',') + ')'; }
  /* A soft shade along the upper or lower edge of a picture, for the words that stand there. */
  N.shade = function (ctx, r, h, low) {
    var y = low ? r.y + r.h - h : r.y, g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(low ? 1 : 0, 'rgba(0,0,0,0.62)'); g.addColorStop(low ? 0 : 1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(r.x, y, r.w, h);
  };
})();
