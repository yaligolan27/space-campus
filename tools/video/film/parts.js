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
})();
