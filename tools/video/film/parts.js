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

  /* Sputnik 1, the first satellite: a polished ball of 58 cm and four antennas swept back, along +z the way it flies (after the published drawings) */
  P.sputnik = function () {
    var S = window.Sat3, out = [], a, d; function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
    part('ball', [0, 0, 0], null, 1, { c: '#d3d9e2', metal: 0.35, r: 0.22 }); part('ring', [0, 0, 0], null, [1.01, 1.01, 0.3], { c: '#8a94a3', metal: 0.5, r: 0.4 });
    for (a = 45; a < 360; a += 90) { d = S.unit([Math.cos(a * Math.PI / 180) * 0.6, Math.sin(a * Math.PI / 180) * 0.6, -1]); var root = S.add(S.scale(S.unit([d[0], d[1], 0.25]), 0.86), [0, 0, 0.18]); part('rod', S.add(root, S.scale(d, 2.6)), S.toZ(d), [0.028, 0.028, 5.4], { c: '#c9cfd8', metal: 0.3, r: 0.35 }); part('rod', root, S.toZ(d), [0.09, 0.09, 0.4], { c: '#8a94a3', metal: 0.4, r: 0.4 }); }
    return out;
  };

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

  /* Skylab, 1973 (one unit is four metres; the side with the hole for the parasol, the one that always faces the Sun, is up: -z; the front, with the
     telescope and its four wings, is toward +x). Its shield and one wing are gone, as they were. o.shade: 0 to 1, the parasol comes out of its hole
     and opens; o.heat: 0 to 1, how hot the bare gold wall glows; o.shield: 0 to 1, the painted shield is still around it; o.apollo: false without the ship */
  P.skylab = function (o) {
    o = o || {}; var S = window.Sat3, D = Math.PI / 180, Q = 0.25, out = [], k, i, j, h = o.heat || 0, X = S.turn([0, 1, 0], 90), sh = o.shade || 0;
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(S.scale(at, Q), turn, S.scale(size, Q)), sz: [1, 1, 1] }, x)); }
    function tube(x0, x1, r, x) { part('rod', [(x0 + x1) / 2, 0, 0], X, [r, r, x1 - x0], x); }
    var black = { c: '#23262e', r: 0.6, metal: 0.15 }, white = { c: '#d5d9e0', r: 0.7, metal: 0.05 }, grey = { c: '#8b93a1', r: 0.5, metal: 0.3 }, cells = { k: 2, c: '#1b2f57', metal: 0.4, r: 0.28 };
    /* the workshop: black bands, and between them the gold that was never meant to see the Sun */
    tube(-7.35, -5.5, 3.3, black); tube(-5.5, 3.6, 3.27, { k: 1, c: S.mixHex('#d9a44c', '#ff6a3a', h), metal: 0.55 - 0.4 * h, r: 0.32, rep: [7, 5], e: '#ff5a2c', ek: 0.85 * h }); tube(3.6, 6.2, 3.3, black); tube(6.2, 7.6, 3.3, { k: 5, c: '#c9ced6', rep: [24, 1], metal: 0.2, r: 0.5 }); tube(7.6, 9.6, 3.28, white);
    for (k = 0; k < 6; k++) part('ring', [-5.5 + k * 1.82, 0, 0], X, [3.29, 3.29, 0.5], { c: S.mixHex('#8a6a34', '#e0522c', h), metal: 0.4, r: 0.5 }); part('rod', [-7.6, 0, 0], X, [2.5, 2.5, 0.5], grey); part('bell', [-8.3, 0, 0], S.toZ([-1, 0, 0]), [1.3, 1.3, 1.2], grey);
    if (o.shield) tube(-5.45, 3.55, 3.42, { k: 5, c: '#eceff4', rep: [12, 1], metal: 0.05, r: 0.7, a: o.shield < 0.999 ? o.shield : 1 });
    /* the airlock, the docking tunnel and the ship of the crew */
    tube(9.6, 12.4, 1.65, { k: 1, c: '#c9ced8', metal: 0.5, r: 0.4, rep: [3, 2] }); tube(12.2, 17.6, 1.55, { c: '#e6e9ee', r: 0.6, metal: 0.08 }); for (k = 0; k < 4; k++) part('ring', [12.9 + k * 1.35, 0, 0], X, [1.56, 1.56, 0.5], grey);
    if (o.apollo !== false) { tube(17.6, 18.5, 0.75, grey); part('cone', [18.5, 0, 0], S.toZ([1, 0, 0]), [1.95, 1.95, 3.2], { c: '#b9bfca', metal: 0.45, r: 0.35 }); tube(21.7, 26.4, 1.95, { c: '#dfe3e9', metal: 0.35, r: 0.35 }); part('bell', [26.4, 0, 0], S.toZ([1, 0, 0]), [1.2, 1.2, 2.4], { c: '#5d626c', metal: 0.5, r: 0.4 }); }
    /* the telescope mount above the tunnel, with its four wings like a windmill */
    var T = [13.6, 0, -6.4]; part('rod', T, null, [1.75, 1.75, 4.2], { c: '#e3e6eb', r: 0.6, metal: 0.08 }); part('rod', [T[0], 0, T[2] - 2.15], null, [1.8, 1.8, 0.14], { c: '#e9c08a', r: 0.5, metal: 0.15 }); for (k = 0; k < 6; k++) part('rod', [T[0] + 1.05 * Math.cos(k * 60 * D), 1.05 * Math.sin(k * 60 * D), T[2] - 2.24], null, [0.3, 0.3, 0.06], { c: '#14181f', r: 0.4 });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (c) { var a = [T[0] + c[0] * 1.2, c[1] * 1.2, T[2] + 2], b = [T[0] + c[0] * 1.6, c[1] * 1.45, -0.6], d = S.add(b, a, -1); part('rod', S.add(a, d, 0.5), S.toZ(d), [0.09, 0.09, S.len(d)], grey); });
    for (k = 0; k < 4; k++) { var q = S.turn([0, 0, 1], 45 + 90 * k), at = function (r) { return S.add([T[0], 0, T[2] - 1.1], S.apply(q, [r, 0, 0])); }; part('box', at(8.1), q, [12.2, 2.5, 0.1], { c: '#c9ccd2', r: 0.7, metal: 0.05 }); for (j = 0; j < 5; j++) part('plate', S.add(at(3.15 + 2.46 * j), [0, 0, -0.07]), S.mul(q, S.turn([1, 0, 0], 180)), [2.34, 2.36, 1], Object.assign({ rep: [4, 4] }, cells)); part('box', at(1.9), q, [0.9, 0.5, 0.3], grey); }
    /* the last large wing, stuck: a strip of the torn shield holds its beam almost closed */
    var J = S.turn([0, 0, 1], 180 - 20 * (1 - (o.wing || 0)) - 90 * (o.wing || 0)); part('box', S.add([5.6, 3.55, 0.6], S.apply(J, [4.6, 0, 0])), J, [9.4, 0.7, 0.8], { c: '#d5d9e0', r: 0.6, metal: 0.1 });
    /* the hole, the pole and the cloth: four arms swing out, and the cloth hangs between them, never quite smooth */
    part('box', [-0.9, 0, -3.28], null, [1.1, 1.1, 0.12], { c: '#eef1f5', r: 0.6 }); part('box', [-0.9, 0, -3.36], null, [0.42, 0.42, 0.04], { c: '#0e1116', r: 0.5 });
    if (sh > 0) {
      var up = Math.min(1, sh / 0.35), open = Math.max(0, Math.min(1, (sh - 0.35) / 0.65)), f = (4 + 87 * open) * D, H = -3.3 - 5.4 * up + 3.6 * Math.max(0, open - 0.55) / 0.45, id = 'sky-' + Math.round(60 * open);
      part('rod', [-0.9, 0, (H - 3.3) / 2], null, [0.07, 0.07, Math.max(0.02, -3.3 - H)], { c: '#e6e9ee', r: 0.5, metal: 0.2 });
      if (!P.skylab[id]) { P.skylab[id] = 1; S.shape(id, function () { var rows = [], n = 30; for (i = 0; i <= n; i++) { var row = []; for (j = 0; j <= n; j++) { var a = 2 * i / n - 1, b = 2 * j / n - 1, m = Math.max(Math.abs(a), Math.abs(b)), x = 3.35 * a, y = 3.65 * b, r = Math.sqrt(x * x + y * y), g = Math.atan2(b, a), fold = (0.09 + 0.35 * (1 - open)) * m;
        row.push([x * Math.sin(f) + fold * 0.6 * Math.cos(g * 9), y * Math.sin(f) + fold * 0.6 * Math.sin(g * 9), -r * Math.cos(f) + fold * Math.sin(g * 14 + 1.3) + 0.09 * m * Math.sin(9 * a + 4 * b) + 0.06 * m * Math.sin(15 * b)]); } rows.push(row); } return skin(rows); }); }
      part(id, [-0.9, 0, H], null, [1, 1, 1], { c: '#efb47a', metal: 0.3, r: 0.38, e: '#c9803c', ek: 0.12 });
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (c) { var d = [3.35 * c[0] * Math.sin(f), 3.65 * c[1] * Math.sin(f), -4.95 * Math.cos(f)]; part('rod', S.add([-0.9, 0, H + 0.12], d, 0.5), S.toZ(d), [0.05, 0.05, S.len(d)], { c: '#c9ced6', r: 0.5, metal: 0.3 }); });
    }
    return out;
  };


  /* The Galileo spacecraft after NASA's drawings and photographs, one unit = 2 metres; its big antenna looks to -z. o.open: 0 to 1, how far the eighteen ribs have
     swung out like an umbrella; o.stuck: three ribs stay near the mast and hold their neighbours; o.lit: 0 to 1, the small antenna at the tip glows;
     o.boom: 0 to 1, the length of the long boom; P.galileo.tip = where the small antenna is */
  P.galileo = function (o) {
    o = o || {}; var S = window.Sat3, D = Math.PI / 180, Q = 0.5, out = [], k, j, N = 18, open = o.open == null ? 1 : o.open, st = o.stuck ? 1 : 0, id = 'gal-' + Math.round(80 * open) + '-' + st, bm = o.boom == null ? 1 : o.boom;
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(S.scale(at, Q), turn, S.scale(size, Q)), sz: [1, 1, 1] }, x)); }
    function bar(a, b, r, x) { var d = S.add(b, a, -1); part('rod', S.add(a, d, 0.5), S.toZ(d), [r, r, S.len(d)], x); }
    var foil = { k: 1, c: '#c99a3c', metal: 0.7, r: 0.3, rep: [3, 1] }, black = { c: '#2b2f39', r: 0.55, metal: 0.2 }, white = { c: '#dfe3e9', r: 0.6, metal: 0.05 }, grey = { c: '#8b93a1', r: 0.5, metal: 0.3 };
    /* the ribs and the net between them */
    function way(i) { var d = Math.abs(((i - 5 + N + N / 2) % N) - N / 2); return st ? Math.min(open, [0.05, 0.06, 0.24, 0.42, 0.55, 0.64, 0.7, 0.73, 0.75, 0.75][d]) : open; }
    function rib(i) { var a = (i % N) * 2 * Math.PI / N, f = (1 - way(i % N)) * 66 * D, pts = []; for (j = 0; j <= 12; j++) { var u = j / 12, r = 2.1 * u, h = 0.92 * Math.pow((0.32 + r) / 2.42, 2), x = r * Math.cos(f) - h * Math.sin(f), z = r * Math.sin(f) + h * Math.cos(f); pts.push([(0.32 + x) * Math.cos(a), (0.32 + x) * Math.sin(a), -0.62 - z]); } return pts; }
    if (!P.galileo[id]) { P.galileo[id] = 1; var R = []; for (k = 0; k <= N; k++) R.push(rib(k)); S.shape(id, function () { return skin(R); });
      S.shape(id + 'r', function () { var all = []; for (k = 0; k < N; k++) { var a = k * 2 * Math.PI / N, t = [-Math.sin(a), Math.cos(a), 0], n = [Math.cos(a), Math.sin(a), 0], w = 0.026, ring = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0]]; all = all.concat(skin(R[k].map(function (p) { return ring.map(function (c) { return [p[0] + w * (c[0] * t[0] + c[1] * n[0]), p[1] + w * (c[0] * t[1] + c[1] * n[1]), p[2] - w * c[1]]; }); }))); } return all; }); }
    part(id, [0, 0, 0], null, [1, 1, 1], { c: '#c8a560', metal: 0.35, r: 0.42, a: 0.9, noShadow: true }); part(id + 'r', [0, 0, 0], null, [1, 1, 1], { c: '#f0d9a4', metal: 0.3, r: 0.4 });
    /* the mast, the small shade at its tip and the small antenna above it */
    bar([0, 0, -0.6], [0, 0, -2.0], 0.13, { k: 5, c: '#4a505d', rep: [6, 1], metal: 0.2, r: 0.5 }); part('rod', [0, 0, -2.25], null, [0.2, 0.2, 0.55], black); part('cone', [0, 0, -2.52], S.toZ([0, 0, -1]), [0.2, 0.2, 0.4], black); part('rod', [0, 0, -3.0], null, [0.34, 0.34, 0.03], { c: '#3b404c', r: 0.6 }); part('cone', [0, 0, -3.0], S.toZ([0, 0, -1]), [0.11, 0.11, 0.34], { c: '#f2f4f8', metal: 0.05, r: 0.5, e: '#7ff0d0', ek: 1.4 * (o.lit || 0) });
    /* the dark sunshade under the antenna, the ring of the body and the part that does not spin */
    part('rod', [0, 0, -0.56], null, [1.12, 1.12, 0.05], black); part('rod', [0, 0, -0.28], null, [0.92, 0.92, 0.46], { k: 1, c: '#3c414d', metal: 0.4, r: 0.45, rep: [8, 1] }); for (k = 0; k < 8; k++) { var a = (k * 45 + 22) * D; part('box', [0.93 * Math.cos(a), 0.93 * Math.sin(a), -0.28], S.turn([0, 0, 1], k * 45 + 22), [0.08, 0.46, 0.34], k % 2 ? foil : white); }
    for (k = 0; k < 4; k++) { var b = (k * 90 + 45) * D; part('ball', [0.55 * Math.cos(b), 0.55 * Math.sin(b), 0.22], null, [0.36, 0.36, 0.36], { k: 1, c: '#d6b05a', metal: 0.6, r: 0.35, rep: [2, 2] }); } part('rod', [0, 0, 0.62], null, [0.5, 0.5, 0.5], { c: '#565d6b', r: 0.5, metal: 0.3 }); part('box', [0, 0, 0.98], null, [1.0, 0.8, 0.34], foil);
    /* the probe that will fall into Jupiter, the cameras, and the small dish that listens to the probe */
    part('cone', [0, 0, 1.78], S.toZ([0, 0, -1]), [0.63, 0.63, 0.6], { c: '#c98f55', metal: 0.05, r: 0.8 }); part('ball', [0, 0, 1.2], null, [0.5, 0.5, 0.26], { c: '#e6e2d6', r: 0.7 });
    bar([0.4, 0, 1.0], [1.15, 0, 1.0], 0.05, grey); part('box', [1.25, 0, 0.98], null, [0.42, 0.5, 0.5], foil); part('rod', [1.3, 0.05, 1.42], null, [0.12, 0.12, 0.5], white); part('rod', [1.3, 0.05, 1.68], null, [0.1, 0.1, 0.03], { k: 6, c: '#0c1016' }); part('box', [1.25, -0.28, 1.25], null, [0.2, 0.12, 0.3], black);
    bar([-0.4, 0, 1.0], [-1.1, 0, 1.15], 0.05, grey); part('dish', [-1.2, 0, 1.2], S.toZ([-0.3, 0, 1]), [0.42, 0.42, 0.42], white);
    /* two booms with the plutonium generators, two with small thrusters, and the long one with the magnetometers */
    [100, 260].forEach(function (g) { var q = [Math.cos(g * D), Math.sin(g * D), 0], at = function (r, z) { return [q[0] * r, q[1] * r, z]; }; bar(at(0.9, -0.2), at(3.5, 0.25), 0.045, grey); bar(at(0.9, -0.45), at(3.5, 0.2), 0.02, grey); part('rod', at(3.55, 0.25), S.toZ(q), [0.36, 0.36, 0.03], white); bar(at(3.6, 0.25), at(4.75, 0.25), 0.2, black); for (k = 0; k < 6; k++) part('box', at(4.18, 0.25), S.mul(S.toZ(q), S.turn([0, 0, 1], 60 * k)), [0.03, 0.62, 1.05], { c: '#454b58', r: 0.5, metal: 0.25 }); });
    [40, 215].forEach(function (g) { var q = [Math.cos(g * D), Math.sin(g * D), 0]; bar(S.scale(q, 0.8), S.add(S.scale(q, 2.0), [0, 0, 0.1]), 0.04, grey); part('box', S.add(S.scale(q, 2.05), [0, 0, 0.1]), S.turn([0, 0, 1], g), [0.22, 0.3, 0.3], white); });
    var L = 1 + 9.6 * bm, m = [Math.cos(-20 * D), Math.sin(-20 * D), 0], side = [-m[1], m[0], 0]; if (bm > 0.02) { [[0.09, 0], [-0.05, 0.08], [-0.05, -0.08]].forEach(function (c) { bar(S.add(S.add(S.scale(m, 0.9), [0, 0, c[0]]), side, c[1]), S.add(S.add(S.scale(m, L), [0, 0, c[0]]), side, c[1]), 0.012, { c: '#cfd5de', r: 0.5, metal: 0.2 }); }); for (k = 1; k < L * 2.4; k++) part('ring', S.scale(m, Math.max(0.95, k / 2.4)), S.toZ(m), [0.1, 0.1, 0.1], { c: '#aeb6c2', metal: 0.2, r: 0.5 }); part('box', S.scale(m, L), S.toZ(m), [0.24, 0.24, 0.3], white); part('box', S.scale(m, 1 + (L - 1) * 0.6), S.toZ(m), [0.2, 0.2, 0.2], white); }
    return out;
  };
  P.galileo.tip = [0, 0, -1.67];

  /* The two Voyagers after NASA's drawings, one unit = 2 metres; the big antenna looks to -z and the camera platform stands on +x. o.boom: 0 to 1, the length of
     the long boom; o.lit: 0 to 1, how much the antenna glows; P.voyager.tip = the point the wave leaves from */
  P.voyager = function (o) {
    o = o || {}; var S = window.Sat3, D = Math.PI / 180, Q = 0.5, out = [], k, j, bm = o.boom == null ? 1 : o.boom;
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(S.scale(at, Q), turn, S.scale(size, Q)), sz: [1, 1, 1] }, x)); }
    function bar(a, b, r, x) { var d = S.add(b, a, -1); part('rod', S.add(a, d, 0.5), S.toZ(d), [r, r, S.len(d)], x); }
    function way(g, e) { return [Math.cos(e * D) * Math.cos(g * D), Math.cos(e * D) * Math.sin(g * D), -Math.sin(e * D)]; }
    var white = { c: '#e6e8ec', r: 0.62, metal: 0.05 }, black = { c: '#2a2e37', r: 0.55, metal: 0.2 }, grey = { c: '#a3abb8', r: 0.5, metal: 0.2 }, foil = { k: 1, c: '#c9a14a', metal: 0.6, r: 0.35, rep: [2, 1] };
    /* the antenna: 3.66 metres wide, its rim, its small mirror on three legs */
    part('dish', [0, 0, -0.72], S.toZ([0, 0, -1]), [1.83, 1.83, 1.83], { c: '#cfd4db', r: 0.75, metal: 0.02, e: '#8fd0ff', ek: 0.5 * (o.lit || 0) }); part('ring', [0, 0, -1.3], null, [1.83, 1.83, 0.5], white);
    for (k = 0; k < 3; k++) { var a = (k * 120 + 30) * D; bar([1.12 * Math.cos(a), 1.12 * Math.sin(a), -0.94], [0.24 * Math.cos(a), 0.24 * Math.sin(a), -2.0], 0.028, grey); } part('rod', [0, 0, -2.04], null, [0.3, 0.3, 0.07], foil); part('cone', [0, 0, -2.08], S.toZ([0, 0, 1]), [0.24, 0.24, 0.2], foil); part('rod', [0, 0, -0.95], null, [0.1, 0.1, 0.5], white);
    /* the body: ten boxes in a ring, the gold record on one of them, the legs under it */
    part('rod', [0, 0, -0.45], null, [0.62, 0.62, 0.42], black); part('rod', [0, 0, 0], null, [0.84, 0.84, 0.47], black);
    for (k = 0; k < 10; k++) { a = (k * 36 + 18) * D; part('box', [0.86 * Math.cos(a), 0.86 * Math.sin(a), 0], S.turn([0, 0, 1], k * 36 + 18), [0.08, 0.5, 0.42], k % 3 === 1 ? white : { k: 1, c: '#3a3f4b', metal: 0.4, r: 0.45, rep: [1, 1] }); }
    [-54, 126].forEach(function (g) { var q = way(g, 0); part('rod', S.scale(q, 0.93), S.toZ(q), [0.2, 0.2, 0.04], { c: '#f0c04a', metal: 0.75, r: 0.25 }); });
    for (k = 0; k < 4; k++) { a = (k * 90 + 45) * D; var f = [0.5 * Math.cos(a), 0.5 * Math.sin(a), 1.05]; bar([0.78 * Math.cos(a - 0.4), 0.78 * Math.sin(a - 0.4), 0.2], f, 0.035, black); bar([0.78 * Math.cos(a + 0.4), 0.78 * Math.sin(a + 0.4), 0.2], f, 0.035, black); part('rod', f, null, [0.09, 0.09, 0.12], grey); } part('plate', [0.66, -0.62, 0.72], S.mul(S.turn([0, 0, 1], -43), S.turn([0, 1, 0], 78)), [0.62, 0.62, 1], white); part('box', [0.655, -0.612, 0.72], S.mul(S.turn([0, 0, 1], -43), S.turn([0, 1, 0], 78)), [0.6, 0.6, 0.03], grey);
    /* the boom of the instruments: a frame of three bars, and the cameras at its end */
    var A = [0.85, 0, -0.05], B = [3.05, 0, -0.42], T = [[0, 0.16], [0.14, -0.1], [-0.14, -0.1]]; T.forEach(function (c, i) { bar([A[0], A[1] + c[0], A[2] - c[1]], [B[0], B[1] + c[0], B[2] - c[1]], 0.02, grey); for (k = 0; k < 6; k++) { var u = k / 6, v = (k + 1) / 6, n = T[(i + 1) % 3]; bar([A[0] + 2.2 * u, c[0], A[2] - 0.37 * u - c[1]], [A[0] + 2.2 * v, n[0], A[2] - 0.37 * v - n[1]], 0.012, grey); } });
    part('box', [1.75, 0, -0.52], null, [0.34, 0.3, 0.26], black); part('rod', [1.75, 0.12, -0.72], null, [0.07, 0.07, 0.2], grey); part('rod', [2.2, 0, -0.66], S.toZ([0.3, 0, -1]), [0.15, 0.15, 0.26], foil); part('box', [2.45, 0, -0.1], null, [0.24, 0.22, 0.26], white); bar([2.45, 0, -0.05], [2.45, 0, 0.22], 0.05, black);
    part('box', [3.2, 0, -0.3], null, [0.3, 0.42, 0.5], black); part('rod', [3.42, 0.24, -0.1], S.toZ([0.35, 0.1, 1]), [0.13, 0.13, 0.86], black); part('rod', [3.58, 0.285, 0.36], S.toZ([0.35, 0.1, 1]), [0.11, 0.11, 0.03], { k: 6, c: '#101722' }); part('rod', [3.4, -0.06, -0.05], S.toZ([0.35, 0.1, 1]), [0.1, 0.1, 0.5], white); part('rod', [3.36, -0.34, -0.14], S.toZ([0.35, 0.1, 1]), [0.27, 0.27, 0.12], foil); part('box', [3.2, 0.1, -0.68], null, [0.3, 0.36, 0.22], white);
    /* the three generators on the other side */
    var g0 = [-0.85, 0, 0.08], g1 = [-3.5, 0, 0.78], gd = S.unit(S.add(g1, g0, -1)); bar(g0, S.add(g0, gd, 1.05), 0.04, grey); bar([-0.85, 0.2, -0.15], S.add(g0, gd, 1.0), 0.025, grey); bar([-0.85, -0.2, -0.15], S.add(g0, gd, 1.0), 0.025, grey);
    for (j = 0; j < 3; j++) { var c = S.add(g0, gd, 1.32 + j * 0.6); part('rod', c, S.toZ(gd), [0.17, 0.17, 0.5], black); for (k = 0; k < 6; k++) part('box', c, S.mul(S.toZ(gd), S.turn([0, 0, 1], 30 * k)), [0.022, 0.46, 0.46], { c: '#4b515e', r: 0.5, metal: 0.25 }); part('rod', S.add(c, gd, 0.28), S.toZ(gd), [0.14, 0.14, 0.06], grey); }
    /* the long boom with the magnetometers (13 metres) and the two antennas (10 metres each) */
    var m = way(118, 24), m0 = [0.7 * Math.cos(118 * D), 0.7 * Math.sin(118 * D), -0.05], L = 13 * bm, sd = S.unit(S.cross(m, [0, 0, 1])), up = S.cross(sd, m); part('rod', S.add(m0, m, 0.3), S.toZ(m), [0.14, 0.14, 0.6], white);
    if (bm > 0.02) { [[0.09, 0], [-0.045, 0.078], [-0.045, -0.078]].forEach(function (c) { var p = S.add(S.add(m0, sd, c[1]), up, c[0]); bar(p, S.add(p, m, L), 0.012, { c: '#d3b777', r: 0.5, metal: 0.2 }); }); for (k = 1; k < L * 2; k++) part('ring', S.add(m0, m, 0.6 + k / 2 * (L - 0.6) / L), S.toZ(m), [0.1, 0.1, 0.1], { c: '#cbb27a', metal: 0.2, r: 0.5 }); part('box', S.add(m0, m, L), S.toZ(m), [0.24, 0.24, 0.24], white); part('box', S.add(m0, m, L * 0.55), S.toZ(m), [0.22, 0.22, 0.22], white); }
    [[222, -30], [318, -34]].forEach(function (q) { var d = way(q[0], q[1]), b = [0.75 * Math.cos(q[0] * D), 0.75 * Math.sin(q[0] * D), 0.25]; bar(b, S.add(b, d, 10), 0.013, { c: '#c4cad4', r: 0.5, metal: 0.15 }); part('rod', S.add(b, d, 0.12), S.toZ(d), [0.05, 0.05, 0.24], grey); });
    return out;
  };
  P.voyager.tip = [0, 0, -1.0];

  /* New Horizons, after NASA's photographs of it, one unit = 1 metre: a gold triangle of a body, a dish of 2.1 metres that is fixed to it and looks to -z, and the
     generator at the tip, on +x. The cameras look to -y, so the dish and the cameras never look the same way. o.lit: 0 to 1, how much the dish glows;
     P.horizons.tip = the point the wave leaves from; P.horizons.eye = where the camera is */
  P.horizons = function (o) {
    o = o || {}; var S = window.Sat3, D = Math.PI / 180, out = [], k, a;
    function part(m, at, turn, size, x) { out.push(Object.assign({ m: m, M: S.mat(at, turn, size), sz: [1, 1, 1] }, x)); }
    function bar(a, b, r, x) { var d = S.add(b, a, -1); part('rod', S.add(a, d, 0.5), S.toZ(d), [r, r, S.len(d)], x); }
    var gold = { k: 1, c: '#d8a23a', metal: 0.7, r: 0.32, rep: [3, 2] }, black = { c: '#23262d', r: 0.5, metal: 0.25 }, white = { c: '#dfe3e9', r: 0.6, metal: 0.05 }, grey = { c: '#9aa3b0', r: 0.45, metal: 0.25 };
    if (!P.horizons.made) {
      P.horizons.made = true; var B = [[1.22, 0.3], [1.22, -0.3], [-0.42, -1.18], [-0.86, -1.0], [-0.86, 1.0], [-0.42, 1.18]];
      S.shape('nh-body', function () { return slab(B, 0.66, function (a, b, c) { return [a, b, c]; }); });
      /* the back of the dish, a little outside its white face */
      S.shape('nh-back', function () { var R = [], i, j; for (i = 0; i <= 12; i++) { var r = 0.3 + 0.7 * i / 12, row = []; for (j = 0; j <= 48; j++) { var f = j * 7.5 * D, w = 1 + 0.006 * Math.sin(j * 5.3 + i * 2.1); row.push([r * w * Math.cos(f), r * w * Math.sin(f), 0.32 * r * r - 0.02]); } R.push(row); } return skin(R); });
    }
    part('nh-body', [0, 0, 0], null, [1, 1, 1], gold); part('nh-body', [0, 0, 0.02], null, [0.985, 0.985, 0.94], { c: '#5d5232', metal: 0.4, r: 0.5 });
    /* the dish, the ring that carries it, the small mirror above it on its legs, and the small antenna at the very top */
    part('rod', [0, 0, -0.42], null, [0.5, 0.5, 0.2], black); part('dish', [0, 0, -0.56], S.toZ([0, 0, -1]), [1.05, 1.05, 1.05], { c: '#d5d9df', r: 0.75, metal: 0.02, e: '#8fd0ff', ek: 0.5 * (o.lit || 0) }); part('nh-back', [0, 0, -0.545], S.toZ([0, 0, -1]), [1.05, 1.05, 1.05], gold);
    part('ring', [0, 0, -0.895], null, [1.052, 1.052, 0.5], gold);
    for (k = 0; k < 4; k++) { a = (45 + 90 * k) * D; bar([0.46 * Math.cos(a), 0.46 * Math.sin(a), -0.66], [0.17 * Math.cos(a), 0.17 * Math.sin(a), -1.24], 0.016, k % 2 ? white : gold); bar([0.17 * Math.cos(a), 0.17 * Math.sin(a), -1.26], [0.05 * Math.cos(a), 0.05 * Math.sin(a), -1.58], 0.012, gold); }
    part('rod', [0, 0, -1.25], null, [0.2, 0.2, 0.05], white); part('rod', [0, 0, -1.6], null, [0.055, 0.055, 0.12], grey); part('rod', [0, 0, -1.7], null, [0.03, 0.03, 0.12], grey);
    /* the generator: a black rod with eight fins */
    part('rod', [1.3, 0, 0], S.toZ([1, 0, 0]), [0.17, 0.17, 0.2], grey); part('rod', [1.92, 0, 0], S.toZ([1, 0, 0]), [0.12, 0.12, 1.1], black); for (k = 0; k < 4; k++) part('box', [1.92, 0, 0], S.mul(S.toZ([1, 0, 0]), S.turn([0, 0, 1], 45 * k)), [0.014, 0.4, 1.04], black); part('rod', [2.48, 0, 0], S.toZ([1, 0, 0]), [0.15, 0.15, 0.03], grey);
    /* the cameras: the long telescope that looks out through the side, the colour camera, the star cameras, and what else hangs on the walls */
    part('rod', [-0.05, -0.98, 0.02], S.toZ([0, 1, 0]), [0.19, 0.19, 0.3], gold); part('rod', [-0.05, -1.135, 0.02], S.toZ([0, 1, 0]), [0.165, 0.165, 0.02], { c: '#10141c', r: 0.15, metal: 0.4 }); part('ring', [-0.05, -1.14, 0.02], S.toZ([0, 1, 0]), [0.18, 0.18, 0.6], white);
    part('box', [-0.62, -1.18, 0], null, [0.3, 0.24, 0.34], black); part('rod', [-0.62, -1.31, 0.04], S.toZ([0, 1, 0]), [0.08, 0.08, 0.05], { c: '#0c1018', r: 0.12, metal: 0.4 });
    part('box', [0.52, -0.71, -0.02], S.turn([0, 0, 1], 28.2), [0.42, 0.05, 0.4], white); part('box', [-0.89, 0.35, 0], null, [0.05, 0.5, 0.42], white); part('box', [-0.92, -0.42, 0.06], null, [0.12, 0.3, 0.3], black);
    [[-0.72, 0.78, -0.42], [-0.72, 0.52, -0.42]].forEach(function (p) { bar(p, S.add(p, [-0.16, 0.05, -0.16]), 0.07, black); }); part('rod', [0.35, 0.95, -0.05], S.toZ([0.4, 1, 0]), [0.1, 0.1, 0.14], white);
    [[1.05, 0.42, 0.25], [1.05, -0.42, 0.25], [-0.7, 1.12, 0.25], [-0.7, 1.12, -0.25]].forEach(function (p) { part('cone', p, S.toZ([p[0] > 0 ? 0.3 : -0.4, p[1], 0]), [0.04, 0.04, 0.09], grey); });
    part('rod', [0, 0, 0.38], null, [0.52, 0.52, 0.1], { c: '#aeb6c2', r: 0.4, metal: 0.4 });
    return out;
  };
  P.horizons.tip = [0, 0, -0.95]; P.horizons.eye = [-0.05, -1.15, 0.02];

  /* a bath: the higher the water, the more goes out below. u: the height of the water, 1 = the balance; hole: how large, 1 = as at the start; tap: how far it is open, 1 = as at the start;
     out: how much goes out, on the scale of the tap (left out: it follows from the height and the hole) */
  P.bath = function (F, u, hole, tap, out) {
    if (tap == null) tap = 1; var X = F.x;
    var L = 230, R = 1010, T = 330, B = 742, q = 96, lev = B - 10 - 262 * u, tx = 366, hx = 800, w = 9 + 17 * hole, i, g, x;
    function wall() { X.beginPath(); X.moveTo(L, T); X.lineTo(L, B - q); X.quadraticCurveTo(L, B, L + q, B); X.lineTo(R - q, B); X.quadraticCurveTo(R, B, R, B - q); X.lineTo(R, T); }
    X.save(); g = X.createLinearGradient(0, 230, 0, lev + 6); g.addColorStop(0, 'rgba(205,238,255,.95)'); g.addColorStop(1, 'rgba(140,205,255,.8)'); X.fillStyle = g; X.fillRect(tx - 14 * tap, 226, 28 * tap, lev - 220);
    X.save(); wall(); X.closePath(); X.fillStyle = 'rgba(255,255,255,.05)'; X.fill(); X.clip(); g = X.createLinearGradient(0, lev, 0, B); g.addColorStop(0, 'rgba(120,200,255,.9)'); g.addColorStop(1, 'rgba(36,92,190,.8)'); X.fillStyle = g; X.beginPath(); X.moveTo(L, B);
    for (i = 0; i <= 90; i++) { x = L + (R - L) * i / 90; X.lineTo(x, lev + 4 * Math.sin(i * 0.42 + F.t * 2.6) + 9 * Math.exp(-Math.pow((x - tx) / 74, 2)) * Math.sin(F.t * 11 + i * 0.9) * tap); } X.lineTo(R, B); X.closePath(); X.fill();
    for (i = 0; i < 9; i++) { var z = (F.t * 0.8 + i / 9) % 1; F.dot(tx + 40 * Math.sin(i * 2.4) * z, Math.min(B - 20, lev + 18 + 90 * z), 5 * (1 - z) + 1.5, '#e8f7ff', { al: 0.5 * (1 - z) }); } X.restore();
    /* what goes out: the wider and the faster, the more */
    var v = Math.sqrt(Math.max(0, u)); g = X.createLinearGradient(0, B, 0, B + 134); g.addColorStop(0, 'rgba(90,160,240,' + (0.35 + 0.6 * v) + ')'); g.addColorStop(1, 'rgba(120,195,255,0)'); X.fillStyle = g; X.fillRect(hx - (out == null ? w * (0.35 + 0.65 * v) : 14 * out), B - 4, out == null ? 2 * w * (0.35 + 0.65 * v) : 28 * out, 138);
    X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 10; X.strokeStyle = 'rgba(255,255,255,.94)'; X.beginPath(); X.moveTo(L - 26, T); X.lineTo(L, T); X.lineTo(L, B - q); X.quadraticCurveTo(L, B, L + q, B); X.lineTo(hx - w - 7, B); X.stroke(); X.beginPath(); X.moveTo(hx + w + 7, B); X.lineTo(R - q, B); X.quadraticCurveTo(R, B, R, B - q); X.lineTo(R, T); X.lineTo(R + 26, T); X.stroke();
    /* the tap */
    X.lineWidth = 38; X.strokeStyle = '#aeb8c8'; X.beginPath(); X.moveTo(120, 150); X.lineTo(tx - 46, 150); X.quadraticCurveTo(tx, 150, tx, 196); X.lineTo(tx, 214); X.stroke(); X.lineWidth = 10; X.strokeStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.moveTo(120, 141); X.lineTo(tx - 46, 141); X.stroke(); X.lineWidth = 14; X.strokeStyle = '#aeb8c8'; X.beginPath(); var hd = 38 * Math.cos(2.2 * (1 - tap)); X.moveTo(236, 132); X.lineTo(236, 98); X.moveTo(236 - hd, 92); X.lineTo(236 + hd, 92); X.stroke(); X.restore(); return lev;
  };

  /* What the one who listens hears: noise everywhere, like grass that never stands still, and one voice that rises out of it, or drowns in it.
     box [x, y, w, h]. sig: the height of the voice, noi: the height of the noise, both in parts of h. o: { c: colour of the voice, at: where the voice stands (0 to 1), wide: how wide it is (0 to 1),
     al, line: 0 to 1 the dashed line on top of the noise, gap: 0 to 1 the arrow that shows by how much the voice stands out, calm: how much the grass moves } -> { x, base, noise, top }, places on the screen */
  P.level = function (F, box, sig, noi, o) {
    o = o || {}; if (o.al != null && o.al <= 0) return { x: 0, base: 0, noise: 0, top: 0 }; var X = F.x, C = F.C, x = box[0], y = box[1], w = box[2], h = box[3], b = y + h, n = Math.round(w / 7), at = x + w * (o.at == null ? 0.5 : o.at), sd = w * (o.wide || 0.03), T = F.t * (o.calm || 7), k = Math.floor(T), f = T - k, col = o.c || C.sun, i, g, pts = [], V = b - h * noi;
    f = f * f * (3 - 2 * f); function raw(j) { var a = F.rnd(j, k), c = F.rnd(j, k + 1); return a + (c - a) * f; }
    /* the noise of a place is the mean of its neighbours, so that it looks like grass and not like dust; the voice stands on the same ground: [x, height of the noise, height of the voice, of both] */
    for (i = 0; i <= n; i++) { var q = 0.5 * raw(i) + 0.25 * raw(i - 1) + 0.25 * raw(i + 1), px = x + w * i / n, e = Math.min(1, i / (n * 0.05), (n - i) / (n * 0.05)), v = noi * (0.5 + 0.56 * q) * e, s = Math.exp(-Math.pow((px - at) / sd, 2) / 2) * sig * (0.95 + 0.08 * q); pts.push([px, b - h * v, b - h * s, b - h * Math.pow(Math.pow(v, 6) + Math.pow(s, 6), 1 / 6)]); }
    function path(c, from, to) { var on = false; X.beginPath(); pts.forEach(function (p) { if (from != null && (p[0] < from || p[0] > to)) return; if (on) X.lineTo(p[0], p[c]); else X.moveTo(p[0], p[c]); on = true; }); }
    function body(c) { path(c); X.lineTo(x + w, b); X.lineTo(x, b); X.closePath(); }
    X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; if (o.al != null) X.globalAlpha *= o.al;
    if (sig > 0.01) { g = X.createLinearGradient(0, b - h * Math.max(sig, noi), 0, b); g.addColorStop(0, col); g.addColorStop(1, col + '66'); body(2); X.fillStyle = g; X.fill(); }
    g = X.createLinearGradient(0, V, 0, b); g.addColorStop(0, 'rgba(112,138,182,.86)'); g.addColorStop(1, 'rgba(48,66,108,.72)'); body(1); X.fillStyle = g; X.fill(); path(1); X.strokeStyle = 'rgba(186,206,236,.95)'; X.lineWidth = 3; X.stroke();
    /* the edge of the voice shines only where it stands out of the noise */
    if (sig > noi * 0.75) { var r = sd * Math.sqrt(2 * Math.log(Math.max(1.02, sig / (noi * 0.72)))); X.save(); X.globalAlpha *= Math.min(1, (sig - noi * 0.75) / (noi * 0.4)); X.shadowColor = col; X.shadowBlur = 22; path(3, at - r, at + r); X.strokeStyle = col; X.lineWidth = 6; X.stroke(); X.restore(); }
    X.strokeStyle = 'rgba(255,255,255,.28)'; X.lineWidth = 2; X.beginPath(); X.moveTo(x, b); X.lineTo(x + w, b); X.stroke();
    if (o.line) { X.save(); X.globalAlpha *= o.line; X.setLineDash([12, 12]); X.strokeStyle = 'rgba(222,234,252,.95)'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, V); X.lineTo(x + w, V); X.stroke(); X.restore(); }
    var top = b - h * Math.max(sig, noi) * 0.98, ax = at + 4.2 * sd; if (o.gap && sig > noi * 1.12) { F.arrow([ax, V], [ax, top], C.w, 6, { al: o.gap }); X.save(); X.globalAlpha *= 0.7 * o.gap; X.setLineDash([4, 10]); X.strokeStyle = C.w; X.lineWidth = 3; X.beginPath(); X.moveTo(at + 0.6 * sd, top); X.lineTo(ax + 26, top); X.stroke(); X.restore(); }
    X.restore(); return { x: at, base: b, noise: V, top: top, gap: ax };
  };

  /* a rod of iron along x with a wire around it. on: 0 to 1, how much current flows */
  P.coil = function (on) {
    var S = window.Sat3, out = [], q = S.toZ([1, 0, 0]), k; on = on || 0;
    out.push({ m: 'rod', M: S.mat([0, 0, 0], q, [0.17, 0.17, 3.3]), sz: [1, 1, 1], c: '#aab2bf', metal: 0.8, r: 0.35 });
    for (k = -13; k <= 13; k++) out.push({ m: 'ring', M: S.mat([k * 0.096, 0, 0], q, [0.2, 0.2, 1.05]), sz: [1, 1, 1], c: S.mixHex('#9a5a2c', '#ffc65a', on), metal: 0.75 * (1 - 0.4 * on), r: 0.3 });
    return out;
  };

  /* A giant dish of a ground station, like the 64 metre one at Parkes: z is up and the ground is at z = 0. k: the radius of the dish. It stands on a
     round building of three floors. The items carry .focus (the point the wave comes to) and .dir (where the dish looks). Needs window.Link */
  P.giant = function (az, el, k, o) {
    o = o || {}; k = k || 1; var S = window.Sat3, N = window.Link, D = Math.PI / 180, it = N.station(az, el, k, { at: [0, 0, -0.13 * k], c: o.c || '#e6eaf0' }), q = S.mul(S.turn([0, 0, 1], az), S.turn([0, 1, 0], 90 - el)), up = [0, 0, 0.92 * k], i, a, b, d;
    function add(m, p, s, z) { it.push(Object.assign({ m: m, M: S.mat(p, z && z.q, s), sz: s, r: 0.7 }, z)); }
    add('rod', [0, 0, 0.22 * k], [0.26 * k, 0.26 * k, 0.44 * k], { c: '#cbc7bd', r: 0.9 }); [0.1, 0.22, 0.34].forEach(function (z) { add('rod', [0, 0, z * k], [0.264 * k, 0.264 * k, 0.05 * k], { c: '#39424f', r: 0.3 }); }); add('rod', [0, 0, 0.455 * k], [0.32 * k, 0.32 * k, 0.03 * k], { c: '#b4bac3' }); add('rod', [0, 0, 0.56 * k], [0.2 * k, 0.2 * k, 0.2 * k], { c: '#c3c9d1' });
    /* the ribs that carry the dish from behind */
    for (i = 0; i < 15; i++) { a = i * 24 * D; function at(r, z) { return S.add(up, S.apply(q, [r * k * Math.cos(a), r * k * Math.sin(a), (0.16 + z) * k])); } a = i * 24 * D; var A = at(0.1, -0.12), B = at(0.62, 0.02), E = at(0.97, 0.28); [[A, B], [B, E]].forEach(function (p) { b = S.scale(S.add(p[0], p[1]), 0.5); d = S.add(p[1], p[0], -1); add('rod', b, [0.012 * k, 0.012 * k, S.len(d)], { q: S.toZ(d), c: '#aeb6c1', metal: 0.2 }); }); }
    return it;
  };
})();
