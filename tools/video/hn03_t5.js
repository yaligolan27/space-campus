/* Space engineering, chapter 3, topic 5 video ("without the Sun"), second version, built by METHOD.md: three questions with quiet time to
   think, a worked example, a recall at the end. On hq.js, space3d.js and hn03_kit.js. Rows and cue words: hn03_t5_script.py. Every word on
   screen is Hebrew in every narration language, so the words here are laid out from the right, without L2() and X(); only cues and row
   times drive the pictures, never the seconds of one voice.
   Computed or true to scale: the bars of a6 (870 kg and 18 tons), the decay of plutonium-238 in b4-b5 (half-life 87.7 years), the 200
   squares of b7 (10 W each), the bar of c3 (135 of 400 kg). Diagrams, not to scale: the fuel cell, the atoms, the two materials, the
   reactor. What is left of the gases is asked in the text, so the fuel cell here does not show it. Names here start with a5_. */
'use strict';
const a5_sky = (k) => (t) => skyBack(t, { key: k });

/* ------------------------------------------------------------------ pictures of this topic */
function a5_rover(x, y, s, t) {      // a rover seen from its side, about 230 px long at s = 1: its generator is at the back, on the left
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#8d9ab3'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-72, 44); ctx.lineTo(-40, 6); ctx.lineTo(8, 40); ctx.moveTo(-30, 12); ctx.lineTo(60, 18); ctx.lineTo(78, 44); ctx.stroke();
  const g = ctx.createLinearGradient(0, -34, 0, 14); g.addColorStop(0, '#f2f5fa'); g.addColorStop(1, '#93a0b8'); ctx.fillStyle = g; rrect(-58, -30, 142, 42, 6); ctx.fill(); ctx.fillStyle = '#2a3654'; rrect(-50, -10, 126, 14, 4); ctx.fill(); line(58, -30, 58, -84, '#c5cfe0', 7); rrect(38, -102, 46, 22, 5); ctx.fillStyle = '#e8edf6'; ctx.fill(); dot(72, -91, 6, '#1b2743'); line(84, -12, 112, -26, '#aeb9cd', 7); line(112, -26, 120, 6, '#aeb9cd', 6);
  ctx.save(); ctx.translate(-76, -28); ctx.rotate(-0.5); for (let i = -2; i <= 2; i++) { ctx.fillStyle = '#4a5570'; ctx.fillRect(-26 + (i + 2) * 12, -22, 5, 44); } rrect(-30, -13, 60, 26, 5); ctx.fillStyle = '#28324c'; ctx.fill(); ctx.strokeStyle = '#aeb9cd'; ctx.lineWidth = 2.5; ctx.stroke(); [-14, 2, 18].forEach((q) => rtgPellet3(q, 0, 6, (t || 0) + q)); ctx.restore();
  [-72, 8, 78].forEach((q) => { dot(q, 50, 19, '#1c2540'); circle(q, 50, 17, '#aab6ca', 5); dot(q, 50, 5, '#aab6ca'); }); ctx.restore();
}
function a5_probe(x, y, s, t) {      // a probe of the outer planets: a big dish, a body, and a generator on a boom
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(10, 12, 96, 44, '#aeb9cd', 5); line(10, 12, -84, 62, '#8d9ab3', 4); ctx.save(); ctx.translate(100, 46); ctx.rotate(0.36); rrect(-26, -13, 52, 26, 4); ctx.fillStyle = '#28324c'; ctx.fill(); ctx.strokeStyle = '#aeb9cd'; ctx.lineWidth = 2.5; ctx.stroke(); [-14, 0, 14].forEach((q) => rtgPellet3(q, 0, 5.5, (t || 0) + q)); ctx.restore();
  ctx.fillStyle = '#b07a2c'; rrect(-26, -4, 52, 34, 5); ctx.fill(); const g = ctx.createLinearGradient(-60, -60, 60, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8a97b0'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-66, -40); ctx.quadraticCurveTo(0, 24, 66, -40); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -40, 66, 13, 0, 0, 7); ctx.fillStyle = '#c9d2e2'; ctx.fill(); line(0, -40, 0, -68, '#e6ecf6', 4); dot(0, -70, 6, '#e6ecf6'); ctx.restore();
}
function a5_tank(x, y, w, h, col, s, n) { ctx.save(); const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, mix(col, '#ffffff', 0.35)); g.addColorStop(0.45, mix(col, '#000000', 0.1)); g.addColorStop(1, mix(col, '#000000', 0.6)); rrect(x - w / 2, y - h / 2, w, h, w * 0.44); ctx.fillStyle = g; ctx.shadowColor = 'rgba(0,2,10,.7)'; ctx.shadowBlur = 20 * K; ctx.fill(); ctx.restore(); say(n, x, y, 60, '#ffffff', 'center'); if (s) lab3(s, x, y + h / 2 + 34, mix(col, '#ffffff', 0.3), 'center', 34); }
function a5_kettle(x, y, s, t) {     // an electric kettle, about 100 px wide at s = 1; t moves its steam
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = ctx.lineJoin = 'round'; for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= 0.6 * Math.min(1, u * 5) * (1 - u); ctx.strokeStyle = '#e6ecf6'; ctx.lineWidth = 5; const q = (i - 1) * 15, y0 = -62 - 44 * u; ctx.beginPath(); ctx.moveTo(q, y0); ctx.bezierCurveTo(q - 10, y0 - 10, q + 10, y0 - 18, q, y0 - 28); ctx.stroke(); ctx.restore(); }
  ctx.strokeStyle = '#6d7890'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(34, -34); ctx.bezierCurveTo(74, -36, 72, 30, 38, 28); ctx.stroke(); const g = ctx.createLinearGradient(-44, 0, 44, 0); g.addColorStop(0, '#f4f7fc'); g.addColorStop(0.5, '#aeb9cd'); g.addColorStop(1, '#6d7890'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-28, -44); ctx.lineTo(-56, -26); ctx.lineTo(-38, -10); ctx.lineTo(-44, 44); ctx.lineTo(44, 44); ctx.lineTo(30, -44); ctx.closePath(); ctx.fill(); rrect(-30, -54, 62, 12, 5); ctx.fillStyle = '#39435c'; ctx.fill(); rrect(-50, 44, 100, 12, 5); ctx.fill(); ctx.save(); ctx.shadowColor = HEAT; ctx.shadowBlur = 12 * K; dot(0, 50, 4, HEAT); ctx.restore(); ctx.restore();
}
const a5_hold = (t, q, end) => (t > S(q) && t < end ? S(q) : t);          // nothing moves while a question is open

/* ------------------------------------------------------------------ S · the question of the topic, and the way there */
function a5_title(t) { skyBack(t, { key: 6 }); sunGlow(1120, 96, 5, 0.6); a5_probe(250, 520, 1.35, t); }
function a5_titleTop(t) { title3(t, 'פרק 3 · נושא 5', 'בלי השמש', 'מה מפעיל חללית בחושך?', cue('s1', 0) - 1.6); }
function a5_way(t) {
  rise(t, S('s2') + 0.1, () => head('שלושה מסעות', 640, 108, 104, C.text));
  [[C.a, 'שבוע אחד'], [HEAT, '40 שנה'], [C.star, 'הלוויין שלנו']].forEach(([col, s], i) => { const x = 1040 - i * 400, y = 316; tile3(t, cue('s2', i) - 0.5, x - 180, 200, 360, 300, col, () => {
    if (i === 0) [-1, 0, 1].forEach((q) => person3(x + q * 76, y + 4 + Math.abs(q) * 8, 1.7, q ? C.ink2 : C.text)); if (i === 1) a5_probe(x, y + 6, 1.1, t); if (i === 2) { [-1, 1].forEach((q) => { line(x + q * 24, y, x + q * 40, y, '#aeb9cd', 6); panel3(x + (q > 0 ? 40 : -136), y - 38, 96, 76, 4, 3, { lw: 2 }); }); const g = ctx.createLinearGradient(x - 28, 0, x + 28, 0); g.addColorStop(0, '#f0b65a'); g.addColorStop(1, '#8a5518'); ctx.save(); ctx.fillStyle = g; rrect(x - 28, y - 46, 56, 92, 6); ctx.fill(); ctx.restore(); dot(x, y + 14, 12, '#1a2238'); circle(x, y + 14, 12, '#c9d3e4', 3); }
    say(s, x, 452, 52, col, 'center', { shadow: 0 }); }); });
}

/* ------------------------------------------------------------------ A · one week with a crew */
function a5_week(t) {
  const k = cue('a1', 0), w = cue('a2', 0), o = [1, 2, 3].map((i) => cue('a2', i)), z = a5_hold(t, 'AQ', S('a3')); rise(t, S('a1') + 1.4, () => { [-1, 0, 1].forEach((q) => person3(1080 + q * 56, 120 + Math.abs(q) * 6, 1.15, q ? C.ink2 : C.text)); say('שבוע אחד בחלל', 832, 120, 42, C.text); }); rise(t, k - 2.6, () => num3('14,000', 'ואט', 420, 116, C.star, 96));
  for (let i = 0; i < 7; i++) rise(t, k - 0.6 + i * 0.16, () => a5_kettle(1108 - i * 156, 296, 0.95, z + i * 0.37)); rise(t, w - 1.6, () => { ctx.save(); rrect(50, 380, 1180, 104, 20); ctx.fillStyle = 'rgba(7,12,28,.5)'; ctx.fill(); ctx.restore(); batt3(1080, 400, 100, 62, 1, { lie: 1, col: C.c }); say('רק סוללות:', 960, 432, 40, C.text); });
  [['טון', 740], ['5 טון', 470], ['18 טון', 200]].forEach(([s, x], i) => rise(t, o[i] - 0.3, () => pill3(s, x, 432, C.star, { size: 46 }))); ask3(t, w - 0.4, 'כמה הן ישקלו?', { end: S('a3') });
}
function a5_heavy(t) {
  const c = cue('a3', 0), n = cue('a3', 1), p = io(t, n - 1.6, 0.8); rise(t, c - 0.3, () => num3('18', 'טון', 900, 210, C.d, 210)); rise(t, c + 0.6, () => say('של סוללות, לשבוע אחד', 900, 356, 44, C.text));
  rise(t, S('a3') + 0.05, () => batt3(180, 110, 240, 360, 1, { col: C.c })); if (p > 0) grp(p, () => { ctx.save(); ctx.beginPath(); rrect(184, 114, 232, 352, 28); ctx.clip(); ctx.fillStyle = 'rgba(6,12,28,.55)'; ctx.fillRect(180, 110, 240, 360); ctx.restore(); for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (lin(t, n - 1.4 + (j * 3 + i) * 0.08, 0.2) > 0) bolt3(230 + i * 70, 158 + j * 66, 0.72, C.star); }); rule3(t, n - 0.3, 'כל האנרגיה נמצאת בפנים', { col: C.c, mark: 0 });
}
function a5_fuel(t) {
  const g = cue('a4', 0), f = cue('a4', 1), nf = cue('a5', 0), wi = cue('a5', 1), x0 = 480, x1 = 800, y0 = 214, y1 = 440, T = t * 0.42, run = lin(t, nf - 1.4, 0.6);
  rise(t, f - 1.0, () => { glass(x0, y0, x1 - x0, y1 - y0, { a: 0.85, edge: 'rgba(205,218,240,.8)', lw: 3, r: 14 }); [x0 + 16, x1 - 62].forEach((x) => { ctx.save(); rrect(x, y0 + 14, 46, y1 - y0 - 28, 8); const gr = ctx.createLinearGradient(x, 0, x + 46, 0); gr.addColorStop(0, '#99a4bc'); gr.addColorStop(1, '#4c5364'); ctx.fillStyle = gr; ctx.fill(); for (let y = y0 + 34; y < y1 - 26; y += 26) for (let i = 0; i < 2; i++) dot(x + 14 + 18 * i, y + 8 * i, 4, 'rgba(10,16,34,.5)'); ctx.restore(); }); ctx.save(); ctx.fillStyle = 'rgba(169,150,240,.20)'; ctx.fillRect(x0 + 62, y0 + 14, x1 - x0 - 124, y1 - y0 - 28); ctx.restore(); });
  rise(t, f - 0.2, () => say('תא דלק', 640, 478, 52, C.star)); const mol = (x, y, r, c) => { [-1, 1].forEach((q) => ball3(x + q * r * 0.72, y, r, '#ffffff', c, mix(c, '#000000', 0.65))); }, pipe = lin(t, f - 0.6, 0.5);
  if (pipe > 0) grp(pipe, () => { [[x1, 1064], [216, x0]].forEach(([a, b]) => { line(a, 326, b, 326, '#7f8ba6', 26); line(a, 326, b, 326, '#131d38', 18); }); }); rise(t, g - 0.3, () => a5_tank(1140, 326, 150, 220, C.a, 'מימן', 'H')); rise(t, g + 0.7, () => a5_tank(140, 326, 150, 220, '#8fa3c4', 'חמצן', 'O'));
  if (pipe > 0) grp(pipe, () => { for (let i = 0; i < 5; i++) { const u = (T + i / 5) % 1; mol(1058 - u * (1054 - x1), 326, 9, C.a); mol(222 + u * (x0 - 226), 326, 10, '#e6ecf6'); } });
  // the electrons leave the hydrogen side, are stopped in the middle, and take the wire
  if (run > 0) grp(run, () => { for (let i = 0; i < 4; i++) { const u = (t * 0.55 + i * 0.25) % 1, y = y0 + 48 + i * 44, x = x1 - 70 - 58 * Math.sin(Math.PI * u); ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 12 * K; dot(x, y, 9, C.a); ctx.restore(); } line(668, y0 + 16, 668, y1 - 16, C.d, 4, [10, 8]); });
  const w = [[x1 - 39, y0 + 14], [x1 - 39, 110], [640, 110], [x0 + 39, 110], [x0 + 39, y0 + 14]], on = lin(t, wi - 0.4, 0.5); rise(t, wi - 1.9, () => { flow3(w, t, C.a, { on: on, v: 150, w: 8, r: 8 }); bulb3(640, 104, 0.88, lin(t, wi + 0.3, 0.5)); lab3('אלקטרונים', x1 + 4, 110, C.a, 'left', 36); });
  const k = 1 - lin(t, wi + 0.4, 0.3); if (k > 0) grp(k, () => rise(t, nf - 0.2, () => pill3('בלי להבה', 640, 548, C.text, { size: 40 }))); rule3(t, wi + 0.7, 'האלקטרונים בחוט הם החשמל', { y: 552, mark: 0, col: C.a });
}
function a5_gas(t) {
  const c = cue('a6', 0), yb = 480, k = 380 / 18000; line(60, yb, 1220, yb, 'rgba(205,218,240,.6)', 3); rise(t, S('a6') + 0.05, () => { bar3(320, yb, 220, 18000 * k, C.d); num3('18', 'טון', 320, 290, '#ffffff', 84); lab3('סוללות', 320, yb + 40, C.text, 'center', 42); say('אותו שבוע בחלל:', 880, 120, 48, C.text); });
  rise(t, c - 0.35, () => { bar3(880, yb, 220, 870 * k, C.a); num3('870', 'ק״ג', 880, yb - 104, C.a, 150); lab3('גזים', 880, yb + 40, C.text, 'center', 42); });
}
function a5_end(t) {
  const d = cue('a7', 0), y = cue('a7', 1), lv = 1 - io(t, S('a7') + 0.3, 1.5), k = 1 - lin(t, d - 1.1, 0.35), P = [['ימים', d - 0.5, 1], ['שבועות', d + 0.2, 1], ['שנים', y - 0.6, 0]]; if (k > 0) grp(k, () => { [[1000, C.a, 'H'], [800, '#8fa3c4', 'O']].forEach(([x, col, n]) => { a5_tank(x, 300, 140, 280, '#33405e', '', ''); ctx.save(); rrect(x - 70, 160, 140, 280, 60); ctx.clip(); ctx.globalAlpha *= 0.85; ctx.fillStyle = col; ctx.fillRect(x - 70, 440 - 280 * lv, 140, 280 * lv); ctx.restore(); say(n, x, 300, 60, '#ffffff'); }); flow3([[720, 300], [440, 300]], t, C.a, { on: lv > 0.02 ? 1 : 0, v: 160, w: 10, r: 9 }); bulb3(340, 290, 1.7, lin(lv, 0.02, 0.2)); rise(t, S('a7') + 1.7, () => say('הגז נגמר, והחשמל נגמר', 640, 530, 46, C.d)); });
  rise(t, d - 0.9, () => { src3('fuel', 780, 100, 1.2, 0); say('תא דלק', 580, 100, 60, C.text); }); P.forEach(([s, t0, ok], i) => tile3(t, t0, 1040 - i * 400 - 180, 190, 360, 300, ok ? C.c : C.d, (x, yy) => { if (ok) checkMark(x, 310, 5.4, C.c); else crossMark(x, 310, 5.2, C.d); say(s, x, 430, 56, C.text, 'center', { shadow: 0 }); }));
}

/* ------------------------------------------------------------------ B · forty years, far from the Sun */
function a5_far(t) { const z = a5_hold(t, 'BQ', S('b3')); skyBack(z, { key: 6 }); sunGlow(1130, 130, 6, 0.8); a5_probe(480, 330, 2.0, z); }
function a5_farTop(t) {
  const y = cue('b1', 0), s = cue('b1', 1), c = cue('b2', 0); rise(t, y - 0.3, () => num3('40', 'שנה', 930, 300, C.star, 150)); rise(t, s - 1.6, () => { say('השמש: רק כוכב בהיר', 1000, 196, 38, C.text); }); rise(t, S('b1') + 1.2, () => say('הרחק מעבר לצדק', 930, 410, 40, C.ink2)); ask3(t, c - 0.3, 'מה נשאר חם 40 שנה, בלי לשרוף?', { end: S('b3'), y: 546 });
}
const A5A = (() => { const q = prng(11), out = []; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const x = (i - 4) * 46 + (j % 2 ? 23 : 0) + 6 * (q() - 0.5), y = (j - 4) * 41 + 6 * (q() - 0.5); if (Math.hypot(x, y) < 196) out.push({ x: x, y: y, at: q(), a: q() * TAU3 }); } return out; })();
function a5_atoms(t) {
  const i0 = cue('b3', 0), h = cue('b3', 1), cx = 330, cy = 290, heat = lin(t, i0 + 1.5, 6); ctx.save(); const g = ctx.createRadialGradient(cx, cy, 40, cx, cy, 300); g.addColorStop(0, rgba(HEAT, 0.55 * heat)); g.addColorStop(1, rgba(HEAT, 0)); ctx.fillStyle = g; ctx.fillRect(cx - 300, cy - 300, 600, 600); ctx.restore();
  rise(t, S('b3') + 0.05, () => A5A.forEach((q) => { const td = i0 + 1.4 + q.at * 17, u = lin(t, td, 0.9), gone = t > td, x = cx + q.x, y = cy + q.y; ball3(x, y, 18, gone ? '#e8d6c8' : '#fff1c4', gone ? '#a8705a' : C.star, gone ? '#4a2a22' : '#6b430c'); if (u > 0 && u < 1) { const d = 26 + 190 * u; ctx.save(); ctx.globalAlpha *= 1 - u; circle(x, y, 18 + 46 * u, '#ffffff', 4); line(x + Math.cos(q.a) * (d - 34), y + Math.sin(q.a) * (d - 34), x + Math.cos(q.a) * d, y + Math.sin(q.a) * d, '#ffffff', 3); dot(x + Math.cos(q.a) * d, y + Math.sin(q.a) * d, 8, '#ffffff'); ctx.restore(); } }));
  rise(t, i0 - 0.3, () => head('חומר רדיואקטיבי', 890, 170, 112, C.star)); rise(t, i0 + 1.5, () => { say('האטומים מתפרקים מעצמם,', 890, 290, 44, C.text); say('אחד אחרי השני', 890, 348, 44, C.text); }); rule3(t, h - 0.4, 'כל אטום מחמם מעט את החומר', { col: HEAT, mark: 0 });
}
const A5G = plot3({ x0: 150, y0: 100, x1: 800, y1: 420, xmin: 0, xmax: 120, ymin: 0, ymax: 1.04 });
function a5_half(t) {                     // the heat of plutonium-238, computed
  const p = cue('b4', 0), h = cue('b4', 1), n = cue('b4', 2), m = cue('b5', 0), s5 = S('b5'), f = (v) => Math.pow(2, -v / 87.7), w = 1050, five = lin(t, s5 - 0.1, 0.35); rise(t, S('b4') + 0.02, () => { A5G.frame('שנים', 'החום שנשאר'); [0, 40, 88, 120].forEach((v) => A5G.tick(v, String(v), 'x')); [0.5, 1].forEach((v) => A5G.tick(v, Math.round(v * 100) + '%', 'y')); });
  A5G.path(A5G.fn(f, 0, 120), C.star, 7, io(t, p + 0.2, 1.8)); rise(t, p - 0.2, () => say('פלוטוניום', w, 130, 60, C.star));
  rise(t, h - 0.3, () => { const a = 1 - 0.6 * five; grp(a, () => { line(A5G.X(88), A5G.y1, A5G.X(88), A5G.Y(0.5), C.a, 3, [8, 7]); line(A5G.x0, A5G.Y(0.5), A5G.X(88), A5G.Y(0.5), C.a, 3, [8, 7]); dot(A5G.X(88), A5G.Y(f(88)), 13, '#ffffff'); lab3('נשאר חצי', A5G.X(88) + 6, A5G.Y(0.5) - 44, C.a, 'center', 40); }); });
  if (five < 1) grp(1 - five, () => { rise(t, h - 0.2, () => num3('88', 'שנים', w, 240, C.a, 110)); rise(t, n - 0.3, () => { say('זמן', w, 340, 48, C.text); say('מחצית החיים', w, 396, 48, C.text); }); });
  if (five > 0) grp(five, () => { line(A5G.X(40), A5G.y1, A5G.X(40), A5G.Y(f(40)), C.c, 4, [8, 7]); ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 18 * K; dot(A5G.X(40), A5G.Y(f(40)), 15, C.c); ctx.restore(); num3('40', 'שנה', w, 250, C.c, 110); }); rule3(t, m - 0.3, 'יותר משני שלישים מהחום', { y: 552 });
}
function a5_couple(t) {
  const h = cue('b6', 0), c = cue('b6', 1), v = cue('b6', 2), xh = 890, xc = 390, y = 230, jo = S('b6') + 2.0; rise(t, S('b6') + 0.05, () => { say('חום', 780, 66, 52, HEAT); glowArrow(700, 66, 590, 66, C.ink2, 5); say('חשמל?', 480, 66, 52, C.star); });
  const leg = (dy, c0, t0) => { const p = io(t, t0, 0.6); if (p > 0) { const g = ctx.createLinearGradient(xh, 0, xc, 0), hot = lin(t, h - 0.1, 0.6); g.addColorStop(0, mix(c0, HEAT, 0.85 * hot)); g.addColorStop(0.5, c0); g.addColorStop(1, mix(c0, '#0b1430', 0.25)); ctx.save(); ctx.fillStyle = g; rrect(xh - (xh - xc) * p, y + dy - 32, (xh - xc) * p, 64, 12); ctx.fill(); ctx.restore(); } }; leg(-60, '#9a86d8', jo - 0.9); leg(60, '#d9a04a', jo - 0.5);
  rise(t, jo, () => { ctx.save(); ctx.fillStyle = '#dfe6f2'; rrect(xh - 4, y - 92, 42, 184, 10); ctx.fill(); ctx.restore(); }); rise(t, jo - 0.2, () => say('חומר אחד', 640, y - 60, 36, '#ffffff'), 12); rise(t, jo + 0.2, () => say('חומר שני', 640, y + 60, 36, NAVY, 'center', { shadow: 0 }), 12);
  rise(t, h - 0.2, () => { ctx.save(); const g = ctx.createRadialGradient(xh + 90, y, 20, xh + 90, y, 180); g.addColorStop(0, rgba(HEAT, 0.8)); g.addColorStop(1, rgba(HEAT, 0)); ctx.fillStyle = g; ctx.fillRect(xh - 90, y - 180, 360, 360); ctx.restore(); [-56, 0, 56].forEach((q) => { const u = (t * 0.8 + q * 0.01 + 1) % 1; glowArrow(xh + 150 - 14 * u, y + q, xh + 62 - 14 * u, y + q, HEAT, 7); }); say('חם', xh + 100, y + 134, 52, HEAT); }); rise(t, c - 0.2, () => say('קר', xc + 60, y + 134, 52, C.a));
  rise(t, v - 1.0, () => { const x = 190, on = io(t, v - 0.2, 0.7); flow3([[xc, y - 60], [x, y - 60], [x, y - 58]], t, C.a, { on: on, v: 120 }); flow3([[x, y + 58], [x, y + 60], [xc, y + 60]], t, C.a, { on: on, v: 120 }); dot(x, y, 60, '#101a34'); circle(x, y, 58, C.text, 5); ctx.save(); ctx.beginPath(); ctx.arc(x, y + 14, 42, Math.PI * 1.15, Math.PI * 1.85); ctx.strokeStyle = C.ink2; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); const a = Math.PI * (1.2 + 0.4 * on); line(x, y + 14, x + 40 * Math.cos(a), y + 14 + 40 * Math.sin(a), C.star, 5); rise(t, v - 0.1, () => say('מתח קטן', x, y + 134, 48, C.star)); });
  rise(t, jo - 0.2, () => grp(1 - lin(t, v + 0.5, 0.3), () => say('שני חומרים, מחוברים בקצה', 640, 460, 42, C.text))); rule3(t, v + 0.9, 'שום דבר לא זז');
}
function a5_mars(t) { ctx.save(); const g = ctx.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#2b1712'); g.addColorStop(0.55, '#8a4a2c'); g.addColorStop(0.72, '#b96b3f'); g.addColorStop(0.73, '#7c3f24'); g.addColorStop(1, '#2c130b'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720); ctx.restore(); const q = prng(7); for (let i = 0; i < 46; i++) { const y = 535 + 170 * q(), s = 0.3 + (y - 535) / 150; ctx.save(); ctx.globalAlpha *= 0.55; ctx.fillStyle = q() > 0.5 ? '#54281a' : '#9c5836'; ctx.beginPath(); ctx.ellipse(q() * 1280, y, 26 * s * (0.4 + q()), 9 * s, 0, 0, 7); ctx.fill(); ctx.restore(); } ctx.save(); ctx.fillStyle = 'rgba(30,10,4,.5)'; ctx.beginPath(); ctx.ellipse(340, 566, 230, 18, 0, 0, 7); ctx.fill(); ctx.restore(); a5_rover(340, 440, 1.7, t); shade(0.45, 'all'); shade(0.4, 'top'); }
function a5_marsTop(t) {                  // one square is 10 W
  const c = cue('b7', 0), h = c - 3.4, x = 900, n = 20, g = 27, w = n * g, x0 = x - w / 2, y0 = 170; rise(t, S('b7') + 2.4, () => say('Perseverance, על מאדים', 340, 130, 42, C.text)); rise(t, h, () => { num3('2,000', 'ואט של חום', x, 110, HEAT, 84); for (let i = 0; i < 200; i++) { const el = i < 11 && t > c - 0.15, a = lin(t, h + (i % n) * 0.03, 0.25); if (a > 0) { ctx.save(); ctx.globalAlpha *= a * (t > c - 0.15 && !el ? 0.45 : 1); ctx.fillStyle = el ? C.star : HEAT; if (el) { ctx.shadowColor = C.star; ctx.shadowBlur = 14 * K; } rrect(x0 + (n - 1 - (i % n)) * g + 2, y0 + Math.floor(i / n) * g + 2, g - 4, g - 4, 4); ctx.fill(); ctx.restore(); } } });
  rise(t, c - 0.25, () => num3('110', 'ואט של חשמל', x, 510, C.star, 104));
}
function a5_gen(t) {
  const y = cue('b8', 0), r = cue('b8', 1), s = S('b8'), P = [['עשרות שנים', y - 0.4], ['בלי שמש', y + 0.6], ['בלי תיקונים', r - 0.4]]; rise(t, s + 0.05, () => { src3('rtg', 960, 140, 2.3, t); say('הגנרטור הזה:', 700, 110, 46, C.text); }); rise(t, s + 0.8, () => pill3('חלש', 640, 184, C.d, { size: 40 })); rise(t, s + 1.4, () => pill3('יקר', 480, 184, C.d, { size: 40 }));
  P.forEach(([n, t0], i) => tile3(t, t0, 1040 - i * 400 - 180, 270, 360, 220, C.c, (x) => { checkMark(x, 340, 4.2, C.c); say(n, x, 440, 48, C.text, 'center', { shadow: 0 }); }));
}

/* ------------------------------------------------------------------ C · our satellite, near the Earth */
function a5_swap(t) {
  const n = cue('c1', 0), w = cue('c1', 1), z = a5_hold(t, 'CQ', S('c3')); tile3(t, S('c1') + 1.2, 690, 90, 500, 390, C.a, (x) => { [-1, 1].forEach((q) => { line(x + q * 34, 190, x + q * 56, 190, '#aeb9cd', 6); panel3(x + (q > 0 ? 56 : -186), 142, 130, 96, 4, 3, {}); }); const g = ctx.createLinearGradient(x - 36, 0, x + 36, 0); g.addColorStop(0, '#f0b65a'); g.addColorStop(1, '#8a5518'); ctx.save(); ctx.fillStyle = g; rrect(x - 36, 130, 72, 120, 7); ctx.fill(); ctx.restore(); dot(x, 208, 15, '#1a2238'); circle(x, 208, 15, '#c9d3e4', 3); say('הלוויין שלנו צריך', x, 316, 42, C.text, 'center', { shadow: 0 }); rise(t, n - 0.25, () => num3('240', 'ואט', x, 406, C.a, 104)); });
  tile3(t, n + 1.0, 90, 90, 500, 390, HEAT, (x) => { src3('rtg', x, 188, 1.9, z); say('גנרטור אחד', x, 316, 42, C.text, 'center', { shadow: 0 }); rise(t, w - 2.8, () => num3('110', 'ואט', x + 120, 406, C.star, 80)); rise(t, w - 0.25, () => num3('45', 'ק״ג', x - 116, 406, HEAT, 80)); }); ask3(t, cue('c2', 0) - 0.4, 'להחליף בגנרטורים?', { end: S('c3') });
}
function a5_three(t) {
  const k = cue('c3', 0), h = cue('c3', 1), r = cue('c4', 0), x0 = 180, W = 920; [0, 1, 2].forEach((i) => rise(t, S('c3') + 0.9 + i * 0.35, () => { const x = 1080 - i * 210; src3('rtg', x, 150, 1.6, t + i); num3('45', 'ק״ג', x, 250, C.text, 48); })); rise(t, k - 0.25, () => { say('=', 520, 170, 80, C.text); num3('135', 'ק״ג', 290, 170, HEAT, 120); });
  rise(t, h - 1.4, () => { const p = io(t, h - 0.4, 0.8) * 135 / 400; ctx.save(); rrect(x0, 356, W, 70, 12); ctx.fillStyle = 'rgba(120,140,180,.28)'; ctx.fill(); ctx.strokeStyle = 'rgba(205,218,240,.6)'; ctx.lineWidth = 2.5; ctx.stroke(); if (p > 0) { ctx.fillStyle = HEAT; ctx.shadowColor = HEAT; ctx.shadowBlur = 16 * K; rrect(x0 + W * (1 - p), 356, W * p, 70, 12); ctx.fill(); } ctx.restore(); say('הלוויין כולו: 400 ק״ג', x0 + W * 0.33, 391, 38, C.text); }); rise(t, h - 0.2, () => say('שליש', x0 + W * (1 - 0.169), 391, 44, NAVY, 'center', { shadow: 0 }));
  rule3(t, r - 0.4, 'ליד כדור הארץ השמש כמעט תמיד מנצחת', { col: C.star });
}
function a5_when(t) {
  const c = [0, 1, 2].map((k) => cue('c5', k)), T = [['רחוקה מדי', 'מעבר לצדק', C.b, (x, y) => { sunGlow(x + 100, y - 50, 6, 0.7); ball3(x - 40, y + 6, 62, '#fff0d8', '#d2a47a', '#5a3a26'); }], ['נעלמת לשבועות', 'הלילה על הירח', C.e, (x, y) => { ball3(x, y, 78, '#f4f6fa', '#a9b2c2', '#3a4358'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, 79, 0, 7); ctx.clip(); ctx.fillStyle = 'rgba(4,7,18,.86)'; ctx.beginPath(); ctx.ellipse(x + 44, y, 96, 116, 0, 0, 7); ctx.fill(); ctx.restore(); }], ['הרבה הספק', 'צוות, לזמן קצר', C.star, (x, y) => { [-1, 0, 1].forEach((q) => person3(x + q * 62, y + 34, 1.35, C.text)); bolt3(x, y - 58, 1.0, C.star); }]];
  rise(t, S('c5') + 0.05, () => head('מתי מוותרים על השמש?', 640, 100, 92, C.text)); T.forEach(([a, b, col, fn], i) => tile3(t, c[i] - 0.5, 1044 - i * 404 - 185, 176, 370, 390, col, (x, y) => { fn(x, y - 60); say(a, x, y + 88, fitText(a, 330, 46), col); say(b, x, y + 142, fitText(b, 330, 34), C.text); }));
}
function a5_core(t) {
  const r = cue('c6', 0), y = cue('c6', 1), s = S('c6'); rise(t, s + 0.05, () => { [['אלפי ואטים', 0.2], ['במשך שנים', 1.4], ['בלי שמש', 2.4]].forEach(([n, d], i) => rise(t, s + d, () => { checkMark(1130, 130 + i * 74, 1.7, C.c); say(n, 1090, 130 + i * 74, 46, C.text, 'right'); })); });
  rise(t, r - 0.9, () => { src3('react', 400, 220, 3.4, t); }); rise(t, r - 0.2, () => head('כור גרעיני', 400, 434, 104, C.star)); rise(t, y - 0.3, () => { say('1965', 950, 400, 110, C.a, 'center', { shadow: 24 }); say('כור אמריקני במסלול', 950, 478, 38, C.text); });
}

/* ------------------------------------------------------------------ E, F · now you, from memory */
function a5_rec1(t) {
  const c = cue('e1', 0), an = cue('e2', 0) - 0.2, k = io(t, an, 0.4), z = a5_hold(t, 'EQ', an); rise(t, S('e1') + 0.1, () => head('עכשיו תורכם, בלי להסתכל אחורה', 640, 92, 84, C.star)); [['batt', 'סוללה', C.c], ['fuel', 'תא דלק', C.a], ['rtg', 'פלוטוניום', HEAT]].forEach(([s, n, col], i) => { const x = 1040 - i * 400; tile3(t, c + 0.9 + i * 0.7, x - 180, 166, 360, 290, col, () => grp(i === 1 ? 1 : 1 - 0.6 * k, () => { src3(s, x, 276, 1.7, z); say(n, x, 402, 48, C.text, 'center', { shadow: 0 }); }), { on: i === 1 ? k : 0 }); });
  ask3(t, c - 0.5, 'צוות, עשרה ימים: מה לוקחים?', { y: 530, end: an }); rule3(t, an + 0.1, 'תא דלק: הרבה הספק, לזמן קצר', { y: 530 });
}
function a5_rec2(t) {
  const c = [cue('f1', 0), cue('f1', 1)], an = cue('f2', 0) - 0.15, k = io(t, an, 0.4), z = a5_hold(t, 'FQ', an); rise(t, S('f1') + 0.05, () => head('ועוד אחת', 640, 82, 96, C.star)); rise(t, S('f1') + 0.7, () => { src3('rtg', 1000, 236, 2.4, z); num3('2,000', 'ואט של חום', 1000, 396, HEAT, 72); }); rise(t, c[0] - 0.9, () => { glowArrow(810, 236, 700, 236, C.ink2, 6); bolt3(600, 236, 1.4, C.star); say('חשמל', 600, 320, 44, C.star); });
  [['1,000', 170, c[0]], ['100', 340, c[1]]].forEach(([v, y, a], i) => tile3(t, a - 0.4, 110, y - 74, 370, 148, i ? C.c : C.star, () => grp(i ? 1 : 1 - 0.65 * k, () => num3(v, 'ואט', 295, y, i && k > 0.5 ? C.c : C.text, 80)), { on: i ? k : 0 })); ask3(t, c[0] - 0.7, 'כמה ואט של חשמל?', { end: an }); rule3(t, an + 0.1, 'כ-100. השאר נשאר חום');
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, s3 = a5_sky(3), s5 = a5_sky(5), s4 = a5_sky(4);
    scene(t, 0, q('s2'), a5_title, a5_titleTop, { first: 1 });
    scene(t, q('s2'), q('a1'), s3, a5_way, D);
    scene(t, q('a1'), q('a3'), s3, a5_week, D);
    scene(t, q('a3'), q('a4'), s3, a5_heavy, D);
    scene(t, q('a4'), q('a6'), s5, a5_fuel, D);
    scene(t, q('a6'), q('a7'), s3, a5_gas, D);
    scene(t, q('a7'), q('b1'), s3, a5_end, D);
    scene(t, q('b1'), q('b3'), a5_far, a5_farTop, D);
    scene(t, q('b3'), q('b4'), s5, a5_atoms, D);
    scene(t, q('b4'), q('b6'), s3, a5_half, D);
    scene(t, q('b6'), q('b7'), s5, a5_couple, D);
    scene(t, q('b7'), q('b8'), a5_mars, a5_marsTop, D);
    scene(t, q('b8'), q('c1'), s3, a5_gen, D);
    scene(t, q('c1'), q('c3'), s3, a5_swap, D);
    scene(t, q('c3'), q('c5'), s3, a5_three, D);
    scene(t, q('c5'), q('c6'), s3, a5_when, D);
    scene(t, q('c6'), q('e1'), s5, a5_core, D);
    scene(t, q('e1'), q('f1'), s4, a5_rec1, D);
    scene(t, q('f1'), q('g1'), s4, a5_rec2, D);
    scene(t, q('g1'), DUR + 5, s4, (z) => close3(z, 'g1', END3), D);
    steps3(t, [['a1', 'b1', 'שאלה 1 מתוך 3'], ['b1', 'c1', 'שאלה 2 מתוך 3'], ['c1', 'e1', 'שאלה 3 מתוך 3']]); thinks3(t);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
