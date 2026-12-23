/* Space engineering, chapter 3, topic 2 video ("the solar cell"), second version, built by METHOD.md: three questions with quiet time to
   think, a worked example, a recall at the end. On hq.js, space3d.js and hn03_kit.js. Rows and cue words: hn03_t2_script.py. Every word on
   screen is Hebrew in every narration language, so the words here are laid out from the right, without L2() and X(); only cues and row
   times drive the pictures, never the seconds of one voice.
   Computed or true to scale: the energies of the photons (1240 / nm) in a5, a7 and e1, the spectrum of b1 with what silicon keeps of every
   colour, the cell's curve and its best point (N3.cell), the two voltages of d1, the areas of the two panels in b7. Names start with a2_. */
'use strict';
const a2_sky = (k) => (t) => skyBack(t, { key: k });
function a2_col(nm) {                     // the colour a wavelength is drawn in; infrared, which has none, is a dark red
  const P = [[380, '#9b5cff'], [430, '#6f6bff'], [470, '#3f8dff'], [510, '#3fd9b0'], [550, '#6fe45a'], [585, '#ffe24a'], [620, '#ff9a3c'], [665, '#ff4b3e'], [760, '#c93434'], [1100, '#9a3a36'], [2500, '#6f3a40']];
  if (nm <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (nm <= P[i][0]) return mix(P[i - 1][1], P[i][1], (nm - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return P[P.length - 1][1];
}
function a2_electron(x, y, r, col) { ctx.save(); ctx.shadowColor = col || C.a; ctx.shadowBlur = 18 * K; ball3(x, y, r || 14, '#ffffff', col || C.a, mix(col || C.a, '#000000', 0.55)); ctx.restore(); }

/* ------------------------------------------------------------------ S · the question of the topic, and the way there */
function a2_title(t) { craft3(t, { cam: [-4.6, 3.1, 4.9], look: [0, 0, 1.4], fov: 34, wing: 24 + 1.5 * t, key: 3.4 }); }
function a2_titleTop(t) { title3(t, 'פרק 3 · נושא 2', 'התא הסולרי', 'למה רוב האור הולך לאיבוד?', cue('s1', 0) - 0.3); }
function a2_coin(x, y, r, n, o) {         // a coin of n shekels; o.a: how much of it is still there
  o = o || {}; const g0 = n === 10 ? ['#f6e3a0', '#b98a2e'] : ['#eef2f8', '#7e8aa2']; ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = r * 0.3 * K; const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.1); g.addColorStop(0, g0[0]); g.addColorStop(1, g0[1]); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0; circle(x, y, r * 0.86, 'rgba(30,38,58,.35)', Math.max(1.5, r * 0.05)); text(String(n), x, y + r * 0.05, '#1a2238', F.SN(Math.round(r * 1.05))); ctx.restore();
}
function a2_way(t) {
  const c = cue('s2', 0), D = [[C.a, 'מה קורה לאור בתא?'], [C.star, 'איך תופסים יותר?'], [C.c, 'איך מחברים תאים?']], on = io(t, c - 0.3, 0.5); rise(t, S('s2') + 0.1, () => head('שלוש שאלות', 640, 108, 110, C.text));
  D.forEach(([col, s], i) => { const x = 1040 - i * 400; tile3(t, S('s2') + 0.55 + i * 0.35, x - 180, 200, 360, 250, col, () => { grp(i ? 1 - 0.5 * on : 1, () => { badge(i + 1, x, 278, 40, col); say(s, x, 386, fitText(s, 320, 40), C.text, 'center', { shadow: 0 }); }); }, { on: i ? 0 : on }); });
  [2, 5, 10].forEach((n, i) => rise(t, c - 0.25 + i * 0.16, () => a2_coin(1140 - i * 100, 528, 42, n)));
}

/* ------------------------------------------------------------------ A · the coin machine */
function a2_can(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = ctx.createLinearGradient(-26, 0, 26, 0); g.addColorStop(0, '#1f8f76'); g.addColorStop(0.4, '#6fe8c6'); g.addColorStop(1, '#176a58'); ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 12 * K; ctx.fillStyle = g; rrect(-26, -44, 52, 88, 9); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#d3dbe8'; rrect(-22, -51, 44, 9, 4); ctx.fill(); rrect(-22, 42, 44, 8, 4); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); drop3(0, 0, 0.42, '#1f8f76'); ctx.restore(); }
function a2_machine(x, y, w, h, on) {     // the drinks machine, box at (x, y); on: how brightly its price is lit
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 26 * K; const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#46598c'); g.addColorStop(0.5, '#33446f'); g.addColorStop(1, '#212e50'); ctx.fillStyle = g; rrect(x, y, w, h, 20); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#8b9bc0'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#0a1226'; rrect(x + 20, y + 22, w - 40, 236, 12); ctx.fill(); ctx.restore();
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) a2_can(x + w / 2 + (i - 1) * 74, y + 84 + j * 112, 0.92);
  ctx.save(); ctx.fillStyle = '#0a1226'; rrect(x + 20, y + 278, 158, 62, 12); ctx.fill(); ctx.strokeStyle = rgba(C.star, 0.4 + 0.6 * on); ctx.lineWidth = 3; ctx.shadowColor = C.star; ctx.shadowBlur = 22 * on * K; ctx.stroke(); ctx.restore(); say('5 שקלים', x + 99, y + 310, 34, C.star, 'center', { shadow: 0 });
  ctx.save(); ctx.fillStyle = '#c9d3e4'; rrect(x + 202, y + 276, 52, 66, 10); ctx.fill(); ctx.fillStyle = '#0a1226'; rrect(x + 224, y + 288, 8, 42, 4); ctx.fill(); rrect(x + 50, y + 358, w - 100, 36, 8); ctx.fill(); ctx.restore();
}
function a2_q1(t) {
  const p = cue('a1', 0), ch = cue('a1', 1), two = S('a2'), an = S('a3'), mx = 930, my = 72; slide(t, S('a1') + 0.5, () => a2_machine(mx, my, 280, 412, io(t, p - 0.2, 0.4)), 60);
  const w = 1 - lin(t, two - 0.1, 0.3); if (w > 0) grp(w, () => { rise(t, p - 0.2, () => say('כל פחית: 5 שקלים', 500, 170, 56, C.star)); rise(t, ch - 2.6, () => say('מטבע אחד בכל פעם', 500, 280, 56, C.text)); rise(t, ch - 0.3, () => say('בלי עודף', 500, 390, 56, C.d)); });
  [2, 5, 10].forEach((n, i) => { const x = 760 - i * 260, y = 178, c = cue('a3', i), sx = mx + 228, sy = my + 310, go = io(t, c - 1.1, 0.7), back = i ? 0 : io(t, c - 0.2, 0.8), u = go - back;
    rise(t, cue('a2', i) - 0.25, () => { if (i === 0 || u < 1) a2_coin(mixN(x, sx, u), mixN(y, sy, u) - 90 * Math.sin(Math.PI * u), mixN(76, 26, u), n); if (u > 0.02) ctx.save(), ctx.globalAlpha *= u, circle(x, y, 74, 'rgba(180,195,225,.5)', 3, [8, 8]), ctx.restore(); if (i && u >= 1) grp(lin(t, c - 0.4, 0.4), () => a2_coin(x, y, 76, n, { a: 0.3 })); });
    if (i === 0) rise(t, c - 0.1, () => { say('לא מספיק', x, 340, 44, C.d); say('נופל חזרה', x, 398, 36, C.text); });
    else { rise(t, c - 0.35, () => a2_can(x, 346, 1.15), -70); rise(t, c - 0.1, () => say(i === 1 ? 'מתאים בדיוק' : 'פחית אחת', x, 440, 38, C.c)); if (i === 2) rise(t, c + 1.1, () => say('ו-5 שקלים אבודים', x, 486, 32, HEAT)); } });
  ask3(t, cue('a2', 2) + 0.7, 'כמה פחיות מקבלים?', { end: an + 0.1 }); rule3(t, an + 0.15, 'שתי פחיות');
}

/* ------------------------------------------------------------------ A · photons are coins, colour is value */
function a2_rain(t) {
  const c0 = cue('a4', 0), c1 = cue('a4', 1), x = 900, q = t - S('a4') - 0.6; rise(t, S('a4') + 0.05, () => { ctx.save(); ctx.shadowColor = 'rgba(0,2,10,.8)'; ctx.shadowBlur = 30 * K; cell3(x - 210, 430, 420, 150, { sheen: 0.7, n: 9 }); ctx.restore(); });
  [[-160, 470, 0, 10], [-75, 1300, 0.5, 2], [5, 640, 1.0, 5], [85, 450, 1.5, 10], [165, 900, 2.0, 5]].forEach(([dx, nm, d, n]) => { const u = (q - d) / 2.4; if (u > 0) { const p = u % 1.1; photon3(x + dx - 40, 60, x + dx, 432, p, a2_col(nm), { amp: 15, w: 6, len: 70, wl: 14 + nm * 0.016 }); if (p > 0.95 && p < 1.09) { const f = (p - 0.95) / 0.14; grp(1 - f, () => circle(x + dx, 436, 10 + 34 * f, C.star, 4)); } } });
  rise(t, c0 - 0.2, () => { head('פוטונים', 320, 176, 150, C.star); say('מנות זעירות של אור', 320, 288, 44, C.text); }); rise(t, c1 - 1.0, () => { const m = io(t, c1 - 0.3, 0.5); photon3(400, 432, 560, 432, 0.5, a2_col(640), { amp: 18, w: 6, stay: 1, len: 66 }); say('=', 330, 432, 64, C.text); grp(m, () => a2_coin(206, 432, 64, 5)); });
}
function a2_colors(t) {
  rise(t, S('a5') + 0.02, () => head('הצבע הוא הערך', 640, 92, 104)); const T0 = S('a5') + 0.5; rise(t, T0, () => { say('הפוטון', 790, 176, 30, C.ink2, 'center', { w: 600 }); say('האנרגיה שלו', 432, 176, 30, C.ink2, 'center', { w: 600 }); });
  [[1500, 'תת-אדום', 2], [450, 'כחול', 10]].forEach(([nm, n, k], i) => { const y = 286 + i * 178, c = cue('a5', i), col = a2_col(nm), eV = 1240 / nm, cl = i ? mix(col, '#ffffff', 0.25) : '#e0817a'; slide(t, c - 0.35, () => { glass(70, y - 76, 1140, 152, { a: 0.72, edge: rgba(cl, 0.7) }); say(n, 1176, y, 50, cl, 'right');
    ctx.save(); ctx.beginPath(); ctx.rect(660, y - 70, 260, 140); ctx.clip(); ctx.strokeStyle = cl; ctx.lineWidth = 7; ctx.shadowColor = cl; ctx.shadowBlur = 14 * K; ctx.beginPath(); for (let x = 0; x <= 260; x += 3) { const v = y + 34 * Math.sin((x / (nm * 0.075) - t * 1.0) * TAU3); x ? ctx.lineTo(660 + x, v) : ctx.moveTo(660, v); } ctx.stroke(); ctx.restore();
    const w = 380 * (eV / 2.756) * io(t, c + 0.5, 0.8); if (w > 2) { ctx.save(); ctx.fillStyle = cl; ctx.shadowColor = cl; ctx.shadowBlur = 16 * K; rrect(622 - w, y - 28, w, 56, 14); ctx.fill(); ctx.restore(); } rise(t, c + 1.1, () => a2_coin(156, y, 56, k)); }); });
}

/* ------------------------------------------------------------------ A · the price is the gap: heights on the ladder are true, 125 px to an electron-volt */
const A2G = { x: 480, w: 740, y0: 424, k: 125, gap: 1.12 };
function a2_ladder(t, t0, o) {            // the electrons below, the free ones above, the line between them
  const G = A2G, yf = G.y0 - G.gap * G.k; o = o || {};
  rise(t, t0, () => { const g = ctx.createLinearGradient(0, G.y0, 0, G.y0 + 64); g.addColorStop(0, rgba(C.a, 0.42)); g.addColorStop(1, rgba(C.a, 0.10)); ctx.fillStyle = g; rrect(G.x, G.y0, G.w, 64, 12); ctx.fill(); line(G.x, G.y0, G.x + G.w, G.y0, C.a, 4); for (let i = 0; i < 9; i++) { if (i === 4 && !o.all) continue; const x = G.x + 50 + i * (G.w - 100) / 8; a2_electron(x + 2.5 * Math.sin(t * 5 + i * 2.1), G.y0 + 32, 14); circle(x, G.y0 + 32, 25, rgba(C.a, 0.35), 2.5, [5, 6]); } });
  rise(t, t0 + 0.4, () => { const g = ctx.createLinearGradient(0, yf - 220, 0, yf); g.addColorStop(0, rgba(C.c, 0.02)); g.addColorStop(1, rgba(C.c, 0.24)); ctx.fillStyle = g; ctx.fillRect(G.x, 70, G.w, yf - 70); line(G.x, yf, G.x + G.w, yf, C.c, 4); say('חופשיים', G.x + G.w - 20, yf - 28, 34, C.c, 'right'); });
  return yf;
}
function a2_gap(t) {
  const G = A2G, c = cue('a6', 0), yf = a2_ladder(t, S('a6') + 0.05), mid = G.x + G.w / 2, eY = G.y0 + 32, wx = 244, p = [0, 1, 2].map((k) => cue('a7', k)), E1 = 1240 / 1500, E2 = 1240 / 450; let y = eY, col = C.a, heat = 0;
  rise(t, S('a6') + 0.6, () => say('קשורים לאטומים', G.x + G.w - 20, G.y0 - 26, 28, C.a, 'right'));
  const J = S('a6') + 2.0; if (t > J && t < J + 1.6) y = eY - 74 * Math.sin(Math.PI * seg3(t, J, J + 0.8)) - 40 * Math.sin(Math.PI * seg3(t, J + 0.9, J + 1.5));
  // the weak photon passes; the strong one pays for one electron
  const h1 = p[0] - 0.4, h2 = p[1] - 0.3, ph = (th, col1, wl, go) => { const a = lin(t, th - 1.4, 0.3), q = 0.08 + 0.88 * lin(t, th - 1.1, 1.1); if (t < th) grp(a, () => photon3(mid + 300, eY - 330, mid, eY, q, col1, { wl: wl, amp: 17, w: 6, stay: 1 })); else if (go) { const q2 = lin(t, th, 1.5); if (q2 < 1) photon3(mid, eY, mid - 230, eY + 250, q2 * 0.42, col1, { wl: wl, amp: 17, w: 6 }); } };
  ph(h1, '#e0817a', 46, 1); ph(h2, a2_col(450), 24, 0); if (t > h1 && t < h1 + 0.7) y = eY - 40 * Math.sin(Math.PI * lin(t, h1, 0.6));
  if (t >= h2) { const up = eo3(lin(t, h2, 0.6)), dn = io(t, p[2] - 0.6, 1.2); y = mixN(mixN(eY, G.y0 - E2 * G.k, up), yf - 18, dn); heat = dn; col = mix(C.a, C.c, up); circle(mid, eY, 15, rgba(C.d, up), 3, [4, 5]); }
  // the energy each photon brings, beside the price
  [[E1, '#e0817a', h1 - 1.2, h2 - 1.5], [E2, a2_col(450), h2 - 1.2, 1e9]].forEach(([e, cc, a, b]) => { const k = Math.min(lin(t, a, 0.3), 1 - lin(t, b, 0.3)), h = e * G.k * io(t, a, 0.6), bx = G.x + 60; if (k > 0) grp(k, () => { ctx.save(); ctx.fillStyle = cc; ctx.shadowColor = cc; ctx.shadowBlur = 14 * K; rrect(bx - 15, G.y0 - h, 30, h, 6); ctx.fill(); if (heat > 0 && e > 1.12) { ctx.shadowColor = HEAT; ctx.globalAlpha *= heat; ctx.fillStyle = HEAT; rrect(bx - 15, G.y0 - e * G.k, 30, (e - G.gap) * G.k - 2, 6); ctx.fill(); } ctx.restore(); }); });
  if (heat > 0) for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; grp(heat * (1 - u) * 0.9, () => dev3('heat', mid - 60 - 70 * u, mixN(G.y0 - E2 * G.k, yf, 0.2 + 0.32 * i), 0.85, HEAT)); }
  a2_electron(mid, y, 16, col);
  rise(t, c - 0.3, () => { const gx = G.x + 170; if (t < h1 - 1.2) { glowArrow(gx, G.y0 - 6, gx, yf + 6, C.star, 6); glowArrow(gx, yf + 6, gx, G.y0 - 6, C.star, 6); } else line(gx, G.y0, gx, yf, C.star, 4, [7, 7]); say('פער האנרגיה', gx + 22, (G.y0 + yf) / 2, 36, C.star, 'left'); });
  const w = 1 - lin(t, S('a7') - 0.05, 0.3); if (w > 0) grp(w, () => { rise(t, S('a6') + 0.7, () => say('המחיר:', wx, 160, 48, C.text)); rise(t, c - 3.0, () => { say('לשחרר', wx, 250, 48, C.text); say('אלקטרון אחד', wx, 312, 48, C.a); }); });
  rise(t, p[0] - 0.2, () => { say('חלש מדי:', wx, 112, 40, '#e0817a'); say('עובר הלאה', wx, 164, 40, C.text); }); rise(t, p[1] - 0.2, () => { say('חזק מספיק:', wx, 250, 40, '#8f9cff'); say('אלקטרון אחד', wx, 302, 40, C.c); }); rise(t, p[2] - 0.2, () => say('והשאר: חום', wx, 390, 44, HEAT)); rule3(t, p[2] + 0.9, 'פוטון אחד, אלקטרון אחד, והשאר חום');
}

/* ------------------------------------------------------------------ B · the whole spectrum, three layers */
const A2P = plot3({ x0: 90, y0: 100, x1: 820, y1: 404, xmin: 250, xmax: 2500, ymin: 0, ymax: 1.08 }), A2M = N3.planck(502), A2L = 1107;
function a2_area(f, a, b, col, alpha) { const pts = A2P.fn(f, a, b, 160); ctx.save(); ctx.beginPath(); ctx.moveTo(A2P.X(a), A2P.y1); pts.forEach((q) => ctx.lineTo(A2P.X(q[0]), A2P.Y(q[1]))); ctx.lineTo(A2P.X(b), A2P.y1); ctx.closePath(); ctx.globalAlpha *= alpha; ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
function a2_spec(t) {
  const f = (nm) => N3.planck(nm) / A2M, c = [0, 1, 2].map((k) => cue('b1', k)), p = io(t, c[0] - 0.4, 1.5), w = 1040, a = io(t, c[1] - 0.2, 0.5), b = io(t, c[2] - 0.2, 0.5);
  rise(t, S('b1') + 0.05, () => { A2P.frame('אורך הגל (ננומטר)', 'אור השמש'); [500, 1000, 1500, 2000].forEach((v) => A2P.tick(v, String(v), 'x')); });
  if (p > 0) { ctx.save(); ctx.beginPath(); ctx.rect(A2P.x0, 0, (A2P.x1 - A2P.x0) * p, 720); ctx.clip(); const n = 90; for (let i = 0; i < n; i++) { const u0 = 250 + 2250 * i / n, u1 = u0 + 2250 / n + 3; a2_area(f, u0, Math.min(2500, u1), a2_col((u0 + u1) / 2), 0.62 * (1 - 0.75 * Math.max(a * (u0 > A2L - 10 ? 1 : 0), b * (u0 > A2L - 10 ? 0 : 1)))); }
    if (a > 0) a2_area(f, A2L, 2500, C.e, 0.55 * a); if (b > 0) { a2_area(f, 250, A2L, HEAT, 0.8 * b); a2_area((nm) => f(nm) * nm / A2L, 250, A2L, C.c, 0.95 * b); } A2P.path(A2P.fn(f, 250, 2500, 200), '#ffffff', 4); ctx.restore(); }
  if (a > 0) grp(a, () => { line(A2P.X(A2L), A2P.y0 + 10, A2P.X(A2L), A2P.y1, C.star, 3, [8, 7]); lab3('הפער', A2P.X(A2L) + 12, A2P.y0 + 24, C.star, 'left', 32); });
  grp(Math.min(lin(t, c[0] - 0.2, 0.4), 1 - lin(t, c[1] - 0.6, 0.3)), () => { say('כל הצבעים', w, 200, 50, C.text); say('יחד', w, 264, 50, C.text); });
  rise(t, c[1] - 0.2, () => num3('1/4', 'חלש מדי', w, 130, C.e, 84)); rise(t, c[2] - 0.2, () => num3('1/3', 'לחום', w, 240, HEAT, 84)); rise(t, cue('b2', 0) - 0.25, () => { glass(w - 190, 306, 380, 150, { a: 0.8, edge: C.c, lw: 3 }); num3('17%', 'בפועל', w, 366, C.c, 92); say('תאי צורן אמיתיים', w, 428, 28, C.ink2, 'center', { w: 600 }); });
  ask3(t, cue('b3', 0) - 0.9, 'איך תא יתפוס יותר מהאור?');
}
const A2S = [['כחול', 470, '#5f8dff', 10], ['אדום', 700, '#ff6a5a', 5], ['תת-אדום', 1300, '#a65a5e', 2]];
function a2_plate(x, y, w, d, h, col, on) { const P = (a) => { ctx.beginPath(); a.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill(); }; ctx.save(); ctx.shadowColor = rgba(col, 0.4 + 0.6 * on); ctx.shadowBlur = (12 + 34 * on) * K; ctx.fillStyle = mix(col, '#0a1226', 0.35 - 0.3 * on); P([[x - w / 2, y], [x, y - d], [x + w / 2, y], [x, y + d]]); ctx.shadowBlur = 0; ctx.fillStyle = mix(col, '#050a18', 0.62); P([[x - w / 2, y], [x, y + d], [x, y + d + h], [x - w / 2, y + h]]); ctx.fillStyle = mix(col, '#050a18', 0.74); P([[x + w / 2, y], [x, y + d], [x, y + d + h], [x + w / 2, y + h]]); ctx.strokeStyle = 'rgba(230,238,250,.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x, y - d); ctx.lineTo(x + w / 2, y); ctx.lineTo(x, y + d); ctx.closePath(); ctx.stroke(); ctx.restore(); }
function a2_stack(t) {
  const c = cue('b4', 0), pr = cue('b4', 1), hi = cue('b5', 0), dn = cue('b5', 1), x = 880, Y = [170, 300, 430], wx = 270, L0 = dn + 2.0, loop = t > L0 ? L0 + ((t - L0) % 3.2) : t, on = [hi + 1.3, dn + 0.2, dn + 1.1].map((q, i) => t > L0 ? bump3(loop, L0 + 0.9 + 0.5 * i, 0.8) : bump3(t, q, 0.9));
  [2, 1, 0].forEach((i) => rise(t, c - 0.2 + (2 - i) * 0.3, () => a2_plate(x, Y[i], 400, 58, 20, A2S[i][2], Math.max(on[i], i ? 0 : 0.7 * window01(t, hi - 0.2, hi + 1.0, 0.3, 0.3))), -50));
  A2S.forEach(([n, nm, col, k], i) => { rise(t, pr - 0.2 + i * 0.25, () => { a2_coin(1160, Y[i] + 8, 42, k); }); rise(t, i ? dn + 0.1 + (i - 1) * 0.9 : hi + 1.1, () => say(n, 640, Y[i] + 8, 38, mix(col, '#ffffff', 0.35), 'right')); });
  rise(t, pr - 0.1, () => say('המחיר', 1160, 92, 30, C.ink2, 'center', { w: 600 }));
  const ph = (i, a, d) => { const q = lin(loop, a, d); if (q > 0 && q < 1) photon3(x - 70 + i * 70, 40, x - 70 + i * 70, Y[i] + 4, q, a2_col(A2S[i][1]), { amp: 13, w: 6 }); }; if (t > L0) { ph(0, L0, 1.0); ph(1, L0 + 0.1, 1.4); ph(2, L0 + 0.2, 1.8); } else { ph(0, hi + 0.2, 1.1); ph(1, dn - 1.2, 1.5); ph(2, dn - 0.9, 2.1); }
  const w = 1 - lin(t, S('b5') - 0.05, 0.3); if (w > 0) grp(w, () => { rise(t, S('b4') + 0.2, () => { say('מחיר אחד', wx, 170, 48, C.text); say('לא מתאים לכל מטבע', wx, 232, 42, C.text); }); rise(t, c - 0.1, () => head('שלוש מכונות', wx, 370, 108, C.star)); });
  rise(t, hi - 0.2, () => { say('למעלה:', wx, 160, 40, C.ink2); say('המחיר הגבוה', wx, 214, 48, C.star); }); rise(t, dn - 0.2, () => { say('מה שחלש מדי', wx, 340, 44, C.text); say('ממשיך למטה', wx, 398, 48, C.c); glowArrow(wx, 440, wx, 506, C.c, 6); });
}
function a2_triple(t) {                   // the same light on two cells; then the price and the panel, the panel's area true to scale
  const c = cue('b6', 0), th = cue('b6', 1), s7 = S('b7'), ok = cue('b7', 0), q = 17 / 30; rise(t, c - 0.3, () => head('תא משולש צומת', 640, 88, 116, C.star));
  [['צורן', 17, C.ink2, c + 0.5], ['משולש צומת', 30, C.c, th - 0.9]].forEach(([n, v, col, a], i) => { const y = 190 + i * 100, W = 760, xr = 940; rise(t, a, () => { say(n, 1200, y, 38, col, 'right'); ctx.save(); rrect(xr - W, y - 32, W, 64, 14); ctx.fillStyle = rgba(C.star, 0.16); ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(xr - W * v / 100 * io(t, a + 0.2, 0.9), y - 32, W, 64); ctx.restore(); say(v + '%', xr - W * v / 100 - 24, y + 1, 46, C.text, 'right'); }); });
  rise(t, th + 0.2, () => say('מתוך כל האור', 200, 344, 28, C.ink2, 'left', { w: 600 }));
  tile3(t, s7 + 0.1, 660, 378, 540, 214, HEAT, () => { say('המחיר', 1170, 412, 32, HEAT, 'right', { shadow: 0 }); a2_coin(1050, 490, 36, 5); say('צורן', 1050, 562, 28, C.ink2, 'center', { shadow: 0, w: 600 }); for (let i = 0; i < 9; i++) a2_coin(720 + (i % 5) * 46, 510 - Math.floor(i / 5) * 40, 32, 5); say('משולש צומת', 812, 566, 28, C.text, 'center', { shadow: 0, w: 600 }); });
  tile3(t, ok - 1.6, 80, 378, 540, 214, C.c, () => { say('הלוח', 590, 412, 32, C.c, 'right', { shadow: 0 }); const h = 116, w = 190; panel3(330, 422, w, h, 8, 5, { lit: 0.12 }); say('צורן', 425, 566, 28, C.ink2, 'center', { shadow: 0, w: 600 }); const z = Math.sqrt(q); panel3(196 - w * z / 2, 422 + h * (1 - z), w * z, h * z, 6, 4, { lit: 0.9, edge: C.c }); say('משולש צומת', 196, 566, 28, C.text, 'center', { shadow: 0, w: 600 }); }, { on: io(t, ok - 0.1, 0.4) });
}

/* ------------------------------------------------------------------ C · power = voltage x current */
function a2_circ(x, y, t, m, amps) {      // the cell and what is connected to it: 0 a bulb, 1 a plain wire, 2 nothing; x, y the middle
  cell3(x - 160, y - 62, 116, 124, { sheen: 0.8 }); const L = [[x - 102, y - 62], [x - 102, y - 116], [x + 110, y - 116], [x + 110, y - 40]], B = [[x + 110, y + 44], [x + 110, y + 116], [x - 102, y + 116], [x - 102, y + 62]];
  if (m === 1) flow3(L.concat(B), t, C.a, { v: 170, w: 7 }); else { flow3(L, t, C.a, { on: m === 0 ? 1 : 0, v: 90 }); flow3(B, t, C.a, { on: m === 0 ? 1 : 0, v: 90 }); if (m === 0) bulb3(x + 110, y - 6, 0.62, 0.4 + 0.6 * clamp(amps === undefined ? 1 : amps)); else { dot(x + 110, y - 36, 9, C.d); dot(x + 110, y + 40, 9, C.d); } }
}
function a2_formula(t, a, b, c) { rise(t, a, () => { head('הספק', 884, 96, 100, C.star); }); rise(t, b, () => { say('=', 746, 94, 60, C.text); head('מתח', 620, 96, 100, C.e); }); rise(t, c, () => { say('×', 494, 94, 60, C.text); head('זרם', 372, 96, 100, C.a); }); }
function a2_zero(t) {
  a2_formula(t, S('c1') + 0.6, cue('c1', 0) - 0.3, cue('c1', 1) - 0.3); const c = [cue('c2', 0), cue('c2', 1)], an = cue('c4', 0);
  [['לא מחובר לכלום', 2, 'גבוה', '0', S('c2') + 0.1, c[0] - 1.6, c[0] - 0.1, 930], ['מחובר בחוט פשוט', 1, '0', 'גדול', c[0] + 1.3, c[1] - 0.1, c[1] - 1.6, 350]].forEach(([s, m, v, i, t0, tv, ti, x], k) => tile3(t, t0, x - 270, 154, 540, 334, k ? C.a : C.e, () => {
    say(s, x, 186, 34, C.text, 'center', { shadow: 0 }); ctx.save(); ctx.translate(x + 20, 288); ctx.scale(0.62, 0.62); a2_circ(0, 0, Math.min(t, S('CQ')), m); ctx.restore();
    [['מתח', v, C.e, tv, x + 175], ['זרם', i, C.a, ti, x], ['הספק', '0', C.star, an - 0.1, x - 175]].forEach(([n, z, col, a, xx], j) => { say(n, xx, 392, 30, C.ink2, 'center', { shadow: 0, w: 600 }); if (j === 2 && t < a) { if (t > S('c3')) grp(lin(t, S('c3'), 0.3), () => say('?', xx, 446, 60, C.star, 'center', { shadow: 0 })); } else rise(t, a, () => say(z, xx, 446, z === '0' ? 64 : 46, z === '0' ? C.d : col, 'center', { shadow: 0 })); if (j < 2) say(j ? '=' : '×', xx - 88, 444, 40, C.ink2, 'center', { shadow: 0 }); }); }));
  ask3(t, S('c3') + 0.05, 'כמה הספק מקבלים בכל מקרה?', { end: an }); rule3(t, an + 0.05, 'אפס, בשני המקרים', { col: C.d });
}
const A2C = plot3({ x0: 120, y0: 100, x1: 780, y1: 500, xmin: 0, xmax: 3.2, ymin: 0, ymax: 0.62 });
function a2_curve(t) {
  const M = N3.cell({}), b = cue('c5', 0), w = cue('c5', 1), n = cue('c5', 2), x = 1030; rise(t, S('c5'), () => { A2C.frame('מתח (וולט)', 'זרם (אמפר)'); [1, 2, 3].forEach((v) => A2C.tick(v, String(v), 'x')); [0.2, 0.4].forEach((v) => A2C.tick(v, String(v), 'y')); }); const pp = io(t, S('c5') + 0.2, 1.0); if (pp > 0) A2C.path(A2C.fn((v) => M.I(v), 0, M.voc, 200), C.a, 6, pp);
  const s1 = io(t, b - 0.8, 1.6), v = mixN(0, M.vmp, s1), I = M.I(v); if (pp >= 1) { grp(lin(t, S('c5') + 1.1, 0.3), () => { [[0, M.isc], [M.voc, 0]].forEach(([a, c], i) => { dot(A2C.X(a), A2C.Y(c), 11, C.d); lab3('0 ואט', A2C.X(a) + (i ? 22 : 24), A2C.Y(c) + (i ? -28 : 34), C.d, 'left', 32); }); }); const X0 = A2C.X(v), Y0 = A2C.Y(I); if (s1 > 0) { ctx.save(); ctx.fillStyle = rgba(C.star, 0.26); ctx.fillRect(A2C.x0, Y0, X0 - A2C.x0, A2C.y1 - Y0); ctx.shadowColor = C.star; ctx.shadowBlur = 22 * K; dot(X0, Y0, 14, C.star); ctx.restore(); if (s1 >= 1) { line(X0, Y0, X0, A2C.y1, C.star, 3, [8, 7]); line(A2C.x0, Y0, X0, Y0, C.star, 3, [8, 7]); } } }
  rise(t, w - 2.7, () => num3('2.4', 'וולט', x, 130, C.e, 72)); rise(t, w - 1.3, () => { say('×', x, 194, 40, C.ink2); num3('0.5', 'אמפר', x, 254, C.a, 72); }); rise(t, w - 0.2, () => { line(x - 130, 308, x + 130, 308, C.ink2, 3); num3('1.2', 'ואט', x, 376, C.star, 116); }); rise(t, n - 0.2, () => head('נקודת ההספק המרבי', x, 506, fit('נקודת ההספק המרבי', 400, 84), C.star));
}

/* ------------------------------------------------------------------ D · a hot cell, a row of cells */
function a2_therm(x, y, h, T) { const hot = clamp((T - 28) / 47), hh = h * clamp((T + 20) / 110), col = mix('#7fd0ff', HEAT, hot); ctx.save(); rrect(x - 18, y, 36, h + 20, 18); ctx.fillStyle = 'rgba(8,14,32,.9)'; ctx.fill(); ctx.strokeStyle = '#c9d3e4'; ctx.lineWidth = 4; ctx.stroke(); ctx.shadowColor = col; ctx.shadowBlur = 16 * K; dot(x, y + h + 26, 31, col); ctx.fillStyle = col; rrect(x - 9, y + h + 16 - hh, 18, hh + 10, 9); ctx.fill(); ctx.restore(); }
function a2_heat(t) {
  const c = cue('d1', 0), e = cue('d1', 1), T = 28 + 47 * io(t, S('d1') + 0.8, c - S('d1') - 0.6), hot = clamp((T - 28) / 47), A = N3.cell({}).vmp, B = N3.cell({ t: 75 }).vmp, k = 120, yb = 480; sunGlow(600, 60, 28, 1);
  rise(t, S('d1') + 0.05, () => { panel3(690, 180, 370, 280, 5, 4, { hot: hot * 0.8, lit: 0.6 }); for (let i = 0; i < 4; i++) { const u = (t * 0.45 + i / 4) % 1; grp(hot * Math.sin(Math.PI * u) * 0.9, () => dev3('heat', 740 + i * 90, 160 - 44 * u, 1.0, HEAT)); } a2_therm(1140, 180, 230, T); }); rise(t, c - 0.2, () => num3('75', 'מעלות', 880, 540, HEAT, 100));
  rise(t, S('d1') + 1.4, () => { say('המתח של תא אחד', 300, 96, 40, C.text); line(110, yb, 490, yb, C.ink2, 3); bar3(400, yb, 120, A * k, C.e); say('2.4', 400, yb - A * k - 34, 48, C.text); say('רגיל', 400, yb + 34, 32, C.ink2); }); rise(t, e - 0.9, () => { const h = mixN(A, B, io(t, e - 0.4, 0.7)); bar3(200, yb, 120, h * k, HEAT); say('חם', 200, yb + 34, 32, HEAT); line(130, yb - A * k, 470, yb - A * k, 'rgba(230,238,255,.6)', 3, [8, 7]); }); rise(t, e - 0.15, () => say('2.1', 200, yb - B * k + 40, 52, '#fff'));
}
function a2_row(t) {                      // voltages that add up, until they reach the battery's
  const c = cue('d2', 0), ad = cue('d2', 1), n = 4; tile3(t, c - 1.2, 80, 84, 320, 390, C.c, () => { batt3(180, 130, 120, 190, 0.55, { col: C.c }); rise(t, c - 0.15, () => num3('34', 'וולט', 240, 404, C.c, 92)); });
  for (let i = 0; i < n; i++) { const x = 1120 - i * 170, a = i ? ad - 0.9 + i * 0.5 : S('d2') + 0.5 + c - S('d2'); rise(t, a, () => { if (i) line(x + 54, 210, x + 116, 210, '#aeb9cd', 7); cell3(x - 54, 146, 108, 128, { sheen: 0.7, hot: 0.55 }); say('2.1', x, 318, 40, HEAT); if (i) say('+', x + 85, 318, 40, C.ink2); say(ltr3((2.1 * (i + 1)).toFixed(1)), x, 404, 54, C.star); }); }
  rise(t, ad + 1.3, () => { [0, 1, 2].forEach((i) => dot(530 - i * 24, 210, 6, C.ink2)); }); rise(t, ad + 0.4, () => say('ביחד:', 1210, 452, 30, C.ink2, 'right', { w: 600 }));
  ask3(t, ad + 1.0, 'כמה תאים חמים צריך?');
}
function a2_seventeen(t) {
  const c = cue('d3', 0), h = cue('d4', 0), x0 = 96, w = 64; for (let i = 0; i < 17; i++) rise(t, S('d3') + 0.1 + i * (c - S('d3')) / 19, () => { const x = 1280 - x0 - (i + 1) * w; cell3(x + 4, 96, w - 8, 118, { sheen: 0.6, n: 7, hot: 0.55 }); say(String(i + 1), x + w / 2, 240, 24, i === 16 ? C.star : C.ink2, 'center', { shadow: 0 }); }, 24);
  rise(t, S('d3') + 0.7, () => say(ltr3('34 ÷ 2.1 = 16.2'), 640, 318, 64, C.text)); rise(t, c - 0.2, () => num3('17', 'תאים', 640, 422, C.star, 130)); rule3(t, h - 0.3, 'סופרים לפי התא החם', { y: 548 });
}
function a2_diode(t) {
  const x0 = 96, w = 64, y = 250, idx = 9, H = 118, sh = cue('d5', 0), by = cue('d5', 1), pa = by + 1.6, s1 = io(t, sh - 1.5, 0.6), dio = lin(t, by - 0.3, 0.4), fl = t < sh ? 1 : t < pa ? 0 : 1, my = y + H / 2, bad = x0 + idx * w, cx = bad + w / 2;
  flow3([[1184, my], [1236, my], [1236, 500], [44, 500], [44, my], [100, my]], t, C.a, { on: fl, v: 130 }); batt3(560, 470, 160, 60, 0.6, { col: C.c, lie: 1 }); for (let i = 0; i < 17; i++) { cell3(x0 + i * w + 4, y, w - 8, H, { sheen: 0.6, n: 7 }); if (i === idx && s1 > 0) { ctx.save(); ctx.globalAlpha *= 0.82 * s1; ctx.fillStyle = '#04060d'; ctx.fillRect(x0 + i * w + 4, y, w - 8, H); ctx.restore(); } }
  grp(0.9, () => { const L = t > pa ? [[100, my], [bad - 2, my], [bad - 2, y + H + 40], [bad + w + 2, y + H + 40], [bad + w + 2, my], [1184, my]] : [[100, my], [1184, my]]; flow3(L, t, C.a, { on: fl, v: 130, wire: 'rgba(120,200,255,.35)', w: 4 }); });
  if (s1 > 0) grp(s1, () => { const g = ctx.createLinearGradient(0, 158, 0, y); g.addColorStop(0, 'rgba(2,4,10,.9)'); g.addColorStop(1, 'rgba(2,4,10,.5)'); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - 40, 158); ctx.lineTo(cx + 40, 158); ctx.lineTo(cx + w / 2 - 4, y); ctx.lineTo(cx - w / 2 + 4, y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c9d3e4'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx + 34, 148); ctx.lineTo(cx + 120, 178); ctx.stroke(); ctx.fillStyle = '#dfe7f4'; ctx.beginPath(); ctx.moveTo(cx - 52, 112); ctx.quadraticCurveTo(cx, 206, cx + 52, 112); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, 150); ctx.lineTo(cx, 84); ctx.stroke(); ctx.restore(); dot(cx, 84, 8, C.star); say('הצל של האנטנה', cx + 142, 118, 32, C.ink2, 'left', { w: 600 }); });
  if (dio > 0) grp(dio, () => { const lit = t > pa; for (let i = 0; i < 17; i++) { const xx = x0 + i * w, yy = y + H + 40, on = i === idx && lit, col = on ? C.c : '#8d9ab3', l = on ? 6 : 3; line(xx + 2, y + H, xx + 2, yy, col, l); line(xx + w - 2, y + H, xx + w - 2, yy, col, l); line(xx + 2, yy, xx + w - 2, yy, col, l); const mx = xx + w / 2; ctx.save(); if (on) { ctx.shadowColor = col; ctx.shadowBlur = 18 * K; } tri([mx - 11, yy - 13], [mx - 11, yy + 13], [mx + 9, yy], col); line(mx + 11, yy - 13, mx + 11, yy + 13, col, 5); ctx.restore(); } if (lit) pulse(cx, y + H + 40, t, C.c, 44); });
  const wx = 370, k1 = 1 - lin(t, by - 0.5, 0.3); if (k1 > 0) grp(k1, () => { rise(t, sh - 1.4, () => say('תא אחד בצל', wx, 100, 52, C.text)); rise(t, sh - 0.15, () => say('חוסם את כולם', wx, 170, 52, C.d)); }); rise(t, by - 0.2, () => head('דיודת מעקף', wx, 108, 110, C.c)); rise(t, pa - 0.3, () => say('דרך צדדית לזרם', wx, 188, 42, C.text));
}

/* ------------------------------------------------------------------ E, F · now you, from memory */
function a2_rec1(t) {
  const c = cue('e1', 0), an = cue('e2', 0) - 0.15, G = A2G, yf = a2_ladder(t, S('e1') + 0.6, { all: 1 }), wx = 244, e = 0.56 * G.k; rise(t, S('e1') + 0.1, () => { say('עכשיו תורכם,', wx, 110, 42, C.star); say('בלי להסתכל אחורה', wx, 164, 42, C.star); });
  [0, 1].forEach((i) => { const x = 1010 - i * 230, t0 = c - 1.6 + i * 0.5, col = '#ff9a3c'; rise(t, t0, () => { photon3(x + 110, G.y0 - 150, x + 24, G.y0 - 40, 0.5, col, { amp: 13, w: 5, len: 50, stay: 1 }); }); rise(t, c - 0.2 + i * 0.2, () => { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12 * K; rrect(x - 15, G.y0 - e, 30, e, 6); ctx.fill(); ctx.restore(); say('חצי', x - 30, G.y0 - e / 2 - 6, 34, col, 'right'); }); });
  rise(t, S('e1') + 1.4, () => { line(G.x + 60, G.y0, G.x + 60, yf, C.star, 4, [7, 7]); say('הפער', G.x + 78, (G.y0 + yf) / 2, 32, C.star, 'left'); }); if (t < an) rise(t, c + 1.0, () => qm(wx, 320, 170, C.star, 1)); rise(t, an, () => head('אפס', wx, 320, 190, C.d));
  ask3(t, c + 0.9, 'כמה אלקטרונים משתחררים?', { end: an }); rule3(t, an + 0.8, 'כל פוטון משלם לבד');
}
function a2_rec2(t) {
  const an = cue('f2', 0) - 0.2, c = cue('f1', 0); rise(t, S('f1') + 0.05, () => head('ועוד אחת', 640, 92, 96, C.star));
  [['לוח חם', 1, HEAT, 930, 75], ['לוח קר', 0, '#a8dcff', 350, 5]].forEach(([s, h, col, x, T], i) => tile3(t, S('f1') + 0.5 + i * 0.3, x - 230, 150, 460, 316, col, () => { grp(i ? 0.6 : 1, () => { panel3(x - 170, 206, 250, 180, 5, 4, { hot: h * 0.8, lit: 0.6 }); a2_therm(x + 150, 196, 150, T); say(s, x, 432, 44, col, 'center', { shadow: 0 }); if (h) for (let j = 0; j < 3; j++) { const u = (Math.min(t, S('FQ')) * 0.45 + j / 3) % 1; grp(Math.sin(Math.PI * u) * 0.9, () => dev3('heat', x - 130 + j * 84, 196 - 20 * u, 0.7, HEAT)); } }); }, { on: i ? 0 : io(t, c - 0.2, 0.4) }));
  ask3(t, c + 0.6, 'למה סופרים לפי החם?', { end: an }); rule3(t, an + 0.05, 'תא חם נותן פחות מתח');
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, s3 = a2_sky(3), s5 = a2_sky(5), s4 = a2_sky(4);
    scene(t, 0, q('s2'), a2_title, a2_titleTop, { first: 1 });
    scene(t, q('s2'), q('a1'), s3, a2_way, D);
    scene(t, q('a1'), q('a4'), s3, a2_q1, D);
    scene(t, q('a4'), q('a5'), s3, a2_rain, D);
    scene(t, q('a5'), q('a6'), s3, a2_colors, D);
    scene(t, q('a6'), q('b1'), s3, a2_gap, D);
    scene(t, q('b1'), q('b4'), s5, a2_spec, D);
    scene(t, q('b4'), q('b6'), s5, a2_stack, D);
    scene(t, q('b6'), q('c1'), s5, a2_triple, D);
    scene(t, q('c1'), q('c5'), s3, a2_zero, D);
    scene(t, q('c5'), q('d1'), s3, a2_curve, D);
    scene(t, q('d1'), q('d2'), s3, a2_heat, D);
    scene(t, q('d2'), q('d3'), s3, a2_row, D);
    scene(t, q('d3'), q('d5'), s3, a2_seventeen, D);
    scene(t, q('d5'), q('e1'), s3, a2_diode, D);
    scene(t, q('e1'), q('f1'), s4, a2_rec1, D);
    scene(t, q('f1'), q('g1'), s4, a2_rec2, D);
    scene(t, q('g1'), DUR + 5, s4, (z) => close3(z, 'g1', END3), D);
    steps3(t, [['a1', 'b1', 'שאלה 1 מתוך 3'], ['b1', 'c1', 'שאלה 2 מתוך 3'], ['c1', 'e1', 'שאלה 3 מתוך 3']]); thinks3(t);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
