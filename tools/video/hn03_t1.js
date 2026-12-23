/* Space engineering, chapter 3, topic 1 video ("how much power, and when there is Sun"), second version, built by METHOD.md: three
   questions with quiet time to think, one worked example each, a recall at the end. On hq.js, space3d.js and hn03_kit.js. Rows and cue
   words: hn03_t1_script.py. Every word on screen is Hebrew in every narration language, so the words here are laid out from the right,
   without L2() and X(); only cues and row times drive the pictures, never the seconds of one voice.
   Computed or true to scale: the hours of the day rings, the blocks of the averaging graphs (area = energy, it does not change), the
   bars of the budget, the orbit at 700 km with its shadow, 35 minutes out of an hour, the size of the geostationary orbit.
   Names here start with a1_. */
'use strict';
const ltr3 = (s) => '\u2066' + s + '\u2069';
const a1_sky = (k) => (t) => skyBack(t, { key: k });

/* ------------------------------------------------------------------ S · the question of the topic, and the way there */
function a1_title(t) { fly3(t, { night: io(t, cue('s1', 0) - 0.3, 1.0), sat: { dy: 60 }, earth: { dy: 30 } }); }
function a1_titleTop(t) { title3(t, 'פרק 3 · נושא 1', 'כמה חשמל צריך?', 'ומה קורה כשאין שמש?', cue('s1', 0) - 1.6); }
function a1_way(t) {
  const c = cue('s2', 0), D = [[C.a, 'מי צורך יותר?'], [C.star, 'כמה צריך בממוצע?'], [C.e, 'למה צריך סוללה?']]; rise(t, S('s2') + 0.1, () => head('שלוש שאלות', 640, 108, 110, C.text));
  D.forEach(([col, s], i) => { const x = 1040 - i * 400; tile3(t, S('s2') + 0.55 + i * 0.35, x - 180, 200, 360, 240, col, () => { badge(i + 1, x, 278, 40, col); say(s, x, 382, fitText(s, 320, 40), C.text, 'center', { shadow: 0 }); }); });
  rise(t, c - 1.6, () => { circle(820, 540, 26, 'rgba(180,195,225,.28)', 8); const q = ((t - c + 1.6) / 7) % 1; ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(820, 540, 26, -Math.PI / 2, -Math.PI / 2 + TAU3 * (1 - q)); ctx.stroke(); ctx.restore(); say('ולפני כל תשובה: זמן לחשוב', 770, 541, 40, C.star, 'right'); });
}

/* ------------------------------------------------------------------ A · power and energy */
function a1_q1(t) {
  const c = [cue('a1', 0), cue('a1', 1)];
  [['מנורה', '10', 24, 'יממה שלמה', C.star], ['תנור', '200', 1, 'שעה אחת', HEAT]].forEach(([n, w, h, s, col], i) => { const x = 930 - i * 580, t0 = i ? c[1] - 0.7 : S('a1') + 0.9;
    tile3(t, t0, x - 270, 80, 540, 390, col, () => { if (i) heater3(x + 130, 205, 0.95, io(t, t0 + 0.2, 0.8)); else bulb3(x + 130, 196, 1.2, io(t, t0 + 0.2, 0.6)); say(n, x + 130, 336, 42, C.text, 'center', { shadow: 0 }); rise(t, c[i] - 0.15, () => num3(w, 'ואט', x + 130, 408, C.a, 78));
      const t1 = c[i] + (i ? 0.75 : 0.9); rise(t, t1, () => { day3(x - 130, 205, 92, h, io(t, t1 + 0.1, 1.0), col); say(String(h), x - 130, 206, 60, C.text, 'center', { shadow: 0 }); say(s, x - 130, 350, 42, C.text, 'center', { shadow: 0 }); say('מתוך 24 שעות', x - 130, 402, 28, C.ink2, 'center', { shadow: 0, w: 600 }); }); }); });
  ask3(t, S('a2') + 0.05, 'מי מהם צורך יותר חשמל?');
}
function a1_tap(x, y, s, t, on) {         // a tap; (x, y) the mouth
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = ctx.createLinearGradient(0, -110, 0, 0); g.addColorStop(0, '#eef3fb'); g.addColorStop(1, '#77839b'); ctx.fillStyle = g; rrect(-190, -104, 120, 44, 8); ctx.fill(); ctx.beginPath(); ctx.moveTo(-80, -104); ctx.lineTo(-6, -104); ctx.quadraticCurveTo(24, -104, 24, -70); ctx.lineTo(24, 0); ctx.lineTo(-20, 0); ctx.lineTo(-20, -56); ctx.lineTo(-80, -56); ctx.closePath(); ctx.fill(); rrect(-62, -150, 14, 50, 4); ctx.fill(); rrect(-94, -162, 78, 20, 10); ctx.fillStyle = '#d6604a'; ctx.fill(); ctx.restore();
}
function a1_water(x, y0, y1, w, t, col) { if (y1 <= y0) return; ctx.save(); const g = ctx.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, rgba(col, 0.55)); g.addColorStop(0.45, mix(col, '#ffffff', 0.5)); g.addColorStop(1, rgba(col, 0.6)); ctx.fillStyle = g; ctx.shadowColor = col; ctx.shadowBlur = 14 * K; ctx.beginPath(); ctx.moveTo(x - w, y0); ctx.lineTo(x + w, y0); for (let y = y0; y <= y1; y += 8) ctx.lineTo(x + w * (0.9 + 0.12 * Math.sin(y * 0.07 - t * 16)), y); for (let y = y1; y >= y0; y -= 8) ctx.lineTo(x - w * (0.9 + 0.12 * Math.sin(y * 0.06 - t * 15 + 2)), y); ctx.fill(); ctx.restore(); }
function a1_bucket(x, y, s, lv, col) {    // a bucket, (x, y) the middle of its rim; lv its level
  const p = (u, v) => [x + (u * (150 - 34 * v)) * s, y + v * 210 * s]; const P = (a) => { ctx.beginPath(); a.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); };
  ctx.save(); P([p(-1, 0), p(1, 0), p(1, 1), p(-1, 1)]); ctx.fillStyle = 'rgba(12,20,44,.92)'; ctx.fill(); const v = 1 - clamp(lv); if (lv > 0) { P([p(-1, v), p(1, v), p(1, 1), p(-1, 1)]); const g = ctx.createLinearGradient(x - 150 * s, 0, x + 150 * s, 0); g.addColorStop(0, mix(col, '#000000', 0.3)); g.addColorStop(0.4, mix(col, '#ffffff', 0.2)); g.addColorStop(1, mix(col, '#000000', 0.35)); ctx.fillStyle = g; ctx.fill(); ctx.beginPath(); ctx.ellipse(x, p(0, v)[1], (150 - 34 * v) * s, 11 * s, 0, 0, 7); ctx.fillStyle = mix(col, '#ffffff', 0.4); ctx.fill(); }
  P([p(-1, 0), p(1, 0), p(1, 1), p(-1, 1)]); ctx.strokeStyle = '#c9d3e4'; ctx.lineWidth = 5 * s; ctx.lineJoin = 'round'; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y, 150 * s, 13 * s, 0, 0, 7); ctx.stroke(); ctx.restore();
}
function a1_pour(t) {                      // power is the flow, energy is what has gathered
  const p = S('a4'), e = S('a5'), open = io(t, p - 0.1, 0.5), lv = 0.74 * lin(t, p + 0.5, E('a5') - p - 1.2), y = 330, yw = y + (1 - lv) * 210, da = 0.4 + 0.6 * io(t, p - 0.3, 0.5) * (1 - 0.45 * window01(t, e - 0.1, E('a5') - 0.2, 0.4, 0.4)), de = 0.4 + 0.6 * io(t, e - 0.3, 0.5);
  a1_bucket(640, y, 1, lv, C.c); if (open > 0) a1_water(643, 170, mixN(170, yw, open), 17, t, C.a); a1_tap(640, 172, 1, t);
  slide(t, cue('a3', 0) - 0.15, () => { grp(t < p ? 1 : da, () => { head('הספק', 1010, 190, 128, C.a); if (t > p) { line(672, 232, 860, 232, hx(C.a, 'cc'), 3, [8, 8]); rise(t, p + 0.5, () => say('הקצב, כמו הזרימה', 1010, 292, 40, C.text)); rise(t, cue('a4', 1) - 0.15, () => pill3('נמדד בוואט', 1010, 376, C.star, { size: 42 })); } }); }, 60);
  slide(t, cue('a3', 1) - 0.15, () => { grp(t < e ? (t < p ? 1 : 0.4) : de, () => { head('אנרגיה', 270, 190, 128, C.c); if (t > e) { line(500, 470, 270, 470, hx(C.c, 'cc'), 3, [8, 8]); line(270, 470, 270, 424, hx(C.c, 'cc'), 3, [8, 8]); rise(t, e + 0.5, () => say('הכמות, כמו המים בדלי', 270, 292, 40, C.text)); rise(t, cue('a5', 1) - 0.15, () => pill3('נמדדת בוואט-שעה', 270, 376, C.star, { size: 42 })); } }); });
}
function a1_calc(t) {                      // power x time = energy, for the lamp and for the heater, column under column
  const xp = 905, xt = 640, xe = 268, xq = 486, up = 1 - io(t, S('a7') - 0.35, 0.6), c = cue('a6', 0), nine = S('a9'), hi = io(t, cue('a9', 0) - 0.3, 0.5);
  if (hi > 0) grp(hi, () => { ctx.save(); rrect(xt - 128, 66, 256, 424, 22); ctx.fillStyle = rgba(C.star, 0.13); ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
  ctx.save(); ctx.translate(0, 172 * up); ctx.translate(590, 124); ctx.scale(1 + 0.18 * up, 1 + 0.18 * up); ctx.translate(-590, -124); rise(t, S('a6') + 0.35, () => { head('אנרגיה', xe, 124, 104, C.c); }); rise(t, c - 0.8, () => { say('=', xq, 122, 64, C.text); head('הספק', xp, 124, 104, C.a); }); rise(t, c - 0.1, () => { say('×', 772, 122, 64, C.text); head('זמן', xt, 124, 104, C.star); }); ctx.restore();
  [['a7', '10', '24', 'שעות', '240', C.star], ['a8', '200', '1', 'שעה', '200', HEAT]].forEach(([id, w, h, u, wh, col], i) => { const y = 268 + i * 150, q = cue(id, 0); slide(t, S(id) + 0.05, () => { grp(t > nine + 0.2 && i ? 1 - 0.45 * io(t, nine + 0.2, 0.5) : 1, () => { glass(70, y - 62, 1140, 124, { a: 0.7, edge: rgba(col, 0.7) }); if (i) heater3(1130, y, 0.56, 1); else bulb3(1130, y - 12, 0.62, 1);
    rise(t, S(id) + 0.9, () => num3(w, 'ואט', xp, y, C.a, 72)); rise(t, q - 2.0, () => { say('×', 772, y, 52, C.text); num3(h, u, xt, y, C.star, 72); }); rise(t, q - 0.2, () => { say('=', xq, y, 52, C.text); num3(wh, 'ואט-שעה', xe, y, C.c, 84); }); }); }, 60); });
  rule3(t, cue('a9', 0) - 0.15, 'גם הזמן נחשב, לא רק ההספק', { y: 550 });
}

/* ------------------------------------------------------------------ B · the average, and the budget of our satellite */
const A1Q = [['cam', 'מצלמה', '200', 0.15, '15% מהזמן', C.star, 'b1'], ['att', 'בקרת מצב', '60', 1, 'כל הזמן', C.a, 'b2']];
function a1_ring(x, y, r, f, p, col) { circle(x, y, r, 'rgba(180,195,225,.28)', 24); if (p > 0) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 24; ctx.shadowColor = col; ctx.shadowBlur = 14 * K; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU3 * f * p); ctx.stroke(); ctx.restore(); } }
function a1_q2(t) {
  A1Q.forEach(([d, n, w, f, s, col, id], i) => { const x = 930 - i * 580, c0 = cue(id, 0), c1 = cue(id, 1); tile3(t, S('b1') + 1.3 + i * 0.4, x - 270, 80, 540, 390, col, () => { a1_ring(x + 132, 275, 100, f, io(t, c1 - 0.2, 0.9), col); dev3(d, x + 132, 275, 1.55, col); say(n, x - 122, 160, fitText(n, 250, 44), C.text, 'center', { shadow: 0 }); rise(t, c0 - 0.15, () => num3(w, 'ואט', x - 122, 268, C.text, 92)); rise(t, c1 - 0.15, () => say(s, x - 122, 376, 40, col, 'center', { shadow: 0 })); }); });
  ask3(t, S('b3') + 0.05, 'מי צורכת יותר בהקפה שלמה?');
}
const A1P = ['15%', '100%'];
function a1_avg(t) {                       // the same energy as a tall, short block and as a low, long one: width x height does not change
  const k = 1.2, L = 450, yb = 486, six = S('b6'), q6 = io(t, six + 0.2, 0.5), m = io(t, cue('b4', 0) - 1.3, 1.2) * (1 - io(t, six + 0.2, 0.9));
  A1Q.forEach(([d, n, w, f, s, col], i) => { const x0 = i ? 110 : 720, v = +w, a = i ? 0.35 + 0.65 * io(t, S('b5') - 0.1, 0.5) : 1, ww = i ? L : mixN(f * L, L, m), hh = (i ? v : v * f * L / ww) * k; rise(t, S('b4') + 0.15 + i * 0.25, () => grp(a, () => {
    dev3(d, x0 + L - 26, 196, 0.95, col); say(n, x0 + L - 70, 197, 36, C.text, 'right'); line(x0, yb, x0 + L, yb, C.ink2, 3); line(x0, yb, x0, 238, C.ink2, 3); say('הקפה אחת', x0 + L / 2, yb + 34, 28, C.ink2, 'center', { w: 600 });
    ctx.save(); ctx.fillStyle = col; ctx.shadowColor = hx(col, '99'); ctx.shadowBlur = 16 * K; ctx.fillRect(x0 + 2, yb - hh, ww - 2, hh); ctx.restore();
    if (!i) { if (m > 0) grp(m * 0.8, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([9, 8]); ctx.strokeRect(x0 + 2, yb - v * k, f * L, v * k); ctx.restore(); }); if (t < six) grp(1 - m, () => { num3('200', 'ואט', x0 + 180, 300, col, 56); }); rise(t, cue('b4', 0) - 0.2, () => grp(1 - q6, () => num3('30', 'ואט בממוצע', x0 + 268, yb - 92, col, 84))); }
    else rise(t, S('b5') + 1.2, () => grp(1 - q6, () => num3('60', 'ואט בממוצע', x0 + 225, yb - 132, col, 84))); if (t > six) rise(t, six + 0.9, () => say(A1P[i], x0 + (i ? L / 2 : 230), i ? yb - 140 : 350, 110, col)); })); });
  const w1 = 1 - lin(t, six - 0.2, 0.3); if (w1 > 0) grp(w1, () => { rise(t, cue('b4', 0) - 4.4, () => say(t < cue('b4', 0) - 0.2 ? ltr3('200 × 15% = ?') : ltr3('200 × 15% = 30'), 640, 98, 64, C.text)); }); 
  rise(t, cue('b5', 0) - 0.2, () => { grp(1 - q6, () => { head('פי 2', 640, 330, 120, C.c); }); });
  if (t > six) { rise(t, cue('b6', 0) - 0.2, () => head('מקדם פעולה', 640, 92, 112, C.star)); rise(t, six + 0.1, () => say('החלק מהזמן שבו המכשיר עובד', 640, 578, 40, C.text)); }
}
const A1D = [['comp', 40, 1, 'computer', 'מחשב'], ['att', 60, 1, 'attitude control', 'בקרת מצב'], ['rx', 10, 1, 'receiver', 'מקלט'], ['pow', 15, 1, 'power system', 'מערכת חשמל'], ['heat', 50, 0.6, 'heating', 'חימום'], ['cam', 200, 0.15, 'camera', 'מצלמה'], ['tx', 150, 0.1, 'transmitter', 'משדר']];
function a1_table(t) {
  const c = cue('b7', 0), all = cue('b7', 1), k = 1.25, xn = 1104, xb = 824; { const z = lin(t, c + 0.6, 0.6); rise(t, S('b7') + 0.1, () => { grp(1 - 2 * z, () => say('בזמן העבודה, בוואט', 700, 62, 32, C.ink2, 'center', { w: 600 })); grp(2 * z - 1, () => say('בממוצע, בוואט', 700, 62, 32, C.star, 'center')); }); }
  A1D.forEach(([d, w, f, en, he], i) => { const y = 122 + i * 68, t0 = S('b7') + 0.25 + i * 0.16, m = io(t, c + 0.7 + i * 0.12, 0.8), col = f === 1 ? C.a : i === 5 ? C.star : C.b, v = w * (1 + (f - 1) * m);
    slide(t, t0, () => { glass(480, y - 30, 730, 60, { r: 16, a: 0.74 }); dev3(d, 1168, y, 0.7, col); say(he, xn, y, fitText(he, 250, 32), C.text, 'right', { shadow: 0 }); ctx.save(); ctx.fillStyle = hx(col, '26'); rrect(xb - w * k, y - 14, w * k, 28, 8); ctx.fill(); ctx.fillStyle = col; rrect(xb - v * k, y - 14, Math.max(4, v * k), 28, 8); ctx.fill(); ctx.restore(); say(f3(v), xb - w * k - 14, y, 32, col, 'right', { shadow: 0 }); }, 60); });
  rise(t, all - 1.3, () => { say('ביחד, בממוצע', 250, 220, 44, C.ink2); num3(f3(200 * io(t, all - 1.2, 1.2)), 'ואט', 250, 340, C.star, 150); });
}
function a1_hbar(y, segs, k, x0) { let x = x0; segs.forEach(([v, col, a]) => { if (v <= 0) return; const w = v * k; grp(a === undefined ? 1 : a, () => { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = hx(col, '88'); ctx.shadowBlur = 16 * K; ctx.fillRect(RX(x, w), y, w, 78); ctx.restore(); }); x += w; }); return x; }
function a1_margin(t) {
  const k = 3.6, c = cue('b8', 0), d = cue('b8', 1), p = io(t, c - 0.1, 0.8), xr = 1072, y = 240;
  rise(t, S('b8') + 0.1, () => say('הערכות ראשונות כמעט תמיד גדלות', 640, 112, 48, C.text));
  rise(t, S('b8') + 0.3, () => { ctx.save(); ctx.shadowBlur = 16 * K; ctx.shadowColor = hx(C.a, '88'); ctx.fillStyle = C.a; ctx.fillRect(xr - 200 * k, y, 200 * k, 92); ctx.fillStyle = C.star; ctx.shadowColor = hx(C.star, '88'); ctx.fillRect(xr - 200 * k - 40 * k * p, y, 40 * k * p, 92); ctx.restore(); say('הממוצע: 200', xr - 100 * k, y + 47, 42, NAVY, 'center', { shadow: 0 }); if (p > 0.6) say('40', xr - 220 * k, y + 47, 42, NAVY, 'center', { shadow: 0 }); });
  rise(t, c - 0.1, () => { say('מרווח 20%', xr - 220 * k, y - 34, 36, C.star); }); rise(t, d - 0.2, () => { num3('240', 'ואט', 640, 440, C.star, 150); }); rise(t, d + 0.5, () => say('לפי המספר הזה מתכננים', 640, 552, 42, C.text));
}
function a1_budget(t) {
  const c = cue('b9', 0); rise(t, c - 0.5, () => { glass(340, 66, 600, 210, { a: 0.86, edge: C.star, lw: 3 }); head('תקציב ההספק', 640, 128, 100, C.star); num3('240', 'ואט', 640, 220, C.text, 76); });
  [['הלוחות', C.star], ['הסוללה', C.c], ['הוויסות והחלוקה', C.e]].forEach(([s, col], i) => { const x = 1040 - i * 400, t0 = c + 1.9 + i * 0.45, p = u01(t, t0 - 0.2, 0.5); if (p > 0) glowArrow(640 + (1 - i) * 170, 290, 640 + (1 - i) * 170 + ((1 - i) * 230) * p, 290 + 66 * p, col, 6);
    tile3(t, t0, x - 170, 370, 340, 216, col, () => { if (i === 0) panel3(x - 85, 392, 170, 100, 5, 3, {}); if (i === 1) batt3(x - 34, 398, 68, 100, 0.75, { col: C.c }); if (i === 2) { flow3([[x + 96, 444], [x + 26, 444], [x + 26, 412], [x - 60, 412]], t, C.star, { w: 4, r: 4.5, gap: 34, v: 70 }); flow3([[x + 26, 444], [x + 26, 478], [x - 60, 478]], t + 0.2, C.star, { w: 4, r: 4.5, gap: 34, v: 70 }); dev3('comp', x - 88, 412, 0.7, C.a); dev3('cam', x - 88, 478, 0.7, C.a); } say(s, x, 546, fitText(s, 300, 40), col, 'center', { shadow: 0 }); }); });
}

/* ------------------------------------------------------------------ C · there is plenty of light, so why a battery? */
function a1_sqm(t) {
  G3.earth({ cam: [0.2, 0.9, 3.1], look: [SX(-0.95), 1.05, 0], fov: 38, spin: 0.9 + 0.01 * t, sun: [SX(-0.7), 0.5, 0.5] });
}
function a1_sqmTop(t) {
  shade(0.75, 'end'); const c = cue('c1', 0), sx = 1170, sy = 110, px = 720, py = 290, p = io(t, S('c1') + 0.6, 0.9), two = S('c2'), q = cue('c2', 0); sunGlow(sx, sy, 40, 1);
  for (let i = 0; i < 5; i++) { const o = (i - 2) * 46, x0 = sx - 90 + o * 0.42, y0 = sy + 60 + o * 0.8; glowLine(x0, y0, x0 + (px - sx + 90) * p, y0 + (py - sy - 60) * p, rgba(C.star, 0.75), 4, 1, [20, 14], -Math.min(t, S('CQ')) * 90); }
  rise(t, S('c1') + 0.3, () => { ctx.save(); ctx.translate(px, py); ctx.transform(1, 0.28, 0, 1, 0, 0); panel3(-86, -100, 172, 200, 1, 1, { edge: C.star, lw: 5 }); ctx.restore(); say('מטר רבוע אחד', px, py + 158, 36, C.text); });
  rise(t, c - 0.15, () => { num3(f3(1361 * io(t, c - 0.1, 0.8)), 'ואט', 330, 160, C.star, 140); say('של אור', 330, 250, 42, C.text); });
  rise(t, two + 0.35, () => { num3('240', 'ואט', 330, 350, C.a, 92); say('זה כל מה שהלוויין צריך', 330, 424, 36, C.text); }); ask3(t, q - 1.9, 'אז למה צריך גם סוללה?');
}

/* ------------------------------------------------------------------ D · the shadow, and what must wait in the battery */
function a1_shadow(t) { const st = orbit3(t, { u: -2.5 + (t - S('d1')) * 0.52, beta: 0, yaw: -6, tilt: 8, cone: io(t, cue('d1', 0) - 0.4, 0.6), dx: 190, dy: -20, fov: 33 }); return st; }
function a1_shadowTop(t) {
  const x = 270; sunGlow(24, 190, 28, 1); shade(0.3, 'end'); const two = S('d2'), w1 = 1 - lin(t, two - 0.1, 0.3), w2 = lin(t, two, 0.3), a = cue('d2', 0), b = cue('d2', 1);
  if (w1 > 0) grp(w1, () => { rise(t, cue('d1', 0) - 0.15, () => head('הצל', x, 230, 150, C.e)); rise(t, cue('d1', 0) + 2.9, () => say('כמעט בכל הקפה', x, 350, 46, C.text)); });
  if (w2 > 0) grp(w2, () => { rise(t, two + 0.6, () => num3('99', 'דקות להקפה', x, 120, C.b, 92)); const y = 200, L = 440, xs = x - L / 2, wd = L * 35 / 98.6, p = io(t, a - 0.2, 0.7); rise(t, two + 0.8, () => { ctx.save(); rrect(xs, y, L, 58, 14); ctx.fillStyle = hx(C.star, 'cc'); ctx.fill(); ctx.clip(); ctx.fillStyle = C.e; ctx.fillRect(xs + L - wd * p, y, wd * p, 58); ctx.restore(); });
    rise(t, a - 0.1, () => num3('35', 'דקות בחושך', x, 344, C.e, 100)); rise(t, b - 0.3, () => head('בערך שליש', x, 474, 112, C.text)); });
}
function a1_store(t) {                     // 240 W for 35 minutes: the clock's wedge and the bar of one hour say the same thing
  const four = S('d4'), c = cue('d3', 0), w = cue('d4', 0), f = 35 / 60, p = io(t, four + 0.2, 1.6);
  tile3(t, c - 2.2, 850, 78, 350, 250, C.a, () => { say('הספק', 1025, 122, 36, C.ink2, 'center', { shadow: 0 }); num3('240', 'ואט', 1025, 216, C.a, 104); });
  tile3(t, c - 0.5, 465, 78, 350, 250, C.star, () => { clockFace(730, 203, 68, 2100, { second: false, col: C.a, wedge: [0, 35 * io(t, c - 0.1, 0.9)] }); say('35', 570, 178, 84, C.star, 'center', { shadow: 0 }); say('דקות', 570, 250, 38, C.text, 'center', { shadow: 0 }); }); rise(t, c - 0.5, () => { ctx.save(); dot(832, 203, 27, NAVY); ctx.restore(); say('×', 832, 201, 56, C.text); });
  tile3(t, c + 0.4, 80, 78, 350, 250, C.c, () => { batt3(330, 120, 74, 160, t < w - 0.3 ? 0.05 : 0.05 + 0.6 * io(t, w - 0.3, 1.0), { col: C.c }); if (t < w - 0.25) qm(200, 203, 130, C.c, 1); else rise(t, w - 0.25, () => { say('140', 200, 180, 92, C.c, 'center', { shadow: 0 }); say('ואט-שעה', 200, 256, 38, C.text, 'center', { shadow: 0 }); }); }); rise(t, c + 0.4, () => { dot(447, 203, 27, NAVY); say('=', 447, 201, 56, C.text); });
  rise(t, c + 0.7, () => { const x = 190, L = 900, y = 404; say('בשעה שלמה: 240 ואט-שעה', 640, y - 32, 32, C.ink2, 'center', { w: 600 }); ctx.save(); rrect(x, y, L, 54, 14); ctx.fillStyle = 'rgba(14,24,52,.92)'; ctx.fill(); ctx.clip(); ctx.fillStyle = C.c; ctx.fillRect(x + L - L * f * p, y, L * f * p, 54); ctx.restore(); ctx.save(); rrect(x, y, L, 54, 14); ctx.strokeStyle = '#c9d3e4'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); line(x + L / 2, y, x + L / 2, y + 54, 'rgba(230,238,255,.75)', 3, [7, 6]); if (p > 0.5) grp((p - 0.5) * 2, () => say('35 דקות', x + L - L * f / 2, y + 28, 34, NAVY, 'center', { shadow: 0 })); });
  if (t < four + 0.2) grp(1 - lin(t, four - 0.1, 0.3), () => ask3(t, S('d3') + 0.1, 'כמה אנרגיה צריכה לחכות בסוללה?')); rule3(t, cue('d4', 1) - 1.6, '140 ואט-שעה, ושוב בכל הקפה');
}
function a1_geo(t) {
  skyBack(t, { key: 6 }); const cx = X(440), cy = 316, r = 38, R = 251.6; globeStill('polar3', cx, cy, r, { cam: [0, 3.2, 0.5], up: [0, 0, -1], sun: [-1, 0.25, 0], fov: 38 }); sunGlow(HE ? 470 : 24, cy, HE ? 0.01 : 24, HE ? 0 : 1);
  ctx.save(); const g = ctx.createLinearGradient(cx, 0, cx + 420, 0); g.addColorStop(0, rgba(C.e, 0.4)); g.addColorStop(1, rgba(C.e, 0.06)); ctx.fillStyle = g; ctx.fillRect(cx + 4, cy - r, 420, 2 * r); ctx.restore(); const d = Math.asin(r / R), p = io(t, cue('d5', 0) - 0.3, 1.0);
  ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 4; ctx.shadowColor = C.b; ctx.shadowBlur = 8 * K; ctx.beginPath(); ctx.arc(cx, cy, R, d, d + (TAU3 - 2 * d) * p); ctx.stroke(); if (p >= 1) { ctx.strokeStyle = C.e; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy, R, -d, d); ctx.stroke(); } ctx.restore();
  if (p >= 1) { const a = 0.75 - (t - cue('d5', 0) - 0.7) * 0.16, dk = Math.abs(a) < d; ctx.save(); ctx.shadowColor = dk ? C.e : C.star; ctx.shadowBlur = 22 * K; dot(cx + R * Math.cos(a), cy + R * Math.sin(a), 11, dk ? C.e : C.star); ctx.restore(); }
}
function a1_geoTop(t) {
  const x = 270, a = cue('d5', 0), b = cue('d5', 1); rise(t, a - 0.1, () => head('גאוסטציונרי', x, 110, 100, C.b)); rise(t, b - 2.7, () => num3('90', 'צללים בשנה', x, 250, C.text, 100)); rise(t, b - 0.35, () => { say('עד', x, 354, 38, C.ink2); num3('70', 'דקות כל אחד', x, 436, C.e, 110); }); note3('המרחקים בקנה מידה', 840, 594);
}
function a1_need(t) {
  const c = [cue('d6', 0), cue('d6', 1)]; rise(t, S('d6') + 0.1, () => head('מערכת חשמל צריכה', 640, 92, 96, C.text));
  [['מקור', 'לזמן האור', C.star], ['אגירה', 'לזמן החושך', C.c]].forEach(([n, s, col], i) => { const x = 930 - i * 580; tile3(t, c[i] - 0.35, x - 260, 170, 520, 410, col, () => { if (i) { batt3(x - 60, 212, 120, 170, 0.8, { col: C.c }); } else { sunDisc3(x + 170, 236, 34); panel3(x - 160, 230, 250, 146, 5, 3, {}); photon3(x + 140, 256, x + 40, 300, (t * 0.55) % 1, C.star, { amp: 9, w: 5 }); } head(n, x, 454, 116, col); say(s, x, 538, 42, C.text, 'center', { shadow: 0 }); }, { on: 0.6 }); });
}

/* ------------------------------------------------------------------ E, F · now you, from memory */
function a1_rec1(t) {
  const c = cue('e1', 0), an = cue('e2', 0) - 0.15, k = io(t, an, 0.4); rise(t, S('e1') + 0.1, () => head('עכשיו תורכם, בלי להסתכל אחורה', 640, 112, 88, C.star));
  tile3(t, S('e1') + 2.2, 760, 190, 440, 330, C.c, () => { batt3(1050, 232, 100, 230, 0.8, { col: C.c }); say('800', 890, 330, 116, C.text, 'center', { shadow: 0 }); if (k > 0) grp(k, () => say('ואט-שעה', 890, 420, 42, C.c, 'center', { shadow: 0 })); else say('?', 890, 420, 60, C.star, 'center', { shadow: 0 }); });
  ['ואט', 'ואט-שעה'].forEach((s, i) => rise(t, c - 0.3 + i * 0.5, () => { const y = 262 + i * 176; grp(i ? 1 : 1 - 0.65 * k, () => { glass(110, y - 68, 560, 136, { a: 0.86, r: 30, edge: i && k > 0 ? C.c : C.ink2, lw: 2 + (i ? 2.5 * k : 0) }); say(s, 390, y, 64, i && k > 0 ? C.c : C.text, 'center', { shadow: 0 }); if (i && k > 0) grp(k, () => checkMark(170, y, 3, C.c)); }); }));
  rise(t, an + 1.0, () => say('זו כמות', 390, 560, 44, C.c));
}
function a1_rec2(t) {
  const an = cue('f2', 0) - 0.15; rise(t, S('f1') + 0.05, () => head('ועוד אחת', 640, 100, 96, C.star)); tile3(t, S('f1') + 0.4, 250, 180, 780, 230, C.b, () => { dev3('tx', 930, 296, 2.1, C.b); num3('150', 'ואט', 690, 296, C.text, 104); rise(t, S('f1') + 2.6, () => { say('10%', 390, 272, 80, C.b, 'center', { shadow: 0 }); say('מהזמן', 390, 344, 38, C.text, 'center', { shadow: 0 }); }); });
  if (t < an + 0.3) grp(1 - lin(t, an, 0.25), () => ask3(t, cue('f1', 0) - 1.2, 'כמה המשדר מוסיף לממוצע?', { y: 510 })); rise(t, an, () => { num3('15', 'ואט', 640, 490, C.c, 130); say(ltr3('150 × 10% = 15'), 640, 578, 40, C.text); });
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, s3 = a1_sky(3), s5 = a1_sky(5);
    scene(t, 0, q('s2'), a1_title, a1_titleTop, { first: 1 });
    scene(t, q('s2'), q('a1'), s3, a1_way, D);
    scene(t, q('a1'), q('a3'), s3, a1_q1, D);
    scene(t, q('a3'), q('a6'), s3, a1_pour, D);
    scene(t, q('a6'), q('b1'), s3, a1_calc, D);
    scene(t, q('b1'), q('b4'), s5, a1_q2, D);
    scene(t, q('b4'), q('b7'), s5, a1_avg, D);
    scene(t, q('b7'), q('b8'), s5, a1_table, D);
    scene(t, q('b8'), q('b9'), s5, a1_margin, D);
    scene(t, q('b9'), q('c1'), s5, a1_budget, D);
    scene(t, q('c1'), q('d1'), a1_sqm, a1_sqmTop, D);
    scene(t, q('d1'), q('d3'), a1_shadow, a1_shadowTop, D);
    scene(t, q('d3'), q('d5'), s3, a1_store, D);
    scene(t, q('d5'), q('d6'), a1_geo, a1_geoTop, D);
    scene(t, q('d6'), q('e1'), s3, a1_need, D);
    scene(t, q('e1'), q('f1'), a1_sky(4), a1_rec1, D);
    scene(t, q('f1'), q('g1'), a1_sky(4), a1_rec2, D);
    scene(t, q('g1'), DUR + 5, a1_sky(4), (z) => close3(z, 'g1', { rows: [[C.star, 'היה קל?', 'הבוחן מחכה בתחתית העמוד'], [C.a, 'רוצים לאט יותר?', 'הטקסט עובר על כל שלב, עם סימולציות']] }), D);
    steps3(t, [['a1', 'b1', 'שאלה 1 מתוך 3'], ['b1', 'c1', 'שאלה 2 מתוך 3'], ['c1', 'e1', 'שאלה 3 מתוך 3']]); thinks3(t);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
