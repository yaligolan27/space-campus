/* Space engineering, chapter 3, topic 6 video ("one system"), second version, built by METHOD.md: three questions with quiet time to
   think, a worked example, a recall at the end. On hq.js, space3d.js and hn03_kit.js. Rows and cue words: hn03_t6_script.py. Every word on
   screen is Hebrew in every narration language, so the words here are laid out from the right, without L2() and X(); only cues and row
   times drive the pictures, never the seconds of one voice.
   Computed or true to scale: the first day of a1 (63 minutes of light, full after 44), the power curve of a5 (N3.cell), the losses of b3 (64
   and 5 W), the squares of b4 (sides 1 and 100/28) and of e1-e2, the depth of c3-c4 (156 of 400 Wh). The circuits are diagrams.
   Names here start with a6_. */
'use strict';
const a6_sky = (k) => (t) => skyBack(t, { key: k });
const a6_hold = (t, q, end) => (t > S(q) && t < end ? S(q) : t);          // nothing moves while a question is open

/* ------------------------------------------------------------------ pictures of this topic */
function a6_reg(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-34, -34, 68, 68, 10); ctx.fillStyle = '#18233f'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 10, 20, Math.PI, 0); ctx.stroke(); line(0, 10, 12, -4, '#ffffff', 5); ctx.restore(); }
function a6_craft(x, y, s, a, lit) {      // the satellite from the side of its wings; a turns all of it (radians)
  ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0); ctx.scale(s, s); [-1, 1].forEach((q) => { line(q * 30, 0, q * 52, 0, '#aeb9cd', 7); for (let i = 0; i < 3; i++) panel3(q > 0 ? 52 + i * 66 : -52 - (i + 1) * 66 + 3, -36, 63, 72, 3, 4, { lit: lit === undefined ? 0.7 : lit, lw: 2 }); }); const g = ctx.createLinearGradient(-36, 0, 36, 0); g.addColorStop(0, '#f0b65a'); g.addColorStop(1, '#8a5518'); ctx.fillStyle = g; rrect(-36, -46, 72, 92, 6); ctx.fill(); dot(0, 16, 14, '#1a2238'); circle(0, 16, 14, '#c9d3e4', 3); ctx.restore();
}
function a6_cable(x0, x1, y, t, col, o) { o = o || {}; line(x0, y, x1, y, '#5b6883', 36); line(x0, y, x1, y, '#101a34', 28); flow3([[x1, y], [x0, y]], t, col, { v: 90, w: 2, wire: '#101a34', r: o.r || 9, gap: o.gap || 40, on: o.on }); }

/* ------------------------------------------------------------------ S · the question of the topic, and the way there */
function a6_title(t) { craft3(t, { cam: [-4.6, 3.1, 4.9], fov: 34, dy: 60, scale: 0.8 }); }
function a6_titleTop(t) { title3(t, 'פרק 3 · נושא 6', 'מערכת אחת', 'איך מחברים את הכול?', cue('s1', 0) - 0.9); }
function a6_way(t) {
  rise(t, S('s2') + 0.1, () => head('שלוש בעיות של חיבור', 640, 108, 104, C.text));
  [[C.star, 'יותר מדי חשמל'], [C.a, 'איך מעבירים?'], [C.d, 'ואם משהו נשבר?']].forEach(([col, s], i) => { const x = 1040 - i * 400, y = 316; tile3(t, cue('s2', i) - 0.5, x - 184, 200, 368, 300, col, () => {
    if (i === 0) { batt3(x - 40, y - 60, 80, 136, 1, { col: C.c }); [-1, 0, 1].forEach((q) => bolt3(x + q * 74, y - (q ? 40 : 92) + 5 * Math.sin(t * 3 + q), 0.8, C.star)); } if (i === 1) a6_cable(x - 140, x + 140, y, t, C.a, {}); if (i === 2) { a6_craft(x, y, 0.62, 0.25, 0.3); crossMark(x, y, 5, C.d); }
    say(s, x, 452, fitText(s, 336, 50), col, 'center', { shadow: 0 }); }); });
}

/* ------------------------------------------------------------------ A · too much power */
function a6_extra(t) {                    // the first day: the battery is full, and the Sun goes on shining
  const m = cue('a1', 0), f = cue('a1', 1), n = cue('a2', 0), go = cue('a2', 1), dm = cue('a3', 0), z = a6_hold(t, 'AQ', S('a3')), q = 44 * io(t, S('a1') + 4.0, f - S('a1') - 4.0) + 19 * 0.18 * lin(t, f + 0.3, n + 0.3 - f), full = t > f - 0.05, lv = 0.8 + 0.2 * Math.min(1, q / 44), bad = lin(t, dm - 0.3, 0.4), yb = 420, x0 = 150, x1 = 1130, T = (v) => x0 + (x1 - x0) * v / 63;
  rise(t, S('a1') + 1.2, () => { panel3(900, 120, 250, 180, 4, 3, { lit: 1 }); say('לוחות חדשים', 1025, 88, 36, C.ink2); flow3([[896, 210], [310, 210]], z, C.star, { v: full ? 0 : 150, w: 10, r: 9, gap: full ? 34 : 46 }); batt3(150, 96, 150, 220, lv, { col: mix(C.c, C.d, bad), edge: full ? C.star : undefined }); say(Math.round(lv * 100) + '%', 225, 214, 48, NAVY, 'center', { shadow: 0 }); });
  const k = 1 - lin(t, S('a3') - 0.1, 0.3); if (k > 0) grp(k, () => { rise(t, S('a1') + 2.6, () => { say('קטע האור: 63 דקות', 640, yb - 48, 34, C.ink2); ctx.save(); rrect(x0, yb - 20, x1 - x0, 40, 10); ctx.fillStyle = 'rgba(120,140,180,.25)'; ctx.fill(); ctx.fillStyle = C.c; if (q > 0) { rrect(x0, yb - 20, Math.max(6, T(Math.min(q, 44)) - x0), 40, 10); ctx.fill(); } ctx.restore(); sunDisc3(T(q), yb, 16); }); rise(t, f - 0.25, () => say('44 דקות: מלאה', T(22), yb + 50, 40, C.c)); rise(t, n - 0.3, () => { ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = C.star; ctx.lineWidth = 3; rrect(T(44) + 4, yb - 20, x1 - T(44) - 4, 40, 10); ctx.stroke(); ctx.restore(); say('עוד 19 דקות', T(53.5), yb + 50, 40, C.star); }); });
  if (t > go - 0.4 && t < S('a3') + 0.2) grp(1 - lin(t, S('a3'), 0.2), () => qm(600, 128, 110, C.star, lin(t, go - 0.4, 0.5))); ask3(t, go - 0.2, 'לאן ילך העודף?', { end: S('a3') }); rise(t, S('a3') + 0.3, () => crossMark(600, 210, 6, C.d)); rule3(t, dm - 0.3, 'טעינה של סוללה מלאה פוגעת בה', { col: C.d, mark: 0 });
}
function a6_side(t) {
  const r = cue('a4', 0), h = cue('a4', 1), op = r + 1.0, y = 190; rise(t, S('a4') + 0.02, () => { panel3(960, 104, 230, 170, 4, 3, { lit: 1 }); batt3(110, 90, 130, 200, 1, { col: C.c }); flow3([[956, y], [690, y]], t, C.star, { v: 130, w: 10, r: 9, gap: 34 }); flow3([[590, y], [250, y]], t, C.star, { v: 60, w: 10, r: 8, gap: 90 }); }); rise(t, r - 0.3, () => { a6_reg(640, y, 1.45, C.star); say('מווסת', 640, 96, 56, C.star); });
  rise(t, op, () => { flow3([[640, y + 52], [640, 380]], t, HEAT, { v: 130, w: 10, r: 9, gap: 34 }); say('נתיב צדדי', 806, 316, 40, C.text); }); rise(t, h - 0.4, () => { [-1, 0, 1].forEach((q) => dev3('heat', 640 + q * 62, 424, 1.6, HEAT)); [-1, 1].forEach((q) => { for (let i = 0; i < 2; i++) { const u = (t * 0.45 + i / 2) % 1; ctx.save(); ctx.globalAlpha *= (1 - u) * Math.min(1, u * 5) * 0.8; dev3('heat', 640 + q * (140 + 190 * u), 424, 1.1, HEAT); ctx.restore(); } }); }); rule3(t, h - 0.1, 'העודף הופך לחום, ויוצא לחלל', { col: HEAT, mark: 0 });
}
const A6P = (() => { const c = N3.cell({ t: 60 }); return { c: c, p: (v) => Math.max(0, v * c.I(v)) / c.pmp }; })();
const A6G = plot3({ x0: 660, y0: 110, x1: 1170, y1: 430, xmin: 0, xmax: 2.7, ymin: 0, ymax: 1.12 });
function a6_smart(t) {                    // the power of one cell against its voltage: the point leaves the top, and gives only what is needed
  const n = cue('a5', 0), b = cue('a5', 1), need = 0.55, mv = io(t, n - 2.3, 2.0); let v2 = A6P.c.vmp; for (let v = A6P.c.vmp; v < A6P.c.voc; v += 0.002) if (A6P.p(v) < need) { v2 = v; break; } const v = mixN(A6P.c.vmp, v2, mv);
  rise(t, S('a5') + 0.05, () => { A6G.frame('המתח של הלוח', 'ההספק של הלוח'); A6G.path(A6G.fn(A6P.p, 0.001, A6P.c.voc, 240), C.star, 7, io(t, S('a5') + 0.2, 1.0)); }); rise(t, S('a5') + 1.2, () => { ctx.save(); ctx.globalAlpha *= 0.5; circle(A6G.X(A6P.c.vmp), A6G.Y(1), 18, C.text, 4); ctx.restore(); grp(1 - lin(t, n - 0.4, 0.3), () => lab3('הנקודה הטובה', A6G.X(A6P.c.vmp) - 30, A6G.Y(1) - 26, C.text, 'right', 34)); ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 20 * K; dot(A6G.X(v), A6G.Y(A6P.p(v)), 14, C.a); ctx.restore(); });
  rise(t, n - 0.3, () => { line(A6G.x0, A6G.Y(need), A6G.X(v), A6G.Y(need), C.a, 4, [10, 8]); lab3('כמה שצריך', A6G.x0 + 22, A6G.Y(need) - 28, C.a, 'left', 38); });
  rise(t, S('a5') + 0.4, () => { say('סוג חכם יותר:', 330, 160, 44, C.ink2); }); rise(t, n - 0.3, () => { say('לוקח מהלוח', 330, 226, 52, C.text); say('רק כמה שצריך', 330, 290, 52, C.a); }); rise(t, b - 1.2, () => { say('אבל זה עוד מכשיר', 330, 392, 44, C.text); say('שיכול להתקלקל', 330, 450, 44, C.d); });
}
function a6_both(t) {
  const c = cue('a6', 0); [[940, C.star, 'הופכים אותו לחום', S('a6') + 0.3], [340, C.a, 'לוקחים פחות מהלוח', S('a6') + 1.0]].forEach(([x, col, s, a], i) => tile3(t, a, x - 270, 96, 540, 370, i ? C.a : HEAT, () => { if (i === 0) { a6_reg(x, 176, 1.15, C.star); flow3([[x, 218], [x, 296]], t, HEAT, { v: 110, w: 8, r: 8, gap: 32 }); [-1, 0, 1].forEach((q) => dev3('heat', x + q * 62, 336, 1.4, HEAT)); } else { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); for (let k = 0; k <= 80; k++) { const v = A6P.c.voc * k / 80, xx = x - 150 + 300 * k / 80, yy = 350 - 210 * A6P.p(v); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); line(x - 160, 352, x + 170, 352, 'rgba(205,218,240,.8)', 3); const q = 0.962, vv = A6P.c.voc * q; ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 18 * K; dot(x - 150 + 300 * q, 350 - 210 * A6P.p(vv), 14, C.a); ctx.restore(); } say(s, x, 422, 44, i ? C.a : HEAT, 'center', { shadow: 0 }); }));
  rule3(t, c - 0.4, 'לעודף תמיד חייב להיות לאן ללכת');
}

/* ------------------------------------------------------------------ B · carrying it: voltage, current, loss */
const A6V = [['28', '36', 26, 9, C.d], ['100', '10', 94, 11, C.c]];
function a6_lines(t) {
  const c = [cue('b1', 0), cue('b1', 1)], h = cue('b2', 0), m = cue('b2', 1), z = a6_hold(t, 'BQ', S('b3')); rise(t, S('b1') + 1.0, () => { num3('1,000', 'ואט', 780, 88, C.star, 84); say('באותו כבל', 460, 98, 42, C.ink2); });
  A6V.forEach(([v, a, gap, r, col], i) => rise(t, c[i] - 0.4, () => { const y = 214 + i * 160; glass(70, y - 66, 1140, 132, { a: 0.7, edge: 'rgba(160,180,220,.55)', lw: 2 }); num3(v, 'וולט', 1080, y, C.text, 80); a6_cable(420, 900, y, z, C.star, { gap: gap, r: r }); rise(t, c[i] + (i ? 0.9 : 1.6), () => num3(a, 'אמפר', 240, y, C.star, 80)); if (t > h - 0.3) grp(lin(t, h - 0.3, 0.4), () => [-1, 0, 1].forEach((q) => dev3('heat', 660 + q * 110, y - 38, 0.62, HEAT))); }));
  ask3(t, m - 1.6, 'איפה מאבדים יותר, ופי כמה?', { end: S('b3') });
}
function a6_loss(t) {
  const c = [cue('b3', 0), cue('b3', 1)]; rise(t, S('b3') + 0.02, () => say('ההספק שאבד בכבל, מתוך 1,000 ואט', 640, 88, 42, C.ink2)); [[64, C.d], [5, C.c]].forEach(([w, col], i) => { const y = 214 + i * 160, L = w * 9.6 * io(t, c[i] - 0.4, 0.8); rise(t, S('b3') + 0.02, () => { glass(70, y - 66, 1140, 132, { a: 0.7, edge: rgba(col, 0.7), lw: 2 }); num3(A6V[i][0], 'וולט', 1080, y, C.text, 80); }); if (L > 0) { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16 * K; rrect(920 - L, y - 34, L, 68, 9); ctx.fill(); ctx.restore(); } rise(t, c[i] - 0.15, () => num3(String(w), 'ואט', i ? 750 : 190, y, col, i ? 84 : 72)); });
}
function a6_square(t) {                   // the loss is the area of a square whose side is the current
  const s = cue('b4', 0), q = cue('b4', 1), th = cue('b4', 2), u = 82, r = 100 / 28, x0 = 990, yb = 470, X2 = 520, g = io(t, s - 0.4, 1.0), A = io(t, q - 0.7, 1.2), side = u * r; rise(t, S('b4') + 0.05, () => { line(x0 - u / 2, yb, x0 + u / 2, yb, C.star, 9); say('100 וולט', x0, yb + 42, 38, C.ink2); say('זרם', x0 + 96, yb - 2, 34, C.star); });
  if (g > 0) { line(X2 + side / 2, yb, X2 + side / 2 - side * g, yb, C.star, 9); rise(t, s - 0.2, () => { say('28 וולט', X2, yb + 42, 38, C.ink2); const w = 1 - A; if (w > 0) grp(w, () => say('הזרם גדול פי 3.5', X2, yb - 48, 46, C.star)); }); }
  if (A > 0) { ctx.save(); ctx.fillStyle = C.c; ctx.shadowColor = C.c; ctx.shadowBlur = 14 * K; ctx.fillRect(x0 - u / 2, yb - 5 - u * A, u, u * A); ctx.fillStyle = C.d; ctx.shadowColor = C.d; ctx.fillRect(X2 - side / 2, yb - 5 - side * A, side, side * A); ctx.restore(); ctx.save(); ctx.globalAlpha *= 0.4; for (let i = 1; i < r; i++) { line(X2 + side / 2 - i * u, yb - 5, X2 + side / 2 - i * u, yb - 5 - side * A, NAVY, 2.5); if (i * u < side * A) line(X2 - side / 2, yb - 5 - i * u, X2 + side / 2, yb - 5 - i * u, NAVY, 2.5); } ctx.restore(); }
  rise(t, q - 0.2, () => { say('ההפסד: ריבוע הזרם', 640, 92, 52, C.text); }); rise(t, th - 0.25, () => { say('פי 13', X2, yb - side / 2, 104, '#ffffff', 'center', { shadow: 30 }); }); rise(t, th - 0.1, () => say('1', x0, yb - 5 - u / 2, 48, NAVY, 'center', { shadow: 0 }));
}
function a6_ours(t) {
  const h = cue('b5', 0), p = cue('b5', 1); tile3(t, S('b5') + 0.1, 690, 84, 520, 390, C.star, (x) => { a6_craft(x, 196, 1.0, 0, 0.7); say('לוויין גדול', x, 316, 44, C.text, 'center', { shadow: 0 }); rise(t, h - 0.25, () => say('מתח גבוה', x, 402, 68, C.star, 'center', { shadow: 0 })); });
  tile3(t, h + 1.2, 70, 84, 520, 390, C.c, (x) => { a6_craft(x, 196, 0.6, 0, 0.7); say('הלוויין שלנו', x, 316, 44, C.text, 'center', { shadow: 0 }); num3('28', 'וולט', x + 120, 402, C.c, 76); rise(t, p - 0.25, () => { say('2%', x - 122, 392, 76, C.star, 'center', { shadow: 0 }); say('אובדים', x - 122, 444, 32, C.ink2, 'center', { shadow: 0 }); }); }); rule3(t, p + 1.2, 'מתח גבוה: זרם קטן, הפסד קטן');
}

/* ------------------------------------------------------------------ C · when something breaks */
function a6_pairs(t) {
  const p = cue('c1', 0), T = [['כנפיים', C.a, (x, y) => panel3(x - 56, y - 44, 112, 88, 4, 3, { lit: 0.6 })], ['סוללות', C.c, (x, y) => batt3(x - 34, y - 56, 68, 112, 0.8, { col: C.c })], ['מווסתים', C.star, (x, y) => a6_reg(x, y, 1.35, C.star)]]; rise(t, S('c1') + 0.9, () => head('אין טכנאי במסלול', 640, 108, 104, C.text)); T.forEach(([n, col, fn], i) => { const x = 1040 - i * 400; tile3(t, S('c1') + 2.2 + i * 0.3, x - 180, 196, 360, 290, col, () => { const b = io(t, p - 0.3 + i * 0.1, 0.5); fn(x + 82 * b, 306); if (b > 0) grp(b, () => fn(x - 82 * b, 306)); say(n, x, 440, 46, C.text, 'center', { shadow: 0 }); }); }); rise(t, p - 0.2, () => say('הכול בזוגות', 640, 542, 52, C.star));
}
function a6_half(t) {
  const f = cue('c2', 0), g = cue('c2', 1), al = cue('c3', 0), d4 = cue('c4', 0), w = cue('c4', 1), bad = io(t, f - 0.15, 0.5), run = t > S('c3'), z = t < S('c3') ? 0 : 0.5 - 0.5 * Math.cos((t - S('c3')) * 1.7), dv = 156 / 400, yT = 110, H = 250;
  [[1000, 0], [700, 1]].forEach(([x, i]) => rise(t, cue('c1', 1) - 0.7 + i * 0.4, () => { const b = i ? bad : 0; batt3(x - 75, yT, 150, H, i ? 1 - 0.97 * b : 1 - dv * z, { col: b > 0.3 ? C.d : C.c, edge: b > 0.3 ? C.d : undefined }); if (!i && run) { ctx.save(); ctx.fillStyle = rgba(C.d, 0.18); ctx.fillRect(x - 69, yT + 6, 138, H * dv - 6); ctx.restore(); } if (b > 0.3) crossMark(x, yT + H / 2, 6, C.d); num3('400', 'ואט-שעה', x, 412, b > 0.3 ? C.ink2 : C.c, 64); }));
  const k1 = 1 - lin(t, d4 - 1.2, 0.3); if (k1 > 0) grp(k1, () => rise(t, S('c2') + 0.5, () => { say('לילה אחד', 280, 170, 44, C.text); num3('156', 'ואט-שעה', 280, 256, C.e, 104); })); rise(t, d4 - 0.3, () => { say('מתרוקן בכל לילה:', 300, 140, 42, C.text); say('40%', 300, 236, 120, C.d, 'center', { shadow: 24 }); say('במקום 20%', 300, 330, 44, C.ink2); });
  ask3(t, g - 1.0, 'הלוויין יכול להמשיך?', { end: S('c3') }); rule3(t, al - 0.5, 'חצי אחד מספיק ללילה', { end: d4 - 0.6 }); rule3(t, w - 0.3, 'יעבוד, אבל יישחק מוקדם יותר', { col: C.star, mark: 0 });
}
function a6_rule(t) { craft3(t, { cam: [-3.2, 2.0, 7.2], fov: 34, dy: 26, scale: 0.8 }); }
function a6_ruleTop(t) { const c = cue('c5', 0); shade(0.45, 'all'); rise(t, c - 0.9, () => { glass(130, 208, 1020, 240, { a: 0.92, edge: C.star, lw: 3 }); head('שום תקלה בודדת', 640, 286, fit('שום תקלה בודדת', 900, 110), C.star); }); rise(t, c + 0.3, () => say('לא תסיים את המשימה', 640, 384, 52, C.text)); }
function a6_safe(t) {
  const s = cue('c6', 0), wt = cue('c6', 1), tu = s + 1.1, of = s + 2.5, a = mixN(-0.7, 0, io(t, tu, 1.2)), cx = 330, cy = 350; sunGlow(330, 70, 24, 1); a6_craft(cx, cy, 0.95, a, 0.25 + 0.75 * io(t, tu, 1.2)); if (t > tu + 0.9) [-1, 1].forEach((q) => glowArrow(cx + q * 150, 140, cx + q * 150, 290, C.star, 5, lin(t, tu + 0.9, 0.5)));
  rise(t, s - 0.35, () => head('מצב בטוח', 900, 112, 116, C.star)); [['פונה לשמש', tu - 0.1], ['מכבה מה שאפשר', of - 0.2], ['מחכה לפקודות', wt - 0.3]].forEach(([n, t0], i) => rise(t, t0, () => { const y = [222, 322, 468][i]; badge(i + 1, 1130, y, 30, C.star); say(n, 1076, y, 50, C.text, 'right'); }));
  if (t > of) ['cam', 'tx', 'heat', 'att', 'rx', 'pow', 'comp'].forEach((d, i) => { const x = 1056 - i * 72, out = i < 3 ? io(t, of + 0.5 + i * 0.3, 0.4) : 0; grp(lin(t, of, 0.3), () => { dev3(d, x, 396, 0.85, out > 0.5 ? '#5f6c8a' : C.c); if (out > 0) grp(out, () => crossMark(x, 396, 2.1, C.d)); }); }); if (t > wt) wave3(cx, cy + 60, t, C.a, { r0: 20, r1: 150, n: 3, a: 0.6 * lin(t, wt, 0.5) });
}
function a6_all(t) {                      // the system of the chapter, on one line
  const c = [0, 1, 2, 3].map((k) => cue('d1', k)), yb = 520, on = lin(t, c[3] - 0.4, 0.6); rise(t, S('d1') + 0.4, () => head('המערכת שתכננו', 640, 88, 100, C.text)); rise(t, S('d1') + 1.0, () => { const col = mix('#4a5674', C.star, on); ctx.save(); ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18 * on * K; ctx.lineWidth = 9; ctx.lineCap = 'round'; [-9, 9].forEach((q) => { ctx.beginPath(); ctx.moveTo(60, yb + q); ctx.lineTo(1220, yb + q); ctx.stroke(); }); ctx.restore(); });
  [['240', 'ואט', 'תקציב', C.a, (x, y) => bolt3(x, y, 1.9, C.a)], ['2', 'מ״ר', 'לוחות', C.star, (x, y) => panel3(x - 66, y - 48, 132, 96, 4, 3, { lit: 0.7 })], ['800', 'ואט-שעה', 'סוללה', C.c, (x, y) => batt3(x - 36, y - 56, 72, 116, 0.85, { col: C.c })], ['28', 'וולט', 'פס חשמל', C.star, (x, y) => a6_cable(x - 100, x + 100, y, t, C.star, { gap: 34 })]].forEach(([v, u, n, col, fn], i) => { const x = 1100 - i * 306; if (i < 3) flow3([[x, 452], [x, yb - 14]], t, col, { on: on * lin(t, c[i], 0.3), w: lin(t, c[i] - 0.3, 0.3) > 0 ? 7 : 0.01, r: 6, v: 60 }); tile3(t, c[i] - 0.45, x - 142, 164, 284, 288, col, () => { fn(x, 236); say(n, x, 326, 38, C.text, 'center', { shadow: 0 }); num3(v, u, x, 396, col, 66); }); });
}

/* ------------------------------------------------------------------ E, F · now you, from memory */
function a6_rec1(t) {
  const c = cue('e1', 0), an = cue('e2', 0) - 0.2, k = io(t, an, 0.8), z = a6_hold(t, 'EQ', an), u = 230, x = 330, yb = 470; rise(t, S('e1') + 0.1, () => head('עכשיו תורכם, בלי להסתכל אחורה', 640, 92, 84, C.star)); rise(t, S('e1') + 1.8, () => { say('אותו כבל, אותו הספק', 890, 206, 46, C.text); a6_cable(690, 1090, 290, z, C.star, { gap: 44 }); }); rise(t, c - 0.3, () => say('המתח גדל פי 2', 890, 396, 60, C.a));
  rise(t, S('e1') + 2.4, () => { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 4; ctx.setLineDash(k > 0 ? [10, 8] : []); ctx.strokeRect(x - u / 2, yb - u, u, u); ctx.fillStyle = rgba(C.d, 0.75 * (1 - k)); ctx.fillRect(x - u / 2, yb - u, u, u); ctx.restore(); if (k > 0) { const w = u * mixN(1, 0.5, k); ctx.save(); ctx.fillStyle = C.c; ctx.shadowColor = C.c; ctx.shadowBlur = 14 * K; ctx.fillRect(x + u / 2 - w, yb - w, w, w); ctx.restore(); } say('ההפסד', x, 206, 42, C.text); if (k <= 0) say('?', x, yb - u / 2, 110, '#ffffff'); });
  ask3(t, c + 0.6, 'מה קורה להפסד?', { y: 542, end: an }); rule3(t, an + 0.3, 'חצי מהזרם: רבע מההפסד');
}
function a6_rec2(t) {
  const c = cue('f1', 0), an = cue('f2', 0) - 0.2, k = io(t, an, 1.1); rise(t, S('f1') + 0.05, () => head('ועוד אחת', 900, 92, 96, C.star)); sunGlow(420, 64, 24, 1); a6_craft(420, 340, 1.05, mixN(-0.75, 0, k), 0.25 + 0.75 * k); rise(t, S('f1') + 0.8, () => { say('הלוויין נכנס', 960, 236, 50, C.text); say('למצב בטוח', 960, 302, 56, C.star); }); if (k > 0.8) [-1, 1].forEach((q) => glowArrow(420 + q * 160, 130, 420 + q * 160, 276, C.star, 5));
  ask3(t, c - 0.7, 'מה הוא עושה קודם?', { end: an }); rule3(t, an + 0.2, 'פונה לשמש: קודם כול חשמל');
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, s3 = a6_sky(3), s5 = a6_sky(5), s4 = a6_sky(4), h = cue('c1', 1) - 0.8;
    scene(t, 0, q('s2'), a6_title, a6_titleTop, { first: 1 });
    scene(t, q('s2'), q('a1'), s3, a6_way, D);
    scene(t, q('a1'), q('a4'), s3, a6_extra, D);
    scene(t, q('a4'), q('a5'), s3, a6_side, D);
    scene(t, q('a5'), q('a6'), s3, a6_smart, D);
    scene(t, q('a6'), q('b1'), s3, a6_both, D);
    scene(t, q('b1'), q('b3'), s5, a6_lines, D);
    scene(t, q('b3'), q('b4'), s5, a6_loss, D);
    scene(t, q('b4'), q('b5'), s5, a6_square, D);
    scene(t, q('b5'), q('c1'), s5, a6_ours, D);
    scene(t, q('c1'), h, s3, a6_pairs, D);
    scene(t, h, q('c5'), s3, a6_half, D);
    scene(t, q('c5'), q('c6'), a6_rule, a6_ruleTop, D);
    scene(t, q('c6'), q('d1'), s3, a6_safe, D);
    scene(t, q('d1'), q('e1'), s3, a6_all, D);
    scene(t, q('e1'), q('f1'), s4, a6_rec1, D);
    scene(t, q('f1'), q('g1'), s4, a6_rec2, D);
    scene(t, q('g1'), DUR + 5, s4, (z) => close3(z, 'g1', END3), D);
    steps3(t, [['a1', 'b1', 'שאלה 1 מתוך 3'], ['b1', 'c1', 'שאלה 2 מתוך 3'], ['c1', 'd1', 'שאלה 3 מתוך 3']]); thinks3(t);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
