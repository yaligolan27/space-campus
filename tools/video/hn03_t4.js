/* Space engineering, chapter 3, topic 4 video ("the battery"), second version, built by METHOD.md: three questions with quiet time to
   think, a worked example, a recall at the end. On hq.js, space3d.js and hn03_kit.js. Rows and cue words: hn03_t4_script.py. Every word on
   screen is Hebrew in every narration language, so the words here are laid out from the right, without L2() and X(); only cues and row
   times drive the pictures, never the seconds of one voice.
   Computed or true to scale: the batteries of a1-a2 (70, 140, 800 Wh), the shadows of one day (a3: 35 minutes in every 98.6), the lives of
   a6-a7 (1,500 and 37,000 cycles), the fifths of b2-b5, the loads on the scale in c3 (162 and 146 Wh at 250 W), the charge in c4 and c6
   (N3.soc, orbit by orbit), the bars of f1. The cell of a4 is schematic. Names here start with a4_. */
'use strict';
const a4_sky = (k) => (t) => skyBack(t, { key: k });
const A4H = 98.6 / 60;                                                       // hours in one orbit

/* ------------------------------------------------------------------ S · the question of the topic, and the way there */
function a4_title(t) { fly3(t, { night: 1, sat: { dy: 70 }, earth: { dy: 30 } }); }
function a4_titleTop(t) { title3(t, 'פרק 3 · נושא 4', 'הסוללה', 'איזו סוללה תשרוד 37,000 לילות?', cue('s1', 0) - 1.4); }
function a4_way(t) {
  rise(t, S('s2') + 0.1, () => head('איך בוחרים סוללה?', 640, 108, 104, C.text));
  [[C.d, 'כמה עמוק?'], [C.star, 'כמה גדול?'], [C.c, 'הכול בסדר?']].forEach(([col, s], i) => { const x = 1040 - i * 400, y = 316; tile3(t, cue('s2', i) - 0.5, x - 180, 200, 360, 300, col, () => {
    if (i === 0) { const d = 0.5 - 0.35 * Math.cos(t * 1.3); batt3(x - 44, y - 82, 88, 164, 1 - d, { col: C.c }); glowArrow(x + 80, y - 82, x + 80, y - 82 + 164 * d, C.d, 5); }
    if (i === 1) { batt3(x + 44, y + 26, 34, 56, 1, { col: C.star }); batt3(x - 80, y - 82, 100, 164, 1, { col: C.star }); }
    if (i === 2) { batt3(x + 10, y - 70, 76, 140, 1, { col: C.c }); checkMark(x - 56, y, 2.4, C.c); }
    say(s, x, 452, 52, col, 'center', { shadow: 0 }); }); });
}

/* ------------------------------------------------------------------ A · deep: why 800 and not 140 */
function a4_laptop(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#8d9ab3'; rrect(-74, -58, 148, 98, 8); ctx.fill(); ctx.fillStyle = '#0e1a38'; ctx.fillRect(-66, -50, 132, 82); bolt3(0, -8, 0.9, C.c); const g = ctx.createLinearGradient(0, 40, 0, 58); g.addColorStop(0, '#d5dceb'); g.addColorStop(1, '#7a879f'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-78, 42); ctx.lineTo(78, 42); ctx.lineTo(98, 58); ctx.lineTo(-98, 58); ctx.closePath(); ctx.fill(); ctx.restore(); }
function a4_moon(x, y, r) { ctx.save(); ctx.shadowColor = C.e; ctx.shadowBlur = 18 * K; ctx.fillStyle = C.e; ctx.beginPath(); ctx.arc(x, y, r, 0.35 * Math.PI, 1.65 * Math.PI); ctx.quadraticCurveTo(x - r * 0.45, y, x + r * Math.cos(0.35 * Math.PI), y + r * Math.sin(0.35 * Math.PI)); ctx.closePath(); ctx.fill(); ctx.restore(); }
function a4_two(t) {                      // heights are true to scale: 0.38 px for one watt-hour
  const n = cue('a1', 0), l = cue('a1', 1), tw = cue('a2', 0), e8 = cue('a2', 1), k = 0.38, yb = 420, xs = [1040, 640, 230]; line(70, yb, 1210, yb, 'rgba(205,218,240,.6)', 3);
  rise(t, S('a1') + 1.0, () => { a4_moon(xs[0] + 8, 150, 46); say('לילה אחד צורך', xs[0], 458, 36, C.text); });
  rise(t, n - 0.2, () => { batt3(xs[0] - 65, yb - 140 * k, 130, 140 * k, 1, { col: C.e }); num3('140', 'ואט-שעה', xs[0], 306, C.e, 88); });
  const two = io(t, tw - 0.2, 0.6); rise(t, l - 2.6, () => { a4_laptop(xs[1] + 84 * two, 156, 0.86); say('סוללות של מחשב נייד', xs[1], 458, 36, C.text); }); if (two > 0) grp(two, () => a4_laptop(xs[1] - 92, 156, 0.86));
  rise(t, l - 0.3, () => { batt3(xs[1] - 65, yb - 70 * k, 130, 70 * k, 1, { col: C.a, r: 4, lw: 2.5 }); if (two <= 0) num3('70', 'ואט-שעה', xs[1], 320, C.a, 88); }); if (two > 0) grp(two, () => { batt3(xs[1] - 65, yb - 140 * k - 4, 130, 70 * k, 1, { col: C.a, r: 4, lw: 2.5 }); num3('140', 'ואט-שעה', xs[1], 306, C.a, 88); });
  rise(t, e8 - 0.4, () => { batt3(xs[2] - 65, yb - 800 * k, 130, 800 * k, io(t, e8 - 0.3, 0.8), { col: C.star }); say('מה שמתקינים', xs[2], 458, 36, C.text); }); rise(t, e8 - 0.1, () => num3('800', 'ואט-שעה', xs[2] + 6, 66, C.star, 76));
  ask3(t, e8 + 0.5, 'למה 800?', { end: S('a3') });
}
function a4_phone(x, y, s, lv) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-72, -138, 144, 276, 22); ctx.fillStyle = '#aab6ca'; ctx.fill(); rrect(-65, -131, 130, 262, 17); ctx.fillStyle = '#0a1430'; ctx.fill(); rrect(-20, -124, 40, 10, 5); ctx.fillStyle = '#28324c'; ctx.fill(); batt3(-34, -58, 68, 116, lv, { col: lv < 0.25 ? C.d : C.c }); ctx.restore(); }
function a4_craft(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [-1, 1].forEach((q) => { line(q * 22, 0, q * 34, 0, '#aeb9cd', 5); panel3(q > 0 ? 34 : -102, -28, 68, 56, 3, 3, { lw: 2 }); }); const g = ctx.createLinearGradient(-24, 0, 24, 0); g.addColorStop(0, '#f0b65a'); g.addColorStop(1, '#8a5518'); ctx.fillStyle = g; rrect(-24, -38, 48, 76, 6); ctx.fill(); dot(0, 12, 11, '#1a2238'); circle(0, 12, 11, '#c9d3e4', 2.5); ctx.restore(); }
function a4_day(t) {                      // one day, 0 to 24 hours, true to scale
  const c0 = cue('a3', 0), c1 = cue('a3', 1), x0 = 80, W = 860, X1 = (h) => x0 + W * h / 24, trk = (y) => { ctx.save(); rrect(x0, y, W, 58, 10); ctx.fillStyle = 'rgba(200,214,240,.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(205,218,240,.4)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); };
  rise(t, S('a3') + 0.05, () => head('יום אחד', 640, 74, 84, C.text));
  rise(t, S('a3') + 1.4, () => { trk(186); a4_phone(1090, 206, 0.42, 0.7); const p = io(t, c0 - 0.5, 0.8); if (p > 0) { ctx.save(); ctx.fillStyle = C.a; ctx.shadowColor = C.a; ctx.shadowBlur = 12 * K; rrect(X1(1), 190, (X1(7) - X1(1)) * p, 50, 8); ctx.fill(); ctx.restore(); } rise(t, c0 - 0.2, () => say('טוענים פעם אחת', 936, 156, 42, C.a, 'right')); });
  rise(t, c0 + 0.7, () => { trk(346); a4_craft(1090, 374, 1.05); const m = 14.6 * seg3(t, c1 - 1.9, c1 + 0.4); for (let i = 0; i < m; i++) { const a = i * A4H + 63 / 60, b = Math.min(24, a + 35 / 60); if (a > 24) break; ctx.save(); ctx.fillStyle = C.e; ctx.shadowColor = C.e; ctx.shadowBlur = 10 * K; rrect(X1(a), 350, X1(b) - X1(a), 50, 5); ctx.fill(); ctx.restore(); } rise(t, c1 - 0.3, () => say('נכנס לצל כמעט 15 פעמים', 936, 314, 42, C.e, 'right')); });
  rise(t, S('a3') + 1.6, () => { [0, 6, 12, 18, 24].forEach((h) => { line(X1(h), 410, X1(h), 418, C.ink2, 3); lab3(String(h), X1(h), 440, C.ink2, 'center', 26); }); lab3('שעות', X1(24) + 66, 440, C.ink2, 'center', 26); });
  rule3(t, c1 + 0.9, 'בשבע שנים: 37,000 פעמים', { col: C.e, mark: 0 });
}
function a4_cell(t) {                     // what happens inside: ions through the middle, electrons by the wire; then everything back
  const c0 = cue('a4', 0), wi = cue('a4', 1), lt = cue('a4', 2), bk = lt - 1.7, y0 = 206, y1 = 474, L = [230, 410], R = [870, 1050], rev = io(t, bk - 0.2, 0.4), go = clamp((t - c0 + 0.3) / 3.4), ret = clamp((t - bk) / 2.8), q = prng(3), N = 14;
  rise(t, S('a4') + 0.05, () => { glass(230, y0, 820, y1 - y0, { a: 0.6, edge: 'rgba(205,218,240,.7)', lw: 3, r: 18 }); [[L, C.a], [R, C.b]].forEach(([[a, b], c]) => { const g = ctx.createLinearGradient(a, 0, b, 0); g.addColorStop(0, mix(c, '#ffffff', 0.2)); g.addColorStop(1, mix(c, '#000000', 0.42)); ctx.save(); rrect(a + 8, y0 + 10, b - a - 16, y1 - y0 - 20, 12); ctx.globalAlpha *= 0.75; ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(10,16,34,.45)'; ctx.lineWidth = 4; for (let k = y0 + 44; k < y1 - 20; k += 34) { ctx.beginPath(); ctx.moveTo(a + 18, k); ctx.lineTo(b - 18, k); ctx.stroke(); } ctx.restore(); }); });
  rise(t, S('a4') + 0.4, () => { for (let i = 0; i < N; i++) { const yy = y0 + 78 + (i + 0.5) * (y1 - y0 - 98) / N, xs = L[0] + 36 + 100 * q(), xe = R[0] + 40 + 100 * q(), of = 0.35 * ((i * 5) % N) / N, e = (v) => { const u = clamp((v - of) / 0.65); return u * u * (3 - 2 * u); }, stuck = i === 4 || i === 10, u = e(go) * (1 - (stuck ? 0.55 : 1) * e(ret)), x = mixN(xs, xe, u), gr = stuck ? lin(t, lt - 0.2, 0.5) : 0; ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 12 * (1 - gr) * K; ball3(x, yy, 13, '#ffffff', mix(C.c, '#8a93a6', gr), mix('#14614a', '#3b4458', gr)); ctx.restore(); text('+', x, yy + 1, NAVY, F.SN(20), 'center'); } });
  rise(t, c0 - 0.2, () => lab3('יונים: מצד לצד', 640, 250, C.c, 'center', 40));
  const wire = [[320, y0 + 8], [320, 104], [960, 104], [960, y0 + 8]], w1 = lin(t, wi - 0.5, 0.4); rise(t, S('a4') + 0.4, () => { flow3(rev < 0.5 ? wire : wire.slice().reverse(), t, C.a, { on: lin(t, c0 - 0.2, 0.4) * (0.35 + 0.65 * w1), v: 150, w: 8, r: 8 }); grp(1 - rev, () => bulb3(640, 98, 0.8, w1)); if (rev > 0) grp(rev, () => panel3(572, 52, 136, 100, 4, 3, {})); });
  rise(t, wi - 0.3, () => lab3('אלקטרונים: דרך החוט', 330, 64, C.a, 'center', 36)); rule3(t, lt - 0.3, 'כל הלוך ושוב שוחק אותה מעט', { col: C.d, mark: 0 });
}
function a4_depth(t) {
  const c0 = cue('a5', 0), c1 = cue('a5', 1), d = 0.4, x = 250, y = 90, w = 190, h = 390, z = t < c0 - 0.8 ? 0 : t < c1 + 1 ? io(t, c0 - 0.8, 1.2) : 0.5 + 0.5 * Math.cos((t - c1 - 1) * 2.4);
  rise(t, S('a5') + 0.05, () => { batt3(x, y, w, h, 1 - d * z, { col: C.c }); const k = lin(t, c0, 0.5); if (k > 0) { ctx.save(); ctx.fillStyle = rgba(C.d, 0.22 * k); ctx.fillRect(x + 6, y + 6, w - 12, h * d - 6); ctx.restore(); grp(k, () => { line(x - 20, y + h * d, x + w + 70, y + h * d, C.d, 3, [9, 8]); glowArrow(x + w + 42, y + h * d * 0.5, x + w + 42, y + 4, C.d, 5); glowArrow(x + w + 42, y + h * d * 0.5, x + w + 42, y + h * d - 4, C.d, 5); }); } });
  rise(t, c0 - 0.2, () => head('עומק הפריקה', 850, 190, 120, C.d)); rise(t, c0 + 1.3, () => say('החלק שמרוקנים', 850, 316, 50, C.text)); rise(t, c1 - 0.2, () => say('בכל פעם', 850, 386, 56, C.star));
}
function a4_life(t) {                     // the two lives, true to scale: 1,000 px = 37,000 cycles
  const C0 = [cue('a6', 0), cue('a7', 0)], C1 = [cue('a6', 1), cue('a7', 1)]; [[940, 0.8, '80%', '1,500', C.d, S('a6')], [320, 0.2, '20%', '37,000', C.c, S('a7')]].forEach(([cx, d, p, n, col, a], i) => {
    rise(t, a + 0.05, () => { const z = t < C0[i] ? io(t, a + 0.3, 1.2) : 0.5 + 0.5 * Math.cos((t - C0[i]) * (i ? 2.6 : 1.6)); batt3(cx + 110, 70, 130, 230, 1 - d * z, { col: C.c }); ctx.save(); ctx.fillStyle = rgba(C.d, 0.16); ctx.fillRect(cx + 115, 75, 120, 230 * d - 5); ctx.restore(); say('מרוקנים', cx - 80, 82, 38, C.ink2); });
    rise(t, C0[i] - 0.25, () => say(p, cx - 80, 148, 84, col, 'center', { shadow: 24 })); rise(t, C1[i] - 0.25, () => { say(n, cx - 80, 246, 66, C.text, 'center', { shadow: 24 }); say('מחזורים', cx - 80, 298, 34, C.ink2); });
    const y = 358 + i * 72, w = 1000 * (i ? 1 : 1500 / 37000) * io(t, C1[i] - 0.1, i ? 1.3 : 0.5); if (w > 0) { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14 * K; rrect(1140 - w, y - 24, w, 48, 8); ctx.fill(); ctx.restore(); } rise(t, C1[i] + 0.4, () => i ? say('שבע שנים', 640, y + 1, 38, NAVY, 'center', { shadow: 0 }) : say('פחות מארבעה חודשים', 1140 - 1000 * 1500 / 37000 - 20, y + 1, 38, C.d, 'right')); });
  rule3(t, cue('a7', 2) - 0.2, 'לגימה קטנה בכל פעם, חיים ארוכים');
}

/* ------------------------------------------------------------------ B · large: the size of our battery */
function a4_loss(t) {
  const c = cue('b1', 0), mid = S('b1') + 0.55 * (c - S('b1')), y = 260; rise(t, S('b1') + 0.6, () => { glass(110, 150, 360, 220, { a: 0.8, edge: C.a, lw: 2.5 }); [['comp', 185], ['att', 290], ['rx', 395]].forEach(([d, x]) => dev3(d, x, 224, 1.3, C.a)); say('הלוויין בלילה', 290, 326, 38, C.text, 'center', { shadow: 0 }); }); rise(t, S('b1') + 1.6, () => num3('140', 'ואט-שעה', 290, 450, C.a, 96));
  rise(t, mid - 1.0, () => { batt3(990, 110, 160, 280, 1 - 0.2 * lin(t, mid, 5), { col: C.c }); flow3([[980, y], [482, y]], t, C.c, { v: 160, w: 12, r: 9 }); }); rise(t, mid, () => { flow3([[700, y], [700, y + 100]], t, HEAT, { v: 90, w: 7 }); dev3('heat', 700, y + 138, 1.3, HEAT); say('חלק הופך לחום', 700, y + 204, 34, HEAT); }); rise(t, c - 0.25, () => num3('156', 'ואט-שעה', 1070, 450, C.c, 96));
}
function a4_fifth(t) {                    // the whole battery is five equal parts
  const p = cue('b2', 0), wh = cue('b2', 1), f = cue('b3', 0), s = cue('b3', 1), e8 = cue('b4', 0), kg = cue('b4', 1), nv = cue('b5', 0), yr = cue('b5', 1), bx = 800, bw = 330, y1 = 478, h = 72, g = 5, idle = lin(t, nv - 0.4, 0.6);
  const box = (i, col, a, w) => { ctx.save(); const y = y1 - (i + 1) * (h + g); rrect(bx + bw - w, y, w, h, 8); const gr = ctx.createLinearGradient(bx, 0, bx + bw, 0); gr.addColorStop(0, mix(col, '#000000', 0.35)); gr.addColorStop(0.4, mix(col, '#ffffff', 0.12)); gr.addColorStop(1, mix(col, '#000000', 0.42)); ctx.globalAlpha *= a; ctx.fillStyle = gr; ctx.fill(); ctx.restore(); return y + h / 2; };
  const z = t < nv ? 1 : 0.6 + 0.4 * Math.cos((t - nv) * 2.4); rise(t, S('b2') + 0.05, () => { box(0, '#24324f', 1, bw); const y = box(0, C.c, 1, Math.max(12, bw * z)); if (idle < 1) grp(1 - idle, () => say('156', bx + bw / 2, y, 50, '#ffffff', 'center', { shadow: 12 })); });
  rise(t, wh - 1.2, () => { ctx.save(); rrect(bx - 12, y1 - 5 * (h + g) - 8, bw + 24, 5 * (h + g) + 16, 20); ctx.strokeStyle = '#c9d3e4'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#aab6ca'; rrect(bx + bw / 2 - 62, y1 - 5 * (h + g) - 28, 124, 18, 6); ctx.fill(); ctx.restore(); });
  const kq = lin(t, wh - 0.4, 0.4) * (1 - lin(t, S('b3') - 0.1, 0.3)); if (kq > 0) grp(kq, () => qm(bx + bw / 2, y1 - 3 * (h + g), 190, C.star, 1));
  for (let i = 1; i < 5; i++) rise(t, f - 0.3 + i * 0.32, () => { const y = box(i, mix(C.star, '#5b6883', 0.8 * idle), mixN(0.85, 0.4, idle), bw); if (idle < 1) grp(1 - idle, () => say('156', bx + bw / 2, y, 44, NAVY, 'center', { shadow: 0 })); }, 14);
  const x = 380, k1 = 1 - lin(t, S('b3') - 0.1, 0.3), k2 = lin(t, S('b3') + 0.1, 0.3) * (1 - lin(t, S('b4') - 0.1, 0.3)), k3 = 1 - lin(t, nv - 0.7, 0.3); if (k1 > 0) grp(k1, () => rise(t, p - 0.25, () => { say('20%', 610, 440, 88, C.c, 'center', { shadow: 24 }); glowLine(700, 440, 776, 440, C.c, 4); say('מותר לרוקן', x + 24, 440, 42, C.text); }));
  if (k2 > 0) grp(k2, () => { rise(t, f - 0.2, () => { say('20% הם', x, 150, 46, C.text); say('חלק אחד מחמישה', x, 210, 46, C.c); }); rise(t, s - 2.2, () => say(ltr3('5 × 156'), x, 316, 72, C.text)); rise(t, s - 0.2, () => say(ltr3('= 780'), x, 420, 110, C.star, 'center', { shadow: 24 })); });
  if (t > S('b4') && k3 > 0) grp(k3, () => { rise(t, e8 - 0.2, () => num3('800', 'ואט-שעה', x, 200, C.star, 140)); rise(t, kg - 1.8, () => say('ליתיום-יון', x, 320, 44, C.ink2)); rise(t, kg - 0.2, () => num3('6', 'ק״ג', x, 416, C.text, 110)); });
  rise(t, nv - 0.3, () => { say('כאן לא משתמשים', x, 190, 50, C.ink2); say('אף פעם', x, 252, 50, C.ink2); glowArrow(620, 222, 770, 222, C.ink2, 4); }); rise(t, nv + 1.4, () => { say('רק כאן', x, 440, 50, C.c); glowArrow(520, 440, 770, 440, C.c, 5); });
  ask3(t, wh - 0.1, 'כמה גדולה הסוללה כולה?', { y: 548, end: S('b3') }); rule3(t, yr - 0.4, 'כך החלק הקטן חי שבע שנים', { y: 548 });
}

/* ------------------------------------------------------------------ C · is all well: the energy balance */
function a4_ten(t) {
  const c = cue('c1', 0), w = cue('c1', 1), fr = t > S('CQ') && t < S('c3') ? S('CQ') : t; tile3(t, S('c1') + 0.9, 860, 110, 360, 340, C.d, () => { dev3('cam', 1040, 214, 2.0, C.star); ctx.save(); ctx.globalAlpha *= 0.55 + 0.3 * Math.sin(fr * 5); circle(1040, 218, 72, C.star, 4); ctx.restore(); rise(t, c - 0.25, () => num3(ltr3('+10'), 'ואט', 1040, 336, C.d, 88)); say('נשאר דולק', 1040, 410, 36, C.ink2, 'center', { shadow: 0 }); });
  tile3(t, w - 2.2, 460, 110, 360, 340, C.c, () => { batt3(580, 150, 120, 200, 0.96, { col: C.c }); say('כמעט מלאה', 640, 410, 40, C.text, 'center', { shadow: 0 }); }); tile3(t, w - 0.5, 60, 110, 360, 340, C.c, () => { a4_craft(240, 216, 1.35); checkMark(240, 320, 1.9, C.c); say('הכול עובד', 240, 410, 40, C.text, 'center', { shadow: 0 }); });
  ask3(t, cue('c2', 0) - 0.4, 'יש כאן בעיה?', { end: S('c3') });
}
function a4_scale(t, y0, tilt, a, b, o) { // the balance: right pan what the shadow took (a), left pan what the panels gave back (b); Wh, 0.8 px each
  const L = 330, q = tilt * D2R, cx = 640; ctx.save(); ctx.strokeStyle = '#aab6ca'; ctx.lineCap = 'round'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(cx, y0); ctx.lineTo(cx, 470); ctx.moveTo(cx - 80, 474); ctx.lineTo(cx + 80, 474); ctx.stroke(); ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(cx - L * Math.cos(q), y0 - L * Math.sin(q)); ctx.lineTo(cx + L * Math.cos(q), y0 + L * Math.sin(q)); ctx.stroke(); dot(cx, y0, 15, '#e6ecf6'); ctx.restore();
  [[1, a, C.e, 'הצל לקח', o.ka], [-1, b, C.star, 'הלוחות החזירו', o.kb]].forEach(([s, v, col, n, k]) => { const x = cx + s * L * Math.cos(q), y = y0 + s * L * Math.sin(q), py = y + 200; line(x, y, x - 105, py, '#8d9ab3', 4); line(x, y, x + 105, py, '#8d9ab3', 4); ctx.save(); ctx.fillStyle = '#5b6883'; rrect(x - 124, py, 248, 14, 7); ctx.fill(); ctx.restore(); if (k > 0) grp(k, () => { batt3(x - 50, py - v * 0.8, 100, v * 0.8, 1, { col: col, r: 8 }); say(n, x, py + 46, 38, col); }); });
}
function a4_owe(t) {
  const c0 = cue('c3', 0), c1 = cue('c3', 1), ka = lin(t, S('c3') + 0.9, 0.5), kb = lin(t, c0 + 0.9, 0.5); let tl = 9 * io(t, S('c3') + 1.0, 0.7); tl = mixN(tl, 3.5, io(t, c0 + 1.0, 0.9)); rise(t, S('c3') + 0.05, () => { head('בכל הקפה', 640, 70, 80, C.text); a4_scale(t, 170, tl, 162, 146, { ka: ka, kb: kb }); }); rise(t, c1 - 0.2, () => pill3('קצת פחות', 310, 540, C.d, { size: 46 }));
}
function a4_fall(t) {                     // the charge at 250 W, orbit by orbit: first the first orbits from close by, then the whole three days
  const lo = cue('c4', 0), dk = cue('c4', 1), M = N3.soc(250, 70), pts = M.pts.map(([o, v]) => [o * A4H, v]), len = pts[pts.length - 1][0], z = io(t, lo + 0.9, 1.6), xm = mixN(7.5, 84, z * z), P = plot3({ x0: 130, y0: 110, x1: 860, y1: 424, xmin: 0, xmax: xm, ymin: mixN(0.72, 0, z), ymax: 1.03 }), near = 7 * seg3(t, S('c4') + 0.2, lo + 0.7), H1 = Math.max(near, len * seg3(t, lo + 1.0, dk + 0.1)), vis = pts.filter((q) => q[0] <= H1), w = 1070, off = t > dk;
  rise(t, S('c4') + 0.02, () => { P.frame('ימים', 'הטעינה בסוללה'); [24, 48, 72].forEach((h) => { if (h < xm) P.tick(h, String(h / 24), 'x'); }); [0, 0.5, 0.8, 1].forEach((v) => { if (P.Y(v) <= P.y1 + 1 && (v !== 0.8 || z < 0.4)) P.tick(v, Math.round(v * 100) + '%', 'y'); }); if (vis.length > 1) P.path(vis, C.d, mixN(6, 3.5, z)); const e = vis[vis.length - 1] || pts[0]; ctx.save(); ctx.shadowColor = C.d; ctx.shadowBlur = 18 * K; dot(P.X(e[0]), P.Y(e[1]), 11, C.d); ctx.restore(); });
  const kN = lin(t, lo - 0.9, 0.4) * (1 - z); if (kN > 0) grp(kN, () => { const Q = []; for (let i = 0; i < 4; i++) { const n = pts.find((q) => q[0] >= (i + M.us) * A4H - 1e-6); if (n && n[0] <= H1) Q.push(n); } P.path(Q, '#ffffff', 3, 1, { dash: [9, 8] }); Q.forEach((n) => dot(P.X(n[0]), P.Y(n[1]), 8, '#ffffff')); });
  rise(t, lo - 0.6, () => { say('כל לילה מתחיל', w, 170, 42, C.text); say('קצת נמוך יותר', w, 226, 46, C.star); }); rise(t, dk - 0.3, () => { num3('3', 'ימים', w, 350, C.d, 120); }); rule3(t, dk + 0.5, 'הלוויין נכבה', { col: C.d, mark: 0, y: 552 });
}
function a4_level(t) { const b = cue('c5', 0), e = cue('c5', 1); rise(t, S('c5') + 0.02, () => a4_scale(t, 190, 3.5 * (1 - io(t, b - 0.2, 0.9)), 162, mixN(146, 162, io(t, b - 0.2, 0.9)), { ka: 1, kb: 1 })); rise(t, b - 0.3, () => head('מאזן האנרגיה', 640, 84, 104, C.c)); rule3(t, e - 0.4, 'חייב להיסגר בכל הקפה'); }
function a4_watch(t) {
  const en = cue('c6', 0), f = cue('c6', 1), P = plot3({ x0: 130, y0: 120, x1: 860, y1: 412, xmin: 0, xmax: 8 * A4H, ymin: 0, ymax: 1.04 }), M = N3.soc(240, 8), pts = M.pts.map(([o, v]) => [o * A4H, v]), H1 = 8 * A4H * seg3(t, S('c6') + 0.3, en + 0.5), w = 1070;
  rise(t, S('c6') + 0.02, () => { for (let i = 0; i < 8; i++) { ctx.fillStyle = rgba(C.e, 0.20); ctx.fillRect(P.X((i + M.us) * A4H), P.y0, P.X((i + 1) * A4H) - P.X((i + M.us) * A4H), P.y1 - P.y0); } P.frame('שעות', 'הטעינה בסוללה'); [3, 6, 9, 12].forEach((v) => P.tick(v, String(v), 'x')); [0, 0.5, 1].forEach((v) => P.tick(v, Math.round(v * 100) + '%', 'y')); const vis = pts.filter((q) => q[0] <= H1); if (vis.length > 1) P.path(vis, C.c, 6);
    for (let i = 0; i < 8; i++) { const h = (i + M.us) * A4H, k = lin(t, en - 0.3 + i * 0.08, 0.3); if (h <= H1 + 0.01 && k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; const bt = bump3(t, f - 0.2 + i * 0.1, 0.7); dot(P.X(h), P.Y(1), 10 + 6 * bt, C.star); ctx.restore(); } } });
  rise(t, en - 0.3, () => { say('בסוף קטע האור', w, 190, 42, C.star); }); rise(t, f - 0.3, () => say('100%', w, 300, 120, C.c, 'center', { shadow: 24 })); note3('בצל: הפסים הסגולים', w, 420); rule3(t, f + 0.5, 'חוזרים ל-100% בכל הקפה', { y: 552 });
}

/* ------------------------------------------------------------------ E, F · now you, from memory */
function a4_rec1(t) {
  const c = cue('e1', 0), an = cue('e2', 0) - 0.25, k = io(t, an, 0.4), fr = t > S('EQ') && t < an ? S('EQ') : t; rise(t, S('e1') + 0.1, () => head('עכשיו תורכם, בלי להסתכל אחורה', 640, 92, 84, C.star));
  rise(t, S('e1') + 1.6, () => { a4_moon(958, 250, 40); const z = 1; batt3(890, 330, 130, 62, z, { col: C.e }); say('לילה אחד', 955, 432, 40, C.text); }); rise(t, c - 0.7, () => { const lv = k > 0 ? 1 - 0.2 * (0.5 - 0.5 * Math.cos((t - an) * 2.6)) : 1; batt3(270, 164, 130, 5 * 46, lv, { col: k > 0 ? C.c : C.star, marks: [0.2, 0.4, 0.6, 0.8] }); say('הסוללה', 335, 432, 40, C.text); if (k <= 0) say('פי 5', 520, 280, 84, C.star, 'center', { shadow: 24 }); });
  if (k > 0) rise(t, an + 0.1, () => { say('20%', 500, 210, 72, C.c); say('בכל לילה', 500, 270, 38, C.text); }); ask3(t, c + 0.3, 'למה פי חמישה?', { end: an }); rule3(t, an + 0.1, 'מרוקנים מעט, והיא חיה הרבה זמן');
}
function a4_rec2(t) {
  const c = cue('f1', 0), an = cue('f2', 0) - 0.25, k = io(t, an, 0.4), h = 2.5, yb = 420; rise(t, S('f1') + 0.05, () => head('ועוד אחת', 640, 82, 96, C.star));
  [[1000, 100, 'הצל לוקח', C.e, S('f1') + 0.9], [720, 95, 'הלוחות מחזירים', C.star, c - 0.3]].forEach(([x, v, n, col, a]) => rise(t, a, () => { bar3(x, yb, 130, v * h * io(t, a, 0.6), col); say(String(v), x, yb - v * h / 2, 60, NAVY, 'center', { shadow: 0 }); say(n, x, 460, 38, col); }));
  rise(t, c - 0.2, () => { batt3(210, 160, 150, 260, k > 0 ? mixN(1, 0.0, io(t, an, 1.8)) : 1, { col: k > 0.3 ? C.d : C.c }); say('הסוללה', 285, 460, 38, C.text); }); ask3(t, c + 0.7, 'איך זה ייגמר?', { end: an }); rule3(t, an + 0.1, 'בסוללה ריקה', { col: C.d, mark: 0 });
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, s3 = a4_sky(3), s5 = a4_sky(5), s4 = a4_sky(4);
    scene(t, 0, q('s2'), a4_title, a4_titleTop, { first: 1 });
    scene(t, q('s2'), q('a1'), s3, a4_way, D);
    scene(t, q('a1'), q('a3'), s3, a4_two, D);
    scene(t, q('a3'), q('a4'), s3, a4_day, D);
    scene(t, q('a4'), q('a5'), s5, a4_cell, D);
    scene(t, q('a5'), q('a6'), s3, a4_depth, D);
    scene(t, q('a6'), q('b1'), s3, a4_life, D);
    scene(t, q('b1'), q('b2'), s5, a4_loss, D);
    scene(t, q('b2'), q('c1'), s5, a4_fifth, D);
    scene(t, q('c1'), q('c3'), s3, a4_ten, D);
    scene(t, q('c3'), q('c4'), s3, a4_owe, D);
    scene(t, q('c4'), q('c5'), s3, a4_fall, D);
    scene(t, q('c5'), q('c6'), s3, a4_level, D);
    scene(t, q('c6'), q('e1'), s3, a4_watch, D);
    scene(t, q('e1'), q('f1'), s4, a4_rec1, D);
    scene(t, q('f1'), q('g1'), s4, a4_rec2, D);
    scene(t, q('g1'), DUR + 5, s4, (z) => close3(z, 'g1', END3), D);
    steps3(t, [['a1', 'b1', 'שאלה 1 מתוך 3'], ['b1', 'c1', 'שאלה 2 מתוך 3'], ['c1', 'e1', 'שאלה 3 מתוך 3']]); thinks3(t);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
