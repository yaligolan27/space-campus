/* Space engineering, chapter 3, topic 1 summary video ("how much power, and when there is Sun"): the scenes, on hq.js, space3d.js and
   hn03_kit.js. Rows and cue words: hn03_t1_script.py. Times are row starts S(), cues or row ends. Computed or true to scale: the budget's
   bars, the squares of light of c3, the orbit at 700 km with its shadow, the minutes of shadow by the beta angle (N3.shadow), the size of the
   geostationary orbit, the shadows of a 4 m tree at 6:20 and at 10:30 in d4. Names here start with a1_. */
'use strict';

/* ------------------------------------------------------------------ S, A · power and energy */
function a1_title(t) { fly3(t, { night: io(t, cue('s1', 0) - 0.3, 1.0), sat: { dy: 60 }, earth: { dy: 30 } }); }
function a1_titleTop(t) { title3(t, L2('Chapter 3 · Topic 1 · Summary', 'פרק 3 · נושא 1 · סיכום'), L2('How much power?', 'כמה חשמל צריך?'), L2('And how long without the Sun?', 'וכמה זמן בלי שמש?'), cue('s1', 0) - 0.6); }
const a1_sky = (k) => (t) => skyBack(t, { key: k });
function a1_two(t) {
  const D = [[C.a, L2('Power', 'הספק'), L2('a rate', 'קצב'), L2('watts', 'ואט'), 340], [C.c, L2('Energy', 'אנרגיה'), L2('an amount', 'כמות'), L2('watt-hours', 'ואט-שעה'), 940]];
  rise(t, S('a1') + 0.1, () => say(L2('Two words, two things', 'שתי מילים, שני דברים'), 640, 80, 40, C.ink2));
  D.forEach(([col, n, w, u, x0], i) => { const x = X(x0), c = cue('a1', i); tile3(t, c - 0.3, x - 260, 140, 520, 420, col, () => { head(n, x, 232, fit(n, 460, 124), col); say(w, x, 336, 50, C.text, 'center', { shadow: 0 });
    if (i === 0) { const q = t - c; for (let k = 0; k < 9; k++) { const p = ((q * 0.9 + k / 9) % 1); grp(Math.sin(Math.PI * p), () => glowArrow(x - 210 + 380 * p, 412, x - 170 + 380 * p, 412, col, 6)); } } else { const p = io(t, c, 1.4); ctx.save(); rrect(x - 170, 392, 340, 40, 20); ctx.fillStyle = 'rgba(8,14,32,.9)'; ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(HE ? x + 170 - 340 * p : x - 170, 392, 340 * p, 40); ctx.restore(); ctx.save(); rrect(x - 170, 392, 340, 40, 20); ctx.strokeStyle = '#c9d3e4'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
    say(u, x, 506, 56, C.star, 'center', { shadow: 0 }); }); });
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
function a1_pour(t) {
  const x = 640, c0 = cue('a2', 0), c1 = cue('a2', 1), lv = 0.08 + 0.62 * lin(t, S('a2') + 0.5, E('a2') - S('a2')), y = 340, yw = y + (1 - lv) * 210; a1_bucket(x, y, 1, lv, C.c); a1_water(x + 3, 170, yw, 17, t, C.a); a1_tap(x, 172, 1, t);
  slide(t, c0 - 0.15, () => { const a = X(1000), s = L2('Power', 'הספק'); line(X(676), 236, X(860), 236, hx(C.a, 'cc'), 3, [8, 8]); head(s, X(880), 214, 86, C.a, AL('left')); say(L2('the flow, in watts', 'הזרימה, בוואט'), X(880), 280, 34, C.text, AL('left')); });
  slide(t, c1 - 0.15, () => { const s = L2('Energy', 'אנרגיה'); line(X(480), 470, X(410), 470, hx(C.c, 'cc'), 3, [8, 8]); head(s, X(390), 440, 86, C.c, AL('right')); const w = L2('the water, in watt-hours', 'המים, בוואט-שעה'); say(w, X(390), 506, fitText(w, 340, 34), C.text, AL('right')); }, 60);
}
function a1_dev(t) {
  const c = [cue('a3', 0), cue('a3', 1)]; rise(t, S('a3') + 0.05, () => { bulb3(X(180), 300, 1.35, 1); num3('60', L2('watts', 'ואט'), X(180), 500, C.a, 76); });
  [[L2('1 hour', 'שעה אחת'), 60, 1], [L2('10 minutes', '10 דקות'), 10, 1 / 6]].forEach(([n, wh, f], i) => { const y = 84 + i * 256, t0 = c[i] - 0.35, x0 = RX(380, 840); tile3(t, t0, x0, y, 840, 232, i ? C.star : C.c, () => { const p = io(t, t0 + 0.25, 1.0), x = X(500); clockFace(x, y + 116, 78, 0, { second: false, col: C.a, wedge: [0, 60 * f * p] }); say(n, X(610), y + 116, fitText(n, 220, 44), C.text, AL('left'), { shadow: 0 }); batt3(X(900) - 36, y + 48, 72, 140, f * p * 0.98, { col: i ? C.star : C.c }); num3(String(Math.round(wh * p)), L2('Wh', 'ואט-שעה'), X(HE ? 1088 : 1078), y + 116, i ? C.star : C.c, 84); }); });
}
function a1_match(t) {
  const c = [cue('a4', 0), cue('a4', 1)], D = [[C.a, L2('a tap', 'ברז'), L2('watts', 'ואט')], [C.c, L2('a bucket', 'דלי'), L2('watt-hours', 'ואט-שעה')]];
  D.forEach(([col, a, u], i) => { const x = X(330 + i * 620), t0 = i ? c[0] + 0.5 : S('a4') - 0.0; tile3(t, t0, x - 280, 70, 560, 510, col, () => { const m = io(t, t0 + 0.7, 0.7); grp(1 - m, () => { if (i) a1_bucket(x, 150, 0.9, 0.6, C.c); else { a1_tap(x + 20, 250, 1, t); a1_water(x + 23, 250, 360, 16, t, C.a); } }); grp(m, () => { if (i) batt3(x - 74, 142, 148, 224, 0.62 + 0.2 * Math.sin(t * 0.9), { col: C.c }); else { panel3(x - 190, 150, 380, 210, 6, 4, {}); const q = (t * 0.55) % 1; photon3(x - 270, 90, x - 40, 240, q, C.star, { amp: 11, w: 5 }); } });
    const n = i ? L2('Battery', 'סוללה') : L2('Solar panel', 'לוח סולרי'); say(n, x, 420, 42, C.text, 'center', { shadow: 0 }); rise(t, c[i] - 0.12, () => { say(u, x, 508, fitText(u, 480, 76), C.star, 'center', { shadow: 0 }); }); }); });
}
function a1_prod(t) {
  const c = [cue('a5', 0), cue('a5', 1), cue('a5', 2)], xs = [240, 620, 1040].map(X), m = S('a5') + (c[1] - S('a5')) + 0.9;
  const D = [[C.a, L2('current', 'זרם'), '2', L2('A', 'אמפר')], [C.e, L2('voltage', 'מתח'), '28', L2('V', 'וולט')], [C.star, L2('power', 'הספק'), '56', L2('W', 'ואט')]];
  rise(t, S('a5') + 0.05, () => { const s = L2('What is power made of?', 'ממה עשוי ההספק?'); head(s, 640, 100, 76); });
  D.forEach(([col, n, v, u], i) => { const t0 = i < 2 ? c[i] - 0.3 : c[2] - 0.45, x = xs[i], w = i === 2 ? 400 : 320; tile3(t, t0, x - w / 2, 200, w, 300, col, () => { say(n, x, 266, 44, col, 'center', { shadow: 0 }); if (i === 2 || t > m) rise(t, i === 2 ? t0 + 0.2 : m + i * 0.5, () => num3(v, u, x, 398, C.text, i === 2 ? 118 : 96)); }); });
  rise(t, c[1] - 0.25, () => say('×', (xs[0] + xs[1]) / 2, 350, 70, C.text)); rise(t, c[2] - 0.45, () => say('=', (xs[1] + xs[2]) / 2 + SX(-22), 350, 70, C.text));
}

/* ------------------------------------------------------------------ B · the budget of our satellite */
const A1D = [['comp', 40, 1, 'computer', 'מחשב'], ['att', 60, 1, 'attitude control', 'בקרת מצב'], ['rx', 10, 1, 'receiver', 'מקלט'], ['pow', 15, 1, 'power system', 'מערכת חשמל'], ['heat', 50, 0.6, 'heating', 'חימום'], ['cam', 200, 0.15, 'camera', 'מצלמה'], ['tx', 150, 0.1, 'transmitter', 'משדר']];
function a1_table(t) {
  const c1 = cue('b1', 0), on = cue('b1', 1), cam = cue('b3', 0), av = cue('b4', 1), all = S('b5') + 0.7, xn = 176, xb = 456, k = 1.25;       // 1.25 px a watt
  const foc = (i) => t < on ? 1 : t < cam - 0.2 ? (i < 4 ? 1 : 0.35) : t < all ? (i === 5 ? 1 : 0.35) : 1;
  A1D.forEach(([d, w, f, en, he], i) => { const y = 78 + i * 74, t0 = S('b1') + 0.55 + i * 0.13, m = i === 5 ? io(t, av - 0.1, 0.9) : i > 3 ? io(t, all + (i - 4) * 0.25, 0.8) : 0, grown = i < 4 ? io(t, on + i * 0.12, 0.6) : i === 5 ? io(t, cam - 0.1, 0.8) : io(t, all - 0.5, 0.3);
    slide(t, t0, () => { const a = foc(i), v = w * (1 + (f - 1) * m), col = i < 4 ? C.a : i === 5 ? C.star : C.b; ctx.globalAlpha *= a; glass(RX(70, 730), y - 32, 730, 64, { r: 16, a: 0.72 }); dev3(d, X(112), y, 0.74, col); const n = L2(en, he); say(n, X(xn), y, fitText(n, 250, 32), C.text, AL('left'), { shadow: 0 });
      if (grown > 0) { const L = 250 * k, q = v * k * grown; ctx.save(); ctx.fillStyle = hx(col, '22'); if (m > 0) { rrect(RX(xb, w * k), y - 15, w * k, 30, 8); ctx.fill(); } ctx.fillStyle = col; rrect(RX(xb, q), y - 15, Math.max(4, q), 30, 8); ctx.fill(); ctx.restore(); say(f3(v * grown), X(xb + (m > 0 ? w * k : q) + 14), y, 32, col, AL('left'), { shadow: 0 }); } }); });
  // the other side: what the table says now
  const x = X(1030), w1 = window01(t, on - 0.1, cam - 0.2, 0.3, 0.25), w2 = window01(t, cam - 0.1, all - 0.5, 0.3, 0.25), w3 = lin(t, all - 0.2, 0.3), s2 = cue('b2', 0);
  if (w1 > 0) grp(w1, () => { rise(t, on - 0.1, () => { ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 20 * K; checkMark(x, 180, 4, C.c); ctx.restore(); const s = L2('always on', 'תמיד פועלים'); say(s, x, 260, 46, C.c); }); rise(t, s2 - 0.2, () => num3('125', L2('W', 'ואט'), x, 400, C.star, 130)); });
  if (w2 > 0) grp(w2, () => { const c2 = cue('b3', 1), p = io(t, c2 - 0.2, 0.7), r = 112, cy = 236; circle(x, cy, r, 'rgba(180,195,225,.35)', 26); if (p > 0) { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 26; ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; ctx.beginPath(); ctx.arc(x, cy, r, -Math.PI / 2, -Math.PI / 2 + TAU3 * 0.15 * p); ctx.stroke(); ctx.restore(); } dev3('cam', x, cy, 1.5, C.star); rise(t, c2 - 0.1, () => say(L2('15% of the orbit', '15% מההקפה'), x, 408, 38, C.star)); rise(t, cue('b4', 0) - 0.15, () => { const s = L2('duty cycle', 'מקדם פעולה'); head(s, x, 484, 74); }); rise(t, av - 0.3, () => say(ltr3('200 × 0.15 = 30'), x, 564, 44, C.text)); });
  if (w3 > 0) grp(w3, () => { const a = cue('b5', 0), b = cue('b5', 1); rise(t, a - 0.3, () => { say(L2('average', 'ממוצע'), x, 190, 42, C.ink2); num3('200', L2('W', 'ואט'), x, 300, C.star, 140); }); rise(t, b - 0.2, () => { const s = L2('the power budget', 'תקציב ההספק'); pill3(s, x, 452, C.c, { size: 42, max: 440 }); }); });
}
const ltr3 = (s) => '\u2066' + s + '\u2069';
function a1_hbar(y, segs, k, x0) { let x = x0; segs.forEach(([v, col, a]) => { if (v <= 0) return; const w = v * k; grp(a === undefined ? 1 : a, () => { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = hx(col, '88'); ctx.shadowBlur = 16 * K; ctx.fillRect(RX(x, w), y, w, 78); ctx.restore(); }); x += w; }); return x; }
function a1_margin(t) {
  const k = 1.9, x0 = 130, c = cue('b6', 0), d = cue('b6', 1), p = io(t, c - 0.1, 0.8), b7 = S('b7'), once = cue('b7', 0), sc = cue('b7', 1), w1 = 1 - lin(t, sc - 0.5, 0.35), y = 268;
  if (w1 > 0) grp(w1, () => {
    rise(t, S('b6') + 0.1, () => { const s = L2('First estimates are almost always too low', 'הערכות ראשונות כמעט תמיד נמוכות'); if (t < b7) grp(1 - lin(t, b7 - 0.3, 0.3), () => say(s, 640, 130, fitText(s, 1100, 46), C.text)); }); rise(t, S('b6'), () => { say(L2('average', 'הממוצע'), X(x0), y - 34, 32, C.a, AL('left')); const e = a1_hbar(y, [[200, C.a], [40 * p, C.star]], k, x0); });
    rise(t, c - 0.1, () => say(L2('+20% margin', 'מרווח 20%'), X(x0 + 200 * k + 10), y - 34, 32, C.star, AL('left')));
    rise(t, d - 0.2, () => { const a = 1 - lin(t, b7, 0.3); grp(a, () => { num3('240', L2('W, the number we design for', 'ואט, המספר שמתכננים לפיו'), 640, 470, C.star, 120); }); });
    if (t > b7) { const q = io(t, once - 0.25, 0.8); rise(t, b7 + 0.1, () => { let x = x0; const yy = 420; A1D.forEach(([n, w], i) => { const ww = w * k * q, col = i < 4 ? C.a : i === 5 ? C.star : C.b; ctx.save(); ctx.fillStyle = i % 2 ? col : mix(col, '#000000', 0.18); ctx.fillRect(RX(x, ww), yy, ww, 78); ctx.restore(); if (w > 45 && q > 0.95) dev3(n, X(x + ww / 2), yy + 39, 0.72, NAVY); x += ww; }); say(L2('everything on at once', 'הכול דולק יחד'), X(x0), yy - 34, 32, C.d, AL('left')); if (q > 0.8) rise(t, once + 0.35, () => num3('525', L2('W', 'ואט'), X(640), 556, C.d, 80)); line(X(x0 + 240 * k), 240, X(x0 + 240 * k), 520, C.star, 3, [8, 8]); }); }
  });
  if (t > sc - 0.6) grp(lin(t, sc - 0.4, 0.4), () => {                                     // one orbit as a line of time: the camera and the transmitter never share a minute
    rise(t, sc - 0.35, () => { const s = L2('A schedule', 'סדר יום'); head(s, 640, 116, 96, C.star); }); const xa = 210, xb = 1110, X1 = (u) => xa + u * (xb - xa); [['cam', C.star, 0.12, 0.15], ['tx', C.b, 0.60, 0.10]].forEach(([n, col, u, w], i) => { const yy = 262 + i * 128; dev3(n, 150, yy, 1, col); line(xa, yy, xb, yy, 'rgba(180,195,225,.35)', 8); const p = io(t, sc + 0.1 + i * 0.9, 0.6); if (p > 0) { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18 * K; rrect(X1(u), yy - 28, (xb - xa) * w * p, 56, 12); ctx.fill(); ctx.restore(); } });
    ctx.save(); ctx.fillStyle = rgba(C.e, 0.22); ctx.fillRect(X1(0.64), 206, 0.36 * (xb - xa), 252); ctx.restore(); lab3(L2('one orbit', 'הקפה אחת'), 640, 520, C.ink2, 'center', 34); const n = X1(lin(t, sc - 0.2, 4.6)); line(n, 206, n, 458, C.text, 3); });
}

/* ------------------------------------------------------------------ C · the light of the Sun */
function a1_sqm(t) {
  G3.earth({ cam: [0.2, 0.9, 3.1], look: [SX(-0.95), 1.05, 0], fov: 38, spin: 0.9 + 0.01 * t, sun: [SX(-0.7), 0.5, 0.5] });
}
function a1_sqmTop(t) {
  shade(0.75, 'end'); const c = cue('c1', 0), sx = X(110), sy = 120, px = X(560), py = 330; sunGlow(sx, sy, 40, 1); const p = io(t, S('c1') + 0.4, 0.9);
  for (let i = 0; i < 5; i++) { const o = (i - 2) * 46; glowLine(sx + SX(90) - SX(o * 0.42), sy + 60 + o * 0.8, sx + SX(90) - SX(o * 0.42) + (px - sx - SX(90)) * p, sy + 60 + o * 0.8 + (py - sy - 60) * p, rgba(C.star, 0.75), 4, 1, [20, 14], -t * 90); }
  rise(t, S('c1') + 0.2, () => { ctx.save(); ctx.translate(px, py); ctx.transform(1, SX(-0.28), 0, 1, 0, 0); panel3(-86, -100, 172, 200, 1, 1, { edge: C.star, lw: 5 }); ctx.restore(); say(L2('1 m²', '1 מ״ר'), px, py + 168, 40, C.text); });
  rise(t, c - 0.15, () => { num3(f3(1361 * io(t, c - 0.1, 0.8)), L2('W', 'ואט'), X(930), 250, C.star, 150); say(L2('of light', 'של אור'), X(930), 346, 42, C.text); }); rise(t, cue('c2', 0) - 0.15, () => pill3(L2('the solar constant', 'קבוע השמש'), X(930), 452, C.star, { size: 42 }));
}
function a1_inv(t) { skyBack(t, { key: 3 }); }
function a1_invTop(t) {
  const c = cue('c2', 1), x0 = 130, y = 322; sunGlow(x0, y, 34, 1); rise(t, S('c2') + 1.2, () => { const s = L2('twice as far: a quarter of the light', 'פי שניים רחוק יותר: רבע מהאור'); say(s, 640, 556, 40, C.text); });
  [1, 2, 3].forEach((k) => { const p = io(t, c - 1.0 + k * 0.45, 0.5); if (p <= 0) return; const xx = x0 + k * 300, h = 50 * k, w = 21 * k, pt = (u, v) => [xx + (u - 0.5) * w * 2, y + (v - 0.5) * 2 * h + (u - 0.5) * w * 0.9]; grp(p, () => { if (k === 1) [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([u, v]) => { const a = pt(u, v); line(x0, y, x0 + (a[0] - x0) * 3.05, y + (a[1] - y) * 3.05, rgba(C.star, 0.25), 2); }); ctx.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1]].forEach((q, j) => { const a = pt(q[0], q[1]); j ? ctx.lineTo(a[0], a[1]) : ctx.moveTo(a[0], a[1]); }); ctx.closePath(); ctx.fillStyle = rgba(C.star, 0.75 / (k * k)); ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; ctx.stroke(); for (let j = 1; j < k; j++) { const a = pt(0, j / k), b = pt(1, j / k), e = pt(j / k, 0), d = pt(j / k, 1); line(a[0], a[1], b[0], b[1], C.star, 2); line(e[0], e[1], d[0], d[1], C.star, 2); } say(['1', '1/4', '1/9'][k - 1], xx + 24 * k + 34, y, 46, C.star, 'left'); }); });
  rise(t, c - 0.15, () => { const s = L2('the inverse square law', 'חוק הריבוע ההפוך'); head(s, 640, 70, 84, C.star); });
}
function a1_planets(t) {
  rise(t, S('c3') - 0.05, () => say(L2('the light on one square meter', 'האור על מטר רבוע אחד'), 640, 66, 38, C.ink2));
  const D = [[L2('Earth', 'כדור הארץ'), 1361, '1,361', null, '#8fd0ff', '#2c6fb4', '#0b2550', 34], [L2('Mars', 'מאדים'), 590, '590', 0, '#ffc19a', '#c8623a', '#4d1a0e', 24], [L2('Jupiter', 'צדק'), 50, '50', 1, '#fff0d8', '#d2a47a', '#5a3a26', 64], [L2('Neptune', 'נפטון'), 1.5, '1.5', 2, '#bfe0ff', '#3f73d8', '#12285e', 44]];
  D.forEach(([n, w, v, ci, a, b, c, r], i) => { const x = X(190 + i * 300), t0 = ci === null ? S('c3') + 0.05 : cue('c3', ci) - 0.3, s = Math.sqrt(w / 1361) * 210; rise(t, t0, () => { ball3(x, 162, r, a, b, c); say(n, x, 256, fitText(n, 260, 36), C.text); const q = u01(t, t0 + 0.1, 0.6); ctx.save(); ctx.fillStyle = C.star; ctx.shadowColor = C.star; ctx.shadowBlur = 30 * K; ctx.fillRect(x - s * q / 2, 392 - s * q / 2, s * q, s * q); ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(200,214,240,.4)'; ctx.lineWidth = 2.5; ctx.strokeRect(x - 105, 287, 210, 210); ctx.restore(); num3(v, L2('W', 'ואט'), x, 540, i ? C.star : C.text, 58); }); }); note3(L2('the planets are not to scale', 'הכוכבים לא בקנה מידה'), 640, 594);
}

/* ------------------------------------------------------------------ D · the shadow */
function a1_shadow(t) {
  const u0 = -2.5, u = u0 + (t - S('d1')) * 0.52, d3 = cue('d3', 0), gr = cue('d3', 1), b = 64 * io(t, gr - 0.6, 2.0) + 26 * io(t, S('d4') + 0.1, 1.2), yaw = -6 - 52 * io(t, S('d4') + 0.4, 1.8);
  const st = orbit3(t, { u: u, beta: b, yaw: yaw, tilt: 8 + 8 * io(t, S('d4') + 0.4, 1.8), cone: io(t, cue('d1', 0) - 0.4, 0.6) * (1 - lin(b, 0, 58)), dx: SX(-190), dy: -20, fov: 33 }); st.b = b; return st;
}
function a1_shadowTop(t, st) {
  const x = X(1010), left = lin(st.b, 0, 40); sunGlow(24 - 90 * left, 190, 28, 1 - left); shade(0.3, 'end');
  const w1 = 1 - lin(t, S('d2') - 0.1, 0.3), w2 = Math.min(lin(t, S('d2'), 0.3), 1 - lin(t, S('d3') - 0.1, 0.3)), w3 = Math.min(lin(t, S('d3'), 0.3), 1 - lin(t, S('d4'), 0.3)), w4 = lin(t, S('d4') + 0.1, 0.3);
  if (w1 > 0) grp(w1, () => { rise(t, cue('d1', 0) - 0.15, () => { const s = L2('the shadow', 'הצל'); head(s, x, 230, 130, C.e); }); rise(t, cue('d1', 1) - 0.1, () => { const s = L2('on almost every orbit', 'כמעט בכל הקפה'); say(s, x, 340, fitText(s, 440, 44), C.text); }); });
  if (w2 > 0) grp(w2, () => { rise(t, S('d2') + 0.05, () => num3('99', L2('minutes', 'דקות'), x, 120, C.b, 96)); const y = 232, L = 440, a = io(t, cue('d2', 0) - 0.2, 0.6), b = io(t, cue('d2', 1) - 0.2, 0.6), xs = x - L / 2, wd = L * 35 / 98.6; ctx.save(); rrect(xs, y, L, 54, 14); ctx.strokeStyle = C.b; ctx.lineWidth = 3; ctx.stroke(); ctx.clip(); ctx.fillStyle = C.e; ctx.fillRect(HE ? xs + L - wd * a : xs, y, wd * a, 54); ctx.fillStyle = C.star; ctx.fillRect(HE ? xs : xs + wd, y, (L - wd) * b, 54); ctx.restore(); rise(t, cue('d2', 0) - 0.1, () => num3('35', L2('dark', 'חושך'), x, 376, C.e, 92)); rise(t, cue('d2', 1) - 0.1, () => num3('63', L2('light', 'אור'), x, 494, C.star, 92)); });
  if (w3 > 0) grp(w3, () => { const c = cue('d3', 0), cx = x - 10, cy = 270, p = io(t, c - 0.2, 0.6), b = Math.max(st.b, 0.01) * D2R; rise(t, S('d3') + 0.1, () => { glass(x - 230, 60, 460, 330, { a: 0.72 }); say(L2('seen from above', 'במבט מלמעלה'), x, 96, 28, C.ink2); ball3(cx, cy - 40, 34, '#8fd0ff', '#2c6fb4', '#0b2550'); line(cx - 190, cy - 40, cx + 190, cy - 40, C.b, 6); say(L2('orbit plane', 'מישור המסלול'), cx + 112, cy - 74, 26, C.b); });
    if (p > 0) { const sx = cx - 180 * Math.cos(b), sy = cy - 40 + 180 * Math.sin(b); grp(p, () => { sunDisc3(sx, sy, 15); glowArrow(sx + 24 * Math.cos(b), sy - 24 * Math.sin(b), cx - 44 * Math.cos(b), cy - 40 + 44 * Math.sin(b), C.star, 6); if (st.b > 6) { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy - 40, 104, Math.PI - b, Math.PI); ctx.stroke(); ctx.restore(); } }); rise(t, c - 0.1, () => say(L2('beta angle: ', 'זווית בטא: ') + Math.round(st.b), x, 428, 42, C.star)); rise(t, cue('d3', 1) - 0.4, () => num3(String(Math.round(N3.shadow(st.b))), L2('minutes of shadow', 'דקות צל'), x, 522, C.e, 78)); } });
  if (w4 > 0) grp(w4, () => { rise(t, cue('d4', 0) - 0.1, () => { const s = L2('almost no shadow', 'כמעט בלי צל'); head(s, x, 220, fit(s, 450, 124), C.c); say(L2('on the line between', 'על הגבול'), x, 318, 38, C.text); say(L2('day and night', 'בין יום ללילה'), x, 366, 38, C.text); }); rise(t, cue('d4', 0) + 1.5, () => pill3(L2('good for radar', 'טוב למכ״ם'), x, 470, C.c, { size: 36 })); });
}
function a1_field(x, y, w, h, L, seed) {  // a field from straight above: rows of crops, trees, and shadows of length L (px) that point right
  ctx.save(); rrect(x, y, w, h, 18); ctx.clip(); const G = ['#5f7f3a', '#7a9245', '#4f7038', '#8b9a4c'], q = prng(seed); for (let i = 0; i < 4; i++) { const xx = x + (i % 2) * w * 0.52, yy = y + Math.floor(i / 2) * h * 0.55, ww = i % 2 ? w * 0.48 : w * 0.5, hh = i > 1 ? h * 0.45 : h * 0.53; ctx.fillStyle = G[i]; ctx.fillRect(xx, yy, ww, hh); ctx.strokeStyle = 'rgba(20,40,10,.28)'; ctx.lineWidth = 3; for (let k = 6; k < (i % 3 ? hh : ww); k += 12) { ctx.beginPath(); if (i % 3) { ctx.moveTo(xx, yy + k); ctx.lineTo(xx + ww, yy + k); } else { ctx.moveTo(xx + k, yy); ctx.lineTo(xx + k, yy + hh); } ctx.stroke(); } }
  ctx.fillStyle = '#b8a67e'; ctx.fillRect(x, y + h * 0.525, w, h * 0.03); const T3 = []; for (let i = 0; i < 9; i++) T3.push([x + w * (0.03 + i * 0.11), y + h * (0.54 + 0.10 * (q() - 0.5)), 12 + 5 * q()]); for (let i = 0; i < 7; i++) T3.push([x + w * 0.51 + (q() - 0.5) * 12, y + h * (0.05 + i * 0.15), 11 + 5 * q()]);
  ctx.fillStyle = 'rgba(6,12,20,.62)'; T3.forEach(([a, b, r]) => { ctx.beginPath(); ctx.moveTo(a, b - r); ctx.lineTo(a + L, b - r * 0.7); ctx.arc(a + L, b, r * 0.7, -Math.PI / 2, Math.PI / 2); ctx.lineTo(a, b + r); ctx.closePath(); ctx.fill(); }); T3.forEach(([a, b, r]) => { const g = ctx.createRadialGradient(a - r * 0.3, b - r * 0.3, 1, a, b, r); g.addColorStop(0, '#7fae5b'); g.addColorStop(1, '#274a22'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(a, b, r, 0, 7); ctx.fill(); }); ctx.restore(); ctx.save(); rrect(x, y, w, h, 18); ctx.strokeStyle = 'rgba(210,222,245,.8)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
}
function a1_fields(t) { skyBack(t, { key: 5 }); }
function a1_fieldsTop(t) {
  const c = cue('d4', 1), D = [['10:30', 16, L2('our orbit', 'המסלול שלנו'), C.c], ['6:20', 250, L2('on the day and night line', 'על גבול היום והלילה'), C.d]]; D.forEach(([h, L, n, col], i) => { const x = X(335 + i * 610), t0 = c - 1.5 + i * 0.5; rise(t, t0, () => { a1_field(x - 280, 128, 560, 350, L * (i ? io(t, t0 + 0.4, 1.2) : 1), 9); say(h, x, 78, 56, col); say(n, x, 526, fitText(n, 540, 36), C.text); }, 40); }); rise(t, c + 0.2, () => note3(L2('illustration', 'איור להמחשה'), 640, 588));
}
function a1_geo(t) {
  skyBack(t, { key: 6 }); const cx = X(440), cy = 316, r = 38, R = 251.6; globeStill('polar3', cx, cy, r, { cam: [0, 3.2, 0.5], up: [0, 0, -1], sun: [-1, 0.25, 0], fov: 38 }); sunGlow(HE ? 470 : 24, cy, HE ? 0.01 : 24, HE ? 0 : 1);
  ctx.save(); const g = ctx.createLinearGradient(cx, 0, cx + 420, 0); g.addColorStop(0, rgba(C.e, 0.4)); g.addColorStop(1, rgba(C.e, 0.06)); ctx.fillStyle = g; ctx.fillRect(cx + 4, cy - r, 420, 2 * r); ctx.restore(); const d = Math.asin(r / R), p = io(t, cue('d5', 0) - 0.3, 1.0);
  ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 4; ctx.shadowColor = C.b; ctx.shadowBlur = 8 * K; ctx.beginPath(); ctx.arc(cx, cy, R, d, d + (TAU3 - 2 * d) * p); ctx.stroke(); if (p >= 1) { ctx.strokeStyle = C.e; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy, R, -d, d); ctx.stroke(); } ctx.restore();
  if (p >= 1) { const a = 0.75 - (t - cue('d5', 0) - 0.7) * 0.16, dk = Math.abs(a) < d; ctx.save(); ctx.shadowColor = dk ? C.e : C.star; ctx.shadowBlur = 22 * K; dot(cx + R * Math.cos(a), cy + R * Math.sin(a), 11, dk ? C.e : C.star); ctx.restore(); }
}
function a1_geoTop(t) {
  const x = X(1010), a = cue('d5', 0), b = cue('d5', 1); rise(t, a - 0.1, () => { const s = L2('geostationary', 'גאוסטציונרי'); head(s, x, 110, fit(s, 460, 92), C.b); }); rise(t, a + 1.8, () => { num3('90', L2('shadows a year', 'צללים בשנה'), x, 250, C.text, 100); }); rise(t, b - 0.35, () => { say(L2('up to', 'עד'), x, 362, 34, C.ink2); num3('70', L2('minutes each', 'דקות כל אחד'), x, 440, C.e, 110); }); note3(L2('distances to scale', 'המרחקים בקנה מידה'), X(440), 594);
}

/* ------------------------------------------------------------------ E · four parts */
function a1_four(t) {
  rise(t, S('e1') + 0.1, () => { const s = L2('Almost every satellite has four parts', 'כמעט בכל לוויין יש ארבעה חלקים'); head(s, 640, 86, fit(s, 1120, 78)); });
  const D = [[C.star, L2('source', 'מקור')], [C.c, L2('storage', 'אגירה')], [C.e, L2('regulation', 'ויסות')], [C.a, L2('distribution', 'חלוקה')]];
  D.forEach(([col, n], i) => { const x0 = 176 + i * 309, x = X(x0), c = cue('e1', i); if (i) { const p = u01(t, c - 0.35, 0.4); if (p > 0) glowArrow(X(x0 - 309 + 134), 330, X(x0 - 309 + 134) + SX(40) * p, 330, C.text, 6, 1); }
    tile3(t, c - 0.3, x - 130, 170, 260, 330, col, () => { const y = 300; if (i === 0) { sunDisc3(x - 66, y - 76, 20); panel3(x - 90, y - 40, 180, 100, 5, 3, {}); } if (i === 1) batt3(x - 46, y - 72, 92, 144, 0.55 + 0.3 * Math.sin((t - c) * 1.5), { col: C.c });
      if (i === 2) { ctx.save(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = C.d; ctx.beginPath(); for (let q = -96; q <= 0; q += 3) { const v = y - 26 * Math.sin(q * 0.13 + t * 3) * (0.7 + 0.3 * Math.sin(q * 0.31)); q === -96 ? ctx.moveTo(x + q, v) : ctx.lineTo(x + q, v); } ctx.stroke(); ctx.strokeStyle = C.c; ctx.beginPath(); ctx.moveTo(x + 24, y); ctx.lineTo(x + 100, y); ctx.stroke(); ctx.restore(); rrect(x - 18, y - 54, 40, 108, 10); ctx.fillStyle = '#25304c'; ctx.fill(); ctx.strokeStyle = C.e; ctx.lineWidth = 4; ctx.stroke(); }
      if (i === 3) { const dir = SX(1); [['comp', -62], ['cam', 0], ['tx', 62]].forEach(([d, q], j) => { flow3([[x - dir * 92, y], [x - dir * 40, y], [x - dir * 40, y + q], [x + dir * 24, y + q]], t + j * 0.3, C.star, { w: 4, r: 4.5, gap: 34, v: 70 }); dev3(d, x + dir * 62, y + q, 0.72, C.a); }); }
      say(n, x, 454, fitText(n, 236, 40), col, 'center', { shadow: 0 }); }); });
}

/* ------------------------------------------------------------------ F · to remember */
const A1T = [
  { id: 'f1', col: C.a, s: () => [L2('Power is a rate: watts', 'הספק הוא קצב: ואט'), L2('Energy is an amount: watt-hours', 'אנרגיה היא כמות: ואט-שעה')], pic: (x, y, t) => { dev3('pow', x - 34, y, 1.2, C.a); batt3(x + 14, y - 34, 44, 70, 0.7); } },
  { id: 'f2', col: C.star, s: () => [L2('Budget: power × duty cycle, plus a margin', 'תקציב: הספק כפול מקדם פעולה, ועוד מרווח'), L2('Our satellite: 240 watts', 'הלוויין שלנו: 240 ואט')], pic: (x, y) => { [[60, C.a], [38, C.b], [24, C.star]].forEach(([h, c], i) => bar3(x - 40 + i * 40, y + 38, 28, h * 1.25, c)); } },
  { id: 'f3', col: C.e, s: () => [L2('In low orbit, about a third is dark', 'במסלול נמוך, כשליש מהזמן חשוך')], pic: (x, y) => { ball3(x, y, 32, '#8fd0ff', '#2c6fb4', '#0b2550'); circle(x, y, 48, C.b, 4); ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, 48, -1.12, 1.12); ctx.stroke(); ctx.restore(); } }
];
function a1_take(t) { take3(t, A1T.map((r) => Object.assign({}, r, { s: r.s() }))); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05; let st; const sky = a1_sky(3), sk2 = a1_sky(5);
    scene(t, 0, q('a1'), a1_title, a1_titleTop, { first: 1 });
    scene(t, q('a1'), q('a2'), sky, a1_two, D);
    scene(t, q('a2'), q('a3'), sky, a1_pour, D);
    scene(t, q('a3'), q('a4'), sky, a1_dev, D);
    scene(t, q('a4'), q('a5'), sky, a1_match, D);
    scene(t, q('a5'), q('b1'), sky, a1_prod, D);
    scene(t, q('b1'), q('b6'), sk2, a1_table, D);
    scene(t, q('b6'), q('c1'), sk2, a1_margin, D);
    scene(t, q('c1'), S('c2') + 1.7, a1_sqm, a1_sqmTop, D);
    scene(t, S('c2') + 1.7, q('c3'), a1_inv, a1_invTop, D);
    scene(t, q('c3'), q('d1'), sky, a1_planets, D);
    const f = cue('d4', 1) - 2.3;
    scene(t, q('d1'), f, (z) => { st = a1_shadow(z); }, (z) => a1_shadowTop(z, st), D);
    scene(t, f, q('d5'), a1_fields, a1_fieldsTop, D);
    scene(t, q('d5'), q('e1'), a1_geo, a1_geoTop, D);
    scene(t, q('e1'), q('f1'), sk2, a1_four, D);
    scene(t, q('f1'), q('g1'), a1_sky(4), a1_take, D);
    scene(t, q('g1'), DUR + 5, a1_sky(4), (z) => close3(z, 'g1'), D);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
