/* Space engineering, chapter 3, topic 2 summary video ("the solar cell"): the scenes, on hq.js, space3d.js and hn03_kit.js. Rows and cue
   words: hn03_t2_script.py. Computed or true to scale: the energies of the photons (1240 / nm) in a3 and on the ladder of a4-a7, the
   spectrum of b1 with what silicon keeps of every colour, the cell's curves and their best points at 28, 75 and -80 C (N3.cell), the areas
   of the two panels in b4 (3.9 and 1.9 m2). Names here start with a2_. */
'use strict';
const a2_sky = (k) => (t) => skyBack(t, { key: k });
function a2_col(nm) {                     // the colour a wavelength is drawn in; infrared, which has none, is a dark red
  const P = [[380, '#9b5cff'], [430, '#6f6bff'], [470, '#3f8dff'], [510, '#3fd9b0'], [550, '#6fe45a'], [585, '#ffe24a'], [620, '#ff9a3c'], [665, '#ff4b3e'], [760, '#c93434'], [1100, '#9a3a36'], [2500, '#6f3a40']];
  if (nm <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (nm <= P[i][0]) return mix(P[i - 1][1], P[i][1], (nm - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return P[P.length - 1][1];
}

/* ------------------------------------------------------------------ S, A1-A3 · the cell, photons, colour */
function a2_title(t) { craft3(t, { cam: [-4.6, 3.1, 4.9], look: [0, 0, 1.4], fov: 34, wing: 24 + 1.5 * t, key: 3.4 }); }
function a2_titleTop(t) { title3(t, L2('Chapter 3 · Topic 2 · Summary', 'פרק 3 · נושא 2 · סיכום'), L2('The solar cell', 'התא הסולרי'), L2('Why is most of the light lost?', 'למה רוב האור הולך לאיבוד?'), cue('s1', 0)); }
function a2_hand(x, y, s, a) {            // an open hand under the cell, (x, y) the middle of the palm
  grp(a, () => { ctx.save(); ctx.translate(x, y); ctx.scale(SX(s), s); ctx.lineCap = 'round'; const g = ctx.createLinearGradient(-120, -200, 120, 200); g.addColorStop(0, '#e9bd98'); g.addColorStop(1, '#a8714f'); ctx.strokeStyle = g; ctx.fillStyle = g; ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 24 * K; rrect(-104, -92, 208, 236, 66); ctx.fill(); ctx.shadowBlur = 0; [[-78, -70, -98, -196, 46], [-26, -80, -32, -232, 48], [28, -80, 34, -222, 47], [78, -66, 96, -182, 42], [92, 70, 176, -22, 50]].forEach(([a0, b0, a1, b1, w]) => { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a0, b0); ctx.lineTo(a1, b1); ctx.stroke(); }); rrect(-74, 110, 148, 120, 20); ctx.fill(); ctx.restore(); });
}
function a2_cell(t) {
  const x = X(420), c1 = cue('a1', 1); a2_hand(x, 380, 1.0, lin(t, c1 - 0.3, 0.5)); rise(t, S('a1') + 0.05, () => { ctx.save(); ctx.shadowColor = 'rgba(0,2,10,.8)'; ctx.shadowBlur = 30 * K; cell3(x - 118, 206 + 6 * Math.sin(t * 1.3), 236, 190, { sheen: 0.9 }); ctx.restore(); });
  const w = X(720), A = AL('left'); rise(t, cue('a1', 0) - 0.1, () => { const s = L2('a solar cell', 'תא סולרי'); head(s, w, 220, 124, C.star, A); say(L2('a thin slice of semiconductor', 'פרוסה דקה של מוליך למחצה'), w, 318, 36, C.text, A); }); rise(t, c1 + 0.9, () => { const s = L2('no moving parts', 'בלי חלקים נעים'); pill3(s, w, 422, C.c, { size: 38, al: A }); });
}
function a2_rain(t) {
  const c0 = cue('a2', 0), c1 = cue('a2', 1), x = 640; rise(t, S('a2') + 0.05, () => { ctx.save(); ctx.shadowColor = 'rgba(0,2,10,.8)'; ctx.shadowBlur = 30 * K; cell3(x - 190, 420, 380, 140, { sheen: 0.7, n: 9 }); ctx.restore(); });
  const k = 1 - lin(t, c1 - 0.5, 0.35); grp(k * lin(t, c0 - 0.3, 0.3), () => { dev3('heat', x, 270, 3.0, HEAT); const p = io(t, c0 + 0.45, 0.4); if (p > 0) { line(x - 96, 344, x - 96 + 192 * p, 344 - 150 * p, C.d, 14); } say(L2('not heat', 'לא חום'), X(860), 270, 56, HEAT, AL('left')); });
  if (t > c1 - 0.6) { const q = t - c1 + 0.6; [[-150, 470, 0], [-70, 620, 0.38], [0, 540, 0.76], [80, 700, 1.14], [150, 430, 1.5]].forEach(([dx, nm, d], i) => { const u = ((q - d) / 1.35); if (u > 0) { const p = u % 1.35; photon3(x + dx - 60, 60, x + dx, 424, p, a2_col(nm), { amp: 13, w: 5 }); if (p > 0.96 && p < 1.3) { const f = (p - 0.96) / 0.34; grp(1 - f, () => circle(x + dx, 432, 10 + 34 * f, C.star, 4)); } } }); rise(t, c1 - 0.15, () => { const s = L2('photons', 'פוטונים'); head(s, X(950), 230, 120, C.star); say(L2('packets of light', 'מנות של אור'), X(950), 322, 38, C.text); }); }
}
function a2_colors(t) {
  const c0 = cue('a3', 0), c1 = cue('a3', 1); rise(t, S('a3') + 0.02, () => { const s = L2('color sets the energy', 'הצבע קובע את האנרגיה'); head(s, 640, 78, 84); });
  [[450, L2('blue', 'כחול')], [650, L2('red', 'אדום')], [1000, L2('infrared', 'תת-אדום')]].forEach(([nm, n], i) => { const y = 200 + i * 150, col = a2_col(nm), eV = 1240 / nm; slide(t, c0 - 0.1 + i * 0.35, () => { glass(90, y - 62, 1100, 126, { a: 0.7 }); say(n, X(130), y, 42, nm > 800 ? '#e0817a' : mix(col, '#ffffff', 0.25), AL('left')); const xa = RX(340, 340); ctx.save(); ctx.beginPath(); ctx.rect(xa, y - 60, 340, 120); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 14 * K; ctx.beginPath(); for (let x = 0; x <= 340; x += 3) { const v = y + 30 * Math.sin((x / (nm * 0.075) - t * 1.1) * TAU3); x ? ctx.lineTo(xa + x, v) : ctx.moveTo(xa, v); } ctx.stroke(); ctx.restore();
      const w = 400 * (eV / 2.756) * io(t, c1 - 0.25 + i * 0.35, 0.8); if (w > 2) { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16 * K; rrect(RX(740, w), y - 24, w, 48, 12); ctx.fill(); ctx.restore(); } }); });
  rise(t, c1 - 0.2, () => lab3(L2('energy', 'אנרגיה'), X(1160), 112, C.star, AL('right'), 32));
}

/* ------------------------------------------------------------------ A4-A7 · the gap: heights on the ladder are true, 112 px to an electron-volt */
const A2G = { x: 60, w: 740, y0: 470, k: 112, gap: 1.12 };
function a2_electron(x, y, r, col) { ctx.save(); ctx.shadowColor = col || C.a; ctx.shadowBlur = 18 * K; ball3(x, y, r || 14, '#ffffff', col || C.a, mix(col || C.a, '#000000', 0.55)); ctx.restore(); }
function a2_gap(t) {
  const G = A2G, x0 = RX(G.x, G.w), yf = G.y0 - G.gap * G.k, mid = x0 + G.w / 2, c0 = cue('a4', 0), c1 = cue('a4', 1), R = [['a5', 1000], ['a6', 1500], ['a7', 400]];
  rise(t, S('a4') + 0.05, () => { let g = ctx.createLinearGradient(0, G.y0, 0, G.y0 + 100); g.addColorStop(0, rgba(C.a, 0.42)); g.addColorStop(1, rgba(C.a, 0.10)); ctx.fillStyle = g; rrect(x0, G.y0, G.w, 100, 14); ctx.fill(); line(x0, G.y0, x0 + G.w, G.y0, C.a, 4); });
  rise(t, S('a4') + 0.5, () => { const g = ctx.createLinearGradient(0, yf - 320, 0, yf); g.addColorStop(0, rgba(C.c, 0.02)); g.addColorStop(1, rgba(C.c, 0.26)); ctx.fillStyle = g; ctx.fillRect(x0, 60, G.w, yf - 60); line(x0, yf, x0 + G.w, yf, C.c, 4); say(L2('free', 'חופשיים'), X(G.x + 20), yf - 30, 34, C.c, AL('left')); });
  // the electrons that stay; one of them is hit
  let cur = null; R.forEach(([id, nm]) => { if (t >= S(id) - 0.1) cur = [id, nm]; }); const hit = mid, eY = G.y0 + 34;
  for (let i = 0; i < 9; i++) { const x = x0 + 50 + i * (G.w - 100) / 8; if (i === 4) continue; const j = 3 * Math.sin(t * 7 + i * 2.1); a2_electron(x + j, eY + 2 * Math.cos(t * 6 + i), 14); circle(x, eY + 4, 27, rgba(C.a, 0.35 + 0.3 * bump3(t, c0, 0.9)), 2.5, [5, 6]); }
  rise(t, c0 - 0.15, () => say(L2('tied to atoms', 'קשורים לאטומים'), X(G.x + 20), G.y0 + 78, 30, C.a, AL('left')));
  let y = eY + 2 * Math.cos(t * 6 + 4), heat = 0, col = C.a; const J = c0 + 2.6;                                      // it tries to jump, and falls back
  if (t > J && t < J + 1.5) y = eY - 78 * Math.sin(Math.PI * seg3(t, J, J + 0.75)) - 40 * Math.sin(Math.PI * seg3(t, J + 0.85, J + 1.4));
  if (cur) { const [id, nm] = cur, E1 = 1240 / nm, pc = a2_col(nm), t0 = cue(id, 0) + 0.15, th = id === 'a5' ? cue('a5', 1) : id === 'a6' ? cue('a6', 1) - 0.15 : cue('a7', 1) - 0.25, sx = mid - SX(330), dir = SX(1);
    if (t < th + 0.02) { const wait = lin(t, t0 - 0.1, 0.4), p = t < th - 0.9 ? 0.10 : 0.10 + 0.86 * lin(t, th - 0.9, 0.9); grp(wait, () => photon3(sx, eY - 260 + (id === 'a6' ? 0 : 0), hit, eY, p, pc, { wl: 18 + nm * 0.02, amp: 17, w: 6, stay: 1 })); }
    if (id === 'a6' && t >= th) { const p = lin(t, th, 1.3); if (p < 1) photon3(hit, eY, hit + dir * 330, eY + 260, p, pc, { wl: 48, amp: 17, w: 6 }); y = eY - 36 * Math.sin(Math.PI * lin(t, th, 0.5)); }
    if (id !== 'a6' && t >= th) { const top = G.y0 - E1 * G.k, rest = yf - 18, up = eo3(lin(t, th, 0.55)); y = mixN(eY, top, up); if (id === 'a7') { const dn = io(t, cue('a7', 2) - 0.5, 1.2); y = mixN(y, rest, dn); heat = dn; } col = mix(C.a, C.c, up); grp(up, () => { circle(hit, eY + 4, 15, C.d, 3, [4, 5]); }); if (up >= 1 && id === 'a5') pulse(hit, y, t, C.c, 34); }
    // how long the photon's own energy is, beside the gap
    const bx = x0 + (HE ? 46 : G.w - 46), h = E1 * G.k * io(t, t0 + 0.4, 0.7); grp(lin(t, t0, 0.3), () => { ctx.save(); ctx.fillStyle = rgba(pc, 0.95); ctx.shadowColor = pc; ctx.shadowBlur = 14 * K; rrect(bx - 13, G.y0 - h, 26, h, 6); ctx.fill(); ctx.restore(); if (heat > 0) { ctx.save(); ctx.fillStyle = HEAT; ctx.globalAlpha *= heat; rrect(bx - 13, G.y0 - E1 * G.k, 26, (E1 - G.gap) * G.k - 2, 6); ctx.fill(); ctx.restore(); } });
    if (heat > 0) { for (let i = 0; i < 3; i++) { const u = ((t * 0.9 + i / 3) % 1); grp(heat * (1 - u) * 0.9, () => dev3('heat', hit + dir * (54 + 62 * u), mixN(G.y0 - E1 * G.k, yf, 0.25 + 0.3 * i), 0.8, HEAT)); } } }
  a2_electron(hit, y, 16, col);
  // the gap itself
  const gx = x0 + (HE ? G.w - 96 : 96); rise(t, c1 - 0.3, () => { if (t < S('a5')) { glowArrow(gx, G.y0 - 6, gx, yf + 6, C.star, 6); glowArrow(gx, yf + 6, gx, G.y0 - 6, C.star, 6); } else line(gx, G.y0, gx, yf, C.star, 4, [7, 7]); say(L2('band gap', 'פער האנרגיה'), gx + SX(20), (G.y0 + yf) / 2, 32, C.star, AL('left')); });
  // words
  const wx = X(1035); if (!cur) { rise(t, S('a4') + 0.6, () => say(L2('inside silicon', 'בתוך הצורן'), wx, 150, 36, C.ink2)); rise(t, c0 + 1.9, () => { say(L2('to break free:', 'כדי להשתחרר:'), wx, 280, 38, C.text); say(L2('a minimum', 'מנה מינימלית'), wx, 336, 46, C.star); say(L2('of energy', 'של אנרגיה'), wx, 392, 46, C.star); }); }
  R.forEach(([id, nm]) => { const e = id === 'a5' ? S('a6') - 0.1 : id === 'a6' ? S('a7') - 0.1 : 1e9, k = 1 - lin(t, e - 0.3, 0.3); if (t < S(id) - 0.1 || k <= 0) return; grp(k, () => { rise(t, cue(id, 0) - 0.15, () => { num3(f3(nm), L2('nm', 'ננומטר'), wx, 190, nm > 800 ? '#ff8f86' : '#b48cff', 96); });
    if (id === 'a5') { rise(t, cue(id, 0) + 1.2, () => say(L2('just enough', 'בדיוק מספיק'), wx, 300, 46, C.text)); rise(t, cue(id, 1) + 0.3, () => pill3(L2('one free electron', 'אלקטרון חופשי'), wx, 404, C.c, { size: 36, max: 440 })); }
    if (id === 'a6') { rise(t, cue(id, 0) + 1.2, () => say(L2('too weak', 'חלש מדי'), wx, 300, 50, C.d)); rise(t, cue(id, 1) + 0.2, () => pill3(L2('like a window', 'כמו חלון'), wx, 404, C.ink2, { size: 36, max: 440 })); }
    if (id === 'a7') { rise(t, cue(id, 0) + 1.3, () => { const s = L2('almost 3 times the gap', 'כמעט פי 3 מהפער'); say(s, wx, 296, fitText(s, 410, 40), C.text); }); rise(t, cue(id, 1) - 0.1, () => pill3(L2('still one electron', 'עדיין אלקטרון אחד'), wx, 388, C.c, { size: 36, max: 440 })); rise(t, cue(id, 2) - 0.2, () => { const s = L2('the rest is heat', 'השאר הופך לחום'); say(s, wx, 486, fitText(s, 440, 46), HEAT); }); } }); });
  note3(L2('heights to scale', 'הגבהים בקנה מידה'), X(1015), 590);
}

/* ------------------------------------------------------------------ B · the whole spectrum, three layers */
const A2P = plot3({ x0: 90, y0: 130, x1: 820, y1: 520, xmin: 250, xmax: 2500, ymin: 0, ymax: 1.08 }), A2M = N3.planck(502), A2L = 1107;
function a2_area(f, a, b, col, alpha) { const pts = A2P.fn(f, a, b, 160); ctx.save(); ctx.beginPath(); ctx.moveTo(A2P.X(a), A2P.y1); pts.forEach((q) => ctx.lineTo(A2P.X(q[0]), A2P.Y(q[1]))); ctx.lineTo(A2P.X(b), A2P.y1); ctx.closePath(); ctx.globalAlpha *= alpha; ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
function a2_spec(t) {                     // the graphs keep their side in both languages, so the words beside them do too (1040, not X(1040))
  const f = (nm) => N3.planck(nm) / A2M, c = [0, 1, 2].map((k) => cue('b1', k)), p = io(t, c[0] - 0.4, 1.5), w = 1040, a = io(t, c[1] - 0.2, 0.5), b = io(t, c[2] - 0.2, 0.5), l = io(t, S('b2'), 0.6);
  rise(t, S('b1') + 0.05, () => { A2P.frame(L2('wavelength (nm)', 'אורך גל (ננומטר)'), L2('sunlight', 'אור השמש')); [500, 1000, 1500, 2000].forEach((v) => A2P.tick(v, String(v), 'x')); });
  if (p > 0) { ctx.save(); ctx.beginPath(); ctx.rect(A2P.x0, 0, (A2P.x1 - A2P.x0) * p, 720); ctx.clip(); const n = 90; for (let i = 0; i < n; i++) { const u0 = 250 + 2250 * i / n, u1 = u0 + 2250 / n + 3; a2_area(f, u0, Math.min(2500, u1), a2_col((u0 + u1) / 2), 0.62 * (1 - 0.75 * Math.max(a * (u0 > A2L - 10 ? 1 : 0), b * (u0 > A2L - 10 ? 0 : 1)))); }
    if (a > 0) a2_area(f, A2L, 2500, C.e, 0.55 * a); if (b > 0) { a2_area(f, 250, A2L, HEAT, 0.8 * b); a2_area((nm) => f(nm) * nm / A2L, 250, A2L, C.c, 0.95 * b); } A2P.path(A2P.fn(f, 250, 2500, 200), '#ffffff', 4); ctx.restore(); }
  if (a > 0) grp(a, () => { line(A2P.X(A2L), A2P.y0 + 30, A2P.X(A2L), A2P.y1, C.star, 3, [8, 7]); lab3(L2('the gap', 'הפער'), A2P.X(A2L) + 10, A2P.y0 + 50, C.star, 'left', 30); });
  grp(Math.min(lin(t, c[0] - 0.2, 0.4), 1 - lin(t, c[1] - 0.6, 0.3)), () => { say(L2('all the colors', 'כל הצבעים'), w, 230, 44, C.text); say(L2('together', 'יחד'), w, 288, 44, C.text); });
  rise(t, c[1] - 0.2, () => { num3('1/4', L2('too weak', 'חלש מדי'), w, 200, C.e, 84); }); rise(t, c[2] - 0.2, () => { num3('1/3', L2('to heat', 'לחום'), w, 320, HEAT, 84); }); rise(t, cue('b2', 0) - 0.25, () => { ctx.save(); glass(w - 200, 396, 400, 160, { a: 0.8, edge: C.c, lw: 3 }); ctx.restore(); num3('17%', L2('real', 'בפועל'), w, 470, C.c, 104); say(L2('silicon in space', 'צורן בחלל'), w, 532, 28, C.ink2); });
}
const A2S = [[L2('blue, green', 'כחול, ירוק'), 470, '#5f8dff'], [L2('red', 'אדום'), 700, '#ff6a5a'], [L2('infrared', 'תת-אדום'), 1300, '#a65a5e']];
function a2_plate(x, y, w, d, h, col, on) { const P = (a) => { ctx.beginPath(); a.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill(); }; ctx.save(); ctx.shadowColor = rgba(col, 0.4 + 0.6 * on); ctx.shadowBlur = (12 + 34 * on) * K; ctx.fillStyle = mix(col, '#0a1226', 0.35 - 0.3 * on); P([[x - w / 2, y], [x, y - d], [x + w / 2, y], [x, y + d]]); ctx.shadowBlur = 0; ctx.fillStyle = mix(col, '#050a18', 0.62); P([[x - w / 2, y], [x, y + d], [x, y + d + h], [x - w / 2, y + h]]); ctx.fillStyle = mix(col, '#050a18', 0.74); P([[x + w / 2, y], [x, y + d], [x, y + d + h], [x + w / 2, y + h]]); ctx.strokeStyle = 'rgba(230,238,250,.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x, y - d); ctx.lineTo(x + w / 2, y); ctx.lineTo(x, y + d); ctx.closePath(); ctx.stroke(); ctx.restore(); }
function a2_stack(t) {
  const c = [0, 1, 2].map((k) => cue('b3', k)), b4 = S('b4'), hf = cue('b4', 2), m = io(t, hf - 1.0, 0.7), x = X(360), Y = [250, 368, 486], N = [L2('blue, green', 'כחול, ירוק'), L2('red', 'אדום'), L2('infrared', 'תת-אדום')], w = X(1015);
  grp(1 - m, () => { const loop = t > c[2] + 1.4 ? c[2] + 1.4 + ((t - c[2] - 1.4) % 2.6) : t, on = [c[1] - 0.2, c[2] - 0.1, c[2] + 0.7].map((q, i) => t > c[2] + 1.4 ? bump3(loop, c[2] + 1.4 + 0.75 + 0.45 * i, 0.8) : bump3(t, q, 0.9));
    [2, 1, 0].forEach((i) => rise(t, c[0] + 0.35 + (2 - i) * 0.35, () => { a2_plate(x, Y[i], 420, 62, 20, A2S[i][2], on[i]); }, -50)); [0, 1, 2].forEach((i) => rise(t, i === 0 ? c[1] : c[2] + (i - 1) * 0.6, () => say(N[i], x + SX(236), Y[i] + 6, 32, mix(A2S[i][2], '#ffffff', 0.35), AL('left'))));
    const ph = (i, ta, d) => { const p = lin(loop, ta, d); if (p > 0 && p < 1) photon3(x - 70 + i * 60, 40, x - 70 + i * 60, Y[i] + 4, p, a2_col(A2S[i][1]), { amp: 12, w: 5 }); }; if (t > c[2] + 1.4) { const s = c[2] + 1.4; ph(0, s, 0.95); ph(1, s + 0.1, 1.3); ph(2, s + 0.2, 1.65); } else { ph(0, c[1] - 1.1, 1.1); ph(1, c[1] - 0.7, c[2] - c[1] + 0.8); ph(2, c[1] - 0.4, c[2] - c[1] + 1.3); } });
  const k3 = 1 - lin(t, b4 - 0.1, 0.3); grp(k3, () => { rise(t, S('b3') + 0.1, () => say(L2('One gap?', 'פער אחד?'), w, 190, 50, C.ink2)); rise(t, c[0] - 0.1, () => { const s = L2("Don't choose", 'לא לבחור'); head(s, w, 300, fit(s, 430, 120), C.star); }); });
  if (t > b4) { rise(t, cue('b4', 0) - 0.2, () => { const s = L2('triple-junction cell', 'תא משולש צומת'); head(s, mixN(w, 640, m), mixN(170, 84, m), fit(s, mixN(450, 800, m), 92), C.star); }); grp(1 - m, () => { rise(t, cue('b4', 1) - 0.2, () => { say('30%', w, 330, 160, C.c, 'center', { shadow: 30 }); say(L2('of the light', 'מהאור'), w, 440, 38, C.text); say(L2('becomes electricity', 'הופך לחשמל'), w, 488, 38, C.text); }); });
    if (m > 0) grp(m, () => { const u = 125, q = io(t, hf - 0.3, 0.8), s1 = Math.sqrt(3.9 / 1.9); [[X(400), s1, L2('silicon', 'צורן'), '17%', C.ink2, 0.12], [X(900), 1, L2('triple junction', 'משולש צומת'), '30%', C.c, 0.9]].forEach(([cx, z, n, v, col, sh], i) => { const ww = 1.5 * u * 1.55 * (i ? mixN(s1, 1, q) : z), hh = ww * 0.62; panel3(cx - ww / 2, 330 - hh / 2, ww, hh, i ? 6 : 8, i ? 4 : 5, { lit: sh, edge: i ? C.c : '#c3ccdc' }); say(n, cx, 494, 36, C.text); say(v, cx, 550, 52, col); }); rise(t, hf - 0.15, () => pill3(L2('half the size', 'חצי מהשטח'), X(900), 184, C.c, { size: 34 })); }); }
}

/* ------------------------------------------------------------------ C · the curve */
const A2C = plot3({ x0: 120, y0: 110, x1: 780, y1: 530, xmin: 0, xmax: 3.4, ymin: 0, ymax: 0.62 });
function a2_axes(t, t0) { rise(t, t0, () => { A2C.frame(L2('voltage (V)', 'מתח (וולט)'), L2('current (A)', 'זרם (אמפר)')); [1, 2, 3].forEach((v) => A2C.tick(v, String(v), 'x')); [0.2, 0.4].forEach((v) => A2C.tick(v, String(v), 'y')); }); }
function a2_circ(x, y, t, m, amps) {      // the cell and what is connected to it: 0 a bulb, 1 a plain wire, 2 nothing; x, y the middle
  cell3(x - 160, y - 62, 116, 124, { sheen: 0.8 }); const L = [[x - 102, y - 62], [x - 102, y - 116], [x + 110, y - 116], [x + 110, y - 40]], B = [[x + 110, y + 44], [x + 110, y + 116], [x - 102, y + 116], [x - 102, y + 62]];
  if (m === 1) flow3(L.concat(B), t, C.a, { v: 170, w: 7 }); else { flow3(L, t, C.a, { on: m === 0 ? 1 : 0, v: 90 }); flow3(B, t, C.a, { on: m === 0 ? 1 : 0, v: 90 }); if (m === 0) bulb3(x + 110, y - 6, 0.62, 0.4 + 0.6 * clamp(amps === undefined ? 1 : amps)); else { dot(x + 110, y - 36, 9, C.d); dot(x + 110, y + 40, 9, C.d); } }
}
function a2_curve(t) {
  const M = N3.cell({}), c1 = cue('c1', 0), cv = cue('c1', 1), z = cue('c2', 0), o = cue('c2', 1), b = cue('c3', 0), n = cue('c3', 1), w = cue('c3', 2), g = cue('c4', 0), h = cue('c4', 1), mv = io(t, cv - 1.3, 0.9), x = mixN(640, 1030, mv);
  a2_axes(t, cv - 0.9); const pp = io(t, cv - 0.5, 1.2); if (pp > 0) A2C.path(A2C.fn((v) => M.I(v), 0, M.voc, 200), C.a, 6, pp);
  let v = 1.2; v = mixN(v, 0, io(t, S('c2') + 0.7, 1.4)); v = mixN(v, M.voc, io(t, o - 2.6, 1.8)); v = mixN(v, M.vmp, io(t, b - 0.5, 1.0)); v = mixN(v, 2.65, io(t, g - 0.1, 1.0)); const I = M.I(v), P = v * I;
  if (pp > 0.98) { const X0 = A2C.X(v), Y0 = A2C.Y(I), hot = t > g; if (t > S('c2')) { ctx.save(); ctx.fillStyle = rgba(hot ? C.d : C.star, 0.28); ctx.fillRect(A2C.x0, Y0, X0 - A2C.x0, A2C.y1 - Y0); ctx.restore(); } ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 22 * K; dot(X0, Y0, 13, C.star); ctx.restore();
    if (t > b) rise(t, b, () => { line(X0, Y0, X0, A2C.y1, C.star, 3, [8, 7]); line(A2C.x0, Y0, X0, Y0, C.star, 3, [8, 7]); }); if (t > n + 0.6 && t < g) { rise(t, n + 0.7, () => lab3(L2('2.4 V', '2.4 וולט'), X0 - 14, A2C.y1 - 26, C.text, 'right', 32)); rise(t, n + 1.9, () => lab3(L2('0.5 A', 'חצי אמפר'), A2C.x0 + 16, Y0 + 30, C.text, 'left', 32)); rise(t, n - 0.1, () => {}); } }
  const st = t < z - 1.2 ? 0 : t < o - 2.4 ? 1 : t < b - 0.3 ? 2 : 0; rise(t, S('c1') + 0.1, () => a2_circ(x, 236, t, t < S('c2') + 0.9 ? 0 : st, P / M.pmp));
  const W = (a, e) => Math.min(lin(t, a, 0.3), 1 - lin(t, e - 0.3, 0.3)); let k = W(c1 - 0.2, S('c2') + 0.2); if (k > 0) grp(k, () => { say(L2('the voltage depends', 'המתח תלוי'), x, 446, 36, C.text); say(L2('on what is connected', 'במה שמחובר'), x, 496, 36, C.text); });
  k = W(z - 0.2, o - 2.6); if (k > 0) grp(k, () => { num3('0', L2('volts', 'וולט'), x, 450, C.d, 92); say(L2('no power', 'אין הספק'), x, 540, 38, C.text); }); k = W(o - 0.2, S('c3') + 0.3); if (k > 0) grp(k, () => { num3('0', L2('amperes', 'אמפר'), x, 450, C.d, 92); say(L2('no power', 'אין הספק'), x, 540, 38, C.text); });
  k = W(n - 0.2, g); if (k > 0) grp(k, () => { const s = L2('maximum power point', 'נקודת ההספק המרבי'); say(s, x, 432, fitText(s, 430, 38), C.star); rise(t, w - 0.2, () => num3('1.2', L2('W', 'ואט'), x, 520, C.star, 110)); }); if (t > g) grp(lin(t, g, 0.3), () => { say(L2('a little too far', 'קצת יותר מדי'), x, 432, 38, C.d); num3(P.toFixed(1), L2('W', 'ואט'), x, 520, t > h - 0.2 ? C.d : C.star, 110); });
}

/* ------------------------------------------------------------------ D · heat and cold */
function a2_temp(t) {
  const c = cue('d1', 0), e = cue('d1', 1), wk = cue('d2', 0), el = cue('d2', 1), fr = cue('d3', 0), v3 = cue('d3', 1), T = 28 + 47 * io(t, c - 0.1, e - c + 0.2) - 155 * io(t, fr - 1.3, 1.6), cold = t > fr - 0.6, x = 1030, hot = clamp((T - 28) / 47), ice = clamp((28 - T) / 108), m = io(t, S('d2') - 0.2, 0.7);
  // the panel and its thermometer: large at first, then at the side of the graph
  const px = mixN(640, x, m), py = mixN(330, 220, m), z = mixN(1, 0.62, m); ctx.save(); ctx.translate(px, py); ctx.scale(z, z); rise(t, S('d1') + 0.02, () => { panel3(-230, -150, 400, 300, 5, 4, { hot: hot * 0.8, lit: 0.6 * (1 - ice) }); if (ice > 0) { ctx.save(); ctx.fillStyle = 'rgba(190,226,255,' + 0.30 * ice + ')'; ctx.fillRect(-230, -150, 400, 300); ctx.restore(); }
    if (hot > 0.15) for (let i = 0; i < 4; i++) { const u = ((t * 0.5 + i / 4) % 1); grp(hot * Math.sin(Math.PI * u) * 0.9, () => dev3('heat', -170 + i * 94, -170 - 50 * u, 1.0, HEAT)); }
    const hh = 230 * clamp((T + 90) / 190), col = T > 28 ? mix('#7fd0ff', HEAT, hot) : '#8fd4ff'; ctx.save(); rrect(222, -150, 36, 270, 18); ctx.fillStyle = 'rgba(8,14,32,.9)'; ctx.fill(); ctx.strokeStyle = '#c9d3e4'; ctx.lineWidth = 4; ctx.stroke(); ctx.shadowColor = col; ctx.shadowBlur = 16 * K; dot(240, 132, 32, col); ctx.fillStyle = col; rrect(231, 120 - hh, 18, hh + 10, 9); ctx.fill(); ctx.restore(); }); ctx.restore();
  if (m < 1) { grp(1 - m, () => { rise(t, c - 0.1, () => sunDisc3(X(110), 90, 34)); rise(t, c + 1.4, () => { const s = L2('no air to cool it', 'אין אוויר שיקרר'); say(s, 640, 78, 44, C.text); }); rise(t, e - 0.3, () => num3('75', L2('degrees', 'מעלות'), 640, 548, HEAT, 100)); }); }
  if (m > 0) grp(m, () => { a2_axes(t, S('d2') - 0.2); const A = N3.cell({}), B = N3.cell({ t: 75 }), F0 = N3.cell({ t: -80 }), pa = (M, col, a, d) => grp(a, () => { A2C.path(A2C.fn((v) => M.I(v), 0, M.voc, 200), col, 6, 1, d ? { dash: [10, 9] } : {}); dot(A2C.X(M.vmp), A2C.Y(M.imp), 11, col); }); pa(A, C.a, cold ? 0.45 : 1, 0); const q = io(t, wk - 0.2, 1.0); if (q > 0) { pa(N3.cell({ t: 28 + 47 * q }), HEAT, cold ? 0.45 : 1); } const f = io(t, v3 - 1.6, 1.2); if (f > 0) pa(N3.cell({ t: 28 - 108 * f }), '#a8dcff', 1);
    const k = 1 - lin(t, S('d3') - 0.1, 0.3); if (k > 0) grp(k, () => { rise(t, wk - 0.1, () => { say(L2('less voltage', 'פחות מתח'), x, 420, 42, HEAT); }); rise(t, el - 0.25, () => num3('11%', L2('lost', 'אובדים'), x, 510, C.d, 104)); }); rise(t, fr - 0.1, () => { const s = L2('frozen', 'קפוא'); if (t > S('d3')) say(s, x, 420, 46, '#a8dcff'); }); rise(t, v3 - 0.3, () => num3('3', L2('volts and more', 'וולט ויותר'), x, 510, '#a8dcff', 96)); if (f > 0.9) line(A2C.X(3), A2C.y0 + 20, A2C.X(3), A2C.y1, '#a8dcff', 3, [8, 7]); });
}

/* ------------------------------------------------------------------ E · a string of cells */
function a2_string(t) {
  const c34 = cue('e1', 0), sr = cue('e1', 1), hot = cue('e2', 0), n17 = cue('e2', 1), sm = cue('e3', 0), sh = cue('e3', 1), by = cue('e4', 0), pa = cue('e4', 1);
  if (t < S('e2')) { const k = 1 - lin(t, S('e2') - 0.3, 0.3); grp(k, () => { rise(t, S('e1') + 0.05, () => { const s = L2('one cell: 2.4 volts', 'תא אחד: 2.4 וולט'); say(s, 640, 96, 46, C.text); }); const n = 1 + Math.floor(clamp((t - sr + 0.9) / 0.42, 0, 4)); for (let i = 0; i < 5; i++) { const x = 640 - (5 * 170) / 2 + 85 + i * 170, a = i === 0 ? S('e1') + 0.1 : sr - 0.9 + (i - 1) * 0.42; rise(t, a, () => { if (i) { line(x - 116, 262, x - 54, 262, '#aeb9cd', 7); } cell3(x - 56, 200, 112, 124, { sheen: 0.8 }); say('2.4', x, 366, 36, C.star); if (i) say('+', x - 85, 366, 36, C.ink2); }); }
      rise(t, c34 - 0.2, () => { num3('34', L2('volts, for the battery', 'וולט, בשביל הסוללה'), 640, 510, C.c, 96); }); rise(t, sr + 0.9, () => { const s = L2('a string', 'שרשרת'); pill3(s, 640, 432, C.star, { size: 34 }); }); }); return; }
  const x0 = 96, w = 64, y = 250, idx = 9, shade1 = io(t, sh - 0.3, 0.6), dio = lin(t, by - 0.3, 0.4), fl = t < sm - 0.4 ? 0 : t < sh ? 1 : t < pa ? 0 : 1, H = 118;
  for (let i = 0; i < 17; i++) { const a = t < n17 - 1.4 ? hot + 1.6 + i * 0.13 : 0; rise(t, S('e2') + 0.15 + i * 0.07, () => { cell3(x0 + i * w + 4, y, w - 8, H, { sheen: 0.6, n: 7, hot: 0.55 * io(t, hot - 0.2, 0.7) * (1 - io(t, S('e3') - 0.2, 0.5)), dark: false }); if (i === idx && shade1 > 0) { ctx.save(); ctx.globalAlpha *= 0.82 * shade1; ctx.fillStyle = '#04060d'; ctx.fillRect(x0 + i * w + 4, y, w - 8, H); ctx.restore(); } }, 24); }
  if (t > S('e3') - 0.2) { const yw = y + H + 26, seg = [[20, yw - 26 - H / 2], [x0 + 4, yw - 26 - H / 2]]; grp(lin(t, S('e3') - 0.1, 0.4), () => {                      // the wire runs through the whole row and closes under it
      const col = C.a, my = y + H / 2, bad = x0 + idx * w; flow3([[1184, my], [1236, my], [1236, 500], [44, 500], [44, my], [100, my]], t, col, { on: fl, v: 130 }); ctx.save(); ctx.globalAlpha *= 0.9; const L = dio > 0.5 && t > pa ? [[100, my], [bad - 2, my], [bad - 2, y + H + 40], [bad + w + 2, y + H + 40], [bad + w + 2, my], [1184, my]] : [[100, my], [1184, my]]; flow3(L, t, col, { on: fl, v: 130, wire: 'rgba(120,200,255,.35)', w: 4 }); ctx.restore(); }); }
  if (shade1 > 0) grp(shade1, () => { const cx = x0 + idx * w + w / 2; ctx.save(); ctx.strokeStyle = '#dfe7f4'; ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(cx + 120, 60); ctx.lineTo(cx + 34, 138); ctx.stroke(); ctx.fillStyle = '#dfe7f4'; ctx.beginPath(); ctx.ellipse(cx + 24, 146, 46, 17, -0.72, 0, 7); ctx.fill(); const g = ctx.createLinearGradient(0, 150, 0, y); g.addColorStop(0, 'rgba(2,4,10,.75)'); g.addColorStop(1, 'rgba(2,4,10,.45)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - 8, 160); ctx.lineTo(cx + 52, 150); ctx.lineTo(cx + w / 2 - 4, y); ctx.lineTo(cx - w / 2 + 4, y); ctx.closePath(); ctx.fill(); ctx.restore(); });
  if (dio > 0) grp(dio, () => { const lit = t > pa; for (let i = 0; i < 17; i++) { const xx = x0 + i * w, yy = y + H + 40, on = i === idx && lit, col = on ? C.c : '#8d9ab3'; line(xx + 2, y + H, xx + 2, yy, col, on ? 6 : 3); line(xx + w - 2, y + H, xx + w - 2, yy, col, on ? 6 : 3); line(xx + 2, yy, xx + w - 2, yy, col, on ? 6 : 3); const mx = xx + w / 2; ctx.save(); if (on) { ctx.shadowColor = col; ctx.shadowBlur = 18 * K; } tri([mx - 11, yy - 13], [mx - 11, yy + 13], [mx + 9, yy], col); line(mx + 11, yy - 13, mx + 11, yy + 13, col, 5); ctx.restore(); } if (lit) pulse(x0 + idx * w + w / 2, y + H + 40, t, C.c, 44); });
  const k2 = 1 - lin(t, S('e3') - 0.3, 0.3), wy = 560; if (k2 > 0) grp(k2, () => { rise(t, hot - 0.2, () => { const s = L2('design for the hot cell', 'מתכננים לפי התא החם'); say(s, 640, 96, 46, C.text); num3('2.1', L2('volts each', 'וולט לתא'), 640, 176, HEAT, 70); }); rise(t, hot + 3.0, () => say(ltrq('34 ÷ 2.1 = 16.2'), 640, 440, 56, C.text)); rise(t, n17 - 0.25, () => num3('17', L2('cells', 'תאים'), 640, 548, C.star, 120)); });
  if (t > S('e3')) { rise(t, sm - 0.2, () => { if (t < S('e4')) grp(1 - lin(t, S('e4') - 0.3, 0.3), () => { say(t < sh ? L2('the same current in every cell', 'אותו זרם בכל התאים') : L2('one shaded cell blocks them all', 'תא מוצל אחד חוסם את כולם'), 400, 96, fitText(L2('one shaded cell blocks them all', 'תא מוצל אחד חוסם את כולם'), 620, 42), t < sh ? C.a : C.d); }); }); rise(t, by - 0.2, () => { const s = L2('bypass diode', 'דיודת מעקף'); head(s, 390, 96, 88, C.c); }); rise(t, pa - 0.1, () => say(L2('another path: one cell lost, not seventeen', 'דרך אחרת: אובד תא אחד, לא 17'), 640, 566, fitText(L2('another path: one cell lost, not seventeen', 'דרך אחרת: אובד תא אחד, לא 17'), 1000, 40), C.text)); if (t > sh + 0.4 && t < pa) grp(Math.min(lin(t, sh + 0.4, 0.3), 1 - lin(t, pa - 0.3, 0.3)), () => say(L2('no current', 'אין זרם'), 640, 560, 52, C.d)); }
}
const ltrq = (s) => '\u2066' + s + '\u2069';

/* ------------------------------------------------------------------ F · to remember */
const A2T = [
  { id: 'f1', col: C.star, s: () => [L2('A photon above the gap frees one electron', 'פוטון מעל הפער משחרר אלקטרון אחד'), L2('The extra becomes heat', 'העודף הופך לחום')], pic: (x, y, t) => { photon3(x - 70, y - 40, x + 6, y + 8, 0.45, '#b48cff', { amp: 10, len: 42, w: 4, stay: 1 }); a2_electron(x + 26, y + 14, 15, C.a); } },
  { id: 'f2', col: C.c, s: () => [L2('One junction: about 17%', 'צומת אחד: כ-17%'), L2('Three junctions: about 30%', 'שלושה צמתים: כ-30%')], pic: (x, y) => { bar3(x - 28, y + 44, 40, 51, '#5f8dff'); bar3(x + 28, y + 44, 40, 90, C.c); } },
  { id: 'f3', col: HEAT, s: () => [L2('A hot cell gives less voltage', 'תא חם נותן פחות מתח'), L2('Strings are sized for heat, with bypass diodes', 'מתכננים שרשרת לפי החום, עם דיודות מעקף')], pic: (x, y, t) => { cell3(x - 34, y - 30, 68, 72, { hot: 0.8, sheen: 0.6, n: 6 }); dev3('heat', x, y - 44, 0.6, HEAT); } }
];
function a2_take(t) { take3(t, A2T.map((r) => Object.assign({}, r, { s: r.s() }))); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, sky = a2_sky(3), sk2 = a2_sky(5);
    scene(t, 0, q('a1'), a2_title, a2_titleTop, { first: 1 });
    scene(t, q('a1'), q('a2'), sky, a2_cell, D);
    scene(t, q('a2'), q('a3'), sky, a2_rain, D);
    scene(t, q('a3'), q('a4'), sky, a2_colors, D);
    scene(t, q('a4'), q('b1'), sk2, a2_gap, D);
    scene(t, q('b1'), q('b3'), sk2, a2_spec, D);
    scene(t, q('b3'), q('c1'), sky, a2_stack, D);
    scene(t, q('c1'), q('d1'), sk2, a2_curve, D);
    scene(t, q('d1'), q('e1'), sk2, a2_temp, D);
    scene(t, q('e1'), q('f1'), sky, a2_string, D);
    scene(t, q('f1'), q('g1'), a2_sky(4), a2_take, D);
    scene(t, q('g1'), DUR + 5, a2_sky(4), (z) => close3(z, 'g1'), D);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
