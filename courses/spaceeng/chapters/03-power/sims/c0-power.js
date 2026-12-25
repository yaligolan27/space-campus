/* Chapter 3 with real bodies: our satellite with wings of any size, used by the c* files of this chapter. Everything hangs on window.HN03.
   Needs 00-scene.js (window.Sat3), 00-tools.js (window.Lab) and 00-z-real.js (window.Real), which are symbolic links to chapters 4 and 1. */
(function () {
  'use strict';
  var H = window.HN03, S = window.Sat3, Y = [0, 1, 0], STEEL = '#9aa3b0';
  /* The two wings of our satellite for a given area of cells (m2, both together): how long and how wide each of them is. A wing that grows first
     gets longer, and then wider too, as real ones do. */
  H.wingSize = function (area) { var one = area / 2, r = Math.min(5.5, 1.56 * Math.pow(Math.max(one, 0.05), 0.45)), w = Math.sqrt(one / r); if (one <= 1.6) w = Math.min(0.8, Math.sqrt(one)); return { w: w, l: one / w, r: 0.72 + one / w }; };
  /* items of the satellite, with wings of this area. o: as in S.sat (wing: degrees about the line of the wings, 0 = the cells look away from the Earth) */
  H.sat = function (area, o) {
    o = o || {}; var it = S.sat(Object.assign({}, o, { hide: Object.assign({ wingL: 1, wingR: 1 }, o.hide) })), g = H.wingSize(area), q = S.turn(Y, o.wing || 0), n = Math.max(1, Math.round(g.l / g.w / 0.76)), len = g.l / n, cell = Math.max(0.078, g.w / 9), t = Math.max(0.018, g.w * 0.016);
    if (!(area > 0.02)) return it;
    [1, -1].forEach(function (s) {
      var id = s > 0 ? 'wingL' : 'wingR', arm = 0.022 * Math.max(1, g.w / 1.4);
      it.push({ id: id, m: 'rod', M: S.mat([0, s * 0.62, 0], S.turn([1, 0, 0], 90), [arm, arm, 0.24]), sz: [arm, arm, 0.24], c: STEEL, metal: 0.8, r: 0.35 });
      for (var k = 0; k < n; k++) {
        var c = [0, s * (0.74 + (k + 0.5) * len), 0], a = [g.w, len - 0.02 * g.w, t], b = [g.w * 0.975, len - 0.05 * g.w, 1];
        it.push({ id: id, m: 'box', M: S.mat(S.add(c, S.apply(q, [0, 0, t * 0.25])), q, a), sz: a, c: '#c9ccd2', r: 0.6, metal: 0.05 });
        it.push({ id: id, m: 'plate', M: S.mat(S.add(c, S.apply(q, [0, 0, -t * 0.36])), q, b), sz: b, k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [Math.max(3, Math.round(b[0] / cell)), Math.max(3, Math.round(b[1] / cell))] });
      }
    });
    return it;
  };

  /* A battery of round cells in glass tubes, so that one sees how full it is (the case of a real cell is closed).
     at: the middle of its floor, k: metres of the scene to one of its own, lev: 0 to 1, o: { n, m: cells across and in depth, count: how many of them there are, strip: colour of the strips,
     used, usedColor: a second part of the filling that stands on the first one } */
  H.CELL = 0.30; H.STEP = 0.068;                             // the height of a tube, and from one to the next
  H.cells = function (at, k, lev, color, o) {
    o = o || {}; var n = o.n || 4, m = o.m || 2, N = o.count || n * m, P = H.STEP, r = 0.0305, h = H.CELL, it = [], i, j;
    function put(mesh, p, sz, look) { sz = sz.map(function (v) { return v * k; }); it.push(Object.assign({ m: mesh, M: S.mat([at[0] + p[0] * k, at[1] + p[1] * k, at[2] + p[2] * k], null, sz), sz: sz }, look)); }
    put('box', [0, 0, -0.012], [n * P + 0.018, m * P + 0.018, 0.022], { c: '#2a303b', metal: 0.5, r: 0.45 });
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) if (i * m + j < N) {
      var x = (i - (n - 1) / 2) * P, y = (j - (m - 1) / 2) * P;
      put('rod', [x, y, h / 2], [r, r, h], { c: '#cfe3f5', a: 0.15, r: 0.12, metal: 0.1, noShadow: true });
      if (lev > 0.004) put('rod', [x, y, h * lev / 2], [r * 0.86, r * 0.86, h * lev], { c: color, e: color, ek: 0.12, r: 0.45 });
      if (o.used > 0.004) put('rod', [x, y, h * (lev + o.used / 2)], [r * 0.86, r * 0.86, h * o.used], { c: o.usedColor, e: o.usedColor, ek: 0.12, r: 0.45 });
      put('rod', [x, y, h + 0.006], [r, r, 0.012], { c: '#aab3bf', metal: 0.85, r: 0.3 }); put('rod', [x, y, h + 0.016], [r * 0.36, r * 0.36, 0.012], { c: '#d9dee6', metal: 0.85, r: 0.25 });
    }
    for (j = 0; j < m; j++) { var q = Math.ceil((N - j) / m); if (q > 0) put('box', [(q - n) / 2 * P, (j - (m - 1) / 2) * P, h + 0.024], [q * P - 0.02, 0.018, 0.006], { c: o.strip || '#c98a4b', metal: 0.9, r: 0.3 }); }
    return it;
  };
  /* A flat panel of cells: at = its middle, a and b = its two sides, q = its turn (without one it lies flat and its cells look up, along z), o: { cell: size of a cell, glow: 0 to 1, c and face: colours of the frame and of the cells } */
  H.flat = function (at, a, b, q, o) {
    o = o || {}; var t = Math.max(0.006, a * 0.02), cell = o.cell || a / 8, up = S.apply(q || [1, 0, 0, 0], [0, 0, 1]);
    return [{ m: 'box', M: S.mat(at, q, [a, b, t]), sz: [a, b, t], c: o.c || '#c9ccd2', r: 0.5, metal: 0.2 },
      { m: 'plate', M: S.mat(S.add(at, up, t * 0.6), q, [a * 0.975, b * 0.96, 1]), sz: [a * 0.975, b * 0.96, 1], k: 2, c: o.face || '#16315f', metal: 0.4, r: 0.34, rep: [Math.max(3, Math.round(a / cell)), Math.max(2, Math.round(b / cell * 0.7))], e: o.glow ? '#2f6fd0' : null, ek: 0.3 * (o.glow || 0) }];
  };
  /* The devices of our satellite, about 13 cm wide each: H.DEV.camera(p, k) gives the items of one that stands at p, k times that size. H.item makes one
     body of it, and H.dim gives the same bodies with their lights out. */
  H.item = function (p, m, o, sz, look) { return Object.assign({ m: m, M: S.mat(S.add(p, o), look.q, sz), sz: sz }, look); };
  H.DEV = {
    computer: function (p, k) {
      var it = [H.item(p, 'box', [0, 0, 0], [0.13 * k, 0.1 * k, 0.085 * k], { c: '#4a5568', metal: 0.45, r: 0.4 })], i;
      for (i = 0; i < 6; i++) it.push(H.item(p, 'box', [(i - 2.5) * 0.021 * k, 0, 0.054 * k], [0.007 * k, 0.096 * k, 0.024 * k], { c: '#8d97a6', metal: 0.7, r: 0.35 }));
      it.push(H.item(p, 'box', [0, -0.051 * k, 0], [0.104 * k, 0.002, 0.05 * k], { c: '#141a24', r: 0.6 }));
      for (i = 0; i < 4; i++) it.push(H.item(p, 'box', [(i - 1.5) * 0.022 * k, -0.053 * k, 0.008 * k], [0.012 * k, 0.002, 0.012 * k], { c: '#57d8a4', e: '#57d8a4', ek: 0.8 }));
      return it;
    },
    camera: function (p, k) {
      var d = S.unit([-0.62, -0.72, -0.18]), q = S.toZ(d), g = function (l) { return S.scale(d, l * k); };
      return [H.item(p, 'box', [0.03 * k, 0.03 * k, 0], [0.075 * k, 0.09 * k, 0.095 * k], { c: '#566072', metal: 0.45, r: 0.4 }), H.item(p, 'pipe', g(0.045), [0.047 * k, 0.047 * k, 0.09 * k], { q: q, c: '#1b1f27', r: 0.6, metal: 0.2 }),
        H.item(p, 'ring', g(0.09), [0.049 * k, 0.049 * k, 0.045 * k], { q: q, c: '#c3cad4', metal: 0.85, r: 0.25 }), H.item(p, 'rod', g(0.07), [0.043 * k, 0.043 * k, 0.004 * k], { q: q, k: 6 })];
    },
    radio: function (p, k) {
      var d = S.unit([-0.5, -0.72, 0.42]), q = S.toZ(d), g = function (l) { return S.scale(d, l * k); };
      return [H.item(p, 'box', [0.012 * k, 0.03 * k, -0.045 * k], [0.05 * k, 0.05 * k, 0.03 * k], { c: '#566072', metal: 0.45, r: 0.4 }), H.item(p, 'rod', [0.008 * k, 0.02 * k, -0.02 * k], [0.008 * k, 0.008 * k, 0.05 * k], { c: '#aab3bf', metal: 0.8, r: 0.3 }),
        H.item(p, 'dish', g(0.0), [0.068 * k, 0.068 * k, 0.068 * k], { q: q, c: '#eef1f5', r: 0.45, metal: 0.1 }), H.item(p, 'rod', g(0.035), [0.003 * k, 0.003 * k, 0.06 * k], { q: q, c: '#aab3bf', metal: 0.8, r: 0.3 }), H.item(p, 'rod', g(0.066), [0.009 * k, 0.009 * k, 0.014 * k], { q: q, c: '#1b1f27' })];
    },
    extra: function (p, k, color) {
      return [H.item(p, 'box', [0, 0, 0], [0.115 * k, 0.095 * k, 0.095 * k], { c: color, r: 0.45, metal: 0.1 }), H.item(p, 'rod', [-0.02 * k, -0.05 * k, 0.006 * k], [0.026 * k, 0.026 * k, 0.02 * k], { q: S.toZ([0, -1, 0]), c: '#20242c', r: 0.4, metal: 0.4 }),
        H.item(p, 'box', [0.034 * k, -0.049 * k, 0.018 * k], [0.016 * k, 0.004 * k, 0.016 * k], { c: '#fff2dd', e: '#fff2dd', ek: 0.8 })];
    }
  };
  H.DEV.receiver = function (p, k) {
    var it = [H.item(p, 'box', [0, 0, -0.03 * k], [0.09 * k, 0.07 * k, 0.045 * k], { c: '#566072', metal: 0.45, r: 0.4 }), H.item(p, 'rod', [0, 0, 0.025 * k], [0.0045 * k, 0.0045 * k, 0.07 * k], { c: '#aab3bf', metal: 0.8, r: 0.3 }),
      H.item(p, 'box', [0.026 * k, -0.036 * k, -0.03 * k], [0.011 * k, 0.002, 0.011 * k], { c: '#57d8a4', e: '#57d8a4', ek: 0.8 })], i;
    for (i = 0; i < 5; i++) it.push(H.item(p, 'ring', [0, 0, (0.006 + i * 0.013) * k], [0.021 * k, 0.021 * k, 0.03 * k], { q: S.turn([1, 0, 0], 9), c: '#d8a466', metal: 0.85, r: 0.3 }));
    return it;
  };
  /* the box that divides the electricity between the devices: round sockets in front, two copper bars above */
  H.DEV.power = function (p, k) {
    var it = [H.item(p, 'box', [0, 0, -0.012 * k], [0.12 * k, 0.085 * k, 0.082 * k], { c: '#566072', metal: 0.45, r: 0.4 })], i, q = S.toZ([0, -1, 0]);
    for (i = 0; i < 3; i++) it.push(H.item(p, 'rod', [(i - 1) * 0.034 * k, -0.047 * k, -0.026 * k], [0.0125 * k, 0.0125 * k, 0.014 * k], { q: q, c: '#c3cad4', metal: 0.85, r: 0.28 }), H.item(p, 'rod', [(i - 1) * 0.034 * k, -0.055 * k, -0.026 * k], [0.0075 * k, 0.0075 * k, 0.004 * k], { q: q, c: '#1b1f27', r: 0.6 }), H.item(p, 'box', [(i - 1) * 0.034 * k, -0.0435 * k, 0.008 * k], [0.011 * k, 0.002, 0.011 * k], { c: '#57d8a4', e: '#57d8a4', ek: 0.8 }));
    for (i = 0; i < 2; i++) it.push(H.item(p, 'box', [0, (i - 0.5) * 0.036 * k, 0.036 * k], [0.104 * k, 0.013 * k, 0.014 * k], { c: '#c98a4b', metal: 0.88, r: 0.3 }));
    return it;
  };
  /* a reaction wheel in its open case. The disc apart, because it turns: turn in degrees */
  H.DEV.AXIS = S.unit([-0.3, -0.78, 0.5]);
  H.DEV.wheel = function (p, k) {
    var q = S.toZ(H.DEV.AXIS);
    return [H.item(p, 'box', [0, 0.012 * k, -0.052 * k], [0.09 * k, 0.07 * k, 0.018 * k], { c: '#566072', metal: 0.45, r: 0.4 }), H.item(p, 'ring', [0, 0, 0.004 * k], [0.057 * k, 0.057 * k, 0.09 * k], { q: q, c: '#8d97a6', metal: 0.8, r: 0.3 })].concat(H.DEV.disc(p, k, 20));
  };
  H.DEV.disc = function (p, k, turn) { return [H.item(p, 'rod', [0, 0, 0.004 * k], [0.05 * k, 0.05 * k, 0.026 * k], { q: S.mul(S.toZ(H.DEV.AXIS), S.turn([0, 0, 1], turn)), k: 5, rep: [6, 1], c: '#cfd5de', metal: 0.75, r: 0.32 })]; };
  /* a film heater: a thin orange sheet with a copper line that runs back and forth */
  H.DEV.heater = function (p, k) {
    var q = S.turn([1, 0, 0], -14), it = [H.item(p, 'box', [0, 0, 0], [0.112 * k, 0.005 * k, 0.092 * k], { q: q, c: '#a8551c', r: 0.45, metal: 0.05 })], i, hot = { q: q, c: '#ffb070', e: '#ff7a2a', ek: 0.9, r: 0.5 };
    function put(x, z, a, b) { it.push(H.item(p, 'box', S.apply(q, [x * k, -0.004 * k, z * k]), [a * k, 0.004 * k, b * k], hot)); }
    for (i = 0; i < 6; i++) { put((i - 2.5) * 0.0165, 0, 0.0055, 0.066); if (i < 5) put((i - 2) * 0.0165, i % 2 ? 0.0305 : -0.0305, 0.022, 0.0055); }
    return it;
  };
  H.dim = function (items, k) {
    return items.map(function (o) {
      var n = parseInt(String(o.c || '#808080').slice(1, 7), 16), f = k == null ? 0.42 : k, v = [n >> 16, n >> 8 & 255, n & 255].map(function (x) { return Math.round(x * f); });
      return Object.assign({}, o, { e: null, ek: 0, k: o.k === 6 ? 0 : o.k, c: '#' + ((1 << 24) + (v[0] << 16) + (v[1] << 8) + v[2]).toString(16).slice(1) });
    });
  };
  /* A shape of my own: a closed profile of [radius, height] points (counter-clockwise, radius to the right) turned about z from a0 to a1 degrees, with its two cut faces */
  H.turned = function (name, pts, a0, a1, n) {
    S.shape(name, function () {
      var o = [], N = pts.length, k, j, R2D = Math.PI / 180; n = n || 24;
      function v(p, t, nn, u, w) { o.push(p[0] * Math.cos(t), p[0] * Math.sin(t), p[1], nn[0], nn[1], nn[2], u, w); }
      for (k = 0; k < N; k++) {
        var a = pts[k], b = pts[(k + 1) % N], dr = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dr, dz); if (l < 1e-6 || (a[0] < 1e-6 && b[0] < 1e-6)) continue;
        for (j = 0; j < n; j++) {
          var t0 = (a0 + (a1 - a0) * j / n) * R2D, t1 = (a0 + (a1 - a0) * (j + 1) / n) * R2D, n0 = [dz / l * Math.cos(t0), dz / l * Math.sin(t0), -dr / l], n1 = [dz / l * Math.cos(t1), dz / l * Math.sin(t1), -dr / l];
          v(a, t0, n0, 0, 0); v(a, t1, n1, 1, 0); v(b, t1, n1, 1, 1); v(a, t0, n0, 0, 0); v(b, t1, n1, 1, 1); v(b, t0, n0, 0, 1);
        }
      }
      [[a0, -1], [a1, 1]].forEach(function (e) { var t = e[0] * R2D, nn = [-Math.sin(t) * e[1], Math.cos(t) * e[1], 0]; for (k = 1; k < N - 1; k++) { v(pts[0], t, nn, 0, 0); v(pts[k], t, nn, 0, 0); v(pts[k + 1], t, nn, 0, 0); } });
      return o;
    });
  };
  /* Bodies that do not move are painted once: H.still(cv)(key, fn) lets fn(ctx) paint on a sheet of its own, and lays that sheet on the drawing until
     the key changes (what the picture depends on). Its size, the colours of the page and the photographs of the Earth are in the key by themselves. */
  H.still = function (cv, C) {
    var own = document.createElement('canvas'), last = null;
    return function (key, fn) {
      var c = cv.ctx.canvas, x; key = [c.width, c.height, cv.w, C.text, S.ready ? 1 : 0, key].join('|');
      if (key !== last) { last = key; own.width = c.width; own.height = c.height; own.sheet = cv.w; x = own.getContext('2d'); x.setTransform(cv.ctx.getTransform()); fn(x); }
      cv.ctx.save(); cv.ctx.setTransform(1, 0, 0, 1, 0, 0); cv.ctx.drawImage(own, 0, 0); cv.ctx.restore();
    };
  };
  /* The dark display of a device, with a word that shines on it, in the middle of (x, y). The page of a light lesson turns pale ink dark; laid as a picture, the
     display is a dark ground of its own there, and the word stays as it is */
  var FACE = document.createElement('canvas'); FACE.width = FACE.height = 1; FACE.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray([15, 21, 31, 255]), 1, 1), 0, 0); FACE.ground = 'map';
  H.display = function (ctx, x, y, w, h, s, color) {
    ctx.drawImage(FACE, x - w / 2, y - h / 2, w, h);
    ctx.save(); ctx.font = window.ApolloKit.SMALL; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl'; ctx.fillStyle = color; ctx.fillText(s, x, y + 0.5); ctx.restore();
  };
  /* A camera that looks from eye towards at and opens just as much as it takes to hold all the points pts in the rectangle q, with the share pad free around
     them. They stand in its middle, or on its lower side (low) */
  H.eye = function (q, eye, at, pts, pad, low, far) {
    var c = S.camera({ x: 0, y: 0, w: 2, h: 2, eye: eye, at: at, up: [0, 0, 1], fov: 90 }), x = [], y = []; pts.forEach(function (p) { var v = c.at(p); x.push(v[0] - 1); y.push(1 - v[1]); });
    var x0 = Math.min.apply(null, x), x1 = Math.max.apply(null, x), y0 = Math.min.apply(null, y), y1 = Math.max.apply(null, y), as = q.w / q.h, t = Math.max((y1 - y0) / 2, (x1 - x0) / 2 / as) * (1 + (pad == null ? 0.05 : pad));
    return S.camera({ x: q.x, y: q.y, w: q.w, h: q.h, eye: eye, at: at, up: [0, 0, 1], fov: 2 * Math.atan(as < 1 ? t * as : t) * 180 / Math.PI, shift: [-(x0 + x1) / 4 / t / as, low ? (y0 + t) / 2 / t : (y0 + y1) / 4 / t], far: far || 60 });
  };
  /* A scene that stands on the page, seen from far away and a little from above: p pixels to a metre, its point 0 at (cx, yf). With this camera
     a height z stands z * cos(H.LOOK) above the floor, and a round level is an ellipse sin(H.LOOK) as high as wide. */
  var EL = 13 * Math.PI / 180; H.CO = Math.cos(EL); H.SI = Math.sin(EL);
  H.stage = function (cv, cx, yf, p) {
    var A = Math.max(cx, cv.w - cx), v = (yf - cv.h / 2) / p / H.CO, far = 16;
    var c = S.camera({ x: cx - A, y: 0, w: 2 * A, h: cv.h, eye: [0, -far * H.CO, v + far * H.SI], at: [0, 0, v], up: [0, 0, 1], fov: 2 * Math.atan(cv.h / 2 / p / far) * 180 / Math.PI, fit: 2 * A / cv.h, far: 60 });
    c.X = function (x) { return (x - cx) / p; }; c.Z = function (y) { return (yf - y) / p / H.CO; }; return c;          // from a place on the page to a place in the scene
  };
})();
