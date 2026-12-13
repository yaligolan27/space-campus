/* Chapter 5, topic 6 summary video ("using orbital perturbations"): the scenes, on core.js, ch01_kit.js and ch05_kit.js.
   Storyboard: courses/apollo/chapters/05-perturbations-and-maneuvers/videos/plan.md (ch05_t6). Times come only from rows and cue
   words. Bilingual: every word through T(), the Hebrew below; reading-order layouts mirrored with X() (the columns beside a picture,
   the two pole views of b3, the price bars, the table, the takeaways); the views from above the north pole (east counter-clockwise),
   the map (east to the right), the graphs, the lock ladders, the eccentricity axis and the side view of the frozen orbit are not
   mirrored. Names of this file start with q6. The 19 minutes a year of a6 are drawn on a zoomed copy of the local-time graph
   (10:00 to 11:00): on the ±6.5 h graph of a3 they would be 4 px. */
'use strict';
Object.assign(DICT, {
  'Chapter 5 · Topic 6 · Summary': 'פרק 5 · נושא 6 · סיכום', 'Using orbital perturbations': 'שימושים בהפרעות מסלול',
  'How do you make perturbations work for you?': 'איך גורמים להפרעות לעבוד בשבילנו?',
  'random noise?': 'רעש אקראי?', 'a steady rate': 'קצב קבוע', 'the ellipse turns too': 'גם האליפסה מסתובבת',
  'rates known in advance': 'קצב ידוע מראש', 'for free': 'בחינם', 'the perturbations hold the orbit': 'ההפרעות מחזיקות את המסלול',
  'sun-synchronous orbit': 'מסלול הליוסינכרוני', 'the Sun moves east': 'השמש מתקדמת מזרחה', '360° a year': ltr('360°') + ' בשנה',
  'a little under a degree': 'קצת פחות ממעלה', '0.9856° a day': ltr('0.9856°') + ' ביום', 'a polar plane': 'מישור קוטבי',
  '−2 hours a month': 'שעתיים בכל חודש', 'retrograde': 'נסוג',
  'a = 6,378 + 600 = 6,978 km': ltr('a = 6,378 + 600 = 6,978') + ' ק״מ', 'with 600: 90.0°': 'עם 600: ' + ltr('90.0°'),
  'the course book\'s example writes 600': 'בדוגמה שבספר הקורס מוצב 600', '6,378 km': ltr('6,378') + ' ק״מ', '600 km': ltr('600') + ' ק״מ',
  '19 minutes a year': '19 דקות בשנה', 'engine: small corrections': 'מנוע: תיקונים קטנים', '360° a year, no fuel': ltr('360°') + ' בשנה, בלי דלק',
  'repeat ground track orbit': 'מסלול נעול', 'laps': 'הקפות', '143 laps · 10 days': '143 הקפות · 10 ימים',
  'one turn relative to the plane': 'סיבוב אחד ביחס למישור', 'the plane turns too': 'גם המישור מסתובב', '≠ 24 h': ltr('≠ 24') + ' שעות',
  'sun-synchronous': 'הליוסינכרוני', 'the space station, 51.6°': 'תחנת החלל, ' + ltr('51.6°'), 'about 1° a day east': 'כ-' + ltr('1°') + ' ביום מזרחה',
  '5° a day west': ltr('5°') + ' ביום מערבה', '24 h 00 min': '24 שעות', '23 h 37 min': '23 שעות ו-37 דקות',
  '562 km': ltr('562') + ' ק״מ', '497 km': ltr('497') + ' ק״מ', '57 km': ltr('57') + ' ק״מ',
  'oblateness: almost 3° a day, backward': 'פחיסות: כמעט ' + ltr('3°') + ' ביום, אחורה', 'now low': 'פעם נמוך', 'now high': 'פעם גבוה',
  '430 times smaller': 'קטן פי 430', 'north-south asymmetry: forward': 'אי-סימטריה: קדימה', 'rounder': 'עגול יותר',
  'frozen orbit': 'מסלול קפוא', 'the same altitude on every pass': 'אותו גובה בכל מעבר', '≈ 3° a day': 'כ-' + ltr('3°') + ' ביום',
  'plane change': 'שינוי מישור', 'lower: turns faster': 'נמוך: מסתובב מהר יותר', 'higher: turns slower': 'גבוה: מסתובב לאט יותר', 'no engine': 'בלי מנוע',
  'FORMOSAT-3/COSMIC, 2006 · i = 72°': ltr('FORMOSAT-3/COSMIC, 2006 · i = 72°'), 'one launch': 'שיגור אחד', '516 → 800 km': ltr('516') + ' ← ' + ltr('800') + ' ק״מ',
  '516 km: 2.35° a day': ltr('516') + ' ק״מ: ' + ltr('2.35°') + ' ביום', '800 km: 2.04° a day': ltr('800') + ' ק״מ: ' + ltr('2.04°') + ' ביום',
  'apart: 0.31° a day': 'מתרחקים: ' + ltr('0.31°') + ' ביום',
  'raising 516 → 800 km': 'העלאה מ-516 ל-800 ק״מ', '≈ 150 m/s': 'כ-' + ltr('150') + ' מטר בשנייה',
  'turning the plane 30° with the engine': 'סיבוב המישור ב-' + ltr('30°') + ' במנוע', '≈ 3,700 m/s': 'כ-' + ltr('3,700') + ' מטר בשנייה',
  '× 25': ltr('× 25'), 'more than a year and a half': 'יותר משנה וחצי', 'the price: time': 'המחיר: זמן',
  'the oblateness turns the plane east, at the Sun\'s pace': 'הפחיסות מסובבת את המישור מזרחה, בקצב של השמש',
  '0.9856° a day east': ltr('0.9856°') + ' ביום מזרחה', '600 km: 97.8°, retrograde': ltr('600') + ' ק״מ: ' + ltr('97.8°') + ', נסוג',
  'count the Earth\'s turns relative to the orbit plane': 'סופרים את הסיבובים של כדור הארץ ביחס למישור המסלול',
  '24 h only when sun-synchronous': '24 שעות רק בהליוסינכרוני', 'the lock altitude depends on inclination': 'גובה הנעילה תלוי בנטייה',
  'frozen: e ≈ 0.001, perigee over the north': 'קפוא: ' + ltr('e ≈ 0.001') + ', פריגיאה מעל הצפון', 'they balance each other': 'הן מאזנות זו את זו',
  'who moves it': 'מי מזיז', 'what a fix costs': 'כמה עולה לתקן', 'what comes free': 'מה בחינם',
  'Chapter summary': 'סיכום הפרק', 'An orbit is something you maintain': 'מסלול הוא דבר שמתחזקים'
});

/* ------------------------------------------------------------------ shared bits */
const q6deg = (v, d) => K4.fmt(v, d === undefined ? 1 : d) + '°';
function q6title(t, t0, t1, kick, title, sub) {                     // the title card of ch01_kit, shrunk to fit the frame
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T(kick), 640, 232, C.a);
    const tt = T(title), sz = Math.min(108, Math.floor(108 * 1160 / measure(tt, F.DISP(108))));
    text(tt, 640, 316, C.text, F.DISP(sz));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    const ss = T(sub), s2 = Math.min(30, Math.floor(30 * 1180 / measure(ss, F.UI(30, 600))));
    text(ss, 640, 446, C.ink2, F.UI(s2, 600));
  });
}
function q6read(lbl, val, x, y, col, w) {                            // a value card whose number may hold Hebrew words; centred on (x, y)
  const vf = F.UI(26, 700); w = w || Math.max(200, measure(val, vf) + 48, measure(lbl, F.SMALL) + 40);
  card(x - w / 2, y - 42, w, 84, null, 'e0'); text(lbl, x, y - 19, C.muted, F.SMALL); text(val, x, y + 14, col || C.text, vf);
}
function q6knob(x, y, r, ang, col) {                                 // a dial knob: a ring, a pointer at ang (rad, 0 = up, clockwise)
  dot(x, y, r, hx(C.panel, 'f2')); circle(x, y, r, col || C.ink2, 2.4);
  for (let k = -3; k <= 3; k++) { const b = k * 0.45; line(x + Math.sin(b) * (r + 5), y - Math.cos(b) * (r + 5), x + Math.sin(b) * (r + 10), y - Math.cos(b) * (r + 10), C.muted, 1.4); }
  line(x, y, x + Math.sin(ang) * (r - 6), y - Math.cos(ang) * (r - 6), col || C.star, 3); dot(x, y, 3, col || C.star);
}
function q6pin(x, y, col) { line(x, y, x, y - 18, col || C.star, 2.2); dot(x, y - 22, 6, col || C.star); circle(x, y - 22, 6, C.text, 1.2); }
function q6arcCCW(cx, cy, r, a0, a1, col, w) {                       // an arc counter-clockwise (math angles) from a0 to a1
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.beginPath(); ctx.arc(cx, cy, r, -a0, -a1, true); ctx.stroke(); ctx.restore();
}
// a pole view (north up, east counter-clockwise) with a marked meridian at mer and the orbit plane as a line at pl (math angles, rad)
function q6pole(cx, cy, R, mer, pl, o) {
  o = o || {};
  globe(cx, cy, R, { lat0: 90, lon0: 35 - (mer + Math.PI / 2) / D2R, grid: 0.6 });
  const m1 = [cx + R * 1.12 * Math.cos(mer), cy - R * 1.12 * Math.sin(mer)];
  line(cx, cy, m1[0], m1[1], C.star, 2.6); dot(m1[0], m1[1], 4, C.star);
  const L = R * 1.75, a = [cx + L * Math.cos(pl), cy - L * Math.sin(pl)], b = [cx - L * Math.cos(pl), cy + L * Math.sin(pl)];
  line(b[0], b[1], a[0], a[1], C.b, 3); dot(a[0], a[1], 5, C.b); circle(a[0], a[1], 5, C.text, 1.2);
  if (o.arc) { let d = ((mer - pl) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI); if (o.full) d = 2 * Math.PI - 1e-3; grp(o.arc, () => q6arcCCW(cx, cy, R * 1.32, pl, pl + d, C.star, 2.4)); }
  return { end: a };
}

/* ------------------------------------------------------------------ A: the sun-synchronous orbit */
const Q6A = { x: 300, y: 290, R: 62, col: 905 };                     // the pole view (English coordinates) and the column's centre
const Q6_OFF = (10.5 - 12) * 15 * D2R;                                // the plane's ascending end at 10:30 local time
let Q6_SEG = [];                                                      // [t0, t1, radians]: the Sun's direction turning (set in init)
function q6sun(t) { let a = Math.PI; for (const s of Q6_SEG) a += s[2] * clamp((t - s[0]) / (s[1] - s[0])); return a; }
function q6plane(t) {
  const s = q6sun(t), p3 = q6sun(cue('a3', 0)) + Q6_OFF;
  if (t < cue('a3', 0)) return s + Q6_OFF;
  if (t < cue('a4', 0)) return p3;
  const slow = p3 + 0.4 * (s - q6sun(cue('a4', 0)));
  if (t < cue('a4', 2)) return slow;
  let tgt = s + Q6_OFF; while (tgt - slow > Math.PI) tgt -= 2 * Math.PI; while (slow - tgt > Math.PI) tgt += 2 * Math.PI;
  return mixN(slow, tgt, smooth(t, cue('a4', 2), 1.2));
}
function q6formula(t, x, y, hl) {                                    // the precession formula at 600 km, its 'a' lit by hl 0..1
  const it = ['0.9856', '=', '~−', '2.06474', '·', '10', '^14', '·', 'a', '^−3.5', '·', 'cos', ' ', 'i'], sz = 28;
  const b = mRow(it, sz), w = b.w + sz * 1.1, x0 = x - b.w / 2;
  card(x - w / 2, y - b.up - sz * 0.35, w, b.up + b.dn + sz * 0.7, null, 'e6');
  if (hl > 0) { const ax = x0 + mRow(it.slice(0, 8), sz).w, aw = mBox('a', sz).w; grp(hl, () => { ctx.save(); ctx.fillStyle = rgba(C.star, 0.28); rrect(ax - 3, y - sz * 0.62, aw + 6, sz * 1.0, 6); ctx.fill(); ctx.restore(); }); }
  b.draw(x0, y, C.text);
  return { x0: x0, w: b.w };
}
function q6A(t) {
  const sg = HE ? -1 : 1, colX = X(Q6A.col), px = X(Q6A.x), py = Q6A.y, R = Q6A.R;
  // a1: the timetable of rates, the two dials, the ring held for free
  const a1 = fadeOut(t, S('a2') + 0.2, 0.5);
  if (a1 > 0) grp(a1, () => {
    const c0 = cue('a1', 0), c1 = cue('a1', 1), c2 = cue('a1', 2);
    const turn = smooth(t, c1 + 0.2, 2.6), alt = mixN(600, 800, turn), inc = mixN(97.8, 98.6, turn), a = K4.RE_EQ + alt;
    const known = fade(t, c0, 0.4), nd = K4.nodeRate(a, 0, inc), ap = K4.apsRate(a, 0, inc);
    timetable(X(150), 170, [{ label: 'ΔΩ', val: known > 0 ? degDay(nd, 2) : '?', col: C.b }, { label: 'Δω', val: known > 0 ? degDay(ap, 2) : '?', col: C.a }],
      { w: 470, gap: 66, spin: t - S('a1'), font: FG(26, 700) });
    grp(known, () => text(T('rates known in advance'), X(150), 112, C.star, F.UI(20, 700), AL('left')));
    grp(fade(t, c1, 0.4), () => {
      [[X(250), 'altitude', q6km(Math.round(alt)), turn], [X(500), 'inclination', q6deg(inc), turn]].forEach((q) => {
        q6knob(q[0], 380, 34, -1.2 + 2.4 * q[3] * 0.5, C.star);
        text(T(q[1]), q[0], 440, C.muted, F.UI(17, 700)); text(q[2], q[0], 470, C.text, F.UI(22, 700));
      });
    });
    // the right half until 'keep': a trace that looks like noise, and at 'advance' becomes a steady rate (a graph: not mirrored)
    const tr = fade(t, S('a1') + 0.3, 0.4) * (1 - fade(t, c2 - 0.45, 0.4));
    if (tr > 0) grp(tr, () => {
      const bx = RX(740, 380), by = 196, bw = 380, bh = 180, k = smooth(t, c0, 1.0), up = clamp((t - S('a1') - 0.3) / 2.2);
      line(bx, by + bh, bx + bw, by + bh, C.line, 1.6); line(bx, by - 6, bx, by + bh, C.line, 1.6);
      text(T('time'), bx + bw / 2, by + bh + 22, C.muted, F.UI(15, 600));
      const f = (u) => mixN(0.5 + 0.30 * Math.sin(23 * u) + 0.2 * Math.sin(41 * u + 1.3) + 0.12 * Math.sin(67 * u + 2.1), 0.12 + 0.76 * u, k);
      [[C.muted, 1 - k], [C.b, k]].forEach((q) => { if (q[1] > 0.01) grp(q[1], () => { ctx.save(); ctx.strokeStyle = q[0]; ctx.lineWidth = 2.8; ctx.beginPath(); for (let j = 0; j <= 160; j++) { const u = up * j / 160, X1 = bx + u * bw, Y1 = by + bh - f(u) * bh; j ? ctx.lineTo(X1, Y1) : ctx.moveTo(X1, Y1); } ctx.stroke(); ctx.restore(); }); });
      dot(bx + up * bw, by + bh - f(up) * bh, 5, k > 0.5 ? C.star : C.muted);
      grp(1 - k, () => text(T('random noise?'), bx + bw / 2, by - 22, C.muted, F.UI(20, 700)));
      grp(k, () => text(T('a steady rate'), bx + bw / 2, by - 22, C.b, F.UI(20, 700)));
    });
    // the ring held by the belt (C.b hands), for free
    const kp = fade(t, c2, 0.5);
    if (kp > 0) grp(kp, () => {
      const gx = X(930), gy = 300, G = globe(gx, gy, 88, { lat0: 18, grid: 0.6 });
      G.disc(() => G.parallel(0, rgba(C.b, 0.9), 7));
      const o = orbit3d(G, 97.8, 30, { rho: 1.5, col: C.b, w: 2.6, sat: 2 * Math.PI * (t - c2) / 4 });
      [0.6, 2.1, 3.9].forEach((u) => { const p = o.pt(u), lat = Math.asin(clamp(Math.sin(97.8 * D2R) * Math.sin(u), -1, 1)) / D2R, q = G.P(0, 30 + Math.atan2(Math.cos(97.8 * D2R) * Math.sin(u), Math.cos(u)) / D2R, 1); if (!p.hid && !q.hid && Math.abs(lat) < 60) line(q.x, q.y, p.x, p.y, hx(C.b, 'cc'), 2.2, [3, 3]); });
      chip(T('for free'), gx, gy + 168, C.c);
      text(T('the perturbations hold the orbit'), gx, gy - 160, C.b, F.UI(18, 700));
    });
  });
  const vA = fade(t, S('a2') + 0.3, 0.6);
  if (vA <= 0) return;
  grp(vA, () => {
    const sun = q6sun(t), pl = q6plane(t), locked = t < cue('a3', 0) || t > cue('a4', 2) + 1.0;
    const ghost = t >= cue('a3', 0) && t < cue('a4', 2) + 1.2 ? q6sun(cue('a3', 0)) + Q6_OFF : null;
    const arcA = fade(t, cue('a2', 0), 0.4);
    const sv = ssoView(px, py, R, { sun: sun, plane: pl, ghost: ghost, arc: arcA, lock: locked ? 1 : 0, labels: 0 });
    // the satellite on the plane seen edge-on from above the pole: it runs along the line, over one pole and back
    grp(fade(t, S('a2') + 0.6, 0.5), () => { const c = Math.cos(2 * Math.PI * (t - S('a2')) / 5); sat(px + (sv.end[0] - px) * 0.86 * c, py + (sv.end[1] - py) * 0.86 * c, 1); });
    // a6: the belt lights; a burn flash at the plane's end at 'engine'
    const belt = fade(t, cue('a6', 2), 0.4);
    if (belt > 0) grp(belt, () => { circle(px, py, R + 5, C.b, 6); tagPad('360° a year, no fuel', colX, 526, C.b, F.UI(18, 700)); });
    burnFlash(sv.end[0], sv.end[1], t, cue('a6', 1), { dur: 0.7, s: 0.8 });
    // the column: the term, the clock chip and the inclination chip
    const termA = fade(t, cue('a2', 0), 0.4);
    grp(termA, () => term('sun-synchronous orbit', colX, 92, C.b, 46, 1, smooth(t, cue('a2', 0) + 0.2, 0.6)));
    let lt = 10.5;
    const m3 = 12 * (sun - q6sun(cue('a3', 0))) / (2 * Math.PI);
    if (t >= cue('a3', 0) && t < cue('a4', 0)) lt = 10.5 - 2 * m3;
    else if (t >= cue('a4', 0) && t < cue('a4', 2)) lt = 10.5 - 2 * 3 - 1.2 * 12 * clamp((t - cue('a4', 0)) / (cue('a4', 2) - cue('a4', 0)));
    grp(termA, () => clockChip(K4.hm(lt), colX - sg * 120, 158, C.star, ((lt % 12) + 12) % 12 / 12));
    // the inclination chip: 90° at 'polar', past 90° at 'retrograde', 97.8° at 'ninety-seven', + 0.1° at 'tenth'
    const ic = fade(t, cue('a3', 0), 0.4);
    if (ic > 0) grp(ic, () => {
      let iv = 90 + 3 * smooth(t, cue('a4', 0), 0.8) + 4.8 * smooth(t, cue('a4', 2), 0.8);
      let lbl = 'i = ' + q6deg(iv);
      if (t > cue('a6', 0)) lbl = 'i = 97.8° + 0.1°';
      const cw = chip(ltr(lbl), colX + sg * 110, 158, iv > 90.05 ? C.b : C.text);
      grp(fade(t, cue('a4', 0), 0.4) * fadeOut(t, S('a5'), 0.4), () => text(T('retrograde'), colX + sg * 110, 196, C.b, F.UI(16, 700)));
    });
    // a2: the month counter, the yearly turn, the daily step
    const rd = fadeOut(t, S('a3'), 0.4);
    if (rd > 0) grp(rd, () => {
      grp(fade(t, cue('a2', 1), 0.4), () => {
        const mo = Math.min(12, Math.floor(12 * (sun - Math.PI) / (2 * Math.PI) + 1e-6));
        q6read(T('the Sun moves east'), T('360° a year'), colX, 270, C.star, 300);
        text(T('month') + ' ' + Math.max(1, mo), colX, 330, C.muted, F.UI(17, 700));
      });
      grp(fade(t, cue('a2', 2), 0.4), () => q6read(T('a little under a degree'), T('0.9856° a day'), colX, 410, C.star, 300));
    });
    // a3, a4: the local-time graph
    const gx = RX(660, 490), gy = 228, gw = 490, gh = 170;
    const lg = fade(t, S('a3'), 0.4) * fadeOut(t, S('a5'), 0.4);
    if (lg > 0) grp(lg, () => {
      const pol = clamp(m3 / 3), retro = t >= cue('a4', 0), flat = smooth(t, cue('a4', 2), 1.2);
      ltGraph(gx, gy, gw, gh, { perMonth: 0, upTo: 0, dot: 0, ref: 1 });
      ltGraph(gx, gy, gw, gh, { perMonth: -2, upTo: 3 * pol, axes: 0, ref: 0, dot: retro ? 0 : 1, a: retro ? 0.35 * (1 - flat) : 1 });
      if (retro) ltGraph(gx, gy, gw, gh, { perMonth: -1.2, upTo: 12 * clamp((t - cue('a4', 0)) / (cue('a4', 2) - cue('a4', 0))), axes: 0, ref: 0, dot: 0, a: 1 - flat });
      if (flat > 0) ltGraph(gx, gy, gw, gh, { perMonth: 0, upTo: 12 * flat, axes: 0, ref: 0, dot: 1 });
      const P = plotBox(gx, gy, gw, gh, { x0: 0, x1: 12, y0: 4, y1: 17 });
      grp(fade(t, cue('a3', 1), 0.4) * (1 - fade(t, cue('a4', 0), 0.4)), () => tagPad('−2 hours a month', P.X(3) + 16, P.Y(10.5 - 6) - 4, C.b, F.UI(16, 700), 'left'));
      if (pol >= 0.999 && !retro) tagPad(ltr('4:30'), P.X(3), P.Y(4.5) - 22, C.star, F.UI(16, 700));
      grp(flat, () => tagPad(ltr('10:30'), P.X(12) - 30, P.Y(10.5) - 22, C.star, F.UI(16, 700)));
    });
    // a4: the formula; a5: its 'a' lights, the radius picture, the numbers
    const fo = fade(t, cue('a4', 1), 0.4) * fadeOut(t, S('a6'), 0.4);
    if (fo > 0) grp(fo, () => q6formula(t, colX, 506, fade(t, cue('a5', 0), 0.4)));
    const dv = fade(t, S('a5') + 0.2, 0.4) * fadeOut(t, S('a6'), 0.4);
    if (dv > 0) grp(dv, () => {
      const ex = X(700), ey = 300, er = 46, oa = er * 1.42;
      grp(fade(t, cue('a5', 0), 0.4), () => {
        circle(ex, ey, oa, hx(C.b, 'aa'), 1.6, [5, 4]); earth(ex, ey, er); dot(ex, ey, 3, C.text);
        const ang = -0.35, e1 = [ex + er * Math.cos(ang), ey - er * Math.sin(ang)], e2 = [ex + oa * Math.cos(ang), ey - oa * Math.sin(ang)];
        line(ex, ey, e1[0], e1[1], C.text, 2); line(e1[0], e1[1], e2[0], e2[1], C.star, 3); dot(e2[0], e2[1], 4.5, C.star);
        tagPad('a', ex + oa * 0.5 * Math.cos(ang + 0.5), ey - oa * 0.5 * Math.sin(ang + 0.5) - 6, C.star, FX_I(22));
      });
      const tx = X(780);
      grp(fade(t, cue('a5', 1), 0.4), () => text(T('a = 6,378 + 600 = 6,978 km'), tx, 280, C.text, F.UI(24, 700), AL('left')));
      grp(fade(t, cue('a5', 2), 0.4), () => {
        const w = itemText('with 600: 90.0°', tx, 330, C.muted, 22);
        const x1 = tx + sg * w; strike(Math.min(tx, x1) - 4, 338, Math.max(tx, x1) + 4, 322, smooth(t, cue('a5', 2) + 0.3, 0.4));
        text(T('the course book\'s example writes 600'), tx, 368, C.muted, F.UI(16, 600), AL('left'));
      });
    });
    // a6: the zoomed graph (10:00 to 11:00): the tenth of a degree drifts 19 minutes a year; the engine trims it
    const zg = fade(t, S('a6') + 0.2, 0.4);
    if (zg > 0) grp(zg, () => {
      const P = plotBox(gx, gy, gw, gh, { x0: 0, x1: 12, y0: 10, y1: 11 });
      P.frame();
      [10, 10.25, 10.5, 10.75, 11].forEach((v) => { line(gx, P.Y(v), gx + gw, P.Y(v), rgba('#ffffff', 0.06), 1); text(K4.hm(v), gx - 8, P.Y(v), C.muted, F.SN(13), 'right'); });
      for (let m = 0; m <= 12; m += 3) { line(P.X(m), gy + gh, P.X(m), gy + gh + 5, C.muted, 1); text(String(m), P.X(m), gy + gh + 16, C.muted, F.SN(13)); }
      text(T('months'), gx + gw / 2, gy + gh + 36, C.muted, F.UI(15, 600));
      tagPad('local time of the crossing', gx + gw - 10, gy + 18, C.muted, F.UI(15, 600), 'right');
      line(gx, P.Y(10.5), gx + gw, P.Y(10.5), hx(C.muted, 'cc'), 1.4, [5, 5]);
      const dr = 19 / 60 / 12, up = 12 * smooth(t, cue('a6', 0), 2.6), fix = fade(t, cue('a6', 1), 0.4);
      grp(1 - 0.6 * fix, () => { P.curve((m) => 10.5 - dr * m, 0, 12, 60, C.b, 3, null, up / 12); if (up > 0.2) { dot(P.X(up), P.Y(10.5 - dr * up), 6, C.star); } });
      grp(fade(t, cue('a6', 0) + 2.4, 0.4) * (1 - 0.6 * fix), () => tagPad('19 minutes a year', P.X(12) - 8, P.Y(10.5 - dr * 12) + 22, C.b, F.UI(16, 700), 'right'));
      if (fix > 0) grp(fix, () => P.curve((m) => 10.5 - dr * (m % 2), 0, 12 * smooth(t, cue('a6', 1), 1.6), 240, C.c, 2.6));
      grp(fade(t, cue('a6', 1) + 0.3, 0.4), () => chip(T('engine: small corrections'), colX, 470, C.c));
    });
  });
}
const q6km = (v) => HE ? ltr(K4.fmt(v)) + ' ק״מ' : K4.fmt(v) + ' km';

/* ------------------------------------------------------------------ B: the repeat ground track orbit */
let Q6_A143 = 7171;                                                   // the radius whose period makes 143 laps in 10 days (set in init)
function q6B(t) {
  const sg = HE ? -1 : 1;
  // b1: the track on the map, lap after lap, closing on its start
  const mp = fadeOut(t, S('b2'), 0.5);
  if (mp > 0) grp(mp, () => {
    const mx = RX(60, 800), my = 90, M = worldMap(mx, my, 800, 400, {});
    const c0 = cue('b1', 0), c1 = cue('b1', 1), c2 = cue('b1', 2);
    const d = 10 * eio3(clamp((t - c0) / Math.max(1, c1 - c0))), o = { a: Q6_A143, e: 0, inc: 98.6, node: 0, rot: 360 / 86400, nodeRate: 0 };
    if (d > 0) {                                                      // every lap thin and faint; the last two laps bright
      const n = Math.max(2, Math.ceil(d * 14.3 * 36)), d0 = Math.max(0, d - 0.14);
      M.track(K4.track(o, 0, d * 86400, n), rgba(C.a, 0.2), 0.6);
      M.track(K4.track(o, d0 * 86400, d * 86400, Math.max(2, Math.ceil((d - d0) * 14.3 * 48))), rgba(C.a, 0.95), 1.8);
      const s = K4.sub(o, d * 86400); orbDot(M.X(s[1]), M.Y(s[0]), C.star, 4);
    }
    q6pin(M.X(0), M.Y(0), C.star);
    grp(fade(t, c0, 0.4), () => term('repeat ground track orbit', mx + 400, 540, C.a, 46, 1, smooth(t, c0 + 0.2, 0.6)));
    const cx = X(1075), laps = Math.floor(d * 14.3 + 1e-6);
    grp(fade(t, c0, 0.4), () => q6read(T('laps'), String(Math.min(143, laps)), cx, 170, laps >= 143 ? C.star : C.text, 220));
    grp(fade(t, c0, 0.4), () => q6read(T('days'), K4.fmt(t < c2 ? Math.min(d, 9.99) : 10, t < c2 ? 1 : 0), cx, 290, t >= c2 ? C.star : C.text, 220));
    grp(fade(t, c2, 0.4), () => chip(T('143 laps · 10 days'), cx, 390, C.star));
  });
  // b2: one pole view, the Earth turning under the plane; the plane turns too; a stopwatch
  const P1x = X(330), Py = 270, R = 84, Prot = 3.2;
  const pv = fade(t, S('b2') + 0.2, 0.5) * fadeOut(t, S('b4'), 0.5);
  if (pv > 0 && t < cue('b3', 0)) grp(pv, () => {
    const c0 = cue('b2', 0), c1 = cue('b2', 1), c2 = cue('b2', 2);
    const plD = Math.PI * 0.5 + 0.35 * Math.max(0, t - c1) ** 1.2 * 0.6, mer = Math.PI * 0.5 + 2 * Math.PI * Math.max(0, t - S('b2') - 0.4) / Prot;
    q6pole(P1x, Py, R, mer, plD, { arc: fade(t, c0, 0.3) });
    grp(fade(t, c1, 0.4), () => { const a = plD + 0.35; curveArrow(P1x + R * 1.95 * Math.cos(plD + 0.05), Py - R * 1.95 * Math.sin(plD + 0.05), P1x + R * 1.95 * Math.cos(a), Py - R * 1.95 * Math.sin(a), 0.2, 1, C.b, 2.6); tagPad('the plane turns too', P1x, Py + R * 2.05 + 6, C.b, F.UI(17, 700)); });
    const fr = (((mer - plD) / (2 * Math.PI)) % 1 + 1) % 1, swx = X(930);
    grp(fade(t, c0, 0.4), () => {
      stopwatch(swx, 290, 70, fr, { col: C.star });
      text(T('one turn relative to the plane'), swx, 174, C.muted, F.UI(17, 700));
      const fl = t > c2 && t < c2 + 0.9 ? (Math.floor((t - c2) * 7) % 2) : (t >= c2 + 0.9 ? 1 : 0);
      text(fl ? T('≠ 24 h') : ltr('24:00'), swx, 400, fl ? C.d : C.star, F.UI(26, 700));
    });
  });
  // b3: two pole views in reading order: sun-synchronous (24 h) and the station's plane (23 h 37 min)
  if (pv > 0 && t >= cue('b3', 0) - 0.01) grp(pv, () => {
    const c0 = cue('b3', 0), c1 = cue('b3', 1), c2 = cue('b3', 2), run = 2.6;
    const P2x = X(950);
    [[P1x, c0, run, 1, 'sun-synchronous', 'about 1° a day east', '24 h 00 min', 1, 0.9856 / 360.9856], [P2x, c2 - run * 0.98378, run * 0.98378, fade(t, c1 - 2.2, 0.4) * (0.4 + 0.6 * fade(t, c1, 0.3)), 'the space station, 51.6°', '5° a day west', '23 h 37 min', -1, 4.95 / 360.9856]].forEach((q) => grp(q[3], () => {
      const u = clamp((t - q[1]) / q[2]), pl = Math.PI * 0.5 + q[7] * 2 * Math.PI * u * q[8], mer = pl + 2 * Math.PI * u;
      q6pole(q[0], Py, R, mer, pl, { arc: 1, full: u >= 1 });
      text(T(q[4]), q[0], 70, q[7] > 0 ? C.b : C.ink2, F.UI(22, 700));
      const a0 = pl, a1 = pl + q[7] * 0.4; curveArrow(q[0] + R * 1.95 * Math.cos(a0), Py - R * 1.95 * Math.sin(a0), q[0] + R * 1.95 * Math.cos(a1), Py - R * 1.95 * Math.sin(a1), 0.2, 1, C.b, 2.4);
      tagPad(q[5], q[0] + sg * 52, 484, C.b, F.UI(16, 700), AL('left'));
      stopwatch(q[0], 484, 34, u * (q[7] > 0 ? 1 : 0.98378), { col: C.star });
      if (u >= 1) text(T(q[6]), q[0], 546, C.star, F.UI(20, 700));
    }));
  });
  // b4: the lock ladders and the inclination slider
  const ld = fade(t, S('b4') + 0.2, 0.5);
  if (ld > 0) grp(ld, () => {
    const c0 = cue('b4', 0), c1 = cue('b4', 1), c2 = cue('b4', 2);
    let inc = 98; if (t > c0 && t < c1) inc = 98 - 26 * Math.sin(Math.PI * clamp((t - c0) / (c1 - c0 - 0.3))) ;
    inc = mixN(inc, 51.6, smooth(t, c2, 1.0));
    const lx = RX(140, 1000), L = lockLadder(lx, 210, 1000, { inc: inc, gap: 150 });
    const y2 = 360, hr = L.real(15), hs = L.sphere(15);
    grp(fade(t, c1, 0.4) * fadeOut(t, c2, 0.4), () => tagPad('562 km', L.X(hr), y2 + 82, C.star, F.UI(18, 700)));
    grp(fade(t, c2 + 0.6, 0.4), () => { tagPad('497 km', L.X(hr), y2 + 82, C.star, F.UI(18, 700)); tagPad('57 km', (L.X(hs) + L.X(hr)) / 2 - 34, (210 + y2) / 2, C.star, F.UI(18, 700)); });
    // the slider: inclination grows to the right (an axis)
    const sx0 = 380, sx1 = 900, sy = 520, Xi = (v) => sx0 + (v - 40) / 60 * (sx1 - sx0);
    line(sx0, sy, sx1, sy, C.line, 3);
    [40, 60, 80, 100].forEach((v) => { line(Xi(v), sy - 5, Xi(v), sy + 5, C.muted, 1.2); text(v + '°', Xi(v), sy + 20, C.muted, F.SN(13)); });
    text(T('inclination'), HE ? sx1 + 20 : sx0 - 20, sy, C.ink2, F.UI(17, 700), HE ? 'left' : 'right');
    if (t > c2 + 1.2) { const u = ((t - c2 - 1.2) / 1.4) % 1; grp(1 - u, () => circle(Xi(inc), sy, 10 + 16 * u, C.b, 2)); }   // the station's inclination, marked while the row holds
    dot(Xi(inc), sy, 10, C.b); circle(Xi(inc), sy, 10, C.text, 1.6);
    tagPad(ltr('i = ' + q6deg(inc)), Xi(inc), sy - 28, C.b, F.UI(17, 700));
  });
}

/* ------------------------------------------------------------------ C: the frozen orbit */
const Q6C = { x: 400, y: 290, A: 130, col: 960 };
function q6C(t) {
  const sg = HE ? -1 : 1, cx = X(Q6C.x), cy = Q6C.y, A = Q6C.A, colX = X(Q6C.col), eF = K5.frozenE(K4.RE_EQ + 786, 98.62);
  const c1 = (k) => cue('c1', k), c2 = (k) => cue('c2', k), c3 = (k) => cue('c3', k), c4 = (k) => cue('c4', k);
  // the perigee creeps backward (clockwise) from 'turns' until 'northernmost', then eases to the top
  const creep = -0.32 * clamp(t - c1(0), 0, c3(0) - c1(0)), top = smooth(t, c3(0), 1.0);
  let ang = creep; { let tgt = 0; while (tgt - creep > Math.PI) tgt -= 2 * Math.PI; while (creep - tgt > Math.PI) tgt += 2 * Math.PI; ang = mixN(creep, tgt, top); }
  // the eccentricity: 0.003 until 'rounder', then toward a round orbit; 0.00103 from 'thousandth'
  const e = mixN(mixN(0.003, 0.0016, smooth(t, c3(2), 1.0)), eF, smooth(t, c4(0), 0.9));
  const fz = frozenPushes(cx, cy, A, { e: e, ang: ang, unit: 30, earthR: 60, push2: fade(t, c1(1), 0.4), push3: fade(t, c3(1), 0.4),
    pear: smooth(t, c2(1), 1.2) * (1 - smooth(t, S('c3'), 0.8)), mirror: fade(t, c2(0), 0.4) * fadeOut(t, S('c3'), 0.4),
    bars: fade(t, c4(0), 0.4), barY: 522, sat: 2 * Math.PI * (t - S('T2')) / 3.2, lock: fade(t, c4(0) + 0.6, 0.4) });
  // c1: the pin at latitude 32° and the height over it, changing as the perigee turns; the same at 'frozen'
  const pa = fade(t, c1(2), 0.4);
  if (pa > 0) grp(pa, () => {
    const ph = (HE ? 148 : 32) * D2R, er = 60, ed = 0.28, th = Math.PI / 2 + ang, r = A * (1 - ed * ed) / (1 + ed * Math.cos(ph - th));
    const p0 = [cx + er * Math.cos(ph), cy - er * Math.sin(ph)], p1 = [cx + r * Math.cos(ph), cy - r * Math.sin(ph)];
    line(p0[0], p0[1], p1[0], p1[1], C.star, 3.4); dot(p0[0], p0[1], 5, C.star); dot(p1[0], p1[1], 4, C.star);
    text('32°', p0[0] - 18 * Math.cos(ph) - (HE ? -6 : 6), p0[1] + 18 * Math.sin(ph) + 4, C.star, F.SN(14));
    const frozen = t > c4(1), al = HE ? 'right' : 'left', tx = p1[0] + (HE ? -14 : 14);
    if (!frozen) tagPad(r < A * 0.92 ? 'now low' : 'now high', tx, p1[1] - 16, C.star, F.UI(16, 700), al);
    else tagPad('the same altitude on every pass', tx, p1[1] - 16, C.star, F.UI(16, 700), al);
  });
  // c1: the perigee named until the pin comes; the header over the column until 'frozen'
  grp(fade(t, S('c1') + 0.2, 0.4) * fadeOut(t, c1(2) - 0.3, 0.4), () => {
    const ux = (fz.peri[0] - cx) / Math.hypot(fz.peri[0] - cx, fz.peri[1] - cy), uy = (fz.peri[1] - cy) / Math.hypot(fz.peri[0] - cx, fz.peri[1] - cy);
    tagPad('perigee', fz.peri[0] + ux * 40, fz.peri[1] + uy * 40 + 6, C.d, F.UI(16, 700));
  });
  grp(fade(t, c1(0), 0.4) * fadeOut(t, c4(1) - 0.5, 0.4), () => text(T('the ellipse turns too'), colX, 112, C.text, F.UI(24, 700)));
  // the column
  grp(fade(t, c1(1), 0.4), () => text(T('oblateness: almost 3° a day, backward'), colX, 160, C.b, F.UI(20, 700)));
  grp(fade(t, c3(1), 0.4), () => text(T('north-south asymmetry: forward'), colX, 206, C.a, F.UI(20, 700)));
  const jb = fade(t, c2(2), 0.4) * fadeOut(t, S('c3'), 0.4);
  if (jb > 0) grp(jb, () => {
    const x0 = colX - 200, w = 400, x = (v) => HE ? x0 + w - v : x0 + v;
    [['J2', 400, C.b, 300], ['J3', Math.max(2, 400 / 430), C.a, 350]].forEach((q) => {
      ctx.save(); ctx.fillStyle = q[2]; ctx.fillRect(Math.min(x(0), x(q[1])), q[3] - 9, q[1], 18); ctx.restore();
      text(q[0], HE ? x0 + w + 12 : x0 - 12, q[3], q[2], FG(20, 700), HE ? 'left' : 'right');
    });
    text(T('430 times smaller'), x(14), 350, C.a, F.UI(18, 700), AL('left'));
  });
  // the eccentricity slider (an axis: e grows to the right)
  const es = fade(t, c3(2), 0.4);
  if (es > 0) grp(es, () => {
    const s0 = colX - 190, s1 = colX + 190, sy = 410, Xe = (v) => s0 + v / 0.004 * (s1 - s0);
    line(s0, sy, s1, sy, C.line, 3);
    [0, 0.001, 0.002, 0.003, 0.004].forEach((v) => { line(Xe(v), sy - 5, Xe(v), sy + 5, C.muted, 1.2); text(K4.fmt(v, 3), Xe(v), sy + 20, C.muted, F.SN(13)); });
    text('e', s0 - 18, sy, C.ink2, FX_I(24), 'right');
    dot(Xe(e), sy, 10, C.star); circle(Xe(e), sy, 10, C.text, 1.6);
    if (t < c4(0)) tagPad('rounder', Xe(e), sy - 30, C.star, F.UI(16, 700)); else tagPad(ltr('e ≈ 0.001'), Xe(e), sy - 30, C.star, F.UI(17, 700));
  });
  grp(fade(t, c4(1), 0.4), () => term('frozen orbit', colX, 94, C.c, 52, 1, smooth(t, c4(1) + 0.2, 0.6)));
  // c4: both pushes at full strength, cancelling
  const cn = fade(t, c4(2), 0.4);
  if (cn > 0) grp(cn, () => {
    const pu = 0.5 + 0.5 * Math.sin(8 * (t - c4(2)));
    tagPad('≈ 3° a day', cx + 100, 508, C.b, F.UI(15, 700), 'left'); tagPad('≈ 3° a day', cx - 100, 536, C.a, F.UI(15, 700), 'right');
    grp(0.75 + 0.25 * pu, () => text(ltr('−3 + 3 = 0'), colX, 506, C.star, F.UI(30, 700)));
  });
}

/* ------------------------------------------------------------------ D: precession instead of fuel; the full picture */
function q6D(t) {
  const sg = HE ? -1 : 1, gx = X(320), gy = 300, R = 88;
  const d1 = (k) => cue('d1', k), d2 = (k) => cue('d2', k), d3 = (k) => cue('d3', k), d4 = (k) => cue('d4', k);
  const fx = X(960), fy = 300, fR = 56;
  // d1, d2: the globe with two rings of one tilt (72°), low (C.b) and high (C.a), turning westward at their own rates
  const gl = fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('d3'), 0.5);
  const dA = 30 * clamp(t - d1(1), 0, S('d2') - d1(1)), dB = 97 * eio3(clamp((t - d2(1)) / (d2(2) - d2(1)))), dTot = dA + dB;
  const days = t < S('d2') ? dA : dB;
  if (gl > 0) grp(gl, () => {
    const G = globe(gx, gy, R, { lat0: 24, grid: 0.6 });
    const two = fade(t, d1(1), 0.5), nl = 60 - 2.35 * dTot, nh = 60 - 2.04 * dTot;
    orbit3d(G, 72, nl, { rho: 1.3, col: C.b, w: 2.4 });
    grp(two, () => orbit3d(G, 72, nh, { rho: 1.62, col: C.a, w: 2.4 }));
    if (t < S('d2')) grp(two, () => { text(T('lower: turns faster'), gx, gy + R * 1.62 + 30, C.b, F.UI(17, 700)); text(T('higher: turns slower'), gx, gy - R * 1.62 - 22, C.a, F.UI(17, 700)); });
    // d2: six satellites on the low ring, one launch; the first climbs at 'waiting', the others after 'thirty'
    const six = fade(t, d2(0), 0.4);
    if (six > 0) grp(six, () => {
      const ring = orbit3d(G, 72, nl, { rho: 1.3, col: C.b, w: 0.01, a: 0 }), hi = orbit3d(G, 72, nh, { rho: 1.62, col: C.a, w: 0.01, a: 0 });
      for (let k = 0; k < 6; k++) {
        const tk = k === 0 ? d2(1) : d2(2) + 0.6 + 0.3 * k, up = smooth(t, tk, 0.9), u = 0.9 + 0.16 * k + 0.5 * (t - d2(0));
        const p = ring.pt(u), q = hi.pt(u), x = mixN(p.x, q.x, up), y = mixN(p.y, q.y, up);
        if (!(p.hid && up < 0.5) && !(q.hid && up >= 0.5)) { dot(x, y, 5, up > 0.5 ? C.a : C.b); circle(x, y, 5, C.text, 1.2); }
      }
      rocketIcon(gx, gy + R * 1.62 + 40, 1.1); text(T('one launch'), gx, gy + R * 1.62 + 78, C.ink2, F.UI(17, 700));
      text(T('FORMOSAT-3/COSMIC, 2006 · i = 72°'), gx, 84, C.muted, F.UI(17, 600));
      grp(fade(t, d2(1), 0.4), () => tagPad('516 → 800 km', gx + sg * (R * 1.62 + 20), gy - 40, C.a, F.UI(17, 700), AL('left')));
    });
  });
  // d1: the price tag of a plane change, with a question mark
  grp(fade(t, d1(0), 0.4) * fadeOut(t, S('d2'), 0.4), () => { priceTag('plane change', fx, 120, C.d, { swing: 0.06 * Math.sin(2 * (t - d1(0))) }); qMark(fx + 150 * sg, 150, 64, C.star); });
  // d1 at 'apart', d2: the node lines seen from above the pole, opening like a fan (westward: clockwise)
  const fa = t < S('d2') + 0.5 ? fade(t, d1(2), 0.5) * fadeOut(t, S('d2'), 0.4) : fade(t, d2(1) - 0.3, 0.4) * fadeOut(t, S('d3'), 0.5);
  if (fa > 0) grp(fa, () => {
    const base = Math.PI / 2;
    let lines;
    if (t < S('d2') + 0.5) lines = [{ ang: base - 2.04 * dA * D2R, col: C.a }, { ang: base - 2.35 * dA * D2R, col: C.b }];
    else {
      const dd = days, l1 = base - 2.04 * dd * D2R, l0 = base - 2.35 * dd * D2R;
      lines = [{ ang: l1, col: C.a }, { ang: l0, col: C.b }];
      const fan = smooth(t, d2(2) + 0.6, 1.6);
      if (fan > 0) { lines = [{ ang: l1, col: C.a }]; for (let k = 1; k < 6; k++) lines.push({ ang: l1 - 30 * D2R * Math.min(k, 1 + (k - 1) * fan) , col: k === 1 ? C.a : C.a, a: k === 1 ? 1 : fan }); }
    }
    planeFan(fx, fy, fR, { lines: lines, arcs: t < S('d2') ? fade(t, d1(2) + 0.3, 0.4) : 1, L: 2.1 });
    text(T('no engine'), fx, fy - fR * 2.1 - 30, C.c, F.UI(18, 700));
    if (t >= S('d2') + 0.5) {
      grp(fade(t, d2(1), 0.4), () => {
        text(T('516 km: 2.35° a day'), fx, 440, C.b, F.UI(17, 700)); text(T('800 km: 2.04° a day'), fx, 470, C.a, F.UI(17, 700));
        text(T('apart: 0.31° a day'), fx, 506, C.star, F.UI(18, 700));
        text(T('day') + ' ' + Math.round(days), HE ? fx - fR * 2.6 : fx + fR * 2.6, fy - fR * 2.1, C.star, F.UI(18, 700), AL('right'));
      });
    }
  });
  // d3: the two prices, the time
  const pz = fade(t, S('d3') + 0.2, 0.5) * fadeOut(t, S('d4'), 0.5);
  if (pz > 0) grp(pz, () => {
    const lx = RX(150, 880), mid = d3(0) + 0.55 * (d3(1) - d3(0));
    const L = priceLadder(lx, 200, 880, [
      { label: 'raising 516 → 800 km', val: '≈ 150 m/s', dv: 152 * smooth(t, d3(0), 0.6), col: C.c, a: fade(t, d3(0), 0.3) },
      { label: 'turning the plane 30° with the engine', val: t > d3(1) ? '≈ 3,700 m/s' : null, dv: 3670 * smooth(t, d3(1), 1.0), col: C.d, a: fade(t, mid, 0.3) }
    ], { linear: true, dv1: 4000, axis: 0, gap: 120, barH: 22 });
    // 'each raise': six small climbs light one by one after the first price; the second rung's question waits from mid-row
    const sx = L.X(152) + 12 + measure(T('≈ 150 m/s'), FG(18, 700)) + 34;
    for (let k = 0; k < 6; k++) grp(fade(t, d3(0) + 0.7 + 0.35 * k, 0.25), () => { const x = sx + 30 * k, y = L.y(0); arrow(x, y + 9, x, y - 9, C.c, 2.2); dot(x, y - 12, 4, C.a); });
    grp(fade(t, mid, 0.3) * (1 - fade(t, d3(1), 0.3)), () => qMark(L.X(0) + 40, L.y(1), 34, C.star));
    grp(fade(t, d3(1) + 1.0, 0.4), () => text(T('× 25'), L.X(3670), L.y(1) + 44, C.d, F.UI(26, 700), 'right'));
    const cal = clamp((t - d3(1) - 1.6) / Math.max(0.8, d3(2) - d3(1) - 1.6)) * 19;   // the months fill after '× 25', full at 'time'
    grp(fade(t, d3(0) + 0.5, 0.4), () => { calendarStrip(X(150), 420, 570, 19, (i) => i < Math.floor(cal), C.star); text(T('months'), X(150), 404, C.muted, F.UI(15, 700), AL('left')); });
    grp(fade(t, d3(2), 0.4), () => { text(T('more than a year and a half'), X(150), 480, C.star, F.UI(20, 700), AL('left')); chip(T('the price: time'), X(960), 435, C.star); });
  });
  // d4: the table of the whole chapter
  const tb = fade(t, S('d4') + 0.2, 0.5);
  if (tb > 0) grp(tb, () => fightUseTable(RX(80, 1120), 150, 1120, { rows: [0, 1, 2, 3, 4, 5].map((k) => fade(t, S('d4') + 0.4 + 0.45 * k, 0.35)), fight: fade(t, d4(0), 0.4), use: fade(t, d4(1), 0.4), works: fade(t, d4(2), 0.4), rowH: 54 }));
}

/* ------------------------------------------------------------------ E: three things to take away; the chapter summary */
function q6E(t) {
  const sg = HE ? -1 : 1;
  const tw = fadeOut(t, cue('e4', 0), 0.5);
  if (tw > 0) grp(tw, () => takeaways(t, S('e1'), E('e4') + 5, [
    (x, y) => {
      itemText('the oblateness turns the plane east, at the Sun\'s pace', x, y - 14, C.text, 26);
      const y2 = y + 30;
      grp(fade(t, cue('e1', 0) + 1.3, 0.4), () => {                  // the plane and the Sun's ray turning together, from 'sun-synchronous'
        const g = x + sg * 16, a = Math.PI * 0.8 + 0.6 * (t - cue('e1', 0) - 1.3);
        earth(g, y2, 10); line(g - 22 * Math.cos(a - 0.4), y2 + 22 * Math.sin(a - 0.4), g + 22 * Math.cos(a - 0.4), y2 - 22 * Math.sin(a - 0.4), C.b, 2.2);
        line(g + 13 * Math.cos(a), y2 - 13 * Math.sin(a), g + 30 * Math.cos(a), y2 - 30 * Math.sin(a), C.star, 2);
      });
      grp(fade(t, cue('e1', 1), 0.4), () => itemText('0.9856° a day east', x + sg * 46, y2, C.ink2, 22));
      grp(fade(t, cue('e1', 2), 0.4), () => itemText('600 km: 97.8°, retrograde', x + sg * Math.max(330, 46 + measure(T('0.9856° a day east'), F.UI(22, 600)) + 44), y2, C.b, 22));
    },
    (x, y) => {
      itemText('count the Earth\'s turns relative to the orbit plane', x, y - 14, C.text, 26);
      const y2 = y + 30;
      grp(fade(t, cue('e2', 0) + 1.2, 0.4), () => {                  // a meridian turning under the plane, from 'repeat ground track'
        const g = x + sg * 16, a = Math.PI / 2 + 2 * (t - cue('e2', 0) - 1.2);
        earth(g, y2, 10); line(g, y2, g + 15 * Math.cos(a), y2 - 15 * Math.sin(a), C.star, 2); line(g, y2 - 20, g, y2 + 20, C.b, 2.2);
      });
      grp(fade(t, cue('e2', 1), 0.4), () => itemText('24 h only when sun-synchronous', x + sg * 46, y2, C.ink2, 22));
      grp(fade(t, cue('e2', 2), 0.4), () => {
        const g = x + sg * (46 + measure(T('24 h only when sun-synchronous'), F.UI(22, 600)) + 22); line(g, y2 - 9, g + sg * 60, y2 - 9, C.muted, 1.6); line(g, y2 + 9, g + sg * 60, y2 + 9, C.b, 1.6);
        [8, 30, 50].forEach((d, k) => line(g + sg * d, y2 - 9, g + sg * (d - 5 - 2 * k), y2 + 9, hx(k === 1 ? C.star : C.ink2, 'cc'), 1.4, [2, 3]));
        itemText('the lock altitude depends on inclination', g + sg * 74, y2, C.ink2, 22);
      });
    },
    (x, y) => {
      itemText('frozen: e ≈ 0.001, perigee over the north', x, y - 14, C.text, 26);
      const y2 = y + 30;
      grp(fade(t, cue('e3', 0) + 1.6, 0.4), () => {                  // the nearly round orbit from 'eccentricity'; its perigee lands on top at 'north'
        const g = x + sg * 16, top = smooth(t, cue('e3', 1), 0.7), pa = Math.PI / 2 - 2.4 * (1 - top);
        ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(g, y2 + 3, 13, 17, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); earth(g, y2 + 2, 6);
        dot(g + 13 * Math.cos(pa), y2 + 3 - 17 * Math.sin(pa), 3.5, C.d);
      });
      grp(fade(t, cue('e3', 2), 0.4), () => {
        const g = x + sg * 50; line(g + sg * 30, y2 - 12, g + sg * 30, y2 + 12, C.ink2, 1.6);
        ctx.save(); ctx.fillStyle = C.b; ctx.fillRect(Math.min(g + sg * 30, g + sg * 58), y2 - 9, 28, 7); ctx.fillStyle = C.a; ctx.fillRect(Math.min(g + sg * 2, g + sg * 30), y2 + 2, 28, 7); ctx.restore();
        itemText('they balance each other', g + sg * 72, y2, C.ink2, 22);
      });
    }
  ], [cue('e1', 0), cue('e2', 0), cue('e3', 0)]));
  // e4: three chips under the list slide together into the chapter-summary card; the life of one satellite draws under it
  const e4 = fade(t, S('e4'), 0.4);
  if (e4 > 0) grp(e4, () => {
    const mv = smooth(t, cue('e4', 0), 0.8), gone = fade(t, cue('e4', 0) + 0.55, 0.35);
    [['who moves it', -360, C.d], ['what a fix costs', 0, C.star], ['what comes free', 360, C.b]].forEach((q) => grp(1 - gone, () => {
      const x = 640 + sg * q[1] * (1 - 0.42 * mv), y = mixN(560, 300, mv);
      chip(T(q[0]), x, y, q[2]);
    }));
    nextUp(t, cue('e4', 0) + 0.85, 'Chapter summary', 'An orbit is something you maintain', 300);
    const lp = smooth(t, cue('e4', 1) - 0.8, 1.6);
    if (lp > 0) lifeLine(X(300), X(980), 500, { p: lp, years: 5, end: smooth(t, cue('e4', 1) + 0.6, 0.8), burns: [{ f: 0.25 }, { f: 0.5 }, { f: 0.75 }] });
  });
}

const VIDEO = makeVideo({
  init() {
    k5Fonts();
    Q6_A143 = Math.cbrt(K4.MU * Math.pow(864000 / 143 / (2 * Math.PI), 2));
    Q6_SEG = [[cue('a2', 1), cue('a2', 1) + 3.0, 2 * Math.PI], [cue('a3', 0), cue('a3', 1) + 1.0, Math.PI / 2], [cue('a4', 0), S('T1') + 1, 0.22 * (S('T1') + 1 - cue('a4', 0))]];
    TAGS.push([S('a2'), S('T1'), ['not to scale']]);
    TAGS.push([S('T2'), cue('c2', 1), ['exaggerated']]);
    TAGS.push([cue('c2', 1), S('c3'), ['much exaggerated']]);
    TAGS.push([S('c3'), S('T3'), ['exaggerated']]);
    TAGS.push([cue('d1', 1), S('d3'), ['exaggerated']]);
  },
  scenes(t) {
    q6title(t, 0, S('a1') + 0.2, 'Chapter 5 · Topic 6 · Summary', 'Using orbital perturbations', 'How do you make perturbations work for you?');
    if (t > S('a1') - 0.1 && t < S('T1') + 0.7) grp(fade(t, S('a1'), 0.5) * fadeOut(t, S('T1'), 0.5), () => q6A(t));
    if (t > S('T1') && t < S('T2') + 0.7) grp(fade(t, S('T1') + 0.1, 0.5) * fadeOut(t, S('T2'), 0.5), () => q6B(t));
    if (t > S('T2') && t < S('T3') + 0.7) grp(fade(t, S('T2') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), () => q6C(t));
    if (t > S('T3') && t < S('T4') + 0.7) grp(fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('T4'), 0.5), () => q6D(t));
    if (t > S('T4')) q6E(t);
  }
});
window.VIDEO = VIDEO;
