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

  /* a rod of iron along x with a wire around it. on: 0 to 1, how much current flows */
  P.coil = function (on) {
    var S = window.Sat3, out = [], q = S.toZ([1, 0, 0]), k; on = on || 0;
    out.push({ m: 'rod', M: S.mat([0, 0, 0], q, [0.17, 0.17, 3.3]), sz: [1, 1, 1], c: '#aab2bf', metal: 0.8, r: 0.35 });
    for (k = -13; k <= 13; k++) out.push({ m: 'ring', M: S.mat([k * 0.096, 0, 0], q, [0.2, 0.2, 1.05]), sz: [1, 1, 1], c: S.mixHex('#9a5a2c', '#ffc65a', on), metal: 0.75 * (1 - 0.4 * on), r: 0.3 });
    return out;
  };
})();
