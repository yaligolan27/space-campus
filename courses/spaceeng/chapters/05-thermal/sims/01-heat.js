/* Heat, for the simulations of chapter 5 (temperature control). Everything hangs on window.Heat: the color of a temperature, waves of
   heat, a thermometer, the heat balance of "our satellite", the Sun on its sides along the orbit, and the real heat of the Earth as
   measured from space (NASA CERES, March 2018). Needs sims/00-scene.js, sims/00-tools.js and the course kit. Registers no simulation. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, H = window.Heat = {}, D = L.D, SB = 5.670374e-8;
  H.SB = SB; H.SUN = 1361;
  /* watts that a square meter sends out at t degrees C, and the temperature that sends out w watts */
  H.w = function (t, eps) { return (eps == null ? 1 : eps) * SB * Math.pow(Math.max(0, t + 273.15), 4); };
  H.t = function (w, eps) { return Math.pow(Math.max(0, w) / ((eps == null ? 1 : eps) * SB), 0.25) - 273.15; };
  /* degrees on a drawing (the sign stays on the left of the number) and in a sentence */
  H.deg = function (t, d) { var v = K.fmt(Math.abs(t), d || 0); return '\u2066' + (t < 0 && +v.replace(/,/g, '') > 0 ? '\u2212' : '') + v + '°\u2069'; };
  H.say = function (t, d) { var v = K.fmt(Math.abs(t), d || 0); return (t < 0 && +v.replace(/,/g, '') > 0 ? 'מינוס ' : '') + v + ' מעלות'; };

  /* ---- the color of a temperature: blue is cold, green is a pleasant room, red is hot ---- */
  var ST = [[-270, 30, 40, 104], [-160, 44, 74, 176], [-70, 66, 126, 226], [-15, 104, 186, 238], [18, 150, 222, 190], [38, 255, 214, 110], [75, 255, 152, 66], [130, 236, 74, 58], [260, 206, 40, 98], [700, 255, 104, 150]];
  function rgb(t) {
    var i = 1; if (t <= ST[0][0]) return ST[0].slice(1); while (i < ST.length - 1 && t > ST[i][0]) i++;
    var a = ST[i - 1], b = ST[i], u = K.clamp((t - a[0]) / (b[0] - a[0]), 0, 1); return [1, 2, 3].map(function (k) { return Math.round(a[k] + (b[k] - a[k]) * u); });
  }
  H.rgb = rgb;
  H.col = function (t) { return '#' + rgb(t).map(function (v) { return (v < 16 ? '0' : '') + v.toString(16); }).join(''); };
  H.css = function (t, a) { return 'rgba(' + rgb(t).join(',') + ',' + (a == null ? 1 : a) + ')'; };
  /* the ruler of the colors, cold on the left */
  H.ruler = function (ctx, x, y, w, lo, hi, marks, C) {
    var g = ctx.createLinearGradient(x, 0, x + w, 0), k; for (k = 0; k <= 16; k++) g.addColorStop(k / 16, H.col(lo + (hi - lo) * k / 16));
    L.round(ctx, x, y, w, 8, 4, g); marks.forEach(function (m) { var X = x + w * (m - lo) / (hi - lo); K.line(ctx, X, y + 8, X, y + 12, C.muted, 1); K.text(ctx, H.deg(m), X, y + 21, C.muted, K.NUMS); });
  };

  /* ---- a wave of heat: a wavy arrow. ph moves it along, o.amp and o.len are its height and its length ---- */
  H.ray = function (ctx, x0, y0, x1, y1, color, w, ph, o) {
    o = o || {}; var dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); if (l < 8) return; var ux = dx / l, uy = dy / l, A = o.amp == null ? 4 : o.amp, W = o.len || 16, tip = o.tip === 0 ? 0 : 7 + (w || 2), n = Math.max(6, Math.round((l - tip) / 2.5)), k;
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    for (k = 0; k <= n; k++) { var s = (l - tip) * k / n, e = Math.min(1, s / 10, (l - tip - s) / 6 + 0.02), a = A * e * Math.sin((s / W - (ph || 0)) * 2 * Math.PI), X = x0 + ux * s - uy * a, Y = y0 + uy * s + ux * a; if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
    ctx.stroke(); if (tip) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - ux * tip - uy * tip * 0.55, y1 - uy * tip + ux * tip * 0.55); ctx.lineTo(x1 - ux * tip + uy * tip * 0.55, y1 - uy * tip - ux * tip * 0.55); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  };
  /* the same in the scene, from the point a to the point b */
  H.ray3 = function (ctx, cam, a, b, color, w, ph, o) { var p = cam.at(a), q = cam.at(b); if (p && q) H.ray(ctx, p[0], p[1], q[0], q[1], color, w, ph, o); return q; };

  /* A thermometer that stands at x, from y down h pixels. o: { lo, hi, band: [from, to] allowed, name, limit } */
  H.thermo = function (ctx, x, y, h, t, o, C) {
    var lo = o.lo, hi = o.hi, Y = function (v) { return y + h * (1 - K.clamp((v - lo) / (hi - lo), 0, 1)); }, w = o.w || 12, col = H.col(t);
    L.round(ctx, x - w / 2, y - 6, w, h + 12, w / 2, 'rgba(255,255,255,0.09)');
    if (o.band) { L.rect(ctx, x + w / 2 + 3, Y(o.band[1]), 4, Y(o.band[0]) - Y(o.band[1]), C.c); }
    (o.marks || []).forEach(function (m) { K.line(ctx, x + w / 2 + 2, Y(m), x + w / 2 + 8, Y(m), C.muted, 1); if (!o.quiet) K.text(ctx, H.deg(m), x + w / 2 + 13, Y(m), C.muted, K.NUMS, 'left'); });
    var ty = Y(t); L.round(ctx, x - w / 2 + 2, Math.min(ty, y + h - 2), w - 4, y + h + 4 - Math.min(ty, y + h - 2), (w - 4) / 2, col);
    ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y + h + 8, w * 0.85, 0, 7); ctx.fill(); ctx.restore();
    if (!o.bare) L.pill(ctx, H.deg(t), x - w / 2 - 8, ty, col, { align: 'right', font: K.LABEL });
    if (o.name) K.text(ctx, o.name, x, y + h + 32, C.text, K.SMALL, 'center', true);
  };

  /* ---- "our satellite" ---- */
  /* Its body: insulated by foil (6.1 m2, as good as an emissivity of 0.02) except for the radiator of A m2. Q = watts made inside.
     o: { eps, earth: W/m2 that the radiator takes in from the Earth, sun: W/m2 taken in from the Sun, leak } -> degrees C */
  H.body = function (Q, A, o) {
    o = o || {}; var e = o.eps || 0.8, k = o.leak == null ? 0.02 : o.leak, E = o.earth == null ? 50 : o.earth;
    return Math.pow((Q + (E + (o.sun || 0)) * A + k * 6.1 * SB * Math.pow(250, 4)) / (SB * (e * A + k * 6.1)), 0.25) - 273.15;
  };
  /* the watts that must be made inside to hold t degrees */
  H.need = function (t, A, o) { o = o || {}; var e = o.eps || 0.8, k = o.leak == null ? 0.02 : o.leak, E = o.earth == null ? 50 : o.earth, T4 = Math.pow(t + 273.15, 4); return SB * (e * A + k * 6.1) * T4 - (E + (o.sun || 0)) * A - k * 6.1 * SB * Math.pow(250, 4); };
  H.C = 360000;      /* 400 kg x 900: joules for one degree of the body */
  H.HOT = 200; H.COLD = 125; H.AREA = 0.6; H.BAND = [10, 30];
  /* the satellite painted by temperature: T = { body, rad, wing, foil, id: degrees } */
  H.sat = function (T, o) {
    o = o || {}; var wing = { wingL: 1, wingR: 1 }, skin = { 'fx+': 1, 'fx-': 1, 'fy+': 1, 'fy-': 1, 'fz+': 1, 'fz-': 1, frame: 1 };
    return S.sat(Object.assign({}, o, { heat: function (id) {
      var t = T[id]; if (t == null) t = wing[id] ? T.wing : id === 'rad' ? T.rad : skin[id] ? (T.foil == null ? T.body : T.foil) : T.body; if (t == null || id === 'plume') return null; if (o.open && skin[id]) return null; return H.col(t);
    } }));
  };

  /* ---- the Sun on the satellite, along the orbit ---- */
  /* p: degrees from the point of the orbit closest to the Sun; b: degrees between the Sun and the plane of the orbit (22.5 at 10:30).
     In the axes of the body: x flight, y wings, z down. lit: outside the shadow of the Earth. */
  H.RE = 6371; H.up = function (h) { return Math.sqrt(1 - Math.pow(H.RE / (H.RE + (h || 700)), 2)); };
  H.sunAt = function (p, b) { b = (b == null ? 22.5 : b) * D; p = p * D; var s = [-Math.cos(b) * Math.sin(p), Math.sin(b), -Math.cos(b) * Math.cos(p)]; return { s: s, lit: -s[2] > -H.up() }; };
  H.FACES = [['fz-', [0, 0, -1], 'למעלה, אל החלל'], ['fz+', [0, 0, 1], 'למטה, אל הארץ'], ['fx+', [1, 0, 0], 'קדימה'], ['fx-', [-1, 0, 0], 'אחורה'], ['fy+', [0, 1, 0], 'הצד שמול השמש'], ['fy-', [0, -1, 0], 'הצד שבצל']];
  H.onFace = function (n, p, b) { var q = H.sunAt(p, b); return q.lit ? Math.max(0, S.dot(n, q.s)) * H.SUN : 0; };
  H.mean = function (n, b) { var a = 0, k; for (k = 0; k < 180; k++) a += H.onFace(n, k * 2, b); return a / 180; };

  /* The orbit from the side, to scale, the Sun above: the Earth, its shadow, and the satellite (drawn large). p: its place, as in sunAt.
     o: { b: angle of the Sun, T: temperatures for H.sat (none = its own look), k: size of the model, sun: 0 = no words } -> camera */
  H.orbit = function (ctx, r, p, o, C) {
    o = o || {}; var b = (o.b == null ? 22.5 : o.b) * D, R = 1 + 700 / H.RE, cam = S.camera({ x: r.x, y: r.y, w: r.w, h: r.h, eye: [0, 9, 0], at: [0, 0, o.at || 0.05], up: [0, 0, -1], fov: o.fov || 18.5 }), sd = [0, Math.sin(b), -Math.cos(b)], P = function (a) { a *= D; return [R * Math.sin(a), 0, -R * Math.cos(a)]; }, k, a = [], c = [], edge = 0;
    ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); S.stars(ctx, cam, { a: 0.6 });
    S.draw(ctx, { cam: cam, items: [S.earthBall([0, 0, 0], 1, S.mul(S.turn([1, 0, 0], 172), S.turn([0, 0, 1], o.lon == null ? 60 : o.lon)))], sun: sd, shadow: 0, amb: 0.04 });
    for (k = 0; k <= 180; k++) if (!H.sunAt(k, o.b).lit) { edge = k; break; }
    if (edge) { var e1 = cam.at(P(edge)), e2 = cam.at(P(360 - edge)), g = ctx.createLinearGradient(0, e1[1], 0, r.y + r.h); g.addColorStop(0, 'rgba(58,84,150,0.0)'); g.addColorStop(0.3, 'rgba(58,84,150,0.34)'); g.addColorStop(1, 'rgba(58,84,150,0)'); ctx.fillStyle = g; ctx.fillRect(e2[0], e1[1], e1[0] - e2[0], r.y + r.h - e1[1]); }
    for (k = 0; k <= 360; k += 3) { if (edge && k > edge && k < 360 - edge) c.push(P(k)); else a.push(k); }
    S.path(ctx, cam, a.filter(function (v) { return v <= (edge || 360); }).map(P), 'rgba(255,215,120,0.85)', 2); if (edge) { S.path(ctx, cam, a.filter(function (v) { return v >= 360 - edge; }).map(P), 'rgba(255,215,120,0.85)', 2); S.path(ctx, cam, c, 'rgba(120,150,220,0.7)', 2); }
    for (k = -2; k <= 2; k++) { var X = r.x + r.w / 2 + k * r.w * 0.13; K.arrow(ctx, X, r.y + 4, X, r.y + (o.sun === 0 ? 14 : 24), 'rgba(255,211,107,0.9)', 2); }
    if (o.sat !== 0) S.draw(ctx, { cam: cam, items: S.move(o.T ? H.sat(o.T, { wing: o.wing }) : S.sat({ wing: o.wing || 0 }), P(p), S.turn([0, 1, 0], -p), o.k || 0.1), sun: H.sunAt(p, o.b).lit ? sd : [0, 1, 0], shadow: 0, shine: 0.3, amb: H.sunAt(p, o.b).lit ? 0.25 : 0.12 });
    ctx.restore(); cam.place = function (v) { return cam.at(P(v)); }; return cam;
  };

  /* ---- the real heat of the Earth ---- */
  /* campus/assets/ground/heat-march.webp, one point to a degree: red = watts that leave each square meter (x 0.6), green = the share of
     the sunlight that comes back (x 255). NASA CERES EBAF, March 2018. Until it arrives (or where pixels cannot be read) a plain model. */
  var px = null, tried = false;
  function load() {
    if (px || tried) return; var im = S.shot('heat-march', function () { load(); more.forEach(function (f) { f(); }); }); if (!im) return; tried = true;
    try { var c = document.createElement('canvas'); c.width = 360; c.height = 180; var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 360, 180); px = x.getImageData(0, 0, 360, 180).data; } catch (e) { px = null; }
  }
  var more = []; H.onMap = function (f) { more.push(f); load(); };
  function pick(lon, lat, ch) {
    var x = ((lon + 180) % 360 + 360) % 360 - 0.5, y = K.clamp(90 - lat - 0.5, 0, 179), x0 = Math.floor(x), y0 = Math.floor(y), u = x - x0, v = y - y0, y1 = Math.min(179, y0 + 1), a = (x0 + 360) % 360, b = (a + 1) % 360;
    function g(i, j) { return px[(j * 360 + i) * 4 + ch]; } return (g(a, y0) * (1 - u) + g(b, y0) * u) * (1 - v) + (g(a, y1) * (1 - u) + g(b, y1) * u) * v;
  }
  H.olr = function (lon, lat) { if (!px) { var c = Math.cos(lat * D); return 150 + 125 * c * c; } return pick(lon, lat, 0) / 0.6; };
  H.alb = function (lon, lat) { if (!px) { var s = Math.sin(lat * D); return 0.18 + 0.5 * s * s; } return pick(lon, lat, 1) / 255; };
  /* the Earth as a ball, painted point by point: shade(lon, lat, edge) -> [r, g, b] */
  H.ball = function () {
    var N = 230, c = document.createElement('canvas'), x, im, pre = null, last = null; c.width = c.height = N; x = c.getContext('2d'); im = x.createImageData(N, N);
    function plan(lat0) { var s = Math.sin(lat0 * D), q = Math.cos(lat0 * D), i, j, a = []; for (j = 0; j < N; j++) for (i = 0; i < N; i++) { var X = (i + 0.5) / N * 2 - 1, Y = 1 - (j + 0.5) / N * 2, r = X * X + Y * Y; if (r > 1) continue; var Z = Math.sqrt(1 - r); a.push([(j * N + i) * 4, Math.atan2(X, Z * q - Y * s) / D, Math.asin(K.clamp(Y * q + Z * s, -1, 1)) / D, Z, r]); } return a; }
    return function (ctx, cx, cy, R, lon0, lat0, shade) {
      lat0 = Math.round(lat0 * 2) / 2; if (last !== lat0) { pre = plan(lat0); last = lat0; } var d = im.data; d.fill(0);
      pre.forEach(function (p) { var k = shade(p[1] + lon0, p[2]), e = 0.55 + 0.45 * Math.min(1, p[3] * 2.2), o = p[0]; d[o] = k[0] * e; d[o + 1] = k[1] * e; d[o + 2] = k[2] * e; d[o + 3] = p[4] > 0.982 ? 255 * (1 - p[4]) / 0.018 : 255; });
      x.putImageData(im, 0, 0); ctx.save(); var g = ctx.createRadialGradient(cx, cy, R * 0.97, cx, cy, R * 1.12); g.addColorStop(0, 'rgba(120,180,255,0.30)'); g.addColorStop(1, 'rgba(120,180,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, 7); ctx.fill();
      ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, cx - R, cy - R, 2 * R, 2 * R); ctx.restore();
      /* where a point is drawn: [x, y, in front] ; k: its distance from the center in radii */
      return function (lon, lat, k) { k = k || 1; var a = (lon - lon0) * D, b = lat * D, s = Math.sin(lat0 * D), q = Math.cos(lat0 * D), X = Math.cos(b) * Math.sin(a), y0 = Math.sin(b), z0 = Math.cos(b) * Math.cos(a), Y = y0 * q - z0 * s, Z = y0 * s + z0 * q; return [cx + R * k * X, cy - R * k * Y, Z > 0 || k * Math.hypot(X, Y) > 1]; };
    };
  };
  /* the outline of the continents over such a ball */
  H.coast = function (ctx, at, color, w) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w || 1; ctx.lineJoin = 'round'; ctx.beginPath();
    (window.ApolloKitLand || []).forEach(function (g) { var on = false; for (var k = 0; k <= g.length; k += 2) { var i = k % g.length, q = at(g[i], g[i + 1]); if (!q[2]) { on = false; continue; } if (on) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); on = true; } });
    ctx.stroke(); ctx.restore();
  };
  /* the orbit over the ground: u degrees from the point where it crosses the equator going north, w = longitude of that point -> [lon, lat] */
  H.track = function (u, w) { var i = 98.2 * D, a = u * D; return [w + Math.atan2(Math.cos(i) * Math.sin(a), Math.cos(a)) / D - 24.7 * u / 360, Math.asin(Math.sin(i) * Math.sin(a)) / D]; };
})();
