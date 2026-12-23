/* Space engineering, chapter 3, topic 3 summary video ("the solar panels"): the scenes, on hq.js, space3d.js and hn03_kit.js. Rows and cue
   words: hn03_t3_script.py. Computed or true to scale: the rays that a tilted panel catches and the cosine curve (b), the belts as shells of
   a dipole field (d1), the loss of 1.5% a year (d2-d4), the bars of the chain 1,361 -> 260 W (e2-e3), the areas of the panels in e4-e5 and
   f1-f2 (2, 3.9, 4.6 and 54 m2). The three ways of c2-c4 are averages over one orbit. Names here start with a3_. */
'use strict';
const a3_sky = (k) => (t) => skyBack(t, { key: k });
const a3_wing = (t) => 12 * Math.sin(t * 0.25);

/* ------------------------------------------------------------------ S, A · thirty percent, in the laboratory */
function a3_title(t) { craft3(t, { cam: [-5.2, 2.6, 6.2], look: [0, 0, 0], fov: 34, wing: 20 + t }); }
function a3_titleTop(t) { title3(t, L2('Chapter 3 · Topic 3 · Summary', 'פרק 3 · נושא 3 · סיכום'), L2('The solar panels', 'הלוחות הסולריים'), L2('How many square meters?', 'כמה מטרים רבועים?'), cue('s1', 0) - 0.6); }
function a3_lab(t) {
  const c0 = cue('a1', 0), c1 = cue('a1', 1), x = X(400), on = io(t, S('a1') + 0.5, 0.6), w = X(920);
  rise(t, S('a1') + 0.05, () => { ctx.save(); if (on > 0) { const g = ctx.createLinearGradient(0, 150, 0, 420); g.addColorStop(0, rgba(C.star, 0.75 * on)); g.addColorStop(1, rgba(C.star, 0.10 * on)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 46, 152); ctx.lineTo(x + 46, 152); ctx.lineTo(x + 160, 424); ctx.lineTo(x - 160, 424); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#5b6883'; ctx.fillRect(x - 6, 40, 12, 60); const g2 = ctx.createLinearGradient(x - 60, 0, x + 60, 0); g2.addColorStop(0, '#d8deea'); g2.addColorStop(1, '#5a6681'); ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(x - 30, 92); ctx.lineTo(x + 30, 92); ctx.lineTo(x + 58, 154); ctx.lineTo(x - 58, 154); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.save(); ctx.fillStyle = '#1b2338'; rrect(x - 210, 470, 420, 22, 8); ctx.fill(); ctx.fillStyle = '#39435c'; ctx.fillRect(x - 170, 492, 18, 74); ctx.fillRect(x + 152, 492, 18, 74); ctx.restore(); cell3(x - 120, 420, 240, 52, { sheen: 0.4 + 0.5 * on, n: 4 }); });
  rise(t, c0 - 0.2, () => { say('30%', w, 250, 190, C.c, 'center', { shadow: 30 }); say(L2('of the light', 'מהאור'), w, 372, 42, C.text); }); rise(t, c1 - 0.15, () => pill3(L2('in the laboratory', 'במעבדה'), w, 474, C.a, { size: 40 }));
}
function a3_three(t) { craft3(t, { cam: [-4.2, 2.2, 8.2], fov: 36, dy: -130, wing: a3_wing(t), scale: 0.95 }); shade(0.55, 'bottom'); }
function a3_threeTop(t) {
  const N = [[C.star, L2('the angle', 'הזווית')], [HEAT, L2('the heat', 'החום')], [C.e, L2('the years', 'השנים')]];
  N.forEach(([col, n], i) => { const x = X(270 + i * 370), t0 = cue('a2', i) - 0.25; tile3(t, t0, x - 165, 372, 330, 200, col, () => { const y = 442; if (i === 0) { for (let k = -1; k <= 1; k++) glowLine(x - 90, y + k * 24, x - 10, y + k * 24, C.star, 4); ctx.save(); ctx.translate(x + 26, y); ctx.rotate(0.6); ctx.fillStyle = '#3f6fd8'; ctx.fillRect(-7, -56, 14, 112); ctx.strokeStyle = '#c3ccdc'; ctx.lineWidth = 2.5; ctx.strokeRect(-7, -56, 14, 112); ctx.restore(); } if (i === 1) dev3('heat', x, y, 1.7, HEAT); if (i === 2) { clockFace(x, y, 54, 0, { second: false, col: C.e, wedge: [0, 60 * ((t * 0.3) % 1)] }); } say(n, x, 540, 40, col, 'center', { shadow: 0 }); }); });
}

/* ------------------------------------------------------------------ B · the angle */
const A3P = plot3({ x0: 770, y0: 150, x1: 1200, y1: 450, xmin: 0, xmax: 90, ymin: 0, ymax: 1 });
function a3_cos(t) {
  const f = cue('b1', 0), tl = cue('b1', 1), cs = cue('b1', 2), k = [0, 1, 2].map((i) => cue('b2', i)), lg = cue('b3', 0);
  let a = 0; a = mixN(a, 38, io(t, tl - 0.4, 1.6)); a = mixN(a, 10, io(t, S('b2') - 0.5, 0.9)); a = mixN(a, 22.5, io(t, k[1] - 0.6, 0.9)); a = mixN(a, 60, io(t, k[2] - 0.7, 1.1)); a = mixN(a, 6, io(t, S('b3') - 0.1, 0.9)); a = mixN(a, 82, io(t, lg - 0.4, 1.8));
  const cx = 420, cy = 326, L = 178, q = a * D2R, hh = L * Math.cos(q), on = io(t, S('b1') + 0.4, 0.9); sunGlow(34, cy, 26, 1);
  for (let i = 0; i < 17; i++) { const y = cy - 200 + i * 25, in_ = Math.abs(y - cy) < hh, xe = in_ ? cx - Math.tan(q) * (y - cy) * -1 - 8 : 690, p = on; ctx.save(); ctx.globalAlpha *= in_ ? 0.95 : 0.35; const x1 = 96 + (xe - 96) * p; line(96, y, x1, y, in_ ? C.star : '#b9a676', in_ ? 4 : 2.5, [18, 12], -t * 110); ctx.restore(); if (in_ && p >= 1) dot(xe + 3, y, 5, C.star); }
  rise(t, S('b1') + 0.05, () => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(-q); const g = ctx.createLinearGradient(-8, 0, 8, 0); g.addColorStop(0, '#4c83ee'); g.addColorStop(1, '#18305f'); ctx.shadowColor = 'rgba(0,2,10,.8)'; ctx.shadowBlur = 16 * K; ctx.fillStyle = g; ctx.fillRect(-9, -L, 18, 2 * L); ctx.shadowBlur = 0; ctx.strokeStyle = '#c3ccdc'; ctx.lineWidth = 2.5; ctx.strokeRect(-9, -L, 18, 2 * L); ctx.restore(); });
  if (a > 3) { ctx.save(); ctx.globalAlpha *= lin(a, 3, 5); line(cx, cy, cx - 130 * Math.cos(q), cy + 130 * Math.sin(q), C.a, 4, [9, 7]); line(cx, cy, cx - 130, cy, 'rgba(230,238,250,.7)', 3, [9, 7]); ctx.strokeStyle = C.a; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, 86, Math.PI - q, Math.PI); ctx.stroke(); ctx.restore(); }
  rise(t, tl + 0.3, () => { if (a > 2) lab3((a === 22.5 ? '22.5' : a > 22 && a < 23 ? '22.5' : String(Math.round(a))) + L2(' degrees', ' מעלות'), 330, 570, C.a, 'center', 36); });
  const pw = 1 - lin(t, cs - 0.7, 0.3), x = 985; grp(pw, () => { const tilt = t > tl - 0.1, s = tilt ? L2('tilted: less light', 'נוטה: פחות אור') : L2('facing the Sun: all of the light', 'פונה לשמש: כל האור'); rise(t, tilt ? tl - 0.1 : f - 0.15, () => say(s, x, 326, fitText(s, 500, 44), tilt ? C.d : C.star)); });
  rise(t, cs - 0.5, () => { A3P.frame(L2('angle', 'זווית'), L2('light caught', 'האור שנתפס')); [0, 30, 60, 90].forEach((v) => A3P.tick(v, String(v), 'x')); [0.5, 1].forEach((v) => A3P.tick(v, Math.round(v * 100) + '%', 'y')); const cf = (v) => Math.cos(v * D2R), p = io(t, cs - 0.3, 1.0), cz = t > S('b3') - 0.1; if (cz) { A3P.path(A3P.fn(cf, 0, 25), C.c, 7); A3P.path(A3P.fn(cf, 25, 90), t > lg - 0.3 ? C.d : hx(C.d, '66'), 7); } else A3P.path(A3P.fn(cf, 0, 90), C.star, 6, p); if (p >= 1) { const X0 = A3P.X(a), Y0 = A3P.Y(cf(a)); line(X0, A3P.y1, X0, Y0, C.a, 3, [7, 6]); ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 18 * K; dot(X0, Y0, 12, '#ffffff'); ctx.restore(); } if (t < S('b2')) lab3(L2('cosine', 'קוסינוס'), 1080, 196, C.star, 'center', 40); });
  const V = [['1.5%', C.c], ['8%', C.star], [L2('half', 'חצי'), C.d]]; V.forEach(([v, col], i) => { const e = i < 2 ? k[i + 1] - 0.4 : S('b3') - 0.1, z = Math.min(lin(t, k[i] + 0.35, 0.3), 1 - lin(t, e - 0.25, 0.25)); if (z > 0) grp(z, () => num3(v, L2('lost', 'אבוד'), 1000, 62, col, 80)); });
  if (t > S('b3')) { const l = t > lg - 0.3; grp(lin(t, l ? lg - 0.3 : S('b3') + 0.1, 0.35), () => { const s = l ? L2('large errors: very expensive', 'סטייה גדולה: יקרה מאוד') : L2('small errors: cheap', 'סטייה קטנה: זולה'); say(s, 1000, 62, fitText(s, 500, 44), l ? C.d : C.c); }); }
}

/* ------------------------------------------------------------------ C · three ways to hold a panel */
function a3_two(t) { return fly3(t, { cam: [4.4, 2.6, 5.6], sat: { dx: -120, dy: 40, scale: 0.92, wing: -18 + 5 * Math.sin(t * 0.5) }, earth: { dy: 30 } }); }
function a3_twoTop(t, st) {
  if (!st || !st.B) return; const e = st.B([0, 0, 0.95]), g = cue('c1', 0), w = cue('c1', 1); sunGlow(1120, 90, 32, 1); shade(0.45, 'bottom');
  rise(t, S('c1') + 0.5, () => { const a = st.B([0, 1.8, 0]); glowArrow(a.x + 30, a.y - 26, mixN(a.x, 1080, 0.62), mixN(a.y, 110, 0.62), C.star, 6, io(t, S('c1') + 0.6, 0.6)); say(L2('panels: to the Sun', 'הלוחות: אל השמש'), 1010, 262, 38, C.star); });
  rise(t, g - 0.25, () => { glowArrow(e.x, e.y + 8, e.x, e.y + 132, C.a, 7, io(t, g - 0.2, 0.5)); say(L2('camera: to the Earth', 'המצלמה: אל כדור הארץ'), 1010, 474, 38, C.a); }); rise(t, w - 0.2, () => { const s = L2('three ways', 'שלוש דרכים'); head(s, 1010, 368, 110, C.text); });
}
function a3_face(B, P, nx, ny, a) {       // cells on one side of the body: P(u, v) is a point of that side
  ctx.save(); ctx.globalAlpha *= a; const q = (u, v) => { const p = B(P(u, v)); return [p.x, p.y]; }; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const g = 0.05, c = [[i + g, j + g], [i + 1 - g, j + g], [i + 1 - g, j + 1 - g], [i + g, j + 1 - g]].map(([u, v]) => q(u / nx, v / ny)); ctx.beginPath(); c.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); const gr = ctx.createLinearGradient(c[0][0], c[0][1], c[2][0], c[2][1]); gr.addColorStop(0, '#4a7fe6'); gr.addColorStop(1, '#17305f'); ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = 'rgba(205,220,245,.55)'; ctx.lineWidth = 1.5; ctx.stroke(); const m0 = q((i + 0.5) / nx, (j + g) / ny), m1 = q((i + 0.5) / nx, (j + 1 - g) / ny); line(m0[0], m0[1], m1[0], m1[1], 'rgba(220,230,248,.6)', 1.5); } ctx.restore();
}
const A3W = () => [['c2', 20, C.e, L2('on the body', 'על הגוף')], ['c3', 30, C.a, L2('a fixed wing', 'כנף קבועה')], ['c4', 60, C.c, L2('a wing that turns', 'כנף שמסתובבת')]];
function a3_ways(t) {
  const m = t < S('c3') - 0.05 ? 0 : t < S('c4') - 0.05 ? 1 : 2, jam = cue('c5', 0), tw = cue('c5', 1), sway = (z) => 34 * Math.sin((z - S('c3')) * 0.95), pit = m ? sway(t) : 12 * Math.sin((t - S('c2')) * 0.7), wing = m === 2 ? sway(Math.min(t, jam)) + (t > jam ? 2.2 * Math.exp(-(t - jam) * 1.2) * Math.sin((t - jam) * 40) : 0) : 0, out = io(t, tw - 1.1, 0.6);
  skyBack(t, { key: 3 }); sunGlow(X(70), 70, 30, 1); if (out < 1) grp(1 - out, () => {
    const B = G3.sat({ cam: [SX(-3.4), 2.4, 8.4], fov: 36, sun: [SX(-0.62), 0.5, 0.6], shine: 0.2, scale: m === 0 ? 1.25 : 0.80, wings: m > 0, wing: A3Q * wing, dx: SX(-300), dy: 10, q: G3.att(0, pit, HE ? 0 : 180) }); const s = HE ? 1 : -1, hx3 = A3B[0], hy = A3B[1], hz = A3B[2];
    if (m === 0) { const a = io(t, cue('c2', 0) - 0.4, 0.6); a3_face(B, (u, v) => [-hx3 + 2 * hx3 * u, s * hy, -hz * 0.9 + 1.8 * hz * v], 3, 4, a); a3_face(B, (u, v) => [hx3, -hy + 2 * hy * u, -hz * 0.9 + 1.8 * hz * v], 3, 4, a); }
    if (m === 2) { [1, -1].forEach((q) => { const p = B([0, q * 0.56, 0]); ctx.save(); const bad = t > jam - 0.05; ctx.shadowColor = bad ? C.d : C.c; ctx.shadowBlur = 14 * K; circle(p.x, p.y, 15, bad ? C.d : C.c, 5); ctx.restore(); if (bad) pulse(p.x, p.y, t, C.d, 40); }); } });
  // the list with its bars
  const w2 = 1 - lin(t, S('c5') - 0.1, 0.35); if (w2 > 0) grp(w2, () => A3W().forEach(([id, v, col, n], i) => { const y = 116 + i * 158, on = i === m ? 1 : 0.55; rise(t, i ? S(id) - 0.05 : S('c2') + 0.05, () => { ctx.globalAlpha *= on; glass(RX(690, 530), y - 60, 530, 138, { a: 0.74, edge: rgba(col, i === m ? 0.9 : 0.3), lw: i === m ? 3 : 1.5 }); const s = n; say(s, X(716), y - 22, fitText(s, 330, 38), C.text, AL('left')); const p = io(t, cue(id, 1) - 0.25, 0.7), W3 = 478; ctx.save(); ctx.fillStyle = 'rgba(200,214,240,.14)'; rrect(RX(716, W3), y + 22, W3, 28, 10); ctx.fill(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14 * K; if (p > 0) { const w = W3 * v / 100 * p; rrect(RX(716, w), y + 22, w, 28, 10); ctx.fill(); } ctx.restore(); if (p > 0) say(Math.round(v * p) + '%', X(1194), y - 20, 56, col, AL('right')); }); }));
  // the price of the motor
  if (t > S('c5') - 0.2) { const x = X(955), k = 1 - clamp(out * 2.5); grp(k * lin(t, S('c5') + 0.1, 0.4), () => { const s = L2('the price of a motor', 'המחיר של מנוע'); head(s, x, 130, fit(s, 500, 84)); [[L2('mass', 'מסה'), 1.7], [L2('vibration', 'רעידות'), 2.5], [L2('it can jam', 'הוא יכול להיתקע'), 0]].forEach(([n, d], i) => { const c = i === 2 ? jam - 0.25 : S('c5') + d - 0.2; rise(t, c, () => pill3(n, x, 240 + i * 92, i === 2 ? C.d : C.text, { size: 40, max: 500 })); }); });
    if (out > 0.4) grp((out - 0.4) / 0.6, () => { const s = L2('without a motor: twice the wings', 'בלי מנוע: כנפיים כפולות'); say(s, 640, 96, fitText(s, 1100, 48), C.text); const u = 92; [[X(330), 1, L2('with a motor', 'עם מנוע'), C.c], [X(890), 2, L2('without', 'בלי'), C.d]].forEach(([cx, n, nm, col], i) => { const p = i ? io(t, tw - 0.35, 0.7) : 1; if (p <= 0) return; grp(p, () => { const w = u * 2.0 * (i ? 1.45 : 1), h = u * 1.38 * (i ? 1.38 : 1); [-1, 1].forEach((q) => { panel3(cx + (q > 0 ? 36 : -36 - w), 300 - h / 2, w, h, i ? 4 : 3, i ? 4 : 3, { edge: col }); line(cx + q * 36, 300, cx + q * 24, 300, '#aeb9cd', 6); }); ctx.save(); const g = ctx.createLinearGradient(cx - 26, 0, cx + 26, 0); g.addColorStop(0, '#e0a24a'); g.addColorStop(1, '#8a5518'); ctx.fillStyle = g; rrect(cx - 26, 258, 52, 84, 6); ctx.fill(); ctx.restore(); say(nm, cx, 440, 40, col); }); }); rise(t, tw + 0.9, () => pill3(L2('so we take the motor', 'לכן לוקחים מנוע'), 640, 540, C.c, { size: 42 })); }); }
}
const A3B = [0.51, 0.51, 0.67], A3Q = -1;         // half the body's sides; the sense in which a wing undoes the body's pitch

/* ------------------------------------------------------------------ D · the years */
function a3_belts(t) {
  const cx = X(420), cy = 318, r = 52, c0 = cue('d1', 0), c1 = cue('d1', 1), p = io(t, c0 - 0.5, 0.9); skyBack(t, { key: 5 });
  const lobe = (La, Lb, col, a) => { [-1, 1].forEach((s) => { ctx.save(); ctx.globalAlpha *= a; const g = ctx.createRadialGradient(cx, cy, r, cx, cy, r * Lb); g.addColorStop(0, rgba(col, 0)); g.addColorStop(clamp((La + Lb) / 2 / Lb), rgba(col, 0.75)); g.addColorStop(1, rgba(col, 0.12)); ctx.fillStyle = g; ctx.shadowColor = col; ctx.shadowBlur = 26 * K; ctx.beginPath(); const lm = (L) => Math.acos(Math.sqrt(1.05 / L)); const N = 50, a0 = lm(La), b0 = lm(Lb), m = Math.min(a0 * 1.0, b0); for (let i = 0; i <= N; i++) { const l = -m + 2 * m * i / N, q = r * Lb * Math.pow(Math.cos(l), 2); ctx.lineTo(cx + s * q * Math.cos(l), cy - q * Math.sin(l)); } for (let i = N; i >= 0; i--) { const l = -m + 2 * m * i / N, q = r * La * Math.pow(Math.cos(l), 2); ctx.lineTo(cx + s * q * Math.cos(l), cy - q * Math.sin(l)); } ctx.closePath(); ctx.fill(); ctx.restore(); }); };
  if (p > 0) { lobe(3.6, 6.4, C.e, 0.65 * p); lobe(1.35, 2.5, C.d, 0.85 * p); const q = prng(5); for (let i = 0; i < 46; i++) { const L = i % 3 ? 3.7 + 2.5 * q() : 1.45 + 0.95 * q(), m = Math.acos(Math.sqrt(1.1 / L)) * 0.9, l = m * Math.sin(t * (1.1 + q()) + q() * 7), s = q() < 0.5 ? -1 : 1, d = r * L * Math.pow(Math.cos(l), 2); grp(p, () => dot(cx + s * d * Math.cos(l), cy - d * Math.sin(l), 3.5, i % 3 ? '#e3d4ff' : '#ffd3d8')); } }
  globeStill('belt3', cx, cy, r, { cam: [0.4, 0.5, 3.2], sun: [-0.8, 0.3, 0.6], fov: 38 });
}
function a3_beltsTop(t) {
  const c0 = cue('d1', 0), c1 = cue('d1', 1), x = X(1020); rise(t, c0 - 0.2, () => { const s = L2('radiation belts', 'חגורות הקרינה'); head(s, X(420), 74, fit(s, 660, 84), C.text); });
  rise(t, c0 + 0.6, () => { glass(x - 190, 150, 380, 330, { a: 0.8, edge: rgba(C.e, 0.7), lw: 2 }); cell3(x - 150, 186, 300, 260, { sheen: 0.7 }); const q = prng(11), n = 26; for (let i = 0; i < n; i++) { const a = q(), b = q(), th = c0 + 0.9 + i * 0.16, u = lin(t, th - 0.35, 0.35), ex = x - 135 + 270 * a, ey = 202 + 228 * b; if (u > 0 && u < 1) glowLine(ex - 150 * (1 - u), ey - 190 * (1 - u), ex - 120 * (1 - u), ey - 152 * (1 - u), C.d, 4); if (t > th) { dot(ex, ey, 5, '#05070d'); const f = lin(t, th, 0.3); if (f < 1) grp(1 - f, () => circle(ex, ey, 6 + 20 * f, C.d, 3)); } } }); rise(t, c1 - 1.1, () => say(L2('a little every day', 'קצת בכל יום'), x, 536, 42, C.d));
}
const A3Y = plot3({ x0: 150, y0: 130, x1: 850, y1: 500, xmin: 0, xmax: 7.6, ymin: 80, ymax: 102 });
function a3_years(t) {
  const c7 = cue('d2', 0), c10 = cue('d2', 1), b = cue('d3', 0), e = cue('d3', 1), last = cue('d4', 0), first = cue('d4', 1), f = (y) => 100 * Math.pow(0.985, y), y7 = 7 * io(t, S('d2') + 0.9, c7 - S('d2') - 0.5), w = 1060;
  rise(t, S('d2') + 0.05, () => { A3Y.frame(L2('years', 'שנים')); grp(1 - lin(t, b - 0.6, 0.3), () => lab3(L2('panel power', 'הספק הלוח'), A3Y.x0 + 14, A3Y.y0 - 22, C.ink2, 'left', 26)); for (let i = 0; i <= 7; i++) A3Y.tick(i, String(i), 'x'); [80, 90, 100].forEach((v) => A3Y.tick(v, v + '%', 'y')); });
  const nd = f(7), s = io(t, first - 0.3, 0.8), l = io(t, last - 0.4, 0.7); if (s > 0) { const P = A3Y.fn(f, 0, 7 * s, 60); ctx.save(); ctx.beginPath(); P.forEach(([a, v], i) => (i ? ctx.lineTo(A3Y.X(a), A3Y.Y(v)) : ctx.moveTo(A3Y.X(a), A3Y.Y(v)))); ctx.lineTo(A3Y.X(7 * s), A3Y.Y(nd)); ctx.lineTo(A3Y.X(0), A3Y.Y(nd)); ctx.closePath(); ctx.fillStyle = rgba(C.c, 0.35); ctx.fill(); ctx.restore(); }
  if (y7 > 0) { A3Y.path(A3Y.fn(f, 0, y7, 80), C.star, 7); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(A3Y.X(y7), A3Y.Y(f(y7)), 12, C.star); ctx.restore(); } if (l > 0) line(A3Y.X(7), A3Y.Y(nd), mixN(A3Y.X(7), A3Y.X(0), l), A3Y.Y(nd), C.a, 4, [10, 8]);
  const mk = (y, col, n, al, dx, dy) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 20 * K; circle(A3Y.X(y), A3Y.Y(f(y)), 20, col, 5); ctx.restore(); lab3(n, A3Y.X(y) + dx, A3Y.Y(f(y)) + dy, col, al, 36); };
  rise(t, b - 0.2, () => mk(0, C.c, L2('beginning of life', 'תחילת החיים'), 'left', 34, -30)); rise(t, e - 0.2, () => mk(7, C.d, L2('end of life', 'סוף החיים'), 'right', 20, 58));
  const k = 1 - lin(t, S('d3') - 0.1, 0.3); if (k > 0) grp(k, () => { rise(t, S('d2') + 1.6, () => { say(L2('1.5% a year', '1.5% בשנה'), w, 200, 40, C.text); }); rise(t, c7 - 0.15, () => num3('7', L2('years', 'שנים'), w, 310, C.star, 96)); rise(t, c10 - 0.15, () => num3('10%', L2('gone', 'אבדו'), w, 430, C.d, 96)); });
  if (t > S('d3')) { const k2 = 1 - lin(t, S('d4') - 0.1, 0.3); grp(k2, () => { rise(t, S('d3') + 0.15, () => { const q = L2('two names', 'שני שמות'); head(q, w, 270, fit(q, 360, 110)); }); }); if (t > S('d4')) { rise(t, last - 0.15, () => { say(L2('sized for', 'מתכננים'), w, 200, 38, C.ink2); const q = L2('the last day', 'ליום האחרון'); head(q, w, 270, fit(q, 360, 100), C.a); }); rise(t, first - 0.15, () => { say(L2('the first day:', 'ביום הראשון:'), w, 396, 38, C.ink2); const q = L2('power to spare', 'יש עודף'); say(q, w, 454, fitText(q, 370, 50), C.c); }); } }
}

/* ------------------------------------------------------------------ E · how many square meters */
function a3_need(t) {
  const c0 = cue('e1', 0), c1 = cue('e1', 1), px = 260, dir = 1; sunDisc3(110, 90, 32); rise(t, S('e1') + 0.05, () => { panel3(px - 130, 220, 260, 200, 5, 4, {}); for (let i = 0; i < 3; i++) photon3(100, 100, px - 60 + i * 60, 260 + i * 30, (t * 0.5 + i / 3) % 1, C.star, { amp: 10, w: 4 }); });
  const on = t > c1 - 0.6; flow3([[px + 130, 320], [560, 320], [560, 200], [800, 200]], t, C.star, { on: lin(t, S('e1') + 1.0, 0.4), v: 130, w: 8 }); rise(t, S('e1') + 1.1, () => { glass(800, 120, 330, 160, { a: 0.8, edge: C.a, lw: 2.5 }); [['comp', 880], ['cam', 965], ['tx', 1050]].forEach(([d, x]) => dev3(d, x, 178, 1.1, C.a)); say(L2('run the satellite', 'להפעיל את הלוויין'), 965, 246, 30, C.text, 'center', { shadow: 0 }); });
  if (t > c0 - 0.5) { flow3([[560, 320], [560, 440], [800, 440]], t, C.star, { on: lin(t, c0 - 0.3, 0.4), v: 130, w: 8 }); rise(t, c0 - 0.35, () => { glass(800, 360, 330, 160, { a: 0.8, edge: C.c, lw: 2.5 }); batt3(880, 388, 170, 62, 0.25 + 0.7 * lin(t, c0, 5), { lie: 1, col: C.c }); say(L2('charge the battery', 'לטעון את הסוללה'), 965, 488, 30, C.text, 'center', { shadow: 0 }); }); }
  rise(t, c1 - 0.25, () => { num3('487', L2('watts', 'ואט'), px + 20, 510, C.star, 110); });
}
const A3C = () => [[1361, C.star, L2('light', 'אור'), L2('1 m²', '1 מ״ר')], [408, C.a, L2('the cells', 'התאים'), '30%'], [314, HEAT, L2('heat, wires', 'חום, חוטים'), L2('and gaps', 'ורווחים')], [289, C.star, L2('the angle', 'הזווית'), ''], [260, C.c, L2('seven years', 'שבע שנים'), '']];
function a3_chain(t) {
  const T0 = [cue('e2', 0) - 0.4, cue('e2', 1) - 0.4, cue('e3', 0) - 0.4, cue('e3', 1) - 0.4, cue('e3', 2) - 0.4], yb = 506, k = 400 / 1361; line(70, yb, 1210, yb, 'rgba(205,218,240,.7)', 3);
  A3C().forEach(([v, col, n, m], i, all) => { const x = X(180 + i * 230), p = io(t, T0[i], 0.7), h = v * k, prev = i ? all[i - 1][0] * k : h; if (p <= 0) return; if (i) { ctx.save(); ctx.globalAlpha *= 0.7 * p; ctx.setLineDash([9, 8]); ctx.strokeStyle = C.d; ctx.lineWidth = 2.5; rrect(x - 66, yb - prev, 132, prev, 8); ctx.stroke(); ctx.restore(); } bar3(x, yb, 132, mixN(i ? prev : 0, h, p), i === 4 ? C.c : i === 0 ? C.star : C.a); rise(t, T0[i] + 0.3, () => { say(f3(v), x, yb - (i === 1 ? h : prev) - 34, i === 4 ? 72 : 56, i === 4 ? C.c : i === 0 ? C.star : C.text); say(n, x, 540, fitText(n, 214, 32), C.text); if (m) say(m, x, 580, 28, C.ink2); }); });
  rise(t, T0[0] + 0.6, () => say(L2('watts from one square meter', 'ואט ממטר רבוע אחד'), X(840), 96, 40, C.ink2));
}
function a3_div(t) {
  const c0 = cue('e4', 0), c1 = cue('e4', 1), si = cue('e5', 0), tw = cue('e5', 1), m = io(t, si - 0.5, 0.6), u = 150;
  const up = io(t, c1 - 0.9, 0.7), z = mixN(1.35, 1, up), ye = mixN(280, 96, up); rise(t, S('e4') + 0.1, () => say('\u2066487 ÷ 260 =\u2069', 640 - 100 * z, ye, 72 * z, C.text)); rise(t, c0 - 0.25, () => say('1.9', 640 + 190 * z, ye, 92 * z, C.star)); rise(t, c0 - 2.4, () => { const s = L2('what we need, divided by what one square meter gives', 'מה שצריך, חלקי מה שנותן מטר רבוע אחד'); say(s, 640, ye + 70 * z + 10 * (z - 1) / 0.35, fitText(s, 1100, mixN(38, 32, up)), C.ink2); });
  const cx = mixN(640, X(330), m), y = 330; rise(t, c1 - 0.5, () => { [-1, 1].forEach((q) => { panel3(cx + (q > 0 ? 26 : -26 - u), y - u / 2, u, u, 4, 4, { edge: C.c, lw: 3 }); say(L2('1 m²', '1 מ״ר'), cx + q * (26 + u / 2), y, 32, '#ffffff'); }); num3('2', L2('m²', 'מ״ר'), cx, 484, C.c, 116); });
  if (m > 0) { const s = Math.sqrt(3.9 / 2) * u, x2 = X(910); grp(m, () => { [-1, 1].forEach((q) => panel3(x2 + (q > 0 ? 26 : -26 - s), y - s / 2, s, s, 5, 5, { edge: C.d, lw: 3, lit: 0.1, dark: null })); num3('3.9', L2('m² of silicon', 'מ״ר של צורן'), x2, 502, C.d, 92); rise(t, tw - 0.2, () => pill3(L2('twice as large', 'פי שניים'), x2, 580, C.d, { size: 32 })); say(L2('triple junction', 'משולש צומת'), cx, 566, 32, C.text); }); }
}

/* ------------------------------------------------------------------ F · far from the Sun */
function a3_far(t) {
  const u = 74, mars = cue('f1', 0), tw = cue('f1', 1), ju = cue('f2', 0), j2 = cue('f2', 1), y = 500, xs = [X(200), X(430), X(890)]; rise(t, S('f1') + 0.1, () => say(L2('the same satellite, the same power', 'אותו לוויין, אותו הספק'), X(330), 78, 34, C.ink2));
  const item = (i, t0, s, nx, n, b, v, tv, col) => rise(t, t0, () => { const x = xs[i], w = u * s; panel3(x - w / 2, y - w, w, w, nx, nx, { edge: col, lw: 3 }); ball3(x - 62, y + 48, 20, b[0], b[1], b[2]); say(n, x - 32, y + 48, 34, C.text, 'left'); rise(t, tv, () => say(v, x, y - w - 36, i === 2 ? 0.1 : 44, col)); });
  item(0, S('f1') + 0.1, 1, 2, L2('Earth', 'כדור הארץ'), ['#8fd0ff', '#2c6fb4', '#0b2550'], L2('2 m²', '2 מ״ר'), S('f1') + 0.3, C.c); item(1, mars - 0.3, Math.sqrt(2.3), 3, L2('Mars', 'מאדים'), ['#ffc19a', '#c8623a', '#4d1a0e'], '×2.3', tw - 0.2, C.star); item(2, ju - 0.35, Math.sqrt(27), 10, L2('Jupiter', 'צדק'), ['#fff0d8', '#d2a47a', '#5a3a26'], '×27', j2, C.d);
  rise(t, j2 - 0.15, () => { const x = xs[2]; ctx.save(); ctx.fillStyle = 'rgba(5,9,22,.72)'; rrect(x - 130, y - 250, 260, 120, 20); ctx.fill(); ctx.restore(); say('×27', x, y - 190, 100, C.d); }); note3(L2('areas to scale', 'השטחים בקנה מידה'), X(330), 590);
}
function a3_juno(t) {
  skyBack(t, { key: 6 }); const cx = X(400), cy = 312, a = (t - S('f3')) * 0.16, w = cue('f3', 0); ball3(X(1235), 715, 210, '#fff0d8', '#c99a6e', '#3f2919'); ctx.save(); ctx.beginPath(); ctx.arc(X(1235), 715, 210, 0, 7); ctx.clip(); [-130, -70, -10, 50, 110].forEach((d, i) => { ctx.fillStyle = i % 2 ? 'rgba(120,66,34,.35)' : 'rgba(255,236,206,.18)'; ctx.fillRect(X(1235) - 220, 715 + d, 440, 30); }); ctx.restore();
  for (let i = 0; i < 3; i++) { const p = io(t, w - 1.0 + i * 0.35, 0.6); ctx.save(); ctx.translate(cx, cy); ctx.rotate(a + i * TAU3 / 3 - 0.4); line(28, 0, 60, 0, '#aeb9cd', 8); const n = i === 0 ? 3 : 4; for (let k = 0; k < n; k++) { const q = clamp(p * n - k); if (q > 0) { ctx.globalAlpha = q; panel3(56 + k * 56, -31, 54, 62, 4, 5, { lw: 2 }); } } if (i === 0 && p >= 1) { line(224, -8, 280, 0, '#aeb9cd', 4); line(224, 8, 280, 0, '#aeb9cd', 4); } ctx.restore(); }
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.beginPath(); for (let i = 0; i < 6; i++) ctx.lineTo(40 * Math.cos(i * TAU3 / 6), 40 * Math.sin(i * TAU3 / 6)); ctx.closePath(); const g = ctx.createLinearGradient(-40, -40, 40, 40); g.addColorStop(0, '#f1c26a'); g.addColorStop(1, '#7c4d16'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#ffe2a8'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = '#e9eef8'; ctx.beginPath(); ctx.arc(0, 0, 21, 0, 7); ctx.fill(); ctx.fillStyle = '#b9c3d6'; ctx.beginPath(); ctx.arc(3, 3, 9, 0, 7); ctx.fill(); ctx.restore();
}
function a3_junoTop(t) {
  const x = X(960), w = cue('f3', 0), e = cue('f3', 1); rise(t, S('f3') + 0.1, () => head('Juno', x, 110, 130, C.star)); rise(t, w - 0.2, () => pill3(L2('three huge wings', 'שלוש כנפיים ענקיות'), x, 206, C.a, { size: 34 })); rise(t, w + 1.7, () => { say(L2('near the Earth', 'ליד כדור הארץ'), x, 292, 32, C.ink2); num3('14,000', L2('W', 'ואט'), x, 356, C.star, 84); }); rise(t, e - 0.9, () => { say(L2('at Jupiter', 'ליד צדק'), x, 448, 32, '#ffffff'); }); rise(t, e - 0.2, () => num3('500', L2('W', 'ואט'), x, 522, C.d, 110));
}

/* ------------------------------------------------------------------ G · to remember */
const A3T = [
  { id: 'g1', col: C.star, s: () => [L2('Power falls with the cosine of the angle', 'ההספק יורד לפי קוסינוס הזווית'), L2('Large wings turn to follow the Sun', 'כנפיים גדולות מסתובבות אחרי השמש')], pic: (x, y, t) => { for (let k = -1; k <= 1; k++) line(x - 70, y + k * 22, x - 6, y + k * 22, C.star, 4); ctx.save(); ctx.translate(x + 18, y); ctx.rotate(-0.5 * (0.5 + 0.5 * Math.sin(t * 1.4))); ctx.fillStyle = '#4c83ee'; ctx.fillRect(-6, -46, 12, 92); ctx.strokeStyle = '#c3ccdc'; ctx.lineWidth = 2; ctx.strokeRect(-6, -46, 12, 92); ctx.restore(); } },
  { id: 'g2', col: C.e, s: () => [L2('Panels age', 'לוחות מזדקנים'), L2('We design for the last day', 'מתכננים ליום האחרון')], pic: (x, y) => { clockFace(x, y, 48, 0, { second: false, col: C.e, wedge: [0, 42] }); } },
  { id: 'g3', col: C.c, s: () => [L2('Area = power needed ÷ power of one m²', 'שטח = ההספק הדרוש חלקי ההספק של מ״ר'), L2('Our satellite: 2 square meters', 'הלוויין שלנו: 2 מטרים רבועים')], pic: (x, y) => { panel3(x - 66, y - 30, 62, 62, 3, 3, {}); panel3(x + 4, y - 30, 62, 62, 3, 3, {}); } }
];
function a3_take(t) { take3(t, A3T.map((r) => Object.assign({}, r, { s: r.s() }))); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, sky = a3_sky(3), sk2 = a3_sky(5); let st;
    scene(t, 0, q('a1'), a3_title, a3_titleTop, { first: 1 });
    scene(t, q('a1'), q('a2'), sky, a3_lab, D);
    scene(t, q('a2'), q('b1'), a3_three, a3_threeTop, D);
    scene(t, q('b1'), q('c1'), sk2, a3_cos, D);
    scene(t, q('c1'), q('c2'), (z) => { st = a3_two(z); }, (z) => a3_twoTop(z, st), D);
    scene(t, q('c2'), q('d1'), a3_ways, null, D);
    scene(t, q('d1'), q('d2'), a3_belts, a3_beltsTop, D);
    scene(t, q('d2'), q('e1'), sk2, a3_years, D);
    scene(t, q('e1'), q('e2'), sky, a3_need, D);
    scene(t, q('e2'), q('e4'), sky, a3_chain, D);
    scene(t, q('e4'), q('f1'), sky, a3_div, D);
    scene(t, q('f1'), q('f3'), sky, a3_far, D);
    scene(t, q('f3'), q('g1'), a3_juno, a3_junoTop, D);
    scene(t, q('g1'), q('h1'), a3_sky(4), a3_take, D);
    scene(t, q('h1'), DUR + 5, a3_sky(4), (z) => close3(z, 'h1'), D);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
