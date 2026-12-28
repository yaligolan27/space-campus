/* Space engineering, chapter 3 opening video ("two satellites, two empty batteries"), second version, built by METHOD.md: slower, two
   questions with quiet time to think, every word on screen in Hebrew. On hq.js, space3d.js and hn03_kit.js. Rows and cue words:
   hn03_opening_script.py. The words are laid out from the right, without L2() and X(); only cues and row times drive the pictures.
   True to scale: the balls of o3_vang (58 and 16.5 cm, a grapefruit of 12), the battery share of o3_sput (51 of 84 kg), the years of
   o3_years, the orbit and the shadow of o3_orb, the light and the dark of o3_keep (63 and 35 minutes). Names here start with o3_. */
'use strict';
const o3_sky = (k) => (t) => skyBack(t, { key: k });
const o3_hold = (t, q, a) => (t < S(q) ? t : t < S(a) ? S(q) : t - (S(a) - S(q)));      // a clock that stands still while a question is open, and goes on from there

/* ------------------------------------------------------------------ S · the satellite flies into the dark */
function o3_title(t) { fly3(t, { night: io(t, S('s1') + 0.8, 2.4), cam: [3.0, 2.7, 5.4], sat: { dy: 150, scale: 0.84 }, earth: { dy: 60 } }); }
function o3_titleTop(t) {
  shade(0.62, 'top'); rise(t, 0.35, () => say('פרק 3', 640, 82, 34, C.star, 'center', { ls: '0.06em' })); rise(t, 0.55, () => { const s = 'מקורות חשמל של לוויינים'; head(s, 640, 176, fit(s, 1100, 128)); });
  rise(t, cue('s1', 0) - 1.5, () => say('מאיפה מגיע החשמל עכשיו?', 640, 292, 58, C.star, 'center', { shadow: 40 }));
}

/* ------------------------------------------------------------------ A · Sputnik: 51 kilograms of batteries, three weeks */
const o3_dry = () => cue('a4', 0) + 1.5;                                  // the moment the batteries are empty
function o3_globe(t, x) { G3.earth({ cam: [0.4, 1.0, 3.5], look: [x, 0.12, 0], fov: 38, spin: 0.6 + 0.02 * t, sun: [-0.5, 0.45, 0.8] }); }
function o3_sput(t) {
  const z = o3_hold(t, 'AQ', 'a4'), dry = o3_dry(), on = lin(t, cue('a1', 1) - 0.1, 0.3) * (1 - lin(t, dry - 0.1, 0.3)); o3_globe(z, 0.8); if (on > 0) grp(on, () => wave3(420, 300, z, C.c, { r0: 150, r1: 760, n: 5, v: 0.55 }));
  rise(t, cue('a1', 0) - 0.3, () => sput3(420, 300 + 5 * Math.sin(z * 0.8), 132, { flip: 1, cut: io(t, cue('a2', 1) - 0.4, 0.5), fill: 51 / 84, lv: 1 - 0.99 * io(t, S('a4') - 0.1, dry - S('a4') + 0.1) }), 60);
}
function o3_sputTop(t) {
  shade(0.86, 'start'); const x = 1188, A = 'right', a1 = 1 - lin(t, S('a2') - 0.2, 0.3), a4 = lin(t, S('a4') - 0.15, 0.3), dry = o3_dry();
  if (a1 > 0) grp(a1, () => { rise(t, S('a1') + 0.1, () => say('אוקטובר 1957', x, 150, 42, C.ink2, A)); rise(t, cue('a1', 0) - 0.1, () => head('ספוטניק 1', x, 250, 128, C.star, A)); rise(t, cue('a1', 0) + 0.7, () => say('הלוויין הראשון', x, 342, 44, C.text, A)); rise(t, cue('a1', 1) - 0.05, () => say('ביפ, ביפ, ביפ', x, 426, 48, C.c, A)); });
  grp(Math.min(lin(t, S('a2'), 0.3), 1 - a4), () => { rise(t, cue('a2', 0) - 0.1, () => num3('84', 'ק״ג', x, 180, C.text, 120, 'start')); rise(t, cue('a2', 1) - 0.1, () => { num3('51', 'ק״ג סוללות', x, 322, C.c, 120, 'start'); say('יותר מחצי', x, 416, 42, C.ink2, A); }); });
  if (a4 > 0) grp(a4, () => { const u = seg3(t, S('a4') - 0.1, dry), d = Math.round(21 * io(t, S('a4') - 0.1, dry - S('a4') + 0.1)); num3(String(d), 'ימים', x, 180, u >= 1 ? C.d : C.text, 130, 'start'); rise(t, dry + 0.3, () => say('הסוללות ריקות', x, 290, 52, C.d, A)); rise(t, cue('a4', 1) - 2.6, () => say('עוד חודשיים במסלול,', x, 392, 44, C.ink2, A)); rise(t, cue('a4', 1) - 0.1, () => say('בשתיקה', x, 454, 52, C.text, A)); });
  ask3(t, cue('a3', 0) - 1.5, 'כמה זמן הוא המשיך לצפצף?', { end: S('a4') - 0.1 });
}

/* ------------------------------------------------------------------ B · Vanguard: a battery, and six small groups of cells */
function o3_fruit(x, y, r) { ball3(x, y, r, '#ffe9a8', '#f2b13c', '#a85a12'); ctx.save(); ctx.fillStyle = 'rgba(255,240,190,.35)'; const q = prng(12); for (let i = 0; i < 70; i++) { const a = q() * TAU3, d = Math.sqrt(q()) * r * 0.92; ctx.beginPath(); ctx.arc(x + d * Math.cos(a), y + d * Math.sin(a), 1.6, 0, 7); ctx.fill(); } ctx.restore(); dot(x + r * 0.12, y - r * 0.86, r * 0.07, '#5a7a2a'); }
function o3_vang(t) {
  skyBack(t, { key: 4 }); const k = 5.4, y = 316; grp(0.9, () => sput3(300, y, 29 * k, { flip: 1 }));                 // 5.4 px to a centimetre
  rise(t, cue('b1', 0) - 0.35, () => vang3(720, y, 8.25 * k)); rise(t, cue('b1', 1) - 0.2, () => o3_fruit(1030, y, 6 * k));
}
function o3_vangTop(t) {
  rise(t, S('b1') + 0.05, () => say('מרץ 1958', 640, 76, 46, C.ink2)); rise(t, S('b1') + 0.2, () => lab3('ספוטניק 1', 300, 526, C.ink2, 'center', 40)); rise(t, cue('b1', 0) - 0.1, () => lab3('Vanguard 1', 720, 478, C.star, 'center', 52)); rise(t, cue('b1', 1) - 0.1, () => lab3('אשכולית', 1030, 420, C.text, 'center', 44)); rise(t, cue('b1', 1) + 0.6, () => note3('הכול באותו קנה מידה', 1030, 526));
  rise(t, E('b1') - 1.9, () => say('שני משדרים', 720, 542, 40, C.c));
}
function o3_tx(x, y, t, on, col) { if (on > 0) grp(on, () => wave3(x, y - 34, t, col, { r0: 34, r1: 120, n: 3, v: 0.7, a: 0.9 })); line(x, y + 40, x, y - 26, '#dfe6f2', 7); line(x - 34, y + 40, x + 34, y + 40, '#dfe6f2', 7); dot(x, y - 34, 12, on > 0.4 ? col : '#66718a'); }
function o3_two(t) {
  const c0 = cue('b2', 0), c1 = cue('b2', 1), die = c0 + 1.9, xa = 940, xb = 340, lv = 1 - io(t, c0 + 0.2, die - c0 - 0.2), on = 1 - lin(t, die, 0.2);
  rise(t, S('b2'), () => say('שני המשדרים של Vanguard 1', 640, 62, 42, C.ink2));
  tile3(t, S('b2') + 0.1, xa - 270, 112, 540, 446, on > 0 ? C.c : C.d, () => { o3_tx(xa - 120, 316, t, on, C.c); batt3(xa + 70, 196, 104, 184, lv); lab3('סוללה', xa, 446, C.text, 'center', 48); rise(t, die, () => lab3('נדם באותה שנה', xa, 512, C.d, 'center', 44)); });
  tile3(t, c1 - 0.45, xb - 270, 112, 540, 446, C.star, () => { o3_tx(xb - 120, 316, t, 1, C.c); for (let i = 0; i < 6; i++) { const p = u01(t, c1 - 0.1 + i * 0.14, 0.35); if (p > 0) grp(p, () => cell3(xb + 44 + (i % 2) * 78, 176 + Math.floor(i / 2) * 76, 68, 68, { n: 6, sheen: 0.9 })); } lab3('תאים סולריים', xb, 446, C.star, 'center', 48); rise(t, c1 + 1.4, () => lab3('ממשיך לשדר', xb, 512, C.c, 'center', 44)); });
}
function o3_years(t) { o3_globe(t, 0); shade(0.78, 'all'); }
function o3_yearsTop(t) {                 // years run to the right, like every graph of the course
  const x0 = 130, x1 = 1150, X0 = (y) => x0 + (y - 1957.5) / 7.5 * (x1 - x0), c0 = cue('b3', 0), u = io(t, S('b3') + 0.1, c0 + 0.6 - S('b3')), now = 1958.21 + (1964.37 - 1958.21) * u, yy = 516;
  line(x0 - 20, yy, x1 + 20, yy, C.ink2, 3); for (let y = 1958; y <= 1964; y++) { line(X0(y), yy, X0(y), yy + 10, C.ink2, 3); lab3(String(y), X0(y), yy + 38, C.ink2, 'center', 32); }
  const one = (y, n, a, b, col, end) => { lab3(n, x0 - 20, y - 40, C.text, 'left', 36); ctx.save(); rrect(X0(a), y - 14, Math.max(8, X0(b) - X0(a)), 28, 14); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16 * K; ctx.fill(); ctx.restore(); if (end) lab3(end, X0(b) + 20, y, col, 'left', 34); };
  one(214, 'ספוטניק 1: סוללות', 1957.76, 1957.82, C.d, 'שלושה שבועות'); one(324, 'Vanguard 1: סוללה', 1958.21, 1958.45, C.d, 'פחות משנה'); one(434, 'Vanguard 1: תאים סולריים', 1958.21, now, C.c); if (u > 0 && u < 1) pulse(X0(now), 434, t, C.c, 34);
  rise(t, c0 - 0.2, () => head('יותר משש שנים', 640, 92, 116, C.star));
}
function o3_give(t) {
  skyBack(t, { key: 4 }); const c0 = cue('b4', 0), c1 = cue('b4', 1), lv = 1 - 0.98 * io(t, c0 - 0.5, 1.4);
  rise(t, S('b4') - 0.02, () => { batt3(870, 132, 140, 250, lv, { col: lv < 0.25 ? C.d : C.c }); }); rise(t, c0 - 0.15, () => { head('סוללה', 940, 452, 84, C.text); say('נגמרת', 940, 526, 56, C.d); });
  rise(t, c1 - 1.0, () => { sunDisc3(340, 250, 78); for (let i = 0; i < 12; i++) { const a = i * TAU3 / 12, q = (t * 0.55 + (i % 3) / 3) % 1, r = 104 + 76 * q; ctx.save(); ctx.globalAlpha *= Math.min(1, q * 5) * (1 - q); line(340 + r * Math.cos(a), 250 + r * Math.sin(a), 340 + (r + 26) * Math.cos(a), 250 + (r + 26) * Math.sin(a), C.star, 7); ctx.restore(); } }); rise(t, c1 - 0.6, () => head('השמש', 340, 452, 84, C.text)); rise(t, c1 - 0.05, () => say('ממשיכה לתת', 340, 526, 56, C.star));
}

/* ------------------------------------------------------------------ C · our satellite: how many nights in seven years? */
function o3_ours(t) { const u = seg3(t, S('c1'), E('c1')); fly3(t, { lat: 47, lon: 3, night: io(t, S('c1') + 0.3, 0.9) * (1 - io(t, cue('c1', 0) - 0.9, 0.9)), cam: [3.4 - 0.4 * u, 3.2, 5.6 - 0.3 * u], sat: { dx: -170, dy: -40 } }); }
function o3_oursTop(t) { shade(0.6, 'start'); rise(t, cue('c1', 0) - 0.15, () => head('הלוויין שלנו', 1200, 210, 128, C.star, 'right')); rise(t, cue('c1', 0) + 0.4, () => { say('מתכננים אותו', 1200, 330, 52, C.text, 'right'); say('לאורך כל הקורס', 1200, 396, 52, C.text, 'right'); }); }
function o3_orb(t) {                      // the clock is set so that the satellite stands at the edge of the shadow while the viewer thinks
  const t0 = S('c2'), t1 = S('CQ'), u = -1.9 + (5.10 + 1.9) * seg3(t, t0, t1), z = Math.min(t, t1); orbit3(z, { u: u, cone: io(t, cue('c2', 1) - 0.6, 0.6), dx: 250, dy: -66, fov: 42 });
}
function o3_orbTop(t) {
  sunGlow(0, 294, 24, 0.9); rise(t, cue('c2', 0) - 0.1, () => num3('99', 'דקות להקפה', 300, 126, C.b, 108)); rise(t, cue('c2', 1) - 0.1, () => num3('35', 'דקות בחושך', 300, 262, C.e, 108)); rise(t, S('c3') + 0.5, () => num3('7', 'שנים', 300, 398, C.text, 108));
  ask3(t, cue('c3', 0) - 1.9, 'כמה פעמים הלוויין ייכנס לחושך?', { end: S('c4') - 0.05 });
}
function o3_nights(t) { fly3(t, { night: 1, u: 0.02 + 0.03 * (t - S('c4')), sat: { dy: 120, scale: 0.8 }, earth: { dy: 50 } }); shade(0.62, 'top'); }
function o3_nightsTop(t) {
  const c0 = cue('c4', 0), c1 = cue('c4', 1), u = io(t, c1 - 1.6, 2.0), v = Math.round(37 * u * u) * 1000; rise(t, c0 - 0.3, () => say('כמעט 15 הקפות ביום', 640, 74, 64, C.text)); rise(t, c0 + 1.3, () => say('כפול 365 ימים, כפול 7 שנים', 640, 150, 46, C.ink2)); rise(t, c1 - 1.6, () => num3(f3(v), 'לילות', 640, 290, u >= 1 ? C.star : C.text, 168));
}
function o3_keep(t) {                     // light comes and goes, the need does not
  const c = cue('c5', 0), xs = 1060, x0 = 110, w1 = 300, wd = w1 * 35 / 63, W = w1 + wd, y0 = 118, yn = 392, of = 40 * (t - S('c5')); rise(t, S('c5') + 0.05, () => { ctx.save(); rrect(x0, y0, xs, 160, 14); ctx.clip(); ctx.fillStyle = '#1a1440'; ctx.fillRect(x0, y0, xs, 160); for (let k = -1; k < 5; k++) { const x = x0 + k * W + (of % W) - wd; ctx.fillStyle = rgba(C.star, 0.88); ctx.fillRect(x, y0, w1, 160); const inn = (c) => Math.min(lin(c, x0 + 60, 30), 1 - lin(c, x0 + xs - 90, 30)), a1 = inn(x + w1 / 2), a2 = inn(x + w1 + wd / 2); if (a1 > 0) grp(a1, () => say('אור', x + w1 / 2, y0 + 80, 54, NAVY, 'center', { shadow: 0 })); if (a2 > 0) grp(a2, () => say('חושך', x + w1 + wd / 2, y0 + 80, 44, C.e, 'center', { shadow: 0 })); } ctx.restore(); });
  rise(t, S('c5') + 1.0, () => { say('ומה שהלוויין צריך:', 1170, 330, 42, C.ink2, 'right'); ctx.save(); ctx.fillStyle = C.a; ctx.shadowColor = C.a; ctx.shadowBlur = 16 * K; rrect(x0, yn - 24, xs * io(t, S('c5') + 1.0, 1.4), 48, 14); ctx.fill(); ctx.restore(); grp(lin(t, S('c5') + 2.2, 0.3), () => say('240 ואט, בלי הפסקה', x0 + xs / 2, yn, 38, NAVY, 'center', { shadow: 0 })); });
  rule3(t, c - 0.3, 'החשמל צריך להגיע כל הזמן');
}

/* ------------------------------------------------------------------ D · the six topics, as questions */
const O3T = [['d1', C.a, 'כמה חשמל צריך?'], ['d2', C.star, 'התא הסולרי'], ['d3', C.star, 'הלוחות'], ['d4', C.c, 'הסוללה'], ['d5', HEAT, 'בלי שמש'], ['d6', C.e, 'מערכת אחת']];
function o3_pic(i, x, y, t) {
  const t0 = cue(O3T[i][0], 0);
  if (i === 0) { ['comp', 'cam', 'tx'].forEach((k, j) => dev3(k, x + (1 - j) * 92, y, 1.15, C.a)); }
  if (i === 1) { cell3(x - 56, y - 44, 112, 88, { n: 8, sheen: 1 }); photon3(x - 170, y - 70, x - 30, y - 6, (t * 0.8) % 1, C.star, { wl: 18, amp: 9, len: 40, w: 4 }); }
  if (i === 2) panel3(x - 118, y - 46, 236, 92, 8, 3, { p: lin(t, t0 - 0.3, 0.9) });
  if (i === 3) batt3(x - 96, y - 40, 184, 80, 0.8 + 0.2 * Math.cos((t - t0) * 2.2), { lie: 1, col: C.c });
  if (i === 4) { src3('fuel', x - 80, y, 0.95, t); src3('rtg', x + 80, y, 0.95, t); }
  if (i === 5) { const pt = [[x - 110, y], [x, y - 40], [x + 110, y], [x, y + 40]]; pt.forEach((p, j) => line(p[0], p[1], pt[(j + 1) % 4][0], pt[(j + 1) % 4][1], C.ink2, 4)); panel3(x - 146, y - 26, 72, 52, 3, 2, {}); batt3(x - 20, y - 70, 40, 56, 0.8); bolt3(x, y + 42, 0.75, C.star); dev3('cam', x + 112, y, 0.95, C.a); }
}
function o3_topics(t) {
  const last = E('d6') - 1.1; rise(t, S('d1'), () => say('שש שאלות', 640, 54, 44, C.star));
  O3T.forEach(([id, col, s], i) => { const x = 1044 - (i % 3) * 404, y = 96 + Math.floor(i / 3) * 256, t0 = i ? S(id) - 0.05 : cue(id, 0) - 0.5, on = i < 5 ? 1 - lin(t, S(O3T[i + 1][0]), 0.3) : 1 - lin(t, last, 0.3); ghostCard(t, t0, x - 190, y, 380, 238);
    rise(t, t0, () => { ctx.globalAlpha *= 0.66 + 0.34 * Math.max(on, lin(t, last, 0.3)); glass(x - 190, y, 380, 238, { a: 0.8, edge: rgba(col, 0.4 + 0.6 * on), lw: 1.6 + 2 * on }); o3_pic(i, x, y + 92, t); badge(i + 1, x + 152, y + 194, 23, col); say(s, x + 116, y + 196, fitText(s, 280, 42), C.text, 'right', { shadow: 0 }); }, 36); });
}

/* ------------------------------------------------------------------ E · what you will be able to do, what to bring, and the light */
function o3_you(t) {
  const c0 = cue('e1', 0), c1 = cue('e1', 1), xa = 940, xb = 340; rise(t, S('e1'), () => head('בסוף הפרק, אתם:', 640, 78, 84));
  tile3(t, c0 - 0.3, xa - 280, 138, 560, 430, C.star, () => { say('מחשבים לוחות וסוללה', xa, 190, 46, C.star, 'center', { shadow: 0 }); panel3(xa - 220, 246, 260, 184, 5, 4, { p: lin(t, c0 + 0.1, 1.2) }); batt3(xa + 116, 258, 96, 172, 0.8 * io(t, c0 + 0.5, 1.0) + 0.02, { col: C.c }); rise(t, c0 + 0.5, () => lab3('כמה מ״ר?', xa - 90, 500, C.star, 'center', 46)); rise(t, c0 + 0.9, () => lab3('כמה ואט-שעה?', xa + 156, 500, C.c, 'center', 34)); });
  tile3(t, c1 - 0.3, xb - 280, 138, 560, 430, C.c, () => { say('בוחרים מקור לכל משימה', xb, 190, 46, C.c, 'center', { shadow: 0 }); ['sun', 'batt', 'fuel', 'rtg'].forEach((k, i) => { const p = u01(t, c1 + 0.05 + i * 0.2, 0.4), x = xb + (i % 2 ? -1 : 1) * 116, y = 312 + Math.floor(i / 2) * 156; if (p > 0) grp(p, () => src3(k, x, y, 1.25 * (0.7 + 0.3 * p), t)); }); });
}
function o3_rem(t) {
  rise(t, S('e2'), () => head('מה כדאי לזכור מפרק 1', 640, 78, 84));
  [[C.b, 'זמן המחזור'], [C.a, 'מסלול גאוסטציונרי'], [C.star, 'חוק הריבוע ההפוך']].forEach(([col, s], i) => { const x = 1044 - i * 404, y = 296, c = cue('e2', i); tile3(t, c - 0.3, x - 190, 142, 380, 330, col, () => {
    if (i < 2) { const r = i ? 100 : 62; dot(x, y, 34, '#2c6fb4'); dot(x - 10, y - 10, 12, '#69b06c'); circle(x, y, r, col, 4); const a = t * (i ? 0.7 : 2.0); dot(x + r * Math.cos(a), y - r * Math.sin(a), 9, C.star); }
    if (i === 2) { sunDisc3(x - 120, y, 22); [1, 2, 3].forEach((k) => { const xx = x - 122 + k * 82, h = 26 * k, w = 11 * k, pt = (u, v) => [xx + (u - 0.5) * w * 2, y + (v - 0.5) * 2 * h + (u - 0.5) * w * 0.9]; ctx.save(); ctx.globalAlpha *= 1.1 - 0.2 * k; ctx.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1]].forEach((p, j) => { const q = pt(p[0], p[1]); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = rgba(C.star, 0.62 / (k * k)); ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.5; ctx.stroke(); for (let j = 1; j < k; j++) { const a = pt(0, j / k), b = pt(1, j / k), c2 = pt(j / k, 0), d = pt(j / k, 1); line(a[0], a[1], b[0], b[1], C.star, 2); line(c2[0], c2[1], d[0], d[1], C.star, 2); } ctx.restore(); }); }
    say(s, x, 434, fitText(s, 350, 42), C.text, 'center', { shadow: 0 }); }); });
  rise(t, cue('e2', 2) + 1.7, () => say('לא בטוחים? כדאי להציץ שוב בפרק 1', 640, 540, 46, C.c));
}
function o3_light(t) { const c = cue('e3', 0), n = 1 - io(t, c - 0.35, 1.2); fly3(t, { night: n, cam: [3.0, 2.7, 5.4], sat: { dy: -70, scale: 0.86 }, earth: { dy: -10 } }); sunGlow(1010, 110, 34, io(t, c - 0.2, 1.0)); }
function o3_lightTop(t) { rise(t, cue('e3', 0) + 0.5, () => { shade(0.8, 'bottom'); say('נושא 1', 640, 500, 40, C.star); say('כמה חשמל לוויין צריך?', 640, 566, 60, C.text, 'center', { shadow: 30 }); }); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.5 }, q = (a) => S(a) - 0.05;
    scene(t, 0, q('a1'), o3_title, o3_titleTop, { first: 1 });
    scene(t, q('a1'), q('b1'), o3_sput, o3_sputTop, D);
    scene(t, q('b1'), q('b2'), o3_vang, o3_vangTop, D);
    scene(t, q('b2'), q('b3'), o3_sky(4), o3_two, D);
    scene(t, q('b3'), q('b4'), o3_years, o3_yearsTop, D);
    scene(t, q('b4'), q('c1'), o3_give, null, D);
    scene(t, q('c1'), q('c2'), o3_ours, o3_oursTop, D);
    scene(t, q('c2'), q('c4'), o3_orb, o3_orbTop, D);
    scene(t, q('c4'), q('c5'), o3_nights, o3_nightsTop, D);
    scene(t, q('c5'), q('d1'), o3_sky(5), o3_keep, D);
    scene(t, q('d1'), q('e1'), o3_sky(6), o3_topics, D);
    scene(t, q('e1'), q('e2'), o3_sky(7), o3_you, D);
    scene(t, q('e2'), q('e3'), o3_sky(7), o3_rem, D);
    scene(t, q('e3'), DUR + 5, o3_light, o3_lightTop, D);
    thinks3(t);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
