/* Space engineering, chapter 3, topic 6 summary video ("one system, and choosing a source"): the scenes, on hq.js, space3d.js and
   hn03_kit.js. Rows and cue words: hn03_t6_script.py. Computed or true to scale: the first day of a1 (63 minutes, full after 44), the bars
   of b3 (64 and 5 watts), the map of d2 (the lightest source, N3.best, at 1 and at 20 times the distance of the Earth), the panels of e3
   (2 and 3.7 square meters). The circuits are diagrams. Names here start with a6_. */
'use strict';
const a6_sky = (k) => (t) => skyBack(t, { key: k });

/* ------------------------------------------------------------------ S, A · the extra power */
function a6_title(t) { craft3(t, { cam: [-4.6, 3.1, 4.9], fov: 34, dy: 60, scale: 0.8 }); }
function a6_titleTop(t) { title3(t, L2('Chapter 3 · Topic 6 · Summary', 'פרק 3 · נושא 6 · סיכום'), L2('One system, one source', 'מערכת אחת, מקור אחד'), L2('Who manages the power, and what if it breaks?', 'מי מנהל את החשמל, ומה אם משהו נשבר?'), cue('s1', 0) - 0.8); }
function a6_extra(t) {      // the first day: the battery fills, and the Sun goes on shining
  const m = cue('a1', 0), f = cue('a1', 1), s = cue('a1', 2), so = cue('a2', 0), dm = cue('a2', 1), p = io(t, S('a1') + 0.7, f + 0.1 - S('a1') - 0.7), q = p < 1 ? 44 * p : 44 + 19 * lin(t, f + 0.4, s + 0.4 - f), lv = 0.8 + 0.2 * Math.min(1, q / 44), full = q >= 43.9, yb = 512, x0 = 150, x1 = 1130, Xt = (v) => x0 + (x1 - x0) * v / 63, bad = io(t, dm - 0.4, 0.6);
  rise(t, S('a1') + 0.05, () => { panel3(120, 140, 260, 200, 4, 3, { lit: 1 }); const c = full ? C.d : C.star; flow3([[384, 240], [800, 240]], t, c, { v: full ? 60 : 150, w: 10, r: 9 }); batt3(812, 110, 160, 270, lv, { col: bad > 0 ? mix(C.c, C.d, bad) : C.c, edge: full ? C.d : undefined }); if (bad < 0.3) say(Math.round(lv * 100) + '%', 892, 250, 52, NAVY, 'center', { shadow: 0 }); });
  if (full) { const b = 0.5 + 0.5 * Math.sin(t * 5); ctx.save(); ctx.globalAlpha *= 0.35 + 0.4 * b; rrect(800, 98, 184, 294, 26); ctx.strokeStyle = C.d; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
  grp(1 - lin(t, S('a2') - 0.1, 0.35), () => { rise(t, m - 0.3, () => { const w = L2('too much power', 'יותר מדי חשמל'); say(w, 592, 164, fitText(w, 360, 44), C.star); }); rise(t, S('a1') + 0.5, () => { ctx.save(); rrect(x0, yb - 22, x1 - x0, 44, 10); ctx.fillStyle = 'rgba(120,140,180,.25)'; ctx.fill(); ctx.fillStyle = C.c; rrect(x0, yb - 22, Math.max(6, Xt(Math.min(q, 44)) - x0), 44, 10); ctx.fill(); if (q > 44) { ctx.fillStyle = C.d; ctx.fillRect(Xt(44), yb - 22, Xt(q) - Xt(44), 44); } ctx.restore(); sunDisc3(Xt(q), yb, 17); lab3(L2('sunlight of one orbit: 63 minutes', 'האור בהקפה אחת: 63 דקות'), x0, yb - 50, C.ink2, 'left', 30); }); rise(t, f - 0.2, () => { say(L2('full: 44 min', 'מלאה: 44 דקות'), Xt(22), yb + 58, 40, C.c); }); rise(t, s - 1.5, () => say(L2('19 more', 'עוד 19'), Xt(53.5), yb + 58, 40, C.d)); });
  rise(t, so - 0.3, () => { qm(592, 150, 110, C.star, lin(t, so - 0.3, 0.5)); say(L2('the extra power must go somewhere', 'החשמל העודף חייב ללכת לאנשהו'), 640, 470, 44, C.star); }); rise(t, dm - 0.25, () => { crossMark(892, 246, 6, '#ffffff'); say(L2('a full battery is damaged', 'סוללה מלאה נפגעת'), 640, 540, 44, C.d); });
}
function a6_two(t) {      // the two kinds of regulators, side by side
  const r = cue('a3', 0), sh = cue('a4', 0), he = cue('a4', 1), pk = cue('a5', 0), on = cue('a5', 1), fv = cue('a5', 2), si = cue('a6', 0), W = 570, y0 = 124, H = 452, xa = X(330), xb = X(950); rise(t, r - 0.35, () => { const s = L2('regulator', 'מווסת'); head(s, 640, 70, 92, C.text); });
  const f1 = 1 - 0.5 * io(t, pk - 0.5, 0.5) * (1 - io(t, si - 0.9, 0.5)), f2 = 1 - 0.65 * io(t, si - 0.9, 0.5);
  if (t < sh - 0.1) [xa, xb].forEach((x, i) => rise(t, r + 0.8 + i * 0.3, () => grp(1 - lin(t, sh - 0.5, 0.3), () => { glass(x - W / 2, y0, W, H, { a: 0.5, edge: 'rgba(160,180,220,.6)', lw: 2 }); qm(x, y0 + H / 2, 150, C.ink2); })));
  const base = (x, col, on2, heat) => { panel3(x - 250, 236, 130, 104, 3, 3, { lit: 0.8 }); batt3(x + 160, 226, 74, 124, 1, { col: C.c }); flow3([[x - 118, 288], [x - 34, 288]], t, C.star, { v: heat ? 150 : 60 + 90 * (1 - on2), w: 9, r: 8, gap: heat ? 40 : 40 + 40 * on2 }); flow3([[x + 34, 288], [x + 156, 288]], t, C.star, { v: 70, w: 9, r: 8, gap: 76 }); ctx.save(); rrect(x - 38, 250, 76, 76, 12); ctx.fillStyle = '#18233f'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); };
  rise(t, sh - 0.45, () => grp(f1, () => { glass(xa - W / 2, y0, W, H, { a: 0.8, edge: t > si - 0.4 ? C.c : HEAT, lw: t > si - 0.4 ? 5 : 2.5 }); say(L2('shunt', 'מווסת מקבילי'), xa, 170, 46, C.text); base(xa, HEAT, 0, 1); line(xa - 16, 288, xa + 16, 288, HEAT, 6); const p = lin(t, sh + 0.7, 0.5); if (p > 0) grp(p, () => { flow3([[xa, 326], [xa, 420]], t, HEAT, { v: 130, w: 9, r: 8, gap: 36 }); dev3('heat', xa, 462, 1.7, HEAT); }); rise(t, he - 0.2, () => { [-1, 1].forEach((q) => { for (let i = 0; i < 2; i++) { const u = (t * 0.5 + i / 2) % 1; ctx.save(); ctx.globalAlpha *= (1 - u) * Math.min(1, u * 5) * 0.8; dev3('heat', xa + q * (70 + 120 * u), 462, 1.1, HEAT); ctx.restore(); } }); say(L2('extra power becomes heat', 'העודף הופך לחום'), xa, 536, fitText(L2('extra power becomes heat', 'העודף הופך לחום'), 500, 36), HEAT); }); }));
  rise(t, pk - 0.45, () => grp(f2, () => { const u = io(t, on - 0.3, 0.6); glass(xb - W / 2, y0, W, H, { a: 0.8, edge: C.a, lw: 2.5 }); const s = L2('peak power tracking', 'מעקב נקודת ההספק'); say(s, xb, 170, fitText(s, 510, 44), C.text); base(xb, C.a, u, 0); ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xb - 26, 276); ctx.quadraticCurveTo(xb + 14, 262, xb + 24, 314); ctx.stroke(); ctx.restore(); const a = u * 0.9 + 0.06 * Math.sin(t * 5); dot(xb - 8 + 24 * a, 271 + 12 * a, 7, C.star); rise(t, on - 0.2, () => say(L2('takes only what is needed', 'לוקח רק כמה שצריך'), xb, 398, fitText(L2('takes only what is needed', 'לוקח רק כמה שצריך'), 500, 36), C.a)); rise(t, on + 1.6, () => say(L2('one more device that can fail', 'עוד מכשיר שיכול להתקלקל'), xb, 452, fitText(L2('one more device that can fail', 'עוד מכשיר שיכול להתקלקל'), 500, 34), C.text)); rise(t, fv - 0.3, () => num3('5%', L2('lost', 'אובדים'), xb, 526, C.d, 74)); }));
  rise(t, si - 0.35, () => { checkMark(xa + SX(222), 164, 3.4, C.c); });
}

/* ------------------------------------------------------------------ B · the bus and its voltage */
const A6L = ['comp', 'att', 'rx', 'pow', 'heat', 'cam', 'tx'];
/* The satellite's power bus: two wings and two batteries above, seven devices below. o: {v: 0..1 how alive the bus is, off: {device: 0..1}, bad: a
   device in short circuit, cut: 0..1 its limiter opened, lost: {w1, w2, b1, b2: 0..1}, src: 0..1 the sources, lim: draw the limiters} */
function a6_busPic(t, o) {
  o = o || {}; const v = o.v === undefined ? 1 : o.v, off = o.off || {}, lost = o.lost || {}, yb = 300, col = v > 0.5 ? C.star : '#4a5674', x0 = 90, x1 = 1190; if (o.src !== 0) grp(o.src === undefined ? 1 : o.src, () => { [['w1', 210], ['w2', 460], ['b1', 780], ['b2', 1040]].forEach(([k, x]) => { const L = clamp(lost[k] || 0); flow3([[x, 200], [x, yb - 12]], t, C.star, { on: v * (1 - L), v: 90, w: 7, r: 6 }); grp(1 - 0.55 * L, () => { if (k[0] === 'w') panel3(x - 78, 106, 156, 96, 5, 3, { lit: 0.6 }); else batt3(x - 36, 90, 72, 112, L > 0.5 ? 0.06 : 0.8, { col: L > 0.5 ? C.d : C.c }); }); if (L > 0.3) crossMark(x, 152, 4.4 * L, C.d); }); });
  ctx.save(); ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = v > 0.5 ? 16 * K : 0; ctx.lineWidth = 9; ctx.lineCap = 'round'; [-9, 9].forEach((q) => { ctx.beginPath(); ctx.moveTo(x0, yb + q); ctx.lineTo(x1, yb + q); ctx.stroke(); }); ctx.restore();
  A6L.forEach((d, i) => { const x = 160 + i * 160, short = o.bad === d, cut = short ? clamp(o.cut || 0) : 0, dead = Math.max(1 - v, off[d] || 0, cut), c = dead > 0.5 ? '#5f6c8a' : C.a; flow3([[x, yb + 14], [x, 420]], t * (short && !cut ? 3 : 1), short ? C.d : C.star, { on: short && !cut ? 1 : 1 - dead, w: 6, r: short && !cut ? 8 : 5, gap: 32 }); if (o.lim) { ctx.save(); ctx.fillStyle = '#0c1530'; rrect(x - 15, 348, 30, 30, 6); ctx.fill(); ctx.strokeStyle = cut > 0.3 ? C.d : '#aab6ca'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); if (cut > 0.3 || (off[d] || 0) > 0.5) { ctx.save(); ctx.fillStyle = 'rgba(8,14,32,1)'; ctx.fillRect(x - 9, 352, 18, 22); ctx.restore(); line(x - 8, 370, x + 12, 354, cut > 0.3 ? C.d : '#aab6ca', 4); } else line(x, 350, x, 376, '#aab6ca', 4); } glass(x - 58, 422, 116, 100, { a: 0.8, edge: short ? C.d : dead > 0.5 ? 'rgba(110,125,160,.5)' : C.a, lw: short ? 4 : 2 }); dev3(d, x, 472, 1.15, short ? C.d : c); });
}
function a6_bus(t) {
  const v = cue('b1', 0), b = cue('b1', 1); rise(t, S('b1') + 0.02, () => a6_busPic(t, { src: lin(t, S('b1') + 1.8, 0.6) })); grp(1 - lin(t, S('b1') + 1.7, 0.35), () => rise(t, v - 0.35, () => { const s = L2('which voltage?', 'איזה מתח?'); head(s, 640, 150, 120, C.star); })); rise(t, b - 0.3, () => { const s = L2('the power bus', 'פס החשמל'); pill3(s, 640, 300, C.star, { size: 40 }); });
}
function a6_same(t) {
  const c = [0, 1, 2].map((k) => cue('b2', k)), dir = SX(1); rise(t, S('b2') + 0.05, () => say(L2('the same power', 'אותו הספק'), 640, 66, 42, C.ink2)); const row = (y, t0, a, b, col, gap, r) => rise(t, t0, () => { const xa = X(560), xb = X(1210); line(xa, y, xb, y, '#5b6883', 34); line(xa, y, xb, y, '#101a34', 26); flow3([[xa, y], [xb, y]], t, col, { v: 110, w: 2, wire: '#101a34', r: r, gap: gap }); say(a, X(70), y - 26, 46, col, AL('left')); say(b, X(70), y + 28, 36, C.text, AL('left')); });
  row(168, c[0] - 0.35, L2('large current', 'זרם גדול'), L2('low voltage', 'מתח נמוך'), C.d, 27, 9); row(318, c[1] - 0.35, L2('small current', 'זרם קטן'), L2('high voltage', 'מתח גבוה'), C.c, 98, 12);
  rise(t, c[2] - 1.7, () => { say(L2('loss in the wire', 'ההפסד בחוט'), X(70), 470, 42, C.text, AL('left')); const u = 52, x = X(690), x2 = X(1000); ctx.save(); ctx.fillStyle = HEAT; rrect(x - u / 2, 470 - u / 2, u, u, 6); ctx.fill(); ctx.restore(); say(L2('current ×1', 'זרם ×1'), x, 564, 34, C.ink2); rise(t, c[2] - 0.3, () => { ctx.save(); ctx.fillStyle = HEAT; [0, 1, 2, 3].forEach((i) => { rrect(x2 - u - 2 + (i % 2) * (u + 4), 470 - u - 2 + Math.floor(i / 2) * (u + 4), u, u, 6); ctx.fill(); }); ctx.restore(); say(L2('current ×2, loss ×4', 'זרם ×2, הפסד ×4'), x2, 564, 34, C.star); }); });
}
function a6_loss(t) {
  const c = [0, 1, 2, 3].map((k) => cue('b3', k)); rise(t, S('b3') + 0.05, () => { num3('1,000', L2('W', 'ואט'), X(330), 88, C.star, 84); say(L2('through the same wire', 'באותו החוט'), X(870), 96, 40, C.ink2); });
  [[L2('V', 'וולט'), '28', 64, C.d, c[0], c[1], 250], [L2('V', 'וולט'), '100', 5, C.c, c[2], c[3], 450]].forEach(([u, n, w, col, t0, t1, y]) => rise(t, t0 - 0.35, () => { glass(70, y - 82, 1140, 164, { a: 0.7, edge: rgba(col, 0.7), lw: 2 }); num3(n, u, X(230), y, C.text, 92); if (t > t1 - 0.5) { const L = w * 8 * io(t, t1 - 0.45, 0.6), x0 = RX(420, L); ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16 * K; rrect(x0, y - 34, Math.max(5, L), 68, 10); ctx.fill(); ctx.restore(); if (t > t1 - 0.15) num3(String(w), L2('W lost', 'ואט אובדים'), w > 20 ? (HE ? 198 : 1068) : X(620), y, col, w > 20 ? (HE ? 60 : 72) : 84); } else lab3(L2('lost as heat', 'אובד כחום'), X(640), y, C.ink2); }));
}
function a6_flat(x, y, s, n, dish) {      // a satellite from the front: a body and n panels on each side
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [-1, 1].forEach((q) => { line(q * 28, 0, q * 48, 0, '#aeb9cd', 6); for (let i = 0; i < n; i++) panel3(q > 0 ? 48 + i * 58 : -48 - (i + 1) * 58, -30, 55, 60, 3, 4, { lw: 2 }); }); const g = ctx.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, '#f0b65a'); g.addColorStop(1, '#8a5518'); ctx.fillStyle = g; rrect(-30, -38, 60, 76, 5); ctx.fill(); if (dish) [-1, 1].forEach((q) => { ctx.beginPath(); ctx.ellipse(q * 34, -46, 26, 12, q * 0.5, 0, 7); ctx.fillStyle = '#dfe6f2'; ctx.fill(); ctx.strokeStyle = '#8d9ab3'; ctx.lineWidth = 2; ctx.stroke(); }); ctx.restore();
}
function a6_sizes(t) {
  const a = cue('b4', 0), b = cue('b4', 1), xa = X(270), xb = X(880); rise(t, S('b4') + 0.6, () => { a6_flat(xa, 210, 0.85, 1); say(L2('small satellites', 'לוויינים קטנים'), xa, 340, fitText(L2('small satellites', 'לוויינים קטנים'), 440, 42), C.text); }); rise(t, a - 0.25, () => num3('28', L2('V', 'וולט'), xa, 456, C.c, 124)); rise(t, b - 1.9, () => { a6_flat(xb, 210, 1.15, 4, 1); say(L2('communications satellites', 'לווייני תקשורת'), xb, 340, fitText(L2('communications satellites', 'לווייני תקשורת'), 620, 42), C.text); }); rise(t, b - 0.25, () => num3(L2('50 or 100', '50 או 100'), L2('V', 'וולט'), xb, 456, C.star, 112));
}
function a6_ours(t) { craft3(t, { cam: [-4.2, 2.0, 5.2], look: [0, 0, 0], fov: 34, dx: HE ? 262 : -320, dy: 0, scale: 0.68 }); }
function a6_oursTop(t) { const p = cue('b5', 0), x = X(940); rise(t, S('b5') + 0.7, () => num3('28', L2('V', 'וולט'), x, 170, C.c, 120)); rise(t, p - 1.2, () => say(L2('lost in the wires', 'אובדים בחוטים'), x, 296, 40, C.text)); rise(t, p - 0.25, () => say('2%', x, 392, 150, C.star, 'center', { shadow: 24 })); rise(t, p + 1.1, () => { checkMark(x - 130, 526, 2.6, C.c); say(L2('good enough', 'מספיק טוב'), x + 20, 526, 44, C.c); }); }

/* ------------------------------------------------------------------ C · when something breaks */
function a6_break(t) { craft3(t, { cam: [-3.2, 2.0, 7.2], fov: 34, dy: 26, scale: 0.8 }); }
function a6_breakTop(t) {
  const b = cue('c1', 0), n = cue('c1', 1); shade(0.45, 'all'); if (t > b - 0.2) { const u = (t * 0.8) % 1; ctx.save(); ctx.globalAlpha *= 1 - u; circle(640, 380, 30 + 150 * u, C.d, 6); ctx.restore(); } grp(1 - lin(t, n - 1.7, 0.35), () => { rise(t, b - 0.3, () => { const s = L2('something breaks', 'משהו נשבר'); head(s, 640, 116, 110, C.d); }); rise(t, b + 1.0, () => say(L2('and there is no technician in orbit', 'ואין טכנאי במסלול'), 640, 564, 42, C.text)); });
  rise(t, n - 1.3, () => { glass(130, 208, 1020, 240, { a: 0.92, edge: C.star, lw: 3 }); const a = L2('no single failure', 'שום תקלה בודדת'), c = L2('may end the mission', 'לא תסיים את המשימה'); head(a, 640, 286, fit(a, 900, 110), C.star); say(c, 640, 384, 52, C.text); });
}
function a6_short(t) {
  const s = cue('c2', 0), w = cue('c2', 1), l = cue('c2', 2), cut = io(t, l + 0.6, 0.25), v = t < l ? 1 - io(t, s + 1.4, 1.1) : io(t, l + 0.9, 0.5), x = 160 + 5 * 160; rise(t, S('c2') + 0.02, () => a6_busPic(t, { v: v, bad: t > s - 0.2 ? 'cam' : null, cut: cut, lim: t > l - 0.5 ? 1 : 0 })); rise(t, s - 0.15, () => { if (cut < 0.5) { const u = (t * 2.2) % 1; ctx.save(); ctx.globalAlpha *= 1 - u; circle(x, 472, 50 + 40 * u, C.d, 5); ctx.restore(); } });
  grp(1 - lin(t, l - 0.6, 0.3), () => { rise(t, s - 0.1, () => { const q = L2('a short circuit in the camera', 'קצר במצלמה'); say(q, 640, 48, 40, C.d); }); rise(t, w - 0.3, () => { pill3(L2('the whole satellite goes dark', 'כל הלוויין כבה'), 640, 300, C.d, { size: 40 }); }); }); rise(t, l - 0.25, () => { const q = L2('current limiter', 'מגביל זרם'); say(q, 640, 48, 48, C.c); }); rise(t, l + 1.3, () => { say(L2('cut off within thousandths of a second', 'מנותקת בתוך אלפיות שנייה'), 640, 568, fitText(L2('cut off within thousandths of a second', 'מנותקת בתוך אלפיות שנייה'), 900, 40), C.star); });
}
function a6_reg(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-34, -34, 68, 68, 10); ctx.fillStyle = '#18233f'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 10, 20, Math.PI, 0); ctx.stroke(); line(0, 10, 12, -4, '#ffffff', 5); ctx.restore(); }
function a6_pairs(t) {
  const p = cue('c3', 0), o = cue('c3', 1), T = [[L2('two wings', 'שתי כנפיים'), S('c3') + 2.1, C.a, (x, y) => panel3(x - 56, y - 44, 112, 88, 4, 3, { lit: 0.6 })], [L2('two batteries', 'שתי סוללות'), S('c3') + 2.9, C.c, (x, y, i) => { const bad = i && t > o - 0.1; batt3(x - 34, y - 56, 68, 112, bad ? 0.05 : 0.8, { col: bad ? C.d : C.c }); if (bad) crossMark(x, y, 4.2, C.d); }], [L2('two regulators', 'שני מווסתים'), S('c3') + 3.8, C.star, (x, y) => a6_reg(x, y, 1.35, C.star)]]; rise(t, p - 0.4, () => { const s = L2('in pairs', 'בזוגות'); head(s, 640, 88, 110, C.text); });
  T.forEach(([n, t0, col, fn], i) => tile3(t, t0 - 0.3, 640 + SX((i - 1) * 390) - 178, 180, 356, 280, i === 1 && t > o - 0.1 ? C.c : col, (x, y) => { fn(x - 80, y - 36, 0); fn(x + 80, y - 36, 1); say(n, x, y + 86, fitText(n, 320, 42), C.text); })); rise(t, o + 0.8, () => say(L2('the other one keeps going', 'השנייה ממשיכה לבד'), 640, 538, 46, C.c));
}
function a6_safe(t) {
  const w = cue('c4', 0), s = cue('c4', 1), wt = cue('c4', 2), tu = S('c4') + 3.5, of = S('c4') + 4.7, cx = X(330), cy = 330, a = mixN(0.55, 0, io(t, tu - 0.2, 1.1)) * SX(1), br = io(t, w - 0.1, 1.6), sun = [X(330), 40]; sunGlow(sun[0], sun[1], 22, 0.9);
  rise(t, S('c4') + 0.02, () => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); line(30, 0, 52, 0, '#aeb9cd', 7); for (let i = 0; i < 3; i++) panel3(52 + i * 66, -36, 63, 72, 3, 4, { lit: 0.3 + 0.7 * io(t, tu, 1) }); ctx.save(); ctx.translate(-70 * br, 120 * br * br); ctx.rotate(-0.9 * br); ctx.globalAlpha *= 1 - 0.75 * br; line(-30, 0, -52, 0, '#aeb9cd', 7); for (let i = 0; i < 3; i++) panel3(-52 - (i + 1) * 66 + 3, -36, 63, 72, 3, 4, {}); ctx.restore(); const g = ctx.createLinearGradient(-36, 0, 36, 0); g.addColorStop(0, '#f0b65a'); g.addColorStop(1, '#8a5518'); ctx.fillStyle = g; rrect(-36, -46, 72, 92, 6); ctx.fill(); if (br > 0 && br < 1) { ctx.globalAlpha *= 1 - br; circle(-40, 0, 20 + 60 * br, C.d, 6); } ctx.restore(); });
  const x = X(920); rise(t, s - 0.35, () => { const q = L2('safe mode', 'מצב בטוח'); head(q, x, 92, 104, C.star); }); rise(t, tu - 0.3, () => { say(L2('1. turns to the Sun', '1. פונה אל השמש'), X(660), 184, 38, C.text, AL('left')); }); rise(t, of - 0.4, () => { say(L2('2. switches off what it can', '2. מכבה מה שאפשר'), X(660), 244, 38, C.text, AL('left')); ['comp', 'att', 'rx', 'pow', 'heat', 'cam', 'tx'].forEach((d, i) => { const xx = X(690 + (i % 7) * 82), out = i > 4 ? io(t, of + 0.3 + (i - 5) * 0.3, 0.4) : 0; glass(xx - 36, 290, 72, 76, { a: 0.8, edge: out > 0.5 ? 'rgba(110,125,160,.5)' : C.c, lw: 2 }); dev3(d, xx, 328, 0.9, out > 0.5 ? '#5f6c8a' : C.c); if (out > 0) grp(out, () => crossMark(xx, 328, 2.4, C.d)); }); });
  rise(t, wt - 0.4, () => { say(L2('3. waits for commands', '3. מחכה לפקודות'), X(660), 440, 38, C.text, AL('left')); for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * u); ctx.strokeStyle = C.a; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, 610 - 190 * u, 46, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); ctx.restore(); } });
}

/* ------------------------------------------------------------------ D · which source */
function a6_ask(t) {
  const h = cue('d1', 0), c = [1, 2, 3].map((k) => cue('d1', k)), T = [[L2('how much power?', 'כמה הספק?'), C.star, (x, y) => bolt3(x, y, 2.5, C.star)], [L2('for how long?', 'לכמה זמן?'), C.e, (x, y) => clockFace(x, y, 74, t * 6, { second: true, col: C.e })], [L2('how far from the Sun?', 'כמה רחוק מהשמש?'), C.b, (x, y) => { sunDisc3(x - 96, y, 26); line(x - 56, y, x + 66, y, C.ink2, 4, [10, 8]); ball3(x + 92, y, 22, '#8fd0ff', '#2c6fb4', '#0b2550'); }]]; rise(t, h - 0.35, () => { const s = L2('which source?', 'איזה מקור?'); head(s, 640, 96, 116, C.text); }); T.forEach(([n, col, fn], i) => tile3(t, c[i] - 0.4, 640 + SX((i - 1) * 398) - 186, 190, 372, 340, col, (x, y) => { fn(x, y - 40); say(n, x, y + 112, fitText(n, 334, 42), C.text); }, { beat: 1 }));
}
const A6M = {}, A6P = plot3({ x0: 150, y0: 78, x1: 800, y1: 500, xmin: 0.1, xmax: 438300, ymin: 0.01, ymax: 100, xlog: true, ylog: true });
function a6_map(d) {      // the lightest source for every duration (hours) and power (kilowatts), at d times the Earth's distance from the Sun
  if (A6M[d]) return A6M[d]; const nx = 325, ny = 211, cv = document.createElement('canvas'); cv.width = nx; cv.height = ny; const c = cv.getContext('2d'), im = c.createImageData(nx, ny), rgb = {}; Object.keys(SRC3).forEach((k) => { const h = mix(SRC3[k], '#0a1226', 0.35).match(/[0-9a-f]{2}/gi) || []; rgb[k] = h.slice(0, 3).map((q) => parseInt(q, 16)); if (rgb[k].length < 3) { const m = mix(SRC3[k], '#0a1226', 0.35).match(/\d+/g); rgb[k] = m.slice(0, 3).map(Number); } });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const T = 0.1 * Math.pow(4383000, (i + 0.5) / nx), P = 0.01 * Math.pow(10000, 1 - (j + 0.5) / ny), q = rgb[N3.best(P, T, d)], o = 4 * (j * nx + i); im.data[o] = q[0]; im.data[o + 1] = q[1]; im.data[o + 2] = q[2]; im.data[o + 3] = 255; } c.putImageData(im, 0, 0); return (A6M[d] = cv);
}
function a6_choose(t) {
  const c = [0, 1, 2, 3].map((k) => cue('d2', k)), P = A6P, far = io(t, c[3] - 1.5, 0.8), x = 1040; rise(t, S('d2') + 0.02, () => { ctx.save(); ctx.globalAlpha *= 0.85; if (far < 1) ctx.drawImage(a6_map(1), P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0); if (far > 0) { ctx.globalAlpha *= far; ctx.drawImage(a6_map(20), P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0); } ctx.restore(); P.frame(L2('how long', 'לכמה זמן'), L2('power', 'הספק')); [[1, L2('hour', 'שעה')], [24, L2('day', 'יממה')], [720, L2('month', 'חודש')], [8766, L2('year', 'שנה')], [87660, L2('10 years', '10 שנים')]].forEach(([v, s]) => P.tick(v, s, 'x')); [[0.01, '10 W'], [0.1, '100 W'], [1, '1 kW'], [10, '10 kW'], [100, '100 kW']].forEach(([v, s]) => P.tick(v, HE ? s.replace(' kW', ' ק״ו').replace(' W', ' ו׳') : s, 'y')); });
  const pt = (T, p, t0, al) => rise(t, t0, () => { const X0 = P.X(T), Y0 = P.Y(p); ctx.save(); ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 20 * K; dot(X0, Y0, 13, '#ffffff'); ctx.restore(); circle(X0, Y0, 22 + 10 * bump3(t, t0 + 0.2, 0.8), '#ffffff', 4); }); pt(0.2, 1, c[0] - 1.2); pt(96, 10, c[1] - 1.4); grp(1 - far, () => pt(7 * 8766, 0.24, c[2] - 1.4)); if (far > 0.5) pt(12 * 8766, 0.47, c[3] - 0.9);
  rise(t, S('d2') + 0.1, () => { const s = far > 0.5 ? L2('far from the Sun', 'רחוק מהשמש') : L2('near the Sun', 'ליד השמש'); pill3(s, (P.x0 + P.x1) / 2, 40, far > 0.5 ? C.b : C.star, { size: 32 }); });
  [['batt', L2('battery', 'סוללה'), L2('minutes: a launcher', 'דקות: משגר'), C.c], ['fuel', L2('fuel cell', 'תא דלק'), L2('days: a crew', 'ימים: צוות'), C.a], ['sun', L2('panels', 'לוחות'), L2('years, near the Sun', 'שנים, ליד השמש'), C.star], ['rtg', L2('nuclear heat', 'חום גרעיני'), L2('years, far away', 'שנים, רחוק'), C.b]].forEach(([k, a, b, col], i) => { const y = 122 + i * 126; rise(t, c[i] - 0.3, () => { glass(860, y - 54, 380, 108, { a: 0.8, edge: col, lw: 2.5 }); src3(k, HE ? 1180 : 920, y, 0.82, t); const xx = HE ? 1116 : 984; say(a, xx, y - 18, 38, col, AL('left')); say(b, xx, y + 24, fitText(b, 240, 28), C.text, AL('left')); }); });
}

/* ------------------------------------------------------------------ E · our satellite, all of it */
function a6_all(t) { craft3(t, { cam: [-4.2, 2.0, 5.2], look: [0, 0, 0], fov: 34, dx: HE ? 300 : -345, dy: 0, scale: 0.62 }); }
function a6_allTop(t) {
  const R = [[cue('e1', 0), '240', L2('W', 'ואט'), L2('it needs', 'צריך'), C.a], [cue('e1', 1), '2', L2('m²', 'מ״ר'), L2('panels, on a turning wing', 'לוחות, על כנף מסתובבת'), C.star], [cue('e2', 0), '800', L2('Wh', 'ואט-שעה'), L2('battery, 37,000 shadows', 'סוללה, 37,000 צללים'), C.c], [cue('e2', 1), '28', L2('V', 'וולט'), L2('bus', 'פס'), C.star]]; rise(t, S('e1') + 0.1, () => say(L2('our satellite', 'הלוויין שלנו'), X(330), 84, 46, C.text)); R.forEach(([t0, n, u, s, col], i) => rise(t, t0 - 0.35, () => { const y = 100 + i * 138, W = 540, x0 = X(940) - W / 2; glass(x0, y - 58, W, 118, { a: 0.8, edge: rgba(col, 0.8), lw: 2.5 }); num3(n, u, X(940), y - 14, col, 64); say(s, X(940), y + 36, fitText(s, 500, 28), C.text, 'center', { w: 600 }); }));
}
function a6_links(t) {
  const e = cue('e3', 0), tw = cue('e3', 1), o = cue('e3', 2), u = 96, m = io(t, o - 1.9, 0.6), cx = X(330); rise(t, e - 0.3, () => { const s = L2('and an electric thruster?', 'ומנוע חשמלי?'); say(s, mixN(640, cx, m), 84, fitText(s, mixN(900, 520, m), 52), C.b); });
  const sc = mixN(1, 0.92, m), xc = mixN(640, cx, m); rise(t, e + 0.7, () => { ctx.save(); ctx.translate(xc, 320); ctx.scale(sc, sc); const a = -SX(150), b = SX(130), s2 = u * Math.sqrt(1.85); panel3(a - u - 4, 60 - u, u, u, 3, 3, { edge: C.c, lw: 3 }); panel3(a + 4, 60 - u, u, u, 3, 3, { edge: C.c, lw: 3 }); num3('2', L2('m²', 'מ״ר'), a, 126, C.c, 76); if (t > tw - 0.6) { const p = io(t, tw - 0.6, 0.6); ctx.globalAlpha *= p; panel3(b - s2 - 4, 60 - s2, s2, s2, 4, 4, { edge: C.d, lw: 3 }); panel3(b + 4, 60 - s2, s2, s2, 4, 4, { edge: C.d, lw: 3 }); num3('3.7', L2('m²', 'מ״ר'), b, 126, C.d, 76); } ctx.restore(); });
  if (m > 0) grp(m, () => { const gx = X(930), gy = 316, r = 188, N = [[L2('thruster', 'מנוע'), C.b], [L2('panels', 'לוחות'), C.star], [L2('battery', 'סוללה'), C.c], [L2('mass', 'מסה'), C.text], [L2('fuel', 'דלק'), C.a], [L2('orbit', 'מסלול'), C.e]], P = N.map((_, i) => { const a = -Math.PI / 2 + i * TAU3 / 6; return [gx + r * 1.12 * Math.cos(a), gy + r * Math.sin(a)]; }); let k = 0; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const p = io(t, o - 1.6 + k * 0.14, 0.4); k++; if (p > 0) glowLine(P[i][0], P[i][1], mixN(P[i][0], P[j][0], p), mixN(P[i][1], P[j][1], p), i === 0 ? C.b : '#7f8ba6', i === 0 ? 5 : 3, 1); } N.forEach(([s, c], i) => rise(t, o - 1.7 + i * 0.12, () => pill3(s, P[i][0], P[i][1], c, { size: 34, fill: 'rgba(7,12,28,.96)' }))); }); rise(t, o - 0.2, () => { say(L2('every choice reaches the others', 'כל החלטה משפיעה על האחרות'), 640, 580, 40, C.star); });
}

/* ------------------------------------------------------------------ F, G · to remember, and the customer */
const A6T = [
  { id: 'f1', col: HEAT, s: () => [L2('Extra power must go somewhere', 'עודף חשמל חייב ללכת לאנשהו'), L2('a regulator decides where', 'מווסת מחליט לאן')], pic: (x, y, t) => { a6_reg(x - 26, y, 1.0, C.star); dev3('heat', x + 46, y, 1.1, HEAT); } },
  { id: 'f2', col: C.star, s: () => [L2('Higher voltage, less loss', 'מתח גבוה יותר, פחות הפסד'), L2('the loss follows the square of the current', 'ההפסד הולך לפי ריבוע הזרם')], pic: (x, y, t) => { flow3([[x - 70, y - 22], [x + 70, y - 22]], t, C.d, { w: 10, r: 7, gap: 20 }); flow3([[x - 70, y + 22], [x + 70, y + 22]], t, C.c, { w: 10, r: 9, gap: 62 }); } },
  { id: 'f3', col: C.c, s: () => [L2('Source: by power, time and distance', 'מקור: לפי הספק, זמן ומרחק'), L2('and no single failure ends the mission', 'ושום תקלה בודדת לא מסיימת את המשימה')], pic: (x, y, t) => { src3('batt', x - 40, y, 0.8, t); src3('sun', x + 34, y, 0.8, t); } }
];
function a6_take(t) { take3(t, A6T.map((r) => Object.assign({}, r, { s: r.s() }))); }
const a6_end = (t) => close3(t, 'g1', { rows: [[C.star, L2('The quiz', 'הבוחן'), L2('at the bottom of the page', 'בתחתית העמוד')], [C.a, L2('The customer wants a change', 'הלקוח מבקש שינוי'), L2('in the chapter summary, you design the answer', 'בסיכום הפרק אתם מתכננים את התשובה')]] });

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, sky = a6_sky(3), sk2 = a6_sky(5);
    scene(t, 0, q('a1'), a6_title, a6_titleTop, { first: 1 });
    scene(t, q('a1'), q('a3'), sky, a6_extra, D);
    scene(t, q('a3'), q('b1'), sky, a6_two, D);
    scene(t, q('b1'), q('b2'), sk2, a6_bus, D);
    scene(t, q('b2'), q('b3'), sk2, a6_same, D);
    scene(t, q('b3'), q('b4') + 0.55, sk2, a6_loss, D);
    scene(t, q('b4') + 0.55, q('b5'), sky, a6_sizes, D);
    scene(t, q('b5'), q('c1'), a6_ours, a6_oursTop, D);
    scene(t, q('c1'), q('c2'), a6_break, a6_breakTop, D);
    scene(t, q('c2'), q('c3'), sk2, a6_short, D);
    scene(t, q('c3'), q('c4'), sk2, a6_pairs, D);
    scene(t, q('c4'), q('d1'), sky, a6_safe, D);
    scene(t, q('d1'), q('d2'), sky, a6_ask, D);
    scene(t, q('d2'), q('e1'), sky, a6_choose, D);
    scene(t, q('e1'), q('e3'), a6_all, a6_allTop, D);
    scene(t, q('e3'), q('f1'), sky, a6_links, D);
    scene(t, q('f1'), q('g1'), a6_sky(4), a6_take, D);
    scene(t, q('g1'), DUR + 5, a6_sky(4), a6_end, D);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
