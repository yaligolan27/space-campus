/* Chapter 6 videos (time, reference frames, attitude): what they share, on core.js, ch01_kit.js, hq.js and space3d.js.
   chase(): the satellite and the ground it flies over, one camera for both pictures. cmdCard(): the command of the opening,
   which comes back in the summary. Axes are always X orange, Y green, Z blue. */
'use strict';
const ltr = (s) => '\u2066' + s + '\u2069';
Object.assign(DICT, {
  'not to scale': 'לא בקנה מידה', 'illustration': 'איור להמחשה', 'altitude to scale': 'הגובה בקנה מידה',
  'COMMAND': 'פקודה', 'tilt the camera 20° right': 'הטה את המצלמה 20 מעלות ימינה', 'shoot': 'צלם'
});
const EC6 = { sunDay: [0.55, 0.55, 0.62] };
/* The satellite's own directions on the way: S the place, F forward, U up, R to the right. Motion: u radians along a great circle from (lat, lon) with heading hdg. */
function trackV(U0, F0, r, u) {         // the same from two unit vectors: up and forward at u = 0
  const c = Math.cos(u || 0), s = Math.sin(u || 0), U = G3.add(G3.mul(U0, c), F0, s), F = G3.add(G3.mul(F0, c), U0, -s), Rr = G3.cross(F, U);
  return { S: G3.mul(U, r), U: U, F: F, R: Rr, m: (v) => [0, 1, 2].map((i) => F[i] * v[0] + U[i] * v[1] + Rr[i] * v[2]) };
}
function track6(lat, lon, hdg, r, u) {
  const a = lat * D2R, b = lon * D2R, h = hdg * D2R, U0 = G3.ll(lat, lon), N = [-Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)], Ea = [-Math.sin(b), 0, -Math.cos(b)];
  return trackV(U0, G3.add(G3.mul(N, Math.cos(h)), Ea, Math.sin(h)), r, u);
}
/* o: {lat, lon, hdg, r, u, cam, look, fov, sun, dx, dy, k (camera distance factor), sat: {options of G3.sat} | false, earth: {options of G3.earth}} */
function chase(o) {
  const T0 = track6(o.lat, o.lon, o.hdg, o.r || 1.2, o.u), cam = o.cam || [3.4, 3.1, 6], look = o.look || [0, 0, 0], sun = o.sun || EC6.sunDay, dir = G3.add(look, cam, -1);
  const P = G3.earth(Object.assign({ cam: T0.S, look: G3.add(T0.S, T0.m(dir)), up: T0.U, fov: o.fov || 40, sun: T0.m(sun), sky: 'still' }, o.earth || {}));
  const B = o.sat === false ? null : G3.sat(Object.assign({ cam: G3.mul(cam, o.k || 1), look: look, fov: o.fov || 40, sun: sun, dx: o.dx || 0, dy: o.dy || 0 }, o.sat || {}));
  return { P: P, B: B, T: T0 };
}
/* The command, in reading order from x (its start edge). p: how far each of the three lines is typed; q: how far each question mark is in. */
function cmdCard(x, y, w, p, q, o) {
  o = o || {}; const s = o.s || 1, h = 268 * s, x0 = RX(x, w), tx = X(x + 34 * s), al = AL('left');
  glass(x0, y, w, h, { a: o.a === undefined ? 0.8 : o.a, edge: 'rgba(244,199,103,.75)' });
  say(T('COMMAND'), tx, y + 36 * s, Math.max(26, 26 * s), C.star, al, { w: 700, ls: '0.12em', shadow: 0 });
  line(x0 + 28 * s, y + 62 * s, x0 + w - 28 * s, y + 62 * s, 'rgba(244,199,103,.35)', 1.5);
  const rows = [['10:30:00', 58, C.text], [T('tilt the camera 20° right'), 33, C.text], [T('shoot'), 33, C.text]], ys = [108, 174, 228];
  rows.forEach(([str, z, col], i) => {
    if (p[i] <= 0) return; const st = typed(str, p[i]), size = fitText(str, w - (q ? 150 : 68) * s, z * s); say(st, tx, y + ys[i] * s, size, q && q[i] > 0 ? mix(col, C.star, clamp(q[i])) : col, al, { shadow: 0 });
    if (p[i] < 1) { const ww = measure(st, '700 ' + size + 'px "Noto Sans Hebrew"'); ctx.fillStyle = C.star; ctx.fillRect(tx + (HE ? -ww - 10 : ww + 6), y + ys[i] * s - size * 0.42, 4, size * 0.84); }
    if (q && q[i] > 0) qm(X(x + w - 52 * s), y + ys[i] * s, 58 * s, C.star, q[i]);
  });
}
