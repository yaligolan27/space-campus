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
})();
