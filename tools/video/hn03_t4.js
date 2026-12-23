/* Space engineering, chapter 3, topic 4 summary video ("the battery"): the scenes, on hq.js, space3d.js and hn03_kit.js. Rows and cue
   words: hn03_t4_script.py. Computed or true to scale: the two batteries of a2, the bars and the dots of c2 and f3 (cycles, shadows), the
   curve of cycles by depth of discharge (N3.cycles), the balance of e1-e4 (N3.soc: 240, 300 and 250 W, orbit by orbit), the bars of f1.
   Names here start with a4_. */
'use strict';
const a4_sky = (k) => (t) => skyBack(t, { key: k });

/* ------------------------------------------------------------------ S, A · one night */
function a4_title(t) { fly3(t, { night: 1, sat: { dy: 70 }, earth: { dy: 30 } }); }
function a4_titleTop(t) { title3(t, L2('Chapter 3 · Topic 4 · Summary', 'פרק 3 · נושא 4 · סיכום'), L2('The battery', 'הסוללה'), L2('How to live through 37,000 nights', 'איך עוברים 37,000 לילות'), cue('s1', 0) - 1.2); }
function a4_night(t) { fly3(t, { night: 1, sat: { dy: 130, scale: 0.84 }, earth: { dy: 70 } }); shade(0.6, 'top'); }
function a4_nightTop(t) {
  const c = cue('a1', 0), y = 150, X1 = HE ? [1092, 690, 268] : [210, 650, 1060]; [['240', L2('W', 'ואט'), C.a, S('a1') + 1.0], ['35', L2('minutes', 'דקות'), C.e, S('a1') + 2.9]].forEach(([v, u, col, t0], i) => rise(t, t0, () => num3(v, u, X1[i], y, col, 110))); rise(t, S('a1') + 2.9, () => say('×', HE ? 906 : (X1[0] + X1[1]) / 2 - 28, y, 66, C.text)); rise(t, c - 0.3, () => { say('=', HE ? 520 : (X1[1] + X1[2]) / 2 + 22, y, 66, C.text); num3('140', L2('Wh', 'ואט-שעה'), X1[2], y, C.c, 110); });
}
function a4_laptop(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#8d9ab3'; rrect(-74, -58, 148, 98, 8); ctx.fill(); ctx.fillStyle = '#0e1a38'; ctx.fillRect(-66, -50, 132, 82); bolt3(0, -8, 0.9, C.c); const g = ctx.createLinearGradient(0, 40, 0, 58); g.addColorStop(0, '#d5dceb'); g.addColorStop(1, '#7a879f'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-78, 42); ctx.lineTo(78, 42); ctx.lineTo(98, 58); ctx.lineTo(-98, 58); ctx.closePath(); ctx.fill(); ctx.restore(); }
function a4_why(t) {
  const c = [0, 1, 2].map((k) => cue('a2', k)), k = 0.47, yb = 520; [0, 1].forEach((i) => rise(t, c[0] - 0.2 + i * 0.35, () => a4_laptop(X(190 + i * 210), 220, 1.0))); rise(t, c[0] + 0.7, () => { const s = L2('two laptop batteries', 'שתי סוללות של מחשב נייד'); say(s, X(295), 330, fitText(s, 440, 36), C.text); num3('140', L2('Wh', 'ואט-שעה'), X(295), 412, C.c, 92); });
  const x1 = X(640), x2 = X(860); rise(t, c[0] + 1.3, () => { batt3(x1 - 60, yb - 140 * k, 120, 140 * k, 1, { col: C.c }); say('140', x1, yb + 38, 40, C.c); }); rise(t, c[1] - 0.35, () => { const p = io(t, c[1] - 0.3, 0.9); batt3(x2 - 60, yb - 800 * k, 120, 800 * k, p, { col: C.star, marks: [0.2, 0.4, 0.6, 0.8] }); say('800', x2, yb + 40, 56, C.star); });
  rise(t, c[2] - 0.25, () => { const x = X(1080); say(L2('almost', 'כמעט'), x, 210, 36, C.ink2); say('×6', x, 296, 130, C.text, 'center', { shadow: 24 }); }); const w = c[2] + 1.5; if (t > w) qm(X(1080), 440, 120, C.star, lin(t, w, 0.5));
}

/* ------------------------------------------------------------------ B · what a battery is */
function a4_cell(t) {
  const m = cue('b1', 0), io_ = cue('b1', 1), no = cue('b1', 2), ar = cue('b2', 0), ch = cue('b2', 1), y0 = 252, y1 = 530, L = [250, 430], R = [850, 1030], rev = io(t, ch - 0.4, 0.5), Tm = t < ch ? t : ch - 3.2 * (t - ch), T9 = ch - io_ - 2.2;
  rise(t, S('b1') + 0.05, () => grp(1 - lin(t, no - 0.2, 0.4), () => { const s = L2('a battery', 'סוללה'); head(s, 640, 100, 92, C.text); rise(t, m - 0.9, () => say(L2('stores energy in materials', 'אוגרת אנרגיה בחומרים'), 640, 176, 38, C.star)); }));
  rise(t, S('b1') + 0.05, () => { glass(250, y0, 780, y1 - y0, { a: 0.6, edge: 'rgba(205,218,240,.7)', lw: 3, r: 18 }); });
  rise(t, m - 0.4, () => { [[L, '#59657f', C.a], [R, '#7d5a2c', C.b]].forEach(([[a, b], c]) => { const g = ctx.createLinearGradient(a, 0, b, 0); g.addColorStop(0, mix(c, '#ffffff', 0.25)); g.addColorStop(1, mix(c, '#000000', 0.35)); ctx.save(); rrect(a + 8, y0 + 10, b - a - 16, y1 - y0 - 20, 12); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(10,16,34,.45)'; ctx.lineWidth = 4; for (let q = y0 + 44; q < y1 - 20; q += 34) { ctx.beginPath(); ctx.moveTo(a + 18, q); ctx.lineTo(b - 18, q); ctx.stroke(); } ctx.restore(); }); if (t < io_ + 0.6) grp(1 - lin(t, io_ - 0.1, 0.4), () => say(L2('two materials', 'שני חומרים'), 640, 410, 46, C.star)); });
  const q = prng(3), N = 14, ion = (x, y) => { ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 12 * K; ball3(x, y, 13, '#ffffff', C.c, '#14614a'); ctx.restore(); text('+', x, y + 1, NAVY, F.SN(20), 'center'); };
  rise(t, m + 0.4, () => { for (let i = 0; i < N; i++) { const yy = y0 + 28 + (i + 0.5) * (y1 - y0 - 56) / N + 4 * q(), of = q(), xs = L[0] + 40 + 100 * q(), xe = R[0] + 40 + 100 * q(); const v = clamp((Tm - io_ + 0.3 - T9 * i / N * 1.0) / 2.2), u = v * v * (3 - 2 * v); ion(mixN(xs, xe, u), yy + 0 * of); } });
  rise(t, io_ - 0.15, () => { if (t < no) lab3(L2('ions pass', 'יונים עוברים'), 640, 566, C.c, 'center', 34); else lab3(L2('ions pass, electrons cannot', 'יונים עוברים, אלקטרונים לא'), 640, 566, C.text, 'center', 34); });
  // the electrons: they try the middle, are stopped, and take the wire
  const el = (x, y) => { ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 14 * K; ball3(x, y, 11, '#ffffff', C.a, '#123a63'); ctx.restore(); }; if (t > io_ + 0.9 && t < ar) for (let i = 0; i < 4; i++) { const z = ((t - no) * 0.9 + i * 0.25) % 1, u = z < 0 ? z + 1 : z, x = 420 + 62 * Math.sin(Math.PI * u), y = y0 + 62 + i * 56; el(x, y); if (t > no - 0.3 && Math.abs(u - 0.5) < 0.16) crossMark(x + 34, y, 1.3, C.d); }
  rise(t, no - 0.2, () => { if (t < ar + 0.5) grp(1 - lin(t, ar, 0.4), () => line(500, y0 + 14, 500, y1 - 14, C.d, 4, [10, 8])); });
  const wire = [[340, y0 + 8], [340, 120], [640, 120], [940, 120], [940, y0 + 8]]; rise(t, no + 0.4, () => { flow3(t < ch ? wire : wire.slice().reverse(), t, C.a, { on: lin(t, ar - 0.3, 0.4), v: 150, w: 8, r: 8 }); }); rise(t, ar - 0.5, () => { grp(1 - rev, () => bulb3(640, 118, 0.86, lin(t, ar + 0.3, 0.5))); if (rev > 0) grp(rev, () => { panel3(570, 66, 140, 104, 4, 3, {}); }); });
  rise(t, ar - 0.1, () => { const s = t < ch - 0.2 ? L2('electrons go around, and do the work', 'האלקטרונים עוברים מסביב ועושים עבודה') : L2('charging pushes everything back', 'טעינה דוחפת הכול חזרה'); say(s, 640, 214, fitText(s, 540, 32), t < ch - 0.2 ? C.a : C.star, 'center', { shadow: 24 }); });
}

/* ------------------------------------------------------------------ C · cycles and depth */
function a4_phone(x, y, s, lv, pct) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,2,10,.8)'; ctx.shadowBlur = 24 * K; rrect(-72, -138, 144, 276, 22); ctx.fillStyle = '#aab6ca'; ctx.fill(); ctx.shadowBlur = 0; rrect(-65, -131, 130, 262, 17); ctx.fillStyle = '#0a1430'; ctx.fill(); rrect(-20, -124, 40, 10, 5); ctx.fillStyle = '#28324c'; ctx.fill(); batt3(-34, -72, 68, 116, lv, { col: lv < 0.25 ? C.d : C.c }); if (pct) say(pct, 0, 88, 34, C.text, 'center', { shadow: 0 }); ctx.restore(); }
function a4_wear(t) {
  const w = cue('c1', 0), q = (t - S('c1')) * 1.1, saw = q % 1, lv = saw < 0.5 ? 1 - 1.6 * saw : 0.2 + 1.6 * (saw - 0.5), h = 100 - 14 * lin(t, w - 0.2, 2.8); rise(t, S('c1') + 0.02, () => { a4_phone(X(400), 316, 1.85, lv * h / 100); });
  const x = X(820); rise(t, w - 0.2, () => { say(L2('what is left of it', 'מה שנשאר ממנה'), x, 236, 38, C.ink2); say(Math.round(h) + '%', x, 336, 130, h < 92 ? C.d : C.c, 'center', { shadow: 24 }); });
}
function a4_count(t) {
  const c = [cue('c2', 0), cue('c2', 1)], k = 880 / 37000, D = [[L2('a phone', 'טלפון'), 3000, '3,000', C.a, S('c2') + 0.05, c[0]], [L2('our satellite', 'הלוויין שלנו'), 37000, '37,000', C.d, c[1] - 1.6, c[1]]]; rise(t, S('c2') + 0.05, () => say(L2('cycles in seven years', 'מחזורים בשבע שנים'), 640, 78, 42, C.ink2));
  D.forEach(([n, v, s, col, t0, tc], i) => rise(t, t0, () => { const y = 226 + i * 226; if (i === 0) a4_phone(X(130), y, 0.62, 0.7); else { ctx.save(); const g = ctx.createLinearGradient(X(130) - 26, 0, X(130) + 26, 0); g.addColorStop(0, '#f0b65a'); g.addColorStop(1, '#8a5518'); [-1, 1].forEach((q) => panel3(X(130) + (q > 0 ? 28 : -82), y - 26, 54, 52, 2, 3, { lw: 2 })); ctx.fillStyle = g; rrect(X(130) - 22, y - 36, 44, 72, 6); ctx.fill(); ctx.restore(); } say(n, X(250), y - 58, 40, C.text, AL('left')); const w = Math.max(6, v * k * io(t, tc - 0.4, i ? 1.0 : 0.6)); if (t > tc - 0.4) { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16 * K; rrect(RX(250, w), y - 22, w, 58, 10); ctx.fill(); ctx.restore(); } rise(t, tc - 0.15, () => { if (i === 0) num3('3,000', L2('at most', 'לכל היותר'), X(530), y + 8, col, 72); else say(s, X(690), y + 98, 104, col, 'center', { shadow: 24 }); }); }));
}
const A4P = plot3({ x0: 476, y0: 130, x1: 862, y1: 500, xmin: 0, xmax: 0.9, ymin: 700, ymax: 260000, ylog: true });
function a4_dod(t) {
  const d0 = cue('c3', 0), ea = cue('c3', 1), c80 = cue('c4', 0), yr = cue('c4', 1), mo = cue('c4', 2), c50 = cue('c5', 0), c20 = cue('c5', 1), w = 1064;
  let d = 0.45; d = mixN(d, 0.8, io(t, c80 - 0.5, 0.8)); d = mixN(d, 0.5, io(t, c50 - 0.5, 0.8)); d = mixN(d, 0.2, io(t, c20 - 0.7, 0.9)); const z = t < d0 ? Math.min(1, lin(t, S('c3') + 0.6, d0 - S('c3') - 0.6)) : 0.5 - 0.5 * Math.cos((t - d0) * 2.6 + Math.PI), lv = 1 - d * z, mv = io(t, S('c4') - 0.3, 0.7), bx = mixN(560, 130, mv), bw = 160, y0 = mixN(168, 130, mv), h = 370;
  rise(t, S('c3') + 0.05, () => { batt3(bx, y0, bw, h, lv, { col: C.c }); ctx.save(); ctx.fillStyle = rgba(C.d, 0.20); ctx.fillRect(bx + 6, y0 + 6, bw - 12, h * d - 6); ctx.restore(); const xx = bx + bw + 26; rise(t, d0 - 0.2, () => { glowArrow(xx, y0 + h * d * 0.5, xx, y0 + 2, C.d, 5); glowArrow(xx, y0 + h * d * 0.5, xx, y0 + h * d - 2, C.d, 5); say(Math.round(d * 100) + '%', xx + 22, y0 + h * d / 2, 50, C.d, 'left'); }); });
  const k3 = 1 - lin(t, S('c4') - 0.2, 0.3); grp(k3, () => { rise(t, d0 - 0.15, () => { const s = L2('depth of discharge', 'עומק הפריקה'); head(s, 640, 80, 84, C.d); }); rise(t, ea - 1.9, () => { say(L2('the part we empty', 'החלק שמרוקנים'), 1040, 300, 40, C.text); rise(t, ea - 0.9, () => say(L2('each time', 'בכל פעם'), 1040, 356, 44, C.star)); }); });
  if (t > S('c4') - 0.1) { rise(t, S('c4'), () => { A4P.frame(L2('depth of discharge', 'עומק הפריקה'), L2('cycles', 'מחזורים')); [0.2, 0.5, 0.8].forEach((v) => A4P.tick(v, Math.round(v * 100) + '%', 'x')); [[1000, '1,000'], [10000, '10,000'], [100000, '100,000']].forEach(([v, s]) => { lab3(s, v === 1000 ? A4P.x0 + 10 : A4P.x1, A4P.Y(v) - 17, C.ink2, v === 1000 ? 'left' : 'right', 26); line(A4P.x0, A4P.Y(v), A4P.x1, A4P.Y(v), 'rgba(200,214,240,.16)', 2); }); A4P.path(A4P.fn(N3.cycles, 0.145, 0.88), C.c, 6, io(t, S('c4') + 0.1, 0.8)); });
    if (t > S('c4') + 0.9) { const X0 = A4P.X(d), Y0 = A4P.Y(N3.cycles(d)); line(X0, A4P.y1, X0, Y0, C.star, 3, [8, 7]); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 22 * K; dot(X0, Y0, 14, C.star); ctx.restore(); }
    const W = (a, e) => Math.min(lin(t, a, 0.3), 1 - lin(t, e - 0.3, 0.3)); let k = W(c80 + 1.2, S('c5')); if (k > 0) grp(k, () => { num3('1,500', L2('cycles', 'מחזורים'), w, 180, C.star, 76); rise(t, yr - 1.0, () => { a4_phone(w - 140, 316, 0.40, 0.6); say(L2('4 years', '4 שנים'), w + 30, 316, 46, C.c); }); rise(t, mo - 1.4, () => { dev3('cam', w - 140, 452, 1.0, C.d); say(L2('3.5 months', '3.5 חודשים'), w + 38, 452, fitText(L2('3.5 months', '3.5 חודשים'), 250, 46), C.d); }); });
    k = W(c50 + 0.2, c20 - 0.5); if (k > 0) grp(k, () => { num3('10', L2('months', 'חודשים'), w, 300, C.d, 110); }); k = lin(t, c20 - 0.2, 0.3); if (k > 0) grp(k, () => { checkMark(w, 190, 5, C.c); rise(t, c20 + 1.0, () => { say('37,000', w, 312, 92, C.c, 'center', { shadow: 24 }); say(L2('cycles: seven years', 'מחזורים: שבע שנים'), w, 392, fitText(L2('cycles: seven years', 'מחזורים: שבע שנים'), 380, 38), C.text); }); }); }
}

/* ------------------------------------------------------------------ D · its size */
function a4_size(t) {
  const n = cue('d1', 0), g = cue('d1', 1), fi = cue('d2', 0), e8 = cue('d2', 1), kg = cue('d2', 2), m = io(t, S('d2') - 0.1, 0.7), bx = X(290);
  if (m < 1) grp(1 - m, () => { const dir = SX(1), y = 300, x0 = bx + dir * 105, x1 = X(930) - dir * 90; rise(t, S('d1') + 0.05, () => { batt3(bx - 90, 150, 180, 300, 0.8, { col: C.c }); [['comp', 150], ['att', 300], ['rx', 450]].forEach(([d, yy]) => { }); glass(X(1010) - 120, 200, 240, 200, { a: 0.75, edge: C.a, lw: 2.5 }); dev3('comp', X(1010) - 50, 262, 1.2, C.a); dev3('att', X(1010) + 50, 262, 1.2, C.a); dev3('heat', X(1010) - 50, 344, 1.2, C.a); dev3('rx', X(1010) + 50, 344, 1.2, C.a); });
      rise(t, S('d1') + 0.7, () => flow3([[x0, y], [X(890), y]], t, C.c, { v: 160, w: 12, r: 9 })); rise(t, n - 0.2, () => { num3('140', L2('Wh', 'ואט-שעה'), X(1010), 470, C.a, 88); }); rise(t, n + 1.6, () => { flow3([[X(590), y], [X(590), y + 120]], t, HEAT, { v: 90, w: 7 }); dev3('heat', X(590), y + 160, 1.3, HEAT); say(L2('a tenth is lost', 'עשירית אובדת'), X(590), y + 226, 36, HEAT); }); rise(t, g - 0.25, () => num3('156', L2('Wh', 'ואט-שעה'), bx, 530, C.c, HE ? 86 : 104)); });
  if (m > 0) grp(m, () => { const x = X(400), h = 78, w = 320, yy = 520; for (let i = 0; i < 5; i++) rise(t, i ? fi + 0.5 + i * 0.35 : S('d2') + 0.05, () => { const y = yy - (i + 1) * (h + 6); ctx.save(); rrect(x - w / 2, y, w, h, 12); const c = i ? C.star : C.c, gr = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, mix(c, '#000000', 0.3)); gr.addColorStop(0.4, mix(c, '#ffffff', 0.15)); gr.addColorStop(1, mix(c, '#000000', 0.4)); ctx.globalAlpha *= i ? 0.55 : 1; ctx.fillStyle = gr; ctx.fill(); ctx.restore(); if (!i) say('156', x, y + h / 2, 50, NAVY, 'center', { shadow: 0 }); }); rise(t, S('d2') + 0.1, () => { ctx.save(); rrect(x - w / 2 - 14, yy - 5 * (h + 6) - 12, w + 28, 5 * (h + 6) + 20, 20); ctx.strokeStyle = '#c9d3e4'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#aab6ca'; rrect(x - 60, yy - 5 * (h + 6) - 32, 120, 20, 6); ctx.fill(); ctx.restore(); });
    const wx = X(900); rise(t, fi - 0.2, () => { const s = L2('only a fifth of the battery', 'רק חמישית מהסוללה'); say(s, wx, 150, fitText(s, 560, 44), C.c); }); rise(t, e8 - 0.25, () => num3('800', L2('Wh', 'ואט-שעה'), wx, 292, C.star, 150)); rise(t, kg - 1.2, () => say(L2('lithium-ion', 'ליתיום-יון'), wx, 404, 40, C.ink2)); rise(t, kg - 0.2, () => num3('6', L2('kg', 'ק״ג'), wx, 494, C.text, 104)); });
}
function a4_nih2(t) {
  const n = cue('d3', 0), tw = cue('d3', 1), tilt = 0.17 * io(t, tw - 0.7, 1.2), cx = 640, cy = 210, L = 330, q = HE ? -1 : 1; rise(t, S('d3') + 0.05, () => { const s = L2('the same job for our satellite', 'אותה עבודה בלוויין שלנו'); say(s, 640, 74, 40, C.ink2); });
  const P = (s) => [cx + s * L * Math.cos(tilt), cy + s * q * L * Math.sin(tilt)]; rise(t, S('d3') + 0.1, () => { ctx.save(); ctx.strokeStyle = '#aab6ca'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, 556); ctx.moveTo(cx - 90, 560); ctx.lineTo(cx + 90, 560); ctx.stroke(); const a = P(-1), b = P(1); ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); dot(cx, cy, 15, '#e6ecf6'); ctx.restore(); });
  [-1, 1].forEach((s) => { const p = P(s), heavy = s === q, py = p[1] + 190; rise(t, heavy ? n - 0.3 : S('d3') + 0.2, () => { line(p[0], p[1], p[0] - 110, py, '#8d9ab3', 4); line(p[0], p[1], p[0] + 110, py, '#8d9ab3', 4); ctx.save(); ctx.fillStyle = '#5b6883'; rrect(p[0] - 130, py, 260, 16, 8); ctx.fill(); ctx.restore(); if (heavy) [-1, 0, 1].forEach((k) => { ctx.save(); const x = p[0] + k * 74, g = ctx.createLinearGradient(x - 32, 0, x + 32, 0); g.addColorStop(0, '#eef2fa'); g.addColorStop(0.5, '#a9b5ca'); g.addColorStop(1, '#4e5a73'); ctx.fillStyle = g; rrect(x - 32, py - 122, 64, 122, 32); ctx.fill(); ctx.strokeStyle = 'rgba(20,30,54,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 32, py - 62); ctx.lineTo(x + 32, py - 62); ctx.stroke(); ctx.restore(); }); else batt3(p[0] - 80, py - 64, 160, 64, 0.8, { lie: 1, col: C.c }); say(heavy ? L2('nickel-hydrogen', 'ניקל-מימן') : L2('lithium-ion', 'ליתיום-יון'), p[0], py + 52, 36, C.text); if (t > (heavy ? tw - 0.3 : S('d3') + 0.5)) num3(heavy ? '13' : '6', L2('kg', 'ק״ג'), p[0], py + 112, heavy ? C.d : C.c, 72); }); });
}

/* ------------------------------------------------------------------ E · the balance of every orbit */
const a4_plot = (hrs) => plot3({ x0: 130, y0: 130, x1: 850, y1: 500, xmin: 0, xmax: hrs, ymin: 0, ymax: 1.04 }), A4H = 98.6 / 60;
function a4_soc(t) {
  const gv = cue('e1', 0), tk = cue('e1', 1), eb = cue('e1', 2), c60 = cue('e2', 0), low = cue('e2', 1), dk = cue('e2', 2), c10 = cue('e3', 0), d3 = cue('e3', 1), sc = cue('e4', 0), ev = cue('e4', 1), w = 1062;
  const mode = t < S('e2') ? 0 : t < S('e3') ? 1 : t < S('e4') ? 2 : 3, hrs = mode === 0 ? 3 * A4H : mode === 1 ? 14 : mode === 2 ? 80 : 8 * A4H, P = a4_plot(hrs), M = N3.soc(mode === 1 ? 300 : mode === 2 ? 250 : 240, mode === 0 ? 3 : mode === 1 ? 12 : mode === 2 ? 70 : 8), ts = [S('e1'), S('e2'), S('e3'), S('e4')][mode], pts = M.pts.map(([o, v]) => [o * A4H, v]), len = pts[pts.length - 1][0];
  const p = mode === 0 ? seg3(t, S('e1') + 0.8, S('e1') + 5.4) : mode === 1 ? seg3(t, c60 + 0.2, dk) : mode === 2 ? seg3(t, S('e3') + 0.5, d3) : seg3(t, S('e4') + 0.3, S('e4') + 2.6), H1 = len * p;
  grp(lin(t, ts, 0.35), () => { const n = Math.ceil(hrs / A4H); if (mode !== 2) for (let i = 0; i < n; i++) { const a = P.X((i + M.us) * A4H), b = P.X(Math.min(hrs, (i + 1) * A4H)); if ((i + M.us) * A4H < hrs) { ctx.fillStyle = rgba(C.e, 0.20); ctx.fillRect(a, P.y0, b - a, P.y1 - P.y0); } }
    P.frame(mode === 2 ? L2('days', 'ימים') : L2('hours', 'שעות'), L2('charge in the battery', 'הטעינה בסוללה')); (mode === 2 ? [24, 48, 72] : mode === 1 ? [3, 6, 9, 12] : mode === 0 ? [1, 2, 3, 4] : [3, 6, 9, 12]).forEach((v) => P.tick(v, String(mode === 2 ? v / 24 : v), 'x')); [0, 0.5, 1].forEach((v) => P.tick(v, Math.round(v * 100) + '%', 'y'));
    const col = mode === 0 || mode === 3 ? C.c : C.d, vis = pts.filter((q) => q[0] <= H1); if (vis.length > 1) P.path(vis, col, mode === 2 ? 3.5 : 6); const lst = vis[vis.length - 1] || pts[0]; if (p > 0 && p < 1 || mode === 1 || mode === 2) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 18 * K; dot(P.X(lst[0]), P.Y(lst[1]), 11, col); ctx.restore(); }
    if (mode === 1 && t > low - 0.4) { const Q = []; for (let i = 0; i < 9; i++) { const k = pts.find((q) => q[0] >= (i + M.us) * A4H - 1e-6); if (k && k[0] <= H1) Q.push(k); } grp(lin(t, low - 0.4, 0.4), () => { P.path(Q, '#ffffff', 3, 1, { dash: [9, 8] }); Q.forEach((k) => dot(P.X(k[0]), P.Y(k[1]), 7, '#ffffff')); }); }
    if (mode === 3) for (let i = 0; i < 8; i++) { const h = (i + M.us) * A4H; if (h <= H1) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = (12 + 18 * bump3(t, ev - 0.2 + i * 0.12, 0.7)) * K; dot(P.X(h), P.Y(1), 10 + 6 * bump3(t, ev - 0.2 + i * 0.12, 0.7), C.star); ctx.restore(); } }
    if (mode === 0) { const a = P.X(M.us * A4H), b = P.X(A4H), c = P.X((1 + M.us) * A4H), lo = Math.min(...pts.map((q) => q[1])); rise(t, tk - 0.2, () => { glowArrow((a + b) / 2 + 20, P.Y(1) - 4, (a + b) / 2 + 20, P.Y(lo) - 2, C.e, 6); lab3(L2('the shadow takes', 'הצל לוקח'), (a + b) / 2 + 6, P.Y(lo) + 92, C.e, 'center', 30); }); rise(t, gv - 0.2, () => { glowArrow((b + c) / 2, P.Y(lo), (b + c) / 2, P.Y(1) + 4, C.star, 6); lab3(L2('the panels give back', 'הלוחות מחזירים'), (b + c) / 2 + 16, P.Y(lo) + 40, C.star, 'center', 30); }); } });
  grp(lin(t, ts, 0.35), () => { if (mode === 0) { rise(t, S('e1') + 0.3, () => { say(L2('a good battery', 'סוללה טובה'), w, 200, 40, C.ink2); say(L2('is not enough', 'לא מספיקה'), w, 252, 40, C.ink2); }); rise(t, eb - 0.4, () => { const s = L2('energy balance', 'מאזן האנרגיה'); head(s, w, 370, fit(s, 356, 100), C.star); }); }
    if (mode === 1) { const off = t > dk - 0.15; rise(t, c60 - 0.2, () => num3('+60', L2('W', 'ואט'), w, 180, C.d, 104)); if (!off) rise(t, low - 0.2, () => { say(L2('every night starts', 'כל לילה מתחיל'), w, 320, fitText(L2('every night starts', 'כל לילה מתחיל'), 356, 40), C.text); say(L2('a little lower', 'קצת נמוך יותר'), w, 374, 44, C.star); }); else rise(t, dk - 0.15, () => { bulb3(w, 330, 0.9, 0); const s = L2('dark after half a day', 'כבה אחרי חצי יממה'); say(s, w, 480, fitText(s, 356, 44), C.d); }); }
    if (mode === 2) { rise(t, c10 - 0.35, () => num3('+10', L2('W', 'ואט'), w, 210, C.d, 104)); rise(t, d3 - 0.25, () => { num3('3', L2('days', 'ימים'), w, 370, C.d, 120); }); }
    if (mode === 3) { rise(t, sc - 0.25, () => { const s = L2('state of charge', 'מצב הטעינה'); head(s, w, 180, fit(s, 356, 96), C.star); say(L2('at the end of the day side', 'בסוף כל קטע אור'), w, 262, fitText(L2('at the end of the day side', 'בסוף כל קטע אור'), 356, 34), C.text); }); rise(t, ev - 1.0, () => { say('100%', w, 392, 110, C.c, 'center', { shadow: 24 }); }); rise(t, ev + 0.6, () => say(L2('all is well', 'הכול בסדר'), w, 484, 42, C.c)); } });
}

/* ------------------------------------------------------------------ F · the same satellite far away */
function a4_geo(t) {
  const ge = cue('f1', 0), dbl = cue('f1', 1), n13 = cue('f2', 0), e8 = cue('f2', 1), hf = cue('f2', 2), xa = X(600), xb = X(1010), lab = X(80), A = AL('left'), Y = [180, 284, 406, 512]; [[xa, L2('our orbit', 'המסלול שלנו'), C.b, S('f1') + 0.1], [xb, L2('geostationary', 'גאוסטציונרי'), C.a, ge - 0.4]].forEach(([x, n, col, t0]) => rise(t, t0, () => { glass(x - 180, 40, 360, 540, { a: 0.55, edge: rgba(col, 0.7), lw: 2 }); say(n, x, 86, fitText(n, 330, 42), col); }));
  const row = (i, n, t0) => rise(t, t0, () => say(n, lab, Y[i], fitText(n, 330, 36), C.ink2, A)); row(0, L2('one shadow', 'צל אחד'), dbl - 1.0); rise(t, dbl - 0.8, () => { bar3(0, 0, 0, 0, C.e); [[xa, 35], [xb, 70]].forEach(([x, m], i) => { const p = io(t, dbl - 0.7 + i * 0.4, 0.6), ww = m * 4 * p; ctx.save(); ctx.fillStyle = C.e; ctx.shadowColor = C.e; ctx.shadowBlur = 14 * K; rrect(x - 140, Y[0] - 38, Math.max(4, ww), 22, 6); ctx.fill(); ctx.restore(); num3(String(m), L2('min', 'דקות'), x, Y[0] + 16, C.e, 54); }); });
  row(1, L2('how many', 'כמה צללים'), n13 - 1.4); rise(t, n13 - 1.4, () => { say('37,000', xa, Y[1], 56, C.text); lab3(L2('in 7 years', 'ב-7 שנים'), xa, Y[1] + 44, C.ink2, 'center', 26); }); rise(t, n13 - 0.2, () => { say('1,350', xb, Y[1], 64, C.star); lab3(L2('in 15 years', 'ב-15 שנים'), xb, Y[1] + 44, C.ink2, 'center', 26); }); row(2, L2('we may empty', 'מותר לרוקן'), e8 - 0.9); rise(t, e8 - 0.9, () => say('20%', xa, Y[2], 60, C.text)); rise(t, e8 - 0.2, () => say('80%', xb, Y[2], 72, C.star));
  row(3, L2('the battery', 'הסוללה'), S('f1') + 0.4); rise(t, S('f1') + 0.4, () => batt3(xa - 110, Y[3] - 40, 200, 80, 0.85, { lie: 1, col: C.c })); const q = dbl + 2.4; if (t > q && t < hf - 0.3) grp(1 - lin(t, hf - 0.6, 0.3), () => qm(xb, Y[3], 96, C.star, lin(t, q, 0.5))); rise(t, hf - 0.25, () => { batt3(xb - 60, Y[3] - 40, 100, 80, 0.85, { lie: 1, col: C.c }); say('1/2', xb + 116, Y[3], 50, C.c); });
}
const A4D = {};
function a4_dots(key, n, cols, x, y, p, col) {      // n shadows, one dot each; drawn once and shown up to fraction p
  const g = 2.2, k = key + HE; if (!A4D[k] || A4D[k].K !== K) { const cv = document.createElement('canvas'), rows = Math.ceil(n / cols); cv.width = Math.ceil(cols * g * K); cv.height = Math.ceil(rows * g * K); const c = cv.getContext('2d'); c.scale(K, K); c.fillStyle = col; for (let i = 0; i < n; i++) c.fillRect((i % cols) * g, Math.floor(i / cols) * g, 1.4, 1.4); A4D[k] = { cv: cv, K: K, w: cols * g, h: rows * g }; }
  const D = A4D[k], h = D.h * clamp(p); if (h > 1) ctx.drawImage(D.cv, 0, 0, D.cv.width, D.cv.height * clamp(p), x, y, D.w, h); return D;
}
function a4_many(t) {
  const c = cue('f3', 0), x1 = X(330), x2 = X(890), s1 = L2('not only how long', 'לא רק כמה ארוך'), s2 = L2('how many', 'כמה לילות'); rise(t, S('f3') + 0.05, () => say(s1, 640, 74, 40, C.ink2)); rise(t, c - 0.3, () => head(s2, 640, 146, 110, C.star));
  const w1 = 45 * 2.2, w2 = 270 * 2.2; a4_dots('geo', 1350, 45, x1 - w1 / 2, 330, io(t, S('f3') + 0.4, 0.8), C.star); a4_dots('leo', 37000, 270, x2 - w2 / 2, 216, io(t, S('f3') + 0.7, 1.8), C.e); rise(t, S('f3') + 0.6, () => { say('1,350', x1, 450, 60, C.star); }); rise(t, S('f3') + 1.0, () => { say('37,000', x2, 562, 60, C.e); });
}

/* ------------------------------------------------------------------ G · to remember */
const A4T = [
  { id: 'g1', col: C.d, s: () => [L2('Smaller depth of discharge, more cycles', 'עומק פריקה קטן, יותר מחזורים'), L2('20% gives 37,000', '20% נותנים 37,000')], pic: (x, y) => { batt3(x - 62, y - 44, 46, 88, 0.2, { col: C.d }); batt3(x + 10, y - 44, 46, 88, 0.8, { col: C.c }); } },
  { id: 'g2', col: C.star, s: () => [L2('Size = one shadow ÷ the part we may empty', 'גודל = צל אחד חלקי מה שמותר לרוקן'), L2('Our satellite: 800 watt-hours', 'הלוויין שלנו: 800 ואט-שעה')], pic: (x, y) => { batt3(x - 60, y - 34, 116, 68, 1, { lie: 1, col: C.star }); [0.2, 0.4, 0.6, 0.8].forEach((q) => line(x - 60 + 116 * q, y - 30, x - 60 + 116 * q, y + 30, NAVY, 3)); } },
  { id: 'g3', col: C.c, s: () => [L2('Every orbit, the panels return', 'בכל הקפה הלוחות מחזירים'), L2('everything the shadow took', 'את כל מה שהצל לקח')], pic: (x, y) => { arcArrow(x, y, 42, 42, -2.7, -0.4, C.star, 6, 1); arcArrow(x, y, 42, 42, 0.45, 2.75, C.e, 6, 1); bolt3(x, y, 0.7, C.c); } }
];
function a4_take(t) { take3(t, A4T.map((r) => Object.assign({}, r, { s: r.s() }))); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, sky = a4_sky(3), sk2 = a4_sky(5);
    scene(t, 0, q('a1'), a4_title, a4_titleTop, { first: 1 });
    scene(t, q('a1'), q('a2'), a4_night, a4_nightTop, D);
    scene(t, q('a2'), q('b1'), sky, a4_why, D);
    scene(t, q('b1'), q('c1'), sk2, a4_cell, D);
    scene(t, q('c1'), q('c2'), sky, a4_wear, D);
    scene(t, q('c2'), q('c3'), sky, a4_count, D);
    scene(t, q('c3'), q('d1'), sk2, a4_dod, D);
    scene(t, q('d1'), q('d3'), sky, a4_size, D);
    scene(t, q('d3'), q('e1'), sky, a4_nih2, D);
    scene(t, q('e1'), q('f1'), sk2, a4_soc, D);
    scene(t, q('f1'), q('f3'), sky, a4_geo, D);
    scene(t, q('f3'), q('g1'), sky, a4_many, D);
    scene(t, q('g1'), q('h1'), a4_sky(4), a4_take, D);
    scene(t, q('h1'), DUR + 5, a4_sky(4), (z) => close3(z, 'h1'), D);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
