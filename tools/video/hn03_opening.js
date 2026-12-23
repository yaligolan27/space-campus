/* Space engineering, chapter 3 opening video ("two satellites, two empty batteries"): the scenes, on hq.js, space3d.js and hn03_kit.js.
   Narration rows and cue words: hn03_opening_script.py. Timeline: courses/spaceeng/chapters/03-power/videos/opening/. Every time is a row
   start S(), a cue() or a row end. True to scale: the balls of b1 (58 and 16.5 cm, a grapefruit of 12), the battery share of a2 (51 of
   84 kg), the years of b3, the orbit and the shadow of d2. Names here start with o3. */
'use strict';

/* ------------------------------------------------------------------ S · the title: a flight that ends in the dark */
const o3night = (t) => io(t, cue('s1', 0) - 0.5, 1.3);
function o3title(t) { fly3(t, { night: o3night(t), cam: [3.0, 2.7, 5.4], sat: { dy: 150, scale: 0.84 }, earth: { dy: 60 } }); }
function o3titleTop(t) {
  shade(0.62, 'top'); rise(t, 0.35, () => say(L2('Chapter 3', 'פרק 3'), 640, 82, 34, C.star, 'center', { ls: '0.1em' }));
  rise(t, 0.55, () => { const s = L2('Satellite power', 'מקורות חשמל של לוויינים'); head(s, 640, 176, fit(s, 1100, 128)); });
  rise(t, cue('s1', 0) - 0.1, () => { const s = L2('And in the shadow?', 'ומה קורה בצל?'); say(s, 640, 288, 58, C.e, 'center', { shadow: 40 }); });
}

/* ------------------------------------------------------------------ A · Sputnik */
function o3globe(t, k) { G3.earth({ cam: [0.4, 1.0, 3.5], look: [SX(k ? 0.9 : 0.95), 0.12, 0], fov: 38, spin: 0.6 + 0.02 * t, sun: [-0.5, 0.45, 0.8] }); }
function o3sput(t) { o3globe(t); const x = X(860), on = lin(t, cue('a1', 1) - 0.1, 0.3) * (1 - lin(t, cue('a3', 1) - 0.1, 0.2)); if (on > 0) grp(on, () => wave3(860 + (HE ? -440 : 0), 300, t, C.c, { r0: 150, r1: 760, n: 5, v: 0.55 }));
  rise(t, cue('a1', 0) - 0.3, () => { const cx = HE ? 420 : 860; sput3(cx, 300 + 5 * Math.sin(t * 0.8), 132, { flip: HE, cut: io(t, cue('a2', 1) - 0.4, 0.5), fill: 51 / 84, lv: 1 - 0.99 * io(t, S('a3') + 0.05, cue('a3', 0) + 1.2 - S('a3')) }); }, 60); }
function o3sputTop(t) {
  shade(0.86, 'start'); const x = X(92), A = AL('left'), a1 = 1 - lin(t, S('a2') - 0.2, 0.3), a3 = lin(t, S('a3') - 0.15, 0.3);
  if (a1 > 0) grp(a1, () => { rise(t, S('a1') + 0.1, () => say(L2('October 1957', 'אוקטובר 1957'), x, 150, 40, C.ink2, A)); rise(t, cue('a1', 0) - 0.1, () => { const s = L2('Sputnik 1', 'ספוטניק 1'); head(s, x, 250, 128, C.star, A); }); rise(t, cue('a1', 0) + 0.7, () => say(L2('the first satellite', 'הלוויין הראשון'), x, 338, 40, C.text, A)); rise(t, cue('a1', 1) - 0.05, () => say(L2('beep, beep, beep', 'ביפ, ביפ, ביפ'), x, 420, 44, C.c, A)); });
  grp(Math.min(lin(t, S('a2'), 0.3), 1 - a3), () => { rise(t, cue('a2', 0) - 0.1, () => { num3('84', L2('kg', 'ק״ג'), x, 200, C.text, 120, 'start'); }); rise(t, cue('a2', 1) - 0.1, () => { num3('51', L2('kg of batteries', 'ק״ג סוללות'), x, 348, C.c, 120, 'start'); say(L2('more than half', 'יותר מחצי'), x, 440, 36, C.ink2, A); }); });
  if (a3 > 0) grp(a3, () => { const u = lin(t, S('a3') + 0.05, cue('a3', 0) + 1.2 - S('a3')), d = Math.round(21 * u), qt = cue('a3', 1); rise(t, S('a3'), () => { num3(String(d), L2('days', 'ימים'), x, 200, u >= 1 ? C.d : C.text, 120, 'start'); }); rise(t, qt - 0.1, () => { const s = L2('silent', 'שקט'); head(s, x, 330, 110, C.d, A); }); rise(t, qt + 1.5, () => { const s = L2('two more months in orbit', 'עוד חודשיים במסלול'); say(s, x, 440, 36, C.ink2, A); }); });
}

/* ------------------------------------------------------------------ B · Vanguard */
function o3fruit(x, y, r) { ball3(x, y, r, '#ffe9a8', '#f2b13c', '#a85a12'); ctx.save(); ctx.fillStyle = 'rgba(255,240,190,.35)'; const q = prng(12); for (let i = 0; i < 70; i++) { const a = q() * TAU3, d = Math.sqrt(q()) * r * 0.92; ctx.beginPath(); ctx.arc(x + d * Math.cos(a), y + d * Math.sin(a), 1.6, 0, 7); ctx.fill(); } ctx.restore(); dot(x + r * 0.12, y - r * 0.86, r * 0.07, '#5a7a2a'); }
function o3vang(t) {
  skyBack(t, { key: 4 }); const k = 5.4, y = 330, bx = X(980), vx = X(560), gx = X(250);            // 5.4 px to a centimetre
  grp(0.9, () => sput3(bx, y, 29 * k, { flip: HE })); rise(t, cue('b1', 0) - 0.35, () => vang3(vx, y, 8.25 * k)); rise(t, cue('b1', 1) - 0.2, () => o3fruit(gx, y, 6 * k));
}
function o3vangTop(t) {
  rise(t, S('b1') + 0.05, () => say(L2('March 1958', 'מרץ 1958'), 640, 70, 38, C.ink2)); rise(t, S('b1') + 0.2, () => lab3(L2('Sputnik 1', 'ספוטניק 1'), X(980), 540, C.ink2, 'center', 34));
  rise(t, cue('b1', 0) - 0.1, () => lab3('Vanguard 1', X(560), 480, C.star, 'center', 44)); rise(t, cue('b1', 1) - 0.1, () => lab3(L2('a grapefruit', 'אשכולית'), X(250), 420, C.text, 'center', 36)); rise(t, cue('b1', 1) + 0.6, () => note3(L2('to scale', 'בקנה מידה'), X(250), 540));
}
function o3two(t) { skyBack(t, { key: 4 }); }
function o3tx(x, y, t, on, col) { if (on > 0) grp(on, () => wave3(x, y - 34, t, col, { r0: 34, r1: 150, n: 3, v: 0.7, a: 0.9 })); line(x, y + 40, x, y - 26, '#dfe6f2', 7); line(x - 34, y + 40, x + 34, y + 40, '#dfe6f2', 7); dot(x, y - 34, 12, on > 0.4 ? col : '#66718a'); }
function o3twoTop(t) {
  const c0 = cue('b2', 0), c1 = cue('b2', 1), die = c0 + 1.6, xa = X(340), xb = X(940), lv = 1 - io(t, c0 + 0.2, die - c0 - 0.2), on = 1 - lin(t, die, 0.2);
  rise(t, S('b2') + 0.0, () => say(L2('two transmitters', 'שני משדרים'), 640, 66, 40, C.ink2));
  tile3(t, S('b2') + 0.1, xa - 260, 116, 520, 440, on > 0 ? C.c : C.d, () => { o3tx(xa - 110, 330, t, on, C.c); batt3(xa + 60, 240, 100, 170, lv); lab3(L2('battery', 'סוללה'), xa + 110, 460, C.text, 'center', 34); rise(t, die, () => { const s = L2('silent in 1958', 'נדם ב-1958'); lab3(s, xa, 520, C.d, 'center', fitText(s, 440, 38)); }); });
  tile3(t, c1 - 0.35, xb - 260, 116, 520, 440, C.star, () => { o3tx(xb - 110, 330, t, 1, C.c); for (let i = 0; i < 6; i++) { const p = u01(t, c1 - 0.1 + i * 0.12, 0.35); if (p > 0) grp(p, () => cell3(xb + 34 + (i % 2) * 74, 212 + Math.floor(i / 2) * 74, 64, 64, { n: 6, sheen: 0.9 })); } lab3(L2('six solar cells', 'שישה תאים סולריים'), xb + 104, 460, C.star, 'center', 30); rise(t, c1 + 1.0, () => lab3(L2('still on the air', 'ממשיך לשדר'), xb, 520, C.c, 'center', 38)); });
}
function o3years(t) { o3globe(t, 1); shade(0.55, 'all'); }
function o3yearsTop(t) {
  const x0 = 210, x1 = 1130, XX = (y) => x0 + (y - 1957.5) / 7.5 * (x1 - x0), c0 = cue('b3', 0), u = io(t, S('b3') + 0.1, c0 + 0.5 - S('b3')), now = 1958.21 + (1964.37 - 1958.21) * u, yy = 512;           // years run to the right in both languages, like a graph
  line(x0 - 20, yy, x1 + 20, yy, C.ink2, 3); for (let y = 1958; y <= 1964; y++) { line(XX(y), yy, XX(y), yy + 10, C.ink2, 3); lab3(String(y), XX(y), yy + 36, C.ink2, 'center', 28); }
  const row = (y, n, a, b, col, end) => { lab3(n, x0 - 20, y - 36, C.text, 'left', 30); ctx.save(); rrect(XX(a), y - 14, Math.max(8, XX(b) - XX(a)), 28, 14); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16 * K; ctx.fill(); ctx.restore(); if (end) lab3(end, XX(b) + 18, y, col, 'left', 28); };
  row(218, L2('Sputnik 1, batteries', 'ספוטניק 1, סוללות'), 1957.76, 1957.82, C.d, L2('3 weeks', '3 שבועות')); row(322, L2('Vanguard 1, battery', 'Vanguard 1, סוללה'), 1958.21, 1958.45, C.d, L2('silent in 1958', 'נדם ב-1958')); row(426, L2('Vanguard 1, solar cells', 'Vanguard 1, תאים סולריים'), 1958.21, now, C.c);
  if (u > 0 && u < 1) pulse(XX(now), 426, t, C.c, 34); rise(t, c0 - 0.1, () => pill3('1964', XX(1964.37) - 40, 372, C.c, { size: 36 })); rise(t, cue('b3', 1) - 0.1, () => { const s = L2('more than six years', 'יותר משש שנים'); head(s, 640, 98, fit(s, 1000, 110), C.star); });
}

/* ------------------------------------------------------------------ C · electricity that keeps coming; our satellite */
function o3keep(t) { fly3(t, { night: io(t, cue('c1', 0) - 0.3, 0.8), sat: { dy: -60, scale: 0.8 } }); shade(0.35, 'bottom'); }
function o3keepTop(t) {
  shade(0.3, 'top'); rise(t, S('c1') + 0.15, () => { const s = L2('It has to keep coming', 'החשמל צריך להגיע כל הזמן'); head(s, 640, 86, fit(s, 1080, 92)); });
  const D = [[C.e, L2('in the shadow', 'בצל')], [C.b, L2('in year seven', 'בשנה השביעית')], [C.d, L2('when something breaks', 'כשמשהו נשבר')]];
  D.forEach(([col, s], i) => { const x = X(236 + i * 404); tile3(t, cue('c1', i) - 0.25, x - 190, 382, 380, 208, col, () => {
    if (i === 0) { ctx.save(); ctx.beginPath(); ctx.arc(x, 454, 46, 0, 7); ctx.clip(); const g = ctx.createLinearGradient(x - 46, 0, x + 46, 0); g.addColorStop(0, '#6bb7ee'); g.addColorStop(0.45, '#28538f'); g.addColorStop(0.6, '#0b1430'); g.addColorStop(1, '#060a1c'); ctx.fillStyle = g; ctx.fillRect(x - 46, 408, 92, 92); ctx.restore(); circle(x, 454, 46, rgba(C.e, 0.8), 3); dot(x + 66, 454, 7, C.e); }
    if (i === 1) { for (let k = 0; k < 7; k++) { const p = lin(t, cue('c1', 1) + k * 0.09, 0.15), h = 78 - k * 5; bar3(x - 105 + k * 35, 500, 24, h * p, k === 6 ? C.star : C.b); } }
    if (i === 2) { const p = lin(t, cue('c1', 2) + 0.1, 0.25); panel3(x - 92, 420, 76, 66, 3, 3, {}); panel3(x + 16, 420, 76, 66, 3, 3, { dark: p > 0.5 ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [] }); line(x - 16, 453, x + 16, 453, C.ink2, 5); if (p > 0) grp(p, () => crossMark(x + 54, 453, 4, C.d)); }
    say(s, x, 552, fitText(s, 340, 36), C.text, 'center', { shadow: 0 }); }); });
}
function o3ours(t) { const u = lin(t, S('c2'), DD('c2')); return fly3(t, { lat: 47, lon: 3, cam: [3.4 - 0.5 * u, 3.2, 5.6 - 0.4 * u], sat: { dx: SX(150), dy: -40 } }); }
function o3oursTop(t, st) {
  shade(0.55, 'start'); const x = X(80), A = AL('left'); rise(t, cue('c2', 0) - 0.15, () => { const s = L2('Our satellite', 'הלוויין שלנו'); head(s, x, 130, 112, C.star, A); }); rise(t, cue('c2', 1) - 0.1, () => { num3('700', L2('km up', 'ק״מ גובה'), x, 262, C.text, 92, 'start'); });
  rise(t, cue('c2', 2) - 0.1, () => { const s = L2('photographs farm fields', 'מצלם שדות חקלאיים'); say(s, x, 372, 38, C.c, A); }); rise(t, cue('c2', 2) + 1.0, () => num3('7', L2('years', 'שנים'), x, 478, C.text, 92, 'start'));
}

/* ------------------------------------------------------------------ D · 240 watts, 35 minutes, 37,000 nights */
function o3bulbs(t) { skyBack(t, { key: 5 }); const c = cue('d1', 1); for (let i = 0; i < 4; i++) { const on = Math.max(0.0, lin(t, c - 0.15 + i * 0.16, 0.2)); rise(t, S('d1') + 0.15 + i * 0.06, () => bulb3(X(290 + i * 234), 376, 1.18, on), 40); } }
function o3bulbsTop(t) { rise(t, cue('d1', 0) - 0.15, () => num3('240', L2('watts', 'ואט'), 640, 150, C.star, 150)); rise(t, cue('d1', 1) + 0.3, () => say(L2('four old light bulbs of 60 watts', 'ארבע נורות ישנות של 60 ואט'), 640, 556, 38, C.text)); }
function o3orb(t) { const n = 3.2, u0 = -1.9, u = u0 + (t - S('d2')) * 0.62; return orbit3(t, { u: u, cone: io(t, cue('d2', 1) - 0.4, 0.6), dx: SX(-190), dy: -20, fov: 33 }); }
function o3orbTop(t, st) {
  sunGlow(24, 200, 26, 0.9); const x = HE ? 170 : 1200; shade(0.25, 'end'); rise(t, cue('d2', 0) - 0.1, () => { num3b('99', L2('minutes a lap', 'דקות להקפה'), x, 190, C.b); }); rise(t, cue('d2', 1) - 0.1, () => { num3b('35', L2('minutes of dark', 'דקות של חושך'), x, 390, C.e); });
}
function num3b(v, lbl, x, y, col) { const A = AL('right'); say(v, x, y, 132, col, A, { shadow: 26 }); say(lbl, x, y + 92, fitText(lbl, 400, 38), C.text, A); }
function o3nights(t) { fly3(t, { night: 1, u: 0.02 + 0.03 * (t - S('d3')), sat: { dy: 110, scale: 0.86 }, earth: { dy: 50 } }); shade(0.45, 'top'); }
function o3nightsTop(t) { const c = cue('d3', 0), u = io(t, S('d3') + 0.1, c + 0.7 - S('d3') - 0.1), v = Math.round(37 * u * u) * 1000; rise(t, S('d3'), () => { num3(f3(v), L2('nights', 'לילות'), 640, 190, u >= 1 ? C.star : C.text, 170); }); rise(t, S('d3') + 0.3, () => say(L2('in seven years', 'בשבע שנים'), 640, 78, 40, C.ink2)); }

/* ------------------------------------------------------------------ E · the six topics */
const O3T = [['e1', C.a, 'How much power?', 'כמה חשמל צריך?'], ['e2', C.star, 'The solar cell', 'התא הסולרי'], ['e3', C.star, 'The panels', 'הלוחות'], ['e4', C.c, 'The battery', 'הסוללה'], ['e5', HEAT, 'Without the Sun', 'בלי שמש'], ['e6', C.e, 'One system', 'מערכת אחת']];
function o3topics(t) { skyBack(t, { key: 6 }); }
function o3pic(i, x, y, t) {
  const t0 = cue(O3T[i][0], 0);
  if (i === 0) { ['comp', 'cam', 'tx'].forEach((k, j) => grp(lin(t, t0 + j * 0.25, 0.25), () => dev3(k, x + (j - 1) * 92, y, 1.05, C.a))); }
  if (i === 1) { cell3(x - 56, y - 44, 112, 88, { n: 8, sheen: 1 }); photon3(x - 170, y - 70, x - 30, y - 6, (t * 0.8) % 1, C.star, { wl: 18, amp: 9, len: 40, w: 4 }); }
  if (i === 2) panel3(x - 118, y - 46, 236, 92, 8, 3, { p: lin(t, t0 - 0.1, 0.9) });
  if (i === 3) batt3(x - 96, y - 40, 184, 80, 0.8 + 0.2 * Math.cos((t - t0) * 2.2), { lie: 1, col: C.c });
  if (i === 4) { src3('fuel', x - 80, y, 0.95, t); src3('rtg', x + 80, y, 0.95, t); }
  if (i === 5) { const pt = [[x - 110, y], [x, y - 40], [x + 110, y], [x, y + 40]]; pt.forEach((p, j) => line(p[0], p[1], pt[(j + 1) % 4][0], pt[(j + 1) % 4][1], C.ink2, 4)); panel3(x - 146, y - 26, 72, 52, 3, 2, {}); batt3(x - 20, y - 70, 40, 56, 0.8); bolt3(x, y + 42, 0.75, C.star); dev3('cam', x + 112, y, 0.95, C.a); }
}
function o3topicsTop(t) {
  rise(t, S('e1') + 0.0, () => say(L2('SIX TOPICS', 'שישה נושאים'), 640, 56, 34, C.star, 'center', { ls: '0.08em' }));
  O3T.forEach(([id, col, en, he], i) => { const x = X(236 + (i % 3) * 404), y = 96 + Math.floor(i / 3) * 256, t0 = S(id) + (i ? 0 : 0.35), on = i < 5 ? 1 - lin(t, S(O3T[i + 1][0]), 0.3) : 1 - lin(t, E('e6') - 0.6, 0.3); ghostCard(t, t0, x - 190, y, 380, 238);
    rise(t, t0, () => { ctx.globalAlpha *= 0.66 + 0.34 * Math.max(on, lin(t, E('e6') - 0.6, 0.3)); glass(x - 190, y, 380, 238, { a: 0.8, edge: rgba(col, 0.4 + 0.6 * on), lw: 1.6 + 2 * on }); o3pic(i, x, y + 92, t); badge(i + 1, x + SX(-150), y + 194, 23, col); const s = L2(en, he); say(s, x + SX(-114), y + 196, fitText(s, 270, 36), C.text, AL('left'), { shadow: 0 }); }, 36); });
}

/* ------------------------------------------------------------------ F · what you will be able to do, and the light */
function o3you(t) { skyBack(t, { key: 7 }); }
function o3youTop(t) {
  const c0 = cue('f1', 0), c1 = cue('f1', 1), xa = X(340), xb = X(940); rise(t, S('f1'), () => { const s = L2('By the end of the chapter, you', 'בסוף הפרק, אתם'); head(s, 640, 80, 76); });
  tile3(t, c0 - 0.3, xa - 270, 142, 540, 420, C.star, () => { const s = L2('size panels and a battery', 'מחשבים לוחות וסוללה'); say(s, xa, 190, fitText(s, 480, 38), C.star, 'center', { shadow: 0 }); panel3(xa - 210, 250, 250, 176, 5, 4, { p: lin(t, c0 + 0.1, 1.2) }); batt3(xa + 110, 262, 92, 164, 0.8 * io(t, c0 + 0.5, 1.0) + 0.02, { col: C.c }); rise(t, c0 + 0.5, () => lab3(L2('? m²', '? מ״ר'), xa - 85, 488, C.star, 'center', 50)); rise(t, c0 + 0.9, () => lab3(L2('? Wh', '? ואט-שעה'), xa + 156, 488, C.c, 'center', HE ? 38 : 50)); });
  tile3(t, c1 - 0.3, xb - 270, 142, 540, 420, C.c, () => { const s = L2('choose a source for a mission', 'בוחרים מקור לכל משימה'); say(s, xb, 190, fitText(s, 480, 38), C.c, 'center', { shadow: 0 }); ['sun', 'batt', 'fuel', 'rtg'].forEach((k, i) => { const p = u01(t, c1 + 0.05 + i * 0.16, 0.4), x = xb + (i % 2 ? 1 : -1) * 116, y = 306 + Math.floor(i / 2) * 156; if (p > 0) grp(p, () => src3(k, x, y, 1.25 * (0.7 + 0.3 * p), t)); }); });
}
function o3rem(t) { skyBack(t, { key: 7 }); }
function o3remTop(t) {
  rise(t, S('f2'), () => { const s = L2('From chapter 1, remember', 'מפרק 1 כדאי לזכור'); head(s, 640, 80, 76); });
  const N = [[C.b, L2('orbital period', 'זמן המחזור')], [C.a, L2('geostationary orbit', 'מסלול גאוסטציונרי')], [C.star, L2('inverse square law', 'חוק הריבוע ההפוך')]];
  N.forEach(([col, s], i) => { const x = X(236 + i * 404), y = 306, c = cue('f2', i); tile3(t, c - 0.3, x - 190, 150, 380, 330, col, () => {
    if (i < 2) { const r = i ? 100 : 62; dot(x, y, 34, '#2c6fb4'); dot(x - 10, y - 10, 12, '#69b06c'); circle(x, y, r, col, 4); const a = t * (i ? 0.7 : 2.0); dot(x + r * Math.cos(a), y - r * Math.sin(a), 9, C.star); }
    if (i === 2) { sunDisc3(x - 120, y, 22); [1, 2, 3].forEach((k) => { const xx = x - 122 + k * 82, h = 26 * k, w = 11 * k, pt = (u, v) => [xx + (u - 0.5) * w * 2, y + (v - 0.5) * 2 * h + (u - 0.5) * w * 0.9]; ctx.save(); ctx.globalAlpha *= 1.1 - 0.2 * k; ctx.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1]].forEach((p, j) => { const q = pt(p[0], p[1]); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = rgba(C.star, 0.62 / (k * k)); ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.5; ctx.stroke(); for (let j = 1; j < k; j++) { const a = pt(0, j / k), b = pt(1, j / k), c = pt(j / k, 0), d = pt(j / k, 1); line(a[0], a[1], b[0], b[1], C.star, 2); line(c[0], c[1], d[0], d[1], C.star, 2); } ctx.restore(); }); }
    say(s, x, 444, fitText(s, 344, 36), C.text, 'center', { shadow: 0 }); }); });
  rise(t, cue('f2', 2) + 1.5, () => say(L2('everything else starts from zero', 'כל השאר מתחיל מאפס'), 640, 548, 42, C.c));
}
function o3light(t) { const c = cue('f3', 0), n = 1 - io(t, c - 0.35, 1.0); fly3(t, { night: n, cam: [3.0, 2.7, 5.4], sat: { dy: -70, scale: 0.86 }, earth: { dy: -10 } }); sunGlow(1010, 110, 34, io(t, c - 0.2, 0.9)); }
function o3lightTop(t) { rise(t, cue('f3', 0) + 0.25, () => { shade(0.8, 'bottom'); const s = L2('How much power does a satellite need?', 'כמה חשמל לוויין צריך?'); say(L2('Topic 1', 'נושא 1'), 640, 522, 34, C.star); say(s, 640, 580, fitText(s, 1000, 50), C.text, 'center', { shadow: 30 }); }); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.5 }, q = (a) => S(a) - 0.05; let st;
    scene(t, 0, q('a1'), o3title, o3titleTop, { first: 1 });
    scene(t, q('a1'), q('b1'), o3sput, o3sputTop, D);
    scene(t, q('b1'), q('b2'), o3vang, o3vangTop, D);
    scene(t, q('b2'), q('b3'), o3two, o3twoTop, D);
    scene(t, q('b3'), q('c1'), o3years, o3yearsTop, D);
    scene(t, q('c1'), S('c2') + 0.75, o3keep, o3keepTop, D);
    scene(t, S('c2') + 0.75, q('d1'), (z) => { st = o3ours(z); }, (z) => o3oursTop(z, st), D);
    scene(t, q('d1'), q('d2'), o3bulbs, o3bulbsTop, D);
    scene(t, q('d2'), q('d3'), (z) => { st = o3orb(z); }, (z) => o3orbTop(z, st), D);
    scene(t, q('d3'), q('e1'), o3nights, o3nightsTop, D);
    scene(t, q('e1'), q('f1'), o3topics, o3topicsTop, D);
    scene(t, q('f1'), q('f2'), o3you, o3youTop, D);
    scene(t, q('f2'), q('f3'), o3rem, o3remTop, D);
    scene(t, q('f3'), DUR + 5, o3light, o3lightTop, D);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
