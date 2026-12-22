/* Chapter 6 opening video ("what time is it, where am I, where am I looking?"): the scenes, on hq.js, space3d.js and ch06_kit.js.
   Storyboard: courses/apollo/chapters/06-time-frames-attitude/videos/plan.md (ch06_opening), drawn in the look of hq.js.
   Times come only from the timeline's rows and cue words. English strings go through T(), their Hebrew is in the block below;
   words and cards follow reading order (X, RX, SX), pictures of space, maps and clocks are never mirrored. Names here start with o6. */
'use strict';
Object.assign(DICT, {
  'Chapter 6': 'פרק 6', 'Time, reference frames and attitude': 'זמן, מערכות צירים והכוונת הלוויין', 'ground station': 'תחנת קרקע',
  'Altitude': 'גובה', '500 km': '500 ק״מ', 'Speed': 'מהירות', 'almost 8 km/s': 'כמעט 8 ק״מ בשנייה', 'alone': 'לבד',
  'By which clock?': 'לפי איזה שעון?', 'Right of what?': 'ימינה ביחס למה?', 'How do you turn?': 'איך מסתובבים?',
  'one second off': 'טעות של שנייה', 'the target': 'המטרה', '7 km': '7 ק״מ', 'planned': 'התמונה המתוכננת', 'actual': 'התמונה שצולמה',
  'right?': 'ימינה?', 'floor': 'רצפה', 'north': 'צפון', 'horizon': 'אופק',
  'the satellite': 'הלוויין', 'the planners': 'המתכננים', 'the same axes': 'אותם צירים', 'nothing to push against': 'אין במה לדחוף',
  'a point': 'נקודה', 'a clock': 'שעון', 'sets of axes': 'מערכות צירים', 'where it points': 'לאן הוא פונה',
  'IN THIS CHAPTER': 'בפרק הזה', 'Which clock sets the time?': 'איזה שעון קובע את השעה?', "the Earth's clock": 'השעון של כדור הארץ',
  'A direction that does not move': 'כיוון שלא זז', 'a fixed direction': 'כיוון קבוע', 'Where is the satellite?': 'איפה הלוויין?', 'four sets of axes': 'ארבע מערכות צירים',
  'How does it know, how does it turn?': 'איך הוא יודע, ואיך הוא מסתובב?', 'the stars': 'הכוכבים', 'the wheel': 'הגלגל', 'the body': 'הגוף',
  'Where does the Sun shine from?': 'מאיפה השמש מאירה?', 'the orbit': 'המסלול', 'the panels': 'הפאנלים',
  'BY THE END OF THE CHAPTER': 'בסוף הפרק', '7 December 2027': '7 בדצמבר 2027', 'Israel': 'ישראל', 'one moment, one number': 'רגע אחד, מספר אחד',
  'roll': 'גלגול', 'pitch': 'עלרוד', 'yaw': 'סבסוב', 'power': 'חשמל', 'the target is lit': 'המטרה מוארת',
  'BUILT ON WHAT YOU KNOW': 'נשען על מה שכבר למדתם', 'speed and period': 'מהירות וזמן מחזור', 'the orbital plane': 'מישור המסלול', 'track and eclipse': 'עקבת קרקע וליקוי', 'sun-synchronous orbit': 'מסלול הליוסינכרוני',
  'THE COMMAND FILE': 'תיק הפקודה', 'When exactly?': 'מתי בדיוק?', 'In which axes?': 'לפי אילו צירים?', 'Which rotation?': 'איזה סיבוב?',
  'Topic 1': 'נושא 1', 'What time is it?': 'מה השעה?'
});
const SEC = 10.5 * 3600;

/* ------------------------------------------------------------------ A · the command */
const o6fly = (t, o) => chase(Object.assign({ lat: 22, lon: 4, hdg: 62, r: 1.2, u: 0.0075 * t, cam: [3.2, 3.0, 5.6], fov: 40, sun: [0.5, 0.62, 0.45] }, o || {}));
function o6title(t) {
  const g = lin(t, 0, 4.2); o6fly(t, { sat: false, cam: [2.6 + g * 0.6, 2.35 + 1.15 * io(t, 2.2, 2.0), 5.6], sun: [0.42, 0.34, -0.72] });
}
function o6titleTop(t) {
  shade(0.55, 'top');
  rise(t, 0.35, () => say(T('Chapter 6'), 640, 150, 34, C.star, 'center', { ls: '0.1em' }));
  rise(t, 0.55, () => head(T('Time, reference frames and attitude'), 640, 236, 98));
}
function o6cmd(t) {
  const w = o6fly(t, { cam: [3.2, 3.5, 5.6], sat: { dx: SX(270), dy: -70, scale: 0.72 } }), g = w.P(G3.unit(G3.add(w.T.S, w.T.m([HE ? -0.12 : -0.34, 0, HE ? -0.50 : -0.40])))), a = w.B([0.34, -0.34, 1.1]);
  const u = io(t, S('s1') + 1.5, 1.1), up = lin(t, S('s1') + 1.7, 0.9);
  grp(u, () => { pulse(g.x, g.y, t, C.c, 40); }); if (up > 0) { ctx.save(); ctx.globalAlpha *= 0.9; glowLine(g.x, g.y, a.x, a.y, C.c, 3.5, up, [2, 13], -t * 60); ctx.restore(); }
  grp(u, () => say(T('ground station'), g.x, g.y + 46, 32, C.text, 'center', { shadow: 24 }));
  const f = t - cue('s1', 2) - 0.12; if (f > 0 && f < 0.6) { const L = w.B([0, 0, 1.5]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const e = 1 - lin(f, 0, 0.6), gr = ctx.createRadialGradient(L.x, L.y, 0, L.x, L.y, 170); gr.addColorStop(0, rgba('#ffffff', 0.95 * e)); gr.addColorStop(0.25, rgba(C.star, 0.5 * e)); gr.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = gr; ctx.fillRect(L.x - 170, L.y - 170, 340, 340); ctx.restore(); }
}
function o6cmdTop(t) {
  shade(0.45, 'start'); const c0 = cue('s1', 0) - 0.15;
  rise(t, c0, () => cmdCard(64, 118, 520, [lin(t, c0 + 0.5, 0.7), lin(t, cue('s1', 1) - 0.1, 1.2), lin(t, cue('s1', 2) - 0.1, 0.35)]), 60);
}
// the profile: 500 km to scale over the limb, then the camera draws back until the satellite is a dot
function o6globe(t, z) {
  const V0 = G3.ll(10, 15), U0 = G3.unit(G3.ll(55, 119.6)), T0 = trackV(U0, G3.unit(G3.cross(U0, V0)), 1.0785, 0.012 * (t - S('a1'))), up = mixN(1.035, 0.2, z), fov = 2.45 * Math.pow(27 / 2.45, z);
  skyBack(t, { key: 9 }); const P = G3.earth({ cam: G3.add(G3.mul(T0.U, up), T0.R, 6), look: G3.mul(T0.U, up), up: T0.U, fov: fov, sun: T0.m([0.35, 0.75, 0.75]), sky: false, bloom: 0.2 });
  return { P: P, q: P(T0.S), T: T0, z: z };
}
const o6dot = (q, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(q.x, q.y, 6, C.starHot); ctx.restore(); };
function o6prof(t) {
  const st = o6globe(t, io(t, S('a1') + 5.7, 2.6)), k = Math.pow(1 - st.z, 1.6), q = st.q;
  if (k > 0.03) G3.sat({ cam: [3.4, 1.5, 9], fov: 40, sun: [0.35, 0.75, 0.75], dx: q.x - 640, dy: q.y - 360, scale: 0.92 * k + 0.02, bloom: 0.2 });
  o6dot(q, lin(st.z, 0.55, 0.3)); return st;
}
function o6profTop(t, st) {
  const a = 1 - lin(t, S('a1') + 5.5, 0.35), g = st.P(st.T.U), xa = st.q.x - 210, L = HE ? 'right' : 'left', Rt = HE ? 'left' : 'right';      // the satellite flies right in both languages
  if (a > 0) grp(a, () => {
    const p = io(t, cue('a1', 0) - 0.1, 0.7); if (p > 0) { const y0 = st.q.y, y1 = g.y - 3; line(st.q.x, y0 + 74, st.q.x, y1, 'rgba(255,255,255,.55)', 2, [5, 7]); glowArrow(xa, (y0 + y1) / 2, xa, y0 + (y1 - y0) / 2 * (1 - p), C.star, 5); glowArrow(xa, (y0 + y1) / 2, xa, y1 - (y1 - y0) / 2 * (1 - p), C.star, 5); line(xa - 26, y0, xa + 26, y0, C.star, 3); }
    rise(t, cue('a1', 0), () => { big(T('500 km'), T('Altitude'), 92, 330, C.star, L, 76); say(T('altitude to scale'), 92, 392, 26, C.ink2, 'left'); });
    const s = u01(t, cue('a1', 1) - 0.2, 0.8); if (s > 0) glowArrow(st.q.x + 190, st.q.y - 8, st.q.x + 190 + 190 * s, st.q.y - 8, C.b, 7);
    rise(t, cue('a1', 1), () => big(T('almost 8 km/s'), T('Speed'), 1200, 118, C.b, Rt, fitText(T('almost 8 km/s'), 420, 60)));
  });
  rise(t, cue('a1', 2) - 0.25, () => { say(T('alone'), st.q.x, st.q.y - 46, 52, C.star); });
}
function o6three(t) { const st = o6globe(t, 1); o6dot(st.q, 1); shade(0.62 * io(t, S('a2') - 0.3, 0.8), 'all'); }
function o6threeTop(t) {
  const c = cue('a2', 0) - 0.1, y = 150;
  rise(t, S('a2') + 0.05, () => { const s = 1.36; cmdCard(640 - 380, y, 760, [1, 1, 1], [0, 1, 2].map((i) => lin(t, c + i * 0.32, 0.45)), { s: s, a: 0.86 }); }, 60);
}

/* ------------------------------------------------------------------ B · three questions */
function o6q(t, t0, n, s, y) { slide(t, t0, () => { badge(n, X(110), y || 96, 34); head(T(s), X(166), (y || 96) + 4, 88, C.text, AL('left')); }); }
function o6clock(t) { skyBack(t); }
function o6clockTop(t) {
  const c = cue('b1', 0), off = io(t, cue('b2', 0) - 0.25, 0.4), s = SEC + (t - S('b1')) * 1, back = [[-392, 16, 118, -41], [392, 8, 118, 73], [-228, 178, 84, 26], [236, 176, 84, -118]];
  back.forEach(([dx, dy, r, d], i) => { const p = u01(t, c - 0.5 + i * 0.14, 0.5) * (1 - 0.72 * off); if (p > 0) { ctx.save(); ctx.globalAlpha *= p; const k = 0.6 + 0.4 * u01(t, c - 0.5 + i * 0.14, 0.5); clockFace(640 + dx * k, 372 + dy * k, r * k, s + d, { col: C.ink2 }); qm(640 + dx * k, 372 + dy * k, r * 1.05, C.d, p); ctx.restore(); } });
  const u = u01(t, S('b1') + 0.05, 0.7); ctx.save(); ctx.globalAlpha *= clamp(u * 1.5); clockFace(640, 384, 206 * (0.8 + 0.2 * u), s, { wedge: off > 0 ? [s % 60, s % 60 + off] : null, sc: off > 0.5 ? C.d : C.star }); ctx.restore();
  o6q(t, S('b1') + 0.1, 1, 'By which clock?'); if (off > 0) rise(t, cue('b2', 0) - 0.1, () => { rrect(640 - 178, 548, 356, 58, 29); ctx.fillStyle = 'rgba(40,10,24,.88)'; ctx.fill(); say(T('one second off'), 640, 578, 32, C.d); });
}
const o6cam = { x: 520, y: 420, km: 32, hdg: 13 * D2R };
function o6frame(x, y, col, w, dash, fillA) { const h = 5 * o6cam.km; ctx.save(); ctx.translate(x, y); ctx.rotate(o6cam.hdg); if (fillA) { ctx.fillStyle = rgba(col, fillA); ctx.fillRect(-h, -h, 2 * h, 2 * h); } ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 8 * K; ctx.strokeRect(-h, -h, 2 * h, 2 * h); if (!dash) { ctx.lineWidth = w * 2.2; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(i * h, j * (h - 36)); ctx.lineTo(i * h, j * h); ctx.lineTo(i * (h - 36), j * h); ctx.stroke(); }); } ctx.restore(); }
function o6map(t) {           // the port from above, 32 px to a kilometre; the frame is 10 km wide
  const z = 1.0 + 0.02 * lin(t, S('b2'), 6); ctx.save(); ctx.translate(o6cam.x, o6cam.y); ctx.scale(z, z); ctx.translate(-o6cam.x, -o6cam.y); ctx.drawImage(IMG.port, 0, 0, W, H);
  const p = io(t, cue('b2', 1) - 0.35, 1.0), d = 7 * o6cam.km * p, fx = o6cam.x + d * Math.sin(o6cam.hdg), fy = o6cam.y - d * Math.cos(o6cam.hdg), h = 5 * o6cam.km;
  ctx.save(); ctx.beginPath(); ctx.rect(-50, -50, W + 100, H + 100); const c = Math.cos(o6cam.hdg), s = Math.sin(o6cam.hdg), pt = (a, b) => [fx + a * c - b * s, fy + a * s + b * c]; [[-h, -h], [-h, h], [h, h], [h, -h]].forEach((q, i) => { const r = pt(q[0], q[1]); i ? ctx.lineTo(r[0], r[1]) : ctx.moveTo(r[0], r[1]); }); ctx.closePath(); ctx.fillStyle = 'rgba(3,7,20,.58)'; ctx.fill('evenodd'); ctx.restore();
  const tx = Math.sin(o6cam.hdg), ty = -Math.cos(o6cam.hdg); line(o6cam.x - 640 * tx, o6cam.y - 640 * ty, o6cam.x + 640 * tx, o6cam.y + 640 * ty, hx(C.b, 'dd'), 3.5, [14, 12]);
  if (p > 0.02) o6frame(o6cam.x, o6cam.y, 'rgba(255,255,255,.75)', 2.5, [10, 9]);
  o6frame(fx, fy, p > 0.98 ? mix(C.star, C.d, io(t, cue('b2', 2), 0.3)) : C.star, 4);
  const miss = lin(t, cue('b2', 2) - 0.1, 0.3), bl = 0.65 + 0.35 * Math.sin((t - cue('b2', 2)) * 9); circle(o6cam.x, o6cam.y, 34, miss > 0 ? rgba(C.d, bl) : C.c, 5); line(o6cam.x - 50, o6cam.y, o6cam.x - 22, o6cam.y, miss > 0 ? C.d : C.c, 5); line(o6cam.x + 22, o6cam.y, o6cam.x + 50, o6cam.y, miss > 0 ? C.d : C.c, 5);
  if (p > 0.05) { const nx = Math.cos(o6cam.hdg), ny = Math.sin(o6cam.hdg), g = h + 38, x0 = o6cam.x + nx * g, y0 = o6cam.y + ny * g; glowArrow(x0, y0, fx + nx * g, fy + ny * g, C.d, 7); }
  ctx.restore();
}
function o6mapTop(t) {
  shade(0.35, HE ? 'start' : 'end'); rise(t, cue('b2', 1) + 0.1, () => { say(T('7 km'), 976, 286, 112, C.d); say(T('one second off'), 976, 372, 34, C.text); });
  rise(t, cue('b2', 2), () => { glowLine(o6cam.x - 60, o6cam.y, 318, o6cam.y, C.d, 3); say(T('the target'), 306, o6cam.y, 40, C.d, 'right', { shadow: 22 }); });
}
function o6right(t) { skyBack(t, { key: 2 }); const u = t - S('b3'); G3.sat({ cam: [0, 1.6, 9.4], fov: 34, scale: 0.78, q: G3.att(18 * Math.sin(u * 0.7), 14 * Math.sin(u * 0.45 + 1), 30 + 13 * u), sun: [0.5, 0.7, 0.6], shine: 0.1, dy: -40 }); }
function o6rightTop(t) {
  const c = cue('b3', 0) - 0.1, w = u01(t, c, 0.5), a = -0.12 + 1.15 * Math.sin((t - c) * 1.9) * Math.exp(-0.12 * (t - c));
  if (w > 0) { const x0 = 640, y0 = 330, L = 250, x1 = x0 + L * Math.cos(a), y1 = y0 + L * 0.62 * Math.sin(a); grp(w, () => { glowArrow(x0 + 70 * Math.cos(a), y0 + 44 * Math.sin(a), x1, y1, C.star, 9, w); const w1 = measure(T('right?'), F.SN(42)) + 44; glass(x1 + 26, y1 - 32, w1, 64, { r: 16, a: 0.88, edge: rgba(C.star, 0.7) }); say(T('right?'), x1 + 26 + w1 / 2, y1 + 1, 42, C.star, 'center', { shadow: 0 }); }); }
  [['floor', 1], ['north', 2], ['horizon', 3]].forEach(([n, k], i) => {
    const t0 = cue('b3', k) - 0.12, x = X(270 + i * 370); rise(t, t0, () => {
      glass(x - 160, 492, 320, 108, { a: 0.8 }); const ix = x + SX(-98), iy = 546; ctx.save();
      if (i === 0) { for (let k = -2; k <= 2; k++) line(ix + k * 9, iy - 14, ix + k * 20, iy + 22, C.a, 2.5); [-14, -2, 20].forEach((y, j) => line(ix - 20 - j * 10, iy + y, ix + 20 + j * 10, iy + y, C.a, 2.5)); }
      if (i === 1) { circle(ix, iy, 30, C.a, 3); tri([ix, iy - 25], [ix - 9, iy + 2], [ix + 9, iy + 2], C.d); tri([ix, iy + 25], [ix - 9, iy + 2], [ix + 9, iy + 2], C.ink2); }
      if (i === 2) { ctx.beginPath(); ctx.arc(ix, iy + 6, 17, Math.PI, 0); ctx.fillStyle = C.star; ctx.fill(); line(ix - 38, iy + 8, ix + 38, iy + 8, C.a, 4); }
      ctx.restore(); say(T(n), x + SX(42), 547, 42, C.text); strikeOut(x - 138, x + 138, 546, lin(t, t0 + 0.32, 0.25), C.d);
    });
  });
}
function o6agree(t) {
  const u = t - S('b4'), g = io(t, cue('b4', 0) - 0.5, 0.8), sp0 = 1.0 + 0.02 * u, P = G3.earth({ cam: [0, 1.5, 5.6], look: [0, 0, 0], fov: 36, spin: sp0, sun: [0.45, 0.5, 0.8], dy: 44 });
  const O = G3.ring([SX(0.86), 0.42, 0.28], [0.3, 1, -0.8], 1.72), sp = O.at(0.05 * u), gp = G3.unit([SX(-0.62), 0.30, 0.72]), q = P(sp), k = P(gp);
  G3.path3(P, O.pts, C.b, 3, { glow: 6 });
  const B = [[1, 0, 0], [0, 0, -1], [0, 1, 0]], turn = (th, ax) => { const Q0 = G3.Q(ax, th); return B.map((v) => { const w = new THREE.Vector3(...v).applyQuaternion(Q0); return [w.x, w.y, w.z]; }); };
  if (g > 0) { const o = P([0, 0, 0]); [q, k].forEach((e) => line(o.x, o.y, e.x, e.y, rgba(C.text, 0.6 * g), 3, [6, 9], -t * 30)); triadAt(P, [0, 0, 0], B, 1.42, { p: g, w: 8, size: 40 }); }
  G3.sat({ cam: [2.6, 2.2, 9], fov: 36, scale: 0.5, dx: q.x - 640, dy: q.y - 360, sun: [0.45, 0.5, 0.8], bloom: 0.15 });
  triadAt(P, sp, turn(58 * (1 - g), [0.4, 1, 0.3]), 0.55, { w: 6, names: null }); pulse(k.x, k.y, t, C.c, 30); triadAt(P, gp, turn(-66 * (1 - g), [1, 0.5, -0.4]), 0.55, { w: 6, names: null });
  return { q: q, k: k };
}
function o6agreeTop(t, st) {
  rise(t, S('b4') + 0.3, () => say(T('the satellite'), st.q.x + SX(40), st.q.y + 104, 36, C.text)); rise(t, S('b4') + 0.55, () => say(T('the planners'), X(210), st.k.y + 4, 36, C.c));
  rise(t, cue('b4', 0), () => { const x = X(1060); glass(x - 170, 510, 340, 78, { a: 0.82, edge: 'rgba(103,218,178,.8)' }); say(T('the same axes'), x, 551, 38, C.c); });
}
function o6turn(t) {
  skyBack(t, { key: 3 }); const c = cue('b5', 0), w = (t > c ? 1 : 0) * 9 * Math.sin((t - c) * 3.2) * Math.exp(-(t - c) * 0.7);
  G3.sat({ cam: [3.2, 2.2, 7.6], fov: 36, q: G3.att(0, 0, w), sun: [0.5, 0.65, 0.6], shine: 0.15, scale: 0.78, dx: SX(-40), dy: -52 });
}
function o6turnTop(t) {
  o6q(t, S('b5') + 0.05, 3, 'How do you turn?'); const c = cue('b5', 0), p = io(t, c - 0.1, 0.8), k = cue('b5', 1);
  const ox = X(600); arcArrow(ox, 322, 290, 112, -2.7, -0.42, C.star, 8, p); if (p > 0.8) qm(ox + 330, 226, 96, C.star, lin(t, c + 0.5, 0.4));
  const e = u01(t, c + 1.1, 0.5); if (e > 0) grp(e * (1 - 0.35 * io(t, k + 0.7, 0.4)), () => { const x = 1120, y = 356; ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = C.d; ctx.lineWidth = 4; rrect(x - 30, y - 92, 60, 184, 10); ctx.stroke(); ctx.restore(); const h = 26 * Math.sin((t - c) * 4); glowArrow(966 + h * 0.4, y, 1082 + h * 0.4, y, C.d, 7); crossMark(x, y, 2.4, C.d); });
  rise(t, k - 0.1, () => say(T('nothing to push against'), 1036, 486, 32, C.d));
  const r = S('b5') + 0.5; [['By which clock?', 1], ['Right of what?', 2], ['How do you turn?', 3]].forEach(([s, n], i) => rise(t, r + i * 0.14, () => { const x = X(236 + i * 404), w = 384, on = i < 2 ? 1 - 0.45 * lin(t, c - 0.2, 0.4) * (1 - lin(t, k + 0.6, 0.4)) : 1; ctx.globalAlpha *= on; glass(x - w / 2, 524, w, 76, { a: 0.88, edge: 'rgba(244,199,103,.7)', lw: i === 2 && t > c - 0.2 ? 3 : 1.5 }); badge(n, x + SX(-w / 2 + 42), 562, 24); say(T(s), x + SX(-w / 2 + 80), 563, HE ? 29 : 32, C.text, AL('left'), { shadow: 0 }); }));
}

/* ------------------------------------------------------------------ C · from a point to a body; the five topics */
function o6point(t) {
  const u = 0.35 + 0.16 * (t - S('c1')), O = G3.orbit(1.3, 48, 200), sp = O.at(u), up = G3.unit(sp), fw = G3.unit(G3.add(O.at(u + 0.01), sp, -1)), rt = G3.cross(fw, up), z = io(t, cue('c1', 1) - 0.55, 1.75);
  const m = (v) => G3.add(G3.add(G3.mul(fw, v[0]), up, v[1]), rt, v[2]), far = [1.1, 1.5, 4.0], end = [3.2, 3.0, 5.6], L = G3.len(end), dist = Math.exp(mixN(Math.log(3.9), Math.log(0.012), z));
  const nearDir = m(G3.mul(end, 1 / L)), farDir = G3.unit(G3.add(far, sp, -1)), dir = G3.unit(G3.lerp3(farDir, nearDir, io(z, 0, 1))), cam = G3.add(sp, dir, dist), look = G3.lerp3([0, 0.02, 0], sp, io(z, 0, 0.55));
  const P = G3.earth({ cam: cam, look: look, up: G3.unit(G3.lerp3([0, 1, 0], up, z)), fov: mixN(36, 40, z), sun: m([0.5, 0.62, 0.45]), spin: 0.4 }), q = P(sp), ring = 1 - lin(z, 0.35, 0.4);
  grp(ring, () => G3.path3(P, O.pts, C.b, 3.5, { glow: 8 }));
  const s = clamp(0.036 / Math.max(dist, 0.012) * 0.33, 0, 1), k = lin(z, 0.35, 0.3); if (k > 0) grp(k, () => G3.sat({ cam: end, fov: 40, scale: s * 0.78, dx: q.x - 640 + SX(80) * z, dy: q.y - 360 - 54 * z, sun: [0.5, 0.62, 0.45] }));
  grp(1 - lin(z, 0.45, 0.25), () => { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 26 * K; dot(q.x, q.y, 10, C.star); ctx.restore(); }); return { q: q, z: z };
}
function o6pointTop(t, st) {
  const a = 1 - lin(st.z, 0.15, 0.25); if (a > 0) grp(a, () => rise(t, cue('c1', 0) - 0.1, () => { const w = say(T('a point'), st.q.x - 40, st.q.y - 74, 52, C.star); strikeOut(st.q.x - 40 - w / 2 - 10, st.q.x - 40 + w / 2 + 10, st.q.y - 72, lin(t, cue('c1', 1) - 0.45, 0.25)); }));
}
function o6body(t) {
  const c = cue('c2', 2), roll = 20 * io(t, c + 1.0, 1.0), w = chase({ lat: 22, lon: 4, hdg: 62, r: 1.2, u: 0.0075 * t + 0.1, cam: [3.2, 3.0, 5.6], fov: 40, sun: [0.5, 0.62, 0.45], dx: SX(120), dy: -74, sat: { q: G3.att(-roll, 0, 0), scale: 0.74 } }), B = w.B;
  const b = io(t, c - 0.35, 0.7); if (b > 0) { const a = B([0, 0, 1.5]), e = [B([-0.5, -0.5, 4.2]), B([0.5, -0.5, 4.2]), B([0.5, 0.5, 4.2]), B([-0.5, 0.5, 4.2])]; ctx.save(); ctx.globalCompositeOperation = 'lighter'; e.forEach((q, i) => { const n = e[(i + 1) % 4], g = ctx.createLinearGradient(a.x, a.y, (q.x + n.x) / 2, (q.y + n.y) / 2); g.addColorStop(0, rgba(C.star, 0.42 * b)); g.addColorStop(1, rgba(C.star, 0.02)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(q.x, q.y); ctx.lineTo(n.x, n.y); ctx.closePath(); ctx.fill(); }); ctx.restore(); }
  const p = io(t, cue('c2', 1) - 0.2, 0.9); if (p > 0) triadAt(B, [0, 0, 0], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], 2.4, { p: p, w: 8, size: 38 });
  return { B: B, roll: roll };
}
function o6bodyTop(t, st) {
  shade(0.45, 'start'); const L = [['a clock', 0], ['sets of axes', 1], ['where it points', 2]];
  L.forEach(([s, k], i) => slide(t, cue('c2', k) - 0.15, () => { const y = 150 + i * 150, x = X(70), now = t < (k < 2 ? cue('c2', k + 1) - 0.15 : 1e9); grp(now ? 1 : 0.55, () => { const ix = X(124);
    glass(RX(64, 120), y - 60, 120, 120, { a: 0.7, edge: now ? 'rgba(244,199,103,.8)' : undefined }); if (i === 0) clockFace(ix, y, 46, SEC + t, {}); if (i === 1) { glowArrow(ix - 8, y + 14, ix + 40, y + 26, C.b, 5); glowArrow(ix - 8, y + 14, ix - 42, y + 32, C.c, 5); glowArrow(ix - 8, y + 14, ix - 8, y - 42, C.a, 5); }
    if (i === 2) { ctx.save(); ctx.translate(ix - 4, y - 20); ctx.rotate(-20 * D2R * (st.roll / 20)); saticon(0, 0, 1.9, 0, C.text); ctx.fillStyle = rgba(C.star, 0.75); ctx.beginPath(); ctx.moveTo(-4, 14); ctx.lineTo(-20, 66); ctx.lineTo(20, 66); ctx.lineTo(4, 14); ctx.fill(); ctx.restore(); }
    say(T(s), X(208), y, 42, C.text, AL('left')); }); }));
}
/* the header of the five topics: a rail of numbers and the question of the topic */
function o6head(t, k, s) {
  shade(0.6, 'top'); for (let i = 0; i < 5; i++) { const x = X(92 + i * 58); grp(i <= k ? 1 : 0.75, () => badge(i + 1, x, 74, i === k ? 25 : 18, i === k ? C.star : C.ink2, i === k)); }
  slide(t, S('c' + (k + 3)) + 0.02, () => head(T(s), X(388), 80, fit(T(s), 820, 78), C.text, AL('left')));
}
function o6t1(t) {
  const u = t - S('c3'), sp = 0.5 + 0.55 * u + 0.06 * Math.sin(u * 5), P = G3.earth({ cam: [0, 6.6, 0.001], look: [0, 0, 0], up: [1, 0, 0], fov: 30, spin: sp, sun: [0.7, 0.75, -0.5], dx: -320, dy: -8 }), c = P([0, 0, 0]);
  const R0 = 218, wob = io(t, cue('c3', 1) - 0.1, 0.4); circle(c.x, c.y, R0, rgba(C.text, 0.35), 2.5); for (let i = 0; i < 24; i++) { const a = i * 15 * D2R, q = i % 6 === 0; line(c.x + (R0 - (q ? 22 : 11)) * Math.cos(a), c.y + (R0 - (q ? 22 : 11)) * Math.sin(a), c.x + R0 * Math.cos(a), c.y + R0 * Math.sin(a), q ? C.a : rgba(C.text, 0.6), q ? 5 : 2.5); }
  const g = P(G3.spinY([1, 0, 0], sp)), a = Math.atan2(g.y - c.y, g.x - c.x), id = a + 0.24 * wob; if (wob > 0) { ctx.save(); ctx.fillStyle = rgba(C.d, 0.5 * wob); ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.arc(c.x, c.y, R0 - 6, Math.min(a, id), Math.max(a, id)); ctx.closePath(); ctx.fill(); ctx.restore(); line(c.x, c.y, c.x + (R0 - 6) * Math.cos(id), c.y + (R0 - 6) * Math.sin(id), rgba(C.d, wob), 4, [10, 8]); }
  glowArrow(c.x, c.y, c.x + (R0 - 4) * Math.cos(a), c.y + (R0 - 4) * Math.sin(a), C.a, 8); return c;
}
function o6t1Top(t, c) {
  o6head(t, 0, 'Which clock sets the time?'); const s = SEC + (t - S('c3')), k = cue('c3', 0) - 0.2;
  [['UT1', C.a, 0], ['TAI', C.text, 37], ['UTC', C.star, 0]].forEach(([n, col, d], i) => rise(t, k + i * 0.16, () => clockFace(700 + i * 210, 322, 94, s + d, { name: n, col: col })));
  rise(t, cue('c3', 1), () => say(T("the Earth's clock"), c.x, 592, 36, C.a));
}
function o6t2(t) {
  const u = t - S('c4'), P = G3.earth({ cam: [0.4, 1.7, 4.6], look: [0, 0.12, 0], fov: 36, spin: 0.9 + 0.75 * u, sun: [-0.5, 0.35, 0.85], dx: -120, dy: 46 }), p = io(t, cue('c4', 0) - 0.15, 0.9), d = io(t, cue('c4', 1) - 0.35, 0.9);
  const ax0 = P([0, 1.0, 0]), ax1 = P([0, 1.42, 0]); line(ax0.x, ax0.y, ax1.x, ax1.y, C.a, 5); const g = P([0, 1.2, 0]); arcArrow(g.x, g.y, 78, 24, Math.PI * 0.9, -Math.PI * 0.75, C.a, 6, p);
  if (d > 0) { const o = P([0, 0, 0]), e = { x: 1128, y: 236 }, r0 = P(G3.unit([0.92, 0.12, 0.45])); glowArrow(o.x + 0, o.y, e.x, e.y, C.star, 9, d); }
  return { d: d };
}
function o6t2Top(t, st) { o6head(t, 1, 'A direction that does not move'); if (st.d > 0) { grp(st.d, () => sunGlow(1160, 226, 9, 0.9)); rise(t, cue('c4', 1) + 0.05, () => say(T('a fixed direction'), 1010, 392, 44, C.star)); } }
function o6t3(t) {
  const u = t - S('c5'), sp = 0.6 + 0.35 * u, P = G3.earth({ cam: [0, 1.75, 5.2], look: [0, 0, 0], fov: 37, spin: sp, sun: [0.5, 0.5, 0.75], dx: SX(-250), dy: 52 }), O = G3.ring([SX(0.93), 0.32, 0.18], [0.25, 1, -0.75], 1.72), ph = 0.05 * u, s = O.at(ph), q = P(s), f = io(t, cue('c5', 1) - 0.35, 0.9);
  G3.path3(P, O.pts, C.b, 3, { glow: 6 }); const I = [[1, 0, 0], [0, 0, -1], [0, 1, 0]], Ef = [[Math.cos(sp), 0, -Math.sin(sp)], [-Math.sin(sp), 0, -Math.cos(sp)], [0, 1, 0]];
  if (f > 0) { triadAt(P, [0, 0, 0], I, 1.5, { p: f, w: 4.5, dash: 1, names: null }); triadAt(P, [0, 0, 0], Ef, 1.3, { p: f, w: 7, names: null }); }
  G3.sat({ cam: [2.8, 2.4, 9], fov: 36, scale: 0.55, dx: q.x - 640, dy: q.y - 360, q: G3.att(24 * f, 0, 0), sun: [0.6, 0.6, 0.5], bloom: 0.15 });
  const up = G3.unit(s), fw = G3.unit(G3.add(O.at(ph + 0.01), s, -1)), rt = G3.cross(fw, up); if (f > 0) { const a = 24 * D2R, dn = G3.mul(up, -1); triadAt(P, s, [fw, rt, dn], 0.72, { p: f, w: 4, dash: 1, names: null }); triadAt(P, s, [fw, G3.add(G3.mul(rt, Math.cos(a)), dn, Math.sin(a)), G3.add(G3.mul(dn, Math.cos(a)), rt, -Math.sin(a))], 0.6, { p: f, w: 6, names: null }); }
  return { q: q, f: f, o: P([0, 0, 0]) };
}
function o6t3Top(t, st) {
  o6head(t, 2, 'Where is the satellite?'); const a = 1 - lin(t, cue('c5', 1) - 0.4, 0.3); qm(st.q.x, st.q.y - 96, 104, C.star, lin(t, cue('c5', 0) - 0.1, 0.4) * a);
  rise(t, cue('c5', 1) - 0.05, () => { const x = X(1046); say('4', x, 400, 150, C.star); say(T('four sets of axes'), x, 508, 40, C.text); });
}
function o6t4(t) {
  const c = cue('c6', 1), v = t - c, on = clamp(v / 1.2), wh = v > 0 ? 9 * v * on : 0, yaw = v > 0 ? -16 * v * on : 0, x = io(t, c - 0.6, 0.6); skyBack(t, { key: 4 });
  const B = G3.sat({ cam: [4.0, 3.6, 5.6], fov: 34, q: G3.att(0, 0, yaw), xray: x, wheel: [wh, 0, 0], sun: [0.45, 0.8, 0.5], shine: 0.2, scale: 0.8, dy: 6, dx: SX(40) }); return { B: B, x: x, v: v };
}
function o6t4Top(t, st) {
  o6head(t, 3, 'How does it know, how does it turn?'); const k = cue('c6', 0) - 0.15, a = 1 - lin(t, cue('c6', 1) - 0.7, 0.3), p = io(t, k, 0.7), S0 = [[1044, 170], [1090, 214], [1150, 186], [1120, 262], [1186, 250]];
  if (a > 0 && p > 0) grp(a, () => { const h = st.B([0.32, 0.55, -1.02]); S0.forEach(([x, y], i) => sunGlow(x, y, 4 + (i % 2) * 2, p)); ctx.save(); ctx.strokeStyle = rgba(C.a, 0.8 * p); ctx.lineWidth = 2.5; ctx.beginPath(); [0, 1, 2, 4, 3, 1].forEach((i, j) => (j ? ctx.lineTo(...S0[i]) : ctx.moveTo(...S0[i]))); ctx.stroke(); ctx.restore(); [0, 4].forEach((i) => glowLine(h.x, h.y, S0[i][0], S0[i][1], rgba(C.a, 0.85), 2.5, p)); say(T('the stars'), 1110, 316, 34, C.a); });
  if (st.x > 0) { const o = st.B([0, 0, 0.12]); arcArrow(o.x, o.y, 112, 50, -2.7, 2.0, C.star, 8, io(t, cue('c6', 1) - 0.1, 0.7)); arcArrow(o.x, o.y + 40, 320, 128, 2.3, 0.7, C.a, 9, io(t, cue('c6', 1) + 0.15, 0.7));
    rise(t, cue('c6', 1), () => { say(T('the wheel'), X(210), 330, 40, C.star); say(T('the body'), X(210), 440, 40, C.a); }); }
}
function o6t5(t) { skyBack(t, { key: 5 }); sunGlow(X(1130), 186, 24, io(t, S('c7'), 0.8)); }
function o6t5Top(t) {
  o6head(t, 4, 'Where does the Sun shine from?'); const w = 356, y = 252, h = 338, xs = [0, 1, 2].map((i) => X(232 + i * 408)), nm = ['the orbit', 'the panels', 'the target'];
  xs.forEach((x, i) => ghostCard(t, cue('c7', i) - 0.25, x - w / 2, y, w, h));
  xs.forEach((x, i) => rise(t, cue('c7', i) - 0.25, () => {
    clipCard(x - w / 2, y, w, h, () => {
      if (i === 0) { const sg = HE ? -1 : 1, sh = ctx.createLinearGradient(x, 0, x - sg * 178, 0); sh.addColorStop(0, 'rgba(196,172,242,.55)'); sh.addColorStop(1, 'rgba(196,172,242,.10)'); ctx.fillStyle = sh; ctx.fillRect(Math.min(x, x - sg * 178), y + 56, 178, 144); const P = globeStill('o6orb', x, y + 128, 74, { cam: [0, 0.4, 3.4], sun: [sg, 0.1, 0.05], spin: -0.8 }); const O = G3.orbit(1.62, 28, 90); G3.path3(P, O.pts, C.b, 4, { back: 0.35 }); const q = P(O.at(1.1 * (t - S('c7')))); if (!q.hid) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(q.x, q.y, 9, C.star); ctx.restore(); } for (let k = 0; k < 3; k++) glowArrow(x + sg * 172, y + 82 + k * 44, x + sg * 118, y + 82 + k * 44, C.star, 4.5); }
      if (i === 1) { const sg = HE ? -1 : 1; G3.sat({ cam: [6.2, 2.0, sg * 4.4], look: [0, 0, 0], fov: 30, scale: 0.56, dx: x - 640, dy: y + 150 - 360, sun: [1, 0.6, sg * 0.35], bloom: 0.3 }); for (let k = 0; k < 3; k++) glowArrow(x + sg * (166 - k * 74), y + 16, x + sg * (112 - k * 74), y + 76, C.star, 4.5); }
      if (i === 2) { ctx.drawImage(IMG.port, 960, 380, 330, 243, x - w / 2, y, w, 262); const sg = HE ? -1 : 1, bx = x + sg * 20, by = y + 196; ctx.save(); ctx.fillStyle = 'rgba(2,4,14,.62)'; ctx.beginPath(); ctx.moveTo(bx - 26, by); ctx.lineTo(bx + 26, by); ctx.lineTo(bx - sg * 96 + 20, by + 34); ctx.lineTo(bx - sg * 96 - 26, by + 34); ctx.closePath(); ctx.fill(); ctx.restore(); const g = ctx.createLinearGradient(bx - 26, 0, bx + 26, 0); g.addColorStop(HE ? 1 : 0, '#54617e'); g.addColorStop(HE ? 0 : 1, '#ffe7b0'); ctx.fillStyle = g; ctx.fillRect(bx - 26, by - 118, 52, 118); ctx.fillStyle = 'rgba(8,14,32,.75)'; for (let a = 0; a < 3; a++) for (let b = 0; b < 6; b++) ctx.fillRect(bx - 19 + a * 14, by - 108 + b * 18, 9, 10); for (let k = 0; k < 2; k++) glowArrow(x + sg * (168 - k * 4), y + 18 + k * 56, x + sg * 78, y + 66 + k * 56, C.star, 4.5); }
    }); const g = ctx.createLinearGradient(0, y + h - 96, 0, y + h - 40); g.addColorStop(0, 'rgba(8,14,34,0)'); g.addColorStop(1, 'rgba(8,14,34,.95)'); ctx.save(); rrect(x - w / 2 + 1, y + h - 96, w - 2, 95, 22); ctx.fillStyle = g; ctx.fill(); ctx.restore(); say(T(nm[i]), x, y + h - 36, 38, C.text);
  }, 50));
}

/* ------------------------------------------------------------------ D · what you will be able to do */
function o6bar(t, s, col) { say(T(s), 640, 62, 28, col || C.star, 'center', { ls: '0.12em' }); }
function o6conv(t) { skyBack(t, { key: 6 }); }
function o6convTop(t) {
  const c = cue('d1', 0) - 0.35, n = cue('d1', 1) - 1.75, k = io(t, n - 0.2, 0.6), y = mixN(286, 214, k), r = mixN(138, 92, k), xa = X(mixN(330, 330, k)), xb = X(950), p = io(t, c, 1.1);
  const sec = SEC + (t - S('d1'));
  rise(t, S('d1') - 0.1, () => { clockFace(xa, y, r, sec, { name: '' }); say('10:30', xa, y + r + 50, mixN(64, 48, k), C.text); say(T('Israel'), xa, y + r + 50 + mixN(52, 40, k), 32, C.ink2); });
  glowArrow(X(mixN(500, 460, k)), y, X(mixN(780, 820, k)), y, C.star, 8, p); if (p > 0.4) grp(lin(p, 0.4, 0.5), () => say(HE ? 'פחות שעתיים' : '−2 hours', 640, y - 40, 38, C.star));
  rise(t, c + 0.3, () => { clockFace(xb, y, r, sec - 7200 * io(t, c + 0.3, 1.1), { col: C.a }); say('08:30', xb, y + r + 50, mixN(64, 48, k), C.text); say('UTC', xb, y + r + 50 + mixN(52, 40, k), 32, C.a); });
  if (k > 0) rise(t, n, () => { glass(270, 446, 740, 142, { a: 0.85, edge: 'rgba(244,199,103,.8)' }); const u = u01(t, n + 0.1, 0.9), v = (61746 + 0.3542 * 1).toFixed(4), s = (61746.3542 * (0.96 + 0.04 * u)).toFixed(4), z = (u >= 1 ? v : s).replace(/^(\d\d)(\d\d\d)/, '$1,$2'); say(ltr('MJD ' + z), 640, 502, 66, C.star); say(T('7 December 2027') + '  ·  ' + T('one moment, one number'), 640, 560, 28, C.text); });
}
const o6rpy = (t) => { const g = (k, d) => { const a = lin(t, cue('d2', k) - 0.12, d); return Math.sin(a * Math.PI) * (a < 1 ? 1 : 0); }; return [30 * g(1, 0.75), 24 * g(2, 0.62), 34 * g(3, 0.95)]; };
function o6ang(t) {
  const [r, p, y] = o6rpy(t), w = chase({ lat: 16, lon: 40, hdg: 58, r: 1.2, u: 0.0075 * (t - S('d2')), cam: [4.2, 3.0, 5.4], fov: 38, sun: [0.55, 0.6, 0.45], dx: SX(-190), dy: -56, sat: { q: G3.att(r, p, y), scale: 0.72 } });
  const a = io(t, cue('d2', 0) - 0.2, 0.9); triadAt(w.B, [0, 0, 0], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], 2.5, { p: a, w: 8, size: 40 });
}
function o6angTop(t) {
  [['roll', C.b, 'X'], ['pitch', C.c, 'Y'], ['yaw', C.a, 'Z']].forEach(([s, col, ax], i) => slide(t, cue('d2', 0) + 1.5 + i * 0.2, () => { const y = 190 + i * 132, x0 = RX(884, 330), on = t > cue('d2', i + 1) - 0.12, now = on && (i === 2 || t < cue('d2', i + 2) - 0.12); glass(x0, y - 52, 330, 104, { a: now ? 0.92 : 0.66, edge: on ? hx(col, 'ee') : undefined, lw: now ? 3.5 : 1.5 }); const cx = X(942); arcArrow(cx, y, 32, 32, -2.6, 1.6, col, 5.5, 1, now ? (t - cue('d2', i + 1)) * 5 : 0); say(ax, cx, y + 1, 28, col); say(T(s), X(1006), y, 44, on ? C.text : C.ink2, AL('left')); }, 60));
}
function o6sun(t) {
  chase({ lat: 26, lon: -18, hdg: 70, r: 1.2, u: 0.0075 * (t - S('d3')), cam: [6.0, 3.5, SX(3.6)], fov: 38, sun: [0.7, 0.62, SX(-0.35)], dx: 0, dy: -96, sat: { scale: 0.74 } }); const p = io(t, cue('d3', 0) - 0.25, 0.7); sunGlow(X(1140), 110, 30, p);
  for (let k = 0; k < 4; k++) { const x = X(1000 - k * 62), y = 96 + (k % 2) * 14; glowArrow(x, y, x - SX(104), y + 74, C.star, 5, lin(p, 0.3 + k * 0.1, 0.4)); }
}
function o6sunTop(t) {
  const a = cue('d3', 1) - 0.2, b = cue('d3', 2) - 0.35;
  rise(t, a, () => { const x0 = RX(72, 400), y0 = 452, f = io(t, a + 0.2, 1.3); glass(x0, y0, 400, 138, { a: 0.85, edge: 'rgba(102,220,158,.7)' }); const bx = RX(104, 128); ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 4; rrect(bx, y0 + 38, 118, 62, 10); ctx.stroke(); ctx.fillStyle = C.text; ctx.fillRect(bx + 121, y0 + 56, 8, 26); const g = ctx.createLinearGradient(bx, 0, bx + 118, 0); g.addColorStop(0, '#2fae74'); g.addColorStop(1, C.ok); ctx.fillStyle = g; rrect(bx + 7, y0 + 45, 104 * (0.12 + 0.88 * f), 48, 5); ctx.fill(); ctx.restore(); say(T('power'), X(272), y0 + 70, 46, C.text, AL('left')); });
  rise(t, b, () => { const x0 = RX(728, 480), y0 = 452, f = io(t, b + 0.15, 0.8), cx = X(806), cy = y0 + 69; glass(x0, y0, 480, 138, { a: 0.85, edge: 'rgba(244,199,103,.7)' }); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, 54, 0, 7); ctx.clip(); ctx.drawImage(IMG.port, 860, 700, 360, 360, cx - 56, cy - 56, 112, 112); ctx.fillStyle = 'rgba(2,5,18,' + (0.82 * (1 - f)).toFixed(3) + ')'; ctx.fillRect(cx - 60, cy - 60, 120, 120); ctx.restore(); circle(cx, cy, 54, mix(C.ink2, C.star, f), 4); say(T('the target is lit'), X(880), cy + 1, HE ? 42 : 38, C.text, AL('left')); });
}
function o6know(t) { skyBack(t, { key: 7 }); }
function o6knowTop(t) {
  o6bar(t, 'BUILT ON WHAT YOU KNOW'); const w = 276, h = 400, y = 158, nm = ['speed and period', 'the orbital plane', 'track and eclipse', 'sun-synchronous orbit'];
  nm.forEach((s, i) => ghostCard(t, cue('d4', i) - 0.25, X(181 + i * 306) - w / 2, y, w, h));
  nm.forEach((s, i) => rise(t, cue('d4', i) - 0.25, () => {
    const x = X(181 + i * 306), cy = y + 146; clipCard(x - w / 2, y, w, h, () => {
      const ck = 'o6k' + (i === 3 ? 3 : 0);
      if (i === 2) { const mw = 520, off = ((t * 9) % mw); ctx.save(); ctx.drawImage(IMG.day, 0, 0, IMG.day.width, IMG.day.height, x - w / 2 - 110, y, mw, 260); ctx.fillStyle = 'rgba(4,8,24,.30)'; ctx.fillRect(x - w / 2, y, w, 262); const n = ctx.createLinearGradient(x + 10, 0, x + 100, 0); n.addColorStop(0, 'rgba(3,6,20,0)'); n.addColorStop(1, 'rgba(3,6,20,.80)'); ctx.fillStyle = n; ctx.fillRect(x - w / 2, y, w, 262); const Y = (v) => cy - 16 + 74 * Math.sin(v); ctx.shadowColor = C.b; ctx.shadowBlur = 8 * K; ctx.strokeStyle = C.b; ctx.lineWidth = 5; ctx.beginPath(); for (let v = 0; v <= 60; v++) { const X0 = x - w / 2 + w * v / 60; v ? ctx.lineTo(X0, Y(X0 / 58)) : ctx.moveTo(X0, Y(X0 / 58)); } ctx.stroke(); const u = x - w / 2 + ((t - S('d4')) * 34) % w; dot(u, Y(u / 58), 11, C.star); ctx.restore(); }
      else { const P = globeStill(ck, x, cy, 78, { cam: [0.7, 1.0, 3.2], sun: i === 3 ? [1, 0.3, 0.2] : [0.7, 0.5, 0.7], spin: i === 3 ? 2.2 : 0.3 }), O = i === 1 ? G3.orbit(1.5, 58, 10) : i === 3 ? G3.orbit(1.38, 97, 45) : G3.orbit(1.45, 20, 60), u = 1.0 * (t - S('d4')) + i;
        if (i === 1) { ctx.save(); ctx.fillStyle = rgba(C.b, 0.22); ctx.beginPath(); O.pts.forEach((v, k) => { const q = P(v); k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill(); ctx.restore(); }
        G3.path3(P, O.pts, C.b, 4.5, { back: 0.35 }); const q = P(O.at(u)); if (!q.hid) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(q.x, q.y, 10, C.star); ctx.restore(); if (i === 0) { const e = P(G3.add(O.at(u), G3.add(O.at(u + 0.1), O.at(u), -1), 6)); glowArrow(q.x, q.y, e.x, e.y, C.star, 5.5); } } if (i === 3) sunGlow(x + 104, y + 48, 13, 1); }
    });
    line(x - w / 2 + 24, y + 278, x + w / 2 - 24, y + 278, 'rgba(190,215,255,.25)', 1.5); fitLines(T(s), F.SN(32), w - 40).forEach((l, k, A) => say(l, x, y + 338 + (k - (A.length - 1) / 2) * 42, fitText(l, w - 28, 32), C.text, 'center', { shadow: 0 }));
  }, 50));
}
function o6file(t) { o6fly(t, { u: 0.0075 * (t - S('d5')) + 0.3, sat: { cam: [3.2, 3.0, 5.6], dx: SX(400), dy: -80, scale: 0.6 } }); shade(0.5, 'start'); }
function o6fileTop(t) {
  const c = cue('d5', 0) - 0.3; rise(t, c, () => cmdCard(64, 34, 520, [1, 1, 1], null, { s: 0.92 }), 50);
  rise(t, c + 0.9, () => { const x0 = RX(64, 700), y0 = 300; glass(x0, y0, 700, 300, { a: 0.88 }); say(T('THE COMMAND FILE'), X(98), y0 + 36, 28, C.a, AL('left'), { ls: '0.12em', shadow: 0 }); });
  [['When exactly?', C.star], ['In which axes?', C.c], ['Which rotation?', C.b]].forEach(([s, col], i) => { const y = 390 + i * 72, u = u01(t, cue('d5', i + 1) - 0.2, 0.5), z = u01(t, c + 1.0 + i * 0.12, 0.4); if (z <= 0) return; grp(z, () => { badge(i + 1, X(122), y, 24, col, u > 0.2); line(X(196 + measure(T(s), F.SN(37))), y + 16, X(730), y + 16, u > 0 ? hx(col, 'dd') : 'rgba(182,190,204,.4)', 3, [4, 9]); }); slide(t, cue('d5', i + 1) - 0.2, () => say(T(s), X(166), y, HE ? 37 : 36, C.text, AL('left')), -30); });
}
function o6end(t) {
  skyBack(t, { key: 8 }); const u = io(t, S('d6') - 0.2, 1.6), z = io(t, cue('d6', 0) - 0.3, 1.0); clockFace(640, mixN(330, 236, z), mixN(210, 170, z) * (0.9 + 0.1 * u), SEC + (t - S('d6')), {});
}
function o6endTop(t) { rise(t, cue('d6', 0) - 0.35, () => say(T('Topic 1'), 640, 452, 34, C.star, 'center', { ls: '0.1em' })); rise(t, cue('d6', 0) - 0.15, () => head(T('What time is it?'), 640, 540, 124)); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() {
    G3.init(); Object.keys(STILL).forEach((k) => delete STILL[k]);
  },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), c0 = cue('s1', 0) - 0.55, cut = cue('b2', 0) + 0.45, T1 = S('T1') + 0.2, T2 = S('T2') + 0.35, T3 = S('T3') + 0.25;
    scene(t, 0, c0, o6title, o6titleTop, { first: 1 });
    scene(t, c0, S('a1') - 0.1, keep(o6cmd), use(o6cmdTop));
    scene(t, S('a1') - 0.1, S('a2') + 0.05, keep(o6prof), use(o6profTop));
    scene(t, S('a2') + 0.05, T1, o6three, o6threeTop, { d: 0.3 });
    scene(t, T1, cut, o6clock, o6clockTop);
    scene(t, cut, S('b3') - 0.1, o6map, o6mapTop, { d: 0.45 });
    scene(t, S('b3') - 0.1, S('b4') - 0.05, keep(o6right), use(o6rightTop));
    scene(t, S('b4') - 0.05, S('b5') - 0.05, keep(o6agree), use(o6agreeTop));
    scene(t, S('b5') - 0.05, T2, keep(o6turn), use(o6turnTop));
    scene(t, T2, S('c2') + 0.35, keep(o6point), use(o6pointTop));
    scene(t, S('c2') + 0.35, S('c3') - 0.05, keep(o6body), use(o6bodyTop), { d: 0.35 });
    scene(t, S('c3') - 0.05, S('c4') - 0.05, keep(o6t1), use(o6t1Top), { d: 0.5 });
    scene(t, S('c4') - 0.05, S('c5') - 0.05, keep(o6t2), use(o6t2Top), { d: 0.5 });
    scene(t, S('c5') - 0.05, S('c6') - 0.05, keep(o6t3), use(o6t3Top), { d: 0.5 });
    scene(t, S('c6') - 0.05, S('c7') - 0.05, keep(o6t4), use(o6t4Top), { d: 0.5 });
    scene(t, S('c7') - 0.05, T3, o6t5, o6t5Top, { d: 0.5 });
    scene(t, T3, S('d2') - 0.05, o6conv, o6convTop);
    scene(t, S('d2') - 0.05, S('d3') - 0.05, keep(o6ang), use(o6angTop));
    scene(t, S('d3') - 0.05, S('d4') - 0.05, keep(o6sun), use(o6sunTop));
    scene(t, S('d4') - 0.05, S('d5') + 0.15, o6know, o6knowTop);
    scene(t, S('d5') + 0.15, S('d6') - 0.05, keep(o6file), use(o6fileTop));
    scene(t, S('d6') - 0.05, DUR + 5, o6end, o6endTop);
    // titles that stay while the pictures under them change
    const keepTitle = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), fn); };
    keepTitle(S('b3') + 0.05, S('b5') - 0.05, () => o6q(t, S('b3') + 0.05, 2, 'Right of what?'));
    keepTitle(T3 + 0.2, S('d4') - 0.05, () => o6bar(t, 'BY THE END OF THE CHAPTER'));
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages({ port: 'assets/port.jpg', day: 'assets/earth-day.jpg' })]); };
window.VIDEO = VIDEO;
