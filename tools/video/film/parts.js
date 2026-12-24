/* Things that several films show: a space telescope, the real night Earth, our satellite with its thrusters. Everything hangs on window.Parts. */
(function () {
  'use strict';
  var P = window.Parts = {};

  /* Hitomi, the X-ray telescope: a long tube on a box, three panels on each side and a boom of six metres behind it (drawn from memory of its
     published drawings, not to scale). o.gone: seconds since it came apart; o.ghost: 0 to 1, a see-through picture of it */
  P.hitomi = function (o) {
    o = o || {}; var S = window.Sat3, G = { body: [], boom: [], left: [], right: [] }, k, b = o.gone || 0, all;
    function part(g, m, p, s, q, x) { G[g].push(Object.assign({ m: m, M: S.mat(p, q, s), sz: [1, 1, 1] }, x)); }
    var foil = { k: 1, c: '#d9dde3', metal: 0.85, r: 0.3, rep: [6, 5] }, steel = { c: '#aeb6c2', metal: 0.7, r: 0.4 };
    part('body', 'box', [0, 0, 0], [1.25, 1.25, 1.0], null, { k: 1, c: '#c99a3c', metal: 0.9, r: 0.28, rep: [2, 2] }); part('body', 'rod', [0, 0, 1.75], [0.56, 0.56, 2.5], null, foil); part('body', 'ring', [0, 0, 3.0], [0.56, 0.56, 0.6], null, steel);
    [[0.25, 0.25], [-0.25, 0.25], [0.25, -0.25], [-0.25, -0.25]].forEach(function (c) { part('body', 'rod', [c[0], c[1], 3.01], [0.19, 0.19, 0.03], null, { k: 6, c: '#0c1016' }); }); part('body', 'rod', [0, 0, 0.62], [0.68, 0.68, 0.3], null, { c: '#23262d', r: 0.6 });
    for (k = 0; k < 3; k++) { var a = S.turn([0, 0, 1], k * 120), p = S.apply(a, [0.3, 0, 0]); part('boom', 'rod', [p[0], p[1], -1.7], [0.022, 0.022, 2.4], null, steel); }
    for (k = 0; k < 7; k++) part('boom', 'ring', [0, 0, -0.65 - k * 0.35], [0.3, 0.3, 0.25], null, steel); part('boom', 'box', [0, 0, -3.02], [0.8, 0.8, 0.3], null, { c: '#eef1f5', r: 0.5 });
    [1, -1].forEach(function (s) { var g = s > 0 ? 'left' : 'right'; part(g, 'rod', [0, s * 0.78, 0], [0.03, 0.03, 0.4], S.turn([1, 0, 0], 90), steel);
      for (k = 0; k < 3; k++) { part(g, 'box', [0, s * (1.4 + k * 0.95), 0], [0.02, 0.9, 1.3], null, { c: '#c9ccd2', r: 0.6, metal: 0.05 }); part(g, 'plate', [0.012, s * (1.4 + k * 0.95), 0], [1.28, 0.88, 1], S.turn([0, 1, 0], 90), { k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [10, 6] }); } });
    if (b > 0) { G.left = S.move(G.left, [0.25 * b, 0.55 * b, 0.2 * b], S.turn([0.3, 0.2, 1], 34 * b)); G.right = S.move(G.right, [-0.2 * b, -0.5 * b, 0.12 * b], S.turn([0.2, 1, 0.4], -28 * b)); G.boom = S.move(G.boom, [0.12 * b, -0.1 * b, -0.6 * b], S.turn([1, 0.4, 0], 22 * b)); }
    all = G.body.concat(G.boom, G.left, G.right);
    if (o.ghost) all = all.map(function (i) { return Object.assign({}, i, { c: '#8fe3ff', a: 0.16 * o.ghost, k: 0, metal: 0, r: 0.6, noShadow: true }); }); return all;
  };

  /* a clip for the real Earth on a moonlit night, filmed from the space station (14 seconds), and how to show it: a part of the station that
     stands in the dark sky is covered. In a film: clips: { night: Parts.NIGHT } is not possible (footage.py reads the film alone), so copy the row */
  P.night = function (F, from, o) { F.clip('night', Object.assign({ from: from, speed: 0.42, y: 0.1, patch: [['#060304', [-0.02, 0.17], [0.14, 0.185], [0.32, 0.235], [0.32, 0.285], [0.14, 0.255], [-0.02, 0.245]]] }, o)); };

  /* a spinning wheel in its rings. q: the turn of the outer frame, which is fixed to the satellite; ax: the direction the wheel keeps; spin: degrees
     the wheel has turned. The rings between them stand where real ones must: each axis square to the next */
  P.gimbal = function (q, ax, spin) {
    var S = window.Sat3, a = S.unit(ax), u = S.apply(q, [1, 0, 0]), p = S.unit(S.cross(u, a)), out = [], steel = { c: '#b9c1cd', metal: 0.8, r: 0.32 }, gold = { c: '#d9a441', metal: 0.85, r: 0.3 };
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
    function rod(d, from, to, r, x) { part('rod', S.scale(d, (from + to) / 2), S.toZ(d), [r, r, to - from], x); }
    var w = S.mul(S.toZ(a), S.turn([0, 0, 1], spin || 0)); part('rod', [0, 0, 0], w, [0.6, 0.6, 0.16], { k: 5, rep: [12, 1], c: '#e2e7ee', metal: 0.7, r: 0.3 }); part('ring', [0, 0, 0], w, [0.6, 0.6, 1.5], steel); rod(a, -0.86, 0.86, 0.035, steel);
    part('ring', [0, 0, 0], S.toZ(S.cross(p, a)), 0.86, steel); rod(p, 0.86, 1.04, 0.035, steel); rod(p, -1.04, -0.86, 0.035, steel); part('ring', [0, 0, 0], S.toZ(S.cross(u, p)), 1.04, { c: '#8fa3bd', metal: 0.8, r: 0.32 }); rod(u, 1.04, 1.24, 0.04, gold); rod(u, -1.24, -1.04, 0.04, gold);
    var n = S.apply(q, [0, 0, 1]), v = S.apply(q, [0, 1, 0]); part('ring', [0, 0, 0], S.toZ(n), [1.24, 1.24, 1.6], gold); [[v, 1], [v, -1]].forEach(function (d) { part('box', S.scale(d[0], 1.36 * d[1]), q, [0.5, 0.2, 0.3], { k: 1, c: '#c99a3c', metal: 0.9, r: 0.28, rep: [2, 2] }); });
    return out;
  };

  /* the Kepler telescope: a tube along x with its mouth toward +x, a body wrapped in foil behind it, and four panels over its back that face the
     Sun (up, -z). Drawn after the published pictures, not to scale */
  P.kepler = function () {
    var S = window.Sat3, out = [], along = S.toZ([1, 0, 0]);
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
    part('rod', [0.35, 0, 0], along, [0.78, 0.78, 2.5], { c: '#c8a04a', k: 1, metal: 0.85, r: 0.3, rep: [6, 4] }); part('ring', [1.62, 0, 0], along, [0.78, 0.78, 1], { c: '#cfd6e0', metal: 0.8, r: 0.3 }); part('rod', [1.6, 0, 0], along, [0.7, 0.7, 0.03], { c: '#05070c', k: 6, r: 0.2 });
    part('rod', [-1.35, 0, 0], along, [1.0, 1.0, 0.9], { c: '#d9dde3', k: 1, metal: 0.9, r: 0.26, rep: [7, 3] }); part('rod', [-1.95, 0, 0], along, [0.5, 0.5, 0.3], { c: '#b5bcc8', metal: 0.7, r: 0.4 });
    [-67.5, -22.5, 22.5, 67.5].forEach(function (th) {
      var r = th * Math.PI / 180, n = [0, Math.sin(r), -Math.cos(r)], q = S.turn([1, 0, 0], 180 + th);
      part('box', S.scale(n, 0.95).map(function (v, i) { return v + (i ? 0 : 0.35); }), q, [2.7, 0.74, 0.04], { c: '#8d7a45', metal: 0.5, r: 0.5 }); part('plate', S.scale(n, 0.975).map(function (v, i) { return v + (i ? 0 : 0.35); }), q, [2.64, 0.7, 1], { k: 2, c: '#241a4a', metal: 0.5, r: 0.22, rep: [12, 3] });
    });
    return out;
  };

  /* LDEF, the cylinder of experiments that flew from 1984 to 1990: twelve sides, six trays on each. The long axis is z, the lower end toward +z.
     The colours of the trays are after the photographs, their order is free */
  P.ldef = function () {
    var S = window.Sat3, out = [], R = 1, H = 4.28, w = 2 * R * Math.tan(Math.PI / 12), h = H / 6, i, j, seed = 11;
    var C = ['#c9ced6', '#eef1f4', '#22262e', '#8b9098', '#b8732c', '#c9ced6', '#5f748f', '#d9dde3', '#30353f', '#a9afb8'];
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
    part('rod', [0, 0, 0], null, [R * 0.985, R * 0.985, H - 0.02], { c: '#9aa1ac', metal: 0.75, r: 0.42 });
    for (i = 0; i < 12; i++) for (j = 0; j < 6; j++) {
      var a = i * 30, r = a * Math.PI / 180, n = [Math.cos(r), Math.sin(r), 0], q = S.mul(S.turn([0, 0, 1], a), S.turn([0, 1, 0], 90)), z = (j - 2.5) * h, c = C[Math.floor(rnd() * C.length)];
      part('box', [n[0] * R, n[1] * R, z], q, [h * 0.97, w * 0.97, 0.03], { c: '#aeb5c0', metal: 0.7, r: 0.4 }); part('box', [n[0] * (R + 0.012), n[1] * (R + 0.012), z], q, [h * 0.84, w * 0.8, 0.03], { c: c, metal: 0.25, r: 0.45 });
    }
    [1, -1].forEach(function (s) { for (i = -1; i < 2; i++) for (j = -1; j < 2; j++) part('box', [i * 0.52, j * 0.52, s * (H / 2 + 0.005)], null, [0.45, 0.45, 0.03], { c: C[Math.floor(rnd() * C.length)], metal: 0.25, r: 0.45 }); });
    return out;
  };

  /* a rod of iron along x with a wire around it. on: 0 to 1, how much current flows */
  P.coil = function (on) {
    var S = window.Sat3, out = [], q = S.toZ([1, 0, 0]), k; on = on || 0;
    out.push({ m: 'rod', M: S.mat([0, 0, 0], q, [0.17, 0.17, 3.3]), sz: [1, 1, 1], c: '#aab2bf', metal: 0.8, r: 0.35 });
    for (k = -13; k <= 13; k++) out.push({ m: 'ring', M: S.mat([k * 0.096, 0, 0], q, [0.2, 0.2, 1.05]), sz: [1, 1, 1], c: S.mixHex('#9a5a2c', '#ffc65a', on), metal: 0.75 * (1 - 0.4 * on), r: 0.3 });
    return out;
  };
})();
