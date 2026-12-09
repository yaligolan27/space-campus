/* Chapter 5, topic 1 summary video ("the Earth's oblateness and nodal precession"): the scenes, on core.js, ch01_kit.js and
   ch05_kit.js. Storyboard: courses/apollo/chapters/05-perturbations-and-maneuvers/videos/plan.md (ch05_t1). Times come only from
   rows and cue words. Bilingual: every word through T(), the Hebrew below; reading-order layouts mirrored with X(); globes, the
   side view of the Earth and the graphs are not mirrored. Names of this file start with u1. */
'use strict';
Object.assign(DICT, {
  'Chapter 5 · Topic 1 · Summary': 'פרק 5 · נושא 1 · סיכום', 'Oblateness and nodal precession': 'פחיסות ופרצסיה של קו הצמתים',
  "Who turns the orbit's plane?": 'מי מסובב את מישור המסלול?', 'one force': 'כוח אחד', "Kepler's orbit": 'המסלול של קפלר',
  "the station's orbit, one month": 'המסלול של תחנת החלל, חודש אחד', 'almost 0': 'כמעט 0', 'a computed example': 'דוגמה מחושבת',
  'orbital perturbation': 'הפרעת מסלול', '15 laps a day': '15 הקפות ביום', 'lap': 'הקפה',
  '6,378 km': '6,378 ק״מ', '6,357 km': '6,357 ק״מ', '21 km': '21 ק״מ', 'the belt model': 'מודל החגורה', 'a belt of mass': 'חגורת מסה',
  'the sphere': 'הכדור', 'the belt': 'החגורה', 'sideways pull': 'המשיכה הצידית', 'latitude': 'קו רוחב', 'gravity': 'כבידה', 'sideways': 'הצידה',
  '8.6 m/s²': '8.6 מ׳/ש׳²', '12 mm/s²': '12 מ״מ/ש׳²', 'a spinning top': 'סביבון', 'line of nodes': 'קו הצמתים',
  'nodal precession': 'פרצסיה של קו הצמתים', '° a day': 'מעלות ליום', 'eccentricity': 'אקסצנטריות', 'the space station': 'תחנת החלל', 'a day': 'ביום', '4.95° a day': ltr('4.95°') + ' ביום',
  '0.04° a day = 14° a year': ltr('0.04°') + ' ביום = ' + ltr('14°') + ' בשנה', 'direct': 'ישר', 'polar': 'קוטבי', 'retrograde': 'נסוג',
  '0° a day': ltr('0°') + ' ביום', 'topic 6': 'נושא 6',
  'small but persistent; the biggest is the oblateness': 'קטנות אבל מתמידות; הגדולה היא הפחיסות', 'Ω changes, i stays': 'Ω משתנה, i נשארת',
  '5° a day': ltr('5°') + ' ביום', '14° a year': ltr('14°') + ' בשנה', 'Topic 2': 'נושא 2',
  'Apsidal rotation and more gravity perturbations': 'סיבוב קו האפסידים והפרעות כבידה נוספות'
});

/* ------------------------------------------------------------------ shared bits */
const u1km = (v) => HE ? ltr(v) + ' ק״מ' : v + ' km';
function u1pt(G, inc, node, rho, u) { const i = inc * D2R, su = Math.sin(u), cu = Math.cos(u); return G.P(Math.asin(clamp(Math.sin(i) * su, -1, 1)) / D2R, node + Math.atan2(Math.cos(i) * su, cu) / D2R, rho); }
function u1unit(ax, ay, bx, by) { const l = Math.hypot(bx - ax, by - ay) || 1; return [(bx - ax) / l, (by - ay) / l]; }
// a card with a label (Greek allowed) over a value, centred on (x, y)
function u1read(lbl, val, x, y, col, w) {
  const vf = FG(32, 700); w = w || Math.max(170, measure(val, vf) + 50);
  card(x - w / 2, y - 46, w, 92, null, 'e0'); text(lbl, x, y - 22, C.muted, FG(17, 600)); text(val, x, y + 15, col || C.text, vf);
  return w;
}
// the equatorial plane as a translucent disc around a globe
function u1eqDisc(G, rho, a) {
  grp(a, () => { ctx.save(); ctx.beginPath(); for (let k = 0; k <= 90; k++) { const p = G.P(0, k * 4, rho); k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } ctx.closePath(); ctx.fillStyle = rgba(C.a, 0.08); ctx.fill(); ctx.strokeStyle = rgba(C.a, 0.35); ctx.setLineDash([5, 6]); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); });
}
const U1_FORM = ['Δ', 'Ω', '≈', '~−', '2.06474', '·', '10', '^14', '·', 'a', '^−3.5', '·', 'cos', ' ', 'i', '·', '(', '1', '−', 'e', '^2', ')', '^−2'];
const U1_IA = 9, U1_II = 14, U1_IE = 19;                              // the items a, i, e of the formula
// an equation (left to right) with a word after it in reading order; anchor 'center' or 'start' (x the reading-order start)
function u1eqWord(eq, word, x, y, size, colEq, colWord, anchor) {
  const fe = FG(size, 700), fw = F.UI(size, 600), w1 = measure(eq, fe), wd = word ? T(word) : '', w2 = wd ? measure(wd, fw) : 0, gap = wd ? size * 0.35 : 0, w = w1 + gap + w2;
  const x0 = anchor === 'start' ? (HE ? x - w : x) : x - w / 2;
  if (HE) { if (wd) text(wd, x0, y, colWord || C.ink2, fw, 'left'); text(eq, x0 + w2 + gap, y, colEq || C.text, fe, 'left'); }
  else { text(eq, x0, y, colEq || C.text, fe, 'left'); if (wd) text(wd, x0 + w1 + gap, y, colWord || C.ink2, fw, 'left'); }
  return w;
}

/* ------------------------------------------------------------------ A: Kepler's orbit, then a month of the station's orbit */
const U1_ROWS = ['a', 'e', 'i', 'Ω', 'ω', 'ν'];
function u1day(t) {                                                   // the day counter: 0 at 'capital' (a2), 30 near the end of a3, then creeping on in a5
  const t0 = cue('a2', 1), t1 = E('a3') - 0.4;
  let d = 30 * clamp((t - t0) / (t1 - t0));
  if (t > cue('a5', 1)) d += 0.6 * (t - cue('a5', 1));
  return d;
}
function sceneA(t) {
  const sg = HE ? -1 : 1, gx = X(300), gy = 290, R = 102, inc = 51.6, node = 30, lapT = 3.0;
  const G = globe(gx, gy, R, { lat0: 20 });
  const u = 2 * Math.PI * (t - S('a1')) / lapT, sp = u1pt(G, inc, node, 1.42, u), sv = u1pt(G, inc, node, 1.42, u + 0.06);
  orbit3d(G, inc, node, { rho: 1.42, col: C.b });
  if (!sp.hid) sat(sp.x, sp.y, 1);
  // gravity: one force
  const g1 = smooth(t, cue('a1', 0), 0.5);
  if (g1 > 0 && !sp.hid) { const d = u1unit(sp.x, sp.y, gx, gy); arrowP(sp.x, sp.y, sp.x + d[0] * 72, sp.y + d[1] * 72, g1, C.a, 3.2); }
  grp(fade(t, cue('a1', 0), 0.4) * fadeOut(t, S('a4'), 0.4), () => chip(T('one force'), gx, 112, C.a));
  // a4: three short perturbing pulls on the satellite; they pulse once a lap from 'never'
  const pa = fade(t, S('a4') + 0.3, 0.5);
  if (pa > 0 && !sp.hid) {
    const ph = ((t - S('a1')) / lapT) % 1, pulse = t > cue('a5', 0) ? 1 + 0.45 * Math.exp(-Math.pow(ph / 0.08, 2)) : 1;
    const lat = Math.asin(Math.sin(inc * D2R) * Math.sin(u)) / D2R, lon = node + Math.atan2(Math.cos(inc * D2R) * Math.sin(u), Math.cos(u)) / D2R;
    const ft = G.P(0, lon, 1.42 * Math.cos(lat * D2R)), dB = u1unit(sp.x, sp.y, ft.x, ft.y), dD = u1unit(sv.x, sv.y, sp.x, sp.y), dE = u1unit(gx, gy, sp.x, sp.y);
    grp(pa, () => {
      arrowP(sp.x, sp.y, sp.x + dB[0] * (8 + 16 * Math.abs(Math.sin(lat * D2R))) * pulse, sp.y + dB[1] * (8 + 16 * Math.abs(Math.sin(lat * D2R))) * pulse, 1, C.b, 2.6);
      arrowP(sp.x, sp.y, sp.x + dD[0] * 22 * pulse, sp.y + dD[1] * 22 * pulse, 1, C.d, 2.6);
      arrowP(sp.x, sp.y, sp.x + dE[0] * 18 * pulse, sp.y + dE[1] * 18 * pulse, 1, C.e, 2.6);
    });
  }
  grp(fade(t, cue('a4', 0), 0.5), () => term('orbital perturbation', gx, 512, C.d, 50, 1, smooth(t, cue('a4', 0) + 0.2, 0.7)));
  // a5: the lap counter and '15 laps a day'
  grp(fade(t, cue('a5', 0), 0.4), () => {
    chip(T('15 laps a day'), gx, 112, C.star);
    const n = 1 + Math.floor(Math.max(0, t - cue('a5', 0)) / lapT);
    text(T('lap') + ' ' + n, X(110), 200, C.ink2, F.UI(20, 700));
  });
  // the table of the six elements at the reading-order end
  const ta = fade(t, S('a1') + 0.5, 0.5);
  if (ta > 0) grp(ta, () => {
    const x0 = RX(640, 580), y0 = 150, rh = 50, xs = X(690), xv = X(740), xl = X(1040), xc = X(1130);
    card(x0, 96, 580, 400, null, 'd8');
    const month = fade(t, cue('a2', 0), 0.4), day = u1day(t);
    grp(1 - month, () => text(T("Kepler's orbit"), X(668), 124, C.ink2, F.UI(20, 700), AL('left')));
    grp(month, () => { text(T("the station's orbit, one month"), X(668), 124, C.text, F.UI(20, 700), AL('left')); text(T('day') + ' ' + Math.floor(day), X(1196), 124, C.star, F.UI(20, 700), AL('right')); });
    const unl = [cue('a3', 0), null, null, cue('a2', 1), cue('a2', 2), null];
    U1_ROWS.forEach((s, k) => {
      const y = y0 + 14 + k * rh, lockT = cue('a1', 1) + 0.28 * k, ul = unl[k] ? smooth(t, unl[k], 0.5) : 0, catchUp = unl[k] ? clamp((t - unl[k]) / 1.2) : 0;
      if (k) line(x0 + 16, y - rh / 2, x0 + 564, y - rh / 2, rgba('#ffffff', 0.06), 1);
      const glow = k === 2 ? smooth(t, cue('a3', 1), 0.5) : 0;
      if (glow > 0) grp(glow, () => { ctx.save(); rrect(x0 + 10, y - rh / 2 + 3, 560, rh - 6, 10); ctx.fillStyle = rgba(C.c, 0.14); ctx.fill(); ctx.strokeStyle = rgba(C.c, 0.6); ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); });
      text(s, xs, y, k === 5 ? C.star : C.a, 'italic 400 30px "STIX Two Text"');
      let v, col = ul > 0.5 ? C.d : C.text;
      if (k === 0) {
        const alt = 420 - 0.07 * Math.min(30, day) * catchUp;
        v = (HE ? 'גובה ' : 'altitude ') + (day >= 30 && catchUp >= 1 ? (HE ? ltr('420.0 → 417.9') + ' ק״מ' : '420.0 → 417.9 km') : u1km(alt.toFixed(1)));
      } else if (k === 1) v = T('almost 0');
      else if (k === 2) { v = '51.6°'; col = glow > 0.5 ? C.c : C.text; }
      else if (k === 3) v = (((120 - 4.95 * day * catchUp) % 360 + 360) % 360).toFixed(1) + '°';
      else if (k === 4) v = (30 + 3.70 * day * catchUp).toFixed(1) + '°';
      else { v = Math.floor(((t - S('a1')) * 150) % 360) + '°'; col = C.star; }
      text(v, xv, y + 1, col, F.SN(24), AL('left'));
      if (k < 5) { const lp = pop(t, lockT, 0.35); if (lp.on) grp(lp.a * (1 - smooth(t, (unl[k] || 1e9) + 0.5, 0.4)), () => lockIcon(xl, y, 0.9, ul, k === 2 && glow > 0.5 ? C.c : C.ink2)); }
      if (k === 3 || k === 4) grp(fade(t, unl[k] + 0.4, 0.4), () => chip(degDay(k === 3 ? -5 : 3.7, k === 3 ? 0 : 1), xc, y, C.d));
    });
    grp(fade(t, cue('a3', 1) + 0.4, 0.4), () => text(T('a computed example'), X(668), 474, C.muted, F.UI(16, 600), AL('left')));
  });
  // a5: the bucket fills drop by drop
  const bk = fade(t, cue('a5', 1), 0.4);
  if (bk > 0) grp(bk * fadeOut(t, S('T1'), 0.3), () => bucketDrip(X(1150), 560, 0.8, 0.15 + 0.6 * clamp((t - cue('a5', 1)) / 4), t));
}

/* ------------------------------------------------------------------ B: the belt model */
function sceneB(t) {
  const sg = HE ? -1 : 1, cx = X(400), cy = 312, R = 140, px = X(960);
  const fl = smooth(t, cue('b1', 0), 1.0), belt = smooth(t, cue('b2', 1), 0.7), sph = smooth(t, cue('b2', 0), 0.5);
  // the satellite on its meridian: lat 40 in b3, then sliding in b4
  let lat = 40;
  if (t > cue('b4', 0)) lat = 40 - 40 * smooth(t, cue('b4', 0), 0.8);
  if (t > cue('b4', 1)) lat = 90 * smooth(t, cue('b4', 1), 1.4);
  if (t > cue('b4', 2)) lat = 90 - 45 * smooth(t, cue('b4', 2), 0.8);
  const satOn = fade(t, S('b3'), 0.4), rs = R * 1.55;
  // the edge-on orbit (b3) and the meridian (b4)
  if (satOn > 0) grp(satOn * fadeOut(t, S('b4'), 0.5), () => { const a = 40 * D2R; line(cx - rs * 1.12 * Math.cos(a), cy + rs * 1.12 * Math.sin(a), cx + rs * 1.12 * Math.cos(a), cy - rs * 1.12 * Math.sin(a), rgba(C.a, 0.55), 1.6, [6, 5]); });
  if (t > S('b4')) grp(fade(t, S('b4'), 0.5), () => { ctx.save(); ctx.strokeStyle = rgba(C.a, 0.45); ctx.lineWidth = 1.4; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.arc(cx, cy, rs, -Math.PI / 2 - 0.05, 0.05); ctx.stroke(); ctx.restore(); });
  circle(cx, cy, R, rgba(C.a, 0.35 + 0.5 * sph), 1.4 + sph, [5, 5]);
  const out = beltEarth(cx, cy, R, { flat: fl, belt: belt, axis: 1, eqLine: fade(t, S('b3'), 0.5), satLat: satOn > 0 ? lat : null, satR: 1.55,
    pullA: smooth(t, cue('b3', 0), 0.5), pullB: smooth(t, cue('b3', 1), 0.5), lenA: 92 });
  // b1: the two radii and the 21 km gap
  const dm = fade(t, cue('b1', 0) + 0.4, 0.5) * fadeOut(t, S('b3'), 0.4);
  if (dm > 0) grp(dm, () => {
    const ex = out.ex;
    arrow(cx, cy + 16, cx + ex, cy + 16, C.ink2, 1.6); tagPad('6,378 km', cx + ex / 2, cy + 38, C.text, F.SN(17));
    arrow(cx - 16, cy, cx - 16, cy - R, C.ink2, 1.6); tagPad('6,357 km', cx - 24, cy - R / 2, C.text, F.SN(17), 'right');
  });
  const gp = fade(t, cue('b1', 1), 0.4) * fadeOut(t, S('b2'), 0.4);
  if (gp > 0) grp(gp, () => { const ex = out.ex; line(cx + R, cy - 26, cx + R, cy - 8, C.b, 2); line(cx + ex, cy - 26, cx + ex, cy - 8, C.b, 2); line(cx + R, cy - 18, cx + ex, cy - 18, C.b, 2); tagPad('21 km', cx + (R + ex) / 2, cy - 44, C.b, F.SN(18)); });
  // the right panel: the term, then the model's name
  grp(fade(t, cue('b1', 2), 0.4) * fadeOut(t, S('b2'), 0.4), () => term('oblateness', px, 150, C.b, 64, 1, smooth(t, cue('b1', 2) + 0.2, 0.7)));
  grp(fade(t, S('b2'), 0.4) * fadeOut(t, S('b4'), 0.4), () => text(T('the belt model'), px, 150, C.text, F.DISP(56)));
  grp(belt * fadeOut(t, S('b3'), 0.4), () => { tagPad('a belt of mass', cx + sg * (out.ex + 14), cy - 60, C.b, F.UI(19, 700), HE ? 'right' : 'left'); line(cx + (HE ? -1 : 1) * (out.ex - 6), cy - 6, cx + (HE ? -1 : 1) * (out.ex + 8), cy - 46, C.b, 1.4); });
  // b3: names of the two pulls
  if (satOn > 0 && out.sat) {
    grp(smooth(t, cue('b3', 0) + 0.3, 0.4) * fadeOut(t, S('b4'), 0.4), () => tagPad('the sphere', out.A[0] - 70, out.A[1] + 6, C.a, F.UI(17, 700)));
    grp(smooth(t, cue('b3', 1) + 0.3, 0.4) * fadeOut(t, S('b4'), 0.4), () => tagPad('the belt', out.B[0] + 46, out.B[1] + 10, C.b, F.UI(17, 700)));
    // b4: '0' at the equator and over the pole, the 45° tick
    if (t > cue('b4', 0)) {
      const z1 = window01(t, cue('b4', 0) + 0.7, cue('b4', 1) + 0.3, 0.3, 0.3), z2 = window01(t, cue('b4', 1) + 1.3, cue('b4', 2) + 0.3, 0.3, 0.3);
      grp(z1, () => chip('0', out.sat[0] + 34, out.sat[1] - 26, C.b)); grp(z2, () => chip('0', out.sat[0] + 34, out.sat[1] - 10, C.b));
      grp(fade(t, cue('b4', 2) + 0.6, 0.4), () => { const a = 45 * D2R; line(cx + (rs - 10) * Math.cos(a), cy - (rs - 10) * Math.sin(a), cx + (rs + 10) * Math.cos(a), cy - (rs + 10) * Math.sin(a), C.star, 2.4); text('45°', cx + (rs + 30) * Math.cos(a), cy - (rs + 30) * Math.sin(a), C.star, F.SN(18)); });
    }
  }
  // b4: the side graph of the sideways pull against latitude, drawn with the motion
  const gr = fade(t, cue('b4', 0), 0.4) * fadeOut(t, S('b5'), 0.4);
  if (gr > 0) grp(gr, () => {
    const P = plotBox(RX(740, 420), 250, 420, 200, { x0: 0, x1: 90, y0: 0, y1: 1.15 });
    P.frame();
    [0, 45, 90].forEach((v) => { line(P.X(v), P.y + P.h, P.X(v), P.y + P.h + 5, C.muted, 1); text(v + '°', P.X(v), P.y + P.h + 16, C.muted, F.SN(13)); });
    text(T('latitude'), P.x + P.w / 2, P.y + P.h + 38, C.muted, F.UI(16, 600)); tagPad('sideways pull', P.x + 10, P.y + 18, C.b, F.UI(15, 700), 'left');
    const reach = t > cue('b4', 1) ? clamp(smooth(t, cue('b4', 1), 1.4)) : 0;
    if (reach > 0) P.curve((v) => Math.sin(2 * v * D2R), 0, 90, 90, C.b, 3, null, reach);
    if (reach > 0 || t > cue('b4', 0) + 0.8) { dot(P.X(lat), P.Y(Math.sin(2 * lat * D2R)), 6, C.star); circle(P.X(lat), P.Y(Math.sin(2 * lat * D2R)), 6, C.text, 1.2); }
  });
  // b5: gravity against the sideways pull; J2
  const b5 = fade(t, cue('b5', 0), 0.4);
  if (b5 > 0) grp(b5, () => {
    const bw = 420, x0 = RX(740, bw), xs0 = HE ? x0 + bw : x0;
    [[T('gravity'), T('8.6 m/s²'), 1, C.a, 230], [T('sideways'), T('12 mm/s²'), 1 / 698, C.b, 330]].forEach((r, k) => {
      const y = r[4], w = Math.max(3, bw * r[2] * smooth(t, cue('b5', 0) + 0.25 * k, 0.6));
      text(r[0] + '  ' + r[1], xs0, y - 24, r[3], F.UI(19, 700), AL('left'));
      ctx.save(); ctx.fillStyle = r[3]; ctx.fillRect(HE ? xs0 - w : xs0, y - 9, w, 18); ctx.restore();
    });
    text('1 / 700', X(950), 282, C.star, F.SN(26));
  });
  grp(fade(t, cue('b5', 1), 0.5), () => text('J2 = 0.00108', X(950), 450, C.b, F.DISP(64)));
}

/* ------------------------------------------------------------------ C: precession */
const U1C = { cx: 640, cy: 270, R: 118, inc: 51.6, rho: 1.42 };
function u1node(t) { return 30 - 6 * Math.max(0, t - cue('c2', 2)); }
function sceneC(t) {
  const sg = HE ? -1 : 1, { cx, cy, R, inc, rho } = U1C;
  const gA = Math.min(fade(t, S('T2'), 0.5), Math.max(fadeOut(t, S('c3'), 0.5), fade(t, S('c4'), 0.5)));
  const node = u1node(t);
  if (gA > 0) grp(gA, () => {
    const G = globe(cx, cy, R, { lat0: 25 });
    u1eqDisc(G, 1.62, 1);
    const trail = []; if (t > cue('c4', 1)) for (let n = 30; n > node + 6; n -= 12) trail.push(n); while (trail.length > 6) trail.shift();
    orbit3d(G, inc, node, { rho: rho, col: C.b, trail: trail, trailA: 0.3 * fade(t, cue('c4', 1), 0.6) });
    // c1: pulls toward the equatorial plane; the ghost that tips down and snaps back
    const pu = fade(t, cue('c1', 0), 0.4) * fadeOut(t, S('c2'), 0.5);
    if (pu > 0) [50, 130, 230, 310].forEach((ud) => { const u = ud * D2R, p = u1pt(G, inc, node, rho, u), la = Math.asin(Math.sin(inc * D2R) * Math.sin(u)), lo = node + Math.atan2(Math.cos(inc * D2R) * Math.sin(u), Math.cos(u)) / D2R, f = G.P(0, lo, rho * Math.cos(la)), d = u1unit(p.x, p.y, f.x, f.y); grp(pu * (p.hid ? 0.25 : 1), () => arrowP(p.x, p.y, p.x + d[0] * 26, p.y + d[1] * 26, 1, C.b, 2.6)); });
    if (t > cue('c1', 1) && t < S('c2') + 0.5) {
      const tip = smooth(t, cue('c1', 1), 1.2), back = smooth(t, cue('c1', 2), 0.4), gi = inc - (inc - 10) * tip * (1 - back);
      grp((1 - back * 0.85) * fadeOut(t, S('c2'), 0.4), () => orbit3d(G, gi, node, { rho: rho, col: C.d, dash: [7, 6], w: 2, far: 0.3 }));
      grp(fade(t, cue('c1', 1) + 0.6, 0.3) * fadeOut(t, S('c2'), 0.4), () => { qMark(cx + 200, cy - 120, 54, C.d); if (back > 0) grp(back, () => crossMark(cx + 200, cy - 60, 2, C.d)); });
    }
    // the orbit's own axis: a gold stick at right angles to the ring (from 'turns' in c2)
    const ax = fade(t, cue('c2', 2), 0.5);
    if (ax > 0) grp(ax, () => { const n = G.P(90 - inc, node - 90, 1.6); line(cx, cy, n.x, n.y, C.star, 3); dot(n.x, n.y, 4.5, C.star); });
    // c4: the line of nodes, the Earth's axis and a curved arrow around it
    const ln = fade(t, cue('c4', 0), 0.4);
    if (ln > 0) grp(ln, () => { const a = u1pt(G, inc, node, rho, 0), b = u1pt(G, inc, node, rho, Math.PI); line(b.x, b.y, a.x, a.y, C.star, 2.4, [8, 5]); dot(a.x, a.y, 6, C.star); circle(a.x, a.y, 6, C.text, 1.3); });
    const ea = fade(t, cue('c4', 1), 0.5);
    if (ea > 0) grp(ea, () => { const top = G.P(90, 0, 1.32); line(cx, cy - R * 0.2, top.x, top.y, hx(C.ink2, 'bb'), 1.6, [4, 4]); curveArrow(cx + 56, top.y - 12, cx - 56, top.y - 12, 16, smooth(t, cue('c4', 1), 0.8), C.star, 2.8); });
    // c5: the tilt angle at the ascending node keeps its size
    const ar = fade(t, cue('c5', 1), 0.4);
    if (ar > 0) grp(ar, () => {
      const a = u1pt(G, inc, node, rho, 0), r1 = u1pt(G, inc, node, rho, 0.32), e1 = G.P(0, node + 18, rho), a0 = Math.atan2(e1.y - a.y, e1.x - a.x), a1 = Math.atan2(r1.y - a.y, r1.x - a.x);
      ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(a.x, a.y, 30, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke(); ctx.restore();
    });
  });
  // c2: the spinning top in an inset at the reading-order end
  const ti = fade(t, cue('c2', 0), 0.5) * fadeOut(t, S('c3'), 0.5);
  if (ti > 0) grp(ti, () => {
    const ix = X(1060), iy = 300;
    card(ix - 140, iy - 150, 280, 300, null, 'e6');
    const phi = 0.9 + 0.8 * Math.max(0, t - cue('c2', 2));
    const fallG = window01(t, cue('c2', 1), cue('c2', 2) + 0.2, 0.3, 0.4);
    if (fallG > 0) grp(fallG * 0.5, () => { spinTop(ix, iy + 92, 1.45, { phi: 0.9, tilt: 62, table: 0, col: C.muted }); crossMark(ix + 80, iy + 10, 1.6, C.d); });
    spinTop(ix, iy + 92, 1.45, { phi: phi, spin: 30 * t, cone: fade(t, cue('c2', 2), 0.5), push: fade(t, cue('c2', 0) + 0.3, 0.4) * fadeOut(t, cue('c2', 2), 0.5) });
    text(T('a spinning top'), ix, iy - 118, C.ink2, F.UI(19, 700));
  });
  // c3: a close-up of the ascending crossing; each lap crosses a notch to the west
  const cl = fade(t, S('c3') + 0.2, 0.5) * fadeOut(t, S('c4'), 0.5);
  if (cl > 0) grp(cl, () => {
    const x0 = 300, y0 = 120, w = 680, h = 360, ye = 330, a = 51.6 * D2R, D = 330;
    card(x0, y0, w, h, null, 'ee');
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 2, y0 + 2, w - 4, h - 4); ctx.clip();
    line(x0 + 20, ye, x0 + w - 20, ye, hx(C.a, 'cc'), 2);
    text(T('equator'), x0 + w - 26, ye + 20, C.a, F.UI(16, 700), 'right');
    arrow(x0 + 50, y0 + 26, x0 + 22, y0 + 26, C.ink2, 1.8); text(T('west'), x0 + 58, y0 + 27, C.ink2, F.UI(16, 700), 'left');
    arrow(x0 + w - 50, y0 + 26, x0 + w - 22, y0 + 26, C.ink2, 1.8); text(T('east'), x0 + w - 58, y0 + 27, C.ink2, F.UI(16, 700), 'right');
    const xs = (n) => x0 + 470 - 52 * (n - 1);                          // crossing of lap n (1..4)
    const tc = [0, S('c3') + 1.0, cue('c3', 1), cue('c3', 1) + 1.4, cue('c3', 1) + 2.8];
    const L = [0, 1.6, (tc[2] - tc[1] - 0.64) / 0.6, 1.4, 1.4];
    const path = (n, s) => { const bend = n === 1 ? 0 : 52 * smooth(s, 0.12, 0.48); const xb = xs(n === 1 ? 1 : n - 1) - bend, d = (s - 0.6) * D; return [xb + d * Math.cos(a), ye - d * Math.sin(a)]; };
    for (let n = 1; n <= 4; n++) {
      const s = 0.6 + (t - tc[n]) / L[n], ts = tc[n] - 0.6 * L[n];
      if (t < ts) continue;
      const sv = Math.min(1, s), alive = n === 4 ? 1 : fadeOut(t, tc[n + 1] - 0.6 * L[n + 1] + 0.2, 0.5);
      if (n > 1) grp(0.5 * alive, () => { const p0 = path(1, 0), q0 = [xs(n - 1) + (0 - 0.6) * D * Math.cos(a), ye + 0.6 * D * Math.sin(a)], q1 = [xs(n - 1) + 0.4 * D * Math.cos(a), ye - 0.4 * D * Math.sin(a)]; line(q0[0], q0[1], q1[0], q1[1], C.muted, 1.4, [5, 5]); });
      grp(alive, () => {
        ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.4; ctx.beginPath(); for (let j = 0; j <= 40; j++) { const p = path(n, sv * j / 40); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.restore();
        if (s < 1 && (n === 4 || t < tc[n + 1] - 0.6 * L[n + 1])) { const p = path(n, sv), q = path(n, sv + 0.02), d = u1unit(p[0], p[1], q[0], q[1]); arrow(p[0], p[1], p[0] + d[0] * 48, p[1] + d[1] * 48, C.text, 2.2); sat(p[0], p[1], 1);
          if (n === 2 && t > cue('c3', 0)) grp(window01(t, cue('c3', 0), tc[2], 0.3, 0.3), () => arrowP(p[0], p[1], p[0], p[1] - 26, 1, C.b, 2.6)); }
      });
      if (t > tc[n]) grp(fade(t, tc[n], 0.25), () => { dot(xs(n), ye, 6, C.star); circle(xs(n), ye, 6, C.text, 1.2); text(String(n), xs(n), ye + 22, C.star, F.SN(17)); });
    }
    ctx.restore();
  });
  // c5: the term and the two readouts
  grp(fade(t, S('c5'), 0.5), () => text(T('nodal precession'), cx, 512, C.text, F.DISP(52)));
  grp(fade(t, cue('c5', 0), 0.4), () => u1read('Ω', (((120 + node - 30) % 360 + 360) % 360).toFixed(1) + '°', X(220), 290, C.b));
  grp(fade(t, cue('c5', 1), 0.4), () => { u1read('i', '51.6°', X(1060), 290, C.c); lockIcon(X(1060) + sg * 64, 266, 0.8, 0, C.c); });
}

/* ------------------------------------------------------------------ D: the rate */
function u1formula(t) {
  // during d1 the formula sits large in the middle, with a word under each of its three letters; at d2 it glides to the top
  const m = smooth(t, S('d2'), 0.8), sz = 38 - 8 * m, y = 300 - 192 * m, b = mRow(U1_FORM, sz), w = b.w + 44, x0 = 640 - w / 2;
  card(x0, y - b.up - 18, w, b.up + b.dn + 36, null, 'ee');
  const pulse = (c) => t > c ? 0.55 + 0.45 * Math.cos(Math.PI * 2 * clamp((t - c) / 1.2)) : 1;
  const ul = fade(t, cue('d1', 2), 0.4);
  const hl = {};
  if (ul > 0) { hl[U1_IA] = { under: rgba(C.a, ul * (t > cue('d2', 0) && t < cue('d2', 0) + 1.4 ? pulse(cue('d2', 0)) : 1)) }; hl[U1_II] = { under: rgba(C.b, ul * (t > cue('d3', 0) && t < cue('d3', 0) + 1.4 ? pulse(cue('d3', 0)) : 1)) }; hl[U1_IE] = { under: rgba(C.e, ul * (t > cue('d5', 0) && t < cue('d5', 0) + 1.4 ? pulse(cue('d5', 0)) : 1)) }; }
  const box = bigFormula(U1_FORM, 640, y, sz, C.text, 'center', hl);
  const lw = ul * (1 - m);
  if (lw > 0) grp(lw, () => [[U1_IA, 'altitude', C.a], [U1_II, 'inclination', C.b], [U1_IE, 'eccentricity', C.e]].forEach((q, k) => {
    const it = box.items[q[0]], cx = it.x + it.w / 2, ly = y + b.dn + 70 + 30 * (k % 2);
    line(cx, y + b.dn + 14, cx, ly - 20, rgba(q[2], 0.7), 1.6); text(T(q[1]), cx, ly, q[2], F.UI(20, 700));
  }));
  grp(fade(t, cue('d1', 1), 0.4), () => chip(T('° a day'), HE ? x0 - 80 : x0 + w + 80, y, C.star));
}
function u1mini(x, y, R, inc, node, col, lbl, sub, lit) {
  const G = globe(x, y, R, { lat0: 20, grid: 0.5 });
  orbit3d(G, inc, node, { rho: 1.45, col: col, w: 2.2 });
  text(T(lbl), x, y + R + 50, lit ? col : C.ink2, F.UI(18, 700)); text(sub, x, y + R + 74, C.muted, F.SN(15));
}
function sceneD(t) {
  const sg = HE ? -1 : 1;
  grp(fade(t, S('T3') + 0.2, 0.5) * fadeOut(t, S('T4'), 0.5), () => u1formula(t));
  // d2: degrees a day against altitude
  const g2 = fade(t, S('d2'), 0.4) * fadeOut(t, S('d3'), 0.4);
  if (g2 > 0) grp(g2, () => {
    const P = nodeRateGraph(270, 200, 760, 290, { mode: 'alt', upTo: smooth(t, cue('d2', 0), 1.6) });
    grp(fade(t, cue('d2', 1), 0.4), () => { const X0 = P.X(420), Y0 = P.Y(4.95); dot(X0, Y0, 7, C.star); circle(X0, Y0, 7, C.text, 1.3); tagPad('4.95° a day', X0 + 14, Y0 - 22, C.star, F.UI(18, 700), 'left'); });
    grp(fade(t, cue('d2', 2), 0.4), () => { const v = Math.abs(K5.bookNode(K4.RE_EQ + 20200, 55, 0)), X0 = P.X(20200), Y0 = P.Y(v); dot(X0, Y0, 7, C.a); circle(X0, Y0, 7, C.text, 1.3); tagPad('0.04° a day = 14° a year', X0 - 10, Y0 - 34, C.a, F.UI(17, 700), 'right'); });
  });
  // d3, d4: against inclination, with three small globes in reading order
  const g3 = fade(t, S('d3'), 0.4) * fadeOut(t, S('d5'), 0.4);
  if (g3 > 0) grp(g3, () => {
    const gx0 = RX(150, 500), P = nodeRateGraph(gx0, 200, 500, 290, { mode: 'inc', upTo: smooth(t, cue('d3', 0), 1.4), words: fade(t, cue('d3', 0) + 1.2, 0.5) });
    const retro = smooth(t, cue('d4', 1), 0.6);
    if (retro > 0) grp(retro, () => P.curve((v) => P.rate(420, v), 90, 180, 80, C.c, 3.4));
    const dt = (i, t0, col) => grp(fade(t, t0, 0.4), () => { const X0 = P.X(i), Y0 = P.Y(P.rate(420, i)); dot(X0, Y0, 6.5, col); circle(X0, Y0, 6.5, C.text, 1.3); });
    dt(51.6, cue('d3', 1), C.d); dt(90, cue('d4', 0), C.star); dt(98, cue('d4', 1), C.c);
    grp(fade(t, cue('d4', 0) + 0.3, 0.4), () => tagPad('0° a day', P.X(90), P.Y(0) + 26, C.star, F.UI(16, 700)));
    const xs = [X(790), X(960), X(1130)], gy = 300, rate = (i) => 6 * K5.bookNode(6798, i, 0) / 4.95;
    const g = [[51.6, cue('d3', 1), C.d, 'direct', '51.6°'], [90, cue('d4', 0), C.ink2, 'polar', '90°'], [98, cue('d4', 1), C.c, 'retrograde', '98°']];
    g.forEach((q, k) => {
      const p = pop(t, q[1] - 0.2, 0.45); if (!p.on) return;
      const nd = 40 + rate(q[0]) * Math.max(0, t - q[1]);
      popAt(p, xs[k], gy, () => grp(p.a, () => {
        u1mini(xs[k], gy, 42, q[0], nd, q[2], q[3], q[4], 1);
        if (k !== 1) curveArrow(xs[k] + (k === 0 ? 34 : -34), gy - 84, xs[k] + (k === 0 ? -34 : 34), gy - 84, 12, smooth(t, q[1] + 0.2, 0.6), q[2], 2.6);
      }));
    });
    const pin = pop(t, cue('d4', 2), 0.45);
    if (pin.on) popAt(pin, xs[2], gy - 120, () => { line(xs[2] + 20, gy - 40, xs[2] + 20, gy - 104, C.star, 2); dot(xs[2] + 20, gy - 40, 4, C.star); chip(T('topic 6'), xs[2] + 20, gy - 120, C.star); });
  });
  // d5: the same semi-major axis, circular and very elliptical (Molniya)
  const g5 = fade(t, cue('d5', 0) - 0.1, 0.5) * fadeOut(t, S('d6'), 0.4);
  if (g5 > 0) grp(g5, () => {
    const fx = 740, fy = 330, k = 0.0068, a = 26560;
    circle(fx, fy, a * k, C.a, 2.4);
    orbitFace({ fx: fx, fy: fy, k: k, a: a, e: 0.74, dir: Math.PI, earth: false, col: C.e, w: 2.6 });
    earth(fx, fy, K4.RE * k); ctx.save(); ctx.beginPath(); ctx.ellipse(fx, fy, K4.RE * k + 3, 7, 0, 0, 2 * Math.PI); ctx.fillStyle = rgba(C.b, 0.6); ctx.fill(); ctx.restore();
    text('1', fx + a * k * 0.72, fy - a * k * 0.72 - 14, C.a, F.SN(28));
    text('e = 0.74', fx - 330, fy + 96, C.e, FG(20, 700));
    grp(fade(t, cue('d5', 1), 0.4), () => formula(['(', '1', '−', 'e', '^2', ')', '^−2', '=', '4.9'], fx - 250, fy - 150, 30, C.star, 'center'));
  });
  // d6: the substitution card; d7: the small globe and the 73 days
  const g6 = fade(t, S('d6'), 0.4) * fadeOut(t, S('T4'), 0.5);
  if (g6 > 0) grp(g6, () => {
    const cw = 780, cx0 = RX(70, cw), lx = cx0 + 34;
    card(cx0, 196, cw, 236, null, 'e6');
    text(T('the space station'), HE ? cx0 + cw - 34 : lx, 220, C.ink2, F.UI(17, 700), AL('left'));
    // formulas run left to right; in Hebrew the block sits at the card's right edge and the words follow it on the left (as bidi would set them)
    const rx = cx0 + cw - 34, fline = (parts, y, words, wcol, sz0, c, n) => {
      const sz = sz0 || 30;
      const ws = parts.map((q) => mRow(q[0], sz).w + (q[2] || 0)), w = ws.reduce((m, v) => m + v, 0); let x = HE ? rx - w : lx;
      const shown = fade(t, c, 0.4), stub = fade(t, S('d6') + 0.5, 0.5) * (1 - shown);   // until its cue a line shows only its left side, faint
      if (stub > 0) grp(stub * 0.35, () => formula(parts[0][0].slice(0, n), x + (parts[0][2] || 0), y, sz, C.ink2, 'left'));
      if (shown > 0) grp(shown, () => {
        parts.forEach((q, k) => { formula(q[0], x + (q[2] || 0), y, sz, q[1], 'left'); x += ws[k]; });
        if (words) text(words, HE ? rx - w - 12 : lx + w + 12, y + 2, wcol || C.ink2, F.UI(Math.round(sz * 0.78), 700), HE ? 'right' : 'left');
      });
    };
    fline([[['a', '=', '6,378', '+', '420', '=', '6,798'], C.text]], 266, HE ? 'ק״מ' : 'km', null, 30, cue('d6', 0), 2);
    fline([[['i', '=', '51.6°'], C.text], [['cos', ' ', 'i', '=', '0.621'], C.text, 40]], 326, null, null, 30, cue('d6', 1), 2);
    fline([[['Δ', 'Ω', '=', '~−', '2.06474', '·', '10', '^14', '×', '0.621', '/', '6,798', '^3.5', '='], C.text], [['~−', '4.95°'], C.star, 4]], 390, T('a day') + ' · ' + T('westward'), C.star, 28, cue('d6', 2), 3);
    const gl = fade(t, S('d7'), 0.4);
    if (gl > 0) grp(gl, () => {
      const x = X(1080), y = 290, u = clamp((t - S('d7')) / (cue('d7', 0) - S('d7') + 0.3)), days = 73 * u;
      const G = globe(x, y, 62, { lat0: 22, grid: 0.6 }), trail = []; for (let d = 0; d < days - 5; d += 10) trail.push(30 - 360 * d / 73);
      orbit3d(G, 51.6, 30 - 360 * days / 73, { rho: 1.45, col: C.b, node: 1, trail: trail, trailA: 0.25 });
      text(uw(String(Math.floor(days)), 'days', 'ימים'), x, y + 120, u >= 1 ? C.star : C.ink2, F.UI(22, 700));
      grp(fade(t, cue('d7', 0) + 0.3, 0.4), () => u1eqWord('360° / 4.95° = 73', 'days', x, y + 156, 22, C.star, C.star));
    });
  });
}

/* ------------------------------------------------------------------ E: three things to take away; the next topic */
function sceneE(t) {
  const sg = HE ? -1 : 1;
  takeaways(t, S('e1'), cue('e4', 0), [
    (x, y) => {
      const mx = x + sg * 46; ctx.save(); ctx.translate(mx, y); ctx.scale(1.18, 0.86); earth(0, 0, 30); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.ellipse(mx, y, 36, 6, 0, 0, 2 * Math.PI); ctx.fillStyle = rgba(C.b, 0.6); ctx.fill(); ctx.restore();
      dot(mx + 30, y - 32, 4, C.star); arrow(mx + 30, y - 32, mx + 36, y - 20, C.b, 2.2);
      itemText('small but persistent; the biggest is the oblateness', x + sg * 104, y, C.text, 26);
    },
    (x, y) => {
      const mx = x + sg * 46, G = globe(mx, y, 26, { lat0: 22, grid: 0.5 }); orbit3d(G, 51.6, 30 - 20 * (t - S('e2')), { rho: 1.5, col: C.b, w: 2 });
      text(T('Ω changes, i stays'), x + sg * 104, y, C.text, FG(26, 600), AL('left'));
    },
    (x, y) => {
      const x0 = x + sg * 6, w = 84, ys = (v) => y + 26 - 52 * Math.pow(v, 0.5);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.4; ctx.beginPath(); for (let k = 0; k <= 30; k++) { const u = k / 30, px = x0 + sg * w * u; const py = y - 26 + 52 * (1 - Math.pow(1 - u, 4)); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore();
      dot(x0 + sg * 4, y - 22, 4.5, C.star); dot(x0 + sg * 78, y + 25, 4.5, C.a);
      text(T('5° a day'), x0 + sg * 14, y - 36, C.star, F.UI(14, 700), AL('left')); text(T('14° a year'), x0 + sg * 82, y + 40, C.a, F.UI(14, 700), AL('right'));
      const f = 'italic 400 34px "STIX Two Text"', ps = [['a,', C.a], ['i,', C.b], ['e', C.e]], ws = ps.map((q) => measure(q[0], f)), tw = ws[0] + ws[1] + ws[2] + 28;
      const pg = globe(x + sg * 150, y, 20, { lat0: 22, grid: 0.5 }); orbit3d(pg, 90, 40, { rho: 1.5, col: C.b, w: 1.8 });   // a still polar ring
      let cx = HE ? x - 206 - tw : x + 206;                               // Latin letters: always left to right
      ps.forEach((q, k) => { text(q[0], cx, y, q[1], f, 'left'); cx += ws[k] + 14; });
    }
  ], [cue('e1', 0), cue('e2', 0), cue('e3', 0)]);
  // e4: small omega was moving too; the ellipse turns inside its plane
  const e4 = fade(t, cue('e4', 0), 0.4);
  if (e4 > 0) grp(e4, () => {
    const w = 330, x0 = RX(475, w); card(x0, 72, w, 64, null, 'e6');
    text('ω', HE ? x0 + w - 40 : x0 + 40, 104, C.a, 'italic 400 32px "STIX Two Text"'); text(degDay(3.7, 1), HE ? x0 + w - 74 : x0 + 74, 105, C.d, F.SN(26), AL('left'));
  });
  const el = fade(t, cue('e4', 0) + 0.3, 0.5);
  if (el > 0) grp(el, () => {
    const fx = 640, fy = 300, k = 0.016, a = 9000, w0 = Math.PI * 0.85, eg = smooth(t, cue('e4', 1), 1.2), ee = 0.02 + 0.48 * eg;
    const w = w0 + 0.09 * Math.max(0, t - cue('e4', 1) - 1.2), ph = 0.9 * (t - cue('e4', 0));
    if (eg > 0) grp(eg, () => orbitFace({ fx: fx, fy: fy, k: k, a: a, e: 0.5, dir: w0, earth: false, col: C.muted, w: 1.4, dash: [6, 6] }));
    const f = orbitFace({ fx: fx, fy: fy, k: k, a: a, e: ee, dir: w, earth: false, col: C.b, w: 2.6, sat: ph });
    earth(fx, fy, 34);
    const ww = fade(t, cue('e5', 1), 0.5);
    if (ww > 0) grp(ww, () => {
      const sp = f.pt(ph), mo = [fx - 330, fy - 70], su = [fx + 330, fy - 90];
      moonIcon(mo[0], mo[1], 20); sunDisc(su[0], su[1], 24);
      const d1 = u1unit(sp[0], sp[1], mo[0], mo[1]), d2 = u1unit(sp[0], sp[1], su[0], su[1]);
      arrow(sp[0], sp[1], sp[0] + d1[0] * 40, sp[1] + d1[1] * 40, rgba(C.e, 0.7), 2.2); arrow(sp[0], sp[1], sp[0] + d2[0] * 40, sp[1] + d2[1] * 40, rgba(C.flare, 0.7), 2.2);
    });
  });
  nextUp(t, cue('e5', 0), 'Topic 2', 'Apsidal rotation and more gravity perturbations', 486);
}

const VIDEO = makeVideo({
  init() {
    k5Fonts();
    TAGS.push([S('a4'), S('T1'), ['not to scale']]);
    TAGS.push([cue('b1', 0), S('T2'), ['exaggerated']]);
    TAGS.push([S('c3'), S('c4'), ['exaggerated']]);
    TAGS.push([cue('e4', 1), DUR, ['exaggerated']]);
  },
  scenes(t) {
    topicTitle(t, 0, S('a1') + 0.2, 'Chapter 5 · Topic 1 · Summary', 'Oblateness and nodal precession', "Who turns the orbit's plane?");
    if (t > S('a1') - 0.1 && t < S('T1') + 0.7) grp(fade(t, S('a1'), 0.5) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t > S('T1') && t < S('T2') + 0.7) grp(fade(t, S('T1') + 0.1, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t > S('T2') && t < S('T3') + 0.7) grp(fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t > S('T3') && t < S('T4') + 0.7) sceneD(t);
    if (t > S('T4')) sceneE(t);
  }
});
window.VIDEO = VIDEO;
