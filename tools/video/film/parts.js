/* Things that several films show: a space telescope, the real night Earth, our satellite with its thrusters. Everything hangs on window.Parts. */
(function () {
  'use strict';
  var P = window.Parts = {};

  /* Hitomi, the X-ray telescope: a long tube on a box, three panels on each side and a boom of six metres behind it (drawn from memory of its
     published drawings, not to scale). o.gone: seconds since it came apart; o.ghost: 0 to 1, a see-through picture of it; o.glass: 0 to 1, the walls of the box become glass
     and its four wheels show (o.spin: degrees they have turned, o.full: 0 to 1, how full they are); o.fire: 0 to 1, the thrusters */
  P.hitomi = function (o) {
    o = o || {}; var S = window.Sat3, G = { body: [], boom: [], left: [], right: [] }, k, b = o.gone || 0, all;
    function part(g, m, p, s, q, x) { G[g].push(Object.assign({ m: m, M: S.mat(p, q, s), sz: [1, 1, 1] }, x)); }
    var foil = { k: 1, c: '#d9dde3', metal: 0.85, r: 0.3, rep: [6, 5] }, steel = { c: '#aeb6c2', metal: 0.7, r: 0.4 };
    part('body', 'box', [0, 0, 0], [1.25, 1.25, 1.0], null, { k: 1, c: '#c99a3c', metal: 0.9, r: 0.28, rep: [2, 2] }); part('body', 'rod', [0, 0, 1.75], [0.56, 0.56, 2.5], null, foil); part('body', 'ring', [0, 0, 3.0], [0.56, 0.56, 0.6], null, steel);
    if (o.glass) { Object.assign(G.body[0], { k: 0, c: '#9cc8ff', a: 1 - 0.76 * o.glass, metal: 0.1, noShadow: true }); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (c) { var n = S.unit([c[0], c[1], 0.7]), w = S.mul(S.toZ(n), S.turn([0, 0, 1], o.spin || 0)), at = [c[0] * 0.31, c[1] * 0.31, -0.02];
      part('body', 'rod', at, [0.27, 0.27, 0.1], w, { k: 5, rep: [10, 1], c: S.mixHex('#e2e7ee', '#ff7a66', o.full || 0), metal: 0.6, r: 0.3 }); part('body', 'ring', at, [0.27, 0.27, 0.9], w, { c: S.mixHex('#b9c1cd', '#ff7a66', o.full || 0), metal: 0.8, r: 0.3 }); }); }
    if (o.fire) [1, -1].forEach(function (s) { var d = [s, 0, 0], at = [0.5 * s, 0.5 * s, 0.35]; part('body', 'cone', S.add(at, S.scale(d, 0.2)), [0.24, 0.24, 1.9 * o.fire], S.toZ(d), { k: 7, c: '#7fb6ff', a: 0.7 * o.fire, noShadow: true }); });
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

  /* a colour for a temperature in degrees: blue for cold, amber for a room, red for an oven */
  P.hot = function (v, al) { var S = window.Sat3, c = v < 20 ? S.mixHex('#6fb4ff', '#ffd98a', Math.max(0, Math.min(1, (v + 40) / 60))) : S.mixHex('#ffd98a', '#ff5a3c', Math.max(0, Math.min(1, (v - 20) / 80))); return 'rgba(' + c.map(function (q) { return Math.round(q * 255); }).join(',') + ',' + (al == null ? 1 : al) + ')'; };
  /* a thermometer: x, y is the top of its tube, h its height, v the temperature. o: lo, hi: its ends; ok: [from, to] the range that is allowed; al, s: how seen, size of the number (0 = none) */
  P.thermo = function (F, x, y, h, v, o) {
    o = Object.assign({ lo: -40, hi: 80, al: 1, s: 84 }, o); var c = F.x, w = 30, yy = function (t) { return y + h * (1 - F.clamp((t - o.lo) / (o.hi - o.lo))); }, col = P.hot(v); if (o.al <= 0) return; c.save(); c.globalAlpha *= o.al;
    if (o.ok) { c.fillStyle = 'rgba(127,240,207,.9)'; c.fillRect(x - w - 26, yy(o.ok[1]), 8, yy(o.ok[0]) - yy(o.ok[1])); o.ok.forEach(function (t) { F.text('\u2066' + (t < 0 ? '\u2212' : '') + Math.abs(t) + '°\u2069', x - w - 44, yy(t) + 16, { s: 44, w: 600, a: 'right', c: F.C.mint }); }); }
    c.beginPath(); c.arc(x, y, w, Math.PI, 0); c.lineTo(x + w, y + h); c.arc(x, y + h + 34, 58, -Math.PI / 3.1, Math.PI + Math.PI / 3.1); c.closePath(); c.fillStyle = 'rgba(255,255,255,.10)'; c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke();
    c.fillStyle = col; c.beginPath(); c.arc(x, y + h + 34, 42, 0, 7); c.fill(); c.fillRect(x - 12, yy(v), 24, y + h + 10 - yy(v)); c.beginPath(); c.arc(x, yy(v), 12, Math.PI, 0); c.fill();
    if (o.s) F.text('\u2066' + (v < -0.5 ? '\u2212' : '') + Math.abs(Math.round(v)) + '°\u2069', x + w + 30, yy(v) + o.s * 0.34, { s: o.s, w: 800, a: 'left', c: col }); c.restore();
  };
  /* a small film inside a round window: at [x, y, r] */
  P.reel = function (F, name, at, o) { var k = at[2] / 540; F.window(at, function () { F.x.save(); F.x.translate(at[0] - 960 * k, at[1] - 540 * k); F.x.scale(k, k); F.clip(name, o); F.x.restore(); }, o && o.w); };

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

  /* SOHO, the observatory that watches the Sun: an eight-sided box with an antenna behind it, the instruments in front of it (toward +x, where the Sun
     is) and two panels on each side. After NASA's published picture, not to scale. fire: 0 to 1, the two small
     thrusters that roll it */
  P.soho = function (fire) {
    var S = window.Sat3, out = [], along = S.toZ([1, 0, 0]), back = S.toZ([-1, 0, 0]), w = 2 * Math.tan(Math.PI / 8), k, grey = { c: '#a3abb8', metal: 0.55, r: 0.45 };
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
    for (k = 0; k < 8; k++) { var r = k * Math.PI / 4, n = [0, Math.cos(r), Math.sin(r)]; part('box', S.scale(n, 0.98), S.toZ(n), [0.95, w, 0.04], grey); }
    for (k = 0; k < 4; k++) [1, -1].forEach(function (s) { part('box', [s * (0.46 + k * 0.002), 0, 0], S.turn([1, 0, 0], k * 45), [0.03, w, 1.96], s > 0 ? { c: '#cfd6e2', metal: 0.4, r: 0.5 } : { k: 1, c: '#8a5a2a', metal: 0.75, r: 0.36, rep: [2, 4] }); });
    part('ring', [-0.56, 0, 0], along, [0.36, 0.36, 2.2], { c: '#d9a441', metal: 0.85, r: 0.3 }); part('dish', [-0.62, 0, 0], back, 0.34, { c: '#e6eaf0', metal: 0.3, r: 0.4 });
    part('box', [0.95, 0, 0], null, [0.95, 1.05, 1.05], { k: 1, c: '#9fb2d6', metal: 0.7, r: 0.34, rep: [3, 3] });
    [[0.72, 0.1, 0.16, 1.5, '#d9a441'], [-0.7, 0.2, 0.13, 1.3, '#dfe4ec'], [0.15, 0.72, 0.13, 1.35, '#d9a441'], [-0.2, -0.7, 0.15, 1.2, '#b9c4d6'], [0.45, -0.68, 0.08, 1.5, '#2b2f38']].forEach(function (q) { part('rod', [0.5 + q[3] / 2, q[0], q[1]], along, [q[2], q[2], q[3]], { k: q[4] === '#2b2f38' ? 0 : 1, c: q[4], metal: 0.8, r: 0.32, rep: [3, 4] }); part('rod', [0.505 + q[3], q[0], q[1]], along, [q[2] * 0.8, q[2] * 0.8, 0.02], { c: '#05070c', k: 6, r: 0.2 }); });
    [1, -1].forEach(function (s) { part('rod', [-0.1, s * 1.12, 0], S.toZ([0, 1, 0]), [0.04, 0.04, 0.35], grey);
      for (k = 0; k < 2; k++) { var y = s * (1.86 + k * 1.26); part('box', [-0.1, y, 0], null, [0.03, 1.2, 1.3], { c: '#b7a57c', metal: 0.15, r: 0.6 }); part('plate', [-0.08, y, 0], S.turn([0, 1, 0], 90), [1.26, 1.16, 1], { k: 2, c: '#16315f', metal: 0.55, r: 0.2, rep: [8, 7] }); } });
    [1, -1].forEach(function (s) { var d = S.unit([0, s, -s]), at = [-0.2, s * 0.74, s * 0.74]; part('bell', at, S.toZ(d), [0.07, 0.07, 0.16], { c: '#8d7f74', metal: 0.85, r: 0.35 }); if (fire) part('cone', S.add(at, S.scale(d, 0.14)), S.toZ(d), [0.26, 0.26, 1.7 * fire], { k: 7, c: '#7fb6ff', a: 0.7 * fire, noShadow: true }); });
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

  /* The Soviet Moon rover of 1973: a tub on eight wheels, a radiator on top of it, and over it a lid with solar cells on its inner side. After published
     pictures, not to scale. Up is -z and it drives toward +x. o.lid: 0 closed to 1 open; o.soil: 0 to 1, dust on the lid; o.dirty: 0 to 1, dust on the radiator; o.hot: 0 to 1 */
  P.lunokhod = function (o) {
    var S = window.Sat3, out = [], side = S.toZ([0, 1, 0]), front = S.toZ([1, 0, 0]), q = S.turn([0, 1, 0], 158 * (o.lid == null ? 1 : o.lid)), H = [-1.05, 0, -1.3], cloud = '#5b554f', k;
    function css(c) { return "#" + c.map(function (v) { return ("0" + Math.round(v * 255).toString(16)).slice(-2); }).join(""); }
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
    function onLid(x, z) { return S.add(H, S.apply(q, [x, 0, z])); }
    var body = css(S.mixHex('#c4cad4', '#ff8a5c', 0.75 * (o.hot || 0))), rad = css(S.mixHex('#e6eef7', cloud, o.dirty || 0));
    part('rod', [0, 0, -1.0], null, [1.05, 1.05, 0.52], { c: body, metal: 0.12, r: 0.5, e: body, ek: 0.4 * (o.hot || 0) }); part('rod', [0, 0, -0.62], null, [0.84, 0.84, 0.34], { c: '#8f96a3', metal: 0.5, r: 0.5 });
    part('rod', [0, 0, -1.275], null, [0.95, 0.95, 0.04], { c: o.hot ? css(S.mixHex('#5b554f', '#ff6a3c', o.hot)) : rad, metal: 0.25 * (1 - (o.dirty || 0)), r: 0.12 + 0.8 * (o.dirty || 0), e: o.hot ? '#ff6a3c' : '#a9cdf2', ek: o.hot ? 0.55 * o.hot : 0.3 * (1 - (o.dirty || 0)) });
    part('rod', onLid(1.05, -0.05), q, [1.07, 1.07, 0.07], { c: '#c7ccd4', metal: 0.5, r: 0.45 }); part('rod', onLid(1.05, 0.0), q, [0.98, 0.98, 0.012], { c: '#1b3a70', metal: 0.5, r: 0.24 });
    for (k = -3; k <= 3; k++) { var w = 1.9 * Math.sqrt(1 - k * k / 12.6); part('box', S.add(H, S.apply(q, [1.05 + k * 0.27, 0, 0.012])), q, [0.012, w, 0.006], { c: '#c9d6ea', metal: 0.4, r: 0.4 }); part('box', S.add(H, S.apply(q, [1.05, k * 0.27, 0.012])), q, [w, 0.012, 0.006], { c: '#c9d6ea', metal: 0.4, r: 0.4 }); }
    if (o.soil > 0.01) part('rod', onLid(1.42, 0.02), q, [0.59 * Math.sqrt(o.soil), 0.86 * Math.sqrt(o.soil), 0.02], { c: cloud, r: 1, metal: 0 });
    [-0.88, -0.3, 0.3, 0.88].forEach(function (x) { [1, -1].forEach(function (s) { part('pipe', [x, s * 1.02, -0.27], side, [0.27, 0.27, 0.2], { c: '#aab1bd', metal: 0.6, r: 0.4 }); part('rod', [x, s * 1.02, -0.27], side, [0.235, 0.235, 0.03], { c: '#3b424e', metal: 0.4, r: 0.6 }); part('rod', [x, s * 1.02, -0.27], side, [0.06, 0.06, 0.22], { c: '#d5dae2', metal: 0.6, r: 0.4 }); part('box', [x * 0.92, s * 0.82, -0.42], null, [0.06, 0.36, 0.06], { c: '#8f96a3', metal: 0.5, r: 0.5 }); }); });
    [0.24, -0.24].forEach(function (y) { part('rod', [1.08, y, -0.96], front, [0.11, 0.11, 0.24], { c: '#70798a', metal: 0.6, r: 0.4 }); part('rod', [1.2, y, -0.96], front, [0.085, 0.085, 0.02], { c: '#05070c', k: 6, r: 0.2 }); });
    part('rod', [0.86, 0.5, -1.62], null, [0.016, 0.016, 0.7], { c: '#c7ccd4', metal: 0.6, r: 0.4 }); part('bell', [0.86, 0.5, -1.95], S.toZ([0.2, 0, -1]), [0.1, 0.1, 0.34], { c: '#d9a441', metal: 0.8, r: 0.3 });
    return out;
  };

  /* ---- shapes that the kit does not have: a smooth skin through rows of points, and a flat plate with any convex outline ---- */
  function skin(R) {
    var o = [], n = R.length, m = R[0].length, i, j; function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function nor(i, j) { var a = sub(R[Math.min(n - 1, i + 1)][j], R[Math.max(0, i - 1)][j]), b = sub(R[i][Math.min(m - 1, j + 1)], R[i][Math.max(0, j - 1)]), c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(c[0], c[1], c[2]); return l > 1e-9 ? [c[0] / l, c[1] / l, c[2] / l] : [1, 0, 0]; }
    function put(i, j) { var p = R[i][j], q = nor(i, j); o.push(p[0], p[1], p[2], q[0], q[1], q[2], j / (m - 1), i / (n - 1)); }
    for (i = 0; i < n - 1; i++) for (j = 0; j < m - 1; j++) { put(i, j); put(i + 1, j); put(i + 1, j + 1); put(i, j); put(i + 1, j + 1); put(i, j + 1); } return o;
  }
  /* pts: the outline as [a, b]; at(a, b, c): where such a point is, c from -t/2 to t/2 */
  function slab(pts, t, at) {
    var o = [], k, n = pts.length; function tri(a, b, c) { var u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], q = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(q[0], q[1], q[2]) || 1; [a, b, c].forEach(function (p) { o.push(p[0], p[1], p[2], q[0] / l, q[1] / l, q[2] / l, 0, 0); }); }
    function P(i, c) { return at(pts[i % n][0], pts[i % n][1], c); }
    [-t / 2, t / 2].forEach(function (c) { for (k = 1; k < n - 1; k++) tri(P(0, c), P(k, c), P(k + 1, c)); }); for (k = 0; k < n; k++) { tri(P(k, -t / 2), P(k + 1, -t / 2), P(k + 1, t / 2)); tri(P(k, -t / 2), P(k + 1, t / 2), P(k, t / 2)); } return o;
  }

  /* The Space Shuttle in orbit, after NASA's drawings, one unit = 4 metres; the nose toward +x, up is -z. o.open: 0 to 1, the doors of the cargo bay, with the radiators
     on their inner side; o.glass: 0 to 1, the doors become see-through; o.heat: 0 to 1, how much the bay glows; o.rad: the color of the radiators; o.glow: 0 to 1, their own light */
  P.shuttle = function (o) {
    o = o || {}; var S = window.Sat3, D = Math.PI / 180, out = [], Q = 0.25, k;
    if (!P.shuttle.made) {
      P.shuttle.made = true;
      /* cross-sections from the nose to the tail: x, half the width, the height of the middle, and how far up and down from it */
      var ST = [[18.7, 0.03, -1.35, 0.03, 0.03], [18.5, 0.5, -1.35, 0.5, 0.46], [18, 0.95, -1.32, 0.95, 0.85], [17, 1.42, -1.18, 1.45, 1.25], [15.8, 1.82, -0.92, 1.85, 1.68], [14.6, 2.14, -0.6, 2.15, 2.08], [13.7, 2.36, -0.3, 2.6, 2.42], [13, 2.5, -0.1, 2.85, 2.65], [12.2, 2.6, 0, 2.9, 2.76], [10.8, 2.72, 0, 2.82, 2.8], [9.2, 2.75, 0, 2.75, 2.8]], AF = [[-9.1, 2.75, 0, 2.75, 2.8], [-10.4, 2.85, 0, 2.8, 2.8], [-13, 2.98, 0, 2.75, 2.78], [-15.4, 3.02, 0, 2.6, 2.7]], BAY = [ST[10], [0, 2.75, 0, 2.75, 2.8], AF[0]];
      var sec = function (a, f0, f1, n) { var r = [], i; for (i = 0; i <= n; i++) { var f = (f0 + (f1 - f0) * i / n) * D, c = Math.cos(f), s = Math.sin(f), e = s >= 0 ? 1 : 0.5; r.push([a[0], a[1] * Math.sign(c) * Math.pow(Math.abs(c), e), -(a[2] + (s >= 0 ? a[3] * s : -a[4] * Math.pow(-s, e)))]); } return r; };
      var body = function (st, f0, f1, n) { return function () { return skin(st.map(function (a) { return sec(a, f0, f1, n); })); }; };
      S.shape('sh-nose', body(ST, -30, 210, 60)); S.shape('sh-aft', body(AF, -30, 210, 60)); S.shape('sh-side', body(BAY, -30, 0, 14)); S.shape('sh-belly', body(ST.concat(BAY.slice(1), AF.slice(1)), 210, 330, 36));
      /* the windows lie on the skin itself: the same cross-sections, three hundredths outside it */
      var cut = function (x) { var i = 0; while (i < ST.length - 2 && ST[i + 1][0] > x) i++; var a = ST[i], b = ST[i + 1], u = (x - a[0]) / (b[0] - a[0]); return a.map(function (v, k) { return k ? v + (b[k] - v) * u + (k === 2 ? 0 : 0.03) : x; }); };
      var pane = function (x0, x1, f0, f1) { return skin([0, 1, 2, 3, 4].map(function (i) { return sec(cut(x0 + (x1 - x0) * i / 4), f0, f1, 6); })); };
      S.shape('sh-win', function () { return [].concat(pane(14.25, 13.5, 66, 86), pane(14.2, 13.45, 43, 63), pane(14.05, 13.35, 24, 40)); });
      S.shape('sh-ribs', function () { var o = []; [7.6, 5.4, 3.2, 1, -1.2, -3.4, -5.6, -7.8].forEach(function (x) { o = o.concat(skin([x, x - 0.16].map(function (q) { var r = [], i; for (i = 0; i <= 24; i++) { var f = (180 + 7.5 * i) * D; r.push([q, 2.47 * Math.cos(f), -2.47 * Math.sin(f)]); } return r; }))); }); return o; });
      S.shape('sh-bay', function () { return skin([9.1, 0, -9].map(function (x) { var r = [], i; for (i = 0; i <= 30; i++) { var f = (180 + 6 * i) * D; r.push([x, 2.52 * Math.cos(f), -2.52 * Math.sin(f)]); } return r; })); });
      var arc = function (R, f0, f1, x0, x1) { return function () { return skin([x0, (x0 + x1) / 2, x1].map(function (x) { var r = [], i; for (i = 0; i <= 18; i++) { var f = (f0 + (f1 - f0) * i / 18) * D; r.push([x, R * Math.cos(f) - 2.75, -R * Math.sin(f)]); } return r; })); }; };
      S.shape('sh-door', arc(2.75, 0, 90, 9.15, -9.05)); S.shape('sh-rad', arc(2.66, 7, 87, 8.9, -8.8));
      var flat = function (z) { return function (a, b, c) { return [a, b, z + c]; }; }, W1 = [[8.2, 2.5], [-2.2, 4.3], [-2.2, 2.5]], W2 = [[-2.2, 2.5], [-2.2, 4.3], [-10.4, 11.9], [-13.4, 11.9], [-14.9, 2.5]];
      S.shape('sh-w1', function () { return slab(W1, 0.34, flat(2.36)); }); S.shape('sh-w2', function () { return slab(W2, 0.34, flat(2.36)); }); S.shape('sh-u1', function () { return slab([[9, 2.5], [-2.2, 4.75], [-2.2, 2.5]], 0.16, flat(2.5)); }); S.shape('sh-u2', function () { return slab([[-2.2, 2.5], [-2.2, 4.75], [-10.3, 12.2], [-13.4, 12.2], [-14.9, 2.5]], 0.16, flat(2.5)); });
      S.shape('sh-tail', function () { return slab([[-9.8, 2.6], [-14.9, 10.2], [-17.9, 10.2], [-16.4, 2.6]], 0.34, function (a, b, c) { return [a, c, -b]; }); });
    }
    var white = { c: '#c6cad2', r: 0.85, metal: 0.02 }, black = { c: '#1b1e25', r: 0.7, metal: 0.05 }, I = [1, 0, 0, 0], h = o.heat || 0, warm = h ? S.mixHex('#b4bac4', '#ff7a3c', h) : '#b4bac4';
    function part(m, x, at, turn, size) { out.push(Object.assign({ m: m, M: S.mat(S.scale(at || [0, 0, 0], Q), turn || I, S.scale(size || [1, 1, 1], Q)), sz: [1, 1, 1] }, x)); }
    ['sh-nose', 'sh-aft'].forEach(function (m) { part(m, white); }); part('sh-belly', black); part('sh-bay', { c: warm, r: 0.85, e: '#ff7a3c', ek: 0.75 * h }); part('sh-ribs', { c: h ? S.mixHex('#8f96a2', '#ff9a4c', h) : '#8f96a2', r: 0.8, e: '#ff7a3c', ek: 0.5 * h }); part('sh-tail', white);
    part('rod', { c: '#d5d9df', r: 0.8 }, [9.15, 0, 0], S.turn([0, 1, 0], 90), [2.72, 2.72, 0.1]); part('rod', { c: '#d5d9df', r: 0.8 }, [-9.05, 0, 0], S.turn([0, 1, 0], 90), [2.72, 2.72, 0.1]);
    [1, -1].forEach(function (s) {
      var m = [1, s, 1], q = S.turn([1, 0, 0], s * 174 * (o.open || 0)), gl = o.glass > 0.12 ? o.glass : 0;
      part('sh-side', white, null, null, m); ['sh-w1', 'sh-w2'].forEach(function (n) { part(n, white, null, null, m); }); ['sh-u1', 'sh-u2'].forEach(function (n) { part(n, black, null, null, m); });
      part('box', { c: '#b9bec7', r: 0.6, metal: 0.3 }, [0, s * 2.64, 0.05], null, [18.2, 0.2, 0.26]);
      [['sh-door', gl ? { c: '#bcd9f5', r: 0.3, metal: 0.05, a: 1 - 0.8 * gl, noShadow: true } : white], ['sh-rad', gl ? { c: '#bcd9f5', r: 0.3, metal: 0.05, a: 1 - 0.92 * gl, noShadow: true } : { c: o.rad || '#cfd9e6', metal: 0.62, r: 0.26, k: 4, rep: [4, 8], e: o.rad || '#cfd9e6', ek: 0.6 * (o.glow || 0) }]].forEach(function (d) {
        /* the hinge is on the side of the ship: turn about it, then the other side is a mirror picture */
        var M = S.mat(S.scale([0, s * 2.75, 0], Q), q, [Q, s * Q, Q]); out.push(Object.assign({ m: d[0], M: M, sz: [1, 1, 1] }, d[1]));
      });
      part('ball', white, [-13.1, s * 1.75, -2.55], null, [3.5, 1.35, 1.35]); part('bell', { c: '#565b64', metal: 0.7, r: 0.4 }, [-16.3, s * 1.9, -2.5], S.toZ([-1, 0, -0.12]), [0.55, 0.55, 1.2]); part('bell', { c: '#6d727b', metal: 0.75, r: 0.35 }, [-15.2, s * 1.45, 0.7], S.toZ([-1, 0, 0.05]), [1.12, 1.12, 2.7]);
part('sh-win', { c: '#10141c', r: 0.15, metal: 0.5 }, null, null, m);
    });
    part('bell', { c: '#6d727b', metal: 0.75, r: 0.35 }, [-15.3, 0, -1.5], S.toZ([-1, 0, -0.18]), [1.12, 1.12, 2.7]); part('box', { k: 1, c: '#c99a3c', metal: 0.9, r: 0.3, rep: [2, 2], e: '#ff7a3c', ek: 0.35 * h }, [-4.6, 0, 1.35], null, [3, 2.7, 1.3]);
    return out;
  };

  /* The James Webb telescope, after NASA's drawings, one unit = 4 metres. The Sun is toward +z (below), the telescope stands above its shield and looks toward +x.
     o.n: how many sheets (with a fraction, the last one is still arriving); o.gap: 0 pressed together, 1 open outward like a book (the gaps are larger than in reality);
     o.col: a color for each sheet, from the side of the Sun up; o.glow: 0 to 1, their own light; o.fold: 0 to 1, how much the mirror's wings are folded; o.only: 'shield' without the telescope */
  P.webb = function (o) {
    o = o || {}; var S = window.Sat3, out = [], k, c, n = o.n == null ? 5 : o.n, g = Math.round(40 * (o.gap == null ? 1 : o.gap)) / 40, up = -0.5 * (1 - g) * 0.2;
    var TIP = [[2.66, -0.62], [2.66, 0.62], [0, 1.78], [-2.66, 0.62], [-2.66, -0.62], [0, -1.78]], REAL = ['#c9a3c6', '#b9a5c2', '#c9cfd9', '#d3d8e0', '#dde2e9'];
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
    function rim(u) { var i = Math.floor(u) % 6, f = u - Math.floor(u), a = TIP[i], b = TIP[(i + 1) % 6], q = 1 - 0.3 * f * (1 - f); return [(a[0] + (b[0] - a[0]) * f) * q, (a[1] + (b[1] - a[1]) * f) * q]; }
    function high(k, x, y, r) { return -0.2 * Math.pow(Math.abs(x) / 2.66, 1.6) - k * (0.042 + g * (0.016 + 0.135 * Math.pow(r, 1.5))) + 0.006 * r * Math.sin(8 * x + 5 * y + 2.1 * k) + 0.004 * Math.sin(13 * y - 6 * x + k); }
    function sheet(k) { var id = 'wb-' + k + '-' + Math.round(40 * g), rows = [], i, j; if (!P.webb[id]) { P.webb[id] = 1; for (i = 0; i <= 14; i++) { var r = i / 14, row = []; for (j = 0; j <= 72; j++) { var q = rim(j / 12); row.push([q[0] * r, q[1] * r, high(k, q[0] * r, q[1] * r, r)]); } rows.push(row); } S.shape(id, function () { return skin(rows); }); } return id; }
    for (k = 0; k < Math.ceil(n - 0.001); k++) { var in_ = Math.min(1, n - k), col = o.col ? o.col[k] : REAL[k]; part(sheet(k), [0, 0, -1.1 * (1 - in_) * (1 - in_)], null, [1, 1, 1], { c: col, metal: 0.3, r: 0.3, e: col, ek: o.glow || 0, a: in_ < 0.999 ? in_ : 1, noShadow: !!o.glow || in_ < 0.999 }); }
    /* the posts that hold the tips, the beams under the sheets, and the body on the side of the Sun */
    var top = Math.max(1, Math.min(5, n)) - 1; TIP.forEach(function (t) { var a = high(0, t[0], t[1], 1) + 0.05, b = high(top, t[0], t[1], 1) - 0.04; part('rod', [t[0] * 1.004, t[1] * 1.004, (a + b) / 2], null, [0.022, 0.022, a - b], { c: '#4a4654', metal: 0.3, r: 0.5 }); });
    [1, -1].forEach(function (s) { part('box', [s * 1.42, 0, 0.035], S.turn([0, 1, 0], s * 5.2), [2.35, 0.34, 0.045], { c: '#a08ba6', metal: 0.3, r: 0.45 }); part('rod', [0, s * 0.95, 0.05], S.toZ([0, 1, 0]), [0.03, 0.03, 1.62], { c: '#8d8594', metal: 0.4, r: 0.4 }); });
    part('box', [0, 0, 0.24], null, [0.74, 0.74, 0.34], { k: 1, c: '#c7ccd6', metal: 0.7, r: 0.32, rep: [2, 1] }); part('box', [0, 0, 0.42], null, [0.6, 0.6, 0.03], { c: '#8f96a3', metal: 0.4, r: 0.5 });
    for (k = 0; k < 5; k++) part('box', [-0.56 - 0.27 * k, 0, 0.4 + 0.045 * k], S.turn([0, 1, 0], -9.5), [0.255, 0.62, 0.014], { k: 2, c: '#24427a', metal: 0.4, r: 0.3, rep: [1, 2] });
    part('bell', [0.2, 0.2, 0.5], S.toZ([0.2, 0.1, 1]), [0.09, 0.09, 0.07], { c: '#dfe4ea', metal: 0.2, r: 0.4 });
    if (o.only === 'shield') return out;
    /* eighteen mirrors in five columns, each one turned a little toward the small mirror */
    if (!P.webb.hex) { P.webb.hex = 1; S.shape('wb-hex', function () { return slab([0, 1, 2, 3, 4, 5].map(function (i) { var a = Math.PI / 2 + i * Math.PI / 3; return [Math.cos(a) * 0.5774, Math.sin(a) * 0.5774]; }), 0.09, function (a, b, c) { return [a, b, c]; }); }); }
    var w = 0.335, mx = -0.4, mz = -1.72, fold = o.fold || 0; [[0, [-2, -1, 1, 2]], [1, [-1.5, -0.5, 0.5, 1.5]], [-1, [-1.5, -0.5, 0.5, 1.5]], [2, [-1, 0, 1]], [-2, [-1, 0, 1]]].forEach(function (C) {
      C[1].forEach(function (r) {
        var y = C[0] * 0.866 * w, z = r * w, d = [1, -y / 4.2, -z / 4.2], x = (y * y + z * z) / 8.4, at = [mx + x, y, mz + z];
        if (Math.abs(C[0]) === 2 && fold > 0) { var s = C[0] > 0 ? 1 : -1, h = [mx, s * 1.5 * 0.866 * w, 0], q = S.turn([0, 0, 1], -s * 100 * fold); at = S.add(h, S.apply(q, S.add(at, h, -1))); at[2] = mz + z; d = S.apply(q, d); }
        part('wb-hex', at, S.toZ(d), [w * 0.965, w * 0.965, w], { c: '#f0b43a', metal: 0.86, r: 0.13, e: '#c98a1c', ek: o.lit == null ? 0.16 : o.lit });
      });
    });
    part('rod', [mx + 0.05, 0, mz], S.toZ([1, 0, 0]), [0.14, 0.14, 0.12], { c: '#20242c', metal: 0.2, r: 0.7 }); part('rod', [mx + 0.2, 0, mz], S.toZ([1, 0, 0]), [0.085, 0.085, 0.3], { c: '#14171d', metal: 0.2, r: 0.7 });
    part('box', [mx - 0.17, 0, mz + 0.02], null, [0.2, 0.98, 1.36], { c: '#2a2f39', metal: 0.3, r: 0.6 }); part('box', [mx - 0.47, 0, mz + 0.14], null, [0.42, 0.72, 0.78], { c: '#3a404c', metal: 0.3, r: 0.6 }); part('rod', [mx + 0.12, 0, mz + 1.13], null, [0.13, 0.13, 0.72], { c: '#4a515e', metal: 0.3, r: 0.6 });
    var F = [mx + 1.82, 0, mz]; part('rod', F, S.toZ([1, 0, 0]), [0.1, 0.1, 0.05], { c: '#f0b43a', metal: 0.8, r: 0.15, e: '#c98a1c', ek: 0.15 }); part('rod', [F[0] + 0.05, 0, mz], S.toZ([1, 0, 0]), [0.075, 0.075, 0.08], { c: '#2a2f39', metal: 0.3, r: 0.6 });
    [[0, -0.86], [0.66, 0.5], [-0.66, 0.5]].forEach(function (p) { var a = [mx + 0.08, p[0], mz + p[1]], d = S.add(F, a, -1); part('rod', S.add(a, d, 0.5), S.toZ(d), [0.02, 0.02, S.len(d)], { c: '#343a45', metal: 0.3, r: 0.5 }); });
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
